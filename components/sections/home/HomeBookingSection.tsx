import BlockView from "@/components/common/Blocks";
import { home, restaurant as data } from "@/components/common/restaurant-content";

export default function HomeBookingSection() {
  const { booking } = data;

  return (
    <BlockView
      block={{
        kind: "cta",
        title: booking.titlePart1,
        em: booking.titleHighlight,
        text: booking.description,
        photo: home.bookingPhoto,
        href: booking.buttonLink,
        button: booking.buttonText,
      }}
    />
  );
}
