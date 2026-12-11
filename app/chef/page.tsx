import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("chef");

export default function Page() {
  return <RestaurantPage route="chef" />;
}

