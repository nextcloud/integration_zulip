# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

## [Unreleased]

## [2.4.0] - 2026-12-17

### Added

- Log account connections and disconnections to the admin audit log. [#174](https://github.com/nextcloud/integration_zulip/pull/174) @AndyScherzinger
- Add release relay CI workflow job. [#165](https://github.com/nextcloud/integration_zulip/pull/165) @AndyScherzinger

### Changed

- Support Nextcloud 36 (`max-version` bumped to 36), update dependencies (including Psalm 7), and update workflows. [#173](https://github.com/nextcloud/integration_zulip/pull/173) @lukasdotcom

### Fixed

- Use positional placeholders in translatable strings with multiple `%s`. [#169](https://github.com/nextcloud/integration_zulip/pull/169) @rakekniven

## [2.3.0] - 2026-06-22

### Added

- Dashboard widget displaying latest/unread Zulip messages. #126

### Changed

- Bump max supported Nextcloud version to 35. #135
- Update npm packages. #110 #111 #112 #113 #117 #118 #119 #122 #124 #125 #127 #129 #134

## [2.2.0] - 2026-04-13

### Changed

- Bump max supported Nextcloud version to 34. #92
- Migrate to Vue 3. #85
- Update npm packages. #84 #86 #88 #89 #90 #91 #93 #94 #95 #96 #97 #98 #99 #101 #105 #106 #108
- Update composer packages. #87

### Fixed

- Breaking change in file actions. #92

## [2.1.0] - 2025-12-19

### Changed

- Mark unified search provider as external. #82

## [2.0.0] - 2025-12-18

### Changed

- Update file action contexts for Nextcloud 33. #79
- Bump min supported Nextcloud version to 33. #79

### Fixed

- Clarify source code license. #36

## [1.1.5] - 2025-12-17

### Changed

- Update settings dialog text. #78
- Update npm packages. #75 #76 #77

### Fixed

- Rebuild settings dialog for Nextcloud 33. #78

## [1.1.4] - 2025-11-21

### Changed

- Bump max supported Nextcloud version to 33.
- Update npm packages. #63 #65 #66 #68 #69 #70 #71 #73

## [1.1.3] - 2025-07-22

### Changed

- Update npm packages. #59 #60

### Fixed

- Revert "revert outlining key icon". #61

## [1.1.2] - 2025-07-08

### Fixed

- Revert outlining key icon. #56

## [1.1.1] - 2025-07-03

### Changed

- Switch to outlined icons. #53
- Bump max supported Nextcloud version to 32.
- Update npm packages. #39 #41 #42 #43 #46 #48 #49 #52
- Update PHP packages. #44

## [1.1.0] - 2025-01-23

### Added

- Search and return Zulip messages in unified search results. #33

### Changed

- Multiple dependency upgrades. #37

### Fixed

- Enable translation updates from Transifex.

## [1.0.5] - 2024-11-22

### Added

- Password confirmation for sensitive configuration changes. #29

### Changed

- Bump max supported Nextcloud version to 31.
- Multiple dependency upgrades. #28

### Fixed

- Query parameter formatting for API requests. #31
- Removal of stored secrets from front-end. #29
- Encryption of stored API key. #24

## [1.0.4] - 2024-10-01

### Changed

- Bump @nextcloud/webpack-vue-config from 6.1.0 to 6.1.1. #22

## [1.0.3] - 2024-09-20

### Changed

- Multiple dependency upgrades. #20

## [1.0.2] - 2024-09-16

### Added

- Donation links to app metadata.

## [1.0.1] - 2024-08-22

### Changed

- Multiple dependency upgrades. #8

### Fixed

- Channel topic validation on submit. #9
- Channel type check on channel change. #7

## [1.0.0] - 2024-07-22

### Added

- Upload selected Nextcloud files to configured Zulip instance.

[Unreleased]: https://github.com/nextcloud/integration_zulip/compare/v2.4.0...HEAD
[2.4.0]: https://github.com/nextcloud/integration_zulip/releases/tag/v2.4.0
[2.3.0]: https://github.com/nextcloud/integration_zulip/releases/tag/v2.3.0
[2.2.0]: https://github.com/nextcloud/integration_zulip/releases/tag/v2.2.0
[2.1.0]: https://github.com/nextcloud/integration_zulip/releases/tag/v2.1.0
[2.0.0]: https://github.com/nextcloud/integration_zulip/releases/tag/v2.0.0
[1.1.5]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.1.5
[1.1.4]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.1.4
[1.1.3]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.1.3
[1.1.2]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.1.2
[1.1.1]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.1.1
[1.1.0]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.1.0
[1.0.5]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.0.5
[1.0.4]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.0.4
[1.0.3]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.0.3
[1.0.2]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.0.2
[1.0.1]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.0.1
[1.0.0]: https://github.com/nextcloud/integration_zulip/releases/tag/v1.0.0
