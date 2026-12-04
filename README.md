<p align="center">
  <img src="src/preview/velora-mark.webp" alt="Velora logo" width="88" height="88" />
</p>

<h1 align="center">Velora</h1>

<p align="center">
  <strong>Cinematic 3D scenes from your live React UI.</strong><br/>
  Zero screenshots. Zero mocks. 100% local, agent-composable, deterministic video export.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@adityadeokar/velora"><img src="https://img.shields.io/npm/v/@adityadeokar/velora.svg" alt="npm version" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/npm/l/@adityadeokar/velora.svg" alt="license" /></a>
  <a href="package.json"><img src="https://img.shields.io/node/v/@adityadeokar/velora.svg" alt="node" /></a>
  <a href="SHOWCASE.md"><img src="https://img.shields.io/badge/showcase-static%20vs%203D-8b7cf8" alt="showcase comparisons" /></a>
</p>

Your coding agent composes the camera, depth, focus, and motion; Velora provides the 3D stage renderer, scene library, timeline studio editor, and deterministic MP4/WebM/GIF export. Your app keeps its real React components, providers, state, and styles.

Open source under the [MIT License](LICENSE). Runs 100% locally with your existing coding agent. No Velora account, cloud service, or API key is required.

---

## Launch demo (`velora-launch.mp4`)

Filmed live across Velora's Next.js Studio UI and portfolio routes (`1920x1080`, 60fps, 42s):

<p align="center">
  <video src="docs/media/velora-launch.mp4" controls muted playsinline width="100%"></video>
</p>

- Direct video: [`docs/media/velora-launch.mp4`](docs/media/velora-launch.mp4)
- Full side-by-side comparisons: read [SHOWCASE.md](SHOWCASE.md) for static 2D UI vs. 3D Velora B-roll breakdowns across all five Studio screens.

---

## Static UI vs. Velora 3D B-rolls

Every clip below was captured directly from running Velora Studio routes:

<table>
  <tr>
    <th width="20%">Screen</th>
    <th width="40%">Static 2D UI</th>
    <th width="40%">Velora 3D B-roll</th>
  </tr>
  <tr>
    <td><strong>Scenes library</strong><br/><code>/velora</code><br/><a href="docs/media/velora-scenes-hero.mp4">Watch MP4 (7s)</a></td>
    <td><img src="docs/media/ui-scenes.png" alt="Static Scenes Library UI" /></td>
    <td><img src="docs/media/broll-scenes.png" alt="Velora 3D B-Roll - Scenes Library" /></td>
  </tr>
  <tr>
    <td><strong>Motion templates</strong><br/><code>?velora-tab=templates</code><br/><a href="docs/media/velora-templates-broll.mp4">Watch MP4 (8.5s)</a></td>
    <td><img src="docs/media/ui-templates.png" alt="Static Templates UI" /></td>
    <td><img src="docs/media/broll-templates.png" alt="Velora 3D B-Roll - Templates Gallery" /></td>
  </tr>
  <tr>
    <td><strong>Live viewer</strong><br/><code>?velora-scene=...</code><br/><a href="docs/media/velora-viewer-broll.mp4">Watch MP4 (8s)</a></td>
    <td><img src="docs/media/ui-viewer.png" alt="Static Live Viewer UI" /></td>
    <td><img src="docs/media/broll-viewer.png" alt="Velora 3D B-Roll - Live Viewer" /></td>
  </tr>
  <tr>
    <td><strong>Playback dock</strong><br/>Isolated transport<br/><a href="docs/media/velora-controller-staged.mp4">Watch MP4 (7.5s)</a></td>
    <td><img src="docs/media/ui-controller-dock.png" alt="Static Playback Dock UI" /></td>
    <td><img src="docs/media/broll-controller.png" alt="Velora 3D B-Roll - Staged Playback Dock" /></td>
  </tr>
  <tr>
    <td><strong>5-pane editor</strong><br/><code>?velora-edit=1</code><br/><a href="docs/media/velora-editor-broll.mp4">Watch MP4 (8.5s)</a></td>
    <td><img src="docs/media/ui-editor.png" alt="Static Studio Editor UI" /></td>
    <td><img src="docs/media/broll-editor.png" alt="Velora 3D B-Roll - Studio Editor" /></td>
  </tr>
