import {
  Wrench,
  Shovel,
  Landmark,
  Cable,
  ArrowUpFromLine,
  Settings,
  School,
  CircleDot,
  Flag,
  Dribbble,
  TreePine,
  Building2,
  Warehouse,
  ParkingSquare,
  DoorOpen,
  Ruler,
  Trees,
  Leaf,
  Flower2,
  Axe,
  Sprout,
  ArrowRight,
} from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

const processSteps = [
  {
    icon: Wrench,
    num: "01",
    title: "現場調査・打ち合わせ",
    desc: "現場環境・用途・ご要望を確認し、最適な施工プランを設計します。",
  },
  {
    icon: Shovel,
    num: "02",
    title: "穴掘り・基礎工事",
    desc: "穴掘建柱車を使用し、支柱を建てるための穴掘りと基礎工事を行います。",
  },
  {
    icon: Landmark,
    num: "03",
    title: "支柱（コン柱）設置",
    desc: "コンクリート柱を正確な位置・角度で建柱。高さ・間隔は現場に合わせて調整します。",
  },
  {
    icon: Cable,
    num: "04",
    title: "ネット張り",
    desc: "防球ネットを支柱間に張設。張り具合・揃え方まで統一基準で仕上げます。",
  },
  {
    icon: ArrowUpFromLine,
    num: "05",
    title: "高所作業対応",
    desc: "高さ10m以上の施工にも安全対策を徹底した上で対応します。",
  },
  {
    icon: Settings,
    num: "06",
    title: "補修・メンテナンス",
    desc: "経年劣化や破損によるネットの張替え・補修にも継続対応します。",
  },
];

const facilities = [
  { icon: School, label: "学校（小学校・中学校・高校・大学）" },
  { icon: CircleDot, label: "野球場・ソフトボール場" },
  { icon: Flag, label: "ゴルフ練習場" },
  { icon: Dribbble, label: "サッカー場・フットサル場" },
  { icon: CircleDot, label: "テニスコート" },
  { icon: TreePine, label: "公園・運動公園" },
  { icon: Building2, label: "企業・工場・倉庫の敷地" },
  { icon: Landmark, label: "公共施設・自治体管理施設" },
];

const exteriorItems = [
  { icon: Ruler, label: "フェンス・柵の設置・交換" },
  { icon: Warehouse, label: "ブロック塀施工・修繕" },
  { icon: ParkingSquare, label: "土間コンクリート打設" },
  { icon: ParkingSquare, label: "駐車場・通路整備" },
  { icon: DoorOpen, label: "門扉・ゲート設置" },
  { icon: Ruler, label: "境界工事" },
];

