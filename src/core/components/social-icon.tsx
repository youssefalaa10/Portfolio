import { GitHub, Khamsat, LinkedIn, Upwork } from "@/components/ui/icons";

type SocialIconProps = {
  label: string;
  className?: string;
};

/**
 * Maps a `SocialLink.label` to its glyph. Falls back to initials for a
 * platform that doesn't have one yet, so adding a handle never needs a code
 * change here first.
 */
export function SocialIcon({ label, className }: SocialIconProps) {
  switch (label) {
    case "LinkedIn":
      return <LinkedIn className={className} />;
    case "GitHub":
      return <GitHub className={className} />;
    case "Upwork":
      return <Upwork className={className} />;
    case "Khamsat":
      return <Khamsat className={className} />;
    default:
      return <span aria-hidden>{label.slice(0, 2)}</span>;
  }
}
