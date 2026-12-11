import { contactInfo, restaurant as data, ui } from "@/components/common/restaurant-content";
import { RequestForm } from "@/components/common/Interactive";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export default function EnquirySection({ title }: { title: string }) {
  const { contact } = data;

  return (
    <SectionContent className="form-layout">
      <SectionHeader {...ui.slots.enquiry} />
      <RequestForm
        type={title}
        fields={contact.formPlaceholders}
        submit={contact.formButtonText}
        email={contactInfo.email}
      />
    </SectionContent>
  );
}
