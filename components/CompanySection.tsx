"use client";

import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const companyInfo = [
  { label: "会社名", value: "有限会社 秋元技建" },
  { label: "代表者", value: "代表取締役 秋元 健" },
  { label: "所在地", value: "〒334-0073 埼玉県川口市赤井2-1-15" },
  { label: "設立", value: "1992年3月3日" },
  { label: "資本金", value: "300万円" },
  { label: "従業員数", value: "3名" },
  { label: "事業内容", value: "防球ネット施工、外構工事、植栽工事" },
  { label: "営業時間", value: "8:00〜18:00" },
  { label: "対応エリア", value: "全国" },
  { label: "電話番号", value: "080-1247-2205" },
  { label: "メール", value: "ken.akimotogiken@gmail.com" },
];

const members = [
  {
    name: "秋元 健",
    role: "代表取締役",
    desc: "従業員として約5年の現場経験を積んだ後、先代から会社を継承。代表就任5年目。支柱建柱中心の事業から一式施工体制を確立し、防球ネット施工の総合企業へと成長させた。現場に自ら足を運び、品質とお客様対応の両方に妥協しない姿勢を貫く。",
    imageAlt: "代表取締役 秋元健のポートレート",
  },
  {
    name: "スタッフA",
    role: "施工スタッフ",
    desc: "30代。入社以来、防球ネット施工の全工程を経験し、現場の即戦力として活躍。穴掘建柱車の操作から高所でのネット張りまで幅広く対応する。丁寧で正確な作業に定評があり、お客様からの信頼も厚い。",
    imageAlt: "高所作業中の30代男性スタッフ",
  },
  {
    name: "スタッフB",
    role: "施工スタッフ",
    desc: "65歳前後のベテラン。長年の建柱工事の経験を持ち、支柱の設置精度や現場での安全管理に卓越した知見を持つ。若手スタッフへの技術指導も担い、チーム全体の施工品質を底上げしている。",
    imageAlt: "支柱の状態を確認するベテランスタッフ",
  },
];

export default function CompanySection() {
  return (
    <section id="company" className="bg-wash-gold py-[var(--space-section)]">
      <div className="max-w-[56rem] mx-auto px-6">
        <ScrollReveal className="mb-6">
          <h2 className="text-fluid-h2 font-heading font-medium text-navy">
            会社情報
          </h2>
        </ScrollReveal>
        <ScrollReveal className="mb-16">
          <p className="text-ink/60 text-fluid-body leading-loose max-w-3xl">
            <span className="whitespace-nowrap">有限会社 秋元技建</span>
            の会社概要とチーム紹介です。埼玉県川口市を拠点に、少数精鋭の<span className="whitespace-nowrap">3名体制</span>で全国の防球ネット施工に対応しています。
          </p>
        </ScrollReveal>

        {/* 会社概要テーブル */}
        <ScrollReveal className="mb-16">
          <div className="bg-surface-elevated rounded-card border border-line shadow-soft overflow-hidden">
            <dl>
              {companyInfo.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex flex-col sm:flex-row ${
                    i < companyInfo.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <dt className="w-full sm:w-40 bg-surface-subtle px-6 py-4 text-ink-muted font-medium text-sm shrink-0 whitespace-nowrap">
                    {item.label}
                  </dt>
                  <dd className="px-6 py-4 text-navy text-sm leading-relaxed">
                    {item.label === "メール" ? (
                      <a
                        href={`mailto:${item.value}`}
                        className="text-navy hover:text-gold transition-colors underline underline-offset-2"
                      >
                        {item.value}
                      </a>
                    ) : item.label === "電話番号" ? (
                      <a
                        href={`tel:${item.value}`}
                        className="text-navy hover:text-gold transition-colors underline underline-offset-2 whitespace-nowrap"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </ScrollReveal>

        {/* メンバー紹介 */}
        <ScrollReveal className="mb-16">
          <h3 className="text-fluid-h3 font-heading font-medium text-navy mb-4">
            メンバー紹介
          </h3>
          <p className="text-ink/60 text-fluid-caption leading-loose mb-8">
            秋元技建は代表を含む<span className="whitespace-nowrap">3名</span>の少数精鋭チームです。<span className="whitespace-nowrap">30代スタッフ2名</span>とベテランスタッフ<span className="whitespace-nowrap">1名</span>が在籍し、若手の機動力・体力とベテランの長年の経験を掛け合わせたバランスのよい構成が特長です。全員が支柱設置からネット張りまで全工程に対応できる多能工として、現場ごとに柔軟に役割を分担しています。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {members.map((member, i) => (
              <ScrollReveal key={member.name} stagger={i + 1}>
                <div className="bg-surface-elevated rounded-card border border-line shadow-soft overflow-hidden text-center">
                  <div className="h-[240px] md:aspect-square md:h-auto overflow-hidden">
                    <ImagePlaceholder
                      alt={member.imageAlt}
                      aspectRatio="1/1"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-medium text-navy text-base mb-0.5">
                      {member.name}
                    </p>
                    <p className="text-ink-subtle text-xs mb-3">
                      {member.role}
                    </p>
                    <p className="text-ink/70 text-xs leading-relaxed text-left">
                      {member.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>

        {/* Google Map */}
        <ScrollReveal className="mb-8">
          <div className="rounded-card overflow-hidden border border-line shadow-soft">
            <iframe
              src="https://maps.google.com/maps?q=%E3%80%92334-0073+%E5%9F%BC%E7%8E%89%E7%9C%8C%E5%B7%9D%E5%8F%A3%E5%B8%82%E8%B5%A4%E4%BA%952-1-15&t=&z=16&ie=UTF8&iwloc=B&output=embed"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="有限会社 秋元技建 所在地"
              className="w-full h-[200px] md:h-[300px]"
            />
          </div>
        </ScrollReveal>

        {/* プライバシーポリシーリンク */}
        <ScrollReveal>
          <div className="text-center">
            <button
              type="button"
              className="text-ink-subtle text-xs underline underline-offset-2 hover:text-navy transition-colors"
              onClick={() =>
                typeof window !== "undefined" &&
                window.dispatchEvent(new Event("open-privacy-modal"))
              }
            >
              プライバシーポリシー
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
