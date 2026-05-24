import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Modal from "@/components/ui/Modal";
import { cls } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type GalleryItem = {
  imageSrc: string;
  title?: string;
  modalDescription?: string;
  link?: string;
};

interface GalleryBentoProps {
  tag: string;
  title: string;
  description: string;
  items: [GalleryItem, GalleryItem, GalleryItem, GalleryItem, GalleryItem, GalleryItem, GalleryItem];
}

const GalleryBento = ({ tag, title, description, items }: GalleryBentoProps) => {
  const gridClasses = [
    "md:col-span-2",
    "md:col-span-4",
    "md:col-span-3",
    "md:col-span-3",
    "md:col-span-2",
    "md:col-span-2",
    "md:col-span-2",
  ];

  const staggerDelays = [0, 0.1, 0, 0.1, 0, 0.1, 0.2];

  return (
    <section aria-label="Gallery section" className="py-20">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col items-center w-content-width mx-auto gap-2">
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
            <p>{tag}</p>
          </div>
          <TextAnimation
            text={title}
            variant="slide-up"
            gradientText={true}
            tag="h2"
            className="text-5xl md:text-6xl font-medium text-center text-balance"
          />
          <TextAnimation
            text={description}
            variant="slide-up"
            gradientText={false}
            tag="p"
            className="md:max-w-6/10 text-lg leading-tight text-center"
          />
        </div>

        <div className="w-content-width mx-auto grid grid-cols-1 md:grid-cols-6 gap-3">
          {items.map((item, index) => {
            const card = (
              <div className={cls("card p-px rounded overflow-hidden", item.modalDescription && "cursor-pointer")}>
                <div className="relative h-60 md:h-80 xl:h-100 overflow-hidden rounded group">
                  <div className="absolute z-100 top-3 right-3 xl:top-4 xl:right-4 2xl:top-5 2xl:right-5 flex items-center justify-center size-9 rounded-full secondary-button">
                    <ArrowUpRight className="h-1/2 w-1/2" />
                  </div>
                  <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-105">
                    <ImageOrVideo imageSrc={item.imageSrc} className="rounded" />
                  </div>
                </div>
              </div>
            );

            const content = (
              <ScrollReveal
                key={index}
                variant="slide-up"
                delay={staggerDelays[index]}
                className={cls("col-span-1", gridClasses[index])}
              >
                {item.modalDescription && item.title ? (
                  <Modal trigger={card} title={item.title}>
                    <p className="text-sm leading-relaxed mb-3 xl:mb-4 2xl:mb-5">{item.modalDescription}</p>
                    <img src={item.imageSrc} alt={item.title} className="w-full h-50 rounded object-cover mb-3 xl:mb-4 2xl:mb-5" />
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 h-9 px-4 text-sm rounded primary-button text-primary-cta-text cursor-pointer"
                      >
                        <span>Vaata projekti</span>
                        <ArrowUpRight className="size-4" />
                      </a>
                    )}
                  </Modal>
                ) : (
                  card
                )}
              </ScrollReveal>
            );

            return content;
          })}
        </div>
      </div>
    </section>
  );
};

export default GalleryBento;
