import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const works = [
  {
    title: "県立総合スポーツセンター 防球ネット新設工事",
    category: "公共施設",
    spec: "H50m x W120m / 耐風圧特殊仕様",
    featured: true,
    imageAlt: "県立総合スポーツセンターの巨大ネット施工",
  },
  {
    title: "都内某ゴルフ練習場",
    category: "ゴルフ施設",
    spec: "全面張替・ワイヤー交換工事",
    featured: false,
    imageAlt: "ゴルフ練習場のネット全面張替施工",
  },
  {
    title: "市立中学校 グラウンド",
    category: "学校施設",
    spec: "防護フェンス増設工事",
    featured: false,
    imageAlt: "中学校グラウンドの防護フェンス増設施工",
  },
];

export default function WorksSection() {
  return (
    <section id="works" className="py-[var(--space-section)]">
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12">
        <ScrollReveal className="mb-16 md:mb-20 border-b border-line pb-8">
          <h2 className="text-fluid-h2 font-medium text-navy">施工実績</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:gap-6">
          <ScrollReveal className="md:col-span-2 md:row-span-2">
            <div className="relative rounded-card overflow-hidden group h-full min-h-[400px]">
              <ImagePlaceholder
                alt={works[0].imageAlt}
                aspectRatio="auto"
                className="absolute inset-0 w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="inline-block px-3 py-1 bg-white/15 backdrop-blur-md rounded-lg text-white text-xs font-medium tracking-wider mb-4 border border-white/15">
                  {works[0].category}
                </span>
                <h3 className="text-xl md:text-2xl font-medium text-white mb-2">
                  {works[0].title}
                </h3>
                <p className="text-white/75 text-sm">{works[0].spec}</p>
              </div>
            </div>
          </ScrollReveal>

          {works.slice(1).map((work, i) => (
            <ScrollReveal key={work.title} stagger={i + 1}>
              <div className="relative rounded-card overflow-hidden group aspect-square md:aspect-auto md:h-full min-h-[200px]">
                <ImagePlaceholder
                  alt={work.imageAlt}
                  aspectRatio="auto"
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <h3 className="text-lg font-medium text-white mb-1">
                    {work.title}
                  </h3>
                  <p className="text-white/65 text-xs">{work.spec}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
