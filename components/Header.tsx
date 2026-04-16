"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { label: "私たちの使命", href: "#mission" },
  { label: "サービス紹介", href: "#services" },
  { label: "選ばれる理由", href: "#reasons" },
  { label: "実績紹介", href: "#results" },
  { label: "ご利用の流れ", href: "#process" },
  { label: "代表挨拶", href: "#greeting" },
  { label: "会社情報", href: "#company" },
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

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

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
            ? "bg-surface/90 backdrop-blur-lg shadow-sm border-b border-line py-2"
            : "bg-transparent border-b border-transparent py-4"
        }`}
      >
        <div className="max-w-[88rem] mx-auto px-5 xl:px-12 flex justify-between items-center">
          <a
            href="#"
            className={`font-heading font-medium text-base z-50 transition-colors duration-300 whitespace-nowrap ${
              scrolled || menuOpen ? "text-navy" : "text-white"
            }`}
          >
            <span className="whitespace-nowrap">有限会社 秋元技建</span>
          </a>

          <nav className="hidden xl:flex items-center gap-5 2xl:gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-xs font-medium whitespace-nowrap transition-colors duration-300 hover:text-gold ${
                  scrolled ? "text-navy" : "text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:080-1247-2205"
              className={`flex items-center gap-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-300 hover:text-gold ${
                scrolled ? "text-navy" : "text-white"
              }`}
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="whitespace-nowrap">080-1247-2205</span>
            </a>
            <a
              href="#contact"
              className="bg-gold text-navy px-6 py-2 rounded-btn text-xs font-medium whitespace-nowrap hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
            >
              お問い合わせ
            </a>
          </nav>

          <button
            className={`xl:hidden z-50 p-2 transition-colors ${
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
          className={`fixed inset-0 bg-surface z-40 flex flex-col items-center justify-center gap-5 transition-all duration-500 xl:hidden ${
            menuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-navy text-lg font-medium whitespace-nowrap hover:text-gold transition-colors"
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:080-1247-2205"
            className="flex items-center gap-2 text-navy text-lg font-medium whitespace-nowrap"
            onClick={closeMenu}
          >
            <Phone className="w-5 h-5" strokeWidth={1.5} />
            <span className="whitespace-nowrap">080-1247-2205</span>
          </a>
          <a
            href="#contact"
            className="bg-gold text-navy px-10 py-3 rounded-btn text-base font-medium whitespace-nowrap mt-2 active:scale-[0.98] transition-transform"
            onClick={closeMenu}
          >
            お問い合わせ
          </a>
        </div>
      </header>
    </>
  );
}
