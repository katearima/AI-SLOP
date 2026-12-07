import type { IncidentCategory } from "@/lib/types";

export const incidentCategoryLabel: Record<IncidentCategory, string> = {
  cybersecurity: "Cybersecurity",
  privacy: "Privacy",
  deepfakes: "Deepfakes",
  misinformation: "Misinformation",
  discrimination: "Discrimination",
  healthcare: "Healthcare",
  "autonomous-agents": "Autonomous agents",
  education: "Education",
  government: "Government",
  employment: "Employment",
};

export const verificationLabel = {
  documented: { label: "Documented", cls: "bg-green-soft text-green-ink", glyph: "●" },
  "partially-documented": { label: "Partially documented", cls: "bg-amber-soft text-amber-ink", glyph: "◐" },
  allegation: { label: "Allegation", cls: "bg-coral-soft text-coral-ink", glyph: "○" },
} as const;