</table>

Playable B-roll embeds and per-shot motion notes live in [SHOWCASE.md](SHOWCASE.md).

---

## How Velora works

| Capability | What happens at runtime |
|---|---|
| Live React DOM | Renders against your running dev server and provider tree, keeping web fonts, CSS tokens, SVGs, and state intact. |
| Camera and depth blur | Applies oblique 3D camera travel, follow focus racks, staggered element entrances, and macro framing from declarative recipes. |
| `--json`-first CLI | Emits deterministic JSON envelopes, exit codes (`0` ok, `1` op failure, `2` usage), platform review checks, and frame verification. |
| 5-pane keyframe studio | Scrubs Dope Sheet and curve timelines live in the browser (`velora edit`) and exports H.264, HEVC, VP9, AV1, or GIF. |
| Multi-platform delivery | `velora deliver` builds YouTube 1080p, vertical Shorts/Reels/TikTok cuts, website hero WebM/MP4/poster, and OG stills from one composition. |

---

## Quick start

### 1. Install Velora (`npm`)

From your React app directory (recommended on a dedicated branch):

```sh
git switch -c velora-scenes
npm install @adityadeokar/velora
npx velora init --json
npx velora doctor --json
```

Start your dev server (`npm run dev`), then verify the preview URL:

```sh
npx velora open --url http://127.0.0.1:5173 --no-open --json
```

> **Next.js:** Open `/velora` on your existing dev server (e.g. `http://localhost:3000/velora`).  
> **Vite:** Setup wires your existing root and serves the studio with `?velora-preview=1`.  
> **Custom React DOM / Electron:** Run `npx velora init --adapter react --json` for a portable `<VeloraProjectPreview>` wrapper.

### 2. Install agent skills (`skills.sh`)

Give Claude Code, Cursor, Codex CLI, or any `skills.sh`-compatible agent the full Velora skill library:

```sh
npx skills add aditya-deokar/velora
```

Or install only the guided installation and agent-workflow skill:

```sh
npx skills add aditya-deokar/velora --skill velora-install
```

You can also install the bundled skills directly from the CLI:

```sh
npx velora skills install --agent claude --json
```

### 3. Prompt your coding agent

Once installed, give your agent a prompt like:

> Read `VELORA.md` and run `npx velora guide --json`. Inspect this app's dashboard page and create a cinematic Velora scene from its existing components. Choose intentional close perspective, camera travel, and depth of field while preserving the app's design and providers. Verify frames with `velora shot` and `velora check`, then share the scene URL.

Or browse built-in launch prompts:

```sh
npx velora prompts ls --json
npx velora prompts show --id launch-film --json
```

---

## Five-minute CLI workflow (`--json`-first)

With your dev server running on port `5173`:

```sh
npx velora new scene --template hero-push --id home-hero --route / --json
npx velora shot --scene home-hero --time 3000 --out home-hero.png --url http://127.0.0.1:5173 --json
```

To scaffold, validate, inspect contact sheets, render, and verify a multi-scene launch film:

```sh
npx velora new video --blueprint launch-film-30s --id launch --route / --json
npx velora validate --composition launch.composition.json --json
npx velora review --composition launch.composition.json --platform youtube-1080p --json
npx velora frames --composition launch.composition.json --out board --every 30 --contact-sheet --url http://127.0.0.1:5173 --json
npx velora render --composition launch.composition.json --out launch.mp4 --quality standard --url http://127.0.0.1:5173 --json
npx velora check --video launch.mp4 --manifest launch.manifest.json --json
```

