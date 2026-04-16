完了: `npm run build` 成功。以下のファイルを作成・編集しました。

**基盤:**
- `app/globals.css` — Tailwind v4 `@theme` でデザイントークン定義（色・fluid type・shadow・radius・motion）+ 日本語タイポ規約 + scroll reveal CSS
- `app/layout.tsx` — Outfit + Noto Sans JP フォント読み込み、メタデータ設定

**共有コンポーネント:**
- `components/Header.tsx` — sticky ヘッダー（ヒーロー上で透明 → スクロールで半透明白、モバイルハンバーガー、skip link）
- `components/Footer.tsx` — ダークネイビー背景、ロゴ・ナビ・連絡先・コピーライト
- `components/ImagePlaceholder.tsx` — 画像差替え用プレースホルダー（`data-placeholder` 属性付き）
- `components/ScrollReveal.tsx` — IntersectionObserver ベースの fade-up reveal + stagger

**セクションコンポーネント（8セクション、デザイン指示書順）:**
1. `HeroSection.tsx` — フルブリード画像 + ネイビーオーバーレイ + fluid display type
2. `ValueSection.tsx` — editorial レイアウト、装飾的ナンバリング（01/02/03）
3. `ServicesSection.tsx` — カードグリッド (`auto-fit minmax`)、ライトネイビー背景
4. `BeforeAfterSection.tsx` — 2カラム比較レイアウト
5. `ProcessSection.tsx` — ダークネイビー背景、4ステップ横フロー + lucide-react アイコン
6. `WorksSection.tsx` — ポートフォリオグリッド（featured span-2 + 通常2枚）
7. `CompanySection.tsx` — ゴールドウォッシュ背景の定義リスト
8. `ContactSection.tsx` — 電話 + メール CTA

**設計準拠:**
- カラー: ダークネイビー `#1C2F52` + マットゴールド `#B5946A` + ウォームオフホワイト `#F8F7F5`
- タイポ: Outfit (heading) + Noto Sans JP (body), fluid `clamp()` スケール
- 丸み: `rounded-btn` (12px), `rounded-card` (16px), `rounded-section` (24px)
- モーション: scroll reveal + hover lift + stagger delay + `prefers-reduced-motion` 対応
- anti-pattern 回避: 斜めクリップなし、波装飾なし、絵文字なし、英語装飾サブタイトルなし、ミラーレイアウトなし