import { articles, detail, restaurant, routeLabels } from "@/components/common/restaurant-content";
import type { Block } from "@/types/template.type";
import { notFound } from "next/navigation";
import { CalendarDays } from "lucide-react";
import BlockView from "./Blocks";
import Breadcrumb from "./Breadcrumb";
import Container from "./Container";
import Reveal from "./Reveal";
import { Action, Card, Photo } from "./RestaurantUI";
import SectionHeader from "./SectionHeader";

const items = {
  menu: restaurant.dishes.map((dish) => ({ slug: dish.id, title: dish.title, image: dish.image, label: dish.icon, description: dish.fullDescription, price: dish.linkText })),
  chef: restaurant.chefs.members.map((chef) => ({ slug: chef.id, title: chef.name, image: chef.image, label: chef.designation, description: chef.about, price: "" })),
  blog: restaurant.journal.blogs.map((blog) => ({ slug: blog.id, title: blog.title, image: blog.image, label: blog.category, description: blog.excerpt, price: "" })),
};

type Kind = keyof typeof items;

export function detailParams(kind: Kind) {
  return items[kind].map(({ slug }) => ({ slug }));
}

function findItem(kind: Kind, slug: string) {
  const item = items[kind].find((item) => item.slug === slug);
  if (!item) notFound();
  return item;
}

export function detailMetadata(kind: Kind, slug: string) {
  const item = findItem(kind, slug);
  return { title: item.title, description: item.description };
}

export function DetailPage({ kind, slug }: { kind: Kind; slug: string }) {
  const item = findItem(kind, slug);
  const start = items[kind].findIndex((entry) => entry.slug === slug);
  const others = [1, 2, 3].map((step) => items[kind][(start + step) % items[kind].length]);
  const article = articles[slug];
  const actions = <div className="actions"><Action href={detail.booking.href}>{detail.booking.button}</Action><Action href={`/${kind}`} secondary>{routeLabels[kind]}</Action></div>;
  return (
    <>
      <Breadcrumb title={item.title} image={kind === "blog" ? item.image : detail.heroes[kind]} parent={{ href: `/${kind}`, label: routeLabels[kind] }} />
      <section className="section">
        {kind === "blog" ? (
          <Container className="article">
            <p className="eyebrow">{item.label}</p>
            <p className="article-intro">{item.description}</p>
            {article?.paragraphs.slice(0, 2).map((paragraph) => <Reveal key={paragraph}><p>{paragraph}</p></Reveal>)}
            {article && <Reveal><blockquote>{article.quote}</blockquote></Reveal>}
            {article?.paragraphs.slice(2).map((paragraph) => <Reveal key={paragraph}><p>{paragraph}</p></Reveal>)}
            {article && <Reveal><h2>{detail.articleTips}</h2><ul className="ticks">{article.tips.map((tip) => <li key={tip}><CalendarDays size={16} />{tip}</li>)}</ul></Reveal>}
            {actions}
          </Container>
        ) : (
          <Container className="story">
            <Reveal from="left" className={kind === "chef" ? "portrait" : "framed"}><Photo src={item.image} className={kind === "chef" ? "arch" : ""} sizes="(max-width: 900px) 90vw, 45vw" /></Reveal>
            <div className="story-copy">
              <SectionHeader title={kind === "chef" ? item.label : detail.dishTitle} emphasis={kind === "chef" ? undefined : detail.dishEmphasis} label={kind === "chef" ? detail.chefLabel : item.label} description={item.description} />
              {item.price && <p className="price">{item.price}</p>}
              {kind === "menu" && <p className="note">{detail.dishNote}</p>}
              {actions}
            </div>
          </Container>
        )}
      </section>
      {(detail.extras[kind] as Block[]).map((block, index) => <BlockView key={index} block={block} />)}
      <section className="section">
        <Container><SectionHeader title={detail.related[kind].title} emphasis={detail.related[kind].em} label={detail.relatedLabel} /><div className="card-grid">{others.map((other, index) => <Reveal key={other.slug} delay={index * 0.1}><Card image={other.image} title={other.title} label={other.label} price={other.price || undefined} description={other.description} href={`/${kind}/${other.slug}`} /></Reveal>)}</div></Container>
      </section>
      <BlockView block={{ ...detail.booking, kind: "cta" }} />
    </>
  );
}
