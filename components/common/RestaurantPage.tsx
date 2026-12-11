import type { Metadata } from "next";
import { restaurant as data, routeLabels } from "@/data/restaurant";
import Breadcrumb from "./Breadcrumb";
import Container from "./Container";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { Action, Card, Photo, Review } from "./RestaurantUI";
import { Accordion, DishList, Gallery, RequestForm } from "./Interactive";

const descriptions: Record<string, string> = {
  about: data.about.description,
  menu: data.signature.description,
  "drinks-wine": "Explore drinks from the bistro and café.",
  "signature-dishes": data.signature.description,
  "seasonal-menu": "Explore our market-led seasonal dishes.",
  "set-menus": data.setMenus.description,
  ...Object.fromEntries(data.experiences.features.map((experience) => [experience.id, experience.description])),
  chef: data.chefs.description,
  gallery: data.gallery.description,
  "awards-press": data.press.description,
  testimonials: data.reviews.description,
  reservation: data.reservation.description,
  blog: data.journal.description,
  faq: data.faq.description,
  contact: data.contact.description,
};

export function pageMetadata(route: string): Metadata {
  return { title: routeLabels[route], description: descriptions[route] ?? data.header.imageAlt };
}

export function RestaurantPage({ route }: { route: string }) {
  return <><Breadcrumb title={routeLabels[route]} /><PageContent route={route} /></>;
}

