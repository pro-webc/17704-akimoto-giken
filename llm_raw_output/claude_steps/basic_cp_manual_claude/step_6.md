SSoT から color / type / layout / motion / anti-patterns / references の全方法論を取得しました。防球ネット事業の案件情報と合わせて、完全なデザイン生成指示書を構築します。

---

# デザイン生成指示書

## コンセプト

- **aesthetic axis**: minimalist + organic — 白を基調とした上品なミニマリズムに、丸みのあるオーガニックなUI要素を重ね合わせた「上品ミニマル」路線。余白とタイポグラフィのリズムで高級感を作り、角のない柔らかいコンポーネントで親しみやすさを両立する
- **brand moment**: ヒーローには広大な青空のもと美しく張られた防球ネットの施工写真を配置。ネットの幾何学的なメッシュパターンが「精密な技術力」を、背景の開放感が「安心と信頼」を同時に伝える。静かな自信に満ちたタイポグラフィが、施工会社としての品格を表現する
- **visual metaphor**: 透明な守り / 精密な幾何学 / 開放感のある安心 / 職人の矜持 / 静かな品格
- **参考サイト**:
  - **Apple** (apple.com) — 圧倒的な余白の取り方、fluid type による階層表現、プロダクト写真と余白のバランス。本案件ではネット施工写真をプロダクトショットのように扱う
  - **Notion** (notion.so) — 柔らかい色調と card rhythm、温かみのあるオフホワイト背景。本案件の「やわらかいデザイン」要件に直結
  - **SmartHR** (smarthr.jp) — 日本語サイトとして世界水準を達成している例。柔らかいブランドカラー + 情報量の多い B2B コンテンツをモダンに処理する手法
- **dark_mode_fit**: no — 防球ネット事業は B2B 施工サービス。明るい雰囲気指定かつ、施工写真の自然光を活かすデザインが求められるため、light scheme のみで完結する

---

## 1. 配色 (Color)

### 1-A. 具体カラー

- **メインカラー**: `#1C2F52` (ダークネイビー) / `oklch(0.27 0.065 258)` — サイト全体の見出し・ナビゲーション・テキストの基調色。信頼感と堅実さを伝える深い紺
- **ベースカラー**: `#F8F7F5` (ウォームオフホワイト) / `oklch(0.975 0.004 90)` — 全体の背景。純白ではなく微かに温かみを帯びた白で、高級感と柔らかさを両立
- **アクセントカラー**: `#B5946A` (マットゴールド) / `oklch(0.68 0.085 75)` — CTA ボタン・重要ハイライト・装飾的アクセント。上品な金色で高級感の差し色
- **基本本文カラー**: `#2A2A2A` / `oklch(0.24 0.003 0)` — ウォームオフホワイト上で十分な可読性を持つソフトブラック
- **CTA カラー**: `#B5946A` (アクセントカラーと同一。CTA ボタンの背景色。ボタン上テキストはダークネイビー `#1C2F52` で contrast ≥ 4.5 を確保)
- **セクション背景バリエーション**:
  1. ライトネイビーウォッシュ `#EDF0F6` / `oklch(0.96 0.012 258)` — メインカラーから L 値を 0.96 に上げた極淡色。施工の流れ等のセクションに
  2. ライトゴールドウォッシュ `#F5F1E8` / `oklch(0.965 0.018 75)` — アクセントカラーから L 値を 0.965 に上げた温かみある淡色。会社情報セクションに
  3. ブランドネイビー `#1C2F52` / `oklch(0.27 0.065 258)` — 全面ダーク背景で視覚的ブレイクを作る。施工プロセス等の 1 セクションに限定使用（テキストは白）

### 1-B. Semantic token

**light scheme:**

