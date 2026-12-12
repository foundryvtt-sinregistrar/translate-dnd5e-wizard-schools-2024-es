# Development and release guide

## Common module skeleton

See [architecture](docs/architecture.md) and the [release checklist](docs/release-checklist.md). Essential documentation stays at the root; general reports are in `docs/reports/`; specialized export/translation manuals stay beside their tools. Private sources are ignored, never distribution content. New private material uses `local/`, temporary output `tmp/`, releases `dist/`.

The standard commands are `npm run validate`, `npm test`, `npm run test:release` and `npm run build:release -- --ref HEAD --dist tmp/release-check`. In PowerShell use `npm.cmd` if `npm.ps1` is blocked. Node 24, Python 3.11+ and Git suffice for portable checks; private sources and adjacent modules may enable additional integration tests.

This structural update preserves runtime, translations, manifest, publication contracts and the historical guidance below. Compatibility numbers in older evidence are not new verification; the current manifest is authoritative. A local installation is not an active-world test.


## Checks

Run these commands from the repository root:

```sh
npm test
npm run test:release
python -B dev-tools/buildScripts/build_release.py --dist dist
```

The builder creates a versioned ZIP, the ZIP referenced by `module.json`, an external manifest, and `SHA256SUMS.txt`. It reads from a committed Git reference, so an ordinary build requires a clean working tree. Use `--ref <commit-or-tag>` to inspect another revision.

GitHub Actions checks the Spanish compendium against Wizard Schools v2.14.3 using the base module’s localization validator. Update that checkout and the verified base-module version in the manifest together.

## Release procedure

1. Move completed notes from `[Unreleased]` to `[X.Y.Z] - YYYY-MM-DD` in `CHANGELOG.md`.
2. Set the same `X.Y.Z` version in `module.json` and its versioned `download` URL.
3. Commit the changes and run the checks above.
4. Create and push the annotated tag `vX.Y.Z` on that commit.
5. The GitHub release workflow validates the tag, then creates a draft release with the ZIP, `module.json`, and checksum file. Review the draft and publish it.

Never change document IDs, UUIDs, activity IDs, effect IDs, advancement IDs, module IDs, or the compendium filename as part of a translation release.
