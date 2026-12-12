# D&D 2024 — Escuelas de magia de mago: traducción al español

**Español** | [English](README.en.md)

<p align="center">
  <img src="docs/foundry/assets/banner-wizard-schools-es.webp" alt="D&D5e Wizard Schools: traducción al español">
</p>

[![Última versión](https://img.shields.io/github/v/release/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es?label=versi%C3%B3n)](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/releases/latest)
[![Descargas totales](https://img.shields.io/github/downloads/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/total?label=descargas%20totales)](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/releases)

Traducción al español mediante Babele para **D&D 2024 — Escuelas de Mago**.

## Compatibilidad

Versiones mínimas y versiones verificadas con la traducción **1.14.3**.

| Componente | Versión mínima | Versión verificada |
| --- | --- | --- |
| Foundry VTT | 14.367 | 14.371 |
| dnd5e | 6.0.3 | 6.1.2 |
| Player’s Handbook 2024 | 2.2.0 | 3.0.0 |
| Babele | 2.9.1 | 2.9.1 |
| Escuelas de Mago (módulo base) | 2.14.0 | 2.14.3 |

Usa el módulo base **2.14.3** para las correcciones de Duplicar Encantamiento y Siervos Muertos Vivientes.

## Instalación

1. Instala el [módulo base](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-wizard-schools/blob/main/README.md), el PHB 2024 y Babele.
2. En el navegador de complementos de Foundry, selecciona **Instalar módulo**.
3. Pega esta URL en el campo del manifiesto e instala la traducción.

   ```text
   https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/releases/latest/download/module.json
   ```

## Activación y uso

1. Abre un mundo de dnd5e.
2. Activa el módulo base, el PHB 2024, Babele y este módulo de traducción.
3. Selecciona **Español** como idioma de Foundry y recarga el mundo.
4. Abre el compendio **D&D 2024 - Escuelas de Mago** y comprueba que el rasgo de nivel 6 del Conjurador aparece como **Trasposición Benigna**.

## Alcance de la traducción

Babele traduce **24 documentos en 4 carpetas**. Localiza los nombres, las descripciones y los textos visibles de la fuente, las actividades, los efectos y los avances. Esto incluye los textos de alcance y objetivo y el título de avance `Subclass Features`, que se muestra como `Rasgos de subclase`.

La traducción conserva los identificadores, los UUID y los datos mecánicos de los documentos del módulo base.

[Tabla de rasgos por nivel en el módulo base](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-wizard-schools/blob/main/README.md#activación-y-uso)

## Capturas de pantalla

Las cuatro escuelas de mago traducidas.

![Conjurador, Encantador, Nigromante y Transmutador](docs/foundry/assets/four-wizard-schools-es.webp)

Selector con la traducción al español y Babele.

![Selector de escuela de mago de nivel 3 en español](docs/foundry/assets/screenshots/Wizard-level3-choise-school-es.png)

El mismo selector con el compendio base en inglés.

![Selector de escuela de mago de nivel 3 en inglés](docs/foundry/assets/screenshots/Wizard-level3-choise-school-en.png)

## Actualización

Actualiza primero el módulo base y después la traducción. Las copias ya importadas en fichas conservan los datos con los que se importaron. Consulta el compendio traducido para incorporar los cambios.

Cada publicación incluye el ZIP instalable, un manifiesto `module.json` y el archivo de sumas `SHA256SUMS.txt`. [Historial de cambios](CHANGELOG.md)

## Limitaciones

La traducción se limita a este compendio. Los textos del sistema dnd5e y de los compendios del PHB 2024 requieren su propia traducción.

## Soporte

- [Incidencias de traducción](https://github.com/foundryvtt-sinregistrar/translate-dnd5e-wizard-schools-2024-es/issues) para errores en los textos en español.
- [Incidencias del módulo base](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-wizard-schools/issues) para problemas con el funcionamiento de los rasgos.
- [Descripción pública para Foundry](docs/foundry/description-foundry.html).

## Desarrollo

- [Guía de desarrollo y publicación](DEVELOPER.md) con los pasos de validación, incluido `npm test`.
- [Contrato de localización e identificadores del módulo base](https://github.com/foundryvtt-sinregistrar/dnd5e-2024-wizard-schools/blob/main/LOCALIZATION.md).

## Licencia y créditos

Traducción mantenida por `foundryvtt-sinregistrar`. [Licencia MIT](LICENSE.md)
