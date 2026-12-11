import { Accordion } from "@/components/common/Interactive";
import { restaurant as data } from "@/components/common/restaurant-content";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export default function FaqSection() {
  const { faq } = data;

  return (
    <SectionContent>
      <SectionHeader
        title={faq.titlePart1}
        emphasis={faq.titleHighlight}
        label={faq.subtitle}
        description={faq.description}
      />
      <div className="faq-columns">
        {faq.categories.map((category) => (
          <div key={category.id}>
            <h3>{category.categoryName}</h3>
            <Accordion items={category.questions} />
          </div>
        ))}
      </div>
    </SectionContent>
  );
}
