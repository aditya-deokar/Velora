import { describe, expect, it } from "vitest";
import { EDITOR_COMMANDS, type EditorCommand } from "../../src/editor/commands";
import { HELP_TERMS, commandGroups } from "../../src/editor/help";

const REQUIRED_TERMS = ["Dope sheet", "Graph editor", "Auto-key", "Snap", "Work area", "Onion skin", "Motion paths", "Depth view",
  "Advisories", "Source promotion", "Rack focus", "Stagger", "Hold framing", "Director view", "Easing"];

describe("commandGroups", () => {
  it("covers every EDITOR_COMMANDS id exactly once", () => {
    const ids = commandGroups().flatMap(group => group.commands.map(command => command.id));
    // Groups reorder the registry (General is interleaved in it), so compare as multisets: same ids, same count, no duplicates.
    expect([...ids].sort()).toEqual(EDITOR_COMMANDS.map(command => command.id).sort());
    expect(ids).toHaveLength(EDITOR_COMMANDS.length);
    expect(new Set(ids).size).toBe(EDITOR_COMMANDS.length);
  });
  it("keeps first-seen group order and registry order inside each group", () => {
    const groups = commandGroups();
    const expected: string[] = [];
    for (const command of EDITOR_COMMANDS) if (!expected.includes(command.group)) expected.push(command.group);
    expect(groups.map(group => group.group)).toEqual(expected);
    for (const group of groups) {
      const inRegistry = EDITOR_COMMANDS.filter(command => command.group === group.group).map(command => command.id);
      expect(group.commands.map(command => command.id)).toEqual(inRegistry);
    }
  });
  it("accepts any command list", () => {
    const command = (id: string, group: string): EditorCommand => ({ id, group, label: id, shortcuts: [], effects: "ui-only", enabled: () => true, run: () => undefined });
    const groups = commandGroups([command("a", "Second"), command("b", "First"), command("c", "Second")]);
    expect(groups.map(group => [group.group, group.commands.map(entry => entry.id)])).toEqual([["Second", ["a", "c"]], ["First", ["b"]]]);
  });
});

describe("HELP_TERMS", () => {
  it("has unique terms", () => {
    const terms = HELP_TERMS.map(entry => entry.term);
    expect(new Set(terms).size).toBe(terms.length);
  });
  it("explains every required term exactly once with a non-empty sentence", () => {
    for (const term of REQUIRED_TERMS) {
      const matches = HELP_TERMS.filter(entry => entry.term === term);
      expect(matches).toHaveLength(1);
      expect(matches[0].explanation.trim()).not.toBe("");
    }
  });
  it("explains the easing families in the Easing entry", () => {
    const easing = HELP_TERMS.find(entry => entry.term === "Easing")!;
    for (const name of ["cinematic", "easeInOut", "auto", "linear", "hold", "spring", "steps", "in/out/inOut"]) expect(easing.explanation).toContain(name);
  });
});
