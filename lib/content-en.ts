import { projectAssets, ukCopy, type Copy, type Lang } from "@/lib/content";

const enCopy: Copy = {
  nav: {
    services: "Services",
    work: "Work",
    process: "Process",
    faq: "FAQ",
    contact: "Contact",
  },
  cta: "Discuss a project",
  hero: {
    eyebrow: "Vitalii Prytula · frontend developer",
    title: "Websites that help your business get inquiries",
    text: "I build landing pages, online stores and web apps with React and Next.js. First we define what the site should do for your business, then agree on scope, price and timeline, and I launch the finished project.",
    primary: "Get a project estimate",
    secondary: "See my work",
    facts: [
      { value: "since 2022", label: "working with clients" },
      { value: "Next.js, React · TypeScript", label: "main stack" },
      { value: "UA / EN", label: "Ukrainian and English" },
    ],
  },
  services: {
    title: "Services and pricing",
    lead: "Starting prices. The exact scope is set after a short description of your task.",
    youGet: "You get",
    forWhom: "Who it's for",
    example: "Example",
    items: [
      {
        title: "Landing page or business-card site",
        price: "from 8,000 UAH",
        forWhom: "For services, events, small businesses and new product launches.",
        example: 1,
        you: [
          "A clear structure: what you offer and what the visitor should do next",
          "Fast loading and a mobile-first layout",
          "A request form that lands in your Telegram or inbox",
        ],
      },
      {
        title: "Online store on Next.js",
        price: "from 35,000 UAH",
        forWhom: "For those who outgrew a site builder or need custom logic.",
        example: 0,
        you: [
          "Catalog, search, cart, user account",
          "Database (Supabase) and API integrations",
          "Two interface languages if you sell beyond Ukraine",
        ],
      },
      {
        title: "Web app or dashboard",
        price: "from 40,000 UAH",
        forWhom: "For internal tools, CRMs, data panels and MVPs.",
        example: 2,
        you: [
          "An interface that is comfortable to use every day",
          "Type-safe code that is easy to extend",
          "A working MVP you can put in front of users",
        ],
      },
      {
        title: "Site refresh or migration",
        price: "from 600 UAH/hour or from 15,000 UAH per package",
        forWhom: "For sites that are slow, confusing or built in a hurry.",
        example: 0,
        you: [
          "A code audit and a list of what is worth changing",
          "Migration to Next.js without losing content",
          "A cleaner structure so future changes cost less",
        ],
      },
    ],
  },
  why: {
    title: "What you get when you work with me",
    items: [
      {
        title: "Results you can see in your business",
        text: "First we define what should change for your business after launch, then we pick the solution.",
      },
      {
        title: "Always know what's happening",
        text: "Tasks, deadlines and changes are written down. You always see what is done, what is in progress and what is next.",
      },
      {
        title: "Code you can keep building on",
        text: "4+ years in frontend, 2+ of them with React and Next.js. I led frontend at a volunteer organization, ran code reviews and mentored junior developers, so I write code that's easy to maintain and build on.",
      },
    ],
  },
  about: {
    title: "About me",
    text: "I'm Vitalii, a frontend developer. I build websites and web apps with React, Next.js and TypeScript. On the volunteer project BazaTrainee I led the frontend team: reviewed code and helped junior developers. Written communication works best for me: Telegram or email.",
    alt: "Vitalii Prytula",
  },
  ai: {
    title: "How I use AI",
    items: [
      {
        title: "Less time on routine",
        text: "I use AI tools to draft boilerplate code, which leaves more time for the logic and details of your project.",
      },
      {
        title: "An extra check",
        text: "AI helps me look for bugs and weak spots in the code. It adds to manual review and does not replace it.",
      },
      {
        title: "I stay responsible",
        text: "I review and test everything that goes into the project, and I answer for the result.",
      },
    ],
  },
  work: {
    title: "Work",
    lead: "Each case shows the task, what I did and what it changed. Every service has an example.",
    demo: "Demo",
    code: "Code",
    outcome: "Result",
    items: [
      {
        name: "SVAROCK",
        kind: "Rock merch online store",
        problem:
          "The store ran on a site builder, so a second language, new catalog sections and navigation changes all needed workarounds.",
        solution: [
          "Moved the store to Next.js and rebuilt navigation: catalog sections from clothing to tickets, a blog and search",
          "Added two interface languages with separate page URLs for Ukrainian and English",
          "Built the cart, favorites, customer login and a payment and delivery page",
          "Connected Supabase for products and accounts",
        ],
        result:
          "Shoppers quickly find the right category through the menu or search and see price and sizes right in the catalog. The owner got a store that can grow without site-builder limits.",
        fit: "A good fit if your store has outgrown a site builder or needs custom logic.",
        stack: ["Next.js", "TypeScript", "Tailwind", "next-intl", "Supabase"],
        ...projectAssets.svarock,
      },
      {
        name: "Chat Application",
        kind: "Landing page for an online service",
        problem:
          "A chat service needed a page that explains to businesses within seconds why they need the product, and leads visitors to sign up.",
        solution: [
          "Built the page around a sales flow: offer, benefits, use cases, testimonials, call to action",
          "Put the main benefit, a start button and social proof (customer count and rating) on the first screen",
          "Repeated the start button at the end of the page and made the layout mobile-friendly",
        ],
        result:
          "Visitors understand what the product is and who it's for from the first screen, then see benefits and testimonials. The start button is at the top and the bottom, so nobody has to look for it.",
        fit: "A good fit if you need a landing page for a service, product or launch.",
        stack: ["Landing page", "Product showcase", "CTA"],
        ...projectAssets.chatApplication,
      },
      {
        name: "VIN Decoder",
        kind: "Web app on open data",
        problem:
          "Decoding a car's VIN through the government NHTSA API means dealing with a raw technical response, which is awkward for regular people.",
        solution: [
          "Built a form that validates the VIN before the request, so invalid codes are never sent",
          "Turned the API response into a readable list of specs and a separate reference of parameters",
          "Replaced technical errors with clear messages and kept the three latest checks",
          "Made the interface work on screens from phone to desktop",
        ],
        result:
          "Users enter a VIN and get a readable breakdown instead of a technical response. They can return to recent checks without typing the code again.",
        fit: "A good fit if you need a web app or dashboard that works with data through an API.",
        stack: ["React", "TypeScript", "NHTSA API"],
        ...projectAssets.vinDecoder,
      },
      {
        name: "Everything That Moves",
        kind: "Website with 3D and animation",
        problem:
          "A Baza Trainee Ukraine team project about animation needed a site that shows motion instead of just describing it, while staying easy to use on a phone.",
        solution: [
          "An animated first screen with a 3D character and moving elements",
          "Animation serves the content: text and navigation stay readable",
          "Responsive layout for phone and desktop, deployed on Vercel",
        ],
        result:
          "The site is memorable from the first screen, and the content stays clear on any device. It shows how motion can strengthen a brand instead of distracting from it.",
        fit: "A good fit if you want your site to stand out with animation and motion.",
        stack: ["Next.js", "TypeScript", "Animation", "Vercel"],
        ...projectAssets.everythingMoves,
      },
      {
        name: "Stock content platform",
        kind: "Client MVP",
        problem:
          "The client wanted to launch a platform of design assets (UI kits, icons, templates, logos) with a learning track and gamification, while part of the logic was still being refined in Figma.",
        solution: [
          "Built the asset catalog and asset detail page with Next.js and TypeScript",
          "Laid out the structure for the learning track and tasks so they can be added without rework",
          "Held off on registration until its logic was approved, so the client wouldn't pay for the same work twice",
          "Deployed on Vercel so the product could be shared by link",
        ],
        result:
          "The client got a working MVP that can be opened and shown to people right now, plus a foundation for the learning track and gamification.",
        fit: "A good fit if you need an MVP to test an idea before a big investment.",
        stack: ["Next.js", "TypeScript", "Supabase", "Tailwind v4"],
        ...projectAssets.stockPlatform,
      },
    ],
  },
  process: {
    title: "How we work",
    items: [
      {
        title: "1. Brief and estimate",
        text: "You describe the task, I ask clarifying questions and come back with a plan, timeline and price.",
      },
      {
        title: "2. Design and development",
        text: "I work in stages and show interim results so changes happen early, not at the end.",
      },
      {
        title: "3. Launch and support",
        text: "I deploy, test on different devices, hand over access and stay in touch.",
      },
    ],
  },
  testimonials: {
    title: "People I have worked with",
    items: [
      {
        quote:
          "Vitalii joined the development of social projects as a volunteer frontend developer and gradually took on more complex work. He contributed to a military fundraiser landing page, a site with user registration and a CRM project. He learns carefully and consistently, takes responsibility and does not let the team down. I confidently recommend him for future work.",
        author: "Olha Ivanova",
        role: "Founder, Baza Educat · Baza Skill · volunteer project",
      },
      {
        quote:
          "I had the opportunity to work with Vitalii on volunteer projects as a team lead and frontend developer. He proved to be responsible and professional, and saw processes through to completion. He is open to new ideas and ready to help solve team challenges. Working with him is comfortable and clear, and I am confident he will be a valuable asset to future projects.",
        author: "Natalia Mahera",
        role: "Frontend developer · volunteer project",
      },
    ],
  },
  notFor: {
    title: "What matters before we start",
    items: [
      "We start by defining together what the site should do for your business",
      "We agree on scope and timeline before any work begins",
      "I create an original design or work with yours, as long as you own the rights",
    ],
  },
  faq: {
    title: "FAQ",
    items: [
      {
        q: "How much does it cost?",
        a: "It depends on scope. After a short description of the task I give you a price and timeline before work starts, with no hidden extras.",
      },
      {
        q: "How do we communicate?",
        a: "Mostly in writing: Telegram or email. Nothing gets lost and both sides have a record of what was agreed. A call is possible when needed.",
      },
      {
        q: "Can the scope change mid-project?",
        a: "Yes. If a change goes beyond what we agreed, I write down how it affects timeline and cost and we decide together.",
      },
      {
        q: "What happens after launch?",
        a: "You receive the code, access and short instructions. I can help with changes and further development if needed.",
      },
      {
        q: "Do you work with existing sites?",
        a: "Yes. I can refresh the design, speed the site up or migrate it to Next.js.",
      },
      {
        q: "Can I get a cheaper option?",
        a: "Yes, the simplest lever is scope. For example, start with a landing page and add the store later. Tell me your budget and I'll say what is realistic for it.",
      },
      {
        q: "Is SEO included in development?",
        a: "Basic technical SEO is included: meta tags, responsive layout, fast loading, sitemap. Copywriting, keywords and promotion are discussed separately.",
      },
      {
        q: "Can we talk before a detailed technical brief exists?",
        a: "Yes. Describe the business task, the current situation and the target deadline. I'll ask follow-up questions and suggest the next practical step.",
      },
      {
        q: "What happens after my request?",
        a: "I reply within a day with questions or an estimate. Once we agree, I send a written page plan, scope and timeline.",
      },
    ],
  },
  contact: {
    title: "Let's discuss your project",
    text: "Send a few sentences about the task: what the business is, what is not working and what result you expect. I'll choose the right format and reply with questions or an estimate.",
    email: "Write by email",
    telegram: "Write on Telegram",
    note: "I usually reply within a day.",
    privacy: "Privacy policy",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    start: {
      title: "What you get at the start",
      items: [
        "A page plan and structure before work begins",
        "Agreed scope in writing",
        "An approximate timeline",
        "Basic technical SEO built in",
      ],
    },
    form: {
      title: "Or send a short brief",
      name: "Your name",
      type: "What you need",
      details: "Describe the task",
      deadline: "Preferred deadline",
      budget: "Budget",
      auditOption: "Project consultation",
      budgetOptions: [
        "Not sure yet",
        "8,000–25,000 UAH: landing page or business-card site",
        "35,000–90,000 UAH: online store",
        "40,000–120,000 UAH: web app or dashboard",
      ],
      placeholders: {
        name: "How should I address you",
        details: "What the business is, what you want to get, what already exists",
        deadline: "For example: by the end of the month",
        contact: "Email or Telegram handle so I can reply",
      },
      submit: "Send brief",
      hint: "The brief will be sent to pritula.vitaly94@gmail.com.",
      copied: "Brief copied.",
      sent: "The brief was sent successfully.",
      error: "Couldn't send the brief. Please try again or write by email.",
      subject: "Project request from the website",
      bodyIntro: "Hi! I'd like to discuss a project.",
      labels: {
        name: "Name",
        type: "Task type",
        details: "Description",
        deadline: "Deadline",
        contact: "Email or Telegram",
      },
    },
  },
  footer: "Vitalii Prytula · frontend developer",
};

export const copy = { uk: ukCopy, en: enCopy } satisfies Record<Lang, Copy>;
