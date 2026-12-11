import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { restaurant, ui } from "@/components/common/restaurant-content";
import Container from "./Container";
import SplitText from "./SplitText";

export default function Breadcrumb({ title, parent, image = restaurant.banner, text }: { title: string; parent?: { href: string; label: string }; image?: string; text?: string }) {
  return (
    <section className="breadcrumb">
      <Image src={image} alt="" fill sizes="100vw" preload />
      <Container className="breadcrumb-inner">
        <SplitText as="h1" onLoad text={title} />
        {text && <p>{text}</p>}
        <nav aria-label="Breadcrumb"><Link href="/">{ui.home}</Link><ChevronRight size={14} />{parent && <><Link href={parent.href}>{parent.label}</Link><ChevronRight size={14} /></>}<span aria-current="page">{title}</span></nav>
      </Container>
    </section>
  );
}
