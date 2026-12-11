import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("drinks-wine");

export default function Page() {
  return <RestaurantPage route="drinks-wine" />;
}

