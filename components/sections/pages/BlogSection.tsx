import Reveal from "@/components/common/Reveal";
import { restaurant as data } from "@/components/common/restaurant-content";
import { Card } from "@/components/common/RestaurantUI";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export default function BlogSection() {
  const { journal } = data;

  return (
    <SectionContent>
      <SectionHeader
        title={journal.titlePart1}
        emphasis={journal.titleHighlight}
        label={journal.subtitle}
        description={journal.description}
      />
      <div className="card-grid">
        {journal.blogs.map((post, index) => (
          <Reveal key={post.id} delay={(index % 3) * 0.1}>
            <Card
              image={post.image}
              title={post.title}
              label={post.category}
              description={post.excerpt}
              href={post.linkUrl}
            />
          </Reveal>
        ))}
      </div>
    </SectionContent>
  );
}
