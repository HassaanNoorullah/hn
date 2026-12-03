/* ============================================================
   EDIT THIS FILE TO UPDATE YOUR SITE
   ADD A PROJECT IN 60 SECONDS:
   1. Put thumbnail in assets/thumbs/ (16:9 image)
   2. Copy a { ... }, block below, paste at the top of PROJECTS list
   3. Fill in the fields, save, commit and push to GitHub

   category: "VR / MR" | "3D Game" | "2D Game" | "WebGL"
   featured: true = shows first in grid
   thumbnail: path to image in assets/thumbs/ — leave "" to show placeholder
   videoPreviewUrl: YouTube or Google Drive link — plays inside the modal
   projectUrl: external link for "View Project" button — leave "" to hide
   ============================================================ */

window.SITE = {
  name: "Muhammad Hassaan",
  role: "Lead Unity Developer | XR (VR/AR/MR) Developer",
  email: "hassaan@gmail.com",
    resume: "assets/cv/HassaanNoorullah_Resume.pdf",
  links: {
    linkedin: "https://linkedin.com", // TODO: Replace with your real LinkedIn URL
    github: "", itch: "", x: ""
  }
};

window.PROJECTS = [

  /* ---- TEMPLATE — copy me to add a project ----
  {
    title: "Project Title",
    slug: "project-slug",
    category: "VR / AR / MR",
    featured: false,
    thumbnail: "assets/thumbs/filename.png",
    shortDescription: "One or two sentences describing what this is.",
    fullDetails: {
      role: "Your role",
      engine: "Unity 2022 LTS / URP",
      keyMechanics: ["Mechanic one", "Mechanic two"]
    },
    techStack: ["Unity", "C#", "OpenXR"],
    projectUrl: "",
    videoPreviewUrl: ""
  },
  ---------------------------------------------- */

  {
    title: "VR Cardio Simulation",
    slug: "vr-cardio-simulation",
    category: "VR / MR",
    featured: true,
    thumbnail: "assets/thumbs/CardioVR.png",
    shortDescription: "Immersive VR clinical training program focused on vital sign assessment, patient examination, and ECG interpretation.",
    fullDetails: {
      role: "Lead Unity Developer",
      engine: "Unity",
        keyMechanics: [
            "Hand-tracked medical tool interactions",
            "Dynamic patient vitals and clinical state system",
            "Clinical assessment and diagnosis selection",
            "Branching examination workflow with guided feedback"
        ]
    },
    techStack: ["Unity", "C#", "Meta Quest", "XR Interaction Toolkit"],
    projectUrl: "",
        videoPreviewUrl: "https://youtu.be/YVxue-66QKw"
    },
    {
        title: "Mixed Reality Vertigo",
        slug: "mr-vertigo",
        category: "VR / MR",
        featured: true,
        thumbnail: "assets/thumbs/MR.png",
        shortDescription: "Mixed Reality app featuring a spatial holographic doctor demonstrating Epley's maneuver for vertigo relief inside real world rooms via Quest passthrough.",
        fullDetails: {
            role: "Lead Unity Developer",
            engine: "Unity / Meta Quest MR",
            keyMechanics: [
                "Room-scale spatial anchoring",
                "Real-time posture tracking and alignment",
                "Guided Epley maneuver sequence",
                "Real-world occlusion and passthrough rendering",
                "Synchronized instructor animations and voice"
            ]
        },
        techStack: ["Unity", "C#", "OpenXR", "XR Interaction Toolkit", "Meta Quest"],
        projectUrl: "",
        videoPreviewUrl: "https://drive.google.com/file/d/17_TvQntNVVsSdMfIMQnxOvkpc1Z2KnlJ/view"
    },

  {
    title: "VR Cricket Game",
    slug: "vr-cricket-game",
    category: "VR / MR",
    featured: true,
    thumbnail: "assets/thumbs/cricketVR.png",
    shortDescription: "Interactive VR cricket game combining realistic batting physics with timed trivia challenges and a global leaderboard.",
    fullDetails: {
      role: "Unity Developer",
      engine: "Unity / OpenXR / Meta Quest",
        keyMechanics: [
            "Natural cricket bat swing detection",
            "Physics-based ball trajectory, spin and bounce",
            "Shot timing and impact-based haptic feedback",
            "Surface-specific ball physics and collisions",
            "Trivia challenges and Firebase global leaderboard"
        ]
    },
      techStack: ["Unity", "C#", "Meta Quest", "XR Interaction Toolkit", "Firebase"],
    projectUrl: "",
      videoPreviewUrl: "https://www.youtube.com/watch?v=wDygqD298us"
  },

  {
    title: "VR Breast Cancer Detection",
    slug: "vr-breast-cancer-detection",
    category: "VR / MR",
    featured: false,
      thumbnail: "assets/thumbs/cybele.png",
    shortDescription: "VR medical simulation that trains practitioners on the hardware features and operation of a diagnostic imaging device.",
    fullDetails: {
      role: "Lead Unity Developer",
      engine: "Unity / Meta Quest",
        keyMechanics: [
            "1:1 virtual diagnostic device interaction",
            "Hand-tracked grabbing and device operation",
            "Step-by-step clinical procedure workflow",
            "Poke & Ray Interactions"
        ]
    },
    techStack: ["Unity", "C#", "Meta Quest", "XR Interaction Toolkit"],
    projectUrl: "",
      videoPreviewUrl: "https://www.youtube.com/watch?v=n_QSMATXsks&t=14s"
  },

  {
    title: "Web-AR Marketing",
    slug: "web-ar-marketing",
    category: "AR / WebAR",
    featured: true,
    thumbnail: "assets/thumbs/WebAR_Serc.png",
    shortDescription: "Browser-based Augmented Reality experience built for interactive product engagement and promotional campaigns.",
    fullDetails: {
      role: "Unity Developer",
      engine: "Unity / WebAR"
    },
    techStack: ["Unity", "C#", "WebAR", "Zappar"],
    projectUrl: "",
      videoPreviewUrl: "https://drive.google.com/file/d/1iRq8MJXYCsYLj4kzfJ7wwtkjPyupbKT1/view"
  },

  {
    title: "C-Section Simulation",
    slug: "c-section-simulation",
      category: "Desktop",
    featured: false,
      thumbnail: "assets/thumbs/C_Section.png",
    shortDescription: "Surgical training simulation replicating key procedural steps and instrumentation for a C-Section operation.",
    fullDetails: {
      role: "Unity Developer",
      engine: "Unity",
      keyMechanics: [
        "Sequential surgical workflow",
        "Interactive medical instruments"
      ]
    },
      techStack: ["Unity", "C#", "URP", "3D" , "REST APIs"],
    projectUrl: "",
      videoPreviewUrl: "https://drive.google.com/file/d/1P0IOl_-iBc2sLHpXG2jx35LzNvceirts/view"
  },

  {
    title: "AR Marketing App",
    slug: "ar-marketing-app",
    category: "AR / WebAR",
    featured: false,
    thumbnail: "assets/thumbs/DiampaAR.png",
    shortDescription: "Mobile Augmented Reality application enabling pharmaceutical sales representatives to visually demonstrate medication effects.",
    fullDetails: {
      role: "Unity Developer",
      engine: "Unity / AR Foundation / Vuforia"
    },
    techStack: ["Unity", "C#", "AR Foundation", "Vuforia"],
    projectUrl: "",
      videoPreviewUrl: "https://drive.google.com/file/d/1Q4DcuwucvT1zsprHQiOMtgUmj0lenqXL/view"
  },

  {
    title: "Card Activity Desktop App",
    slug: "card-activity-desktop",
    category: "Desktop",
    featured: false,
      thumbnail: "assets/thumbs/card.png",
    shortDescription: "Gamified desktop application demonstrating a novel cellular detection method for cancer screening.",
    fullDetails: {
      role: "Unity Developer",
      engine: "Unity 2D",
    },
    techStack: ["Unity", "C#", "2D", "Firebase"],
    projectUrl: "",
      videoPreviewUrl: "https://www.youtube.com/watch?v=cS11m5XKeQ0"
  },

  {
    title: "Max League Desktop App",
    slug: "max-league-desktop",
    category: "Desktop",
    featured: false,
      thumbnail: "assets/thumbs/MAX.png",
    shortDescription: "Multiplayer Q&A trivia game built for a live pharmaceutical event where competing physicians answer clinical questions.",
    fullDetails: {
      role: "Unity Developer",
      engine: "Unity 2D ",
      keyMechanics: [
        "Multiplayer Q&A scoring",
        "Event leaderboard system"
      ]
    },
    techStack: ["Unity", "C#", "Json","RestApi"],
    projectUrl: "",
      videoPreviewUrl: "https://www.youtube.com/watch?v=BrQHmdi_toY"
  },

  {
    title: "Medical Simulation Desktop",
    slug: "medical-simulation-desktop",
    category: "Desktop",
    featured: false,
      thumbnail: "assets/thumbs/ips2.png",
    shortDescription: "Interactive patient simulator developed in Unity for medical education and clinical decision-making training.",
    fullDetails: {
      role: "Unity Developer",
      engine: "Unity / URP",
      keyMechanics: [
        "Dynamic patient state simulation",
        "Diagnostic branching"
      ]
    },
    techStack: ["Unity", "C#", "URP", "REST APIs"],
    projectUrl: "",
      videoPreviewUrl: "https://www.youtube.com/watch?v=vuGvlwlRqW0"
  },

  {
    title: "WebGL 2D Car Gamification",
    slug: "webgl-2d-car",
    category: "WebGL",
    featured: true,
    thumbnail: "assets/thumbs/car.png",
    shortDescription: "Browser-based 2D driving game where players dodge obstacles, manage three lives, and collect brand tokens to trigger quiz questions.",
    fullDetails: {
      role: "Unity Developer",
      engine: "Unity WebGL / 2D",
      keyMechanics: [
        "2D obstacle-dodging controls",
        "3-life health system",
        "Collectible-triggered Q&A"
      ]
    },
    techStack: ["Unity", "C#", "WebGL", "2D"],
    projectUrl: "",
      videoPreviewUrl: "https://drive.google.com/file/d/1H52E8ZDoAqXzcgsyqx6kzpoN5ErZAJiq/view"
    },
    {
        title: "WebGL Game For Mobile",
        slug: "Webgl-Game",
        category: "WebGL",
        featured: true,
        thumbnail: "assets/thumbs/XareltoWebGL.png",
        shortDescription: "Mobile-optimized WebGL game featuring real-time scoring, competitive leaderboards, and backend-integrated gameplay.",
        fullDetails: {
            role: "Lead Unity Developer",
            engine: "Unity WebGL",
            keyMechanics: [
                "Gameplay and scoring systems",
                "Real-time leaderboard integration",
                "RESTful API integration",
                "Authentication and session management",
                "Backend data persistence and synchronization"
            ]
        },
        techStack: ["Unity", "C#", "WebGL", "REST APIs", "JSON"],
        projectUrl: "",
        videoPreviewUrl: "https://drive.google.com/file/d/1BNxa_q-iJ8cJC3xXOvqH4o2_8O8Pkdjo/view"
    },

  {
    title: "AccuChek Metaverse VR",
    slug: "accuchek-metaverse-vr",
    category: "VR / MR",
    featured: false,
      thumbnail: "assets/thumbs/turkey.png",
    shortDescription: "Multi-location VR experience featuring medical device insights, Q&A sessions, and interactive challenges across three world landmarks.",
    fullDetails: {
      role: "Lead Unity Developer",
      engine: "Unity /  / Meta Quest",
      keyMechanics: [
        "Multi-scene environment switching",
        "VR archery and golf physics",
        "Interactive device showcase",
        "Teleportation, Hand Grabbing, Hand Tracking, Object Interaction"
      ]
    },
    techStack: ["Unity", "C#", "XRI", "Meta Quest"],
    projectUrl: "",
      videoPreviewUrl: "https://drive.google.com/file/d/1rtGGVK2gAYuPCrc7w-SJPegy-yb-s1Lb/view"
  },

  {
    title: "Truck Transporter Mobile",
    slug: "truck-transporter-mobile",
    category: "Mobile",
    featured: false,
    thumbnail: "assets/thumbs/TruckMobile.png",
    shortDescription: "3D mobile cargo delivery game set across winter terrain and rural villages with active fuel management.",
    fullDetails: {
      role: "Unity Developer",
      engine: "Unity / URP / Mobile",
      keyMechanics: [
        "3D vehicle physics",
        "Cargo transport",
        "Dynamic fuel consumption and refueling"
      ]
    },
    techStack: ["Unity", "C#", "Mobile", "AdMob", "Firebase", "In-App Purchase"],
    projectUrl: "",
      videoPreviewUrl: "https://www.youtube.com/watch?v=A0RGo0Ro9_c"
  }

];

