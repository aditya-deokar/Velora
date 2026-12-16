import type { ReactNode } from "react";

/** Shared empty-state UI for editor panels: one status sentence telling the user what the panel shows
 * and what to do next. The copy lives in pure functions so tests pin the exact product wording. */
export function EmptyState({ children, testId }: { children: ReactNode; testId?: string }) {
  return <p className="ve-empty" role="status" {...(testId ? { "data-testid": testId } : {})}>{children}</p>;
}
export function layersEmpty(query: string, animatedOnly: boolean): string {
  if (query.trim()) return `No layers match "${query}". Clear the search to see every layer.`;
  if (animatedOnly) return "No animated layers. Turn off Animated to see every layer.";
  return "No layers in this scene. Add a Surface or element to the scene source to edit it here.";
}
export function timelineEmpty(rowCount: number): string {
  if (rowCount === 0) return "No animation tracks yet. Select a layer and press Alt+K to add a keyframe.";
  return "No keyframes yet. Select a layer and a property, then press Alt+K to add one.";
}
export function paletteEmpty(query: string): string {
  return `No commands match "${query}". Try "keyframe", "easing" or "view".`;
}
