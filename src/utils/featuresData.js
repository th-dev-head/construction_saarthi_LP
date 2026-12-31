/**
 * Real ConstructionSaarthi platform modules derived from constructionSaarthi_backend
 * and construction_saarthi_frontend, structured for public product & SEO pages.
 */
export const FEATURES_LIST = [
  {
    slug: "project-management",
    category: "Site Operations",
    title: "Project & Workspace Management",
    shortDesc:
      "Manage multiple construction sites, client/builder profiles, supervisors, and workspaces from one structured dashboard.",
    heroTagline: "Multi-Site Control for Contractors & Builders",
    overview:
      "ConstructionSaarthi organizes every active residential or commercial project inside dedicated workspaces. Contractors can assign site supervisors, link builder/client details, track construction type and contract terms, and switch across sites without losing context.",
    highlights: [
      "Multi-workspace support for contractors handling parallel sites",
      "Role-based supervisor and team member assignment",
      "Builder & client profile mapping with project-level permissions",
      "Centralized notes, voice memos, and project document storage",
    ],
    workflowSteps: [
      {
        step: "Create Workspace & Project",
        detail:
          "Set up your company workspace, enter site location, contract type, and construction category.",
      },
      {
        step: "Assign Supervisors & Team",
        detail:
          "Add site engineers and supervisors with scoped access to daily logs and inventory.",
      },
      {
        step: "Track Status in Real Time",
        detail:
          "Monitor ongoing milestones, pending bills, and site updates from mobile or web.",
      },
    ],
    relatedToolSlug: "/tools/construction-cost-calculator",
    relatedToolTitle: "Construction Cost Calculator",
    relatedGuideSlug: "/resources/how-to-prepare-a-construction-boq",
    relatedGuideTitle: "How to Prepare a Construction BOQ",
    faqs: [
      {
        q: "Can I manage more than one construction site at a time?",
        a: "Yes. ConstructionSaarthi supports multiple projects and workspaces so contractors can separate materials, labour, and finances per site.",
      },
      {
        q: "Can site supervisors update records from the mobile app?",
        a: "Yes. Supervisors assigned to a project can submit daily reports, attendance, and site photos directly from the mobile app.",
      },
    ],
  },
  {
    slug: "daily-progress-reports",
    category: "Site Operations",
    title: "Daily Progress Reports (DPR) & Site Media",
    shortDesc:
      "Capture structured daily site logs with dated progress photos, voice notes, and work summaries.",
    heroTagline: "Auditable Daily Site Logs Without Paper Registers",
    overview:
      "Instead of chasing supervisors on messaging apps for evening updates, ConstructionSaarthi provides a dedicated Daily Progress Report (DPR) module. Each entry records work completed, site photos, voice notes, and activity remarks tied to the exact project date.",
    highlights: [
      "Structured DPR entries per project and date",
      "Site photo gallery categorized by media type",
      "Audio/voice notes for quick field updates by supervisors",
      "Searchable historical timeline for client reporting and billing",
    ],
    workflowSteps: [
      {
        step: "Capture Site Photos & Notes",
        detail:
          "Upload progress images and record quick voice or text notes directly from the site.",
      },
      {
        step: "Log Daily Work Completed",
        detail:
          "Record concrete pours, masonry progress, plastering, or finishing milestones.",
      },
      {
        step: "Review Project Timeline",
        detail:
          "Access dated visual history anytime to resolve client queries or schedule delays.",
      },
    ],
    relatedToolSlug: "/tools/concrete-calculator",
    relatedToolTitle: "Concrete Calculator",
    relatedGuideSlug: "/resources/how-to-maintain-daily-construction-site-reports",
    relatedGuideTitle: "How to Maintain Daily Construction Site Reports",
    faqs: [
      {
        q: "Why keep digital DPRs instead of WhatsApp photos?",
        a: "Chat messages get buried and deleted over months; structured DPRs keep every photo, note, and date organized per project.",
      },
    ],
  },
  {
    slug: "ai-construction-calculator",
    category: "Estimation & AI",
    title: "AI Construction Calculator & Quantity History",
    shortDesc:
      "Calculate concrete, steel, brick, plaster, and custom construction formulas with saved calculation history per project.",
    heroTagline: "Standardized Formulas + Saved Site Estimates",
    overview:
      "ConstructionSaarthi combines deterministic engineering formulas with AI-assisted calculation workflows. Site teams can compute material quantities, compare unit conversions, and save calculation history directly inside their project records.",
    highlights: [
      "Built-in formulas for concrete, steel, brickwork, plaster, and area",
      "Unit conversion support across metres, feet, inches, and millimetres",
      "Saved calculation history per project for quick re-checking",
      "Public free calculators available on the web without login",
    ],
    workflowSteps: [
      {
        step: "Select Calculation Type",
        detail:
          "Choose concrete, reinforcement steel, masonry, plaster, or custom project formulas.",
      },
      {
        step: "Enter Dimensions & Units",
        detail:
          "Input length, width, thickness, or bar diameter in your preferred site units.",
      },
      {
        step: "Save & Share Estimates",
        detail:
          "Store results in project calculation history or verify quantities before ordering materials.",
      },
    ],
    relatedToolSlug: "/tools",
    relatedToolTitle: "Explore All Free Calculators",
    relatedGuideSlug: "/resources/common-mistakes-in-construction-material-estimation",
    relatedGuideTitle: "Common Mistakes in Construction Material Estimation",
    faqs: [
      {
        q: "Are the web calculators free to use without logging in?",
        a: "Yes. All five public calculators on ConstructionSaarthi can be used freely in your browser with no registration.",
      },
    ],
  },
  {
    slug: "ai-document-generator",
    category: "Estimation & AI",
    title: "AI Document & Proposal Generator",
    shortDesc:
      "Generate construction quotations, work orders, builder invoices, and project documents using structured templates and prompts.",
    heroTagline: "Faster Quotations, Work Orders & Client Documents",
    overview:
      "Preparing contractor proposals, scope-of-work sheets, and builder invoice sections from scratch takes hours. ConstructionSaarthi's AI Document Generator uses structured prompt variables and project references to draft clean documents quickly.",
    highlights: [
      "Structured prompt templates with project and client variables",
      "Builder invoice sections and media attachments",
      "Downloadable, share-ready construction documentation",
      "Consistent formatting across quotations and work orders",
    ],
    workflowSteps: [
      {
        step: "Pick a Document Template",
        detail:
          "Select the quotation, work order, or invoice format matching your project stage.",
      },
      {
        step: "Fill Project Variables",
        detail:
          "Link client name, project scope, rates, and payment milestones.",
      },
      {
        step: "Generate & Export",
        detail:
          "Review the generated document and share it with clients or subcontractors.",
      },
    ],
    relatedToolSlug: "/tools/construction-cost-calculator",
    relatedToolTitle: "Construction Cost Calculator",
    relatedGuideSlug: "/resources/labour-rate-vs-material-contract-in-india",
    relatedGuideTitle: "Labour Rate vs Material Contract in India",
    faqs: [
      {
        q: "Can I customize generated documents before sending to clients?",
        a: "Yes. Generated drafts are meant to save formatting time and should always be reviewed for project-specific terms before issue.",
      },
    ],
  },
  {
    slug: "labour-attendance-payroll",
    category: "Workforce & Inventory",
    title: "Labour Attendance & Wage Management",
    shortDesc:
      "Track daily muster rolls, shift types, mason/helper deployment, advances, and wage payments per site.",
    heroTagline: "Transparent Daily Attendance & Payout Tracking",
    overview:
      "Managing masons, bar benders, carpenters, and helpers across shifts often leads to weekly payout disputes. ConstructionSaarthi records daily attendance, shift types, labour categories, advances, and wage settlements in one place.",
    highlights: [
      "Daily attendance tracking by worker, trade, and shift type",
      "Project-wise labour allocation and notes",
      "Wage payment and advance tracking to prevent settlement disputes",
      "Team finance summaries per site",
    ],
    workflowSteps: [
      {
        step: "Add Workers & Trades",
        detail:
          "Register masons, helpers, bar benders, and shift types under your project.",
      },
      {
        step: "Mark Daily Attendance",
        detail:
          "Record full-day, half-day, or overtime shifts each day on site.",
      },
      {
        step: "Track Wage Payments",
        detail:
          "Log weekly payouts and advances with clear worker-wise balances.",
      },
    ],
    relatedToolSlug: "/tools/construction-cost-calculator",
    relatedToolTitle: "Construction Cost Calculator",
    relatedGuideSlug: "/resources/construction-site-labour-management-guide",
    relatedGuideTitle: "Construction Site Labour Management Guide",
    faqs: [
      {
        q: "Does attendance support different shift types?",
        a: "Yes. You can configure shift types and track daily deployment per project.",
      },
    ],
  },
  {
    slug: "site-inventory-management",
    category: "Workforce & Inventory",
    title: "Site Inventory & Material Tracking",
    shortDesc:
      "Monitor inward and outward stock of cement bags, TMT steel, sand, bricks, and site tools with low-stock visibility.",
    heroTagline: "Stop Material Pilferage & Mid-Pour Shortages",
    overview:
      "Material costs account for over half of a residential build. ConstructionSaarthi tracks every material delivery, unit type, inventory request, and site consumption entry so contractors know exactly what stock remains on site.",
    highlights: [
      "Material inward/outward logs by unit type (bags, tonnes, cft, nos.)",
      "Site inventory request workflow between supervisor and office",
      "Inventory media attachments for challans and delivery bills",
      "Clear material reconciliation across project stages",
    ],
    workflowSteps: [
      {
        step: "Log Material Deliveries",
        detail:
          "Record incoming cement, steel, sand, and aggregate with delivery challan photos.",
      },
      {
        step: "Track Site Requests & Usage",
        detail:
          "Approve supervisor material requests and track daily consumption.",
      },
      {
        step: "Monitor Remaining Stock",
        detail:
          "Check available quantities before scheduling slab pours or brickwork.",
      },
    ],
    relatedToolSlug: "/tools/brick-calculator",
    relatedToolTitle: "Brick Calculator",
    relatedGuideSlug: "/resources/how-to-check-material-quality-on-construction-site",
    relatedGuideTitle: "How to Check Material Quality on Site",
    faqs: [
      {
        q: "Can supervisors attach delivery challan photos?",
        a: "Yes. Inventory entries support media attachments so delivery bills stay linked to stock updates.",
      },
    ],
  },
  {
    slug: "finance-expense-management",
    category: "Finance & Billing",
    title: "Finance, Expenses & Payable Bills",
    shortDesc:
      "Track project incomes, categorized site expenses, bank accounts, and vendor payable bills with clear cash-flow visibility.",
    heroTagline: "Know Your Exact Site Profit & Pending Bills",
    overview:
      "Mixing personal expenses with site cash flow hides true project profitability. ConstructionSaarthi separates project incomes, expense sections/categories, bank transactions, and vendor payable bills so builders always know where money is going.",
    highlights: [
      "Categorized expense sections and subcategories per project",
      "Client income tracking and payment milestone logs",
      "Vendor payable bills and payment status tracking",
      "Bank account mapping and team finance ledger",
    ],
    workflowSteps: [
      {
        step: "Record Client Receipts",
        detail:
          "Log stage-wise payments received from clients against each project.",
      },
      {
        step: "Log Site Expenses & Bills",
        detail:
          "Categorize material purchases, labour payouts, and petty cash expenses.",
      },
      {
        step: "Track Pending Payables",
        detail:
          "Monitor unpaid vendor bills and net project cash flow in real time.",
      },
    ],
    relatedToolSlug: "/tools/construction-cost-calculator",
    relatedToolTitle: "Construction Cost Calculator",
    relatedGuideSlug: "/resources/1000-sq-ft-house-construction-cost-breakdown",
    relatedGuideTitle: "1,000 Sq. Ft. House Construction Cost Breakdown",
    faqs: [
      {
        q: "Can I separate expenses for different construction projects?",
        a: "Yes. Every expense, income, and payable bill is tagged to its specific project.",
      },
    ],
  },
  {
    slug: "contractor-profile-business-card",
    category: "Growth & Showcase",
    title: "Digital Business Card & Past Work Portfolio",
    shortDesc:
      "Showcase completed construction projects, share a digital contractor business card, and track client referrals.",
    heroTagline: "Win More Clients With Verified Past Work",
    overview:
      "Contractors often win new residential and commercial contracts through referrals and past project photos. ConstructionSaarthi includes a Digital Business Card, My Past Work portfolio gallery, and referral tracking built directly for builders.",
    highlights: [
      "Shareable digital business card with company & contact details",
      "My Past Work portfolio showcasing completed buildings",
      "Referral code and lead tracking for new client inquiries",
      "Consistent professional presentation for builders and engineers",
    ],
    workflowSteps: [
      {
        step: "Set Up Business Card",
        detail:
          "Add your firm name, services, phone, and office location.",
      },
      {
        step: "Upload Completed Projects",
        detail:
          "Showcase finished residential or commercial builds in My Past Work.",
      },
      {
        step: "Share & Track Referrals",
        detail:
          "Send your digital profile to prospective clients and track referral leads.",
      },
    ],
    relatedToolSlug: "/tools",
    relatedToolTitle: "Explore Free Calculators",
    relatedGuideSlug: "/resources/pre-slab-casting-checklist-15-points-for-engineers",
    relatedGuideTitle: "Pre-Slab Casting Checklist: 15 Points",
    faqs: [
      {
        q: "Who can use the Digital Business Card feature?",
        a: "Civil contractors, builders, Turnkey firms, and independent site engineers using ConstructionSaarthi.",
      },
    ],
  },
];
