"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";

const navItems = [
  { label: "私たちの使命", href: "#mission" },
  { label: "サービス紹介", href: "#services" },
  { label: "選ばれる理由", href: "#reasons" },
  { label: "実績紹介", href: "#results" },
  { label: "ご利用の流れ", href: "#process" },
  { label: "代表挨拶", href: "#greeting" },
  { label: "会社情報", href: "#company" },
  { label: "お問い合わせ", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-20 pb-28 md:pb-12">
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Company info */}
          <div className="md:col-span-1">
            <div className="font-heading font-medium text-lg mb-6 whitespace-nowrap">
              <span className="whitespace-nowrap">有限会社 秋元技建</span>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin
                  className="w-4 h-4 mt-0.5 text-white/30 shrink-0"
                  strokeWidth={1.5}
                />
                <span>
                  〒334-0073
                  <br />
                  埼玉県川口市赤井2-1-15
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Phone
                  className="w-4 h-4 text-white/30 shrink-0"
                  strokeWidth={1.5}
                />
                <a
                  href="tel:080-1247-2205"
                  className="hover:text-gold transition-colors whitespace-nowrap"
                >
                  080-1247-2205
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Mail
                  className="w-4 h-4 text-white/30 shrink-0"
                  strokeWidth={1.5}
                />
                <a
                  href="mailto:ken.akimotogiken@gmail.com"
                  className="hover:text-gold transition-colors break-all"
                >
                  ken.akimotogiken@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/60">
                <Clock
                  className="w-4 h-4 text-white/30 shrink-0"
                  strokeWidth={1.5}
                />
                <span className="whitespace-nowrap">8:00〜18:00</span>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-1">
            <h4 className="text-white/30 text-xs font-medium tracking-wider mb-6">
              サイトメニュー
            </h4>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/60 hover:text-gold transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA + Privacy */}
          <div className="md:col-span-1">
            <h4 className="text-white/30 text-xs font-medium tracking-wider mb-6">
              お問い合わせ
            </h4>
            <a
              href="#contact"
              className="inline-block bg-gold text-navy px-6 py-2.5 rounded-btn text-sm font-medium hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 active:scale-[0.98] whitespace-nowrap mb-6"
            >
              無料見積もりを依頼する
            </a>
            <a
              href="tel:080-1247-2205"
              className="flex items-center gap-2 text-white/60 text-sm hover:text-gold transition-colors mb-8"
            >
              <Phone className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span className="whitespace-nowrap">080-1247-2205</span>
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <button
            type="button"
            className="text-xs text-white/30 hover:text-white transition-colors cursor-pointer"
            onClick={() =>
              typeof window !== "undefined" &&
              window.dispatchEvent(new Event("open-privacy-modal"))
            }
          >
            プライバシーポリシー
          </button>
          <p className="text-xs text-white/30">
            &copy; 2026{" "}
            <span className="whitespace-nowrap">有限会社 秋元技建</span> All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
