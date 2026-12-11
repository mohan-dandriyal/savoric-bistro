import Reveal from "./Reveal";
import SplitText from "./SplitText";

export default function SectionHeader({ label, title, emphasis, description }: { label?: string; title: string; emphasis?: string; description?: string }) {
  return (
    <div className="section-header">
      {label && <Reveal><p className="eyebrow">{label}</p></Reveal>}
      <SplitText text={title} emphasis={emphasis} />
      {description && <Reveal delay={0.15}><p className="lede">{description}</p></Reveal>}
    </div>
  );
}
