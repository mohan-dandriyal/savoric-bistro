import { restaurant as data, ui } from "@/components/common/restaurant-content";
import SectionHeader from "@/components/common/SectionHeader";
import ChefCards from "../ChefCards";
import SectionContent from "../SectionContent";

export default function ChefSection() {
  const { chefs } = data;

  return (
    <SectionContent>
      <SectionHeader {...ui.slots.chefs} label={chefs.subtitle} description={chefs.description} />
      <ChefCards />
    </SectionContent>
  );
}
