export const heroImage =
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2400&auto=format&fit=crop';

export const aboutImage =
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2400&auto=format&fit=crop';

export const aboutThumb =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop';

export const featuredProjects = [
  {
    name: 'Victoria Terrace & Verandah',
    slug: 'victoria-terrace-verandah',
    tag: 'UG',
    category: 'Hospitality',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'ThreeSixty Group Kololo',
    slug: 'threesixty-group',
    tag: 'UG',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Nakasero Tea House',
    slug: 'nakasero-tea-house',
    tag: 'UG',
    category: 'Hospitality',
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'KLA Living Housewares',
    slug: 'kla-living-housewares',
    tag: 'UG',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Silvercrest Bugolobi',
    slug: 'silvercrest',
    tag: 'UG',
    category: 'Workplace',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Private Capital Kampala',
    slug: 'private-capital',
    tag: 'UG',
    category: 'Workplace',
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=2000&auto=format&fit=crop',
  },
  {
    name: 'Mian Express Noodle Bar',
    slug: 'mian-express-noodle-bar',
    tag: 'KE',
    category: 'Hospitality',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=2000&auto=format&fit=crop',
  },
];

export type ProjectDetail = {
  slug: string;
  name: string;
  tag: string;
  category: string;
  client: string;
  size: string;
  location: string;
  completed: string;
  heroImage: string;
  headlineBefore: string;
  headlineEmphasis: string;
  headlineAfter: string;
  statement: string;
  processList: string[];
  paragraphs: string[];
  gallerySide: string;
  galleryMain: string;
  gallerySideCaption?: string;
  midStatement?: string;
  midImageSmall?: string;
  midImageLarge?: string;
  selectedViewsText?: string;
  selectedViews?: string[];
  approachParagraphs?: string[];
  approachFullImage?: string;
  quote?: { name: string; role: string; lines: string[] };
  progressText?: string;
  progressItems?: { image: string; caption: string }[];
  drawingsText?: string;
  drawingsItems?: { image: string; caption?: string }[];
  briefStatement?: string;
  briefImage?: string;
  programmeParagraphs?: string[];
  programmeImage?: string;
};

