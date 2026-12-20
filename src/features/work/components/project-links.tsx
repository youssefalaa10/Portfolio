import type { ReactElement, SVGProps } from "react";

import { Apple, Globe, GooglePlay } from "@/components/ui/icons";
import { cn } from "@/core/utils/cn";

import type { ProjectLinks as ProjectLinksData } from "../data/projects";

export type ProjectLinkLabels = {
  readonly appStore: string;
  readonly googlePlay: string;
  readonly website: string;
};

type ProjectLinksProps = {
  links?: ProjectLinksData;
  labels: ProjectLinkLabels;
  className?: string;
};

const LINK_ITEMS: readonly {
  readonly key: keyof ProjectLinksData;
  readonly Icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
}[] = [
  { key: "appStore", Icon: Apple },
  { key: "googlePlay", Icon: GooglePlay },
  { key: "website", Icon: Globe },
];

/**
 * Minimal horizontal row of external store/website icon links for a project.
 * Renders nothing when no links are configured.
 */
export function ProjectLinks({ links, labels, className }: ProjectLinksProps) {
  if (!links) return null;

  const available = LINK_ITEMS.flatMap(({ key, Icon }) => {
    const href = links[key];
    return href ? [{ key, href, label: labels[key], Icon }] : [];
  });

  if (available.length === 0) return null;

  return (
    <ul className={cn("relative z-10 flex shrink-0 items-center gap-2.5", className)}>
      {available.map(({ key, href, label, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={label}
            title={label}
            className="inline-flex items-center justify-center p-1 text-black transition-opacity duration-200 hover:opacity-60"
          >
            <Icon className="size-7" />
          </a>
        </li>
      ))}
    </ul>
  );
}
