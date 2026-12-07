import { DecodeText } from "@/components/motion/DecodeText";
import { cx } from "@/components/ui";

/** Headline that decodes on load, then briefly tears every few seconds. The tinted copies are decorative. */
export function GlitchTitle({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cx("glitch", className)}>
      <DecodeText text={text} />
      <span aria-hidden className="glitch-layer g1">{text}</span>
      <span aria-hidden className="glitch-layer g2">{text}</span>
    </span>
  );
}
