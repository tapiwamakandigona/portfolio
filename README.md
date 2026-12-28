# tapiwa.me

Tapiwa Makandigona's portfolio, live at **[tapiwa.me](https://tapiwa.me)**.

Plain HTML, CSS and JavaScript. No framework and no build step.

## Run it locally

```bash
python3 -m http.server 3000
# open http://localhost:3000
```

## Deploy

Vercel builds every pull request as a preview and publishes `main` to tapiwa.me. Response headers, redirects and caching are in `vercel.json`; files that stay out of the site are in `.vercelignore`.

`ssr/` and `.github/workflows/deploy.yml` are the previous Appwrite setup, kept for a manual rollback. `cd ssr && npm ci && npm test` checks that server (copy the site into `ssr/site/` first, as the workflow does).

## Where things are

| Path | What it is |
|---|---|
| `index.html`, `home.css` | Homepage and its styles |
| `site.css`, `site.js` | Styles and behaviour shared by all pages |
| `net.js` | The WebGL graph on some project pages |
| `analytics.js` | Privacy-aware analytics |
| `certificates/` | Certifications and honours |
| `emberdelve/`, `fps-game/`, `lanlink/`, `tapride/`, `todo-app/`, `zimbet/`, `zimpay/`, `zldc/` | Project pages |
| `practice/` | Interactive problem practice |
| `blog/` | Redirects to [news.tapiwa.me](https://news.tapiwa.me/) |
| `404.html`, `robots.txt`, `sitemap.xml` | Not-found page and crawler files |

Each page carries its own Content-Security-Policy in a `<meta>` tag with a hash of its inline script. If you edit an inline script, update that hash.

## License

[MIT](LICENSE)
