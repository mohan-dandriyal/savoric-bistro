import Link from "next/link";
import { home, houseStats, restaurant as data, whyChooseUs } from "@/components/common/restaurant-content";
import { ArrowUpRight, CalendarDays, Clock, MapPin, Users } from "lucide-react";
import BlockView, { Marquee } from "@/components/common/Blocks";
import BlogPreview from "@/components/common/BlogPreview";
import Container from "@/components/common/Container";
import { Carousel, DishList, Hero } from "@/components/common/Interactive";
import { ChefCards } from "@/components/common/RestaurantPage";
import { Action, Photo, Review } from "@/components/common/RestaurantUI";
import Reveal from "@/components/common/Reveal";
import SectionHeader from "@/components/common/SectionHeader";

export default function Home() {
  const { about, booking, reviews, signature, chefs } = data;
  const menuRows = data.dishes.filter((dish) => dish.icon !== "Drinks").slice(0, 8);
  return (
    <>
      <Hero slides={data.hero.slides} bookingLabel={booking.buttonText} />
      <Container className="reserve-bar">
        {home.reserve.items.map(({ label, text, href }, index) => {
          const Icon = [Clock, CalendarDays, Users, MapPin][index];
          return <div key={label}>{Icon && <Icon size={22} strokeWidth={1.4} />}<p><strong>{label}</strong>{href ? <Link href={href}>{text}</Link> : text}</p></div>;
        })}
        <Action href={home.reserve.action.href}>{home.reserve.action.text}</Action>
      </Container>

      <BlockView block={{ kind: "story", ...home.story, label: about.subtitle, body: [about.description], points: about.listItems.map((item) => item.text), action: { text: about.button.text, href: about.button.url } }} />
      <Marquee words={home.marquee} />

      <section className="section">
        <Container>
          <div className="section-top"><SectionHeader label={signature.subtitle} title={signature.titlePart1} emphasis={signature.titleHighlight} description={signature.description} /><Action href="/menu" secondary>{home.menu.viewAll}</Action></div>
          <Reveal><DishList slider dishes={data.dishes} /></Reveal>
        </Container>
      </section>

      <BlockView block={whyChooseUs} />

      <BlockView block={{ ...home.experiences, kind: "panels" }} />

      <section className="section ivory">
        <Container className="menu-card">
          <div className="menu-card-photo"><Reveal from="zoom"><Photo src={home.menu.photo} className="arch" sizes="(max-width: 900px) 90vw, 35vw" /></Reveal></div>
          <div>
            <SectionHeader label={home.menu.label} title={home.menu.title} emphasis={home.menu.emphasis} />
            <ul className="price-list">
              {menuRows.map((dish, index) => (
                <li key={dish.id}><Reveal delay={(index % 4) * 0.06}><Link href={dish.linkUrl}><span className="price-name">{dish.title}<i /><b>{dish.linkText}</b></span><span className="price-text">{dish.fullDescription}</span></Link></Reveal></li>
              ))}
            </ul>
            <Action href="/menu">{home.menu.action}</Action>
          </div>
        </Container>
      </section>

      <BlockView block={{ ...home.quote, kind: "quote" }} />

      <section className="section">
        <Container>
          <div className="section-top"><SectionHeader label={chefs.subtitle} title={chefs.titlePart1} emphasis={chefs.titleHighlight} description={chefs.description} /><Action href="/chef" secondary>{home.chefsAction}</Action></div>
          <ChefCards limit={4} />
        </Container>
      </section>

      <BlockView block={houseStats} />

      <section className="section">
        <Container>
          <div className="section-top"><SectionHeader label={reviews.subtitle} title={reviews.titlePart1} emphasis={reviews.titleHighlight} /><Action href="/testimonials" secondary>{home.reviewsAction}</Action></div>
          <Reveal><Carousel label={home.reviewsCarousel} columns={2}>{reviews.testimonials.map((item) => <Review key={item.id} review={item} />)}</Carousel></Reveal>
        </Container>
      </section>

      <BlockView block={{ ...home.mosaic, kind: "mosaic" }} />
      <Container className="center-link"><Link href="/gallery" className="text-link">{home.galleryAction} <ArrowUpRight size={16} /></Link></Container>

      <div className="ivory"><BlogPreview /></div>

      <BlockView block={{ kind: "cta", title: booking.titlePart1, em: booking.titleHighlight, text: booking.description, photo: home.bookingPhoto, href: booking.buttonLink, button: booking.buttonText }} />
    </>
  );
}