/* ----------------------------------------------------------------
   BRANDS — companies / clients you have worked with
   Each entry: { name, logo }
   logo = filename inside assets/Brands/ (include the extension)
   To add: copy a line, change name and logo.
   To remove: delete the line.
   ---------------------------------------------------------------- */
window.BRANDS = [
  { name: "Abbott",       logo: "Abbott.png"      },
  { name: "Bayer",        logo: "bayer.png"       },
  { name: "GSK",          logo: "GSK.png"         },
  { name: "Hoechst",      logo: "Hoechst.png"     },
  { name: "Menarini",     logo: "Menarini.png"    },
  { name: "Metaltronica", logo: "Metaltronica.png"},
  { name: "OBS AGP",      logo: "OBS_AGP.jpg"     },
  { name: "Roche",        logo: "roche.png"       },
  { name: "Saja",         logo: "Saja.png"        },
  { name: "Getz",         logo: "getz.png"        },
  { name: "Spimaco",      logo: "spimaco.png"     }
];

/* ----------------------------------------------------------------
   TECH STACK STRIP — the moving logo bar
   n = label shown beside logo
   i = filename inside assets/logos/ (without .svg)
   c = hover accent colour
   To add: copy a line, change n / i / c. To remove: delete the line.
   ---------------------------------------------------------------- */

