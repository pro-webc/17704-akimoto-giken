import { Search, FileText, Hammer, ShieldCheck } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    icon: Search,
    title: "ヒアリング・調査",
    description: "設置環境の確認、測量、法規制の調査を行います。",
  },
  {
    icon: FileText,
    title: "設計・お見積り",
    description: "強度計算に基づき最適化された図面と費用をご提示。",
  },
  {
    icon: Hammer,
    title: "施工・ネット張り",
    description: "熟練のスタッフによる安全第一の基礎工事・建方・網張り。",
  },
  {
    icon: ShieldCheck,
    title: "保守・メンテナンス",
    description: "お引き渡し後も定期的な点検や張力調整を実施。",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-navy overflow-hidden py-[var(--space-section)]">
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12">
        <ScrollReveal className="mb-20 text-center">
          <h2 className="text-fluid-h2 font-medium text-white">施工の流れ</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative">
          <div
            className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-white/15"
            aria-hidden="true"
          />

          {steps.map((step, i) => (
            <ScrollReveal key={step.title} stagger={i + 1}>
              <div className="flex flex-col items-center text-center relative">
                <div className="w-16 h-16 rounded-card bg-white/10 border border-white/15 backdrop-blur-sm flex items-center justify-center mb-6 relative z-10">
                  <step.icon
                    className="w-6 h-6 text-gold"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg font-medium text-white mb-3 whitespace-nowrap">
                  {step.title}
                </h3>
                <p className="text-white/55 text-fluid-caption leading-loose max-w-[16rem]">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
