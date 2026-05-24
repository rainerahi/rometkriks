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
        secondaryButton={{ text: "Vaata kõiki projekte", href: "#gallery" }}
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
          title="Oskused"
          description="Täisteenuslikud loovlahendused, mis muudavad sinu brändi võimatuks ignoreerida — esimesest kaadrist viimase pikslini."
          features={[
            {
              title: "2D Motion Graphics",
              description: "Ideaalne tootevideoteteks, tutvustusvideoteteks ja kaasaegseks turundussisuks puhta, dünaamilise animatsiooniga.",
              imageSrc: "/2dmotion.webp",
              modalDescription: "Olen tegelenud 2D animatsiooniga viimased 3 aastat, alustades lihtsatest CapCut edititest ning liikudes edasi professionaalse tasemeni After Effectsis, mis on minu peamine tööriist ja võib öelda, et ka minu \"teine kodu\". Selle aja jooksul olen arendanud tugeva oskuse luua mitmekesist 2D motion content'i — sealhulgas product showreels, short-form reklaame, UI animatsioone ja launch videosid erinevatele ettevõtetele. Kõige rohkem meeldib mulle just 2D animatsioonide loomine, eriti product launch ja turundusvideod, kus saan ühendada storytellingu, disaini ja liikumise üheks selgeks visuaalseks sõnumiks."
            },
            {
              title: "Sound design, color grading",
              description: "Videote täiustamine kaasahaarava helidisaini ja professionaalse värvitöötlusega viimistletud tulemuse saavutamiseks.",
              imageSrc: "/sounddesign.webp",
              modalDescription: "Color gradinguga olen tegelenud umbes 2 aastat ning õppinud seda peamiselt DaVinci Resolve'is. Minu jaoks on see pigem loov ja maitsepõhine protsess, kus olulist rolli mängib visuaalne tunnetus. Tänapäeval on palju erinevaid presete ja tööriistu, mis muudavad protsessi lihtsamaks, kuid lõpuks jääb tulemus alati loovate otsuste ja stiilitunnetuse peale. Sound design on olnud minu tööprotsessi osa algusest peale ning on ajaga loomulikult arenenud koos teiste oskustega."
            },
            {
              title: "3D Animations",
              description: "Kvaliteetsed 3D visuaalid Blenderis loodud tootetutvustusteks, efektseteks stseenideks ja visuaalseks jutustamiseks.",
              imageSrc: "/3danimation.webp",
              modalDescription: "Olen 3D animatsiooniga tegelenud umbes 1,5 aastat, peamiselt Blenderis. Alguses oli õppimine üsna keeruline, kuid vähem kui aastaga sain tugeva põhja ja arendasin end kiiresti edasi. Tehnilise poole pealt olen piisaval tasemel, kuid minu tugevus peitub pigem disaini ja kompositsiooni mõistmises, hea visuaalne tunnetus ja ideede ülesehitus on see, mis minu 3D tööd kõige rohkem edasi viib. Blenderi õppimine on olnud nii huvitav kui ka keeruline protsess, kuid just see on andnud mulle tugeva arusaama, kuidas luua kvaliteetseid ja visuaalselt mõjusaid 3D lahendusi."
            },
            {
              title: "Directing & Filmmaking",
              description: "Loovjuhtimine, mis keskendub kontseptsiooni arendamisele, lugude jutustamisele ja visuaalsete ideede ellu toomisele filmi ja liikuva pildi kaudu.",
              imageSrc: "/filming.webp",
              modalDescription: "Directing ja filmmaking on valdkond, millega olen kõige vähem tegelenud, kuid mis on mind alati huvitanud. Peamiselt olen disainer ja editor, kuid olen saanud ka praktilist kogemust kaameraga, sealhulgas Sony FX3-ga, kus olen filminud ja juhtinud mitmeid showreel tüüpi projekte. See on kindlasti minu kõige nõrgem, aga samas ka üks kõige huvitavamaid valdkondi, kus hea visiooni ja silmaga on võimalik väga palju saavutada — isegi ilma väga sügava tehnilise taustata."
            },
          ]}
          ctaButton={{
            text: "Võta Ühendust",
            href: "https://www.instagram.com/romet_kriks/",
            avatarSrc: "/romet.webp",
            avatarLabel: "Sina",
          }}
        />
      </div>

      <div id="gallery">
        <GalleryBento
          tag="Galerii"
          title="Rohkem Töid"
          description="Valik pilte hiljutistest projektidest — liikuv graafika, 3D renderid ja visuaalsed eksperimendid."
          items={[
            {
              imageSrc: "/gallery1.webp",
              title: "Bordiautomates short form",
              modalDescription: "Instagrami AI-valdkonna creator BrodyAutomated jaoks loodud promovideo, mis tutvustab tema startupi ideed. Video eesmärk oli esitleda lahendust, mis teeb arvuti ühendamise OpenAI-ga mugavamaks ja turvalisemaks. Selleks otsustasime luua tugeva ja tähelepanu haarava hook'i, kus Mac Mini visatakse õhku ja see transformeerub UI sümboliks. Selle transformatsiooni jaoks kasutasin VFX-i nii Blenderis kui ka After Effectsis. Kogu video on üles ehitatud tugevale visuaalsele keelele, kombineerides After Effectsi kompositsiooni ja Blenderi 3D VFX ja animatsioone.",
              link: "https://www.instagram.com/p/DW2LTDeEvsD/",
            },
            {
              imageSrc: "/gallery2.webp",
              title: "Bordiautomates short form",
              modalDescription: "Instagrami AI-valdkonna creator BrodyAutomated jaoks loodud promovideo, mis tutvustab tema startupi ideed. Video eesmärk oli esitleda lahendust, mis teeb arvuti ühendamise OpenAI-ga mugavamaks ja turvalisemaks. Selleks otsustasime luua tugeva ja tähelepanu haarava hook'i, kus Mac Mini visatakse õhku ja see transformeerub UI sümboliks. Selle transformatsiooni jaoks kasutasin VFX-i nii Blenderis kui ka After Effectsis. Kogu video on üles ehitatud tugevale visuaalsele keelele, kombineerides After Effectsi kompositsiooni ja Blenderi 3D VFX ja animatsioone.",
              link: "https://www.instagram.com/p/DW2LTDeEvsD/",
            },
            {
              imageSrc: "/gallery3.webp",
              title: "Webild product showcase reel",
              modalDescription: "Webild product showcase video, mis näitab, kuidas platvorm tegelikult töötab. Selle video idee oli esitada toodet huvitavamal ja emotsionaalsemal viisil kui tavaline product showcase. Video keskmes on startupi founder koos oma väikese õega, et näidata, kui lihtne on Webildi abil ise veebileht luua — isegi laps saab sellega hakkama. Läbiv sõnum on see, et veebilehe loomine ei pea olema keeruline, vaid see on kõigile kättesaadav ja intuitiivne. Videos kasutasime ainult 3D animatsioone ning tugevat fookust UI disainile, et rõhutada kasutajakogemust ja lihtsust. Tulemus jäi väga tugev ja visuaalselt puhas showcase video.",
              link: "https://www.instagram.com/p/DTdctzlAuTa/",
            },
            {
              imageSrc: "/gallery4.webp",
              title: "Webild product showcase reel",
              modalDescription: "Webild product showcase video, mis näitab, kuidas platvorm tegelikult töötab. Selle video idee oli esitada toodet huvitavamal ja emotsionaalsemal viisil kui tavaline product showcase. Video keskmes on startupi founder koos oma väikese õega, et näidata, kui lihtne on Webildi abil ise veebileht luua — isegi laps saab sellega hakkama. Läbiv sõnum on see, et veebilehe loomine ei pea olema keeruline, vaid see on kõigile kättesaadav ja intuitiivne. Videos kasutasime ainult 3D animatsioone ning tugevat fookust UI disainile, et rõhutada kasutajakogemust ja lihtsust. Tulemus jäi väga tugev ja visuaalselt puhas showcase video.",
              link: "https://www.instagram.com/p/DTdctzlAuTa/",
            },
            {
              imageSrc: "/gallery5.webp",
              title: "Basement-stiilis startupi tutvustusvideo",
              modalDescription: "Basement-stiilis startupi tutvustusvideo, mis esitleb meie tiimi ja startupi ideed. Video toimub garaaži keskkonnas, luues underground ja autentse vibe'i, kus kaks startupi asutajat arutavad idee alustamist ning tutvustavad oma tiimi ja visiooni. Seejärel liigub video sujuvalt 3D sektsiooni, kus modelleerisin kogu ruumi Blenderis, et tugevdada visuaalset storytellingut ja keskkonna sügavust. Lisaks kasutasin After Effectsi, et lisada täiendavaid visuaalseid elemente ja viimistleda kogu montaaž. Video on olnud seni meie startupi kõige edukam projekt, kogudes üle 47 000 like'i ja üle 545 000 vaatamise.",
              link: "https://www.instagram.com/p/DRX9trxgsmq/",
            },
            {
              imageSrc: "/gallery6.webp",
              title: "Dream like a kid marketing showreel",
              modalDescription: "3D animatsioon, mis on loodud veebilehe ehitaja Webild turundamiseks. Video idee on näidata, kuidas varem jäid paljud unistused ja ideed teostamata, sest puudusid piisavad vahendid, võimalused ja ressursid nende elluviimiseks. Webild muudab seda, andes inimestele võimaluse oma ideed päriselt ellu viia. Selle sõnumi otsustasin esitada läbi 3D animatsiooni, mis on loodud Blenderis. Lisaks kasutasin kompositsiooniks ja viimistluseks 2D montaaži ja animatsiooni tööriistu. Lugu keskendub tegelasele, kes on loovas kriisis — tundub, et kõik tema ideed kaotavad väärtuse ja võimaluse teostumiseks. Tegelikult ei ole probleem ideede puudumises, vaid selles, et tal puuduvad vahendid nende elluviimiseks. Siinkohal tulebki appi Webild, mis aitab ideed reaalsuseks muuta.",
              link: "https://www.instagram.com/reel/DUWEF5bj9Sm/",
            },
            {
              imageSrc: "/gallery7.webp",
              title: "Personal Brand reel for Lorenzo Noya",
              modalDescription: "Personal brand reel Lorenzo Noya jaoks, mille eesmärk oli tugevdada tema isiklikku brändi ja tutvustada tema teekonda. Videos räägib Lorenzo oma teekonnast ärimaailmas — kuidas ta alustas ettevõtlusega ning kuidas temas tekkis soov luua oma startup. Samuti jagab ta lugu sellest, kuidas ta otsustas lahkuda heast ülikoolist, et täielikult järgida oma unistusi. Selle loo otsustasin esitada unikaalsel ja visuaalselt eristuva viisil. Kasutasin Blenderit, et luua täielikult 3D keskkond, kus kogu animatsioon toimub ühes ruumis. Video keskmes on moodboard seinal, mille ümber kogu narratiiv ja liikumine areneb. See lähenemine andis projektile tugeva visuaalse identiteedi ja eristuva stiili, mida pole tavapärastes personal brand videotes sageli nähtud. Tulemuseks oli väga silmapaistev ja visuaalselt unikaalne video, mis pälvis palju tähelepanu internetis.",
              link: "https://www.instagram.com/p/DRPzBdDD7jL/",
            },
          ]}
        />
      </div>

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
