import type { ReactNode } from "react";
import { Container } from "@/components/ui";
import { HowTo } from "@/components/HowTo";
import { HudHeader } from "@/components/learn/HudHeader";
import type { Tone } from "@/components/learn/tone";

/** Signal colour for each section of the site. */
const toneByEyebrow: Record<string, Tone> = {
  "ai in your life": "cyan",
  "decision lab": "violet",
  "futures desk": "lime",
  "incident log": "coral",
  "for researchers": "cyan",
  "for educators": "violet",
  "scenario library": "violet",
};

/** Page header used across the site: the dark HUD panel, plus an optional "how it works" strip below it. */
export function PageHero({
  eyebrow,
  title,
  lede,
  children,
  steps,
  aside,
  tone,
}: {
  eyebrow: string;
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
  steps?: { title: string; text?: ReactNode }[];
  aside?: ReactNode;
  tone?: Tone;
}) {
  return (
    <>
      <HudHeader tone={tone ?? toneByEyebrow[eyebrow.toLowerCase()] ?? "violet"} eyebrow={eyebrow.toLowerCase()} title={title} lede={lede} aside={aside}>
        {children}
      </HudHeader>
      {steps && (
        <Container wide className="pt-6">
          <HowTo steps={steps} />
        </Container>
      )}
    </>
  );
}
