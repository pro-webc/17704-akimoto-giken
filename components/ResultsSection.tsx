"use client";

import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const stats = [
  { value: "150", unit: "件", label: "年間施工件数" },
  { value: "1992", unit: "年〜", label: "設立（30年超の実績）" },
  { value: "全国", unit: "", label: "対応エリア" },
];

const cases = [
  {
    title: "公立中学校グラウンド 防球ネット新設工事",
    category: "学校・教育施設",
    challenge:
      "グラウンドから隣接する住宅地へのボール飛び出しが頻発し、近隣住民からの苦情が相次いでいた。通行人への安全リスクも懸念されていた。",
    work: "高さ12m・延長約120mの防球ネットを新設。穴掘建柱車によるコン柱の建柱から、ネット張り、仕上げまで全工程を一貫施工。支柱の高さと設置位置は現場の風向き・ボールの飛距離を考慮して決定。",
    result:
      "施工後、ボールの飛び出しゼロを達成。近隣からの苦情も解消され、安心してグラウンドを使用できる環境が整った。",
    beforeAlt: "ネットのない広いグラウンドと隣接住宅",
    afterAlt: "高い防球ネットが張られたグラウンド全景",
  },
  {
    title: "ゴルフ練習場 防球ネット張替え工事",
    category: "スポーツ施設",
    challenge:
      "開業から20年以上が経過し、防球ネットの経年劣化が進行。ネットの破れや弛みが多数発生し、ボールの飛び出しリスクが高まっていた。",
    work: "既存支柱の状態を点検し、活用可能と判断。ネットのみ全面張替えを実施。支柱再利用によりコストを大幅に抑制。施工期間は約2週間で、営業への影響を最小限に抑えた。",
    result:
      "張替え後のネットは強度・見栄えともに大幅改善。施設利用者からも「きれいになった」と好評。",
    beforeAlt: "破れや弛みが目立つ古い防球ネット",
    afterAlt: "新品のネットがピンと張られたゴルフ練習場",
  },
  {
    title: "公園 バックネット補修工事",
    category: "公共施設",
    challenge:
      "市営公園内の野球場バックネットが経年劣化により破損。利用者の安全確保と景観改善が求められていた。",
    work: "バックネットの全面張替えを実施。既存の支柱・フレームに合わせてネットを加工し、ぴったりと張設。張り具合・揃え方も統一基準で仕上げた。",
    result:
      "安全性と見栄えが大幅に向上。自治体担当者から「丁寧な仕事で、利用者からも好評です」とのフィードバック。",
    beforeAlt: "破損したバックネットの全体像",
    afterAlt: "張替え後のきれいなバックネット",
  },
];

const testimonials = [
  {
    attr: "公立中学校 施設管理担当者",
    text: "支柱の建柱からネット張りまで一社で完結してくれたので、業者の手配や調整の手間がなく助かりました。仕上がりもきれいで、ネットの揃え方が均一で見栄えが良いです。施工後は近隣からの苦情がなくなり、安心してグラウンドを使えるようになりました。",
  },
  {
    attr: "ゴルフ練習場 オーナー",
    text: "問い合わせから現場調査・見積もりまでの対応がとにかく早く、施工も予定通り2週間で完了しました。既存の支柱を活かしたコスト提案もありがたかったです。スタッフの方々の対応も丁寧で、営業中の安全配慮も徹底されていました。",
  },
  {
    attr: "自治体 公園管理課 担当者",
    text: "急ぎの補修依頼にも迅速に対応していただきました。施工中も利用者への配慮が行き届いており、公共施設の工事に慣れている安心感がありました。仕上がりも丁寧で、予算内に収めていただいた点も評価しています。",
  },
  {
    attr: "企業 総務部 施設管理担当",
    text: "工場敷地内のネット設置で、基礎工事からネット張りまで全部お任せできたのが一番の利点でした。現場の状況に合わせて支柱の高さや位置を提案してくれたので、こちらの要望以上の仕上がりになりました。",
  },
];

