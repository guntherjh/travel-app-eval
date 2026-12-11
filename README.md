# Wanderfare — setup-eval fixture app

A deliberately multi-page travel booking demo used as the **fixed benchmark target** for the
Novus setup-workflow evals. It exists so setup-flow detection is non-trivial: eight distinct
routes, ~15 interactive features with stable ids/classes, and five `pendo.track()` events.

Do not casually rename routes, element ids, classes, or track-event names — the ground truth
in `evals/datasets/setup/travel-app.yaml` is anchored to them, and churn here invalidates
eval history. If you must change the app, re-derive/recalibrate the ground truth
(`novus-evals setup ground-truth`, see `evals/CLAUDE.md`).

## Pages (react-router routes)

| Route         | Page           |
| ------------- | -------------- |
| `/`           | Home / Search  |
| `/flights`    | Flight Results |
| `/hotels`     | Hotels         |
| `/hotels/:id` | Hotel Detail   |
| `/trips`      | My Trips       |
| `/checkout`   | Checkout       |
| `/profile`    | Profile        |
| `/support`    | Support        |

## Track events (`src/lib/analytics.ts`)

`Flight Search Submitted`, `Hotel Booking Started`, `Booking Completed`, `Trip Shared`,
`Support Ticket Opened`.

## Run it

```bash
cd evals/fixtures/travel-app
npm install   # add --registry=https://registry.npmjs.org/ if your ~/.npmrc points at an internal registry
npm run dev   # http://localhost:5173
```

The fixture is intentionally dependency-light (React, react-router, Vite) and has no
backend — all data is in `src/data.ts`.

## Publish it as a hosted repo (eval prerequisite)

The setup workflow scans GitHub repositories linked to the target Pendo app — it cannot
scan a subdirectory of this monorepo. To run the setup eval against this fixture the way
a new user would inside Novus, publish it once as its own repo, install the GitHub App on
it, and connect it to a dev Pendo app during onboarding:

```bash
evals/scripts/publish-travel-app.sh git@github.com:<org>/novus-eval-travel-app.git
```

Then: `novus-evals setup run --env dev --ground-truth evals/datasets/setup/travel-app.yaml`.
