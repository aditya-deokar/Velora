---
name: velora-install
description: Guided installation and agent usage handbook for Velora (@adityadeokar/velora), downloadable from skills.sh. Use when installing Velora in a new or existing project, verifying Node/FFmpeg/Chromium prerequisites, choosing React vs non-React studio vs greenfield setup, or learning the agent JSON-first workflow.
license: MIT
version: 0.1.2
when-to-use: Installing Velora for the first time via npm or skills.sh, checking system prerequisites, connecting a project, or onboarding an AI coding agent to Velora's CLI-first workflow.
prerequisites:
- Node.js >=22.12.0 and npm or npx
- FFmpeg on PATH for MP4 encoding, audio mixing, and captions
- Playwright Chromium for browser capture, snapshots, and frame verification
commands:
- doctor
- init
- open
- studio
- create
- guide
- prompts
- skills
- templates
- new
- validate
- frames
- shot
- check
- render
- deliver
related-skills:
- velora
- velora-init
- velora-launch
- velora-templates
- velora-verify
- velora-debug
not-for: Deep motion curve tuning, Three.js shader authoring, or beat-snapping once Velora is already installed; load velora-motion-design, velora-threejs, or velora-editing instead.
---

# Velora Install & Agent Guide

Guided setup and agent onboarding for **Velora** (`@adityadeokar/velora`), the CLI-first cinematic 3D renderer for live React UI and web applications.

