# D&D 2024 — Wizard Schools: Spanish Translation

[Español](README.md) | **English**

<p align="center">
  <img src="docs/foundry/assets/banner-wizard-schools-es.webp" alt="D&D5e Wizard Schools: Spanish Translation">
</p>

[![Latest release](https://img.shields.io/github/v/release/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es?label=release)](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/releases/latest)
[![Total downloads](https://img.shields.io/github/downloads/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/total?label=total%20downloads)](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/releases)

Spanish translation for **D&D 2024 — Wizard Schools** using Babele.

## Compatibility

Minimum versions and versions verified with translation release **1.14.3**.

| Component | Minimum version | Verified version |
| --- | --- | --- |
| Foundry VTT | 14.367 | 14.371 |
| dnd5e | 6.0.3 | 6.1.2 |
| Player’s Handbook 2024 | 2.2.0 | 3.0.0 |
| Babele | 2.9.1 | 2.9.1 |
| Wizard Schools (base module) | 2.14.0 | 2.14.3 |

Use base module **2.14.3** for the Split Enchantment and Undead Thralls fixes.

## Installation

1. Install the [base module](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-wizard-schools/blob/main/README.en.md), PHB 2024, and Babele.
2. In Foundry’s Add-on Modules browser, select **Install Module**.
3. Paste this URL into the manifest field and install the translation.

   ```text
   https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/releases/latest/download/module.json
   ```

## Activation and use

1. Open a dnd5e world.
2. Enable the base module, PHB 2024, Babele, and this translation module.
3. Set Foundry’s language to **Spanish (Español)** and reload the world.
4. Open the **D&D 2024 - Escuelas de Mago** compendium and check that the Conjurer’s level 6 feature appears as **Trasposición Benigna**.

## Translation scope

Babele translates **24 documents in 4 folders**. It localizes names, descriptions, and visible text for sources, activities, effects, and advancements. This includes range and target text and the `Subclass Features` advancement title, which appears as `Rasgos de subclase`.

The translation preserves IDs, UUIDs, and mechanical data in the base module’s documents.

[Feature progression table in the base module](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-wizard-schools/blob/main/README.en.md#activation-and-use)

## Screenshots

The four translated Wizard schools.

![Conjurer, Enchanter, Necromancer, and Transmuter](docs/foundry/assets/four-wizard-schools-es.webp)

Picker with the Spanish translation and Babele.

![Level 3 Wizard school picker in Spanish](docs/foundry/assets/screenshots/Wizard-level3-choise-school-es.png)

The same picker with the base compendium in English.

![Level 3 Wizard school picker in English](docs/foundry/assets/screenshots/Wizard-level3-choise-school-en.png)

## Updating

Update the base module first, then the translation. Copies already imported into character sheets retain the data they were imported with. Consult the translated compendium to incorporate changes.

Each release includes the installable ZIP, a `module.json` manifest, and the `SHA256SUMS.txt` checksum file. [Changelog](CHANGELOG.md)

## Limitations

The translation covers this compendium. The dnd5e system text and PHB 2024 compendia require their own translations.

## Support

- [Translation issues](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/issues) for errors in the Spanish text.
- [Base module issues](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-wizard-schools/issues) for problems with feature behavior.
- [Public Foundry package description](docs/foundry/description-foundry.html).

## Development

- [Development and release guide](DEVELOPER.md) with validation steps, including `npm test`.
- [Base module localization and ID contract](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-wizard-schools/blob/main/LOCALIZATION.md).

## License and credits

Translation maintained by `foundryvtt-sinregistrar`. [MIT license](LICENSE.md)
