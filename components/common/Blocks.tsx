import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, CalendarDays, Camera, Check, ChefHat, Clock, Coffee, Flame, Gift, HeartHandshake, Leaf, MapPin, MessageCircle, Newspaper, ShieldCheck, Sparkles, Users, Utensils, Wine, type LucideIcon } from "lucide-react";
import type { Block, PanelItem } from "@/types/template.type";
import { ui } from "./restaurant-content";
import Container from "./Container";
import Counter from "./Counter";
import { Accordion } from "./Interactive";
import Reveal from "./Reveal";
import { Action, Photo } from "./RestaurantUI";
import SectionHeader from "./SectionHeader";

const featureIcons: Record<string, LucideIcon> = { CalendarDays, Camera, ChefHat, Clock, Coffee, Flame, Gift, HeartHandshake, Leaf, MapPin, MessageCircle, Newspaper, ShieldCheck, Sparkles, Users, Utensils, Wine };

type Of<K extends Block["kind"]> = Extract<Block, { kind: K }>;

function Head({ block, center = false }: { block: { label: string; title: string; em?: string; text?: string }; center?: boolean }) {
  return <div className={center ? "head-center" : undefined}><SectionHeader label={block.label} title={block.title} emphasis={block.em} description={block.text} /></div>;
}

function Story({ block }: { block: Of<"story"> }) {
  return (
    <section className="section">
      <Container className={`story${block.flip ? " flip" : ""}`}>
        <Reveal from={block.flip ? "right" : "left"} className="story-photos">
          <Photo src={block.photo} className="arch" sizes="(max-width: 900px) 90vw, 45vw" />
          <Photo src={block.photo2} className="inset" sizes="(max-width: 900px) 45vw, 22vw" />
        </Reveal>
        <div className="story-copy">
          <Head block={block} />
          <Reveal delay={0.1}>
            {block.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {block.points && <ul className="ticks">{block.points.map((point) => <li key={point}><Check size={16} />{point}</li>)}</ul>}
            {block.action && <Action href={block.action.href}>{block.action.text}</Action>}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Features({ block }: { block: Of<"features"> }) {
  return (
    <section className={`section ${block.dark ? "dark" : "ivory"}`}>
      <Container>
        <Head block={block} center />
        <div className={block.photo ? "why" : "feature-row"}>
          {block.items.map(({ icon, title, text }, index) => {
            const Icon = featureIcons[icon] ?? Sparkles;
            return (
            <Reveal key={title} delay={(index % 3) * 0.1} className="feature">
              <span className="feature-icon"><Icon size={28} strokeWidth={1.3} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
            );
          })}
          {block.photo && <Reveal from="zoom" className="why-photo"><Photo src={block.photo} className="arch" /></Reveal>}
        </div>
      </Container>
    </section>
  );
}

function Awards({ block }: { block: Of<"awards"> }) {
  return (
    <section className="section ivory">
      <Container>
        <Head block={block} center />
        <div className="awards">
          {block.items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 0.1}>
              <article className="award">
                <span className="award-icon"><Award size={28} strokeWidth={1.4} /></span>
                <div><span className="award-year">{item.year}</span><h3>{item.title}</h3><p>{item.by}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Timeline({ block }: { block: Of<"timeline"> }) {
  return (
    <section className="section ivory">
      <Container>
        <Head block={block} center />
        <ol className="timeline">
          {block.items.map((item, index) => (
            <li key={item.mark}>
              <Reveal from={index % 2 ? "right" : "left"} className="timeline-photo"><Photo src={item.photo} /></Reveal>
              <Reveal className="timeline-copy"><span className="timeline-mark">{item.mark}</span><h3>{item.title}</h3><p>{item.text}</p></Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function PanelBody({ item }: { item: PanelItem }) {
  return (
    <>
      <Image src={item.photo} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" />
      <div className="panel-body"><h3>{item.title}</h3><div className="panel-more"><p>{item.text}</p>{item.href && <span className="text-link">{ui.discover} <ArrowUpRight size={16} /></span>}</div></div>
    </>
  );
}

export function Panels({ block }: { block: Of<"panels"> }) {
  return (
    <section className="section">
      <Container>
        <Head block={block} />
        <Reveal className="panels">
          {block.items.map((item) => item.href
            ? <Link key={item.title} href={item.href} className="panel"><PanelBody item={item} /></Link>
            : <div key={item.title} className="panel"><PanelBody item={item} /></div>)}
        </Reveal>
      </Container>
    </section>
  );
}

function Steps({ block }: { block: Of<"steps"> }) {
  return (
    <section className="section ivory">
      <Container className="story flip">
        <Reveal from="right" className="framed"><Photo src={block.photo} sizes="(max-width: 900px) 90vw, 45vw" /></Reveal>
        <div className="story-copy">
          <Head block={block} />
          <ol className="steps">{block.items.map((item, index) => <li key={item.title}><Reveal delay={index * 0.08}><h3>{item.title}</h3><p>{item.text}</p></Reveal></li>)}</ol>
        </div>
      </Container>
    </section>
  );
}

function Faq({ block }: { block: Of<"faq"> }) {
  return (
    <section className="section">
      <Container className="story">
        <Reveal from="left" className="framed"><Photo src={block.photo} sizes="(max-width: 900px) 90vw, 45vw" /></Reveal>
        <div className="story-copy">
          <Head block={block} />
          <Accordion items={block.items.map((item) => ({ id: item.question, ...item }))} />
          <Link href="/faq" className="text-link">{ui.allQuestions} <ArrowUpRight size={16} /></Link>
        </div>
      </Container>
    </section>
  );
}

function Mosaic({ block }: { block: Of<"mosaic"> }) {
  return (
    <section className="section">
      <Container>
        <Head block={block} center />
        <div className="mosaic">{block.photos.map((photo, index) => <Reveal key={photo} from="zoom" delay={index * 0.08}><Photo src={photo} /></Reveal>)}</div>
      </Container>
    </section>
  );
}

function Quote({ block }: { block: Of<"quote"> }) {
  return (
    <section className="quote">
      <Image src={block.photo} alt="" fill sizes="100vw" />
      <Container><Reveal><figure><blockquote>{block.quote}</blockquote><figcaption>{block.by}</figcaption></figure></Reveal></Container>
    </section>
  );
}

function Stats({ block }: { block: Of<"stats"> }) {
  return (
    <section className="stats">
      <Container className="stats-row">{block.items.map((item) => <div key={item.label}><strong><Counter value={item.value} />{item.suffix}</strong><span>{item.label}</span></div>)}</Container>
    </section>
  );
}

function Cta({ block }: { block: Of<"cta"> }) {
  return (
    <section className="booking-banner">
      <Image src={block.photo} alt="" fill sizes="100vw" />
      <Container><SectionHeader title={block.title} emphasis={block.em} description={block.text} /><Reveal delay={0.12}><Action href={block.href}>{block.button}</Action></Reveal></Container>
    </section>
  );
}

export function Marquee({ words }: { words: string[] }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div style={{ "--count": words.length } as CSSProperties}>{[...words, ...words, ...words, ...words].map((word, index) => <span key={index}>{word}</span>)}</div>
    </div>
  );
}

export default function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "story": return <Story block={block} />;
    case "features": return <Features block={block} />;
    case "awards": return <Awards block={block} />;
    case "timeline": return <Timeline block={block} />;
    case "panels": return <Panels block={block} />;
    case "steps": return <Steps block={block} />;
    case "faq": return <Faq block={block} />;
    case "mosaic": return <Mosaic block={block} />;
    case "quote": return <Quote block={block} />;
    case "stats": return <Stats block={block} />;
    case "cta": return <Cta block={block} />;
    case "slot": return null;
  }
}
