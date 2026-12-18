# RangeFoundry brand

Logos, wordmarks, colors and type of RangeFoundry and its projects, with the script that generates the logos. Sites install them as the npm package `@rangefoundry/brand` at an exact version; each release publishes that version to npm with provenance (`.github/workflows/release.yml`). The owner publishes the package's first version by hand, from a clone of its release tag: `npm publish --access public --provenance=false`, since provenance comes only from CI. Until then the job skips the package with a warning.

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

Each folder holds the icon (`-icon.svg`, `-icon-1024.png`) and the wordmark for light and dark backgrounds (`-light.svg`, `-dark.svg`, and 1280 x 640 PNGs; the dark one is the GitHub social preview). Project wordmarks carry "RangeFoundry" small above the project name.

To change a mark, edit `generate.py` and run `python3 generate.py` in the dev container (`.devcontainer/`), which pins the font and render tools so the PNGs come out byte-identical. Commit the generated files with the script change.

## Colors and type

[`tokens.css`](tokens.css) holds the colors, for a light and a dark scheme, and the font every RangeFoundry site uses. [`examples/index.html`](examples/index.html) renders every token: open it from a clone in a light and a dark system scheme.

| Token | Use |
|---|---|
| `--surface` | page background; `theme-color` `#f6f5f3` (light) and `#121416` (dark) |
| `--surface-alt` | cards, panels, code |
| `--ink` | text, headings and links |
| `--muted` | secondary text |
| `--danger` | errors and destructive actions, always with a word or icon |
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
- Contrast ([WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA): the header of `tokens.css` lists, for both schemes, the ratios of `--ink`, `--muted`, `--danger`, `--accent`, `--focus` and `--control-line` on `--surface` and of `--on-accent` on `--accent`. For the light scheme only, it also lists accent text (`--accent-hover`) on `--surface-alt`. Other pairs need their own check.
- Type is Albert Sans (`--font-sans`): display 300, body 400, strong 600. Code keeps the site's monospace stack. `fonts/` holds its Latin subsets from [`@fontsource-variable/albert-sans`](https://www.npmjs.com/package/@fontsource-variable/albert-sans) 5.3.0.

[`tokens/`](tokens/) holds the Workbench design token source in the [Design Tokens Format](https://www.designtokens.org/). It carries the colors of `tokens.css` under the same names, OKLCH colors as `oklch` with a hex fallback. Its `font.family.ui` is `--font-sans`. It adds radii, spacing, type sizes and pointer sizes. `resolver.json` combines `base`, the `light` and `dark` schemes and the `fine` and `coarse` pointer sizes.

### Use the tokens in a site

- Install the package from npm at an exact version, with npm or pnpm alike:

  ```sh
  npm install --save-exact @rangefoundry/brand@<version>
  ```

  It exports `tokens.css`, `tokens/*`, `fonts/*` and each logo folder, as in `@rangefoundry/brand/workbench/workbench-light.svg`. `tokens.css` loads `fonts/` by relative path, so a bundler serves both from the site's own origin. A newer palette reaches a site when it moves to a later version.
- The scheme follows the system through `color-scheme: light dark` and `light-dark()`. A site toggle sets `color-scheme` on the root element; MkDocs Material's `data-md-color-scheme` does so through the rules at the end of `tokens.css`.
- Product sites: the AutoLever and Feeder sites keep palettes of their own, in `autolever/autolever-theme.css` and `feeder/feeder-theme.css`. Each defines its tokens for `data-theme="light"` and `"dark"`, as Docusaurus sets them, with the light tokens first. A site imports its theme in place of `tokens.css`.
- Mantine apps (Workbench): keep `primaryColor: 'blue'`; take the neutrals and the font family from `@rangefoundry/brand/tokens/*`, and the `@font-face` rules for "Albert Sans" from `@rangefoundry/brand/tokens.css`.

### Move a site from version 1 to version 2

- `--page` is gone: the page background is `--surface`. Cards and panels move from `--surface` to `--surface-alt`, which holds one panel step.
- `--link` is gone: links use the text color (`--ink`), underlined.
- New: `--danger`, `--focus` and `--font-sans` with the `@font-face` rules for Albert Sans, which load `fonts/`.
- New values for surface, surface-alt, ink, muted, line, control-line and the dark on-accent. The blue accent and amber keep their values.
- The dark scheme follows the system setting, not only MkDocs Material's `slate` scheme.

### Change a color

Edit `tokens.css` and raise its version. Set the same value on its token in `tokens/` (`light`, `dark`, or `base` for `--select`) and recompute its `hex` fallback. Check every pair that uses the changed color against WCAG 2.2 AA (4.5:1 text, 3:1 large text and controls), recalculate the affected ratios and update them in the file's header, then update each site.

## License

The repository follows the [REUSE](https://reuse.software/) specification: `REUSE.toml` gives the license of every file and `LICENSES/` holds the texts.

| Files | License |
|---|---|
| Tokens, the product themes (`*-theme.css`), examples and docs | MIT |
| Names and logos: the artwork in `rangefoundry/`, `autolever/`, `workbench/` and `feeder/`, and `generate.py`, which embeds the logo geometry | no open license: `LicenseRef-Brand` lets you show the unmodified logo to refer to the project |
| The Albert Sans fonts in `fonts/` | SIL Open Font License 1.1 (`fonts/OFL.txt`) |
