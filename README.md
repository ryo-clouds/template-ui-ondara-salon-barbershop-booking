# Ondara — Salon & Barbershop Appointment Booking Website Template

**Ondara — Salon & Barbershop Appointment Booking Website Template | HTML CSS JavaScript Booking Flow, 12 Pages + 100 Icons**

A front-end-only booking site for salons and barbershops: pick a service,
pick a stylist who actually offers it, and see only the start times where
the full service fits before closing. Vanilla HTML/CSS/JS, zero build,
works from `file://` or any static host. No CDN, no framework, no tracking.

More templates: https://github.com/ryo-clouds

## Quick start
Open `index.html` in a browser. That's it. To deploy, upload the folder to
any static host (Netlify, Vercel, GitHub Pages, shared hosting).

## Pages (12)
`index` home with today's open slots · `services` price list with duration
chips + level pricing · `stylists` book-by-person · `stylist` profile ·
`booking` 4-step flow · `confirmation` appointment card + .ics download ·
`gallery` lookbook tagged by service · `gift-cards` · `about` · `faq` ·
`contact` · `404`.

## The slot engine (the point of this template)
Everything lives in `assets/js/data.js` — edit that one file:
- `hours` per weekday (closing time drives the last honest start)
- `services` with real durations and prices
- `stylists` with the services each one offers and level pricing
- `deposit` policy: services ≥ 90 min or ≥ $80 ask a 30% deposit;
  free cancellation up to 4 h before

The engine then, automatically:
- disables start times that would end after closing, and says why
  (a 2 h 30 balayage cannot start at 18:00 when you close at 20:00)
- only offers stylists qualified for the chosen service
- marks sample "booked" slots (deterministic demo pattern — replace with
  your real availability source)
- shows price, deposit and cancellation terms in the summary before confirm

## Honest limits — read before launch
This is a **front-end template, not a booking system**. Availability shown
is sample data generated in the browser; there is no database, no payments,
no real-time sync with Fresha/Booksy/Square, and the demo forms send
nothing. Before going live, wire one handoff:
1. **WhatsApp** — the confirmation page already builds a `wa.me` link;
   swap in your number.
2. **Form service** — point the booking/contact forms at Formspree,
   Netlify Forms, or your backend.
3. **Booking platform** — link the Book buttons to your Fresha/Booksy/
   Square page and keep this site as the storefront.
Do not advertise "real-time availability" until one of these is connected.

## Customise
- Colours/type: CSS variables at the top of `assets/css/app.css`
  (espresso + burnt clay on warm cream; Instrument Sans / Inter /
  JetBrains Mono, self-hosted, OFL).
- Photos: demo images from Pexels, credited in `photos/SOURCES.md` —
  replace with your own salon photography.
- Icons: 100 original line icons in `assets/icons/` (24 grid, 1.5 stroke,
  `currentColor`), free to use inside your projects.
- All salon names, stylists, prices, ratings and reviews are fictional
  SAMPLE data. Replace every one of them; do not publish the sample
  reviews as if they were real.

## Structure
```
ondara/
  *.html                  12 pages
  assets/css/app.css
  assets/js/data.js       <- edit me: hours, services, stylists, policy
  assets/js/app.js        lists, cards, slot engine
  assets/js/booking.js    booking flow + confirmation
  assets/icons/           100 SVG icons
  assets/img/             demo photos + favicon
  assets/fonts/           self-hosted OFL fonts
  photos/SOURCES.md       photo credits
```

## License
See LICENSE.md. Demo photos remain under the Pexels License.

## Get the template

- Pro ($29 launch): https://ryoclouds.gumroad.com/l/ondara-salon-barbershop-booking-website-template
- Free starter: https://ryoclouds.gumroad.com/l/ondara-starter-free-salon-booking-website-template
