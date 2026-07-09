# 近江牛・洋食レストラン くすたろう — 公式サイト

滋賀・大津の近江牛・洋食レストラン「くすたろう」のブランドサイト。
Next.js (App Router) + TypeScript + Tailwind CSS v4。

## 開発

```bash
npm install
npm run dev
```

http://localhost:3000 で確認できます。

## Vercelへのデプロイ

1. このフォルダをGitHubリポジトリにpush
   ```bash
   git init && git add -A && git commit -m "initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. [Vercel](https://vercel.com/new) でリポジトリをImport（設定はデフォルトのままでOK）
3. 独自ドメインを割り当てたら、Vercelの環境変数に本番URLを設定
   ```
   NEXT_PUBLIC_SITE_URL=https://example.com
   ```
   （canonical / OGP / sitemap.xml / robots.txt がこのURLで生成されます）

## 構成

- `app/layout.tsx` — メタデータ（SEO / OGP）、フォント（しっぽり明朝・Zen角ゴシック）
- `app/page.tsx` — ワンページ構成（HOME／店主について／こだわり／お料理／店内／ギャラリー／アクセス／ご予約）＋ JSON-LD（Restaurant構造化データ）
- `app/robots.ts` / `app/sitemap.ts` / `app/manifest.ts` — 自動生成
- `app/icon.png` / `app/apple-icon.png` — ファビコン（ロゴから生成）
- `components/` — セクション群・フェードイン・ヘッダー／フッター
- `lib/site.ts` — 店舗情報の定数（電話・住所・営業時間はここで一元管理）
- `public/images/` — 実店舗の写真・ロゴ

## 編集メモ

- 店舗情報（電話・営業時間など）の変更は `lib/site.ts` を編集
- ご予約はお電話のみ。フォーム・メール・LINE・ネット予約は設置しない方針です
- モバイルでは画面下部に「電話で予約する」ボタンが常時表示されます
- 写真は元サイト由来のため一部低解像度です。高解像度の原本があれば `public/images/` の同名ファイルを差し替えてください
