import type { CaseStudy } from "./types";

export const forma: CaseStudy = {
  slug: "forma",
  kind: "Concept",
  headline: "Quiet by design: an editorial studio website where restraint, speed and accessibility are the features.",
  summary:
    "A self-initiated website for a fictional architecture and interior design studio. Original imagery and editorial typography frame six design concepts, three journal articles and a project enquiry demo, delivered as a fast, accessible static site.",
  meta: {
    role: "Brand, UI/UX Designer & Frontend Engineer",
    team: "Solo, self-initiated",
    platform: "Responsive static website",
    focus: ["Art direction", "Editorial layout", "Wordmark", "Content strategy", "Performance", "Accessibility"],
  },
  tools: ["Next.js App Router", "React", "TypeScript", "CSS", "SVG", "WebP", "Playwright", "axe-core", "Lighthouse"],
  stats: [
    { value: "99", label: "Lighthouse performance score on desktop" },
    { value: "91", label: "Lighthouse performance score on mobile" },
    { value: "29", label: "Playwright tests" },
    { value: "9", label: "Viewport widths verified" },
  ],
  problem: {
    statement:
      "An architecture studio sells taste and trust. The site has to let the work lead, feel unhurried, and still load fast and work for everyone, including on a phone in a client meeting.",
    points: [
      "Image-heavy portfolios often ship slow, shift while loading and look different on small screens.",
      "Studios tend to bury the enquiry path behind decorative navigation.",
      "Generic templates make studios indistinguishable; the brand voice has to be recognisably quiet and considered.",
    ],
  },
  goals: [
    "Create a distinctive editorial identity: wordmark, type pairing and an asymmetric grid.",
    "Show projects well on every screen with art-directed imagery, not just scaled-down desktop crops.",
    "Make browsing and enquiring effortless, with shareable project filters and a validated enquiry form.",
    "Hit strong performance and accessibility scores without sacrificing imagery.",
  ],
  users: [
    {
      name: "The prospective client",
      role: "Considering a home or hospitality project",
      goal: "Judge taste and credibility, then start a conversation.",
      pains: ["Slow, image-heavy pages", "Unclear next step", "No sense of the studio's approach"],
    },
    {
      name: "The journalist or collaborator",
      role: "Looking for project details to reference",
      goal: "Find specific projects quickly and share them.",
      pains: ["Projects that can't be linked to", "Filters that reset on refresh"],
    },
  ],
  usersNote: "Proto-personas based on assumptions about the studio's likely audiences, used to prioritise content and flows.",
  constraints: [
    "Static export: no server, so enquiries are simulated and stored in the browser.",
    "Imagery must look intentional at every width, which means separate hero art for desktop and mobile.",
    "Fonts hosted locally to avoid layout shift and third-party requests.",
    "Strong accessibility baseline: skip link, landmarks, keyboard-accessible galleries and tested contrast.",
  ],
  process: [
    {
      phase: "01 Frame",
      title: "Name the feeling before the layout",
      body: "The studio's idea is spaces that speak quietly. That became the design brief: calm, spacious, light-led and unshowy, with copy and motion to match.",
      outputs: ["Brand voice", "Design principles", "Sitemap: Projects, Studio, Services, Journal, Contact"],
    },
    {
      phase: "02 Define",
      title: "Content that can carry a real site",
      body: "Six project concepts across residential, interiors and hospitality, three journal articles and four services gave the site enough depth to need real information architecture, filtering and linking.",
      outputs: ["Project and journal content model", "Archive filters", "Page templates"],
    },
    {
      phase: "03 Design",
      title: "A custom wordmark and an asymmetric editorial grid",
      body: "A bespoke SVG wordmark, an expressive serif italic paired with a clean sans, and an asymmetric grid create an editorial rhythm. Desktop and mobile hero images are composed separately rather than cropped.",
      outputs: ["SVG wordmark", "Type system", "Art-directed hero imagery", "Project and journal layouts"],
    },
    {
      phase: "04 Build",
      title: "Static, lean and accessible",
      body: "A static export with responsive WebP images, locally hosted fonts and per-page SEO metadata. The project archive filters by shareable URLs, and every gallery is keyboard accessible.",
      outputs: ["Static export", "Filterable project archive", "Keyboard-accessible galleries", "Enquiry demo with inline validation"],
    },
    {
      phase: "05 Verify",
      title: "Measure the claims",
      body: "29 Playwright tests, axe-core accessibility checks, nine viewport widths and Lighthouse runs. The homepage scored 99 on desktop and 91 on mobile for performance.",
      outputs: ["29 Playwright tests", "axe-core checks", "Lighthouse report"],
    },
  ],
  decisions: [
    {
      title: "Restraint as the brand",
      context: "Architecture sites often compete on spectacle.",
      decision: "One idea per section, generous whitespace and short, confident copy such as 'Spaces that speak quietly.'",
      rationale: "It reflects the studio's philosophy and keeps attention on the work.",
      tradeoff: "Less room for secondary content, so the information hierarchy had to be tight.",
    },
    {
      title: "Separate hero imagery for mobile and desktop",
      context: "A wide landscape crop loses its subject on a narrow phone screen.",
      decision: "Compose and deliver different hero images per breakpoint.",
      rationale: "The first impression stays intentional on every device.",
      tradeoff: "More assets to produce and optimise.",
    },
    {
      title: "Shareable project filters",
      context: "People send individual projects and filtered lists to partners and clients.",
      decision: "The project archive keeps its filter state in the URL.",
      rationale: "Any view can be linked to, bookmarked and restored.",
      tradeoff: "Filter parsing and invalid-state handling have to be built carefully.",
    },
    {
      title: "Static export with self-hosted fonts",
      context: "A portfolio's first impression is its loading behaviour.",
      decision: "Ship a static export with responsive WebP images and locally hosted fonts.",
      rationale: "Fast, stable loading, with no third-party font requests and no layout shift from late font swaps.",
      tradeoff: "No server logic, so the enquiry form is a clearly labelled simulated demo.",
    },
    {
      title: "Honest about being fictional",
      context: "A believable studio could mislead visitors if it implies real contact details.",
      decision: "Use a clearly fictional address on an example domain and label the form as a demo.",
      rationale: "It keeps the concept credible without deceiving anyone.",
      tradeoff: "A small loss of realism, which is the right trade.",
    },
  ],
  flow: {
    title: "From first impression to enquiry",
    intro: "The site has one job: take a visitor from 'this feels right' to a conversation.",
    steps: [
      { label: "Arrive", detail: "Full-bleed hero with the headline and one calm call to action.", risk: "Slow or jumpy load", response: "Optimised responsive WebP, local fonts and art-directed hero images" },
      { label: "Browse projects", detail: "Selected work, then the full archive.", risk: "Can't find a relevant project", response: "Filterable archive with shareable URLs" },
      { label: "Study a project", detail: "Concept pages with galleries.", risk: "Gallery unusable by keyboard", response: "Keyboard-accessible image galleries" },
      { label: "Understand the studio", detail: "Studio, services and journal.", risk: "No sense of approach", response: "Principles page and short journal articles" },
      { label: "Enquire", detail: "Project enquiry form.", risk: "Errors appear only after submit", response: "Inline validation with a simulated submission stored in the browser" },
    ],
  },
  edgeCases: [
    { scenario: "Keyboard-only navigation", handling: "Skip-to-content link, landmarks and keyboard-accessible galleries." },
    { scenario: "Invalid enquiry input", handling: "Inline validation tells people what to fix before they submit." },
    { scenario: "A filtered project list shared with someone else", handling: "Filter state is held in the URL, so the same view opens for the recipient." },
    { scenario: "Phones and ultrawide screens", handling: "Separate hero imagery per device class and nine verified widths." },
    { scenario: "Search and social previews", handling: "Per-page SEO metadata across the site." },
  ],
  system: {
    title: "Editorial type, custom mark, quiet colour",
    body: "A small number of strong decisions carry the identity.",
    items: [
      "Custom SVG wordmark",
      "Serif display type with italic emphasis paired with a neutral sans for UI text",
      "Asymmetric editorial grid for projects and journal",
      "Warm neutral palette that lets photography provide the colour",
      "Consistent link and call-to-action style: understated text with an arrow",
    ],
  },
  handoff: [
    "Static pages generated from typed content for projects and journal articles.",
    "Image pipeline: responsive WebP sizes defined per layout slot.",
    "Accessibility acceptance criteria verified with axe-core and Playwright.",
    "Performance budget tracked with Lighthouse.",
  ],
  validation: {
    body: "Claims about quality are backed by automated checks and measured scores.",
    items: [
      "29 Playwright tests",
      "axe-core accessibility checks",
      "Lighthouse performance: 99 desktop and 91 mobile on the homepage",
      "Responsive verification at nine viewport widths",
    ],
  },
  measurement: {
    note: "A concept with no live traffic. This is the measurement plan I would use if it launched.",
    metrics: [
      { name: "Enquiry conversion", definition: "Share of visitors who submit the project enquiry form." },
      { name: "Project depth", definition: "Average number of project pages viewed per session." },
      { name: "Core Web Vitals", definition: "Field LCP, CLS and INP on mobile, compared to the lab scores." },
    ],
    experiments: [
      { hypothesis: "'Start a project' converts better than 'Get in touch' on the closing section.", change: "A/B test the closing CTA wording.", metric: "Enquiry conversion" },
      { hypothesis: "Leading with a project rather than the studio statement lifts project depth.", change: "Swap the order of the studio and portfolio sections on the homepage.", metric: "Project depth" },
    ],
  },
  outcomes: [
    "Delivered a distinctive editorial identity with a custom SVG wordmark and art-directed desktop and mobile imagery.",
    "Built a filterable project archive with shareable URLs, six project pages and keyboard-accessible galleries.",
    "Shipped a validated enquiry demo and per-page SEO metadata as a static export with local fonts.",
    "Verified with 29 Playwright tests and nine viewport widths. Homepage Lighthouse performance: 99 desktop, 91 mobile.",
  ],
  reflection: {
    learned: [
      "A strong brand on a small site comes from a few rigorous choices applied everywhere, not from many effects.",
      "Treating performance as a design constraint from day one avoided late compromises on imagery.",
      "Art-directing per breakpoint is more work, but it's the difference between 'responsive' and 'designed'.",
    ],
    next: [
      "Improve mobile performance beyond 91 by tuning image weight and priority loading.",
      "Add a project brief builder to make enquiries richer.",
      "Real analytics to validate the enquiry and project-depth experiments.",
    ],
  },
  gallery: [
    { src: "/projects/forma-cover.webp", alt: "FORMA architecture studio homepage on desktop and mobile featuring a concrete residence and olive tree", caption: "Homepage on desktop and mobile with art-directed hero imagery" },
  ],
};
