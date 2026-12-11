import { pageMetadata, RestaurantPage } from "@/components/common/RestaurantPage";

export const metadata = pageMetadata("gallery");

export default function Page() {
  return <RestaurantPage route="gallery" />;
}

