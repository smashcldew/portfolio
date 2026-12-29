# portfolio

[繁體中文](README.md) | English

Cldew's portfolio site. It presents each project through its technology: the problem it deals with, what it uses and how it works.

**Website: <https://portfolio.cldew20070210.workers.dev>**

## Features

- **Project cards**: the home page shows the technical focus, version and technologies of every project
- **Project articles**: written in Markdown with images and code anywhere in the text, and a table of contents that follows your reading position
- **Chinese and English**: the interface and project introductions are bilingual, while articles are mainly in Chinese
- **Light and dark themes**: follows the system by default, with a manual switch
- **Works on phones**

## Architecture

```
Browser
  │
  ▼
Cloudflare Workers (src/)
  ├─ static files (public/)   pages, styles, images
  ├─ /api/*                   project data
  └─ /works/*                 project pages, with each project's title and link preview text
        │
        ▼
Cloudflare D1 (SQLite)        projects, technology tags, articles
```

- **No front-end framework and no build step**: it uses the JavaScript modules browsers support natively.
- **Articles are filtered before display**: marked converts the Markdown, DOMPurify removes dangerous HTML, and a CSP limits which scripts can run.

## Built with

`JavaScript` `HTML` `CSS` `Cloudflare Workers` `Cloudflare D1` `SQL` `marked` `DOMPurify` `Prism`

## Run locally

Requires [Node.js](https://nodejs.org/) 22 or later. No Cloudflare account needed.

```bash
git clone https://github.com/smashcldew/portfolio.git
cd portfolio
npm install
npm run dev
```

`npm run dev` creates the local database, loads the articles and then starts the site.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run locally |
| `npm test` | Run the tests |
| `npm run release` | Update the live database and articles, then deploy |

To deploy to your own account, create a database with `npx wrangler d1 create portfolio_db` and replace `database_id` in `wrangler.jsonc` with yours.

## Adding an article

Add `<project slug>.md` to `content/`, using the same slug as in the database. It is updated the next time you run `npm run dev` or `npm run release`.

## Project structure

| Path | Contents |
| --- | --- |
| `src/` | Worker: API and project pages |
| `public/` | Pages, styles and front-end code |
| `content/` | Project articles |
| `migrations/` | Tables and project data |
| `scripts/` | Article sync and copying front-end packages |
| `tests/` | API tests |
| `docs/` | Design notes for each feature and bugs encountered (in Chinese) |
| `plan.md` | Development plan and progress (in Chinese) |