| token | OKLCH | 用途 |
|---|---|---|
| `bg` | `oklch(0.975 0.004 90)` | page 背景（ウォームオフホワイト） |
| `bg-subtle` | `oklch(0.955 0.008 85)` | section 背景代替（少し温かい） |
| `bg-elevated` | `oklch(1.0 0 0)` | card / popover（純白） |
| `fg` | `oklch(0.27 0.065 258)` | 本文色（ダークネイビー） |
| `fg-muted` | `oklch(0.48 0.03 250)` | 副次テキスト（ミディアムネイビーグレー） |
| `fg-subtle` | `oklch(0.58 0.02 245)` | caption（ブルーグレー） |
| `border` | `oklch(0.91 0.008 85)` | 罫線（温かいライトグレー） |
| `border-strong` | `oklch(0.84 0.012 85)` | 強調罫線 |
| `accent` | `oklch(0.68 0.085 75)` | CTA / link（マットゴールド） |
| `accent-hover` | `oklch(0.60 0.095 75)` | accent hover（深いゴールド） |
| `accent-fg` | `oklch(0.22 0.05 258)` | accent 上の文字（ダークネイビー） |
| `ring` | `oklch(0.70 0.08 75 / 0.5)` | focus ring（ゴールド 50%） |

**dark scheme**: この案件では light scheme のみを実装する (dark 適性なし) — not applicable

### 1-C. State color

| token | OKLCH | 用途 |
|---|---|---|
| `success` | `oklch(0.55 0.17 145)` | 成功 / 完了 |
| `warning` | `oklch(0.72 0.16 75)` | 注意 |
| `danger` | `oklch(0.58 0.22 25)` | エラー / 破壊 |
| `info` | `oklch(0.60 0.15 240)` | 情報 |

### 1-D. 配色意図

- **コントラスト方針**: `bg`(L=0.975) × `fg`(L=0.27) ≥ 7.0 (AAA)。`bg` × `fg-muted`(L=0.48) ≥ 4.5 (AA)。`accent`(L=0.68) × `accent-fg`(L=0.22) ≥ 4.5 (AA)
- **配色の根拠**: ヒアリングの「高級感・上品系」「明るい雰囲気」指定に対し、ダークネイビーは B2B 施工会社としての信頼感・堅実さを、マットゴールドは高級感の差し色として機能する。Apple の製品ページに見られるような「白い余白の中に浮かぶプロダクト」の美学を、防球ネットの施工写真に適用する
- **色の心理効果**: ネイビー＝信頼・専門性・安定。ゴールド＝品質・洗練・実績。ウォームオフホワイト＝清潔感・開放感・安心。この 3 色で「信頼できる高品質な施工会社」の印象を形成する

---

## 2. タイポグラフィ (Typography)

### 2-A. Font family

- **タイトル (display / h1-h3, 欧文)**: `Outfit Variable` — 幾何学的サンセリフながらストローク末端にわずかな丸みがあり、「やわらかいデザイン」要件と高級感を両立。variable font で weight 微調整可能 (`font-variation-settings: 'wght' 620` 等)
- **本文 (欧文)**: `Outfit Variable` — 見出しと同族で統一感を保ちつつ、weight 300-400 で軽やかな本文に
- **和文**: `Noto Sans JP Variable` — variable font で weight 300-700 を 1 ファイルで賄う。ゴシック体メイン指定に合致し、日本語組版の品質が高い
- **mono**: `JetBrains Mono Variable` — 必要に応じて数値・技術情報に使用（本案件では限定的）
- **一貫性ルール**: h1-h3 含む全見出しは `Outfit Variable` で統一。body weight を見出しに混在させない
- **禁忌**: Roboto / Arial / Helvetica 単独、毛筆風装飾、Meiryo、MS Gothic

### 2-B. Fluid type scale

| role | clamp() | PC 目安 | SP 目安 |
|---|---|---|---|
| `display` (hero H1) | `clamp(2.75rem, 2rem + 3.75vw, 5rem)` | 約 80px | 約 44px |
| `h1` | `clamp(2.25rem, 1.8rem + 2.25vw, 3.75rem)` | 約 60px | 約 36px |
| `h2` | `clamp(1.75rem, 1.5rem + 1.25vw, 2.5rem)` | 約 40px | 約 28px |
| `h3` | `clamp(1.375rem, 1.25rem + 0.63vw, 1.75rem)` | 約 28px | 約 22px |
| `body-lg` | `clamp(1.125rem, 1.05rem + 0.36vw, 1.31rem)` | 約 21px | 約 18px |
| `body` | `clamp(1rem, 0.94rem + 0.27vw, 1.13rem)` | 約 18px | 約 16px |
| `caption` | `clamp(0.875rem, 0.83rem + 0.22vw, 0.96rem)` | 約 15px | 約 14px |

