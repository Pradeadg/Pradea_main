import type { WorkItem } from "./work";

// English portfolio narrative and early studies from the original FAZCH entry.
const story = {
  subtext:
    "Shopping for matching outfits on mobile, getting a shipping quote and publishing a collection.",
  overviewTitle: "One store, two workflows.",
  overview:
    "FAZCH sells Muslim clothing for men and children, including matching father and son outfits. I designed the storefront in Figma, built it with Next.js and shipped it myself. I defined the shopping and publishing requirements and set the scope of the update.",
  challenge:
    "How can shoppers check sizes, stock and shipping on a small screen while the owner keeps collections up to date independently?",
  researchTitle: "From marketplace comparisons to a store audit.",
  research: [
    "Compared how marketplaces present categories for men and children, stock and payment options.",
    "Audited 18 routes across desktop and mobile, from catalog to checkout.",
    "Mapped the owner’s request to crop photos and schedule content as easily as posting on social media.",
  ],
  insight:
    "Shoppers need to see which shipping quote applies. The owner needs to see which photo will go live. Both need a way to check their choices before committing.",
  validated: [
    "A new destination could appear alongside an old quote.",
    "Product details and the privacy page overflowed narrow screens.",
    "The owner requested manual control over photo cropping.",
  ],
  hypotheses: [
    "Would stock and payment information help shoppers trust an independent store?",
    "Would a three-step checkout make orders easier to complete?",
  ],
  ideationTitle: "Early concepts outside the verified release.",
  ideas: [
    "Father and son sizes on one screen",
    "Estimated arrival date",
    "Guest checkout with instant payment",
    "Cart, customer details, then payment",
  ],
  decisionTitle: "Three decisions that changed the store.",
  decisions: [
    {
      problem:
        "A shopper could edit the destination while checkout still used the previous area and shipping rate.",
      response:
        "I tied the quote to the selected area. Editing the text clears the area, carrier and rate. Checkout waits for a new selection and quote.",
      result:
        "In review, a delayed response could no longer overwrite the latest quote. Arrow keys and Enter selected an area without submitting the form.",
    },
    {
      problem:
        "Shoppers needed to inspect fabric and variants without losing their place in the catalog. Parts of the page were cut off on phones.",
      response:
        "Quick View opens details in the catalog. Variant choices reflect stock, the full-screen gallery supports zoom and the layout fits narrow screens.",
      result:
        "At 320, 375 and 390 px, Buy and Cart were fully visible and tappable on the sample pages. The mobile changes shipped.",
    },
    {
      problem:
        "The owner needed to replace images and schedule posts without repeating edits.",
      response:
        "In Admin, Add or Edit opens a guided editor from list or card view. The owner selects media, crops the image, adds content, previews and publishes.",
      result:
        "Moving a banner preserved its crop. Saving a blog post again preserved its schedule. The banner, style inspiration and blog editors shipped.",
    },
  ],
  solutionTitle: "From storefront to product detail.",
  solution: [
    "I kept the monochrome palette and type hierarchy so shoppers could distinguish product photos, variant choices and buying actions.",
    "The early studies below show the design direction. Public storefront captures follow them.",
  ],
  alt: [
    "Early FAZCH homepage design",
    "Early FAZCH product detail page",
    "FAZCH product detail layout",
    "Responsive FAZCH storefront",
  ],
  outcomeTitle: "18 December 2026 release",
  outcome:
    "Production — The homepage, catalog, sign-in and Admin passed read-only checks in Chromium. Text reviews and ratings were available. Review photos, voting and photo moderation remained restricted.",
  validation:
    "Verification covered 52 unit and API tests, 28 browser tests and 3 bundle checks. Local checkout, stock and webhook tests used synthetic data. They involved no real payments or changes to live customer records.",
  staging:
    "Staging — The owner account and authentication factor were verified. Sign-in through to the Dashboard remained unconfirmed. Production still used the existing Admin login.",
  nextSteps: [
    "Measure how often shoppers successfully select a shipping area.",
    "Separate adding to cart from starting checkout before measuring completion.",
    "Compare successful publishing attempts before and after the editor update.",
  ],
  learning:
    "When someone changes a choice, I need to decide what to clear and what to preserve. A new destination invalidates the old quote. Moving a banner should preserve the crop.",
};
const visuals = [
  ["fazch-cover2.png", 2557, 1724],
  ["fazch-pdp.png", 1082, 762],
  ["fazch-pdp2.jpg", 1920, 1080],
  ["fazch-cover1.jpg", 1920, 1080],
] as const;
const number = (index: number) => String(index + 1).padStart(2, "0");
export const fazch: WorkItem = {
  id: "fazch",
  slug: "fazch",
  title: "FAZCH",
  outcome: "Mobile shopping & store publishing",
  tagline: story.subtext,
  category: "Product Design",
  period: "2025–2026",
  clientOrContext: "Muslim fashion e-commerce",
  role: "Product Designer & AI-Assisted Developer",
  status: "Pre-launch",
  featured: true,
  verified: true,
  imageAccent: "from-amber-500/20 via-orange-600/10 to-transparent",
  overview:
    "I scoped the update around two everyday tasks. Shoppers needed a shipping price they could trust, and the owner needed to publish collections independently.",
  problem: story.challenge,
  solution: story.insight,
  deliverables: ["Mobile storefront", "Shipping selection", "Content editors"],
  metrics: [],
  tags: ["E-Commerce", "Next.js", "Product Design"],
  productUrl: "https://fazchnew.vercel.app/",
  media: {
    kind: "image",
    ref: "/projects/fazch/fazch-cover.png",
    alt: "FAZCH fashion storefront for men and children",
  },
  caseStudyHref: "/work/fazch",
  features: [],
  caseStudy: {
    overview: {
      heading: story.overviewTitle,
      lead: story.overview,
      body: "Tools and integrations include Figma, Next.js, Tailwind CSS, TypeScript and the Midtrans API.",
    },
    challenge: {
      heading: "Checking the details on a phone",
      lead: story.challenge,
      body: "A shopper changing a destination needs a fresh quote. An owner moving a banner expects the chosen crop to stay in place.",
    },
    discovery: {
      heading: story.researchTitle,
      items: story.research.map((description, i) => ({
        number: number(i),
        title: ["Marketplace patterns", "Store audit", "Owner workflow"][i],
        description,
      })),
    },
    coreInsight: {
      heading: "Core Insight",
      quote: story.insight,
      attribution: "FAZCH store audit and owner requirements",
    },
    findingsVsHypotheses: {
      heading: "What I observed and what remains open",
      findingsLabel: "Audit findings and owner feedback",
      findings: story.validated,
      hypotheses: story.hypotheses,
    },
    exploration: {
      heading: story.ideationTitle,
      items: story.ideas.map((summary, i) => ({
        number: number(i),
        title: [
          "Matching outfits",
          "Delivery",
          "Guest orders",
          "Checkout sequence",
        ][i],
        summary,
      })),
    },
    designDecisions: {
      heading: story.decisionTitle,
      pairs: story.decisions.map((pair, i) => ({ number: number(i), ...pair })),
    },
    solution: {
      heading: story.solutionTitle,
      lead: story.solution.join(" "),
      media: visuals.map(([file, width, height], i) => ({
        src: "/projects/fazch/" + file,
        width,
        height,
        fit: "contain",
        alt: story.alt[i],
        caption: "Early design study · " + story.alt[i],
      })),
    },
    currentStatus: {
      heading: "What has been verified",
      statusBadge: "Pre-launch",
      body: "The public storefront review covered browsing and color selection. Checkout, payments and commercial outcomes were not verified.",
      details: [
        story.outcomeTitle + " · Historical label: “Live Product”. This technical record does not establish a commercial launch.",
        story.outcome, story.validation, story.staging,
      ],
    },
    nextSteps: {
      heading: "What to measure next",
      items: story.nextSteps.map((description, i) => ({
        number: number(i),
        title: ["Shipping area", "Checkout completion", "Publishing"][i],
        description,
      })),
    },
    keyTakeaway: {
      heading: "Key Takeaway",
      quote: story.learning,
      attribution: "Adam Teja · FAZCH",
    },
  },
};
