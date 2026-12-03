export const AI_TAGS = { tools: 'Built with AI tools', product: 'AI in product' }

export const hero = {
  experience: { years: '3 years', label: 'of full-stack web development' },
  // DRAFT: Brian to confirm
  headline: 'Full-stack developer who builds with AI, and builds AI into products.',
  // DRAFT: Brian to confirm
  intro:
    "I'm Brian Keith G. Lisondra. I ship web products end to end with Claude Code and Codex in my workflow, with planning, review and tests in the loop, and I work on products with AI built in, like real-time voice teachers.",
  // DRAFT: Brian to confirm
  stackLine: 'Vue · Laravel · Rust · Claude Code · OpenAI Codex',
}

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
      'Voice AI teachers that hold live English conversation lessons, built on the OpenAI Realtime API.',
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
    dates: 'Jan 2026 — Present',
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
