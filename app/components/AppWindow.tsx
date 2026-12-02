import type React from "react";

/** The design file's App Window Mockup: a keycap-shadowed frame with a title bar. */
export function AppWindow({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className={`app-window ${className}`}>
      <div className="app-window-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{title}</span>
      </div>
      <div className="app-window-body">{children}</div>
    </figure>
  );
}
