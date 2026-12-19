# Deploying

Static React (Vite) build served from the client's cPanel `public_html`.
The API lives at `https://api.ngcivilarchitects.com` (see the backend repo's `DEPLOY.md`).

## Build

```bash
npm ci
npm run build          # uses VITE_API_URL if set, else https://api.ngcivilarchitects.com
```

`public/.htaccess` is copied into `dist/` and handles the React Router fallback,
so deep links like `/blogs/1` work on refresh.

## Release

1. Zip the contents of `dist/` (not the folder itself).
2. cPanel → File Manager → `public_html`: back up the current `index.html` and `assets/`,
   upload the zip, extract, overwrite.
3. Old `assets/index-*.js|css` files can be removed once the new build is live.
