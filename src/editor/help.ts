import { EDITOR_COMMANDS, type EditorCommand } from "./commands";

/** Help data (Edit mode): the command registry grouped for the help sheet and the glossary of terms a
 * newcomer meets in the editor. Generated from EDITOR_COMMANDS so the sheet can never drift from the
 * palette; pure, so tests read it without rendering. */
export type CommandGroup = { group: string; commands: readonly EditorCommand[] };

/** Group commands by their registry group, keeping first-seen group order and registry order inside each group. */
export function commandGroups(commands: readonly EditorCommand[] = EDITOR_COMMANDS): readonly CommandGroup[] {
  const groups = new Map<string, EditorCommand[]>();
  for (const command of commands) {
    const list = groups.get(command.group);
    if (list) list.push(command);
    else groups.set(command.group, [command]);
  }
  return Object.freeze([...groups].map(([group, list]) => ({ group, commands: Object.freeze(list) })));
}

const terms: { term: string; explanation: string }[] = [
  { term: "Dope sheet", explanation: "The timeline grid where each row is a property and each diamond is a keyframe." },
  { term: "Graph editor", explanation: "A value or speed curve view where dragging handles shapes how a property changes between keyframes (G)." },
  { term: "Auto-key", explanation: "When it is on, changing a value at the playhead writes a keyframe automatically." },
  { term: "Snap", explanation: "Aligns dragged keyframes and clips to frames, the playhead, markers and other keys; hold Shift to suspend it." },
  { term: "Work area", explanation: "A loop range on the timeline, set with B for the start and N for the end." },
  { term: "Onion skin", explanation: "Shows faint copies of nearby frames so you can compare motion." },
  { term: "Motion paths", explanation: "Draws the route a moving layer takes through the scene." },
  { term: "Depth view", explanation: "Tints and separates surfaces by depth layer so you can see how the scene is built." },
  { term: "Advisories", explanation: "Warnings about the scene that the editor can explain or fix." },
  { term: "Source promotion", explanation: "Turning an element from your JSX source into an editable Velora layer." },
  { term: "Rack focus", explanation: "Moving sharpness from one layer to another over time, like turning a focus ring." },
  { term: "Stagger", explanation: "Offsetting the timing of several layers so their entrances cascade." },
  { term: "Hold framing", explanation: "Keeping a shot's framing fixed while the action inside it changes." },
  { term: "Director view", explanation: "A free camera view of the whole scene setup; Tab toggles it." },
  { term: "Easing", explanation: "How a value changes between keyframes: cinematic (Velora's default smooth curve), easeInOut, auto, linear, hold, spring, steps, and the Penner sine/quad/cubic/quart/quint/expo/circ/back/elastic/bounce in/out/inOut families." },
];
/** One-sentence plain-language explanations of the editor's jargon, in reading order. */
export const HELP_TERMS: readonly { term: string; explanation: string }[] = Object.freeze(terms.map(term => Object.freeze(term)));
