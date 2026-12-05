# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.1.0] - 2026-12-03

### Changed

- The interface uses the Caido design system, so colours, type and spacing match Caido and follow the active theme, including light mode.

### Fixed

- Caido froze for seconds while CSP Auditor analysed traffic in the background, even on other pages. Updates now refresh the table only while its page is open, at most once a second, and the table shows 50 rows per page by default [#104](https://github.com/caido-community/csp-auditor/issues/104)

## [1.0.2] - 2026-01-02

### Changed

- The bypass database is generated from its TSV source and bundled as inline data [#89](https://github.com/GangGreenTemperTatum/csp-auditor/pull/89)

## [1.0.1] - 2025-10-03

### Changed

- Analysis updates arrive through a backend event instead of polling [#29](https://github.com/GangGreenTemperTatum/csp-auditor/pull/29)

## [1.0.0] - 2025-09-06

### Added

- Initial release

[2.1.0]: https://github.com/caido-community/csp-auditor/compare/2.0.1...2.1.0
[1.0.2]: https://github.com/caido-community/csp-auditor/compare/1.0.1...1.0.2
[1.0.1]: https://github.com/caido-community/csp-auditor/compare/1.0.0...1.0.1
[1.0.0]: https://github.com/caido-community/csp-auditor/releases/tag/1.0.0