window.TECH_PNG=["csharp","arcore","openxr","3dsmax","visualstudio","vuforia","zappar"];
window.TECH = [
    { n: "Unity3D", i: "unity", c: "#FFFFFF" },
    { n: "C#", i: "csharp.png", c: "#A179DC" },
    { n: "Meta", i: "meta", c: "#0082FB" },
    { n: "Meta Quest", i: "oculus", c: "#ffffff" },
    { n: "OpenXR", i: "openxr.png", c: "#A855C7", w: 76, nl: 1 },
    { n: "ARKit", i: "apple", c: "#ffffff" },
    { n: "ARCore", i: "arcore.png", c: "#B04FD0" },
    { n: "AR Foundation", i: "arfoundation", c: "#ffef0d" },
    { n: "XR Interaction Toolkit", i: "xri", c: "#8affc2" },
    { n: "Vuforia", i: "vuforia.png", c: "#40AA1D" },
    { n: "Zappar", i: "zappar.png", c: "#F04E2E" },
    { n: "VR", i: "vr", c: "#ff40b2" },
    { n: "AR", i: "ar", c: "#5294ff" },
    { n: "MR", i: "mr", c: "#9457ff" },
    { n: "WebAR", i: "webar", c: "#006aff" },
    { n: "WebGL", i: "webgl", c: "#990000", w: 60, nl: 0 },
    { n: "Spatial Computing", i: "spatial", c: "#ff3da1" },
    { n: "Shaders", i: "shaders", c: "#24ff4c" },
    { n: "3ds Max", i: "3dsmax.png", c: "#00C3C8" },
    { n: "Visual Studio", i: "visualstudio.png", c: "#9B6EF3" },
    { n: "Git", i: "git", c: "#F03C2E" },
    { n: "GitHub", i: "github", c: "#ffffff" },
    { n: "Firebase", i: "firebase", c: "#DD2C00" },
    { n: "AdMob", i: "googleadmob", c: "#FBBC04 " },
    { n: "REST APIs", i: "rest", c: "#5db354" },
    { n: "Networking", i: "network", c: "#06B6D4" },
    { n: "AI", i: "ai", c: "#DAB716" }
];
