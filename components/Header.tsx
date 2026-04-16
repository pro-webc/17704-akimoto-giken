"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "特徴", href: "#value" },
  { label: "事業内容", href: "#services" },
  { label: "施工実績", href: "#works" },
  { label: "企業情報", href: "#company" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:text-navy focus:px-4 focus:py-2 focus:rounded-btn focus:text-sm focus:font-medium"
      >
        本文へスキップ
      </a>

      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-surface/90 backdrop-blur-lg shadow-sm border-b border-line py-3"
            : "bg-transparent border-b border-transparent py-5"
        }`}
      >
        <div className="max-w-[80rem] mx-auto px-6 md:px-12 flex justify-between items-center">
          <a
            href="#"
            className={`font-heading font-medium tracking-[0.12em] text-lg z-50 transition-colors duration-300 whitespace-nowrap ${
              scrolled || menuOpen ? "text-navy" : "text-white"
            }`}
          >
            秋元技研
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wider whitespace-nowrap transition-colors duration-300 hover:text-gold ${
                  scrolled ? "text-navy" : "text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-gold text-navy px-7 py-2.5 rounded-btn text-sm font-medium whitespace-nowrap hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
            >
              お問い合わせ
            </a>
          </nav>

          <button
            className={`lg:hidden z-50 p-2 transition-colors ${
              scrolled || menuOpen ? "text-navy" : "text-white"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        <div
          className={`fixed inset-0 bg-surface z-40 flex flex-col items-center justify-center gap-8 transition-all duration-500 lg:hidden ${
            menuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-navy text-xl font-medium tracking-wider whitespace-nowrap hover:text-gold transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-gold text-navy px-10 py-3 rounded-btn text-base font-medium whitespace-nowrap mt-4"
            onClick={() => setMenuOpen(false)}
          >
            お問い合わせ
          </a>
        </div>
      </header>
    </>
  );
}