function Content({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className="section"><Container className={className}>{children}</Container></section>;
}

function PageContent({ route }: { route: string }) {
  const title = routeLabels[route];
  const { about, reservation, contact, policies, setMenus, chefs, journal, reviews, faq, gallery, press, offers } = data;
  const email = data.footer.middleSection.email;
  const policy = policies[route as keyof typeof policies];
  if (policy) {
    return <Content className="reading"><p className="eyebrow">{policy.introBox.title}</p>{policy.sections.map((item) => <div key={item.id}><h2>{item.title}</h2>{item.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>)}</Content>;
  }
  switch (route) {
    case "about":
      return <><Content className="about-split"><Reveal from="left" className="about-photos"><Photo src={about.image1} /><Photo src={about.image2} /></Reveal><div><SectionHeader title={about.title} label={about.subtitle} description={about.description} /><Action href="/menu">Explore Menu</Action></div></Content><Content><div className="feature-grid">{about.features.map((item, index) => <Reveal key={item.id} delay={index * 0.1}><article><h3>{item.title}</h3><p>{item.description}</p></article></Reveal>)}</div></Content></>;
    case "menu":
    case "drinks-wine":
    case "signature-dishes":
    case "seasonal-menu": {
      const dishes = route === "signature-dishes" ? data.signature.services.slice(0, 5)
        : route === "drinks-wine" ? data.dishes.filter((item) => item.icon === "Drinks")
        : route === "seasonal-menu" ? data.dishes.filter((item) => ["market-salad", "berry-cake", "herb-salad", "garden-pesto-pasta"].includes(item.id)) : data.dishes;
      return <Content><SectionHeader title={title} label={data.signature.subtitle} description={descriptions[route]} /><DishList dishes={dishes} /><div className="section-action"><Action href="/reservation">Book a Table</Action></div></Content>;
    }
    case "set-menus":
      return <Content className="split"><Reveal from="left"><Photo src={data.dishes[0].image} /></Reveal><div><SectionHeader label={setMenus.subtitle} title={title} description={setMenus.description} /><ol className="course-list">{setMenus.steps.map((item) => <li key={item.id}><h3>{item.title}</h3><p>{item.description}</p></li>)}</ol><Action href="/private-dining">{setMenus.bannerTitle}</Action></div></Content>;
    case "catering":
    case "private-dining":
    case "celebrations": {
      const experience = data.experiences.features.find((item) => item.id === route);
      return <><Content className="split">{experience && <Reveal from="left"><Photo src={experience.icon} /></Reveal>}<div><SectionHeader title={title} label={data.experiences.subtitle} description={experience?.description} /><Action href="/set-menus" secondary>View Set Menus</Action></div></Content><Content className="form-layout"><SectionHeader title="Tell us what you’re planning" description="Include your preferred date, guest count and any dietary requirements." /><RequestForm type={title} fields={contact.formPlaceholders} submit={contact.formButtonText} email={email} /></Content></>;
    }
    case "offers":
      return <Content><SectionHeader title={title} label={offers.subtitle} description={descriptions[route]} /><div className="card-grid">{offers.items.slice(0, 4).map((item, index) => <Reveal key={item.id} delay={(index % 3) * 0.1}><Card href="/reservation" title={item.title} image={item.image} /></Reveal>)}</div></Content>;
    case "chef":
      return <Content><SectionHeader title="In the kitchen" label={chefs.subtitle} description={chefs.description} /><div className="card-grid">{chefs.members.map((item, index) => <Reveal key={item.id} delay={(index % 3) * 0.1}><Card title={item.name} label={item.designation} image={item.image} href={`/chef/${item.id}`} /></Reveal>)}</div></Content>;
    case "gallery":
      return <Content><SectionHeader title={gallery.titlePart1} emphasis={gallery.titleHighlight} label={gallery.subtitle} description={gallery.description} /><Gallery photos={gallery.photos} /></Content>;
    case "awards-press":
      return <Content className="split"><Reveal from="left"><Photo src={press.bgImage} /></Reveal><div><SectionHeader title={title} label={press.subtitle} description={press.description} /><Action href="/contact">Press Enquiries</Action></div></Content>;
    case "testimonials":
      return <Content><SectionHeader title={reviews.titlePart1} emphasis={reviews.titleHighlight} label={reviews.subtitle} /><div className="review-grid">{reviews.testimonials.map((item, index) => <Reveal key={item.id} delay={(index % 2) * 0.12}><Review review={item} /></Reveal>)}</div><div className="section-action"><Action href="/reservation">Book a Table</Action></div></Content>;
    case "reservation":
      return <Content className="form-layout"><div><SectionHeader title={reservation.titlePart1} emphasis={reservation.titleHighlight} label={reservation.subtitle} description={reservation.description} /><ul className="feature-list">{reservation.whyBookBenefits.map((item) => <li key={item.id}><strong>{item.title}</strong><p>{item.description}</p></li>)}</ul><Action href="/private-dining" secondary>{reservation.helpTitle}</Action></div><RequestForm type={title} party={reservation.brands} time={reservation.models} agreement={reservation.agreeText} fields={contact.formPlaceholders} submit={reservation.buttonText} email={email} /></Content>;
    case "blog":
      return <Content><SectionHeader title={journal.titlePart1} emphasis={journal.titleHighlight} label={journal.subtitle} description={journal.description} /><div className="card-grid">{journal.blogs.map((item, index) => <Reveal key={item.id} delay={(index % 3) * 0.1}><Card image={item.image} title={item.title} label={item.category} description={item.excerpt} href={item.linkUrl} /></Reveal>)}</div></Content>;
    case "faq":
      return <Content className="reading"><SectionHeader title={title} label={faq.subtitle} description={faq.description} />{faq.categories.map((item) => <div key={item.id}><h2>{item.categoryName}</h2><Accordion items={item.questions} /></div>)}<Action href={faq.sidebar.contactBox.buttonUrl}>{faq.sidebar.contactBox.buttonText}</Action></Content>;
    case "contact":
      return <Content className="form-layout"><div><SectionHeader title={contact.contactInfoTitle} label={contact.subtitle} description={contact.description} /><ul className="feature-list">{contact.contactInfoItems.map((item) => <li key={item.id}><strong>{item.title}</strong><p>{item.detail1}</p></li>)}</ul><Action href={contact.mapBox.buttonUrl} secondary>{contact.mapBox.buttonText}</Action></div><RequestForm type={title} fields={contact.formPlaceholders} submit={contact.formButtonText} email={email} /></Content>;
  }
}
