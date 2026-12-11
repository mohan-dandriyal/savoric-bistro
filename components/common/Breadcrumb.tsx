import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import Container from "./Container";

export default function Breadcrumb({ title, parent }: { title: string; parent?: { href: string; label: string } }) {
  return (
    <section className="breadcrumb">
      <Image src={restaurant.banner} alt="" fill sizes="100vw" preload />
      <Container className="breadcrumb-inner">
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={14} />{parent && <><Link href={parent.href}>{parent.label}</Link><ChevronRight size={14} /></>}<span aria-current="page">{title}</span></nav>
        <h1>{title}</h1>
      </Container>
    </section>
  );
}
