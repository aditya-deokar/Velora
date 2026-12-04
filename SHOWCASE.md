# Velora showcase: static UI vs. 3D B-roll

Every clip in [velora-launch.mp4](docs/media/velora-launch.mp4) was recorded from live Next.js routes without mockups or screenshots pasted into 3D frames.

Each pair below puts the flat 2D Chromium capture (`1920x1080`) next to the 3D scene Velora rendered from the same live DOM.

## Launch film (`velora-launch.mp4`)

<p align="center">
  <video src="docs/media/velora-launch.mp4" controls muted playsinline width="100%"></video>
</p>

- Direct file: [`docs/media/velora-launch.mp4`](docs/media/velora-launch.mp4) (`1920x1080`, 60fps, 42.00s, H.264 + AAC)
- Coverage: all five Velora Studio views (`Scenes`, `Templates`, `Viewer`, isolated `Playback Dock`, and `5-pane Studio Editor`) plus portfolio capture clips.

## Comparison index

| # | Studio view | Live route or target | B-roll clip | Duration | Camera and motion |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | Scenes library | `/velora` | [`velora-scenes-hero.mp4`](docs/media/velora-scenes-hero.mp4) | 7.0s (210f at 30fps) | Oblique catalog plane, driven scroll, foreground focus lock |
| 02 | Motion templates | `/velora?velora-tab=templates` | [`velora-templates-broll.mp4`](docs/media/velora-templates-broll.mp4) | 8.5s (255f at 30fps) | Staggered card arrivals in Z-depth with far-edge blur |
| 03 | Live viewer | `/velora?velora-scene=home-open-source-activity` | [`velora-viewer-broll.mp4`](docs/media/velora-viewer-broll.mp4) | 8.0s (240f at 30fps) | Close macro on the bottom bar pulling out to the live heatmap |
| 04 | Playback dock | Viewer transport bar | [`velora-controller-staged.mp4`](docs/media/velora-controller-staged.mp4) | 7.5s (225f at 30fps) | Staggered dock controls landing in Z-space on the plate |
| 05 | 5-pane studio editor | `/velora?velora-scene=home-open-source-activity&velora-edit=1` | [`velora-editor-broll.mp4`](docs/media/velora-editor-broll.mp4) | 8.5s (255f at 30fps) | Staggered 5-pane assembly synced with the Dope Sheet playhead |

## 01. Scenes library (`velora-scenes-hero`)

Turns `/velora` into a tilted plane scrolling through 33 registered scenes while optical focus stays pinned on the middle reading band.

<table>
  <tr>
    <th width="50%">Static 2D UI (<code>/velora</code>)</th>
    <th width="50%">Velora 3D B-roll (<code>velora-scenes-hero.mp4</code>)</th>
  </tr>
  <tr>
    <td><img src="docs/media/ui-scenes.png" alt="Static Scenes Library UI" /></td>
    <td><img src="docs/media/broll-scenes.png" alt="Velora 3D B-Roll - Scenes Library" /></td>
  </tr>
</table>

<video src="docs/media/velora-scenes-hero.mp4" controls muted playsinline width="100%"></video>

- Clip: [`docs/media/velora-scenes-hero.mp4`](docs/media/velora-scenes-hero.mp4)
- Keeps the live header (`velora by Aditya Deokar`, `Scenes`, `Templates`, `Compositions`) and thumbnail previews intact while tilting the list container and driving scroll along the camera path.

## 02. Motion templates gallery (`velora-templates-broll`)

Staggers each template card individually in Z-depth as it lands on the grid while scrolling across the gallery.

<table>
  <tr>
    <th width="50%">Static 2D UI (<code>?velora-tab=templates</code>)</th>
    <th width="50%">Velora 3D B-roll (<code>velora-templates-broll.mp4</code>)</th>
  </tr>
  <tr>
    <td><img src="docs/media/ui-templates.png" alt="Static Motion Templates UI" /></td>
    <td><img src="docs/media/broll-templates.png" alt="Velora 3D B-Roll - Motion Templates" /></td>
  </tr>
</table>

