import ImagePlaceholder from "./ImagePlaceholder";
import ScrollReveal from "./ScrollReveal";

export default function BeforeAfterSection() {
  return (
    <section className="py-[var(--space-section)]">
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12">
        <ScrollReveal className="mb-16">
          <h2 className="text-fluid-h2 font-medium text-navy">
            施工ビフォーアフター
          </h2>
          <p className="text-ink/60 mt-6 max-w-2xl text-fluid-body leading-loose">
            老朽化したネットの張替えから全面リニューアルまで。
            既存の支柱を活かした部分張替えにも柔軟に対応いたします。
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 bg-surface-subtle p-4 md:p-8 rounded-section">
            <div className="relative rounded-card overflow-hidden">
              <div className="absolute top-4 left-4 bg-surface-elevated/90 backdrop-blur-sm text-navy px-4 py-1.5 rounded-lg text-sm font-medium z-10 shadow-sm">
                施工前
              </div>
              <ImagePlaceholder
                alt="老朽化した防球ネット施工前の状態"
                aspectRatio="4/3"
                className="w-full"
              />
            </div>

            <div className="relative rounded-card overflow-hidden shadow-soft">
              <div className="absolute top-4 left-4 bg-gold text-white px-4 py-1.5 rounded-lg text-sm font-medium z-10 shadow-sm">
                施工後
              </div>
              <ImagePlaceholder
                alt="新しく張替えられた防球ネット施工後の状態"
                aspectRatio="4/3"
                className="w-full"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
