import TextAnimation from "@/components/ui/TextAnimation";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { cls } from "@/lib/utils";

type GalleryItem = {
  imageSrc: string;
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
          {items.map((item, index) => (
            <ScrollReveal
              key={index}
              variant="slide-up"
              delay={staggerDelays[index]}
              className={cls("col-span-1 group", gridClasses[index])}
            >
              <div className="card p-px rounded overflow-hidden">
                <div className="h-60 md:h-80 xl:h-100 overflow-hidden rounded">
                  <ImageOrVideo
                    imageSrc={item.imageSrc}
                    className="rounded group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryBento;
