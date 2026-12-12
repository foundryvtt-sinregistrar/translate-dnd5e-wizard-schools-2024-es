# Module instructions

- Scope: `translate-dnd5e-wizard-schools-2024-es` only unless additional modules are explicitly authorized. Preserve unrelated local changes.
- Read [DEVELOPER.md](DEVELOPER.md) and [architecture](docs/architecture.md) before functional edits.
- Keep root documentation, `docs/` guides/reports, `dev-tools/` utilities and `tests/` separate. Specialized export/translation manuals remain beside the tools they document.
- New paths use English kebab-case; Python uses snake_case. Preserve published runtime paths, compendium names and module/document/advancement/activity IDs.
- Do not change translations, mechanical data, HTML, UUIDs, mappings, licenses or compatibility declarations during skeleton work.
- Private sources and reports belong in ignored `local/`; temporary files in `tmp/`; release outputs in `dist/`. Do not add proprietary originals, databases, PDFs or generated caches to Git.
- Preserve native Babele registration, language guards and module-specific converters. Do not execute translation generators as validation.
- Run the documented portable and packaging checks; report skipped tests and unavailable sources separately from passes. Local checks do not prove live Foundry compatibility.
- Use Conventional Commits. Do not push, publish or rewrite tags without explicit authorization.
