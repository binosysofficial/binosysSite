/** Stroke icons (24x24, Lucide-style paths). */
export const ICONS: Record<string, string> = {
  app: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6M14 4l-4 16',
  cloud: 'M17.5 19H8a6 6 0 1 1 5.7-7.9A4.5 4.5 0 1 1 17.5 19z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
  zap: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  chart: 'M3 3v18h18M7 15l4-4 3 3 6-6',
  layers: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  check: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  gem: 'M6 3h12l4 6-10 12L2 9l4-6zM2 9h20M12 21L8 9l4-6 4 6-4 12',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6',
  phone: 'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z',
  pin: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
};

export const SERVICES = [
  {
    icon: 'app',
    title: 'Application Development',
    desc: 'Native and cross-platform web & mobile applications engineered for speed, reliability and user adoption.',
    points: ['iOS, Android & Web', 'Angular / React / Flutter', 'Offline-first & real-time sync', 'App Store & Play Store launch'],
  },
  {
    icon: 'code',
    title: 'Custom Software',
    desc: 'Bespoke enterprise systems that automate manual workflows, unify data and eliminate operational bottlenecks.',
    points: ['ERP, CRM & internal portals', 'API & legacy integrations', 'Role-based access & audit logs', 'Clean, maintainable architecture'],
  },
  {
    icon: 'cloud',
    title: 'SaaS & Cloud Services',
    desc: 'End-to-end SaaS product engineering — from multi-tenant foundations and billing to automated cloud DevOps.',
    points: ['Multi-tenant SaaS architecture', 'Subscriptions & metering', 'Executive analytics dashboards', 'CI/CD & 99.9% SLA operations'],
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    icon: 'layers',
    tag: 'Architecture',
    title: 'Clean, Modular Systems',
    desc: 'Domain-driven boundaries, strongly typed APIs, and documented codebases built so your internal team can scale them effortlessly.',
  },
  {
    icon: 'check',
    tag: 'Quality',
    title: 'Automated Testing & CI/CD',
    desc: 'Every pull request runs unit, integration, and regression checks with zero-downtime deployment pipelines.',
  },
  {
    icon: 'shield',
    tag: 'Security',
    title: 'Security & Full IP Ownership',
    desc: 'Signed NDAs, OWASP-hardened endpoints, encrypted data in transit and at rest, and 100% source code ownership.',
  },
  {
    icon: 'chart',
    tag: 'Reliability',
    title: 'Telemetry & SLA Uptime',
    desc: 'Structured logging, real-time performance tracing, and proactive alerts keep mission-critical software dependable.',
  },
];

export const STEPS = [
  { n: '01', t: 'Discovery', d: 'Architecture workshops to define business goals, user flows, risks and a realistic roadmap.' },
  { n: '02', t: 'Design', d: 'System blueprints, wireframes and interactive UI prototypes validated before writing production code.' },
  { n: '03', t: 'Engineering', d: 'Two-week agile sprints with staging builds, peer code reviews and automated QA coverage.' },
  { n: '04', t: 'Launch & Scale', d: 'Production rollout, observability dashboards, SLA support and continuous feature delivery.' },
];

export const TECH = ['Angular', 'React', 'Node.js', 'Python', 'Flutter', 'AWS', 'Azure', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'Firebase', 'TypeScript', 'Go'];

export const TESTIMONIALS = [
  { q: 'Binosys delivered our SaaS MVP in 14 weeks. The code quality, documentation and communication were exactly what we needed as a growing company.', n: 'Priya Raman', r: 'Founder & CEO, LedgerLoop' },
  { q: 'Their custom ERP replaced five disconnected tools and saved our operations team over 30 hours a week.', n: 'Arjun Mehta', r: 'COO, Kinetic Logistics' },
  { q: 'Reliable, transparent and technically strong. They operate with the rigor of an in-house engineering org.', n: 'Sarah Collins', r: 'VP Product, Fitly Health' },
];
