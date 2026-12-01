import type { ReactNode } from "react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

export function PageBanner({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b bg-card py-12 sm:py-16">
      <Container>
        {children}
        <SectionHeading title={title} description={description} />
      </Container>
    </div>
  );
}
