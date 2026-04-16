import { Phone, Mail } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-surface-subtle py-[var(--space-section-lg)]"
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="text-fluid-h2 font-medium text-navy mb-6">
            ネットに関するご相談
          </h2>
          <p className="text-ink/60 text-fluid-body leading-loose mb-12">
            新規設置から老朽化に伴う改修、他社施工ネットのメンテナンスまで。
            <br className="hidden md:block" />
            図面がない場合でも、現地調査から最適なプランをご提案いたします。
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="tel:0300000000"
              className="flex flex-col items-center justify-center p-6 bg-surface-elevated rounded-card shadow-soft border border-line hover:border-gold transition-colors group"
            >
              <Phone
                className="w-7 h-7 text-ink-subtle group-hover:text-gold transition-colors mb-3"
                strokeWidth={1.5}
              />
              <span className="text-sm text-ink-muted mb-1">
                お電話でのご相談
              </span>
              <span className="text-xl font-heading font-medium tracking-wider text-navy whitespace-nowrap">
                03-0000-0000
              </span>
            </a>
            <a
              href="#"
              className="flex items-center justify-center gap-3 bg-gold text-navy px-10 py-6 rounded-card text-fluid-body font-medium shadow-soft hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
            >
              <Mail className="w-5 h-5" strokeWidth={1.5} />
              <span className="whitespace-nowrap">お問い合わせフォーム</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
