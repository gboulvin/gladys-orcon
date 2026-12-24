# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-11

### Added

- First version of the Orcon integration, created from the Gladys JavaScript template.
- Local control of an Orcon MVS ventilation unit through its ESPHome controller: fan speed (off, 1 to 3), polling, "Test the connection" action.
- Scene trigger "Ventilation speed changed", scene actions "Set/Read the ventilation speed", and a "Ventilation" dashboard widget.
- Manifest texts and documentation in English, French, German and Spanish; new cover image.

### Removed

- The template demo devices, weather driver, scene entries and widget.

[Unreleased]: https://github.com/gboulvin/gladys-orcon/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-orcon/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-orcon/releases/tag/v1.1.0
