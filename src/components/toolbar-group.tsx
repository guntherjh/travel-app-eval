import type { HTMLAttributes } from "react";

export function ToolbarGroup(props: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className="toolbar-group" {...props}>
      <button className="toolbar-button" onClick={() => undefined}>
        Zoom in
      </button>
      <button className="toolbar-button" onClick={() => undefined}>
        Zoom out
      </button>
    </div>
  );
}
