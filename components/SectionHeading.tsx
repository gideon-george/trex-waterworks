import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  /** Use light text (for navy backgrounds) */
  light?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`mb-2 text-xs font-semibold uppercase tracking-[0.18em] ${
          light ? "text-steel" : "text-ink-soft"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-heading text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-steel-light" : "text-ink-soft"
          }`}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
