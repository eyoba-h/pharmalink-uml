# PharmaLink UML Website

This is a static website generated from the supplied UML archive. Original PNG and PDF files are preserved.

## Preview locally
Open `index.html` in a browser. For best results, run a local static server from this directory (for example, `python -m http.server 8000`) and visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `pharmalink-uml`).
2. Upload the **contents** of this folder to the repository root (the `index.html`, `style.css`, `viewer.js`, and `PharmaLink UML/` folder).
3. In repository **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save.
4. Wait for GitHub Pages to publish, then open the URL shown in Settings → Pages.
5. Use the published category and individual diagram URLs in your PowerPoint hyperlinks.

Do not rename or move the `PharmaLink UML` directory unless you also update the links.
\n\n## Theme and styling\nThe site uses a white background throughout, including the PNG viewer surface. Category pages load the shared stylesheet from the site root.\n