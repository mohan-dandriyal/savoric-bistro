import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("signature-dishes");

export default function Page() {
  return <RestaurantPage route="signature-dishes" />;
}

