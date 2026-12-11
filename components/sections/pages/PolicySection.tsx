import Reveal from "@/components/common/Reveal";
import { restaurant as data, ui } from "@/components/common/restaurant-content";
import { Photo } from "@/components/common/RestaurantUI";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export default function PolicySection({ route }: { route: string }) {
  const policy = data.policies[route as keyof typeof data.policies];

  if (!policy) return null;

  return (
    <SectionContent className="reading">
      <SectionHeader label={ui.policyLabel} title={policy.introBox.title} />
      {policy.sections.map((section) => (
        <Reveal key={section.id}>
          <h2>{section.title}</h2>
          {section.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </Reveal>
      ))}
      {policy.introBox.image && (
        <Photo
          className="policy-image mt-5"
          src={policy.introBox.image}
          alt={policy.introBox.text}
          sizes="(max-width: 920px) 90vw, 820px"
        />
      )}
    </SectionContent>
  );
}