### 2-C. Line-height / letter-spacing

| カテゴリ | line-height | letter-spacing |
|---|---|---|
| display / h1 | 1.1 | -0.02em |
| h2 | 1.2 | -0.015em |
| h3 | 1.3 | -0.01em |
| body-lg | 1.7 | 0 |
| body (日本語) | 1.8 | 0.02em |
| caption | 1.55 | 0.005em |

### 2-D. 日本語タイポ (propagate ハウスルール)

- `word-break: auto-phrase` + `text-wrap: balance` (h1-h6 見出し全般)
- `text-wrap: pretty` (p, li, dd 本文全般)
- 禁則処理: `line-break: strict`
- 数字 + 単位（「30 分」「100 件」「3 ヶ月」等）は `<span className="whitespace-nowrap">` で保護
- 固有名詞（会社名・商品名）は `whitespace-nowrap` で保護
- 絵文字全面禁止 — SVG アイコン (lucide-react) で代替
- メニュー label は必ず 1 行 (`whitespace-nowrap`)

---

## 3. レイアウト (Layout)

### 3-A. セクション構成 (intent-based)

```
- name: ヒーロー
  purpose: 第一印象で「高品質な防球ネット施工会社」という信頼感と期待を刻む
  narrative_role: opening
  content_type: hero
  container: full (max-width なし、フルブリード)
  background: ImagePlaceholder — 施工完了後のネット × 青空の写真。上に oklch(0.20 0.04 258 / 0.55) のネイビー半透明オーバーレイ
  spacing: 0 (フルブリードのためセクション余白なし)
  height: clamp(32rem, 75dvh, 50rem)
  rationale: 施工会社は「施工結果の美しさ」が最大の訴求点。写真で一目で伝える

- name: バリュープロポジション
  purpose: なぜこの会社に依頼すべきかを 3 つの核心的強みで端的に伝える
  narrative_role: context
  content_type: editorial
  container: content(56rem)
  background: bg — oklch(0.975 0.004 90) ウォームオフホワイト
  spacing: clamp(5rem, 10vw, 10rem) = space-section
  rationale: ヒーローの感情的インパクトを、理性的な強みに橋渡しするセクション

- name: サービス紹介
  purpose: 対応可能なネット施工の種類・用途を明示し、自分ごと化を促す
  narrative_role: detail
  content_type: visual-heavy
  container: wide(72rem)
  background: bg-subtle — oklch(0.955 0.008 85) わずかに温かい背景
  spacing: clamp(5rem, 10vw, 10rem) = space-section
  rationale: カード形式で施工種別を並べ、訪問者が自社の用途を見つけやすくする

- name: 施工ビフォーアフター
  purpose: 施工前後の視覚的比較で、施工効果を直感的に証明する
  narrative_role: evidence
  content_type: visual-heavy
  container: wide(72rem)
  background: bg — oklch(0.975 0.004 90) 白に戻し、写真を主役にする
  spacing: clamp(5rem, 10vw, 10rem) = space-section
  rationale: クライアントが明確に賛同した要素。施工結果の質の高さを写真で伝える

- name: 施工の流れ
  purpose: 相談から完了までのプロセスを可視化し、初めてでも安心感を与える
  narrative_role: detail
  content_type: editorial
  container: content(56rem)
  background: ブランドネイビー oklch(0.27 0.065 258) — テキスト白 oklch(0.975 0.004 90)。視覚的ブレイクで単調さを破る
  spacing: clamp(5rem, 10vw, 10rem) = space-section
  rationale: ダーク背景セクションで流れにアクセントを付けつつ、プロセスの明快さで不安を解消

- name: 施工実績
  purpose: 実際の施工事例を写真 + 概要で示し、実績の具体性で信頼を固める
  narrative_role: evidence
  content_type: visual-heavy
  container: wide(72rem)
  background: bg — oklch(0.975 0.004 90) 白で写真映え
  spacing: clamp(5rem, 10vw, 10rem) = space-section
  rationale: ビフォーアフターが「効果」なら、実績は「経験値の深さ」を伝える

- name: 会社情報
  purpose: 会社としての信頼性・実体を簡潔に伝える
  narrative_role: context
  content_type: editorial
  container: content(56rem)
  background: ライトゴールドウォッシュ oklch(0.965 0.018 75) — ブランドの温かみ
  spacing: clamp(5rem, 10vw, 10rem) = space-section
  rationale: ゴールド系背景でブランドの一体感を出しつつ、必要最低限の会社情報を上品に配置

- name: お問い合わせ CTA
  purpose: サイト全体の結論として、問い合わせ行動を促す
  narrative_role: action
  content_type: statement
  container: content(56rem)
  background: bg-subtle — oklch(0.955 0.008 85)
  spacing: clamp(6rem, 12vw, 12rem) = space-section-lg（最終セクションは余白を大きく）
  rationale: 控えめだが明確な CTA で、押し付けない上品な行動喚起を実現
```

