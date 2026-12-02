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
    id: 'ey-sdlc',
    title: 'Technology Risk Case Study',
    type: 'work',
    roleAndTimeframe: 'EY · Jun–Aug 2026',
    oneLinerProblem:
      'On a Technology Risk engagement I owned SDLC documentation for a new client system — hundreds of evidence files against a fixed budget — and was burning hours just finding what mattered.',
    description:
      'At EY I owned the SDLC documentation for a new system end to end: scoping evidence, interviewing control owners, and turning findings into review-ready documentation. To clear a manual review bottleneck I built a Copilot Studio IT audit assistant that flagged relevant evidence, which I still verified myself.',
    popupBlurb:
      'EY Technology Risk case study: owned SDLC docs for a new system and built a Copilot agent that cut evidence review from ~10 hours to ~2.',
    motivation:
      'I was new to this kind of work and spending hours hunting through evidence for the right artifacts. Hours were charged to the client against a set budget, so staying accurate and on schedule both mattered.',
    built:
      'Owned SDLC documentation for a new system on the engagement — evidence validation across controls and applications, plus 15+ walkthroughs with engineering, audit, and client teams. Diagnosed the manual review bottleneck and shipped an internal Microsoft Copilot Studio agent that searched evidence and flagged what was relevant; I still checked every flag myself. Separately ran a user access review: cleaned messy access lists, matched year-over-year with VLOOKUP/COUNTIF, and followed up on exceptions until the client cleared each one.',
    outcome:
      'Evidence review dropped from about 10 hours to 2 per engagement (~80%), I finished on budget, and my supervisor gave positive feedback. When the first client paused evidence, I asked for more work and joined a second engagement; when both flooded in my last week I prioritized the work I owned, told the second team exactly what I could finish, and left signed-off comments so nothing was ambiguous.',
    tags: ['Technology risk', 'SDLC documentation', 'Internal tool'],
    mark: '/projects/marks/tech-risk.png',
    status: 'done',
    featured: true,
    featuredLabel: 'Internship',
    districtId: 'western-addition',
    lat: 37.782,
    lng: -122.432,
    gx: 95,
    gy: 70,
  },
  {
    id: 'closesure',
    title: 'CloseSure',
    type: 'school',
    roleAndTimeframe: 'IrvineHacks · Mar 2026',
    oneLinerProblem:
      'First-time buyers pay $300–$600 per inspection before knowing a property’s risks — and can’t afford to inspect every listing they browse.',
    description:
      'CloseSure is a free AI pre-screening tool that pulls real municipal permit data for an address and turns it into a plain-English report: good points, risk flags, and questions to ask — before you pay for an inspection.',
    popupBlurb:
      'AI home pre-screen powered by real permit data — good points, risk flags, and questions to ask.',
    motivation:
      'There’s a gap between browsing on Zillow and paying for a full inspection. First-time buyers often don’t know what to look for (lead paint in pre-1980s homes, unpermitted additions), and no free tool gave property-specific risk info at the browsing stage.',
    built:
      'At IrvineHacks 2026 our four-person team shipped an end-to-end flow: Next.js + Tailwind frontend, FastAPI permit lookup against public LA records, and Google Gemini structured into Good Points / Bad Points / Questions grounded in verified permit dates. Includes ADU/permit verification for unpermitted additions.',
    outcome:
      'Fully working address → AI report flow in 36 hours, scoped tightly to one polished path instead of half-finished extras. Write-up on Devpost.',
    tags: ['Housing', 'Permit risk screening', 'Web app'],
    mark: '/projects/marks/closesure.png',
    caseStudyLink: 'https://devpost.com/software/closesure',
    status: 'done',
    districtId: 'marina',
    lat: 37.8025,
    lng: -122.4365,
    gx: 90,
    gy: 30,
    screenshot: '/projects/closesure/gallery.jpg',
    screenshots: [
      { src: '/projects/closesure/gallery.jpg', label: 'Report' },
    ],
  },
  {
    id: 'wealth-wait',
    title: 'Wealth-Wait',
    type: 'school',
    roleAndTimeframe: 'Gemini Prompt-a-thon · May 2026',
    oneLinerProblem:
      'Impulse checkout clicks burn student budgets before anyone stops to ask what that money could become later.',
    description:
      'Wealth-Wait is a Chrome extension that intercepts “Buy Now” / checkout clicks and shows the opportunity cost of the purchase against your monthly budget — how that spend could grow, or what essentials it equals.',
    popupBlurb:
      'Chrome extension that turns impulse buys into opportunity-cost moments before checkout.',
    motivation:
      'As college students we kept falling for consumerism and overspending. We wanted a real-time pause at the exact moment of checkout — not another spreadsheet checked after the fact.',
    built:
      'Built for the CTC × Google Gemini Prompt-a-thon 2026 as a three-person team. The extension hooks checkout actions, loads a monthly budget, and surfaces opportunity-cost visuals so the purchase decision includes tomorrow’s investment, not just today’s cart.',
    outcome:
      'Shipped a styled, functional browser extension from idea to demo under prompt-a-thon constraints. Write-up on Devpost (listed as Worth It).',
    tags: ['Personal finance', 'Impulse control', 'Browser extension'],
    mark: '/projects/marks/wealth-wait.png',
    caseStudyLink: 'https://devpost.com/software/worth-it-43hdk5',
    status: 'done',
    districtId: 'fidi',
    lat: 37.7895,
    lng: -122.401,
    gx: 170,
    gy: 55,
  },
]

export default projects
