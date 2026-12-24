# Changelog

## [3.3.0](https://github.com/RangeFoundry/brand/compare/v3.2.0...v3.3.0) (2026-12-23)


### Features

* add a success color ([#33](https://github.com/RangeFoundry/brand/issues/33)) ([3e40b26](https://github.com/RangeFoundry/brand/commit/3e40b26a4d4515c2771e3348730fa29b4ef71e58))

## [3.2.0](https://github.com/RangeFoundry/brand/compare/v3.1.0...v3.2.0) (2026-12-22)


### Features

* arrange the Shotbook shots around the bullseye ([#31](https://github.com/RangeFoundry/brand/issues/31)) ([cdadd1a](https://github.com/RangeFoundry/brand/commit/cdadd1a570ed2e4d84063a0e5421ceaba6956b34))


### Bug fixes

* **generate:** fail without Fira Sans, run reuse lint in CI and name Podman ([#30](https://github.com/RangeFoundry/brand/issues/30)) ([455c25a](https://github.com/RangeFoundry/brand/commit/455c25a5b0673d0d5565e2a5ee40654eceda37b5))

## [3.1.0](https://github.com/RangeFoundry/brand/compare/v3.0.0...v3.1.0) (2026-12-21)


### Features

* add the Shotbook mark, the cog with a shot group on a target ([#27](https://github.com/RangeFoundry/brand/issues/27)) ([1fc3aa5](https://github.com/RangeFoundry/brand/commit/1fc3aa536b4124352e67ec77585ea08907de26aa))

## [3.0.0](https://github.com/RangeFoundry/brand/compare/v2.1.0...v3.0.0) (2026-12-18)


### ⚠ BREAKING CHANGES

* tokens.css is generated from tokens/ and moves to css/tokens.css (the export @rangefoundry/brand/tokens.css stays). --font-sans is renamed --font-family-ui. The @font-face rules of Albert Sans move to fonts.css. The dark scheme applies on data-mantine-color-scheme="dark" or data-theme="dark", else on the system setting, instead of light-dark(); MkDocs Material's data-md-color-scheme no longer switches it.

### Features

* generate the tokens as CSS and typed constants, with the Docusaurus and BuildGuide mappings ([4864483](https://github.com/RangeFoundry/brand/commit/4864483c70d73435b853e3a77c4ef81d3da3923a))
* publish @rangefoundry/brand to npm with provenance ([#20](https://github.com/RangeFoundry/brand/issues/20)) ([cd7973b](https://github.com/RangeFoundry/brand/commit/cd7973ba1e754689d018d9bc60666a283909a3a3))

## [2.1.0](https://github.com/RangeFoundry/brand/compare/v2.0.0...v2.1.0) (2026-12-18)


### Features

* ship the AutoLever and Feeder site themes ([#18](https://github.com/RangeFoundry/brand/issues/18)) ([dab7970](https://github.com/RangeFoundry/brand/commit/dab7970a988d14d80e708f84cb03412971539284))
* ship the tokens and logos as @rangefoundry/brand, released by tag ([#16](https://github.com/RangeFoundry/brand/issues/16)) ([163bb2b](https://github.com/RangeFoundry/brand/commit/163bb2b54f859d21ab6164305990199eb8754939))
