"use client";

import { useState, useEffect } from "react";
import { Phone } from "lucide-react";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 w-full z-40 md:hidden transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-surface/95 backdrop-blur-xl border-t border-line flex">
        <a
          href="tel:080-1247-2205"
          className="flex-1 flex items-center justify-center gap-2 py-4 text-navy font-medium text-sm border-r border-line hover:bg-surface-subtle transition-colors active:scale-[0.98]"
        >
          <Phone className="w-4 h-4" strokeWidth={1.5} />
          <span className="whitespace-nowrap">電話する</span>
        </a>
        <a
          href="#contact"
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-gold text-navy font-medium text-sm hover:bg-gold-hover transition-colors active:scale-[0.98]"
        >
          <span className="whitespace-nowrap">無料見積もり</span>
        </a>
      </div>
    </div>
  );
}
