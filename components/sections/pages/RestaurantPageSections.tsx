import { restaurant as data, routeLabels } from "@/components/common/restaurant-content";
import AboutSection from "./AboutSection";
import BlogSection from "./BlogSection";
import ChefSection from "./ChefSection";
import ContactSection from "./ContactSection";
import EnquirySection from "./EnquirySection";
import FaqSection from "./FaqSection";
import GallerySection from "./GallerySection";
import { DrinksSection, MenuSection, SeasonalMenuSection, SignatureDishesSection } from "./MenuSections";
import OffersSection from "./OffersSection";
import PolicySection from "./PolicySection";
import ReservationSection from "./ReservationSection";
import SetMenusSection from "./SetMenusSection";
import TestimonialsSection from "./TestimonialsSection";

export default function RestaurantPageSections({ route }: { route: string }) {
  const title = routeLabels[route];

  if (data.policies[route as keyof typeof data.policies]) {
    return <PolicySection route={route} />;
  }

  switch (route) {
    case "about":
      return <AboutSection />;
    case "menu":
      return <MenuSection />;
    case "drinks-wine":
      return <DrinksSection />;
    case "signature-dishes":
      return <SignatureDishesSection />;
    case "seasonal-menu":
      return <SeasonalMenuSection />;
    case "set-menus":
      return <SetMenusSection />;
    case "catering":
    case "private-dining":
    case "celebrations":
      return <EnquirySection title={title} />;
    case "offers":
      return <OffersSection />;
    case "chef":
      return <ChefSection />;
    case "gallery":
      return <GallerySection />;
    case "testimonials":
      return <TestimonialsSection />;
    case "reservation":
      return <ReservationSection title={title} />;
    case "blog":
      return <BlogSection />;
    case "faq":
      return <FaqSection />;
    case "contact":
      return <ContactSection title={title} />;
    default:
      return null;
  }
}
