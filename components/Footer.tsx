import { MapPin, Phone } from "lucide-react";

const navItems = [
  { label: "特徴", href: "#value" },
  { label: "事業内容", href: "#services" },
  { label: "施工実績", href: "#works" },
  { label: "企業情報", href: "#company" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-24 pb-12">
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <div className="font-heading font-medium tracking-[0.12em] text-xl mb-6">
            秋元技研
          </div>
          <p className="text-white/55 text-sm leading-loose max-w-sm">
            高度な構造計算と熟練の職人技で、あらゆる環境に最適化された防球ネットシステムを構築します。
          </p>
        </div>

        <div>
          <h4 className="text-white/35 text-xs font-medium tracking-wider mb-6">
            メニュー
          </h4>
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-white/75 hover:text-gold transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white/35 text-xs font-medium tracking-wider mb-6">
            コンタクト
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm text-white/75">
              <MapPin
                className="w-4 h-4 mt-0.5 text-white/35 shrink-0"
                strokeWidth={1.5}
              />
              <span>
                東京都千代田区丸の内1-2-3
                <br />
                秋元ビル1F
              </span>
            </li>
            <li className="flex items-center gap-3 text-sm text-white/75">
              <Phone
                className="w-4 h-4 text-white/35 shrink-0"
                strokeWidth={1.5}
              />
              <span className="whitespace-nowrap">03-0000-0000</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[72rem] mx-auto px-6 lg:px-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex gap-6">
          <a
            href="#"
            className="text-xs text-white/35 hover:text-white transition-colors"
          >
            プライバシーポリシー
          </a>
          <a
            href="#"
            className="text-xs text-white/35 hover:text-white transition-colors"
          >
            サイトマップ
          </a>
        </div>
        <p className="text-xs text-white/35 font-heading">
          &copy; 2024 Akimoto Giken Co., Ltd.
        </p>
      </div>
    </footer>
  );
}
