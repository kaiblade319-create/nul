export type PageRoute =
  | '/'
  | '/pipeline'
  | '/sandbox'
  | '/agents'
  | '/security'
  | '/products'
  | '/products/sentinel'
  | '/products/sentimark'
  | '/products/geo'
  | '/products/horizon-unbiased'
  | '/products/aethelgard'
  | '/products/prism-nexsus'
  | '/demo';

export interface RouteMeta {
  path: PageRoute;
  label: string;
  title: string;
  description: string;
}

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    title: 'Neluvi SDLC Studio — Ship Enterprise Software in 3–4 Weeks',
    description:
      'Turn business requirement documents into tested, secure, cloud-ready software in 3–4 weeks with 15 AI specialists and human sign-off.',
  },
  {
    path: '/pipeline',
    label: 'Pipeline',
    title: 'Pipeline & 3D Architecture — Neluvi SDLC Studio',
    description:
      'Explore the 6-chapter interactive architecture story, 21 guided delivery stages, live terminal replay, and traceability chain.',
  },
  {
    path: '/sandbox',
    label: 'Sandbox',
    title: 'Try Sample BRD Sandbox — Neluvi SDLC Studio',
    description:
      'Test a sample or custom project brief against our 10-criteria readiness gate and preview generated stories, APIs, and timelines.',
  },
  {
    path: '/agents',
    label: 'Agents',
    title: '15 AI Specialists — Neluvi SDLC Studio',
    description:
      'Meet the 15 specialized AI teammates that read requirements, write tests, build code, check security, and deploy safely.',
  },
  {
    path: '/security',
    label: 'Security',
    title: 'Security, Compliance & Cloud — Neluvi SDLC Studio',
    description:
      'Explore 9 built-in compliance baselines, OWASP checks, human approval gates, and multi-cloud deployment targets.',
  },
  {
    path: '/products',
    label: 'Products',
    title: 'Neluvi Product Suite — 7 Enterprise AI Systems',
    description:
      'Discover all 7 Neluvi AI products built for reliable engineering, safety, analytics, and governed enterprise delivery.',
  },
  {
    path: '/products/sentinel',
    label: 'Neluvi Sentinel',
    title: 'Neluvi Sentinel — Continuous AI Security Guardrails',
    description:
      'Watch running systems and AI workflows around the clock to flag policy drift, risky behavior, and unexpected failures early.',
  },
  {
    path: '/products/sentimark',
    label: 'Neluvi Sentimark',
    title: 'Neluvi Sentimark — Sentiment & Market Signals',
    description:
      'Turn customer feedback, reviews, and market chatter into clear themes so product and business teams prioritize faster.',
  },
  {
    path: '/products/geo',
    label: 'Neluvi GEO',
    title: 'Neluvi GEO — AI Search Visibility Optimization',
    description:
      'Understand how modern AI search tools describe your brand and improve the clarity of your public content.',
  },
  {
    path: '/products/horizon-unbiased',
    label: 'Horizon-Unbiased',
    title: 'Horizon-Unbiased — Fairness & AI Evaluation',
    description:
      'Test AI models and recommendations for hidden bias so enterprise decisions stay fair, transparent, and defensible.',
  },
  {
    path: '/products/aethelgard',
    label: 'Neluvi Aethelgard',
    title: 'Neluvi Aethelgard — Hardened Enterprise Defense',
    description:
      'Strengthen critical software systems with structured defense reviews, risk modeling, and resilient deployment blueprints.',
  },
  {
    path: '/products/prism-nexsus',
    label: 'Prism-Nexsus',
    title: 'Prism-Nexsus — Connected Multi-Source Intelligence',
    description:
      'Bring scattered enterprise data and insights into one clean view so teams spot patterns and act faster.',
  },
  {
    path: '/demo',
    label: 'Contact',
    title: 'Book a Live Demo — Neluvi SDLC Studio',
    description:
      'Bring a real business document to a private sandbox and see Neluvi SDLC Studio build a deployable application live.',
  },
];

const VALID_PATHS = new Set<string>(ROUTES.map((r) => r.path));

/**
 * Normalizes a hash string (e.g. "#/pipeline", "#/products/sentinel", "") into a valid PageRoute.
 */
export function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') {
    return '/';
  }
  const withLeadingSlash = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  const pathOnly = withLeadingSlash.split('?')[0].replace(/\/+$/, '') || '/';
  if (VALID_PATHS.has(pathOnly)) {
    return pathOnly as PageRoute;
  }
  return '/';
}

/**
 * Converts a PageRoute to its canonical URL hash fragment.
 */
export function toRouteHash(route: PageRoute): string {
  return route === '/' ? '#/' : `#${route}`;
}

/**
 * Maps a product ID/slug to its dedicated page route.
 */
export function getProductRoute(productId: string): PageRoute {
  if (productId === 'sdlc-studio') return '/';
  const candidate = `/products/${productId}`;
  return VALID_PATHS.has(candidate) ? (candidate as PageRoute) : '/products';
}

/**
 * Looks up metadata for a given route.
 */
export function getRouteMeta(route: PageRoute): RouteMeta {
  return ROUTES.find((item) => item.path === route) ?? ROUTES[0];
}
