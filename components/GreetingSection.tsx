import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

export default function GreetingSection() {
  return (
    <section id="greeting" className="py-[var(--space-section)]">
      <div className="max-w-[56rem] mx-auto px-6">
        <ScrollReveal className="mb-12">
          <h2 className="text-fluid-h2 font-heading font-medium text-navy">
            代表挨拶
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-start">
          <ScrollReveal className="md:col-span-2">
            <div className="rounded-card overflow-hidden max-h-[280px] md:max-h-none">
              <ImagePlaceholder
                alt="施工現場を背景に立つ秋元健氏のポートレート"
                aspectRatio="3/4"
                className="w-full"
              />
            </div>
            <div className="mt-4 text-center md:text-left">
              <p className="text-fluid-h3 font-heading font-medium text-navy">
                <span className="whitespace-nowrap">秋元 健</span>
              </p>
              <p className="text-ink-muted text-fluid-caption">
                <span className="whitespace-nowrap">有限会社 秋元技建</span>{" "}
                代表取締役
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal className="md:col-span-3">
            <div className="space-y-6 text-ink/70 text-fluid-body leading-loose">
              <p>
                <span className="whitespace-nowrap">有限会社 秋元技建</span>
                の代表を務めております、秋元健です。
              </p>
              <p>
                私は従業員として約<span className="whitespace-nowrap">5年間</span>、防球ネットの施工現場で経験を積んだ後、先代から会社を引き継ぎました。代表就任から<span className="whitespace-nowrap">5年</span>、業界歴は約<span className="whitespace-nowrap">10年</span>になります。
              </p>
              <p>
                先代の時代は支柱の建柱工事が中心でしたが、「お客様の手間を減らし、一社で全工程を完結させたい」という思いから、自ら営業先を開拓し、ネット張りまで含めた一式施工の体制を築き上げてきました。現在は防球ネット施工の総合企業として、全国のお客様にサービスを提供しています。
              </p>
              <p>
                私たちが大切にしているのは、現場主義です。図面だけではわからない風向きや周辺環境、施設の使われ方——現場に足を運び、自分の目で見て、お客様と直接話をして、最適な施工を考える。この姿勢はこれからも変わりません。
              </p>
              <p>
                防球ネットは、目立たない存在です。しかし、そこにあることで事故が防がれ、安心してスポーツを楽しめる環境が守られています。見えないところで人の安心を支える——この仕事に誇りを持ち、一つひとつの現場に責任を持って取り組んでまいります。
              </p>
              <p>
                まずはお気軽にご相談ください。現場を見た上で、最適なご提案をさせていただきます。
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
