import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("testimonials");

export default function Page() {
  return <RestaurantPage route="testimonials" />;
}

