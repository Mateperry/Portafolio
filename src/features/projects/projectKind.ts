import type { BadgeTone } from "../../components/ui/Badge";
import type { ProjectKind } from "../../data/types";

export const KIND_LABELS: Record<ProjectKind, string> = {
  fullstack: "Full Stack",
  frontend: "Frontend",
};

export const KIND_TONES: Record<ProjectKind, BadgeTone> = {
  fullstack: "accent",
  frontend: "neutral",
};
