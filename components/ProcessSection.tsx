import {
  Phone,
  Search,
  FileText,
  Handshake,
  HardHat,
  ClipboardCheck,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    icon: Phone,
    num: "1",
    title: "お問い合わせ",
    desc: "電話またはお問い合わせフォームからご連絡ください。ご相談内容を伺い、現場調査の日程を調整します。「まだ検討段階」でもお気軽にどうぞ。",
  },
  {
    icon: Search,
    num: "2",
    title: "現場調査・ヒアリング",
    desc: "実際に現場へ訪問し、環境・用途・ご要望を詳しく確認します。支柱の高さやネットの強度、設置位置など、現場の状況に合わせた最適な仕様を検討します。",
  },
  {
    icon: FileText,
    num: "3",
    title: "ご提案・お見積もり",
    desc: "現場調査の結果をもとに、最適な施工方法・仕様をご提案します。お見積もりは無料です。内容・費用ともにご納得いただけるまでご相談ください。",
  },
  {
    icon: Handshake,
    num: "4",
    title: "ご契約・施工日程の決定",
    desc: "提案内容・お見積もりにご合意いただけましたらご契約となります。施工スケジュールを確定し、着工に向けた準備を進めます。",
  },
  {
    icon: HardHat,
    num: "5",
    title: "施工",
    desc: "穴掘り・基礎工事から支柱設置、ネット張りまで全工程を一貫施工します。施工中も安全管理を徹底し、近隣や施設利用者への配慮を欠かしません。",
  },
  {
    icon: ClipboardCheck,
    num: "6",
    title: "完了確認・お引き渡し",
    desc: "施工完了後、お客様に仕上がりをご確認いただきます。ネットの張り具合、支柱の状態、全体の見栄えなどを一緒にチェックし、問題がなければお引き渡しとなります。",
  },
  {
    icon: HeartHandshake,
    num: "7",
    title: "アフターフォロー",
    desc: "施工後のネット補修やメンテナンスにも継続対応します。経年劣化による張替えや破損の補修など、長く安心してお使いいただけるようサポートします。",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-navy overflow-hidden py-[var(--space-section)]"
    >
      <div className="max-w-[56rem] mx-auto px-6 lg:px-12">
        <ScrollReveal className="mb-6 text-center">
          <h2 className="text-fluid-h2 font-heading font-medium text-white">
            ご利用の流れ
          </h2>
        </ScrollReveal>
        <ScrollReveal className="mb-16 text-center">
          <p className="text-white/60 text-fluid-body leading-loose max-w-2xl mx-auto">
            お問い合わせから施工完了、その後のアフターフォローまでの流れを<span className="whitespace-nowrap">7つのステップ</span>でご案内します。初回の現場調査・お見積もりは無料です。まずはお気軽にご相談ください。
          </p>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-px"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <ScrollReveal key={step.num}>
                  <div
                    className={`relative flex items-start gap-6 md:gap-0 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Number circle */}
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-heading font-medium text-lg border-2 ${
                          i === 0
                            ? "bg-navy border-gold text-gold shadow-[0_0_15px_rgba(181,148,106,0.3)]"
                            : i === steps.length - 1
                            ? "bg-gold border-gold text-navy"
                            : "bg-navy border-white/20 text-white/60"
                        }`}
                      >
                        {step.num}
                      </div>
                    </div>

                    {/* Content */}
                    <div
                      className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                        isLeft
                          ? "md:pr-8 md:text-right"
                          : "md:pl-8 md:text-left md:ml-auto"
                      }`}
                    >
                      <div className="bg-white/5 backdrop-blur-sm rounded-card border border-white/10 p-5">
                        <div
                          className={`flex items-center gap-3 mb-2 ${
                            isLeft
                              ? "md:flex-row-reverse md:justify-start"
                              : ""
                          }`}
                        >
                          <step.icon
                            className="w-5 h-5 text-gold shrink-0"
                            strokeWidth={1.5}
                          />
                          <h3 className="text-base font-medium text-white whitespace-nowrap">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-white/55 text-fluid-caption leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <ScrollReveal className="text-center mt-16">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-gold text-navy px-4 sm:px-8 py-3 sm:py-3.5 rounded-btn text-sm sm:text-fluid-body font-medium hover:-translate-y-1 hover:shadow-lg transition-all duration-300 active:scale-[0.98] group whitespace-nowrap"
          >
            <span>まずはSTEP1、お気軽にご相談ください</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0 hidden sm:block" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
