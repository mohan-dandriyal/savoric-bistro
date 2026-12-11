import { notFound } from "next/navigation";
import { restaurant, routeLabels } from "@/data/restaurant";
import Breadcrumb from "./Breadcrumb";
import Container from "./Container";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { Action, Photo } from "./RestaurantUI";

const items = {
  menu: restaurant.dishes.map((dish) => ({ slug: dish.id, title: dish.title, image: dish.image, label: dish.icon, description: dish.fullDescription, price: dish.linkText })),
  chef: restaurant.chefs.members.map((chef) => ({ slug: chef.id, title: chef.name, image: chef.image, label: chef.designation, description: chef.about })),
  blog: restaurant.articles.map(({ blog }) => ({ slug: blog.id, title: blog.title, image: blog.image, label: blog.author, description: blog.paragraphs[0], extra: blog.bottomParagraphs })),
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
  return (
    <>
      <Breadcrumb title={item.title} parent={{ href: `/${kind}`, label: routeLabels[kind] }} />
      <section className="section">
        <Container className={kind === "blog" ? "reading" : "split"}>
          <Reveal from="left"><Photo src={item.image} /></Reveal>
          <div><SectionHeader title={item.title} label={item.label} description={item.description} />
          {"price" in item && <p className="price">{item.price as string}</p>}
          {"extra" in item && (item.extra as string[]).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="actions"><Action href={`/${kind}`} secondary>{routeLabels[kind]}</Action><Action href="/reservation">Book a Table</Action></div></div>
        </Container>
      </section>
    </>
  );
}
