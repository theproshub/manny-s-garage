# Hosting on Cloudflare

The site is built as plain static files and served by Cloudflare Workers
(static assets are free and unlimited on Cloudflare's free plan).

## One-time setup

1. Cloudflare dashboard → **Workers & Pages → Create → Import a repository**.
2. Pick `theproshub/manny-s-garage`, branch `main` (or `cloudflare-migration` to test first).
3. Build settings:
   - **Build command:** `npm run build:cloudflare`
   - **Deploy command:** `npx wrangler deploy`
4. Deploy, then open the `*.workers.dev` link and click through every page.
5. **Settings → Domains & Routes → Add → Custom domain:** `mannygarage.com`
   and `www.mannygarage.com` (the domain must be on Cloudflare DNS first).
6. Once the custom domain works on Cloudflare, remove it from the Vercel project.

No environment variables are needed — the site has no secrets.

## Local check

```bash
npm run build:cloudflare   # writes ./out
npx wrangler dev           # serves ./out at http://localhost:8787
```

## What changes vs. Vercel

- Images are served at their original size (no on-the-fly resizing). The
  files in `public/` are small, so this is fine; keep new images compressed.
- `npm run build` (without `:cloudflare`) still produces the normal Vercel
  build, so both hosts work while you switch over.
