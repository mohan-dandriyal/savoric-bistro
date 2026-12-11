import Reveal from "./Reveal";

export default function SectionHeader({ label, title, emphasis, description }: { label?: string; title: string; emphasis?: string; description?: string }) {
  return (
    <Reveal className="section-header">
      {label && <p className="eyebrow">{label}</p>}
      <h2>{title}{emphasis && <> <em>{emphasis}</em></>}</h2>
      {description && <p className="lede">{description}</p>}
    </Reveal>
  );
}
