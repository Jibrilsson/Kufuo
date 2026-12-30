# Kufuo public website

[https://kufuo.com](https://kufuo.com) is published from the root of the
`main` branch of `Jibrilsson/Kufuo` by the Vercel project `kufuo`.

## Make a change

1. Start from an up-to-date `main` in this repository. Use Node.js 24 and run `npm ci`.
2. Edit the React application in `src/` and public assets in `public/assets/`.
3. Run `npm run dev` locally and `npm run build` before pushing. The build checks
   the public bundle and writes robots.txt and sitemap.xml from the public routes.
4. Review the Vercel preview for your branch. Merge to `main` and check that the
   production deployment points to the merged commit.

Vercel uses `vercel.json` to serve only `dist/client`. Avoid production CLI deployments
from other checkouts or merging outdated copies of the previous site.
Keep accounts, application data, secrets and local demo content out of this public repository.
The previous application is available in Git history at `db7f180`. Its historical
Supabase migrations remain tracked and are excluded from the website build.
