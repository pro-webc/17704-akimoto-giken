import { AlertTriangle } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const risks = [
  "グラウンドや練習場から飛び出したボールが通行人に当たり、重大な怪我につながるケースがあります。",
  "道路に飛び出したボールが車両事故を誘発し、損害賠償に発展する事例も報告されています。",
  "近隣住宅への飛び込みが繰り返されれば、施設への苦情やトラブルが深刻化し、運営そのものに支障をきたします。",
  "こうしたリスクは、適切な防球ネットの設置によって大きく減らすことができます。",
];

export default function MissionSection() {
  return (
    <section id="mission" className="py-[var(--space-section)]">
      <div className="max-w-[56rem] mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-fluid-h1 font-heading font-medium text-navy mb-8">
            安全を、当たり前にする仕事。
          </h2>
          <p className="text-ink/70 text-fluid-body leading-loose max-w-3xl mb-16">
            防球ネットは決して目立つ存在ではありません。しかし、そこにあることで多くの安全と安心が守られています。私たちは「事故を未然に防ぎ、安心できる環境をつくる」ことを使命とし、一つひとつの現場に真摯に向き合っています。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-12">
            <ScrollReveal>
              <div className="bg-surface-subtle rounded-card border border-line p-6 md:p-8">
                <h3 className="text-fluid-h3 font-heading font-medium text-navy mb-6">
                  ボール1つが引き起こすリスク
                </h3>
                <ul className="space-y-4">
                  {risks.map((risk, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <AlertTriangle
                        className="w-5 h-5 text-amber-600 shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span className="text-ink/70 text-fluid-body leading-relaxed">
                        {risk}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <h3 className="text-fluid-h3 font-heading font-medium text-navy mb-4">
                私たちが施工にこだわる理由
              </h3>
              <p className="text-ink/70 text-fluid-body leading-loose">
                防球ネットの施工は「ボールが出なければいい」で終わる仕事ではありません。ネットの張り具合、支柱の高さ、設置位置——現場ごとに最適な仕様は異なります。私たちは見栄え・耐久性・安全性のすべてにこだわり、長く安心して使える品質を追求しています。学校やスポーツ施設、公共施設など、人が集まる場所の安全を支えること。目立たないけれど確実に安全を守る——それが秋元技建の仕事です。
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal className="lg:sticky lg:top-24">
            <div className="rounded-card overflow-hidden max-h-[280px] lg:max-h-none">
              <ImagePlaceholder
                alt="防球ネットが設置された学校グラウンドの全景"
                aspectRatio="3/4"
                className="w-full"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
