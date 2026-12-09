# FZM Apps

A static, JSON-driven app directory for **fzm.app**. No build step, server, dependencies, or database.

## Update the directory

Edit [docs/apps.json](docs/apps.json). Each record supports:

- `id`: unique identifier
- `name`: app name
- `description`: short summary
- `category`: filterable category
- `url`: full HTTPS app URL
- `thumbnail`: empty string, a local path such as `./assets/thumbnails/tools.webp`, or an HTTPS image URL (16:9 recommended)
- `icon`: `grid`, `tool`, `game`, or `lab` (fallback when an image is missing)
- `status`: `live` or `planned`; only live entries with valid HTTPS URLs can be opened
- `tags`: optional search keywords

Initial entries are illustrative plans, not deployed applications. Remove or replace them as needed. Use local thumbnails where possible for privacy and reliability; remote hosts may receive image requests. Never store secrets in this public catalog.

## Local preview

```sh
python3 -m http.server 8000 --directory docs
```

Open http://localhost:8000. Opening index.html directly via file:// is not supported because the catalog is fetched via HTTP.

## GitHub Pages

1. Verify fzm.app in your GitHub account's Pages settings using the generated DNS TXT record.
2. Repository Settings → Pages → Deploy from a branch → main /docs → Save.
3. Set the custom domain to fzm.app in Pages. GitHub will write the CNAME file when saving the domain.
4. In Hostinger, remove the old parking A record for @ and point @ to all four GitHub Pages IPv4 addresses: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153. An ALIAS/ANAME to faiz-muttaqin.github.io is an alternative if supported. Set www CNAME to faiz-muttaqin.github.io. Preserve unrelated email and verification records.
5. Once GitHub validates DNS and provisions the certificate, enable Enforce HTTPS. The .app TLD requires HTTPS in major browsers.

Each new subdomain needs its own hosting configuration. For a separate GitHub Pages project, set its custom domain (e.g. tools.fzm.app) first, then add a CNAME for tools pointing to faiz-muttaqin.github.io. Avoid wildcard DNS records. Update apps.json after confirming HTTPS works. The directory itself does not create DNS records or deploy other apps.

See [GitHub Pages custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
