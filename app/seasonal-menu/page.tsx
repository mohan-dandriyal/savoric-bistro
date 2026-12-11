import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("seasonal-menu");

export default function Page() {
  return <RestaurantPage route="seasonal-menu" />;
}

