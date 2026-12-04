export const AI_TAGS = { tools: 'Built with AI tools', product: 'AI in product' }

export const profile = {
  name: 'Brian Lisondra',
  title: 'Full-stack developer',
  // DRAFT: Brian to confirm
  status: 'Open to work',
  // DRAFT: Brian to confirm
  pitch: 'I ship web products end to end, building with AI and building AI into products.',
  stats: [
    { value: '3', label: 'Years' },
    { value: '7', label: 'Products' },
    { value: '4', label: 'Companies' },
  ],
}

export const hero = {
  greeting: "Hi, I'm Brian",
  // DRAFT: Brian to confirm
  subtitle:
    'Full-stack developer with 3 years of experience who builds with AI, and builds AI into products. Ask my assistant anything about my work.',
}

export const contact = {
  email: 'lisondrabrian48@gmail.com',
  github: 'https://github.com/TotalElderBerry',
  cv: '/brian-lisondra-cv.pdf',
}

export const chatScript = [
  {
    id: 'who',
    question: 'Who is Brian?',
    // DRAFT: Brian to confirm
    answer:
      "Brian Keith G. Lisondra is a full-stack web developer with 3 years of experience. He works across Vue, Laravel and Rust, with Claude Code and Codex in his daily workflow, and at Glophics he did Vue frontend and Laravel backend work across six systems, with deployments on AWS. He studied Computer Science at the University of Cebu (2024) and was a Dean's Lister. He's open to new full-stack roles.",
  },
  {
    id: 'built',
    question: 'What have you built?',
    // DRAFT: Brian to confirm
    answer:
      'Seven products across my roles: NativeCamp AI teachers (voice AI), Aurora (council planning), SKLoud (AI insights for SK councils), Pagvote (pageant voting), and three online sticker shops for Glophics (Sticker Japan, OzStickerPrinting and StickerDot).',
    links: [{ label: 'See projects', href: '#projects' }],
  },
  {
    id: 'ai',
    question: 'What do you build with AI, and how do you keep it reliable?',
    // DRAFT: Brian to confirm
    answer:
      "Brian integrated the OpenAI Realtime API into NativeCamp's web app to power its voice AI teachers. Aurora uses AI that reads council reports and suggests reports, and SKLoud generates AI insights for SK councils. Every AI-assisted change is reviewed and tested before it ships.",
  },
  {
    id: 'stack',
    question: "What's your stack?",
    // DRAFT: Brian to confirm
    answer:
      'Front end: Vue, React, JavaScript, HTML and CSS. Back end: Laravel, CakePHP, Node.js, Java Spring Boot and Rust. Flutter and Java for mobile, C, and AWS for delivery. He speaks Cebuano, Tagalog and English, with intermediate Japanese.',
    links: [{ label: 'See the tools', href: '#skills' }],
  },
  {
    id: 'build',
    question: 'How do you use Claude Code?',
    // DRAFT: Brian to confirm
    answer:
      "Plan the change in small steps, build with Claude Code or Codex using SKLoud's workflow kits, review every diff, then test and open a pull request.",
    links: [{ label: 'How I build with AI', href: '#work-with-ai' }],
  },
  {
    id: 'cv',
    question: 'Can I see your CV?',
    // DRAFT: Brian to confirm
    answer: "Sure, it's one click away.",
    links: [{ label: 'Download CV', href: contact.cv }],
  },
  {
    id: 'hire',
    question: 'How can I hire Brian?',
    // DRAFT: Brian to confirm
    answer: `Email ${contact.email} or find him on GitHub.`,
    links: [
      { label: 'Email Brian', href: `mailto:${contact.email}` },
      { label: 'GitHub', href: contact.github },
    ],
  },
]

export const chatChips = [
  { label: 'My stack', ask: 'stack' },
  { label: 'How I build', ask: 'build' },
  { label: 'Download CV', ask: 'cv' },
  { label: 'Hire me', ask: 'hire' },
]

export const workflow = {
  // DRAFT: Brian to confirm
  intro:
    "Day to day I build with Claude Code and OpenAI Codex, using SKLoud's workflow kits to keep changes planned, reviewed and tested.",
  // DRAFT: Brian to confirm
  steps: [
    { title: 'Plan', detail: 'Break the change into small, testable steps before writing code.' },
    { title: 'Build with Claude Code / Codex', detail: 'Pair with AI coding tools to implement each step.' },
    { title: 'Review', detail: 'Read every diff and review it before it moves on.' },
    { title: 'Test & PR', detail: 'Run the tests, then open a pull request for peer review.' },
  ],
  commands: ['/devkit:branch', '/devkit:commit', '/devkit:pr'],
}

// Lines on the hero's Featured work card (spec wording; separate from project `focus`).
export const featuredCard = [
  { name: 'NativeCamp AI teachers', tag: 'Voice AI' },
  { name: 'Aurora', tag: 'Council planning' },
  { name: 'SKLoud', tag: 'AI insights' },
]

