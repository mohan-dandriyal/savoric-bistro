import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("offers");

export default function Page() {
  return <RestaurantPage route="offers" />;
}

