import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("reservation");

export default function Page() {
  return <RestaurantPage route="reservation" />;
}

