import { useEffect, useRef } from "react";
import { formatShortcut, shortcutPlatform } from "./commands";
import { commandGroups, HELP_TERMS } from "./help";

/** Help sheet (Edit mode): every EDITOR_COMMANDS entry grouped by its registry group with
 * platform-formatted shortcuts, plus the glossary. A native modal <dialog> like AskAgent: Escape closes
 * only this dialog (preventDefault + stopPropagation) and focus returns to the opener. */
export function Help({ onClose }: { onClose(): void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const platform = shortcutPlatform();
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, []);
  return <dialog ref={ref} aria-label="Help and shortcuts" data-velora-preview-chrome=""
    onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose(); }}
    onKeyDown={event => { event.stopPropagation(); if (event.key === "Escape") { event.preventDefault(); onClose(); } }}
    style={{ boxSizing: "border-box", width: "min(640px, 92vw)", maxHeight: "85vh", overflow: "auto", overflowWrap: "anywhere", color: "#f5f5f8", background: "#202229", border: "1px solid #7b8191", borderRadius: 8, padding: 16, font: "14px/1.5 system-ui, sans-serif" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
      <h2 style={{ margin: 0, fontSize: 16 }}>Help and shortcuts</h2>
      <button className="ve-btn" onClick={onClose}>Close</button>
    </div>
    <p style={{ margin: "8px 0" }}>Every editor command with its shortcut, plus the terms you will meet while editing.</p>
    <section aria-label="Shortcuts">
      <h3 style={{ margin: "12px 0 4px", fontSize: 13, color: "#c6c9d4" }}>Shortcuts</h3>
      {commandGroups().map(({ group, commands }) => <section key={group} aria-label={group} style={{ margin: "6px 0" }}>
        <h4 style={{ margin: "4px 0", fontSize: 12, color: "#a9a9b6" }}>{group}</h4>
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {commands.map(command => <li key={command.id} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "2px 8px" }}>
            <span>{command.label}</span>
            {command.shortcuts.length > 0 && <span className="ve-kbd">{command.shortcuts.map(shortcut => formatShortcut(shortcut, platform)).join("  ")}</span>}
          </li>)}
        </ul>
      </section>)}
    </section>
    <section aria-label="Terms">
      <h3 style={{ margin: "12px 0 4px", fontSize: 13, color: "#c6c9d4" }}>Terms</h3>
      <dl style={{ margin: 0 }}>
        {HELP_TERMS.map(({ term, explanation }) => <div key={term} style={{ margin: "4px 0" }}>
          <dt style={{ fontWeight: 600, display: "inline" }}>{term}</dt>
          <dd style={{ display: "inline", margin: "0 0 0 6px", color: "#d6d8e0" }}>{explanation}</dd>
        </div>)}
      </dl>
    </section>
  </dialog>;
}