<video src="docs/media/velora-templates-broll.mp4" controls muted playsinline width="100%"></video>

- Clip: [`docs/media/velora-templates-broll.mp4`](docs/media/velora-templates-broll.mp4)
- Staggers card opacity, Z-translation, and blur per element onto the template grid as the camera pans on a three-quarter diagonal over the wireframe previews.

## 03. Live component viewer (`velora-viewer-broll`)

Opens tight on the bottom transport bar, then pulls back to frame the running `Open Source Activity` heatmap alongside its playback controls.

<table>
  <tr>
    <th width="50%">Static 2D UI (<code>?velora-scene=...</code>)</th>
    <th width="50%">Velora 3D B-roll (<code>velora-viewer-broll.mp4</code>)</th>
  </tr>
  <tr>
    <td><img src="docs/media/ui-viewer.png" alt="Static Live Viewer UI" /></td>
    <td><img src="docs/media/broll-viewer.png" alt="Velora 3D B-Roll - Live Viewer" /></td>
  </tr>
</table>

<video src="docs/media/velora-viewer-broll.mp4" controls muted playsinline width="100%"></video>

- Clip: [`docs/media/velora-viewer-broll.mp4`](docs/media/velora-viewer-broll.mp4)
- Uses a continuous macro-to-wide pullback (`0s` to `8s`) with depth blur separating the foreground bar from the display typography behind it.

## 04. Isolated playback dock (`velora-controller-staged`)

Pulls the bottom transport bar onto an isolated stage and docks each control pill onto the frosted backing plate in staggered order.

<table>
  <tr>
    <th width="50%">Static 2D UI (cropped bottom dock)</th>
    <th width="50%">Velora 3D B-roll (<code>velora-controller-staged.mp4</code>)</th>
  </tr>
  <tr>
    <td><img src="docs/media/ui-controller-dock.png" alt="Static Playback Dock UI" /></td>
    <td><img src="docs/media/broll-controller.png" alt="Velora 3D B-Roll - Staged Playback Dock" /></td>
  </tr>
</table>

<video src="docs/media/velora-controller-staged.mp4" controls muted playsinline width="100%"></video>

- Clip: [`docs/media/velora-controller-staged.mp4`](docs/media/velora-controller-staged.mp4)
- Separates `Back to scenes`, Play/Reset, the scrubber track, and `Edit / Guides / Export` along Y and Z with tight shallow focus as the playhead scrubs from `0:00` to `0:08`.

## 05. 5-pane studio editor (`velora-editor-broll`)

Films the keyframe editor (`?velora-edit=1`): the viewport canvas and Dope Sheet open first, followed in Z-space by the Left Layers tree, Top Toolbar, and Right Inspector.

<table>
  <tr>
    <th width="50%">Static 2D UI (<code>?velora-edit=1</code>)</th>
    <th width="50%">Velora 3D B-roll (<code>velora-editor-broll.mp4</code>)</th>
  </tr>
  <tr>
    <td><img src="docs/media/ui-editor.png" alt="Static 5-Pane Studio Editor UI" /></td>
    <td><img src="docs/media/broll-editor.png" alt="Velora 3D B-Roll - Studio Editor" /></td>
  </tr>
</table>

<video src="docs/media/velora-editor-broll.mp4" controls muted playsinline width="100%"></video>

- Clip: [`docs/media/velora-editor-broll.mp4`](docs/media/velora-editor-broll.mp4)
- Syncs inner viewport playback with the orange Dope Sheet scrubber cursor (`0s` to `8.5s`) across `.velora-editor-center`, `.velora-editor-bottom`, `.velora-editor-left`, `.velora-editor-top`, and `.velora-editor-right`.

## Reproduce and verify locally

All five clips passed schema validation and `velora check --video` gates (`h264`, `1920x1080`, manifest cross-check, zero blank samples, zero flash violations):

```sh
npx velora validate --composition broll.composition.json --json
npx velora render --composition broll.composition.json --out broll.mp4 --quality standard --json
npx velora check --video broll.mp4 --manifest broll.manifest.json --json
```

See [README.md](README.md) for installation and CLI details.
