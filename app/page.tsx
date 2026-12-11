import Image from "next/image";
import { restaurant as data } from "@/data/restaurant";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { Action, Card, Photo, Review } from "@/components/common/RestaurantUI";
import BlogPreview from "@/components/common/BlogPreview";
import Reveal from "@/components/common/Reveal";
import { Carousel, DishList, Hero } from "@/components/common/Interactive";

export default function Home() {
  const { about, booking, experiences, reviews, signature } = data;
  return (
    <>
      <Hero slides={data.hero.slides} bookingLabel={booking.buttonText} />
      <section className="section">
        <Container className="about-split">
          <Reveal from="left" className="about-photos"><Photo src={about.image1} /><Photo src={about.image2} /></Reveal>
          <div><SectionHeader label={about.subtitle} title={about.title} description={about.description} /><Reveal delay={0.12}><ul className="feature-list">{about.features.map((feature) => <li key={feature.id}><strong>{feature.title}</strong><p>{feature.description}</p></li>)}</ul><Action href={about.button.url} secondary>{about.button.text}</Action></Reveal></div>
        </Container>
      </section>
      <section className="section section-tint">
        <Container>
          <div className="section-top"><SectionHeader label={signature.subtitle} title={signature.titlePart1} emphasis={signature.titleHighlight} description={signature.description} /><Action href="/menu" secondary>View Full Menu</Action></div>
          <Reveal><DishList slider dishes={signature.services.slice(0, 5)} /></Reveal>
        </Container>
      </section>
      <section className="section">
        <Container><SectionHeader label={experiences.subtitle} title={experiences.titlePart1} emphasis={experiences.titleHighlight} description={experiences.description} />
          <div className="card-grid">{experiences.features.slice(0, 3).map((item, index) => <Reveal key={item.id} delay={index * 0.12}><Card image={item.icon} title={item.title} description={item.description} href={`/${item.id}`} /></Reveal>)}</div>
        </Container>
      </section>
      <section className="section section-tint">
        <Container>
          <div className="section-top"><SectionHeader label={reviews.subtitle} title={reviews.titlePart1} emphasis={reviews.titleHighlight} /><Action href="/testimonials" secondary>View All Reviews</Action></div>
          <Reveal><Carousel label="Guest reviews" columns={2}>{reviews.testimonials.map((item) => <Review key={item.id} review={item} />)}</Carousel></Reveal>
        </Container>
      </section>
      <BlogPreview />
      <section className="booking-banner">
        <Image src={booking.bgImage} alt="" fill sizes="100vw" />
        <Container><SectionHeader title={booking.titlePart1} emphasis={booking.titleHighlight} description={booking.description} /><Reveal delay={0.12}><Action href={booking.buttonLink}>{booking.buttonText}</Action></Reveal></Container>
      </section>
    </>
  );
}
