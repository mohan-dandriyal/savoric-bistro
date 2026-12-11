import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("menu");

export default function Page() {
  return <RestaurantPage route="menu" />;
}

