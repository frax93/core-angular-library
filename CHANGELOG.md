# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-07-20

### Changed

- Release-pipeline smoke test: patch bump to verify the `v*` tag → npm publish
  (with provenance) workflow end-to-end.

## [0.1.0] - 2026-07-20

First public open-source release under the `@frank.md93` scope.

### Added

- MIT license, package metadata (`repository`, `homepage`, `bugs`, `keywords`), and
  `publishConfig` for public npm publishing.
- Test suite (Karma + Jasmine, ChromeHeadless in CI).
- `.github/` automation: CI, npm publish on `v*` tags (with provenance), CodeQL and
  Dependabot; PR/issue templates; `SECURITY.md`; `CONTRIBUTING.md`.

### Changed

- Renamed package scope to `@frank.md93/core-angular-library`.
- Made authentication/authorization contracts generic (`AuthData<TUser>`,
  `AuthenticationInterface<TUser>`, `AuthUser.authorizations`) instead of a proprietary
  user schema.
- Generalized `AppConfig` (remote apps are addressed via the index signature; removed
  hard-coded application names).
- Generalized `HeaderProperties`/`FooterProperties` (`OrganizationInfo`,
  `organization`, `organizationName`, `hasInstitutionalLogos`).
- `AuthorizationUtils.generateAuthorizationsFromKeys` and the authorization interface now
  take plain scope strings.
- Documentation rewritten in English.

### Removed

- Removed internal/private artifacts: `.npmrc` (internal registry + credentials) and a
  broken `release-it` configuration.
- Removed domain-specific types and enums (proprietary user/profile schema, `Ambito`,
  `EnteInfo`, `codiceFiscale`, application-specific config fields).

### Security

- Removed hard-coded private registry credentials that were previously tracked in `.npmrc`.
