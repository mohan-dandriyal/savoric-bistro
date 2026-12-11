import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("about");

export default function Page() {
  return <RestaurantPage route="about" />;
}

