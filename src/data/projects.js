/** @typedef {'done' | 'current' | 'locked'} ProjectStatus */
/** @typedef {'personal' | 'school' | 'work'} ProjectType */

/**
 * @typedef {Object} Project
 * @property {string} id - unique slug, e.g. 'acme-launch'
 * @property {string} title
 * @property {ProjectType} [type] - personal | school | work (pin/list accent)
 * @property {string} [roleAndTimeframe] - e.g. 'Product lead · 2024'
 * @property {string} [oneLinerProblem] - one sentence: the problem or opportunity
 * @property {string} [description] - short story: what you owned and the outcome
 * @property {string} [popupBlurb] - optional shorter popup body (falls back to trimmed description)
 * @property {string} [motivation] - detail panel: why you built it
 * @property {string} [built] - detail panel: what you shipped (falls back to description)
 * @property {string} [outcome] - detail panel: result / where it stands
 * @property {string[]} [tags] - up to 3 chips, in order: domain, use case, format
 *   (see `src/constants/projectTags.js`). Example:
 *   ['Fitness', 'Habit tracking', 'Mobile / web app']
 *   Do not repeat type/role (“Product”, “Personal”) here.
 * @property {string} [screenshot] - path under /public, e.g. '/projects/acme.png'
 * @property {{ src: string, label?: string }[]} [screenshots] - optional gallery for the detail panel
 * @property {string} [mark] - optional map-pin artwork, e.g. '/projects/marks/cycle.png'
 * @property {string} [liveLink] - live site or demo URL (optional)
 * @property {string} [caseStudyLink] - write-up URL (optional)
 * @property {ProjectStatus} status - 'done' | 'current' | 'locked'
 * @property {number} gx - grid x (legacy pixel map; still useful for tools)
 * @property {number} gy - grid y
 * @property {number} [lat] - WGS84 latitude (preferred on the live street map)
 * @property {number} [lng] - WGS84 longitude
 * @property {string} [districtId] - e.g. 'mission' | 'marina' | 'sunset' | …
 * @property {boolean} [featured] - show in the featured list section
 * @property {string} [featuredLabel] - eyebrow on featured card (default: "Featured")
 */

/** @type {Project[]} */
const projects = [
  {
    id: 'cft',
    title: 'Consistency',
    type: 'personal',
    roleAndTimeframe: 'Personal product · Jun–Aug 2026',
    oneLinerProblem:
      'During a busy internship I kept falling off tracking lifts, and I still needed a clear path toward big strength goals.',
    description:
      'Consistency Fitness Tracker turns powerlifting knowledge into structured blocks and progressive overload, so I can plan cycles, log lifts, and keep moving toward targets like a 315 bench.',
    popupBlurb:
      'A training app I built to keep progressive overload on track through a busy internship.',
    motivation:
      'During a busy internship I kept falling off tracking lifts, and I still needed a clear path toward big strength goals. Spreadsheets and generic apps weren’t enough to keep me honest week to week.',
    built:
      'Consistency turns powerlifting knowledge into structured blocks and progressive overload. I can plan cycles, log lifts, and keep moving toward targets like a 315 bench, end to end as a personal product.',
    outcome:
      'It’s live and I’m still using it as my training system, and continuing to iterate on it as I use it. The build taught me how to ship my first product, and that apps take a lot of time and iteration.',
    tags: ['Fitness', 'Habit tracking', 'Mobile / web app'],
    mark: '/projects/marks/cycle.png',
    liveLink: 'https://consistency-azure.vercel.app',
    status: 'done',
    featured: true,
    featuredLabel: 'Featured',
    districtId: 'sunset',
    lat: 37.73119,
    lng: -122.47628,
    gx: 65,
    gy: 147,
    screenshot: '/projects/cft/home.jpg',
    screenshots: [
      { src: '/projects/cft/home.jpg', label: 'Home' },
      { src: '/projects/cft/program.jpg', label: 'Program' },
      { src: '/projects/cft/history.jpg', label: 'History' },
      { src: '/projects/cft/nutrition.jpg', label: 'Nutrition' },
    ],
  },
  {
    id: 'closesure',
    title: 'CloseSure',
    type: 'school',
    roleAndTimeframe: 'Product lead · team of 3',
    oneLinerProblem:
      'First-time homebuyers get stuck between scattered advice and opaque closing steps, with no clear path from interest to offer.',
    description:
      'CloseSure is a guided web product for first-time buyers. I led discovery through stakeholder interviews, turned findings into a documented feature set, and directed the team through validation and acceptance testing.',
    popupBlurb:
      'A guided homebuying product for first-time buyers — discovery through acceptance testing as product lead.',
    motivation:
      'First-time homebuyers get stuck between scattered advice and opaque closing steps. We set out to make the path from interest to offer feel scoped and testable instead of overwhelming.',
    built:
      'As product lead I ran requirements discovery through 10 stakeholder interviews, prioritized findings into a documented feature set that shaped the roadmap, and directed a 3-person team through requirements validation with 20-user acceptance tests on a React + Tailwind build.',
    outcome:
      'Acceptance testing confirmed the scoped flow: 100% task completion and 9/10 satisfaction. The work locked in how I run discovery → PRD → validation on a small team.',
    tags: ['Housing', 'Homebuying guidance', 'Web app'],
    status: 'done',
    districtId: 'marina',
    lat: 37.8025,
    lng: -122.4365,
    gx: 90,
    gy: 30,
  },
  {
    id: 'finance-dashboard',
    title: 'Personal Finance Dashboard',
    type: 'personal',
    roleAndTimeframe: 'Personal product · Streamlit',
    oneLinerProblem:
      'I needed spending visibility that matched real transaction patterns — not generic budgets that ignored where money actually went.',
    description:
      'A four-module Streamlit dashboard built from user interviews: pipelines over months of transactions, trend analysis, and threshold alerts that made food spend cuttable in half.',
    popupBlurb:
      'A Streamlit dashboard that turns transaction history into spend trends and alerts.',
    motivation:
      'Generic budgets ignored the transaction patterns that actually drove overspend. I scoped the product around what 10+ interviews said people needed to see week to week.',
    built:
      'Shipped a 4-module Python / Streamlit / SQLite product with data pipelines processing 100+ transactions over 4 months, plus trend analysis and threshold alerts prioritized from discovery.',
    outcome:
      'Trend views and alerts cut user food spending by 50%. Source lives on GitHub for iteration and reuse.',
    tags: ['Personal finance', 'Spending insights', 'Web app'],
    caseStudyLink: 'https://github.com/gitraccd/finance_dashboard',
    status: 'done',
    districtId: 'fidi',
    lat: 37.7895,
    lng: -122.401,
    gx: 170,
    gy: 55,
  },
]

export default projects