export default function ResultsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const prev = () =>
    setCurrentTestimonial((c) =>
      c === 0 ? testimonials.length - 1 : c - 1
    );
  const next = () =>
    setCurrentTestimonial((c) =>
      c === testimonials.length - 1 ? 0 : c + 1
    );

  return (
    <section id="results" className="py-[var(--space-section)]">
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12">
        <ScrollReveal className="mb-6">
          <h2 className="text-fluid-h2 font-heading font-medium text-navy">
            実績紹介
          </h2>
        </ScrollReveal>
        <ScrollReveal className="mb-16">
          <p className="text-ink/60 text-fluid-body leading-loose max-w-3xl">
            秋元技建は設立から<span className="whitespace-nowrap">30年以上</span>にわたり、学校・スポーツ施設・公共施設を中心に年間<span className="whitespace-nowrap">150件</span>の防球ネット施工を手がけています。全国各地で積み重ねてきた施工実績の一部をご紹介します。
          </p>
        </ScrollReveal>

        {/* 実績数値 — editorial hierarchy (hero stat + secondary) */}
        <ScrollReveal className="mb-20">
          <div className="text-center mb-10">
            <span className="block font-heading text-7xl md:text-8xl font-medium text-navy tracking-tight">
              {stats[0].value}
              <span className="text-gold text-2xl md:text-3xl ml-1">
                {stats[0].unit}
              </span>
            </span>
            <span className="text-ink-muted text-fluid-body mt-2 block">
              {stats[0].label}
            </span>
          </div>
          <div className="flex justify-center gap-12 md:gap-16">
            {stats.slice(1).map((stat, i) => (
              <div key={i} className="text-center">
                <span className="block font-heading text-3xl md:text-4xl font-medium text-navy tracking-tight">
                  {stat.value}
                  {stat.unit && (
                    <span className="text-gold text-sm md:text-base ml-0.5">
                      {stat.unit}
                    </span>
                  )}
                </span>
                <span className="text-ink-muted text-fluid-caption mt-1 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* 施工事例 */}
        <div className="space-y-12 mb-20">
          {cases.map((c, i) => (
            <ScrollReveal key={c.title}>
              <article className="bg-surface-elevated rounded-card border border-line shadow-soft overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  <div className="grid grid-cols-2 gap-0 min-h-[200px]">
                    <div className="relative">
                      <div className="absolute top-3 left-3 bg-surface-elevated/90 backdrop-blur-sm text-navy px-3 py-1 rounded-lg text-xs font-medium z-10 shadow-sm">
                        施工前
                      </div>
                      <ImagePlaceholder
                        alt={c.beforeAlt}
                        aspectRatio="auto"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute top-3 left-3 bg-gold text-navy px-3 py-1 rounded-lg text-xs font-medium z-10 shadow-sm">
                        施工後
                      </div>
                      <ImagePlaceholder
                        alt={c.afterAlt}
                        aspectRatio="auto"
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                  <div className="p-6 md:p-8">
                    <span className="inline-block px-3 py-1 bg-wash-navy rounded-full text-xs text-navy/80 font-medium mb-3">
                      {c.category}
                    </span>
                    <h3 className="text-lg font-medium text-navy mb-4">
                      {c.title}
                    </h3>
                    <dl className="space-y-3 text-sm">
                      <div>
                        <dt className="text-ink-muted font-medium mb-0.5">
                          課題
                        </dt>
                        <dd className="text-ink/70 leading-relaxed">
                          {c.challenge}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-muted font-medium mb-0.5">
                          施工内容
                        </dt>
                        <dd className="text-ink/70 leading-relaxed">
                          {c.work}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-muted font-medium mb-0.5">
                          成果
                        </dt>
                        <dd className="text-ink/70 leading-relaxed">
                          {c.result}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* お客様の声 */}
        <ScrollReveal>
          <h3 className="text-fluid-h3 font-heading font-medium text-navy mb-8 text-center">
            お客様の声
          </h3>
          <div className="relative max-w-3xl mx-auto">
            <div className="bg-surface-elevated rounded-card border border-line shadow-soft p-8 md:p-10">
              <Quote
                className="w-8 h-8 text-gold/40 mb-4"
                strokeWidth={1.5}
              />
              <p className="text-ink/80 text-fluid-body leading-loose mb-6">
                {testimonials[currentTestimonial].text}
              </p>
              <p className="text-ink-subtle text-fluid-caption">
                {testimonials[currentTestimonial].attr}
              </p>
            </div>

            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-line bg-surface-elevated flex items-center justify-center text-navy hover:bg-wash-navy transition-colors"
                aria-label="前の声"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === currentTestimonial
                        ? "bg-gold"
                        : "bg-line-strong"
                    }`}
                    aria-label={`声 ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-line bg-surface-elevated flex items-center justify-center text-navy hover:bg-wash-navy transition-colors"
                aria-label="次の声"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
