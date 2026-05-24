import ImageOrVideo from "@/components/ui/ImageOrVideo";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Modal from "@/components/ui/Modal";
import { cls } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type FeatureItem = {
  title: string;
  description: string;
  modalDescription?: string;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

interface FeaturesBentoGridProps {
  tag: string;
  title: string;
  description: string;
  features: [FeatureItem, FeatureItem, FeatureItem, FeatureItem];
  ctaButton?: {
    text: string;
    href: string;
    avatarSrc?: string;
    avatarLabel?: string;
  };
}

const FeaturesBentoGrid = ({
  tag,
  title,
  description,
  features,
  ctaButton,
}: FeaturesBentoGridProps) => {
  const colSpans = ["md:col-span-5", "md:col-span-7", "md:col-span-7", "md:col-span-5"];

  return (
    <section aria-label="Features section" className="py-20">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col items-center gap-2 w-content-width mx-auto">
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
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

          {ctaButton && (
            <ScrollReveal variant="slide-up" delay={0.2}>
              <a
                href={ctaButton.href}
                className="group flex items-center gap-3 mt-2 text-primary-cta-text rounded-full pl-3 pr-6 py-3 w-fit primary-button transition-all duration-300"
              >
                {ctaButton.avatarSrc && (
                  <div className="flex items-center">
                    <div className="card p-px rounded-full transition-transform duration-500 ease-out group-hover:-rotate-6">
                      <img
                        src={ctaButton.avatarSrc}
                        className="w-9 h-9 rounded-full object-cover"
                        alt=""
                      />
                    </div>
                    <div className="grid grid-cols-[0fr] group-hover:grid-cols-[1fr] transition-all duration-500 ease-out">
                      <div className="overflow-hidden flex items-center">
                        <span className="text-primary-cta-text text-sm font-medium mx-2 transition-transform duration-500 ease-out -translate-x-3 group-hover:translate-x-0">
                          +
                        </span>
                        <div className="card p-px rounded-full shrink-0 transition-transform duration-500 ease-out -translate-x-5 group-hover:translate-x-0 group-hover:rotate-6">
                          <span className="w-9 h-9 rounded-full flex items-center justify-center">
                            <span className="text-foreground text-xs font-bold">{ctaButton.avatarLabel || "You"}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <span className="text-base font-medium whitespace-nowrap">{ctaButton.text}</span>
              </a>
            </ScrollReveal>
          )}
        </div>

        <ScrollReveal variant="slide-up" className="w-content-width mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {features.map((feature, index) => {
              const card = (
                <div key={feature.title} className={cls(colSpans[index], "flex flex-col gap-3 xl:gap-4 2xl:gap-5 p-3 xl:p-4 2xl:p-5 card rounded", feature.modalDescription && "cursor-pointer")}>
                  <div className="group relative h-60 xl:h-72 2xl:h-80 rounded overflow-hidden secondary-button shadow shadow-foreground/10">
                    <div className="absolute z-100 top-3 right-3 xl:top-4 xl:right-4 2xl:top-5 2xl:right-5 flex items-center justify-center size-9 rounded-full secondary-button">
                      <ArrowUpRight className="h-1/2 w-1/2" />
                    </div>
                    <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-105">
                      <ImageOrVideo imageSrc={feature.imageSrc} videoSrc={feature.videoSrc} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-3xl font-medium leading-tight">{feature.title}</h3>
                    <p className="text-sm leading-tight">{feature.description}</p>
                  </div>
                </div>
              );

              if (feature.modalDescription) {
                return (
                  <Modal key={feature.title} trigger={card} title={feature.title}>
                    <p className="text-sm leading-relaxed">{feature.modalDescription}</p>
                    {feature.imageSrc && <img src={feature.imageSrc} alt={feature.title} className="w-full h-50 rounded object-cover mt-3 xl:mt-4 2xl:mt-5" />}
                  </Modal>
                );
              }

              return card;
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FeaturesBentoGrid;
