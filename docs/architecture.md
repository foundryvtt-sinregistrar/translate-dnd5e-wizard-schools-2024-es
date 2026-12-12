# Translation module architecture

`translate-dnd5e-wizard-schools-2024-es` is a Babele translation module, not a copy of the official product. The unchanged [manifest](../module.json) defines identity, dependencies and compatibility.

## Runtime boundaries

- [compendium/](../compendium/): 1 JSON translation catalogs. Keep names, identifiers, mappings and mechanical content unchanged.
- [lang/](../lang/): interface localization declared in the manifest.
- [scripts/](../scripts/): registration and module-specific localization behavior.
- Manifest entry points: `scripts/converters.mjs`, `scripts/babele-register.mjs`.

Keep the existing Babele lifecycle, locale handling and converters. Source products remain separate dependencies. Already imported documents may need independent verification; portable tests do not establish live-world behavior.

## Development boundaries

Build tools belong in `dev-tools/build/`, read-only checks in `dev-tools/validation/`, optional generators in their specialized tool directories, and automated suites in `tests/`. General reports are under `docs/reports/`; specialized export/translation manuals remain alongside their tools where needed.

The [development guide](../DEVELOPER.md) preserves module-specific release channels, aliases, exceptions, source requirements and prior validation evidence. See the [release checklist](release-checklist.md) for the common review steps.
