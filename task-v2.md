# CRISP APPLE'S — v2 "100x better + realistic"

User's weak points (2026-08-04):
1. Photos look stocky/fake, not real Himachal
2. Apple close-ups don't match the actual varieties
3. Writing too generic, doesn't sound like a real family farm
4. Missing real-store pages: FAQ, delivery info, reviews, gifting, bulk orders
5. Shopping flow not real-store: stock levels, pre-order, order tracking
Imagery: generate photorealistic placeholders, real farm photos coming later.

## Research (grounded facts to use in copy)
- Jubbal is ~90 km from Shimla, sits above 2,000 m. Royal Delicious is the variety it's known for.
- HP mandated the **20 kg universal carton** (Feb 16 2024 notification) replacing telescopic cartons.
  Universal carton spec 500 x 300 x 310 mm; graded by count/weight, 221–280 g band is one of the size classes.
- Harvest across HP Delicious group: end July (low belts) → November (high belts). At 8,000+ ft the
  window is later: Gala mid-Aug, Delicious group mid-Sep → mid-Oct, Fuji/Granny Smith late Oct.
- Anti-hail nets go on **after petal fall / before bloom is over** — never during bloom, they block bees.
- Golden Delicious is the standard pollinizer planted through Delicious blocks.
- Colour on Delicious sports develops ~3 months before harvest.

## Plan
- [x] Research
- [x] Preview images approved (v2-hero, v2-royal) — direction: 35mm film, natural colour, no HDR
- [ ] Generate full image set (10 scenes + 18 varieties + 10 others)
- [ ] Rewrite catalog.ts: real harvest windows, honest grade/size, availability status
      (in-season / pre-order / sold-out), per-variety long copy in the family's voice
- [ ] Rewrite site copy: index, orchard (year in the orchard: bloom→net→thinning→pick→pack)
- [ ] New pages: /faq, /delivery, /gifting, /bulk, /track
- [ ] Reviews section (clearly-labelled as real customer notes he can replace)
- [ ] Shopping flow: stock badge, pre-order handling, order tracking by order no + phone
- [ ] typecheck, build, screenshot every page desktop + mobile, e2e order test, cleanup DB

## v2 execution log (resumed)
- [x] All v2 images converted + copied into public/images (scenes, 18 varieties, 10 others, og-image)
- [x] catalog.ts: Availability type + availabilityFor()/withAvailability() season-aware engine
- [x] catalog routes return availability
- [x] orders.track route (orderNo + phone) + useTrackOrder hook
- [x] ProductCard: availability badge, boxes left, Pre-order CTA
- [x] New pages: /faq /delivery /gifting /bulk /track + reviews component
- [x] Nav + footer links, app.tsx routes (header no longer wraps at 1440)
- [x] product.tsx availability block + Pre-order CTA
- [x] typecheck + build pass; 12 pages x desktop/mobile = 0 errors, 0 overflow; track flow tested E2E and test row deleted

## Still open for the user
- Confirm real UPI VPA (currently guessed 8278705799@upi)
- Real variety list + prices
- Real orchard/family photos
- Instagram handle
- RESEND_API_KEY if order emails should send
- Replace placeholder reviews in components/reviews.tsx with real WhatsApp messages
