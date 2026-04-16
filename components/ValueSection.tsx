import ScrollReveal from "./ScrollReveal";

const values = [
  {
    number: "01",
    title: "徹底した現地調査と専用設計",
    description:
      "設置場所の地盤、風向き、利用目的を緻密に分析。既製品の流用ではなく、その場所に最も適した強度と構造を持つネットシステムをゼロから設計し、過酷な環境下でも長期間性能を維持する施工を実現します。",
  },
  {
    number: "02",
    title: "景観と機能性を両立する施工",
    description:
      "周辺環境との調和を考慮し、圧迫感を最小限に抑える支柱設計とカラーリングを提案。スポーツの視認性を妨げない特殊な網目構造を採用し、安全と美観を高次元で融合させます。",
  },
  {
    number: "03",
    title: "自社一貫体制と充実のアフターケア",
    description:
      "設計、基礎工事、支柱建込み、ネット張りまで自社スタッフが責任を持って完遂。施工後も定期的な張力点検や劣化診断を実施し、万が一の破損時も迅速な修繕対応で安全運用をサポートし続けます。",
  },
];

export default function ValueSection() {
  return (
    <section id="value" className="py-[var(--space-section)]">
      <div className="max-w-[56rem] mx-auto px-6">
        {values.map((item, i) => (
          <ScrollReveal
            key={item.number}
            className={i < values.length - 1 ? "mb-20 md:mb-24" : ""}
          >
            <article className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
              <div className="font-heading text-5xl md:text-6xl text-navy/15 font-semibold leading-none shrink-0 select-none">
                {item.number}
              </div>
              <div className="space-y-4">
                <h2 className="text-fluid-h3 font-medium text-navy">
                  {item.title}
                </h2>
                <p className="text-ink/70 text-fluid-body leading-loose">
                  {item.description}
                </p>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
