# Release checklist

1. Review the manifest and preserve the module's release channel, alias, license and any text-only transformation.
2. Record changes in `Unreleased`; use a new version/tag only when publication is authorized.
3. Run `npm run validate`, `npm test` and `npm run test:release`; run any extra suites listed in the development guide. Report skips explicitly.
4. Commit the intended changes. Build `HEAD` into `tmp/release-check` and verify the ZIP, external manifest and SHA-256 list. `--allow-dirty` previews committed files only; it never packages local edits.
5. Preserve source/translation IDs and bytes. For text-only distributions, verify the existing transformation rather than replacing it with a standard archive.
6. Follow the module-specific tag/URL checks and publication procedure in [DEVELOPER.md](../DEVELOPER.md). Local integration does not publish releases or authorize a push.
