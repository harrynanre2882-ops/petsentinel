# PetSentinel — GPS Wireless Dog Fence Collar (storefront)

Premium static marketing site for **PetSentinel**, a GPS wireless dog fence collar brand.
Plain HTML/CSS/JS — no build step.

## Live preview
- **GitHub Pages:** see the repo's Pages URL (Settings → Pages)

## Run locally
```bash
# from the project folder
python -m http.server 3000
# then open http://localhost:3000
```
(`localhost` only works on your own computer — not shareable.)

## Pages
`index.html` (home) · `product.html` · `about.html` · `contact.html` · `faq.html` ·
`track-order.html` · `shipping-policy.html` · `return-policy.html` · `privacy-policy.html` · `terms.html`

## Structure
```
assets/css/styles.css   design system (ivory + forest-green outdoor theme)
assets/js/main.js        interactions (nav, bundles, FAQ, cart, sticky ATC)
CREATIVE-ASSETS.md       image prompts + what to replace
HANDOFF.md               deployment + launch checklist
```

## Continue work from another computer
```bash
git clone https://github.com/<your-username>/petsentinel.git
cd petsentinel
# edit files, then:
git add -A && git commit -m "update" && git push
# GitHub Pages redeploys automatically
```

> Note: product imagery is finished-looking placeholder art (SVG). Replace with real photos before launch — see CREATIVE-ASSETS.md.
