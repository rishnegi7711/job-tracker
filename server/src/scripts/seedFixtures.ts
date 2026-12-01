// Dev seed fixtures: made-up companies and job postings for one test user.
// No prompt-injection postings here. Recruiters may see this data; injection
// cases belong in the eval set.

export type FitGuess = "strong" | "partial" | "weak";

export type SeedFixture = {
  company: string;
  role: string;
  // Claude's guess, not an eval label. Do not import into evals.
  agentGuessFit: FitGuess;
  postingText: string;
  notes?: string;
};

// Pay, location and benefits, one unique paragraph per company.
const OFFERS: Record<string, string> = {
  Pebblecart:
    "A salary of £55,000 to £68,000, remote within the UK with a monthly team day in Bristol, 28 days of holiday plus bank holidays, a £1,000 yearly learning budget, and a free grocery delivery every week from one of our shops.",
  Copperwick:
    "£60,000 to £72,000, a four-day week at full pay, fully remote within two hours of London, profit share paid twice a year, and a new laptop of your choice. We do not track hours, only outcomes.",
  Slatebird:
    "£52,000 to £64,000, hybrid with two days a week in our Leeds office, private health insurance, free physiotherapy sessions at partner clinics, and 26 days of holiday rising with each year of service.",
  Junipeak:
    "£58,000 to £70,000 plus share options, remote across Europe, a yearly gear allowance of £600, two paid volunteering days, and a company trip to the mountains every autumn.",
  Driftmoor:
    "£57,000 to £69,000, hybrid from our Felixstowe or London offices, a 10% pension contribution, enhanced parental leave, and a quiet-hours policy that keeps afternoons free of meetings.",
  Kettlebright:
    "£50,000 to £63,000, hybrid with Tuesdays and Thursdays in Manchester, a monthly cookbook or kitchen allowance, cycle-to-work scheme, and 27 days of holiday with your birthday off.",
  Brambleway:
    "£48,000 to £58,000, fully remote, 30 days of holiday, a pension contribution of 8%, and a real say in which charities get our free plans. Part-time hours are welcome for this role.",
  Hollowquay:
    "£62,000 to £75,000, remote-first with an optional Birmingham hub, a £1,500 conference budget, private medical cover for your family, and dedicated time each sprint for documentation and tooling.",
  Thistleforge:
    "£65,000 to £80,000 plus equity, remote across the UK and Netherlands, paid time to contribute to open-source projects, a home office stipend of £800, and an annual team offsite.",
  Lumenfold:
    "£50,000 to £61,000, remote with occasional hospital visits to watch learners use the product, a 7% pension, mental health support through a dedicated provider, and flexible start and finish times.",
  Tallowpine:
    "€60,000 to €74,000, remote within European time zones, a structured onboarding programme of our own making, 25 days of holiday plus local public holidays, and an annual wellbeing budget.",
  Quillmarsh:
    "£56,000 to £67,000, remote with an optional desk in a Glasgow co-working space, a books and subscriptions allowance, sabbatical leave after four years, and a monthly writing afternoon.",
  Cindervale:
    "£54,000 to £66,000, hybrid from Norwich two days a week, an annual bonus of up to 10%, discounted pet and home insurance, and a dedicated learning day every month.",
  Gannetry:
    "£55,000 to £67,000, remote-first with optional time in Aberdeen, a 9% pension, enhanced sick pay, and an annual visit to a working harbour to meet the crews who use our product.",
  Sorrelbank:
    "£60,000 to £72,000, hybrid from Belfast or Edinburgh, a defined-benefit-style pension top-up, a 35-hour week, and support for security certifications if you want them.",
  Tidewren:
    "£46,000 to £56,000, hybrid from Falmouth or remote in the South West, free surf lessons all year, flexible hours around the tides, and 25 days of holiday plus a winter shutdown week.",
  Plinthwork:
    "£48,000 to £58,000, hybrid from our Nottingham office, a company car allowance for site visits, health cash plan, and paid training towards modern Angular certifications.",
  Tarnwhistle:
    "£53,000 to £64,000, remote within the UK, two free cinema tickets a week at any partner venue, a 6% pension, and a calm on-call rota shared across eight engineers.",
  Carrowmere:
    "£105,000 to £125,000, hybrid from Reading one day a week, a 12% pension, a leadership coaching budget, and a dedicated principal-level peer group for support.",
  Fennimoor:
    "£58,000 to £70,000, remote within the UK and Ireland, free premium membership for you and a friend, a home office budget, and a no-meetings Wednesday.",
  Burnetfield:
    "£62,000 to £76,000, hybrid from Liverpool, a generous on-call allowance, private dental cover, and certification support for Kubernetes or cloud exams.",
  Velloway:
    "£52,000 to £63,000, hybrid from our Bristol workshop, a cargo bike on loan, carbon-neutral business travel only, and 28 days of holiday.",
  "Dunlark Systems":
    "£55,000 to £66,000, hybrid from Cardiff, a share scheme for all staff, site visits to solar farms twice a year, and an electric vehicle salary sacrifice scheme.",
  "Mossgate Data":
    "£58,000 to £70,000, fully remote, a 4.5-day week in summer, a training budget for analytics courses, and quarterly in-person planning weeks in London.",
  Orrinwick:
    "£64,000 to £78,000, remote across the UK, on-call paid per shift, a hardware budget refreshed every three years, and a 30-day sabbatical after five years.",
  Halyardine:
    "£115,000 to £135,000, hybrid from Southampton, a charter week on one of our partner boats every year, an executive coaching budget, and generous relocation support.",
  Brackenlume:
    "£57,000 to £69,000, hybrid from Milton Keynes, smart lighting kit for your home, private medical insurance, and a Friday afternoon slot for experiments.",
  Gorsewell:
    "£50,000 to £60,000, hybrid from Swansea, a local government-style pension, flexible working including compressed hours, and time off to volunteer with housing charities.",
  Quenmoor:
    "£53,000 to £64,000, remote with quarterly field days riding along with engineers, a device lab at home with test equipment, and a performance bonus tied to app stability.",
  "Larchwell Bio":
    "£55,000 to £67,000, hybrid three days a week in Cambridge, an employee share option scheme, subsidised lunches in our lab canteen, and paid time to attend scientific talks.",
  "Ombrelle Systems":
    "£110,000 to £140,000, hybrid from Oxford, a conference travel budget for top venues, dedicated GPU time for exploratory work, and support for joint academic appointments.",
  Fallowmere:
    "£70,000 to £85,000, hybrid from Edinburgh three days a week, a final-salary-style pension top-up, an annual bonus, and paid professional exams.",
  Skerrigan:
    "£56,000 to £68,000, on site in our Sheffield lab four days a week, field trips to bridges and tunnels, safety training paid for, and a fully equipped electronics bench.",
  Wickerlane:
    "£60,000 to £72,000, remote within the UK, free subscriptions for families you know, an annual children's book allowance, and term-time flexible hours for parents.",
  Teaselworks:
    "£68,000 to £82,000, hybrid from London, a quarterly hack week, cloud cost savings shared as a team bonus, and a retail discount programme with our customers.",
  "Corvane Dynamics":
    "£62,000 to £76,000, on site in Oxfordshire at our test field, equity in an early-stage company, paid travel to customer solar sites, and an outdoor kit allowance.",
  Hartwhistle:
    "A base salary of £150,000 to £200,000 plus a significant performance bonus, on site in central London, catered meals, and an annual hardware and research budget.",
  Glimmerdock:
    "£48,000 to £60,000, hybrid from our Brighton studio, royalties on titles you ship, a games library allowance, and a strict no-crunch policy with overtime paid back as time off.",
  Maplewhit:
    "£58,000 to £70,000, hybrid from London two days a week, a monthly savings bonus matched into your own account, free financial coaching, and 27 days of holiday.",
  "Fernhollow Labs":
    "£50,000 to £62,000, hybrid from Norfolk with field visits to partner farms, a research publication bonus, wellies provided, and support for continuing academic collaborations.",
};

