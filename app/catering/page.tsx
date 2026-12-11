import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("catering");

export default function Page() {
  return <RestaurantPage route="catering" />;
}

