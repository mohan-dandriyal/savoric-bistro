import Breadcrumb from "@/components/common/Breadcrumb";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { Action } from "@/components/common/RestaurantUI";
import { restaurant } from "@/components/common/restaurant-content";

export default function NotFound() {
  const copy = restaurant.missing;
  return <><Breadcrumb title={copy.errorCode} /><section className="section"><Container className="reading"><SectionHeader title={copy.titlePart1} emphasis={copy.titlePart2} description={copy.description} /><div className="actions"><Action href={copy.primaryButtonUrl}>{copy.primaryButtonText}</Action><Action href={copy.secondaryButtonUrl} secondary>{copy.secondaryButtonText}</Action></div></Container></section></>;
}
