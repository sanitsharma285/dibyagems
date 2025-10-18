# DibyaGems — Final site with your images integrated

This package contains a ready-to-deploy static site with your provided images integrated. Files are under the project root.

How to use:
1. Inspect locally: open index.html in a browser or run a local server: `python -m http.server 8000` and open http://localhost:8000
2. (Optional) Run `./deploy.sh <git-repo-url>` to create a git repo and push to GitHub.
3. Connect the repo to Cloudflare Pages and set dibyagems.com as the custom domain.

Notes:
- Images you uploaded were copied into /assets/ and /products/ and referenced by the site.
- If you want image optimization (resize/compression), I can do that next — let me know quality/size preferences.
