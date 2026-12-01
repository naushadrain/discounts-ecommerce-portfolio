import { Accordion } from "@base-ui/react/accordion";
import { Plus } from "lucide-react";
import { Container } from "@/components/shared/container";
import { routes } from "@/constants";
import { faqs } from "@/data/faqs";
import { HomeHeading, HomeLink } from "./home-ui";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="home-faq" className="home-section scroll-mt-20 bg-card">
      <Container wide>
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
          <HomeHeading id="home-faq" label="Frequently Asked Questions" title="Everything You Need to Know" />
          <div>
            <Accordion.Root className="divide-y border-y">
              {faqs.map(({ id, question, answer }) => (
                <Accordion.Item key={id} value={id}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-base leading-snug font-semibold hover:text-primary">
                      {question}
                      <Plus className="shrink-0 text-primary transition-transform group-aria-expanded:rotate-45 motion-reduce:transition-none" size={19} aria-hidden="true" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Panel keepMounted>
                    <p className="pb-4 pr-5 leading-relaxed text-muted-foreground">{answer}</p>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion.Root>
            <div className="mt-4"><HomeLink href={routes.contact}>Contact Us</HomeLink></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
