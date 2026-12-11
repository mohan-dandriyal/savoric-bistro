"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CalendarDays, ChevronDown, Clock, Menu, X } from "lucide-react";
import { AnimatePresence, motion, MotionConfig, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import type { HeaderData } from "@/types/template.type";
import Brand from "./Brand";
import Container from "./Container";

type NavItem = HeaderData["navLinks"][number];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header({ data, hours }: { data: HeaderData; hours: string[] }) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState<string>();
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  function closeAll() {
    clearTimeout(closeTimer.current);
    setOpen(undefined);
    setMobile(false);
  }

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobile(false);
    setOpen(undefined);
  }

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!mobile && !open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(undefined);
      setMobile(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile, open]);

  // Lock page scroll behind the mobile menu, and close it when the desktop nav takes over.
  useEffect(() => {
    if (!mobile) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1200px)");
    const onChange = () => { if (desktop.matches) setMobile(false); };
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", onChange);
    };
  }, [mobile]);

  // Open at once on hover; close after a short delay so the pointer can reach the panel.
  function hoverOpen(id: string, pointer: string) {
    if (pointer !== "mouse") return;
    clearTimeout(closeTimer.current);
    setOpen(id);
  }
  function hoverClose(pointer: string) {
    if (pointer !== "mouse") return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(undefined), 140);
  }
  function blurClose(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(undefined);
  }

  const matches = (url?: string) => Boolean(url && (pathname === url || (url !== "/" && pathname.startsWith(`${url}/`))));
  const isActive = (item: NavItem) => (item.subLinks ? item.subLinks.some((link) => matches(link.url)) : matches(item.url));
  const book = data.contactButton;

  return (
    <MotionConfig reducedMotion="user">
      <div className="topbar">
        <Container className="topbar-row">
          <p><Clock size={14} />{hours.map((item) => <span key={item}>{item}</span>)}</p>
          <div><Link href="/offers">Special Offers</Link><Link href="/private-dining">Private Dining</Link><Link href="/faq">FAQ</Link></div>
        </Container>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <Container className="header-row">
          <Brand src={data.image} alt={data.imageAlt} linkTo="/" />

          <nav className="navigation" aria-label="Main navigation">
            {data.navLinks.map((item) => {
              const className = `nav-link${isActive(item) ? " active" : ""}`;
              if (!item.subLinks) {
                return <Link key={item.id} href={item.url ?? "/"} className={className} aria-current={pathname === item.url ? "page" : undefined}>{item.label}</Link>;
              }
              const expanded = open === item.id && !mobile;
              return (
                <div key={item.id} className="nav-group" onPointerEnter={(event) => hoverOpen(item.id, event.pointerType)} onPointerLeave={(event) => hoverClose(event.pointerType)} onBlur={blurClose}>
                  <button
                    type="button"
                    className={className}
                    aria-expanded={expanded}
                    onClick={(event) => {
                      // Hover already opened it for mouse users, so their click keeps it open.
                      const viaMouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
                      setOpen(expanded && !viaMouse ? undefined : item.id);
                    }}
                  >
                    {item.label}<ChevronDown size={14} />
                  </button>
                  <AnimatePresence>
                    {expanded && (
                      <motion.div className="dropdown" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.22, ease }}>
                        {item.subLinks.map((link) => (
                          <Link key={link.id} href={link.url} aria-current={pathname === link.url ? "page" : undefined} onClick={closeAll}>{link.label}<ArrowUpRight size={15} /></Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="header-actions">
            {book && <Link href={book.url} className="button header-book"><CalendarDays size={16} />{book.text}</Link>}
            <button type="button" className="icon-button menu-toggle" aria-label={mobile ? "Close menu" : "Open menu"} aria-controls="mobile-navigation" aria-expanded={mobile} onClick={() => { setOpen(undefined); setMobile(!mobile); }}>
              {mobile ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </Container>
        <motion.span aria-hidden className="scroll-progress" style={{ scaleX: progress }} />

        <AnimatePresence>
          {mobile && (
            <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.28, ease }}>
              {data.navLinks.map((item, index) => {
                const className = `mobile-link${isActive(item) ? " active" : ""}`;
                const expanded = open === item.id;
                return (
                  <motion.div key={item.id} className="mobile-item" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.05 + index * 0.04, ease }}>
                    {item.subLinks ? (
                      <>
                        <button type="button" className={className} aria-expanded={expanded} onClick={() => setOpen(expanded ? undefined : item.id)}>{item.label}<ChevronDown size={20} /></button>
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div className="mobile-sub" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease }}>
                              {item.subLinks.map((link) => <Link key={link.id} href={link.url} aria-current={pathname === link.url ? "page" : undefined} onClick={closeAll}>{link.label}</Link>)}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : <Link href={item.url ?? "/"} className={className} aria-current={pathname === item.url ? "page" : undefined} onClick={closeAll}>{item.label}</Link>}
                  </motion.div>
                );
              })}
              {book && <Link href={book.url} className="button" onClick={closeAll}><CalendarDays size={16} />{book.text}</Link>}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
