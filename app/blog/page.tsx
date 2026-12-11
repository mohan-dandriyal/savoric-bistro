import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("blog");

export default function Page() {
  return <RestaurantPage route="blog" />;
}

