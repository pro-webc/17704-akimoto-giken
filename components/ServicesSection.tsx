import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    title: "ゴルフ練習場ネット",
    description:
      "高さ数十メートルに及ぶ大規模ネット構造。風圧荷重を計算し尽くした堅牢な基礎と、ボールの衝撃を吸収する特殊素材ネットを組み合わせたハイエンド施工。",
    imageAlt: "ゴルフ練習場の防球ネット施工",
  },
  {
    title: "野球場・競技場ネット",
    description:
      "観客の安全を守るバックネットから、グラウンド全体を覆う防球ネットまで。観戦の妨げにならない高透視性素材を採用し、臨場感を損なわない設備環境を構築。",
    imageAlt: "野球場のバックネット施工",
  },
  {
    title: "学校・公園フェンス",
    description:
      "近隣へのボール飛出しを防ぐ防球フェンス。限られた敷地条件でも設置可能な省スペース設計と、児童生徒が接触しても安全な柔軟性のある素材を使用。",
    imageAlt: "学校グラウンドの防球フェンス",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-wash-navy py-[var(--space-section)]">
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12">
        <ScrollReveal className="mb-16 md:mb-20">
          <h2 className="text-fluid-h2 font-medium text-navy">事業内容</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} stagger={i + 1}>
              <article className="bg-surface-elevated rounded-card border border-line shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full group">
                <div className="h-56 overflow-hidden">
                  <ImagePlaceholder
                    alt={service.imageAlt}
                    aspectRatio="auto"
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-fluid-h3 font-medium text-navy mb-4">
                    {service.title}
                  </h3>
                  <p className="text-ink/70 text-fluid-caption leading-loose">
                    {service.description}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
