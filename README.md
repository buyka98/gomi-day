# Gomi Day

A web app that tells residents of Katsushika City (葛飾区) which garbage goes out today and tomorrow in their area. It is available in Japanese, English and Mongolian.

**Live:** https://gomi-day.vercel.app

> Unofficial. Always check the official Katsushika City collection calendar.

Requirements: [docs/base-requirements.md](docs/base-requirements.md)

## Design

Gomi Day is a client-only React app with a **data-driven design**: garbage schedules are stored as declarative rules (weekday + week of month), and a small pure function interprets them. Adding a new area requires only data, no code changes.

## Setup

Requires Node 24 (see `.nvmrc`).

```sh
nvm use
npm install
```

## Commands

| Command                | What it does                     |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the dev server             |
| `npm run build`        | Type-check and production build  |
| `npm run preview`      | Serve the production build       |
| `npm test`             | Run unit tests once (Vitest)     |
| `npm run test:watch`   | Run tests in watch mode          |
| `npm run lint`         | ESLint                           |
| `npm run format`       | Format all files with Prettier   |
| `npm run format:check` | Check formatting without writing |

---

## 日本語

葛飾区に住む人が、自分の地域で今日と明日どのごみを出せるかが分かる Web アプリです。日本語・English・Монгол に対応しています。

**公開URL：** https://gomi-day.vercel.app

> 非公式です。必ず葛飾区の公式の収集カレンダーも確認してください。

要件定義：[docs/base-requirements.md](docs/base-requirements.md)

### 設計

Gomi Day はサーバーを使わない React アプリで、**データ駆動設計**（data-driven design）になっています。ごみの日は「曜日＋第何週」の宣言的なルールとしてデータに持ち、小さな純粋関数がそれを読み取って判定します。新しい地域を追加するときは、データを足すだけで、コードの変更は必要ありません。

### セットアップ

Node 24 が必要です（`.nvmrc` を参照）。

```sh
nvm use
npm install
```

### コマンド

| コマンド               | 内容                                     |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | 開発サーバーを起動                       |
| `npm run build`        | 型チェックと本番ビルド                   |
| `npm run preview`      | 本番ビルドを表示                         |
| `npm test`             | 単体テストを1回実行（Vitest）            |
| `npm run test:watch`   | テストをウォッチモードで実行             |
| `npm run lint`         | ESLint                                   |
| `npm run format`       | Prettier で全ファイルを整形              |
| `npm run format:check` | 整形が必要か確認（ファイルは変更しない） |
