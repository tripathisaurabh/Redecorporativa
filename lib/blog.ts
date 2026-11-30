export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string };

export type BlogFaq = { q: string; a: string };

export type BlogPost = {
  slug: string;
  title: string; // H1
  metaTitle: string;
  description: string;
  keywords: string[];
  category: string;
  date: string; // ISO
  readMins: number;
  excerpt: string;
  content: BlogBlock[];
  faqs?: BlogFaq[];
  /** Optional link to the related service/app page (topic-cluster hub) */
  relatedApp?: { label: string; href: string };
};

export const blogPosts: BlogPost[] = [
  {
    slug: "zoho-one-implementation-cost-india",
    title: "Zoho One Implementation Cost in India (2026 Guide)",
    metaTitle: "Zoho One Implementation Cost in India 2026 | Pricing & Budget Guide",
    description:
      "What does Zoho One really cost in India in 2026? A clear breakdown of licence pricing, implementation costs, partner engagement models, and the hidden costs to budget for.",
    keywords: [
      "Zoho One implementation cost India",
      "Zoho One price India",
      "Zoho One cost",
      "Zoho One pricing 2026",
      "Zoho One partner cost"
    ],
    category: "Pricing",
    date: "2026-06-10",
    readMins: 7,
    excerpt:
      "Zoho One has two licence models and a wide range of implementation costs. Here's how to budget for the whole thing — licences, setup, and the costs people forget.",
    content: [
      { type: "p", text: "If you're evaluating Zoho One, the licence price is the easy part to find — the real question is what the whole project costs once you add setup, data migration, automation, and training. This guide breaks down both, with 2026 India pricing, so you can budget realistically." },
      { type: "h2", text: "1. Zoho One licence cost" },
      { type: "p", text: "Zoho One is sold per person, with two models. The right one depends on how many of your staff will actually use the software." },
      {
        type: "table",
        head: ["Model", "Price (India, 2026)", "Best for"],
        rows: [
          ["All-Employee", "≈ ₹1,500 / employee / month (billed annually)", "Companies where most staff will use Zoho"],
          ["Flexible User", "≈ ₹3,500 / user / month (billed annually)", "Companies where only a subset will use it"]
        ]
      },
      { type: "note", text: "Prices are indicative for 2026, billed annually, before 18% GST. Always confirm the current rate on Zoho's official pricing page — Zoho updates pricing periodically." },
      { type: "p", text: "The All-Employee model is cheaper per seat, but you must license every employee in the company. Flexible User costs more per seat but lets you license only the people who actually log in. For a 40-person company where 15 will use Zoho, Flexible User is often cheaper overall — we model both before you commit." },
      { type: "h2", text: "2. Implementation cost — what actually drives it" },
      { type: "p", text: "Licences give you the software; implementation makes it work for your business. Implementation cost depends on scope, not headcount. The main drivers are:" },
      {
        type: "ul",
        items: [
          "Number of apps and departments going live (CRM only vs CRM + Books + People + Desk)",
          "Data migration volume and cleanliness (from spreadsheets, Tally, Salesforce, etc.)",
          "Automation complexity — approvals, workflows, WhatsApp, cross-app orchestration",
          "Integrations with non-Zoho systems (payment, ERP, telephony)",
          "Custom apps or reports built in Zoho Creator / Analytics",
          "Training and change management for your team"
        ]
      },
      { type: "h2", text: "3. How partners charge for implementation" },
      { type: "p", text: "There's no single 'Zoho One implementation price' because every business is different. As a certified Zoho partner, we offer three flexible engagement models so you only pay for what you need:" },
      {
        type: "ul",
        items: [
          "Hourly consulting — pay only for the time used; ideal for audits, quick fixes, and ad-hoc help",
          "Packaged hours — pre-purchase blocks of 50, 100, 200, or 400 hours at a reduced rate",
          "Project-based — fixed scope and fixed price for a defined outcome and timeline"
        ]
      },
      { type: "p", text: "A focused single-department rollout is typically delivered in 2–4 weeks. A full multi-department Zoho One deployment is phased over a longer period and usually scoped as a project so you know the cost upfront." },
      { type: "h2", text: "4. Hidden costs to budget for" },
      {
        type: "ul",
        items: [
          "GST — 18% is added to Indian invoices on top of the listed licence price",
          "Premium add-ons or higher tiers of specific apps beyond the standard Zoho One bundle",
          "Ongoing support or a monthly retainer after go-live",
          "Internal time — someone on your side needs to be involved during rollout"
        ]
      },
      { type: "h2", text: "How to budget in one line" },
      { type: "p", text: "Add your annual licence cost (model × people × 12 + GST) to a one-time implementation budget sized to your scope. The fastest way to a real number is a short discovery call — we map your processes and give you a clear, itemised quote with no surprises." }
    ],
    faqs: [
      {
        q: "How much does Zoho One cost per user in India?",
        a: "As of 2026, the All-Employee model is around ₹1,500 per employee per month and the Flexible User model around ₹3,500 per user per month, both billed annually and before 18% GST. Confirm the current rate on Zoho's official pricing page."
      },
      {
        q: "Is implementation included in the Zoho One licence price?",
        a: "No. The licence gives you access to the software; setup, data migration, automation, and training are separate. A certified partner handles implementation under hourly, packaged-hour, or fixed-price project models."
      },
      {
        q: "How long does a Zoho One implementation take?",
        a: "A focused single-department rollout is usually 2–4 weeks. A full multi-department deployment is delivered in phases with a milestone plan agreed upfront."
      }
    ]
  },
  {
    slug: "zoho-crm-vs-salesforce-india",
    title: "Zoho CRM vs Salesforce: Which Is Right for Indian Businesses?",
    metaTitle: "Zoho CRM vs Salesforce (2026) | Honest Comparison for Indian Businesses",
    description:
      "A balanced Zoho CRM vs Salesforce comparison for Indian SMBs and mid-market — pricing, features, ease of use, and when each one is the right choice.",
    keywords: [
      "Zoho CRM vs Salesforce",
      "Zoho vs Salesforce India",
      "Salesforce alternative India",
      "Zoho CRM or Salesforce",
      "best CRM for Indian business"
    ],
    category: "Comparison",
    date: "2026-06-12",
    readMins: 8,
    excerpt:
      "Both are excellent CRMs — but they fit different companies. Here's an honest, India-focused breakdown of cost, capability, and which one to pick.",
    content: [
      { type: "p", text: "Zoho CRM and Salesforce are both strong, mature CRMs. The honest answer to 'which is better' is: it depends on your size, budget, and how much complexity you genuinely need. Here's a balanced comparison for Indian businesses." },
      { type: "h2", text: "Pricing" },
      { type: "p", text: "This is usually the starkest difference. Zoho CRM's India pricing starts well below Salesforce's, and the gap widens as you add users." },
      {
        type: "table",
        head: ["", "Zoho CRM", "Salesforce"],
        rows: [
          ["Entry pricing", "≈ ₹800/user/mo (Standard, billed annually)", "Higher entry point, typically priced in USD"],
          ["Mid tier", "≈ ₹1,400/user/mo (Professional)", "Sales Cloud Professional, notably higher"],
          ["Enterprise", "≈ ₹2,400/user/mo (Enterprise)", "Enterprise tier, significantly higher again"],
          ["Total cost of ownership", "Lower; less reliance on add-ons", "Higher; often needs paid add-ons and admin time"]
        ]
      },
      { type: "note", text: "Zoho figures are indicative India pricing for 2026, billed annually, before GST. Salesforce pricing varies by cloud and region — verify current pricing with each vendor." },
      { type: "h2", text: "Features & capability" },
      { type: "p", text: "Salesforce is the more powerful platform at the very high end — vast customisation, a huge app ecosystem, and the depth that large enterprises with dedicated admin teams need. Zoho CRM covers the features the vast majority of SMBs and mid-market companies actually use — pipeline management, automation, analytics, and a full surrounding suite (Books, Desk, Campaigns, People) under Zoho One." },
      { type: "h2", text: "Ease of use & admin" },
      { type: "p", text: "Zoho CRM is generally faster to set up and easier to administer without a full-time specialist. Salesforce's power comes with complexity — many companies need a dedicated admin or ongoing consultant just to keep it running. For a lean Indian SMB, that overhead matters." },
      { type: "h2", text: "When to choose Zoho CRM" },
      {
        type: "ul",
        items: [
          "You're an SMB or mid-market company that wants strong CRM without enterprise overhead",
          "You want one connected suite (CRM + finance + HR + support) at a predictable cost",
          "You value fast setup and low admin burden",
          "Budget efficiency matters and you don't need extreme customisation"
        ]
      },
      { type: "h2", text: "When to choose Salesforce" },
      {
        type: "ul",
        items: [
          "You're a large enterprise with highly complex, unique processes",
          "You have (or will hire) a dedicated Salesforce admin team",
          "You need its specific high-end ecosystem and integrations",
          "Budget is secondary to maximum platform depth"
        ]
      },
      { type: "h2", text: "Migrating from Salesforce to Zoho" },
      { type: "p", text: "Many Indian companies start on Salesforce and later move to Zoho to cut cost and complexity. As a certified Zoho partner we handle that migration end to end — mapping fields, cleaning duplicates, moving data, and rebuilding your workflows in Zoho — with zero data loss." }
    ],
    faqs: [
      {
        q: "Is Zoho CRM cheaper than Salesforce?",
        a: "Yes, generally significantly cheaper, especially in India. Zoho CRM's entry pricing starts around ₹800/user/month (billed annually) and its total cost of ownership is lower because it relies less on paid add-ons and dedicated admins."
      },
      {
        q: "Can Zoho CRM do everything Salesforce does?",
        a: "For the features most SMBs and mid-market companies actually use, yes. Salesforce has more depth at the very high end for large enterprises with complex needs, but most businesses don't use that depth."
      },
      {
        q: "Can you migrate us from Salesforce to Zoho CRM?",
        a: "Yes. We handle full migration — field mapping, de-duplication, data transfer, and rebuilding workflows — with zero data loss."
      }
    ]
  },
  {
    slug: "zoho-crm-pricing-india",
    title: "Zoho CRM Pricing in India (2026): Plans, Costs & What You Actually Pay",
    metaTitle: "Zoho CRM Pricing India 2026 | Plans, Costs & Hidden Fees Explained",
    description:
      "A clear breakdown of Zoho CRM pricing in India for 2026 — every plan, monthly vs annual, GST, CRM Plus, and what implementation actually costs.",
    keywords: [
      "Zoho CRM pricing India",
      "Zoho CRM price",
      "Zoho CRM plans India",
      "Zoho CRM cost per user",
      "Zoho CRM Plus price"
    ],
    category: "Pricing",
    date: "2026-06-14",
    readMins: 6,
    excerpt:
      "Every Zoho CRM plan, what it costs in India, the difference between monthly and annual billing, and the implementation costs the pricing page doesn't show.",
    content: [
      { type: "p", text: "Zoho CRM's pricing page is straightforward, but a few things trip people up — monthly vs annual billing, GST, and the fact that the licence is only part of your total spend. Here's the full picture for India in 2026." },
      { type: "h2", text: "Zoho CRM plans (India, billed annually)" },
      {
        type: "table",
        head: ["Plan", "Price (per user/month, annual)", "Who it's for"],
        rows: [
          ["Standard", "≈ ₹800", "Small teams getting structured pipelines in place"],
          ["Professional", "≈ ₹1,400", "Growing teams needing automation and inventory"],
          ["Enterprise", "≈ ₹2,400", "Larger teams needing advanced customisation & analytics"],
          ["CRM Plus", "≈ ₹4,200", "CRM + Desk, Campaigns, SalesIQ, Survey & Analytics bundled"]
        ]
      },
      { type: "note", text: "Indicative 2026 India pricing, billed annually, before 18% GST. Monthly billing costs roughly 20% more per user. Confirm current pricing on Zoho's official site." },
      { type: "h2", text: "Monthly vs annual billing" },
      { type: "p", text: "Annual billing is meaningfully cheaper — monthly plans cost around 20% more per user. If you're confident in the platform, annual billing is the better value; most teams commit annually after a short pilot." },
      { type: "h2", text: "What's not on the pricing page: implementation" },
      { type: "p", text: "The licence fee gets you access. Getting Zoho CRM configured around how your team actually sells — pipeline stages, lead routing, automation, migration from your old system, and training — is a separate, one-time investment. This is where the real value is created, and where most failed CRM rollouts go wrong (the tool gets bought but never set up properly)." },
      { type: "p", text: "We offer flexible implementation pricing — hourly consulting, discounted packaged-hour blocks (50/100/200/400 hours), or a fixed-price project — so you only pay for the scope you need." },
      { type: "h2", text: "How to keep total cost down" },
      {
        type: "ul",
        items: [
          "Right-size the plan — don't buy Enterprise if Professional covers your needs",
          "Bill annually once you've validated the fit",
          "Licence only the users who need CRM access",
          "Get the setup right once, with a partner, rather than paying twice to fix a broken implementation"
        ]
      }
    ],
    faqs: [
      {
        q: "How much does Zoho CRM cost in India?",
        a: "As of 2026, billed annually: Standard ≈ ₹800, Professional ≈ ₹1,400, and Enterprise ≈ ₹2,400 per user per month, before 18% GST. CRM Plus (a bundle) is ≈ ₹4,200. Monthly billing is about 20% more."
      },
      {
        q: "Is there a free version of Zoho CRM?",
        a: "Zoho CRM has offered a free tier for very small teams with limited features. For growing businesses, the paid plans unlock the automation and customisation that make CRM worthwhile — and confirming current free-tier limits on Zoho's site is best."
      },
      {
        q: "Does Zoho CRM pricing include setup?",
        a: "No. Setup, customisation, migration, and training are separate from the licence. We handle these under flexible hourly, packaged-hour, or fixed-price project models."
      }
    ]
  }
  ,
  {
    slug: "vibe-coding-vs-low-code-production-ready",
    title: "Vibe Coding vs Low-Code: Is Your App Ready for Production?",
    metaTitle: "Vibe Coding vs Low-Code (Zoho Creator) | Is Your App Production-Ready?",
    description:
      "AI 'vibe coding' is perfect for prototypes — but is your app ready for real users? Use this checklist to decide when to move to a governed low-code platform like Zoho Creator.",
    keywords: [
      "vibe coding vs low-code",
      "is my app production ready",
      "Zoho Creator vs custom code",
      "low-code for business apps",
      "AI coding risks",
      "Zoho Creator development"
    ],
    category: "Zoho Creator",
    date: "2026-06-19",
    readMins: 7,
    excerpt:
      "AI tools can ship a prototype in an afternoon — but business apps need security, governance, and uptime. Here's a quick checklist to tell whether your project has outgrown 'vibe coding'.",
    relatedApp: { label: "Zoho Creator Development", href: "/zoho-creator" },
    content: [
      { type: "p", text: "Tools like Cursor, ChatGPT, and Copilot have made 'vibe coding' — describing what you want and letting AI write it — incredibly powerful for getting a prototype off the ground. The question that trips teams up isn't whether the app works today; it's whether it's safe to run your business on. Below is a fast way to find out, and what to do if the answer is no." },
      { type: "h2", text: "The 6-question production-readiness check" },
      { type: "p", text: "Score each one. The more that land on the 'business-critical' side, the more you've outgrown a one-off AI-coded script:" },
      {
        type: "ul",
        items: [
          "Users: just you and a test group, or real customers and partners who expect uptime and polish?",
          "Data: harmless info, or PII / financial / health records that demand SOC 2, GDPR, or HIPAA compliance?",
          "Change: set-and-forget, or constantly iterating as the business evolves?",
          "Downtime: a minor inconvenience, or revenue stops and operations halt?",
          "Ownership: the original builder forever, or an IT team / new hire who must inherit it?",
          "Integrations: a standalone silo, or syncing data across CRM, ERP, and your wider stack?"
        ]
      },
      { type: "note", text: "Mostly the second option? Your app is too important to live on vibes alone — it needs a managed platform." },
      { type: "h2", text: "Why a managed low-code platform wins for production" },
      { type: "p", text: "The reason isn't that AI writes bad code — it's that a business app needs an environment around the code: governance, a real database, maintained integrations, and resilience. Here's how vibe coding compares to building on Zoho Creator." },
      {
        type: "table",
        head: ["Area", "Vibe coding (AI scripts)", "Zoho Creator (managed low-code)"],
        rows: [
          ["Security & governance", "Every check must be prompted; one missed rule can leak data.", "Role-based access enforced by the platform, with full audit logs."],
          ["Integrations", "AI guesses endpoints; you babysit OAuth tokens and rate limits.", "1,000+ maintained connectors with authentication handled for you."],
          ["Workflows", "Approval logic buried in thousands of lines of code.", "Visual, drag-and-drop process flows with enforced stages."],
          ["Data integrity", "Flat JSON/CSV; deleting a record can orphan related data.", "Relational database by default, with relationships enforced."],
          ["Maintenance", "Undocumented code only the original author understands.", "Standard Deluge + visual UI any developer can maintain."],
          ["Mobile", "Manual packaging and app-store submission.", "Instant native mobile app for every Creator app."]
        ]
      },
      { type: "h2", text: "Turning a prototype into something you can trust" },
      { type: "p", text: "If your project leans business-critical, the smart move is to keep the speed of low-code and add the guardrails of a platform. As a certified Zoho partner, Redecorporativa rebuilds prototypes and spreadsheets into production-grade Zoho Creator apps — proper data models, visual workflows, role-based security, and maintained integrations — so your app is something the whole team can rely on and grow." }
    ],
    faqs: [
      { q: "Should I stop using AI coding tools?", a: "No. They're brilliant for prototypes, internal tools, and exploring ideas. The point is to graduate business-critical apps onto a governed platform before real users and sensitive data depend on them." },
      { q: "What makes Zoho Creator 'production-ready'?", a: "Managed hosting with an SLA, a relational database, role-based security and audit logs, 1,000+ maintained integrations, and instant native mobile apps — the things a hand-coded script would have to reinvent." },
      { q: "Can you migrate our existing prototype to Zoho Creator?", a: "Yes. We assess what you have, keep what works, fix the data model, and rebuild it as a maintainable Zoho Creator app with the governance a production system needs." }
    ]
  },
  {
    slug: "zoho-books-vs-tally-accounting-software-india",
    title: "Zoho Books vs Tally: Which Accounting Software Should Indian Businesses Choose?",
    metaTitle: "Zoho Books vs Tally (2026) | Choosing Accounting Software in India",
    description:
      "Zoho Books vs Tally for Indian businesses in 2026 — a balanced look at pricing, GST and e-invoicing, cloud vs desktop, multi-user access, and which one fits your business.",
    keywords: [
      "Zoho Books vs Tally",
      "Tally vs Zoho Books India",
      "Zoho Books or Tally",
      "best accounting software for Indian business",
      "Tally alternative"
    ],
    category: "Zoho Books",
    date: "2026-06-22",
    readMins: 8,
    excerpt:
      "Tally has been the default for Indian accounting for years, but cloud-first Zoho Books is now a real alternative. Here's a clear, India-focused comparison of cost, compliance, and fit.",
    relatedApp: { label: "Zoho Books Implementation", href: "/zoho-books" },
    content: [
      { type: "p", text: "If you run a business in India, the accounting software conversation almost always starts with Tally — it's the most widely used package in the country and most accountants are fluent in it. Yet Zoho Books has quietly grown into a credible alternative: fully cloud-based, GST-ready, and tightly connected to a wider business suite. They're built on two different philosophies, so the better choice comes down to how your business actually operates day to day." },
      { type: "h2", text: "The core difference: cloud subscription vs desktop licence" },
      { type: "p", text: "Everything else flows from this one distinction. Tally is traditionally desktop software you buy once and run on a machine or a local network; TallyPrime has added browser access, but at its core it remains an on-premise, perpetual-licence product. Zoho Books is cloud-native software-as-a-service — accessible from any browser or mobile app, with data stored online and billed as a recurring subscription. Neither model is inherently better; each suits a different style of working." },
      { type: "h2", text: "Pricing compared (India, 2026)" },
      { type: "p", text: "The two pricing models aren't directly comparable — Tally is mainly a one-time purchase plus an annual renewal, while Zoho Books is an ongoing subscription — so weigh the total cost over a few years instead of just the headline price." },
      {
        type: "table",
        head: ["", "Zoho Books", "TallyPrime"],
        rows: [
          ["Model", "Cloud subscription (per org / month)", "One-time perpetual licence + annual TSS"],
          ["Entry cost", "≈ ₹899/mo Standard (≈ ₹749/mo on annual billing)", "Silver (single user) ≈ ₹22,500 one-time"],
          ["Multi-user", "Higher tiers (Professional ≈ ₹1,499/mo+) or per-user add-ons", "Gold (unlimited LAN users) ≈ ₹67,500 one-time"],
          ["Renewal / ongoing", "Subscription continues monthly or annually", "TSS renewal ≈ ₹4,500 (Silver) / ₹13,500 (Gold) per year"],
          ["Access", "Any browser, mobile app, anywhere", "Primarily desktop / local network"]
        ]
      },
      { type: "note", text: "All figures are indicative India pricing for 2026 and exclude 18% GST. Zoho Books annual billing saves roughly 15–17% versus monthly. Tally figures are one-time licence costs before GST, plus annual TSS. Always verify current pricing on Zoho's and Tally's official sites before you budget — both vendors update prices periodically." },
      { type: "h2", text: "Where Zoho Books pulls ahead" },
      {
        type: "ul",
        items: [
          "Access anywhere — work from a browser or phone without being tied to one office machine, which suits remote and multi-location teams",
          "Automatic updates and backups — no manual version upgrades or worrying about a failed hard drive taking your books with it",
          "Built-in automation — recurring invoices, payment reminders, bank feeds, and approval workflows out of the box",
          "Part of a connected suite — it plugs straight into Zoho CRM, Inventory, Payroll, and the rest of Zoho One, so sales-to-finance data flows without re-keying",
          "Lower entry cost — you can start a small business on the Standard plan for under ₹1,000 a month rather than a larger upfront outlay"
        ]
      },
      { type: "h2", text: "Where Tally still wins" },
      {
        type: "ul",
        items: [
          "Deep familiarity — most Indian accountants and CAs already know Tally inside out, so there's little training curve",
          "Works offline — it doesn't depend on a stable internet connection, which still matters in some locations",
          "One-time ownership — for a single user who keeps software for years, the perpetual licence can work out cheaper over a long horizon",
          "Established for statutory compliance — long track record with Indian GST returns, TDS, and the formats CAs expect"
        ]
      },
      { type: "h2", text: "GST, e-invoicing and compliance" },
      { type: "p", text: "Both handle Indian compliance well. Both support GST-compliant invoicing, GST returns, and e-invoicing / e-way bill generation. Zoho Books leans on cloud convenience — filing and e-invoice generation happen online and update automatically as rules change. Tally is a long-established choice your CA almost certainly already supports. If your accountant has a strong preference, that's a legitimate factor to weigh, because the smoothest workflow is one your finance partner is comfortable with." },
      { type: "h2", text: "Which should you choose?" },
      { type: "p", text: "Choose Zoho Books if you want cloud access, automation, a low monthly entry cost, and a finance system that connects to your CRM and the rest of your operations — especially if your team is distributed or growing. Stick with or choose Tally if your accounting is desktop-based, your CA strongly prefers it, you need reliable offline use, and a single perpetual licence covers your needs. Many growing businesses also run both during a transition — and as a certified Zoho partner we regularly migrate companies from Tally to Zoho Books, mapping ledgers, opening balances, and masters across cleanly so nothing is lost." }
    ],
    faqs: [
      {
        q: "Is Zoho Books cheaper than Tally?",
        a: "It depends on the time horizon. Zoho Books has a much lower entry cost — the Standard plan is around ₹899/month before GST (less on annual billing) — while TallyPrime Silver is a one-time licence of about ₹22,500 plus annual TSS. Over several years a single-user Tally setup can be cheaper, but Zoho Books usually wins on multi-user, multi-location, and total convenience. Confirm current pricing on each vendor's official site."
      },
      {
        q: "Can I migrate my data from Tally to Zoho Books?",
        a: "Yes. As a certified Zoho partner we handle Tally-to-Zoho Books migration end to end — chart of accounts, ledgers, opening balances, customers, vendors, and item masters — so your books are accurate and complete from day one."
      },
      {
        q: "Does Zoho Books support Indian GST and e-invoicing?",
        a: "Yes. Zoho Books supports GST-compliant invoicing, GST return filing, e-invoicing, and e-way bills for Indian businesses, with updates handled in the cloud as compliance rules change."
      }
    ]
  },
  {
    slug: "zoho-one-vs-individual-apps-cost-breakdown",
    title: "Zoho One vs Buying Individual Apps: Cost Breakdown",
    metaTitle: "Zoho One vs Individual Apps (2026) | India Cost Breakdown",
    description:
      "Is Zoho One cheaper than buying Zoho apps individually? A clear 2026 India cost breakdown comparing the all-in-one bundle against à la carte CRM, Books, People, Desk and more.",
    keywords: [
      "Zoho One vs individual apps",
      "Zoho One cost breakdown",
      "Zoho One vs buying apps separately",
      "is Zoho One worth it",
      "Zoho One pricing India"
    ],
    category: "Zoho One",
    date: "2026-06-24",
    readMins: 7,
    excerpt:
      "Zoho One bundles 45+ apps for one per-person price — but is it actually cheaper than buying just the few apps you need? Here's the honest math for Indian businesses in 2026.",
    relatedApp: { label: "Zoho One Implementation", href: "/zoho-one" },
    content: [
      { type: "p", text: "Zoho sells most of its apps two ways: individually, where you pay per app per user, or bundled as Zoho One, where one per-person price unlocks 45+ apps. The instinct is that buying only what you need must be cheaper — but the math flips faster than most people expect. Here's the honest breakdown for India in 2026." },
      { type: "h2", text: "How each pricing model works" },
      { type: "p", text: "Buying apps individually means a separate subscription for each one — CRM at one rate, Books at another, Desk at another — each billed per user (or per organisation, for Books). Zoho One charges a single price per person and includes the whole suite. Zoho One has two models: All-Employee, around ₹1,500 per employee per month (you must licence every employee), and Flexible User, around ₹3,500 per user per month (licence only actual users)." },
      { type: "note", text: "All figures are indicative India pricing for 2026, billed annually, before 18% GST. Zoho updates pricing periodically — always confirm current rates on Zoho's official pricing page before budgeting." },
      { type: "h2", text: "The tipping point: how many apps do you use?" },
      { type: "p", text: "The whole decision comes down to one question — how many paid apps will each person actually use? Stack up a typical four-app combination and the individual route already rivals the Zoho One All-Employee price, before you've added Projects, Analytics, Campaigns, SalesIQ, or the dozens of other apps the bundle throws in for free." },
      {
        type: "table",
        head: ["App (Standard/entry tier)", "Bought individually (per user/mo)"],
        rows: [
          ["Zoho CRM", "≈ ₹800"],
          ["Zoho Desk", "≈ ₹800"],
          ["Zoho People", "≈ ₹100"],
          ["Zoho Books", "≈ ₹749 / org (not per user)"],
          ["Four apps, roughly", "≈ ₹1,700+ per user/mo of stacked subscriptions"],
          ["Zoho One (All-Employee)", "≈ ₹1,500 per employee/mo — for all 45+ apps"]
        ]
      },
      { type: "p", text: "Even on conservative entry-tier numbers, three or four paid apps per person tends to cost about the same as — or more than — Zoho One, while Zoho One also hands you everything else at no extra charge. Push to higher tiers (CRM Professional, Desk Professional) and the individual route climbs well past the bundle." },
      { type: "h2", text: "When buying individual apps still makes sense" },
      {
        type: "ul",
        items: [
          "You genuinely use only one or two apps — e.g. just CRM, or just Books for a small finance team",
          "Only a tiny subset of staff touch any Zoho software, and even the Flexible User bundle is overkill",
          "You want to pilot a single app before committing to a wider rollout",
          "Your needs are stable and you have no plans to add departments or tools"
        ]
      },
      { type: "h2", text: "When Zoho One wins" },
      {
        type: "ul",
        items: [
          "Most of your team will use three or more apps — the bundle is usually cheaper at that point",
          "You want sales, finance, HR, support, and projects to share one connected data layer with no integration cost",
          "You're growing and don't want to renegotiate a new subscription every time you adopt another tool",
          "You'd rather manage one bill, one vendor, and one admin console instead of a stack of separate ones"
        ]
      },
      { type: "h2", text: "The cost the spreadsheet misses" },
      { type: "p", text: "Per-app math ignores the value of apps being designed to work together. With Zoho One, a deal won in CRM can flow to an invoice in Books, a project in Projects, and a new joiner in People without custom integration work. Stitching individual apps — or worse, apps from different vendors — together costs developer time and creates brittle connections. The bundle removes that line item entirely. Remember GST adds 18% to either route, and All-Employee requires licensing every employee, so a large non-digital workforce can make Flexible User the smarter pick." },
      { type: "h2", text: "How to decide in practice" },
      { type: "p", text: "List the apps each role actually needs, count the paid ones per person, and compare that running total against the relevant Zoho One model. As a certified Zoho partner we run this comparison for your real headcount and app mix — including which licensing model fits — so you land on the genuinely cheaper option rather than guessing." }
    ],
    faqs: [
      {
        q: "Is Zoho One cheaper than buying apps individually?",
        a: "Usually, once each person uses three or more paid apps. At that point a stack of individual subscriptions tends to match or exceed Zoho One's per-person price — and Zoho One throws in 40+ more apps at no extra cost. If you only use one or two apps, buying individually can be cheaper. Confirm current rates on Zoho's official site."
      },
      {
        q: "Do I have to licence every employee for Zoho One?",
        a: "On the All-Employee model (around ₹1,500/employee/month), yes — you licence everyone on payroll. The Flexible User model (around ₹3,500/user/month) lets you licence only actual users, which is better when a large part of your workforce never logs into Zoho."
      },
      {
        q: "Does Zoho One include the same app features as the individual versions?",
        a: "Zoho One includes the full versions of the apps it bundles, so you get the same core functionality. Some apps still have premium add-ons or higher tiers beyond what's included, and GST adds 18% to either route — verify specifics and current pricing on Zoho's official pages."
      }
    ]
  },
  {
    slug: "zoho-crm-implementation-checklist-smbs",
    title: "Zoho CRM Implementation Checklist for SMBs",
    metaTitle: "Zoho CRM Implementation Checklist for SMBs (2026)",
    description:
      "A practical, phase-by-phase Zoho CRM implementation checklist for small and mid-sized businesses in 2026 — from process mapping and configuration to migration, training, and the 90-day review.",
    keywords: [
      "Zoho CRM implementation checklist",
      "Zoho CRM setup for SMB",
      "Zoho CRM implementation steps",
      "Zoho CRM for small business",
      "how to implement Zoho CRM"
    ],
    category: "Zoho CRM",
    date: "2026-06-26",
    readMins: 8,
    excerpt:
      "Most CRM rollouts fail on process and adoption, not software. This phase-by-phase checklist keeps an SMB Zoho CRM implementation on track from kickoff to the 90-day review.",
    relatedApp: { label: "Zoho CRM Implementation", href: "/zoho-crm" },
    content: [
      { type: "p", text: "Buying Zoho CRM is the easy part. The reason CRM projects stall is almost never the software — it's skipping the groundwork, migrating messy data into a half-built system, and rolling it out before anyone knows how to use it. For a small or mid-sized business with no full-time admin, a clear sequence matters more than clever features. This checklist walks through every phase, in order, so your implementation actually sticks." },
      { type: "h2", text: "Phase 1 — Discovery and process mapping" },
      { type: "p", text: "Before you touch a single setting, write down how a deal moves through your business today — from first enquiry to closed revenue. Document the real pain points (leads going cold, no follow-up visibility, reporting done in spreadsheets), list the other tools that must connect (email, telephony, accounting, WhatsApp), and decide up front what data is actually worth bringing across. This phase decides everything that follows; rushing it is the single most common mistake." },
      {
        type: "ul",
        items: [
          "Map your sales process end to end and define your pipeline stages",
          "Identify integrations needed (email, phone, Books, marketing tools)",
          "List current pain points and the metrics you want CRM to improve",
          "Decide which historical data to migrate — and what to leave behind"
        ]
      },
      { type: "h2", text: "Phase 2 — Configure Zoho CRM first" },
      { type: "p", text: "Never migrate data into a system that isn't built. Set up your modules, custom fields, and picklist values so they match the process you mapped. Crucially, get your access model right: in Zoho CRM, Roles control which records a user can see (the hierarchy) and Profiles control what actions they can take (permissions). Building this before data and users arrive means ownership and visibility are correct from day one rather than retrofitted later." },
      {
        type: "table",
        head: ["Phase", "Key actions", "Typical time"],
        rows: [
          ["1. Discovery", "Process mapping, integrations list, data decisions", "Few days–1 week"],
          ["2. Configuration", "Modules, fields, pipeline, Roles & Profiles", "1–2 weeks"],
          ["3. Data migration", "Clean, map, sequence, import", "Few days–1 week"],
          ["4. Automation", "Assignment rules, workflows, blueprints", "Within configuration"],
          ["5. Testing & training", "UAT, role-based sessions, guides", "1 week"],
          ["6. Go-live & review", "Switch over, then 2 / 30 / 90-day reviews", "Ongoing"]
        ]
      },
      { type: "note", text: "A typical SMB implementation runs about 2–8 weeks depending on customisation, data volume, and complexity. Zoho CRM plan pricing changes periodically — verify current rates on Zoho's official site before budgeting licences." },
      { type: "h2", text: "Phase 3 — Clean and migrate your data" },
      { type: "p", text: "Garbage in, garbage out — and cleaning data before import is far easier than fixing it afterwards, because Zoho's interface is built for editing individual records, not bulk surgery. Be honest about your existing data: how many duplicates exist, what share of contacts have complete details, are company names spelled consistently. Then create a field-mapping document so every column in your old export lines up with the right Zoho field, paying special attention to dates, phone formats, and picklist values that need renaming." },
      { type: "p", text: "Import order matters: parent records must exist before child records can link to them. As a rule, import Accounts first, then Contacts, then Deals and activities — importing out of sequence breaks the relationships between records." },
      { type: "h2", text: "Phase 4 — Set up automation that earns its place" },
      { type: "p", text: "Automation is where an SMB gets its time back, but start with the few rules that remove daily friction rather than automating everything at once:" },
      {
        type: "ul",
        items: [
          "Assignment rules to route incoming leads to the right owner automatically",
          "Workflow rules to handle repetitive tasks — follow-up reminders, field updates, alerts",
          "Blueprints to enforce your sales process step by step so nothing gets skipped",
          "Email and (optionally) WhatsApp notifications tied to stage changes"
        ]
      },
      { type: "h2", text: "Phase 5 — Test, then train by role" },
      { type: "p", text: "Run a short user-acceptance test with a couple of real records before go-live — create a lead, move it through the pipeline, check the automations fire and the reports populate. Then train people by role rather than in one giant session: sales, support, and management each use the CRM differently. Provide a one-page reference guide per role and leave time for questions. Adoption is won or lost here, not in configuration." },
      { type: "h2", text: "Phase 6 — Go live, then review on a schedule" },
      { type: "p", text: "Switching on is a milestone, not the finish line. Put three reviews in the calendar: at 2 weeks survey users on what's clunky, at 30 days check data quality and whether automations are behaving, and at 90 days assess adoption and refine. Most of the long-term value comes from these tune-ups, not the initial build." },
      { type: "h2", text: "Where a partner saves you time" },
      { type: "p", text: "An SMB can absolutely run this checklist in-house, but the phases that derail people — honest data clean-up, getting Roles and Profiles right, rebuilding automations, and driving adoption — are exactly where experience pays off. As a certified Zoho partner we handle the implementation end to end, or coach your team through the parts you'd rather own, so the rollout lands once instead of being redone." }
    ],
    faqs: [
      {
        q: "How long does a Zoho CRM implementation take for an SMB?",
        a: "Usually about 2–8 weeks, depending on how much customisation you need, how much data you're migrating, and how clean that data is. The configuration and data clean-up phases — not the import itself — take most of the time."
      },
      {
        q: "What's the difference between Roles and Profiles in Zoho CRM?",
        a: "Roles define the record-visibility hierarchy — which records a user can see based on where they sit in the org. Profiles define permissions — what actions a user can perform. Set both up during configuration, before users and data arrive, so access is correct from day one."
      },
      {
        q: "What order should I import data into Zoho CRM?",
        a: "Import parent records before child records so relationships link correctly — typically Accounts first, then Contacts, then Deals and activities. Clean and de-duplicate the data before importing, since editing in bulk is much harder once it's inside the CRM."
      }
    ]
  },
  {
    slug: "best-zoho-apps-manufacturing-india",
    title: "Best Zoho Apps for Manufacturing Businesses in India",
    metaTitle: "Best Zoho Apps for Manufacturing in India (2026) | Practical Guide",
    description:
      "Which Zoho apps actually matter for a manufacturing business in India? A practical 2026 guide to Inventory, Creator, Books, CRM and People — what each one solves on the shop floor and how they fit together.",
    keywords: [
      "Zoho apps for manufacturing",
      "Zoho for manufacturing India",
      "Zoho Inventory manufacturing",
      "Zoho manufacturing ERP",
      "best Zoho apps for factory"
    ],
    category: "Zoho Inventory",
    date: "2026-06-30",
    readMins: 8,
    excerpt:
      "Manufacturing runs on stock, production orders, and tight margins — not generic CRM features. Here's which Zoho apps actually move the needle for Indian manufacturers, and how they connect.",
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" },
    content: [
      { type: "p", text: "Manufacturers don't need software that does everything — they need software that controls stock, tracks production, keeps GST-compliant books, and tells sales what can actually be promised. Zoho doesn't sell a single 'manufacturing ERP' box; instead, a few of its apps combine into a capable, affordable manufacturing stack. Here's what each app does for an Indian manufacturer in 2026, in the order most factories adopt them." },
      { type: "h2", text: "1. Zoho Inventory — the operational core" },
      { type: "p", text: "For most manufacturers this is the starting point. Zoho Inventory handles multi-warehouse stock, batch and serial tracking, and — crucially for production — Composite Items, which let you define a Bill of Materials by grouping raw materials and sub-assemblies into a finished good. When you build a finished product, raw-material stock is consumed and finished-goods stock goes up, so your numbers reflect what's actually on the shelf. It also manages purchase orders, sales orders, and order fulfilment across warehouses." },
      {
        type: "table",
        head: ["Zoho Inventory plan", "Price (India, 2026)", "Best for"],
        rows: [
          ["Free", "₹0 (≈ 50 orders/mo)", "Micro units testing the waters"],
          ["Standard", "≈ ₹1,499/mo (2 warehouses)", "Small manufacturers with basic multi-stock needs"],
          ["Professional", "≈ ₹2,999/mo", "Growing factories with higher order volume"],
          ["Premium", "≈ ₹4,999/mo (up to 25,000 orders/mo)", "High-volume, multi-warehouse operations"]
        ]
      },
      { type: "note", text: "Indicative India pricing for 2026, before 18% GST. Order limits and warehouse counts scale by plan. Verify current pricing on Zoho's official Inventory pricing page before budgeting — Zoho updates plans and limits periodically." },
      { type: "h2", text: "2. Zoho Creator — for the processes Inventory doesn't cover" },
      { type: "p", text: "No off-the-shelf app maps perfectly to a shop floor. Zoho Creator is a low-code platform for building exactly the pieces you're missing — a manufacturing-order screen that tracks raw-material consumption and work-in-progress, a machine-maintenance log, a quality-check form with pass/fail gates, or a job-card system for operators. Creator apps are relational and instantly available as native mobile apps, so a supervisor can log production from the floor rather than on paper. This is what lets manufacturers tailor Zoho to their real process instead of bending the process to the software." },
      { type: "h2", text: "3. Zoho Books — GST, costing and compliance" },
      { type: "p", text: "Manufacturing margins live and die on accurate costing and clean compliance. Zoho Books gives you GST-compliant invoicing, e-invoicing and e-way bills, purchase and expense tracking, and financial reporting — and it shares item and order data with Zoho Inventory, so a purchase or a dispatch doesn't have to be keyed twice. For Indian manufacturers juggling vendor bills, input credits, and statutory filings, this connection removes a whole layer of double entry." },
      { type: "h2", text: "4. Zoho CRM — from enquiry to confirmed order" },
      { type: "p", text: "On the demand side, Zoho CRM manages distributors, dealers, and B2B enquiries, then hands clean orders to operations. When a quote is accepted in CRM, a sales order can be generated and pushed to Inventory for fulfilment — so the sales promise and the stock reality stay in sync. For manufacturers selling through channel partners, CRM also tracks the long, multi-touch sales cycles that spreadsheets lose." },
      { type: "h2", text: "5. Zoho People — workforce on the floor" },
      { type: "p", text: "Factories are people-heavy and shift-driven. Zoho People handles attendance, shift scheduling, leave, and basic HR for a workforce that often isn't sitting at desks — useful once the operational apps are in place and you want the human side measured too." },
      { type: "h2", text: "How the stack fits together" },
      { type: "p", text: "The reason to keep this within Zoho is that the apps are built to share data. A typical flow: an enquiry is qualified in CRM, becomes a sales order, drives a manufacturing order tracked in Creator, consumes raw materials recorded in Inventory, and is invoiced in Books — without re-keying at any step. Bought separately the apps add up; under Zoho One (around ₹1,500 per employee per month, billed annually, before GST) the whole suite is one per-person price, which often works out cheaper once a factory uses three or more apps." },
      {
        type: "table",
        head: ["Business need", "Zoho app"],
        rows: [
          ["Stock, BOM, production output", "Zoho Inventory"],
          ["Custom shop-floor & QC apps", "Zoho Creator"],
          ["GST, e-invoicing, costing", "Zoho Books"],
          ["Dealers, enquiries, orders", "Zoho CRM"],
          ["Attendance, shifts, HR", "Zoho People"]
        ]
      },
      { type: "h2", text: "Where a partner helps" },
      { type: "p", text: "The hard part isn't buying these apps — it's modelling your Bills of Materials correctly, building the right Creator apps for your process, and wiring the apps together so data flows cleanly. As a certified Zoho partner we scope a manufacturer's real operation, start with the app that solves the biggest pain first (usually Inventory), and expand the stack in phases so the rollout is paid back as it goes rather than landing all at once." }
    ],
    faqs: [
      {
        q: "Does Zoho have a dedicated manufacturing ERP?",
        a: "Not as a single boxed product. Zoho delivers manufacturing capability by combining apps — Zoho Inventory for stock and Bills of Materials, Zoho Creator for custom production and quality apps, Zoho Books for GST and costing, and Zoho CRM for orders. Together they cover most of what an SMB manufacturer needs at a fraction of traditional ERP cost."
      },
      {
        q: "Can Zoho Inventory handle a Bill of Materials and production?",
        a: "Yes. Zoho Inventory's Composite Items let you define a Bill of Materials, grouping raw materials and sub-assemblies into finished goods. Building a finished item consumes raw-material stock and increases finished-goods stock. For deeper production tracking — work-in-progress, job cards, quality gates — Zoho Creator adds custom apps on top."
      },
      {
        q: "How much does a Zoho manufacturing setup cost in India?",
        a: "It depends on which apps and how many users. Individually, Zoho Inventory starts around ₹1,499/month (before GST) with higher tiers for more volume. For a multi-app setup, Zoho One bundles the whole suite at around ₹1,500 per employee per month (billed annually, before GST), which is often cheaper once you use three or more apps. Confirm current pricing on Zoho's official site."
      }
    ]
  },
  {
    slug: "zoho-crm-real-estate-setup-guide",
    title: "Zoho CRM for Real Estate: A Practical Setup Guide",
    metaTitle: "Zoho CRM for Real Estate Setup Guide (2026) | Leads, Properties & Portals",
    description:
      "A practical 2026 guide to setting up Zoho CRM for real estate — custom modules for properties, lead capture from 99acres and MagicBricks, site-visit workflows, and the automation that keeps deals moving.",
    keywords: [
      "Zoho CRM for real estate",
      "Zoho CRM real estate setup",
      "real estate CRM India",
      "Zoho CRM property management",
      "Zoho CRM 99acres MagicBricks integration"
    ],
    category: "Zoho CRM",
    date: "2026-07-01",
    readMins: 8,
    excerpt:
      "Real estate runs on leads, listings, and follow-up — not generic CRM fields. Here's how to configure Zoho CRM around property enquiries, portal leads, and site visits so nothing slips.",
    relatedApp: { label: "Zoho CRM Implementation", href: "/zoho-crm" },
    content: [
      { type: "p", text: "Real estate is a follow-up business. Leads come from a dozen places — property portals, hoardings, referrals, WhatsApp — and the deal is won by whoever follows up fastest and never loses track. Zoho CRM is a strong fit for this, but only once it's configured around how property actually sells rather than left on its default sales settings. This guide walks through a practical setup for an Indian agency or developer in 2026." },
      { type: "h2", text: "Step 1 — Model properties as their own module" },
      { type: "p", text: "Zoho CRM's out-of-the-box fields are built for generic B2B sales, not property. The first move is to create a custom Properties module (or repurpose Products) to catalogue your listings — with fields for property type (1BHK, 2BHK, 3BHK, villa, plot, commercial), location, price, area, status (available, under offer, sold), and the owner or builder. Then link each Lead, Contact, and Deal to the property they're interested in, so every enquiry is tied to real inventory instead of a note in someone's head." },
      { type: "h2", text: "Step 2 — Add the fields real estate actually needs" },
      { type: "p", text: "In the Leads module, add the custom fields that decide whether a lead is worth chasing today: budget range, property interest, preferred location, financing status (loan vs cash), and timeline to buy. These few fields turn a flat list of enquiries into something you can prioritise and route. Rename standard modules where it helps — many agencies relabel 'Deals' to 'Bookings' so the pipeline speaks the team's language." },
      { type: "h2", text: "Step 3 — Capture leads from every portal automatically" },
      { type: "p", text: "This is where most agencies leak money. Leads from 99acres, MagicBricks, Housing.com, your website, and WhatsApp should land in CRM automatically, tagged with their source, not copied over by hand hours later. Set up a Lead Source picklist covering every channel, then use web-to-lead forms for your site and email parsing (each portal gets its own forwarding address with field mapping) so portal enquiries convert straight into leads. Tracking source properly also tells you, months later, which portals actually produce bookings and which just burn budget." },
      {
        type: "table",
        head: ["Lead source", "How it feeds Zoho CRM"],
        rows: [
          ["Website enquiry", "Web-to-lead form maps straight into the Leads module"],
          ["99acres / MagicBricks / Housing", "Email parsing — each portal forwards to a mapped address"],
          ["WhatsApp", "WhatsApp Business channel creates and routes a lead"],
          ["Referral / hoarding / walk-in", "Manual entry or a quick mobile form, tagged by source"]
        ]
      },
      { type: "note", text: "Zoho CRM plan pricing changes periodically — verify current rates on Zoho's official site before budgeting licences. Zoho CRM doesn't ship with native 99acres/MagicBricks connectors, so portal capture is set up via email parsing and web forms as part of implementation." },
      { type: "h2", text: "Step 4 — Route leads and automate the follow-up" },
      { type: "p", text: "Speed-to-lead decides real estate. Use assignment rules to route a new enquiry to the right agent instantly — by location, project, or round-robin — and workflow rules to fire an immediate acknowledgement (email or WhatsApp) plus a follow-up task so no lead sits untouched. A blueprint can enforce your actual sales stages — New → Contacted → Site Visit Scheduled → Visited → Negotiation → Booked — so an agent can't skip a step, and managers can see exactly where every deal is stuck." },
      { type: "h2", text: "Step 5 — Manage site visits and documents" },
      { type: "p", text: "Site visits are the hinge of a property deal, so make them first-class in CRM. Integrate a scheduling tool (like Calendly) or use CRM calendar and reminders so visits are booked, confirmed, and followed up automatically. Keep property brochures, floor plans, price sheets, and agreements attached to the relevant property or deal record, so an agent pulls the right document in seconds instead of digging through a shared drive." },
      { type: "h2", text: "Step 6 — Reporting and mobile" },
      { type: "p", text: "Build dashboards for the numbers that run the business: leads by source, conversion by agent, site-visit-to-booking ratio, and pipeline value by project. Because agents live in the field, the Zoho CRM mobile app matters as much as the desktop view — leads, follow-ups, and property details all travel, and a visit can be logged from the site rather than remembered later. Zia, Zoho's AI assistant, can add lead scoring and next-best-action suggestions on top." },
      { type: "h2", text: "Where a partner helps" },
      { type: "p", text: "The features are all there; the value is in the configuration — modelling properties correctly, wiring up every portal so no lead is missed, and building automation that fits your sales process rather than a generic one. As a certified Zoho partner, Redecorporativa sets Zoho CRM up around your real estate workflow end to end — custom modules, portal lead capture, site-visit automation, and dashboards — so your team spends time closing rather than chasing." }
    ],
    faqs: [
      {
        q: "Can Zoho CRM capture leads from 99acres and MagicBricks?",
        a: "Yes, though not through a native connector. Portal enquiries are captured via email parsing — each portal forwards to a dedicated address with its fields mapped into CRM — and website enquiries via web-to-lead forms. Every lead is tagged with its source, so you can see which portals actually produce bookings. This is set up as part of implementation."
      },
      {
        q: "How do I track properties and listings in Zoho CRM?",
        a: "Create a custom Properties module (or repurpose Products) with fields for type, location, price, area, and status, then link each lead, contact, and deal to the property they're interested in. That keeps every enquiry tied to real inventory and makes matching buyers to listings straightforward."
      },
      {
        q: "Is Zoho CRM good for a small real estate agency?",
        a: "Yes. With custom modules, portal lead capture, assignment rules, and a blueprint for your sales stages, even a small agency gets fast follow-up and clear pipeline visibility at a low per-user cost. The key is configuring it around a property workflow rather than using the default sales setup."
      }
    ]
  },
  {
    slug: "zoho-inventory-vs-zoho-books",
    title: "Zoho Inventory vs Zoho Books: Which Do You Need First?",
    metaTitle: "Zoho Inventory vs Zoho Books (2026) | Which One Do You Need First?",
    description:
      "Zoho Inventory and Zoho Books overlap on stock tracking but solve different problems. A 2026 guide to what each does, where they overlap, and which to start with.",
    keywords: [
      "Zoho Inventory vs Zoho Books",
      "Zoho Inventory or Zoho Books",
      "Zoho Books inventory management",
      "Zoho Inventory pricing 2026",
      "do I need Zoho Inventory"
    ],
    category: "Zoho Inventory",
    date: "2026-07-03",
    readMins: 7,
    excerpt:
      "Both track stock, both are Zoho apps, and that's exactly why people get stuck choosing. Here's the real difference, where they overlap, and which one to start with.",
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" },
    content: [
      { type: "p", text: "Zoho Books has inventory tracking built in. Zoho Inventory is a dedicated inventory app. Both track stock, both are Zoho products, and both show up in the same search results — which is exactly why so many businesses get stuck deciding between them. The short answer: they solve different problems, and plenty of businesses eventually run both. Here's how to tell which one you need first." },
      { type: "h2", text: "1. What each one is actually built for" },
      { type: "p", text: "Zoho Books is accounting software. Its job is invoicing, expenses, GST returns, bank reconciliation, and financial reporting — with basic item and stock tracking included so you can invoice against inventory without a second system. Zoho Inventory is operations software. Its job is stock accuracy across multiple warehouses, purchase and sales order management, Bills of Materials for assembled goods, batch and serial tracking, and shipping integrations with couriers. One answers 'what did we earn and owe GST on'; the other answers 'what do we have, where, and how much can we sell right now.'" },
      { type: "h2", text: "2. Where they overlap" },
      { type: "p", text: "Both let you create items, track quantity on hand, and reduce stock when you invoice a sale. For a business selling a small number of products from one location with no assembly or multi-channel selling, Zoho Books' built-in inventory is often genuinely enough — adding Zoho Inventory on top would just be a second system to maintain." },
      {
        type: "table",
        head: ["Capability", "Zoho Books", "Zoho Inventory"],
        rows: [
          ["Invoicing, expenses, GST filing", "Yes — core function", "No — syncs to Books"],
          ["Basic stock quantity tracking", "Yes", "Yes"],
          ["Multiple warehouses/locations", "Limited", "Yes"],
          ["Bills of Materials / assembly", "No", "Yes (Composite Items)"],
          ["Batch & serial number tracking", "No", "Yes"],
          ["Multi-channel selling (Amazon, Shopify, etc.)", "No", "Yes"],
          ["Purchase order & reorder automation", "Basic", "Advanced"],
          ["Shipping carrier integration", "No", "Yes"]
        ]
      },
      { type: "h2", text: "3. Signs you need Zoho Inventory, not just Zoho Books" },
      {
        type: "ul",
        items: [
          "You stock and sell from more than one warehouse or location",
          "You manufacture or assemble finished goods from raw materials (Bills of Materials)",
          "You sell the same products across multiple channels — website, Amazon, Flipkart, a physical store",
          "You need batch or serial number tracking for compliance or warranty reasons",
          "Your reorder points and purchase orders are currently a spreadsheet, not a system"
        ]
      },
      { type: "h2", text: "4. Pricing — 2026" },
      { type: "p", text: "Zoho Inventory is sold on its own tiered pricing, separate from Zoho Books, with a free plan for very small volumes and paid tiers scaling by monthly order volume and number of users/warehouses. If you're already on Zoho One, Zoho Inventory is typically included at no extra cost — worth checking before you buy it as a standalone subscription." },
      { type: "note", text: "Zoho Inventory pricing scales by monthly order volume, users, and warehouses, and Zoho periodically revises tiers — verify current plans and rupee pricing on Zoho's official Inventory pricing page before budgeting. If you're on Zoho One, check your bundle first." },
      { type: "h2", text: "5. How the two connect" },
      { type: "p", text: "You don't have to choose forever. Zoho Inventory syncs natively with Zoho Books — sales orders, purchase orders, and stock movements in Inventory flow through to Books as invoices, bills, and journal entries, so your accountant sees a financially accurate picture without re-entering anything. The common path for a growing business is to start on Zoho Books alone, and add Zoho Inventory once operations outgrow what Books' basic tracking can handle — usually around the point of adding a second warehouse, a manufacturing step, or a second sales channel." },
      { type: "h2", text: "Where a partner helps" },
      { type: "p", text: "The decision itself is usually simple once you map it against your actual operation — the harder part is the setup: getting item structures, warehouses, and Bills of Materials modelled correctly from day one so a later migration isn't needed. As a certified Zoho partner, we assess whether Books alone covers you or Inventory is worth adding now, then configure whichever combination fits — with a clean sync to Books either way." }
    ],
    faqs: [
      {
        q: "Can I use Zoho Books without Zoho Inventory?",
        a: "Yes. Zoho Books includes basic item and stock tracking, which is enough for a small business selling a limited product range from one location with no assembly. You only need Zoho Inventory once you add multiple warehouses, manufacturing/assembly, multi-channel selling, or batch and serial tracking."
      },
      {
        q: "Is Zoho Inventory included in Zoho One?",
        a: "For most Zoho One editions, yes — Zoho Inventory is bundled into the suite at no extra per-app cost. If you're already on Zoho One, check your specific plan before purchasing Zoho Inventory as a standalone subscription, since bundle inclusions can change."
      },
      {
        q: "Do Zoho Inventory and Zoho Books sync automatically?",
        a: "Yes. Sales orders, purchase orders, and stock movements recorded in Zoho Inventory flow through to Zoho Books as invoices, bills, and accounting entries, so finance sees an accurate, up-to-date picture without manual re-entry once the two are connected."
      }
    ]
  },
  {
    slug: "zoho-inventory-pricing-plans-2026",
    title: "Zoho Inventory Pricing in 2026: Plans, Limits, and Hidden Costs",
    metaTitle: "Zoho Inventory Pricing 2026 | Plans, Order Limits & Add-On Costs Explained",
    description:
      "Zoho Inventory moved to a new plan structure in 2026 — Standard, Premium, Plus, and Enterprise. Here's what each plan costs, the order and user limits that matter, and the add-on costs to budget for.",
    keywords: [
      "Zoho Inventory pricing",
      "Zoho Inventory plans 2026",
      "Zoho Inventory cost",
      "Zoho Inventory order limits",
      "Zoho Inventory free plan"
    ],
    category: "Zoho Inventory",
    date: "2026-07-05",
    readMins: 7,
    excerpt:
      "Zoho Inventory's 2026 lineup prices by organisation, not per user — but order volume, locations, and add-ons decide what you actually pay. A plain-English breakdown.",
    content: [
      { type: "p", text: "Zoho Inventory refreshed its plan lineup in 2026, and if you last looked at pricing a year or two ago, the names and limits you remember have changed. The old Standard / Professional / Premium ladder has been replaced by Standard, Premium, Plus, and Enterprise — priced per organisation, not per user — with order volume as the main lever. This guide walks through the current plans, the limits that actually decide which one you need, and the add-on costs that catch teams out." },
      { type: "h2", text: "The 2026 plan lineup" },
      { type: "p", text: "All plans are priced per organisation per month, billed annually. Every paid plan includes composite items, dropshipment, backordering, and a customer portal; the differences are volume and depth." },
      {
        type: "table",
        head: ["Plan", "Price (USD, billed annually)", "Orders / month", "Users", "Locations"],
        rows: [
          ["Free", "$0", "50", "1", "1"],
          ["Standard", "≈ $29 / org / month", "500", "3", "2"],
          ["Premium", "≈ $79 / org / month", "3,000", "5", "4"],
          ["Plus", "≈ $129 / org / month", "7,500", "10", "6"],
          ["Enterprise", "≈ $249 / org / month", "15,000", "10", "10"]
        ]
      },
      { type: "note", text: "Figures are from Zoho's official pricing as of mid-2026, exclusive of local taxes (18% GST applies on Indian invoices), and the Indian edition is priced separately in rupees. Zoho revises plans and limits periodically — always verify current pricing on Zoho's official site before budgeting." },
      { type: "h2", text: "What you get as you move up" },
      {
        type: "ul",
        items: [
          "Standard covers structured order management — composite items, dropshipment, backordering, and the customer portal — enough for a small trading business moving beyond spreadsheets",
          "Premium is where serious inventory control unlocks: serial number and batch tracking, barcode generation, stock counting, unit-of-measure conversion, workflow automation, bin locations, and a vendor portal",
          "Plus bundles a premium Zoho Commerce plan — an online store builder with WhatsApp commerce, abandoned-cart recovery, and loyalty tools — useful if you sell D2C and want stock and storefront in one subscription",
          "Enterprise adds Zoho Analytics for advanced reporting and per-contact multi-currency, aimed at high-volume, multi-location distribution"
        ]
      },
      { type: "p", text: "For most product businesses we implement, Premium is the sweet spot: batch/serial tracking and barcode workflows are usually the features that justify moving off the entry plan, well before order volume does." },
      { type: "h2", text: "The add-on costs people forget" },
      { type: "p", text: "Because plans are priced per organisation, you don't pay per seat — but you do pay to stretch any limit. As of 2026, indicative add-on pricing (billed annually) is:" },
      {
        type: "ul",
        items: [
          "Extra users — ≈ $7.50 per user / month beyond your plan's included seats",
          "Extra orders — ≈ $7.50 per additional block of 500 orders / month",
          "Extra locations — ≈ $10 per location / month",
          "Advanced autoscans — ≈ $8 per 50 document scans / month",
          "Advanced warehousing (WMS features) — ≈ $124 / month, relevant only for serious multi-bin warehouse operations"
        ]
      },
      { type: "p", text: "The practical implication: a Standard subscription with two extra users and one extra order block costs more than it first appears, and at that point comparing against Premium's bigger allowances is worth five minutes of arithmetic. Also remember an 'order' counts sales orders across all connected channels — Shopify, Amazon, Flipkart, and manual orders all draw from the same monthly quota." },
      { type: "h2", text: "Free plan, trials, and Zoho One" },
      { type: "p", text: "The free plan (50 orders, one user, one location) is a real working edition, not a demo — fine for validating the product or running a very small operation. Every sign-up also gets a 14-day trial of paid features. And if your business needs three or more Zoho apps, check Zoho One before buying Inventory standalone: most Zoho One editions bundle Inventory alongside CRM, Books, and forty-plus other apps, which changes the cost equation entirely. As a certified Zoho partner, we routinely find the bundle beats standalone subscriptions once two or three departments are involved — we'll model both against your order volumes before you commit." }
    ],
    faqs: [
      {
        q: "How much does Zoho Inventory cost per month in 2026?",
        a: "On annual billing, Standard is around $29, Premium $79, Plus $129, and Enterprise $249 per organisation per month, plus local taxes. Pricing is per organisation, not per user — each plan includes a set number of users, orders, and locations, with paid add-ons beyond that. The Indian edition is priced separately in rupees; verify current figures on Zoho's official pricing page."
      },
      {
        q: "What happens if I exceed my plan's monthly order limit?",
        a: "You can purchase additional order blocks (around $7.50 per 500 orders per month, billed annually) or upgrade to the next plan. Orders from all connected sales channels count toward the same quota, so multi-channel sellers should size their plan on total order volume, not just one storefront."
      },
      {
        q: "Is Zoho Inventory really free for small businesses?",
        a: "Yes — the free plan supports 50 orders a month, one user, and one location, with core features like composite items, dropshipment, and backordering included. It suits very small or early-stage operations; most businesses outgrow it at the point they need more users or serial/batch tracking, which starts on paid plans."
      }
    ],
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-shopify-amazon-integration-guide",
    title: "Connecting Zoho Inventory to Shopify and Amazon: A Practical Setup Guide",
    metaTitle: "Zoho Inventory + Shopify & Amazon Integration (2026) | Setup Guide",
    description:
      "How to connect Shopify and Amazon to Zoho Inventory for one stock pool across channels — the setup steps, the mapping decisions that matter, and the mistakes that cause oversells.",
    keywords: [
      "Zoho Inventory Shopify integration",
      "Zoho Inventory Amazon integration",
      "multichannel inventory management",
      "sync Shopify stock with Zoho Inventory",
      "Zoho Inventory sales channels"
    ],
    category: "Zoho Inventory",
    date: "2026-07-06",
    readMins: 7,
    excerpt:
      "One stock pool, every channel: what actually happens when you plug Shopify and Amazon into Zoho Inventory, and the four mapping decisions to get right before you switch on sync.",
    content: [
      { type: "p", text: "The moment a product business sells on more than one channel — a Shopify store plus an Amazon listing is the classic combination — stock control stops being a spreadsheet problem and becomes a timing problem. A unit sold on Amazon at 2 pm must disappear from Shopify before someone else buys it at 2:05. Zoho Inventory's native integrations exist to solve exactly this: orders from every connected channel flow into one system, and stock levels flow back out. This guide covers how the connection works, the configuration decisions that matter, and the traps we see businesses fall into." },
      { type: "h2", text: "What the integrations actually do" },
      { type: "p", text: "Both the Shopify and Amazon integrations are native — built and maintained by Zoho, no third-party connector required. Once connected, sales orders from the channel sync into Zoho Inventory automatically on a schedule you choose, and stock changes in Zoho Inventory push back to the channel. Items can be matched to your existing Zoho Inventory items or imported fresh, and fulfilment status flows both ways so a shipment recorded in Zoho marks the order fulfilled on the storefront." },
      { type: "h2", text: "Setting up Shopify: the four decisions that matter" },
      { type: "p", text: "The connection itself is quick — from Settings, choose Shopping Cart, set up Shopify, and authorise the app against your store. The configuration screen afterwards is where implementations succeed or fail. Four settings deserve real thought:" },
      {
        type: "ul",
        items: [
          "Item mapping — decide whether Shopify products link to existing Zoho items (match on SKU, so clean your SKUs first) or import as new records; mismatched items are the number-one cause of wrong stock counts",
          "Warehouse mapping — map each Shopify location to a Zoho Inventory warehouse, or point everything at one primary warehouse; note that Zoho pushes your combined stock across warehouses to Shopify as one available quantity",
          "Customer mapping — track every Shopify buyer as an individual contact, or roll all storefront orders under a single 'Shopify customer' record to keep your contact list lean",
          "Sync frequency and import date — choose how often orders pull in and from which date history should backfill; more frequent sync means fresher stock figures on the storefront"
        ]
      },
      { type: "p", text: "Multiple Shopify stores can connect to the same Zoho Inventory organisation — useful if you run separate storefronts per country or brand — and each store gets its own configuration and sync history." },
      { type: "h2", text: "Adding Amazon to the mix" },
      { type: "p", text: "The Amazon marketplace integration follows the same pattern: connect your seller account, map items, and orders sync in alongside your Shopify orders. The practical differences are operational. Amazon SKUs often differ from your website SKUs for the same physical product, so plan your item-matching before connecting — in Zoho Inventory a single item can be linked to its listing on each channel, which is what keeps one stock pool accurate everywhere. If you use FBA for some products, decide upfront which stock Zoho Inventory should treat as sellable for other channels, since Amazon-warehoused stock isn't available to fulfil your Shopify orders." },
      { type: "h2", text: "The traps that cause oversells" },
      {
        type: "table",
        head: ["Trap", "What happens", "How to avoid it"],
        rows: [
          ["Dirty SKUs before connecting", "Duplicate items, stock split across records", "Standardise SKUs in a cleanup pass first"],
          ["Ignoring the order quota", "Sync stops mid-month when plan limit hits", "Size your plan on total orders across all channels"],
          ["Manual stock edits on the channel", "Zoho and storefront figures drift apart", "Make Zoho Inventory the single source of truth"],
          ["Untracked bundles/kits", "Components oversold", "Model bundles as composite items in Zoho"]
        ]
      },
      { type: "note", text: "Channel integrations are available on Zoho Inventory's paid plans, and every synced order — Shopify, Amazon, or manual — counts against your plan's monthly order limit. Plan tiers and limits change periodically, so verify current plan details and pricing on Zoho's official site before committing." },
      { type: "h2", text: "When native sync isn't enough" },
      { type: "p", text: "The native integrations cover the common cases well. You'll need extra tooling — Zoho Flow, a custom function, or a middleware pass — when you have channel-specific pricing rules, partial-location stock allocation (say, only 80% of stock visible to Amazon), or marketplaces Zoho doesn't natively support. That's implementation work, not a product limitation, and it's where a partner earns their fee: we've seen more multichannel projects fail from skipped SKU hygiene than from any missing feature. A half-day audit of your item master before connecting anything is the cheapest insurance you can buy." }
    ],
    faqs: [
      {
        q: "Does Zoho Inventory sync stock to Shopify and Amazon in real time?",
        a: "Sync runs on a configurable schedule rather than instantaneously, and you can trigger a manual sync at any time. For most businesses the scheduled sync keeps channels accurate enough to prevent oversells; very high-velocity sellers should keep safety stock buffers on fast-moving SKUs."
      },
      {
        q: "Can I connect more than one Shopify store to Zoho Inventory?",
        a: "Yes — multiple Shopify stores can connect to a single Zoho Inventory organisation, each with its own item mapping, warehouse mapping, and sync history. This suits businesses running separate storefronts per brand or country while managing one stock pool."
      },
      {
        q: "Do Shopify and Amazon orders count toward my Zoho Inventory plan limit?",
        a: "Yes. Orders from every connected channel, plus manually created orders, draw from the same monthly order quota on your plan. Multichannel sellers should size their plan on combined volume across all channels — and check current plan limits on Zoho's official pricing page, as tiers change periodically."
      }
    ],
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-people-vs-keka-hr-software-india",
    title: "Zoho People vs Keka: HR Software Costs for Indian SMBs (2026)",
    metaTitle: "Zoho People vs Keka (2026) | HR Software Comparison for Indian SMBs",
    description:
      "Zoho People and Keka price HR software in completely different ways — per employee vs fixed blocks. A 2026 cost comparison for Indian SMBs at 25, 100, and 300 headcount.",
    keywords: [
      "Zoho People vs Keka",
      "Zoho People pricing India",
      "Keka pricing",
      "HR software for SMBs India",
      "HRMS comparison India"
    ],
    category: "Zoho People",
    date: "2026-07-08",
    readMins: 7,
    excerpt:
      "The biggest difference between Zoho People and Keka isn't features — it's how they charge. Here's what each actually costs at 25, 100, and 300 employees in 2026.",
    content: [
      { type: "p", text: "Most Zoho People vs Keka comparisons argue about features. In our experience implementing HR systems for Indian SMBs, the decision usually turns on something more basic: the two products charge in completely different ways, and the same company can pay wildly different amounts depending on headcount. This guide runs the numbers at three team sizes, then covers where each product is actually stronger." },
      { type: "h2", text: "Two opposite pricing models" },
      { type: "p", text: "Zoho People charges per employee per month, starting near ₹50 and rising by plan tier — so a 20-person company pays for exactly 20 people. Keka sells fixed monthly blocks: as of 2026, plans start around ₹9,999 per month covering up to 100 employees, with a per-employee charge beyond that. The block model means a 25-person company pays the same base as a 95-person company." },
      {
        type: "table",
        head: ["Headcount", "Zoho People (approx.)", "Keka (approx.)"],
        rows: [
          ["25 employees", "₹1,250–5,750 / month depending on plan", "₹9,999+ / month (base block)"],
          ["100 employees", "₹5,000–23,000 / month depending on plan", "₹9,999–15,999 / month"],
          ["300 employees", "₹15,000–69,000 / month depending on plan", "₹27,999–45,999 / month"]
        ]
      },
      { type: "note", text: "Indicative 2026 figures, billed annually, before 18% GST. Zoho People tiers run roughly ₹50–₹230 per employee per month (Essential to Enterprise); Keka's blocks and per-employee overage vary by plan, and Keka typically adds a one-time setup fee. Both vendors revise pricing — verify current rates on the official Zoho People and Keka pricing pages before budgeting." },
      { type: "p", text: "The pattern is clear: under about 75 employees, Zoho People is almost always cheaper — often by a factor of three or more. Between 100 and 300 employees the gap narrows, and the comparison shifts to features and payroll depth rather than raw price." },
      { type: "h2", text: "Where Keka is genuinely strong" },
      {
        type: "ul",
        items: [
          "Payroll-first design — Indian statutory compliance (PF, ESI, PT, TDS) is native to the core product, not an add-on",
          "Polished employee experience — its mobile app and self-service screens are a frequent reason teams shortlist it",
          "Performance management depth on higher plans, including 360° reviews and OKR tracking",
          "Strong fit for HR teams that want an all-in-one HR + payroll product and don't use other business software from the same vendor"
        ]
      },
      { type: "h2", text: "Where Zoho People wins" },
      {
        type: "ul",
        items: [
          "Per-employee pricing that scales down — small teams pay small bills, and there's a free plan for up to 5 employees",
          "Ecosystem leverage — native links to Zoho CRM, Books, Expense, and Recruit; HR data flows into the systems your business already runs on",
          "Zoho Payroll adds Indian statutory compliance for roughly ₹33 per employee per month, keeping the combined cost well under Keka at SMB sizes",
          "Deep customisation — custom forms, approval workflows, and Deluge scripting for HR processes that don't fit a template",
          "Included in Zoho One and Zoho People Plus — if you already own the bundle, you may already be paying for it"
        ]
      },
      { type: "h2", text: "The payroll question" },
      { type: "p", text: "Keka's strongest argument is payroll: it's built in, mature, and handles Indian compliance without integration work. Zoho's answer is Zoho People + Zoho Payroll, two products from one vendor with a native sync. For standard salary structures, both handle PF, ESI, professional tax, and TDS filings competently. If your payroll has heavy complexity — multiple legal entities, unusual wage structures, large contractor workforces — evaluate both with your actual payroll register in the trial, not the demo data." },
      { type: "h2", text: "How we'd decide" },
      { type: "p", text: "Under 75 employees, the maths favours Zoho People strongly, and the free tier plus 30-day trial make it a low-risk start. Already on Zoho CRM or Books? The ecosystem case adds to it — one vendor, one login, HR data connected to finance and sales. Choose Keka when a polished standalone HR-plus-payroll experience is the priority, the block price fits your headcount, and you don't need HR connected to a wider business suite. As a certified Zoho partner we're transparent about the bias in our position — which is exactly why we recommend running both trials against your own leave policy, shift patterns, and payroll register before signing either contract." }
    ],
    faqs: [
      {
        q: "Which is cheaper for a small company — Zoho People or Keka?",
        a: "For teams under about 75 employees, Zoho People is usually significantly cheaper because it charges per employee (from around ₹50/employee/month in 2026) while Keka bills a fixed block starting near ₹9,999/month regardless of whether you have 20 or 95 staff. Verify current pricing on both vendors' official pages."
      },
      {
        q: "Does Zoho People include Indian payroll compliance?",
        a: "Payroll is handled by Zoho Payroll, a companion product that syncs natively with Zoho People and covers PF, ESI, professional tax, and TDS for roughly ₹33 per employee per month as of 2026. Keka includes payroll in its core plans instead. Either route delivers compliant Indian payroll — the difference is packaging and price."
      },
      {
        q: "Is Zoho People included in Zoho One?",
        a: "Yes. Zoho People is part of the Zoho One bundle and also available in the Zoho People Plus HR suite. If your company already licenses Zoho One, check your subscription before buying separate HR software — you may already have it."
      }
    ],
    relatedApp: { label: "Zoho People", href: "/zoho-people" }
  },
  {
    slug: "zoho-payroll-india-pricing-setup",
    title: "Zoho Payroll in India: Pricing, Features & Setup Guide",
    metaTitle: "Zoho Payroll India 2026 | Pricing, Features & Setup Guide",
    description:
      "A practical 2026 guide to Zoho Payroll in India — plan pricing, PF/ESI/PT/TDS compliance, what setup involves, and how it connects to Zoho Books and People.",
    keywords: [
      "Zoho Payroll India",
      "Zoho Payroll pricing India",
      "Zoho Payroll setup",
      "payroll software India 2026",
      "Zoho Payroll PF ESI TDS"
    ],
    category: "Zoho People",
    date: "2026-07-10",
    readMins: 8,
    excerpt:
      "Running payroll in India means juggling PF, ESI, PT, and TDS every month. Here's what Zoho Payroll costs in 2026, what it automates, and what a clean setup actually involves.",
    relatedApp: { label: "Zoho People", href: "/zoho-people" },
    content: [
      { type: "p", text: "Indian payroll is deceptively hard. It isn't just paying salaries — it's computing PF and ESI correctly, deducting professional tax by state, running TDS under the right income-tax regime, generating payslips and Form 16, and filing on time, every month. Zoho Payroll is built specifically for that Indian compliance burden, and it plugs into the rest of the Zoho suite. Here's a clear look at what it costs in 2026, what it actually does, and how to set it up properly." },
      { type: "h2", text: "What Zoho Payroll handles" },
      { type: "p", text: "The point of dedicated payroll software is to turn a stressful monthly scramble into a repeatable, auditable process. Zoho Payroll covers the full run:" },
      {
        type: "ul",
        items: [
          "Automatic statutory calculations — PF, ESI, Professional Tax, and Labour Welfare Fund computed to current rules",
          "TDS on salary under Section 192 — based on each employee's IT declarations, regime choice, and salary structure",
          "Salary structures and payslips — flexible components, automated payslip generation and distribution",
          "Employee self-service — a portal and mobile app where staff view payslips, submit IT declarations, and upload proofs",
          "Compliance documents — Form 16 Part B, challans, and reports for PF/ESI/PT filing",
          "Direct salary payments — bank transfers and integration with supported banks for one-click payouts"
        ]
      },
      { type: "h2", text: "Zoho Payroll pricing in India (2026)" },
      { type: "p", text: "Zoho Payroll uses a base-plus-per-employee model: each plan includes a block of employees for a fixed monthly fee, then charges a small per-head rate above that. There's a free tier for very small teams." },
      {
        type: "table",
        head: ["Plan", "Indicative price (India, 2026)", "Best for"],
        rows: [
          ["Free", "₹0 (up to ~10 employees)", "Startups and micro teams"],
          ["Standard", "≈ ₹1,000/mo incl. 25 employees, then ≈ ₹40/extra employee", "Small businesses running core payroll"],
          ["Professional", "≈ ₹3,000/mo incl. 50 employees, then ≈ ₹60/extra employee", "Growing teams needing approvals & bonus runs"],
          ["Premium", "≈ ₹4,000/mo incl. 50 employees, then ≈ ₹80/extra employee", "Larger teams with advanced payroll controls"]
        ]
      },
      { type: "note", text: "Indicative India pricing for 2026, generally billed annually and before 18% GST; plan inclusions and per-employee rates vary and Zoho updates them periodically. Always confirm current pricing on Zoho's official Payroll India pricing page before budgeting." },
      { type: "p", text: "The tiers differ by more than headcount. Higher plans add approval workflows, bonus and off-cycle processing, and more granular controls, so the right plan depends on how much oversight and flexibility your payroll process needs — not just how many people you employ." },
      { type: "h2", text: "The compliance detail that matters" },
      { type: "p", text: "This is where Indian payroll trips businesses up, and where the software earns its fee. PF is typically 12% of Basic + DA for both employee and employer. ESI applies to employees earning up to ₹21,000 gross — employee contribution around 0.75% and employer around 3.25% — and isn't applicable in a few states. Professional Tax varies by state entirely. TDS on salary must follow the employee's chosen tax regime. Zoho Payroll keeps these rules updated as budgets and thresholds change, so you're not manually tracking every statutory revision — but you should still verify current rates, since thresholds and slabs are revised periodically." },
      { type: "h2", text: "How setup actually works" },
      { type: "p", text: "A clean payroll setup is mostly about getting the foundations right before the first live run, because errors compound month over month. In practice the sequence is:" },
      {
        type: "ul",
        items: [
          "Organisation & statutory setup — enter PF, ESI, PT, and TAN details, and your pay schedule",
          "Salary components — define earnings, deductions, and reimbursements, and build salary structures",
          "Employee data — import employees with accurate Basic/DA splits, PAN, and bank details",
          "Prior payroll — enter year-to-date figures if you're switching mid-year, so TDS and Form 16 stay accurate",
          "A parallel test run — process one cycle alongside your old method and reconcile before going fully live"
        ]
      },
      { type: "h2", text: "How it connects to the rest of Zoho" },
      { type: "p", text: "Zoho Payroll's real advantage for existing Zoho users is integration. It syncs with Zoho People, so attendance, leave, and new-joiner data flow into payroll without re-keying, and it posts salary journals into Zoho Books, so payroll costs land in your accounts automatically. If you already run Zoho for HR or finance, that connection removes a whole layer of manual reconciliation each month." },
      { type: "h2", text: "Where a partner helps" },
      { type: "p", text: "Payroll is one of the least forgiving systems to get wrong — an incorrect PF split or a missed PT rule surfaces as a compliance problem, not just a bug. As a certified Zoho partner we handle the setup end to end: configuring statutory components correctly for your states, building salary structures, migrating prior payroll accurately, wiring Payroll into Books and People, and running a parallel cycle so your first live payroll is right the first time." }
    ],
    faqs: [
      {
        q: "How much does Zoho Payroll cost in India?",
        a: "As of 2026, indicatively: a Free tier for very small teams, Standard around ₹1,000/month including 25 employees (then ~₹40 per extra employee), Professional around ₹3,000/month including 50 employees (~₹60 extra), and Premium around ₹4,000/month including 50 employees (~₹80 extra) — generally billed annually and before 18% GST. Plan inclusions change periodically, so confirm current pricing on Zoho's official Payroll India page."
      },
      {
        q: "Does Zoho Payroll handle PF, ESI, PT and TDS automatically?",
        a: "Yes. It auto-computes PF, ESI, and Professional Tax to current rules, and TDS on salary under Section 192 based on each employee's IT declarations and chosen regime. It also generates Form 16 Part B and filing reports. Zoho updates the rules as thresholds and slabs change, though it's wise to verify current rates."
      },
      {
        q: "Does Zoho Payroll integrate with Zoho Books and Zoho People?",
        a: "Yes. It syncs with Zoho People so attendance and leave flow into payroll, and posts salary journals into Zoho Books so payroll costs hit your accounts automatically. For existing Zoho users this removes most of the manual reconciliation payroll usually involves."
      }
    ]
  },
  {
    slug: "best-zoho-apps-ecommerce-business-india",
    title: "Best Zoho Apps for E-commerce Businesses in India",
    metaTitle: "Best Zoho Apps for E-commerce in India (2026) | Practical Guide",
    description:
      "Which Zoho apps actually matter for an online store in India? A practical 2026 guide to Commerce, Inventory, Books, CRM and Marketing — what each solves and how they connect Shopify, Amazon and your own site.",
    keywords: [
      "Zoho apps for ecommerce",
      "Zoho for online store India",
      "Zoho Inventory Shopify Amazon",
      "Zoho Commerce India",
      "best Zoho apps for ecommerce business"
    ],
    category: "Zoho Inventory",
    date: "2026-07-13",
    readMins: 8,
    excerpt:
      "Running an online store means juggling a storefront, stock across channels, GST-clean books, and customer follow-up. Here's which Zoho apps actually move the needle for Indian e-commerce, and how they fit together.",
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" },
    content: [
      { type: "p", text: "E-commerce isn't one problem — it's four running at once: selling on a storefront, keeping stock accurate across every channel, staying GST-compliant, and turning one-time buyers into repeat customers. Zoho doesn't sell a single 'e-commerce box'; instead a handful of its apps combine into a capable, affordable online-retail stack. Here's what each app does for an Indian online seller in 2026, in the order most stores adopt them." },
      { type: "h2", text: "1. Zoho Inventory — the multi-channel core" },
      { type: "p", text: "For most online sellers this is the starting point, because the single biggest e-commerce headache is overselling — selling stock on Amazon that you already sold on your website. Zoho Inventory sits in the middle and keeps one source of truth: when an item sells on any channel, its stock-on-hand is pushed to every other channel automatically. It connects to Shopify, WooCommerce, Magento, BigCommerce and Wix, and to marketplaces like Amazon, eBay, Etsy and Flipkart, syncing orders and customers back into one place. Add multi-warehouse management, batch and serial tracking, and automated reorder points, and it becomes the operational backbone." },
      {
        type: "table",
        head: ["Zoho Inventory plan", "Price (India, 2026)", "Best for"],
        rows: [
          ["Free", "₹0 (≈ 50 orders/mo)", "New stores testing one or two channels"],
          ["Standard", "≈ ₹1,499/mo (2 warehouses)", "Small stores with basic multi-channel needs"],
          ["Professional", "≈ ₹2,999/mo", "Growing sellers with higher order volume"],
          ["Premium", "≈ ₹4,999/mo (up to 25,000 orders/mo)", "High-volume, multi-warehouse operations"]
        ]
      },
      { type: "note", text: "Indicative India pricing for 2026, before 18% GST. Order limits and warehouse counts scale by plan. Verify current pricing on Zoho's official Inventory pricing page before budgeting — Zoho updates plans and limits periodically." },
      { type: "h2", text: "2. Zoho Commerce — if you need your own storefront" },
      { type: "p", text: "If you don't yet have a website — or want to move off a pricey platform — Zoho Commerce lets you build and host your own online store with a drag-and-drop builder, free themes, SSL, unlimited bandwidth, and no platform transaction fees. Its advantage inside this stack is that it's e-commerce and inventory in one: the storefront, orders, and stock share the same Zoho backend, so you're not paying for a separate sync tool. Sellers already happy on Shopify or Amazon can skip Commerce and let Inventory manage those channels instead — Commerce is for those who want the store itself to live in Zoho." },
      { type: "note", text: "Zoho Commerce plans are commonly listed in USD (roughly $15/mo Standard, $49/mo Professional, $109/mo Premium, billed annually). India pricing and current rates should be confirmed on Zoho's official Commerce pricing page before budgeting." },
      { type: "h2", text: "3. Zoho Books — GST, reconciliation and clean accounting" },
      { type: "p", text: "Online selling generates a flood of small transactions, marketplace fees, and returns that get messy fast. Zoho Books gives you GST-compliant invoicing, e-invoicing and e-way bills, automated bank feeds, and financial reporting — and it shares customer, item, and order data with Zoho Inventory, so a sale doesn't have to be re-keyed to become an accounting entry. For Indian sellers reconciling payouts from multiple marketplaces against actual orders, that connection removes a whole layer of manual matching at GST-filing time." },
      { type: "h2", text: "4. Zoho CRM — turning buyers into repeat customers" },
      { type: "p", text: "Acquiring a customer costs far more than keeping one, so the sellers who win are the ones who follow up. Zoho CRM captures buyers and enquiries, segments them by behaviour and value, and drives repeat-purchase and win-back campaigns. Tie it to Inventory and Books and a customer's full history — what they bought, what they paid, what they returned — sits in one view, so support and marketing act on facts rather than guesswork. For higher-value or B2B/wholesale e-commerce, CRM also manages the longer, quote-driven sales that a storefront alone can't." },
      { type: "h2", text: "5. Zoho Marketing Automation & Campaigns — demand and retention" },
      { type: "p", text: "On the demand side, Zoho's marketing tools run the email and multi-channel campaigns that bring shoppers back — abandoned-cart nudges, post-purchase sequences, and segmented promotions built from the customer data already sitting in CRM and Inventory. Because the audience is the same records your orders live against, you target actual buying behaviour instead of a disconnected email list." },
      { type: "h2", text: "How the stack fits together" },
      { type: "p", text: "The reason to keep this within Zoho is that the apps are built to share data. A typical flow: a shopper buys on Shopify (or a Zoho Commerce store), the order and stock update in Inventory, the invoice and GST entry land in Books, the customer record enriches in CRM, and a post-purchase campaign fires from Marketing Automation — without re-keying at any step. Bought separately the apps add up; under Zoho One (around ₹1,500 per employee per month, billed annually, before GST) the whole suite is one per-person price, which often works out cheaper once a store uses three or more apps." },
      {
        type: "table",
        head: ["Business need", "Zoho app"],
        rows: [
          ["Stock sync across channels", "Zoho Inventory"],
          ["Your own online storefront", "Zoho Commerce"],
          ["GST, e-invoicing, accounts", "Zoho Books"],
          ["Repeat customers & B2B orders", "Zoho CRM"],
          ["Email & retention campaigns", "Zoho Marketing Automation / Campaigns"]
        ]
      },
      { type: "h2", text: "Where a partner helps" },
      { type: "p", text: "The hard part isn't buying these apps — it's connecting your channels so stock never oversells, mapping marketplace fees and returns cleanly into Books, and setting up the automation that actually brings customers back. As a certified Zoho partner we scope an online seller's real operation, start with the app that solves the biggest pain first (usually Inventory), and expand the stack in phases so the rollout pays for itself as it goes rather than landing all at once." }
    ],
    faqs: [
      {
        q: "Does Zoho Inventory sync stock across Shopify and Amazon?",
        a: "Yes. Zoho Inventory connects to channels like Shopify, WooCommerce, Magento, Wix and marketplaces like Amazon, eBay, Etsy and Flipkart. When an item sells on one channel, its updated stock-on-hand is pushed to the others automatically, which is what prevents overselling across platforms."
      },
      {
        q: "Do I need Zoho Commerce if I already sell on Shopify?",
        a: "Not necessarily. Zoho Commerce is for building and hosting your own storefront inside Zoho. If you're already happy on Shopify or Amazon, you can skip Commerce and let Zoho Inventory manage stock and orders across those existing channels instead."
      },
      {
        q: "How much does a Zoho e-commerce setup cost in India?",
        a: "It depends on which apps and how many users. Zoho Inventory starts free (about 50 orders/month) and around ₹1,499/month for Standard before GST. For a multi-app setup, Zoho One bundles the whole suite at around ₹1,500 per employee per month (billed annually, before GST), which is often cheaper once you use three or more apps. Confirm current pricing on Zoho's official site."
      }
    ]
  },
  {
    slug: "zoho-books-vs-quickbooks-india",
    title: "Zoho Books vs QuickBooks: Which Accounting Software Should You Choose?",
    metaTitle: "Zoho Books vs QuickBooks (2026) | Comparison for Indian Businesses",
    description:
      "A balanced Zoho Books vs QuickBooks comparison for 2026 — the critical India availability difference, pricing, GST and e-invoicing, features, and which cloud accounting software fits your business.",
    keywords: [
      "Zoho Books vs QuickBooks",
      "QuickBooks vs Zoho Books",
      "QuickBooks alternative India",
      "QuickBooks discontinued India",
      "best accounting software India 2026"
    ],
    category: "Zoho Books",
    date: "2026-07-17",
    readMins: 8,
    excerpt:
      "QuickBooks and Zoho Books are both strong cloud accounting tools — but for Indian businesses there's one difference that settles the question before features even matter. Here's the honest breakdown.",
    relatedApp: { label: "Zoho Books Implementation", href: "/zoho-books" },
    content: [
      { type: "p", text: "Zoho Books and QuickBooks are two of the best-known cloud accounting platforms in the world, and internationally they compete head to head on invoicing, expenses, banking, and reporting. But if you're a business in India, the comparison has an unusual twist that most global reviews skip — so before weighing features, it's worth knowing the one fact that changes everything for the Indian market." },
      { type: "h2", text: "The elephant in the room: QuickBooks left India" },
      { type: "p", text: "Intuit discontinued QuickBooks in India. New sign-ups closed in 2022 and existing Indian subscribers lost access on 30 April 2023, after which QuickBooks Online, the mobile app, and QuickBooks Time were no longer available to customers in India. In practice that means QuickBooks is no longer a viable primary accounting system for an India-based business — there's no local GST-focused support, and Intuit actively pointed departing customers toward alternatives. If you're operating in India, this alone usually settles the decision in favour of a platform that's fully supported here, like Zoho Books." },
      { type: "note", text: "QuickBooks availability and both vendors' pricing change periodically — verify the current position on Intuit's and Zoho's official sites before making a decision. QuickBooks Online remains available in the US, UK, and several other markets." },
      { type: "h2", text: "Pricing compared (2026)" },
      { type: "p", text: "For businesses in markets where both are sold, the pricing gap is wide. Zoho Books publishes rupee pricing per organisation; QuickBooks Online is priced in USD per company and sits at the premium end, with Intuit raising prices again in 2026." },
      {
        type: "table",
        head: ["Tier", "Zoho Books (India, per org)", "QuickBooks Online (USD, per company)"],
        rows: [
          ["Free", "Free plan for micro businesses", "No free plan"],
          ["Entry", "Standard ≈ ₹899/mo (3 users)", "Simple Start ≈ $38/mo (1 user)"],
          ["Mid", "Professional ≈ ₹1,499/mo (5 users)", "Essentials ≈ $85/mo (3 users)"],
          ["Higher", "Premium ≈ ₹2,999/mo (10 users)", "Plus ≈ $140/mo / Advanced ≈ $340/mo"]
        ]
      },
      { type: "note", text: "Zoho Books figures are indicative India pricing for 2026, per organisation per month, before 18% GST; annual billing is cheaper and extra users are a small add-on. QuickBooks Online figures are indicative USD list rates (Intuit announced increases effective around August 2026) and are not sold in India. Always confirm current pricing on each vendor's official site." },
      { type: "h2", text: "GST, e-invoicing and Indian compliance" },
      { type: "p", text: "This is the most practical reason the two aren't interchangeable for Indian businesses. Zoho Books is built for Indian compliance — GST-compliant invoicing, GSTR filing, e-invoicing (IRN generation), and e-way bills are native, and they update in the cloud as rules change. QuickBooks, even in its international editions, is not tailored to Indian GST workflows and no longer supports Indian filing at all. For anyone dealing with GST returns, input tax credit, and TDS, Zoho Books removes work that QuickBooks would leave you to handle elsewhere." },
      { type: "h2", text: "Features & capability" },
      { type: "p", text: "On core accounting the two are broadly comparable — invoicing, expense and bill tracking, bank reconciliation, projects, and financial reports are all well covered on both. QuickBooks has long been praised for its polished interface, deep US payroll and tax ecosystem, and a very large accountant network in the countries where it operates. Zoho Books counters with strong automation (recurring invoices, payment reminders, approval workflows), client and vendor portals, and — its biggest structural advantage — being part of the wider Zoho suite. It shares data natively with Zoho CRM, Inventory, Payroll, and the rest of Zoho One, so sales, stock, and finance stay in sync without re-keying or third-party connectors." },
      { type: "h2", text: "When QuickBooks still makes sense" },
      {
        type: "ul",
        items: [
          "You operate in the US, UK, or another market where QuickBooks is fully supported",
          "You rely on QuickBooks' US payroll, tax tooling, or an accountant who lives in it",
          "Your business has no India entity and no GST or e-invoicing obligations",
          "You're already standardised on QuickBooks across an international group"
        ]
      },
      { type: "h2", text: "When Zoho Books is the clear choice" },
      {
        type: "ul",
        items: [
          "You're an India-based business that needs native GST, e-invoicing, and e-way bills",
          "You want a much lower entry cost and a free plan for micro businesses",
          "You want accounting connected to CRM, Inventory, and Payroll in one suite",
          "You're migrating off QuickBooks after its India discontinuation and want local support"
        ]
      },
      { type: "h2", text: "Migrating from QuickBooks to Zoho Books" },
      { type: "p", text: "Many Indian businesses that were on QuickBooks have had to move since its withdrawal, and others are consolidating international books onto one connected platform. As a certified Zoho partner we handle QuickBooks-to-Zoho Books migration end to end — chart of accounts, customers and vendors, opening balances, historical transactions, and item masters — and configure GST, e-invoicing, and any Zoho CRM or Inventory links so your books are accurate and compliant from day one." }
    ],
    faqs: [
      {
        q: "Is QuickBooks available in India?",
        a: "No. Intuit discontinued QuickBooks in India — new sign-ups ended in 2022 and existing Indian subscribers lost access on 30 April 2023. QuickBooks Online is still sold in markets like the US and UK, but it is no longer a supported accounting system for India-based businesses. Verify the current position on Intuit's official site."
      },
      {
        q: "Is Zoho Books cheaper than QuickBooks?",
        a: "In markets where both are available, generally yes. Zoho Books starts around ₹899/month per organisation in India (with a free plan for micro businesses), while QuickBooks Online is priced in USD from roughly $38 to $340 per month depending on tier. Confirm current pricing on each vendor's official site."
      },
      {
        q: "Can you migrate us from QuickBooks to Zoho Books?",
        a: "Yes. As a certified Zoho partner we handle QuickBooks-to-Zoho Books migration end to end — chart of accounts, customers, vendors, opening balances, historical transactions, and item masters — and set up GST, e-invoicing, and any CRM or Inventory connections so nothing is lost and you're compliant from day one."
      }
    ]
  },
  {
    slug: "zoho-inventory-setup-guide-small-business",
    title: "Zoho Inventory Setup Guide for Small Businesses (Step-by-Step, 2026)",
    metaTitle: "Zoho Inventory Setup Guide 2026 | Step-by-Step for Small Businesses",
    description:
      "A practical step-by-step guide to setting up Zoho Inventory in 2026 — organisation setup, items and stock, warehouses, sales channels, shipping integrations, and the mistakes that cause wrong stock counts.",
    keywords: [
      "Zoho Inventory setup guide",
      "how to set up Zoho Inventory",
      "Zoho Inventory small business",
      "Zoho Inventory step by step",
      "Zoho Inventory configuration India"
    ],
    category: "Zoho Inventory",
    date: "2026-07-22",
    readMins: 8,
    excerpt:
      "Zoho Inventory can run your stock, orders, and shipping from one place — but only if it's set up in the right order. Here's the step-by-step, plus the setup mistakes that lead to wrong stock counts.",
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" },
    content: [
      { type: "p", text: "Zoho Inventory manages your stock, sales and purchase orders, warehouses, and shipping in one place, and syncs with sales channels and Zoho Books. Getting started is straightforward, but the order you do things in matters: set up items and warehouses before you touch orders, and your stock stays accurate; do it backwards and you'll spend weeks reconciling counts. This guide walks through the setup in the right sequence for a small Indian business in 2026." },
      { type: "h2", text: "Before you start: pick the right plan" },
      { type: "p", text: "Zoho Inventory has a genuinely usable free tier and three paid plans, priced per organisation and scaled mainly by monthly order volume, users, and warehouses. Start on the plan that matches your current order volume — you can upgrade later without losing data." },
      {
        type: "table",
        head: ["Plan", "Price (India, per month)", "Roughly who it's for"],
        rows: [
          ["Free", "₹0", "New/very small sellers — around 50 orders/mo, 1 user, 2 warehouses"],
          ["Standard", "≈ ₹1,499", "Small businesses needing more orders and multi-warehouse"],
          ["Professional", "≈ ₹2,999", "Growing businesses with higher order volumes and more users"],
          ["Premium", "≈ ₹4,999", "High-volume sellers — up to ~25,000 orders/mo"]
        ]
      },
      { type: "note", text: "Indicative India pricing for 2026, per organisation, before 18% GST; annual billing is cheaper than monthly. Order limits and inclusions change periodically — verify the current plans, order caps, and prices on Zoho's official Inventory pricing page before you commit." },
      { type: "h2", text: "Step 1 — Set up your organisation" },
      { type: "p", text: "Create your organisation and get the basics right first, because they flow into every document and tax calculation afterwards: business name and address, base currency (INR), time zone, financial year start, and your GSTIN and tax settings. Getting GST configured now means invoices and reports are compliant from the first order rather than needing a cleanup later." },
      { type: "h2", text: "Step 2 — Add your items (and get the data model right)" },
      { type: "p", text: "Items are the foundation — everything else references them, so accuracy here saves the most pain. For each product record the SKU, selling price, cost price, unit, HSN code, and tax rate. Two decisions matter early: use consistent, unique SKUs (this is what keeps counts correct across channels), and decide which products are simple items versus item groups (variants like size/colour) or composite/bundled items. If you sell variants, set up item groups now rather than as flat duplicates later." },
      { type: "h2", text: "Step 3 — Set up warehouses and opening stock" },
      { type: "p", text: "Add each physical location as a warehouse, then enter opening stock per item per warehouse. This is the single most important step for accuracy: your opening stock is the baseline every future count is calculated from, so do a real physical count before entering it. Entering rushed or estimated opening numbers is the number-one cause of 'Zoho says we have stock but the shelf is empty' problems down the line." },
      { type: "h2", text: "Step 4 — Connect your sales channels" },
      { type: "p", text: "Zoho Inventory's strength for Indian sellers is pulling online and offline orders into one stock pool. It integrates natively with marketplaces and storefronts so orders flow in and stock is decremented automatically:" },
      {
        type: "ul",
        items: [
          "Ecommerce & marketplaces — Shopify, Amazon (including Amazon India), Flipkart, and eBay for automatic order and inventory sync",
          "Shipping carriers — Delhivery, Blue Dart, and Shiprocket, so you generate labels and track shipments without leaving Inventory",
          "Accounting — a two-way link with Zoho Books so invoices, bills, and stock valuation stay in sync",
          "CRM — connect Zoho CRM so sales orders and customer records line up with your pipeline"
        ]
      },
      { type: "p", text: "Connect one channel first, confirm a few test orders sync and decrement stock correctly, then add the rest. Turning on every channel at once makes it hard to spot which mapping is off if counts drift." },
      { type: "h2", text: "Step 5 — Configure workflows and roles" },
      { type: "p", text: "With data in place, set up how orders move: sales order and invoice templates, reorder points and low-stock alerts so you restock before you run out, and user roles so your warehouse team sees fulfilment without touching pricing or accounts. Reorder points in particular turn Inventory from a record-keeper into an early-warning system." },
      { type: "h2", text: "Step 6 — Test end to end, then go live" },
      { type: "p", text: "Before you rely on it, run one full cycle on test data: create a purchase order, receive stock, raise a sales order, ship it, and generate the invoice — then check the stock count moved correctly at every step and matches Zoho Books. Only once a full loop reconciles cleanly should you switch off your old system. Run both in parallel for a couple of weeks if you're migrating from spreadsheets or another tool." },
      { type: "h2", text: "Where a partner helps" },
      { type: "p", text: "Most small businesses can get the basics of Zoho Inventory running themselves. Where it gets fiddly is multi-warehouse allocation, marketplace mappings that keep counts correct across Amazon, Flipkart and your own store, composite items and manufacturing, and a clean two-way sync with Books. As a certified Zoho partner we set Inventory up around how you actually sell and ship — accurate opening stock, channel mappings that don't drift, and automation so low stock and reorders manage themselves." }
    ],
    faqs: [
      {
        q: "Is Zoho Inventory free?",
        a: "Zoho Inventory has a forever-free plan suited to new and very small sellers — typically around 50 orders per month with one user and two warehouses. Paid plans (Standard, Professional, Premium) scale up order volume, users, and warehouses. Confirm the current free-tier limits and paid prices on Zoho's official Inventory pricing page, as they change periodically."
      },
      {
        q: "What's the most important step when setting up Zoho Inventory?",
        a: "Entering accurate opening stock per item per warehouse, based on a real physical count. Your opening stock is the baseline every future count is calculated from, so rushed or estimated numbers are the main reason stock later shows wrong. Set up clean, unique SKUs and warehouses first, then enter counted opening stock."
      },
      {
        q: "Does Zoho Inventory work with Amazon, Flipkart and Shopify in India?",
        a: "Yes. Zoho Inventory integrates natively with Shopify, Amazon (including Amazon India), Flipkart, and eBay, plus Indian shipping partners like Delhivery, Blue Dart, and Shiprocket, so online orders sync in and stock decrements automatically. Connect one channel first and verify test orders before adding the rest."
      }
    ]
  },
  {
    slug: "zoho-creator-pricing-india-2026",
    title: "Zoho Creator Pricing in India (2026): Plans, Costs & What Drives the Bill",
    metaTitle: "Zoho Creator Pricing India 2026 | Plans, Per-User Costs & Build Costs",
    description:
      "A clear breakdown of Zoho Creator pricing in India for 2026 — every plan, per-user costs, what each tier unlocks, and the app-development costs the pricing page doesn't show.",
    keywords: [
      "Zoho Creator pricing India",
      "Zoho Creator cost per user",
      "Zoho Creator plans 2026",
      "Zoho Creator price",
      "low-code platform pricing India"
    ],
    category: "Zoho Creator",
    date: "2026-07-22",
    readMins: 7,
    excerpt:
      "Zoho Creator is a low-code platform priced per user — but the licence is only half the story. Here's every plan for India in 2026, what each tier unlocks, and what building an app actually costs.",
    relatedApp: { label: "Zoho Creator Development", href: "/zoho-creator" },
    content: [
      { type: "p", text: "Zoho Creator is a low-code platform for building custom business apps — inventory add-ons, field-service tools, approval systems, dashboards — without writing everything from scratch. The pricing looks simple at first: a per-user, per-month fee across three tiers. But two things trip up budgets — which tier you actually need, and the fact that the licence pays for the platform, not for the app being built. Here's the full picture for India in 2026." },
      { type: "h2", text: "Zoho Creator plans (India, 2026)" },
      { type: "p", text: "Creator is sold per user, per month, with meaningful savings on annual billing and a free trial to prototype before you commit." },
      {
        type: "table",
        head: ["Plan", "Price (per user/month)", "What it unlocks"],
        rows: [
          ["Standard", "≈ ₹720", "Single-app building — forms, reports, pages, workflows, mobile"],
          ["Professional", "≈ ₹1,800", "Unlimited apps, more data sources, AI models, connections"],
          ["Enterprise", "≈ ₹2,220", "650+ app integrations, data prep, predictive analytics, scale"]
        ]
      },
      { type: "note", text: "Indicative India pricing for 2026, per user per month, before 18% GST; annual billing is cheaper than monthly. Plan features and limits change periodically — always verify current pricing on Zoho's official Creator pricing page before budgeting." },
      { type: "h2", text: "Which tier do you actually need?" },
      { type: "p", text: "The honest answer for most small businesses is Standard. If you're building one focused app — a job-card system, a site-inspection tool, a simple approval workflow — Standard covers the forms, reports, workflows, and native mobile app you need. You move up when you hit a specific ceiling, not by default:" },
      {
        type: "ul",
        items: [
          "Choose Professional when you need to build more than one app, want richer AI features, or need more data sources and external connections",
          "Choose Enterprise when you're integrating with many external business systems, doing serious data preparation, or need predictive analytics and higher scale",
          "Stay on Standard if you have one well-defined app and a small user group — paying for higher tiers you don't use is the most common Creator overspend"
        ]
      },
      { type: "h2", text: "The cost the pricing page doesn't show: building the app" },
      { type: "p", text: "This is the part that surprises people. The subscription gives you the platform; it does not build your app. Someone still has to model the data correctly, design the forms and workflows, write the Deluge scripts for the tricky logic, and test it. You can do this in-house if you have the time and aptitude — Creator is designed to be learnable — or engage a partner to build it. Either way, the build is a separate, one-time investment from the ongoing licence, and it's where the real value (or the real waste) is created." },
      { type: "h2", text: "Creator inside Zoho One" },
      { type: "p", text: "If you already run Zoho One (around ₹1,500 per employee per month, billed annually, before GST), Zoho Creator is included in the bundle — so you may not need separate Creator licences at all. For businesses using several Zoho apps, this often makes building custom Creator apps effectively 'free' on top of a subscription they already hold. It's worth checking your existing licensing before buying Creator standalone." },
      { type: "h2", text: "Keeping total cost sensible" },
      {
        type: "ul",
        items: [
          "Right-size the tier — start on Standard and upgrade only when you hit a real limit",
          "Licence only the users who build or use the app, not the whole company",
          "Bill annually once you've validated the app is worth keeping",
          "Check whether Zoho One already includes Creator before buying it separately",
          "Scope the build properly once, rather than paying twice to fix a rushed first version"
        ]
      },
      { type: "h2", text: "Where a partner fits in" },
      { type: "p", text: "The licence is the easy decision; getting the app right is the hard one. A poorly modelled Creator app becomes as messy as the spreadsheet it replaced, while a well-built one runs a core process for years. As a certified Zoho partner we help two ways: recommending the tier that matches your real needs (so you don't overpay), and designing and building the app itself — proper data model, clean workflows, and integrations that hold up. Because Zoho revises Creator's plans and limits periodically, we confirm current rates on Zoho's official site before quoting." }
    ],
    faqs: [
      {
        q: "How much does Zoho Creator cost in India?",
        a: "As of 2026, indicative India pricing is around ₹720/user/month for Standard, ₹1,800 for Professional, and ₹2,220 for Enterprise, before 18% GST, with annual billing cheaper than monthly. Confirm current rates on Zoho's official Creator pricing page, as plans change periodically."
      },
      {
        q: "Does the Zoho Creator subscription include building my app?",
        a: "No. The subscription gives you access to the low-code platform; designing, building, scripting, and testing the actual app is separate. You can build it in-house or engage a partner — either way it's a one-time investment distinct from the ongoing per-user licence."
      },
      {
        q: "Is Zoho Creator included in Zoho One?",
        a: "Yes. Zoho Creator is part of the Zoho One bundle (around ₹1,500 per employee per month, billed annually, before GST). If you already have Zoho One, you may be able to build Creator apps without buying separate Creator licences — check your existing plan first."
      }
    ]
  },
  {
    slug: "zoho-creator-vs-microsoft-power-apps",
    title: "Zoho Creator vs Microsoft Power Apps: Which Low-Code Platform?",
    metaTitle: "Zoho Creator vs Microsoft Power Apps (2026) | Low-Code Comparison",
    description:
      "A balanced Zoho Creator vs Microsoft Power Apps comparison for 2026 — pricing, licensing changes, the Microsoft ecosystem question, ease of use, and which low-code platform fits your business.",
    keywords: [
      "Zoho Creator vs Microsoft Power Apps",
      "Power Apps alternative",
      "Zoho Creator vs Power Apps pricing",
      "low-code platform comparison",
      "Power Apps per app plan retired"
    ],
    category: "Zoho Creator",
    date: "2026-07-24",
    readMins: 8,
    excerpt:
      "Both let you build business apps without a full dev team — but they price and license very differently. Here's an honest, 2026 look at Zoho Creator vs Microsoft Power Apps.",
    relatedApp: { label: "Zoho Creator Development", href: "/zoho-creator" },
    content: [
      { type: "p", text: "If you want to build custom business apps without hiring a full software team, two low-code platforms dominate the shortlist: Zoho Creator and Microsoft Power Apps. Both let you turn a process into a working app with visual builders and a scripting layer for the tricky parts. But they come from different worlds — Zoho's connected business suite versus Microsoft's enterprise ecosystem — and they price and license very differently. Here's a balanced comparison for 2026." },
      { type: "h2", text: "The core difference: standalone suite vs Microsoft ecosystem" },
      { type: "p", text: "Power Apps is designed to live inside Microsoft. Its natural habitat is Microsoft 365, Teams, SharePoint, and the Dataverse database, and it shares the Power Platform with Power Automate and Power BI. That coupling is powerful if you're already a Microsoft shop — and less compelling if you aren't. Zoho Creator is a self-contained low-code platform that connects natively to Zoho CRM, Books, Inventory, and the rest of Zoho One, and ships with a relational database, role-based security, and instant native mobile apps out of the box. Neither is 'better' in the abstract; the right pick depends on the stack you already run." },
      { type: "h2", text: "Pricing and the 2026 licensing shake-up" },
      { type: "p", text: "Pricing is where these two diverge most — and where Power Apps got more complicated in 2026. Microsoft consolidated its licensing: the old $5/user/app 'Per App' plan was removed from the standard licensing guide in January 2026 (existing EA renewals and, from April 2026, CSP customers aside), pushing most new buyers toward the $20/user/month Premium plan. Zoho Creator keeps a simpler, lower per-user ladder with transparent India pricing." },
      {
        type: "table",
        head: ["", "Zoho Creator", "Microsoft Power Apps"],
        rows: [
          ["Entry", "Standard ≈ ₹720/user/mo (≈ $8)", "Premium ≈ $20/user/mo"],
          ["Mid", "Professional ≈ ₹1,800/user/mo (≈ $20)", "Pay-as-you-go ≈ $10/active user/app/mo"],
          ["Top", "Enterprise ≈ ₹2,220/user/mo (≈ $25)", "Enterprise ≈ $12/user/mo (2,000+ users)"],
          ["Per-app plan", "Not needed — plans are per user", "Retired for most new buyers in Jan 2026"],
          ["Database included", "Relational DB built in", "Dataverse (premium; storage adds cost)"]
        ]
      },
      { type: "note", text: "Indicative pricing for 2026: Zoho Creator India rupee rates (billed annually, before 18% GST) with approximate USD equivalents; Power Apps figures are Microsoft USD list rates. Power Apps licensing changed in 2026 and real cost depends heavily on Dataverse storage and premium connectors. Always verify current pricing on Zoho's and Microsoft's official sites before budgeting — both vendors update pricing and licensing periodically." },
      { type: "p", text: "The catch with Power Apps is the fine print: Dataverse storage, premium connectors, and AI Builder credits can push the real cost well above the headline $20. Zoho Creator bundles its database and its large connector library into the plan price, so the number you're quoted is closer to the number you pay." },
      { type: "h2", text: "Features & capability" },
      { type: "p", text: "Both are mature platforms that cover the low-code essentials — visual app builders, workflow automation, a database, and a scripting language for logic (Deluge in Creator, Power Fx in Power Apps). Power Apps shines at the very high end when it's married to Azure, Dataverse, and the wider Power Platform for enterprise-scale governance and BI. Zoho Creator's strengths are breadth-per-rupee and how much comes standard: every app is instantly a native mobile app, 1,000+ integrations are maintained for you, and role-based security and audit logs are built in rather than assembled from separate licences." },
      { type: "h2", text: "Ease of use & maintenance" },
      { type: "p", text: "Power Apps is approachable if your team already lives in Microsoft 365, but its full power (Dataverse modelling, connector governance, environment management) has a real learning curve and often needs a Power Platform specialist. Zoho Creator is generally faster to get a first useful app live, and its Deluge scripting is easy for any developer to pick up — which matters for maintenance, because whoever inherits the app in two years needs to understand it. For a lean team without a dedicated platform admin, that lower overhead is significant." },
      { type: "h2", text: "When to choose Microsoft Power Apps" },
      {
        type: "ul",
        items: [
          "You're already deep in Microsoft 365, Teams, SharePoint, and Azure",
          "You'll use Dataverse and the wider Power Platform (Power Automate, Power BI) together",
          "You have a Power Platform specialist or Microsoft partner to run governance",
          "Enterprise-scale Microsoft identity and compliance alignment is a priority"
        ]
      },
      { type: "h2", text: "When to choose Zoho Creator" },
      {
        type: "ul",
        items: [
          "You want simpler, lower per-user pricing without the 2026 licensing maze",
          "You already use — or plan to use — Zoho CRM, Books, or Zoho One",
          "You want a relational database, native mobile apps, and integrations included, not billed separately",
          "You're a lean team that values fast setup and low ongoing admin over Microsoft-stack depth"
        ]
      },
      { type: "h2", text: "Building it right — where a partner helps" },
      { type: "p", text: "The platform choice is only half the job; the value is in modelling your data properly, building the right workflows, and wiring the app into the systems you already run. As a certified Zoho partner we design and build production-grade Zoho Creator apps — proper relational data models, visual approvals, role-based security, and native integrations to your CRM and finance — so you get a maintainable app your whole team can rely on, without betting on a licensing model that shifts under you." }
    ],
    faqs: [
      {
        q: "Is Zoho Creator cheaper than Microsoft Power Apps?",
        a: "Generally, yes. Zoho Creator's entry Standard plan is around ₹720/user/month in India (about $8), while Power Apps' Premium plan is about $20/user/month — and Power Apps' real cost often rises with Dataverse storage and premium connectors. Zoho Creator bundles its database and integrations into the plan price. Confirm current rates on each vendor's official site."
      },
      {
        q: "What changed with Power Apps licensing in 2026?",
        a: "Microsoft consolidated its plans and removed the older $5/user/app 'Per App' plan from the standard licensing guide in January 2026, steering most new buyers to the $20/user/month Premium plan. Existing EA customers can renew, and CSP customers were restored in April 2026, but for most new projects the simpler per-user Premium plan is the route — which raises entry cost versus the retired per-app option."
      },
      {
        q: "Should I pick Power Apps if I use Microsoft 365?",
        a: "It's a strong fit if you'll genuinely use Dataverse and the wider Power Platform, since it integrates natively with Microsoft 365, Teams, and Azure. If you only need to build a few business apps and aren't committed to the Power Platform, Zoho Creator usually delivers the same result faster and at lower total cost — especially if you already run Zoho."
      }
    ]
  },
  {
    slug: "zoho-inventory-warehouse-bin-location-setup",
    title: "Zoho Inventory Warehouse and Bin Location Setup for Multi-Location Businesses",
    metaTitle: "Zoho Inventory Warehouse & Bin Location Setup (2026) | Multi-Location Guide",
    description:
      "A practical 2026 guide to setting up Zoho Inventory warehouses and bin locations for multi-location and multi-warehouse businesses — enabling locations, bin tracking, and avoiding stock confusion.",
    keywords: [
      "Zoho Inventory warehouse setup",
      "Zoho Inventory bin locations",
      "multi-warehouse inventory management",
      "Zoho Inventory multi-location",
      "warehouse bin location tracking"
    ],
    category: "Zoho Inventory",
    date: "2026-07-27",
    readMins: 8,
    excerpt:
      "One warehouse is simple. Two warehouses becomes complex fast — unless you structure the locations and bin tracking properly in Zoho Inventory. Here's how to set it up so stock counts stay accurate across sites.",
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" },
    content: [
      { type: "p", text: "For a business with one location and one warehouse, inventory is straightforward — you have 50 of item X and you sell one, now you have 49. But as soon as you add a second warehouse (a second factory, a distributor, a retail location), the same 50 units of item X are now scattered: 30 in Delhi, 20 in Bangalore. A salesperson has to know where the stock lives, and when someone in Delhi takes an order, the system has to know it's pulling from Delhi stock, not imaginary Bangalore stock. This is where Zoho Inventory's warehouse and bin location features move from nice-to-have to essential. This guide walks through setting up warehouses correctly so multi-location inventory doesn't fall apart." },
      { type: "h2", text: "Two types of locations: Business Locations vs Warehouse-Only Locations" },
      { type: "p", text: "Zoho Inventory distinguishes between two location types — and this distinction matters. A Business Location is where your business operates: an office, a shop, or a headquarters. It's where you can take sales, issue invoices, and manage operations. A Warehouse-Only Location is pure storage — a distribution centre or a stock yard that holds inventory but doesn't generate its own transactions. Most multi-warehouse setups use a mix: a Business Location at headquarters that handles orders, and Warehouse-Only Locations where stock sits." },
      { type: "h2", text: "Step 1 — Enable Multi-Warehouse in Zoho Inventory" },
      { type: "p", text: "By default Zoho Inventory runs with a single warehouse. To add more, go to Settings > Warehouses and click Enable Multi-Warehouse. Zoho creates your first warehouse automatically using your organisation's address and sets it as the Primary Warehouse — you can rename it or leave it as is, but there's always a primary location that handles default stock levels and the catch-all when no specific warehouse is mentioned." },
      { type: "h2", text: "Step 2 — Add warehouses and decide Business vs Warehouse-Only" },
      { type: "p", text: "For each additional location, click Add Warehouse and fill in the address. Then decide: is this location a Business Location (takes orders, ships locally, invoices in its own name) or Warehouse-Only (holds stock, ships on demand to other locations)? A typical multi-location setup looks like: HQ in Delhi (Business Location) + a distribution centre in Bangalore (Warehouse-Only) + a retail shop in Mumbai (Business Location). Once added, each warehouse becomes selectable when you create a sales order or receive a purchase order." },
      { type: "h2", text: "Step 3 — Enabling bin locations for precise stock tracking" },
      { type: "p", text: "This is optional but powerful — instead of 'Bangalore has 50 units of item X', you track 'Bangalore bin A3 has 15 units, bin B7 has 30 units, bin C2 has 5 units'. Bin locations let you answer 'where exactly is the item?' rather than just 'do we have it somewhere?' For manufacturing, retail, or anything with organised storage, this precision is worth the setup cost." },
      { type: "p", text: "Bin locations are available on Zoho Inventory's Premium plan (up to 2,000 bins per warehouse) and Enterprise plan (up to 5,000 bins per warehouse). To enable, go to Settings > Warehouses, click the gear icon on the warehouse you want to track by bins, and click Enable Bin Locations. You can then create a bin naming system (like 'Aisle-Rack-Level': A1-1, A1-2, A2-1, etc.) that your team uses to organize and find stock." },
      { type: "table", head: ["Plan", "Bins per warehouse", "Best for"], rows: [
        ["Free", "1 warehouse only", "Testing the system"],
        ["Standard", "2 warehouses, no bin tracking", "Small multi-location with simple geography"],
        ["Premium", "2,000 bins per warehouse", "Organized storage, retail, or manufacturing"],
        ["Plus / Enterprise", "5,000 bins per warehouse", "High-volume distribution or large warehouses"]
      ]},
      { type: "note", text: "Bin location limits and warehouse counts per plan are indicative 2026 figures — Zoho updates plans periodically. If you exceed your plan's bin limit, you can purchase the Advanced Warehouse Operations add-on. Always verify current plan limits on Zoho's official Inventory pricing page before budgeting." },
      { type: "h2", text: "Step 4 — Stock counting and reconciliation across warehouses" },
      { type: "p", text: "Once you're tracking across multiple locations, physical stock counts matter more than ever. Zoho Inventory's Stock Count feature lets you perform a periodic recount of each warehouse independently — flag discrepancies between system and physical, understand drift, and adjust. For multi-warehouse businesses, doing this quarterly or bi-annually per location keeps your system honest." },
      { type: "h2", text: "Step 5 — Inter-warehouse transfers" },
      { type: "p", text: "Once stock is in Bangalore but a customer in Delhi wants it, you need to move it. Zoho Inventory's Stock Transfer feature creates an internal document: 'move 10 units of X from Bangalore warehouse to Delhi warehouse'. Unlike a sale, a transfer doesn't invoke GST (it's internal movement); Zoho handles the accounting and the stock deduction/addition automatically across both warehouses. Transfers are the backbone of multi-warehouse efficiency — without them, you're stuck shipping from the wrong location or keeping duplicate safety stock everywhere." },
      { type: "h2", text: "Common multi-warehouse setups" },
      { type: "ul", items: [
        "Hub-and-spoke — HQ holds master inventory; branch locations reorder from HQ as they sell locally",
        "Distributed inventory — each location holds its own stock; transfers happen only when one location is out",
        "Just-in-time — manufacturing plant holds raw materials; distribution centre holds finished goods; transfers happen on scheduled basis",
        "Multi-channel retail — each retail shop is a warehouse; online orders pull from the nearest warehouse by geography"
      ]},
      { type: "h2", text: "Where a partner helps" },
      { type: "p", text: "The mechanics of enabling warehouses and bins are straightforward. The harder part is designing a warehouse structure that fits how you actually operate — deciding which locations are Business vs Warehouse-Only, choosing the right bin naming convention, and wiring up inter-warehouse transfers so stock flows where it's needed instead of piling up in the wrong place. As a certified Zoho partner we map your real logistics, set the warehouse structure up right, and train your team so inventory accuracy sticks." }
    ],
    faqs: [
      {
        q: "What's the difference between a Business Location and a Warehouse-Only Location in Zoho Inventory?",
        a: "A Business Location is where your business operates — it can create sales orders, invoices, and shipments in its own name. A Warehouse-Only Location is pure storage — it holds stock but doesn't generate its own transactions. Most multi-location setups mix both: HQ as a Business Location taking orders, distribution centres as Warehouse-Only Locations holding stock."
      },
      {
        q: "How many warehouses can I have in Zoho Inventory?",
        a: "There's no hard limit on the number of warehouses. Your subscription includes a primary warehouse by default; you can add as many additional locations as you need. The per-plan differences are mainly in order volume and user limits, not warehouse count — the architecture scales."
      },
      {
        q: "Are bin locations included in all Zoho Inventory plans?",
        a: "No. Bin location tracking (tracking items down to the individual shelf or bin within a warehouse) is available on Zoho Inventory's Premium plan (up to 2,000 bins per warehouse) and Enterprise plan (up to 5,000 bins). Standard and Free plans don't support bin tracking. If you exceed your plan's bin limit, you can purchase the Advanced Warehouse Operations add-on."
      }
    ]
  },
  {
    slug: "zoho-people-manufacturing-hr-setup-india",
    title: "Zoho People: HR Setup for Indian Factories & Manufacturing Facilities",
    metaTitle: "Zoho People HR for Manufacturing India (2026) | Setup & Payroll Guide",
    description:
      "How to set up Zoho People + Zoho Payroll for shift-based factory workers in India — attendance, shift scheduling, statutory compliance (EPF, ESI, TDS), and offline-first mobile access for the shop floor.",
    keywords: [
      "Zoho People manufacturing",
      "Zoho People HR factory setup",
      "Zoho Payroll India compliance",
      "factory attendance tracking",
      "manufacturing HR software India"
    ],
    category: "Zoho People",
    date: "2026-08-02",
    readMins: 8,
    excerpt:
      "Factories have unique HR needs — shifts, floor workers, statutory deductions. Here's how to configure Zoho People + Payroll for a manufacturing workforce in India.",
    relatedApp: { label: "Zoho People Implementation", href: "/zoho-people" },
    content: [
      { type: "p", text: "Manufacturing HR is different. Your team isn't sitting at desks; they're on the shop floor across shifts, and your payroll has to wrestle with Indian statutory requirements (EPF, ESI, TDS, statutory deductions). A generic HRMS built for office workers falls short fast. Zoho People, paired with Zoho Payroll, is built to handle this — custom shift management, mobile attendance sync even offline, and automated statutory deductions. This guide walks through setting up Zoho People + Payroll for a manufacturing operation in India in 2026." },
      { type: "h2", text: "Why Zoho People fits manufacturing better than generic HR" },
      { type: "p", text: "Manufacturing needs are specific: your workforce clocks in and out by machine or mobile app, works rotating or split shifts, and statutory deductions are non-negotiable. A typical office HR tool assumes 9-to-5, desk-based work. Zoho People instead offers: shift scheduling so you can define 8-hour, 12-hour, or night shifts; mobile attendance with biometric or RFID integration (or simple swipe); offline sync so attendance records if the internet drops; and a separate Zoho Payroll subscription that knows Indian compliance — EPF contributions, ESI withholding, Professional Tax, TDS, and statutory reporting." },
      { type: "h2", text: "Step 1 — Model your shift structure" },
      { type: "p", text: "In Zoho People, navigate to Admin > Shifts and define every shift your factory runs. A typical manufacturing setup has: Morning Shift (7am–3pm), Afternoon Shift (3pm–11pm), Night Shift (11pm–7am). For each shift, set the working hours, overtime thresholds, break timings, and weekend pattern. You can also create hybrid shifts (some employees do 8-hour days, others 12-hour) if your facility has multiple production lines." },
      { type: "table", head: ["Shift", "Hours", "Overtime threshold"], rows: [
        ["Morning", "7am–3pm (8 hours)", "After 8 hours"],
        ["Afternoon", "3pm–11pm (8 hours)", "After 8 hours"],
        ["Night", "11pm–7am (8 hours)", "After 8 hours"],
        ["Extended (production ramp-up)", "6am–4pm (10 hours)", "After 10 hours"]
      ]},
      { type: "note", text: "Zoho People pricing includes the HRMS platform; Zoho Payroll is a separate, mandatory add-on subscription starting around ₹85–180 per employee per month (PEPM) in India before GST. Verify current combined pricing on Zoho's official site." },
      { type: "h2", text: "Step 2 — Set up attendance and shift assignment" },
      { type: "p", text: "Assign each employee to their shift(s). For rotating shifts, use Zoho People's roster feature to schedule who's on Morning vs Afternoon for the next month or quarter, so employees know their rhythm in advance. Zoho People tracks attendance via its mobile app (mark Present/Absent), biometric integration if your factory has punch machines, or RFID if you have badge systems. The key for manufacturing is offline sync: if the factory floor loses internet during a shift, employees can still clock in and out; their attendance records sync once connectivity returns." },
      { type: "h2", text: "Step 3 — Overtime and holiday rules" },
      { type: "p", text: "Manufacturing often runs on an overtime-heavy model, especially during peak production. In Zoho People, configure: which shifts qualify for overtime pay (usually anything beyond the defined shift hours), overtime multipliers (1.5× or 2× pay), and which days are company holidays vs optional holidays vs days off. Once defined, the system can auto-calculate overtime so your payroll doesn't have to." },
      { type: "h2", text: "Step 4 — Integrate Zoho Payroll for statutory compliance" },
      { type: "p", text: "Zoho Payroll is a separate subscription that syncs with Zoho People. Payroll pulls attendance from People, calculates gross pay based on rates and overtime, and applies statutory deductions: EPF (Employees' Provident Fund, typically 12% employee contribution), ESI (Employment State Insurance, if applicable), Professional Tax (varies by state), and TDS (Tax Deducted at Source). For Indian manufacturers, this is non-negotiable — the payroll must handle monthly statutory remittances, quarterly returns, and annual compliance filings." },
      { type: "table", head: ["Statutory deduction", "Who it applies to", "Rate (indicative)"], rows: [
        ["EPF (Employee)", "All employees earning over ₹15,000/month", "≈12% of basic salary"],
        ["EPF (Employer)", "Employer match", "≈12% of basic salary"],
        ["ESI (Employee)", "Salary up to ₹21,000/month, high-risk industries", "≈0.75% of gross"],
        ["Professional Tax", "State-dependent, usually ₹100–800/month", "Varies by state & salary"],
        ["TDS (if applicable)", "High earners, certain bonuses", "10% (standard rate, varies)"]
      ]},
      { type: "h2", text: "Step 5 — Leave management for shift workers" },
      { type: "p", text: "Shift workers accrue leave differently than office staff — a factory worker on a 5-day week gets leave accrual, but if they're on a 6-day or rotating pattern, the accrual method changes. In Zoho People, define leave policies per shift: Casual Leave, Earned Leave (annual), and Restricted Holidays. Once a policy is assigned to an employee, they can request leave through the mobile app, the manager approves, and Zoho automatically adjusts payroll (unpaid leave reduces gross pay, encashed leave adds). This keeps your attendance and payroll synchronized." },
      { type: "h2", text: "Step 6 — Mobile-first experience for the shop floor" },
      { type: "p", text: "Your floor workers will use the Zoho People mobile app far more than the web. The app should let them: clock in/out quickly (one tap to mark Present), view their shift and upcoming rostered days, request leave, and check their pay slip. For manufacturing, offline capability is critical — if the facility is on the edge of connectivity, attendance syncs when the app reconnects. Test the app on lower-end phones and slower connections, because a worker in a remote manufacturing zone will have neither gigabit internet nor a top-tier phone." },
      { type: "h2", text: "Step 7 — Reporting and compliance for audits" },
      { type: "p", text: "Manufacturing faces labour audits — the government checks EPF contributions, attendance records, leave policies, and wage compliance. Zoho People + Payroll logs every transaction: who worked when, what they were paid, what statutory deductions were applied. You can pull: attendance roll for the month, leave statement, wage register (required by law), and statutory remittance proof. Keep these reports accessible for audits; Zoho makes export straightforward." },
      { type: "p", text: "As a certified Zoho partner we configure Zoho People around a factory's real shift patterns — not generic office schedules — and wire Payroll to handle your specific state's statutory mix. The result is a system your floor managers and office staff both trust: instant attendance, accurate payroll, and compliance that holds up under audit." }
    ],
    faqs: [
      {
        q: "Does Zoho People support shift-based attendance for manufacturing?",
        a: "Yes. Zoho People lets you define custom shifts (8-hour, 12-hour, night, rotating), assign employees to shifts, and track attendance via mobile app, biometric, or RFID. Overtime is calculated automatically based on shift definitions. The mobile app syncs offline, so attendance records even if internet drops during a shift."
      },
      {
        q: "What's the difference between Zoho People and Zoho Payroll, and do I need both?",
        a: "Zoho People is the HRMS platform (attendance, shifts, leave). Zoho Payroll is a separate subscription that syncs with People to calculate payroll, apply statutory deductions (EPF, ESI, TDS), and generate payslips and compliance reports. For any manufacturing operation in India, you need both — Payroll alone doesn't do attendance, People alone doesn't do payroll."
      },
      {
        q: "How much does Zoho People + Payroll cost for a factory in India?",
        a: "As of 2026, Zoho People + Payroll together cost roughly ₹85–180 per employee per month (PEPM) in India, depending on the specific plans chosen, billed annually before 18% GST. Larger factories may get better pricing. Verify current rates on Zoho's official pricing pages before budgeting."
      }
    ]
  },
  {
    slug: "zoho-crm-workflow-rules-vs-blueprint-vs-functions",
    title: "Workflow Rules vs Blueprint vs Custom Functions in Zoho CRM: What to Use When",
    metaTitle: "Zoho CRM Workflow Rules vs Blueprint vs Functions (2026) | Automation Guide",
    description:
      "Zoho CRM gives you four overlapping automation tools and no obvious guidance on which to pick. A practical breakdown of workflow rules, blueprints, approval processes and custom functions — with the edition limits that decide it for you.",
    keywords: [
      "Zoho CRM workflow rules",
      "Zoho CRM blueprint",
      "Zoho CRM custom functions",
      "Zoho CRM automation limits",
      "Zoho CRM process automation"
    ],
    category: "Business Process Automation",
    date: "2026-08-03",
    readMins: 8,
    excerpt:
      "Most Zoho CRM automation problems come from picking the wrong tool, not from writing bad logic. Here's how workflow rules, blueprints and custom functions actually differ — and which limits will bite you.",
    relatedApp: { label: "Business Process Automation", href: "/business-process-automation" },
    content: [
      { type: "p", text: "Open the Automation section of Zoho CRM setup and you're offered workflow rules, blueprints, approval processes, assignment rules, scoring rules, and custom functions. They overlap heavily, and the documentation explains what each one does without ever saying which one you should reach for. The result is CRMs where the same business requirement is implemented three different ways by three different people. This guide is about choosing correctly the first time." },
      { type: "h2", text: "The one distinction that matters" },
      { type: "p", text: "Almost every automation requirement in a CRM falls into one of two shapes, and picking the right tool is mostly about recognising which shape you're looking at:" },
      {
        type: "ul",
        items: [
          "Reactive — \"when X happens, also do Y.\" A deal closes, so notify finance. A lead comes in, so assign an owner. Nobody is being restricted; the system is just reacting. This is a workflow rule.",
          "Prescriptive — \"the process must go A → B → C, and you cannot skip steps or leave fields blank.\" A deal cannot reach Negotiation without a quote attached. This is a blueprint."
        ]
      },
      { type: "p", text: "Getting this backwards is the most common mistake. Teams try to enforce process discipline with a pile of workflow rules and validation, then wonder why reps still route around it. Workflow rules react to what already happened; they don't stop it happening." },
      { type: "h2", text: "Workflow rules: the default choice" },
      { type: "p", text: "A workflow rule fires on a record event — create, edit, field update, or a date-based trigger — evaluates a condition, and runs actions: send email, create task, update field, call a webhook, run a function. Roughly 70% of what a business wants from CRM automation is a workflow rule, and you should treat it as the default until you have a reason not to." },
      { type: "p", text: "The constraint to plan around is the per-module limit, which is edition-dependent and cannot be raised by request. Standard edition allows very few rules per module; Professional is commonly cited at 10 per module, with higher editions allowing considerably more. Because the cap is per module rather than per org, a CRM where all the complexity lives in Deals will hit the ceiling long before the org looks busy." },
      { type: "note", text: "Rule limits, blueprint counts and function-call quotas vary by edition and change over time. Check the limits page for your specific edition in Zoho CRM setup, and verify current pricing on Zoho's official site before committing to an edition on the strength of an automation cap." },
      { type: "p", text: "A practical consequence: don't build one rule per scenario. Build one rule per trigger event with branching conditions inside it. Five rules that all fire on \"Deal edited\" can usually be consolidated into one, and that consolidation is what keeps you under the cap." },
      { type: "h2", text: "Blueprints: when the process must be enforced" },
      { type: "p", text: "A blueprint turns a picklist — usually Deal Stage or Lead Status — into a state machine. Each state has defined transitions, and each transition can demand mandatory fields, notes, attachments, or approval before it's allowed. A rep literally cannot move a deal to the next stage without supplying what the transition requires." },
      { type: "p", text: "This is the right tool when the cost of a skipped step is real: compliance requirements, handovers between teams, anything where an incomplete record downstream causes rework. It's the wrong tool for a two-step process, where it just adds clicks for no benefit." },
      { type: "p", text: "Blueprint is not available on Standard edition — it starts at Professional, and the number of blueprints you can build increases with tier. Two things to know before you build: workflow rules can override a blueprint's field updates, so a badly-timed rule can silently undo transition logic; and every extra mandatory field on a transition is friction a rep will feel on every single deal. Make fields mandatory only where a blank value genuinely breaks something later." },
      {
        type: "table",
        head: ["Requirement", "Right tool", "Why not the alternative"],
        rows: [
          ["Notify a manager when a deal exceeds ₹10L", "Workflow rule", "Blueprint would block work, not just inform"],
          ["Deal can't reach Proposal without a quote", "Blueprint", "A workflow rule fires after the fact — too late"],
          ["Round-robin new leads across the sales team", "Assignment rule", "Purpose-built; a workflow rule can't rotate cleanly"],
          ["Discount above 20% needs director sign-off", "Approval process", "Blueprint enforces sequence, not authority"],
          ["Roll up child record totals onto the parent", "Custom function", "No standard action does cross-record maths"],
          ["Push won deals into an external ERP", "Function or webhook", "Standard actions can't shape a third-party payload"]
        ]
      },
      { type: "h2", text: "Approval processes and assignment rules" },
      { type: "p", text: "These two are narrow and easy to place. An approval process routes a record to a named person for sign-off and holds it until they act — use it when the question is who has authority, not what order things happen in. Assignment rules distribute incoming records across users by round-robin or criteria, and they exist because doing rotation inside a workflow rule is genuinely awkward. If your requirement matches either description exactly, use the purpose-built tool rather than approximating it." },
      { type: "h2", text: "Custom functions: powerful, and the last resort" },
      { type: "p", text: "Custom functions are Deluge scripts invoked from a workflow rule, a blueprint transition, or a button. They can do things no standard action can: cross-module calculations, calling external APIs, complex conditional branching, bulk record manipulation. They are also the part of your CRM that will break silently when someone renames a field." },
      { type: "p", text: "Two limits govern them. Function calls are capped per day at an org level — commonly cited as the lower of a fixed daily ceiling or a per-licence allowance — and functions triggered in bulk operations consume that quota fast. A function that runs on every Contact edit will behave perfectly in testing and then exhaust the daily quota the first time someone imports 5,000 records." },
      {
        type: "ul",
        items: [
          "Check whether a standard action, formula field, or roll-up summary can do the job before writing Deluge",
          "Never fire a function on high-volume triggers without testing against a bulk import first",
          "Log function failures somewhere visible — silent failures are the most expensive kind",
          "Document what each function does inside the CRM, not in someone's head or a local file"
        ]
      },
      { type: "h2", text: "A sane order of operations" },
      { type: "p", text: "When a new automation requirement lands, work down this list and stop at the first tool that fits: standard field behaviour (formula, roll-up, validation) → assignment or approval if it's about routing or authority → workflow rule if it's reactive → blueprint if it's prescriptive → custom function only if nothing above can express it. Following that order keeps you inside your edition's limits for far longer and produces a CRM the next administrator can actually read." },
      { type: "p", text: "As a certified Zoho partner, the automation audits we run almost always find the same pattern: too many single-purpose workflow rules, a blueprint doing a workflow rule's job, and two or three custom functions nobody can explain. Consolidating those usually frees up half the rule budget and removes most of the fragility without changing a single business outcome." }
    ],
    faqs: [
      {
        q: "Can I increase the number of workflow rules per module in Zoho CRM?",
        a: "Not by request — the per-module limit is set by your edition and Zoho does not raise it for individual accounts. Your options are to upgrade edition or to consolidate rules: multiple rules sharing the same trigger event can usually be merged into one rule with branching conditions inside it, which is often enough to get back under the cap."
      },
      {
        q: "Should I use a blueprint or workflow rules to control my sales stages?",
        a: "Use a blueprint if reps must not be able to skip steps or leave required information blank — a blueprint blocks the transition itself. Use workflow rules if you only need something to happen when a stage changes, such as a notification or a task. Workflow rules run after the change has already been saved, so they can't prevent anything."
      },
      {
        q: "What happens if we exceed the daily custom function call limit?",
        a: "Further function executions are rejected for the rest of the day, which means the automation simply doesn't run — usually without an obvious error to the end user. This most often happens during bulk imports or mass updates that trigger a per-record function. Test any function against a realistic bulk operation before enabling it, and check your edition's current quota in Zoho CRM's limits page."
      }
    ]
  },
  {
    slug: "zoho-books-gst-filing-india-guide",
    title: "GST Filing in Zoho Books: GSTR-1, GSTR-3B and e-Invoicing, Explained",
    metaTitle: "Zoho Books GST Filing Guide India 2026 | GSTR-1, GSTR-3B, e-Invoicing",
    description:
      "How GST filing actually works in Zoho Books — GSTR-1 and GSTR-3B preparation, e-invoicing and IRN generation, GSTR-2B reconciliation, GSTIN limits by plan, and the mistakes that make returns painful at month end.",
    keywords: [
      "Zoho Books GST filing",
      "GSTR-1 Zoho Books",
      "GSTR-3B filing software",
      "Zoho Books e-invoicing India",
      "GST software India 2026"
    ],
    category: "Zoho Books",
    date: "2026-08-10",
    readMins: 9,
    excerpt:
      "Zoho Books is a GST Suvidha Provider, which means returns can be prepared and pushed from inside your books rather than exported to a separate tool. The catch is that the return is only as good as how the invoices were entered.",
    relatedApp: { label: "Zoho Books", href: "/zoho-books" },
    content: [
      { type: "p", text: "For Indian businesses, the GST question usually decides the accounting software question. Everything else — invoicing, bank feeds, reporting — is comparable across products. What differs is how much manual work sits between your books and a filed return, and whether the month-end close involves a spreadsheet, an accountant, and a lot of apologising." },
      { type: "p", text: "Zoho Books is a registered GST Suvidha Provider with direct API access to the GSTN, which is the structural fact worth understanding first. It means returns are prepared and pushed from inside the same system that holds the invoices, rather than exported to a third-party utility and re-uploaded. That removes an entire class of reconciliation error, but it does not remove the underlying discipline: the return is a mirror of your data entry, and a clean filing starts on the day the invoice was raised, not on the 10th of the following month." },
      { type: "h2", text: "The monthly rhythm and what the software handles" },
      { type: "p", text: "GST compliance is less a single task than a recurring sequence, and it is worth being precise about which parts are automated and which still need a human decision." },
      {
        type: "table",
        head: ["Return / task", "What it covers", "How Zoho Books handles it"],
        rows: [
          ["e-Invoice (IRN)", "B2B invoices above the turnover threshold", "Generates IRN and QR code at invoice creation via the IRP"],
          ["e-Way bill", "Goods movement above the state threshold", "Generated from the invoice; can be pushed to the portal"],
          ["GSTR-1", "Outward supplies", "Auto-compiled from sales invoices; review, then file or export"],
          ["GSTR-2B reconciliation", "Purchase data as reported by suppliers", "Pull GSTR-2B and match against recorded bills to flag mismatches"],
          ["GSTR-3B", "Summary return with tax payable and ITC", "Prepared from sales and purchase data after reconciliation"],
          ["GSTR-9", "Annual return", "Supporting reports; the annual consolidation still needs review"]
        ]
      },
      { type: "p", text: "The step in this sequence that most businesses underweight is the GSTR-2B reconciliation. GSTR-1 largely takes care of itself because you control the sales data. Input tax credit does not — it depends on your suppliers having filed correctly and on time. If a supplier misses a return, the credit is not in your GSTR-2B, and claiming it anyway is how notices arrive. Doing the match monthly rather than at year end is the single highest-value habit here." },
      { type: "h2", text: "e-Invoicing: who it applies to, and the 30-day trap" },
      { type: "p", text: "The e-invoicing threshold has come down in stages and now catches a large number of mid-sized businesses. As of 2026 the requirement applies to businesses whose aggregate annual turnover exceeded ₹5 crore in any financial year from 2017–18 onwards — note the wording carefully, because it is any year, not just the most recent one. A business that crossed the threshold once remains covered even if turnover has since fallen." },
      { type: "p", text: "The second rule catches people out more often. Taxpayers at ₹10 crore turnover and above face a 30-day reporting window: an invoice, credit note, or debit note older than 30 days cannot be reported to the Invoice Registration Portal for IRN generation. There is no retrospective fix once the window closes. If your process involves raising invoices in one system and reporting them in a batch later, that gap is now a compliance risk rather than an inconvenience." },
      { type: "note", text: "GST thresholds, reporting windows, and Zoho Books plan pricing all change, sometimes mid-year. Treat the figures in this article as orientation rather than authority — verify current pricing on Zoho's official site and confirm applicable thresholds against the GST portal or your CA before making a filing or purchasing decision." },
      { type: "h2", text: "Plans, and the GSTIN limit that catches multi-state businesses" },
      { type: "p", text: "Zoho Books sells a ladder of plans in India, from a free tier for very small businesses up to enterprise editions. GST compliance features — GSTR preparation, e-invoicing — are present across the paid range rather than reserved for the top, which is unusual and genuinely useful. What varies is scale: users, transaction volume, workflow automation, and, critically, the number of GSTINs supported per organisation." },
      {
        type: "table",
        head: ["Plan", "Indicative monthly price (INR, excl. GST)", "Typical fit"],
        rows: [
          ["Free", "₹0", "Turnover under ₹25 lakh, one user, low transaction volume"],
          ["Standard", "~₹899", "Small business, single GSTIN"],
          ["Professional", "~₹1,499", "Growing business, multiple GSTINs, purchase orders"],
          ["Premium", "~₹2,999", "Multi-state operations, deeper automation and roles"],
          ["Elite / Ultimate", "~₹5,999 / ~₹9,999", "Larger operations with advanced analytics and inventory needs"]
        ]
      },
      { type: "p", text: "Prices are per organisation per month rather than per user, and annual billing carries a meaningful discount over monthly. The trap is the GSTIN count: the entry paid plan generally supports a single GSTIN, and businesses registered in several states need to size the plan on that basis rather than on user count. It is a common reason a business outgrows a plan within months of subscribing." },
      { type: "h2", text: "Where filings actually go wrong" },
      { type: "p", text: "In our experience the software is rarely the problem. Returns get painful because of upstream habits that are easy to fix and easy to ignore." },
      {
        type: "ul",
        items: [
          "Wrong or missing HSN and SAC codes on items — fix at the item master, not at filing time",
          "Place of supply left at the default, which silently produces IGST instead of CGST and SGST",
          "Customer GSTINs not validated at creation, so B2B invoices land in the wrong return section",
          "Credit notes recorded as discounts or negative invoices, which distorts outward supply figures",
          "Reverse charge purchases not flagged, understating liability in GSTR-3B",
          "Reconciliation deferred to year end, by which point missing supplier credits are unrecoverable",
          "Multiple GSTINs run inside one organisation record instead of separate branch setups"
        ]
      },
      { type: "p", text: "Each of these takes minutes to prevent and hours to unwind. If you are migrating to Zoho Books mid-year, the highest-return work is not the migration itself — it is cleaning the item master, validating customer GSTINs, and setting place-of-supply defaults correctly before the first invoice is raised in the new system." },
      { type: "h2", text: "Is it enough on its own?" },
      { type: "p", text: "For most GST-registered SMBs, yes — the returns can be prepared and filed from within Zoho Books without a separate compliance tool, and the direct GSTN connection means you are not shuttling files between systems. Businesses with complex group structures, heavy import and export activity, or unusual sector-specific treatments will still want their CA in the loop on GSTR-3B and the annual return, but the day-to-day mechanics stop being manual." },
      { type: "p", text: "As a certified Zoho partner we generally treat GST setup as its own workstream during implementation rather than a configuration checkbox: tax rates, HSN and SAC mapping, place-of-supply logic, e-invoicing credentials, and the reconciliation routine get set up and tested against a live filing cycle before the business relies on them." }
    ],
    faqs: [
      {
        q: "Can I file GST returns directly from Zoho Books, or do I still need a separate portal?",
        a: "Zoho Books is a registered GST Suvidha Provider with direct GSTN API access, so GSTR-1 and GSTR-3B can be prepared and pushed from within the software rather than exported to a third-party utility. Many businesses still have their CA review the summary before submission, which is sensible — but the data movement between systems is eliminated."
      },
      {
        q: "Does e-invoicing apply to my business?",
        a: "As of 2026 the threshold is aggregate annual turnover above ₹5 crore in any financial year from 2017–18 onwards, so crossing it once keeps you covered even if turnover later falls. Businesses at ₹10 crore and above additionally face a 30-day window to report invoices to the IRP. Confirm your position against the GST portal or your CA, since thresholds have changed repeatedly."
      },
      {
        q: "Which Zoho Books plan do I need if I have GSTINs in multiple states?",
        a: "Size the plan on GSTIN count rather than user count — the entry paid plan typically supports one GSTIN, with higher tiers supporting more. This is the most common reason multi-state businesses outgrow a plan shortly after subscribing. Check the current per-plan GSTIN allowance on Zoho's official India pricing page before you commit, as plan contents change."
      }
    ]
  },
  {
    slug: "zoho-inventory-vs-tallyprime-stock-management",
    title: "Zoho Inventory vs TallyPrime for Stock Management in India",
    metaTitle: "Zoho Inventory vs TallyPrime (2026): Stock Management Compared",
    description:
      "Tally already tracks your stock, so why would you add Zoho Inventory? A practical look at what each system does well for Indian businesses, how the licence models differ, and when running both together is the right answer.",
    keywords: [
      "Zoho Inventory vs Tally",
      "TallyPrime stock management",
      "inventory software India 2026",
      "Zoho Inventory India",
      "warehouse management software India"
    ],
    category: "Zoho Inventory",
    date: "2026-08-12",
    readMins: 8,
    excerpt:
      "Tally handles stock as an extension of accounting. Zoho Inventory handles stock as an operations problem. That difference explains almost every disagreement about which one a business should use.",
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" },
    content: [
      { type: "p", text: "Almost every Indian trading, distribution, or manufacturing business we speak to already has Tally, and Tally already has an inventory module. So the question is rarely which product to buy from scratch. It is whether the stock features you already own are enough, and if not, what the alternative genuinely changes." },
      { type: "p", text: "The honest answer starts with what each product was designed to be. TallyPrime is an accounting system that tracks stock because stock affects the books — valuation, cost of goods sold, GST on movement. Zoho Inventory is an operations system that produces accounting data as a by-product. Both track quantities. They are optimised for different people." },
      { type: "h2", text: "Where TallyPrime is hard to beat" },
      { type: "p", text: "Tally's strength is that it is the system your accountant, your auditor, and quite possibly your GST practitioner already know. Stock groups, batches with expiry, godowns, multiple units of measure, and reorder levels are all there, and stock movement flows into valuation and returns without any integration to maintain. For a single-location business selling offline, that is a complete answer, and adding a second system would create reconciliation work for no operational gain." },
      { type: "p", text: "The licence model also suits certain businesses well. Tally is sold as a perpetual licence — a one-time cost for single-user or multi-user editions, with an annual Tally Software Services subscription for statutory updates, upgrades, and remote access. Over five or six years the total is often lower than a per-user cloud subscription, particularly for a stable team size." },
      { type: "h2", text: "Where TallyPrime starts to strain" },
      { type: "p", text: "The pressure points are consistent and easy to recognise. Multi-channel selling is the biggest one: if orders arrive from Amazon, Flipkart, a Shopify store, and a sales team, somebody is manually keying orders into Tally and manually updating stock counts back out. That process is slow, and every hour of lag is an oversell waiting to happen." },
      { type: "p", text: "The second is the warehouse floor. Tally is a desk product. Picking, packing, bin locations, barcode scanning during dispatch, and courier label generation are not what it was built for, and businesses that grow into a proper warehouse tend to bolt on spreadsheets around it. The third is visibility for non-accounting staff — sales people asking accounts what is in stock, because the only place that number lives is a system they do not have a licence for." },
      {
        type: "table",
        head: ["Requirement", "TallyPrime", "Zoho Inventory"],
        rows: [
          ["Stock valuation & GST impact", "Native and comprehensive", "Handled via Zoho Books integration"],
          ["Marketplace / e-commerce sync", "Manual or third-party connector", "Built-in Amazon, Flipkart, Shopify and similar"],
          ["Shipping & courier integration", "Not a core capability", "Integrations with Indian carriers and rate comparison"],
          ["Warehouse operations (bins, picking, barcodes)", "Limited; godown-level", "Designed for it, with multi-warehouse support"],
          ["Access model", "Installed; LAN multi-user, remote via TSS", "Cloud and mobile, role-based access for any team"],
          ["Cost structure", "One-time licence plus annual TSS renewal", "Monthly or annual subscription, tiered by order volume"],
          ["Accountant familiarity", "Universal in India", "Growing, but often needs a handover conversation"],
          ["Best fit", "Single location, offline sales, accounting-led stock", "Multi-channel, multi-warehouse, operations-led stock"]
        ]
      },
      { type: "h2", text: "The cost comparison people get wrong" },
      { type: "p", text: "Comparing a perpetual licence to a monthly subscription by looking only at year one always favours the subscription; looking only at year five always favours the licence. Neither is a fair test on its own. Zoho Inventory is tiered by monthly order volume rather than users, with a free tier for very low volumes and paid plans stepping up as orders grow — which means the bill scales with the business rather than with headcount. Tally's cost is largely fixed once bought, plus annual TSS renewal." },
      { type: "note", text: "Zoho revises plan structures and order limits periodically, and Tally pricing varies by edition and reseller, with GST charged additionally. Verify current pricing on Zoho's official site and with an authorised Tally partner before committing — do not budget from figures quoted in any article, including this one." },
      { type: "p", text: "The number that usually decides it is neither licence fee. It is the cost of the manual work sitting between your sales channels and your stock ledger. Two people spending half their day rekeying orders and reconciling counts is a larger annual cost than either software line item, and it is the cost that grows fastest as order volume rises." },
      { type: "h2", text: "Running both is a legitimate answer" },
      { type: "p", text: "This is not a fight to the death, and a meaningful share of the implementations we do end with both systems in place. Zoho Inventory handles order capture, allocation, picking, dispatch, and channel sync. Accounting entries flow to Zoho Books or are handed to Tally on a periodic basis, and the accountant keeps working the way they always have." },
      { type: "p", text: "That said, do not drift into it accidentally. Two systems holding stock quantities need one clear owner of truth, an agreed sync frequency, and a monthly reconciliation that somebody is actually accountable for. Where businesses get into trouble is running both informally, with quantities differing by a few units in each and nobody quite sure which figure to trust." },
      {
        type: "ul",
        items: [
          "Selling on one or more marketplaces or an online store — the sync case for Zoho Inventory is strong",
          "One godown, offline sales, stable volumes — Tally alone is very likely sufficient",
          "Sales staff repeatedly asking accounts for stock availability — a cloud system pays for itself in interruptions saved",
          "Batch, expiry, or serial tracking needed — both can do it; check your specific workflow against each",
          "Frequent stock discrepancies at month end — the fix is process and cycle counting, not new software",
          "Planning to add warehouses in the next 18 months — decide now, migrating stock data mid-growth is painful"
        ]
      },
      { type: "p", text: "The most useful test we know is to trace one order end to end, on paper, from the moment it arrives to the moment the customer has it and the entry is in the books. Count the manual steps and the places a human types a number that already exists somewhere else. If that count is low, keep what you have. If it is high, you have found the case for change — and, more usefully, you already know exactly which steps a new system has to remove to be worth the disruption." }
    ],
    faqs: [
      {
        q: "Can Zoho Inventory and Tally work together?",
        a: "Yes, and it is a common arrangement in India. Zoho Inventory runs operations while accounting entries are exported or synced to Tally, either through a connector or a periodic upload. It works well provided you decide which system is authoritative for stock quantities and reconcile on a fixed schedule. Where it goes wrong is when both are updated independently and neither figure can be trusted."
      },
      {
        q: "Do I need Zoho Books to use Zoho Inventory?",
        a: "Not strictly — Zoho Inventory can run on its own and handle sales orders, purchase orders, and stock. But invoicing and GST-compliant accounting sit in Zoho Books, and the two are designed to be used together, so most Indian businesses end up on both. If you intend to keep accounting in Tally, plan the handover process before you go live rather than after."
      },
      {
        q: "Is Zoho Inventory GST compliant for Indian businesses?",
        a: "The India edition supports GST requirements, and the compliance work — GST-rated invoices, returns data, e-invoicing and e-way bill flows — is handled in conjunction with Zoho Books rather than in Inventory alone. Because Indian statutory requirements change frequently, confirm current compliance coverage and any e-invoicing thresholds that apply to your turnover with Zoho or an authorised partner before you switch."
      }
    ]
  },
  {
    slug: "zoho-crm-books-integration-quote-to-cash",
    title: "Connecting Zoho CRM to Zoho Books: How Quote-to-Cash Actually Works",
    metaTitle: "Zoho CRM + Zoho Books Integration | Quote-to-Cash Setup Guide",
    description:
      "How the native Zoho CRM–Zoho Books integration works in practice: what syncs, the two sets of Quotes and Invoices modules, sync timing, and the limitations to plan around.",
    keywords: [
      "Zoho CRM Zoho Books integration",
      "Zoho Finance Suite CRM",
      "sync invoices Zoho CRM Books",
      "Zoho CRM quotes to invoices",
      "quote to cash Zoho"
    ],
    category: "Zoho Books",
    date: "2026-08-17",
    readMins: 8,
    excerpt:
      "The CRM–Books integration is genuinely good, but it has one confusing quirk that catches almost every new team. Here's how to set it up so quotes become invoices cleanly.",
    content: [
      { type: "p", text: "The pitch is simple: your sales team closes a deal in CRM, finance raises the invoice in Books, and nobody retypes anything. The native integration delivers that — but there is a structural quirk in how Zoho exposes finance records inside CRM that trips up most teams in week one. Understanding it before you configure anything saves a painful cleanup later." },
      { type: "h2", text: "The quirk: there are two sets of Quotes and Invoices" },
      { type: "p", text: "Zoho CRM ships with its own native Quotes, Sales Orders, Invoices, and Purchase Orders modules. Separately, the Books integration adds a Zoho Finance section inside CRM that surfaces the equivalent records living in Books. They look almost identical in the interface. They are not the same records, and they do not talk to each other." },
      { type: "p", text: "A quote raised in CRM's own Quotes module will never appear in Books. A quote raised through the Zoho Finance section syncs to Books immediately. Teams that discover this three months in end up with two parallel sets of documents and a reconciliation problem. Decide up front which set you are using, then hide the other from your layouts so nobody can pick wrong." },
      { type: "note", text: "Our default recommendation: if Books is your system of record for finance, use the Zoho Finance modules for everything customer-facing and remove CRM's native Quotes/Invoices modules from the sales layout entirely." },
      { type: "h2", text: "What syncs, and in which direction" },
      {
        type: "table",
        head: ["Record", "Direction", "Notes"],
        rows: [
          ["Accounts → Customers", "Two-way", "CRM accounts land in Books as business-type customers"],
          ["Contacts → Contact persons", "Two-way", "Filtered by the CRM view you nominate during setup"],
          ["Products / Items", "Two-way", "Match your item naming before enabling, not after"],
          ["Quotes, Sales Orders, Invoices, POs", "CRM (Finance modules) ↔ Books", "Transactions post effectively instantly"],
          ["Vendors", "Two-way", "Only relevant if you raise POs from CRM"]
        ]
      },
      { type: "p", text: "Standard master data — accounts, contacts, items — reconciles on a periodic cycle rather than the instant a record is saved, so allow a couple of hours before assuming something has failed to sync. Transactions themselves post far faster." },
      { type: "h2", text: "Setting it up without creating a mess" },
      {
        type: "ul",
        items: [
          "Clean CRM first. Deduplicate accounts and standardise company names. Every duplicate in CRM becomes a duplicate customer in Books, and merging customers with transactions attached is unpleasant.",
          "Choose a restrictive contacts view. During setup you nominate which CRM view Books pulls from. Pointing it at 'All Contacts' pushes every lead-adjacent record into your accounting system. Build a view of contacts that genuinely belong to paying or prospective customers.",
          "Align your item list. Products in CRM and items in Books must reconcile on name and tax treatment, or every transaction throws a mapping error.",
          "Enable transaction module sync deliberately. Turn on only the document types you actually raise — enabling Purchase Orders when you never issue them just adds clutter.",
          "Test with three real deals before opening it to the sales team."
        ]
      },
      { type: "h2", text: "Limitations worth knowing before you commit" },
      {
        type: "ul",
        items: [
          "Custom currency fields in CRM do not map cleanly to Books. If you have custom fields holding money values, rebuild them as decimal fields before enabling sync, or expect errors on every transaction.",
          "Field-level permissions do not carry across. Custom fields exposed through the Finance modules are visible to everyone with module access, so do not put margin or cost data in fields that sales can see.",
          "Sync rules are largely pre-defined. This is a packaged integration, not a mapping tool — if you need conditional logic or unusual field routing, that is a job for Zoho Flow or a custom function on top.",
          "High transaction volumes can introduce lag, which shows up as brief discrepancies between the two systems rather than lost data."
        ]
      },
      { type: "h2", text: "What good looks like once it's running" },
      { type: "p", text: "A deal reaches the negotiation stage, the rep raises a quote from the Finance section without leaving CRM, and it exists in Books the moment it is saved. The customer accepts, it converts to a sales order and then an invoice on the same record chain. Finance never re-keys a line item. The rep can see, from the deal, whether the invoice has been paid — which quietly removes most of the 'has this client paid yet?' traffic between sales and accounts." },
      { type: "p", text: "The configuration itself is not difficult. The judgement calls — which module set to standardise on, which contacts view to expose, how to handle custom fields — are what determine whether this is a clean system in six months or a reconciliation headache. As a certified Zoho partner we typically scope this as a short focused engagement rather than a full project." }
    ],
    faqs: [
      {
        q: "Why don't my CRM quotes show up in Zoho Books?",
        a: "Almost certainly because they were raised in CRM's own native Quotes module rather than through the Zoho Finance section that the Books integration adds. The two module sets look similar but are entirely separate. Standardise on one — usually the Finance modules — and remove the other from your layouts so the mistake cannot recur."
      },
      {
        q: "How quickly does data sync between Zoho CRM and Zoho Books?",
        a: "Transactions raised through the Finance modules post effectively instantly. Master data such as accounts, contacts, and items reconciles on a periodic cycle, so allow a couple of hours before treating a missing record as a failure. Very high volumes can add further lag."
      },
      {
        q: "Do we need Zoho One for this integration?",
        a: "No. The CRM–Books integration is native to both products and works on standalone subscriptions. Zoho One simply bundles them, which often works out cheaper if you are running several apps — worth modelling both ways, and confirming current pricing on Zoho's official site since it changes periodically."
      }
    ],
    relatedApp: { label: "Zoho Books", href: "/zoho-books" }
  },
  {
    slug: "zoho-crm-free-plan-limits-when-to-upgrade",
    title: "Zoho CRM's Free Plan: What You Actually Get, and When It Starts Costing You",
    metaTitle: "Zoho CRM Free Plan 2026 | Real Limits & When to Upgrade",
    description:
      "Zoho CRM's free edition covers three users permanently. Here's exactly what's included, the four limits that force an upgrade, and how to tell when staying free is costing more than a paid plan.",
    keywords: [
      "Zoho CRM free plan",
      "Zoho CRM free edition limits",
      "is Zoho CRM free",
      "when to upgrade Zoho CRM",
      "Zoho CRM Standard vs free"
    ],
    category: "Zoho CRM",
    date: "2026-08-17",
    readMins: 7,
    excerpt:
      "The free edition is a real product, not a trial. It's also deliberately shaped to break at a specific point — and knowing where that point is saves you a lot of wasted rebuilding.",
    content: [
      { type: "p", text: "Zoho CRM's free edition is genuinely free, permanently, for up to three users. No card, no countdown. That makes it one of the few honest free tiers in business software, and a perfectly sensible place for a small team to start." },
      { type: "p", text: "It is also shaped, quite deliberately, so that it stops working at a predictable moment. The useful thing to know is not whether the free plan is 'good' — it's where the wall is, so you can decide whether to build against it or plan around it." },
      { type: "h2", text: "What's actually included" },
      { type: "p", text: "The free edition is a working CRM, not a demo. You get the core object model and enough tooling to run a real sales process for a very small team." },
      {
        type: "ul",
        items: [
          "Leads, contacts, accounts, and deals with a single sales pipeline",
          "Tasks, events, and call logging against records",
          "Basic email integration so correspondence attaches to the right record",
          "Standard reports and dashboards",
          "Full mobile apps for iOS and Android",
          "Document storage and basic import/export"
        ]
      },
      { type: "p", text: "For a two-person founding team tracking a few hundred opportunities, that is enough. Plenty of businesses run on it for a year or more without pain." },
      { type: "h2", text: "The four limits that actually force an upgrade" },
      { type: "p", text: "In practice one of four things breaks first. It's worth knowing which one applies to you, because they arrive at very different times." },
      {
        type: "table",
        head: ["Limit", "Free edition", "What it means in practice"],
        rows: [
          ["Users", "3, hard cap", "The fourth hire — sales, support, or an admin who needs visibility — triggers a paid plan immediately"],
          ["Workflow rules", "1", "You can automate one thing. Lead assignment or follow-up reminders, not both"],
          ["Custom fields & layouts", "Very limited", "You bend your process to fit Zoho's default fields rather than the other way round"],
          ["API & integrations", "Not available", "No connecting your website forms, accounting, or WhatsApp through the API"]
        ]
      },
      { type: "note", text: "Free-edition entitlements are set by Zoho and change from time to time. Check the current free-plan specification and paid pricing on Zoho's official site before you plan around any specific number." },
      { type: "p", text: "The user cap is the one people expect. The workflow limit is the one that actually hurts, because a single rule means every lead assignment, every follow-up nudge, and every stage-change notification competes for the same slot. Teams end up doing manually what the software exists to do automatically, which quietly costs more than the licence would." },
      { type: "h2", text: "What upgrading costs" },
      { type: "p", text: "The first paid tier is Standard, and it's a modest step up in price for a large step up in capability — multiple pipelines, real workflow automation, custom fields, and API access." },
      {
        type: "table",
        head: ["Plan", "India (annual billing)", "Unlocks"],
        rows: [
          ["Free", "₹0 — 3 users", "Core CRM, 1 workflow rule"],
          ["Standard", "≈ ₹800 / user / mo", "Multiple pipelines, workflows, custom fields, API"],
          ["Professional", "≈ ₹1,400 / user / mo", "Blueprint process automation, inventory modules, validation rules"],
          ["Enterprise", "≈ ₹2,400 / user / mo", "Zia AI, advanced customisation, multi-user portals"]
        ]
      },
      { type: "note", text: "Indicative 2026 India pricing, billed annually and before 18% GST; monthly billing runs roughly 20% higher. Zoho revises pricing periodically — always confirm current rates on Zoho's official pricing page." },
      { type: "h2", text: "The mistake worth avoiding" },
      { type: "p", text: "The expensive error isn't starting free — it's building a workaround empire on top of the free plan. Spreadsheets shadowing the pipeline, a shared inbox doing the job of workflow rules, one login shared between four people. Every one of those has to be unpicked when you upgrade, and the unpicking usually costs more in time than the licence would have cost in money." },
      { type: "p", text: "A rough test: if two people are spending more than a couple of hours a week on manual CRM admin that a workflow rule would handle, the free plan is now the more expensive option." },
      { type: "h2", text: "A sensible upgrade path" },
      { type: "p", text: "Start free while you're validating what your sales process even is — that's exactly what it's for. Keep your data clean and your field names sane so migration is trivial later. When any one of the four limits above starts shaping your behaviour rather than merely annoying you, move to Standard and set the automation up properly. Skip to Professional only if you know you need Blueprint or the inventory modules; there's no prize for buying capability early." },
      { type: "p", text: "As a certified Zoho partner, we're happy to look at a free-edition setup and tell you plainly whether upgrading is warranted yet. Often the answer is not yet, and that's a useful answer too." }
    ],
    faqs: [
      {
        q: "Is Zoho CRM's free plan a trial that expires?",
        a: "No. It's a permanently free edition for up to three users, with no time limit and no card required. It is limited in features rather than in duration."
      },
      {
        q: "What happens to our data if we upgrade from free to a paid plan?",
        a: "Everything carries over — records, notes, attachments, and history stay in place, and the new features simply become available. There is no migration or re-import involved, which is why starting free is low-risk."
      },
      {
        q: "Can we add a fourth user without upgrading everyone to a paid plan?",
        a: "No. Zoho CRM licences the whole organisation at one edition, so a fourth user means all users move onto the paid tier. Budget for the full seat count rather than a single extra licence."
      }
    ],
    relatedApp: { label: "Zoho CRM", href: "/zoho-crm" }
  },
  {
    slug: "zoho-expense-india-pricing-setup",
    title: "Zoho Expense in India: Pricing, Plans and Whether You Need It Alongside Zoho Books",
    metaTitle: "Zoho Expense Pricing India 2026 | Plans, Setup & Zoho Books Fit",
    description:
      "Zoho Expense pricing in India for 2026, what the Free, Standard and Premium plans include, and an honest answer to the question every Zoho Books user asks: do we actually need a second app?",
    keywords: [
      "Zoho Expense pricing India",
      "Zoho Expense plans 2026",
      "Zoho Expense vs Zoho Books",
      "employee reimbursement software India",
      "Zoho Expense setup"
    ],
    category: "Zoho Books",
    date: "2026-08-19",
    readMins: 8,
    excerpt:
      "Zoho Books already records expenses, so why pay for Zoho Expense? The answer comes down to who submits the claim. Here's the pricing, the plan differences, and the point at which the second app pays for itself.",
    content: [
      { type: "p", text: "The question we get asked most often about Zoho Expense isn't what it costs — it's why a business already paying for Zoho Books would need it at all. Books records expenses perfectly well. The honest answer has less to do with features and more to do with who is doing the typing, and it's worth working through properly before you add another per-user line to your bill." },
      { type: "h2", text: "The distinction that decides it" },
      { type: "p", text: "Zoho Books handles expenses from the accountant's side of the desk: vendor bills, purchase entries, ledger accuracy, financial reporting. Zoho Expense handles them from the employee's side: someone photographs a fuel receipt in a car park, submits a claim, a manager approves it, finance reimburses it. The two apps meet at the point where an approved claim becomes an accounting entry." },
      { type: "p", text: "So the test is simple. If your expenses arrive as vendor invoices that your accounts team enters directly, Books alone is fine. If your expenses arrive as receipts in other people's pockets, Books alone means your accounts team is doing data entry for the whole company — and that's the cost Zoho Expense removes." },
      { type: "h2", text: "India pricing, 2026" },
      {
        type: "table",
        head: ["Plan", "Monthly billing", "Annual billing", "Suited to"],
        rows: [
          ["Free", "₹0", "₹0", "Up to 3 users, basic claim tracking"],
          ["Standard", "≈ ₹99 / user / month", "≈ ₹79 / user / month", "Approval workflows and reimbursements"],
          ["Premium", "≈ ₹199 / user / month", "≈ ₹149 / user / month", "Travel, budgets and advanced controls"]
        ]
      },
      { type: "note", text: "Indicative India pricing for 2026, exclusive of 18% GST. Paid plans carry a minimum user count — commonly five — so the smallest paid subscription is more than one seat's worth. Zoho revises pricing periodically; confirm current rates on Zoho's official India pricing page before budgeting." },
      { type: "p", text: "The free tier is a genuine free tier, not a trial: three users, a monthly allowance of receipt autoscans, and a modest storage limit. It's a reasonable way to test whether your team will actually submit claims through an app before you pay for anything. It is not a long-term answer for anyone with an approval hierarchy." },
      { type: "h2", text: "Standard vs Premium — where the line falls" },
      { type: "p", text: "Standard covers what most Indian SMBs mean when they say expense management: multi-level approvals, expense policies and categories, reimbursement handling, corporate card reconciliation, custom roles, and reporting. For a company with a field sales team and a two-step approval chain, Standard is usually enough." },
      { type: "p", text: "Premium earns its premium in three situations specifically — organisations with real travel management needs (trip requests, itineraries, pre-approvals), organisations that need budget monitoring against departmental limits, and organisations with approval structures complex enough that the standard workflow builder starts creaking. If none of those describe you, Standard is not a compromise." },
      { type: "h2", text: "What works well in the Indian context" },
      {
        type: "ul",
        items: [
          "Receipt autoscan reads Indian receipt formats reasonably well, pulling merchant, date, GSTIN and amount off the image — fuel receipts from the major oil marketing companies and hotel bills are the common cases.",
          "GSTIN capture at the claim level means the input tax credit question gets answered when the expense is submitted, not three weeks later during reconciliation.",
          "Mileage tracking suits field sales teams who currently submit distances on a spreadsheet that nobody can verify.",
          "The Books integration pushes approved, coded claims through as accounting entries, so the finance team reviews rather than retypes."
        ]
      },
      { type: "h2", text: "Costs beyond the subscription" },
      { type: "p", text: "The licence is the predictable part. The parts that need budgeting are configuration and adoption. Configuration means encoding your actual expense policy — per-diem limits, category rules, receipt thresholds, who approves what above which amount — into the system rather than leaving it in a PDF nobody reads. Adoption means getting employees to submit through the app instead of over WhatsApp, which is a change-management problem more than a software one." },
      { type: "p", text: "Where implementations disappoint, it's almost always because the policy was never encoded and the tool became a receipt inbox. Budget a day or two of proper configuration and the software does what it promised; skip it and you've bought a filing cabinet." },
      { type: "h2", text: "A rough break-even" },
      { type: "p", text: "Take the hours your finance team currently spends chasing receipts, keying claims, and reconciling card statements each month. In most SMBs we work with, that number is somewhere between fifteen and forty hours. Price that against a Standard subscription for the same headcount and the arithmetic usually resolves quickly — often at around ten to fifteen claim-submitting employees. Below that, spreadsheets and Books are defensible. Above it, the manual process is quietly more expensive than the software." },
      { type: "h2", text: "If you want a specific answer" },
      { type: "p", text: "As a certified Zoho partner we scope Expense rollouts around your policy document first and the software second, because the configuration is where the value sits. A short call covering headcount, claim volume, approval structure and whether travel is in scope is enough to tell you which plan fits and whether you need it at all — including if the answer is that Zoho Books already covers you." }
    ],
    faqs: [
      {
        q: "Can we use Zoho Expense without Zoho Books?",
        a: "Yes. Zoho Expense works as a standalone reimbursement system and can export to other accounting packages, including through its integrations with common ERP and accounting systems. That said, the tightest fit by a wide margin is with Zoho Books, where approved claims flow through as coded entries without a manual step in between."
      },
      {
        q: "Is the free plan enough for a small business?",
        a: "For up to three users with straightforward claims and no formal approval chain, it can be. The constraints that push businesses off it are the user cap, the monthly receipt autoscan allowance, and the absence of the approval and policy controls that make the tool worth using. Treat it as a genuine pilot rather than a permanent plan."
      },
      {
        q: "Does Zoho Expense handle GST input tax credit on employee expenses?",
        a: "It captures GSTIN and tax details at the point of claim submission, which is what makes input tax credit traceable rather than reconstructed later. It is a data-capture aid, not a tax filing tool — your GST treatment and filing still happen in your accounting system and remain your responsibility to get right."
      }
    ],
    relatedApp: { label: "Zoho Books", href: "/zoho-books" }
  },
  {
    slug: "zoho-commerce-vs-shopify-india",
    title: "Zoho Commerce vs Shopify for Indian Sellers: The Real Cost Comparison",
    metaTitle: "Zoho Commerce vs Shopify India 2026 | Fees, Features & True Cost",
    description:
      "Zoho Commerce and Shopify compared for Indian e-commerce businesses in 2026 — subscription costs, the transaction fee gap that catches sellers out, and which platform suits which kind of store.",
    keywords: [
      "Zoho Commerce vs Shopify",
      "Zoho Commerce pricing India",
      "Shopify transaction fees India",
      "e-commerce platform India 2026",
      "Shopify alternative India"
    ],
    category: "Comparison",
    date: "2026-08-21",
    readMins: 8,
    excerpt:
      "For Indian sellers the subscription price is the smaller half of this comparison. The transaction fee structure is where the two platforms genuinely diverge — and where the maths flips at a predictable revenue point.",
    content: [
      { type: "p", text: "Shopify is the default answer when an Indian business decides to sell online, and for good reason — the ecosystem is enormous and the product is polished. But the default answer is not always the right one, and for a specific and fairly common type of seller, Zoho Commerce works out substantially cheaper without giving up much that matters. The difficulty is that the comparison people run is the wrong one." },
      { type: "p", text: "Most sellers compare monthly subscription prices. In India, that is the smaller of the two costs." },
      { type: "h2", text: "The subscription comparison" },
      {
        type: "table",
        head: ["Platform", "Entry plan", "Mid plan", "Platform transaction fee"],
        rows: [
          ["Zoho Commerce", "≈ $22/month (from ~₹599/month in India)", "≈ $60/month", "0%"],
          ["Shopify", "≈ $39/month (from ~₹1,994/month Basic)", "≈ $105/month (Grow)", "2% on Basic, 1% on Grow"]
        ]
      },
      { type: "note", text: "Indicative 2026 pricing on annual billing, before GST. Both platforms revise plans and regional pricing periodically — verify current rates on Zoho's and Shopify's official pricing pages before committing." },
      { type: "p", text: "On subscription alone Zoho Commerce is roughly half the price. That is a meaningful gap but not a decisive one. The decisive part is the column on the right." },
      { type: "h2", text: "The transaction fee problem, explained properly" },
      { type: "p", text: "Shopify Payments — Shopify's own in-house gateway — is not available to merchants in India. Every Indian Shopify store therefore processes payments through a third-party gateway such as Razorpay, PayU or Cashfree. And Shopify charges an additional platform fee on transactions that do not run through Shopify Payments." },
      { type: "p", text: "So an Indian Shopify seller pays twice on every order: the gateway's own MDR of roughly 1.8–2.5%, plus Shopify's third-party fee of around 2% on Basic or 1% on Grow. GST applies on top of the gateway charge. Effective processing cost lands somewhere in the 4–5% range on the entry plan." },
      { type: "p", text: "Zoho Commerce charges no platform transaction fee on paid plans. You still pay your gateway's MDR — that is unavoidable on any platform — but there is no second layer stacked on top." },
      { type: "h2", text: "What that means in rupees" },
      { type: "p", text: "Take a store doing ₹10 lakh a month in gross sales. On Shopify Basic, the extra 2% platform fee alone is ₹20,000 a month — ₹2.4 lakh a year, before the subscription. On Zoho Commerce that line is zero." },
      { type: "p", text: "This is why the comparison has a crossover point rather than a universal answer. Below roughly ₹2–3 lakh in monthly revenue, the transaction fee difference is small enough that ecosystem quality dominates and Shopify's polish is worth paying for. Above that, the fee gap starts compounding into a number that would fund a marketing hire." },
      { type: "h2", text: "Where Shopify is still clearly better" },
      { type: "p", text: "Being honest about this matters more than winning the argument." },
      {
        type: "ul",
        items: [
          "The app ecosystem. Thousands of apps for reviews, subscriptions, loyalty, upsells, returns and logistics. Whatever niche requirement you have, someone has built for it. Zoho Commerce's extension library is a fraction of the size.",
          "Theme quality and design flexibility. Shopify's theme marketplace and Liquid templating give designers far more room. Zoho Commerce templates are clean but noticeably fewer and less adventurous.",
          "Talent availability. Finding a developer or agency who knows Shopify takes an afternoon. Finding one for Zoho Commerce takes longer and usually means working with a Zoho partner.",
          "Scale and headless options. For very high-volume stores or headless architectures, Shopify Plus is a proven path. Zoho Commerce is not built for that ceiling."
        ]
      },
      { type: "h2", text: "Where Zoho Commerce has a structural advantage" },
      { type: "p", text: "One argument, and it is not about the storefront at all — it is about everything behind it." },
      { type: "p", text: "A Shopify store is a storefront. Your stock, your invoices, your GST returns and your customer records live elsewhere, and connecting them means integrations, sync jobs and the periodic discovery that inventory counts have drifted apart. Zoho Commerce ships as part of the same platform as Zoho Inventory, Zoho Books and Zoho CRM. Stock levels are one number, not two numbers being reconciled. A completed order becomes a GST-compliant invoice in Books without a connector. Customer history sits in CRM automatically." },
      { type: "p", text: "For a seller running a single D2C channel, that integration is a convenience. For a business selling across a website, a marketplace and an offline counter, it is the difference between a functioning operation and a permanent reconciliation problem. Multi-channel sellers with real inventory complexity are where we see Zoho Commerce make the strongest case." },
      { type: "h2", text: "A straightforward way to decide" },
      {
        type: "table",
        head: ["Your situation", "Likely better fit"],
        rows: [
          ["Under ₹2–3 lakh/month, design-led brand, single channel", "Shopify"],
          ["Needs niche apps — subscriptions, loyalty, complex returns", "Shopify"],
          ["Already running Zoho Books, Inventory or CRM", "Zoho Commerce"],
          ["Multi-channel with shared stock across website, marketplace, retail", "Zoho Commerce"],
          ["High volume, thin margins, fee-sensitive", "Zoho Commerce"],
          ["Planning headless or international scale-up", "Shopify"]
        ]
      },
      { type: "h2", text: "The migration question nobody asks early enough" },
      { type: "p", text: "Switching platforms later is not free. Product catalogues and customer lists migrate reasonably well. What does not migrate cleanly is your URL structure and accumulated SEO equity, your review history, and any app-specific data such as loyalty points or active subscriptions. If you expect to outgrow a platform, factor that cost into the original decision rather than treating it as a problem for a future version of yourself." },
      { type: "p", text: "As a certified Zoho partner we implement Zoho Commerce alongside Inventory and Books, and we also tell sellers when Shopify is the better answer for what they are building. If you want a view on your specific store, a short conversation about your monthly volume, channels and existing systems will settle it faster than another comparison article." }
    ],
    faqs: [
      {
        q: "Does Zoho Commerce really charge no transaction fee?",
        a: "Zoho does not levy its own platform transaction fee on paid Commerce plans. You will still pay your payment gateway's merchant discount rate — typically 1.8–2.5% in India, plus GST — because that is charged by the gateway, not the platform. The difference from Shopify in India is the absence of a second platform-level fee stacked on top of the gateway charge."
      },
      {
        q: "Can I connect Zoho Commerce to Zoho Inventory and Zoho Books?",
        a: "Yes, and it is the main reason to choose it. Orders, stock movements and invoices flow between the applications natively rather than through a third-party connector, so stock levels and financial records stay consistent without a sync job to monitor. For multi-channel sellers this removes an entire category of reconciliation work."
      },
      {
        q: "Is Shopify still worth it for a small Indian store?",
        a: "Often, yes. At low order volumes the transaction fee difference is modest, and Shopify's theme quality, app ecosystem and the ease of finding help are genuine advantages. The maths shifts as revenue grows — running your own numbers at your current and projected monthly volume is more useful than any general recommendation."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-books-pricing-india-2026",
    title: "Zoho Books Pricing in India (2026): Every Plan Explained",
    metaTitle: "Zoho Books Pricing India 2026 | All Plans, Limits & Which to Pick",
    description:
      "Zoho Books pricing in India for 2026: Free, Standard, Professional, Premium, Elite and Ultimate plans compared — per-organisation costs, user and invoice limits, add-ons, and how to pick the right plan.",
    keywords: [
      "Zoho Books pricing India",
      "Zoho Books plans 2026",
      "Zoho Books cost",
      "Zoho Books free plan",
      "Zoho Books Standard vs Professional"
    ],
    category: "Zoho Books",
    date: "2026-08-28",
    readMins: 7,
    excerpt:
      "Zoho Books is priced per organisation, not per user — which changes the maths completely. Here's what each of the six India plans costs in 2026, what the jumps buy you, and the limits that actually decide.",
    content: [
      { type: "p", text: "The first thing to understand about Zoho Books pricing is that it's per organisation, not per user. A plan covers your whole entity with a bundled user count, so a five-person accounts team on the Professional plan pays one subscription — not five. That single fact is why Zoho Books usually undercuts per-seat accounting tools as teams grow. Here's the full 2026 India picture." },
      { type: "h2", text: "The six plans at a glance" },
      {
        type: "table",
        head: ["Plan", "Price / org / month (annual billing)", "Users included", "Invoices / year"],
        rows: [
          ["Free", "₹0 (turnover under ₹25 lakh)", "1 + 1 accountant", "1,000"],
          ["Standard", "₹749 (₹899 if billed monthly)", "3", "5,000"],
          ["Professional", "₹1,499 (₹1,799 monthly)", "5", "10,000"],
          ["Premium", "₹2,999 (₹3,599 monthly)", "10", "25,000"],
          ["Elite", "₹4,999 (₹5,999 monthly)", "15", "1,00,000"],
          ["Ultimate", "₹7,999 (₹9,599 monthly)", "25", "1,00,000"]
        ]
      },
      { type: "note", text: "Rates are from Zoho's official India pricing page as of August 2026, exclusive of 18% GST. Annual billing saves roughly 17% versus monthly. Zoho revises pricing periodically — verify current rates on Zoho's official site before you commit." },
      { type: "h2", text: "What each step up actually buys" },
      {
        type: "ul",
        items: [
          "Free → Standard: e-invoicing, bulk features, payment reminders, customer portal, transaction locking — the compliance basics every registered business ends up needing",
          "Standard → Professional: multi-currency transactions, projects and timesheets, price lists, sales/purchase approvals, custom roles and workflow automation",
          "Professional → Premium: payroll, fixed asset management, budgets and cashflow forecasting, vendor portal, custom modules and functions — the 'finance department in software' tier",
          "Premium → Elite: advanced inventory — multiple warehouses, batch and serial tracking, bin locations, shipping labels, and direct Shopify (up to 2 stores) and Amazon/Etsy connections",
          "Elite → Ultimate: advanced analytics with 50+ prebuilt visualisations, KPI tracking and 3 million records — essentially Zoho Analytics embedded in your accounting"
        ]
      },
      { type: "h2", text: "The limits that decide, beyond price" },
      { type: "p", text: "Most businesses outgrow a plan through limits, not features. The ones to check against your real volumes: annual invoice and bill counts (5,000 on Standard sounds generous until you invoice daily), included users (extra seats cost ₹150 per user per month on annual billing), and receipt autoscans (200 per month on Standard and Professional, 1,000 from Premium). Payroll on Premium and above covers a bundled employee count, with additional employees at around ₹60 per employee per month. If any one of these is chronically over the line, the next tier is usually cheaper than stacking add-ons." },
      { type: "h2", text: "Who each plan fits" },
      {
        type: "ul",
        items: [
          "Free — solopreneurs and very early businesses under the ₹25 lakh turnover threshold who still want GST filing and clean books",
          "Standard — typical GST-registered small businesses with a founder plus an accountant doing invoicing, expenses and filing",
          "Professional — services firms billing in multiple currencies or running project-based work with approvals",
          "Premium — SMBs consolidating payroll, budgeting and fixed assets into one system",
          "Elite — product and trading businesses that need real inventory control with online sales channels",
          "Ultimate — established companies that want management reporting and BI without exporting to spreadsheets"
        ]
      },
      { type: "h2", text: "Elite's inventory vs a separate Zoho Inventory subscription" },
      { type: "p", text: "If stock management is the driver, you have two routes: Books Elite (accounting with advanced inventory built in) or a lower Books plan paired with a separate Zoho Inventory subscription. Elite keeps everything in one application and one bill, which suits businesses where accounting and stock are handled by the same small team. A separate Zoho Inventory makes sense when operations and finance are different teams, or when you need Inventory-specific capabilities and integrations at higher volumes. We help clients run this comparison against their order volumes before choosing — the answer flips depending on scale." },
      { type: "h2", text: "Budgeting realistically" },
      { type: "p", text: "For most SMBs the licence is the small line: a Professional plan is under ₹18,000 a year before GST. The real project cost is setup done properly — chart of accounts, GST configuration, opening balances, bank feeds, and migration from Tally or spreadsheets. Done once and done right, the system pays for itself in filing time alone. As a certified Zoho partner we scope that setup as a fixed, itemised engagement so the total cost is known before you start." }
    ],
    faqs: [
      {
        q: "Is Zoho Books really free, and for how long?",
        a: "The Free plan has no time limit — it remains free as long as your business revenue stays under ₹25 lakh for the financial year. It includes GST filing, invoicing (up to 1,000 a year), bank reconciliation and one user plus one accountant seat. Cross the threshold and you move to a paid plan."
      },
      {
        q: "Is Zoho Books priced per user or per organisation?",
        a: "Per organisation. Each plan bundles a user count — 3 on Standard, 5 on Professional, 10 on Premium, 15 on Elite, 25 on Ultimate — and additional users can be added for about ₹150 per user per month on annual billing. This makes it significantly cheaper than per-seat tools for teams."
      },
      {
        q: "Can I change plans later without losing data?",
        a: "Yes. Upgrades and downgrades keep your data intact, and billing adjusts pro-rata. The practical caution is downgrading below a limit you already exceed — for example more users or active features than the lower plan allows — which you'll need to trim first. Most businesses start on Standard or Professional and move up as volumes grow."
      }
    ],
    relatedApp: { label: "Zoho Books", href: "/zoho-books" }
  },
  {
    slug: "zoho-invoice-vs-zoho-books-which-one",
    title: "Zoho Invoice vs Zoho Books: Which One Does Your Business Actually Need?",
    metaTitle: "Zoho Invoice vs Zoho Books (2026) | Free Invoicing or Full Accounting?",
    description:
      "Zoho Invoice is free forever; Zoho Books is paid accounting. This guide explains what each one covers, the exact moments you outgrow Invoice, and how to move across without losing data.",
    keywords: [
      "Zoho Invoice vs Zoho Books",
      "is Zoho Invoice free",
      "Zoho Invoice limits",
      "Zoho Books free plan India",
      "invoicing vs accounting software"
    ],
    category: "Zoho Books",
    date: "2026-09-04",
    readMins: 7,
    excerpt:
      "One is free forever, the other is proper accounting. Here's how to tell which you need today, the specific triggers that mean you've outgrown Zoho Invoice, and what migration involves.",
    content: [
      { type: "p", text: "Zoho publishes two products that both create invoices, and the naming does not make the difference obvious. Zoho Invoice is a free-forever billing tool. Zoho Books is a full double-entry accounting system you pay for. Picking the wrong one costs you either money you didn't need to spend or a migration you didn't plan for. This guide draws the line clearly." },
      { type: "h2", text: "The one-sentence difference" },
      { type: "p", text: "Zoho Invoice answers 'what have I billed and who owes me?'. Zoho Books answers 'what is my financial position, and are my statutory filings correct?'. Invoicing is a slice of accounting, not a smaller version of it." },
      { type: "h2", text: "Feature comparison" },
      {
        type: "table",
        head: ["Capability", "Zoho Invoice", "Zoho Books"],
        rows: [
          ["Price", "Free, no time limit", "Free tier under ₹25 lakh turnover; paid plans from ≈ ₹899/month"],
          ["Sales invoices & payment reminders", "Yes", "Yes"],
          ["Estimates, time tracking, customer portal", "Yes", "Yes"],
          ["Expense recording", "Basic", "Full, with vendor bills and ageing"],
          ["Purchases, vendor bills, purchase orders", "No", "Yes"],
          ["Bank feeds and reconciliation", "No", "Yes"],
          ["Chart of accounts, journals, double-entry ledger", "No", "Yes"],
          ["P&L, balance sheet, cash flow statements", "No", "Yes"],
          ["GST returns and e-invoicing (India)", "Limited", "Yes"],
          ["Inventory / stock tracking", "No", "Yes, from higher plans"],
          ["Users", "2", "Bundled per plan, additional seats purchasable"]
        ]
      },
      { type: "note", text: "Figures are indicative for 2026 and exclude 18% GST. Zoho changes plan limits and pricing periodically — confirm the current numbers on Zoho's official site before deciding." },
      { type: "h2", text: "When Zoho Invoice is genuinely enough" },
      { type: "p", text: "It is a serious product, not a trial. Freelancers, consultants, small agencies and early-stage service businesses often run on it for years quite happily. Zoho Invoice fits if you bill clients for services, collect payments online, and hand a folder of documents to a chartered accountant who maintains your books elsewhere. If that describes you, paying for accounting software you don't operate yourself is spending for nothing." },
      { type: "h2", text: "The five triggers that mean you've outgrown it" },
      {
        type: "ul",
        items: [
          "You buy as well as sell — vendor bills and purchase orders need tracking, not just customer invoices",
          "You want your bank statement reconciled inside the software instead of in a spreadsheet",
          "Someone asks for a balance sheet or a real P&L, and you cannot produce one",
          "GST filing and e-invoicing have become monthly pain rather than a quarterly annoyance",
          "You hold stock, or a second user beyond the two-seat cap needs access"
        ]
      },
      { type: "p", text: "Hit two of these and the paid Books plan already costs less than the hours you're losing. The India-specific trigger is usually GST: once returns are being prepared by hand from exported data, Books pays for itself in filing time alone." },
      { type: "h2", text: "The free Zoho Books plan complicates the choice" },
      { type: "p", text: "Worth knowing before you settle on Invoice: Zoho Books has its own free plan for Indian businesses under ₹25 lakh annual turnover, covering one user plus an accountant seat and up to around 1,000 transactions a year — with GST filing and bank reconciliation included. For a small Indian business under that threshold, free Books is usually the better starting point than free Invoice, because you get accounting fundamentals at the same price and avoid a migration later. Zoho Invoice makes more sense for businesses outside India, for teams needing two operational users, or for pure billing use where accounts are handled entirely elsewhere." },
      { type: "h2", text: "What migration actually involves" },
      { type: "p", text: "Moving from Invoice to Books is well-trodden — Zoho provides a migration path, and customers, items, invoices and payment history carry across. The part that trips businesses up is not the data transfer but the accounting setup that follows: chart of accounts, opening balances as of your cutover date, GST configuration, tax rates and bank feeds. Get that wrong and you have clean-looking books that don't reconcile. We usually recommend cutting over at the start of a financial quarter or year, so opening balances are a clean line rather than a mid-period reconstruction." },
      { type: "h2", text: "Our recommendation" },
      { type: "p", text: "Start on Zoho Invoice if you only ever send invoices and someone else keeps your books. Start on Zoho Books — free tier if you qualify, Standard if you don't — the moment purchases, banking or GST filing are yours to manage. As a certified Zoho partner, the projects that go smoothest are the ones where the business moved early and deliberately rather than after a filing deadline forced it." }
    ],
    faqs: [
      {
        q: "Is Zoho Invoice really free forever, or is it a trial?",
        a: "It is genuinely free with no time limit, subject to plan caps — around two users and a few hundred invoices a year. Invoices carry Zoho branding unless you hold a paid Zoho subscription. Verify current limits on Zoho's official site, as they are periodically revised."
      },
      {
        q: "Can I use Zoho Invoice for GST invoicing in India?",
        a: "You can raise GST-compliant invoices, but Invoice does not file returns or handle e-invoicing end to end. If GST compliance is your responsibility rather than your accountant's, Zoho Books is the appropriate product."
      },
      {
        q: "Will I lose my invoice history if I move to Zoho Books?",
        a: "No. Customers, items, invoices and payments migrate across. The work sits in the accounting setup afterwards — chart of accounts, opening balances and tax configuration — which is why most businesses cut over at the start of a quarter or financial year."
      }
    ],
    relatedApp: { label: "Zoho Books", href: "/zoho-books" }
  },
  {
    slug: "zoho-creator-vs-crm-custom-modules",
    title: "Zoho Creator or a Custom Module in Zoho CRM? How to Decide",
    metaTitle: "Zoho Creator vs Zoho CRM Custom Modules (2026) | Which to Build",
    description:
      "You need something Zoho CRM doesn't do out of the box. Should it be a custom module inside CRM or a separate Zoho Creator app? A decision framework, with cost and limits.",
    keywords: [
      "Zoho Creator vs Zoho CRM custom module",
      "Zoho CRM custom module limits",
      "when to use Zoho Creator",
      "Zoho custom app development",
      "Zoho CRM customisation options"
    ],
    category: "Zoho Creator",
    date: "2026-09-07",
    readMins: 8,
    excerpt:
      "The same requirement can be built two ways in Zoho — as a custom module inside CRM, or as a standalone Creator app. Picking wrong costs you either flexibility or years of unnecessary complexity.",
    content: [
      { type: "p", text: "Every Zoho project reaches the same fork. Someone describes a process — site inspections, warranty claims, sample dispatch, dealer onboarding — that CRM does not handle natively, and there are two credible ways to build it. One is a custom module inside Zoho CRM. The other is a separate app in Zoho Creator. Both work. Choosing badly is expensive in opposite directions, so it's worth understanding what actually separates them." },
      { type: "h2", text: "The structural difference" },
      { type: "p", text: "A custom module is a new record type inside Zoho CRM. It inherits everything CRM already gives you: the same interface, the same users and licences, the same permission and sharing model, the same workflow engine, the same reports, and native relationships to Leads, Contacts, Accounts and Deals. You are extending a product." },
      { type: "p", text: "A Creator app is a separate application with its own forms, its own screens, its own logic in Deluge, and its own user access. It talks to CRM through integration rather than living inside it. You are building software — with far more freedom and correspondingly more responsibility." },
      {
        type: "table",
        head: ["Consideration", "Custom module in Zoho CRM", "Zoho Creator app"],
        rows: [
          ["Who uses it", "Existing CRM users, no new licence", "Anyone you give a Creator licence or portal access to"],
          ["Interface control", "CRM's layout — limited", "Fully designed screens, dashboards, portals"],
          ["Relationship to CRM data", "Native lookups and related lists", "Via integration or API sync"],
          ["Build effort", "Hours to days", "Weeks — roughly 1–2 for simple apps, 3–6 for multi-role or calculation-heavy ones"],
          ["Typical cost driver", "Configuration time", "Development time plus separate licences"],
          ["Best for", "Sales-adjacent records people manage alongside deals", "Operational processes with their own users, logic and screens"]
        ]
      },
      { type: "h2", text: "Choose a custom module when…" },
      {
        type: "ul",
        items: [
          "The people using it already have CRM licences and already live in CRM all day",
          "The records relate directly to a Lead, Contact, Account or Deal and you want them visible on that record",
          "Your reporting needs the new data alongside pipeline data in the same CRM reports",
          "The process is essentially data capture plus approvals, not calculation or complex screens",
          "You want it live this week rather than this quarter"
        ]
      },
      { type: "p", text: "Custom modules are also available further down the plan range than most people assume — they are no longer an Enterprise-only feature, though the number of modules you can create still varies significantly by edition, with lower tiers permitting roughly ten and higher tiers permitting substantially more. In practice the technical ceiling is rarely the constraint; a well-designed Zoho CRM implementation almost never needs more than a dozen custom modules, and needing far more is usually a sign the design has gone wrong. Confirm your edition's current limits in Zoho's documentation, as these have been revised more than once." },
      { type: "h2", text: "Choose Zoho Creator when…" },
      {
        type: "ul",
        items: [
          "The users are not CRM users — factory supervisors, field technicians, dealers, contractors, warehouse staff — and paying for CRM licences for them makes no sense",
          "You need a purpose-built interface: a mobile form with photo capture, a multi-step wizard, a role-specific dashboard, or an external portal",
          "The logic is genuinely computational — pricing engines, material calculations, scheduling, scoring models — rather than field updates",
          "The process has its own lifecycle that would clutter CRM if it lived there",
          "You need data from several systems in one place, not just CRM"
        ]
      },
      { type: "p", text: "Creator's licence cost is real and worth modelling: indicative 2026 India pricing runs around ₹720 per user per month for Standard, ₹1,800 for Professional and ₹2,220 for Enterprise, billed annually and before 18% GST — verify current rates on Zoho's official Creator pricing page. If you already hold Zoho One (roughly ₹1,500 per employee per month, annual, before GST), Creator is bundled and this calculation changes entirely." },
      { type: "h2", text: "Three real examples" },
      { type: "p", text: "A distributor wanted to track warranty claims raised against products sold. Every claim tied back to an Account and a Deal, the handlers were existing CRM users, and the process was capture plus approval. Custom module — built and live in three days." },
      { type: "p", text: "A manufacturer wanted plant supervisors to log daily production output against work orders, on a phone, on the shop floor, with photo evidence. None of the supervisors were CRM users and none should be. Creator app — three weeks, with a nightly summary pushed into CRM for the sales team's visibility." },
      { type: "p", text: "A services firm wanted a quotation tool with tiered material pricing, margin rules and PDF output. The users were CRM users, but the calculation logic was far beyond what layout rules could carry. Creator app for the calculator, writing the approved quote back into the CRM Deal — the hybrid answer, and often the right one." },
      { type: "h2", text: "The failure modes to avoid" },
      { type: "p", text: "Two mistakes recur. The first is forcing a genuine operational application into CRM as a chain of custom modules, then trying to bend CRM's interface into something it isn't. You end up with fifteen thinly-populated modules, an unusable navigation bar and users who avoid the system." },
      { type: "p", text: "The second is the opposite: building a Creator app for something that was always CRM data, then spending the next two years maintaining a sync between two copies of the same records. Every integration you build is a thing that can break at 2am. If the data belongs in CRM, keep it in CRM." },
      { type: "h2", text: "Our take" },
      { type: "p", text: "Start with the users, not the requirement. If the people who will use it already have CRM licences and the records relate to a customer, build a custom module — it is faster, cheaper and inherits everything. If the users sit outside CRM, or the screens and logic are the point, build in Creator and integrate deliberately. As a certified Zoho partner, the decision we most often help clients reverse is the sprawling custom-module build that should have been one small Creator app — and we would rather have that conversation before the build than after it." }
    ],
    faqs: [
      {
        q: "Do I need a Zoho Creator licence if I already pay for Zoho CRM?",
        a: "Yes — they are separate products with separate licences, unless you hold Zoho One, which bundles both. Custom modules, by contrast, are included in your existing Zoho CRM subscription and need no additional licence, which is a large part of why they are often the cheaper answer."
      },
      {
        q: "How many custom modules can I create in Zoho CRM?",
        a: "It depends on your edition. Custom modules are available across the plan range rather than being Enterprise-only, with lower tiers allowing roughly ten and higher tiers allowing considerably more. Most businesses never approach the limit — needing dozens is usually a design problem rather than a licensing one. Check Zoho's current documentation for your edition."
      },
      {
        q: "Can a Zoho Creator app read and write Zoho CRM data?",
        a: "Yes. Creator connects to Zoho CRM natively, so an app can pull customer records, write results back to Deals or custom modules, and trigger CRM workflows. Design the direction of truth deliberately — decide which system owns each field, so you are not maintaining two copies that drift apart."
      }
    ],
    relatedApp: { label: "Zoho Creator", href: "/zoho-creator" }
  },
  {
    slug: "zoho-books-vs-xero-comparison",
    title: "Zoho Books vs Xero: Which Accounting Platform Should You Commit To?",
    metaTitle: "Zoho Books vs Xero (2026) | Pricing, Features & Regional Fit Compared",
    description:
      "An honest 2026 comparison of Zoho Books and Xero — pricing across regions, user limits, GST and VAT handling, ecosystem depth, and which one suits your business and your accountant.",
    keywords: [
      "Zoho Books vs Xero",
      "Xero alternative",
      "Zoho Books pricing 2026",
      "Xero pricing 2026",
      "accounting software comparison"
    ],
    category: "Zoho Books",
    date: "2026-09-09",
    readMins: 8,
    excerpt:
      "Xero has the accountant network and the polish. Zoho Books has the pricing model and the suite behind it. The decision usually comes down to where you operate and how many people need to log in.",
    content: [
      { type: "p", text: "Xero and Zoho Books are both mature, cloud-native accounting platforms, and either will keep a small or mid-sized business compliant. Comparing them feature-by-feature produces a near-tie and tells you very little. The two questions that actually decide it are where you operate and how many people need access — because that is where the two products diverge sharply." },
      { type: "h2", text: "The pricing models are built on different assumptions" },
      { type: "p", text: "Xero prices per organisation with unlimited users, but tiers by transaction volume and feature depth. Zoho Books prices per organisation too, but bundles a fixed number of users into each plan and charges for extras beyond it. That single difference flips the answer depending on your team shape." },
      {
        type: "table",
        head: ["", "Zoho Books", "Xero"],
        rows: [
          ["Entry paid plan", "≈ $20/mo (Standard) · ≈ ₹899/mo in India", "≈ £16/mo (Ignite, UK) · ≈ A$37/mo (AU)"],
          ["Users included", "3 on Standard, 5 on Professional, 10 on Premium", "Unlimited on every plan"],
          ["Extra users", "≈ $2.50–3 per user/month (₹150–180 in India)", "Not applicable"],
          ["Free tier", "Yes, for businesses under a revenue threshold", "No"],
          ["India GST", "Native — GSTR-1, GSTR-3B, e-invoicing, e-way bills", "Workable but not built for it; no place-of-supply field"],
          ["UK/AU/NZ", "Supported, smaller accountant network", "Deeply embedded; MTD and STP mature"],
          ["Suite integration", "Native across CRM, Inventory, Projects, Payroll", "Large third-party app marketplace"]
        ]
      },
      { type: "note", text: "Figures are indicative for 2026 and exclude GST or VAT; both vendors have adjusted pricing during 2026 and Xero has run staged regional increases. Confirm current rates on Zoho's and Xero's official pricing pages before budgeting." },
      { type: "p", text: "Read that table with your own headcount in mind. A ten-person business where six people raise bills or approve expenses will pay noticeably more on Zoho Books than the headline suggests, and Xero's unlimited-user model starts looking generous. A three-person consultancy with one bookkeeper will find Zoho Books materially cheaper and never touch the user cap." },
      { type: "h2", text: "Where you operate matters more than the feature list" },
      { type: "p", text: "For Indian businesses this is close to decisive. Zoho Books handles GST as a first-class concern — return-ready GSTR-1 and GSTR-3B, e-invoicing with IRN generation, e-way bills, and place-of-supply logic baked into the transaction model. Xero can be made to work in India and plenty of accountants do, but it was not designed around Indian compliance: bank feeds generally require manual statement imports, there is no native place-of-supply field, and support sits in a different timezone. That is a lot of friction to absorb for a product that costs more." },
      { type: "p", text: "Invert it for the UK, Australia and New Zealand. Xero is the incumbent there, Making Tax Digital and Single Touch Payroll are long-settled, and — the part people underestimate — your accountant almost certainly already works in it daily. An accountant fluent in your software is worth real money at year-end. Zoho Books is perfectly capable in these markets, but you may be the one teaching your accountant the system." },
      { type: "h2", text: "The ecosystem question" },
      { type: "p", text: "Xero's answer to anything beyond core accounting is its app marketplace — thousands of integrations, mostly good, each with its own subscription, its own support desk and its own failure mode. Zoho's answer is that inventory, CRM, projects, expenses and payroll are Zoho products that share a data model, so a sales order becoming an invoice involves no connector at all." },
      { type: "p", text: "Neither approach is inherently better. If you already run a stack you like and just need books that connect to it, Xero's marketplace is the stronger play. If your accounting is one part of a business you would rather run on a single suite — and especially if you already use Zoho CRM or Zoho Inventory — the native integration removes an entire category of maintenance work." },
      { type: "h2", text: "Where each one frustrates people" },
      {
        type: "ul",
        items: [
          "Zoho Books: the user cap surprises teams who assumed unlimited access; the interface is denser than Xero's; some accountants outside India need convincing",
          "Zoho Books: capable but plain reporting — companies wanting deep analysis usually push data into Zoho Analytics",
          "Xero: no free tier, and the entry plan's limits are tighter than they first appear; repeated price rises have frustrated long-term users",
          "Xero: multi-entity means multiple subscriptions, which gets expensive quickly for group structures",
          "Xero in India: reconciliation is more manual, and GST compliance leans on the accountant rather than the software"
        ]
      },
      { type: "h2", text: "Our take" },
      { type: "p", text: "If you are an Indian business, Zoho Books is the straightforward answer and the compliance argument alone settles it. If you operate primarily in the UK, Australia or New Zealand and your accountant lives in Xero, the switching cost usually outweighs the licence saving — stay. The genuinely close call is a growing business already running Zoho CRM or Zoho Inventory in a Xero market, and there the deciding question is how many people need to log in. As a certified Zoho partner, we would rather model that user count with you honestly than sell you a migration you did not need." }
    ],
    faqs: [
      {
        q: "Is Zoho Books cheaper than Xero?",
        a: "Usually yes at the entry level, and Zoho Books also offers a free tier for businesses under a revenue threshold, which Xero does not. The advantage narrows as you add users, because Xero includes unlimited users on every plan while Zoho Books bundles a set number and charges for extras. Model your actual user count before comparing headline prices."
      },
      {
        q: "Can Xero handle Indian GST filing?",
        a: "It can record GST and produce figures, but it was not built around Indian compliance — there is no place-of-supply field, e-invoicing and e-way bills are not native, and Indian bank feeds typically need manual statement imports. Most Indian businesses find Zoho Books materially less work for the same outcome."
      },
      {
        q: "Can I migrate from Xero to Zoho Books without losing history?",
        a: "Yes. Contacts, chart of accounts, items and open transactions migrate through import templates, and most businesses bring across opening balances plus a period of transaction history rather than everything. Switching at the start of a financial year makes reconciliation far simpler, and keeping the old subscription read-only for a couple of months is cheap insurance."
      }
    ],
    relatedApp: { label: "Zoho Books Implementation", href: "/zoho-books" }
  },
  {
    slug: "zoho-billing-vs-zoho-books-recurring-revenue",
    title: "Zoho Billing vs Zoho Books: Who Actually Needs a Separate Billing App?",
    metaTitle: "Zoho Billing vs Zoho Books (2026) | Recurring Revenue Comparison",
    description:
      "Zoho Books already does recurring invoices, so when do you need Zoho Billing? A practical look at where recurring invoicing stops working and dedicated subscription billing starts paying for itself.",
    keywords: [
      "Zoho Billing vs Zoho Books",
      "Zoho Billing pricing",
      "Zoho Books recurring invoices",
      "Zoho subscription billing",
      "Zoho Billing 2026"
    ],
    category: "Zoho Books",
    date: "2026-09-11",
    readMins: 8,
    excerpt:
      "Zoho Books can raise an invoice every month automatically. That is not the same thing as running a subscription business — and knowing the difference saves a lot of money in both directions.",
    content: [
      { type: "p", text: "If you already run Zoho Books, the sales pitch for Zoho Billing can be confusing. Books raises recurring invoices. It sends payment reminders. It handles multi-currency. So what exactly is the separate product for? The honest answer: for most businesses with a handful of retainer clients, nothing — and paying for Billing would be waste. For businesses whose revenue is genuinely subscription-shaped, Books will hold together for a while and then start failing in ways that are expensive to unpick." },
      { type: "h2", text: "What Zoho Books already does" },
      { type: "p", text: "Recurring invoicing in Zoho Books is more capable than people assume. You set a profile against a customer, pick a frequency, and Books generates and optionally emails the invoice on schedule. Auto-charge works against saved cards or mandates where your payment gateway supports it. Reminders chase overdue invoices. Reports tell you what's outstanding." },
      { type: "p", text: "For an agency billing 30 clients a fixed monthly retainer, or a services firm on annual maintenance contracts, that is the entire requirement. Adding Zoho Billing on top would add a second system, a sync to maintain, and a bill to pay, for capability you would not use." },
      { type: "h2", text: "Where recurring invoicing runs out of road" },
      { type: "p", text: "The failure points are consistent, and they all come from the same root cause: a recurring invoice is a scheduled document, whereas a subscription is a stateful relationship with a plan, a lifecycle and a billing history. Books models the first, Billing models the second." },
      {
        type: "table",
        head: ["Requirement", "Zoho Books recurring invoices", "Zoho Billing"],
        rows: [
          ["Fixed amount on a schedule", "Handles it well", "Handles it well"],
          ["Mid-cycle upgrades and downgrades with proration", "Manual credit notes and adjustments", "Calculated automatically"],
          ["Usage-based or metered charges", "Not modelled — you compute and enter the amount", "Native usage records rolled into the invoice"],
          ["Failed payment retries and dunning sequences", "Reminders only; no retry ladder", "Configurable retry schedule with automated cancellation"],
          ["Self-serve plan changes, pauses and cancellations", "Not available", "Customer portal handles it"],
          ["MRR, churn and subscription cohort reporting", "Not available", "Built in"],
          ["Free trials and coupon logic", "Handled manually", "Part of the plan definition"]
        ]
      },
      { type: "note", text: "Dunning is usually the tipping point. If nobody on your team can say what happens on day three after a card declines, you have a revenue leak that recurring invoicing will not close." },
      { type: "h2", text: "What Zoho Billing costs" },
      { type: "p", text: "Billing is priced per organisation rather than per user, which is unusual within the Zoho finance range and matters if you have a small finance team. Published international pricing in 2026 runs roughly $25 per organisation per month on the Standard tier billed annually, and around $59 on Premium, with a free tier for very low customer counts and an enterprise option above that. Standard covers core recurring billing; subscription-specific machinery like hosted payment pages, usage-based pricing and dunning management sits on the higher tier." },
      { type: "note", text: "Zoho revises pricing regularly and Indian rupee pricing differs from the international list. Verify current pricing on Zoho's official site — and check tier-by-tier which features you need, because the feature you're buying Billing for may sit above the entry plan." },
      { type: "p", text: "The comparison people forget to make: Billing is billed per organisation, so if the alternative is two finance staff spending six hours a month on manual proration and chasing declined cards, the subscription usually pays for itself on labour alone." },
      { type: "h2", text: "How the two work together" },
      { type: "p", text: "This is not an either/or decision in practice. Zoho Billing integrates with Zoho Books, so Billing owns the subscription lifecycle and pushes invoices, payments and credit notes into Books, which stays your accounting system of record for GST, reconciliation and financial statements." },
      {
        type: "ul",
        items: [
          "Billing handles plans, trials, proration, usage, retries and the customer portal",
          "Books handles the ledger, tax treatment, bank reconciliation and statutory reporting",
          "Your chart of accounts and tax rates need to be mapped consistently across both before go-live",
          "Revenue recognition on annual plans deserves a decision upfront rather than a cleanup at year end"
        ]
      },
      { type: "h2", text: "A decision test that takes thirty seconds" },
      { type: "p", text: "Ask three questions. Do customers change plans mid-cycle? Does any part of the bill vary with usage? Does a declined card need an automated retry sequence rather than a person noticing? One yes makes Billing worth costing. Two or three and you are already paying for it in manual work — you just aren't seeing the line item." },
      { type: "p", text: "If all three are no, stay on Books recurring invoices. As a certified Zoho partner we've seen more money wasted on subscription tooling bought too early than on Books being kept too long — but we've also seen the cleanup from a year of manual proration, and that one is genuinely painful." }
    ],
    faqs: [
      {
        q: "Is Zoho Billing the same as the old Zoho Subscriptions?",
        a: "Yes. Zoho Subscriptions was renamed Zoho Billing and expanded to cover one-time billing, quotes and more complex pricing models alongside the original subscription management. Existing Subscriptions customers were moved onto the new product, so older documentation referring to Zoho Subscriptions generally still applies."
      },
      {
        q: "Do I need Zoho Books if I buy Zoho Billing?",
        a: "For anything beyond very simple books, yes. Billing manages the subscription lifecycle and generates invoices; Books is where accounting, GST compliance, bank reconciliation and financial reporting live. The two integrate, with Billing pushing transactions into Books as the system of record."
      },
      {
        q: "Can I migrate existing recurring invoices from Zoho Books into Zoho Billing?",
        a: "Existing customers, items and open balances can be brought across, but recurring invoice profiles have to be rebuilt as subscription plans because the underlying data models differ. Plan the cutover at a month boundary, run both in parallel for one cycle, and reconcile before switching off the Books profiles."
      }
    ],
    relatedApp: { label: "Zoho Books Implementation", href: "/zoho-books" }
  },
  {
    slug: "zoho-crm-distributors-wholesale-setup",
    title: "Zoho CRM for Distributors and Wholesalers: How to Set It Up Properly",
    metaTitle: "Zoho CRM for Distributors & Wholesale Businesses | Setup Guide 2026",
    description:
      "Distribution breaks most standard CRM setups. How to configure Zoho CRM for wholesale — dealer accounts, price books, repeat orders and live stock visibility from Zoho Inventory.",
    keywords: [
      "Zoho CRM for distributors",
      "Zoho CRM wholesale distribution",
      "Zoho CRM price books",
      "Zoho CRM Inventory integration",
      "distribution CRM setup India"
    ],
    category: "Zoho CRM",
    date: "2026-09-14",
    readMins: 8,
    excerpt:
      "A distributor's CRM has to handle repeat orders, tiered pricing and live stock — none of which the default sales pipeline is built for. Here's how to configure it.",
    content: [
      { type: "p", text: "Standard CRM advice assumes you are chasing new logos through a pipeline of a few stages, closing a deal, and moving on. Distribution does not work like that. Your customers are dealers and retailers who buy from you every month, at prices that differ by account, for stock that may or may not be sitting in the right warehouse. Set Zoho CRM up the default way and within a quarter you have a Deals module full of ₹40,000 repeat orders that nobody is forecasting from and nobody trusts." },
      { type: "h2", text: "The structural decision: deals or sales orders?" },
      { type: "p", text: "This is the fork in the road and it is worth thinking about before you touch a setting. Distributors have two different things happening at once, and they belong in different places." },
      {
        type: "ul",
        items: [
          "Winning the account — getting a new dealer signed, agreeing terms and credit, opening a territory. This is a genuine sales cycle and belongs in Deals.",
          "Servicing the account — the monthly reorder, the top-up, the seasonal push. This is transactional and belongs in Sales Orders, not in your pipeline."
        ]
      },
      { type: "p", text: "Keeping reorders out of Deals is what makes your pipeline mean something again. Your forecast should answer 'how much new business are we winning', while your order volume answers 'how is the base performing'. Conflate them and neither number is usable." },
      { type: "h2", text: "Getting the account structure right" },
      { type: "p", text: "Most distributors need more hierarchy than a flat Accounts list gives them. A retail chain with twelve stores is one commercial relationship with twelve delivery points; a dealer operating under a regional distributor is a customer of a customer. Zoho CRM supports parent-child account relationships, and using them properly means you can roll revenue up to the group while still tracking which individual store is ordering." },
      { type: "p", text: "Territory management is the other piece worth enabling early if you have field sales. It lets ownership follow geography rather than being hard-coded per record, which matters when a rep leaves and you would otherwise be reassigning four hundred accounts by hand." },
      { type: "h2", text: "Price books, and why they are not optional" },
      { type: "p", text: "Tiered pricing is the defining feature of wholesale, and it is also where hand-managed CRMs fall apart. Price Books in Zoho CRM let you attach a specific price list to an account, so when a rep raises a quote the right numbers appear without anyone remembering that this particular dealer is on distributor pricing minus a volume rebate." },
      {
        type: "table",
        head: ["Customer type", "Typical setup", "Why"],
        rows: [
          ["Distributor / Tier 1", "Dedicated price book, largest discount", "Volume commitment, buys in full cases or pallets"],
          ["Retailer / Tier 2", "Standard trade price book", "Moderate volume, standard terms"],
          ["Key account", "Negotiated price book per contract", "Bespoke terms, needs an audit trail"],
          ["Direct / one-off", "List price, no book", "Rare, should not distort trade pricing"]
        ]
      },
      { type: "note", text: "The inventory modules — Products, Price Books, Quotes, Sales Orders, Invoices and Vendors — and the Zoho Inventory integration generally require Professional edition or above. Confirm current edition requirements and pricing on Zoho's official site before you plan around them." },
      { type: "h2", text: "Connecting stock so reps stop overselling" },
      { type: "p", text: "The single highest-value integration for a distributor is Zoho Inventory into CRM. Once it is connected, a rep looking at an account can see what is actually available before promising a delivery date, and stock commits when an order is confirmed rather than when someone remembers to tell the warehouse." },
      { type: "p", text: "Two things to decide during setup. First, whether CRM or Inventory is the master for the item catalogue — it should be Inventory, and items should flow one way, because two editable catalogues will diverge within weeks. Second, what your reps should see: available-to-promise is far more useful than raw stock on hand, because it accounts for what is already committed to other orders." },
      { type: "h2", text: "Automation that actually earns its keep" },
      { type: "p", text: "Distribution has a small number of automations that pay for themselves quickly, and a lot that look impressive and get switched off. The ones worth building first:" },
      {
        type: "ul",
        items: [
          "Reorder prompts — flag accounts whose ordering interval has lapsed, so a quiet dealer surfaces before they have quietly moved to a competitor",
          "Credit and approval gates — block or route an order for approval when an account is over its credit limit or has an overdue invoice",
          "Order confirmations — automatic acknowledgement to the dealer with expected dispatch, which removes a surprising volume of phone calls",
          "Stock-out alerts — notify the reps who have open quotes containing an item that has just gone short, before the customer finds out"
        ]
      },
      { type: "p", text: "Resist the urge to automate price approvals on day one. Discount approval chains are the workflows most likely to be badly specified early, and a rule that blocks legitimate orders will get worked around rather than fixed." },
      { type: "h2", text: "A sensible rollout order" },
      { type: "p", text: "Start with the account structure and a clean product catalogue — everything downstream depends on both and neither is interesting enough to enjoy fixing later. Then price books, then the Inventory connection, then automation. Reporting comes last, because you cannot build a meaningful dealer performance report until orders have been flowing through the right objects for a month or two." },
      { type: "p", text: "As a certified Zoho partner we implement this stack for distribution businesses across India and the Gulf, and the pattern is consistent: the technical work is straightforward, the modelling decisions are where projects are won or lost. If you want a second opinion on how to structure yours before you start loading data, that is a conversation worth having early." }
    ],
    faqs: [
      {
        q: "Do I need Zoho Inventory, or are the CRM inventory modules enough?",
        a: "CRM's built-in modules handle the commercial documents — quotes, sales orders, invoices — but they do not manage physical stock across warehouses, batches, or shipments. If you hold inventory in more than one location or need real stock accounting, you want Zoho Inventory as the system of record with CRM integrated to it, not CRM alone."
      },
      {
        q: "How should we handle dealers who order by phone or WhatsApp rather than through a portal?",
        a: "Keep the order in CRM regardless of how it arrives — a rep raising the sales order takes under a minute and preserves the data. Portals suit dealers who order frequently and predictably; for everyone else, chasing portal adoption usually costs more than it saves. Many distributors run both and let volume decide who moves."
      },
      {
        q: "Can Zoho CRM handle schemes, rebates and volume discounts?",
        a: "Price books cover tiered pricing well. Retrospective schemes — quarterly volume rebates, target-linked incentives — are not native and are usually built as a custom module plus scheduled functions, or handled in Zoho Analytics against order data. Scope this explicitly, because it is the most commonly underestimated piece of a distribution implementation."
      }
    ],
    relatedApp: { label: "Zoho CRM Implementation", href: "/zoho-crm" }
  },
  {
    slug: "zoho-inventory-batch-serial-number-tracking",
    title: "Batch and Serial Number Tracking in Zoho Inventory: What to Turn On, and When",
    metaTitle: "Zoho Inventory Batch & Serial Number Tracking Setup (2026)",
    description:
      "How batch and serial tracking work in Zoho Inventory, which plan you need, why the choice is permanent per item, and how to set it up for expiry, warranty and recall traceability.",
    keywords: [
      "Zoho Inventory batch tracking",
      "Zoho Inventory serial number tracking",
      "batch expiry tracking software",
      "Zoho Inventory advanced inventory tracking",
      "product recall traceability India"
    ],
    category: "Zoho Inventory",
    date: "2026-09-16",
    readMins: 8,
    excerpt:
      "Batch and serial tracking are the two settings people enable last and regret configuring in a hurry. The decision is per item, it is effectively one-way, and it changes how every transaction is entered.",
    content: [
      { type: "p", text: "There is a moment in most inventory implementations where someone asks whether the system can tell them which customers received a specific production lot. If you sell food, pharmaceuticals, cosmetics, chemicals, electronics or anything under warranty, that question is not hypothetical — it arrives with a supplier complaint or a regulator. Zoho Inventory answers it through advanced inventory tracking: batch numbers or serial numbers. Both work well. Both are far easier to set up correctly at the start than to retrofit." },
      { type: "h2", text: "Batch versus serial: pick by how the goods move" },
      { type: "p", text: "The distinction is about granularity, not industry." },
      {
        type: "table",
        head: ["", "Batch tracking", "Serial number tracking"],
        rows: [
          ["Tracks", "A group of units produced or received together", "Every individual unit"],
          ["Typical use", "Food, pharma, chemicals, cosmetics, textiles", "Electronics, machinery, IT hardware, warranty goods"],
          ["Key fields", "Batch number, manufactured date, expiry date", "One unique number per unit"],
          ["Picking logic", "Oldest-expiring batch surfaces first", "Operator selects the exact unit"],
          ["Data entry load", "One entry per batch received", "One entry per unit — heavy at volume"]
        ]
      },
      { type: "p", text: "The rule of thumb: if a customer complaint about one unit would require you to identify every other unit made at the same time, you want batch tracking. If the individual unit has a warranty, a service history or a registration attached to it, you want serial tracking." },
      { type: "note", text: "An item in Zoho Inventory can be batch tracked or serial tracked, but not both. Choose deliberately — switching an item's tracking type after it has transaction history is disruptive and usually means creating a fresh item and closing out the old one." },
      { type: "h2", text: "Which plan you need" },
      { type: "p", text: "Advanced inventory tracking is not available on the entry tiers. In Zoho Inventory it sits on the Premium plan and above, which as of 2026 is around ₹4,999 per organisation per month in India before GST — a per-organisation charge, not per user, which is why it is often cheaper than businesses assume once they compare it to a per-seat ERP module." },
      { type: "note", text: "Plan names, prices and the exact tier that unlocks advanced tracking change periodically, and equivalent functionality is also packaged differently inside Zoho Books. Confirm current pricing and plan inclusions on Zoho's official pricing page before committing." },
      { type: "h2", text: "Setting it up without creating a mess" },
      {
        type: "ul",
        items: [
          "Enable advanced inventory tracking at the organisation level first, then enable it item by item — it is not a blanket switch",
          "Do it for items with zero stock on hand where possible; opening balances for tracked items need batch or serial detail, and reconstructing that from memory is painful",
          "Agree a batch numbering convention before anyone creates the first one. Supplier lot number, or your own date-based scheme, but pick one and document it",
          "Record manufactured and expiry dates at the point of receipt, not later. A batch without an expiry date defeats the purpose",
          "Train the warehouse on the new transaction flow — receipts, invoices and adjustments all now demand batch or serial selection before they will save",
          "Decide who is allowed to make inventory adjustments on tracked items, because an adjustment that skips batch detail breaks the audit trail"
        ]
      },
      { type: "h2", text: "What changes day to day" },
      { type: "p", text: "Every stock-touching transaction gains a step. When raising an invoice for a batch-tracked item, the operator picks which batch is going out; Zoho sorts the available batches with the first-expiring one at the top, which nudges the team toward FEFO without you having to enforce it manually. Purchase receipts require batch or serial entry before they post. Inventory adjustments have their own tracked-item flow so that write-offs stay attributable to a specific lot." },
      { type: "p", text: "This is the part teams underestimate. Tracking adds perhaps fifteen seconds per line item, which sounds trivial until you are picking a hundred orders before the courier cut-off. Plan for it: barcode scanning on receipt and dispatch turns those fifteen seconds into two, and is worth setting up at the same time rather than as a later project." },
      { type: "h2", text: "The payoff" },
      { type: "p", text: "Traceability is the obvious one — you can work forward from a batch to every customer who received it, or backward from a complaint to the lot and the supplier. That turns a recall from a week of spreadsheet archaeology into a report. Expiry visibility is the quieter win: knowing which stock expires in sixty days lets you discount it deliberately instead of writing it off. And for warranty businesses, serial history means a service request resolves in one call instead of three." },
      { type: "p", text: "Composite items and item groups can be batch tracked too, which matters if you assemble kits or bundles and need the finished goods to carry their own lot identity separate from the components." },
      { type: "h2", text: "Before you switch it on" },
      { type: "p", text: "Map which SKUs genuinely need tracking. Enabling it across an entire catalogue because it sounds thorough creates data-entry burden on items nobody will ever trace. Most distributors end up tracking somewhere between 10% and 40% of their catalogue. As a certified Zoho partner we usually run this as a short scoping exercise — item classification, numbering convention, opening balances, scanning hardware — before anyone touches a setting, because the cost of getting it wrong is measured in reconciliations, not in licence fees." }
    ],
    faqs: [
      {
        q: "Can I enable batch tracking on items that already have stock and history?",
        a: "Technically yes, but it is the hardest path. Existing quantity has to be assigned to batches, and past transactions will not retroactively carry batch detail, so your traceability starts from the switchover date. Where possible, enable it on new items, or wait for a stock count so opening balances can be entered accurately."
      },
      {
        q: "Does Zoho Inventory enforce FEFO or FIFO automatically?",
        a: "It assists rather than enforces. When selecting batches during a sale, available batches are presented ordered by earliest expiry, so the correct choice is the default one in front of the operator. It will not block someone from picking a later batch, so if strict rotation matters you need a process rule and periodic review, not just the software."
      },
      {
        q: "What if I need both batch and serial numbers on the same product?",
        a: "Zoho Inventory does not support both on a single item, so you choose the level that carries your legal or commercial obligation — usually serial where there is a warranty, batch where there is an expiry. If you genuinely need dual identity, that is normally handled with a custom field for the secondary number or by extending the process in Zoho Creator, which is worth scoping properly."
      }
    ],
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-fsm-field-service-pricing-setup",
    title: "Zoho FSM: What It Costs, What It Replaces, and How the Job Flow Works",
    metaTitle: "Zoho FSM Pricing & Setup Guide (2026) | Field Service Management",
    description:
      "A practical look at Zoho FSM in 2026 — appointment and per-user pricing, how work orders flow into Books and Inventory, and when a service team genuinely needs it.",
    keywords: [
      "Zoho FSM pricing",
      "Zoho field service management",
      "Zoho FSM setup",
      "work order management Zoho",
      "Zoho FSM vs Zoho CRM"
    ],
    category: "Business Process Automation",
    date: "2026-09-18",
    readMins: 8,
    excerpt:
      "If your engineers are running on WhatsApp groups and a shared spreadsheet, FSM is the app that closes the gap between a signed job and a raised invoice. Here is what it costs and where it fits.",
    content: [
      { type: "p", text: "Field service is the part of the business that most often falls outside the system. The deal closes in CRM, the invoice eventually appears in Books, and everything in between — scheduling the engineer, telling them what parts to carry, recording what they actually did on site — happens in WhatsApp groups and a shared sheet. Zoho FSM exists to fill that middle, and whether it is worth buying depends almost entirely on how expensive that gap has become for you." },
      { type: "h2", text: "What FSM actually does" },
      { type: "p", text: "At its core it manages the job lifecycle: a request comes in, becomes an estimate or a work order, gets broken into one or more service appointments, is dispatched to a technician, and comes back with notes, parts used and time spent — which then becomes an invoice. Around that spine sit dispatch and scheduling views, technician and crew management, a mobile app the field team actually uses, customisable service forms, asset and service history, and parts consumption against stock." },
      { type: "p", text: "The mobile app matters more than the feature list suggests. If your engineers will not use it — because the site has no signal, or because the form takes eleven taps — the whole system degrades back into phone calls. Test that on a real job before rolling anything out." },
      { type: "h2", text: "Pricing in 2026" },
      { type: "p", text: "Zoho FSM has an unusual structure: a free entry point metered on appointments rather than users, then per-user paid tiers." },
      {
        type: "table",
        head: ["Tier", "Indicative 2026 price", "Roughly suits"],
        rows: [
          ["Free", "₹0 — around 30 appointments per month", "Testing the flow, or a very low-volume service arm"],
          ["Standard", "About $25 per user/month, billed annually", "Established service teams needing trip management, multi-currency and reporting"],
          ["Professional", "About $35 per user/month, billed annually", "Complex work — multi-day appointments, asset maintenance, custom dashboards"]
        ]
      },
      { type: "note", text: "Prices are indicative for 2026 and converted from Zoho's published rates; India pricing, user caps and edition contents change periodically, and 18% GST applies to Indian invoices. Verify current pricing on Zoho's official FSM pricing page before budgeting." },
      { type: "p", text: "The appointment-metered free tier is genuinely useful for a pilot, which is rarer than it sounds. Thirty appointments is enough to run one crew for a couple of weeks and find out whether your engineers will fill in the forms. Do that before you count seats." },
      { type: "h2", text: "How it connects to the rest of Zoho" },
      { type: "p", text: "FSM is not designed to stand alone, and buying it in isolation wastes most of its value. The connections that carry real weight:" },
      {
        type: "ul",
        items: [
          "Zoho CRM — the handover point from sales to service, so a won deal becomes a scheduled job rather than an email to the operations manager",
          "Zoho Books and Zoho Inventory — a work order can automatically raise a sales order, and parts consumed on site draw down against stock rather than being reconciled later",
          "Zoho Inventory locations — van and warehouse stock can be tracked separately, so you can see what is actually on a truck before dispatching a job that needs it",
          "Zoho Desk — for teams where service requests arrive as support tickets before they become site visits",
          "WhatsApp and Zoho Flow — customer notifications and wider orchestration; Zapier covers non-Zoho systems"
        ]
      },
      { type: "p", text: "The Books and Inventory link is where the money is. Un-invoiced site work and unrecorded parts consumption are the two leaks that quietly cost service businesses the most, and they are both reconciliation problems rather than effort problems. Closing the loop automatically usually pays for the licences before anything else does." },
      { type: "h2", text: "Do you need FSM, or just better CRM configuration?" },
      { type: "p", text: "Not every service team needs a separate app. A reasonable rule: if your jobs are one-visit, low-parts and easily handled by a custom module and a calendar, extending Zoho CRM is cheaper and simpler. Move to FSM when several of these are true:" },
      {
        type: "ul",
        items: [
          "Jobs routinely need more than one appointment, or span multiple days",
          "Engineers consume stock on site and someone is reconciling it manually afterwards",
          "You schedule by geography or skill and dispatch decisions are genuinely non-trivial",
          "You maintain customer assets over time and need history per asset, not per customer",
          "Invoicing lags the work by days because nobody knows what was done until the paperwork arrives"
        ]
      },
      { type: "h2", text: "A sensible rollout order" },
      { type: "p", text: "The implementations that go badly are the ones that start with dispatch optimisation. Start at the boring end instead: get your service catalogue, parts list and customer assets clean; define one work order type end to end; run it live with one crew on the free tier; then add the Books and Inventory automation once the field data is trustworthy. Scheduling logic comes last, because it is only as good as the job durations your team has actually been recording." },
      { type: "p", text: "As a certified Zoho partner we scope FSM alongside whatever is already running — usually CRM and Books — and the integration design is where most of the work sits. If you want the flow mapped against your own job types before you commit to seats, a short discovery call is normally enough to produce a realistic plan." }
    ],
    faqs: [
      {
        q: "Is Zoho FSM part of Zoho One?",
        a: "FSM has historically been licensed separately rather than being a standard inclusion in the Zoho One bundle, and Zoho has changed bundle contents before. Confirm the current position on Zoho's official site before assuming your Zoho One subscription covers it — this is a common budgeting surprise."
      },
      {
        q: "Can we use Zoho FSM without Zoho Books?",
        a: "You can, but you lose most of the reason to buy it. The strongest argument for FSM is that work performed on site turns into a sales order and an invoice without manual re-entry, and that parts used draw down against real stock. Without Books or Inventory behind it, FSM is essentially a scheduling and job-tracking tool."
      },
      {
        q: "How long does a Zoho FSM implementation take?",
        a: "A single-crew rollout with one work order type and basic Books integration is typically a few weeks. Multi-crew deployments with asset maintenance histories, van stock tracking and territory-based dispatch take longer, mostly because cleaning the asset and parts data takes longer than configuring the app."
      }
    ],
    relatedApp: { label: "Business Process Automation", href: "/business-process-automation" }
  },
  {
    slug: "zoho-books-multi-branch-accounting-india",
    title: "Zoho Books Multi-Branch Accounting in India: Branches or Separate Organisations?",
    metaTitle: "Zoho Books Branches vs Separate Organisations (2026) | India Guide",
    description:
      "Multiple locations or multiple GSTINs? Zoho Books branches keep them under one subscription. Multiple PANs need separate organisations. How to tell which you need, and what each costs.",
    keywords: [
      "Zoho Books branches",
      "Zoho Books multiple GSTIN",
      "multi branch accounting software India",
      "Zoho Books multiple organisations",
      "Zoho Books Premium plan branches"
    ],
    category: "Zoho Books",
    date: "2026-09-21",
    readMins: 9,
    excerpt:
      "Getting this wrong is expensive in both directions — either you pay for subscriptions you did not need, or you spend a year untangling two legal entities that were never meant to share a ledger.",
    content: [
      { type: "p", text: "A business opens a second location and someone asks the obvious question: do we set this up as a branch, or as a whole new Zoho Books organisation? It sounds like a preference. It is not. The answer follows from company law and your GST registrations, and choosing the wrong structure is genuinely painful to unwind six months later — migrating transactions between organisations is a manual job, and your audit trail does not come with you cleanly." },
      { type: "p", text: "Here is the rule, and then the detail behind it." },
      { type: "h2", text: "The deciding question is PAN, not geography" },
      { type: "p", text: "If the new location belongs to the same legal entity — same PAN, one set of statutory financials, one income tax return — it is a branch. It can have its own GSTIN, its own address, its own invoice numbering, and still sit inside one Zoho Books organisation on one subscription." },
      { type: "p", text: "If it is a separate legal entity — different PAN, its own board, its own filings, its own balance sheet — it needs its own organisation in Zoho Books, and its own subscription. There is no way around this, and you should not want one. Two legal entities sharing a ledger is a problem you will meet again at audit." },
      { type: "note", text: "This is general guidance rather than statutory or tax advice. Your CA should confirm the entity structure before you configure anything — we are describing how the software maps to a structure, not recommending a structure." },
      { type: "h2", text: "What a branch actually gives you" },
      { type: "p", text: "Branches in Zoho Books are more than a label on a transaction. Once enabled, each branch can carry:" },
      {
        type: "ul",
        items: [
          "Its own GSTIN — you can associate one GSTIN per branch, which is how a single organisation handles multiple state registrations under one PAN",
          "Its own transaction series, so invoices from the Pune branch do not share a running number with Chennai",
          "Its own address and contact details on the documents it issues",
          "User permissions scoped to the branch, so a branch accountant sees their own transactions rather than the whole group",
          "A branch-level dashboard and branch-wise reporting, so you can see which location is actually profitable"
        ]
      },
      { type: "p", text: "The GST angle is the one that sells it. Filing for several GSTINs from a single organisation, with the underlying transactions already segregated by branch, is materially less work than maintaining separate books per state and reconciling them at the end of every month." },
      { type: "p", text: "One limitation worth knowing before you design around it: you associate one GSTIN with a branch, not several. If a single location somehow needs multiple registrations, that is a conversation to have before you start creating branches." },
      { type: "h2", text: "Branch limits by plan" },
      {
        type: "table",
        head: ["Plan", "Branches included", "India list price per month (excl. GST)"],
        rows: [
          ["Standard", "Not available", "₹899"],
          ["Professional", "2", "₹1,499"],
          ["Premium", "3", "₹2,999"],
          ["Elite", "8", "₹5,999"],
          ["Ultimate", "8", "₹9,999"]
        ]
      },
      { type: "note", text: "Plan prices and branch limits change — verify current pricing and limits on Zoho's official India pricing page before committing. All prices exclude 18% GST, annual billing is typically around 17% cheaper than monthly, and additional branches can be bought as an add-on beyond the included count." },
      { type: "p", text: "Read that table alongside your five-year plan rather than your current footprint. The jump from Professional to Premium is roughly double the monthly cost, and businesses that open a third location tend to open a fourth. It is usually cheaper to size the plan for where you are heading than to migrate configuration mid-year." },
      { type: "h2", text: "The hidden cost of the separate-organisation route" },
      { type: "p", text: "If you genuinely have multiple PANs, separate organisations are correct — but price the full picture before you are surprised by it:" },
      {
        type: "ul",
        items: [
          "Each organisation carries its own subscription; there is no group discount for running three of them",
          "Users are licensed per organisation, so a group accountant working across all three is paid for three times unless you restructure who touches what",
          "Chart of accounts, tax rates, templates and workflow rules are configured per organisation — plan to build once and replicate carefully, because drift between entities makes consolidated reporting harder every month",
          "Consolidation is not automatic. Group-level reporting across organisations generally means exporting into Zoho Analytics or a spreadsheet and combining there"
        ]
      },
      { type: "p", text: "That last point is the one that catches groups out. People assume multiple organisations will roll up into a consolidated P&L inside Zoho Books. They do not. If group-level reporting is a board requirement, budget for the analytics layer at the same time, not a year later when someone asks for a consolidated view." },
      { type: "h2", text: "A structure that works for most Indian SMEs" },
      { type: "p", text: "The common shape we implement is one organisation per legal entity, branches inside each for state registrations and locations, and reporting tags layered on top for the dimensions that cut across branches — product line, cost centre, project. Tags do the analytical slicing; branches do the statutory and operational separation. Mixing those two jobs up, and trying to make branches carry cost-centre reporting, is how people run out of branch allowance for no good reason." },
      { type: "h2", text: "Before you enable branches" },
      {
        type: "ul",
        items: [
          "Confirm the entity structure with your CA — PANs and GST registrations, written down",
          "Decide the invoice numbering convention per branch before the first invoice goes out, because changing series later creates gaps auditors will ask about",
          "Map which users should see which branch, and configure permissions at setup rather than after someone has seen a number they should not have",
          "Check the branch count your plan allows against the number of locations you expect within two years"
        ]
      },
      { type: "p", text: "As a certified Zoho partner we set this up regularly for businesses moving off Tally or off spreadsheets, and the configuration itself is rarely the hard part — the hard part is the half-hour conversation that establishes whether you are looking at one entity or three. If you want that scoped before you buy licences, a short call generally settles it." }
    ],
    faqs: [
      {
        q: "Can one Zoho Books organisation handle multiple GSTINs?",
        a: "Yes. That is exactly what branches are for. You can add multiple GSTINs to one organisation and associate one with each branch, then file GST for all of them from the same place. What you cannot do is attach several GSTINs to a single branch."
      },
      {
        q: "Do I need a separate Zoho Books subscription for each organisation?",
        a: "Yes. A new organisation starts with a short trial and then needs its own plan. A subscription covers one organisation, not an account. This is the main financial reason to check whether your second location is really a separate entity or just a branch of the first."
      },
      {
        q: "Can I move transactions from one organisation into another later?",
        a: "Not cleanly. There is no supported one-click merge — you would be exporting and re-importing, with opening balances and history to reconstruct by hand. This is why the structure decision is worth twenty minutes with your CA at the start rather than a migration project later."
      }
    ],
    relatedApp: { label: "Zoho Books", href: "/zoho-books" }
  },
  {
    slug: "zoho-inventory-vs-vyapar-comparison",
    title: "Zoho Inventory vs Vyapar: Which Is Better for Indian Retailers and Distributors?",
    metaTitle: "Zoho Inventory vs Vyapar (2026) | Which Fits Indian SMBs",
    description:
      "Zoho Inventory and Vyapar both serve Indian small businesses, but for different jobs — GST billing versus multi-channel stock management. A practical comparison with 2026 pricing.",
    keywords: [
      "Zoho Inventory vs Vyapar",
      "Vyapar alternative",
      "Zoho Inventory pricing India",
      "GST billing software India",
      "inventory management software India"
    ],
    category: "Zoho Inventory",
    date: "2026-09-23",
    readMins: 8,
    excerpt:
      "Vyapar is the GST billing app most small Indian shops start with. Zoho Inventory is usually what they need once they sell on more than one channel. Here's how to tell which stage you're at.",
    content: [
      { type: "p", text: "Vyapar became the default first billing app for millions of small Indian retailers by doing one thing extremely well and cheaply: fast, GST-compliant invoices from a phone, working offline, with no learning curve. Zoho Inventory solves a different problem — running stock, purchase orders and fulfilment across multiple sales channels, warehouses and users. Businesses usually outgrow one and move toward the other; very few genuinely need both from day one." },
      { type: "h2", text: "What Vyapar is built for" },
      { type: "p", text: "Vyapar is mobile-first and India-specific: GST-ready invoicing, GSTR-1 and GSTR-3B-ready reports, basic stock tracking, payment reminders, and a desktop app for Windows for shops that bill from a counter. It works offline, which matters for smaller towns and shops without reliable connectivity, and it's priced to be affordable for a single-location trader or retailer. What it isn't built for is complexity — multiple warehouses, multiple sales channels, or detailed order orchestration sit outside its core design." },
      { type: "h2", text: "What Zoho Inventory is built for" },
      { type: "p", text: "Zoho Inventory is a cloud order and stock management platform: multi-warehouse stock with bin-level tracking, composite items and kitting, backordering and dropshipment, serial and batch tracking, and vendor and customer portals. It connects natively to e-commerce channels like Shopify and Amazon and to Zoho's own Commerce storefront, and it pairs with Zoho Books for accounting and Zoho CRM for order-to-cash. It's built for a business managing stock across more than one location or selling through more than one channel — not for replacing a simple counter-billing app." },
      { type: "h2", text: "Feature comparison" },
      {
        type: "table",
        head: ["Capability", "Vyapar", "Zoho Inventory"],
        rows: [
          ["GST billing & returns", "Strong — built for Indian GST from day one", "Present, but usually paired with Zoho Books for full compliance"],
          ["Multi-location / warehouse stock", "Basic, limited beyond one location", "Native — up to 10 locations with bin tracking on paid plans"],
          ["E-commerce channel integration", "Not a focus", "Native Shopify and Amazon connectors, plus Zoho Commerce"],
          ["Offline usage", "Yes — works without internet", "Cloud-based; needs connectivity"],
          ["Composite items, kitting, serial & batch tracking", "Limited", "Full support from the Premium plan up"],
          ["Accounting depth", "Built-in basic accounting", "Pairs with Zoho Books for full double-entry accounting"]
        ]
      },
      { type: "h2", text: "Pricing in 2026" },
      { type: "p", text: "The two are priced on completely different logic, which is itself a useful signal of who each one is for." },
      {
        type: "table",
        head: ["Plan", "Vyapar (India)", "Zoho Inventory (billed annually)"],
        rows: [
          ["Free / entry", "Free mobile app, 1 device", "Free plan — 50 orders/month, 1 user, 1 location"],
          ["Entry paid", "Silver Desktop — from about ₹3,399/year, 1 device", "Standard — $29/month, 500 orders/month, 3 users, 2 locations"],
          ["Mid tier", "Silver Desktop + Mobile — from about ₹4,010/year", "Premium — $79/month, 3,000 orders/month, 5 users, 4 locations"],
          ["Higher tier", "Gold editions — multi-user, manufacturing features, priced above Silver", "Plus — $129/month, 7,500 orders/month, online store tools; Enterprise — $249/month, 15,000 orders/month, multi-currency and Analytics"]
        ]
      },
      { type: "note", text: "Prices are indicative for 2026. Vyapar's India prices exclude 18% GST, which is reclaimable for registered businesses. Zoho Inventory's list pricing is published in USD and localises at checkout; both vendors change plan contents and limits periodically, so verify current pricing on Vyapar's and Zoho's official sites before budgeting." },
      { type: "p", text: "The price gap is the point, not a flaw. Vyapar is priced as a billing app for one shop; Zoho Inventory is priced as an order-management platform for a growing, multi-channel operation. Notice that Zoho Inventory's tiers are gated by order volume and locations, not just users — that's usually what actually forces an upgrade as a business grows." },
      { type: "h2", text: "Signs you've outgrown Vyapar" },
      {
        type: "ul",
        items: [
          "You sell on Amazon, Flipkart or Shopify alongside your offline counter and are reconciling stock across channels by hand",
          "You operate more than one warehouse or godown and can't see combined stock without calling around",
          "You need serial or batch tracking for warranty, expiry, or compliance reasons",
          "Your accountant wants proper double-entry books, not just GST-ready invoices",
          "You're hiring beyond one or two people who need simultaneous, role-based access to the system"
        ]
      },
      { type: "h2", text: "When Vyapar is still the right call" },
      { type: "p", text: "If you run a single shop or godown, sell mainly offline or through one channel, and your main pain is fast, GST-correct billing on a phone with no monthly cloud dependency, Vyapar remains hard to beat on cost and simplicity. Moving to Zoho Inventory before you actually need multi-channel or multi-location stock control adds cost and complexity without a matching benefit." },
      { type: "h2", text: "Running both together" },
      { type: "p", text: "Some distributors keep Vyapar at the counter for walk-in billing while layering Zoho Inventory, paired with Zoho Books, for warehouse and online-channel stock — syncing the two manually or through a bridge. This duplicate-entry setup rarely lasts once volume grows, and most businesses on this path migrate fully to Zoho Books, Inventory and Zoho Commerce within a year. As a certified Zoho partner, we handle the data migration from Vyapar's exports — items, customers, opening stock — so the switch doesn't mean re-typing your master data from scratch." }
    ],
    faqs: [
      {
        q: "Can I migrate my Vyapar data to Zoho Inventory?",
        a: "Yes — item lists, customers, vendors and opening stock can be exported from Vyapar and imported into Zoho Inventory and Zoho Books via CSV or Excel. Transaction history typically isn't migrated line-by-line; most businesses bring over opening balances and start fresh transactions on the new system from an agreed cutover date."
      },
      {
        q: "Does Zoho Inventory handle GST as well as Vyapar?",
        a: "Zoho Inventory handles GST-compliant invoicing, but full GST return filing — GSTR-1, GSTR-3B — and deeper accounting live in Zoho Books, which Inventory is designed to pair with. Used together, Books and Inventory cover what Vyapar does in one app, at a meaningfully higher price point."
      },
      {
        q: "Is Zoho Inventory more expensive than Vyapar?",
        a: "Yes, noticeably. Vyapar's desktop plans start under ₹500/month equivalent, while Zoho Inventory's entry paid plan is about $29/month billed annually. The comparison only makes sense once you weigh what Zoho Inventory adds on top — multi-location stock, e-commerce integrations and batch or serial tracking that Vyapar isn't built to do."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-vs-unicommerce",
    title: "Zoho Inventory vs Unicommerce: Which Is Right for Indian Sellers?",
    metaTitle: "Zoho Inventory vs Unicommerce (2026) | Comparison for Indian E-commerce Sellers",
    description: "Zoho Inventory and Unicommerce both manage multichannel stock and orders for Indian sellers, but they're built for different scales. A practical comparison to help you choose.",
    keywords: [
      "Zoho Inventory vs Unicommerce",
      "Unicommerce alternative",
      "multichannel inventory software India",
      "Zoho Inventory India",
      "warehouse management software India"
    ],
    category: "Zoho Inventory",
    date: "2026-09-25",
    readMins: 8,
    excerpt: "Both names come up constantly for Indian sellers juggling stock across marketplaces. They're not really competing for the same customer — here's how to tell which one is built for your scale.",
    content: [
      { type: "p", text: "Any Indian seller running stock across Amazon, Flipkart, Myntra, and their own website eventually hits the same problem: keeping quantities accurate everywhere at once. Two names come up constantly when solving this — Zoho Inventory and Unicommerce. They look similar from a distance, but they're built for different scales of operation, and picking the wrong one means either paying for capability you don't need or outgrowing your system within a year." },
      { type: "h2", text: "What each platform actually is" },
      { type: "p", text: "Zoho Inventory is order and stock management built as part of the wider Zoho ecosystem, so it ties natively into Zoho Books, Zoho CRM, and Zoho Commerce. It's aimed at SMBs and growing direct-to-consumer brands that want inventory control without a separate integration project. Unicommerce is an India-built, India-focused e-commerce enablement platform, listed on Indian stock exchanges since its 2024 IPO, purpose-built for high-volume multichannel sellers with warehouse management needs beyond what a general inventory tool covers. Many of India's larger D2C and marketplace-first sellers run on it." },
      { type: "h2", text: "Marketplace and channel coverage" },
      { type: "p", text: "Both connect to the marketplaces and carts Indian sellers actually use, including Amazon, Flipkart, Myntra, Shopify, and WooCommerce. Unicommerce is generally the deeper option here: it's built specifically around the Indian marketplace and courier ecosystem, including RTO (return to origin) and reverse logistics handling that's genuinely difficult to get right at volume. Zoho Inventory covers the major channels well enough for most SMB sellers but isn't purpose-built for hyper-scale marketplace operations the way Unicommerce is." },
      { type: "h2", text: "Where the two actually differ" },
      {
        type: "ul",
        items: [
          "Warehouse sophistication: Unicommerce offers deeper bin-level tracking and multi-warehouse allocation logic aimed at 3PL-style operations; Zoho Inventory covers multi-location stock but with a simpler allocation model",
          "Returns and RTO: Unicommerce has more mature reverse-logistics tooling built for the volume and complexity of Indian marketplace returns",
          "Accounting integration: Zoho Inventory syncs natively with Zoho Books; Unicommerce needs a separate integration or API connection to sync with Books, Tally, or other accounting software",
          "B2B vs B2C: Zoho Inventory handles both reasonably; Unicommerce leans toward high-volume B2C marketplace fulfillment as its core strength",
          "Pricing model: Zoho Inventory publishes fixed monthly tiers; Unicommerce is quote-based and typically priced for enterprise-scale sellers"
        ]
      },
      { type: "h2", text: "Pricing: published tiers vs a custom quote" },
      {
        type: "table",
        head: ["Zoho Inventory plan", "Price (2026)", "Orders / month", "Locations"],
        rows: [
          ["Standard", "$29/month", "500", "2"],
          ["Premium", "$79/month", "3,000", "4"],
          ["Plus", "$129/month", "7,500", "6"],
          ["Enterprise", "$249/month", "15,000", "10"]
        ]
      },
      { type: "note", text: "Zoho Inventory pricing shown is billed annually and indicative for 2026 — always verify current pricing on Zoho's official site. Unicommerce doesn't publish pricing; it's quoted directly based on order volume, warehouse count, and integration scope, and usually includes an onboarding or setup component." },
      { type: "h2", text: "Who should pick which" },
      { type: "p", text: "Zoho Inventory fits SMBs and growing D2C brands doing up to roughly 15,000 orders a month, especially those already using or planning to use Zoho Books or Zoho CRM, who want predictable per-month pricing and don't need a dedicated warehouse management system. Unicommerce fits sellers running tens of thousands of orders a month across multiple warehouses or 3PL partners, with complex reverse logistics and enterprise finance or ERP integration needs, who can absorb custom enterprise pricing and a longer onboarding process in exchange for purpose-built depth." },
      { type: "h2", text: "Running both isn't unusual" },
      { type: "p", text: "Some larger sellers don't treat this as an either-or choice. It's common to run Unicommerce for warehouse and fulfillment operations while keeping Zoho Books and Zoho CRM for accounting and customer relationships, connecting the two through an integration rather than trying to make one platform cover everything." },
      { type: "h2", text: "Making the call" },
      { type: "p", text: "If you're still checking your order volume and warehouse count against a published pricing table, you're almost certainly in Zoho Inventory's territory. Once fulfillment complexity, not price, becomes the constraint, it's worth getting a Unicommerce quote to compare against what a custom Zoho Inventory and Books setup would take to replicate the same warehouse logic." }
    ],
    faqs: [
      {
        q: "Is Unicommerce cheaper than Zoho Inventory?",
        a: "It's hard to compare directly since Unicommerce doesn't publish pricing. It's quote-based and typically enterprise-oriented, often costing more than Zoho Inventory's published $29 to $249 a month tiers, but it's priced for order volumes and warehouse complexity Zoho Inventory isn't built to handle at scale."
      },
      {
        q: "Can Zoho Inventory handle high order volumes like Unicommerce?",
        a: "Zoho Inventory's top published Enterprise plan supports up to 15,000 orders a month across 10 locations, which covers most growing D2C brands. Sellers pushing well beyond that with sophisticated warehouse or 3PL operations tend to outgrow it and move to a platform purpose-built for that scale, like Unicommerce."
      },
      {
        q: "Does Zoho Inventory integrate with Zoho Books automatically?",
        a: "Yes, natively, since both are part of the same Zoho ecosystem, syncing stock and orders directly into accounting without middleware. Unicommerce requires a separate integration or API connection to sync with Zoho Books or other accounting software."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-vs-cin7-core-comparison",
    title: "Zoho Inventory vs Cin7 Core: Which Inventory Platform Fits Growing Businesses?",
    metaTitle: "Zoho Inventory vs Cin7 Core (2026) | Inventory Management Comparison",
    description:
      "Zoho Inventory and Cin7 Core both manage multi-channel stock, but they're priced and built for different scales of operation. A 2026 comparison of features, pricing, and who each one fits.",
    keywords: [
      "Zoho Inventory vs Cin7",
      "Cin7 Core alternative",
      "Zoho Inventory pricing",
      "multi-channel inventory software",
      "inventory management comparison"
    ],
    category: "Zoho Inventory",
    date: "2026-09-28",
    readMins: 8,
    excerpt:
      "Cin7 Core and Zoho Inventory both promise multi-channel stock control, but they're built — and priced — for different stages of growth. Here's how to tell which one actually fits, with 2026 pricing.",
    content: [
      { type: "p", text: "Cin7 Core (formerly DEAR Systems) and Zoho Inventory both sync stock, orders, and purchasing across warehouses and sales channels, and both show up on shortlists for 'inventory management software.' But they're built for different scales and types of operation: Cin7 Core is priced and engineered for manufacturers and wholesalers who need production tracking built in, while Zoho Inventory is priced for retailers and distributors who want stock control tightly connected to accounting, CRM, and online storefronts." },
      { type: "h2", text: "What Cin7 Core is built for" },
      { type: "p", text: "Cin7 Core grew out of DEAR Systems and is aimed squarely at product businesses with manufacturing or assembly steps. It includes native bill-of-materials, production orders, and work-in-progress tracking, so a business that assembles finished goods from components doesn't need a bolt-on module. Every plan includes unlimited inventory locations, which matters for wholesalers running several warehouses or 3PL relationships, and it integrates natively with Xero and QuickBooks Online for accounting rather than bundling its own." },
      { type: "h2", text: "What Zoho Inventory is built for" },
      { type: "p", text: "Zoho Inventory is a cloud order and stock platform built to plug directly into the rest of the Zoho ecosystem: Zoho Books for accounting and GST-compliant invoicing, Zoho CRM for order-to-cash, and Zoho Commerce for an online storefront, alongside native Shopify and Amazon connectors. It supports composite items, kitting, and serial or batch tracking from the Premium plan up, and its location cap scales from 2 on the entry plan to 10 on Enterprise. It isn't built with manufacturing-style production orders in mind — for that, businesses typically pair it with Zoho Creator or a manufacturing-specific tool." },
      { type: "h2", text: "Feature comparison" },
      {
        type: "table",
        head: ["Capability", "Cin7 Core", "Zoho Inventory"],
        rows: [
          ["Manufacturing / MRP (bill of materials, production orders)", "Native from the entry plan", "Not native — composite items/kitting only; needs Zoho Creator or a third-party app for true MRP"],
          ["Inventory locations", "Unlimited on every plan", "2 to 10 locations depending on plan"],
          ["Users included", "5 (Standard) to 15 (Advanced)", "3 (Standard) to 10 (Plus/Enterprise)"],
          ["Native accounting", "Xero, QuickBooks Online (external)", "Zoho Books, in the same ecosystem"],
          ["E-commerce channels", "Amazon, Shopify and more via connectors, 2–6 depending on plan", "Native Shopify and Amazon connectors, plus Zoho Commerce"],
          ["Entry price", "$349/month", "$29/month (billed annually)"]
        ]
      },
      { type: "h2", text: "Pricing in 2026" },
      {
        type: "table",
        head: ["Plan", "Cin7 Core", "Zoho Inventory"],
        rows: [
          ["Entry", "Standard — $349/month, 5 users, ~6,000 orders/year, 2 e-commerce integrations", "Standard — $29/month, 3 users, 500 orders/month, 2 locations"],
          ["Mid", "Pro — $599/month, 10 users, ~24,000 orders/year, adds MRP", "Premium — $79/month, 5 users, 3,000 orders/month, 4 locations"],
          ["Higher", "Advanced — $999/month, 15 users, ~120,000 orders/year, advanced warehouse management", "Plus — $129/month, 10 users, 7,500 orders/month, 6 locations"],
          ["Top tier", "—", "Enterprise — $249/month, 10 users, 15,000 orders/month, 10 locations"]
        ]
      },
      { type: "note", text: "Prices are indicative for 2026 and billed annually unless noted. Both vendors adjust plan contents, order limits, and pricing periodically, so verify current numbers on Cin7's and Zoho's official pricing pages before budgeting. Indian invoices may attract 18% GST." },
      { type: "p", text: "Cin7 Core's entry plan costs roughly ten times Zoho Inventory's, and that gap is the point, not a flaw — it reflects manufacturing capability, unlimited locations, and higher included user counts baked into the price from day one. Zoho Inventory is priced for a retailer or distributor scaling multi-channel sales without manufacturing complexity, and it gates cost by order volume and locations rather than charging a manufacturing premium nobody outside that use case needs." },
      { type: "h2", text: "Signs Cin7 Core is the better fit" },
      {
        type: "ul",
        items: [
          "You manufacture or assemble products and need bill-of-materials, production orders, and work-in-progress tracking built in",
          "You run high transaction volumes across many warehouses or 3PL relationships without wanting to juggle location caps",
          "You already use Xero or QuickBooks and don't need a bundled accounting suite",
          "Your team is 10 or more users who all need simultaneous access from day one"
        ]
      },
      { type: "h2", text: "Signs Zoho Inventory is the better fit" },
      {
        type: "ul",
        items: [
          "You're a retailer or distributor selling on Shopify, Amazon, or your own storefront without manufacturing steps",
          "You want inventory, accounting, CRM, and invoicing in one connected ecosystem rather than stitching tools together",
          "Your order volume is under a few thousand a month and budget matters — Zoho's entry plan is a fraction of Cin7 Core's",
          "You're in India and need GST-compliant invoicing alongside stock control, which Zoho Books handles natively"
        ]
      },
      { type: "h2", text: "Our recommendation" },
      { type: "p", text: "If production is part of your business — you turn raw materials or components into finished goods — Cin7 Core's built-in MRP will save you from bolting on a separate manufacturing system. If you're buying and reselling finished goods across a few channels and want stock, accounting, and customer data in one place, Zoho Inventory is both cheaper to start with and easier to keep connected to the rest of your operations. As a certified Zoho partner, we help growing businesses map their order and stock workflows before committing to either platform, and handle the data migration when it's time to switch." }
    ],
    faqs: [
      {
        q: "Does Zoho Inventory support manufacturing or bill-of-materials?",
        a: "Zoho Inventory supports composite items and kitting, which covers simple bundling, but it doesn't have true MRP features like production orders or work-in-progress tracking. Businesses with real manufacturing steps typically pair Zoho Inventory with Zoho Creator for custom production tracking, or choose a platform like Cin7 Core that has MRP built in."
      },
      {
        q: "Can I migrate from Cin7 Core to Zoho Inventory, or the other way around?",
        a: "Item lists, customers, vendors, and opening stock can generally be exported and imported via CSV or Excel between the two platforms. Transaction history typically isn't migrated line-by-line; most businesses bring over opening balances and start fresh transactions on the new system from an agreed cutover date."
      },
      {
        q: "Which is cheaper for a small business just getting started?",
        a: "Zoho Inventory, by a wide margin at the entry level — its Standard plan starts at $29/month compared with Cin7 Core's $349/month Standard plan. The comparison only makes sense once you weigh what Cin7 Core adds for that price: unlimited locations and manufacturing features that a non-manufacturing small business usually doesn't need yet."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-vs-odoo-inventory-comparison-india",
    title: "Zoho Inventory vs Odoo Inventory: Which Fits Indian SMEs?",
    metaTitle: "Zoho Inventory vs Odoo Inventory (2026) | India Comparison",
    description:
      "Zoho Inventory is a focused, fixed-tier stock app; Odoo is a modular ERP with an inventory module. A 2026 comparison for Indian SMEs covering cost model, GST, integrations and effort.",
    keywords: [
      "Zoho Inventory vs Odoo",
      "Odoo inventory alternative India",
      "inventory management software India",
      "Zoho Inventory pricing",
      "GST inventory software"
    ],
    category: "Zoho Inventory",
    date: "2026-09-30",
    readMins: 6,
    excerpt:
      "Odoo and Zoho Inventory both handle multi-warehouse stock, but one is a modular ERP you assemble and the other a focused app that plugs into Zoho Books. Here's how to choose for an Indian SME.",
    content: [
      { type: "p", text: "Odoo and Zoho Inventory appear on the same shortlist for many Indian SMEs, but they are different kinds of product. Zoho Inventory is a purpose-built stock and order management app in the Zoho suite. Odoo is a modular ERP where Inventory is one of many apps you can switch on alongside Sales, Purchase, Manufacturing and Accounting. The right choice depends less on features than on how much system you want to own." },
      { type: "h2", text: "How each one is priced" },
      { type: "p", text: "Zoho Inventory uses fixed plan tiers with order, user and warehouse limits. Third-party 2026 listings for India show a free plan (about 50 orders a month, one user, one warehouse) and paid plans that start around ₹999 per month billed annually and rise through Premium, Plus and Enterprise tiers, with higher order volumes, more warehouses and features like batch tracking and barcode generation unlocking on the upper plans. Odoo is priced per user per month and by the apps you enable, with a free single-app option and paid plans above it; because the model depends on user count, apps and hosting choice, costs vary widely and implementation is usually a separate line item." },
      { type: "note", text: "Prices are indicative and change often; plan limits and Indian rupee pricing differ by billing cycle, and GST at 18% may apply. Verify current pricing on Zoho's and Odoo's official pricing pages, and ask an Odoo partner for a written quote before budgeting." },
      { type: "h2", text: "Side-by-side" },
      {
        type: "table",
        head: ["Area", "Zoho Inventory", "Odoo Inventory"],
        rows: [
          ["Product type", "Focused inventory and order app", "Modular ERP; Inventory is one app"],
          ["Cost model", "Fixed tiers with order/user/warehouse limits", "Per user, per app, plus hosting and implementation"],
          ["Accounting / GST", "Connects natively to Zoho Books for GST invoicing", "Needs Odoo Accounting and India localisation setup"],
          ["Manufacturing (BOM, work orders)", "Composite items and kitting; deeper MRP needs a companion tool", "Manufacturing app available in the same ERP"],
          ["Marketplaces / shipping", "Shopify, Amazon India, Flipkart and Indian courier integrations listed by Zoho", "Connectors available, often via apps or custom work"],
          ["Setup effort", "Days to a few weeks for a typical SME", "Weeks to months; more customisation possible"]
        ]
      },
      { type: "h2", text: "When Zoho Inventory is the better fit" },
      {
        type: "ul",
        items: [
          "Traders, distributors and D2C sellers who mainly need stock, purchase orders, sales orders and marketplace sync",
          "Businesses already on Zoho Books, Zoho CRM or Zoho One, where inventory data should flow with no middleware",
          "Teams without an in-house IT or ERP consultant who want a predictable subscription",
          "Companies that want to go live quickly and add modules later"
        ]
      },
      { type: "h2", text: "When Odoo is the better fit" },
      {
        type: "ul",
        items: [
          "Manufacturers who want BOMs, work orders and planning inside the same system as stock",
          "Businesses that want one ERP for sales, purchase, accounting, HR and manufacturing under a single database",
          "Teams prepared to invest in a partner for customisation and ongoing administration",
          "Companies with unusual workflows that a fixed-tier app cannot model"
        ]
      },
      { type: "h2", text: "Our take" },
      { type: "p", text: "For most Indian SMEs whose core need is accurate stock, clean GST invoices and marketplace or courier integrations, Zoho Inventory linked to Zoho Books is the lower-risk, faster route. Odoo makes sense when manufacturing depth or single-database ERP consolidation is the priority and you are willing to fund implementation. Whichever you shortlist, run a two-week pilot with real SKUs, a real GST invoice cycle and your marketplace feeds before you commit." }
    ],
    faqs: [
      {
        q: "Is Zoho Inventory or Odoo cheaper for a small business?",
        a: "For a small team with modest order volumes, Zoho Inventory's fixed tiers (including a free plan) are usually easier to predict. Odoo's cost depends on users, apps, hosting and implementation, so get a written quote. Verify current pricing on both official sites."
      },
      {
        q: "Does Zoho Inventory support GST in India?",
        a: "GST invoicing is handled through its integration with Zoho Books, which is built for Indian GST. Confirm that your plan and Books edition cover your specific filing needs."
      },
      {
        q: "Can I migrate from Odoo to Zoho Inventory later?",
        a: "Yes, item, contact and opening stock data can be exported to CSV and imported into Zoho Inventory. Plan a clean cut-off date, reconcile stock counts and test with a sample of SKUs first."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-composite-items-light-manufacturing",
    title: "Zoho Inventory for Light Manufacturing: Composite Items, Assemblies and Where They Stop",
    metaTitle: "Zoho Inventory Composite Items for Manufacturing (2026) | Assemblies & BOM Limits",
    description:
      "Can Zoho Inventory handle manufacturing? How composite items and bundling work for simple assemblies, what they cannot do compared with a real BOM, and when Zoho ERP's manufacturing orders make more sense.",
    keywords: [
      "Zoho Inventory composite items",
      "Zoho Inventory manufacturing",
      "Zoho Inventory bill of materials",
      "Zoho Inventory assembly",
      "Zoho ERP manufacturing order"
    ],
    category: "Zoho Inventory",
    date: "2026-10-02",
    readMins: 7,
    excerpt:
      "Composite items let small manufacturers and kit sellers assemble finished goods from components in Zoho Inventory. Here's what that covers, where it falls short of a real bill of materials, and what to use instead.",
    content: [
      { type: "p", text: "A question we hear constantly from small manufacturers, assemblers and D2C brands: can Zoho Inventory run our production? The short answer is that it can handle simple, single-step assembly very well, but it is not a manufacturing system. Zoho itself states in its knowledge base that Zoho Inventory does not yet support dedicated manufacturing modules, and positions composite items and bundling as the way to handle basic assemblies that do not need a full bill of materials. Knowing exactly where that line sits saves a painful re-implementation later." },
      { type: "h2", text: "How composite items and bundling work" },
      { type: "p", text: "A composite item is a finished product defined as a list of component items and quantities — for example, a gift hamper made of five products, a control panel built from a cabinet, breakers and wiring, or a skincare kit. When you record a bundle, Zoho Inventory increases stock of the composite item and reduces the stock of each component in proportion. Recent enhancements also matter for small manufacturers:" },
      {
        type: "ul",
        items: [
          "Services and non-inventory items can be added as constituents, so labour or packing charges can be built into the assembled cost",
          "Cost of goods sold is posted when the finished item is invoiced, not when it is assembled, so the assembled stock sits in your inventory asset account until sale",
          "Serial number tracking is supported on composite items",
          "You need sufficient stock of every component before a bundle can be recorded, which prevents negative component stock",
          "Bundle contents can be edited when a recipe changes"
        ]
      },
      { type: "p", text: "Composite items are listed on all Zoho Inventory plans, including the free plan, though volume limits such as orders, warehouses and users vary by plan." },
      { type: "note", text: "Plan features and prices change; Zoho Inventory's India pricing is shown in INR on its pricing page and differs from USD pricing. Verify current plans, limits and pricing on Zoho's official site before deciding." },
      { type: "h2", text: "Where composite items stop" },
      {
        type: "table",
        head: ["Need", "Composite items in Zoho Inventory", "Proper manufacturing module"],
        rows: [
          ["Single-level assembly or kitting", "Yes", "Yes"],
          ["Multi-level BOM (sub-assemblies)", "Workaround only — assemble sub-assemblies separately first", "Native"],
          ["Scrap, wastage and yield", "Not modelled; adjust stock manually", "Tracked per order"],
          ["Work orders, job cards, routing", "No", "Yes"],
          ["Work-in-progress valuation", "No", "Yes"],
          ["Machine or work-centre capacity", "No", "Yes"],
          ["Subcontract / job-work production", "Manual tracking", "Supported in some systems"]
        ]
      },
      { type: "p", text: "If your production is mostly assemble-and-ship — kitting, light assembly, packing variants — composite items are usually enough, and the simplicity is a feature. If you run multi-stage production, need to know what is sitting on the shop floor, or have meaningful wastage, you will be fighting the tool." },
      { type: "h2", text: "When Zoho ERP is the better fit" },
      { type: "p", text: "For Indian manufacturers that outgrow composite items, Zoho's newer Zoho ERP platform includes bills of materials, manufacturing orders, job cards, shop-floor production, work centres and cost templates alongside finance and inventory. Its India pricing page lists a Standard plan at about ₹999 per user per month and Premium at about ₹2,499 per user per month on annual billing, with manufacturing features on both paid tiers and a minimum user count on Standard. The other route is a custom production app on Zoho Creator connected to Zoho Inventory, which suits processes too specific for any packaged module." },
      { type: "note", text: "Zoho ERP pricing quoted from Zoho's India pricing page at the time of writing, before GST. Check the current figures and minimum-user rules on Zoho's official site." },
      { type: "h2", text: "A practical setup for small assemblers" },
      {
        type: "ul",
        items: [
          "Create components as purchasable inventory items with accurate purchase costs and reorder points",
          "Add labour or packing as service constituents so the composite cost reflects reality",
          "Record bundles in batches against a reference such as a production date, so you can trace output later",
          "Use separate warehouses or locations for raw material and finished goods if you hold both",
          "Count components regularly and post adjustments for scrap — composite items will not do it for you",
          "Review margins per composite item monthly once COGS posts at invoice"
        ]
      },
      { type: "h2", text: "Deciding now saves a migration later" },
      { type: "p", text: "The costliest outcome is building an elaborate composite-item workaround for multi-level production and then migrating a year later. If you can describe your production in one step — components in, finished product out — start with Zoho Inventory. If you describe it in stages, plan for Zoho ERP or a Creator-based production layer from the outset, and keep Zoho Inventory focused on stock, orders and fulfilment." }
    ],
    faqs: [
      {
        q: "Does Zoho Inventory have a bill of materials?",
        a: "Not in the full manufacturing sense. Composite items act as a single-level recipe for assemblies and kits, and Zoho describes them as suited to basic assemblies that do not need a bill of materials. Multi-level BOMs, work orders and WIP tracking need Zoho ERP, a Creator app or another manufacturing system."
      },
      {
        q: "What is the difference between composite items and item groups?",
        a: "Item groups bundle variants of the same product, such as sizes and colours, for easier catalogue management. Composite items are finished goods built from other items, and recording a bundle moves stock from components to the finished item."
      },
      {
        q: "Can I move from Zoho Inventory to Zoho ERP later?",
        a: "Yes, but it is a migration that needs planning around items, opening stock, open orders and accounting. If multi-stage manufacturing is already on your roadmap, it is usually cheaper to evaluate Zoho ERP up front. Confirm current migration options and pricing with Zoho or a certified partner."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-vs-marg-erp-comparison",
    title: "Zoho Inventory vs Marg ERP: Which Suits Indian Traders and Distributors?",
    metaTitle: "Zoho Inventory vs Marg ERP (2026) | Cost, Batch & Expiry, GST, Cloud vs Desktop",
    description:
      "Marg ERP is a desktop-first, one-time-licence system built for pharma and FMCG distribution. Zoho Inventory is a cloud subscription built for multichannel selling. Here's how they compare on cost, batch and expiry, GST and growth.",
    keywords: [
      "Zoho Inventory vs Marg ERP",
      "Marg ERP alternative",
      "Marg ERP pricing",
      "inventory software for distributors India",
      "Zoho Inventory India"
    ],
    category: "Zoho Inventory",
    date: "2026-10-07",
    readMins: 7,
    excerpt:
      "Marg ERP dominates pharma and FMCG distribution on the desktop; Zoho Inventory is a cloud tool built for multichannel sellers. The right choice depends on your trade, your locations and how much you sell online.",
    content: [
      { type: "p", text: "Ask a pharma distributor or chemist in India what runs their billing and stock, and the answer is often Marg ERP. Ask a D2C brand or marketplace seller, and you are more likely to hear Zoho Inventory. Both manage stock, purchases and GST-compliant sales, but they come from different worlds: Marg is a desktop-first, perpetual-licence system shaped around distribution trade practice, while Zoho Inventory is a cloud subscription shaped around orders flowing in from many channels. Choosing well means being honest about which world your business is closer to." },
      { type: "h2", text: "Cost: one-time licence vs subscription" },
      { type: "p", text: "Marg ERP is sold through dealers as a one-time licence by edition, with an optional annual maintenance contract. Zoho Inventory is a monthly or annual subscription per organisation, with users, orders and locations included per plan." },
      {
        type: "table",
        head: ["", "Marg ERP", "Zoho Inventory"],
        rows: [
          ["Pricing model", "One-time licence + optional AMC", "Subscription per organisation"],
          ["Entry price", "Nano / Basic editions, roughly ₹5,500–₹10,300 one-time", "Free plan (50 orders/month); Standard around ₹999/month billed annually"],
          ["Mid range", "Silver, roughly ₹12,600–₹13,900 one-time", "Premium and Plus tiers (batch/serial tracking from Premium)"],
          ["Top tier", "Gold, roughly ₹25,000–₹26,000 one-time, unlimited users", "Enterprise, around ₹7,499/month billed annually (about $249 internationally)"],
          ["Ongoing", "AMC roughly ₹2,000–₹5,000/year; dealer pricing varies", "Add-ons for extra users, orders and locations"],
          ["Taxes", "18% GST extra", "18% GST extra"]
        ]
      },
      { type: "note", text: "Marg pricing is dealer-quoted and varies by reseller and edition; figures above are commonly published ranges at the time of writing. Zoho Inventory INR prices for mid tiers differ between sources. Verify current pricing on Zoho's official site and get a written quote from an authorised Marg dealer." },
      { type: "p", text: "On paper Marg is cheaper over three to five years for a single-location business with a few users. The comparison narrows once you add AMC, server or backup costs, remote-access tools for a second branch, and the time spent maintaining desktops. Zoho's subscription includes hosting, updates and backups, and its free and Standard plans are hard to beat for a small seller starting out." },
      { type: "h2", text: "Feature comparison" },
      {
        type: "table",
        head: ["Capability", "Marg ERP", "Zoho Inventory"],
        rows: [
          ["Deployment", "Desktop / on-premise first, works offline", "Cloud, browser and mobile apps; needs internet"],
          ["Batch and expiry", "Deep: near-expiry alerts, batch-wise billing, expiry returns", "Batch and serial tracking with expiry dates on Premium and above"],
          ["Trade schemes and discounts", "Built in (free quantity, scheme tracking)", "Price lists and discounts; complex schemes need customisation"],
          ["Drug licence, salt/composition search", "Yes — built for pharma", "No native pharma fields; add custom fields"],
          ["Marketplace and webstore sync", "Limited", "Native with Shopify, Amazon and others"],
          ["Multi-warehouse", "Supported, often per-location installs", "2 to 10 locations by plan, real-time across all"],
          ["GST, e-invoicing, e-way bills", "Supported, with batch generation", "Supported for India, usually with Zoho Books"],
          ["Accounting", "Built-in accounting", "Via Zoho Books integration"],
          ["CRM and automation", "Limited", "Connects to Zoho CRM, Creator, Flow and Analytics"]
        ]
      },
      { type: "h2", text: "When Marg ERP is the better fit" },
      {
        type: "ul",
        items: [
          "Pharma distributors, chemists and stockists who rely on batch-wise billing, expiry management and drug-licence tracking",
          "FMCG distributors running free-quantity schemes and sub-stockist credit",
          "Locations with unreliable internet where an offline desktop is non-negotiable",
          "Owners who prefer a one-time purchase and a local dealer for support"
        ]
      },
      { type: "h2", text: "When Zoho Inventory is the better fit" },
      {
        type: "ul",
        items: [
          "D2C brands, marketplace sellers and wholesalers taking orders from several channels",
          "Businesses with more than one warehouse or remote staff who need one live stock view",
          "Teams that want inventory connected to CRM, a customer portal, automation and dashboards",
          "Companies planning to grow into Zoho Books, Zoho CRM or Zoho One rather than adding separate tools"
        ]
      },
      { type: "h2", text: "Migrating from Marg to Zoho Inventory" },
      { type: "p", text: "If you are moving, plan around four things: clean item masters (HSN codes, units, reorder levels), opening stock by batch and expiry rather than as one lump figure, open sales and purchase orders at cutover, and party balances, which belong in Zoho Books. Run both systems in parallel for one GST return period before switching off Marg, and reconcile stock value at the end of it. Businesses that depend on pharma-specific features should prototype those workflows first — a Zoho Creator app or custom fields can fill gaps, but confirm that before committing." }
    ],
    faqs: [
      {
        q: "Is Zoho Inventory a good alternative to Marg ERP for pharma?",
        a: "For pharma retail or distribution that depends on batch-wise billing, near-expiry handling, schemes and drug-licence tracking, Marg is purpose-built and usually the safer choice. Zoho Inventory tracks batches and expiry on Premium and above, but pharma-specific features need customisation, so test your workflows before switching."
      },
      {
        q: "Does Zoho Inventory work offline like Marg?",
        a: "No. Zoho Inventory is cloud software and needs an internet connection; mobile apps help with on-the-go access but are not a full offline system. If connectivity is unreliable, factor that in or keep a backup connection."
      },
      {
        q: "Which is cheaper, Zoho Inventory or Marg ERP?",
        a: "Marg's one-time licence is usually cheaper upfront and over a few years for a single location. Zoho Inventory can be cheaper for very small sellers (free and Standard plans) and for multi-location businesses once hosting, backups and remote access are counted. Get current quotes — Marg pricing varies by dealer, and you should verify Zoho's pricing on its official site."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-vs-busy-accounting-software",
    title: "Zoho Inventory vs BUSY: Which Should an Indian SME Use for Stock and Billing?",
    metaTitle: "Zoho Inventory vs BUSY Accounting Software (2026) | Cost, GST, Stock & Fit",
    description:
      "BUSY is a desktop accounting-and-inventory package popular with Indian traders and small manufacturers. Zoho Inventory is a cloud stock and order system that pairs with Zoho Books. We compare cost, GST, batch tracking, manufacturing and multichannel selling.",
    keywords: [
      "Zoho Inventory vs BUSY",
      "BUSY accounting software alternative",
      "BUSY software price",
      "inventory software India",
      "Zoho Inventory India pricing"
    ],
    category: "Zoho Inventory",
    date: "2026-10-09",
    readMins: 7,
    excerpt:
      "BUSY bundles accounting, GST and inventory in one desktop package; Zoho Inventory is cloud-first and built around orders from many channels. The right pick depends on how you sell and how many places you work from.",
    content: [
      { type: "p", text: "BUSY has been a fixture in Indian trading and distribution businesses for years: one package that handles billing, accounts, GST returns and stock, installed on an office PC and run by the accountant. Zoho Inventory comes at the same problem from the other direction — a cloud app built around sales orders, purchase orders, warehouses and online channels, with accounting handled by Zoho Books alongside it. If you are choosing between them, the real question is not which has more features, but where your business is heading." },
      { type: "h2", text: "How they are priced" },
      { type: "p", text: "BUSY is sold by edition, with prices that depend mainly on the edition rather than on order volume. Zoho Inventory is a per-organisation subscription where the plan sets how many orders, users and locations you get each month." },
      {
        type: "table",
        head: ["", "BUSY", "Zoho Inventory"],
        rows: [
          ["Free option", "Express edition (basic billing and accounting)", "Free plan: 50 orders/month, 1 user, 1 location"],
          ["Entry paid", "Basic ≈ ₹11,000 (non-GST billing)", "Standard ≈ ₹999/month billed annually (500 orders, 3 users, 2 locations)"],
          ["GST-ready", "Standard ≈ ₹16,500 (GST, e-invoice, e-way bill, batches, BOM)", "GST invoicing on all paid plans; returns usually filed via Zoho Books"],
          ["Multi-branch", "Enterprise ≈ ₹22,000 (branch sync, approvals, payroll)", "Premium ≈ ₹2,299/month up to Enterprise ≈ ₹7,499/month (4–10 locations)"],
          ["Subscription route", "BUSY Magic plans from ≈ ₹5,000 to ≈ ₹50,000 per year", "Monthly billing available at a higher rate"],
          ["Taxes", "GST extra", "18% GST extra"]
        ]
      },
      { type: "note", text: "Figures are published list prices at the time of writing and exclude GST; BUSY dealers may quote differently, and additional users or add-ons cost extra on both. Verify current pricing on Zoho's official site and on BUSY's pricing page before deciding." },
      { type: "p", text: "For a single-location trader with one or two users, BUSY's edition price is usually lower over three years than a Zoho Inventory plus Zoho Books subscription. The maths changes when you add more users, a second branch, remote staff or online sales channels, because Zoho's subscription already covers hosting, backups, mobile access and updates." },
      { type: "h2", text: "Feature comparison" },
      {
        type: "table",
        head: ["Capability", "BUSY", "Zoho Inventory"],
        rows: [
          ["Deployment", "Desktop/server; remote access as an add-on route", "Cloud with web, Android and iOS apps"],
          ["Accounting", "Built in — one package for books and stock", "Separate: pairs natively with Zoho Books"],
          ["Batch and expiry", "Standard edition and above", "Premium plan and above (batch and serial tracking)"],
          ["Manufacturing", "BOM, production planning, variance reports", "Composite items/assemblies for light manufacturing"],
          ["Multi-godown / warehouse", "Godowns from Basic; full branch sync on Enterprise", "2 to 10 locations by plan, with bin locations on higher tiers"],
          ["Marketplaces and webstores", "Limited", "Native sync with Shopify, Amazon and other channels"],
          ["Approvals and controls", "Voucher and master approvals on Enterprise", "Transaction approvals, roles and audit trail"],
          ["Integrations", "Mostly within BUSY", "Zoho CRM, Creator, Flow, Analytics and an open API"]
        ]
      },
      { type: "h2", text: "BUSY is likely the better fit if" },
      {
        type: "ul",
        items: [
          "Your accountant already runs BUSY and you want accounts, GST and stock in one desktop tool",
          "You do real production with BOMs and need production variance reporting out of the box",
          "Internet at your site is unreliable and offline working is essential",
          "You sell mainly through counter or dealer billing rather than online channels"
        ]
      },
      { type: "h2", text: "Zoho Inventory is likely the better fit if" },
      {
        type: "ul",
        items: [
          "Orders arrive from a webstore, marketplaces and a sales team, and stock must stay in sync across all of them",
          "Owners, sales staff or warehouse teams need live stock on their phones from anywhere",
          "You run more than one warehouse and want one view of stock without merging branch data",
          "You plan to add Zoho CRM, a customer portal, automation or dashboards, or move to Zoho One"
        ]
      },
      { type: "h2", text: "If you are moving from BUSY" },
      { type: "p", text: "Most migrations go smoothly when they follow a clear cutover. Export item masters with HSN codes, units and reorder levels; bring opening stock in by warehouse and by batch where you track batches; move ledgers and party balances into Zoho Books rather than Inventory; and carry open sales and purchase orders across at the cutover date. Run BUSY and Zoho in parallel for one GST return period and reconcile stock value and receivables before you stop using BUSY. If you rely on BUSY's BOM and production planning, prototype that in Zoho Inventory first — heavier manufacturing may need Zoho Creator or a dedicated MRP alongside it." }
    ],
    faqs: [
      {
        q: "Does Zoho Inventory replace BUSY completely?",
        a: "Not on its own. BUSY combines accounting and inventory; with Zoho you normally use Zoho Inventory for stock and orders and Zoho Books for accounting and GST returns. The two sync natively, so together they cover what BUSY does, plus cloud access and online channel sync."
      },
      {
        q: "Which is cheaper for a small business?",
        a: "For one location and one or two users, BUSY's one-off edition price is usually lower over a few years. Zoho Inventory's free and Standard plans are cheaper to start with, and Zoho tends to be better value once you add users, branches and online channels. Verify current pricing on Zoho's official site and get a current BUSY quote."
      },
      {
        q: "Can Zoho Inventory handle manufacturing like BUSY?",
        a: "It handles light manufacturing through composite items and assemblies, which suits kitting and simple production. BUSY's Standard and Enterprise editions include BOM-based production planning and variance reports. If production is central to your business, test your process in Zoho first or plan for Zoho Creator or an MRP add-on."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-vs-sap-business-one",
    title: "Zoho Inventory vs SAP Business One: Which Fits a Growing Indian Business?",
    metaTitle: "Zoho Inventory vs SAP Business One (2026) | Cost, Features & Fit for SMBs",
    description:
      "SAP Business One is a full ERP with production planning; Zoho Inventory is a cloud stock and order management app that pairs with Zoho Books. We compare 2026 costs, manufacturing depth, GST handling and implementation effort.",
    keywords: [
      "Zoho Inventory vs SAP Business One",
      "SAP Business One alternative India",
      "SAP B1 cost India",
      "inventory management software for SMEs",
      "Zoho Inventory vs ERP"
    ],
    category: "Zoho Inventory",
    date: "2026-10-12",
    readMins: 8,
    excerpt:
      "SAP Business One is a true ERP with MRP and production orders — and an ERP-sized budget. Zoho Inventory plus Zoho Books covers stock, orders and GST for far less. The deciding factor is usually how much manufacturing you actually do.",
    content: [
      { type: "p", text: "Indian traders, distributors and small manufacturers often reach the same crossroads: spreadsheets and basic billing software no longer keep up with stock across godowns, and someone suggests 'moving to SAP'. For businesses of this size that usually means SAP Business One (SAP B1), SAP's ERP for small and mid-sized companies. The other option that comes up is Zoho Inventory, usually paired with Zoho Books. They are not like-for-like products, and understanding that difference saves a lot of money in either direction." },
      { type: "h2", text: "What each product actually is" },
      { type: "p", text: "SAP Business One is an integrated ERP: finance, purchasing, sales, inventory, production (bills of materials, production orders, MRP), service and reporting in one database, typically on SAP HANA or Microsoft SQL Server, deployed on-premise or hosted by a partner. Zoho Inventory is a cloud application focused on stock, warehouses, sales and purchase orders, shipping and marketplace sync. Accounting sits in Zoho Books, which shares items, contacts and transactions with Inventory natively." },
      { type: "h2", text: "Cost comparison" },
      {
        type: "table",
        head: ["Cost element", "Zoho Inventory (+ Zoho Books)", "SAP Business One"],
        rows: [
          ["Licensing model", "Per organisation per month; plan sets order, user and location limits", "Per named user: Professional (full) and Limited (role-based) licences; perpetual or subscription"],
          ["Indicative licence cost", "Inventory plans from ≈ US$29/org/month (Standard) to ≈ US$249 (Enterprise), annual billing; Books billed separately", "Partner-quoted subscriptions around US$56 (Limited) to US$108 (Professional) per user per month"],
          ["Implementation", "Typically a few weeks; partner fees modest", "Usually a multi-month project; industry figures commonly start around US$40,000 for small rollouts"],
          ["Annual maintenance", "Included in subscription", "Perpetual licences carry roughly 15–22% annual maintenance"],
          ["Infrastructure", "None (Zoho cloud)", "Server/database licences or partner-hosted cloud"],
          ["Typical 5–10 user first-year spend", "Usually low lakhs of rupees, including setup", "Indian partner estimates often run from around ₹10 lakh upward"]
        ]
      },
      { type: "note", text: "Zoho figures are its published 2026 list prices excluding 18% GST; Indian editions are priced in rupees and differ slightly. SAP does not publish B1 prices — the figures above are partner and third-party estimates and vary by licence mix, database and partner. Verify current pricing on Zoho's official site and obtain a written quote from an SAP partner before deciding." },
      { type: "h2", text: "Feature depth: where SAP B1 genuinely leads" },
      {
        type: "table",
        head: ["Area", "Zoho Inventory", "SAP Business One"],
        rows: [
          ["Multi-warehouse & bins", "Yes; bin locations on Premium and above", "Yes, with detailed bin and warehouse controls"],
          ["Batch & serial tracking", "Yes (Premium+)", "Yes"],
          ["Bills of materials", "Composite items / assemblies for light kitting", "Multi-level BOMs"],
          ["Production orders & MRP", "No native MRP; extend with Zoho Creator or third-party apps", "Native production orders and MRP planning"],
          ["GST, e-invoicing, e-way bills", "Native in Zoho Books for India", "Via India localisation and partner add-ons"],
          ["Marketplace & ecommerce sync", "Native Shopify, Amazon and other channel integrations", "Usually via partner connectors"],
          ["Customisation", "Custom fields, workflows, Deluge functions, Zoho Creator", "User-defined fields, SDK, partner add-ons"],
          ["Mobile apps", "Full iOS/Android apps included", "Mobile apps available; scope depends on setup"]
        ]
      },
      { type: "h2", text: "Choose SAP Business One if…" },
      {
        type: "ul",
        items: [
          "You run discrete or process manufacturing with multi-level BOMs, routings and MRP-driven purchasing",
          "You have 25+ heavy users across finance, production and supply chain who need one tightly controlled database",
          "Your parent company, customers or auditors require SAP specifically",
          "You have budget and internal ownership for a multi-month ERP project and ongoing partner support"
        ]
      },
      { type: "h2", text: "Choose Zoho Inventory (with Zoho Books) if…" },
      {
        type: "ul",
        items: [
          "You are a trader, distributor, D2C brand or light assembler rather than a complex manufacturer",
          "Stock across godowns, batch/expiry tracking, GST compliance and marketplace sync are the core problems",
          "You want to be live in weeks with a predictable monthly subscription",
          "You may later add Zoho CRM, Zoho People or the full Zoho One suite and want everything connected"
        ]
      },
      { type: "h2", text: "The middle ground many SMEs choose" },
      { type: "p", text: "A common pattern for growing manufacturers is Zoho Inventory and Books for stock, orders and accounting, plus a Zoho Creator app for the shop-floor piece: job cards, production entries, raw-material consumption and work-in-progress tracking that post back into Inventory. This will not replace full MRP for a complex factory, but for a unit with simple routings it often covers the real need at a fraction of an ERP budget — and can be revisited if the business genuinely outgrows it." },
      { type: "h2", text: "Our take" },
      { type: "p", text: "SAP Business One is a strong ERP and the right call when manufacturing complexity and scale demand it. Many Indian SMEs, though, evaluate SAP when what they really need is disciplined inventory, clean GST books and reliable order flow — problems Zoho Inventory and Zoho Books solve well. List your top ten operational pain points, mark which ones genuinely need MRP or production orders, and let that decide how much system you buy." }
    ],
    faqs: [
      {
        q: "Is Zoho Inventory an ERP like SAP Business One?",
        a: "Not on its own. Zoho Inventory handles stock, warehouses and orders; combined with Zoho Books for accounting (and optionally Zoho CRM and Creator) it covers much of what small businesses use an ERP for. It lacks native MRP and production orders, which SAP Business One includes."
      },
      {
        q: "How much does SAP Business One cost compared with Zoho Inventory?",
        a: "SAP does not publish B1 prices; partner quotes typically show per-user subscriptions roughly in the US$56–108 per month range plus a multi-month implementation, while Zoho Inventory is priced per organisation from about US$29 a month. Verify current pricing on Zoho's official site and get a written SAP partner quote."
      },
      {
        q: "Can Zoho Inventory handle GST e-invoicing and e-way bills?",
        a: "Yes, through Zoho Books' India edition, which generates GST-compliant invoices, e-invoices and e-way bills and shares transactions with Zoho Inventory natively."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-reorder-points-purchase-automation",
    title: "Zoho Inventory Reorder Points: How to Set Them and Automate Purchasing",
    metaTitle: "Zoho Inventory Reorder Level & Low-Stock Alerts Guide (2026) | Purchase Automation",
    description:
      "A practical guide to reorder levels in Zoho Inventory: how to calculate the right reorder point, switch on low-stock alerts, raise purchase orders through backorders, and automate replenishment with workflows and Deluge.",
    keywords: [
      "Zoho Inventory reorder point",
      "Zoho Inventory reorder level",
      "Zoho Inventory low stock alert",
      "automate purchase orders Zoho Inventory",
      "reorder point formula India"
    ],
    category: "Zoho Inventory",
    date: "2026-10-14",
    readMins: 7,
    excerpt:
      "Stockouts and dead stock usually come from the same root cause: reorder decisions made from memory. Here is how to set reorder levels in Zoho Inventory, what the product automates natively, and where a little custom logic closes the gap.",
    content: [
      { type: "p", text: "For traders, distributors and small manufacturers, purchasing is where working capital is won or lost. Order too late and you lose sales or stop a production line; order too early and cash sits on shelves. Zoho Inventory gives you the building blocks to make replenishment systematic: a reorder level on every item, low-stock notifications, purchase orders raised directly from sales orders, and automation tools for the rest. This guide walks through each one in the order we usually set them up for clients." },
      { type: "h2", text: "Step 1: Work out the right reorder point" },
      { type: "p", text: "A reorder point is the stock level at which you should place a new purchase order so that goods arrive before you run out. The standard formula is: reorder point = (average daily usage × supplier lead time in days) + safety stock. Safety stock is the buffer for demand spikes and late deliveries. Zoho itself frames reorder points around historical average demand plus safety stock, and links to a free calculator from its help pages." },
      {
        type: "table",
        head: ["Item", "Avg daily sales", "Lead time (days)", "Safety stock", "Reorder point"],
        rows: [
          ["Fast-moving SKU from a local supplier", "40 units", "3", "60", "40 × 3 + 60 = 180"],
          ["Imported component", "8 units", "30", "80", "8 × 30 + 80 = 320"],
          ["Seasonal item (off-season)", "2 units", "10", "10", "2 × 10 + 10 = 30"]
        ]
      },
      { type: "p", text: "Use the last three to six months of sales from Zoho Inventory's reports for average usage, and revisit seasonal items before peak periods such as the festive season. A reorder point set once and never reviewed is almost as risky as having none." },
      { type: "h2", text: "Step 2: Set reorder levels on items" },
      {
        type: "ul",
        items: [
          "Open an item and enter its reorder level in the Track Inventory section of the item edit page, or from the item's details page",
          "For large catalogues, add reorder levels through item import or bulk update rather than editing one item at a time",
          "Only inventory-tracked items use reorder levels, so check that Track Inventory is enabled on stock items",
          "Composite items (kits and assemblies) need reorder levels on their components as well, since those are what you actually purchase"
        ]
      },
      { type: "h2", text: "Step 3: Turn on low-stock notifications" },
      { type: "p", text: "Under Preferences > Items, enable the option to be notified when an item's quantity drops below its reorder point and choose the email address that should receive alerts. Use a shared purchasing mailbox rather than one person's inbox so alerts are not missed during leave. Low-stock views and inventory reports can then serve as the daily purchasing checklist." },
      { type: "h2", text: "Step 4: Raise purchase orders from demand with backorders" },
      { type: "p", text: "When a confirmed sales order contains items that are out of stock or already committed, Zoho Inventory shows a Backorder Now option. Selecting it creates a purchase order pre-filled with those items; you add the vendor, issue it, and once goods are received and billed the sales order returns to Confirmed for packing and shipping. Several sales orders can be backordered together using Bulk Backorder, which is useful after a sales spike. Suppliers can also ship directly to the customer as a dropshipment." },
      { type: "note", text: "While a sales order is on hold for a backorder, you cannot create packages or invoices from it, so create anything you need before backordering or after the backorder is fulfilled." },
      { type: "h2", text: "What is native and what needs automation" },
      {
        type: "table",
        head: ["Capability", "Native in Zoho Inventory?", "How to get it"],
        rows: [
          ["Reorder level per item", "Yes", "Item settings or bulk import"],
          ["Email alert when stock falls below reorder level", "Yes", "Preferences > Items"],
          ["PO created from out-of-stock sales orders", "Yes", "Backorder / Bulk Backorder"],
          ["Draft PO automatically when stock crosses reorder level", "Not as a standard setting", "Workflow rules or scheduled Deluge functions, or a Zoho Marketplace extension"],
          ["Suggested order quantity (min/max or economic order quantity)", "Not as a standard setting", "Custom fields plus a Deluge function or report"],
          ["Multi-warehouse replenishment logic", "Partly (stock is tracked per warehouse)", "Custom logic per location, or Zoho Creator for complex rules"]
        ]
      },
      { type: "h2", text: "Step 5: Automate the last mile" },
      { type: "p", text: "Most of our clients want one more step: a draft purchase order waiting for approval each morning, grouped by supplier. This is typically built with a scheduled Deluge function that reads items below their reorder level, calculates an order quantity (for example, a maximum stock level minus current stock), groups items by preferred vendor stored in a custom field, and creates draft purchase orders for a buyer to review. Keep the human approval step: automated purchasing without review can amplify bad data. Zoho Marketplace also lists extensions for automated item reorders if you prefer an off-the-shelf option; evaluate them on a test organisation first. Custom functions and schedules depend on your Zoho Inventory plan, so check your edition's limits." },
      { type: "h2", text: "Common mistakes to avoid" },
      {
        type: "ul",
        items: [
          "Setting the same reorder level for every item instead of calculating it per SKU",
          "Ignoring supplier lead-time changes, especially for imported goods",
          "Leaving opening stock or unrecorded transfers unreconciled, which makes every alert unreliable",
          "Not reviewing reorder levels for slow movers, which quietly builds dead stock"
        ]
      },
      { type: "h2", text: "Our take" },
      { type: "p", text: "Zoho Inventory's native reorder levels, alerts and backorders already remove most of the guesswork from purchasing for a typical SME. The gains from going further, with automatic draft POs and calculated order quantities, are real but only if your stock data is accurate. Clean up item masters and opening balances first, set reorder points per SKU, then automate." }
    ],
    faqs: [
      {
        q: "Does Zoho Inventory automatically create purchase orders at the reorder level?",
        a: "Not as a standard setting. It sends low-stock email notifications when items fall below their reorder level and lets you create purchase orders from out-of-stock sales orders through backorders. Fully automatic draft POs are usually built with workflows or scheduled Deluge functions, or added through a Zoho Marketplace extension."
      },
      {
        q: "How do I calculate a reorder point?",
        a: "Multiply average daily usage by supplier lead time in days, then add safety stock. For example, selling 40 units a day with a 3-day lead time and 60 units of safety stock gives a reorder point of 180."
      },
      {
        q: "Are reorder alerts available on every Zoho Inventory plan?",
        a: "Reorder levels and notifications are core inventory features, but plan limits on orders, warehouses, users and custom automation vary by edition. Verify current pricing and plan features on Zoho's official site before deciding."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-landed-cost-freight-duty-tracking",
    title: "Zoho Inventory Landed Cost: How to Track Freight, Customs Duty and Import Charges",
    metaTitle: "Zoho Inventory Landed Cost Guide (2026) | Allocate Freight & Customs Duty to Item Cost",
    description:
      "How landed cost works in Zoho Inventory: enabling it, adding freight, customs duty and clearing charges to bills, choosing value or quantity allocation, applying a separate freight bill, and checking the effect on stock valuation and margins.",
    keywords: [
      "Zoho Inventory landed cost",
      "landed cost allocation Zoho",
      "track freight and customs duty in inventory",
      "import cost tracking India",
      "Zoho Inventory item cost valuation"
    ],
    category: "Zoho Inventory",
    date: "2026-10-16",
    readMins: 7,
    excerpt:
      "If freight, customs duty and clearing charges sit in an expense account instead of your item cost, your margins are overstated. Here is how to allocate landed cost in Zoho Inventory and the mistakes we see most often.",
    content: [
      { type: "p", text: "An imported component that costs ₹200 on the supplier invoice rarely costs ₹200 by the time it reaches your shelf. Sea or air freight, customs duty, clearing agent fees, insurance and local transport all add to it. If those charges are booked as general expenses, every report that depends on item cost (gross margin by product, stock valuation, pricing decisions) is wrong. Landed cost tracking fixes this by spreading those charges across the items they relate to. Zoho Inventory supports it on bills, and it is one of the first things we switch on for importers and distributors." },
      { type: "h2", text: "What counts as landed cost" },
      {
        type: "ul",
        items: [
          "Inbound freight, courier and local transport to your warehouse",
          "Basic customs duty and other non-creditable import levies",
          "Customs clearing and forwarding agent charges, port and handling fees",
          "Transit insurance and packaging paid to bring goods in"
        ]
      },
      { type: "note", text: "Taxes you can claim back as input credit, such as IGST paid on imports where eligible, are generally not added to item cost. Confirm the treatment of each charge with your chartered accountant before configuring it." },
      { type: "h2", text: "Step 1: Switch the feature on" },
      { type: "p", text: "Go to Settings, then Preferences, then Items, and tick the option to track landed cost on items. Landed cost can only be allocated to inventory-tracked items, so check that Track Inventory is enabled on the goods you import. Then create a service item for each type of charge, for example Freight Inward, Customs Duty and Clearing Charges, each linked to the right account. Separate service items make it easy to report on how much you spend on each type of charge." },
      { type: "h2", text: "Step 2: Add landed cost to the supplier bill" },
      { type: "p", text: "Raise the purchase order as usual and convert it to a bill once goods are received. On the bill, use Add Landed Cost to enter each charge against its service item. When saving, choose Save as Open and Apply Landed Costs to allocate straight away, or save first and allocate later from the bill details page using Allocate Landed Costs. Older bills can also be edited to add and allocate charges." },
      { type: "h2", text: "Step 3: Choose an allocation method" },
      { type: "p", text: "Zoho Inventory spreads each charge across the items on the bill in proportion to either their value or their quantity, and you can adjust the calculated split before confirming. The choice changes the result considerably. Take one bill with Item A (100 units at ₹200, ₹20,000) and Item B (50 units at ₹600, ₹30,000), plus ₹6,000 of freight:" },
      {
        type: "table",
        head: ["Method", "Freight to Item A", "Freight to Item B", "Landed unit cost A", "Landed unit cost B"],
        rows: [
          ["By value", "₹2,400 (40%)", "₹3,600 (60%)", "₹224", "₹672"],
          ["By quantity", "₹4,000 (100 of 150 units)", "₹2,000 (50 of 150 units)", "₹240", "₹640"]
        ]
      },
      { type: "p", text: "As a rule of thumb, allocate customs duty and insurance by value, because they are charged on value. Allocate freight by quantity when items are similar in size and weight; if a cheap item is bulky, adjust the split manually so it carries its fair share. You can use different methods for different charges on the same bill." },
      { type: "h2", text: "Step 4: Handle freight and duty billed separately" },
      { type: "p", text: "In practice, the freight forwarder and the customs broker invoice you separately, often weeks after the supplier bill. Record each one as its own bill containing only the landed cost service items and leave it unallocated. Then open the original goods bill, choose More, then Add Landed Costs, pick the vendor and the source bill, and allocate. Any unused balance on that charges bill can be applied to other goods bills from the same shipment." },
      { type: "h2", text: "Step 5: Check the result" },
      {
        type: "ul",
        items: [
          "Open the inventory valuation report and confirm the unit cost of the affected items has moved",
          "Spot-check one shipment by hand: supplier value plus all charges should equal the total allocated stock value",
          "Compare product margins before and after; importers often find their lowest-priced items were less profitable than they looked"
        ]
      },
      { type: "h2", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "Booking freight and duty as direct expenses and never allocating them, so stock value stays understated",
          "Selling goods before late charges are allocated, which leaves the cost of goods sold on those invoices understated",
          "Using one service item for all charges, which hides how much duty versus freight you pay",
          "Allocating all charges by quantity across very different items, which distorts the cost of high-value goods"
        ]
      },
      { type: "note", text: "Feature availability and limits differ between Zoho Inventory editions and change over time. Verify current pricing and plan features on Zoho's official site, and test the workflow in a trial or sandbox organisation before going live." },
      { type: "h2", text: "Our take" },
      { type: "p", text: "For any business that imports or pays significant inbound freight, landed cost tracking is not optional; it is the difference between knowing your margins and guessing them. Zoho Inventory's bill-based approach is simple once a few habits are in place: dedicated service items per charge, a clear rule for value or quantity allocation, and a monthly check that every forwarder and broker bill has been allocated before closing the books." }
    ],
    faqs: [
      {
        q: "Can I add landed cost on a purchase order in Zoho Inventory?",
        a: "No. Landed cost is added and allocated on bills, not purchase orders. Convert the purchase order to a bill after goods are received, then add the charges there, or allocate charges from a separate freight or customs bill."
      },
      {
        q: "Which allocation methods does Zoho Inventory support for landed cost?",
        a: "Charges are allocated across the items on a bill in proportion to their value or their quantity, and you can edit the calculated amounts before confirming. Many businesses allocate duty and insurance by value and freight by quantity."
      },
      {
        q: "Should IGST on imports be added to landed cost?",
        a: "Generally not, where it is claimable as input tax credit, because recoverable tax is not part of the cost of the goods. Non-creditable duties usually are. The correct treatment depends on your GST position, so confirm it with your accountant."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-erp-vs-zoho-inventory-books-india",
    title: "Zoho ERP vs Zoho Inventory + Zoho Books: Which Should Indian Businesses Choose?",
    metaTitle: "Zoho ERP vs Zoho Inventory + Books (2026) | Pricing, Features & Fit for India",
    description:
      "Should you buy Zoho ERP or combine Zoho Inventory and Zoho Books? A practical comparison for Indian traders, distributors and manufacturers covering pricing models, manufacturing, GST, payroll and when each makes sense.",
    keywords: [
      "Zoho ERP vs Zoho Inventory",
      "Zoho ERP India pricing",
      "Zoho ERP vs Zoho Books",
      "Zoho ERP for manufacturing",
      "Zoho Inventory and Zoho Books integration"
    ],
    category: "Zoho Inventory",
    date: "2026-10-19",
    readMins: 8,
    excerpt:
      "Zoho now sells a full ERP in India, but plenty of businesses still run Zoho Inventory and Zoho Books side by side. The right answer depends on your user count, whether you manufacture, and how many processes you want in one system.",
    content: [
      { type: "p", text: "For years the standard Zoho stack for an Indian trading or distribution business was Zoho Books for accounting and GST plus Zoho Inventory for stock, orders and warehouses, connected through Zoho's native sync. Zoho ERP changes the question. It brings finance, inventory, procurement, manufacturing, payroll, POS and distribution into one product on one database. That sounds like an obvious upgrade, but it is priced and scoped differently, and for many small businesses the two-app setup is still the better buy." },
      { type: "h2", text: "What each option actually is" },
      {
        type: "ul",
        items: [
          "Zoho Books + Zoho Inventory: two separate apps that share items, contacts and transactions. Each is priced per organisation, with a set number of users included in the plan",
          "Zoho ERP: a single suite built for Indian mid-sized businesses, covering finance and GST compliance, multi-location inventory and warehouses, procurement, manufacturing orders and shop-floor production, payroll with statutory compliance, retail POS and distribution tools. It is priced per user"
        ]
      },
      { type: "h2", text: "Pricing models compared" },
      {
        type: "table",
        head: ["", "Zoho Books + Zoho Inventory", "Zoho ERP"],
        rows: [
          ["Pricing basis", "Per organisation, per app, with bundled users", "Per user per month, with a separate per-employee rate for staff who only need self-service"],
          ["Entry point", "Free tiers exist for very small businesses; paid plans scale by order volume, users and locations", "Standard: about ₹999 per user per month billed annually (₹1,399 monthly), minimum 5 users"],
          ["Higher tier", "Move each app up a plan as limits are reached", "Premium: about ₹2,499 per user per month billed annually (₹2,999 monthly)"],
          ["Transaction limits", "Order and invoice caps per plan in each app", "About 1 lakh transactions a year on Standard, up to 3 lakh on Premium"],
          ["Locations", "Varies by Inventory plan", "10 locations included, extra locations as an add-on"]
        ]
      },
      { type: "note", text: "Zoho ERP figures are from Zoho's India pricing page at the time of writing and exclude 18% GST; plan-level feature access and add-on prices should be confirmed with Zoho. Zoho Books and Zoho Inventory pricing is covered in our separate pricing guides. Always verify current pricing on Zoho's official site before budgeting." },
      { type: "p", text: "The practical effect: a business with three or four people in the back office will usually pay less for Books plus Inventory, because the minimum ERP commitment is five users. As user counts grow and you would otherwise be stacking Payroll, POS and a manufacturing workaround on top, the per-user ERP price becomes easier to justify." },
      { type: "h2", text: "Where Zoho ERP clearly wins" },
      {
        type: "ul",
        items: [
          "Manufacturing: manufacturing orders, work centres, shop-floor production, cost templates and quality inspections, which Zoho Inventory's composite items cannot replace for multi-stage production",
          "One database: no sync between apps, so stock valuation, purchases and the ledger cannot drift apart",
          "Payroll and people in the same system, including PF, ESI, professional tax and TDS",
          "Retail and distribution: POS registers, cash sessions, beat management and scheme offers for FMCG-style distribution",
          "Larger warehouse operations: unlimited bins per location on Premium and higher limits for custom reports"
        ]
      },
      { type: "h2", text: "Where Zoho Inventory + Zoho Books is still the better buy" },
      {
        type: "ul",
        items: [
          "Small teams: two to five users where the ERP minimum would mean paying for unused seats",
          "Pure trading and e-commerce: buying, stocking and selling without production, especially with marketplace and Shopify integrations",
          "Phased adoption: start with Books for GST and accounting, add Inventory once stock control becomes painful",
          "Zoho One customers: Books and Inventory are already part of the Zoho One bundle, so there may be no extra licence cost at all"
        ]
      },
      { type: "h2", text: "A simple decision guide" },
      {
        type: "table",
        head: ["Your business", "Recommended starting point"],
        rows: [
          ["Trader or distributor, under 5 back-office users", "Zoho Books + Zoho Inventory"],
          ["E-commerce brand selling on marketplaces", "Zoho Books + Zoho Inventory"],
          ["Manufacturer with BOMs, routing or job work", "Zoho ERP"],
          ["Multi-branch retailer needing POS and payroll", "Zoho ERP"],
          ["Already on Zoho One with light manufacturing", "Books + Inventory, with a Zoho Creator production app if needed"]
        ]
      },
      { type: "h2", text: "Planning a later switch" },
      { type: "p", text: "Moving from Books and Inventory to Zoho ERP is a migration, not a toggle. Items, opening stock, open sales and purchase orders, and accounting balances all need a clean cut-over date, ideally at the start of a financial year or quarter. If you expect to add production stages or payroll within the next twelve months, evaluate Zoho ERP now. Clean item codes, warehouses and chart of accounts make either path easier." },
      { type: "h2", text: "Our take" },
      { type: "p", text: "Zoho ERP is a strong option for Indian manufacturers and multi-location businesses that want one system instead of four. For smaller traders and online sellers, Zoho Books with Zoho Inventory remains the leaner, cheaper and quicker setup. As a certified Zoho partner, we map your order-to-cash and procure-to-pay flows first, then recommend the stack that fits your volumes rather than the biggest licence." }
    ],
    faqs: [
      {
        q: "Is Zoho ERP the same as Zoho One?",
        a: "No. Zoho One is a bundle of 45+ separate Zoho apps, including Books and Inventory, under one licence. Zoho ERP is a single integrated product focused on finance, supply chain, manufacturing, payroll and retail operations for Indian businesses."
      },
      {
        q: "How much does Zoho ERP cost in India?",
        a: "At the time of writing, Zoho lists Standard at about ₹999 per user per month and Premium at about ₹2,499 per user per month on annual billing, excluding GST, with a five-user minimum on Standard. Verify current pricing and inclusions on Zoho's official site."
      },
      {
        q: "Can Zoho Inventory handle manufacturing instead of Zoho ERP?",
        a: "Only simple assembly. Composite items work as a single-level recipe for kits and basic assemblies. Multi-stage production, work centres and shop-floor tracking need Zoho ERP or a custom Zoho Creator app."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-dropshipping-setup-guide",
    title: "Dropshipping in Zoho Inventory: How It Works and How to Set It Up",
    metaTitle: "Zoho Inventory Dropshipping Guide (2026) | Setup, Workflow & Limits",
    description:
      "How dropshipment works in Zoho Inventory: creating partial, complete and bulk dropships from sales orders, how the vendor purchase order and customer invoice flow, fulfilment through bills, and the limits to plan around.",
    keywords: [
      "Zoho Inventory dropshipping",
      "Zoho Inventory dropship setup",
      "dropshipment purchase order Zoho",
      "Zoho Inventory for ecommerce India",
      "dropshipping inventory software India"
    ],
    category: "Zoho Inventory",
    date: "2026-10-21",
    readMins: 7,
    excerpt:
      "Zoho Inventory can turn a confirmed sales order into a vendor purchase order that ships straight to your customer. Here is the full dropship workflow, when to use partial versus complete dropships, and the conditions that trip teams up.",
    content: [
      { type: "p", text: "Dropshipping means the goods never pass through your warehouse: you sell to the customer, your supplier ships directly to them, and you earn the margin between the two. Plenty of Indian traders, distributors and D2C brands run a hybrid model, stocking fast movers themselves and dropshipping bulky, slow-moving or made-to-order lines. Zoho Inventory supports this natively, but the workflow has a few rules that are worth understanding before you switch it on." },
      { type: "h2", text: "The dropship workflow at a glance" },
      {
        type: "table",
        head: ["Step", "What happens in Zoho Inventory"],
        rows: [
          ["1. Sales order", "Create and confirm a sales order for the customer as usual"],
          ["2. Dropship", "From the sales order, choose More, then Dropship, and pick partial or complete"],
          ["3. Purchase order", "A purchase order is created for the vendor with the customer's address as the Dropship To address"],
          ["4. Vendor ships", "Email the purchase order to the vendor, who packs and delivers to your customer"],
          ["5. Invoice", "Invoice the customer from the sales order; no package or shipment is needed on your side"],
          ["6. Bill and fulfil", "Record the vendor's bill against the dropship purchase order, which moves the sales order to Fulfilled"]
        ]
      },
      { type: "h2", text: "Partial, complete and bulk dropships" },
      {
        type: "ul",
        items: [
          "Complete dropship: the whole sales order goes to one vendor. Zoho opens a new purchase order with the items and delivery address prefilled; choose the vendor and save",
          "Partial dropship: tick only the lines the vendor will ship, and fulfil the rest from your own stock. You can come back and dropship more lines later, which suits mixed orders",
          "Bulk dropship: select several sales orders for the same customer and the same delivery address, and combine their lines into a single purchase order for one vendor"
        ]
      },
      { type: "p", text: "Dropship purchase orders appear under the sales order's Dropshipments tab, and both the Sales Orders and Purchase Orders lists have filters to separate dropships from regular stock orders. That separation matters for reporting, because a buyer reviewing open purchase orders needs to know which ones will never arrive at the warehouse." },
      { type: "h2", text: "Conditions that catch teams out" },
      {
        type: "ul",
        items: [
          "Only confirmed sales orders can be dropshipped, and only if they do not yet have invoices or packages. Decide on dropship before you invoice or pack",
          "Complete dropship is unavailable once the sales order has backorders, invoices or packages. Use partial dropship for the remaining lines instead",
          "Bulk dropship needs the same customer and the same delivery address across the selected orders",
          "Fulfilment is driven by the vendor bill, so if your accounts team records bills late, sales orders will look open longer than they really are"
        ]
      },
      { type: "h2", text: "Setting it up properly" },
      { type: "p", text: "The feature works out of the box, but a few configuration choices make it reliable at scale:" },
      {
        type: "ul",
        items: [
          "Set a preferred vendor and purchase price on items you regularly dropship, so purchase orders are faster to raise and margins are visible",
          "Use custom fields or tags to mark items as dropship-only, stock-only or either, and train the sales team on which applies",
          "Agree a purchase order email template and expected ship-by date with each dropship vendor, and ask for tracking numbers by reply",
          "Record vendor tracking details on the sales order or in a custom field so customer support can answer where-is-my-order queries without chasing the supplier",
          "If you sell on marketplaces or Shopify through Zoho Inventory's integrations, confirm how orders sync before routing them to dropship"
        ]
      },
      { type: "h2", text: "Which plan do you need?" },
      { type: "p", text: "Dropshipment and backordering are included across Zoho Inventory's plans in India, including the Free plan, so the choice of plan comes down to order volume, users and locations rather than this feature." },
      {
        type: "table",
        head: ["Plan (India)", "Approx. price per org per month, billed annually", "Orders per month", "Users", "Locations"],
        rows: [
          ["Free", "₹0", "50", "1", "1"],
          ["Standard", "₹999", "500", "3", "2"],
          ["Premium", "₹2,299", "3,000", "5", "4"],
          ["Plus", "₹4,999", "7,500", "10", "6"],
          ["Enterprise", "₹7,499", "15,000", "10", "10"]
        ]
      },
      { type: "note", text: "Prices are from Zoho's India pricing page at the time of writing, exclude 18% GST and are subject to change. Monthly billing costs more. Always verify current pricing and plan limits on Zoho's official site before budgeting." },
      { type: "h2", text: "When dropshipping in Zoho Inventory is not enough" },
      { type: "p", text: "The native flow is built around one vendor per purchase order and manual vendor communication. If you route orders automatically to the cheapest or nearest supplier, need vendors to update shipment status in a portal, or run hundreds of dropship orders a day, you will want automation on top: Zoho Flow or Deluge custom functions to raise purchase orders, or a small Zoho Creator vendor portal for tracking updates." },
      { type: "h2", text: "Our take" },
      { type: "p", text: "For most SMEs running a mixed stock and dropship catalogue, Zoho Inventory's built-in dropshipment is enough: it keeps the sale, the vendor purchase order, the invoice and the bill linked, so margins and GST records stay clean. The gains come from setup discipline: preferred vendors, clear item flags and a habit of recording bills promptly. As a certified Zoho partner, we design that workflow and add automation only where order volume justifies it." }
    ],
    faqs: [
      {
        q: "Does dropshipping in Zoho Inventory affect my stock levels?",
        a: "Dropshipped goods go from the vendor straight to the customer, so they are handled through the linked purchase order and bill rather than packed from your warehouse. Test the flow in a sandbox or trial organisation to confirm how your reports show it before going live."
      },
      {
        q: "Can I dropship part of a sales order and ship the rest myself?",
        a: "Yes. Use partial dropship to select only the lines the vendor will fulfil, then pack and ship the remaining lines from your own stock as usual."
      },
      {
        q: "Is dropshipment available on the free plan?",
        a: "Yes. At the time of writing, Zoho lists dropshipment and backordering on all Zoho Inventory plans in India, including Free, which allows 50 orders a month. Verify current plan features on Zoho's official site."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-barcode-scanning-label-printing-setup",
    title: "Zoho Inventory Barcode Setup: Generating, Printing and Scanning Labels",
    metaTitle: "Zoho Inventory Barcode Setup (2026) | Labels, Scanning & Printers",
    description:
      "A practical guide to barcodes in Zoho Inventory: choosing between SKU, EAN and UPC, enabling item barcodes, designing label templates, printing on label printers, scanning with phones or handheld scanners, and which plan you need.",
    keywords: [
      "Zoho Inventory barcode",
      "Zoho Inventory barcode label printing",
      "Zoho Inventory barcode scanner setup",
      "barcode inventory software India",
      "Zoho Inventory QR code"
    ],
    category: "Zoho Inventory",
    date: "2026-10-26",
    readMins: 7,
    excerpt:
      "Barcodes are the single biggest speed-up for receiving, picking and stock counts in Zoho Inventory. Here is how to set them up properly, from choosing the field you encode to matching label templates with your printer.",
    content: [
      { type: "p", text: "Most businesses move to Zoho Inventory for order and stock control, then discover that typing item names into every sales order, purchase receive and stock count is where the time goes. Barcodes fix that. Zoho Inventory can generate barcode and QR labels for your items, print them in bulk, and use scans to pick items automatically in transactions. The setup is not difficult, but a few early decisions determine whether it works smoothly or has to be redone later." },
      { type: "h2", text: "Step 1: Decide what the barcode encodes" },
      { type: "p", text: "Zoho Inventory lets you generate barcodes from the item's SKU, EAN, UPC or ISBN, and for tracked items, from the batch or serial number. Separately, you choose a single scanning field under Settings, Items, Preferences; EAN is the default. The field you encode and the field you scan must match, or scans will not find the item." },
      {
        type: "table",
        head: ["Encode", "Use it when", "Watch out for"],
        rows: [
          ["Manufacturer EAN/UPC", "You resell branded goods that already carry a retail barcode", "Some suppliers reuse codes across pack sizes; check before relying on them"],
          ["Your own SKU", "You manufacture, repack or kit products, or stock unbranded items", "Keep SKUs short and free of spaces so they print and scan cleanly"],
          ["Batch number", "Food, pharma, chemicals or anything with expiry dates", "Batch tracking must be switched on before you can generate these"],
          ["Serial number", "Electronics, machinery or high-value goods tracked unit by unit", "One label per unit; plan the printing workload"]
        ]
      },
      { type: "p", text: "For most Indian traders and distributors we work with, the cleanest approach is to scan by EAN where it exists, and to fill your own internal code into the EAN or SKU field for items that have none, so every item has exactly one scannable value." },
      { type: "h2", text: "Step 2: Enable item barcodes" },
      {
        type: "ul",
        items: [
          "Go to Settings, then PDF Templates, open Item Barcodes and enable item barcodes. This adds a Generate Barcode option on item pages",
          "Under Settings, Items, Preferences, set the scanning field to the same field you will encode",
          "If you need batch or serial labels, enable batch and serial tracking in the same preferences area first",
          "Clean the data before printing anything: duplicate or missing SKUs and EANs become duplicate or missing labels"
        ]
      },
      { type: "h2", text: "Step 3: Design a label template that fits your printer" },
      { type: "p", text: "Zoho ships a default linear barcode template and a QR template, both showing item name and price. In practice you will want a custom template. Templates let you set the barcode type (Code 128 is the usual choice for alphanumeric SKUs), paper size, margins, rows and columns of labels per sheet, font and barcode size, and which fields to print, such as item name, SKU, rate or organisation name." },
      { type: "note", text: "The most common printing problem is a mismatch between the template's paper size and the label size set in the printer driver. For a thermal label printer, create a custom paper size matching your roll (for example 50 x 25 mm) in both places and print one test label before running a batch." },
      { type: "p", text: "You can print from a single item with a chosen number of copies, or select many items from the Items list and print their labels together. Teams who need to print large runs on unusual label stock sometimes export items to a spreadsheet and use dedicated label software instead; that is a workaround worth knowing about, not a requirement." },
      { type: "h2", text: "Step 4: Choose how you will scan" },
      {
        type: "table",
        head: ["Option", "Good for", "Trade-off"],
        rows: [
          ["Phone camera in the Zoho Inventory app", "Small teams, stock lookups, occasional receiving", "Slower than a dedicated scanner for high-volume picking"],
          ["USB or Bluetooth handheld scanner on a PC", "Billing counters, dispatch desks, purchase receives", "Tied to a workstation; acts as a keyboard, so the cursor must be in the right field"],
          ["Rugged Android mobile computer", "Warehouses with picking, bin moves and cycle counts", "Higher hardware cost; test with the Zoho app before buying in bulk"]
        ]
      },
      { type: "p", text: "Scans select items in transactions such as sales orders and purchase receives, and the mobile app lets you scan to locate an item and check its stock. Before buying hardware, run a pilot with one scanner and your actual labels across a full receive-pick-pack cycle." },
      { type: "h2", text: "Which plan do you need?" },
      { type: "p", text: "Barcode generation and the serial and batch tracking that feed batch and serial labels sit on Zoho Inventory's higher plans. At the time of writing, Premium is the entry point for these warehouse features in India, alongside bin locations and stock counting, with Plus and Enterprise adding order volume, users and warehouses. Indicative India pricing is roughly ₹2,299 per organisation per month for Premium, billed annually, before 18% GST." },
      { type: "note", text: "Plan features and prices change. Verify current pricing and exactly which plan includes barcode generation on Zoho's official Zoho Inventory pricing page before you budget." },
      { type: "h2", text: "Our take" },
      { type: "p", text: "Barcoding is rarely a software problem; it is a data and process problem. Clean item masters, one agreed scanning field, a tested label template and a short training session for warehouse staff deliver most of the benefit. As a certified Zoho partner, we usually set up barcoding together with bin locations and batch tracking, because the three reinforce each other and are cheaper to configure once than in separate projects." }
    ],
    faqs: [
      {
        q: "Can I use my existing product barcodes in Zoho Inventory?",
        a: "Yes. Enter the manufacturer's EAN or UPC in the item's barcode field and set that field as your scanning field. You only need to print new labels for items that do not already carry a barcode."
      },
      {
        q: "Do I need a special barcode scanner?",
        a: "No. You can start with your phone camera through the Zoho Inventory mobile app. Most USB or Bluetooth scanners that work as keyboard input also work at a PC; test one with your labels before buying several."
      },
      {
        q: "Can Zoho Inventory print QR codes instead of barcodes?",
        a: "Yes. A QR code template is available alongside the standard linear barcode, and custom templates let you choose the barcode type and the fields printed on the label."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    "slug": "zoho-inventory-sales-returns-rma-credit-notes-guide",
    "title": "Zoho Inventory Sales Returns (RMA): Setup Guide for Returns, Restocking and Credit Notes",
    "metaTitle": "Zoho Inventory Sales Returns & RMA Guide (2026) | Restock, Credit Notes, Refunds",
    "description": "How to handle customer returns in Zoho Inventory: marking items returnable, creating a sales return against a sales order, receiving goods back, keeping damaged stock out of inventory, and issuing credit notes or refunds.",
    "keywords": [
      "Zoho Inventory sales return",
      "Zoho Inventory RMA",
      "Zoho Inventory credit note",
      "return management Zoho",
      "restock returned items Zoho Inventory"
    ],
    "category": "Zoho Inventory",
    "date": "2026-10-28",
    "readMins": 7,
    "excerpt": "Returns are where stock counts and customer balances quietly drift apart. Here is how Zoho Inventory's sales return flow keeps the warehouse, the books and the customer in sync, and the settings to get right first.",
    "content": [
      {
        "type": "p",
        "text": "Every business that ships physical goods deals with returns: a wrong size, a damaged carton, an order a distributor over-stocked. Handled in spreadsheets or email, returns cause two slow leaks. Stock that came back is never added to inventory, or worse, damaged units are added and later sold. And the customer's credit is tracked on the side, so accounts and sales argue about what is actually owed."
      },
      {
        "type": "p",
        "text": "Zoho Inventory has a built-in return merchandise authorisation (RMA) flow called Sales Returns. It links the return to the original sales order, separates receiving the goods from crediting the customer, and posts both to stock and accounts. Below is how it works and how we configure it for clients."
      },
      {
        "type": "h2",
        "text": "How the sales return flow works"
      },
      {
        "type": "table",
        "head": [
          "Step",
          "What happens in Zoho Inventory",
          "Effect"
        ],
        "rows": [
          [
            "1. Mark items returnable",
            "Set the returnable flag on each item (perishables can be excluded)",
            "Only eligible items can be added to a return"
          ],
          [
            "2. Create the sales return",
            "Raise it from the original sales order, choosing items, quantities and reason",
            "Documents the RMA; stock does not change yet"
          ],
          [
            "3. Receive the goods",
            "Record a receive when goods physically arrive, in one or several batches",
            "Good units are added back to stock"
          ],
          [
            "4. Separate damaged units",
            "Mark damaged or expired quantities as credit-only",
            "They are credited but never added to sellable stock"
          ],
          [
            "5. Create the credit note",
            "Generate it from the sales return",
            "Customer balance is reduced in the books"
          ],
          [
            "6. Refund or adjust",
            "Refund cash, apply the credit to open or future invoices, or raise a new order for an exchange",
            "Customer account is settled"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The key design choice is that creating a sales return only records intent. Physical stock rises only when you record the receive, which mirrors reality: a customer saying they will send something back is not the same as the box arriving at your dock."
      },
      {
        "type": "h2",
        "text": "Settings to get right before your first return"
      },
      {
        "type": "ul",
        "items": [
          "Decide which item categories are returnable and set the flag in bulk via import, rather than item by item",
          "Turn on batch or serial tracking for return receipts if you sell tracked goods, so the exact unit that came back is recorded",
          "Agree on return reasons (wrong item, damaged in transit, quality issue, excess stock) so the sales return history report is useful",
          "Define who can create returns and who can issue credit notes; separating the two is a simple internal control",
          "Write your refund policy into the process: credit for future purchases, cash refund, or exchange"
        ]
      },
      {
        "type": "h2",
        "text": "Restocking vs damaged goods"
      },
      {
        "type": "p",
        "text": "This is where most stock errors come from. If a pallet of ten comes back with three broken units, receive seven into stock and record three as credit-only. The customer is credited for all ten (if your policy allows), but your available quantity only rises by seven. If you need to track write-offs, follow up with an inventory adjustment against a damage or scrap reason so the loss is visible in reports rather than buried."
      },
      {
        "type": "h2",
        "text": "Marketplace and multi-channel returns"
      },
      {
        "type": "p",
        "text": "If you sell on Amazon, Shopify, eBay or Etsy through Zoho Inventory's integrations, record returns against the synced sales order so the restocked quantity flows back to every channel's available stock. This prevents the common problem of a returned unit sitting in the warehouse while the website still shows it as out of stock."
      },
      {
        "type": "h2",
        "text": "Limitations to plan around"
      },
      {
        "type": "ul",
        "items": [
          "Returns are raised against sales orders, so drop-shipped or manually fulfilled orders follow a different path",
          "Service items and purchase-only items cannot be returned",
          "Composite items (kits and bundles) are returned as a whole, not component by component",
          "An exchange is handled as a credit plus a new sales order, not a single swap document",
          "Returns to your own suppliers are handled through purchase-side documents such as vendor credits, not the sales return module"
        ]
      },
      {
        "type": "note",
        "text": "Feature availability and transaction limits vary by Zoho Inventory plan and region, and Zoho updates the module periodically. Verify current plan inclusions and pricing on Zoho's official Inventory pricing page, and test the full flow in a trial or sandbox organisation before going live."
      },
      {
        "type": "h2",
        "text": "GST and accounting notes for India"
      },
      {
        "type": "p",
        "text": "In India, a credit note issued against a GST invoice must carry the right tax details and be reported in your returns, and the original invoice reference matters. When Zoho Inventory is connected to Zoho Books, credit notes post to the same ledger your accountant files from, which removes the manual reconciliation step. Have your accountant review the credit note template and tax settings once before your first live return."
      },
      {
        "type": "h2",
        "text": "Getting it running"
      },
      {
        "type": "p",
        "text": "For most small and mid-sized businesses, configuring returns is a short project: item flags, tracking settings, roles, reasons, templates, and a test run with a real order. As a certified Zoho partner, we usually set it up together with reorder points and warehouse rules so returned stock is counted correctly in replenishment from day one."
      }
    ],
    "faqs": [
      {
        "q": "Does creating a sales return in Zoho Inventory add stock back immediately?",
        "a": "No. The sales return records the RMA. Stock increases only when you record a receive for the returned goods, and you can receive in multiple batches for partial returns."
      },
      {
        "q": "How do I stop damaged returns from going back into stock?",
        "a": "Mark the damaged or expired quantity as credit-only on the sales return. The customer can still be credited, but those units are not received into sellable stock. Use an inventory adjustment if you want to record the write-off explicitly."
      },
      {
        "q": "Can I refund a customer directly from a return?",
        "a": "Yes. Create a credit note from the sales return, then either record a refund from the credit note or apply the credit to the same customer's open or future invoices."
      }
    ],
    "relatedApp": {
      "label": "Zoho Inventory",
      "href": "/zoho-inventory"
    }
  },
  {
    slug: "zoho-inventory-vs-katana-mrp-manufacturers",
    title: "Zoho Inventory vs Katana: Which Suits a Small Manufacturer?",
    metaTitle: "Zoho Inventory vs Katana MRP (2026) | Features, Pricing & Fit for Manufacturers",
    description:
      "Katana is built for production planning; Zoho Inventory is built for stock and order management with light assembly. We compare manufacturing depth, accounting fit, GST readiness and 2026 pricing to help small manufacturers choose.",
    keywords: [
      "Zoho Inventory vs Katana",
      "Katana MRP alternative",
      "Katana MRP India",
      "Zoho Inventory manufacturing",
      "inventory software for small manufacturers"
    ],
    category: "Zoho Inventory",
    date: "2026-10-30",
    readMins: 7,
    excerpt:
      "Katana plans production; Zoho Inventory controls stock and orders. Which one you need depends on how complex your shop floor is and where your accounting lives.",
    content: [
      { type: "p", text: "Small manufacturers often reach the same crossroads: spreadsheets can no longer keep up with raw materials, finished goods and customer orders, and two names keep appearing on the shortlist. Katana markets itself as cloud manufacturing and inventory software for makers and brands. Zoho Inventory is an order and stock management app that handles assembly through composite items and sits inside the wider Zoho suite. They overlap, but they start from opposite ends." },
      { type: "p", text: "Katana starts from production: bills of materials, manufacturing operations, routings, and a shop floor app that operators use to start and finish tasks. Zoho Inventory starts from stock and sales: multi-warehouse inventory, purchase and sales orders, batch and serial tracking, and channel integrations, with assembly as one feature. So the first question is not which tool is better, but how much production planning you actually do." },
      { type: "h2", text: "Feature comparison" },
      {
        type: "table",
        head: ["Area", "Zoho Inventory", "Katana"],
        rows: [
          ["Bills of materials", "Composite items group components into a finished good; assemblies consume component stock", "Multi-level BOMs with operations and routings at the core of the product"],
          ["Production planning", "No native production scheduling or shop floor control; usually extended with Zoho Creator", "Manufacturing orders, operation sequencing and a shop floor app"],
          ["Batch and serial tracking", "Included on higher plans", "Batch and serial traceability included"],
          ["Warehouses", "Multiple locations, with the count set by plan", "Unlimited inventory locations"],
          ["Accounting", "Native, two-way with Zoho Books, including GST invoices, e-invoicing and e-way bills", "Integrates with QuickBooks Online and Xero"],
          ["Sales channels", "Shopify, Amazon, Etsy and others, plus Zoho Commerce", "Shopify, WooCommerce and other channels; Free plan limited to Shopify for e-commerce"],
          ["India readiness", "Indian edition priced in rupees with GST built in", "No India-specific edition; GST compliance depends on the accounting tool you connect"],
          ["Wider suite", "Shares data with Zoho CRM, Books, Creator and People; included in Zoho One", "Standalone; connects to other systems via API and integrations"]
        ]
      },
      { type: "h2", text: "When Katana makes more sense" },
      {
        type: "ul",
        items: [
          "Production is the main job: several operations per product, routings, and work centres you need to schedule",
          "You want operators to log work on a tablet with a ready-made shop floor app rather than a custom build",
          "Your accounting already runs on QuickBooks Online or Xero, which is common for brands selling into the US, UK or Australia",
          "You make products to order and need material requirements calculated from open sales orders"
        ]
      },
      { type: "h2", text: "When Zoho Inventory makes more sense" },
      {
        type: "ul",
        items: [
          "Assembly is simple: kits, bundles or single-level builds where the main challenge is stock accuracy, not scheduling",
          "You are in India and need GST-compliant invoicing, e-invoicing and e-way bills without connecting a separate accounting product",
          "You also need CRM for dealers, HR for factory staff, or custom apps, and want everything to share one data model",
          "Order volume across channels and warehouses is a bigger headache than shop floor sequencing",
          "You prefer a published per-organisation price you can budget for, rather than a sales-led quote"
        ]
      },
      { type: "h2", text: "Pricing in 2026" },
      {
        type: "table",
        head: ["", "Zoho Inventory (India)", "Katana"],
        rows: [
          ["Free tier", "Free plan: 50 orders a month, 1 user, 1 location", "Free plan: unlimited users, up to 30 SKUs after a 15-day unlimited period"],
          ["Paid tiers", "Standard about ₹999, Premium about ₹2,299, Plus about ₹4,999, Enterprise about ₹7,499 per organisation per month, billed annually", "Advantage plan on a custom annual contract; third-party trackers reported paid tiers from around $299 a month during 2026"],
          ["Pricing unit", "Per organisation, with included users, orders and locations; add-ons beyond limits", "Quote based on SKUs, modules and services such as implementation"],
          ["Taxes", "18% GST extra", "Local taxes per region"]
        ]
      },
      { type: "note", text: "Figures are taken from Zoho's Indian pricing page and from Katana's pricing page plus third-party price trackers, checked in October 2026. Katana restructured its plans during 2026 and now quotes its paid plan individually. Both vendors change plans and limits periodically, so always verify current pricing on Zoho's and Katana's official sites before budgeting." },
      { type: "p", text: "For an Indian manufacturer the totals tend to diverge quickly. A Katana setup also needs an accounting system, a GST workaround and any CRM separately, while Zoho Inventory plus Zoho Books, or Zoho One for the whole company, covers stock, finance and sales under one vendor. For a US or UK brand already on QuickBooks with complex production, Katana's higher price can be justified by the planning features it saves you from building." },
      { type: "h2", text: "A middle path many manufacturers take" },
      { type: "p", text: "If your production is moderately complex but you want to stay on Zoho, the common pattern is Zoho Inventory for stock, purchasing and fulfilment, Zoho Books for GST and costing, and a Zoho Creator app for manufacturing orders, job cards and quality checks. Creator writes component consumption and finished-goods receipts back to Inventory, so stock stays accurate while the shop floor gets a screen built for its own process. It takes more setup than Katana's ready-made app, but the result fits the factory rather than the other way round." },
      { type: "p", text: "As a certified Zoho partner, we start these projects by mapping one product's full route, from purchase of raw material to dispatch. That exercise usually makes the right tool obvious within a day, and it gives you a clean BOM structure whichever product you choose." }
    ],
    faqs: [
      {
        q: "Can Zoho Inventory be used for manufacturing?",
        a: "For light manufacturing, yes. Composite items act as a bill of materials and assemblies consume component stock while adding finished goods. It does not include production scheduling or a shop floor app, which manufacturers typically add through a Zoho Creator app."
      },
      {
        q: "Does Katana support GST in India?",
        a: "Katana has no India-specific edition. GST invoicing, e-invoicing and e-way bills depend on the accounting software you connect, and its native accounting integrations are QuickBooks Online and Xero. Confirm current integrations with Katana before choosing it for Indian operations."
      },
      {
        q: "Is Zoho Inventory included in Zoho One?",
        a: "Zoho One editions have generally included Zoho Inventory alongside CRM, Books, Creator and many other apps. Bundle contents and limits change, so check the current Zoho One app list on Zoho's official site."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "migrate-tally-to-zoho-books-india",
    title: "How to Migrate from Tally to Zoho Books: A Cutover Guide for Indian Businesses",
    metaTitle: "Migrate Tally to Zoho Books (2026) | Steps, Cutover Date & GST Checks",
    description:
      "How to move from Tally to Zoho Books without breaking your trial balance: choosing the cutover date, what to export, the correct import order, opening balances, GST checks, and what to keep in Tally.",
    keywords: [
      "migrate Tally to Zoho Books",
      "Tally to Zoho Books migration",
      "switch from Tally to Zoho Books",
      "Zoho Books opening balances",
      "Tally data import Zoho Books India"
    ],
    category: "Zoho Books",
    date: "2026-11-02",
    readMins: 7,
    excerpt:
      "A Tally migration succeeds or fails on one test: does the opening trial balance in Zoho Books match Tally, ledger by ledger? Here is the order of work that gets you there.",
    content: [
      { type: "p", text: "Moving from Tally to Zoho Books is an accounting exercise more than a software one. The files are the easy part. The real work is deciding your cutover date, cleaning ledgers before they travel, and proving afterwards that every balance landed in the right place. Zoho's India help documentation sets out the sequence, and it is worth following exactly, because later steps depend on earlier ones." },
      { type: "h2", text: "Decide the cutover date first" },
      { type: "p", text: "Every other choice follows from this one. There are two realistic options, and 1 April is usually the better of them, though you can move sooner if the reason is pressing." },
      {
        type: "table",
        head: ["", "Start of financial year (1 April)", "Mid-year switch"],
        rows: [
          ["Opening balances", "Closing trial balance at 31 March, ideally after audit adjustments", "Trial balance at the chosen migration date"],
          ["Transactions", "Optional: prior-year vouchers if you want history", "Vouchers from the start of the year, or two sets of records"],
          ["GST and TDS work", "One system for the year", "Returns assembled from two systems for that year"],
          ["Best for", "Most businesses", "Urgent moves, or a quarter-start compromise"]
        ]
      },
      { type: "p", text: "If 1 April is a few months away, use that time to prepare well, including running Zoho Books alongside Tally for a month to train the team. Once the cut-off arrives, freeze data entry in Tally. Any voucher posted afterwards changes the numbers you are reconciling against." },
      { type: "h2", text: "Clean up in Tally before you export" },
      { type: "ul", items: [
        "Merge duplicate ledgers, particularly customers and vendors entered twice",
        "Clear or explain old suspense entries and any stale advances",
        "Check GSTIN, state and registration type on every party ledger",
        "Match outstanding receivables and payables against bill-wise details",
        "Confirm stock quantities and valuation, ideally after a physical count"
      ] },
      { type: "h2", text: "Export four sets of data" },
      { type: "p", text: "TallyPrime can export to Excel, XML and other formats. Press Alt+E for masters and transactions, or Ctrl+E on an open report. You need the stock summary, master data (chart of accounts, taxes, customers, vendors, items), voucher data, and the trial balance. Excel is usually the practical choice, because you will reshape columns to fit Zoho's import files anyway." },
      { type: "h2", text: "Import in this order" },
      { type: "p", text: "Order matters, because opening balances and transactions need accounts, contacts and items to exist first." },
      { type: "ul", items: [
        "Organisation profile, tax rates, and GST settings with your 15-digit GSTIN",
        "Chart of accounts, confirming that bank accounts arrive correctly",
        "Module preferences, plus custom fields for Tally data with no Zoho equivalent",
        "Customers and vendors: Display Name, Contact Type, GST Treatment, GSTIN and Currency are mandatory",
        "Items, with Inventory Start Date set to match your opening balance date if you track stock",
        "Bank and credit card accounts not already created",
        "Opening balances under Settings, using the trial balance at the migration date",
        "Transactions if needed: projects, then purchases, then sales, then manual journals"
      ] },
      { type: "p", text: "After backdated transactions go in, open Settings, go to Opening Balances and run Sync. Zoho's documentation is clear that the trial balance only shows accurate values after this step. Try a five-row test file for each import before running the full one." },
      { type: "h2", text: "How Tally terms translate" },
      {
        type: "table",
        head: ["Tally", "Zoho Books"],
        rows: [
          ["Account Masters", "Chart of Accounts"],
          ["Sundry Debtors", "Accounts Receivable"],
          ["Sundry Creditors", "Accounts Payable"],
          ["Quotation / Proforma Invoice", "Quote"],
          ["Receipt Vouchers", "Payments Received"],
          ["Payment Vouchers", "Payments Made"],
          ["Debit Note", "Vendor Credits"]
        ]
      },
      { type: "h2", text: "The checks that prove it worked" },
      { type: "p", text: "Compare the Tally closing trial balance with the Zoho Books opening trial balance line by line. Total debits must equal total credits and the Opening Balance Adjustments account should be zero, but matching totals alone prove little, since two mapping errors can cancel out. A creditor ledger mapped to an income account can still leave a balanced trial balance." },
      { type: "ul", items: [
        "Receivable and payable ageing agrees with Tally, invoice by invoice, for open items",
        "Stock quantity and value agree with the Tally stock summary",
        "Bank balances agree with your statements at the cut-off date",
        "Test invoices apply the right tax for intra-state and inter-state supply, since contact details drive this",
        "Your first GSTR-2B reconciliation in Zoho Books ties out",
        "Opening TDS payable and carried-forward items are correct"
      ] },
      { type: "h2", text: "What not to expect to carry over" },
      { type: "p", text: "Returns already filed stay valid and do not need refiling from Zoho Books. Do not assume cost centres, batch and expiry stock details, or return history will migrate cleanly. Plan to recreate what you still need; batch tracking in particular may be better handled in Zoho Inventory. Above all, keep the Tally company intact. Companies must generally preserve books for at least eight financial years, so retain a readable copy and confirm the requirement with your CA." },
      { type: "h2", text: "What it costs" },
      { type: "p", text: "Zoho Books is priced per organisation, not per user. At the time of writing, annual-billing prices in India start at ₹749 a month for Standard (5,000 invoices a year, 3 users) and ₹1,499 for Professional (10,000 invoices, 5 users), before GST. Migration cost depends on ledger count, how many years of vouchers you bring over and whether stock is involved. Importing only opening balances and open items is far cheaper than moving years of vouchers, and for most businesses the old history is better kept in Tally." },
      { type: "note", text: "Prices were checked on Zoho's India pricing page in November 2026 and can change. Verify current pricing on Zoho's official site before budgeting. Have your CA review the cutover plan and compliance points, as this guide is general information." },
      { type: "p", text: "A straightforward single-entity move is manageable for a capable accounts team working with its CA. Multi-branch setups, heavy inventory and mid-year switches are where we more often see clients want a certified partner, mainly because mapping errors surface months later, usually at the worst time." }
    ],
    faqs: [
      {
        q: "Can I import Tally data directly into Zoho Books?",
        a: "Zoho's migration guide works through exported reports and data imported module by module, rather than a one-click Tally connection. You export masters, vouchers, stock summary and trial balance from Tally, prepare them for each Zoho Books import, and set opening balances in Settings."
      },
      {
        q: "What is the best time to move from Tally to Zoho Books?",
        a: "The start of the financial year on 1 April is usually cleanest, because opening balances match your closing books and a single year's GST and TDS records stay in one system. A mid-year switch works but needs more reconciliation, so start preparing a few months ahead."
      },
      {
        q: "Should I migrate all my old Tally vouchers?",
        a: "Usually not. Many businesses move opening balances and open receivables and payables, then keep older history in a preserved Tally company for reference and statutory retention. Bring detailed vouchers across only if you truly need them in Zoho Books reports."
      }
    ],
    relatedApp: { label: "Zoho Books", href: "/zoho-books" }
  },
  {
    slug: "zoho-books-uae-vat-corporate-tax-e-invoicing-guide",
    title: "Zoho Books in the UAE: VAT, Corporate Tax and E-Invoicing Setup Guide",
    metaTitle: "Zoho Books UAE 2026 | VAT, Corporate Tax, E-Invoicing Setup & Pricing",
    description:
      "How to set up Zoho Books for a UAE business: VAT and TRN configuration, corporate tax, the 2027 e-invoicing deadlines, appointing Zoho as your ASP, and which plan you actually need.",
    keywords: [
      "Zoho Books UAE",
      "Zoho Books e-invoicing UAE",
      "UAE e-invoicing ASP Zoho",
      "Zoho Books VAT UAE",
      "Zoho Books UAE pricing"
    ],
    category: "Zoho Books",
    date: "2026-11-04",
    readMins: 7,
    excerpt:
      "E-invoicing goes live for large UAE businesses on 1 January 2027, and the plan you are on decides whether Zoho Books can handle it. Here is what to configure, and in what order.",
    content: [
      { type: "p", text: "Zoho Books has a dedicated UAE edition with VAT and corporate tax support, and Zoho is now listed as an Accredited Service Provider (ASP) for the country's e-invoicing system. That changes the buying decision. Until recently, accounting software and e-invoicing were separate questions. In Zoho Books they can be one setup, provided you are on the right plan and your master data is clean." },
      { type: "h2", text: "The e-invoicing dates that matter" },
      { type: "p", text: "The UAE system uses a Peppol-based five-corner model. Invoices are exchanged as structured PINT-AE XML through ASPs and reported to the Federal Tax Authority (FTA). A PDF, even an emailed one, is not an e-invoice. The mandate covers B2B and B2G transactions by anyone doing business in the UAE, with narrow exclusions, and it applies whether or not you are VAT-registered." },
      {
        type: "table",
        head: ["Group", "Appoint an ASP by", "Mandatory from"],
        rows: [
          ["Annual revenue of AED 50 million or more", "30 October 2026", "1 January 2027"],
          ["Annual revenue below AED 50 million", "31 March 2027", "1 July 2027"],
          ["Government entities", "31 March 2027", "1 October 2027"]
        ]
      },
      { type: "p", text: "If you are in the first group and have not appointed an ASP, treat this as urgent, because the appointment deadline has already passed and go-live has not moved. Reported penalties include AED 5,000 per month for failing to appoint an ASP or implement the system, and AED 100 per document for e-invoicing failures, with a monthly cap." },
      { type: "note", text: "Dates and penalties reflect Ministry of Finance and FTA publications as reported in November 2026, and the first deadline has already been changed once. Confirm your position on the Ministry of Finance site and with your tax adviser. This article is general guidance, not tax advice." },
      { type: "h2", text: "Which Zoho Books plan do you need?" },
      { type: "p", text: "This is where many UAE buyers misjudge the budget. VAT starts on Standard, but corporate tax and e-invoicing both start on Professional, so a VAT-registered company preparing for 2027 should treat Professional as the realistic floor." },
      {
        type: "table",
        head: ["Plan", "AED per org/month (annual / monthly billing)", "Users", "VAT", "Corporate tax", "E-invoicing"],
        rows: [
          ["Free", "0", "1 + accountant", "No", "No", "No"],
          ["Standard", "60 / 69", "3", "Yes", "No", "No"],
          ["Professional", "90 / 129", "5", "Yes", "Yes", "Yes"],
          ["Premium", "120 / 159", "10", "Yes", "Yes", "Yes"],
          ["Elite", "280 / 349", "10", "Yes", "Yes", "Yes"],
          ["Ultimate", "660 / 799", "15", "Yes", "Yes", "Yes"]
        ]
      },
      { type: "p", text: "E-invoicing itself is metered. Zoho includes the first 100 transactions on Professional and higher, then sells non-recurring packs starting at AED 41 per 100 transactions. Larger packs cost less per transaction, so estimate your annual volume before buying. Also ask Zoho whether received vendor e-invoices draw down the same pack, because that can double your count." },
      { type: "note", text: "Prices are from Zoho's UAE pricing page in November 2026 and exclude local taxes. Zoho updates pricing periodically, so verify current pricing on Zoho's official site before budgeting." },
      { type: "h2", text: "Step 1: Get VAT foundations right" },
      {
        type: "ul",
        items: [
          "Check the organisation profile: legal name, address and emirate should match your trade licence and EmaraTax record",
          "Enter your 15-digit TRN, and mark the business as located in a designated zone if that applies",
          "Create separate tax rates for standard-rated (5%), zero-rated, exempt and out-of-scope supplies",
          "Set the VAT treatment on every customer and vendor, and record the TRN of each B2B contact",
          "Classify items as goods or services so that the VAT return and e-invoice fields populate correctly"
        ]
      },
      { type: "h2", text: "Step 2: Set up corporate tax tracking" },
      { type: "p", text: "UAE corporate tax applies at 9% on taxable income above AED 375,000, with different treatment for some free zone and small business cases. Software will not make those judgements for you. What Zoho Books gives you on Professional and above is one ledger for VAT and corporate tax work, which makes the year-end computation far easier when the chart of accounts separates non-deductible expenses and related-party transactions from day one. Agree that structure with your accountant before you import opening balances." },
      { type: "h2", text: "Step 3: Turn on e-invoicing" },
      {
        type: "ul",
        items: [
          "In Zoho Books, enter your TRN and TIN in the e-invoicing settings",
          "Log in to EmaraTax and select Zoho Software Trading LLC as your ASP",
          "Return to Zoho Books and complete the setup that connects you to Peppol",
          "Collect each customer's Peppol participant identifier and add it to the contact",
          "Map item units to the required codes, then send test invoices before go-live",
          "Decide who approves invoices before sending and who clears any that fail validation"
        ]
      },
      { type: "p", text: "The last point is easy to skip and painful later. Zoho Books shows each e-invoice's status and validation errors, but someone must own that queue daily, or a rejected invoice can sit unnoticed. Note that you must use one ASP for both issuing and receiving, so if another system also raises invoices, plan that integration early." },
      { type: "h2", text: "Common mistakes we see" },
      {
        type: "ul",
        items: [
          "Buying Standard for VAT, then needing to upgrade months later for e-invoicing",
          "Leaving contact and item data until the go-live week, when it is the slowest part of the project",
          "Assuming a sent PDF counts as compliance",
          "Running an Indian parent and UAE subsidiary in one organisation, rather than a separate UAE edition organisation with its own tax setup"
        ]
      },
      { type: "p", text: "As a certified Zoho partner, we usually start with a data review, because TRNs, Peppol IDs and item mapping take longer than the configuration itself. For businesses in the below-AED 50 million group, starting that work early in 2027 leaves room to test properly before the July deadline." }
    ],
    faqs: [
      {
        q: "Is Zoho an approved e-invoicing provider in the UAE?",
        a: "Zoho states that it is an accredited eInvoicing Service Provider recognised by the UAE Ministry of Finance. Existing Zoho Books users can appoint Zoho through EmaraTax without a separate provider. Check the Ministry's current ASP list before you appoint anyone."
      },
      {
        q: "Which Zoho Books plan includes UAE e-invoicing?",
        a: "E-invoicing is available on Professional and higher paid plans, with the first 100 transactions included. After that you buy transaction packs, starting at AED 41 per 100. The Free and Standard plans do not include it. Verify current terms on Zoho's official site."
      },
      {
        q: "Do small UAE businesses have to adopt e-invoicing?",
        a: "Businesses with annual revenue below AED 50 million fall into the second phase: appoint an ASP by 31 March 2027 and go live by 1 July 2027. Coverage is not limited to VAT-registered businesses and exclusions are narrow, so confirm your position with a tax adviser."
      }
    ],
    relatedApp: { label: "Zoho Books Implementation", href: "/zoho-books" }
  },
  {
    slug: "zoho-books-uk-making-tax-digital-guide",
    title: "Zoho Books for UK Businesses: Making Tax Digital, VAT and Which Plan You Need",
    metaTitle: "Zoho Books UK & Making Tax Digital (2026) | MTD Income Tax, VAT, Plans",
    description:
      "How Zoho Books handles Making Tax Digital for UK sole traders, landlords and VAT-registered companies: who is in scope, quarterly deadlines, penalties, plan prices in GBP and setup steps.",
    keywords: [
      "Zoho Books UK",
      "Zoho Books Making Tax Digital",
      "MTD for Income Tax software",
      "Zoho Books MTD VAT",
      "Zoho Books UK pricing"
    ],
    category: "Zoho Books",
    date: "2026-11-06",
    readMins: 6,
    excerpt:
      "MTD for Income Tax is now live, and the threshold drops again in April 2027. Here is what it asks of UK sole traders and landlords, what Zoho Books covers, and which plan is enough.",
    content: [
      { type: "p", text: "Making Tax Digital is no longer something to plan for. MTD for Income Tax became mandatory on 6 April 2026 for sole traders and landlords with qualifying income over £50,000, and HMRC reported in August that more than 436,000 people had already sent a first quarterly update. The next group joins in April 2027." },
      { type: "p", text: "Zoho Books is one of the HMRC-recognised options, and it is unusual in offering MTD for Income Tax on a free plan. This guide sets out who needs what, then how to set it up without creating a clean-up job for your accountant. Recognition means a product appears on HMRC's list; it is not an endorsement of any software." },
      { type: "h2", text: "Which MTD rules apply to you" },
      {
        type: "table",
        head: ["You are", "What applies", "Software needed"],
        rows: [
          ["Sole trader or landlord over the threshold", "MTD for Income Tax: digital records, four quarterly updates, tax return by 31 January", "MTD for Income Tax software"],
          ["VAT-registered business", "MTD for VAT: digital records and VAT returns filed through software", "MTD for VAT software or bridging"],
          ["Limited company", "MTD for VAT if registered; no MTD for Corporation Tax", "Normal CT600 filing; MTD for VAT if registered"],
          ["General partnership", "Not yet in MTD for Income Tax; expected later", "Check HMRC's latest guidance"]
        ]
      },
      { type: "h2", text: "The threshold catches people out" },
      { type: "p", text: "Qualifying income is gross self-employment income plus gross property income, before expenses, taken from an earlier tax return. It is turnover, not profit. A plumber turning over £35,000 who also collects £20,000 in rent has £55,000 of qualifying income, even if the taxable profit is far lower. Employment income does not count towards it." },
      {
        type: "table",
        head: ["Mandatory from", "Qualifying income", "Measured on"],
        rows: [
          ["6 April 2026", "Over £50,000", "2024-25 return"],
          ["6 April 2027", "Over £30,000", "2025-26 return"],
          ["6 April 2028", "Over £20,000", "2026-27 return"]
        ]
      },
      { type: "p", text: "A limited company director is not pulled in by the company's turnover, but a director who personally owns rental property can still be in scope in their own right." },
      { type: "h2", text: "Quarterly deadlines and penalties" },
      { type: "p", text: "Quarterly updates are due on 7 August, 7 November, 7 February and 7 May. You send category totals rather than individual invoices, and each update is cumulative, so a correction made later flows into the next one. An update is still required for a quarter with no income or expenses. The tax return follows by 31 January." },
      { type: "p", text: "HMRC is not applying penalty points to late quarterly updates in the 2026-27 tax year, though late tax returns still count. From 6 April 2027, each missed deadline earns a point, and four points brings a £200 penalty. Late payment penalties are separate and depend on how much is owed and for how long." },
      { type: "h2", text: "What Zoho Books covers" },
      {
        type: "ul",
        items: [
          "MTD for Income Tax: digital records, quarterly updates, adjustments and other income such as PAYE, interest and dividends, and the end-of-year submission",
          "MTD for VAT: VAT returns filed directly to HMRC",
          "Landlords: recording rental income and expenses",
          "Self Assessment reports for those not yet in scope, including SA103F and SA103S",
          "Automatic bank feeds, invoicing, expense tracking and a customer portal",
          "CIS tracking for subcontractors, plus CT600 filing on paid plans",
          "An accountant seat, so an adviser can submit returns on your behalf"
        ]
      },
      { type: "h2", text: "Zoho Books UK plans" },
      {
        type: "table",
        head: ["Plan", "Monthly billing", "Annual billing (per month)", "Users", "Invoices a year", "Corporation Tax (CT600)"],
        rows: [
          ["Free", "£0", "£0", "1 + accountant", "1,000", "£5 a year add-on"],
          ["Standard", "£12", "£10", "3", "5,000", "Included"],
          ["Professional", "£24", "£20", "5", "10,000", "Included"],
          ["Premium", "£30", "£25", "10", "25,000", "Included"],
          ["Elite", "£99", "£85", "10", "100,000", "Included"],
          ["Ultimate", "£199", "£165", "15", "100,000", "Included"]
        ]
      },
      { type: "note", text: "Prices checked on Zoho's UK pricing page in November 2026, per organisation and excluding local taxes. Plans, limits and add-ons change, and tax rules are updated, so verify current pricing on Zoho's official site and confirm your MTD position on GOV.UK or with your accountant. This guide is general information, not tax advice." },
      { type: "p", text: "A sole trader or landlord with simple books can often stay on Free. Standard suits a small limited company that wants more users and Corporation Tax filing included. Professional is worth a look if you need purchase and sales orders, multi-currency or stock. Check the plan page for your specific features, because invoice volume is rarely the limit that forces an upgrade." },
      { type: "h2", text: "Setting it up properly" },
      {
        type: "ul",
        items: [
          "Check your qualifying income on your latest return, adding self-employment and property together",
          "Choose standard or calendar update periods before you send your first update",
          "Sign up with HMRC and authorise Zoho Books through your Government Gateway login",
          "Connect bank feeds and match your categories to your tax return headings, so totals land in the right place",
          "Add your accountant and agree who sends each update",
          "Run one quarter in parallel with your old records before relying on the new process"
        ]
      },
      { type: "p", text: "If you keep records in spreadsheets, you do not necessarily have to abandon them. Bridging software can link a spreadsheet to HMRC, but it adds another step that can fail, and links between spreadsheets need to stay digital rather than retyped. Most small businesses end up better off with records in one system." },
      { type: "p", text: "One honest caution: Xero and QuickBooks have larger UK accountant communities, so ask your accountant before switching. If they are unfamiliar with Zoho Books, factor in the time they will need. We set up Zoho Books as a certified Zoho partner, and we usually start with the chart of accounts and VAT codes, since mistakes there carry into every return." }
    ],
    faqs: [
      {
        q: "Is Zoho Books compatible with Making Tax Digital?",
        a: "Yes. Zoho describes Zoho Books as HMRC-recognised for both MTD for VAT and MTD for Income Tax, including quarterly updates and the end-of-year submission. Check HMRC's current software list for your exact situation, particularly if you have several income sources or jointly owned property."
      },
      {
        q: "Can I use the free Zoho Books plan for MTD for Income Tax?",
        a: "Yes. Zoho's UK pages list MTD for Income Tax and MTD for VAT on the free plan, which covers one user plus an accountant and up to 1,000 invoices a year. It is aimed at sole traders and landlords; a growing business may need a paid plan."
      },
      {
        q: "Do limited companies need MTD for Income Tax?",
        a: "No. It applies to individuals with self-employment or property income. Companies still follow MTD for VAT if registered, and HMRC has dropped its plans for MTD for Corporation Tax. Directors with personal rental income should check their own position."
      }
    ],
    relatedApp: { label: "Zoho Books", href: "/zoho-books" }
  },
  {
    "slug": "zoho-inventory-vs-inflow-inventory",
    "title": "Zoho Inventory vs inFlow Inventory: Cost, Limits and Which to Choose",
    "metaTitle": "Zoho Inventory vs inFlow Inventory (2026) | Pricing & Feature Comparison",
    "description": "Zoho Inventory vs inFlow Inventory for 2026: plan prices, user and location limits, onboarding fees, manufacturing and serial tracking add-ons, accounting links and which business each suits.",
    "keywords": [
      "Zoho Inventory vs inFlow",
      "inFlow Inventory alternative",
      "inFlow Inventory pricing 2026",
      "Zoho Inventory comparison",
      "inventory software for small business"
    ],
    "category": "Zoho Inventory",
    "date": "2026-11-09",
    "readMins": 7,
    "excerpt": "inFlow charges more but includes unlimited orders and strong warehouse tooling; Zoho Inventory starts far lower and is priced by order volume. Here is how the two compare once add-ons and onboarding are counted.",
    "content": [
      {
        "type": "p",
        "text": "inFlow Inventory and Zoho Inventory are both aimed at small and mid-sized product businesses that have outgrown spreadsheets, and both handle purchasing, sales orders, stock across locations and barcode workflows. They are priced on very different logic, though, and that usually decides the comparison before features do."
      },
      {
        "type": "p",
        "text": "inFlow, a Canadian company, prices by team members and locations and includes unlimited orders. Zoho Inventory prices per organisation, with order volume as the main limit. The result is that the cheaper option depends heavily on how many orders you process and how many people need access."
      },
      {
        "type": "h2",
        "text": "Plan pricing at a glance"
      },
      {
        "type": "table",
        "head": [
          "",
          "Zoho Inventory (USD/org/month, annual)",
          "inFlow Inventory (USD/month, annual)"
        ],
        "rows": [
          [
            "Free / entry",
            "Free: 50 orders, 1 user, 1 location",
            "No free plan; 14-day trial"
          ],
          [
            "Tier 1",
            "Standard ≈ $29: 500 orders, 3 users, 2 locations",
            "Lite ≈ $99: 2 team members, 1 location"
          ],
          [
            "Tier 2",
            "Premium ≈ $79: 3,000 orders, 5 users, 4 locations",
            "Core ≈ $299: 5 team members, 5 locations"
          ],
          [
            "Tier 3",
            "Plus ≈ $129: 7,500 orders, 10 users, 6 locations",
            "Pro ≈ $499: 10 team members, unlimited locations"
          ],
          [
            "Tier 4",
            "Enterprise ≈ $249: 15,000 orders, 10 users, 10 locations",
            "Max ≈ $699: 20 team members, unlimited locations"
          ],
          [
            "Order limits",
            "Per plan; extra blocks of 500 orders available",
            "Unlimited sales and purchases on all plans"
          ],
          [
            "Onboarding",
            "Self-serve or through a partner",
            "One-time package around $499, required on most plans"
          ]
        ]
      },
      {
        "type": "note",
        "text": "Indicative US list prices checked in late 2026, billed annually and excluding taxes. Zoho Inventory's Indian edition is priced separately in rupees. Both vendors change plans, add-ons and promotions regularly, so verify current pricing on Zoho's official site and on inFlow's pricing page before you commit."
      },
      {
        "type": "h2",
        "text": "Where the add-ons land"
      },
      {
        "type": "p",
        "text": "Base prices only tell half the story. On inFlow, several features that product businesses rely on are paid extras on the lower plans: serial numbers and lot numbers are roughly $39 a month each, manufacturing starts around $69 a month on Lite and rises with the plan, and extra team members on Lite and Core are about $29 a month each. API access is also an add-on on the lower tiers."
      },
      {
        "type": "p",
        "text": "On Zoho Inventory, batch and serial tracking, bin locations and barcode generation are included from the Premium plan rather than sold separately. The extras you are more likely to pay for are additional order blocks, users (about $7.50 a month each on annual billing) and locations. A business with heavy order volume but few users can find Zoho's order caps the limiting factor; a business with modest volume but many staff often finds inFlow's per-member pricing climbs faster."
      },
      {
        "type": "h2",
        "text": "Feature differences that matter"
      },
      {
        "type": "table",
        "head": [
          "Area",
          "Zoho Inventory",
          "inFlow Inventory"
        ],
        "rows": [
          [
            "Accounting",
            "Native, two-way with Zoho Books; also links to Zoho CRM",
            "Integrates with QuickBooks Online and Xero via plugins"
          ],
          [
            "Ecommerce",
            "Shopify, Amazon, Etsy, eBay and Zoho Commerce connectors",
            "Shopify, WooCommerce, Amazon and others via plugins (1 included)"
          ],
          [
            "Manufacturing",
            "Composite items and assemblies; light BOM only",
            "Manufacturing add-on with bills of materials and work orders"
          ],
          [
            "Mobile and scanning",
            "Mobile apps with barcode scanning",
            "Stockroom mobile app add-on; hardware credit on new plans"
          ],
          [
            "B2B ordering",
            "Customer portal on paid plans",
            "Showroom B2B portal add-on"
          ],
          [
            "Compliance",
            "India GST, UAE VAT and other regional editions",
            "Built mainly for US, Canadian and other English-speaking markets"
          ]
        ]
      },
      {
        "type": "h2",
        "text": "When inFlow is the better fit"
      },
      {
        "type": "ul",
        "items": [
          "You process a high number of orders and do not want to manage order caps",
          "You do genuine light manufacturing and want bills of materials and work orders in the stock system",
          "Your accounts already run on QuickBooks Online or Xero and will stay there",
          "You value inFlow's hands-on onboarding and are comfortable budgeting for it"
        ]
      },
      {
        "type": "h2",
        "text": "When Zoho Inventory is the better fit"
      },
      {
        "type": "ul",
        "items": [
          "You want a low entry cost and to grow into higher plans as volume increases",
          "You use, or plan to use, Zoho Books, so stock, invoices and bills share one record",
          "You sell in India, the UAE or other markets where local tax handling matters",
          "You want inventory to connect to CRM, a storefront or Zoho One later without extra integration tools"
        ]
      },
      {
        "type": "h2",
        "text": "A quick way to compare honestly"
      },
      {
        "type": "p",
        "text": "Write down three numbers: monthly sales and purchase orders across every channel, the number of people who need logins, and the number of stock locations. Then add the features you cannot do without, typically serial or batch tracking, manufacturing and an accounting link, and price both products for twelve months including onboarding. For most small distributors and retailers under a few thousand orders a month, Zoho Inventory comes out cheaper; for high-volume operations with light manufacturing, inFlow can be competitive."
      },
      {
        "type": "p",
        "text": "Whichever you choose, clean item data is what makes the switch work. Before migrating, standardise SKUs, units of measure and opening stock by location. As a certified Zoho partner we usually run one month of transactions in parallel before cutting over, so stock counts are trusted from the first day."
      }
    ],
    "faqs": [
      {
        "q": "Is Zoho Inventory cheaper than inFlow?",
        "a": "At most small-business volumes, yes. Zoho Inventory starts with a free plan and paid plans from around $29 per organisation a month, while inFlow starts around $99 a month plus an onboarding package on most plans. inFlow can become competitive at very high order volumes because it does not cap orders. Verify current pricing with both vendors."
      },
      {
        "q": "Does inFlow Inventory work with Zoho Books?",
        "a": "inFlow's accounting connections are built around QuickBooks Online and Xero, so Zoho Books users would need a third-party connector or manual exports. If you already use Zoho Books, Zoho Inventory shares items, contacts and transactions with it natively."
      },
      {
        "q": "Can Zoho Inventory handle manufacturing like inFlow?",
        "a": "Only light assembly. Zoho Inventory's composite items let you bundle or assemble finished goods from components, but it does not offer full work orders or production scheduling. Manufacturers needing that typically add a dedicated tool, or a custom app built on Zoho Creator."
      }
    ],
    "relatedApp": {
      "label": "Zoho Inventory Implementation",
      "href": "/zoho-inventory"
    }
  },
  {
    slug: "zoho-books-australia-gst-bas-guide",
    title: "Zoho Books for Australian Businesses: GST, BAS and Which Plan You Need",
    metaTitle: "Zoho Books Australia (2026) | GST, BAS, eInvoicing & AUD Pricing",
    description:
      "How Zoho Books handles Australian GST and BAS, what it does not cover (payroll and STP), Peppol eInvoicing, AUD plan prices and a practical setup sequence for small businesses.",
    keywords: [
      "Zoho Books Australia",
      "Zoho Books BAS",
      "Zoho Books GST Australia",
      "Zoho Books pricing AUD",
      "Peppol eInvoicing Zoho Books"
    ],
    category: "Zoho Books",
    date: "2026-11-11",
    readMins: 6,
    excerpt:
      "Zoho Books has a dedicated Australian edition with GST and BAS built in, even on the free plan. The gaps are just as important to know: payroll, and how your BAS actually reaches the ATO.",
    content: [
      { type: "p", text: "Most Australian small businesses compare Xero and MYOB, and maybe QuickBooks. Zoho Books rarely makes the first shortlist, yet it has a dedicated Australian edition, prices in AUD that include GST, and BAS reporting from the free plan up. For businesses already using Zoho CRM or Inventory, or running entities in more than one country, it is worth a serious look." },
      { type: "p", text: "This guide covers what the Australian edition does for GST and BAS, where you will need another tool, what each plan costs, and how to set it up so your BAS agent is not left untangling it at quarter end." },
      { type: "h2", text: "GST and BAS basics Zoho Books has to handle" },
      {
        type: "ul",
        items: [
          "GST is charged at 10%, and registration is required once GST turnover reaches $75,000 ($150,000 for non-profits)",
          "Most small businesses lodge a quarterly BAS; businesses with GST turnover of $20 million or more must report monthly",
          "Businesses under $10 million turnover can use Simpler BAS, which reports only total sales (G1), GST on sales (1A) and GST on purchases (1B)",
          "You can account for GST on a cash or accrual basis, subject to ATO eligibility rules"
        ]
      },
      { type: "p", text: "In Zoho Books you set your GST registration details, reporting period and accounting basis in the tax settings, apply tax rates to items, customers and vendors, and the BAS report is built from posted transactions. The Australian edition supports both full BAS and Simpler BAS, adjustments, marking a return as filed and recording the GST payment, so the ledger matches what you lodged." },
      { type: "note", text: "Confirm the lodgement route before you rely on it. Zoho Books generates the BAS figures; check with Zoho or your BAS agent whether your setup lodges directly to the ATO or whether you transfer the figures through ATO Online services or your agent's portal. ATO rules also change, so confirm thresholds with the ATO or a registered tax or BAS agent." },
      { type: "h2", text: "What Zoho Books does not do in Australia" },
      { type: "p", text: "The biggest gap is payroll. Zoho Books does not run Australian payroll or Single Touch Payroll reporting, and Zoho's own payroll product is not offered for Australia. If you have employees, you will need an STP-enabled payroll tool and a routine for posting payroll journals or summaries into Zoho Books. For a team of a few staff that is a short monthly task; for larger payrolls, factor it into the comparison with Xero or MYOB, which bundle payroll." },
      { type: "p", text: "Bank feeds are the second thing to check. Automatic feeds are available from the Standard plan through a bank feeds provider, while the free plan relies on importing statements. Confirm your bank and card providers are supported during the trial, not after migration." },
      { type: "h2", text: "Peppol eInvoicing" },
      { type: "p", text: "Australia's eInvoicing framework runs on the Peppol network, and Zoho Books connects to it through an accredited access point. At the time of writing the feature is in early access: you request enablement from Zoho's Australian support team, verify your ABN, and your organisation name must match the Australian Business Register. Receiving eInvoiced bills from suppliers requires the Professional plan or higher. If you sell to government agencies or large enterprises that prefer eInvoices, enable it early and test with one customer first." },
      { type: "h2", text: "Zoho Books Australia plans and prices" },
      {
        type: "table",
        head: ["Plan", "Price (AUD/org/month, billed annually, incl. GST)", "Users", "What it adds"],
        rows: [
          ["Free", "$0 (revenue under $50,000 a year)", "1 + accountant", "Invoicing, GST tracking, BAS generation, bank reconciliation"],
          ["Standard", "$16.50", "3", "Bank feeds, progress and retention invoicing, custom fields"],
          ["Professional", "$33", "5", "Bills, sales and purchase orders, multi-currency, stock tracking, projects"],
          ["Premium", "$44", "10", "Budgeting, fixed assets, cash flow forecasting, vendor portal"],
          ["Elite", "$181.50", "10", "Advanced inventory: warehouses, serial and batch tracking, bin locations"],
          ["Ultimate", "$319", "15", "Custom modules and advanced analytics"]
        ]
      },
      { type: "note", text: "Prices are taken from Zoho's Australian pricing page in late 2026 and include GST. Monthly billing costs more, and add-ons such as extra users, locations and expense claims are charged separately. Zoho updates pricing periodically, so verify current rates on Zoho's official Australian site." },
      { type: "p", text: "For most service businesses, Standard is the realistic starting point because it adds bank feeds. Trading businesses that issue purchase orders or hold stock should start at Professional. Elite only makes sense if you need multi-warehouse or serial tracking inside Books; many growing product businesses get better value pairing Professional with Zoho Inventory." },
      { type: "h2", text: "A practical setup sequence" },
      {
        type: "ul",
        items: [
          "Agree your chart of accounts and GST codes with your accountant or BAS agent before importing anything",
          "Set the GST basis (cash or accrual) and reporting period to match your existing ATO registration",
          "Import contacts with ABNs, then items with the correct tax treatment (taxable, GST-free, input-taxed)",
          "Enter opening balances as at a quarter end, so your first BAS in Zoho Books is a full period",
          "Connect bank feeds and build bank rules for recurring transactions",
          "Run the first BAS in parallel with your old system and reconcile the two before you switch over"
        ]
      },
      { type: "p", text: "Starting at a quarter boundary is the single biggest time saver; a mid-quarter cutover means splitting one BAS across two systems. As a certified Zoho partner working with Australian clients, we also set up the payroll journal routine and give your BAS agent accountant access on day one, so the first lodgement is a review rather than a rebuild." }
    ],
    faqs: [
      {
        q: "Does Zoho Books support BAS in Australia?",
        a: "Yes. The Australian edition tracks GST on transactions and generates both full BAS and Simpler BAS reports, including on the free plan. You can record adjustments, mark the return as filed and record the GST payment. Confirm with Zoho or your BAS agent how the figures will be lodged with the ATO for your setup."
      },
      {
        q: "Can I run payroll and Single Touch Payroll in Zoho Books?",
        a: "No. Zoho Books does not include Australian payroll or STP reporting. Businesses with employees use a separate STP-enabled payroll product and post payroll journals or summaries into Zoho Books each pay cycle."
      },
      {
        q: "How much does Zoho Books cost in Australia?",
        a: "As of late 2026, Zoho Books Australia has a free plan for businesses with revenue under $50,000 a year, then paid plans from about A$16.50 per organisation per month (Standard) to A$319 (Ultimate), billed annually and including GST. Verify current pricing on Zoho's official Australian site."
      }
    ],
    relatedApp: { label: "Zoho Books Implementation", href: "/zoho-books" }
  },
  {
    slug: "zoho-inventory-fifo-vs-weighted-average-cost-valuation",
    title: "Zoho Inventory Valuation: FIFO vs Weighted Average Cost Explained",
    metaTitle: "Zoho Inventory FIFO vs Weighted Average Cost (2026) | Valuation Method Guide",
    description:
      "Zoho Inventory lets you value stock using FIFO or Weighted Average Cost, set per item. See how each method changes COGS, margins and closing stock, where the setting lives, and how to choose before you create items.",
    keywords: [
      "Zoho Inventory FIFO",
      "Zoho Inventory weighted average cost",
      "Zoho Inventory valuation method",
      "FIFO vs WAC inventory India",
      "Zoho Inventory COGS"
    ],
    category: "Zoho Inventory",
    date: "2026-11-13",
    readMins: 6,
    excerpt:
      "The valuation method decides what your cost of goods sold and closing stock look like every month. In Zoho Inventory it is chosen per item at creation, so it is worth deciding before you import your catalogue.",
    content: [
      { type: "p", text: "Every time you sell a unit, your system has to decide what that unit cost you. When purchase prices are stable it barely matters. When they move, because of supplier increases, currency swings or freight, the method you choose changes your reported gross margin, your stock value on the balance sheet and the item-level profitability reports your team relies on." },
      { type: "p", text: "Zoho Inventory supports two methods: FIFO (First In, First Out) and Weighted Average Costing (WAC), which Zoho describes as a moving average. Here is how they differ, how Zoho applies them, and how we help clients choose." },
      { type: "h2", text: "How the two methods work" },
      { type: "p", text: "FIFO assumes the oldest stock is sold first. Each sale consumes the earliest purchase lots at their actual cost until that lot runs out, then moves to the next lot. Closing stock is therefore valued at your most recent purchase prices." },
      { type: "p", text: "WAC divides the total value of stock on hand by the total quantity on hand and uses that average for each sale. In Zoho Inventory the average is recalculated whenever new stock arrives at a different cost. One detail from Zoho's documentation matters for low-stock items: when quantity on hand reaches zero, the previous average is discarded and the next purchase sets a fresh WAC." },
      { type: "h2", text: "A worked example" },
      { type: "p", text: "Say you buy 100 units at ₹200, then another 100 units at ₹260 after a supplier price increase. You then sell 120 units at ₹350 each, for revenue of ₹42,000." },
      {
        type: "table",
        head: ["Figure", "FIFO", "Weighted Average"],
        rows: [
          ["Cost per unit used", "100 at ₹200, then 20 at ₹260", "₹230 average (₹46,000 / 200 units)"],
          ["Cost of goods sold", "₹25,200", "₹27,600"],
          ["Gross profit", "₹16,800", "₹14,400"],
          ["Closing stock (80 units)", "₹20,800 (at ₹260)", "₹18,400 (at ₹230)"],
          ["Total cost accounted for", "₹46,000", "₹46,000"]
        ]
      },
      { type: "p", text: "Neither method creates or loses money. Total cost is the same; the methods only decide how much of it lands in this period's COGS versus closing stock. With rising prices, FIFO shows higher profit now and a higher stock value. WAC smooths the swing and reports a more conservative margin." },
      { type: "h2", text: "How Zoho Inventory applies the method" },
      {
        type: "ul",
        items: [
          "The method is stored per item. It is assigned when the item, variant or composite item is created",
          "You can set an organisation-wide default under Settings, then Items, Default Inventory Valuation Method. Zoho added this in its April and May 2026 updates",
          "The default is also used when items are imported or created through the API without a valuation method specified",
          "Item-level profit margin estimates use the item's method, for items with inventory tracking enabled",
          "Zoho's FIFO option under auto batch assignment is a separate setting: it decides which batch ships first, not how cost is calculated"
        ]
      },
      { type: "note", text: "Changing the method on an item that already has transactions is not a simple toggle, and users on Zoho's community forum report existing items defaulting to FIFO when the setting was introduced. Confirm the current behaviour with Zoho support before you rely on changing it later, and decide before importing your catalogue." },
      { type: "h2", text: "Backdated entries and negative stock" },
      { type: "p", text: "Both methods are sensitive to transaction order. If a purchase bill is entered with an earlier date than a sale already recorded, Zoho recalculates cost for the later transactions, so last month's COGS can move. If you sell before recording the purchase, stock goes negative and the sale is costed once the purchase arrives. Teams that enter bills late should agree a cut-off routine with their accountant, otherwise reports already shared with management will change." },
      { type: "h2", text: "Which method should you choose?" },
      { type: "p", text: "In India, AS 2 and Ind AS 2 permit FIFO or weighted average cost for most inventories, so both are acceptable. Discuss the choice with your chartered accountant and keep it consistent year to year. As a starting point:" },
      {
        type: "ul",
        items: [
          "Choose FIFO for perishables, batch or expiry-tracked goods, and businesses where item margins must reflect actual lot costs",
          "Choose WAC for commodities, raw materials and high-volume items bought repeatedly at fluctuating prices, where smoothing helps pricing decisions",
          "Use one method consistently unless there is a clear reason; mixed methods make item margin reports harder to compare",
          "If you import, enable landed cost tracking as well, so freight and duty flow into whichever cost method you use"
        ]
      },
      { type: "h2", text: "Where Zoho Books comes in" },
      { type: "p", text: "When Zoho Inventory is connected to Zoho Books, the cost of goods sold and inventory asset values flow into your ledger. That means the method you set in Inventory directly shapes your profit and loss statement and balance sheet. Run the inventory valuation report alongside the Books stock account at each month-end to make sure they agree." }
    ],
    faqs: [
      {
        q: "Does Zoho Inventory support FIFO?",
        a: "Yes. Zoho Inventory supports FIFO and Weighted Average Costing. The method is assigned per item when it is created, and you can set a default for new items under Settings, then Items, Default Inventory Valuation Method."
      },
      {
        q: "Can I use different valuation methods for different items?",
        a: "Yes. Because the method is stored at item level, you can value perishables on FIFO and bulk raw materials on WAC in the same organisation. Agree the policy with your accountant and apply it consistently."
      },
      {
        q: "Is LIFO available in Zoho Inventory?",
        a: "No. Zoho Inventory offers FIFO and Weighted Average Costing. LIFO is not permitted under AS 2 or Ind AS 2 in India, or under IFRS, so most businesses we work with would not use it anyway."
      }
    ],
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" }
  },
  {
    "slug": "zoho-inventory-transfer-orders-stock-transfer-guide",
    "title": "Zoho Inventory Transfer Orders: Moving Stock Between Warehouses Without Losing Track",
    "metaTitle": "Zoho Inventory Transfer Orders (2026) | Stock Transfer, In-Transit & GST Guide",
    "description": "How transfer orders work in Zoho Inventory: initiating versus instant transfers, in-transit stock, batch and serial items, approvals, and the GST and e-way bill questions Indian businesses with multiple branches need to settle first.",
    "keywords": [
      "Zoho Inventory transfer order",
      "Zoho Inventory stock transfer",
      "transfer stock between warehouses Zoho",
      "Zoho Inventory in transit stock",
      "branch stock transfer GST India"
    ],
    "category": "Zoho Inventory",
    "date": "2026-11-16",
    "readMins": 7,
    "excerpt": "Transfer orders are how stock moves between your warehouses in Zoho Inventory. Used properly they keep both locations accurate while goods are on the road; used loosely they create phantom stock and GST headaches.",
    "content": [
      {
        "type": "p",
        "text": "Once a business runs more than one warehouse, stock starts moving between them: a factory sends finished goods to a depot, a central store replenishes branches, a retail outlet returns slow movers. If those movements are recorded as an adjustment in one place and another adjustment somewhere else, nobody can tell what is actually on the truck. Zoho Inventory's transfer orders exist to record the movement as one document with a source, a destination and a status."
      },
      {
        "type": "h2",
        "text": "Before you start"
      },
      {
        "type": "p",
        "text": "You need at least two warehouses or locations set up in Zoho Inventory before the transfer order module is useful. Each Zoho Inventory plan includes a set number of locations, with extra locations available as a paid add-on, so check your plan's allowance before adding depots. Plan limits and add-on prices change, so verify them on Zoho's official Inventory pricing page."
      },
      {
        "type": "h2",
        "text": "Two ways to record a transfer"
      },
      {
        "type": "table",
        "head": [
          "Option",
          "What happens",
          "Use it when"
        ],
        "rows": [
          [
            "Initiate Transfer",
            "The order moves to In Transit. Stock leaves the source, and the destination records receipt later with Mark as Received and a receive date",
            "Goods travel for hours or days, by your own vehicle or a transporter"
          ],
          [
            "Transfer and Receive",
            "Stock moves from source to destination immediately",
            "Same-site moves, very short trips, or recording a transfer that already happened"
          ]
        ]
      },
      {
        "type": "p",
        "text": "The In Transit status is the reason to use transfer orders at all. It shows exactly which goods have left one site and not yet arrived at the other, so a branch manager cannot sell stock that is still on the road, and a shortfall on arrival is visible against a specific document instead of disappearing into a month-end variance."
      },
      {
        "type": "h2",
        "text": "Rules worth knowing"
      },
      {
        "type": "ul",
        "items": [
          "One source and one destination per order. Zoho's knowledge base confirms you cannot split a single transfer order across multiple warehouses, so a central store supplying five branches raises five orders",
          "Serial-tracked items need the specific serial numbers selected, matching the quantity being moved",
          "Batch-tracked items need the source batch chosen and, where relevant, a destination batch reference, with batch quantities adding up to the order quantity",
          "Shipment tracking through the AfterShip integration needs a tracking number and an order in In Transit",
          "Approvals can be switched on under Settings, Preferences, Approvals, so transfers above routine levels are reviewed before stock moves"
        ]
      },
      {
        "type": "h2",
        "text": "With approvals switched on"
      },
      {
        "type": "p",
        "text": "The flow becomes: the requester saves and submits the transfer order, an approver approves and initiates the transfer, and the receiving side marks it as transferred or received. Rejected orders can be corrected and resubmitted. This is useful when branches request stock from a central warehouse, because the warehouse team controls what actually leaves."
      },
      {
        "type": "h2",
        "text": "The GST question for Indian businesses"
      },
      {
        "type": "p",
        "text": "Transfer orders are an inventory document. Whether a particular movement also needs a tax invoice, a delivery challan or an e-way bill is a GST question, and the answer depends on how your locations are registered."
      },
      {
        "type": "table",
        "head": [
          "Scenario",
          "Typical GST treatment",
          "What to plan in Zoho"
        ],
        "rows": [
          [
            "Warehouses under the same GSTIN (usually the same state)",
            "Generally not a supply; goods usually move on a delivery challan, with an e-way bill where the consignment value crosses the threshold (commonly ₹50,000)",
            "Confirm how your setup generates the e-way bill for transfers; some teams raise a delivery challan for this"
          ],
          [
            "Locations under different GSTINs (usually different states)",
            "Treated as supply between distinct persons, so a tax invoice is normally required even though both sides belong to the same company",
            "Decide whether to model the branch as a separate organisation or location and how the transfer invoice and input credit will be recorded in Zoho Books"
          ]
        ]
      },
      {
        "type": "note",
        "text": "This is general guidance, not tax advice. GST rules, e-way bill thresholds and Zoho's transfer features change, so confirm the treatment for your locations with your chartered accountant and check current behaviour in your Zoho edition before go-live."
      },
      {
        "type": "p",
        "text": "Users on Zoho's community forum have asked for e-way bill generation directly from stock transfers within the same GSTIN, which tells you this is an area to test, not assume. Settling it at design stage avoids reworking documents after your first inter-branch dispatch."
      },
      {
        "type": "h2",
        "text": "Habits that keep multi-warehouse stock accurate"
      },
      {
        "type": "ul",
        "items": [
          "Always use Initiate Transfer for anything that travels, so in-transit stock is visible",
          "Receive on arrival, not at month-end. A transfer sitting in transit for weeks usually means goods were received without the system being updated",
          "Count and note shortages on receipt, then raise an adjustment against the receiving warehouse with a clear reason",
          "Review open in-transit transfers weekly as part of your stock control routine",
          "Use reorder points per warehouse so branch replenishment requests are driven by real stock levels"
        ]
      },
      {
        "type": "p",
        "text": "As a certified Zoho partner, we design the warehouse and location structure, configure approvals and transfer workflows, and work with your accountant on the GST treatment for each branch, so stock movements and tax documents line up from day one."
      }
    ],
    "faqs": [
      {
        "q": "Can one transfer order move stock to several warehouses?",
        "a": "No. A Zoho Inventory transfer order has one source and one destination warehouse. To supply several branches, create one transfer order per destination."
      },
      {
        "q": "Does a transfer order reduce stock at the source immediately?",
        "a": "When you choose Initiate Transfer, the order goes into In Transit and the destination records receipt later with Mark as Received. Transfer and Receive moves the stock to the destination right away. Use the in-transit flow for anything that physically travels."
      },
      {
        "q": "Do I need a GST invoice for stock transfers between branches?",
        "a": "It depends on registration. Transfers between locations under different GSTINs are generally treated as supplies and need a tax invoice; movements within the same GSTIN usually travel on a delivery challan, with an e-way bill above the value threshold. Confirm with your chartered accountant for your specific setup."
      }
    ],
    "relatedApp": {
      "label": "Zoho Inventory Implementation",
      "href": "/zoho-inventory"
    }
  },
  {
    "slug": "zoho-inventory-vs-unleashed",
    "title": "Zoho Inventory vs Unleashed: Which Inventory System Fits a Growing Product Business?",
    "metaTitle": "Zoho Inventory vs Unleashed (2026) | Pricing, Order Limits & Manufacturing Compared",
    "description": "Zoho Inventory and Unleashed both target growing wholesalers and makers, but they price very differently. A 2026 comparison of plans, order limits, manufacturing depth, accounting integration and who each one suits.",
    "keywords": [
      "Zoho Inventory vs Unleashed",
      "Unleashed alternative",
      "Unleashed inventory pricing",
      "inventory software for wholesalers",
      "Zoho Inventory comparison",
      "inventory management Australia UK"
    ],
    "category": "Zoho Inventory",
    "date": "2026-11-18",
    "readMins": 7,
    "excerpt": "Unleashed is a capable inventory platform with a price tag to match, and its base plans include far fewer sales orders than most buyers expect. Here is how it stacks up against Zoho Inventory on cost, depth and fit.",
    "content": [
      {
        "type": "p",
        "text": "Unleashed is one of the names that comes up most often when wholesalers, distributors and small manufacturers in Australia, New Zealand and the UK start shopping for proper inventory software. It has a strong reputation for stock control, purchasing and light production, and it pairs well with Xero and QuickBooks Online. Zoho Inventory competes for the same buyers from a different starting point: a lower entry price, order-based plans, and a direct path into the wider Zoho suite. This comparison focuses on the questions that usually decide the choice: what you will actually pay, how much manufacturing you need, and what your accounting stack looks like."
      },
      {
        "type": "h2",
        "text": "Pricing: two very different models"
      },
      {
        "type": "p",
        "text": "Zoho Inventory prices per organisation, with each plan defined mainly by how many orders you process each month. Unleashed prices per subscription with a set number of users and a small monthly sales order allowance, then sells upgrades for more orders, users, integrations and modules."
      },
      {
        "type": "table",
        "head": [
          "",
          "Zoho Inventory",
          "Unleashed"
        ],
        "rows": [
          [
            "Entry paid plan",
            "Standard, about US$29/org/month billed annually",
            "Core, A$449/month or A$4,939/year (list)"
          ],
          [
            "Next tier",
            "Premium about US$79, Plus about US$129, Enterprise about US$249 per month",
            "Pro, A$819/month or A$9,009/year (list)"
          ],
          [
            "Orders included",
            "500 to 15,000 per month depending on plan",
            "100 sales orders per month on Core and Pro"
          ],
          [
            "More orders",
            "Add-on order blocks or move up a plan",
            "Order upgrades, e.g. 500 orders A$70/month, 1,500 A$200/month, unlimited A$490/month"
          ],
          [
            "Users included",
            "Set per plan, extra users as a low-cost add-on",
            "3 on Core, 5 on Pro; extra users about A$69 to A$79/month each"
          ],
          [
            "Free option",
            "Free plan (50 orders/month, 1 user)",
            "14-day free trial, no free plan"
          ],
          [
            "Onboarding",
            "Self-serve, or a Zoho partner",
            "Paid onboarding packages, from about A$449 self-service to about A$7,999 full onboarding"
          ]
        ]
      },
      {
        "type": "note",
        "text": "Zoho figures are indicative 2026 USD list prices billed annually; Unleashed figures are its published Australian list prices excluding GST at the time of writing, and Unleashed sometimes runs promotional discounts. Both vendors price differently by region and change plans periodically. Always verify current pricing on Zoho's and Unleashed's official sites before deciding."
      },
      {
        "type": "p",
        "text": "The practical takeaway: a business processing 1,000 sales orders a month fits comfortably inside a mid-tier Zoho Inventory plan, while on Unleashed it needs a Core or Pro subscription plus an order upgrade. Over a year, the gap between the two is often several thousand dollars before any add-on modules are counted."
      },
      {
        "type": "h2",
        "text": "Manufacturing and production depth"
      },
      {
        "type": "p",
        "text": "This is where Unleashed earns its price. It supports bills of materials, assemblies and production through its Production and Manufacturing module, which is included on Pro and available as an add-on on Core. Its Advanced Inventory Manager and Warehouse Management and Multi-Bin features (also bundled on Pro) give tighter control for businesses with complex stock movements."
      },
      {
        "type": "p",
        "text": "Zoho Inventory handles light manufacturing through composite items and assemblies: you define the components, build the finished item, and stock levels update on both sides. That covers kitting, bundling and simple assembly well. It is not a full MRP system, so it does not do capacity planning or multi-level work orders with routing. If production scheduling is central to your business, a dedicated manufacturing tool, or Zoho Inventory paired with a custom Zoho Creator app, is worth considering."
      },
      {
        "type": "h2",
        "text": "Accounting and the wider stack"
      },
      {
        "type": "ul",
        "items": [
          "Unleashed is designed to sit alongside an external accounting package, most commonly Xero or QuickBooks Online, with a limited number of basic integrations included per plan and extra integrations charged monthly",
          "Zoho Inventory shares its data model with Zoho Books, so items, contacts, invoices and bills flow between them natively without a connector to maintain",
          "Zoho Inventory also connects to Zoho CRM, Zoho Commerce and marketplaces such as Shopify and Amazon, and it is included in Zoho One for businesses that want CRM, finance and HR in one licence",
          "For Indian businesses, Zoho Inventory supports GST invoicing and e-way bills natively, while Unleashed is built primarily for ANZ, UK and North American tax environments"
        ]
      },
      {
        "type": "h2",
        "text": "Which should you choose?"
      },
      {
        "type": "p",
        "text": "Unleashed is a good fit if you are a manufacturer or distributor in Australia, New Zealand or the UK, you are committed to Xero or QuickBooks, production with bills of materials is a daily activity, and the budget allows for the Pro tier plus order upgrades and onboarding."
      },
      {
        "type": "p",
        "text": "Zoho Inventory is usually the better fit if order volume is high relative to budget, your manufacturing is light assembly or kitting, you want inventory, accounting and CRM on one platform, or you operate across several countries including India or the UAE where Zoho has strong local tax support."
      },
      {
        "type": "p",
        "text": "As a certified Zoho partner, we often run a short fit assessment before a decision: real monthly order counts, the production steps you actually perform, and the integrations you cannot live without. Those three numbers usually settle the comparison faster than any feature list."
      }
    ],
    "faqs": [
      {
        "q": "Is Zoho Inventory cheaper than Unleashed?",
        "a": "For most small and mid-sized businesses, yes. Zoho Inventory's paid plans start at roughly US$29 per organisation per month billed annually and include hundreds to thousands of orders, while Unleashed's Core plan lists at A$449 a month with 100 sales orders included and paid upgrades beyond that. Verify current pricing on both vendors' official sites, as promotions and regional pricing vary."
      },
      {
        "q": "Can Zoho Inventory handle manufacturing like Unleashed?",
        "a": "Zoho Inventory handles light manufacturing such as assemblies, kits and bundles through composite items. Unleashed goes further with bills of materials and a dedicated production module. If you need full production planning, look at a specialised manufacturing tool or a custom build on Zoho Creator alongside Zoho Inventory."
      },
      {
        "q": "Can I migrate from Unleashed to Zoho Inventory?",
        "a": "Yes. Products, customers, suppliers, opening stock by warehouse and open orders can be exported from Unleashed and imported into Zoho Inventory. The key is to pick a clean cutover date, reconcile stock values with your accountant, and map units, price lists and batch or serial data carefully before going live."
      }
    ],
    "relatedApp": {
      "label": "Zoho Inventory Implementation",
      "href": "/zoho-inventory"
    }
  },
  {
    slug: "tds-in-zoho-books-india-setup-guide",
    title: "TDS in Zoho Books: Setup, Vendor Mapping and the Income Tax Act 2025 Changes",
    metaTitle: "TDS in Zoho Books (2026) | Setup, Section 393 Changes & Higher-Rate Vendors",
    description:
      "How to set up and run TDS in Zoho Books for Indian businesses in 2026: TDS rates, vendor mapping, customer-deducted TDS, higher-rate deductions, and what changed when the Income Tax Act 2025 took effect on 1 April 2026.",
    keywords: [
      "TDS in Zoho Books",
      "Zoho Books TDS setup",
      "Zoho Books Section 393",
      "Income Tax Act 2025 TDS Zoho Books",
      "Zoho Books TDS receivable",
      "Zoho Books 206AB"
    ],
    category: "Zoho Books",
    date: "2026-11-20",
    readMins: 7,
    excerpt:
      "TDS mistakes rarely show up until a vendor complains about a mismatch in their tax credit statement. Here is how to configure TDS in Zoho Books properly, and what to check after the move to the Income Tax Act 2025.",
    content: [
      { type: "p", text: "For most Indian businesses, TDS is the compliance task that quietly breaks. GST gets attention because returns are monthly and visible. TDS errors surface months later, when a vendor's tax credit does not match what you deducted, or when a notice arrives for a short deduction on a contractor bill that nobody tagged correctly." },
      { type: "p", text: "Zoho Books handles TDS natively, but it only works as well as the setup behind it. This guide covers what to configure, how the day-to-day flow works, and what changed in 2026 when the Income Tax Act, 2025 replaced the 1961 Act." },
      { type: "h2", text: "What changed on 1 April 2026" },
      { type: "p", text: "The Income Tax Act, 2025 took effect from 1 April 2026. For TDS, the old section numbers (194C, 194J, 194H and so on) were consolidated under Section 393, and TCS under Section 394. Zoho's own guidance states that TDS rates themselves remain largely unchanged; what changed is the numbering, some splits of existing sections, and the return forms." },
      {
        type: "table",
        head: ["Area", "Before (1961 Act)", "From 1 April 2026"],
        rows: [
          ["TDS on resident payments", "Sections 194A, 194C, 194H, 194J and others", "Section 393(1), with lottery-type payments under 393(3)"],
          ["TDS on non-resident payments", "Section 195 and related sections", "Section 393(2)"],
          ["TCS", "Section 206C", "Section 394(1)"],
          ["Quarterly TDS statement (non-salary)", "Form 26Q", "Form 140"],
          ["Quarterly TDS statement (salary)", "Form 24Q", "Form 138"],
          ["Non-resident TDS statement", "Form 27Q", "Form 144"],
          ["TCS statement", "Form 27EQ", "Form 143"]
        ]
      },
      { type: "p", text: "Some TCS rates did change, including certain foreign remittance and overseas tour package cases, and categories such as scrap and minerals. Section 194LD was removed. Confirm the specific rates that apply to your transactions with your chartered accountant." },
      { type: "h2", text: "How Zoho Books handled the transition" },
      { type: "p", text: "Zoho added a one-time update, offered through a banner on the Home page. Running it renamed renumbered sections on the TDS Rates page under Settings, then Direct Taxes, ended the old rates on 31 March 2026, created matching new rates from 1 April 2026, and updated vendor mappings and recurring bills and invoices that used renumbered sections." },
      { type: "note", text: "The update could not map sections that were split into several new categories, such as the old 194J, 194A, 194C and some non-resident sections. Those vendors and recurring transactions need to be re-mapped by hand. If your organisation is still showing old section numbers on bills dated after 1 April 2026, review the TDS Rates page and vendor settings now, before your next quarterly statement." },
      { type: "h2", text: "Setting up TDS correctly" },
      {
        type: "ul",
        items: [
          "Enter your TAN and organisation tax details before recording any TDS transactions",
          "Review the TDS Rates list under Settings, then Direct Taxes, and remove or end any rates you never use, so staff cannot pick the wrong one",
          "Capture PAN for every vendor; a missing PAN generally means a higher deduction rate and is the most common cause of mismatches",
          "Set a default TDS rate on each vendor record, so bills apply it automatically instead of relying on whoever enters the bill",
          "For contractors, professionals and landlords, check whether the old section was split under the new Act and map the vendor to the right new category",
          "Agree with your accountant who reviews TDS each month before the deposit deadline"
        ]
      },
      { type: "h2", text: "The day-to-day flow" },
      { type: "p", text: "When you record a vendor bill, Zoho Books applies the vendor's TDS rate, reduces the amount payable to the vendor and records the deducted amount as TDS payable, a liability. You pay the vendor the net amount and deposit the TDS with the government separately, then record that payment against the TDS payable account so the liability clears." },
      { type: "p", text: "The reverse happens with customers. If a customer deducts TDS from your invoice, you record the payment received along with the TDS amount withheld. That amount sits as TDS receivable, an asset you later claim against your own tax liability. Reconcile it against your annual tax credit statement regularly; customers who deduct but do not deposit or file are a real cash risk." },
      { type: "h2", text: "Higher-rate deductions for non-filers" },
      { type: "p", text: "Where a vendor is a specified non-filer, or has not provided PAN, a higher deduction rate applies. Zoho Books lets you create a separate TDS rate marked as a higher rate, choose the reason, and set it as that vendor's default. The TDS summary report then shows the reason for higher deduction, which you need when preparing the quarterly statement. Use the Income Tax Department's compliance check facility to confirm a vendor's status rather than guessing." },
      { type: "h2", text: "Reports and month-end checks" },
      {
        type: "ul",
        items: [
          "Run the TDS summary report monthly and compare total TDS payable with what you are about to deposit",
          "Check that every bill from a TDS-applicable vendor actually carries TDS; filter bills by vendor and look for blanks",
          "Keep challan details recorded against each payment so your quarterly statement data is complete",
          "Reconcile TDS receivable against the government's tax credit statement at least every quarter"
        ]
      },
      { type: "p", text: "Quarterly statements are filed through the government's TDS systems. Many businesses have their chartered accountant prepare and file them using data from Zoho Books reports; confirm the current export options in your Zoho Books edition before planning your filing process around them." },
      { type: "h2", text: "Where a partner helps" },
      { type: "p", text: "As a certified Zoho partner, the TDS work we do is mostly clean-up and prevention: auditing vendor masters for missing PAN and wrong sections, re-mapping vendors affected by the section splits, setting up approval rules so bills cannot be posted without TDS where it applies, and building a month-end checklist your finance team actually follows. It is unglamorous work, but it is what keeps vendor disputes and notices away." }
    ],
    faqs: [
      {
        q: "Does Zoho Books support TDS under the Income Tax Act 2025?",
        a: "Yes. Zoho released an update that renumbered TDS sections under Section 393 and TCS under Section 394 from 1 April 2026, and moved vendor mappings and recurring transactions across. Sections that were split into several categories need to be re-mapped manually."
      },
      {
        q: "How do I record TDS deducted by a customer in Zoho Books?",
        a: "Record the customer payment and enter the TDS amount the customer withheld. Zoho Books books it as TDS receivable, which you reconcile against your tax credit statement and claim against your own tax liability."
      },
      {
        q: "Can Zoho Books apply a higher TDS rate for vendors without PAN or non-filers?",
        a: "Yes. You can create a TDS rate marked as a higher rate, select the reason, and set it as the vendor's default. The reason appears in the TDS summary report for your quarterly statement. Confirm applicable rates with your chartered accountant."
      }
    ],
    relatedApp: { label: "Zoho Books Implementation", href: "/zoho-books" }
  },
  {
    slug: "zoho-inventory-price-lists-wholesale-customer-pricing",
    title: "Zoho Inventory Price Lists: Wholesale, Customer-Specific and Volume Pricing Set Up Properly",
    metaTitle: "Zoho Inventory Price Lists (2026) | Wholesale, Customer & Volume Pricing Setup",
    description:
      "How to use price lists in Zoho Inventory for wholesale tiers, customer-specific rates, volume breaks and vendor pricing, plus how to structure them so sales teams stop overriding prices by hand.",
    keywords: [
      "Zoho Inventory price list",
      "Zoho Inventory volume pricing",
      "Zoho Inventory wholesale pricing",
      "Zoho Inventory customer specific pricing",
      "Zoho Inventory markup markdown",
      "Zoho Inventory purchase price list"
    ],
    category: "Zoho Inventory",
    date: "2026-11-23",
    readMins: 7,
    excerpt:
      "If your team types prices into every sales order, your margins depend on memory. Price lists in Zoho Inventory let you set wholesale tiers, customer rates and volume breaks once and apply them automatically.",
    content: [
      { type: "p", text: "In most distribution and wholesale businesses, pricing lives in someone's head or a spreadsheet on the sales manager's laptop. The dealer in Pune gets one rate, the retail chain gets another, the export customer is billed in dollars, and anyone ordering more than a carton gets a break. When that knowledge is applied by hand on every sales order, two things happen: orders slow down, and margins leak through well-meant overrides." },
      { type: "p", text: "Zoho Inventory's price lists exist to take that logic out of people's heads and into the system. This guide covers how they work, the main pricing patterns, and how to structure them so they stay manageable as your catalogue grows." },
      { type: "h2", text: "What a price list does" },
      { type: "p", text: "A price list is a set of adjusted rates that overrides an item's default selling or purchase price for a particular customer, vendor or transaction. Each price list has a type, Sales or Purchases, so you can manage what you charge customers and what you have agreed to pay suppliers in the same way. Items that are not included in a price list simply keep their default rate." },
      {
        type: "table",
        head: ["Pricing scheme", "How it works", "Best for"],
        rows: [
          ["Markup or markdown by percentage", "Adjusts all item rates up or down by a set percentage, with a round-off value", "Simple tiers such as dealer at 10% off, or a uniform export markup"],
          ["Individual item rates", "You enter a specific rate per item, in a chosen currency", "Negotiated contract prices for key accounts, or foreign-currency price lists"],
          ["Volume pricing", "Price breaks by start and end quantity, up to 10 ranges per item", "Carton, case or pallet discounts; distributors rewarding larger orders"]
        ]
      },
      { type: "note", text: "Quantities that fall outside every volume range you define revert to the item's default price, so make sure your ranges cover the full span of order sizes you actually see." },
      { type: "h2", text: "Turning price lists on" },
      { type: "p", text: "Price lists are switched off by default. Enable them from Settings, under Module Settings, then Items, in the Price Lists section. There is also an option to apply a price list to each individual item in a transaction rather than to the whole document. Turn that on only if your team genuinely needs to mix price lists within one order, because it adds a decision on every line." },
      { type: "h2", text: "Three common patterns" },
      { type: "p", text: "Tiered channel pricing. Create one sales price list per channel, for example Distributor, Dealer and Retail, using markdown percentages from your standard rate. Assign the right list to each customer and every order picks up the correct tier automatically." },
      { type: "p", text: "Key-account contract pricing. For your top customers with negotiated rates on specific SKUs, use individual item rates. Keep these lists short and focused on the SKUs actually in the contract; everything else falls back to the default price or the customer's channel tier." },
      { type: "p", text: "Volume breaks. Where order size drives price, use volume pricing on the items that matter. A building-materials distributor might set one rate for 1 to 49 units, a lower rate for 50 to 199 and another for 200 and above. Bulk range updates let you apply percentage changes across ranges rather than editing each one." },
      { type: "h2", text: "Assigning price lists to customers and vendors" },
      { type: "p", text: "Open the customer or vendor, edit the record, and select the price list in the Other Details section. From then on, that list is applied on their sales orders and invoices, or on purchase orders and bills for vendors. Users can still pick a price list from the dropdown above the item table on a transaction, which is useful for one-off promotions." },
      {
        type: "ul",
        items: [
          "Restrict who can create and edit price lists using role permissions, so pricing is owned by one or two people rather than everyone who raises an order",
          "Use purchase price lists to record agreed supplier rates, then compare bills against them to catch price creep",
          "Build and maintain large price lists in a spreadsheet and import them as CSV or TSV; export them before any big change so you have a record of the old rates",
          "Mark old or seasonal lists inactive instead of deleting them, since deletion cannot be undone"
        ]
      },
      { type: "h2", text: "Mistakes that undo the benefit" },
      {
        type: "ul",
        items: [
          "One price list per customer for hundreds of customers. It becomes impossible to update. Use channel tiers and reserve customer-specific lists for genuine contracts",
          "Leaving sales staff free to overwrite rates on every line, which quietly bypasses the lists. Review rate overrides in your sales reports",
          "Volume ranges with gaps, so some quantities fall back to the full default price and customers query the invoice",
          "Forgetting to update lists after a cost increase. Schedule a quarterly pricing review and update via import"
        ]
      },
      { type: "h2", text: "Price lists across your Zoho stack" },
      { type: "p", text: "Because Zoho Inventory shares item and contact data with Zoho Books, the rates applied on sales orders carry through to invoices and into your accounts. If you sell through Zoho CRM as well, plan where quotes are created so reps are not working from a different set of prices. Plan features and limits differ between Zoho Inventory editions and change over time, so verify current plan details and pricing on Zoho's official site before you design around a specific capability." },
      { type: "p", text: "As a certified Zoho partner, we usually design the pricing structure on paper first: how many tiers, which customers need contract rates, which SKUs get volume breaks, and who owns changes. Building the lists in Zoho Inventory after that takes hours, not weeks, and the structure survives your next price increase." }
    ],
    faqs: [
      {
        q: "Can I set different prices for different customers in Zoho Inventory?",
        a: "Yes. Create sales price lists, using percentage markups or markdowns, individual item rates or volume pricing, and assign a price list to each customer in their contact record. It then applies automatically on their sales orders and invoices."
      },
      {
        q: "Does Zoho Inventory support quantity-based or volume pricing?",
        a: "Yes. Volume pricing lets you set price breaks by start and end quantity, with up to 10 ranges per item. Quantities outside the ranges you define use the item's default price."
      },
      {
        q: "Can I use price lists for purchases as well as sales?",
        a: "Yes. When you create a price list you choose its type, Sales or Purchases. Purchase price lists can be assigned to vendors and apply on purchase orders and bills."
      }
    ],
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-shipping-integrations-carriers-labels-tracking",
    title: "Zoho Inventory Shipping Integrations: Carriers, Labels and Tracking Explained",
    metaTitle: "Zoho Inventory Shipping Integrations (2026) | Shiprocket, Delhivery, Easyship",
    description:
      "How shipping works inside Zoho Inventory: which carrier and aggregator integrations exist by region, how labels and live rates are generated from a package, how tracking updates sales orders, and what to check before you switch it on.",
    keywords: [
      "Zoho Inventory shipping integration",
      "Zoho Inventory Shiprocket",
      "Zoho Inventory Delhivery integration",
      "Zoho Inventory shipping label",
      "Zoho Inventory Easyship",
      "Zoho Inventory shipment tracking"
    ],
    category: "Zoho Inventory",
    date: "2026-11-25",
    readMins: 7,
    excerpt:
      "Zoho Inventory can fetch carrier rates, print labels and track deliveries without leaving the app. Here is which integrations apply where, how the package-to-shipment flow works, and the setup decisions that save rework later.",
    content: [
      { type: "p", text: "For most product businesses, the slowest part of order fulfilment is not picking stock. It is the hop between systems: copying addresses from the order into a courier portal, comparing rates by hand, downloading a label, then pasting a tracking number back into the order so someone can answer the customer's 'where is my parcel?' email. Zoho Inventory's shipping integrations are designed to remove that hop. Done well, a packer goes from packed box to printed label in one screen, and the sales order closes itself when the courier reports delivery." },
      { type: "p", text: "This guide covers what is available, how the flow works, and the practical choices we make when setting it up for clients in India and abroad." },
      { type: "h2", text: "Which shipping integrations are available, and where" },
      { type: "p", text: "Zoho Inventory supports two kinds of shipping connection. Direct carrier integrations connect to one courier. Aggregator integrations, such as Shiprocket or Easyship, connect to a platform that sits in front of many couriers and lets you compare their rates. Zoho's own announcement of its expanded shipping module lists regional availability as follows." },
      {
        type: "table",
        head: ["Integration", "Type", "Where it applies", "Worth knowing"],
        rows: [
          ["Shiprocket", "Aggregator", "India only", "Access to many courier services, plus hyper-local same-city delivery options"],
          ["Delhivery", "Direct carrier", "India only", "Wide pin code coverage across India"],
          ["Easyship", "Aggregator", "North America, LATAM, UK & Europe, APAC (not MEA)", "Useful for cross-border and multi-carrier rate comparison"],
          ["Envia", "Aggregator", "North America, LATAM, UK & Europe, APAC (not MEA)", "Strong in Latin American markets"],
          ["The Courier Guy", "Direct carrier", "South Africa only", "Local option for South African businesses"]
        ]
      },
      { type: "p", text: "Depending on your region, Zoho Inventory also lists direct integrations with global carriers such as FedEx, UPS, DHL and others, and a post-shipment tracking integration with AfterShip. The exact list changes over time and differs by data centre, so check the Integrations section of your own Zoho Inventory organisation rather than relying on a marketing page." },
      { type: "note", text: "The courier or aggregator bills you for each shipment at its own rates, and some aggregators work on a prepaid wallet or recharge balance. Shipping-related features and limits also vary by Zoho Inventory plan. Verify current pricing and plan limits on Zoho's official site, and the courier's rate card, before you budget." },
      { type: "h2", text: "How the flow works inside Zoho Inventory" },
      { type: "p", text: "Shipping in Zoho Inventory hangs off the sales order and the package. The sequence is the same regardless of which carrier you use:" },
      {
        type: "ul",
        items: [
          "Create and confirm the sales order. The delivery address and items come from here",
          "Create a package for the items being shipped. This is where you enter a saved parcel type, or the actual dimensions and weight",
          "Create a shipment from the package. Zoho Inventory takes the origin and destination pin or ZIP codes and fetches live rates and delivery options from the connected carriers",
          "Pick a service. The label is generated inside Zoho Inventory, ready to download and print",
          "Notify the customer. The shipment can send the carrier name, tracking number and tracking link",
          "Let status flow back. Delivery updates pushed from the shipping platform update the shipment, and the sales order can close automatically once delivered"
        ]
      },
      { type: "p", text: "Zoho's newer module creates the shipment inside Zoho Inventory itself. Earlier versions of some aggregator integrations relied more on the third-party website to generate labels, so if you set this up a few years ago and your team still logs in to the courier portal, it is worth revisiting." },
      { type: "h2", text: "Setup decisions that matter" },
      { type: "p", text: "The connection itself takes minutes: open Integrations, choose the carrier, sign in or paste the API credentials from your courier account, and set your pickup address. The work that actually determines whether shipping runs smoothly is upstream." },
      {
        type: "ul",
        items: [
          "Item weights and dimensions. Live rates are only as accurate as the weights on your items and packages. Missing weights are the most common reason rates look wrong",
          "Standard parcel types. Define the box sizes you actually use so packers pick one instead of typing dimensions each time",
          "Warehouse addresses. If you run several warehouses, each one needs a correct pickup address and pin code, or rates and pickups will be calculated from the wrong place",
          "Cash on delivery. In India, decide how COD orders are flagged on the sales order so the courier collects the right amount, and how COD remittances are reconciled in Zoho Books",
          "Customer notifications. Decide whether Zoho Inventory, the aggregator, or your storefront sends tracking emails, so customers do not get three different messages",
          "Returns. Plan how reverse pickups connect to sales returns and credit notes, not just outbound shipments"
        ]
      },
      { type: "h2", text: "Aggregator or direct carrier?" },
      { type: "p", text: "A business shipping a few dozen parcels a day across India usually gets more from an aggregator: one account, several couriers, rate comparison per order, and less negotiation. A business with high, steady volume on one courier and a negotiated contract may prefer the direct integration to keep its contracted rates and account manager. Many of our clients run both, using the aggregator for long-tail pin codes and the direct carrier for their main lanes." },
      { type: "p", text: "If you sell on marketplaces such as Amazon or Flipkart, remember that orders fulfilled by the marketplace's own logistics generally do not need a label from Zoho Inventory. Configure the shipping integration for your own-website and B2B orders, and let marketplace-fulfilled orders follow their own flow." },
      { type: "h2", text: "Where a partner helps" },
      { type: "p", text: "The integration is straightforward to switch on. The time goes into cleaning item master data, mapping warehouses, aligning COD and returns with accounting, and training packers on the package-to-shipment sequence. As a certified Zoho partner, we usually handle shipping as part of a wider Zoho Inventory rollout so fulfilment, stock and Zoho Books stay in step." }
    ],
    faqs: [
      {
        q: "Does Zoho Inventory integrate with Shiprocket?",
        a: "Yes. Shiprocket is available for Indian organisations. Once connected, you can fetch rates from multiple couriers, generate labels and track shipments from within Zoho Inventory. Shiprocket bills shipping charges separately according to its own plans."
      },
      {
        q: "Can Zoho Inventory print shipping labels?",
        a: "Yes. After you create a package and a shipment with a connected carrier or aggregator, the label is generated inside Zoho Inventory and can be downloaded and printed. You need accurate weights and dimensions on the package for correct rates."
      },
      {
        q: "Will the sales order update automatically when the parcel is delivered?",
        a: "With the supported shipping integrations, delivery status is pushed back from the shipping platform, and the shipment and sales order can update or close automatically. Manual shipments without an integration need to be marked delivered by hand."
      }
    ],
    relatedApp: { label: "Zoho Inventory Implementation", href: "/zoho-inventory" }
  },
  {
    slug: "e-way-bill-zoho-inventory-setup-guide-india",
    title: "How to Generate e-Way Bills in Zoho Inventory: India Setup Guide",
    metaTitle: "e-Way Bill in Zoho Inventory (2026) | GSP Setup, Rules & Common Errors",
    description:
      "Step-by-step guide to generating e-way bills from Zoho Inventory: registering Zoho as your GSP, connecting the portal, which documents are supported, Part A and Part B, cancellation, and the 2025 rule changes to watch.",
    keywords: [
      "e-way bill Zoho Inventory",
      "Zoho Inventory e-way bill setup",
      "Zoho GSP e-way bill registration",
      "generate e-way bill from invoice",
      "e-way bill delivery challan Zoho",
      "e-way bill rules 2025"
    ],
    category: "Zoho Inventory",
    date: "2026-11-27",
    readMins: 7,
    excerpt:
      "If you move goods worth more than ₹50,000, every dispatch needs an e-way bill. Zoho Inventory can generate them straight from invoices, delivery challans and credit notes. Here is how to set it up, what the system does and does not handle, and the rule changes that catch teams out.",
    content: [
      { type: "p", text: "For most Indian businesses that ship goods, the e-way bill is the step that holds up the truck. Someone in the warehouse finishes packing, then someone in accounts logs into the government portal, retypes the invoice, and pastes the number back. Zoho Inventory removes that double entry by generating e-way bills directly from your transactions through the portal's GSP route. This guide covers the setup, the daily workflow and the rules that still need a human eye." },
      { type: "h2", text: "When an e-way bill is required" },
      { type: "p", text: "An e-way bill is needed when goods worth more than ₹50,000 move by motorised transport, whether for a sale, a return, a job-work dispatch or a stock movement. Some states set a higher threshold for movement within the state, often ₹1,00,000, which is why Zoho lets you configure intra-state thresholds per GSTIN. Certain movements need one regardless of value, such as inter-state job work and handicraft goods. Exempt goods and non-motorised transport are excluded." },
      { type: "note", text: "Thresholds and exemptions are set by the GST Council and individual states and do change. Confirm the current rules for your state on the official e-way bill portal or with your CA before relying on any figure here." },
      { type: "h2", text: "Step 1: Register Zoho as your GSP" },
      { type: "p", text: "This is a one-time step on the government e-way bill portal, not inside Zoho." },
      {
        type: "ul",
        items: [
          "Log in to the e-way bill portal with your GSTIN credentials and go to Registration, then For GSP",
          "Verify with the OTP sent to your GST-registered mobile number",
          "Choose Add/New, select Zoho Corporation as the GSP, then create a username (suffix ID) and password for this connection",
          "Confirm that Zoho Corporation now appears in the GSP list under View"
        ]
      },
      { type: "p", text: "Multi-factor authentication is now mandatory on the e-way bill and e-invoice portals for all taxpayers, rolled out in phases through April 2025, so keep the registered mobile number handy when you do this." },
      { type: "h2", text: "Step 2: Connect the portal in Zoho Inventory" },
      { type: "p", text: "In Zoho Inventory, open the e-Way Bills module, choose Change e-Way Bill Portal Settings, click Connect Now, enter the GSP username and password you just created, and click Save & Validate. If validation fails, the usual causes are a typo in the suffix ID or registering a different GSP name. If you have multiple GSTINs, each one needs its own registration and connection." },
      { type: "h2", text: "Step 3: Generate e-way bills from transactions" },
      { type: "p", text: "Zoho Inventory supports e-way bills on invoices, delivery challans and credit notes (credit-note e-way bills are saved as a delivery challan document type, in line with portal norms). In the e-Way Bills module, filter by period, transaction type and status Not Generated, open a transaction, choose Create New e-Way Bill, check the details and click Save and Generate." },
      {
        type: "table",
        head: ["Section", "What it holds", "Where the data comes from in Zoho"],
        rows: [
          ["Part A", "Consignor, consignee, supply type, items, HSN, value", "Customer, item and transaction records"],
          ["Part B", "Transport mode and vehicle number, or transporter document number and date", "Entered when generating, or later by the transporter"],
          ["Distance", "Approximate distance in km, which sets validity", "Entered per bill; based on shipping PIN codes"]
        ]
      },
      { type: "p", text: "Most failures at this step are data problems, not system problems: a missing HSN code on an item, no shipping PIN code on the customer, or an organisation address that does not match the GST registration. Cleaning item masters and customer addresses before go-live saves days of friction later." },
      { type: "h2", text: "Bulk generation and offline workflows" },
      { type: "p", text: "If you prefer the portal for high volumes, you can export invoices or credit notes from Zoho Inventory as JSON, upload them through the portal's bulk generation tool, and then associate each e-way bill number back to its transaction using Add e-Way Bill Details. Use Fetch from Portal on generated bills to pull the latest validity and status into Zoho." },
      { type: "h2", text: "Cancel, exclude and correct" },
      {
        type: "ul",
        items: [
          "Cancel within 24 hours of generation from the e-Way Bills module, choosing a reason. Once an officer has verified the bill in transit it cannot be cancelled",
          "To correct a mistake, cancel and generate a fresh e-way bill rather than trying to edit a generated one",
          "Use Exclude for transactions that do not involve movement of goods, so they stop appearing in your Not Generated queue, and Restore if you excluded one by mistake"
        ]
      },
      { type: "h2", text: "2025 rule changes that affect your workflow" },
      {
        type: "table",
        head: ["Change", "Effective", "What it means in practice"],
        rows: [
          ["180-day document limit", "1 January 2025", "You cannot generate an e-way bill for an invoice or challan dated more than 180 days earlier, so backlogged dispatches need fresh documents"],
          ["360-day extension cap", "1 January 2025", "A bill can be extended only up to 360 days from original generation"],
          ["Mandatory MFA", "Phased, all taxpayers from 1 April 2025", "Portal logins and GSP registration need OTP verification"]
        ]
      },
      { type: "p", text: "Validity runs at one day per 200 km for regular cargo (one day per 20 km for over-dimensional cargo) and counts from when Part B is entered. Extensions can be requested in a window around expiry for genuine reasons such as breakdowns or trans-shipment delays. Penalties for moving goods without a valid e-way bill start at ₹10,000 or the tax involved, whichever is higher, and goods can be detained." },
      { type: "h2", text: "Our recommendation" },
      { type: "p", text: "Set up the GSP connection, clean HSN codes and PIN codes, and train dispatch staff to generate the bill as the last step before the vehicle leaves. Review the Not Generated queue daily. As a certified Zoho partner we usually configure this alongside Zoho Books so invoices, e-invoices and e-way bills share the same data, which removes most of the mismatches GST audits flag." }
    ],
    faqs: [
      {
        q: "Does Zoho Inventory charge extra for e-way bill generation?",
        a: "E-way bill generation is part of the India edition's GST features rather than a separately priced add-on, but plan features change. Verify current pricing and plan inclusions on Zoho's official site before you buy."
      },
      {
        q: "Can I generate e-way bills for stock transfers between my own warehouses in Zoho Inventory?",
        a: "Zoho's documented e-way bill support covers invoices, delivery challans and credit notes. For branch or warehouse transfers, the common approach is to raise a delivery challan for the movement and generate the e-way bill from it. Test this with your CA's guidance on supply type before going live."
      },
      {
        q: "Why does Zoho show 'incorrect credentials' when connecting to the e-way bill portal?",
        a: "Usually the username entered in Zoho does not match the GSP username created on the portal, or Zoho Corporation was not selected as the GSP. Re-check the GSP list on the portal under View, reset the password if needed, and validate again."
      }
    ],
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" }
  },
  {
    slug: "zoho-inventory-sales-returns-credit-notes-refunds",
    title: "Sales Returns in Zoho Inventory: Receiving Stock, Credit Notes, Refunds and Damaged Goods",
    metaTitle: "Zoho Inventory Sales Returns (RMA) Guide | Credit Notes, Refunds & Damaged Stock",
    description:
      "How sales returns actually work in Zoho Inventory: marking items returnable, creating a return from the sales order, receiving stock, issuing credit notes and refunds, and handling damaged goods with credit-only returns.",
    keywords: [
      "Zoho Inventory sales return",
      "Zoho Inventory RMA",
      "Zoho Inventory credit note refund",
      "Zoho Inventory damaged goods return",
      "return management Zoho Inventory"
    ],
    category: "Zoho Inventory",
    date: "2026-11-30",
    readMins: 7,
    excerpt:
      "In Zoho Inventory a sales return, a stock receive and a credit note are three separate steps. Get the order right and your stock and books stay accurate; skip one and they quietly drift apart.",
    relatedApp: { label: "Zoho Inventory", href: "/zoho-inventory" },
    content: [
      { type: "p", text: "Returns are where inventory and accounting most often fall out of sync. A customer sends goods back, someone issues a refund, and nobody puts the stock back on the shelf in the system — or the stock comes back but the customer's balance never changes. Zoho Inventory avoids this by splitting a return into distinct steps, each with its own effect. Once you understand what each step does, returns become routine rather than a monthly reconciliation headache." },
      { type: "h2", text: "The three steps and what each one changes" },
      {
        type: "table",
        head: ["Step", "Where you do it", "What it changes"],
        rows: [
          ["Sales return", "From the original sales order: Create → Sales Return", "Records that the customer is returning specific quantities. It is proof of the return only — stock does not change yet."],
          ["Receive", "From the sales return: Receive", "Adds the returned quantities back to stock. Can be done in parts if items arrive separately."],
          ["Credit note", "From the sales return: More → Create Credit Note", "Credits the customer's account and updates accounting stock. The credit can then be refunded or applied to an invoice."]
        ]
      },
      { type: "p", text: "The key point is that creating a sales return on its own does not increase your stock. Many teams create the return, assume the job is done, and later find their stock counts are short. The physical stock only goes up when someone clicks Receive against the return." },
      { type: "h2", text: "Before you start: make items returnable" },
      { type: "p", text: "Zoho Inventory only lets you return items that are flagged as returnable. You can switch on Returnable Item when creating or editing an item, or select several items in the list and use More Actions → Mark as Returnable to update them in bulk. It's worth doing this during initial setup so the warehouse team doesn't hit a blocked return on day one." },
      { type: "p", text: "There are also a few things that cannot be returned through this flow: service items, items that only have purchase information, and orders that were drop shipped or manually fulfilled. If a large share of your sales are drop shipped, plan a separate process for those returns." },
      { type: "h2", text: "Creating and receiving a return" },
      {
        type: "ul",
        items: [
          "Open the original sales order and choose Create → Sales Return",
          "Enter the quantity being returned for each line and save",
          "When the goods physically arrive, open the sales return and click Receive",
          "If only part of the return has arrived, receive what you have and click Receive again later for the rest",
          "For serial- or batch-tracked items, add the serial or batch numbers on the receive, so the exact units go back into stock"
        ]
      },
      { type: "note", text: "Serial and batch numbers on return receipts depend on advanced inventory tracking being enabled in Settings → Preferences → Items. If you track serials or batches, confirm this setting before your first return, or returned units won't be traceable." },
      { type: "h2", text: "Credit notes and refunds" },
      { type: "p", text: "Once the return is recorded, create the credit note from the sales return using More → Create Credit Note. From there you have two choices. If the customer wants their money back, open the credit note and use More → Refund, entering the amount and the account the refund is paid from. If the customer is a regular buyer who'd rather keep a balance, use Apply to Invoice to offset the credit against an open invoice — note that credits can only be applied to invoices for the same customer." },
      { type: "p", text: "Keeping the credit note tied to the return, rather than raising a standalone credit note in your accounting app, is what preserves the audit trail: anyone can see which order, which return and which receipt the credit relates to." },
      { type: "h2", text: "Damaged, expired or unsellable goods" },
      { type: "p", text: "Not every return should go back into sellable stock. For damaged or expired goods, Zoho Inventory provides a credit-only option on the sales return: tick the box indicating the return contains credit-only goods, and enter the damaged quantity in the Credit-Only column instead of Return Quantity. Credit-only quantities are not added to stock and cannot be received — the system treats them as if the customer never sent them back — but you still have a recorded return to raise the credit note and refund against." },
      { type: "p", text: "This keeps your sellable stock honest. A common mistake is receiving damaged goods back into stock and then writing them off later with an adjustment, which inflates stock in between and makes reports unreliable." },
      { type: "h2", text: "A simple returns policy that matches the system" },
      {
        type: "ul",
        items: [
          "Agree who creates the return (sales or support) and who receives it (warehouse)",
          "Inspect goods on arrival and decide: sellable, so Receive; or damaged, so credit-only",
          "Raise the credit note the same day the return is approved",
          "Decide whether your default is refund or credit against future invoices",
          "Review open returns that have not been received weekly — they are usually stock that has gone missing in transit or paperwork that was never finished"
        ]
      },
      { type: "p", text: "As a certified Zoho partner, we set up return flows that fit how your warehouse and accounts teams actually work — including returnable item flags, serial and batch tracking, approval steps and the reports that catch returns left half-finished." }
    ],
    faqs: [
      {
        q: "Does creating a sales return in Zoho Inventory add the stock back?",
        a: "No. A sales return only records that goods are being returned. Stock increases when you click Receive on the return, and you can receive in parts if items arrive separately."
      },
      {
        q: "How do I handle damaged returns in Zoho Inventory without adding them to stock?",
        a: "Use the credit-only option on the sales return and enter the damaged quantity as Credit-Only. Those units are not added to stock, but you can still create a credit note and refund the customer."
      },
      {
        q: "Can I return items from a drop-shipped order?",
        a: "Not through the standard sales return flow. Zoho Inventory does not support sales returns for drop-shipped or manually fulfilled orders, so these need a separate process, typically handled directly with the supplier and a credit note in your books."
      }
    ]
  }
];

export const getBlogPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);
