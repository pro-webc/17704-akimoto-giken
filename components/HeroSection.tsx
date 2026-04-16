import { ArrowRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

export default function HeroSection() {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden min-h-[clamp(32rem,75dvh,50rem)]"
    >
      <div className="absolute inset-0">
        <ImagePlaceholder
          alt="施工完了後の防球ネットと青空"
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

      <div className="relative z-20 text-center px-6 max-w-3xl mx-auto pt-20">
        <h1 className="text-white font-heading font-medium text-fluid-display mb-8">
          確かな技術で、
          <br className="sm:hidden" />
          <span className="whitespace-nowrap">安心を届ける</span>
        </h1>
        <p className="text-white/85 text-fluid-body leading-loose max-w-2xl mx-auto mb-12">
          <span className="whitespace-nowrap">高強度・高耐久</span>
          の防球ネット設計・施工。
          <br className="hidden md:block" />
          スポーツ施設から学校、特殊用途まで、
          <br className="hidden md:block" />
          あらゆる環境に最適なソリューションを提供します。
        </p>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-3 bg-gold text-navy px-10 py-4 rounded-btn text-fluid-body font-medium hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group"
        >
          <span className="whitespace-nowrap">ご相談・お見積り</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}
