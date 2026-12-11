import BlockView from "@/components/common/Blocks";
import { home, restaurant as data } from "@/components/common/restaurant-content";

export default function HomeStorySection() {
  const { about } = data;

  return (
    <BlockView
      block={{
        kind: "story",
        ...home.story,
        label: about.subtitle,
        body: [about.description],
        points: about.listItems.map((item) => item.text),
        action: { text: about.button.text, href: about.button.url },
      }}
    />
  );
}
