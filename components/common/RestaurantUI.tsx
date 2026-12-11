import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import type { TestimonialItem } from "@/types/template.type";

export function Photo({ src, alt = "", sizes = "(max-width: 700px) 100vw, 40vw", className = "" }: { src: string; alt?: string; sizes?: string; className?: string }) {
  return <div className={`photo ${className}`}><Image src={src} alt={alt} fill sizes={sizes} /></div>;
}

export function Action({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return <Link className={secondary ? "button button-outline" : "button"} href={href}>{children}<ArrowUpRight size={16} /></Link>;
}

export function Card({ image, title, href, description, label, price }: { image: string; title: string; href: string; description?: string; label?: string; price?: string }) {
  return (
    <article className="card">
      <Link href={href} className="card-link">
        <Photo src={image} />
        <div className="card-body">
          {label && <p className="eyebrow">{label}</p>}
          <div className="card-title"><h3>{title}</h3>{price ? <span>{price}</span> : <ArrowUpRight size={19} />}</div>
          {description && <p>{description}</p>}
        </div>
      </Link>
    </article>
  );
}

export function Review({ review }: { review: TestimonialItem }) {
  return (
    <figure className="review">
      <div className="stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, i) => <Star key={i} size={15} fill="currentColor" />)}</div>
      <blockquote>“{review.text}”</blockquote>
      <figcaption><Image src={review.image} alt="" width={50} height={50} /><span><strong>{review.name}</strong><small>{review.repairedDevice}</small></span></figcaption>
    </figure>
  );
}
