# D&D 2024 — Escuelas de magia de mago: traducción al español

**Español** | [English](README.en.md)

<p align="center">
  <img src="docs/foundry/assets/banner-wizard-schools-es.webp" alt="D&D5e Wizard Schools: traducción al español">
</p>

![Foundry minimum](https://img.shields.io/badge/Foundry_min-14.367%2B-green) ![Foundry verified](https://img.shields.io/badge/Foundry_verified-14.371-blue) ![dnd5e minimum](https://img.shields.io/badge/dnd5e_min-6.0.3%2B-blue) ![dnd5e verified](https://img.shields.io/badge/dnd5e_verified-6.1.2-blue) ![Babele minimum](https://img.shields.io/badge/Babele_min-2.9.1%2B-orange) ![PHB 2024 required](https://img.shields.io/badge/PHB_2024-required-orange)

![Foundry VTT](https://img.shields.io/badge/Foundry_VTT-14.367%2B-green) ![dnd5e](https://img.shields.io/badge/dnd5e-6.0.3%2B-blue)
[![Última versión](https://img.shields.io/github/v/release/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es?label=versi%C3%B3n)](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/releases/latest)
[![Descargas totales](https://img.shields.io/github/downloads/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/total?label=descargas%20totales)](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/releases)

Traducción mediante Babele para **D&D 2024 — Wizard Schools**. Traduce las cuatro carpetas y todos los campos visibles de sus 24 documentos por ID estable, sin duplicar el compendio base.

## Estado

La versión **1.14.3** se verificó con Foundry VTT **14.371**, D&D5e **6.1.2**, Wizard Schools **2.14.3**, Babele **2.9.1** y Player’s Handbook 2024 **3.0.0**.

## Requisitos

- Foundry VTT 14.367 o posterior.
- El sistema dnd5e 6.0.3 o posterior.
- `dnd5e-2024-wizard-schools` 2.14.0 o posterior. Usa 2.14.3 para las correcciones de Duplicar Encantamiento y Siervos Muertos Vivientes.
- El módulo oficial PHB 2024, versión 2.2.0 o posterior.
- Babele 2.9.1 o posterior.

## Instalación

Instala desde Foundry usando este manifiesto:

```text
https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/releases/latest/download/module.json
```

## Activación y uso

Activa la traducción, el módulo base, Babele, el PHB 2024 y dnd5e. Selecciona español como idioma de Foundry y recarga el mundo.

## Actualización

Actualiza el módulo base antes que la traducción. Las copias importadas en actores no se sincronizan automáticamente.

## Contenido incluido

Traduce los cuatro directorios y sus 24 documentos, preservando los IDs de documentos, actividades, efectos y avances.

## Limitaciones

Solo traduce los campos visibles; no reemplaza ni duplica los documentos ni modifica datos mecánicos del módulo base.

## Soporte y contribuciones

Comunica incidencias en el [repositorio de la traducción](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/issues).

## Desarrollo

Este repositorio es la plantilla para otras traducciones. Registra únicamente el idioma objetivo en `babele-register.mjs` y conserva todos los IDs en el JSON de traducción. Consulta [CHANGELOG.md](CHANGELOG.md) para el historial de versiones.

## Capturas de pantalla

Las cuatro escuelas de mago incluidas en la traducción:

![Conjurador, Encantador, Nigromante y Transmutador](docs/foundry/assets/four-wizard-schools-es.webp)

Selección de una escuela de mago al alcanzar el nivel 3, con la traducción española activa:

![Selector de escuela de mago de nivel 3 en español](docs/foundry/assets/screenshots/Wizard-level3-choise-school-es.png)

La misma pantalla con el compendio base en inglés:

![Level 3 Wizard school selector in English](docs/foundry/assets/screenshots/Wizard-level3-choise-school-en.png)

Consulta también la [descripción pública para Foundry](docs/foundry/description-foundry.html).

## Licencia y créditos

Consulta [LICENSE.md](LICENSE.md). Las versiones publicadas contienen el ZIP instalable, un `module.json` externo y `SHA256SUMS.txt`.
