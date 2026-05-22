import { useRef, useEffect, useState } from "react";
import AutoFillText from "@/components/ui/AutoFillText";

const FooterBrand = ({ brand }: { brand: string }) => {
  const footerRef = useRef<HTMLDivElement>(null);
  const [footerHeight, setFooterHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.offsetHeight);
      }
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    if (footerRef.current) {
      resizeObserver.observe(footerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section
      className="relative z-0 w-full mt-20"
      style={{
        height: footerHeight ? `${footerHeight}px` : "auto",
        clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)",
      }}
    >
      <div
        className="fixed bottom-0 w-full"
        style={{ height: footerHeight ? `${footerHeight}px` : "auto" }}
      >
        <footer
          ref={footerRef}
          aria-label="Site footer"
          className="w-full py-15 overflow-hidden primary-button text-primary-cta-text"
        >
          <div className="w-content-width mx-auto">
            <AutoFillText className="font-medium">{brand}</AutoFillText>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default FooterBrand;
