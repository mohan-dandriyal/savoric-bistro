"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import type { Dish } from "@/types/template.type";
import template from "@/data/template.json";
import type { FaqItem, GalleryImage, HeroSlide } from "@/types/template.type";
import Container from "./Container";
import Reveal from "./Reveal";
import SplitText from "./SplitText";
import { Action, Card, Photo } from "./RestaurantUI";

const ui = template.common.copy;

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

/* ------------------------------------------------------------------
   Replace ONLY `heroItem` and `Hero` in your file with this block.
   Imports stay the same as before (useEffect, useState, Image, motion,
   AnimatePresence, MotionConfig, useReducedMotion, Container,
   SplitText, Action, ArrowLeft, ArrowRight, HeroSlide, template, ui).
------------------------------------------------------------------- */

const EASE = [0.22, 1, 0.36, 1] as const;

const heroItem = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const SLIDE_MS = 6000; // time each slide stays on screen
const FADE_S = 1.4; // cross-fade length between slides
const ZOOM_IN = 1.14;
const ZOOM_OUT = 1;

/* Slides alternate: even = slow zoom in, odd = slow zoom out. */
function zoomRange(index: number) {
  return index % 2 === 0 ? { from: ZOOM_OUT, to: ZOOM_IN } : { from: ZOOM_IN, to: ZOOM_OUT };
}

export function Hero({ slides, bookingLabel }: { slides: HeroSlide[]; bookingLabel: string }) {
  const [current, setCurrent] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();
  const slide = slides[current];
  const count = slides.length;

  // Auto-advance. Paused while the visitor uses the controls or the tab is hidden.
  useEffect(() => {
    if (held || reduced || count < 2) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      timer = setTimeout(() => setCurrent((index) => (index + 1) % count), SLIDE_MS);
    };
    const onVisibility = () => {
      clearTimeout(timer);
      if (!document.hidden) schedule();
    };
    schedule();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [current, held, reduced, count]);

  function advance(offset: number) {
    setCurrent((index) => (index + offset + count) % count);
  }

  const hold = {
    onPointerEnter: () => setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };

  return (
    <section className="hero" aria-label={ui.hero.label}>
      <div className="hero-background" aria-hidden="true">
        {slides.map((item, index) => {
          const active = index === current;
          const { from, to } = zoomRange(index);

          // The zoom keeps running through the cross-fade, so there is no
          // visible jump when the next slide takes over.
          const zoomSeconds = SLIDE_MS / 1000 + FADE_S;

          return (
            <motion.div
              className="hero-slide-image"
              data-active={active}
              key={item.id}
              /* The first slide is visible straight away (no fade-in on load). */
              initial={index === 0 ? { opacity: 1, scale: from } : { opacity: 0, scale: from }}
              animate={
                reduced
                  ? { opacity: active ? 1 : 0, scale: 1, transition: { duration: 0 } }
                  : active
                    ? {
                      opacity: 1,
                      scale: to,
                      transition: {
                        opacity: { duration: FADE_S, ease: "easeInOut" },
                        scale: { duration: zoomSeconds, ease: "linear" },
                      },
                    }
                    : {
                      opacity: 0,
                      scale: from,
                      transition: {
                        opacity: { duration: FADE_S, ease: "easeInOut" },
                        // Reset the zoom only after the slide has faded out.
                        scale: { duration: 0, delay: FADE_S },
                      },
                    }
              }
              style={{ zIndex: active ? 1 : 0, willChange: "transform, opacity", transition: "none" }}
            >
              <Image
                src={item.bgImage}
                alt=""
                fill
                sizes="100vw"
                preload={index === 0}
                loading={index === 0 ? undefined : "eager"}
                fetchPriority={index === 0 ? undefined : "low"}
                style={{ objectFit: "cover" }}
              />
            </motion.div>
          );
        })}
      </div>

      <Container className="hero-inner">
        <MotionConfig reducedMotion="user">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.id}
              className="hero-content"
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -28, transition: { duration: 0.5, ease: EASE } }}
              transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
            >
              <motion.p variants={heroItem} className="eyebrow">
                <span />
                {slide.subtitleText}
              </motion.p>
              <SplitText as="h1" onLoad breakLine text={slide.titleLine1} emphasis={slide.titleLine2Highlight} />
              <motion.p variants={heroItem} className="hero-description">
                {slide.description}
              </motion.p>
              <motion.div variants={heroItem} className="actions" {...hold}>
                <Action href="/menu">{ui.hero.menu}</Action>
                <Action href="/reservation" secondary>
                  {bookingLabel}
                </Action>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </MotionConfig>

        <div className="hero-controls" {...hold}>
          <div className="hero-dots">
            {slides.map((item, index) => (
              <button
                type="button"
                className="slide-dot"
                key={item.id}
                aria-label={`Show slide ${index + 1}`}
                aria-pressed={current === index}
                onClick={() => setCurrent(index)}
              />
            ))}
          </div>
          <button type="button" className="icon-button" onClick={() => advance(-1)} aria-label="Previous hero slide">
            <ArrowLeft size={16} />
          </button>
          <button type="button" className="icon-button" onClick={() => advance(1)} aria-label="Next hero slide">
            <ArrowRight size={16} />
          </button>
        </div>
      </Container>
    </section>
  );
}

