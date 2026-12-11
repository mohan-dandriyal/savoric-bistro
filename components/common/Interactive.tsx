"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Plus, X } from "lucide-react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import type { FaqItem, GalleryImage, HeroSlide, ServiceCard } from "@/types/template.type";
import Container from "./Container";
import Reveal from "./Reveal";
import { Action, Card, Photo } from "./RestaurantUI";

export function Carousel({ children, label, columns = 3 }: { children: ReactNode[]; label: string; columns?: number }) {
  const swiper = useRef<SwiperInstance | null>(null);
  const reduced = useReducedMotion();
  const [edge, setEdge] = useState({ start: true, end: true });
  function update(instance: SwiperInstance) {
    swiper.current = instance;
    setEdge({ start: instance.isBeginning, end: instance.isEnd });
  }
  return (
    <div className="carousel" role="region" aria-label={label}>
      <Swiper onSwiper={update} onSlideChange={update} onResize={update} onSlidesLengthChange={update} speed={reduced ? 0 : 420} slidesPerView={1} spaceBetween={20} breakpoints={{ 650: { slidesPerView: Math.min(2, columns) }, 980: { slidesPerView: columns } }}>
        {children.map((item, index) => <SwiperSlide key={index}>{item}</SwiperSlide>)}
      </Swiper>
      <div className="carousel-controls">
        <button type="button" className="icon-button" aria-label="Previous slide" disabled={edge.start} onClick={() => swiper.current?.slidePrev()}><ArrowLeft size={18} /></button>
        <button type="button" className="icon-button" aria-label="Next slide" disabled={edge.end} onClick={() => swiper.current?.slideNext()}><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}

const heroItem = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero({ slides, bookingLabel }: { slides: HeroSlide[]; bookingLabel: string }) {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const slide = slides[current];

  // Started here rather than with autoPlay so visitors who prefer reduced motion keep the still poster.
  useEffect(() => {
    const element = video.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.muted = true;
    element.play().catch(() => {});
  }, []);

  function toggleVideo() {
    if (video.current?.paused) video.current.play().catch(() => {});
    else video.current?.pause();
  }
  function advance(offset: number) {
    setCurrent((current + offset + slides.length) % slides.length);
  }
  return (
    <section className="hero" aria-label="Welcome to Savoric Bistro">
      <video ref={video} className="hero-video" src="/video/hero.mp4" poster="/video/hero-poster.jpg" width={1280} height={720} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <Container className="hero-inner">
        <MotionConfig reducedMotion="user">
          <motion.div key={slide.id} className="hero-content" initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
            <motion.p variants={heroItem} className="eyebrow"><span />{slide.subtitleText}</motion.p>
            <motion.h1 variants={heroItem}>{slide.titleLine1}<br /><em>{slide.titleLine2Highlight}</em></motion.h1>
            <motion.p variants={heroItem} className="hero-description">{slide.description}</motion.p>
            <motion.div variants={heroItem} className="actions"><Action href="/menu">Explore Menu</Action><Action href="/reservation" secondary>{bookingLabel}</Action></motion.div>
          </motion.div>
        </MotionConfig>
        <div className="hero-controls">
          <button type="button" className="icon-button" onClick={toggleVideo} aria-label={playing ? "Pause background video" : "Play background video"}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
          <div className="hero-dots">{slides.map((item, index) => <button type="button" className="slide-dot" key={item.id} aria-label={`Show slide ${index + 1}`} aria-pressed={current === index} onClick={() => setCurrent(index)} />)}</div>
          <button type="button" className="icon-button" onClick={() => advance(-1)} aria-label="Previous hero slide"><ArrowLeft size={18} /></button>
          <button type="button" className="icon-button" onClick={() => advance(1)} aria-label="Next hero slide"><ArrowRight size={18} /></button>
        </div>
      </Container>
    </section>
  );
}

function Filters({ options, active, update }: { options: string[]; active: string; update: (option: string) => void }) {
  return <div className="filters" aria-label="Filter by category">{["All", ...options].map((option) => <button type="button" key={option} aria-pressed={active === option} onClick={() => update(option)}>{option}</button>)}</div>;
}

export function DishList({ dishes, slider = false }: { dishes: ServiceCard[]; slider?: boolean }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const options = [...new Set(dishes.map((dish) => dish.icon))];
  const results = dishes.filter((dish) => (category === "All" || dish.icon === category) && [dish.title, dish.fullDescription].join(" ").toLowerCase().includes(search.trim().toLowerCase()));
  const cards = results.map((dish) => <Card key={dish.id} image={dish.image} title={dish.title} label={dish.icon} price={dish.linkText} description={dish.fullDescription} href={dish.linkUrl} />);
  return (
    <>
      <div className="filter-row"><Filters options={options} active={category} update={setCategory} />{!slider && <label className="search-label">Search menu<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Dish or ingredient" /></label>}</div>
      {cards.length === 0 ? <p role="status">No dishes match your search.</p> : slider ? <Carousel key={category} label="Signature dishes">{cards}</Carousel> : <div className="card-grid">{cards.map((card, index) => <Reveal key={card.key} delay={(index % 3) * 0.1}>{card}</Reveal>)}</div>}
    </>
  );
}

export function Gallery({ photos }: { photos: GalleryImage[] }) {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<GalleryImage>();
  const dialog = useRef<HTMLDialogElement>(null);
  const options = [...new Set(photos.map((photo) => photo.alt))];
  const unique = [...new Map(photos.map((photo) => [photo.src, photo])).values()];
  return (
    <>
      <Filters options={options} active={category} update={setCategory} />
      <div className="card-grid gallery-grid">{unique.filter((photo) => category === "All" || photo.alt === category).map((photo, index) => <Reveal key={photo.id} from="zoom" delay={(index % 3) * 0.08}><button type="button" aria-label={`View photo: ${photo.alt}`} onClick={() => { setSelected(photo); dialog.current?.showModal(); }}><Photo src={photo.src} alt={photo.alt} /></button></Reveal>)}</div>
      <dialog ref={dialog} aria-label="Gallery photo" className="lightbox" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <button type="button" autoFocus className="icon-button" aria-label="Close photo" onClick={() => dialog.current?.close()}><X /></button>
        {selected && <Photo src={selected.src} alt={selected.alt} sizes="95vw" />}
      </dialog>
    </>
  );
}

export function Accordion({ items }: { items: FaqItem[] }) {
  return <div className="accordion">{items.map((item) => <details key={item.id}><summary>{item.question}<Plus size={18} /></summary><p>{item.answer}</p></details>)}</div>;
}

export function RequestForm({ type, party, time, agreement, fields, submit, email }: { type: string; party?: string[]; time?: string[]; agreement?: string; fields: { name: string; email: string; phone: string; subject: string; message: string }; submit: string; email: string }) {
  const [draft, setDraft] = useState("");
  function earliestDate() {
    const today = new Date();
    return [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
  }
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const date = event.currentTarget.elements.namedItem("Date");
    if (date instanceof HTMLInputElement) {
      date.min = earliestDate();
      if (!date.reportValidity()) return;
    }
    const data = new FormData(event.currentTarget);
    setDraft([type, ...Array.from(data, ([label, value]) => value ? `${label}: ${value}` : "").filter(Boolean)].join("\n"));
  }
  return (
    <form className="request-form" onSubmit={prepare} onChange={() => setDraft("")}>
      <div className="form-grid">
        <label>{fields.name}<input name={fields.name} autoComplete="name" required maxLength={100} /></label>
        <label>{fields.email}<input name={fields.email} type="email" autoComplete="email" required maxLength={150} /></label>
        <label>{fields.phone}<input name={fields.phone} type="tel" autoComplete="tel" maxLength={30} /></label>
        {party ? <>
          <label>Date<input name="Date" type="date" onFocus={(event) => { event.currentTarget.min = earliestDate(); }} required /></label>
          <label>Party size<select name="Party size" required defaultValue=""><option value="" disabled>Select party size</option>{party.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Seating time<select name="Seating time" required defaultValue=""><option value="" disabled>Select a time</option>{time?.map((item) => <option key={item}>{item}</option>)}</select></label>
        </> : <label>{fields.subject}<input name={fields.subject} required maxLength={120} /></label>}
      </div>
      <label>{fields.message}<textarea name={fields.message} rows={5} maxLength={1500} required={!party} /></label>
      {agreement && <label className="check"><input type="checkbox" required />{agreement} <a href="/privacy-policy">Privacy Policy</a></label>}
      <button className="button" type="submit">{submit}<ArrowRight size={17} /></button>
      {draft && <div className="form-status" role="status">{email ? <a className="button button-outline" href={`mailto:${email}?subject=${encodeURIComponent(type)}&body=${encodeURIComponent(draft)}`}>Open email draft</a> : <><p>Your draft is ready. Download a copy to share with the bistro.</p><a className="button button-outline" download="savoric-request.txt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`}>Download request</a></>}</div>}
    </form>
  );
}