function posting(
  company: string,
  about: string,
  role: string,
  requirements: string[],
  niceToHaves: string[],
): string {
  const offer = OFFERS[company];
  if (!offer) throw new Error(`No offer paragraph for ${company}`);
  return [
    `About ${company}`,
    about,
    "",
    "The role",
    role,
    "",
    "What you'll need",
    ...requirements.map((r) => `- ${r}`),
    "",
    "Nice to have",
    ...niceToHaves.map((n) => `- ${n}`),
    "",
    "What we offer",
    offer,
  ].join("\n");
}

export const SEED_FIXTURES: SeedFixture[] = [
  // ---------- strong: React/TypeScript frontend or full-stack, mid-level ----------
  {
    company: "Pebblecart",
    role: "Frontend Engineer",
    agentGuessFit: "strong",
    notes: "Referred by a former colleague. Recruiter replied within a day.",
    postingText: posting(
      "Pebblecart",
      "Pebblecart builds online storefronts for independent grocers. Around 900 shops use us to take orders, manage stock and arrange local delivery. We are a team of 45, mostly remote across the UK and Ireland, and we ship small changes many times a day.",
      "You will join the storefront squad and own the customer-facing ordering flow, from browsing aisles to checkout. You will work closely with a product designer and a backend engineer, turn rough ideas into working screens, and help us keep the app fast on cheap phones and patchy connections.",
      [
        "Three or more years building production web apps with React",
        "Comfortable writing strict TypeScript and modelling data with types",
        "Experience fetching and caching server data, ideally with TanStack Query or similar",
        "A habit of writing component tests with Testing Library or Vitest",
        "Care for performance budgets, lazy loading and image optimisation",
      ],
      [
        "Experience with payment flows or Stripe Elements",
        "Interest in grocery, retail or local delivery",
      ],
    ),
  },
  {
    company: "Copperwick",
    role: "Full-Stack Engineer",
    agentGuessFit: "strong",
    postingText: posting(
      "Copperwick",
      "Copperwick makes bookkeeping and invoicing software for small creative agencies. Our customers are design studios and video teams who hate spreadsheets. We are profitable, bootstrapped and deliberately small, with eleven engineers.",
      "This is a full-stack role across our React client and Node API. A typical week might include building a new invoice template editor, adding an endpoint to sync payments from a bank feed, and fixing a tricky rounding bug with the support team on a call.",
      [
        "Solid experience with React and TypeScript on the client",
        "Has built REST APIs in Node.js with Express, Fastify or a similar framework",
        "Working knowledge of PostgreSQL, including writing and reviewing migrations",
        "Validates input at API boundaries with a schema library such as Zod",
        "Comfortable owning a feature from first sketch to production",
      ],
      [
        "Familiarity with Prisma or another TypeScript ORM",
        "Some exposure to accounting concepts like ledgers or VAT",
        "Has worked at a company with fewer than 50 people",
      ],
    ),
  },
  {
    company: "Slatebird",
    role: "Frontend Engineer",
    agentGuessFit: "strong",
    notes: "Take-home is a small booking calendar. Budget about 4 hours.",
    postingText: posting(
      "Slatebird",
      "Slatebird is appointment and patient-record software for physiotherapy clinics. Clinicians use it all day on tablets between sessions, so reliability and clear interfaces matter more to us than flashy features.",
      "You will work on the clinic dashboard and the booking calendar, which is the most used screen in the product. Expect to improve drag-and-drop scheduling, build forms for treatment notes, and make sure everything works with a keyboard and a screen reader.",
      [
        "Strong React skills, including hooks, context and component composition",
        "Experience building complex forms with React Hook Form or Formik",
        "Understands WCAG basics and tests with assistive technology",
        "Writes clear TypeScript with discriminated unions where they help",
        "Can explain trade-offs to non-technical colleagues",
      ],
      [
        "Experience with calendar or scheduling interfaces",
        "Familiarity with Tailwind CSS or a utility-first styling approach",
      ],
    ),
  },
  {
    company: "Junipeak",
    role: "Full-Stack Engineer (Next.js)",
    agentGuessFit: "strong",
    notes: "Found through a newsletter job board. Series A, so equity matters here.",
    postingText: posting(
      "Junipeak",
      "Junipeak is a peer-to-peer marketplace for renting outdoor gear: tents, kayaks, climbing kits and more. Owners list kit they rarely use and renters save money. We operate in four countries and recently raised a Series A.",
      "You will build features across the listing, search and booking journeys. Our stack is Next.js with the App Router, a Node backend and Postgres. You will pair often, review code daily, and take part in a light on-call rotation once you have settled in.",
      [
        "Two to five years of professional web development",
        "Production experience with Next.js or another React meta-framework",
        "Understands server rendering, caching headers and when to use each",
        "Has designed relational schemas and written non-trivial SQL queries",
        "Comfortable debugging in the browser and in server logs",
      ],
      [
        "Experience with search tools such as Algolia or Meilisearch",
        "Has worked on a two-sided marketplace",
        "Enjoys the outdoors, though we will not test you on knots",
      ],
    ),
  },
  {
    company: "Driftmoor",
    role: "Software Engineer, Frontend",
    agentGuessFit: "strong",
    postingText: posting(
      "Driftmoor",
      "Driftmoor gives freight forwarders a live view of every container they manage. We pull tracking events from carriers and ports and turn them into a single timeline. Our customers range from two-person brokers to large logistics firms.",
      "You will own parts of the shipment dashboard, a data-heavy React application with tables, maps and charts. The work involves rendering thousands of rows smoothly, building filters people actually use, and presenting delays and exceptions so that operators can act quickly.",
      [
        "Built data-dense interfaces in React with TypeScript",
        "Experience virtualising long lists or large tables",
        "Has used a charting library such as Recharts, visx or D3",
        "Thinks about loading, empty and error states from the start",
        "Can read an API contract and push back when it does not fit the UI",
      ],
      [
        "Experience with map libraries like Mapbox GL or Leaflet",
        "Knowledge of WebSockets or server-sent events",
      ],
    ),
  },
  {
    company: "Kettlebright",
    role: "React Engineer",
    agentGuessFit: "strong",
    notes: "Hiring manager mentioned they are moving off Redux this quarter.",
    postingText: posting(
      "Kettlebright",
      "Kettlebright is a meal-planning app used by about 300,000 households. People plan the week, generate a shopping list and cook along with step-by-step recipes. We are a team of 30 based in Manchester with flexible hybrid working.",
      "You will join the web team that builds the planner and the cooking mode. Right now we are migrating state management from Redux to server-state caching and local component state, and we want someone who has done that kind of incremental migration before.",
      [
        "Three years or more of React in production",
        "Hands-on experience moving from Redux to TanStack Query or SWR",
        "Writes TypeScript that makes invalid states hard to represent",
        "Comfortable with CSS layout, including grid and container queries",
        "Collaborates well with designers and content editors",
      ],
      [
        "Has shipped a progressive web app with offline support",
        "Interest in food, nutrition or home cooking",
      ],
    ),
  },
  {
    company: "Brambleway",
    role: "Full-Stack Developer",
    agentGuessFit: "strong",
    postingText: posting(
      "Brambleway",
      "Brambleway helps charities coordinate volunteers. Organisers post shifts, volunteers sign up, and everyone gets reminders that actually arrive. We are a social enterprise and reinvest profits into free plans for small community groups.",
      "You will work across a React front end and an Express API backed by Postgres through Prisma. Recent projects include recurring shifts, SMS reminders and an export for funders. You will have real influence on how we build, since the team is only six people.",
      [
        "Comfortable across React, Express and a relational database",
        "Has written Prisma schemas and migrations, or similar with another ORM",
        "Understands authentication with sessions or JSON Web Tokens",
        "Writes integration tests for API routes",
        "Motivated by working on products with social impact",
      ],
      [
        "Experience with Twilio or another SMS provider",
        "Has volunteered or worked in the charity sector",
      ],
    ),
  },
  {
    company: "Hollowquay",
    role: "Frontend Engineer, Design Systems",
    agentGuessFit: "strong",
    postingText: posting(
      "Hollowquay",
      "Hollowquay builds software for residential property managers: rent collection, maintenance requests and tenant messaging. Our product has grown quickly through acquisitions, and the interface now shows it.",
      "You will be the second engineer on the design systems team. Together with two designers you will build and document a shared React component library, migrate older screens onto it, and set up the tooling that keeps components consistent across three product areas.",
      [
        "Experience building or maintaining a React component library",
        "Comfortable with Storybook and visual regression testing",
        "Strong grasp of CSS custom properties and theming",
        "Writes components with accessible, keyboard-friendly behaviour by default",
        "Publishes packages with semantic versioning and clear changelogs",
      ],
      [
        "Familiarity with Radix UI or shadcn/ui primitives",
        "Experience running a monorepo with pnpm, Bun or Turborepo",
      ],
    ),
  },
  {
    company: "Thistleforge",
    role: "Full-Stack TypeScript Engineer",
    agentGuessFit: "strong",
    notes: "Open-source repo is public. Worth reading the SDK before the interview.",
    postingText: posting(
      "Thistleforge",
      "Thistleforge is a feature flag and experimentation platform for product teams. Our SDKs run in browsers, servers and mobile apps, and our dashboard is where teams roll features out safely. Part of our code is open source.",
      "You will work on the dashboard and the API behind it, both written in TypeScript. You will build flag targeting rules, audit logs and experiment results pages, and occasionally fix a bug in the JavaScript SDK that a customer reported on GitHub.",
      [
        "Strong TypeScript across both front end and back end",
        "Experience with React and a Node.js server framework",
        "Has designed APIs that other developers depend on",
        "Comfortable reading and responding to public GitHub issues",
        "Understands basic statistics such as conversion rates and confidence intervals",
      ],
      [
        "Previous work on developer tools or SDKs",
        "Experience with edge runtimes such as Cloudflare Workers",
      ],
    ),
  },
  {
    company: "Lumenfold",
    role: "Frontend Engineer",
    agentGuessFit: "strong",
    postingText: posting(
      "Lumenfold",
      "Lumenfold runs online courses and competency tracking for nurses and healthcare assistants. Hospital trusts use us to make sure staff complete mandatory training. Many learners study on shared ward computers, so our app has to be simple and robust.",
      "You will build the learner experience: course players, quizzes, progress pages and certificates. Accessibility is a contractual requirement for us, not an afterthought, and you will help raise our audit scores while shipping new features.",
      [
        "Two years or more of React and TypeScript in a commercial setting",
        "Hands-on experience fixing issues from an accessibility audit",
        "Comfortable with semantic HTML and ARIA where it is truly needed",
        "Has built multi-step flows that save progress safely",
        "Writes end-to-end tests with Playwright or Cypress",
      ],
      [
        "Experience with SCORM or xAPI learning standards",
        "Background in healthcare or education technology",
      ],
    ),
  },
  {
    company: "Tallowpine",
    role: "Full-Stack Engineer",
    agentGuessFit: "strong",
    postingText: posting(
      "Tallowpine",
      "Tallowpine makes employee onboarding software. New starters get a checklist, documents to sign and introductions to their team before day one. We serve mid-sized companies across Europe and are growing steadily.",
      "You will work in a product squad building onboarding journeys. The front end is React with TypeScript, and the back end is Node with a GraphQL API over Postgres. You will design schema changes, build resolvers and create the screens that use them.",
      [
        "Production experience with GraphQL, ideally with Apollo Client and Server",
        "Comfortable in React, TypeScript and Node.js",
        "Knows how to avoid N+1 queries with batching or data loaders",
        "Has handled file uploads and document signing or similar workflows",
        "Values clear written communication in a remote team",
      ],
      [
        "Experience with GDPR obligations around employee data",
        "Familiarity with HR or payroll integrations",
      ],
    ),
  },
  {
    company: "Quillmarsh",
    role: "Frontend Engineer, Editor",
    agentGuessFit: "strong",
    notes: "Asked about salary range on the first call: they would not share it yet.",
    postingText: posting(
      "Quillmarsh",
      "Quillmarsh is a writing and publishing tool for newsletters and small magazines. Writers draft, edit together and publish to the web and email from one place. We are a team of 18 and most of us write on the side.",
      "You will work on our collaborative rich-text editor, the heart of the product. Expect to build new blocks such as embeds and footnotes, improve real-time collaboration, and track down the odd cursor bug that only appears on one browser.",
      [
        "Experience building rich-text features with ProseMirror, Tiptap, Lexical or Slate",
        "Strong React and TypeScript fundamentals",
        "Understands the DOM, selection and input events in depth",
        "Patient debugging style and good notes on what you tried",
        "Cares about writing and how writers work",
      ],
      [
        "Experience with CRDTs such as Yjs or Automerge",
        "Has built email templates that render across clients",
      ],
    ),
  },
  {
    company: "Cindervale",
    role: "Software Engineer II",
    agentGuessFit: "strong",
    postingText: posting(
      "Cindervale",
      "Cindervale builds a claims portal for home and pet insurers. Policyholders file claims online, upload photos and track progress, while handlers review and pay them. We process tens of thousands of claims a month.",
      "As a Software Engineer II you will mainly work on the policyholder portal in React and TypeScript, with some work in our Node services. You will improve the claim submission flow, reduce drop-off, and help us test changes properly before they reach customers.",
      [
        "Around three years of software engineering experience",
        "Confident with React, TypeScript and modern CSS",
        "Has worked with feature flags and gradual rollouts",
        "Comfortable reading product analytics to judge a change",
        "Writes unit and integration tests as part of normal work",
      ],
      [
        "Experience in insurance, banking or another regulated industry",
        "Has worked with image upload and compression in the browser",
      ],
    ),
  },
  {
    company: "Gannetry",
    role: "Full-Stack Engineer",
    agentGuessFit: "strong",
    postingText: posting(
      "Gannetry",
      "Gannetry schedules and tracks small cargo vessels and the crews who run them. Harbour masters, operators and crews all use our product. We are a remote-first team of 25 with a small office in Aberdeen.",
      "You will build features across our React web app and a Node.js backend that runs on AWS Lambda. Work ranges from crew rota screens to integrations with port systems. You will also help improve our deployment pipeline and monitoring.",
      [
        "Comfortable with React, TypeScript and Node.js in production",
        "Has deployed serverless functions on AWS Lambda or a similar platform",
        "Experience with infrastructure as code such as AWS CDK or SST",
        "Understands queues and retries for unreliable third-party systems",
        "Takes ownership of features after they ship",
      ],
      [
        "Interest in maritime, logistics or transport",
        "Experience with DynamoDB alongside a relational database",
      ],
    ),
  },
  {
    company: "Sorrelbank",
    role: "Frontend Engineer",
    agentGuessFit: "strong",
    postingText: posting(
      "Sorrelbank",
      "Sorrelbank provides digital banking apps to credit unions, so that small member-owned lenders can offer the same experience as large banks. We take security and reliability very seriously and release on a steady cadence.",
      "You will join the web banking team and build features such as savings goals, loan applications and statements. Our front end is React and TypeScript, and every change goes through code review, automated tests and a security checklist.",
      [
        "Three or more years with React and TypeScript",
        "Strong testing habits across unit, integration and end-to-end levels",
        "Understands common web security issues such as XSS and CSRF",
        "Has worked with OAuth 2.0 or OpenID Connect sign-in flows",
        "Comfortable working in a process with formal change approval",
      ],
      [
        "Experience in financial services",
        "Knowledge of Open Banking APIs",
      ],
    ),
  },

  // ---------- partial: adjacent stacks, seniority or focus ----------
  {
    company: "Tidewren",
    role: "Frontend Engineer (Vue)",
    agentGuessFit: "partial",
    notes: "Recruiter said React experience is fine if I'm happy to learn Vue.",
    postingText: posting(
      "Tidewren",
      "Tidewren is a booking platform for surf schools and water-sports centres along the Atlantic coast. Instructors manage lessons and equipment, and customers book and pay online. We are a team of 14 working mostly from Cornwall.",
      "You will build our booking widget and instructor dashboard, both written in Vue 3 with the Composition API and TypeScript. You will work directly with the founders and talk to customers regularly to understand how lessons are actually run.",
      [
        "Production experience with Vue 3 and the Composition API",
        "Comfortable managing state with Pinia",
        "Has built an embeddable widget that runs on other websites",
        "Good understanding of time zones and date handling",
        "Enjoys talking to customers",
      ],
      [
        "Experience with Nuxt",
        "Knowledge of weather or tide data APIs",
      ],
    ),
  },
  {
    company: "Plinthwork",
    role: "Angular Developer",
    agentGuessFit: "partial",
    postingText: posting(
      "Plinthwork",
      "Plinthwork makes project management software for construction firms. Site managers log progress, snag lists and deliveries from the field, and office teams track costs. Our customers are mid-sized contractors across the UK.",
      "You will work on our main web application, which is built with Angular and RxJS, and on a related offline-first app used on site. You will help modernise parts of the codebase from older Angular patterns to standalone components and signals.",
      [
        "Two or more years with Angular in a commercial setting",
        "Comfortable with RxJS operators and reactive patterns",
        "Experience migrating to standalone components or Angular signals",
        "Has built forms with Angular Reactive Forms",
        "Patient with users who are not comfortable with technology",
      ],
      [
        "Experience with offline sync using IndexedDB",
        "Knowledge of the construction industry",
      ],
    ),
  },
  {
    company: "Tarnwhistle",
    role: "Backend Engineer (Python)",
    agentGuessFit: "partial",
    notes: "Mostly Django. Mention the Express and Prisma work as transferable.",
    postingText: posting(
      "Tarnwhistle",
      "Tarnwhistle helps independent cinemas sell tickets, manage screenings and run memberships. More than 200 venues rely on us every evening, so uptime during busy weekends really matters.",
      "You will work on our Django backend, which handles ticketing, seat maps and payments. You will build new APIs for our React front end, improve background jobs that send reminders, and help us scale for big release weekends.",
      [
        "Three or more years of backend development with Python",
        "Production experience with Django and the Django REST Framework",
        "Comfortable with Celery or another background job system",
        "Understands database locking and preventing double bookings",
        "Monitors and profiles services under load",
      ],
      [
        "Some front-end experience with React",
        "Interest in film and independent venues",
      ],
    ),
  },
  {
    company: "Carrowmere",
    role: "Staff Frontend Engineer",
    agentGuessFit: "partial",
    postingText: posting(
      "Carrowmere",
      "Carrowmere builds procurement software for public-sector buyers such as councils and universities. Our platform manages tenders, supplier bids and contract awards. We have 120 people and a mature product.",
      "As a Staff Frontend Engineer you will set technical direction for four front-end teams. You will lead the move to a micro-frontend architecture, mentor senior engineers and represent front-end concerns in architecture reviews with the CTO.",
      [
        "Eight or more years of front-end engineering, including technical leadership",
        "Has led an architecture change across several teams",
        "Deep expertise in React performance and rendering behaviour",
        "Experience setting engineering standards and running design reviews",
        "Mentors senior engineers and grows future leaders",
      ],
      [
        "Experience with module federation",
        "Background in government or public-sector technology",
      ],
    ),
  },
  {
    company: "Fennimoor",
    role: "Mobile Engineer (React Native)",
    agentGuessFit: "partial",
    notes: "Interview loop includes a live pairing session on their real codebase.",
    postingText: posting(
      "Fennimoor",
      "Fennimoor is a habit and sleep coaching app with a strong community. Members follow short programmes, log their sleep and chat with coaches. Our app has a 4.7 rating, and we want to keep it that way.",
      "You will build features in our React Native app for iOS and Android. You will work on programme content, notifications and integrations with wearables, and you will be involved in release management through both app stores.",
      [
        "Shipped at least one React Native app to the App Store and Google Play",
        "Comfortable with Expo and over-the-air updates",
        "Experience with push notifications and deep linking",
        "Understands native module basics on iOS and Android",
        "Keeps an eye on app start time and memory use",
      ],
      [
        "Experience with HealthKit or Google Fit",
        "Interest in wellbeing and behaviour change",
      ],
    ),
  },
  {
    company: "Burnetfield",
    role: "Platform Engineer",
    agentGuessFit: "partial",
    postingText: posting(
      "Burnetfield",
      "Burnetfield provides payroll software for hospitality businesses with shift-based staff. We run payroll for 4,000 restaurants and hotels, and correctness on payday is non-negotiable.",
      "You will join the platform team that runs our infrastructure and developer tooling. You will manage Kubernetes clusters, improve our CI pipelines and help product engineers deploy their services safely. Some of our internal tools are written in TypeScript.",
      [
        "Hands-on experience running Kubernetes in production",
        "Writes infrastructure as code with Terraform",
        "Has built or improved CI/CD pipelines with GitHub Actions or GitLab CI",
        "Understands observability with Prometheus, Grafana or Datadog",
        "Comfortable joining an on-call rotation",
      ],
      [
        "Experience writing internal tools in TypeScript or Go",
        "Has supported a payments or payroll system",
      ],
    ),
  },
  {
    company: "Velloway",
    role: "Backend Engineer (FastAPI)",
    agentGuessFit: "partial",
    postingText: posting(
      "Velloway",
      "Velloway builds route planning for urban cycle couriers and cargo bikes. Delivery companies use us to plan efficient rounds and track riders in real time. We are a climate-focused company of 22 people.",
      "You will work on our Python services, written with FastAPI and async SQLAlchemy. You will build APIs for dispatch and tracking, integrate routing engines, and work with our small front-end team, which uses React.",
      [
        "Experience building async services with FastAPI or a similar framework",
        "Comfortable with SQLAlchemy and Alembic migrations",
        "Has worked with geospatial data or PostGIS",
        "Understands type hints and uses mypy or Pyright",
        "Interested in climate and sustainable transport",
      ],
      [
        "Experience with routing engines such as OSRM or Valhalla",
        "Some React or TypeScript experience",
      ],
    ),
  },
  {
    company: "Dunlark Systems",
    role: "Frontend Engineer (Svelte)",
    agentGuessFit: "partial",
    postingText: posting(
      "Dunlark Systems",
      "Dunlark Systems builds monitoring dashboards for solar farms and battery storage sites. Operators use us to spot faults, compare output with forecasts and plan maintenance visits.",
      "You will work on our SvelteKit front end, building real-time charts and alarm views. You will collaborate with our data team to present forecasts clearly, and you will help us improve test coverage across the app.",
      [
        "Commercial experience with Svelte or SvelteKit",
        "Has built real-time dashboards with streaming data",
        "Comfortable with TypeScript and modern build tooling such as Vite",
        "Understands time-series data and downsampling for charts",
        "Takes pride in small details of interaction design",
      ],
      [
        "Experience in energy or industrial monitoring",
        "Knowledge of uPlot or ECharts",
      ],
    ),
  },
  {
    company: "Mossgate Data",
    role: "Analytics Engineer",
    agentGuessFit: "partial",
    notes: "Role is closer to data than product engineering. Applied to see the stack.",
    postingText: posting(
      "Mossgate Data",
      "Mossgate Data helps subscription businesses understand churn and revenue. We pull data from billing, CRM and product analytics tools into one model and show the results in customer-facing dashboards.",
      "You will build and maintain our dbt models, write the SQL behind our metrics, and work with the front-end team on embedded dashboards written in React. You will be the person who makes sure a metric means the same thing everywhere.",
      [
        "Strong SQL and experience modelling data with dbt",
        "Has worked with a cloud warehouse such as Snowflake or BigQuery",
        "Understands subscription metrics such as MRR, churn and cohorts",
        "Writes data tests and documents models clearly",
        "Explains numbers to non-technical stakeholders",
      ],
      [
        "Some React or TypeScript experience for dashboard work",
        "Experience with Airflow or Dagster",
      ],
    ),
  },
  {
    company: "Orrinwick",
    role: "Full-Stack Engineer, Infrastructure",
    agentGuessFit: "partial",
    postingText: posting(
      "Orrinwick",
      "Orrinwick runs a hosting platform for small online shops. Merchants connect a domain, pick a theme and start selling in minutes. Behind the scenes we run thousands of stores on shared infrastructure.",
      "This role sits between product and infrastructure. About half your time goes on our Node.js control plane and admin dashboard, and the other half on reliability work: autoscaling, incident response and making our deploys boring.",
      [
        "Experience with Node.js services and a React admin interface",
        "Has operated services on AWS or Google Cloud",
        "Comfortable with Docker and container orchestration",
        "Calm and methodical during production incidents",
        "Writes clear post-incident reviews",
      ],
      [
        "Experience with CDN configuration and edge caching",
        "Knowledge of DNS and TLS certificate automation",
      ],
    ),
  },
  {
    company: "Halyardine",
    role: "Principal Engineer, Web",
    agentGuessFit: "partial",
    postingText: posting(
      "Halyardine",
      "Halyardine is a sailing and yacht charter marketplace operating in twelve countries. Travellers book boats with or without a skipper, and charter companies manage fleets through our tools.",
      "As Principal Engineer you will own the long-term architecture of our web platform. You will define our rendering strategy, lead a migration from a legacy PHP front end to React, and coach a group of around fifteen engineers.",
      [
        "Twelve or more years of software engineering experience",
        "Has been the technical lead for a large legacy migration",
        "Deep knowledge of web performance and Core Web Vitals",
        "Experience defining architecture across many teams",
        "Strong influence without direct authority",
      ],
      [
        "Experience with PHP or Laravel",
        "Background in travel or booking platforms",
      ],
    ),
  },
  {
    company: "Brackenlume",
    role: "Backend Engineer (Go)",
    agentGuessFit: "partial",
    postingText: posting(
      "Brackenlume",
      "Brackenlume builds smart lighting controls for offices and warehouses. Our devices report occupancy and energy use, and our cloud platform turns that into savings reports and automated schedules.",
      "You will build backend services in Go that ingest device telemetry, store it efficiently and serve APIs to our React dashboard. You will also work on device provisioning and firmware update orchestration.",
      [
        "Two or more years of professional Go development",
        "Has built services that handle high-volume event streams",
        "Experience with MQTT, Kafka or a similar messaging system",
        "Comfortable designing time-series storage",
        "Writes table-driven tests and benchmarks",
      ],
      [
        "Familiarity with the React side of a product",
        "Experience with IoT device management",
      ],
    ),
  },
  {
    company: "Gorsewell",
    role: "Full-Stack Developer (.NET)",
    agentGuessFit: "partial",
    postingText: posting(
      "Gorsewell",
      "Gorsewell makes case management software for housing associations. Staff use it to handle repairs, tenancy changes and support plans for vulnerable residents. Our customers are spread across England and Wales.",
      "You will work across an Angular front end and an ASP.NET Core backend with SQL Server. You will build new case workflows, improve reporting and help move parts of the system from on-premise hosting to Azure.",
      [
        "Experience with C# and ASP.NET Core Web API",
        "Comfortable with Entity Framework Core and SQL Server",
        "Has built front ends with Angular or a similar framework",
        "Experience deploying to Microsoft Azure",
        "Understands the importance of safeguarding sensitive personal data",
      ],
      [
        "Experience in the housing or public sector",
        "Familiarity with Azure DevOps pipelines",
      ],
    ),
  },
  {
    company: "Quenmoor",
    role: "Mobile Developer",
    agentGuessFit: "partial",
    postingText: posting(
      "Quenmoor",
      "Quenmoor builds a field service app for heating engineers. Engineers see their jobs, record readings, take payment and get signatures on site, often with poor signal in basements and lofts.",
      "You will build features in our React Native app and in a set of native Android modules written in Kotlin that talk to Bluetooth testing equipment. Offline reliability is the most important quality of the product.",
      [
        "Shipped React Native apps to production",
        "Experience writing Android native modules in Kotlin",
        "Has worked with Bluetooth Low Energy devices",
        "Designs offline-first data sync and conflict handling",
        "Tests on real devices, not only simulators",
      ],
      [
        "Experience with SQLite or WatermelonDB",
        "Knowledge of gas safety or trade regulations",
      ],
    ),
  },
  {
    company: "Larchwell Bio",
    role: "Software Engineer, Lab Data",
    agentGuessFit: "partial",
    notes: "Hybrid, three days a week in Cambridge. Commute would be long.",
    postingText: posting(
      "Larchwell Bio",
      "Larchwell Bio develops enzyme-based manufacturing processes to replace petrochemical ingredients. Our scientists run thousands of experiments a week, and software helps them design, track and analyse that work.",
      "You will build internal tools that scientists use every day. The backend is Python with Django, and the front end is a mix of React and older server-rendered pages. You will sit with lab teams to understand their workflows before building anything.",
      [
        "Experience building web applications with Python and Django",
        "Some front-end experience, ideally React",
        "Comfortable modelling complex scientific or experimental data",
        "Enjoys working closely with non-software colleagues",
        "Writes maintainable code for a small team",
      ],
      [
        "A background in biology or chemistry",
        "Experience integrating with lab instruments or a LIMS",
      ],
    ),
  },

  // ---------- weak: different discipline or seniority ----------
  {
    company: "Ombrelle Systems",
    role: "Senior ML Research Scientist",
    agentGuessFit: "weak",
    postingText: posting(
      "Ombrelle Systems",
      "Ombrelle Systems researches weather forecasting with machine learning. Our models produce high-resolution forecasts for energy traders and agriculture. We publish regularly and collaborate with university groups.",
      "You will lead research on new model architectures for medium-range forecasting. You will design experiments, train large models on our GPU cluster, publish results and work with engineers to bring the best ideas into production.",
      [
        "A PhD in machine learning, atmospheric science or a related field",
        "A track record of first-author publications at top venues",
        "Deep experience with PyTorch or JAX at scale",
        "Has trained models on large multi-GPU clusters",
        "Strong mathematical foundations in probability and optimisation",
      ],
      [
        "Experience with graph neural networks or diffusion models",
        "Familiarity with numerical weather prediction",
      ],
    ),
  },
  {
    company: "Fallowmere",
    role: "Java Backend Engineer",
    agentGuessFit: "weak",
    postingText: posting(
      "Fallowmere",
      "Fallowmere provides core policy administration systems to life insurers. Our software runs inside large enterprises, handles decades of policy history and must meet strict regulatory requirements.",
      "You will develop backend services in Java with Spring Boot, integrate with mainframe systems through message queues, and take part in long release cycles with formal testing phases. You will work in a team of twelve with a dedicated QA function.",
      [
        "Five or more years of Java development",
        "Strong experience with Spring Boot and Spring Batch",
        "Has integrated with IBM MQ or a similar enterprise message broker",
        "Comfortable with Oracle databases and PL/SQL",
        "Experience in a formal SDLC with change control boards",
      ],
      [
        "Experience with mainframe or COBOL integration",
        "Knowledge of life insurance or pensions products",
      ],
    ),
  },
  {
    company: "Skerrigan",
    role: "Embedded Software Engineer",
    agentGuessFit: "weak",
    postingText: posting(
      "Skerrigan",
      "Skerrigan designs wireless sensors that monitor bridges and tunnels for structural movement. Our devices run for years on a single battery in harsh environments, and the data they send helps engineers keep infrastructure safe.",
      "You will write firmware in C and C++ for low-power microcontrollers, bring up new hardware revisions, and optimise radio and power use. You will work alongside electronics engineers and test devices in our lab and in the field.",
      [
        "Strong C and modern C++ for embedded targets",
        "Experience with ARM Cortex-M microcontrollers",
        "Has worked with an RTOS such as Zephyr or FreeRTOS",
        "Comfortable with oscilloscopes, logic analysers and debug probes",
        "Understands low-power design and sleep modes",
      ],
      [
        "Experience with LoRaWAN or NB-IoT",
        "Knowledge of structural health monitoring",
      ],
    ),
  },
  {
    company: "Wickerlane",
    role: "iOS Engineer",
    agentGuessFit: "weak",
    notes: "Applied before checking: it's native Swift only, no web work.",
    postingText: posting(
      "Wickerlane",
      "Wickerlane is a reading app for children aged four to nine. Kids read illustrated stories, earn badges and read aloud while the app listens and helps. We work closely with teachers and literacy experts.",
      "You will build our native iOS app in Swift and SwiftUI. You will work on the reader, the speech features and parental controls, and you will care deeply about privacy, because our users are children.",
      [
        "Three or more years of native iOS development",
        "Strong Swift and SwiftUI skills",
        "Experience with AVFoundation and on-device speech recognition",
        "Understands Apple's privacy rules for children's apps",
        "Has shipped and maintained an app on the App Store",
      ],
      [
        "Experience with Core Animation",
        "Interest in education and early literacy",
      ],
    ),
  },
  {
    company: "Teaselworks",
    role: "Data Engineer (Scala)",
    agentGuessFit: "weak",
    postingText: posting(
      "Teaselworks",
      "Teaselworks builds pricing and demand forecasting for fashion retailers. We process billions of sales and stock events to recommend markdowns and replenishment for thousands of stores.",
      "You will build and run large batch and streaming pipelines in Scala on Apache Spark. You will improve job reliability, reduce our compute costs, and work with data scientists to bring forecasting models into production pipelines.",
      [
        "Strong Scala and functional programming experience",
        "Has built large Spark jobs in production",
        "Experience with Delta Lake or Apache Iceberg",
        "Understands partitioning, shuffles and Spark tuning",
        "Comfortable with Airflow or another orchestrator",
      ],
      [
        "Experience with Kafka Streams or Flink",
        "Knowledge of retail merchandising",
      ],
    ),
  },
  {
    company: "Corvane Dynamics",
    role: "Robotics Perception Engineer",
    agentGuessFit: "weak",
    postingText: posting(
      "Corvane Dynamics",
      "Corvane Dynamics builds autonomous robots that inspect solar panels and clean them. Our robots drive along panel rows, spot cracks and dirt, and report problems to site operators.",
      "You will develop perception software that lets the robot understand its surroundings. You will work on camera and lidar fusion, object detection and localisation, writing performance-critical C++ that runs on embedded GPUs.",
      [
        "Strong modern C++ and experience with ROS 2",
        "Has built perception pipelines with cameras and lidar",
        "Experience with OpenCV and point cloud libraries",
        "Understands calibration and sensor fusion",
        "Comfortable testing on hardware outdoors",
      ],
      [
        "Experience deploying models with TensorRT",
        "A degree in robotics or computer vision",
      ],
    ),
  },
  {
    company: "Hartwhistle",
    role: "Low-Latency C++ Engineer",
    agentGuessFit: "weak",
    notes: "Long shot. Recruiter reached out first on LinkedIn.",
    postingText: posting(
      "Hartwhistle",
      "Hartwhistle is a proprietary trading firm that trades futures and options on electronic exchanges. Our edge comes from research and very fast, very reliable systems.",
      "You will design and optimise our trading engine, where microseconds matter. You will profile hot paths, tune networking, and work closely with quantitative researchers to put new strategies into production safely.",
      [
        "Expert-level C++ with a focus on performance",
        "Deep understanding of CPU caches, memory layout and lock-free programming",
        "Experience with kernel bypass networking",
        "Comfortable with Linux performance tools such as perf",
        "A degree in computer science, mathematics or physics",
      ],
      [
        "Experience with FPGA development",
        "Knowledge of exchange protocols such as FIX or ITCH",
      ],
    ),
  },
  {
    company: "Glimmerdock",
    role: "Gameplay Programmer",
    agentGuessFit: "weak",
    postingText: posting(
      "Glimmerdock",
      "Glimmerdock is an independent games studio of 35 people. We make co-op adventure games for PC and consoles, and our last title sold over a million copies.",
      "You will build gameplay systems in Unreal Engine, including combat, abilities and enemy behaviour. You will work closely with designers and animators, iterate quickly on what feels fun, and fix bugs reported by playtesters.",
      [
        "Shipped at least one game with Unreal Engine",
        "Strong C++ and comfort with Blueprints",
        "Experience with gameplay ability systems",
        "Understands networking and replication for multiplayer games",
        "Can profile and optimise frame time",
      ],
      [
        "Experience with console certification",
        "A portfolio of personal game projects",
      ],
    ),
  },
  {
    company: "Maplewhit",
    role: "Android Engineer",
    agentGuessFit: "weak",
    postingText: posting(
      "Maplewhit",
      "Maplewhit is a budgeting app that connects to bank accounts, categorises spending and helps people save. We have a million downloads on Android, and most of our users are in their twenties.",
      "You will build our native Android app in Kotlin with Jetpack Compose. You will work on spending insights, notifications and widgets, and you will help us improve app start time and battery use.",
      [
        "Three or more years of native Android development",
        "Strong Kotlin, coroutines and Flow",
        "Experience building UI with Jetpack Compose",
        "Has used dependency injection with Hilt or Koin",
        "Understands Android background work and its limits",
      ],
      [
        "Experience with Android home-screen widgets",
        "Interest in personal finance",
      ],
    ),
  },
  {
    company: "Fernhollow Labs",
    role: "Computational Biologist",
    agentGuessFit: "weak",
    postingText: posting(
      "Fernhollow Labs",
      "Fernhollow Labs studies soil microbiomes to help farmers reduce fertiliser use. We combine field trials with genome sequencing to understand which microbes help crops grow.",
      "You will analyse sequencing data from field trials, build statistical models of microbial communities and present findings to agronomists. You will design analysis pipelines that other scientists can rerun and trust.",
      [
        "A PhD in computational biology, bioinformatics or a related field",
        "Strong R or Python for statistical analysis",
        "Experience with metagenomic or amplicon sequencing data",
        "Has built reproducible pipelines with Nextflow or Snakemake",
        "Understands mixed-effects models and experimental design",
      ],
      [
        "Experience in agriculture or soil science",
        "Familiarity with cloud computing for genomics",
      ],
    ),
  },
];
