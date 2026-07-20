# Contributing

Thanks for taking the time to contribute!

## Getting started

1. Use **Node.js >= 20**.
2. Install dependencies: `npm install`.
3. Build the library: `npm run build`.
4. Run the tests: `npm run test:ci`.

## Development workflow

- The library source lives in `projects/core-angular-library/src`. The public API is
  re-exported from `public-api.ts` — anything consumers should use must be exported there.
- Keep changes typed and covered by tests where it makes sense. Specs are colocated as
  `*.spec.ts` and run with Karma + Jasmine (`ChromeHeadless` in CI).
- Lint before committing: `npm run lint` (a pre-commit hook runs `lint-staged`).

## Commits & pull requests

- Write clear, focused commits and open a PR against `main`.
- Please open an issue first for large or breaking changes.

## Releasing

The package is published from `dist/core-angular-library`. Bump the version in
`projects/core-angular-library/package.json`, tag it and push the tag — the
GitHub Actions workflow publishes to npm:

```bash
git tag -a vX.Y.Z -m "vX.Y.Z"
git push git-open main vX.Y.Z
```
