<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->




//HomePage design
# OpenCode Prompt — Railway Ticket Website (Next.js, Design 1)

Copy everything inside the code block below and paste it into OpenCode agent in your Next.js project root.

---

Build a complete Bangladesh Railway ticket booking homepage in my existing Next.js project.

## Tech rules
- Next.js App Router + TypeScript + Tailwind CSS. Do NOT use Pages Router.
- Do NOT install any UI library. Only use `lucide-react` for icons (install it if missing).
- Create EVERY section as a SEPARATE component file — do not put all sections in one file.
- Put all mock data in a separate data file with proper TypeScript types, no hardcoded lists inside components.
- Use `"use client"` ONLY in components that need it: Navbar (mobile menu), SearchForm (state/swap/submit), Newsletter (form). All other components must be Server Components.
- Fully responsive: mobile-first, hamburger menu on mobile, grids collapse to 1 column.
- Colors (Design 1): primary green `green-800 #166534`, dark green `green-950`, accent `green-600`, light bg `green-50`, white navbar/cards. Font: default sans.
- After creating all files, run `npm run build` and fix any TypeScript/Tailwind errors before finishing.

## File structure to create
```
src/
  app/
    page.tsx                 -> imports and assembles ALL sections in order, nothing else
    layout.tsx               -> keep existing, only ensure <TopBar/> is NOT here (it goes in page flow via Header wrapper if needed) — actually render Navbar + Footer in layout.tsx, rest in page.tsx
  components/
    layout/
      TopBar.tsx
      Navbar.tsx
      Footer.tsx
    home/
      Hero.tsx               -> hero background + headline + <SearchForm/>
      SearchForm.tsx         -> "use client"
      Stats.tsx
      WhyChooseUs.tsx        -> features
      PopularRoutes.tsx
      TrainSchedule.tsx
      HowItWorks.tsx
      Newsletter.tsx         -> "use client"
  data/
    homeData.ts              -> types + stations, routes, trains, features data
  types/
    home.ts                  -> IRoute, ITrain, IFeature interfaces
```

## Design to match (Design 1 photo)
Green/white Bangladesh Railway design:
- Navbar: white, bottom border green, logo left (train icon in green circle + "Bangladesh Railway" + small text "Government of the People's Republic of Bangladesh"), links: Home (active, green underline), Book Ticket, Train Schedule, My Bookings, green Login button right.
- TopBar above navbar: dark green, hotline 16318, email, EN | বাং

## Sections in page.tsx order
1. **TopBar** — dark green bar: "Hotline: 16318 | support@railway.gov.bd" left, Train Schedule / Contact / EN|বাং right.
2. **Navbar** — as above, sticky top-0 z-50, mobile hamburger toggling the menu.
3. **Hero** — full-width green train background image (use an Unsplash train image URL with dark green overlay), headline "Travel Across Bangladesh with Ease", subtext "Book your train tickets quickly, safely, and reliably with Bangladesh Railway's official online booking portal.", contains `<SearchForm/>`.
4. **SearchForm** (`"use client"`) — white rounded card: From (default "Dhaka"), swap button (⇄ swaps From/To), To (default "Chattogram"), Date (type=date, default today), Class select (Shovon, Shovon Chair, Snigdha (AC), AC Seat, AC Berth), green "Search Trains" button. On submit: prevent default, update the TrainSchedule heading text with `${from} → ${to} • ${class} • ${date}` using state lifted via a simple prop/callback or URL search params — keep it simple, use React state in Hero/SearchForm and pass result to TrainSchedule is NOT required; just scroll to #schedule and update a shared state in page if you make page a client wrapper — prefer: make a small client wrapper component `HomeClient.tsx`? NO — simpler: SearchForm stores the query in `window.location.hash` is wrong. Do this: create `components/home/SearchSection.tsx` as client wrapper that holds state and renders Hero+SearchForm+TrainSchedule heading. Keep all other sections server.
   - Actually final decision: create client component `BookingSection.tsx` that contains Hero, SearchForm and passes search state down to TrainSchedule. Place it in page.tsx where Hero + TrainSchedule would go, but STILL keep Hero.tsx, SearchForm.tsx, TrainSchedule.tsx as separate files.
5. **Stats** — green-800 strip, 4 stats: 300+ Trains Every Day, 65+ Districts Connected, 1M+ Happy Passengers, 24/7 Customer Support.
6. **WhyChooseUs** — heading "Why Choose Bangladesh Railway", 3 cards: Easy Booking (Ticket icon) "Book tickets in just a few clicks...", Live Train Schedule (Clock icon) "Get real-time updates on departures, arrivals and delays, 24/7.", Secure & Reliable (Shield icon) "100% secure payments and reliable service, SSL encryption."
7. **PopularRoutes** — light green bg, heading "Popular Routes" + "View All Routes →" link, 6 cards from data: Dhaka→Chattogram from ৳405 (Subarna/Sonar Bangla, 5h 15m), Dhaka→Sylhet from ৳375, Dhaka→Rajshahi from ৳450, Dhaka→Khulna from ৳505, Dhaka→Cox's Bazar from ৳695, Chattogram→Sylhet from ৳450. Each card: route, train names, duration, price, "Book Now" button linking to #book.
8. **TrainSchedule** — heading "Train Schedule: Dhaka → Chattogram" (dynamic from search), responsive table: Train No., Train Name, Depart, Arrive, Class & Fare, Status, Book button. Data: 700 Suborno Express 07:00 AM–01:30 PM Shovon Chair ৳345 On Time; 702 Sonar Bangla Express 07:30 AM–02:00 PM On Time; 722 Chattala Express 08:45 AM–03:20 PM Delayed 20min (amber badge). Status badges: green = On Time, amber = Delayed, red = Waiting List.
9. **HowItWorks** — green-50 bg, 3 steps with numbered green circles: 1 Search Train, 2 Choose Your Seat, 3 Pay & Get E-Ticket (mention bKash, Nagad, Rocket, card).
10. **Newsletter** (`"use client"`) — green-800 rounded box: "Get train offers & schedule updates", email input + Subscribe button, on submit show success message "Subscribed! Please check your email."
11. **Footer** — dark green (green-950), 4 columns: (1) Logo + about text + social icons, (2) Quick Links: Home, Book Ticket, Train Schedule, Fare List, Station List, FAQs, (3) Support: Help Center, Contact Us, Terms & Conditions, Privacy Policy, Refund Policy, (4) Contact Us: 16300 (24/7 Helpline), info@railway.gov.bd, Railbhaban, Dhaka 1000 + "We Accept:" badges bKash, Nagad, Rocket, SSLCommerz, Visa, Mastercard, PayPal, COD. Bottom bar: "© 2026 Bangladesh Railway. All Rights Reserved." left, "Designed for Digital Bangladesh" right.

## Types (types/home.ts)
```ts
export interface IRoute { id: string; from: string; to: string; trains: string; duration: string; priceFrom: number; tag?: string; }
export interface ITrain { no: string; name: string; depart: string; arrive: string; duration: string; className: string; fare: number; status: "on-time" | "delayed" | "waiting-list"; delayText?: string; }
export interface IFeature { title: string; description: string; icon: "ticket" | "clock" | "shield"; }
```

## Acceptance criteria
- `npm run build` passes with no TypeScript errors.
- page.tsx only assembles components, contains no section markup itself.
- Every section above is its own file, imported by name.
- Mobile menu, swap button, search submit, and newsletter submit all actually work.
- No lorem ipsum — use the exact texts above.
- Report back: list of files created + build result.