export const projectDetails: Record<string, ProjectDetail> = {
  'private-capital': {
    slug: 'private-capital',
    name: 'Private Capital Kampala',
    tag: 'UG',
    category: 'Workplace',
    client: 'Private Capital Ltd',
    size: '1,600 sqft',
    location: 'Kampala, Uganda',
    completed: '2024',
    heroImage: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=2400&auto=format&fit=crop',
    headlineBefore: 'Xtian Architects shaped',
    headlineEmphasis: "Private Capital's",
    headlineAfter: 'a considered Nakasero headquarters for a growing financial practice.',
    statement:
      "A compact, carefully planned headquarters in the heart of Kampala for eight people, organized around a central director's pavilion that opens into a boardroom and private client suite.",
    processList: [
      'Site Analysis & Brief',
      'Concept Architecture',
      'Developed Design',
      'Technical Design',
      'Tender Documentation',
      'Procurement & Coordination',
      'Construction Administration',
      'Site Review',
      'Post-Occupancy Evaluation',
    ],
    paragraphs: [
      'A boutique wealth management firm in Nakasero, Kampala, commissioned a considered reworking of its headquarters. The design brings together contemporary lines, locally made elements, and durable materials to create a calm, enduring workplace grounded in its East African context.',
      'The plan organizes client reception, a flexible boardroom, private offices, and shared work areas around a central glazed pavilion. Close coordination with building management extended the architectural language into the elevator lobby, creating a clear and unified arrival sequence.',
    ],
    gallerySide: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop',
    galleryMain: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2200&auto=format&fit=crop',
    gallerySideCaption:
      "The director's pavilion anchors the plan, bringing daylight into the workplace while maintaining a clear threshold between shared and private areas.",
    midStatement:
      'The plan makes careful use of every part of the floorplate, balancing efficient circulation, generous daylight, and a sense of openness.',
    midImageSmall: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop',
    midImageLarge: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2200&auto=format&fit=crop',
    selectedViewsText:
      'Views of the completed Nakasero headquarters, documenting its spatial sequence, material palette, and daylight strategy.',
    selectedViews: [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1200&auto=format&fit=crop',
    ],
    approachParagraphs: [
      'Working with the property managers, the team extended the project language beyond the leased floor and into the elevator vestibule.',
      'This continuous arrival sequence gives visitors an immediate sense of the practice and its setting.',
    ],
    approachFullImage: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=2400&auto=format&fit=crop',
    progressText:
      'Site documentation follows the project from initial coordination and partition setting-out through construction and handover in Kampala.',
    progressItems: [
      {
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1400&auto=format&fit=crop',
        caption: 'Setting out the main spaces and glazed partitions against the existing building structure.',
      },
      {
        image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1400&auto=format&fit=crop',
        caption: 'Locally fabricated timber elements installed as part of the interior architecture.',
      },
      {
        image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1400&auto=format&fit=crop',
        caption: "Glazed partitions complete around the director's pavilion.",
      },
    ],
    quote: {
      name: 'Rick Adkinson',
      role: 'Managing Director, Private Capital Limited',
      lines: [
        'We could never have envisioned the true depth and precision involved in executing a top-tier office fit-out here in Kampala!',
        'We gave Xtian Interiors and Architects our detailed wishlist from day one, and they delivered every single item without compromise. The feedback from our regional clients has been exceptional.',
        'The space sets an incredible tone for how we are perceived in the East African financial market. We finally have an office we are truly proud to call home.',
        'We cannot thank the Xtian Interiors and Architects team enough for their dedication.',
      ],
    },
    drawingsText:
      'Technical plans and spatial studies developed by Xtian Architects to coordinate circulation, daylight, services, and construction details.',
    drawingsItems: [
      {
        image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1400&auto=format&fit=crop',
        caption:
          'Floor plan for the 1,600 sqft headquarters, organizing the central pavilion, private offices, and shared work areas.',
      },
      {
        image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=1400&auto=format&fit=crop',
        caption: 'Partition and joinery details coordinated with the existing building fabric.',
      },
    ],
    briefStatement:
      'The brief called for a durable, high-quality workplace suited to Kampala. Materials and fittings were selected for longevity, ease of maintenance, and a restrained character that will age well.',
    briefImage: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop',
    programmeParagraphs: [
      'Delivering the project required careful coordination of local trades and specialist suppliers. The compact footprint placed a premium on clear documentation and early resolution of the boardroom, private offices, and shared work areas.',
      'The practice worked closely with the project team through construction, reviewing progress against the design intent and coordinating details as they arose on site.',
      'The architectural scope covered initial feasibility, spatial planning, technical documentation, construction review, and post-handover evaluation.',
    ],
    programmeImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop',
  },
};

export const processSteps = [
  {
    number: '01',
    title: 'Brief & Feasibility',
    description:
      'We establish the project brief, site constraints, budget, and ambitions before testing what the place can become.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop',
  },
  {
    number: '02',
    title: 'Site & Context',
    description:
      'We study climate, landscape, movement, neighboring buildings, and local materials to ground each design in its setting.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop',
  },
  {
    number: '03',
    title: 'Concept Architecture',
    description:
      'We shape the first design direction, exploring massing, plan, light, and material character against the brief.',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop',
  },
  {
    number: '04',
    title: 'Developed Design',
    description:
      'We coordinate structure, services, landscape, and material choices into a resolved architectural proposal.',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop',
  },
  {
    number: '05',
    title: 'Technical Design',
    description:
      'We prepare coordinated drawings, specifications, and schedules that communicate design intent clearly to the construction team.',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop',
  },
  {
    number: '06',
    title: 'Tender & Procurement',
    description:
      'We support contractor selection and procurement, helping the client compare proposals against scope, quality, and budget.',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop',
  },
  {
    number: '07',
    title: 'Construction Review',
    description:
      'We review progress, resolve design questions, and coordinate with the wider project team as the architecture takes shape.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
  },
  {
    number: '08',
    title: 'Handover & Evaluation',
    description:
      'We document the completed work and learn from how clients and communities use the building after occupation.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
  },
  {
    number: '09',
    title: 'Long-Term Stewardship',
    description:
      'We consider durability, adaptability, and maintenance from the outset so each project can serve well over time.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop',
  },
];

