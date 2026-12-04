## Commands

Run these in the dev container: `devcontainer up --docker-path podman --workspace-folder .`, then prefix `devcontainer exec --docker-path podman --workspace-folder .` (drop `--docker-path podman` with Docker). Its Arch Linux image is x86_64 only (`.devcontainer/Dockerfile`).

- Logos: `python3 generate.py` writes `rangefoundry/`, `autolever/`, `workbench/` and `feeder/`; `python3 generate.py tooth` writes a variant to `.build/variant-tooth/`. Commit the generated files with the script change.
- Changed-files check (the repository has no CI): after a change of `generate.py`, `python3 generate.py` in the container, then `git status --short` lists only the files the change meant to alter. After a change of `tokens.css`, check the contrast ratios its header lists ([README](README.md#change-a-color)).

<!-- cedarloom start -->
- Before changing this repository, working on its issues or pull requests, or researching two or more items: load `cl-workflow:workflow` when the cl-workflow plugin is installed, except `/cl-workflow:lite`, whose gate loads it.
- The risk class of a change sets the workflow depth, the review loop and the model; the workflow skill holds the mapping. Repo rules in `AGENTS.md` names what is critical or elevated here beyond the generic classes.
- Open questions go, with your recommendations, where the task brief sends them, else into one issue per task in the issue tracker the project names, else the report. Only while the user allows terminal questions, ask with the question tool (Claude Code: `AskUserQuestion`) instead: one decision per question, related ones in one call.
- Before every push, after your last edit: run the changed-files check that Commands names. Never use `--no-verify`.
- main stays releasable. A red main is fixed before anything else merges.
- Name in one line of the report what you left out as speculative.
- A new dependency needs recent releases and a size that fits, and the pull request names it and why; a few own lines beat one.
- Code your change writes keeps the repository's layers (imports point down, never up), clear module boundaries and interfaces, one source of truth, and names and structure a reader follows without the history. Code that gets a test takes the time, randomness and I/O it uses as parameters.
- Dead code or a structural problem found outside the task becomes, only where the task brief allows issues, an issue whose text holds "maintenance pass", in the tracker the project names unless an open issue there already names it; otherwise a line in the report.
- Tests follow the Tests section of `AGENTS.md`.
- UI code follows the styleguide and tokens that Pointers links: use a token wherever one covers the role.
- Every change considers the targets under Every change considers. Before changing an area with a footgun doc, read that doc.
- The agent, Git and file edits run on the host. Installs, builds, lint, tests and local MCP or browser tools run in the dev container: prefix `devcontainer exec --workspace-folder .`, compound commands as `devcontainer exec --workspace-folder . sh -lc '...'`. If the container cannot start, report it and stop that command.
<!-- cedarloom end -->

## Repo rules

- A change of `tokens.css` raises its version, and each site copies it again ([README](README.md#use-the-tokens-in-a-site)).

## Every change considers

- Both color schemes, light and dark, at WCAG 2.2 AA for the pairs the `tokens.css` header lists.
- The sites that copy `tokens.css` and `fonts/`: MkDocs Material sites (AutoLever, Feeder) and the Mantine app (Workbench).
- Byte-identical PNGs from the pinned dev container image.

## Pointers

- [README](README.md): the tokens, their use in a site and the license table. `docs/agents/bots.md`: the bots.
- Commit subjects and pull request titles follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/), as the history does.
