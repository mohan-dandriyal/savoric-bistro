import BlockView from "@/components/common/Blocks";
import Container from "@/components/common/Container";
import { Carousel } from "@/components/common/Interactive";
import Reveal from "@/components/common/Reveal";
import { home, houseStats, restaurant as data } from "@/components/common/restaurant-content";
import { Action, Review } from "@/components/common/RestaurantUI";
import SectionHeader from "@/components/common/SectionHeader";
import ChefCards from "../ChefCards";

export function HomeChefsSection() {
  const { chefs } = data;

  return (
    <section className="section">
      <Container>
        <div className="section-top">
          <SectionHeader
            label={chefs.subtitle}
            title={chefs.titlePart1}
            emphasis={chefs.titleHighlight}
            description={chefs.description}
          />
          <Action href="/chef" secondary>{home.chefsAction}</Action>
        </div>
        <ChefCards limit={4} />
      </Container>
    </section>
  );
}

export function HomeStatsSection() {
  return <BlockView block={houseStats} />;
}

export function HomeReviewsSection() {
  const { reviews } = data;

  return (
    <section className="section">
      <Container>
        <div className="section-top">
          <SectionHeader
            label={reviews.subtitle}
            title={reviews.titlePart1}
            emphasis={reviews.titleHighlight}
          />
          <Action href="/testimonials" secondary>{home.reviewsAction}</Action>
        </div>
        <Reveal>
          <Carousel label={home.reviewsCarousel} columns={2}>
            {reviews.testimonials.map((review) => <Review key={review.id} review={review} />)}
          </Carousel>
        </Reveal>
      </Container>
    </section>
  );
}