function Filters({ options, active, update }: { options: string[]; active: string; update: (option: string) => void }) {
  return <div className="filters" aria-label={ui.filter.label}>{[ui.filter.all, ...options].map((option) => <button type="button" key={option} aria-pressed={active === option} onClick={() => update(option)}>{option}</button>)}</div>;
}

export function DishList({ dishes, slider = false }: { dishes: Dish[]; slider?: boolean }) {
  const [category, setCategory] = useState(ui.filter.all);
  const [search, setSearch] = useState("");
  const options = [...new Set(dishes.map((dish) => dish.icon))];
  const results = dishes.filter((dish) => (category === ui.filter.all || dish.icon === category) && [dish.title, dish.fullDescription].join(" ").toLowerCase().includes(search.trim().toLowerCase()));
  const cards = results.map((dish) => <Card key={dish.id} image={dish.image} title={dish.title} label={dish.icon} price={dish.linkText} description={dish.fullDescription} href={dish.linkUrl} />);
  return (
    <>
      <div className="filter-row"><Filters options={options} active={category} update={setCategory} />{!slider && <label className="search-label">{ui.filter.search}<input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={ui.filter.placeholder} /></label>}</div>
      {cards.length === 0 ? <p role="status">{ui.filter.empty}</p> : slider ? <Carousel key={category} label={ui.filter.signature}>{cards}</Carousel> : <div className="card-grid">{cards.map((card, index) => <Reveal key={card.key} delay={(index % 3) * 0.1}>{card}</Reveal>)}</div>}
    </>
  );
}

