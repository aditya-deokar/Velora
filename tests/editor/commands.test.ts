import { describe, expect, it } from "vitest";
import { EDITOR_COMMANDS, TRANSPORT_KEYS, commandById, formatShortcut, shortcutOf, shortcutPlatform } from "../../src/editor/commands";
import { transportTarget } from "../../src/preview/transport";

describe("EDITOR_COMMANDS", () => {
  it("has unique ids and no shortcut collisions", () => {
    expect(new Set(EDITOR_COMMANDS.map(command => command.id)).size).toBe(EDITOR_COMMANDS.length);
    const shortcuts = EDITOR_COMMANDS.flatMap(command => command.shortcuts);
    expect(new Set(shortcuts).size).toBe(shortcuts.length);
  });
  it("never takes a transport key", () => {
    for (const shortcut of EDITOR_COMMANDS.flatMap(command => command.shortcuts)) expect(TRANSPORT_KEYS, shortcut).not.toContain(shortcut);
    // Every unmodified editor key is not a transport key either.
    for (const shortcut of EDITOR_COMMANDS.flatMap(command => command.shortcuts).filter(key => !key.includes("+")))
      expect(transportTarget(shortcut.length === 1 ? shortcut.toLowerCase() : shortcut, false, { timeMs: 0, durationMs: 1000, playing: false, rate: 1 }, 60), shortcut).toBeUndefined();
  });
  it("registers help.open as a UI-only command on ?", () => {
    const help = commandById("help.open");
    expect(help).toBeDefined();
    expect(help!.shortcuts).toEqual(["?"]);
    expect(help!.effects).toBe("ui-only");
  });
  it("normalizes keyboard events", () => {
    const event = (key: string, mods: Partial<KeyboardEvent> = {}) => ({ key, code: "", ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, ...mods });
    expect(shortcutOf(event("k", { metaKey: true }))).toBe("Mod+K");
    expect(shortcutOf(event("Z", { ctrlKey: true, shiftKey: true }))).toBe("Mod+Shift+Z");
    expect(shortcutOf(event("y", { ctrlKey: true }))).toBe("Ctrl+Y");
    expect(shortcutOf(event("˚", { altKey: true, code: "KeyK" }))).toBe("Alt+K");
    expect(shortcutOf(event("F9", { shiftKey: true }))).toBe("Shift+F9");
    expect(shortcutOf(event("g"))).toBe("G");
    expect(shortcutOf(event("?", { shiftKey: true }))).toBe("?");
  });
});

describe("formatShortcut", () => {
  it("translates only the Mod token", () => {
    expect(formatShortcut("Mod+K", "other")).toBe("Ctrl+K");
    expect(formatShortcut("Mod+K", "mac")).toBe("⌘+K");
    expect(formatShortcut("Mod+Shift+Z", "other")).toBe("Ctrl+Shift+Z");
    expect(formatShortcut("Mod+Shift+Z", "mac")).toBe("⌘+Shift+Z");
  });
  it("keeps every other token unchanged", () => {
    for (const shortcut of ["Ctrl+Y", "Alt+K", "Shift+F9", "F9", ",", "\\", "?", "G"]) {
      expect(formatShortcut(shortcut, "mac"), shortcut).toBe(shortcut);
      expect(formatShortcut(shortcut, "other"), shortcut).toBe(shortcut);
    }
  });
});

describe("shortcutPlatform", () => {
  it("detects Apple user agents", () => {
    expect(shortcutPlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)")).toBe("mac");
    expect(shortcutPlatform("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)")).toBe("mac");
    expect(shortcutPlatform("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)")).toBe("mac");
    expect(shortcutPlatform("Mozilla/5.0 (iPod touch; CPU iPhone OS 17_0 like Mac OS X)")).toBe("mac");
  });
  it("treats Windows, Linux and no user agent as other", () => {
    expect(shortcutPlatform("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe("other");
    expect(shortcutPlatform("Mozilla/5.0 (X11; Linux x86_64)")).toBe("other");
    expect(shortcutPlatform("")).toBe("other");
  });
});
