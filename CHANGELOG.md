# Changelog

## [Unreleased]

- Expose common npm validation, behavior tests and release commands without adding dependencies; validate JSON and declared entry points in CI.

- Separate build tools and update tests, CI and maintenance references; retain historical-ref profile support and module-specific release behavior.

- Standardize documentation layout and module instructions; preserve translation content, runtime paths and release-specific contracts.

## [1.14.3] - 2026-12-10

### Changed

- Compatibilidad verificada con Foundry VTT 14.371, D&D5e 6.1.2, Wizard Schools 2.14.3, Babele 2.9.1 y Player’s Handbook 2024 3.0.0.
- GitHub Actions comprueba los 24 documentos, las 4 carpetas y los identificadores de actividades, efectos y avances contra Wizard Schools 2.14.3.

## [1.14.2] - 2026-12-09

### Fixed

- La actividad de Trasposición Benigna muestra «Usar» en español.

### Changed

- Compatibilidad probada con Foundry VTT 14.371, D&D5e 6.1.2 y Escuelas de Mago 2.14.2.

## [1.14.1] - 2026-11-27

### Changed

- Compatibilidad verificada con Foundry VTT 14.370 y D&D5e 6.1.1.

### Fixed

- Excluida la documentación de desarrollo del ZIP para respetar la lista de archivos admitidos por el constructor.

## [1.14.0] - 2026-10-27

### Changed

- Compatibilidad verificada con Foundry VTT 14.369 y D&D5e 6.0.6.

## [1.0.1] - 2026-10-05

### Fixed

- Compatibilidad de avances con arrays heredados y objetos indexados por ID en dnd5e 6.x; se conserva el contenedor y solo se traducen etiquetas y pistas, sin fusionar mecánicas.

### Added

- Pruebas de regresión y evidencia de validación en `docs/reports/compatibility-6x-validation.md`.


- Renamed the module and repository to `translate-dnd5e-wizard-schools-2024-es`.
- Require D&D 2024 SubClasses - Wizard Schools 2.14.0 or newer.

## [1.0.0] - 2026-10-03

### Added

- Initial Spanish Babele translation for the English canonical Wizard Schools compendium.
- Covers all 24 documents, four folders, activities, effects, and advancement titles by stable ID.

