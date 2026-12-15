# Mousa Alhazmi: portfolio website

Bilingual (English and Arabic) portfolio built with [Astro](https://astro.build) and edited through [Pages CMS](https://pagescms.org).

- English pages live at `/`, Arabic at `/ar/`. The switch in the header moves between the same page in each language.
- All text, images and links are in the `content/` folder as JSON files. You normally never edit them by hand: use the admin panel.

## Editing content (no code)

1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in with GitHub.
2. Open this repository. You'll see **Site settings**, **Home page** and **Projects**, plus the image and file libraries.
3. Each page is a list of **sections**. Use **Add** to insert a section, drag to reorder, or delete one. Section types:
   - Text, Text columns, Image, Image beside text, Gallery
   - Highlight box, Table, List (experience, contributions, talks, awards…)
   - Project facts, Buttons and links, Embed (Tableau Public, YouTube, PDF), Quote, Project cards
4. Every page has an **English** and an **Arabic** part. If you leave the Arabic part of a project empty, the Arabic site shows the English version.
5. Save. Vercel rebuilds the site automatically; changes are live in about a minute.

Text fields accept `**bold**`, `[link text](https://example.com)` and lines starting with `- ` for bullets. Leave a blank line between paragraphs.

### Adding a new project

**Projects → New entry**: give it a URL name (`slug`, e.g. `sepsis-dashboard`), an order number, a card image, and fill in the English and Arabic parts. Tick **Feature on the home page** to show it in the home page's project cards.

### Adding a new section to the home page (e.g. Publications)

**Home page → English → Page sections → Add → List**, give it a heading and entries. Do the same under **Arabic**.

## Running it locally (optional)

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploying

Import this repository in [Vercel](https://vercel.com/new). It detects Astro automatically; no settings are needed. When you have a custom domain, add it in Vercel and update `site` in `astro.config.mjs`.
