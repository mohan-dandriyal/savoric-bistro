import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { restaurant, ui } from "@/components/common/restaurant-content";
import Container from "./Container";
import Reveal from "./Reveal";
import { Action } from "./RestaurantUI";
import SectionHeader from "./SectionHeader";

export default function BlogPreview() {
  const { journal } = restaurant;
  const [featured, ...rest] = journal.blogs.slice(0, 4);
  return (
    <section className="section">
      <Container>
        <div className="section-top">
          <SectionHeader label={journal.subtitle} title={journal.titlePart1} emphasis={journal.titleHighlight} description={journal.description} />
          <Action href={journal.viewAllLink} secondary>{ui.allStories}</Action>
        </div>
        <div className="blog-layout">
          <Reveal from="left">
            <Link href={featured.linkUrl} className="blog-feature">
              <Image src={featured.image} alt="" fill sizes="(max-width: 900px) 100vw, 55vw" />
              <div className="blog-feature-body">
                <p className="blog-meta"><span>{featured.category}</span><time>{featured.date}</time></p>
                <h3>{featured.title}</h3>
                <p>{featured.excerpt}</p>
                <span className="text-link">{featured.linkText}<ArrowUpRight size={16} /></span>
              </div>
            </Link>
          </Reveal>
          <div className="blog-list">
            {rest.map((post, index) => (
              <Reveal key={post.id} from="right" delay={index * 0.12}>
                <Link href={post.linkUrl} className="blog-row">
                  <div className="photo"><Image src={post.image} alt="" fill sizes="(max-width: 530px) 34vw, 220px" /></div>
                  <div>
                    <p className="blog-meta"><span>{post.category}</span><time>{post.date}</time></p>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
