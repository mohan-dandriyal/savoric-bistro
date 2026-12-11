import Reveal from "@/components/common/Reveal";
import { restaurant as data, ui } from "@/components/common/restaurant-content";
import { Action, Photo } from "@/components/common/RestaurantUI";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export default function SetMenusSection() {
  const { setMenus } = data;

  return (
    <SectionContent className="story">
      <Reveal from="left" className="framed">
        <Photo src={ui.slots.setMenus.photo} />
      </Reveal>
      <div className="story-copy">
        <SectionHeader
          label={setMenus.subtitle}
          title={ui.slots.setMenus.title}
          emphasis={ui.slots.setMenus.emphasis}
          description={setMenus.description}
        />
        <ol className="steps">
          {setMenus.steps.map((step, index) => (
            <li key={step.id}>
              <Reveal delay={index * 0.08}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Action href="/reservation">{ui.slots.setMenus.action}</Action>
      </div>
    </SectionContent>
  );
}
