import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { contactInfo, home, pages, phoneLink, resolveBlock, restaurant as data, routeLabels, ui } from "@/components/common/restaurant-content";
import BlockView from "./Blocks";
import Breadcrumb from "./Breadcrumb";
import Container from "./Container";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { Action, Card, Photo, Review } from "./RestaurantUI";
import { Accordion, DishList, Gallery, RequestForm } from "./Interactive";

export function pageMetadata(route: string): Metadata {
  return { title: routeLabels[route], description: pages[route]?.intro ?? data.header.imageAlt };
}

export function RestaurantPage({ route }: { route: string }) {
  const page = pages[route];
  return (
    <>
      <Breadcrumb title={routeLabels[route]} image={page.hero} text={page.intro} />
      {page.blocks.map((block, index) => 
      <Fragment key={index}>
        {block.kind === "slot" ? <Slot route={route} /> 
        : <BlockView block={resolveBlock(block)} />}
        </Fragment>)}
    </>
  );
}

function Content({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className="section"><Container className={className}>{children}</Container></section>;
}

export function ChefCards({ limit }: { limit?: number }) {
  return <div className="chef-grid">{data.chefs.members.slice(0, limit).map((item, index) => <Reveal key={item.id} delay={(index % 4) * 0.1}><Link href={`/chef/${item.id}`} className="chef-card"><Photo src={item.image} sizes="(max-width: 980px) 50vw, 25vw" /><div className="chef-box"><h3>{item.name}</h3><p>{item.designation}</p></div></Link></Reveal>)}</div>;
}

export function ContactCards() {
  return (
    <div className="contact-cards">
      <Reveal><article><MapPin size={26} strokeWidth={1.5} /><h3>{ui.contactCards.visit}</h3><p>{contactInfo.address}</p></article></Reveal>
      <Reveal delay={0.1}><article><Phone size={26} strokeWidth={1.5} /><h3>{ui.contactCards.call}</h3><a href={phoneLink}>{contactInfo.phone}</a></article></Reveal>
      <Reveal delay={0.2}><article><Mail size={26} strokeWidth={1.5} /><h3>{ui.contactCards.email}</h3><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></article></Reveal>
      <Reveal delay={0.3}><article><Clock size={26} strokeWidth={1.5} /><h3>{ui.contactCards.hours}</h3>{contactInfo.hours.map((item) => <p key={item}>{item}</p>)}</article></Reveal>
    </div>
  );
}

function ContactMap() {
  const { mapEmbedUrl } = data.contact.mapBox;
  const map = ui.contactMap;
  const address = contactInfo.address;
  if (!mapEmbedUrl || !address) return null;

  const embed = new URL(mapEmbedUrl);
  embed.searchParams.set("q", address);
  embed.searchParams.set("output", "embed");
  const directions = new URL("https://www.google.com/maps/dir/");
  directions.searchParams.set("api", "1");
  directions.searchParams.set("destination", address);

  return (
    <Content className="contact-map">
      <div className="section-top">
        <SectionHeader title={map.label} description={map.note} />
        <Action href={directions.href} secondary>{map.directions}</Action>
      </div>
      <iframe title={map.label} src={embed.href} width={1100} height={460} loading="lazy" referrerPolicy="no-referrer" />
    </Content>
  );
}

// The part of each page that is driven by site data: dishes, forms, photos and so on.
function Slot({ route }: { route: string }) {
  const title = routeLabels[route];
  const copy = ui.slots;
  const { reservation, contact, policies, setMenus, chefs, journal, reviews, faq, gallery, offers, signature } = data;
  const email = contactInfo.email;
  const policy = policies[route as keyof typeof policies];
  if (policy) {
    return (
      <Content className="reading">
        <SectionHeader label={ui.policyLabel} title={policy.introBox.title} />
        {policy.sections.map((item) => (
          <Reveal key={item.id}>
            <h2>{item.title}</h2>
            {item.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>
        ))}
        {
          policy.introBox.image && 
        <Photo className="policy-image mt-5" src={policy.introBox.image} alt={policy.introBox.text} sizes="(max-width: 920px) 90vw, 820px" />
        }
      </Content>
    );
  }
  switch (route) {
    case "about":
      return <Content><div className="section-top"><SectionHeader label={chefs.subtitle} title={chefs.titlePart1} emphasis={chefs.titleHighlight} description={chefs.description} /><Action href="/chef" secondary>{home.chefsAction}</Action></div><ChefCards limit={4} /></Content>;
    case "menu":
      return <Content><SectionHeader {...copy.menu} label={signature.subtitle} description={signature.description} /><DishList dishes={data.dishes} /></Content>;
    case "drinks-wine":
      return <Content><SectionHeader {...copy.drinks} /><DishList dishes={data.dishes.filter((item) => item.icon === "Drinks")} /></Content>;
    case "signature-dishes":
      return <Content><SectionHeader title={copy.signature.title} emphasis={copy.signature.emphasis} label={copy.signature.label} description={signature.description} /><DishList dishes={data.dishes.filter((item) => copy.signature.ids.includes(item.id))} /></Content>;
    case "seasonal-menu":
      return <Content><SectionHeader title={copy.seasonal.title} emphasis={copy.seasonal.emphasis} label={copy.seasonal.label} description={copy.seasonal.description} /><DishList dishes={data.dishes.filter((item) => copy.seasonal.ids.includes(item.id))} /></Content>;
    case "set-menus":
      return <Content className="story"><Reveal from="left" className="framed"><Photo src={copy.setMenus.photo} /></Reveal><div className="story-copy"><SectionHeader label={setMenus.subtitle} title={copy.setMenus.title} emphasis={copy.setMenus.emphasis} description={setMenus.description} /><ol className="steps">{setMenus.steps.map((item, index) => <li key={item.id}><Reveal delay={index * 0.08}><h3>{item.title}</h3><p>{item.description}</p></Reveal></li>)}</ol><Action href="/reservation">{copy.setMenus.action}</Action></div></Content>;
    case "catering":
    case "private-dining":
    case "celebrations":
      return <Content className="form-layout"><SectionHeader {...copy.enquiry} /><RequestForm type={title} fields={contact.formPlaceholders} submit={contact.formButtonText} email={email} /></Content>;
    case "offers":
      return <Content><SectionHeader title={copy.offers.title} emphasis={copy.offers.emphasis} label={offers.subtitle} description={copy.offers.description} /><div className="card-grid two">{offers.items.filter((item) => copy.offers.ids.includes(item.id)).map((item, index) => <Reveal key={item.id} delay={(index % 2) * 0.1}><Card href="/reservation" title={item.title} image={item.image} description={item.description} /></Reveal>)}</div></Content>;
    case "chef":
      return <Content><SectionHeader {...copy.chefs} label={chefs.subtitle} description={chefs.description} /><ChefCards /></Content>;
    case "gallery":
      return <Content><SectionHeader title={gallery.titlePart1} emphasis={gallery.titleHighlight} label={gallery.subtitle} description={gallery.description} /><Gallery photos={gallery.photos} /></Content>;
    case "testimonials":
      return <Content><SectionHeader title={reviews.titlePart1} emphasis={reviews.titleHighlight} label={reviews.subtitle} description={reviews.description} /><div className="review-grid">{reviews.testimonials.map((item, index) => <Reveal key={item.id} delay={(index % 2) * 0.12}><Review review={item} /></Reveal>)}</div></Content>;
    case "reservation":
      return <Content className="form-layout"><div><SectionHeader title={reservation.titlePart1} emphasis={reservation.titleHighlight} label={reservation.subtitle} description={reservation.description} /><ul className="feature-list">{reservation.whyBookBenefits.map((item) => <li key={item.id}><strong>{item.title}</strong><p>{item.description}</p></li>)}</ul></div><RequestForm type={title} party={reservation.brands} time={reservation.models} agreement={reservation.agreeText} fields={contact.formPlaceholders} submit={reservation.buttonText} email={email} /></Content>;
    case "blog":
      return <Content><SectionHeader title={journal.titlePart1} emphasis={journal.titleHighlight} label={journal.subtitle} description={journal.description} /><div className="card-grid">{journal.blogs.map((item, index) => <Reveal key={item.id} delay={(index % 3) * 0.1}><Card image={item.image} title={item.title} label={item.category} description={item.excerpt} href={item.linkUrl} /></Reveal>)}</div></Content>;
    case "faq":
      return <Content><SectionHeader title={faq.titlePart1} emphasis={faq.titleHighlight} label={faq.subtitle} description={faq.description} /><div className="faq-columns">{faq.categories.map((item) => <div key={item.id}><h3>{item.categoryName}</h3><Accordion items={item.questions} /></div>)}</div></Content>;
    case "contact":
      return <><Content><ContactCards /></Content><ContactMap /><Content className="form-layout"><div><SectionHeader title={copy.contact.title} emphasis={copy.contact.emphasis} label={contact.subtitle} description={contact.description} /><ul className="feature-list">{copy.contact.links.map(({ title, prefix, link, suffix }) => <li key={title}><strong>{title}</strong><p>{prefix}<Link href={link.href}>{link.text}</Link>{suffix}</p></li>)}</ul><Action href={contact.mapBox.buttonUrl} secondary>{contact.mapBox.buttonText}</Action></div><RequestForm type={title} fields={contact.formPlaceholders} submit={contact.formButtonText} email={email} /></Content></>;
  }
}
