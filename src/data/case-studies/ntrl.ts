import type { CaseStudy } from "./types";

// ADD (optional): real numbers once you have them, for example active users, coaches onboarded,
// store ratings, time saved for coaches, check-in completion. Only add figures you can stand behind.

export const ntrl: CaseStudy = {
  slug: "ntrl",
  kind: "Shipped product",
  headline: "One product, four surfaces: a coaching ecosystem across web, admin, coach and a 60+ screen mobile app.",
  summary:
    "An end-to-end digital fitness platform I designed and built: a public website, an admin portal, a coach portal and a production mobile app for nutrition, training, check-ins and progress tracking, released on the Apple App Store and Google Play.",
  meta: {
    role: "Full Stack Developer, Web Designer & Developer, Mobile Designer & Developer",
    team: "Remote engagement",
    platform: "Web, admin and coach portals, iOS and Android",
    focus: ["Product design", "Mobile UX", "Design system", "Role-based portals", "Frontend and mobile development", "Store release"],
  },
  tools: ["React", "React Native", "TypeScript", "Figma", "GitHub", "Vercel"],
  stats: [
    { value: "60+", label: "Mobile screens designed and developed" },
    { value: "4", label: "Surfaces: website, admin, coach portal, mobile app" },
    { value: "2", label: "Store releases: Apple App Store and Google Play" },
    { value: "7 mo", label: "January to July 2026, design to release" },
  ],
  problem: {
    statement:
      "Coaching only works when the coach, the client and the business can all see the same picture. That meant designing one coherent product for three different audiences, not three separate tools.",
    points: [
      "Clients need a simple daily companion for nutrition, training, check-ins and progress.",
      "Coaches need to review client progress and respond without wrestling with spreadsheets or chat threads.",
      "Admins need oversight of the platform and its people.",
      "A public website has to explain the offer and lead people to the app.",
    ],
  },
  goals: [
    "Design a consistent experience across web and mobile so the product feels like one thing.",
    "Give each role an interface shaped around its job, rather than one interface with permissions bolted on.",
    "Make the daily client loop (log, train, check in, see progress) fast on a phone.",
    "Ship to both app stores with production quality.",
  ],
  users: [
    {
      name: "Clients",
      role: "People following a coaching plan",
      goal: "Know what to do today and see that it's working.",
      pains: ["Plans scattered across tools", "No clear view of progress"],
    },
    {
      name: "Coaches",
      role: "Deliver nutrition and training guidance",
      goal: "Review check-ins and adjust plans efficiently.",
      pains: ["Manual tracking", "Little visibility into client consistency"],
    },
    {
      name: "Admins",
      role: "Run the platform",
      goal: "Manage coaches, clients and content.",
      pains: ["No single place to oversee operations"],
    },
  ],
  usersNote: "Roles reflect the portals and surfaces the product shipped with.",
  constraints: [
    "Four surfaces had to share a visual language while serving very different jobs.",
    "The mobile app had to be production-ready for store review on both platforms.",
    "A single person owned design and implementation across web and mobile.",
    "Remote delivery, so decisions and handoffs needed to be written down clearly.",
  ],
  process: [
    {
      phase: "01 Frame",
      title: "Start from the roles",
      body: "I organised the product around who uses it: client, coach and admin. That gave each surface a clear purpose and kept the public website focused on one job, which is explaining the offer.",
      outputs: ["Role map", "Surface map", "Scope per release"],
    },
    {
      phase: "02 Design",
      title: "Design the system, then the screens",
      body: "Shared foundations in Figma (colour, type, spacing, components) kept the website, portals and app consistent. The mobile app grew to more than 60 screens, covering nutrition, training, check-ins and progress tracking.",
      outputs: ["Figma foundations and components", "60+ mobile screens", "Website and portal layouts"],
    },
    {
      phase: "03 Build",
      title: "Web in React, mobile in React Native",
      body: "I built the public website, admin portal and coach portal in React and TypeScript, and the mobile app in React Native, so the same design decisions could be implemented directly rather than translated across a handoff.",
      outputs: ["Public website", "Admin portal", "Coach portal", "React Native app"],
    },
    {
      phase: "04 Release",
      title: "From simulator to store",
      body: "The app was prepared, tested and released to the Apple App Store and Google Play.",
      outputs: ["App Store release", "Google Play release"],
    },
  ],
  decisions: [
    {
      title: "Separate surfaces for separate jobs",
      context: "Clients, coaches and admins have different goals and frequency of use.",
      decision: "A mobile app for clients, a coach portal for guidance and review, an admin portal for operations, and a public website for the offer.",
      rationale: "Each interface can be shaped around the job it serves, and complexity stays out of the screens people use daily.",
      tradeoff: "More surfaces to build and keep visually consistent, which a shared system addresses.",
    },
    {
      title: "One design system across web and mobile",
      context: "Four interfaces built by one person risk drifting apart.",
      decision: "Define foundations and components once in Figma and reuse them in web and React Native.",
      rationale: "Consistency and speed: decisions are made once and implemented directly.",
      tradeoff: "Time invested up front before the first screen ships.",
    },
    {
      title: "Design and build by the same person",
      context: "Handoff is where design intent tends to be lost.",
      decision: "I owned both design and implementation for each surface.",
      rationale: "No gap between what was designed and what shipped, and technical constraints shaped the design early.",
      tradeoff: "Fewer built-in second opinions, so deliberate self-review and QA matter more.",
    },
  ],
  system: {
    title: "A shared foundation for four surfaces",
    body: "Foundations first, then the product-specific patterns.",
    items: [
      "Colour, type and spacing foundations defined in Figma",
      "Reusable components for lists, cards, forms and progress views",
      "Mobile patterns for logging, check-ins and progress tracking",
      "Responsive layouts for website, admin and coach portals",
    ],
  },
  handoff: [
    "Figma was the source of truth, and I implemented the designs myself in React and React Native.",
    "Code kept in GitHub with the web surfaces deployed on Vercel.",
    "TypeScript across web and mobile for shared data shapes and fewer integration errors.",
    "Production builds prepared for App Store Connect and Google Play Console.",
  ],
  outcomes: [
    "Designed and developed the complete platform: public website, admin portal, coach portal and mobile app.",
    "Designed and developed more than 60 mobile screens.",
    "Released the production app on the Apple App Store and Google Play.",
  ],
  reflection: {
    learned: [
      "Owning design and implementation end to end makes trade-offs visible early, because every design choice has an immediate cost you can see.",
      "A design system pays for itself fastest when one person is responsible for four surfaces.",
      "Store release is a design problem too: onboarding, permissions and empty states all have to be ready before review.",
    ],
    next: [
      "Instrument the daily client loop to see where people drop off.",
      "Coach-side analytics on client consistency.",
      "Accessibility audit across mobile and web surfaces.",
    ],
  },
  gallery: [
    { src: "/projects/ntrl.webp", alt: "NTRL website showing the coaching hub and its progress, nutrition, training and check-in screens", caption: "The coaching hub with progress, nutrition, training and check-in screens" },
  ],
};
