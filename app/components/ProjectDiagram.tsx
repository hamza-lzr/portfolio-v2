import Image from "next/image";
import { ArrowRight, Building2, Database, Globe, LayoutPanelLeft, Server, ShieldCheck, UserRound } from "lucide-react";
import type { Language, ProjectItem } from "../content";
import { badgesScreens } from "../work-media";
import { AppWindow } from "./AppWindow";

/** A small system diagram per project, drawn with keycap nodes. */
export function ProjectDiagram({ project, lang }: { project: ProjectItem; lang: Language }) {
  const first = badgesScreens[0];
  const visual = project.visual;

  if (visual.kind === "migration") {
    const a = visual.architecture;
    return (
      <AppWindow title={visual.label}>
      <div className="diagram" role="img" aria-label={visual.label}>
        <div className="migration">
          <div className="migration-col">
            <span className="eyebrow">{a.before}</span>
            <div className="node node--dashed">
              <Server size={16} aria-hidden="true" />
              <span>{a.previousApplication}</span>
            </div>
            <div className="node node--dashed">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{a.businessRules}</span>
            </div>
          </div>
          <div className="migration-arrow" aria-hidden="true">
            <ArrowRight size={16} />
          </div>
          <div className="migration-col">
            <span className="eyebrow">{a.after}</span>
            <div className="node">
              <LayoutPanelLeft size={16} aria-hidden="true" />
              <span>{a.interface}</span>
            </div>
            <div className="node node--key">
              <Server size={16} aria-hidden="true" />
              <span>{a.api}</span>
            </div>
          </div>
          <div className="migration-db signal">
            <Database size={15} aria-hidden="true" />
            {a.database}
          </div>
        </div>
      </div>
      </AppWindow>
    );
  }

  if (visual.kind === "ralydev") {
    const spaces = [
      { icon: Globe, ...visual.spaces.publicSite },
      { icon: UserRound, ...visual.spaces.clientPortal },
      { icon: Building2, ...visual.spaces.backOffice },
    ];
    return (
      <AppWindow title={visual.label}>
      <div className="diagram" role="img" aria-label={visual.label}>
        <div className="spaces">
          {spaces.map(({ icon: Icon, title, detail }) => (
            <div className="node" key={title}>
              <Icon size={16} aria-hidden="true" />
              <span>
                {title}
                <small>{detail}</small>
              </span>
            </div>
          ))}
        </div>
        <div className="spaces-bus">
          <div className="spaces-connector" aria-hidden="true" />
          <div className="spaces-stack">
            <div className="node node--key signal">
              <Server size={16} aria-hidden="true" />
              <span>{visual.api}</span>
            </div>
            <div className="node">
              <Database size={16} aria-hidden="true" />
              <span>{visual.database}</span>
            </div>
          </div>
        </div>
      </div>
      </AppWindow>
    );
  }

  return (
    <AppWindow title={first.path}>
      <Image src={first.src} alt={first.alt[lang]} width={1363} height={815} sizes="(max-width: 820px) 100vw, 600px" />
    </AppWindow>
  );
}
