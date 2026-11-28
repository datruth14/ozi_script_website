# oziScript website

The Next.js site served at [ozi-script.14eter.org](https://ozi-script.14eter.org). It is a React Native.dev-inspired documentation site for the [oziScript PHP framework](https://github.com/datruth14/oziScript).

## Routes

- `/` — landing page with hero, code sample, device mockup, features, CLI and release status
- `/docs` — quickstart, routing, widgets, CLI, configuration and testing
- `/components` — oziDependency widget catalog and React ports
- `/apis` — backend calls, JSON endpoints, OziDevice, security and errors
- `/architecture` — lifecycle, cores, PSR-4, services, database, migrations and native builds
- `/releases`, `/updates` — current release snapshot and full changelog
- `/showcase`, `/blog`, `/community`, `/contributing` — supporting docs pages
- `/dashboard`, `/widget` — short reference pages using the new docs shell
- `/api/ping` — live JSON endpoint

## oziDependency widget ports

The PHP framework calls the real widgets from [oziDependencies](https://github.com/datruth14/oziDependencies). Vercel cannot execute PHP widgets, so this site ports their patterns into React:

| Dependency widget | React component |
| --- | --- |
| `heroSection49()` | `OziHero49` |
| `navBarStyle2()` + `navBar2()` | `OziNavbar` |
| `cardItemStyle()` + `cardItem()` | `OziCardItem` |
| `fab()` | `OziFloatingAction` |

`linkTo.php` is intentionally not installed in the framework because it collides with the core `linkTo()` helper.

Release facts are kept in `src/lib/updates.ts` and shared between the homepage, `/releases` and `/updates`. The framework repo is the source of truth for code and CI; this repo is the deployed documentation surface.

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

Changes pushed to `main` are deployed by Vercel.
