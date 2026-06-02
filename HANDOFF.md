# 📦 PetSentinel Store — Handoff

Premium static storefront for **PetSentinel — GPS Wireless Dog Fence Collar**.
Ivory + forest-green outdoor theme · foggy-blend hero · mobile-first · plain HTML/CSS/JS.

---

## 1. 🌐 Public preview (share this with ChatGPT / anyone)
**Live site:** https://harrynanre2882-ops.github.io/petsentinel/
**GitHub repo:** https://github.com/harrynanre2882-ops/petsentinel

This is a real public URL — works on any device, and ChatGPT can read it.
**Every time you `git push`, GitHub Pages redeploys automatically (~1 min).**

## 2. 💻 Run locally
```bash
cd C:\Users\harma\petsentinel
python -m http.server 3000
# open http://localhost:3000
```
⚠️ `localhost` only works on YOUR computer — not shareable with ChatGPT. Use the GitHub Pages link above for sharing.

## 3. 🔁 Continue work from another computer
```bash
git clone https://github.com/harrynanre2882-ops/petsentinel.git
cd petsentinel
# edit files...
git add -A
git commit -m "your change"
git push
# Pages auto-updates in ~1 minute
```
(You'll sign in to GitHub once when prompted.)

## 4. 📄 Files & pages
```
index.html            Home (foggy hero, trust card, story, 5-step, 6 benefits, comparison, offer, reviews, 10-Q FAQ, CTA)
product.html          Product page (gallery, buying box, responsible-training note, sticky mobile ATC)
about.html  contact.html  faq.html  track-order.html
shipping-policy.html  return-policy.html  privacy-policy.html  terms.html
assets/css/styles.css   green outdoor design system + foggy hero + scene art
assets/js/main.js        nav, bundles, FAQ, cart, sticky ATC, reveal
CREATIVE-ASSETS.md       6 image prompts + replacement guide
```

## 5. 🆕 Sections added/updated this round
- Foggy-blend **hero** (ivory → grass feather), finished dog-on-grass scene with wireless boundary ring + map pin
- Floating **trust card** (5 items) overlapping the hero
- **Story** section with dog-near-gate scene + "freedom" link
- **5-step** How It Works with arrow connectors
- **6 benefit** cards (new copy) · **8-row** comparison (incl. "good for larger yard areas")
- **Offer** with $149→$99, 3 bundles, shipping-time placeholder
- **Reviews** (sample, no fake "verified" labels) · **10-question FAQ**
- **Responsible training note** on product page
- New **green outdoor palette**, **shield logo**, **Fraunces** display font, **Safer Yards. Happier Dogs.** tagline

## 6. 🖼️ What's a placeholder (replace before launch)
All product/lifestyle imagery is **finished-looking SVG illustration art** (clearly tagged "Sample visual" in-corner) — NOT blank boxes, but NOT real photos. Replace:
1. Hero dog-on-grass photo (with boundary overlay)
2. Collar product photos (studio) — get from supplier
3. Dog-near-gate lifestyle
4. Owner-setting-boundary lifestyle
5. Product box/package
6. Real customer dog photos in reviews
→ Copy-paste AI prompts are in **CREATIVE-ASSETS.md**.

## 7. ⚖️ Claims needing supplier confirmation
- **Range** — exact boundary distance (currently "adjustable outdoor boundary range")
- **Waterproofing** — exact IP rating (currently "designed for outdoor use, may vary by model")
- **Dog size/fit** — neck size + weight range
- **Multi-dog** — additional-collar compatibility
- **Battery life** — runtime per charge
- **Shipping time** — supplier dispatch + delivery window
- **Correction modes** — confirm which modes the actual model has
> The copy is already written conservatively so nothing over-claims until you confirm.

## 8. ⚠️ What still looks weak vs a real Shopify theme
- **No real checkout/cart** — buttons are visual demos (needs Shopify or Stripe/Snipcart)
- **Illustrated placeholders** instead of photography (biggest visual gap — real photos will lift it a lot)
- **No reviews app** — static sample reviews vs Judge.me/Loox with real photos
- **No live trust signals** — real order count, "as seen in", press, UGC video
- **No upsells/cross-sell, email capture, or analytics** wired in

## 9. ✅ Fix before running Meta ads
1. Replace placeholder images with **real photos + a demo video** (the video is the #1 ad asset)
2. Connect a **real checkout** (Shopify recommended) + test a live order
3. Add **Meta Pixel + TikTok Pixel** (required to optimize ads)
4. Import **real reviews** (Judge.me) — remove "sample reviews" note
5. Confirm all **supplier specs** (section 7) and finalize the **4 policy pages** (currently placeholder legal text)
6. Lock **supplier + shipping times**; add an email/abandoned-cart tool
7. Add a **custom domain** (e.g. petsentinel.com) for trust

---
**Brand:** PetSentinel · **Tagline:** Safer Yards. Happier Dogs.
