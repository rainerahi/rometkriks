import { useState } from "react";
import { motion } from "motion/react";
import NavbarFloatingLogo from "@/components/sections/NavbarFloatingLogo";
import HeroWorkScrollStack from "@/components/sections/HeroWorkScrollStack";
import AboutTestimonialParallax from "@/components/sections/AboutTestimonialParallax";
import FeaturesBentoGrid from "@/components/sections/FeaturesBentoGrid";
import GalleryBento from "@/components/sections/GalleryBento";
import FaqTabbedAccordion from "@/components/sections/FaqTabbedAccordion";
import ContactSplitFormParallax from "@/components/sections/ContactSplitFormParallax";
import LoaderReveal from "@/components/sections/LoaderReveal";
import TestimonialTrustCard from "@/components/sections/TestimonialTrustCard";
import FooterBrand from "@/components/sections/FooterBrand";
import AuroraBackground from "@/components/ui/AuroraBackground";

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);

  return (
    <>
      <LoaderReveal
        imageSrc="/romet.webp"
        title="Romet Kriks"
        onComplete={() => setLoaderDone(true)}
      />

      <AuroraBackground position="fixed" />

      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={loaderDone ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <NavbarFloatingLogo
          logo="Romet Kriks"
          logoImage="/romet.webp"
          navItems={[
            { name: "Tööd", href: "#work" },
            { name: "Minust", href: "#about" },
            { name: "Teenused", href: "#services" },
            { name: "Kontakt", href: "#contact" },
          ]}
          ctaButton={{ text: "Kontakt", href: "#contact" }}
        />
      </motion.div>

      <HeroWorkScrollStack
        heroAnimationDelay={4}
        tag="Loovjuht"
        title="Disain, mis"
        titleHighlight="köidab tähelepanu."
        description="Tere, olen Romet - Motion Designer & Loovjuht."
        descriptionMuted="Spetsialiseerunud liikuvale graafikale ja tipptasemel videotöötlusele."
        primaryButton={{
          text: "Võta Ühendust",
          href: "https://www.instagram.com/romet_kriks/",
          avatarSrc: "/romet.webp",
          avatarLabel: "Sina",
        }}
        sectionTag="Valitud Tööd"
        sectionTitle="Projektid, Mis Räägivad Enda Eest"
        sectionDescription="Valitud tööd, mis tõid brändidele reaalseid tulemusi."
        items={[
          {
            videoSrc: "/work1.mp4",
            href: "https://www.instagram.com/p/DUWEF5bj9Sm/",
            title: "Dream Like a Kid Showreel",
            description: "3D animatsioon, mis uurib, miks ei tohiks lapsepõlveunistusi unustada.",
          },
          {
            videoSrc: "/work2.mp4",
            href: "https://www.instagram.com/p/DR2fVtKAvd9/",
            title: "Startup Team Reel",
            description: "Lühivideo, mis tutvustab startup'i meeskonda.",
          },
          {
            videoSrc: "/work3.mp4",
            href: "https://www.instagram.com/p/DTdctzlAuTa/",
            title: "Webild Product Showcase",
            description: "AI veebilehe ehitaja reklaamvideo koos asutajaga.",
          },
        ]}
        secondaryButton={{ text: "Vaata kõiki projekte", href: "https://www.instagram.com/romet_kriks/" }}
      />

      <TestimonialTrustCard
        quote="Romet toob kaasa professionaalse pilgu ja erilise tähelepanu detailidele, mida on raske leida. Ta mõistis meie visiooni koheselt ja ületas ootusi."
        rating={5}
        author="Idan Zeidman — Webild tegevjuht"
        avatars={[
          { name: "Idan Zeidman", imageSrc: "/idan.webp" },
        ]}
      />

      <div id="about" data-section="about">
        <AboutTestimonialParallax
          tag="Minust"
          quote="Olen Romet, 18-aastane motion designer ja loovjuht Eestist. Loon kvaliteetseid visuaale ja tipptasemel digitaalset sisu, inspireerituna parimatest loovagentuuridest — hetkel ehitan startup'i ja töötan brändidega üle maailma."
          author="Romet Kriks"
          role="Motion Designer & Loovjuht"
          imageSrc="/romet.webp"
          socialLinks={[
            { icon: "Linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/romet-kriks-b4a676326/" },
            { icon: "Instagram", label: "Instagram", href: "https://www.instagram.com/romet_kriks/" },
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeaturesBentoGrid
          tag="Teenused"
          title="Mida Ma Pakun"
          description="Täisteenuslikud loovlahendused, mis muudavad sinu brändi võimatuks ignoreerida — esimesest kaadrist viimase pikslini."
          features={[
            { title: "2D Liikuv Graafika", description: "Ideaalne tootevideoteteks, tutvustusvideoteteks ja kaasaegseks turundussisuks puhta, dünaamilise animatsiooniga.", imageSrc: "/2dmotion.webp" },
            { title: "Helidisain & Värvikorrektsioon", description: "Videote täiustamine kaasahaarava helidisaini ja professionaalse värvitöötlusega viimistletud tulemuse saavutamiseks.", imageSrc: "/sounddesign.webp" },
            { title: "3D Animatsioon", description: "Kvaliteetsed 3D visuaalid Blenderis loodud tootetutvustusteks, efektseteks stseenideks ja visuaalseks jutustamiseks.", imageSrc: "/3danimation.webp" },
            { title: "Režii & Filmitöö", description: "Loovjuhtimine, mis keskendub kontseptsiooni arendamisele, lugude jutustamisele ja visuaalsete ideede ellu toomisele filmi ja liikuva pildi kaudu.", imageSrc: "/filming.webp" },
          ]}
          ctaButton={{
            text: "Võta Ühendust",
            href: "https://www.instagram.com/romet_kriks/",
            avatarSrc: "/romet.webp",
            avatarLabel: "Sina",
          }}
        />
      </div>

      <GalleryBento
        tag="Galerii"
        title="Rohkem Töid"
        description="Valik pilte hiljutistest projektidest — liikuv graafika, 3D renderid ja visuaalsed eksperimendid."
        items={[
          { imageSrc: "/gallery1.webp" },
          { imageSrc: "/gallery2.webp" },
          { imageSrc: "/gallery3.webp" },
          { imageSrc: "/gallery4.webp" },
          { imageSrc: "/gallery5.webp" },
          { imageSrc: "/gallery6.webp" },
          { imageSrc: "/gallery7.webp" },
        ]}
      />

      <FaqTabbedAccordion
        tag="KKK"
        title="Korduma Kippuvad Küsimused"
        description="Kõik, mida pead teadma enne koostöö alustamist."
        categories={[
          {
            name: "Teenused",
            items: [
              { question: "Milliseid teenuseid pakud?", answer: "Spetsialiseerun 2D liikuvale graafikale, 3D animatsioonile, helidisainile, värvikorrektsioonile ja loovjuhtimisele. Alates tootevideotest kuni täismahus turunduskampaaniateni." },
              { question: "Millist tarkvara kasutad?", answer: "After Effects 2D liikumiseks, Blender 3D tööks, DaVinci Resolve värvikorrektsiooniks ja erinevad tööriistad helidisainiks. Kasutan seda, mis annab parima tulemuse." },
              { question: "Kas saad hakkama kogu videotootmisega?", answer: "Jah. Saan hoolitseda kõige eest alates kontseptsioonist ja storyboardist kuni lõpliku üleandmiseni — liikuv graafika, montaaž, heli ja värv kõik kaasas." },
              { question: "Kas teed lühivideoid?", answer: "Absoluutselt. Loon sisu, mis on optimeeritud Instagrami, TikToki ja YouTube Shortsi jaoks. Vertikaalsed formaadid, kiire tempo ja pilkupüüdvad visuaalid." },
            ],
          },
          {
            name: "Hinnakiri",
            items: [
              { question: "Kuidas sa projekte hinnastad?", answer: "Projektipõhine hinnastamine sõltuvalt mahust ja väljunditest. Räägime kõigepealt, et saaksin anda täpse hinnapakkumise ilma üllatusteta." },
              { question: "Kas nõuad ettemaksu?", answer: "Jah, 50% ette, et kindlustada koht ja alustada tööd. Ülejäänud 50% on tasumisele kuuluv lõplike failide üleandmisel." },
              { question: "Mis sisaldub hinnapakkumises?", answer: "Kõik — kontseptsiooni arendus, animatsioon, helidisain, värvikorrektsioon ja lõplike failide üleandmine. Parandused on kaasas." },
              { question: "Kas pakud pikaajalist koostööd?", answer: "Jah. Brändidele, kellel on regulaarne sisuvajadus, pakun igakuiseid lepinguid prioriteetse ajakavaga ja soodsamate hindadega." },
            ],
          },
          {
            name: "Protsess",
            items: [
              { question: "Milline on sinu tööprotsess?", answer: "Kõne → Brief → Kontseptsioon → Tootmine → Ülevaatus → Üleandmine. Hoian sind kursis igal sammul ja veendun, et oleme samal lehel enne edasiliikumist." },
              { question: "Kui kaua projekt aega võtab?", answer: "Enamik projekte võtab 1–3 nädalat sõltuvalt keerukusest. Suuremad kampaaniad võivad vajada rohkem aega, aga sean selged ootused algusest peale." },
              { question: "Mitu parandusringi saan?", answer: "Kaks ringi on standard, aga enamik kliente vajab ainult ühte. Kulutan aega sinu visiooni mõistmisele enne alustamist, et tabame seda varakult." },
              { question: "Mida vajad alustamiseks?", answer: "Sinu brändi materjale, viiteid mis sulle meeldivad ja lühiülevaadet eesmärkidest. Juhendan sind läbi kõige meie esimesel kõnel." },
            ],
          },
          {
            name: "Koostöö",
            items: [
              { question: "Kas töötad kaugtööna?", answer: "Jah, töötan kaugtööna klientidega üle maailma. Võtete või kohapealsete sessioonide jaoks saame arutada logistikat vastavalt asukohale." },
              { question: "Milline on sinu saadavus?", answer: "Võtan korraga 2–3 projekti, et anda igale kliendile täielik fookus. Võta ühendust, et kontrollida minu hetke saadavust." },
              { question: "Kas saan näha rohkem töid?", answer: "Siin olevad projektid on hoolikalt valitud. Jagan hea meelega rohkem näiteid, mis on sinu valdkonnale asjakohased, meie kõnel." },
              { question: "Mis teeb sind eriliseks?", answer: "Toon kaasa professionaalse pilgu ja suure tähelepanu detailidele. Iga kaader loeb. Käsitlen sinu projekti nagu see oleks minu enda oma." },
            ],
          },
        ]}
        cta={{
          imageSrc: "/romet.webp",
          name: "Rohkem küsimusi? Võta julgelt ühendust.",
          role: "kriksromet@gmail.com",
          buttonText: "Võta Ühendust",
          buttonHref: "https://www.instagram.com/romet_kriks/",
        }}
      />

      <div id="contact" data-section="contact">
        <ContactSplitFormParallax
          tag="Kontakt"
          title="Loome Koos Midagi Ägedat"
          description="On projekt mõttes? Saada mulle sõnum ja vastan 24 tunni jooksul."
          inputs={[
            { name: "name", type: "text", placeholder: "Sinu nimi", required: true },
            { name: "email", type: "email", placeholder: "Sinu email", required: true },
            { name: "company", type: "text", placeholder: "Ettevõte (valikuline)" },
          ]}
          textarea={{ name: "message", placeholder: "Räägi oma projektist...", rows: 5, required: true }}
          buttonText="Saada Sõnum"
          imageSrc="/contactmiami.webp"
          ctaLinks={[
            { icon: "Instagram", label: "Instagram", href: "https://www.instagram.com/romet_kriks/" },
          ]}
        />
      </div>

      <FooterBrand brand="KRIKS" />
    </>
  );
}
