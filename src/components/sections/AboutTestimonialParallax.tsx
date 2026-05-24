import { useRef } from "react";
import { useScroll, useTransform, motion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import { Quote, ArrowRight } from "lucide-react";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import TextAnimation from "@/components/ui/TextAnimation";
import Modal from "@/components/ui/Modal";
import { useButtonClick } from "@/hooks/useButtonClick";
import { resolveIcon } from "@/utils/resolve-icon";

type SocialLink = {
  icon: string | LucideIcon;
  label: string;
  href?: string;
  onClick?: () => void;
};

type AboutTestimonialParallaxProps = {
  tag: string;
  quote: string;
  author: string;
  role: string;
  socialLinks?: SocialLink[];
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

const SocialLinkButton = ({ icon, label, href, onClick }: SocialLink) => {
  const Icon = resolveIcon(icon);
  const handleClick = useButtonClick(href, onClick);

  return (
    <a
      href={href}
      onClick={handleClick}
      className="flex items-center justify-center gap-2 h-9 px-3 text-sm rounded-full cursor-pointer backdrop-blur-xl bg-primary-cta-text/15 border border-primary-cta-text/20 text-primary-cta-text font-medium hover:bg-primary-cta-text/25 transition-all duration-300 ease-out"
    >
      <Icon className="size-4" strokeWidth={1.5} />
      <span>{label}</span>
    </a>
  );
};

const AboutTestimonialParallax = ({
  tag,
  quote,
  author,
  role,
  imageSrc,
  videoSrc,
  socialLinks,
}: AboutTestimonialParallaxProps) => {
  const imageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const imageScale = useTransform(scrollYProgress, [0, 0.6], [1.3, 1]);

  return (
    <section aria-label="About section" className="py-20">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mx-auto w-content-width">
        <div className="relative md:col-span-3 p-8 md:px-12 md:py-20 card rounded">
          <div className="absolute flex items-center justify-center -top-7 -left-7 md:-top-8 md:-left-8 size-14 md:size-16 primary-button rounded">
            <Quote className="h-5/10 text-primary-cta-text" strokeWidth={1.5} />
          </div>

          <div className="relative flex flex-col justify-center gap-5 py-8 md:py-5 h-full">
            <div className="w-fit px-3 py-1 mb-1 text-sm card rounded">
              <p>{tag}</p>
            </div>

            <TextAnimation
              text={quote}
              variant="slide-up"
              gradientText={false}
              tag="p"
              className="text-3xl md:text-4xl font-medium leading-tight"
            />

            <Modal
              trigger={
                <button className="flex items-center gap-2 text-base cursor-pointer">
                  <span>Loe rohkem</span>
                  <ArrowRight className="size-4" />
                </button>
              }
              title="Olen Romet Kriks, 18-aastane motion designer ja loovjuht."
            >
              <p className="text-sm leading-relaxed mb-3 xl:mb-4 2xl:mb-5">
                Hetkel lõpetan gümnaasiumi ning olen viimased 3+ aastat tegelenud süvitsi animatsiooni, disaini ja video montaažiga. Alustasin 10. klassis lihtsate CapCut edititega, kuid olen tänaseks jõudnud väga kõrgele tasemele After Effectsi, Blenderi ja professionaalse motion disaini maailmas. See teekond on toimunud väga kiire arenguga. Alguses ei uskunud ma, et suudan nii lühikese ajaga jõuda sellisele tasemele, kuid pidev töö, distsipliin ja õppimine on viinud mind selleni, kus ma praegu olen. Selle protsessi jooksul olen õppinud mitte ainult tehnilisi oskusi, vaid ka seda, kuidas mõelda loovalt, lahendada probleeme ja ehitada tugevaid visuaalseid ideid. Täna tegutsen juba loovjuhi ja motion designerina, luues kõrgetasemelisi projekte, mis sisaldavad 2D ja 3D animatsiooni, visuaalefekte ning strateegilist storytellingut. Olen teinud koostööd erinevate startupide ja rahvusvaheliste projektidega ning minu tööd on jõudnud laia vaatajaskonnani üle maailma. Minu jaoks ei ole see enam hobi, see on oskus, mida olen arendanud väga kõrgele tasemele ning millega loon päriselt väärtust. Vabal ajal tegelen spordiga ning arendan pidevalt oma teadmisi disaini, animatsiooni ja visuaalse storytellingu vallas. Mind huvitab pidev areng ja uute visuaalsete lahenduste leidmine, mis viivad taset veelgi kõrgemale. Usun, et kõige olulisem on pidev kasv, distsipliin ja võime muuta ideed päris visuaalideks, mis mõjutavad inimesi.
              </p>
              <div className="bg-foreground/10 rounded p-3 xl:p-4 flex flex-wrap items-center gap-2">
                {["2D Animatsioon", "Motion Design", "After Effects", "Sound Design", "Color Grading", "DaVinci Resolve", "UI Design", "Figma", "3D Animations", "3D Modelleerimine", "Blender"].map((skill, i, arr) => (
                  <span key={skill} className="flex items-center gap-2">
                    <span className="text-sm">{skill}</span>
                    {i < arr.length - 1 && <span className="text-accent">•</span>}
                  </span>
                ))}
              </div>
            </Modal>
          </div>
        </div>

        <div ref={imageRef} className="md:col-span-2 aspect-square md:aspect-auto md:h-full card rounded overflow-hidden relative">
          <motion.div style={{ scale: imageScale }} className="w-full h-full origin-center">
            <ImageOrVideo imageSrc={imageSrc} videoSrc={videoSrc} />
          </motion.div>

          {socialLinks && socialLinks.length > 0 && (
            <div className="absolute inset-0 flex flex-wrap items-end justify-center gap-3 p-3 xl:p-4 2xl:p-5">
              {socialLinks.map((link, index) => (
                <SocialLinkButton key={index} {...link} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonialParallax;
