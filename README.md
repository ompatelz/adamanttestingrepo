# Adamant testing repo

A tiny JavaScript shopping cart for testing Adamant's CI repair loop.
No dependencies, server, credentials, or deployment setup.

## Run locally

Requires Node.js 22 or newer.

```sh
npm ci
npm run build
npm test
```

GitHub Actions runs the same commands on pushes and pull requests.
The build checks JavaScript syntax; the twelve tests check cart behavior.

## Repair exercise

The fixture starts with passing tests, then deliberately introduces a
one-line shipping-threshold regression. Shipping must be free for totals
of **500 or more**, and cost **50** below that threshold.

Use the failing CI run to ask Adamant to diagnose the code, verify its fix,
and open and merge its own repair PR. Keep the test expectations intact.
After repair, all twelve tests should pass.

There is no deployment job: this repo only exercises CI and repair PRs.