export const featuredProjects = [
  {
    name: 'NativeCamp',
    employer: 'Forty Degrees Celsius Inc.',
    url: 'https://nativecamp.net/',
    image: '/images/nativecamp-home.jpg',
    imageAlt: 'NativeCamp English homepage describing its online lesson service',
    description:
      'An online English conversation service with lessons available on demand.',
    focus: 'Online lessons',
    stack: ['CakePHP', 'Angular', 'Vue'],
    ai: [AI_TAGS.tools, AI_TAGS.product],
    // DRAFT: Brian to confirm
    aiNote:
      'Voice AI teachers that hold live English conversation lessons. Brian integrated the OpenAI Realtime API into the web app.',
    scene: 'teacher',
  },
  {
    name: 'Aurora',
    url: 'https://aurora.skloud.app/',
    image: '/images/aurora-home.jpg',
    imageAlt: 'Aurora homepage inviting residents to see how their SK council spends its budget',
    description:
      'AI-assisted council planning with verifiable financial records and clearer public transparency.',
    focus: 'Council planning',
    stack: ['VueJS', 'Rust'],
    ai: [AI_TAGS.tools, AI_TAGS.product],
    // DRAFT: Brian to confirm
    aiNote: 'Aurora uses AI that reads council reports and suggests reports.',
    scene: 'aurora',
  },
  {
    name: 'SKLoud',
    url: 'https://skloud.app/',
    image: '/images/skloud-home.jpg',
    imageAlt: 'SKLoud homepage showing its youth community platform',
    description:
      'A digital platform connecting Sangguniang Kabataan councils and youth members through community events, announcements, and ways to participate.',
    focus: 'Youth engagement',
    stack: ['VueJS', 'Laravel'],
    ai: [AI_TAGS.tools, AI_TAGS.product],
    // DRAFT: Brian to confirm
    aiNote: 'SKLoud generates AI insights for SK councils.',
    scene: 'insights',
  },
  {
    name: 'Pagvote',
    url: 'https://pagvote.skloud.app/',
    description:
      'A pageant voting platform for discovering events, buying votes, and following results.',
    focus: 'Pageant voting',
    stack: ['VueJS', 'Rust'],
    ai: [AI_TAGS.tools],
  },
]

export const otherCompanyWork = [
  {
    name: 'Sticker Japan',
    employer: 'Glophics Web Design & Advertising Inc.',
    url: 'https://www.stickerjapan.com/',
    description:
      'An online shop for custom stickers, labels, business cards, badges, and magnets.',
    stack: ['VueJS', 'Laravel'],
    ai: [AI_TAGS.tools],
  },
  {
    name: 'OzStickerPrinting',
    employer: 'Glophics Web Design & Advertising Inc.',
    url: 'https://www.ozstickerprinting.com/',
    description:
      'An Australian online shop for custom stickers and product labels.',
    stack: ['VueJS', 'Laravel'],
    ai: [AI_TAGS.tools],
  },
  {
    name: 'StickerDot',
    employer: 'Glophics Web Design & Advertising Inc.',
    url: 'https://www.stickerdot.co.nz/',
    description:
      'A New Zealand online shop for custom stickers and other printed products.',
    stack: ['VueJS', 'Laravel'],
    ai: [AI_TAGS.tools],
  },
]

export const skillGroups = [
  {
    name: 'Front end',
    skills: [
      { name: 'Vue', logos: ['vue'] },
      { name: 'React', logos: ['react'] },
      { name: 'JavaScript', logos: ['javascript'] },
      { name: 'HTML & CSS', logos: ['html5', 'css'] },
    ],
  },
  {
    name: 'Back end',
    skills: [
      { name: 'Laravel', logos: ['laravel'] },
      { name: 'CakePHP', logos: ['cakephp'] },
      { name: 'Node.js', logos: ['nodedotjs'] },
      { name: 'Java · Spring Boot', logos: ['java', 'springboot'] },
      { name: 'REST APIs', logos: [] },
    ],
  },
  {
    name: 'AI in development',
    skills: [
      { name: 'Claude', logos: ['anthropic'] },
      { name: 'OpenAI Codex', logos: ['openai'] },
    ],
  },
  {
    name: 'Delivery',
    skills: [
      { name: 'AWS', logos: ['aws'] },
      { name: 'Testing', logos: [] },
      { name: 'Peer review', logos: [] },
      { name: 'Technical documentation', logos: [] },
    ],
  },
]

export const experience = [
  {
    employer: 'Glophics Web Design & Advertising Inc.',
    role: 'Web Developer',
    dates: 'Jan 2026 — Oct 2026',
  },
  {
    employer: 'Forty Degrees Celsius Inc.',
    role: 'Web Developer',
    dates: 'Jul 2024 — Dec 2025',
  },
  {
    employer: 'SKLoud Software Development Services',
    role: 'Part-time Developer',
    dates: 'Mar 2024 — Jul 2024',
  },
  {
    employer: 'Azeus Systems Philippines Ltd.',
    role: 'On-the-Job Trainee',
    dates: 'Sep 2023 — Nov 2023',
  },
]
