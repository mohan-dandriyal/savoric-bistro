import Link from "next/link";

import Reveal from "@/components/common/Reveal";
import { restaurant as data } from "@/components/common/restaurant-content";
import { Photo } from "@/components/common/RestaurantUI";

export default function ChefCards({ limit }: { limit?: number }) {
  return (
    <div className="chef-grid">
      {data.chefs.members.slice(0, limit).map((member, index) => (
        <Reveal key={member.id} delay={(index % 4) * 0.1}>
          <Link href={`/chef/${member.id}`} className="chef-card">
            <Photo src={member.image} sizes="(max-width: 980px) 50vw, 25vw" />
            <div className="chef-box">
              <h3>{member.name}</h3>
              <p>{member.designation}</p>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
