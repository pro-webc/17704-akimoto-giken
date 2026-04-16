`npm run build` 成功。全修正が完了しました。

---

## 実施した修正一覧

| 修正 | ファイル | 内容 |
|---|---|---|
| Stats anti-pattern 解消 | `ResultsSection.tsx` | 3つの統計バッジ均等並び → **150件を hero stat (text-7xl/8xl)** として大きく、残り2つ (1992年~, 全国) を secondary (text-3xl/4xl) に階層化 |
| SP画像サイズ制約 | `MissionSection.tsx` | サイドバー画像に `max-h-[280px] lg:max-h-none` 追加 (SP 3/4アスペクトで436px→280px) |
| SP画像サイズ制約 | `GreetingSection.tsx` | ポートレート画像に `max-h-[280px] md:max-h-none` 追加 |
| SP画像サイズ制約 | `CompanySection.tsx` | メンバー写真を `aspect-square` → `h-[240px] md:aspect-square md:h-auto` に変更 |
| CTA mobile overflow | `ProcessSection.tsx` | 長文CTA ("まずはSTEP1、お気軽にご相談ください") のパディングを `px-4 sm:px-8`、テキストを `text-sm sm:text-fluid-body` に、ArrowRight アイコンを `hidden sm:block` に変更 |
| focus-visible | `globals.css` | `a:focus-visible, button:focus-visible` に gold ring outline (2px) を追加 |
| 背景リズム改善 | `GreetingSection.tsx` | `bg-wash-gold` 削除 → default surface (ProcessSection dark → GreetingSection light → CompanySection wash-gold → ContactSection dark のリズムを構築) |
| Copyright年 | `Footer.tsx` | 2025 → 2026 |