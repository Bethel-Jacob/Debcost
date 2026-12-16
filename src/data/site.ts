import {
  Building2,
  Calculator,
  ChartLine,
  ClipboardCheck,
  FileSpreadsheet,
  Landmark,
} from 'lucide-react'



export const services = [
  {
    id: 'boq',
    number: 'SERVICE 01',
    title: 'Bills of Quantities & Procurement',

    // Homepage — Our Expertise
    homeSummary:
      'Clear, measurable documentation for accurate pricing and better procurement decisions.',

    // Services page — Full Service Catalogue
    summary:
      'We translate drawings and specifications into structured quantities that help clients compare bids, plan purchases, and control expenditure.',

    details: [
      'Bills of quantities',
      'Pricing schedules',
      'Material schedules',
      'Procurement guidance',
    ],
    icon: FileSpreadsheet,
  },
  {
    id: 'contracts',
    number: 'SERVICE 02',
    title: 'Tender & Contract Administration',

    homeSummary:
      'Impartial tender analysis and disciplined contract documentation from bid to completion.',

    summary:
      'We support sound contractor selection and keep commercial obligations visible throughout the project lifecycle.',

    details: [
      'Tender evaluation',
      'Bid analysis',
      'Contract documentation',
      'Negotiation support',
    ],
    icon: ClipboardCheck,
  },
  {
    id: 'planning',
    number: 'SERVICE 03',
    title: 'Cost Planning & Control',

    homeSummary:
      'Reliable forecasts, budgets and ongoing cost intelligence for confident project decisions.',

    summary:
      'From early estimates through delivery, we monitor the financial picture and help teams act before costs drift.',

    details: [
      'Early cost estimates',
      'Cost plans',
      'Budget monitoring',
      'Cost reports',
    ],
    icon: ChartLine,
  },
  {
    id: 'valuations',
    number: 'SERVICE 04',
    title: 'Valuations, Variations & Claims',

    homeSummary:
      'Evidence-based assessment of work completed, change, payment, and contractual entitlement.',

    summary:
      'We assess project progress and change objectively, helping all parties maintain a clear and defensible account.',

    details: [
      'Interim valuations',
      'Payment certificates',
      'Variation assessment',
      'Claims support',
    ],
    icon: Calculator,
  },
  {
    id: 'property',
    number: 'SERVICE 05',
    title: 'Property & Estate Valuation',

    homeSummary:
      'Professional property assessment and schedules that support informed asset decisions.',

    summary:
      'We provide structured property and estate assessments for owners, institutions, and project teams.',

    details: [
      'Property valuation',
      'Estate assessment',
      'Dilapidation schedules',
      'Condition reporting',
    ],
    icon: Landmark,
  },
  {
    id: 'oversight',
    number: 'SERVICE 06',
    title: 'Site & Facilities Oversight',

    homeSummary:
      'Practical monitoring for quality, progress, maintenance, and accountable delivery on site.',

    summary:
      'Our on-site experience connects cost advice to the realities of construction, repair, and facilities operations.',

    details: [
      'Site inspections',
      'Progress monitoring',
      'Maintenance planning',
      'Completion checks',
    ],
    icon: Building2,
  },
]


export const insights = [
  {
    id: 'boq-purpose',
    number: '01',
    category: 'Cost planning',
    readTime: '5 min read',
    title: 'What a Bill of Quantities does for your project',
    excerpt: 'A well-prepared BOQ creates a common basis for pricing, procurement, payment, and cost control.',
    body: [
  "A Bill of Quantities turns design information into a structured schedule of measurable work. Contractors price the same scope, allowing the client and consultant team to compare offers on a more consistent basis.",
  "Its value continues after appointment. The document can support interim valuations, variation pricing, procurement planning, and the final account—making it a practical commercial reference throughout delivery.",
  "The earlier a quantity surveyor can review coordinated drawings and specifications, the more useful the BOQ will be in exposing gaps and protecting the project budget."
],
  },
  {
    id: 'cost-planning',
    number: '02',
    category: 'Project controls',
    readTime: '4 min read',
    title: 'Five ways cost planning reduces construction risk',
    excerpt: 'Cost planning is not a single estimate. It is a decision framework that develops with the design.',
    body: [
  "Early cost planning tests whether the project ambition and available budget are aligned. It gives the team time to adjust scope before design choices become expensive to reverse.",
  "Regular reviews also expose the effect of specification changes, market movement, and incomplete information. This creates a clear record of decisions and their commercial impact.",
  "A useful plan includes appropriate allowances, communicates uncertainty, and is updated at agreed project milestones."
],
  },
  {
    id: 'interim-valuations',
    number: '03',
    category: 'Valuations',
    readTime: '4 min read',
    title: 'Understanding interim valuations and payment certificates',
    excerpt: 'Interim valuations create a fair record of work completed and the amount properly due.',
    body: [
  "At agreed intervals, work on site is measured and assessed against the contract. Approved materials, retention, previous payments, and valid variations may all affect the amount certified.",
  "Good records matter. Site progress, instructions, delivery evidence, and agreed rates make valuations faster to assess and easier to explain.",
  "Independent commercial review helps the employer pay fairly while protecting the integrity of the project account."
],
  },
  {
    id: 'getting-started',
    number: '04',
    category: 'Getting started',
    readTime: '3 min read',
    title: 'Before requesting a quantity surveyor’s fee proposal',
    excerpt: 'A concise project brief helps your quantity surveyor define the right service and a realistic fee.',
    body: [
      'Share the project location, development type, approximate size, current design stage, target programme, and any available drawings. Explain what decisions you need support with.',
      'It is also useful to identify the proposed procurement route and the other consultants already appointed. If these are not yet decided, say so—the quantity surveyor can help frame the options.',
      'Clear information produces a clearer scope, but an initial conversation is often enough to identify the next step.',
    ]
  }
]

export const sectors = [
  { number: 'CATEGORY 01', title: 'Residential estates', copy: 'Cost planning · valuations · procurement' },
  { number: 'CATEGORY 02', title: 'Institutional facilities', copy: 'BOQs · maintenance · project supervision' },
  { number: 'CATEGORY 03', title: 'Civil works', copy: 'Site oversight · variations · payment assessment' },
  { number: 'CATEGORY 04', title: 'Property & estates', copy: 'Valuation · dilapidation schedules' },
]

export const site = {
  name: "Debcost Nigeria Limited",
  description:
    "Experienced quantity surveying and cost management for clear, accountable project delivery.",
  phone: "0806 736 4403",
  email: "debbyolamidee@gmail.com",
  registrationNumber: "RC: 45749",
  nav: [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Insights", to: "/insights" },
    { label: "Contact", to: "/contact" },
  ],
};