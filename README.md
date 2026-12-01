# Gomi Day

A web app that tells residents of Katsushika City (葛飾区) which garbage goes out today and tomorrow in their area. It is available in Japanese, English and Mongolian.

> Unofficial. Always check the official Katsushika City collection calendar.

Requirements: [docs/base-requirements.md](docs/base-requirements.md)

## Setup

Requires Node 20.19+ (see `.nvmrc`).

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