export function Gallery({ photos }: { photos: GalleryImage[] }) {
  const [category, setCategory] = useState(ui.filter.all);
  const [current, setCurrent] = useState<number>();
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const swipeStart = useRef(0);
  const options = [...new Set(photos.map((photo) => photo.alt))];
  const unique = [...new Map(photos.map((photo) => [photo.src, photo])).values()];
  const visible = unique.filter((photo) => category === ui.filter.all || photo.alt === category);
  const selected = current === undefined ? undefined : visible[current];

  // Keep the open photo's thumbnail in the middle of the strip.
  useEffect(() => {
    const thumb = current === undefined ? undefined : strip.current?.children[current];
    if (strip.current && thumb instanceof HTMLElement) strip.current.scrollTo({ left: thumb.offsetLeft - (strip.current.clientWidth - thumb.clientWidth) / 2, behavior: "smooth" });
  }, [current]);

  function open(index: number) {
    setCurrent(index);
    dialog.current?.showModal();
  }
  function close() {
    dialog.current?.close();
  }
  function step(offset: number) {
    setCurrent((index = 0) => (index + offset + visible.length) % visible.length);
  }
  return (
    <>
      <Filters options={options} active={category} update={setCategory} />
      <div className="card-grid gallery-grid">{visible.map((photo, index) => {
        const sizes = index % 7 === 0 ? "(max-width: 980px) 92vw, 62vw" : "(max-width: 980px) 46vw, 31vw";
        return <Reveal key={photo.id} from="zoom" delay={(index % 3) * 0.08}><button type="button" aria-label={`View photo: ${photo.alt}`} onClick={() => open(index)}><Photo src={photo.src} alt={photo.alt} sizes={sizes} /></button></Reveal>;
      })}</div>
      <dialog ref={dialog} aria-label="Gallery photo" className="lightbox" data-lenis-prevent onClose={() => setCurrent(undefined)} onKeyDown={(event) => { if (event.key === "ArrowLeft") step(-1); if (event.key === "ArrowRight") step(1); }}>
        {selected && current !== undefined && (
          <>
            <div className="lightbox-top">
              <p aria-live="polite"><strong>{selected.alt}</strong><span>{current + 1} / {visible.length}</span></p>
              <button type="button" autoFocus className="icon-button" aria-label="Close photo" onClick={close}><X size={20} /></button>
            </div>
            <div className="lightbox-stage" onTouchStart={(event) => { swipeStart.current = event.touches[0].clientX; }} onTouchEnd={(event) => { const moved = event.changedTouches[0].clientX - swipeStart.current; if (event.touches.length === 0 && Math.abs(moved) > 50) step(moved < 0 ? 1 : -1); }}>
              <MotionConfig reducedMotion="user">
                <AnimatePresence>
                  <motion.div key={selected.id} className="lightbox-photo" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
                    <Image src={selected.src} alt={selected.alt} width={1600} height={1067} sizes="90vw" draggable={false} />
                  </motion.div>
                </AnimatePresence>
              </MotionConfig>
              <button type="button" className="icon-button lightbox-prev" aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
              <button type="button" className="icon-button lightbox-next" aria-label="Next photo" onClick={() => step(1)}><ArrowRight size={20} /></button>
            </div>
            <div ref={strip} className="lightbox-strip">{visible.map((photo, index) => <button type="button" key={photo.id} aria-label={`Show photo ${index + 1}: ${photo.alt}`} aria-current={index === current ? "true" : undefined} onClick={() => setCurrent(index)}><Photo src={photo.src} sizes="96px" /></button>)}</div>
          </>
        )}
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
    const date = event.currentTarget.elements.namedItem(ui.form.date);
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
          <label>{ui.form.date}<input name={ui.form.date} type="date" onFocus={(event) => { event.currentTarget.min = earliestDate(); }} required /></label>
          <label>{ui.form.party}<select name={ui.form.party} required defaultValue=""><option value="" disabled>{ui.form.chooseParty}</option>{party.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>{ui.form.time}<select name={ui.form.time} required defaultValue=""><option value="" disabled>{ui.form.chooseTime}</option>{time?.map((item) => <option key={item}>{item}</option>)}</select></label>
        </> : <label>{fields.subject}<input name={fields.subject} required maxLength={120} /></label>}
      </div>
      <label>{fields.message}<textarea name={fields.message} rows={5} maxLength={1500} required={!party} /></label>
      {agreement && <label className="check"><input type="checkbox" required />{agreement} <a href="/privacy-policy">{ui.form.privacy}</a></label>}
      <button className="button" type="submit">{submit}<ArrowRight size={17} /></button>
      {draft && <div className="form-status" role="status">{email ? <a className="button button-outline" href={`mailto:${email}?subject=${encodeURIComponent(type)}&body=${encodeURIComponent(draft)}`}>{ui.form.emailDraft}</a> : <><p>{ui.form.draftReady}</p><a className="button button-outline" download="savoric-request.txt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`}>{ui.form.downloadDraft}</a></>}</div>}
    </form>
  );
}


