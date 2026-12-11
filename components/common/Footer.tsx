import Link from "next/link";
import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { contactInfo, phoneLink, restaurant, ui } from "@/components/common/restaurant-content";
import Brand from "./Brand";
import Container from "./Container";

export default function Footer() {
  const { middleSection, bottomSection } = restaurant.footer;
  const groups = restaurant.header.navLinks.filter((item) => ["about", "menu", "experiences"].includes(item.id));
  return (
    <footer className="footer">
      <Container>
        <div className="footer-grid">
          <div><Brand src={middleSection.logo} alt={restaurant.header.imageAlt} linkTo="/" /><p>{middleSection.description}</p></div>
          {groups.map((group) => <div key={group.id}><h2>{group.label}</h2>{group.subLinks?.map((item) => <Link key={item.id} href={item.url}>{item.label}</Link>)}</div>)}
          <div className="footer-contact">
            <h2>{middleSection.contactTitle}</h2>
            <span><MapPin size={18} />{contactInfo.address}</span>
            <a href={phoneLink}><Phone size={18} />{contactInfo.phone}</a>
            <a href={`mailto:${contactInfo.email}`}><Mail size={18} />{contactInfo.email}</a>
            <span><Clock size={18} /><span>{contactInfo.hours.map((item) => <span key={item}>{item}</span>)}</span></span>
            <Link href="/reservation" className="text-link">{restaurant.booking.buttonText} <ArrowUpRight size={15} /></Link>
          </div>
        </div>
        <div className="footer-base">
          <small>{bottomSection.copyright} {ui.attribution.prefix} <a href={ui.attribution.href} target="_blank" rel="noopener">{ui.attribution.name}</a></small>
          <div>{bottomSection.bottomLinks.map((item) => <Link key={item.id} href={item.url}>{item.label}</Link>)}</div>
          <a href="#top" aria-label="Scroll to top" className="icon-button"><ArrowUp size={18} /></a>
        </div>
      </Container>
    </footer>
  );
}
