import type { CaseStudy } from "./types";

export const afterhours: CaseStudy = {
  slug: "afterhours",
  kind: "Concept",
  headline: "From 'what's on tonight?' to a scannable QR pass: a ticketing journey designed around confidence at every step.",
  summary:
    "A responsive booking platform for 20 fictional events across five cities. Cinematic photography and editorial type frame a journey from discovery and seat selection to a simulated checkout and printable digital pass.",
  meta: {
    role: "Product Designer & Frontend Engineer",
    team: "Solo, self-initiated",
    platform: "Responsive web, 320px to 1920px",
    focus: ["Discovery UX", "Seat-map interaction design", "Pricing and checkout logic", "Visual identity", "Accessibility", "Test automation"],
  },
  tools: ["Next.js", "React", "TypeScript", "Zustand", "Zod", "React Hook Form", "SVG", "QRCode", "Vitest", "Playwright", "Lighthouse"],
  stats: [
    { value: "20", label: "Events across 5 cities and 7 categories" },
    { value: "2", label: "Seating models: assigned seats and general admission" },
    { value: "9", label: "Viewport widths verified, 320px to 1920px" },
    { value: "2", label: "Booking flows verified end to end with Playwright" },
  ],
  problem: {
    statement:
      "Buying a ticket is a chain of small decisions, and every unclear step is a place to abandon. Visitors need to find the right night, trust the seat they pick and know the final price before they commit.",
    points: [
      "Event catalogues overwhelm: many cities, categories and dates compete for attention before a person has decided what they want.",
      "Seat maps are pointer-heavy and tiny on phones, yet seat choice is the highest-stakes decision in the flow.",
      "Totals that change between steps (fees, promo codes) erode trust at the exact moment of payment.",
      "A ticket is only useful if it is easy to find and scan at the door.",
    ],
  },
  goals: [
    "Help someone get from 'I want to go out' to a short list of relevant events in seconds.",
    "Make seat selection precise and accessible on any screen size, with or without a mouse.",
    "Keep ticket totals identical from the event page to confirmation.",
    "Give every booking a pass that is printable, QR-based and easy to retrieve.",
  ],
  users: [
    {
      name: "The planner",
      role: "Organises a night out for a group",
      goal: "Compare dates, venues and prices quickly and share options.",
      pains: ["Filters that can't be shared", "Unclear what's on this weekend", "Price shown without fees"],
    },
    {
      name: "The spontaneous browser",
      role: "Opens the app on a phone with no plan",
      goal: "Be inspired by something happening soon, nearby.",
      pains: ["Too many choices", "Slow, text-heavy listings"],
    },
    {
      name: "The seat-sensitive buyer",
      role: "Cares where they sit, may use keyboard or assistive tech",
      goal: "Choose exact seats with confidence and see the price update.",
      pains: ["Tiny tap targets on seat maps", "No non-visual alternative to the map"],
    },
  ],
  usersNote: "Proto-personas based on assumptions about typical ticketing audiences, used to frame decisions. They are not research findings.",
  constraints: [
    "No backend: bookings, saved events and availability must persist locally and stay consistent.",
    "Two seating models (assigned and general admission) have to share one checkout.",
    "Seat maps must work on a 320px phone and with a keyboard.",
    "A dark, photography-led brand still has to meet readable contrast for prices, dates and status.",
  ],
  process: [
    {
      phase: "01 Frame",
      title: "Define the journey, not just the pages",
      body: "I mapped five stages (discover, decide, select seats, pay, present the pass) and for each wrote the main risk of drop-off. That map drove both the screens and the order I built them in.",
      outputs: ["Journey map with risk per step", "Scope for a complete but fictional catalogue"],
    },
    {
      phase: "02 Define",
      title: "A catalogue large enough to need real filtering",
      body: "Twenty events across London, New York, Mumbai, Dubai and Singapore, in seven categories and six venues, created enough variety to make search, filters and sorting genuinely necessary rather than decorative.",
      outputs: ["Event and venue data model", "Filter model: city, category, date, price, ticket type", "Sort options"],
    },
    {
      phase: "03 Design",
      title: "Editorial nightlife brand, functional components",
      body: "Full-bleed photography and confident display type set the mood, while the interface underneath stays utilitarian: clear event cards, labelled controls and a persistent summary near the decision point.",
      outputs: ["Visual identity and type scale", "Event card and filter panel", "Seat map and booking summary", "Digital pass layout"],
    },
    {
      phase: "04 Build",
      title: "Shared logic where trust is at stake",
      body: "A single pricing engine calculates ticket totals, service fees and promo discounts for every step. Interactive SVG seat maps support zoom, pan and price filters, with a parallel keyboard-accessible seat list.",
      outputs: ["Pricing engine", "SVG seat maps for arenas and theatres", "QR pass generation", "Booking history"],
    },
    {
      phase: "05 Verify",
      title: "Prove the flows and the widths",
      body: "Both booking flows are verified with Playwright, and the interface was checked at nine widths from 320px to 1920px, with Lighthouse used for performance and best practices.",
      outputs: ["Playwright booking flows", "Nine-width responsive pass", "Lighthouse review"],
    },
  ],
  decisions: [
    {
      title: "Filters live in the URL",
      context: "People plan nights out together and send each other links.",
      decision: "City, category, date and price filters are shareable through the address.",
      rationale: "A filtered view becomes something you can send in a message, and the browser's back button behaves as expected.",
      tradeoff: "State has to be parsed and validated from the URL, including bad or stale values.",
    },
    {
      title: "Search is instant and global",
      context: "Visitors rarely know whether they're looking for an artist, an event or a venue.",
      decision: "One search field matches events, artists and venues, with instant results.",
      rationale: "It removes the need to choose a search mode before searching.",
      tradeoff: "Ranking and matching rules need to stay predictable as the catalogue grows.",
    },
    {
      title: "Seat maps get a keyboard-accessible list twin",
      context: "An SVG seat map is intuitive with a mouse and nearly unusable with a keyboard or screen reader alone.",
      decision: "Alongside the map with zoom, pan and price filters, the same seats are available in a keyboard-accessible list.",
      rationale: "Everyone can reach the same outcome by the route that works for them, and the list is also faster on small screens.",
      tradeoff: "Two representations of the same data to keep in sync.",
    },
    {
      title: "One pricing engine for every number",
      context: "A price that changes between the event page, the summary and the confirmation breaks trust.",
      decision: "Ticket totals, service fees and promo discounts come from a single shared engine used across the flow.",
      rationale: "It guarantees consistency and makes the rules testable in one place.",
      tradeoff: "Every new pricing rule must go through the engine, which slows quick hacks down on purpose.",
    },
    {
      title: "Cancelling restores availability",
      context: "A demo that lets you book but never lets you undo feels fake and traps seats forever.",
      decision: "Demo cancellations return seats to the selected performance in the current browser.",
      rationale: "It demonstrates inventory logic and lets reviewers repeat the booking flow indefinitely.",
      tradeoff: "Availability is local to the browser, which is clearly labelled as a demo.",
    },
  ],
  flow: {
    title: "The booking funnel and its risks",
    intro: "Each stage has a named risk and a specific design response. These are also the stages I would instrument in production.",
    steps: [
      { label: "Discover", detail: "Hero, trending, weekend picks, mood tiles and venues.", risk: "Too many choices", response: "Mood-based category tiles, a This weekend shelf and a persistent search panel" },
      { label: "Filter and decide", detail: "Search, city, category, date, price and ticket type; five sort options.", risk: "Can't find or share a shortlist", response: "Instant search, saved events and shareable filter URLs" },
      { label: "Select seats", detail: "Interactive SVG map or general admission.", risk: "Wrong seat, tiny targets, no keyboard path", response: "Zoom and pan, price filters and a keyboard-accessible seat list" },
      { label: "Check out", detail: "Summary, fees, promo code, simulated payment.", risk: "Price surprises", response: "One pricing engine so totals never change between steps" },
      { label: "Present the pass", detail: "Printable QR pass and booking history.", risk: "Can't find or show the ticket", response: "My tickets area with printable passes; cancel restores availability" },
    ],
  },
  edgeCases: [
    { scenario: "Two ticketing models in one product", handling: "Assigned-seat events open the seat map; general-admission events skip it, and both converge on the same checkout." },
    { scenario: "Seat maps on a 320px phone", handling: "Zoom and pan controls plus a list view so choosing a seat never depends on pinpoint tapping." },
    { scenario: "Promo codes and fees", handling: "Discounts and service fees are computed by the shared pricing engine, so the summary and confirmation always agree." },
    { scenario: "Keyboard and assistive technology users", handling: "Skip link, labelled controls, a keyboard-accessible seat list and descriptive link text on event cards." },
    { scenario: "Cancelling a booking in the demo", handling: "Seats are returned to the selected performance so the flow can be repeated." },
    { scenario: "Everything from phones to ultrawide screens", handling: "Layouts verified at nine widths from 320px to 1920px." },
  ],
  system: {
    title: "A brand that photographs well and reads clearly",
    body: "A dark, high-contrast theme lets event photography lead while keeping the information layer legible.",
    items: [
      "Display type for headlines, restrained text styles for dates, venues and prices",
      "A single warm accent for primary actions and category labels",
      "Reusable event card: image, category, title, date and time, venue and city, 'From' price, save button",
      "Consistent filter, select and input styling shared by the header, discovery panel and listing",
    ],
  },
  handoff: [
    "Typed event, venue, seat and booking models validated with Zod schemas.",
    "Forms built with React Hook Form so validation and error states are defined once.",
    "Pricing, availability and filter logic are covered by unit tests so UI changes cannot silently alter totals.",
    "Responsive behaviour specified by width, with the nine tested breakpoints recorded.",
  ],
  validation: {
    body: "The journey that matters most, booking, is covered by automated tests and a full responsive pass.",
    items: [
      "Playwright verification of both booking flows",
      "Responsive checks at nine widths from 320px to 1920px",
      "Vitest coverage of shared logic",
      "Lighthouse review for performance and best practices",
    ],
  },
  measurement: {
    note: "A concept with no live traffic. This is the measurement plan I would use if it launched.",
    metrics: [
      { name: "Search-to-event rate", definition: "Share of searches or filtered lists that lead to an event page." },
      { name: "Seat-selection completion", definition: "Share of event views that reach a confirmed seat selection." },
      { name: "Checkout abandonment", definition: "Share of started checkouts that don't produce a confirmation, split by step." },
      { name: "Pass retrieval", definition: "Share of bookings whose pass is opened or printed." },
    ],
    experiments: [
      { hypothesis: "Showing an all-in price on cards reduces checkout drop-off compared with 'From' pricing.", change: "A/B test card pricing format.", metric: "Checkout abandonment" },
      { hypothesis: "On phones, the seat list converts better than the map as the default.", change: "A/B test default seat selection mode on small screens.", metric: "Seat-selection completion" },
      { hypothesis: "A sticky booking summary lowers hesitation at the seat step.", change: "Pin the summary against a version that scrolls away.", metric: "Seat-selection to checkout rate" },
    ],
  },
  outcomes: [
    "Delivered a complete discover-to-pass booking journey for 20 events across five cities.",
    "Built interactive SVG seat maps with zoom, pan, price filters and a keyboard-accessible list.",
    "Unified ticket totals, fees and promo discounts through a shared pricing engine.",
    "Generated printable QR passes and booking history, with demo cancellation restoring availability.",
    "Verified both booking flows with Playwright and checked nine widths from 320px to 1920px.",
  ],
  reflection: {
    learned: [
      "The seat step is where design and engineering are most entangled: interaction, accessibility and data consistency all land on one screen.",
      "Putting price logic in one module is a design decision as much as an engineering one, because it protects user trust.",
      "A rich, specific fictional catalogue forces better decisions than lorem ipsum ever will.",
    ],
    next: [
      "Waitlists and sold-out states with alternative-date suggestions.",
      "Group booking with seats held for a short window.",
      "Real analytics on the funnel above to replace assumptions with data.",
    ],
  },
  gallery: [
    { src: "/projects/afterhours-seat-summary.webp", alt: "AFTERHOURS venue seat map with selected seats and a booking summary", caption: "Seat map with selected seats and a live booking summary" },
    { src: "/projects/afterhours.webp", alt: "AFTERHOURS concert discovery homepage beside a mobile digital ticket with a QR code", caption: "Discovery on desktop and the QR pass on mobile" },
  ],
};
