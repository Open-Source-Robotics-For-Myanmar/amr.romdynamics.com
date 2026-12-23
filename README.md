# ROM Dynamics product website

**မြန်မာလို member / advisor ဖြည့်နည်းနဲ့ product အသစ်ထပ်ထည့်နည်း:** [README-MM.md](README-MM.md)

A reusable, responsive static product website inspired by the visual direction of [CATCHY Robotics](https://catchy.ethz.ch/): a dark hero, large centered wordmark, red accent, cream sections, and restrained motion. Company copy and contact details are configured for ROM Dynamics using its public website. Team profiles remain placeholders for the owner to replace with real staff details. The robot is an original concept illustration, not a real product photograph.

No framework, package installation, build step, database, or API key is needed. Fonts and illustrations are hosted locally.

## Preview locally

Open `public/index.html` directly in your browser (double-click it). No local server is required. The content is loaded through a local classic script, so `file://` previews work.

Alternatively, preview over HTTP:

```sh
python3 -m http.server 8080 --directory public
```

Open `http://localhost:8080`. Both this HTTP preview and directly opening the HTML file are supported.

## Change the content

Edit **`public/data/site.js`**. Keep `window.SITE_DATA =`, the object structure and field names, and the final semicolon; replace the values. Save, refresh, and the website updates. This is the single source of content; no separate JSON copy or sync command is needed.

The browser title and description update from the data file. Social preview bots that do not run JavaScript use the fallback `<title>` and meta tags in `public/index.html`; update those when creating a new brand site.

| Field | What it controls |
| --- | --- |
| `meta` | Browser title, description, social preview text, accent color (`#rrggbb`) |
| `brand` | Header/footer name, logo, company website |
| `navigation` | Navigation labels and links |
| `hero` | Large wordmark, tagline, background image, call to action |
| `vision` | Introductory copy and feature cards |
| `products.items` | Product collection: images, names, descriptions, detail rows, links |
| `products.applications` | Application/industry cards |
| `technology` | Approach copy, illustration, and step list |
| `team` | Engineer portraits, names, roles, focus areas, optional profile links |
| `team.advisors` | Teacher/advisor portraits, titles, roles, affiliations |
| `about` | Company introduction, website link, values |
| `contact` | Contact headline, email, optional phone, location |
| `footer` | Copyright name, footer tagline, and `socials` links |

### Add another product

Duplicate an object in `products.items` and edit its values. Every item automatically gets its own showcase. The `details` list can have any number of rows. Feature cards, application cards, and approach steps also support additional items.

### Replace the images

Put images into `public/assets/` and use paths such as `assets/my-product.webp` in the data file. Provide meaningful `imageAlt` text. Set `imageCaption` to an empty string if a caption is unnecessary. Use transparent SVG/PNG or WebP product images for the existing dark product presentation. The image retains its original proportions.

For a non-robotics product, replace both `hero.image` and `products.items[].image`. To replace the animated map in the approach section, set `technology.visual` to `"image"`, fill `technology.image` with a local path, and set `technology.imageAlt`. The caption remains configurable.

The accent color updates the interface; the sample SVG illustrations have their own red fills. Replace those illustrations and `brand.logo` for a fully different brand. The favicon follows `brand.logo` after content loads. Longer wordmarks automatically shrink to fit.

### Engineers, teachers, and advisors

Edit `team.members` for engineers and `team.advisors.members` for teachers and mentors. Profiles support `name`, `role`, `focus`, `image`, `imageAlt`, and optional `profileUrl`. Advisors also support `title` and `affiliation`. Add or remove objects to change the number of people. Leave `profileUrl` empty when no link is available.

Place replacement photos in `public/assets/people/` and update their paths. The shipped names and roles are fictional sample profiles; the stock photos do not identify ROM Dynamics employees or advisors. After replacing the samples, set `team.sampleNote` to an empty string. Portraits work offline and appear in black and white, revealing color on hover or keyboard focus. Desktop uses three columns and phones two; members follow the list order from left to right in each row.

Set `team` to `null` and remove the Team navigation item to omit the whole section. An empty advisor members list omits the advisor subsection. Direct section links are `#team` and `#advisors`.

### Links and contacts

Review company contacts, product details, and team profiles before publishing. The contact CTA opens the visitor’s email application; no form messages are collected. Leave `contact.phone` or `contact.email` empty to hide them. Navigation anchors use the fixed section IDs: `#home`, `#vision`, `#products`, `#technology`, `#team`, `#advisors`, `#about`, `#contact`.

Edit `footer.socials` to change social profile links. Each item has a `label` and `href`; add or remove items as needed. The included LinkedIn, GitHub, and Facebook URLs are ROM Dynamics profiles supplied for this site. Links open in a new tab. Set `socials` to `[]` to hide the social navigation.

### Reuse for another website

Copy the project, replace `site.js` and the assets, and connect the new repository to Cloudflare. Section layout, navigation, animations, and product rendering are shared automatically. Layout changes go in `public/styles.css`; rendering and interactions are in `public/script.js`.

## Cloudflare Pages (GitHub connection)

Choose this repository in **Workers & Pages → Create application → Pages → Import an existing Git repository**:

- Framework preset: **None**
- Build command: **exit 0**
- Build output directory: **public**
- Root directory: **repository root**
- Environment variables: **none**

Deploy, then add `amr.romdynamics.com` under the Pages project’s Custom domains settings. Future GitHub pushes redeploy automatically after this integration is configured. This repository does not publish itself or configure your Cloudflare account.

## Cloudflare Workers static assets alternative

The included `wrangler.jsonc` points to `public/`. If your Git integration uses Workers instead of Pages, use no build command and `npx wrangler deploy` as the deploy command. Change the `name` field for a separate site. Configure custom domains in Cloudflare.

## Motion and accessibility

Includes a responsive menu with Escape-to-close, skip link, visible keyboard focus, active section navigation, scroll progress, scroll reveals, a motion pause button, and `prefers-reduced-motion` support. JavaScript is required to render the content file. A load error is shown if the data script cannot load or has invalid structure. No analytics, external scripts, tracking, or cookies are included.

## Asset credits

- `public/assets/300-kg-payload-amr.webp`: YOUIBOT L300 reference product image from [REPROBOTS](https://www.reprobots.com/product-page/youibot-l300-lifting-series-amr). This illustrates the lifting AMR category and is identified on the page as a reference image; it is not a photograph of ROM Dynamics' KILO MOVERS. Replace it with your own product photo when available, and then update `imageAlt` and `imageCaption` in the corresponding product item.

- `amr-concept.svg` and `mark.svg`: original sample illustrations for this template.
- DM Sans: Colophon Foundry; IBM Plex Mono: IBM. Both fonts are distributed under the SIL Open Font License; license files are in `public/assets/`.

### Sample portrait sources

Stock portraits are downloaded from Unsplash and stored locally for offline previews. These images are layout samples, not staff identity data. Original image URLs:

- Engineer 01: https://images.unsplash.com/photo-1500648767791-00dcc994a43e
- Engineer 02: https://images.unsplash.com/photo-1494790108377-be9c29b29330
- Engineer 03: https://images.unsplash.com/photo-1506794778202-cad84cf45f1d
- Engineer 04: https://images.unsplash.com/photo-1534528741775-53994a69daeb
- Engineer 05: https://images.unsplash.com/photo-1531123897727-8f129e1688ce
- Engineer 06: https://images.unsplash.com/photo-1531384441138-2736e62e0919
- Advisor 01: https://images.unsplash.com/photo-1560250097-0b93528c311a
- Advisor 02: https://images.unsplash.com/photo-1580489944761-15a19d654956
- Advisor 03: https://images.unsplash.com/photo-1519085360753-af0119f7cbe7
