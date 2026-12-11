import { DishList } from "@/components/common/Interactive";
import { restaurant as data, ui } from "@/components/common/restaurant-content";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export function MenuSection() {
  const { signature } = data;

  return (
    <SectionContent>
      <SectionHeader {...ui.slots.menu} label={signature.subtitle} description={signature.description} />
      <DishList dishes={data.dishes} />
    </SectionContent>
  );
}

export function DrinksSection() {
  return (
    <SectionContent>
      <SectionHeader {...ui.slots.drinks} />
      <DishList dishes={data.dishes.filter((dish) => dish.icon === "Drinks")} />
    </SectionContent>
  );
}

export function SignatureDishesSection() {
  const copy = ui.slots.signature;

  return (
    <SectionContent>
      <SectionHeader
        title={copy.title}
        emphasis={copy.emphasis}
        label={copy.label}
        description={data.signature.description}
      />
      <DishList dishes={data.dishes.filter((dish) => copy.ids.includes(dish.id))} />
    </SectionContent>
  );
}

export function SeasonalMenuSection() {
  const copy = ui.slots.seasonal;

  return (
    <SectionContent>
      <SectionHeader
        title={copy.title}
        emphasis={copy.emphasis}
        label={copy.label}
        description={copy.description}
      />
      <DishList dishes={data.dishes.filter((dish) => copy.ids.includes(dish.id))} />
    </SectionContent>
  );
}
