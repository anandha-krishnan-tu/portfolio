import type { CaseStudy } from "./types";

export const volt: CaseStudy = {
  slug: "volt",
  kind: "Concept",
  headline: "A storefront that lets you build the product, compare it honestly and check out without surprises.",
  summary:
    "A self-initiated e-commerce concept for a fictional premium audio brand. Shoppers discover 12 products, configure the flagship headphones with live pricing, compare specs side by side and place a simulated order that lands in a local order history.",
  meta: {
    role: "Product Designer & Frontend Engineer",
    team: "Solo, self-initiated",
    platform: "Responsive web, 320px to 1920px",
    focus: ["E-commerce UX", "Product configurator", "Comparison design", "Checkout flow", "Brand and imagery", "Test automation"],
  },
  tools: ["Next.js", "React", "TypeScript", "Zustand", "Vitest", "Playwright"],
  stats: [
    { value: "12", label: "Products across 4 categories" },
    { value: "4", label: "Headphone finishes in the live configurator" },
    { value: "4", label: "Checkout steps, from bag to confirmation" },
    { value: "25", label: "Automated tests, plus checks at 9 viewport widths" },
  ],
  problem: {
    statement:
      "Premium audio is a considered purchase. Shoppers need to understand what makes one product different, see it in the finish they will actually own, and trust the total before they pay.",
    points: [
      "Spec sheets are dense, so shoppers can't tell which model fits the way they listen.",
      "Choosing a colour from a swatch is a weak substitute for seeing the product in that finish.",
      "Wishlists and bags that disappear between visits cost sales on considered purchases.",
      "Long checkouts feel riskier than they are, especially when costs appear late.",
    ],
  },
  goals: [
    "Translate specifications into decisions: who each product is for and how it differs.",
    "Let shoppers see the product in their chosen finish with price updating as they customise.",
    "Keep saved items and the bag across visits.",
    "Make checkout feel short, ordered and predictable.",
  ],
  users: [
    {
      name: "The commuter",
      role: "Wants good sound for travel",
      goal: "Find noise cancelling and battery life that suits daily travel.",
      pains: ["Jargon-heavy specs", "Unclear which model is 'the travel one'"],
    },
    {
      name: "The listener",
      role: "Cares about build and finish",
      goal: "Pick the exact finish and accessories before buying.",
      pains: ["Swatches that don't show the product", "Surprise costs for accessories"],
    },
    {
      name: "The comparer",
      role: "Weighs two or three options",
      goal: "See differences at a glance and decide.",
      pains: ["Tables full of identical rows", "Comparing across tabs"],
    },
  ],
  usersNote: "Proto-personas drawn from assumptions about premium audio shoppers, not from interviews.",
  constraints: [
    "No backend: bag, wishlist and orders persist in the browser, so state must survive reloads.",
    "Original product imagery had to be created for 12 products to keep the brand coherent.",
    "The configurator has to stay legible and fast on phones.",
    "Comparison must handle products that don't share every attribute, such as wired versus wireless.",
  ],
  process: [
    {
      phase: "01 Frame",
      title: "A flagship, a system and a clear story",
      body: "The brand story is 'feel every frequency' and the hero product is the H1 Signature. I defined four categories (headphones, earbuds, speakers, accessories) so the catalogue could feel complete without becoming unwieldy.",
      outputs: ["Brand voice", "Catalogue structure", "Flagship product story"],
    },
    {
      phase: "02 Define",
      title: "Decide what helps a shopper choose",
      body: "I wrote the comparison model first: price, finishes, driver size, battery, charging, connectivity, noise cancellation, transparency, weight, water resistance, materials, what's in the box and a plain-language 'best for' row.",
      outputs: ["Comparison attribute set", "Filter and search model", "Four-step checkout structure"],
    },
    {
      phase: "03 Design",
      title: "Black and electric lime, with product as hero",
      body: "A black and lime palette with heavy display type gives the brand confidence, while generous product imagery, short sensory copy and a persistent announcement bar keep the storefront focused.",
      outputs: ["Visual identity", "Original product imagery", "Storefront, product, compare and checkout layouts"],
    },
    {
      phase: "04 Build",
      title: "Configurator, compare and persistence",
      body: "The configurator supports four finishes, multiple product views and optional accessories with live pricing. Filters are searchable and shareable, comparison works side by side, and the wishlist and shopping bag persist.",
      outputs: ["Configurator", "Searchable, shareable filters", "Comparison table", "Persistent wishlist and bag", "Demo checkout with discount codes"],
    },
    {
      phase: "05 Verify",
      title: "Automate the purchase path",
      body: "A suite of 25 automated tests covers the core logic and flows, and the experience was checked at nine viewport widths.",
      outputs: ["25 automated tests", "Nine-width responsive checks"],
    },
  ],
  decisions: [
    {
      title: "Compare by decision, not just by data",
      context: "A long spec table gives every row equal weight, but shoppers care about a few differences.",
      decision: "The comparison page adds a 'Show differences only' toggle and a plain-language 'Best for' row (for example travel, studio, everyday commuting).",
      rationale: "It reduces cognitive load by hiding what's identical and translating specs into who each product suits.",
      tradeoff: "'Best for' copy is editorial and has to be maintained alongside the specs.",
    },
    {
      title: "Finish is part of the URL",
      context: "The finish a shopper chooses should survive a share, a refresh and the journey into the configurator.",
      decision: "Product and configurator links carry the finish (for example Obsidian) as a parameter.",
      rationale: "The product the shopper saw is the product they get, and a configured view can be shared.",
      tradeoff: "Every product link has to carry and validate the parameter.",
    },
    {
      title: "Show the configurator as the main route to the flagship",
      context: "The headline product has four finishes and optional accessories.",
      decision: "A 'Make it yours' section leads straight into the configurator, with live pricing and multiple product views.",
      rationale: "Seeing and pricing their own version increases ownership before checkout begins.",
      tradeoff: "More states to design: finish, view, accessory selection and price all interact.",
    },
    {
      title: "Persistent wishlist and bag with visible counts",
      context: "Considered purchases are completed over several sessions.",
      decision: "Wishlist and bag persist locally, and the header shows their counts with descriptive accessible labels.",
      rationale: "Shoppers can leave and return without losing their shortlist, and the count reassures them.",
      tradeoff: "Local storage means state is per browser, which is acceptable for a demo.",
    },
    {
      title: "A four-step checkout",
      context: "Checkout is where perceived effort matters most.",
      decision: "Checkout is split into four ordered steps with discount codes, shipping options, a confirmation and a local order history.",
      rationale: "Small, labelled steps feel manageable, and surfacing shipping and discounts before the final step avoids late surprises.",
      tradeoff: "More screens than a single-page checkout; step labels and a summary keep it from feeling long.",
    },
  ],
  flow: {
    title: "The shopping funnel and its risks",
    intro: "Each stage is paired with the likely point of hesitation and what the interface does about it.",
    steps: [
      { label: "Discover", detail: "Hero, featured collection, categories, technology story.", risk: "Not sure which product fits", response: "Short sensory taglines, category tiles and spec callouts on the hero" },
      { label: "Choose", detail: "Searchable, shareable filters and side-by-side comparison.", risk: "Spec overload", response: "Show differences only and a plain-language 'Best for' row" },
      { label: "Configure", detail: "Four finishes, views and accessories.", risk: "Can't picture the product", response: "Live visual and price update on every change" },
      { label: "Bag and wishlist", detail: "Persistent across visits with visible counts.", risk: "Losing the shortlist", response: "Local persistence and accessible counts" },
      { label: "Checkout and confirmation", detail: "Four steps with shipping and discount code.", risk: "Late surprises", response: "Costs shown up front; confirmation plus local order history" },
    ],
  },
  edgeCases: [
    { scenario: "Comparing products that don't share attributes", handling: "Wired headphones show 'Wired' for battery and 'Not applicable' for charging time instead of blank cells, and missing data is marked clearly." },
    { scenario: "A comparison where most rows are identical", handling: "A 'Show differences only' option hides identical rows so the real differences stand out." },
    { scenario: "Starting a comparison with nothing selected", handling: "A guided selector lets shoppers add any of the 12 products, with the action disabled until a product is chosen." },
    { scenario: "Empty wishlist or bag", handling: "Counts of zero are announced clearly to assistive technology ('Wishlist, 0 products')." },
    { scenario: "Discount codes and shipping choices", handling: "Handled inside the four-step checkout and reflected in the order confirmation and history." },
    { scenario: "Phones through large desktops", handling: "Responsive layouts checked at nine viewport widths." },
  ],
  system: {
    title: "A bold, small system",
    body: "Contrast and rhythm come from a few strong choices rather than many decorative ones.",
    items: [
      "Black and electric lime palette with heavy all-caps display headings",
      "Consistent product card: image, category, name, tagline, price",
      "Announcement bar, skip link and labelled utility icons in a persistent header",
      "A comparison table with captions, row headers and horizontal scrolling for small screens",
    ],
  },
  handoff: [
    "Typed product catalogue with finish, accessory and pricing rules held in one place.",
    "Zustand stores for bag, wishlist and orders, so UI components stay presentational.",
    "Component states (default, hover, focus, disabled, empty) designed together with the logic they depend on.",
    "Semantic tables, labelled controls and skip links documented as acceptance criteria.",
  ],
  validation: {
    body: "The path from browsing to confirmation is protected by tests.",
    items: ["25 automated tests", "Responsive checks at nine viewport widths", "Manual review of the configurator and comparison states"],
  },
  measurement: {
    note: "A concept with no live traffic. This is the measurement plan I would use at launch.",
    metrics: [
      { name: "Configurator engagement", definition: "Share of product views that open the configurator and change at least one option." },
      { name: "Compare-to-cart rate", definition: "Share of comparison sessions that add a product to the bag." },
      { name: "Bag-to-checkout rate", definition: "Share of bags that start checkout." },
      { name: "Checkout completion by step", definition: "Drop-off across the four steps." },
    ],
    experiments: [
      { hypothesis: "Defaulting to 'Show differences only' speeds up decisions.", change: "A/B test the default state of the toggle.", metric: "Compare-to-cart rate" },
      { hypothesis: "Showing delivery estimates earlier reduces step-two exits.", change: "Move shipping options ahead of address entry against current order.", metric: "Checkout completion by step" },
      { hypothesis: "Surfacing accessories inside the configurator beats a separate accessories page.", change: "Test inline accessory upsell.", metric: "Average order value" },
    ],
  },
  outcomes: [
    "Designed and built a responsive storefront with original product imagery for 12 products across four categories.",
    "Delivered a headphone configurator with four finishes, multiple views, accessories and live pricing.",
    "Shipped searchable, shareable filters, side-by-side comparison and a persistent wishlist and bag.",
    "Created a four-step demo checkout with discount codes, shipping options, confirmation and local order history.",
    "Verified with 25 automated tests and responsive checks at nine viewport widths.",
  ],
  reflection: {
    learned: [
      "Comparison design is mostly about deciding what to hide.",
      "A configurator earns its complexity only if every option visibly changes the product or the price.",
      "Treating 'not applicable' as a real state, rather than an empty cell, makes tables far more trustworthy.",
    ],
    next: [
      "Reviews and Q&A to support the decision stage.",
      "Delivery estimates and stock states for each finish.",
      "Real analytics to test the experiments above.",
    ],
  },
  gallery: [
    { src: "/projects/volt.webp", alt: "VOLT storefront hero featuring the H1 Signature headphones against a black and lime backdrop", caption: "Storefront hero for the H1 Signature in electric lime" },
  ],
};
