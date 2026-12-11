import { Clock, Mail, MapPin, Phone } from "lucide-react";

import Reveal from "@/components/common/Reveal";
import SectionHeader from "@/components/common/SectionHeader";
import { contactInfo, phoneLink, restaurant as data, ui } from "@/components/common/restaurant-content";
import { Action } from "@/components/common/RestaurantUI";
import SectionContent from "./SectionContent";

export function ContactCards() {
  return (
    <div className="contact-cards">
      <Reveal>
        <article>
          <MapPin size={26} strokeWidth={1.5} />
          <h3>{ui.contactCards.visit}</h3>
          <p>{contactInfo.address}</p>
        </article>
      </Reveal>
      <Reveal delay={0.1}>
        <article>
          <Phone size={26} strokeWidth={1.5} />
          <h3>{ui.contactCards.call}</h3>
          <a href={phoneLink}>{contactInfo.phone}</a>
        </article>
      </Reveal>
      <Reveal delay={0.2}>
        <article>
          <Mail size={26} strokeWidth={1.5} />
          <h3>{ui.contactCards.email}</h3>
          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
        </article>
      </Reveal>
      <Reveal delay={0.3}>
        <article>
          <Clock size={26} strokeWidth={1.5} />
          <h3>{ui.contactCards.hours}</h3>
          {contactInfo.hours.map((hour) => <p key={hour}>{hour}</p>)}
        </article>
      </Reveal>
    </div>
  );
}

export function ContactMap() {
  const { mapEmbedUrl, directionsUrl } = data.contact.mapBox;
  const map = ui.contactMap;
  const address = contactInfo.address;

  if (!mapEmbedUrl || !directionsUrl || !address) return null;

  const embed = new URL(mapEmbedUrl);
  embed.searchParams.set("q", address);
  embed.searchParams.set("output", "embed");

  const directions = new URL(directionsUrl);
  directions.searchParams.set("api", "1");
  directions.searchParams.set("destination", address);

  return (
    <SectionContent className="contact-map">
      <div className="section-top">
        <SectionHeader title={map.label} description={map.note} />
        <Action href={directions.href} secondary>{map.directions}</Action>
      </div>
      <iframe
        title={map.label}
        src={embed.href}
        width={1100}
        height={460}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    </SectionContent>
  );
}
