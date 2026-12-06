/**
 * All page copy lives here so it can be edited without touching components.
 * Content rules (from the brief): no pricing, financial claims, testimonials,
 * invented locations, medical claims or guaranteed-care promises.
 */

export const copy = {
  hero: {
    headline: ["Life changes.", "Home doesn't have to."],
    tagline: "A better way to grow older.",
  },

  rethinking: {
    eyebrow: "Rethinking aging",
    headline: "When did growing older become synonymous with giving things up?",
    statements: [
      "Our independence.",
      "Our home.",
      "Our friendships.",
      "Our freedom to choose how we live.",
    ],
    closing: "We believe there is a better way.",
  },

  introducing: {
    eyebrow: "Introducing Continuum Lifestyle",
    headline: ["Not a facility.", "A community."],
    paragraphs: [
      "Continuum Lifestyle is a new model of community living where private homes, nature, wellness, meaningful relationships and personalized support come together.",
      "A place to live independently today, with the reassurance that tomorrow's needs can be supported.",
    ],
    caption: "Conceptual illustration",
  },

  lifestyle: {
    eyebrow: "The lifestyle",
    headline: "Live life on your own terms.",
    panels: [
      {
        key: "bringYourHome",
        title: "Bring your home.",
        body: "Enjoy the freedom of motorhome living within a thoughtfully designed community.",
      },
      {
        key: "findYourHome",
        title: "Find your home.",
        body: "Discover a smaller, more manageable private residence without compromising your quality of life.",
      },
      {
        key: "findYourPeople",
        title: "Find your people.",
        body: "Build meaningful friendships, share experiences and enjoy a genuine sense of belonging.",
      },
      {
        key: "findYourBalance",
        title: "Find your balance.",
        body: "Embrace wellness, nature, movement and the freedom to pursue what makes life meaningful.",
      },
    ],
  },

  continuum: {
    eyebrow: "The continuum of living",
    headline: "As life evolves, so does your support.",
    body: "From everyday conveniences to personalized assistance, Continuum Lifestyle is designed around the evolving needs of each individual.",
    levels: [
      { name: "Live", descriptor: "Independent living" },
      { name: "Thrive", descriptor: "Lifestyle assistance" },
      { name: "Support", descriptor: "Supported independence" },
      { name: "Care", descriptor: "Coordinated personal care" },
    ],
    visualNote: "Not a ladder. A continuum — flowing in any direction as life does.",
    servicesLabel: "Services we envision",
    services: [
      "Prepared meals and delivery",
      "Housekeeping and laundry",
      "Gardening and maintenance",
      "Personal concierge",
      "Transportation",
      "Wellness experiences",
      "Daily living assistance",
      "Coordinated personal care",
    ],
    disclosure:
      "Continuum Lifestyle is in concept development. The services above describe an intended vision and are not currently offered. Any personal or regulated care would be subject to applicable licensing and regulation, and its availability cannot be assumed.",
  },

  belonging: {
    headline: ["More than a place to live.", "A place to belong."],
    body: "Because growing older should never mean giving up the things that make life worth living.",
  },

  invitation: {
    eyebrow: "The journey is beginning.",
    headline: "Let's build a better way to grow older.",
    body: "Continuum Lifestyle is taking shape. We welcome conversations with future residents, visionary partners and investors who share our belief in a different way of living.",
    cta: "Connect with us",
    ctaInactive: "Contact details will be shared here soon.",
  },

  footer: {
    tagline: "A better way to grow older.",
    disclosure:
      "Continuum Lifestyle™ is a concept in development. Descriptions and imagery on this site are illustrative and express a vision, not an operating community, property or service. All images are conceptual illustrations and do not depict an existing Continuum Lifestyle property. Nothing here is an offer, a guarantee of services, or medical, financial or legal advice.",
  },
} as const;
