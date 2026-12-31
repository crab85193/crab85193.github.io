# Crab Anderson

Crab Andersonのポートフォリオです。Next.jsのApp Routerで静的HTMLを生成し、GitHub Pagesから配信します。

## ローカル開発

Node.js 24 と npm を使用します。リポジトリのルートで実行してください。

```sh
npm ci
npm run dev
```

静的出力の検証には次を使用します。

```sh
npm run build
npm run typecheck
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

## 構成

- `app/profile.json` に自己紹介、経歴、作品、技術、資格・実績、リンクをまとめています。
- `app/page.tsx` で `app/components/` の各セクションを組み立てます。
- `app/illustrations/` にピクセル画、`app/globals.css` にレイアウトと動きの設定があります。
- `app/animations/` の `crab.ts` はプロフィールの3D描画、`scroll.ts` はスクロール演出、`landscape.ts` は海辺の描画を担当します。動きを減らす設定やWebGLの喪失時にはプロフィールの静止画を表示します。
- `public/images/` は画像、`public/icons/` はSNS・技術アイコンです。`public/` には独自ドメインの設定、サイトマップ、robots.txt、RSS移転案内も含めます。
- ビルド時に `scripts/legacy-urls.mjs` が旧Hugoサイトの `/blogs/`、`/categories/`、`/tags/` と各1ページ目からブログへの転送、旧RSSとアイコンの互換パスを生成します。`out/` はGitに含めません。

## 素材と作品

プロフィール画像は旧サイトのカニのアイコンです。技術アイコンは[GitHubプロフィール](https://github.com/crab85193/crab85193)に合わせ、Shields.io、Simple Icons、[Kivy](https://github.com/kivy/kivy)の素材を使用しています。
[大学生リマインダー](https://github.com/crab85193/university-student-reminder)の画像は設計資料の画面案です。
[Tely](https://github.com/crab85193/Tely)のロゴと[就活情報管理](https://github.com/crab85193/job-hunting-support)のアイコンは各公開リポジトリの素材です。
[眠眠突破](https://github.com/Team-ieB2/SleepBreakthrough)の図は公開コードと[制作記録](https://crab-anderson.com/blog/p/200230701-iot-hackathon-after/)をもとにしています。

## 公開

PRではビルドと型チェックを行い、mainへのpush時にのみ、GitHub Actionsから `out/` をGitHub Pagesに直接公開します。Pagesの公開元は「GitHub Actions」、カスタムドメインは `crab-anderson.com` です。公開ジョブには `pages: write` と `id-token: write` を付与し、個人用アクセストークンは使用しません。ブログは別サイトとして管理し、`/blog/` へリンクしています。