export const clientLogoGroups = [
  ['Architecture', 'Interior Architecture', 'Urban Design', 'Adaptive Reuse', 'Landscape'],
  ['Site Analysis', 'Concept Design', 'Technical Design', 'Documentation', 'Delivery'],
  ['Residential', 'Workplace', 'Hospitality', 'Civic', 'Mixed-Use'],
];

export const testimonial = {
  quote:
    'We believe architecture should begin with a close reading of place, and create lasting value for the people who use it.',
  name: 'Our approach',
  role: 'Xtian Architects',
};

export const showcaseImage =
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2400&auto=format&fit=crop';

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  const full = projectDetails[slug];
  if (full) return full;

  const base = featuredProjects.find((p) => p.slug === slug);
  if (!base) return undefined;

  const countryNames: Record<string, string> = {
    UG: 'Uganda',
    KE: 'Kenya',
    TZ: 'Tanzania',
    RW: 'Rwanda',
  };

  return {
    slug: base.slug,
    name: base.name,
    tag: base.tag,
    category: base.category,
    client: base.name,
    size: '—',
    location: countryNames[base.tag] ?? base.tag,
    completed: '2024',
    heroImage: base.image,
    headlineBefore: 'Xtian Architects designed',
    headlineEmphasis: `${base.name}'s`,
    headlineAfter: `an architectural project in ${countryNames[base.tag] ?? base.tag}.`,
    statement: `An architectural project shaped by its site, the client's brief, and the everyday needs of the people who use it.`,
    processList: [
      'Site Analysis & Brief',
      'Concept Architecture',
      'Developed Design',
      'Technical Design',
      'Tender Documentation',
      'Procurement & Coordination',
      'Construction Administration',
      'Site Review',
      'Post-Occupancy Evaluation',
    ],
    paragraphs: [
      `We approach ${base.name} through its architecture, context, and relationship to the people who encounter it each day.`,
      'Further project documentation will be published as it becomes available.',
    ],
    gallerySide: base.image,
    galleryMain: base.image,
  };
}

export const insights = [
  {
    slug: 'architectural-cosplay',
    date: 'March 18, 2026',
    title: 'Architectural Cosplay in Urban Development',
    excerpt:
      'A critical look at literal, novelty-driven architecture where developments prioritize gimmick shapes over climate performance, functionality, and lasting commercial value.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1200&auto=format&fit=crop',
    featured: true,
  },
  {
    slug: 'esg-and-social-value-in-commercial-design',
    date: 'January 14, 2026',
    title: 'Building for Climate in East Africa',
    excerpt:
      'Practical ways orientation, shade, ventilation, and material choices can make buildings more comfortable and resource-conscious across the region.',
    image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1200&auto=format&fit=crop',
    featured: true,
  },
  {
    slug: '10-key-components-of-a-great-retail-store',
    date: 'February 25, 2026',
    title: 'Designing a More Legible Public Building',
    excerpt:
      'How entrance, circulation, daylight, and clear sightlines help public buildings feel welcoming and easy to navigate.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop',
    featured: true,
  },
  {
    slug: 'commercial-interior-design-costs-in-kampala',
    date: 'August 10, 2026',
    title: 'Planning a Building Project in Kampala',
    excerpt:
      'A guide to early feasibility, consultant coordination, approvals, and the decisions that shape a realistic project budget.',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop',
    featured: false,
  },
  {
    slug: 'how-interior-design-affects-mental-health',
    date: 'July 8, 2025',
    title: 'Daylight, Shade, and Everyday Wellbeing',
    excerpt:
      'Exploring how daylight, shade, ventilation, and views can support comfort and wellbeing in homes and workplaces.',
    image: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=1200&auto=format&fit=crop',
    featured: false,
  },
  {
    slug: 'reimagining-kampalas-historic-commercial-spaces',
    date: 'June 8, 2025',
    title: "Reimagining Kampala's Historic Commercial Spaces",
    excerpt:
      'Unlocking value in older commercial stock across Kampala through thoughtful adaptive reuse, upgrading infrastructure while retaining architectural soul.',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1200&auto=format&fit=crop',
    featured: false,
  },
  {
    slug: '5-tips-for-a-more-productive-workplace',
    date: 'May 31, 2025',
    title: 'Five Principles for a Well-Planned Workplace',
    excerpt:
      'Five architectural considerations for creating workplaces that support focus, collaboration, comfort, and long-term adaptability.',
    image: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=1200&auto=format&fit=crop',
    featured: false,
  },
  {
    slug: 'when-brand-reputations-decline',
    date: 'April 19, 2025',
    title: 'When Buildings No Longer Meet Their Purpose',
    excerpt:
      'How thoughtful adaptation can extend the life of existing buildings while responding to new uses, codes, and community needs.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop',
    featured: false,
  },
];

