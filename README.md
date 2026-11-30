<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/wordmark-dark.svg" />
    <img src="public/brand/wordmark-light.svg" alt="The Word per Minute" width="520" />
  </picture>
</h1>

<p align="center">
  A scripture-first typing practice app for slowing down and engaging more closely with Bible passages.
</p>

<p align="center">
  <strong><a href="https://thewordperminute.com/">Use The Word per Minute</a></strong>
</p>

![The Word per Minute home page](docs/images/home-page.png)

This repository contains the application source code, Supabase schema, bundled scripture data, and technical documentation behind the public application.

## Project Status

The Word per Minute is an independently developed personal project currently in public alpha. The core reading, practice, account, and cloud-storage flows are functional, while the product continues to evolve toward a more complete and reliable release.

Current priorities and known limitations are tracked in [`docs/product-status.md`](docs/product-status.md).

## Core Capabilities

- Practice curated or personally saved Bible passages through an inline typing surface.
- Read locally bundled World English Bible chapters and select verse ranges.
- Save passages in the current browser as a guest or sync them through an account.
- Track WPM, accuracy, completed attempts, and all-time account progress.
- Add optional reflections to signed-in practice history.
- Reopen saved passages in their original Bible context.
- Use a keyboard-focused interface with light and dark themes.

## Product Preview

Practice opens ready for typing, with a caret and live feedback on speed, accuracy, and progress. Use Tab then Enter to restart while typing. Finishing a passage shows your final WPM, accuracy, and elapsed time.

![Practice page ready for typing with a visible caret and live metrics](docs/images/practice-page.jpg)

## Technology

| Area                          | Technology                                                                            |
| ----------------------------- | ------------------------------------------------------------------------------------- |
| Application                   | React, TypeScript, and Vite                                                           |
| Routing                       | React Router                                                                          |
| Interface                     | Tailwind CSS, Headless UI, Heroicons, self-hosted Instrument Sans, and Source Serif 4 |
| Authentication and cloud data | Supabase Auth and Postgres                                                            |
| Hosting                       | Vercel                                                                                |

## Local Development

### Requirements

- Node.js 22.22.0 or newer for local development and builds
- npm
- A Supabase project configured for authentication and account-owned data

Node.js runs the project's development and build tooling. The production application is a client-side React build and does not use a custom Node backend.

### Setup

Install dependencies:

```powershell
npm install
```

Create your local environment file:

```powershell
Copy-Item .env.example .env.local
```

Add the browser-safe values from your Supabase project:

```txt
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Do not expose a Supabase secret key through a `VITE_` environment variable. The publishable key is intended for browser use when account-owned tables are protected by Row Level Security.

In the Supabase SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql) to create the account-owned tables, database functions, grants, and Row Level Security policies required by the app.

Configure the Supabase Site URL and allowed redirect URLs for the environment you are using. See [Authentication URLs](docs/data-and-security.md#authentication-urls) for the current local and production values.

Start the development server:

```powershell
npm run dev
```

Open the local URL shown by Vite, normally `http://localhost:5173`.

## Available Scripts

| Command                | Purpose                                                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run dev`          | Start the Vite development server.                                                                                                               |
| `npm run build`        | Type-check and create the production build.                                                                                                      |
| `npm run format`       | Format supported project files with Prettier.                                                                                                    |
| `npm run format:check` | Check formatting without changing files.                                                                                                         |
| `npm run lint`         | Run ESLint across the repository.                                                                                                                |
| `npm run test`         | Run the Vitest test suite once.                                                                                                                  |
| `npm run test:watch`   | Run Vitest in watch mode during development.                                                                                                     |
| `npm run preview`      | Preview the production build locally.                                                                                                            |
| `npm run import:bible` | Download and rebuild the bundled public-domain Bible data. This maintenance command replaces the generated WEB data under `src/data/bibles/web`. |

## Repository Structure

```txt
src/app         Application routing, providers, and global shell
src/app/routes  Route folders containing composition, page UI, and URL state
src/features    Product behaviour, components, hooks, and persistence contracts
src/components  Reusable UI primitives
src/lib         Supabase infrastructure and Bible content services
src/types       Cross-feature TypeScript contracts
src/utils       Generic cross-feature utilities
src/data        Bundled Bible and translation data
supabase        Postgres schema, functions, grants, and RLS policies
docs            Architecture, data/security, and product documentation
```

## Documentation

- [System architecture](docs/architecture.md)
- [Data storage and security](docs/data-and-security.md)
- [Product status and roadmap](docs/product-status.md)
- [Release history](CHANGELOG.md)

## Production

The public application is hosted on Vercel at [thewordperminute.com](https://thewordperminute.com/). Vercel builds the Vite application into `dist` and uses `vercel.json` to support direct navigation and refreshes across client-side routes.

Production requires `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in the Vercel environment.

## Project Ownership and Contributions

This repository is public for transparency, technical documentation, and development history. It is not currently maintained as a community open-source project, and no open-source licence has been selected.

Contribution and licensing guidelines may be introduced in the future as the project matures.
