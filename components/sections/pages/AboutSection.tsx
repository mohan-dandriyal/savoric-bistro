import { home, restaurant as data } from "@/components/common/restaurant-content";
import { Action } from "@/components/common/RestaurantUI";
import SectionHeader from "@/components/common/SectionHeader";
import ChefCards from "../ChefCards";
import SectionContent from "../SectionContent";

export default function AboutSection() {
  const { chefs } = data;

  return (
    <SectionContent>
      <div className="section-top">
        <SectionHeader
          label={chefs.subtitle}
          title={chefs.titlePart1}
          emphasis={chefs.titleHighlight}
          description={chefs.description}
        />
        <Action href="/chef" secondary>{home.chefsAction}</Action>
      </div>
      {/* <ChefCards limit={4} /> */}
    </SectionContent>
  );
}
