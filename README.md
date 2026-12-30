# Repository Guidelines

## Project Structure & Module Organization

`server.js` initializes Express, serves the browser UI, mounts the `/api` routers, and exposes the printable invoice endpoint. `config.js` contains shop, tax, coupon, inventory, and port settings. Route handlers live in `routes/`; reusable business logic lives in `lib/`. The static interface is in `public/`, with JavaScript in `public/js/` and styles in `public/css/`. `data/db.json` is the application's writable JSON data store. No test directory is currently present.

## Build, Test & Development Commands

- `npm install` installs the dependencies declared in `package.json` for local development.
- `npm start` starts the Express server; `PORT=3001 npm start` overrides the default port 3000.
- `npm test` currently exits with an error placeholder; it does not run a test suite.

There is no build script. Starting the app and exercising write endpoints can modify `data/db.json`; use a disposable copy of the data for development.

## Coding Style & Naming Conventions

Follow the existing CommonJS style: `require`, `exports`, semicolons, single-quoted strings, and two-space indentation. Use descriptive camelCase names for functions and variables. Keep route modules named for their resource, such as `routes/orders.js`, and put shared calculations in `lib/`. No formatter or linter is configured in `package.json`.

## Testing Guidelines

No test framework or coverage threshold is configured. When adding tests, document how to run them and isolate any data changes from the committed database. Cover order validation, inventory reservation, Khata balances, coupon limits, GST slabs, rounding, and invoice reconciliation where relevant. Avoid treating the existing `npm test` placeholder as a passing check.

## Commit & Pull Request Guidelines

Git history is unavailable in this copy, so an established commit convention cannot be verified. Use concise, descriptive commit subjects. Pull requests should explain the change and its reason, list verification performed, link the relevant issue when available, and include screenshots for visible UI changes. Call out data or configuration changes explicitly.

## Security & Accounting

Do not commit real customer information or new secrets. The current admin key is hard-coded in `config.js`; avoid relying on it as a production security boundary. Checkout pricing and invoice calculations currently differ, so assess both paths and reconciliation reports when changing tax or coupon logic.
