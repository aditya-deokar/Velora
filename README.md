<p align="center">
  <img src="src/preview/velora-mark.webp" alt="Velora logo" width="88" height="88" />
</p>

<h1 align="center">Velora</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/@adityadeokar/velora"><img src="https://img.shields.io/npm/v/@adityadeokar/velora.svg" alt="npm version" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/npm/l/@adityadeokar/velora.svg" alt="license" /></a>
  <a href="package.json"><img src="https://img.shields.io/node/v/@adityadeokar/velora.svg" alt="node" /></a>
</p>

**Cinematic 3D scenes from your live React UI.** Your coding agent composes the camera, depth, focus, and motion; Velora provides the renderer, scene library, timeline studio, and deterministic MP4/WebM/GIF export. Your app keeps its real components, providers, and styles.

Open source under the [MIT License](LICENSE). Runs 100% locally with your existing coding agent — no Velora account, cloud service, or API key required.

---

## Quick Start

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
> **Custom React DOM / Electron renderer:** Run `npx velora init --adapter react --json` for a portable `<VeloraProjectPreview>` wrapper.

### 2. Install Agent Skills (`skills.sh`)

Give Claude Code, Cursor, Codex CLI, or any `skills.sh`-compatible agent the full Velora skill library:

```sh
npx skills add aditya-deokar/velora
```

Or install only the guided installation & agent-workflow skill:

```sh
npx skills add aditya-deokar/velora --skill velora-install
```

You can also install the bundled skills directly from the CLI:

```sh
npx velora skills install --agent claude --json
```

### 3. Prompt Your Coding Agent

Once installed, give your agent a prompt like:

> Read `VELORA.md` and run `npx velora guide --json`. Inspect this app's dashboard page and create a cinematic Velora scene from its existing components. Choose intentional close perspective, camera travel, and depth of field while preserving the app's design and providers. Verify frames with `velora shot` and `velora check`, then share the scene URL.

Or browse built-in launch prompts:

```sh
npx velora prompts ls --json
npx velora prompts show --id launch-film --json
```

---

## Five-Minute CLI Workflow (`--json`-first)

With your dev server running on port `5173`:

```sh
npx velora new scene --template hero-push --id home-hero --route / --json
npx velora shot --scene home-hero --time 3000 --out home-hero.png --url http://127.0.0.1:5173 --json
```

To scaffold, verify, and render a full multi-scene launch film:

```sh
npx velora new video --blueprint launch-film-30s --id launch --route / --json
npx velora validate --composition launch.composition.json --json
npx velora review --composition launch.composition.json --platform youtube-1080p --json
npx velora frames --composition launch.composition.json --out board --every 30 --contact-sheet --url http://127.0.0.1:5173 --json
npx velora render --composition launch.composition.json --out launch.mp4 --quality draft --url http://127.0.0.1:5173 --json
npx velora check --video launch.mp4 --manifest launch.manifest.json --json
```

Every command supports `--help` and `--json` (exit `0` ok, `1` operational failure with `issues[].code`, `2` usage error).

---

## Setup Modes

| Project Type | Setup Command | What It Does |
|---|---|---|
| **React app** (Next.js App/Pages, Vite) | `npx velora init --json` | Wires dev-only preview + generates `VELORA.md` |
| **Custom React DOM / Electron** | `npx velora init --adapter react --json` | Creates portable `<VeloraProjectPreview>` wrapper |
| **Non-React site** (Astro, SvelteKit, Rails, HTML) | `npx velora studio --site http://127.0.0.1:4321` | Runs managed studio at `/__velora/` without touching your repo |
| **No product UI yet** | `npx @adityadeokar/velora create my-launch` | Scaffolds a standalone Vite + React launch studio |

### Non-React Websites (`velora studio --site`)

Film any local website without adding React or Vite to its repository:

```sh
npm install --save-dev @adityadeokar/velora
npx velora studio init --site http://127.0.0.1:4321
npx velora new scene --template scroll-through --id tour --route / --json
npx velora studio --site http://127.0.0.1:4321
```

Render and deliver against the studio origin it prints (e.g. `--url http://127.0.0.1:5180`). Shots in `--site` mode are route-level with host animations frozen.

---

## Multi-Platform Delivery

`velora deliver` renders every launch asset from one composition into a fresh directory — platform-sized MP4s, website hero (`WebM` + `MP4` + poster + `embed.html` + `HeroVideo.tsx`), Open Graph/Product Hunt stills, and `deliverables.json`:

```sh
npx velora deliver --composition launch.composition.json --targets youtube,reels,tiktok,website-hero,readme-gif,og-image --url http://127.0.0.1:5173 --json
```

Supported targets: `youtube`, `x`, `x-square`, `linkedin`, `reels`, `instagram-feed`, `tiktok`, `shorts`, `website-hero`, `readme-gif`, `og-image`, `product-hunt`.

---

## Visual Studio & Keyframe Editing

Open a scene or composition in the local studio editor to scrub keyframes, adjust easing, or inspect layers:

```sh
npx velora edit --scene home-hero
npx velora edit --composition launch.composition.json
```

Or export a single scene directly:

```sh
npx velora export --url 'http://127.0.0.1:5173/?velora-preview=1&velora-scene=home-hero' --output home-hero.mp4 --fps 60
```

---

## Requirements & Compatibility

| Requirement | Details |
|---|---|
| **Node.js** | `>= 22.12.0` |
| **React** | `18.2+` or `19.x` (React DOM) for component-level scenes; any web framework via `velora studio --site` |
| **FFmpeg** | On `PATH` for MP4 encoding, audio mixing, and captions (`ffmpeg-full` with `libass` for burned-in captions) |
| **Chromium** | Installed via `npx playwright install chromium` for capture, snapshots, and video sampling |
| **Agents** | Claude Code, Cursor, Codex CLI, or any skill-compatible agent (`--json` contract) |

**Not supported:** React Native without browser DOM, hosted cloud rendering, user accounts/licensing, text-to-speech/transcription, or Ewmotion adapters.

---

## Documentation & Links

- [User Guide](USER_GUIDE.md) — Studio walkthrough, edit mode, and composition workflow
- [Architecture](docs/architecture.md) — Internal layers and canonical module boundaries
- [Product Scope](docs/product.md) — Design goals and explicit non-goals
- [Changelog](CHANGELOG.md) — Release history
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

[MIT](LICENSE) © [Aditya Deokar](https://github.com/aditya-deokar)
