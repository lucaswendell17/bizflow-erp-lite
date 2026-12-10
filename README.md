# BizFlow ERP Lite

A lightweight ERP web application built with **Angular** and **TypeScript**, focused on real-world business rules: customers, inventory, sales orders and invoicing.

> Status: in development (M0 - project setup).

## Tech Stack

- Angular 22 (standalone components, signals)
- TypeScript (strict mode)
- SCSS
- json-server (mock REST API)
- Vitest (unit tests)
- ESLint, Prettier, Husky and lint-staged

## Getting Started

Requires Node.js 22.22.3 or later in the 22.x line, 24.15.0 or later in the 24.x line, or Node.js 26+. CI uses Node.js 26.

Install the dependencies from the lockfile:

```bash
npm ci
```

Start the app and mock API in separate terminals:

```bash
npm run api   # mock REST API on http://localhost:3001
npm start     # app on http://localhost:4200
```

The mock API serves sample customers at `http://localhost:3001/customers`.

## Scripts

| Command                     | Description          |
| --------------------------- | -------------------- |
| `npm test -- --watch=false` | Run unit tests once  |
| `npm run lint`              | Lint the application |
| `npm run format:check`      | Check formatting     |
| `npm run format`            | Apply formatting     |
| `npm run build`             | Build for production |

GitHub Actions runs the formatting check, lint, unit tests and production build on pull requests and pushes to `main`.

## Roadmap

- [x] M0: Project setup
- [ ] M1: App shell and routing
- [ ] M2: Customers CRUD
- [ ] M3: Authentication (JWT)
- [ ] M4: Products and inventory
- [ ] M5: Sales orders and invoices
- [ ] M6: Dashboard and deploy
- [ ] M7: Real backend
- [ ] M8: Performance and polish