const landscapeItems = [
  { icon: Trees, label: "高木・中木・低木の植栽" },
  { icon: Leaf, label: "芝張り・芝生整備" },
  { icon: TreePine, label: "生垣設置・刈り込み" },
  { icon: Flower2, label: "花壇造成" },
  { icon: Axe, label: "伐採・剪定" },
  { icon: Sprout, label: "除草・防草シート施工" },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-wash-navy py-[var(--space-section)]"
    >
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12">
        <ScrollReveal className="mb-6">
          <h2 className="text-fluid-h2 font-heading font-medium text-navy">
            サービス紹介
          </h2>
        </ScrollReveal>
        <ScrollReveal className="mb-16 md:mb-20">
          <p className="text-ink/60 text-fluid-body leading-loose max-w-3xl">
            秋元技建は防球ネット施工を中心に、外構工事・植栽工事まで対応しています。現場の安全対策から施設の環境整備まで、一社でトータルに対応できる体制を整えています。
          </p>
        </ScrollReveal>

        {/* Service 1: 防球ネット施工 */}
        <ScrollReveal className="mb-20">
          <div className="bg-surface-elevated rounded-card border border-line shadow-soft overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-64 lg:h-auto overflow-hidden">
                <ImagePlaceholder
                  alt="穴掘建柱車でコン柱を建柱している施工中の写真"
                  aspectRatio="auto"
                  className="w-full h-full"
                />
              </div>
              <div className="p-8 lg:p-10">
                <h3 className="text-fluid-h3 font-heading font-medium text-navy mb-2">
                  防球ネット施工
                </h3>
                <p className="text-gold text-fluid-caption font-medium mb-6">
                  支柱の建柱からネット張りまで、全工程を一社で完結。
                </p>
                <p className="text-ink/70 text-fluid-body leading-loose mb-8">
                  学校・野球場・ゴルフ練習場・サッカー場・テニスコート・公園・企業敷地・公共施設など、あらゆる施設の防球ネット工事に対応しています。穴掘り・基礎工事から支柱（コン柱）の設置、ネット張り、高所作業、補修・メンテナンスまで全工程を一貫施工。通常は支柱業者とネット業者が分かれる作業を一社で完結できるため、複数業者への発注・調整の手間がなく、工期短縮とコスト削減を実現します。新設・張替え・補修のすべてに対応し、現場ごとの状況や用途に合わせた最適な施工方法をご提案します。
                </p>

                <div className="mb-6">
                  <p className="text-ink-muted text-fluid-caption font-medium mb-2">
                    料金
                  </p>
                  <p className="text-ink/70 text-sm">
                    現場条件により個別見積もり／見積もり無料
                  </p>
                </div>
                <div>
                  <p className="text-ink-muted text-fluid-caption font-medium mb-2">
                    対応エリア
                  </p>
                  <p className="text-ink/70 text-sm">
                    全国対応（埼玉県川口市拠点、関東を中心に全国出張施工可能）
                  </p>
                </div>
              </div>
            </div>

            {/* 対応施設一覧 */}
            <div className="border-t border-line px-8 lg:px-10 py-8">
              <h4 className="text-sm font-medium text-navy mb-4">対応施設一覧</h4>
              <div className="flex flex-wrap gap-2">
                {facilities.map((f) => (
                  <span
                    key={f.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-wash-navy rounded-full text-xs text-navy/80"
                  >
                    <f.icon className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span className="whitespace-nowrap">{f.label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* 施工工程 */}
            <div className="border-t border-line px-8 lg:px-10 py-8">
              <h4 className="text-sm font-medium text-navy mb-6">施工工程</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {processSteps.map((step) => (
                  <div
                    key={step.num}
                    className="flex items-start gap-3 p-4 bg-wash-navy rounded-lg"
                  >
                    <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center shrink-0">
                      <step.icon
                        className="w-4 h-4 text-navy"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <p className="text-xs text-ink-subtle mb-0.5">
                        STEP {step.num}
                      </p>
                      <p className="text-sm font-medium text-navy mb-1 whitespace-nowrap">
                        {step.title}
                      </p>
                      <p className="text-xs text-ink/60 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Services 2 & 3: 外構工事 + 植栽工事 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <ScrollReveal stagger={1}>
            <article className="bg-surface-elevated rounded-card border border-line shadow-soft overflow-hidden flex flex-col h-full group hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
              <div className="h-52 overflow-hidden">
                <ImagePlaceholder
                  alt="フェンスが整然と設置された施設外周の写真"
                  aspectRatio="auto"
                  className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-fluid-h3 font-heading font-medium text-navy mb-2">
                  外構工事
                </h3>
                <p className="text-gold text-fluid-caption font-medium mb-4">
                  建柱・基礎技術を活かした外構工事全般。
                </p>
                <p className="text-ink/70 text-fluid-caption leading-loose mb-6">
                  防球ネット施工で培った建柱・基礎工事の技術を活かし、外構工事全般に対応しています。ネット工事と外構工事をまとめて一社に依頼することで、統一感のある仕上がりと工期短縮・コスト効率の向上が可能です。フェンス設置からブロック塀の修繕、土間コンクリート打設まで、施設の敷地環境を総合的に整備します。
                </p>
                <div className="mt-auto">
                  <h4 className="text-xs font-medium text-navy mb-3">
                    主な施工内容
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {exteriorItems.map((item) => (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-wash-navy rounded-full text-xs text-navy/80"
                      >
                        <item.icon
                          className="w-3 h-3"
                          strokeWidth={1.5}
                        />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </span>
                    ))}
                  </div>
                  <p className="text-ink/60 text-xs mt-4">
                    料金：個別見積もり／見積もり無料
                  </p>
                </div>
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal stagger={2}>
            <article className="bg-surface-elevated rounded-card border border-line shadow-soft overflow-hidden flex flex-col h-full group hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
              <div className="h-52 overflow-hidden">
                <ImagePlaceholder
                  alt="施設の敷地に植栽された高木・低木が並ぶ写真"
                  aspectRatio="auto"
                  className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-fluid-h3 font-heading font-medium text-navy mb-2">
                  植栽工事
                </h3>
                <p className="text-gold text-fluid-caption font-medium mb-4">
                  安全対策と景観の両立。施設の緑化をトータルサポート。
                </p>
                <p className="text-ink/70 text-fluid-caption leading-loose mb-6">
                  防球ネット・外構工事と合わせて、施設の緑化に関わる植栽工事にも対応しています。安全対策にとどまらず、利用者にとって心地よい環境をつくるため、機能性と景観の両立を目指した施工を行います。公共施設での施工に慣れた安全配慮のもと、高木の植栽から芝張り、除草作業まで幅広く対応します。
                </p>
                <div className="mt-auto">
                  <h4 className="text-xs font-medium text-navy mb-3">
                    主な施工内容
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {landscapeItems.map((item) => (
                      <span
                        key={item.label}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-wash-navy rounded-full text-xs text-navy/80"
                      >
                        <item.icon
                          className="w-3 h-3"
                          strokeWidth={1.5}
                        />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </span>
                    ))}
                  </div>
                  <p className="text-ink/60 text-xs mt-4">
                    料金：個別見積もり／見積もり無料
                  </p>
                </div>
              </div>
            </article>
          </ScrollReveal>
        </div>

        <ScrollReveal className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-gold text-navy px-8 py-3.5 rounded-btn text-fluid-body font-medium hover:-translate-y-1 hover:shadow-lg transition-all duration-300 active:scale-[0.98] group whitespace-nowrap"
          >
            <span>まずは無料見積もりから</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
