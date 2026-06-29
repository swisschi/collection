# 🇨🇭 SwissCHI Conference Dashboards

A web app for showcasing Swiss research contributions across multiple conferences, with a slug-based route for each event.

**Live site:** https://swisschi.github.io/

## Features

- Entry page listing all configured conference slugs
- Slug-based conference routes (for example `/chi26`, `/fol26`, `/dis26`)
- Conference-specific data source configuration in `src/config/conferences.js`
- Browse all Swiss papers and posters for each configured conference
- Filter by type, venue, institution, author, or award
- Clickable tags for quick filtering
- FOL co-located venue tags (`L@S`, `AIED`, `EDM`)
- View author messages
- Conference-themed banner backgrounds per slug (`public/chi26.png`, `public/fol26.png`)

## Data Source

Data is fetched from a Google Sheet published as CSV. Configure each conference slug's `sheetCsvUrl` in `src/config/conferences.js`.

Common columns:
- `ID`, `Link`, `Title`, `Type`, `Awards`
- `Author's Message`, `Swiss Institutes`, `Swiss Authors`
- `Swiss Authors Count`, `All Authors`, `Abstract`

FOL-specific notes:
- Uses `Venue` for co-located conference filters (`L@S`, `AIED`, `EDM`)
- Author click filtering uses `All Authors`

## Configure a New Conference

1. Add a new entry in `src/config/conferences.js` with a unique `slug` and `sheetCsvUrl`.
2. (Optional) Add metadata such as `eventDate`, `eventLocation`, `officialUrl`, and `colocated`.
3. (Optional) Set `theme` and add a banner image in `public/`.
4. Visit `/<slug>` in local dev to verify rendering and filters.

## Maintainer Checklist

Use this checklist when adding a new conference or refreshing an existing one.

1. Confirm `slug` entry in `src/config/conferences.js` is correct (`slug`, `sheetCsvUrl`, `status`).
2. Validate CSV columns match expected schema (required + conference-specific fields like `Venue`).
3. Add or update banner image in `public/` and check theme styles in `src/components/Header.css`.
4. Run local verification:

```bash
npm run dev
```

5. Manually test:
- entry page `/`
- conference page `/<slug>`
- filters (search/type/venue/institute/award)
- author click behavior

6. Run production build:

```bash
npm run build
```

7. Deploy:

```bash
npm run deploy
```

8. Verify live page and force-refresh once after publish.

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Deployment

```bash
# Deploy to GitHub Pages
npm run deploy
```

This pushes the built site to the `gh-pages` branch of `swisschi/swisschi.github.io`.

## Project by

[SwissCHI](https://swisschi.acm.org/) - The Swiss ACM SIGCHI Chapter

- Website: https://swisschi.acm.org/
- LinkedIn: https://www.linkedin.com/company/swisschi/
