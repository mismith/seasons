# Maintaining Seasons

- Preserve public season viewing, Facebook login, ticket editing, and the existing interface.
- Firebase project: `firebase-mismith`; Auth tenant: `seasons-jye36`; Realtime Database namespace: `/seasons`.
- Public season records live at `/seasons/seasons`; all other app data and all writes require this app's tenant, matching the original access model.
- Use Node from `.nvmrc`. Install with `npm ci --ignore-scripts --legacy-peer-deps` and `npm --prefix functions ci`.
- Build with `NODE_OPTIONS=--openssl-legacy-provider npm run build`; test schedule imports with `npm --prefix functions test`.
- Deploy only this app with `npx -y firebase-tools@latest deploy --project firebase-mismith --config firebase.consolidated.json --only hosting,functions:seasons`.
- Do not deploy the original root-level database rules to the shared project. Shared rules are managed in the consolidation workspace.
- Facebook redirect login uses the current Hosting domain to work with browser storage restrictions. Register each served domain's `/__/auth/handler` URL in the existing Facebook app and add its hostname to Firebase authorized domains before cutover.
- The legacy NHL HTML scraper returned `Parse Error`. Its replacement uses the NHL JSON feed and preserves the `{datetime, opponent}` schedule-import format and Calgary home-game filtering.
- Keep the source project/domain until real Facebook sign-in, existing records, editing, and schedule import pass live checks.
- Never commit provider secrets, user exports, or private archive files.

## Retirement completed

- Owner Facebook login, existing events, reversible notes editing and schedule import passed; the original `seasons-d6de7` project is retired.
- Earlier pre-retirement gates above have been completed. Deploy only the consolidated site in `firebase-mismith`. Public Facebook App Review remains deferred; owner/admin use is verified.
