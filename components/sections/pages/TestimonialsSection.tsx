import Reveal from "@/components/common/Reveal";
import { restaurant as data } from "@/components/common/restaurant-content";
import { Review } from "@/components/common/RestaurantUI";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export default function TestimonialsSection() {
  const { reviews } = data;

  return (
    <SectionContent>
      <SectionHeader
        title={reviews.titlePart1}
        emphasis={reviews.titleHighlight}
        label={reviews.subtitle}
        description={reviews.description}
      />
      <div className="review-grid">
        {reviews.testimonials.map((review, index) => (
          <Reveal key={review.id} delay={(index % 2) * 0.12}>
            <Review review={review} />
          </Reveal>
        ))}
      </div>
    </SectionContent>
  );
}
