import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { restaurant } from "@/data/restaurant";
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
          <div><h2>Visit</h2>{middleSection.workingHours.map((hours) => <span key={hours}>{hours}</span>)}<Link href="/contact">Contact Us</Link><Link href="/faq">FAQ</Link><Link href="/reservation">Book a Table <ArrowUpRight size={13} /></Link></div>
        </div>
        <div className="footer-base">
          <small>{bottomSection.copyright}</small>
          <div>{bottomSection.bottomLinks.map((item) => <Link key={item.id} href={item.url}>{item.label}</Link>)}</div>
          <a href="#top" aria-label="Scroll to top" className="icon-button"><ArrowUp size={18} /></a>
        </div>
      </Container>
    </footer>
  );
}
