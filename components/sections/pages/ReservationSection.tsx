import { RequestForm } from "@/components/common/Interactive";
import { contactInfo, restaurant as data } from "@/components/common/restaurant-content";
import SectionHeader from "@/components/common/SectionHeader";
import SectionContent from "../SectionContent";

export default function ReservationSection({ title }: { title: string }) {
  const { contact, reservation } = data;

  return (
    <SectionContent className="form-layout">
      <div>
        <SectionHeader
          title={reservation.titlePart1}
          emphasis={reservation.titleHighlight}
          label={reservation.subtitle}
          description={reservation.description}
        />
        <ul className="feature-list">
          {reservation.whyBookBenefits.map((benefit) => (
            <li key={benefit.id}>
              <strong>{benefit.title}</strong>
              <p>{benefit.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <RequestForm
        type={title}
        party={reservation.brands}
        time={reservation.models}
        agreement={reservation.agreeText}
        fields={contact.formPlaceholders}
        submit={reservation.buttonText}
        email={contactInfo.email}
      />
    </SectionContent>
  );
}
