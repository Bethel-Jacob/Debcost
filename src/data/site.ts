import {
  Building2,
  Calculator,
  ChartNoAxesCombined,
  ClipboardCheck,
  FileSearch,
  Landmark,
} from 'lucide-react'

export const services = [
  {
    id: 'boq',
    number: '01',
    title: 'Bills of Quantities & Procurement',
    summary: 'Clear, measurable documentation for accurate pricing and better procurement decisions.',
    details: ['Bills of quantities', 'Tender documentation', 'Procurement advice', 'Bid analysis'],
    icon: FileSearch,
  },
  {
    id: 'contracts',
    number: '02',
    title: 'Tender & Contract Administration',
    summary: 'Impartial tender analysis and disciplined contract documentation from bid to completion.',
    details: ['Tender reports', 'Contract documentation', 'Interim certificates', 'Final accounts'],
    icon: ClipboardCheck,
  },
  {
    id: 'planning',
    number: '03',
    title: 'Cost Planning & Control',
    summary: 'Reliable forecasts, budgets, and ongoing cost intelligence for confident project decisions.',
    details: ['Feasibility estimates', 'Cost plans', 'Cashflow forecasts', 'Cost reporting'],
    icon: ChartNoAxesCombined,
  },
  {
    id: 'valuations',
    number: '04',
    title: 'Valuations, Variations & Claims',
    summary: 'Evidence-based assessment of completed work, change, payment, and contractual entitlement.',
    details: ['Interim valuations', 'Variation analysis', 'Claims assessment', 'Payment advice'],
    icon: Calculator,
  },
  {
    id: 'property',
    number: '05',
    title: 'Property & Estate Valuation',
    summary: 'Professional property assessment and schedules that support informed estate decisions.',
    details: ['Asset valuation', 'Condition surveys', 'Schedules of dilapidation', 'Investment advice'],
    icon: Landmark,
  },
  {
    id: 'oversight',
    number: '06',
    title: 'Site & Facilities Oversight',
    summary: 'Practical monitoring for quality, progress, maintenance, and accountable delivery on site.',
    details: ['Site inspections', 'Progress monitoring', 'Facilities advice', 'Quality reporting'],
    icon: Building2,
  },
]

export const insights = [
  {
    id: 'boq-purpose',
    number: '01',
    category: 'Cost planning',
    readTime: '6 min read',
    title: 'What a Bill of Quantities does for your project',
    excerpt: 'A well-prepared BOQ creates a common basis for pricing, procurement, payment, and cost control.',
    body: [
      'A Bill of Quantities translates design information into a structured, measurable description of the work. It gives every tenderer the same basis for pricing and makes comparisons clearer.',
      'During construction, that same structure supports valuations, variations, and the final account. It is not simply a tender document; it is a practical cost-control tool throughout delivery.',
      'The greatest value comes from preparing it early enough to influence procurement and accurately enough to reduce uncertainty before work starts.',
    ],
  },
  {
    id: 'cost-planning',
    number: '02',
    category: 'Project controls',
    readTime: '5 min read',
    title: 'Five ways cost planning reduces construction risk',
    excerpt: 'Cost planning is not a single estimate. It is a decision framework that develops with the design.',
    body: [
      'Effective cost planning starts with clear assumptions and a budget aligned to the client’s priorities. It tests affordability before design decisions become expensive to reverse.',
      'As information develops, elemental cost checks reveal where value is moving. This creates time to respond thoughtfully rather than making rushed cuts during procurement.',
      'Regular reporting also gives stakeholders a shared view of risk, allowances, commitments, and forecast outcomes.',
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
      'An interim valuation assesses the value of work properly executed at a defined date. Depending on the contract, it can also include materials on site, approved variations, and agreed adjustments.',
      'Good records matter. Site progress, measurements, instructions, and supporting documents should align so that each recommendation is clear and auditable.',
      'Independent assessment protects cash flow while maintaining accountability for both employer and contractor.',
    ],
  },
]

export const sectors = [
  { number: '01', title: 'Residential estates', copy: 'Cost planning · valuations · procurement' },
  { number: '02', title: 'Institutional facilities', copy: 'BOQs · maintenance · project supervision' },
  { number: '03', title: 'Civil works', copy: 'Site oversight · variations · payment assessment' },
  { number: '04', title: 'Property & estates', copy: 'Valuation · dilapidation schedules' },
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