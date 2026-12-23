# RangeFoundry brand

Logos, wordmarks, colors, sizes and type of RangeFoundry and its projects, with the scripts that generate the logos and the token files. Sites install them as the npm package `@rangefoundry/brand` at an exact version; each release publishes that version to npm with provenance (`.github/workflows/release.yml`). The owner publishes the package's first version by hand, from a clone of its release tag: `npm publish --access public --provenance=false`, since provenance comes only from CI. Until then the job skips the package with a warning.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="rangefoundry/rangefoundry-dark.svg">
  <img src="rangefoundry/rangefoundry-light.svg" width="400" alt="RangeFoundry">
</picture>

## Logos

| Icon | Folder | Mark |
|---|---|---|
| <img src="rangefoundry/rangefoundry-icon-1024.png" width="48" alt=""> | `rangefoundry/` | the family: cog with a case head |
| <img src="autolever/autolever-icon-1024.png" width="48" alt=""> | `autolever/` | cog with a lever |
| <img src="workbench/workbench-icon-1024.png" width="48" alt=""> | `workbench/` | cog with a pressure curve |
| <img src="feeder/feeder-icon-1024.png" width="48" alt=""> | `feeder/` | cog with cases |
| <img src="shotbook/shotbook-icon-1024.png" width="48" alt=""> | `shotbook/` | cog with a shot group on a target |

Each folder holds the icon (`-icon.svg`, `-icon-1024.png`) and the wordmark for light and dark backgrounds (`-light.svg`, `-dark.svg`, and 1280 x 640 PNGs; the dark one is the GitHub social preview). Project wordmarks carry "RangeFoundry" small above the project name.

To change a mark, edit `generate.py` and run `python3 generate.py` in the dev container (`.devcontainer/`), which pins the font and render tools so the PNGs come out byte-identical. The dev container needs [Podman](https://podman.io/): Docker rejects its `--userns=keep-id`. Commit the generated files with the script change.

## Colors and type

[`tokens/`](tokens/) is the source of every color and size, in the [Design Tokens Format](https://www.designtokens.org/): OKLCH colors as `oklch` with a hex fallback, type, spacing, radii and pointer sizes. `resolver.json` combines `base`, the `light` and `dark` schemes and the `fine` and `coarse` pointer sizes. `npm run generate` (`scripts/generate.ts`, [Terrazzo](https://terrazzo.app/)) builds the committed files the package ships:

- `css/tokens.css`: the variables (`--surface`, `--ink`, `--space-md`, `--size-field`): light on `:root` (and in print); dark on screen on `data-mantine-color-scheme="dark"` or `data-theme="dark"`, else on the system setting; the coarse-pointer sizes under `pointer: coarse`.
- `index.js` with `index.d.ts`: `colors`, the colors of the light and the dark scheme by role, and `tokens`, every other token by its id, such as `space.md`.

Beside them, by hand:

- `css/fonts.css`: the `@font-face` rules of Albert Sans, the face of `--font-family-ui`, on the files of `fonts/`.
- `css/docusaurus.css`: Infima and Pagefind on the variables; load it after `tokens.css`.
- `css/buildguide.css`: BuildGuide's `--ag-*` colors on the variables; load it after `tokens.css`.

[`examples/index.html`](examples/index.html) renders every color: open it from a clone in a light and a dark system scheme.

| Token | Use |
|---|---|
| `--surface` | page background; `theme-color` `#f6f5f3` (light) and `#121416` (dark) |
| `--surface-alt` | cards, panels, code |
| `--ink` | text, headings and links |
| `--muted` | secondary text |
| `--danger` | errors and destructive actions, always with a word or icon |
| `--success` | passed or done, always with a word or icon |
| `--focus` | 2px focus outline |
| `--accent` | primary buttons, active tab |
| `--accent-hover` | hover; accent text on `--surface-alt` |
| `--accent-tint` | active tab ground |
| `--on-accent` | text on an accent fill |
| `--line` | separators only |
| `--control-line` | edges of inputs and outlined buttons |
| `--select` | selection highlight in drawings (amber) |
| `--warn-text`, `--warn-border`, `--warn-fill` | safety panels only (amber) |


- Base and accent: surface, ink, muted, danger and focus are the base shared with the sister brands. The RangeFoundry blue is the one accent: [Mantine's built-in `blue`](https://mantine.dev/theming/colors/) (shade 8 light, shade 4 dark), the same `primaryColor` the Workbench app uses.
- Links take the text color and stay underlined, also on hover; there is no link color.
- Contrast ([WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA): the generator lints every pair a page draws in both schemes and fails below 4.5:1 for text and 3:1 for control edges, the focus ring and the accent fill.
- Type is Albert Sans (`--font-family-ui`): display 300, body 400, strong 600. Code keeps the site's monospace stack. `fonts/` holds its Latin subsets from [`@fontsource-variable/albert-sans`](https://www.npmjs.com/package/@fontsource-variable/albert-sans) 5.3.1.

### Use the tokens in a site

- Install the package from npm at an exact version, with npm or pnpm alike:

  ```sh
  npm install --save-exact @rangefoundry/brand@<version>
  ```

  It exports `tokens.css`, `fonts.css`, `docusaurus.css`, `buildguide.css`, the constants (`import { colors, tokens } from '@rangefoundry/brand'`), `tokens/*`, `fonts/*` and each logo folder, as in `@rangefoundry/brand/workbench/workbench-light.svg`. `fonts.css` loads `fonts/` by relative path, so a bundler serves both from the site's own origin. A newer palette reaches a site when it moves to a later version.
- Product sites: the AutoLever and Feeder sites keep palettes of their own, in `autolever/autolever-theme.css` and `feeder/feeder-theme.css`. Each defines its tokens for `data-theme="light"` and `"dark"`, as Docusaurus sets them, with the light tokens first. A site imports its theme in place of `tokens.css`.
- Mantine apps (Workbench): the app builds its Mantine theme from `colors` and `tokens`, with `primaryColor: 'blue'`, and loads `tokens.css` and `fonts.css`.

### Move a site from version 2 to version 3

- `tokens.css` moved to `css/tokens.css`; the export `@rangefoundry/brand/tokens.css` stays.
- `--font-sans` is now `--font-family-ui`. New: `--font-family-system`, `--font-size-*`, `--font-heading-*`, `--space-*`, `--radius-*` and `--size-*`.
- The `@font-face` rules moved from `tokens.css` to `fonts.css`: a site that uses `--font-family-ui` loads both.
- The dark scheme applies on `data-mantine-color-scheme="dark"` or `data-theme="dark"`, else on the system setting, through rules instead of `light-dark()`. MkDocs Material's `data-md-color-scheme` no longer switches it. Colors are hex.

### Change a color or size

Edit its token in `tokens/` (`light`, `dark`, or `base` for `--select`; `fine` and `coarse` for pointer sizes) and recompute the `hex` fallback of a color. Run `npm run generate` and commit the generated files; `npm test` fails while they differ from the source or a pair falls below its contrast.

## License

The repository follows the [REUSE](https://reuse.software/) specification: `REUSE.toml` gives the license of every file and `LICENSES/` holds the texts.

| Files | License |
|---|---|
| Tokens, the product themes (`*-theme.css`), examples and docs | MIT |
| Names and logos: the artwork in `rangefoundry/`, `autolever/`, `workbench/`, `feeder/` and `shotbook/`, and `generate.py`, which embeds the logo geometry | no open license: `LicenseRef-Brand` lets you show the unmodified logo to refer to the project |
| The Albert Sans fonts in `fonts/` | SIL Open Font License 1.1 (`fonts/OFL.txt`) |
