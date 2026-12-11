import { restaurant as data } from "@/components/common/restaurant-content";
import { Gallery } from "@/components/common/Interactive";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export default function GallerySection() {
  const { gallery } = data;

  return (
    <SectionContent>
      <SectionHeader
        title={gallery.titlePart1}
        emphasis={gallery.titleHighlight}
        label={gallery.subtitle}
        description={gallery.description}
      />
      <Gallery photos={gallery.photos} />
    </SectionContent>
  );
}