If you installed this skill from [skills.sh](https://www.skills.sh) (`npx skills add aditya-deokar/velora`), use this guide to install Velora into the user's project, verify system tools, and run the `--json`-first agent workflow.

## When to Use This Skill

- The user wants to install Velora in a repository or start a new launch video project.
- `velora` is not yet installed in `node_modules` or global PATH.
- You need to verify Node, FFmpeg, and Playwright Chromium prerequisites before creating scenes.
- You are an agent starting with Velora and need the end-to-end command loop from install to MP4 delivery.

## Commands

Every Velora command supports `--help` and `--json` (exit `0` ok, `1` operational failure with `issues[].code`, `2` usage error):

- `velora doctor --json`: verify Node `>=22.12.0`, `@adityadeokar/velora`, React (if applicable), FFmpeg, and Playwright Chromium.
- `velora init --json`: wire Velora into an existing React app (Next.js App/Pages Router, Vite, or `--adapter react` for custom React DOM hosts) and generate `VELORA.md`.
- `velora open --no-open --json`: verify the running dev server and print the `?velora-preview=1` URL.
- `velora studio --site <url> --json`: launch the managed studio for non-React sites (Astro, SvelteKit, Rails, Django, static HTML) without installing React in the host repo.
- `velora create <dir> --json`: scaffold a standalone greenfield launch studio when no product UI exists yet.
- `velora guide --json`: print the live canonical command index, schemas, and authoring contract.
- `velora prompts ls --json` / `velora prompts show --id <id> --json`: inspect built-in agent task prompts.
- `velora templates ls --json` / `velora new scene ...` / `velora new video ...`: discover templates/blueprints and scaffold scenes or compositions.
- `velora validate --json` / `velora frames ...` / `velora shot ...` / `velora check ...`: validate, capture stills/contact sheets, and run technical checks before rendering.
- `velora render ...` / `velora deliver ...`: render draft or master MP4s and multi-platform launch bundles.
- `velora skills install --dir <path> --json` / `velora skills check --json`: install and validate the full bundled Velora skill library.

## Prerequisites

- **Node.js**: `>=22.12.0` (`node -v`).
- **FFmpeg**: installed and on `PATH` (`ffmpeg -version`). Burned-in captions require a build with `libass` (for example `brew install ffmpeg-full` on macOS).
- **Playwright Chromium**: installed via `npx playwright install chromium` when not already cached.
- **Target project** (one of):
  - React DOM `18.2+` or `19.x` app (Next.js, Vite, Electron renderer, or custom React DOM host).
  - Any local web dev server on `http://127.0.0.1:<port>` (for `velora studio --site`).
  - An empty directory for greenfield motion graphics (`velora create`).

## Workflow

### Phase 1: Install Velora and Verify Prerequisites

1. Check Node version (`node -v`) and whether `@adityadeokar/velora` is already in `package.json`.
2. In an existing Git repository, create a dedicated branch so Velora integration files stay isolated:
   `git switch -c velora-scenes`
3. Install the package in the project:
   `npm install @adityadeokar/velora`
4. Run diagnostics to see what is missing:
   `npx velora doctor --json`
5. If `doctor` reports missing Chromium or FFmpeg, install Chromium (`npx playwright install chromium`) and ensure `ffmpeg` is on `PATH`, then re-run `npx velora doctor --json`.
6. (Optional) To install the full bundled Velora skill library into a local agent skills folder, run `npx velora skills install --dir .agents/skills --json` and verify with `npx velora skills check --dir .agents/skills --json`.

### Phase 2: Connect the Project (Pick One Mode)

| Project type | Command | Notes |
|---|---|---|
| Existing React app (Next.js, Vite) | `npx velora init --json` | Adds dev-only route/wrapper and `VELORA.md` |
| Custom React DOM host / Electron | `npx velora init --adapter react --json` | Creates portable `ProjectPreview` wrapper |
| Non-React site (Astro, SvelteKit, Rails, HTML) | `npx velora studio --site http://127.0.0.1:4321 --json` | Zero changes to host repo; proxies loopback dev server |
| No product UI yet | `npx velora create my-launch --json` | Scaffolds a fresh Vite + React launch studio |

For React apps, start the existing dev server (`npm run dev`) in a separate terminal and confirm the preview URL with `npx velora open --no-open --json`.

### Phase 3: How Agents Use Velora (`--json`-First Loop)

1. **Orient**: Read `VELORA.md` (if generated) and run `npx velora guide --json` to get the exact CLI contract.
2. **Choose an intent**: Run `npx velora prompts ls --json` or load `velora/SKILL.md` to route to at most four specialized `velora-*` skills.
3. **Scaffold**: List templates with `npx velora templates ls --json`, then create a scene (`npx velora new scene --template hero-push --id home-hero --route / --json`) or a full video (`npx velora new video --blueprint launch-film-30s --id launch --route / --json`).
4. **Validate**: Run `npx velora validate --json` (or `--composition <file>`).
5. **Visual proof loop (before master render)**:
   - Capture a key frame (`npx velora shot --scene home-hero --time 3000 --out home-hero.png --url http://127.0.0.1:5173 --json`) or contact sheet (`npx velora frames --composition launch.composition.json --out board --every 30 --contact-sheet --url http://127.0.0.1:5173 --json`).
   - Run technical gates (`npx velora check --frames board --json`).
   - Inspect the PNGs visually yourself before proceeding.
6. **Render and deliver**: Render a draft or master (`npx velora render --composition launch.composition.json --out launch.mp4 --quality master --url http://127.0.0.1:5173 --json`) or multi-platform bundle (`npx velora deliver --composition launch.composition.json --targets youtube,reels,website-hero --out release --url http://127.0.0.1:5173 --json`).

## Worked Example

Installing Velora into an existing Vite React app (dev server on port `5173`) and rendering a first verified shot:

```bash
npm install @adityadeokar/velora
# Verify prerequisites and connect the project
npx velora doctor --json
npx velora init --json
npx velora open --url http://127.0.0.1:5173 --no-open --json
npx velora new scene --template hero-push --id home-hero --route / --json
npx velora validate --json
npx velora shot --scene home-hero --time 3000 --out home-hero.png --url http://127.0.0.1:5173 --json
```

Non-React site (for example Astro on port `4321`):

```bash
npm install @adityadeokar/velora
# Check and launch the managed studio
npx velora studio --site http://127.0.0.1:4321 --check --json
npx velora studio --site http://127.0.0.1:4321 --json
```

Expected: `velora doctor --json` returns `success: true`, `velora init --json` writes `VELORA.md` and the dev-only preview wiring, and `home-hero.png` renders a live 3D still of `/` for visual inspection.

## Anti-Patterns

- Guessing CLI flags or scene JSON fields instead of reading `velora guide --json` and `velora <command> --help`.
- Omitting `--json` when parsing command output in an agent loop.
- Skipping `velora doctor --json` and failing mid-render due to missing FFmpeg or Chromium.
- Starting a second dev server on another port instead of reusing the user's running server.
- Rendering `--quality master` without first checking `velora frames` / `velora shot` and `velora check --json`.
- Overwriting a user-modified `VELORA.md`; resolve conflicts instead of forcing over existing notes.

## Troubleshooting

- `ERR_NODE_UNSUPPORTED`: upgrade Node.js to `>=22.12.0`.
- `ERR_FFMPEG_MISSING`: install FFmpeg and add it to `PATH` (use `ffmpeg-full` on macOS if burning captions).
- `ERR_CHROMIUM_MISSING`: run `npx playwright install chromium` and re-run `npx velora doctor --json`.
- `ERR_TOOLKIT_MISSING`: run `npm install @adityadeokar/velora` in the project root.
- `ERR_SERVER_UNREACHABLE` / `missing-dev-server`: start the app's dev server (`npm run dev`) and pass its loopback URL via `--url`.
- `ERR_SITE_UNREACHABLE` / `ERR_SITE_NOT_LOOPBACK`: start the non-React site first and pass a loopback `http://127.0.0.1:<port>` URL to `velora studio --site`.
- `unsupported-project`: retry with `npx velora init --adapter react --json` for custom React hosts, or `npx velora studio --site <url> --json` for non-React sites.

## Validation

- `npx velora doctor --json` exits `0` with `success: true`.
- `npx velora open --no-open --json` (or `velora studio --site <url> --check --json`) confirms the preview origin is reachable.
- `npx velora validate --json` exits `0` after scaffolding a scene or composition.
- `npx velora skills check --json` passes when the skill library is installed locally.

## Related Skills

- `velora`: root entry point and intent router for all Velora tasks.
- `velora-init`: deep-dive on framework adapters, `VELORA.md`, and `velora sync`.
- `velora-launch`: end-to-end launch film and announcement workflow.
- `velora-templates`: browsing and scaffolding scene templates and video blueprints.
- `velora-verify`: visual proof loop (`frames`, `check`, contact sheets).
- `velora-debug`: diagnosing environment, bridge, and validation errors.

## When NOT to Use This Skill

- Velora is already installed and `velora doctor --json` is green, and the task is purely authoring motion, editing timelines, or tuning looks; start from `velora` and route to the specialized `velora-*` skills instead.
- The target is React Native without a browser DOM (unsupported by Velora).
