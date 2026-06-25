# avocado.green

A multi-page avocado content site with monetization scaffolding built in and
ready to switch on. Static HTML/CSS/JS — no build step, no server needed.

## File structure

```
avocado-green/
├── index.html          Homepage (hero, ripeness checker, teasers, email capture)
├── blog.html           Article index — your content hub
├── about.html          About/contact (helps ad-network approval)
├── styles.css          All styling (edit once, applies everywhere)
├── site.js             Affiliate tag + email signup config
└── articles/
    ├── how-to-ripen-avocado-fast.html
    ├── how-to-store-cut-avocado.html
    ├── perfect-guacamole.html
    ├── how-to-cut-an-avocado.html
    ├── avocado-toast-ideas.html
    └── are-avocados-healthy.html
```

## Deploy (free)

Drag the whole `avocado-green` folder into Netlify Drop, Cloudflare Pages, or
Vercel. Point your domain at it. Done.

## The one thing that unlocks all the money: CONTENT

Every monetization stream here is built but DORMANT, because each requires
real content to activate:

- Amazon Associates rejects single-page / empty sites. You need ~10-15 original
  articles (500+ words each) before applying. Then you have 180 days to make 3
  sales or the account closes.
- AdSense won't approve thin sites either.
- A buyer pays more for a site with real traffic — which needs content to rank.

The article files in /articles/ are STUBS. Open each, replace the yellow
"write here" box and placeholder paragraphs with your own writing, and remove
the `draft` class + draft badge from its card in blog.html.

## Activation checklist (in order)

1. [ ] Write 6 stub articles → then add 4-9 more (duplicate any stub).
2. [ ] Personalize about.html with a real contact email.
3. [ ] Connect email capture: sign up at MailerLite/Buttondown/ConvertKit
       (free), paste embed or set FORM_ACTION in site.js.
4. [ ] Deploy + share to get your first ~500-1,000 monthly visitors.
5. [ ] Apply to Amazon Associates. Once approved, set AMAZON_TAG in site.js —
       every affiliate link + product card auto-tags itself.
6. [ ] After traffic grows, apply to AdSense; paste the unit into the
       `.adsense-slot` divs (homepage, blog, articles).
7. [ ] Add Ko-fi/Buy-Me-a-Coffee URL to the tip-jar links.
8. [ ] Replace the mattress redirect-bar link with a real mattress affiliate
       link (this catches misdirected "Avocado mattress" traffic).

## Where each revenue stream lives

- Affiliate product cards → sidebar `.ad-unit` blocks + in-article `.inline-rec`
  (in-content links convert far better than the sidebar — that's intentional).
- AdSense → `.adsense-slot` placeholders, swap in after approval.
- Email list → `#ebook` band on the homepage.
- Tip jar → footer on every page.
- Mattress-traffic capture → top `redirect-bar` on every page.

## Affiliate tag — set once

In `site.js`, set:
```js
const AMAZON_TAG = "yourtag-20";
```
Every link with a `data-amazon="search terms"` attribute auto-builds a tagged,
FTC-compliant (`rel="sponsored nofollow"`) Amazon link. No per-link editing.

## Required disclosure

The "As an Amazon Associate..." line is in every footer. The FTC and Amazon
both require it — don't remove it.