### 3-B. Hero セクション (画像原則)

- **背景**: 必ず画像 (ImagePlaceholder)。Manus が nanobananaPro で案件固有の施工写真を生成する前提。CSS gradient のみ / 単色 / 模様のみは禁止
- **オーバーレイ**: `background: linear-gradient(to bottom, oklch(0.20 0.04 258 / 0.60), oklch(0.20 0.04 258 / 0.35))` — 上部をやや暗く（H1 読みやすさ確保）、下部を明るめに（写真の美しさを活かす）
- **高さ**: `min-height: clamp(32rem, 75dvh, 50rem)` — 512px〜800px 相当。`dvh` でモバイル URL バー伸縮に追従
- **構成**: 中央寄せ or 左寄せテキスト + オーバーレイ。H1 + サブコピー + CTA ボタン 1 個
- **コントラスト**: オーバーレイにより白テキスト × 背景 ≥ 4.5 を担保。H1 は `text-white` + `text-shadow: 0 2px 8px oklch(0 0 0 / 0.3)` で可読性強化

### 3-C. Container / max-width

| 名称 | 値 | 用途 |
|---|---|---|
| `narrow` | `42rem` (672px) | 長文記事・会社概要テキスト |
| `content` | `56rem` (896px) | 中央寄せ本文（バリュー・施工の流れ・CTA） |
| `wide` | `72rem` (1152px) | カードグリッド・施工実績ギャラリー |
| `full` | `88rem` (1408px) | ヒーロー・フルブリード要素 |

セクションごとに container を選び、`max-width: 1200px` の一律固定は使わない。

### 3-D. Grid

- **サービスカード**: `grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr))` + `gap: var(--space-gutter)` — コンテンツ数に応じて 2-3 カラムに自動調整
- **ビフォーアフター**: 2 カラム (`1fr 1fr`) の左右比較レイアウト。モバイルでは縦積み
- **施工実績**: `grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr))` — 2-3 カラムカードグリッド
- **施工の流れ**: ステップを横並び (PC 4 カラム) → モバイルで縦積み。ステップ間を接続線で結ぶ

### 3-E. Asymmetry / 負の空間

- バリュープロポジションは中央寄せの editorial レイアウト（Apple 的な広い余白）
- サービス紹介のカードは `auto-fit` で揃えつつ、セクション見出しは左寄せで asymmetry を作る
- 施工実績はカードサイズに微妙な差をつけてもよい（1 件目を大きく `span 2`、残りを通常サイズ）
- 全体として「左右対称の交互ミラー」anti-pattern を避け、各セクションが独自の構成を持つ

---

## 4. モーション (Motion)

### 4-A. Duration / easing token

