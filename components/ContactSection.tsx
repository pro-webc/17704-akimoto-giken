"use client";

import { useState } from "react";
import { Phone, Clock, Send, CheckCircle2 } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const inquiryTypes = [
  { value: "", label: "選択してください" },
  { value: "estimate", label: "見積もり依頼" },
  { value: "consult", label: "施工相談" },
  { value: "repair", label: "補修・メンテナンス相談" },
  { value: "other", label: "その他" },
];

const facilityTypes = [
  { value: "", label: "選択してください" },
  { value: "school", label: "学校・教育施設" },
  { value: "sports", label: "スポーツ施設" },
  { value: "public", label: "公共施設" },
  { value: "corporate", label: "企業・工場" },
  { value: "other", label: "その他" },
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-navy py-[var(--space-section-lg)]">
      <div className="max-w-[72rem] mx-auto px-6 lg:px-12">
        <ScrollReveal className="mb-6 text-center">
          <h2 className="text-fluid-h2 font-heading font-medium text-white">
            お問い合わせ
          </h2>
        </ScrollReveal>
        <ScrollReveal className="mb-12 text-center">
          <p className="text-white/60 text-fluid-body leading-loose max-w-2xl mx-auto">
            防球ネットの新設・張替え・補修、外構工事・植栽工事のご相談はこちらからお気軽にお問い合わせください。現場調査・お見積もりは無料です。
          </p>
          <p className="text-white/40 text-fluid-caption mt-3">
            <span className="whitespace-nowrap">2日以内</span>に登録メールアドレス宛にご連絡させていただきます。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Form */}
          <ScrollReveal className="lg:col-span-3">
            {submitted ? (
              <div className="bg-white/5 backdrop-blur-sm rounded-card border border-white/10 p-10 text-center">
                <CheckCircle2
                  className="w-12 h-12 text-gold mx-auto mb-4"
                  strokeWidth={1.5}
                />
                <h3 className="text-xl font-medium text-white mb-2">
                  送信ありがとうございます
                </h3>
                <p className="text-white/60 text-sm">
                  <span className="whitespace-nowrap">2日以内</span>にご連絡いたします。
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 backdrop-blur-sm rounded-card border border-white/10 p-6 md:p-8 space-y-5"
              >
                {/* お問い合わせ種別 */}
                <div>
                  <label
                    htmlFor="inquiry-type"
                    className="block text-white/60 text-xs font-medium mb-2"
                  >
                    お問い合わせ種別{" "}
                    <span className="text-gold">*</span>
                  </label>
                  <select
                    id="inquiry-type"
                    name="inquiry-type"
                    required
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors appearance-none"
                  >
                    {inquiryTypes.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        className="bg-navy text-white"
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 施設の種類 */}
                <div>
                  <label
                    htmlFor="facility-type"
                    className="block text-white/60 text-xs font-medium mb-2"
                  >
                    施設の種類
                  </label>
                  <select
                    id="facility-type"
                    name="facility-type"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors appearance-none"
                  >
                    {facilityTypes.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        className="bg-navy text-white"
                      >
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 会社名 */}
                <div>
                  <label
                    htmlFor="company-name"
                    className="block text-white/60 text-xs font-medium mb-2"
                  >
                    会社名・団体名
                  </label>
                  <input
                    type="text"
                    id="company-name"
                    name="company-name"
                    placeholder="例）川口市立第一中学校"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors"
                  />
                </div>

                {/* お名前 */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-white/60 text-xs font-medium mb-2"
                  >
                    お名前 <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="例）秋元 太郎"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors"
                  />
                </div>

                {/* メールアドレス */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-white/60 text-xs font-medium mb-2"
                  >
                    メールアドレス{" "}
                    <span className="text-gold">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="例）info@example.com"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors"
                  />
                </div>

                {/* 電話番号 */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-white/60 text-xs font-medium mb-2"
                  >
                    電話番号
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="例）080-1234-5678"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors"
                  />
                </div>

                {/* お問い合わせ内容 */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-white/60 text-xs font-medium mb-2"
                  >
                    お問い合わせ内容
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="例）グラウンドに高さ10mの防球ネット新設を検討中。現場調査の希望日は平日午前中"
                    className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-colors resize-none"
                    style={{ minHeight: "120px" }}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-gold text-navy py-3.5 rounded-btn text-fluid-body font-medium hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
                  >
                    <span>送信する</span>
                    <Send className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>

          {/* 電話・見積もり無料 */}
          <ScrollReveal className="lg:col-span-2 space-y-8">
            {/* 電話ブロック */}
            <div className="bg-white/5 backdrop-blur-sm rounded-card border border-white/10 p-6">
              <h3 className="text-white/50 text-xs font-medium tracking-wider mb-5">
                お急ぎの方はお電話ください
              </h3>
              <a
                href="tel:080-1247-2205"
                className="flex items-center gap-3 mb-4 group"
              >
                <Phone
                  className="w-8 h-8 text-gold group-hover:scale-110 transition-transform shrink-0"
                  strokeWidth={1.5}
                />
                <span className="font-heading text-2xl md:text-3xl font-medium text-white whitespace-nowrap">
                  080-1247-2205
                </span>
              </a>
              <div className="flex items-center gap-2 text-white/40 text-xs mb-4">
                <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                <span className="whitespace-nowrap">受付 8:00〜18:00</span>
              </div>
              <p className="text-white/40 text-xs leading-relaxed">
                現場作業中は電話に出られない場合があります。折り返しご連絡いたしますので、留守番電話にお名前とご用件をお残しください。
              </p>
            </div>

            {/* 見積もり無料 */}
            <div className="bg-white/5 backdrop-blur-sm rounded-card border border-gold/30 p-6">
              <p className="text-gold text-sm font-medium mb-2">
                見積もり無料
              </p>
              <p className="text-white/60 text-xs leading-relaxed">
                現場調査・お見積もりは無料です。「まだ検討段階」「費用感だけ知りたい」という方もお気軽にご相談ください。
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
