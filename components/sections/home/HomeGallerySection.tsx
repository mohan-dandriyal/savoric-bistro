import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import BlockView from "@/components/common/Blocks";
import Container from "@/components/common/Container";
import { home } from "@/components/common/restaurant-content";

export default function HomeGallerySection() {
  return (
    <>
      <BlockView block={{ ...home.mosaic, kind: "mosaic" }} />
      <Container className="center-link">
        <Link href="/gallery" className="text-link">
          {home.galleryAction}
          <ArrowUpRight size={16} />
        </Link>
      </Container>
    </>
  );
}
