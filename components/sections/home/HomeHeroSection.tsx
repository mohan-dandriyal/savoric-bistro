import Link from "next/link";
import { CalendarDays, Clock, MapPin, Users } from "lucide-react";

import Container from "@/components/common/Container";
import { Hero } from "@/components/common/Interactive";
import { home, restaurant as data } from "@/components/common/restaurant-content";
import { Action } from "@/components/common/RestaurantUI";

export default function HomeHeroSection() {
  const { booking } = data;

  return (
    <>
      <Hero slides={data.hero.slides} bookingLabel={booking.buttonText} />
      <Container className="reserve-bar">
        {home.reserve.items.map(({ label, text, href }, index) => {
          const Icon = [Clock, CalendarDays, Users, MapPin][index];

          return (
            <div key={label}>
              {Icon && <Icon size={22} strokeWidth={1.4} />}
              <p>
                <strong>{label}</strong>
                {href ? <Link href={href}>{text}</Link> : text}
              </p>
            </div>
          );
        })}
        <Action href={home.reserve.action.href}>{home.reserve.action.text}</Action>
      </Container>
    </>
  );
}
