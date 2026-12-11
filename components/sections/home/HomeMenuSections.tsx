import Link from "next/link";

import BlockView from "@/components/common/Blocks";
import Container from "@/components/common/Container";
import { DishList } from "@/components/common/Interactive";
import Reveal from "@/components/common/Reveal";
import { home, restaurant as data } from "@/components/common/restaurant-content";
import { Action, Photo } from "@/components/common/RestaurantUI";
import SectionHeader from "@/components/common/SectionHeader";

export function HomeSignatureSection() {
  const { signature } = data;

  return (
    <section className="section">
      <Container>
        <div className="section-top">
          <SectionHeader
            label={signature.subtitle}
            title={signature.titlePart1}
            emphasis={signature.titleHighlight}
            description={signature.description}
          />
          <Action href="/menu" secondary>{home.menu.viewAll}</Action>
        </div>
        <Reveal>
          <DishList slider dishes={data.dishes} />
        </Reveal>
      </Container>
    </section>
  );
}

export function HomeMenuCardSection() {
  const menuRows = data.dishes.filter((dish) => dish.icon !== "Drinks").slice(0, 8);

  return (
    <section className="section ivory">
      <Container className="menu-card">
        <div className="menu-card-photo">
          <Reveal from="zoom">
            <Photo src={home.menu.photo} className="arch" sizes="(max-width: 900px) 90vw, 35vw" />
          </Reveal>
        </div>
        <div>
          <SectionHeader label={home.menu.label} title={home.menu.title} emphasis={home.menu.emphasis} />
          <ul className="price-list">
            {menuRows.map((dish, index) => (
              <li key={dish.id}>
                <Reveal delay={(index % 4) * 0.06}>
                  <Link href={dish.linkUrl}>
                    <span className="price-name">
                      {dish.title}
                      <i />
                      <b>{dish.linkText}</b>
                    </span>
                    <span className="price-text">{dish.fullDescription}</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <Action href="/menu">{home.menu.action}</Action>
        </div>
      </Container>
    </section>
  );
}

export function HomeExperiencesSection() {
  return <BlockView block={{ ...home.experiences, kind: "panels" }} />;
}