Every command supports `--help` and `--json` (exit `0` ok, `1` operational failure with `issues[].code`, `2` usage error).

---

## Setup modes

| Project type | Setup command | What it does |
|---|---|---|
| React app (Next.js App/Pages, Vite) | `npx velora init --json` | Wires dev-only preview and generates `VELORA.md` |
| Custom React DOM / Electron | `npx velora init --adapter react --json` | Creates portable `<VeloraProjectPreview>` wrapper |
| Non-React site (Astro, SvelteKit, Rails, HTML) | `npx velora studio --site http://127.0.0.1:4321` | Runs managed studio at `/__velora/` without touching your repo |
| No product UI yet | `npx @adityadeokar/velora create my-launch` | Scaffolds a standalone Vite + React launch studio |

### Non-React websites (`velora studio --site`)

Film any local website without adding React or Vite to its repository:

```sh
npm install --save-dev @adityadeokar/velora
npx velora studio init --site http://127.0.0.1:4321
npx velora new scene --template scroll-through --id tour --route / --json
npx velora studio --site http://127.0.0.1:4321
```

Render and deliver against the studio origin it prints (e.g. `--url http://127.0.0.1:5180`). Shots in `--site` mode are route-level with host animations frozen.

---

## Multi-platform delivery

`velora deliver` renders every launch asset from one composition into a clean directory: platform-sized MP4s, website hero (`WebM`, `MP4`, poster, `embed.html`, `HeroVideo.tsx`), Open Graph/Product Hunt stills, and `deliverables.json`:

```sh
npx velora deliver --composition launch.composition.json --targets youtube,reels,tiktok,website-hero,readme-gif,og-image --url http://127.0.0.1:5173 --json
```

Supported targets: `youtube`, `x`, `x-square`, `linkedin`, `reels`, `instagram-feed`, `tiktok`, `shorts`, `website-hero`, `readme-gif`, `og-image`, `product-hunt`.

---

## Visual studio and keyframe editing

Open any scene or composition in the 5-pane Studio editor to scrub keyframes, inspect layers, or adjust camera curves:

```sh
npx velora edit --scene home-hero
npx velora edit --composition launch.composition.json
```

Or export a single scene directly:

```sh
npx velora export --url 'http://127.0.0.1:5173/?velora-preview=1&velora-scene=home-hero' --output home-hero.mp4 --fps 60
```

---

## Requirements and compatibility

| Requirement | Details |
|---|---|
| Node.js | `>= 22.12.0` |
| React | `18.2+` or `19.x` (React DOM) for component-level scenes; any web framework via `velora studio --site` |
| FFmpeg | On `PATH` for MP4 encoding, audio mixing, and captions (`ffmpeg-full` with `libass` for burned-in captions) |
| Chromium | Installed via `npx playwright install chromium` for capture, snapshots, and video sampling |
| Agents | Claude Code, Cursor, Codex CLI, or any skill-compatible agent (`--json` contract) |

Not supported: React Native without browser DOM, hosted cloud rendering, user accounts/licensing, text-to-speech/transcription, or Ewmotion adapters.

---

## Documentation and links

- [Showcase and visual comparisons (SHOWCASE.md)](SHOWCASE.md): Launch demo plus static UI vs. 3D B-roll breakdowns
- [User Guide](USER_GUIDE.md): Studio walkthrough, edit mode, and composition workflow
- [Architecture](docs/architecture.md): Internal layers and canonical module boundaries
- [Product Scope](docs/product.md): Design goals and non-goals
- [Changelog](CHANGELOG.md): Release history
- [npm Package](https://www.npmjs.com/package/@adityadeokar/velora) · [GitHub](https://github.com/aditya-deokar/velora) · [Issues](https://github.com/aditya-deokar/velora/issues)

---

## Contributing

```sh
npm ci
npm run verify:agent
npm run build
npm run test:skills
```

## License

[MIT](LICENSE) (c) [Aditya Deokar](https://github.com/aditya-deokar)
