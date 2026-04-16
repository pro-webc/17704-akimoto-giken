import ScrollReveal from "./ScrollReveal";

const companyInfo = [
  { label: "会社名", value: "株式会社 秋元技研" },
  { label: "設立", value: "1998年 4月" },
  {
    label: "所在地",
    value: "〒000-0000\n東京都千代田区丸の内1-2-3\n秋元ビル1F",
  },
  {
    label: "事業内容",
    value:
      "1. 防球ネット設備工事の設計・施工・保守\n2. スポーツ施設関連設備工事全般\n3. 特殊ワイヤーロープ・ネット資材の販売",
  },
  {
    label: "許可・登録",
    value:
      "東京都知事許可（般-00）第000000号\n鋼構造物工事業 / とび・土工工事業",
  },
];

export default function CompanySection() {
  return (
    <section id="company" className="bg-wash-gold py-[var(--space-section)]">
      <div className="max-w-[56rem] mx-auto px-6">
        <ScrollReveal className="mb-16 text-center">
          <h2 className="text-fluid-h2 font-medium text-navy">企業情報</h2>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bg-surface-elevated rounded-section p-8 md:p-16 shadow-soft border border-line">
            <dl>
              {companyInfo.map((item, i) => (
                <div
                  key={item.label}
                  className={`flex flex-col md:flex-row py-6 ${
                    i < companyInfo.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <dt className="w-full md:w-48 text-ink-muted font-medium text-sm mb-2 md:mb-0 shrink-0 whitespace-nowrap">
                    {item.label}
                  </dt>
                  <dd className="text-navy text-sm leading-loose whitespace-pre-line">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
