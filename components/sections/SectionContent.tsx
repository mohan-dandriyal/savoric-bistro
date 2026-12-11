import type { ReactNode } from "react";

import Container from "@/components/common/Container";

type SectionContentProps = {
  children: ReactNode;
  className?: string;
};

export default function SectionContent({ children, className = "" }: SectionContentProps) {
  return (
    <section className="section">
      <Container className={className}>{children}</Container>
    </section>
  );
}
