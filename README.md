# Muhammad Hassaan — Unity & XR Portfolio

This is a static HTML, CSS and JavaScript website. It does not need Node.js, npm, a build command, a backend, or a server process. `index.html` is the website entry point.

## Deploy on GitHub Pages

### Option A — Portfolio at the main GitHub Pages URL (recommended)

1. Create a GitHub repository named **`YOUR-USERNAME.github.io`**. Replace `YOUR-USERNAME` with your exact GitHub username.
2. Set the repository visibility to **Public** (required for GitHub Pages on the free plan).
3. Extract this ZIP file on your computer.
4. Open the extracted folder and upload **everything inside it** to the repository's root. Do not upload the outer folder as a nested directory. `index.html` must appear directly in the repository root.
5. On GitHub, open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **`main`** and folder **`/(root)`**, then click **Save**.
8. Wait for the first deployment to complete. Your site will be available at:

   `https://YOUR-USERNAME.github.io/`

### Option B — Use a normal repository name

You can also create a public repository with a name such as `portfolio`, upload the same files to its root, and enable **Settings → Pages → Deploy from a branch → `main` → `/(root)`**. The site URL will then be:

`https://YOUR-USERNAME.github.io/portfolio/`

The website currently uses relative paths for its local CSS, JavaScript, images and PDF, so it is set up to work from either URL structure.

## Updating the site

Edit the files locally, then upload the changed files to GitHub, or use Git:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

GitHub Pages automatically publishes updates pushed to the configured branch.

## Where to edit content

- **Projects, project descriptions, thumbnails, video links, email and social links:** `projects.js`
- **Page content and contact phone number:** `index.html`
- **Main page styling:** much of it is in the `<style>` block in `index.html`; additional styling is in `fx.css`, `fx2.css` and `about.css`.
- **Project thumbnails:** `assets/thumbs/`
- **Client / partner logos:** `assets/Brands/`
- **Technology logos:** `assets/logos/`
- **Resume PDF:** `assets/cv/`

Keep file and folder spelling/capitalization unchanged when replacing assets. GitHub Pages runs on a case-sensitive file system; for example, `MR.png` and `mr.png` are different filenames.

## Before making the repository public

Review the contact and profile details in `projects.js` and `index.html`. In particular, confirm the email address, phone number, LinkedIn URL, social links, resume PDF and project video URLs. The current source contains placeholder-looking contact/profile values that should be checked before publishing.

## Notes

- This is a static site; GitHub Pages will serve its HTML, CSS, JavaScript, images and PDF. It will not run a backend, database, ASP.NET Core API or Node.js server.
- `.nojekyll` is included so GitHub Pages publishes the files directly without running Jekyll processing.
- `_headers` is retained for the Cloudflare Pages version of the site. GitHub Pages does **not** apply Cloudflare's `_headers` rules.
- Google Fonts and embedded YouTube / Google Drive project videos load from their respective external services, so those features require an internet connection and may be affected by browser privacy settings or the provider's sharing permissions.
