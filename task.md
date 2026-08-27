# CRISP APPLE'S website — build log

Stack: managed template (Bun/Vite/React/Hono/Drizzle) at /home/user/crisp-apples. Web port 4200.

## Done
- Images sourced + optimized into packages/web/public/images (hero generated, varieties/other from search)
- UPI QR generated at public/images/upi-qr.png (VPA guess 8278705799@upi — user must confirm)
- design.md written (cream/apple-red, Bodoni Moda + Poppins, double-rule frame motif)
- DB schema (orders, enquiries) pushed to Turso
- API: catalog (18 apples + 10 other), orders (create/get/list w/ passcode/setStatus), enquiries
- notify.ts — Resend-optional email to crispapples.jubbal@gmail.com (no key yet → skipped silently)
- styles.css theme, index.html fonts/meta, cart context, provider, queries

## Left
- components: site chrome (header/footer/marquee/cart drawer), product card
- pages: index, shop, product, orchard, checkout, order confirmation, contact, farm-orders
- app.tsx routes, build, run dev on 4200, verify, deliver

## Notes for user at delivery
- Confirm UPI VPA; replace QR if he has his own
- Prices are placeholders
- Farm orders dashboard passcode: jubbal8000 (.env ORDERS_PASSCODE)
- Email sending needs RESEND_API_KEY

## Verified 2026-08-03
- typecheck ✓, build ✓ (web + desktop)
- All 7 pages render with zero console/page errors (headless Chrome)
- End-to-end COD order placed → order no CA-260803-2220 → confirmation page → farm order book (passcode) ✓
- Test orders deleted from DB (0 remaining)
- Fixed: Bodoni Moda hairline hyphen/dash/plus invisible at heavy weight → added <Punct> + .punct class
- Replaced 6.5MB template og-image.png with orchard 1200x630
- Dev server on port 4201 (4200 occupied)
- Known: `bun run lint` fails on pre-existing template mobile/_layout.tsx convention check (untouched by us)

## Mobile pass 2026-08-04
- Shop page height on 390px phone: 20,884px → 8,739px (2-up compact grid)
- ProductCard responsive: 2-col safe at 390px, pack chips in one 3-col row, Add button full-width on phone, taste line hidden on phone
- Homepage featured grid also 2-up on phone
- Cart drawer: removed duplicated pack weight ("20 kg orchard crate · 20 kg" → "20 kg orchard crate"); footer pb-20 so Runable badge no longer covers Checkout
- FloatingContact moved bottom-24, footer bottom bar pb-24 on mobile — badge no longer overlaps
- No horizontal overflow on any page at 390px; zero page errors
- Verified end to end: contact form submit → success state; UPI checkout (Chandigarh, ₹190 delivery, UTR) → CA-260804-6859 awaiting-payment
- Test orders + enquiries deleted (0 / 0)
- typecheck ✓ build ✓
