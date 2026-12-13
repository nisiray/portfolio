# Portfolio production source

Private build repository for the single-page portfolio. Only dist is served. Keep development archives and private evidence outside this checkout.

Use Node.js 24.x and npm 11. Set PORTFOLIO_ORIGIN to the approved HTTPS origin without a trailing slash. Use `npm ci --ignore-scripts --engine-strict`, `npm run lint`, `npm run build` and `npm run preview`. Preview serves the release on loopback. The production contact form uses Formspree, so intercept submissions for tests.

Every release input requires a matching SHA-256 in release-input/release.json. Review changes to the approved inventory and channels before staging. The repository ignores new release inputs by default. Add only individual approved files. Keep the public CV derivative separate from the original. Preserve complete gallery groups, third-party notices and the Inter OFL. Keep motion sources private and integrated into the website.

Vercel monitors main. Check the commit and production domain in Deployments after a push. Roll back to an earlier verified deployment if needed, then correct main before promoting further changes. Update the production origin and Formspree domain restriction together when changing domains.
