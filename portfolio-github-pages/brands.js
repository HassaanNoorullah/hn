(function(){
  var B=window.BRANDS||[], rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var sec=document.getElementById("brands"), strip=document.getElementById("brands-strip");
  if(!sec||!strip||!B.length) return;

  function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function item(b){
    return'<span class="br-item"><img src="assets/Brands/'+esc(b.logo)+'" alt="'+esc(b.name)+
      '" width="120" height="48" loading="eager" decoding="async" title="'+esc(b.name)+'"></span>';
  }

  /* Use ALL brands in BOTH rows so each row has equal, sufficient content */
  var sets=[B, B.slice().reverse()];
  /* Duplicate 4× so the seam is always off-screen */
  sets.forEach(function(set,k){
    var row=document.createElement("div");
    row.className="br-row"; row.dataset.dir=k===1?"-1":"1";
    if(rm){row.innerHTML=set.map(item).join("");strip.appendChild(row);return;}
    var html=set.map(item).join("");
    /* 4 copies — loop point is at 1 natural-width */
    row.innerHTML='<div class="br-track">'+html+html+html+html+'</div>';
    strip.appendChild(row);
  });
  if(rm) return;

  var rows=[].slice.call(strip.querySelectorAll(".br-row")).map(function(r){
    return{t:r.firstChild, dir:+(r.dataset.dir||1), x:0, w:0, hold:false};
  });

  /* Wait for all brand images to load before measuring — prevents jitter */
  var imgs=[].slice.call(strip.querySelectorAll("img"));
  var loaded=0, total=imgs.length;
  function ready(){
    rows.forEach(function(o){
      /* width of ONE set = total scrollWidth / 4 copies */
      o.w=o.t.scrollWidth/4;
    });
  }
  if(total===0){ready();}
  else{
    imgs.forEach(function(img){
      if(img.complete){loaded++;if(loaded===total)ready();}
      else{img.addEventListener("load",function(){loaded++;if(loaded===total)ready();},{once:true});
           img.addEventListener("error",function(){loaded++;if(loaded===total)ready();},{once:true});}
    });
    /* Fallback: re-measure after 1.5s even if some images failed */
    setTimeout(ready,1500);
  }
  addEventListener("resize",function(){setTimeout(ready,150);});

  strip.addEventListener("mouseenter",function(){rows.forEach(function(o){o.hold=true;});});
  strip.addEventListener("mouseleave",function(){rows.forEach(function(o){o.hold=false;});});

  var vis=true, lastY=scrollY, boost=0;
  new IntersectionObserver(function(en){vis=en[0].isIntersecting;}).observe(sec);

  (function raf(){
    var y=scrollY, v=Math.abs(y-lastY); lastY=y;
    boost+=(Math.min(v*.06,6)-boost)*.1;
    if(vis) rows.forEach(function(o){
      if(o.hold||!o.w) return;
      o.x-=o.dir*(.5+boost);
      if(o.x<=-o.w) o.x+=o.w;
      if(o.x>0)      o.x-=o.w;
      o.t.style.transform="translate3d("+o.x.toFixed(1)+"px,0,0)";
    });
    requestAnimationFrame(raf);
  })();
})();
