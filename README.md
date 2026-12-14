# Yaser Mortaza — Portfolio

A React + Vite portfolio for **Yaser Mortaza**, a front-end developer in Kabul,
Afghanistan. Built with React 19, React Router, Tailwind CSS v4 and Vite.

## Pages

| URL         | Page                             |
| ----------- | -------------------------------- |
| `/`         | Home                             |
| `/about`    | About and technical skills       |
| `/projects` | Project showcase                 |
| `/contact`  | Contact details and message form |
| everything else | Custom 404 (noindex)         |

Old links such as `/Project` or `/Contact` redirect to the new lowercase URLs.

## SEO setup

- **Per-route static HTML** — `scripts/prerender.mjs` runs after every build and
  writes `dist/about/index.html`, `dist/projects/index.html`, etc. That means
  deep links return a real page (this also fixes the "page not found" error when
  opening a route directly).
- **Unique titles, meta descriptions, canonicals, Open Graph and Twitter tags**
  for every route, defined once in `src/seo/site.js`.
- **Structured data (JSON-LD)** — `Person`, `WebSite`, `ProfilePage`,
  `AboutPage`, `CollectionPage` + `ItemList`, `ContactPage`, `BreadcrumbList`.
- **`robots.txt` and `sitemap.xml`** generated at build time.
- **Custom 404** with `noindex, follow` and no canonical.
- **Optimized images** — WebP assets under ~30 KB each, explicit dimensions,
  lazy loading below the fold.
- **Deferred background video** so 2 MB is not fetched before first paint.
- **Accessibility** — landmark navigation, `aria-current`, labelled menu button,
  descriptive alt text, Lighthouse accessibility 100.

## Set your real domain (important)

Canonicals, Open Graph URLs, `sitemap.xml` and `robots.txt` all use the site URL.
Until you set it, they point to `https://yaser-mortaza.vercel.app`.

Either:

1. Add an environment variable in your host (recommended):

   ```
   VITE_SITE_URL=https://your-domain.com
   ```

2. Or change `FALLBACK_URL` in `src/seo/site.js`.

Then rebuild. There is only one place to change.

## Commands

```bash
npm install
npm run dev       # local development
npm run build     # production build + SEO prerender
npm run preview   # preview the production build
npm run images    # regenerate optimized photos, icons and og-image.png
npm run lint      # oxlint
```

## Deploying

- **Vercel** — import the repo; `vercel.json` is already configured. Set
  `VITE_SITE_URL` in Project Settings → Environment Variables.
- **Netlify / GitHub Pages** — publish the `dist` folder. Every route exists as a
  real file and `404.html` is used for unknown URLs.
- If you deploy to a sub-path (for example a GitHub Pages project site), set
  `VITE_BASE_PATH=/repo-name/` and use the full URL, including the sub-path, in
  `VITE_SITE_URL` (for example `https://user.github.io/repo-name`).

## After deploying

1. Add the site to [Google Search Console](https://search.google.com/search-console)
   and paste the verification meta tag into the comment in `index.html`.
2. Submit `https://your-domain.com/sitemap.xml`.
3. Submit the same sitemap in [Bing Webmaster Tools](https://www.bing.com/webmasters).
4. Test a page with the [Rich Results Test](https://search.google.com/test/rich-results).
5. Share the homepage on WhatsApp/Facebook to confirm the preview image
   (`public/og-image.png`).

## Contact form

The form posts to [FormSubmit](https://formsubmit.co) and sends to
`yasermurtaza1383@gmail.com` — no backend required. The **first submission**
triggers a confirmation email; click the link in it to activate delivery. To use
a different service, change the `action` in `src/Components/contact/Contact.jsx`.

## Editing content

- Page copy and SEO text: `src/seo/site.js`
- Projects: `src/data/projects.js`
- Photos: replace the files in `src/Components/Assets` and run `npm run images`
- Social links, email, location: `src/seo/site.js` and the Contact/Footer
  components
