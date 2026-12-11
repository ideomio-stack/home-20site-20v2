export interface ServiceItem {
  num: string;
  title: string;
  desc: string;
  tag: string;
  img: string;
  hook: string;
  body: string;
  bullets: string[];
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    num: '01',
    title: 'Paid Ads',
    desc: 'Performance media across Google, Meta & beyond. We build campaigns that convert, not just get clicks.',
    tag: 'PERFORMANCE',
    img: 'https://itscraft.com/wp-content/uploads/2025/11/SundryCraft_PaulaCodoner-1-2.jpg',
    hook: 'Performance that pays for itself.',
    body: 'Data-driven ad ecosystems across Google, Meta, TikTok & beyond — engineered to turn every dollar into measurable, scalable revenue.',
    bullets: [
      'Full-funnel campaign architecture',
      'Real-time bid optimization & creative testing',
      'Custom attribution models',
      'Weekly performance reporting',
    ],
  },
  {
    num: '02',
    title: 'AI SEO',
    desc: "Optimised to be cited, recommended, and surfaced by ChatGPT, Perplexity, and Google's AI Overviews.",
    tag: 'VISIBILITY',
    img: 'https://itscraft.com/wp-content/uploads/2025/11/SundryCraft_PaulaCodoner-8.jpg',
    hook: 'Be the answer AI gives.',
    body: 'Optimize your brand to be cited, recommended, and surfaced by ChatGPT, Perplexity, Gemini, and Google AI Overviews.',
    bullets: [
      'Entity-based content architecture for LLM citation',
      'Structured data for AI search results',
      'Brand authority across AI sources',
      'AI citation frequency monitoring',
    ],
  },
  {
    num: '03',
    title: 'Email Strategy',
    desc: 'Lifecycle campaigns, flows, and newsletters engineered to turn subscribers into loyal revenue.',
    tag: 'RETENTION',
    img: 'https://itscraft.com/wp-content/uploads/2025/11/SundryCraft_PaulaCodoner-2.jpg',
    hook: 'Revenue on autopilot.',
    body: 'Lifecycle flows, retention sequences, and revenue-driving newsletters that convert one-time buyers into loyal, repeat customers.',
    bullets: [
      'Welcome, abandoned cart & post-purchase flows',
      'Advanced behavior-based segmentation',
      'A/B testing for subject lines & CTAs',
      'Klaviyo, Mailchimp & HubSpot',
    ],
  },
  {
    num: '04',
    title: 'Brand Strategy',
    desc: 'Positioning, identity, and messaging that makes your business impossible to ignore.',
    tag: 'IDENTITY',
    img: '/flower-brand-strategy.jpeg',
    hook: 'Make them remember you.',
    body: 'Positioning, identity, and narrative systems that differentiate your business in crowded markets — so competitors become irrelevant.',
    bullets: [
      'Market positioning & competitive whitespace',
      'Brand voice, tone & visual identity',
      'Customer persona research',
      'Brand guidelines & consistency',
    ],
  },
  {
    num: '05',
    title: 'SEO',
    desc: 'Technical and content-driven strategies that compound over time and own organic traffic.',
    tag: 'AUTHORITY',
    img: 'https://itscraft.com/wp-content/uploads/2025/11/SundryCraft_PaulaCodoner-3-2.jpg',
    hook: 'Own page one. Permanently.',
    body: 'Technical architecture, content velocity, and authority building engineered to compound your organic traffic month over month.',
    bullets: [
      'Core Web Vitals & crawlability audit',
      'Content mapped to search intent',
      'High-authority link acquisition',
      'Competitive gap analysis',
    ],
  },
  {
    num: '06',
    title: 'P/R',
    desc: 'Strategic press, earned media, and thought leadership that builds lasting credibility.',
    tag: 'INFLUENCE',
    img: '/pr-flower-2.jpeg',
    hook: 'Earn the spotlight.',
    body: "Strategic media placements, thought leadership positioning, and narrative control that build the kind of brand authority money can't buy.",
    bullets: [
      'Earned media across tier-1 publications',
      'Crisis communication & rapid response',
      'Executive thought leadership',
      'Media relationship development',
    ],
  },
];
