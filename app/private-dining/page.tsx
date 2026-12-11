import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("private-dining");

export default function Page() {
  return <RestaurantPage route="private-dining" />;
}

