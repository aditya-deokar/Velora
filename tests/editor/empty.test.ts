import { describe, expect, it } from "vitest";
import { layersEmpty, paletteEmpty, timelineEmpty } from "../../src/editor/EmptyState";

describe("layersEmpty", () => {
  it("points a search that matches nothing at clearing it", () => {
    expect(layersEmpty("zzz", false)).toBe('No layers match "zzz". Clear the search to see every layer.');
    expect(layersEmpty("zzz", true)).toBe('No layers match "zzz". Clear the search to see every layer.');
  });
  it("explains the animated filter", () => {
    expect(layersEmpty("", true)).toBe("No animated layers. Turn off Animated to see every layer.");
  });
  it("explains an empty scene", () => {
    expect(layersEmpty("", false)).toBe("No layers in this scene. Add a Surface or element to the scene source to edit it here.");
  });
});

describe("timelineEmpty", () => {
  it("explains a scene with no tracks", () => {
    expect(timelineEmpty(0)).toBe("No animation tracks yet. Select a layer and press Alt+K to add a keyframe.");
  });
  it("explains tracks without keyframes", () => {
    expect(timelineEmpty(3)).toBe("No keyframes yet. Select a layer and a property, then press Alt+K to add one.");
  });
});

describe("paletteEmpty", () => {
  it("suggests terms that do match", () => {
    expect(paletteEmpty("zzz")).toBe('No commands match "zzz". Try "keyframe", "easing" or "view".');
  });
});
