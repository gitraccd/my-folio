/** @typedef {'done' | 'current' | 'locked'} ProjectStatus */
/** @typedef {'personal' | 'school' | 'work'} ProjectType */

/**
 * @typedef {Object} ProjectMetric
 * @property {string} label
 * @property {string} value
 */

/**
 * @typedef {Object} Project
 * @property {string} id
 * @property {string} title
 * @property {ProjectType} [type]
 * @property {string} [role] - short role label for Overview
 * @property {string} [roleAndTimeframe] - e.g. 'EY · Jun–Aug 2026'
 * @property {string} [elevatorPitch] - Overview pitch (1–2 sentences)
 * @property {string} [oneLinerProblem] - list-card teaser; falls back for pitch
 * @property {string} [description]
 * @property {string} [popupBlurb]
 * @property {string} [roleEvidence] - My role: what you personally did
 * @property {string} [roleEvidenceFocus] - skills this section stresses
 * @property {string} [motivation] - legacy / optional context
 * @property {string} [built] - legacy fallback for roleEvidence
 * @property {string} [outcome]
 * @property {ProjectMetric[]} [metrics] - Overview big numbers
 * @property {string[]} [tags]
 * @property {string} [screenshot] - hero / concept image
 * @property {{ src: string, label?: string }[]} [screenshots]
 * @property {string} [videoUrl] - demo / walkthrough video
 * @property {string} [mark]
 * @property {string} [liveLink]
 * @property {string} [caseStudyLink]
 * @property {string} [evidenceNote] - e.g. confidential client work
 * @property {ProjectStatus} status
 * @property {number} gx
 * @property {number} gy
 * @property {number} [lat]
 * @property {number} [lng]
 * @property {string} [districtId]
 * @property {boolean} [featured]
 * @property {string} [featuredLabel]
 */

