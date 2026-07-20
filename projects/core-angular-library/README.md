# Core Angular Library

[![CI](https://github.com/frax93/core-angular-library/actions/workflows/ci.yml/badge.svg)](https://github.com/frax93/core-angular-library/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@frank.md93/core-angular-library.svg)](https://www.npmjs.com/package/@frank.md93/core-angular-library)
[![license](https://img.shields.io/npm/l/@frank.md93/core-angular-library.svg)](./LICENSE)

Shared Angular library for **Module Federation micro-frontend** architectures. It
provides the plumbing needed to load and integrate remote applications, a typed
HTTP layer, authorization utilities, and a set of UI models built around the
[Bootstrap Italia](https://italia.github.io/bootstrap-italia/) design system.

## Features

- **Dynamic loaders** — load remote components (v1/v2/v3), services and configuration
  exposed via Webpack Module Federation, with a shared runtime cache.
- **HTTP layer** — abstract remote calls, response models, transformers, enums and a
  request cache service.
- **Authorization** — an auth guard, an `*appIfAuth` directive, an authorization pipe
  and helpers to build permission keys.
- **UI view-models** — strongly-typed models for Bootstrap Italia components (accordion,
  cards, charts, maps, PDF viewer, tables, stepper, navbar, footer, forms…).
- **Interfaces** — framework-agnostic contracts (HTTP client, event bus, authentication,
  storage, responsive, ability) so your app can provide its own implementations.
- **Utilities** — filter builders (incl. Mongo/date), blob download helpers, constants
  and enums.

## Requirements

| Technology | Version |
| ---------- | ------- |
| Angular    | >= 18.2 |
| Node.js    | >= 20   |
| TypeScript | >= 5    |

## Installation

```bash
npm install @frank.md93/core-angular-library
```

Install the peer dependencies your app actually uses (e.g. `luxon`, `chart.js`,
`leaflet`, `ng2-pdfjs-viewer`, `@angular-architects/module-federation-tools`).

## Usage

```ts
import {
  DynamicServiceLoader,
  AuthorizationUtils,
  AuthenticationInterface,
} from '@frank.md93/core-angular-library';

// Build authorization keys: ['ORDERS_VIEW', 'ORDERS_INSERT', 'ORDERS_UPDATE']
const keys = AuthorizationUtils.generateAuthorizationsFromKeys('ORDERS');

// Resolve a remotely-loaded service by name
const auth = DynamicServiceLoader.getInstance().get<AuthenticationInterface>(
  'authenticationService',
);
```

The authentication and user models are generic — parameterize them with your own
user shape:

```ts
import { AuthenticationInterface } from '@frank.md93/core-angular-library';

interface MyUser {
  authorizations: string[];
  email: string;
}

const auth = loader.get<AuthenticationInterface<MyUser>>('authenticationService');
```

## Development

```bash
npm install
npm run build   # ng build core-angular-library (ng-packagr) -> dist/core-angular-library
npm test        # Karma + Jasmine (ChromeHeadless in CI)
npm run lint
```

The package is published from `dist/core-angular-library`:

```bash
npm run build
cd dist/core-angular-library && npm publish
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE) © Francesco Murador
