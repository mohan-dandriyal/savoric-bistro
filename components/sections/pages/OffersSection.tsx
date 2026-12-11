import Reveal from "@/components/common/Reveal";
import { restaurant as data, ui } from "@/components/common/restaurant-content";
import { Card } from "@/components/common/RestaurantUI";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export default function OffersSection() {
  const { offers } = data;

  return (
    <SectionContent>
      <SectionHeader
        title={ui.slots.offers.title}
        emphasis={ui.slots.offers.emphasis}
        label={offers.subtitle}
        description={ui.slots.offers.description}
      />
      <div className="card-grid two">
        {offers.items
          .filter((item) => ui.slots.offers.ids.includes(item.id))
          .map((item, index) => (
            <Reveal key={item.id} delay={(index % 2) * 0.1}>
              <Card href="/reservation" title={item.title} image={item.image} description={item.description} />
            </Reveal>
          ))}
      </div>
    </SectionContent>
  );
}
