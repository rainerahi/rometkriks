import { useState } from "react";
import ButtonStagger from "@/components/ui/ButtonStagger";
import SelectorButton from "@/components/ui/SelectorButton";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TextAnimation from "@/components/ui/TextAnimation";
import Transition from "@/components/ui/Transition";
import Accordion from "@/components/ui/Accordion";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqCategory = {
  name: string;
  items: FaqItem[];
};

interface FaqTabbedAccordionProps {
  tag: string;
  title: string;
  description: string;
  categories: FaqCategory[];
  cta?: {
    name: string;
    role: string;
    buttonText: string;
    buttonHref: string;
  } & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });
}

const FaqTabbedAccordion = ({
  tag,
  title,
  description,
  categories,
  cta,
}: FaqTabbedAccordionProps) => {
  const [activeCategory, setActiveCategory] = useState(categories[0]?.name || "");

  const currentItems = categories.find((c) => c.name === activeCategory)?.items || [];
  const accordionItems = currentItems.map((item) => ({ title: item.question, content: item.answer }));

  return (
    <section aria-label="FAQ section" className="py-20">
      <div className="w-content-width mx-auto">
        <div className="card rounded p-8 xl:p-10 2xl:p-12">
          <div className="flex flex-col items-center gap-2 mb-8">
            <div className="card rounded px-3 py-1 text-sm w-fit">
              <p>{tag}</p>
            </div>

            <TextAnimation
              text={title}
              variant="slide-up"
              gradientText={true}
              tag="h2"
              className="text-6xl font-medium text-center text-balance"
            />

            <TextAnimation
              text={description}
              variant="slide-up"
              gradientText={false}
              tag="p"
              className="md:max-w-6/10 text-lg leading-tight text-center"
            />

            <SelectorButton
              options={categories.map((c) => ({ value: c.name, label: c.name }))}
              activeValue={activeCategory}
              onValueChange={setActiveCategory}
              className="mt-3"
            />
          </div>

          <ScrollReveal variant="slide-up">
            <Transition key={activeCategory} whileInView={false} className="">
              <Accordion items={accordionItems} />
            </Transition>
          </ScrollReveal>

          {cta && (
            <div className="mt-8 pt-6 border-t border-foreground/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 overflow-hidden rounded-full">
                  <ImageOrVideo imageSrc={cta.imageSrc} videoSrc={cta.videoSrc} />
                </div>
                <div className="flex flex-col">
                  <span className="text-base font-medium leading-tight">{cta.name}</span>
                  <span className="text-sm leading-tight opacity-75">{cta.role}</span>
                </div>
              </div>
              <ButtonStagger text={cta.buttonText} href={cta.buttonHref} variant="primary" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FaqTabbedAccordion;
