import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("terms");

export default function Page() {
  return <RestaurantPage route="terms" />;
}