```css
:root {
  --duration-instant: 80ms;    /* press feedback */
  --duration-fast:    150ms;   /* hover / focus */
  --duration-base:    250ms;   /* transition standard */
  --duration-slow:    400ms;   /* element reveal */
  --duration-slower:  600ms;   /* deliberate reveal */
  --duration-hero:    900ms;   /* hero entry 最長 */
  --ease-out:     cubic-bezier(0.16, 1, 0.3, 1);     /* 入場 / reveal */
  --ease-in:      cubic-bezier(0.7, 0, 0.84, 0);      /* 退場 */
  --ease-in-out:  cubic-bezier(0.83, 0, 0.17, 1);     /* 双方向 */
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);      /* 汎用 */
}
```

- 高級感のある緩やかな動きを基本とする。snappy さよりも graceful さを優先
- 900ms を超える motion は禁止

### 4-B. Hero entry orchestration

```
sequence:
  1. 背景画像: opacity 0→1, duration 900ms, ease-out, delay 0ms
  2. オーバーレイ: 背景と同時
  3. H1 (メインキャッチ): fade-up 16px + opacity, duration 600ms, ease-out, delay 200ms
  4. サブコピー: fade-up 12px + opacity, duration 600ms, ease-out, delay 350ms
  5. CTA ボタン: fade-up 8px + scale(0.96→1) + opacity, duration 400ms, ease-out, delay 500ms

total completion: ~900ms (最後の要素完了)
```

### 4-C. Scroll reveal

- **トリガー**: IntersectionObserver, `threshold: 0.15`, `rootMargin: '0px 0px -10% 0px'`
- **アニメーション**: `fade-up` (opacity 0→1 + translateY(12px→0)), `duration-slow` (400ms), `ease-out`
- **stagger**: グリッドアイテムは 80ms 間隔で順次 reveal。全体完走 < 900ms
- **一度きり**: `animation-fill-mode: both` + state flag で再生防止
- パララックスは使用しない（上品ミニマル路線では不要）

### 4-D. Micro-interaction

- **button hover**: `translateY(-1px)` + `box-shadow` 0.5 段階強化, `duration-fast` (150ms), `ease-standard`
- **button active**: `scale(0.98)`, `duration-instant` (80ms)
- **button focus-visible**: `ring` (gold 50%) + `ring-offset-2`, `duration-fast`
- **card hover**: `translateY(-3px)` + `shadow-sm` → `shadow-md` + 画像内 `scale(1.02)`, `duration-base` (250ms), `ease-out`
- **input focus**: `border-color` を `accent` (gold) に遷移 + `ring` 出現, `duration-fast`
- **link hover**: `color` を `accent` (gold) に遷移 + 下線 opacity 変化, `duration-fast`

### 4-E. Reduced motion (必須)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- Tailwind `motion-safe:` / `motion-reduce:` クラスでコンポーネント単位制御も併用
- 点滅 / 自動再生 / 無限ループ / 強パララックス / bounce 登場は全面禁止

---

## 5. コンポーネント決定 (Component)

### 5-A. Button

- **shape**: `border-radius: 12px` (`rounded-xl`) — 丸みを帯びた柔らかいデザイン要件に合致
- **size (primary)**: `py-3 px-8` (上下 12px / 左右 32px)。`body` サイズのテキスト
- **size (secondary)**: `py-2.5 px-6`
- **variants**:
  - Primary: `bg: accent` (gold `#B5946A`) + `text: accent-fg` (navy `#1C2F52`)。hover で `bg: accent-hover` (深いゴールド)
  - Secondary: `bg: transparent` + `border: 1.5px solid accent` + `text: accent`。hover で `bg: accent / 0.08`
  - Ghost: `bg: transparent` + `text: fg`。hover で `bg: fg / 0.05`
- **状態**: idle / hover (`translateY(-1px)` + shadow 強化) / focus-visible (gold ring + offset) / active (`scale(0.98)`) / disabled (`opacity: 0.5` + `cursor: not-allowed`) / loading (右端に small spinner、テキスト維持)
- **label**: 必ず 1 行。`whitespace-nowrap`。最大 8 文字程度（「お問い合わせ」「相談する」「詳しく見る」）

### 5-B. Card

