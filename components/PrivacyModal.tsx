"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function PrivacyModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const handler = () => dialogRef.current?.showModal();
    window.addEventListener("open-privacy-modal", handler);
    return () => window.removeEventListener("open-privacy-modal", handler);
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="w-full max-w-2xl rounded-card bg-surface-elevated p-0 backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      <div className="sticky top-0 z-10 bg-surface-elevated border-b border-line px-6 py-4 flex items-center justify-between">
        <h2 className="text-lg font-medium text-navy">
          プライバシーポリシー
        </h2>
        <button
          type="button"
          onClick={close}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-subtle transition-colors text-ink-muted"
          aria-label="閉じる"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-6 py-8 text-ink/80 text-sm leading-loose space-y-6 max-h-[70vh] overflow-y-auto">
        <p>
          有限会社 秋元技建（以下「当社」）は、お客様の個人情報保護の重要性を認識し、以下のとおりプライバシーポリシーを定め、これを遵守します。
        </p>

        <div>
          <h3 className="text-navy font-medium mb-2">
            個人情報の取得について
          </h3>
          <p>
            当社は、お問い合わせフォーム・電話・メール等を通じて、お名前、メールアドレス、電話番号、お問い合わせ内容等の個人情報を取得する場合があります。
          </p>
        </div>

        <div>
          <h3 className="text-navy font-medium mb-2">
            個人情報の利用目的
          </h3>
          <p className="mb-2">取得した個人情報は、以下の目的で利用します。</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>お問い合わせへの回答・対応</li>
            <li>見積もり作成・施工に関するご連絡</li>
            <li>
              サービス向上のための分析（個人を特定しない統計データとして）
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-navy font-medium mb-2">
            個人情報の第三者への提供
          </h3>
          <p>
            当社は、法令に基づく場合を除き、お客様の同意なく個人情報を第三者に提供することはありません。
          </p>
        </div>

        <div>
          <h3 className="text-navy font-medium mb-2">個人情報の管理</h3>
          <p>
            当社は、個人情報の漏洩・紛失・毀損等を防止するため、適切な安全管理措置を講じます。
          </p>
        </div>

        <div>
          <h3 className="text-navy font-medium mb-2">お問い合わせ窓口</h3>
          <p className="mb-2">
            個人情報に関するお問い合わせは、下記までご連絡ください。
          </p>
          <p>
            <span className="whitespace-nowrap">有限会社 秋元技建</span>
            <br />
            電話：
            <a
              href="tel:080-1247-2205"
              className="text-navy underline underline-offset-2 hover:text-gold transition-colors whitespace-nowrap"
            >
              080-1247-2205
            </a>
            <br />
            メール：
            <a
              href="mailto:ken.akimotogiken@gmail.com"
              className="text-navy underline underline-offset-2 hover:text-gold transition-colors"
            >
              ken.akimotogiken@gmail.com
            </a>
          </p>
        </div>
      </div>
    </dialog>
  );
}
