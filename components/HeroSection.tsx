import { ArrowRight, Phone } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

export default function HeroSection() {
  return (
    <section
      className="relative flex items-center overflow-hidden"
      style={{ minHeight: "clamp(32rem, 75dvh, 50rem)" }}
    >
      <div className="absolute inset-0">
        <ImagePlaceholder
          alt="穴掘建柱車を使って支柱を建てている施工現場"
          aspectRatio="auto"
          className="w-full h-full"
        />
      </div>

      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.20 0.04 258 / 0.60), oklch(0.20 0.04 258 / 0.35))",
        }}
      />

      <div className="relative z-20 w-full max-w-[56rem] mx-auto px-6 pt-32 pb-20 md:pt-36 md:pb-24">
        <div className="inline-block mb-6 px-4 py-1.5 border border-white/30 rounded-full">
          <span className="text-white text-fluid-caption font-medium whitespace-nowrap">
            全国対応
          </span>
        </div>

        <h1
          className="text-white font-heading font-medium text-fluid-display mb-6"
          style={{ textShadow: "0 2px 8px oklch(0 0 0 / 0.3)" }}
        >
          <span className="whitespace-nowrap">ネット工事は、</span>
          <br />
          <span className="whitespace-nowrap">秋元技建。</span>
        </h1>

        <p className="text-white/85 text-fluid-body-lg leading-relaxed max-w-xl mb-10">
          穴掘り・支柱建柱・ネット張りまで、
          <br className="hidden md:block" />
          <span className="whitespace-nowrap">一式施工</span>で
          <span className="whitespace-nowrap">全国対応。</span>
        </p>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-gold text-navy px-8 py-3.5 rounded-btn text-fluid-body font-medium hover:-translate-y-1 hover:shadow-lg transition-all duration-300 active:scale-[0.98] group whitespace-nowrap"
          >
            <span>無料見積もりを依頼する</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="tel:080-1247-2205"
            className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4 shrink-0" strokeWidth={1.5} />
            <span className="font-heading text-lg font-medium whitespace-nowrap">
              080-1247-2205
            </span>
            <span className="text-white/60 text-fluid-caption whitespace-nowrap">
              受付 8:00〜18:00
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