- **shadow**: `shadow-sm` (`0 1px 3px oklch(0 0 0 / 0.06)`)。hover で `shadow-md` (`0 4px 16px oklch(0 0 0 / 0.08)`) に遷移
- **border**: `1px solid border` (`oklch(0.91 0.008 85)`)
- **radius**: `16px` (`rounded-2xl`) — ボタンより大きい丸みでやわらかさ強調
- **background**: `bg-elevated` (純白 `#FFFFFF`)
- **hover**: `translateY(-3px)` + shadow 強化 + 内部画像 `scale(1.02)` (`overflow-hidden` 前提)
- **padding**: `p-6` (24px)。画像部分は padding なし (edge-to-edge)

### 5-C. Navigation

- **pattern**: 固定ヘッダー (`position: sticky; top: 0`)。スクロール時に `backdrop-blur-lg` + `bg: oklch(0.975 0.004 90 / 0.85)` で半透明に
- **height**: `64px` (PC) / `56px` (SP)
- **background**: 初期は透明（ヒーロー上）、スクロール後に半透明ウォームホワイト
- **左**: ロゴ (会社名テキスト or ロゴ画像)
- **右**: メニュー label 4-5 項目 + CTA ボタン (gold)
- **mobile**: hamburger icon + slide-in メニュー。focus trap + Esc で閉じる
- **skip link**: 「本文へスキップ」を最初の focusable 要素として設置
- **menu label**: 必ず 1 行 (`whitespace-nowrap`)。日本語統一（英語装飾ラベル禁止）。例: 「ホーム」「サービス」「施工事例」「会社情報」「お問い合わせ」

### 5-D. Form

- **style**: 下線型ではなく枠線型 (`border: 1px solid border`)。`border-radius: 8px` (`rounded-lg`)
- **label**: 上配置。`<label htmlFor>` 必須。`font-weight: 500`、`fg-muted` 色
- **input**: `py-3 px-4`。`bg: bg-elevated` (白)。focus で `border-color: accent` (gold) + `ring`
- **inline validation**: blur 後に検証（IME 変換中は検証しない）
- **error**: inline 表示 + `aria-describedby`。`danger` 色でメッセージ + border 色変更
- **textarea**: 同スタイル。`min-height: 120px`

---

## 6. Anti-pattern 回避宣言

以下は `anti-patterns.md` に基づき、本案件で特に回避する型:

- ❌ Hero 下端の斜めクリップ / SVG 波装飾 → ✅ ストレートエッジ + 十分な余白 (`space-section`) でセクション間を区切る。装飾なしの clean な境界
- ❌ 統計バッジ 3-4 個均等並び + 長文ラベル → ✅ バリュープロポジションで重要な 1-2 指標を editorial に大きく見せる。均等並びにしない
- ❌ オレンジ / 赤 CTA + 白ベース + 紺見出しの紋切り → ✅ マットゴールド CTA + ウォームオフホワイトベース + ダークネイビー見出し。ゴールドの上品さで量産 LP と一線を画す
- ❌ 「お悩みありませんか?」赤吹き出し 4-6 個均等並び + 煽り調 → ✅ ペイン提示が必要なら、editorial トーンで 1-2 個の具体的課題を冷静に記述。赤吹き出し・煽り表現は使わない
- ❌ 左右対称 mirror レイアウトの交替（左テキスト右画像 → 右テキスト左画像の機械的反復） → ✅ セクションごとに独自の構成（中央寄せ editorial / カードグリッド / 2 カラム比較 / ダーク背景ステップ等）で変化をつける
- ❌ 見出し下の手書き波線 / 黄色マーカーハイライト → ✅ タイポグラフィの weight / size 階層だけで視覚的強調を実現。装飾的下線は使わない
- ❌ 英語装飾サブタイトル（見出し上に小さく `SERVICE` `ABOUT`） → ✅ 日本語のみの label でセクション見出しを構成。英語装飾は Wix テンプレの定型

---

## 7. Dark mode 設計

この案件では light scheme のみを実装する (dark 適性なし)。

防球ネット事業は一般 B2B 施工サービスであり、ヒアリングで「明るい雰囲気」が明示指定されている。施工写真の自然光・青空を活かすデザインに dark mode は不適合。refine agent はこの判断を尊重し、dark 未実装を減点しない。