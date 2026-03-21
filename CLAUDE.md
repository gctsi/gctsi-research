# GCTSI - Project Rules

## Deployment (MANDATORY)

Every time code changes are committed, deploy to BOTH targets:

1. **GitHub**:
   ```bash
   export GITHUB_GCTSI_TOKEN=$(grep GITHUB_GCTSI_TOKEN ~/.openclaw/workspace/.env.secrets | cut -d= -f2)
   git remote set-url origin https://gctsi-deploy:$GITHUB_GCTSI_TOKEN@github.com/gctsi/gctsi-research.git
   git add -A && git commit -m "..." && git push
   ```

2. **Cloudflare Pages**:
   ```bash
   export CLOUDFLARE_API_TOKEN=$(grep CLOUDFLARE_API_TOKEN ~/.openclaw/workspace/.env.secrets | cut -d= -f2)
   npm run build
   npx wrangler pages deploy dist --project-name gctsi --commit-dirty=true
   ```

- All tokens are in `~/.openclaw/workspace/.env.secrets` — DO NOT ask Roven for them
- ⚠️ Notify Roven before deploying, wait for confirmation

## Tech Stack
- Astro SSG, Cloudflare Pages
- Local path: /Users/roven/Documents/tradfi-seo/gctsi/
- GitHub: gctsi/gctsi-research (public)
