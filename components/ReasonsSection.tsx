import {
  Cog,
  ShieldCheck,
  Gauge,
  Users,
  Lightbulb,
  BadgeJapaneseYen,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    icon: Cog,
    title: "一式施工対応",
    text: "穴掘り・基礎工事・支柱設置・ネット張り・メンテナンスまで、全工程を一社で完結します。通常は支柱の建柱業者とネット張り業者が分かれるため、発注者は複数業者への手配・スケジュール調整・現場管理が必要になります。秋元技建なら窓口は一つ。工期短縮とコスト削減を同時に実現できます。",
  },
  {
    icon: ShieldCheck,
    title: "丁寧な施工・統一品質",
    text: "ネットの揃え方・張り具合・見栄えまで、チーム全体で統一した施工基準を設けています。図面に記載のない細部についても事前にお客様とすり合わせてから着手するため、仕上がりに「思っていたのと違う」が起きません。",
  },
  {
    icon: Gauge,
    title: "スピーディーな対応",
    text: "30代中心の少数精鋭チームならではのフットワークの軽さが強みです。お問い合わせから現場調査・見積もり提出・施工着手まで、スピード感を持って対応します。急ぎの補修やネット破損にも迅速にお応えします。",
  },
  {
    icon: Users,
    title: "若さと経験の融合チーム",
    text: "30代のスタッフ2名と65歳前後のベテランスタッフ1名の3名体制。若手の機動力・体力と、長年の現場経験に裏打ちされた知見が融合したバランスのよいチームです。全員が支柱設置からネット張りまで一貫対応できる多能工です。",
  },
  {
    icon: Lightbulb,
    title: "現場ごとの施工提案力",
    text: "図面通りに施工するだけでなく、現場の状況・用途・周辺環境に合わせた最適な施工方法をご提案します。支柱の高さ・ネットの強度・設置位置など、現場ごとに異なる条件を見極め、最適解を導き出します。他社がやらない細かな配慮まで対応するのが秋元技建の流儀です。",
  },
  {
    icon: BadgeJapaneseYen,
    title: "見積もり無料",
    text: "初回の現場調査・お見積もりは無料です。「まずは話を聞きたい」「費用感だけ知りたい」という段階でもお気軽にお問い合わせください。現場を見た上で、最適なプランと費用をご提案します。",
  },
];

export default function ReasonsSection() {
  return (
    <section id="reasons" className="bg-wash-gold py-[var(--space-section)]">
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12">
        <ScrollReveal className="mb-6">
          <h2 className="text-fluid-h2 font-heading font-medium text-navy">
            秋元技建が選ばれる理由
          </h2>
        </ScrollReveal>
        <ScrollReveal className="mb-16 md:mb-20">
          <p className="text-ink/60 text-fluid-body leading-loose max-w-3xl">
            防球ネット施工において、支柱の建柱からネット張りまでを一社で完結できる会社は業界でも非常に限られています。一式施工体制を軸に、品質・対応力・提案力で選ばれ続けている6つの理由をご紹介します。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <ScrollReveal key={reason.title} stagger={i + 1}>
              <article className="bg-surface-elevated rounded-card border border-line shadow-soft p-6 h-full flex flex-col hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center mb-5 shrink-0">
                  <reason.icon
                    className="w-5 h-5 text-gold"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg font-medium text-navy mb-3">
                  {reason.title}
                </h3>
                <p className="text-ink/70 text-fluid-caption leading-loose">
                  {reason.text}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