export const insightsIntro = {
  label: '(Insights)',
  heading: 'Notes on architecture, place, and the making of enduring buildings.',
};

export type BlogAuthor = {
  name: string;
  role: string;
  bio: string;
  photo: string;
};

export const defaultAuthor: BlogAuthor = {
  name: 'Xtian Architects Studio',
  role: 'Architecture Practice',
  bio: 'Xtian Architects is a Kampala-based architecture practice working across Uganda and East Africa. Our work is shaped by place, climate, material, and the everyday lives of the people who use the built environment.',
  photo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=400&auto=format&fit=crop',
};

export type BlogPost = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  heroImage: string;
  heading: string;
  paragraphs: string[];
  closingStatement?: string;
  author: BlogAuthor;
};

export const blogPosts: Record<string, BlogPost> = {
  'architectural-cosplay': {
    slug: 'architectural-cosplay',
    date: 'March 18, 2026',
    title: 'Architecture Beyond the Gimmick',
    excerpt:
      'Why buildings should be shaped by purpose, climate, and place rather than novelty alone, and how thoughtful design can create lasting civic and environmental value.',
    heroImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2400&auto=format&fit=crop',
    heading: 'What should guide the form of a building?',
    paragraphs: [
      'A striking silhouette can make a building memorable, but novelty alone is a fragile foundation for design. Buildings are experienced over time, through changing light, weather, movement, and everyday use.',
      'Good architecture begins with a deeper set of questions: how does the site shape the plan, how can the building respond to its climate, and what materials are available to build and maintain it well?',
      'When form follows these conditions, it can be distinctive without becoming arbitrary. Structure, circulation, comfort, and maintenance work together rather than compete for attention.',
      'At Xtian Architects, our work across Kampala and East Africa starts with close attention to place and purpose. We aim to make buildings that are clear in their use, considered in their material choices, and durable in the way they serve people.',
    ],
    closingStatement:
      'The most lasting architecture is not a shape imposed on a site, but a thoughtful response to the conditions already there.',
    author: defaultAuthor,
  },
};

export function getBlogPost(slug: string): BlogPost | undefined {
  const full = blogPosts[slug];
  if (full) return full;

  const base = insights.find((p) => p.slug === slug);
  if (!base) return undefined;

  return {
    slug: base.slug,
    date: base.date,
    title: base.title,
    excerpt: base.excerpt,
    heroImage: base.image,
    heading: base.title,
    paragraphs: [base.excerpt, 'The full insight article will be published shortly on xtianarchitects.com.'],
    author: defaultAuthor,
  };
}

export const footerData = {
  brandName: 'Xtian Architects',
  website: 'xtianarchitects.com',
  officeLocation: 'Kampala, Uganda',
  contactEmail: 'hello@xtianarchitects.com',
  copyrightYear: 2026,
  tagline: 'Architecture shaped by place, climate, and everyday life.',
};

export const footerImages = {
  thumb: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop',
  kampala: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2400&auto=format&fit=crop',
};

export const offices = [
  {
    city: 'Kampala',
    lines: ['Xtian Architects Studio', 'Nakasero Hill Road', 'Kampala', 'Uganda'],
    phone: '+256 414 000 000',
    email: 'hello@xtianarchitects.com',
  },
];

export const footerNav = {
  Projects: ['Residential', 'Workplace', 'Hospitality', 'Civic & Mixed-Use'],
  Navigation: ['Architecture', 'Process', 'Studio', 'Insights'],
  Help: ['FAQ', 'Contact', 'Privacy Policy'],
};