/** @type {Project[]} */
const projects = [
  {
    id: 'cft',
    title: 'Consistency',
    type: 'personal',
    role: 'Solo product builder',
    roleAndTimeframe: 'Personal product · Jun–Aug 2026',
    elevatorPitch:
      'A training app that turns powerlifting knowledge into weekly blocks and progressive overload, so you can log lifts and stay on track without rebuilding the plan every week.',
    oneLinerProblem:
      'During a busy internship I kept falling off tracking lifts, and I still needed a clear path toward big strength goals.',
    description:
      'Consistency Fitness Tracker turns powerlifting knowledge into structured blocks and progressive overload, so I can plan cycles, log lifts, and keep moving toward targets like a 315 bench.',
    popupBlurb:
      'A training app I built to keep progressive overload on track through a busy internship.',
    roleEvidenceFocus: 'Product thinking, shipping, learning from users',
    roleEvidence:
      'I scoped the product from my own training pain and from talking to other lifters who skipped spreadsheet recalculation. I designed the flow in Figma, then shipped the MVP myself (React, TypeScript, Supabase, Vercel): auto-generated weekly weight targets, one-tap repeat of the last entry, and a monthly block so the numbers are already there. When friends tried it, they said it had a learning curve and felt locked to my plan, so I kept iterating on clarity and flexibility. I still use it as my own system.',
    outcome:
      'Live on Vercel and still in daily use. The main lesson was that what feels obvious to the builder is not obvious to anyone else until real users try it.',
    metrics: [
      { label: 'Scope', value: 'Solo MVP' },
      { label: 'Stack', value: 'React · Supabase' },
      { label: 'Status', value: 'Live + in use' },
    ],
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
    role: 'Technology Risk Intern',
    roleAndTimeframe: 'EY · Jun–Aug 2026',
    elevatorPitch:
      'On a Technology Risk engagement I owned SDLC documentation for a new client system, then built a Copilot assistant so evidence review stopped eating the budget.',
    oneLinerProblem:
      'On a Technology Risk engagement I owned SDLC documentation for a new client system, with hundreds of evidence files against a fixed budget.',
    description:
      'At EY I owned the SDLC documentation for a new system end to end, and built a Copilot Studio IT audit assistant that flagged relevant evidence for me to verify.',
    popupBlurb:
      'EY case study: owned SDLC docs for a new system and cut evidence review from ~10 hours to ~2 with Copilot.',
    roleEvidenceFocus: 'Ownership, problem-solving, using tools without cutting corners',
    roleEvidence:
      'I owned the SDLC documentation workstream for a new system: pulling evidence, running walkthroughs with engineering and client teams, and turning that into review-ready docs. Finding the right files was eating hours, so I built an IT audit assistant in Microsoft Copilot Studio, gave it context for what I needed, and had it flag likely matches. I still checked every flag myself because the work stayed on me. I also cleaned and matched year-over-year access lists for a user access review, then followed up on exceptions until the client cleared each one.',
    outcome:
      'Evidence review went from about 10 hours to about 2 (~80%). I finished on budget and got positive supervisor feedback. When evidence paused, I asked for more work on a second engagement. When both flooded in my last week, I prioritized the work I owned, told the other team what I could finish, and left clear handoff comments.',
    metrics: [
      { label: 'Evidence review', value: '~10h → ~2h' },
      { label: 'Walkthroughs', value: '15+' },
      { label: 'Result', value: 'On budget' },
    ],
    tags: ['Technology risk', 'SDLC documentation', 'Internal tool'],
    mark: '/projects/marks/tech-risk.png',
    evidenceNote:
      'Client work is confidential, so there is no public demo or screenshot set. Metrics and role detail above are what I can share.',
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
    role: 'Frontend and product design',
    roleAndTimeframe: 'IrvineHacks · Mar 2026',
    elevatorPitch:
      'A free AI pre-screen for first-time homebuyers: enter an address, pull real permit data, and get plain-English good points, risk flags, and questions to ask before you pay for an inspection.',
    oneLinerProblem:
      'First-time buyers pay $300–$600 per inspection before knowing a property’s risks, and cannot afford to inspect every listing they browse.',
    description:
      'CloseSure pulls municipal permit records and uses Gemini to produce a clear report: good points, bad points, and questions to ask.',
    popupBlurb:
      'AI home pre-screen powered by real permit data.',
    roleEvidenceFocus: 'Leadership, design, communicating with a prototype',
    roleEvidence:
      'On a team that did not know each other well, I started by asking what everyone was strong at, then took frontend and design while others owned the backend. I wanted a landing page so first-time buyers would understand the product before using it. Teammates thought we did not have time, so I built a quick mockup in Cursor to show the flow and how fast it could ship. Once they saw it, they agreed and gave notes that I worked into the final UI. Judges called out how intuitive the product felt, which was the part I designed.',
    outcome:
      'Shipped a full address-to-report flow in 36 hours at IrvineHacks 2026. Write-up and gallery on Devpost.',
    metrics: [
      { label: 'Event', value: 'IrvineHacks 2026' },
      { label: 'Build window', value: '36 hours' },
      { label: 'My focus', value: 'Frontend · UX' },
    ],
    tags: ['Housing', 'Permit risk screening', 'Web app'],
    mark: '/projects/marks/closesure.png',
    caseStudyLink: 'https://devpost.com/software/closesure',
    videoUrl: 'https://www.youtube.com/watch?v=hAZS-MU_Xfs',
    status: 'done',
    districtId: 'marina',
    lat: 37.8025,
    lng: -122.4365,
    gx: 90,
    gy: 30,
    screenshot: '/projects/closesure/gallery.jpg',
    screenshots: [
      { src: '/projects/closesure/gallery.jpg', label: 'Report' },
      { src: '/projects/closesure/thumb.png', label: 'Concept' },
    ],
  },
  {
    id: 'wealth-wait',
    title: 'Wealth-Wait',
    type: 'school',
    role: 'Team builder',
    roleAndTimeframe: 'Gemini Prompt-a-thon · May 2026',
    elevatorPitch:
      'A Chrome extension that pauses checkout, shows the opportunity cost of an impulse buy against your monthly budget, and asks what that money could become later.',
    oneLinerProblem:
      'Impulse checkout clicks burn student budgets before anyone stops to ask what that money could become later.',
    description:
      'Wealth-Wait intercepts Buy Now / checkout clicks and surfaces opportunity-cost visuals before the purchase goes through.',
    popupBlurb:
      'Chrome extension that turns impulse buys into opportunity-cost moments before checkout.',
    roleEvidenceFocus: 'Product framing, rapid prototyping with AI tools',
    roleEvidence:
      'With Elaine and Jeff on the CTC × Google Gemini Prompt-a-thon team, we scoped a real checkout pause instead of another budget spreadsheet. I helped shape the product story (impulse now vs investment later) and pushed the extension UI so the moment of purchase felt clear and usable under a short build window. We used Gemini to move from idea to a styled, working extension quickly, then tightened the demo path for judges.',
    outcome:
      'Shipped a working Chrome extension demo for the prompt-a-thon. Write-up on Devpost (listed as Worth It).',
    metrics: [
      { label: 'Event', value: 'Gemini Prompt-a-thon' },
      { label: 'Format', value: 'Chrome extension' },
      { label: 'Team', value: '3 builders' },
    ],
    tags: ['Personal finance', 'Impulse control', 'Browser extension'],
    mark: '/projects/marks/wealth-wait.png',
    caseStudyLink: 'https://devpost.com/software/worth-it-43hdk5',
    evidenceNote:
      'No demo video, screenshots, or download build yet. Only the Devpost write-up is linked for now.',
    status: 'done',
    districtId: 'fidi',
    lat: 37.7895,
    lng: -122.401,
    gx: 170,
    gy: 55,
  },
]

export default projects
