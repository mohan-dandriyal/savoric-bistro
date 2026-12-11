import Link from "next/link";

import { RequestForm } from "@/components/common/Interactive";
import { contactInfo, restaurant as data, ui } from "@/components/common/restaurant-content";
import { Action } from "@/components/common/RestaurantUI";
import SectionHeader from "@/components/common/SectionHeader";
import { ContactCards, ContactMap } from "../ContactCards";
import SectionContent from "../SectionContent";

export default function ContactSection({ title }: { title: string }) {
  const { contact } = data;

  return (
    <>
      <SectionContent>
        <ContactCards />
      </SectionContent>
      
      <SectionContent className="form-layout mt-6">
        <div>
          <SectionHeader
            title={ui.slots.contact.title}
            emphasis={ui.slots.contact.emphasis}
            label={contact.subtitle}
            description={contact.description}
          />
          <ul className="feature-list">
            {ui.slots.contact.links.map(({ title: linkTitle, prefix, link, suffix }) => (
              <li key={linkTitle}>
                <strong>{linkTitle}</strong>
                <p>
                  {prefix}
                  <Link href={link.href}>{link.text}</Link>
                  {suffix}
                </p>
              </li>
            ))}
          </ul>
          <Action href={contact.mapBox.buttonUrl} secondary>{contact.mapBox.buttonText}</Action>
        </div>
        <RequestForm
          type={title}
          fields={contact.formPlaceholders}
          submit={contact.formButtonText}
          email={contactInfo.email}
        />
      </SectionContent>
      <ContactMap />
    </>
  );
}
