import { type AssetKey } from './assets';

export const ROOM_TYPES = [
  'Living room',
  'Bedroom',
  'Kitchen',
  'Dining room',
  'Study',
  'Bathroom',
] as const;

export const CONTACT_ROOM_TYPES = [
  ...ROOM_TYPES,
  'Full home',
] as const;

export const DESIGN_STYLES = [
  'Warm minimal',
  'Contemporary',
  'Modern Indian',
] as const;

export const BUDGET_RANGES = [
  'Under ₹8 lakh',
  '₹8–15 lakh',
  'Above ₹15 lakh',
] as const;

export type RoomType = (typeof ROOM_TYPES)[number];
export type DesignStyle = (typeof DESIGN_STYLES)[number];
export type BudgetRange = (typeof BUDGET_RANGES)[number];

export interface ProjectDetailImage {
  asset: AssetKey;
  title: string;
  caption: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  roomType: RoomType;
  style: DesignStyle;
  budget: BudgetRange;
  location: string;
  area: string;
  year: string;
  image: AssetKey;
  alt: string;
  featured: boolean;
  story: [string, string];
  details: [ProjectDetailImage, ProjectDetailImage, ProjectDetailImage, ProjectDetailImage];
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  description: string;
  duration: string;
  image: AssetKey;
  alt: string;
  deliverables: [
    { heading: string; text: string },
    { heading: string; text: string },
    { heading: string; text: string },
  ];
}

export interface ProcessStep {
  id: string;
  title: string;
  duration: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StudioValue {
  id: string;
  title: string;
  description: string;
}

const SHARED_DETAIL_SET: Record<string, ProjectDetailImage> = {
  wood: {
    asset: 'detail_wood',
    title: 'Timber grain',
    caption: 'Matte-oiled solid wood finished to age gently with daylight and touch.',
    alt: 'Close-up of natural warm timber joinery grain',
  },
  lighting: {
    asset: 'detail_lighting',
    title: 'Warm lighting',
    caption: 'Layered ambient and task fixtures tuned for soft evenings.',
    alt: 'Warm architectural lighting detail casting gentle shadow',
  },
  fabric: {
    asset: 'detail_fabric',
    title: 'Woven textiles',
    caption: 'Breathable cottons and slub linens chosen for calm visual texture.',
    alt: 'Natural woven upholstery and drapery fabric swatch',
  },
  stone: {
    asset: 'detail_stone',
    title: 'Honed stone',
    caption: 'Low-sheen mineral surfaces that stay cool underfoot and hide daily wear.',
    alt: 'Honed natural stone slab surface with subtle veining',
  },
};

export const PROJECTS: Project[] = [
  {
    slug: 'linden-living-room',
    title: 'Linden Living Room',
    subtitle: 'An airy apartment living space grounded in oak, linen and soft daylight.',
    roomType: 'Living room',
    style: 'Warm minimal',
    budget: '₹8–15 lakh',
    location: 'Indiranagar, Bengaluru',
    area: '420 sq ft',
    year: '2025',
    image: 'project_living',
    alt: 'Calm living room with soft neutral seating, wood accents and natural daylight',
    featured: true,
    story: [
      'The homeowners wanted a living room that could shift effortlessly between quiet weekday mornings and relaxed weekend gatherings. We stripped back heavy wall panelling, opened up the sightline toward the balcony, and kept the furniture low and generously spaced.',
      'A continuous matte-lime wall wash pairs with pale oak joinery and textured linen upholstery. Every storage unit sits flush with the architecture so books, media gear and everyday clutter disappear without crowding the floor.',
    ],
    details: [
      { ...SHARED_DETAIL_SET.wood, caption: 'Brushed oak shelving and fluted cabinet doors milled on site.' },
      { ...SHARED_DETAIL_SET.lighting, caption: 'Dimmable cove washers balanced with warm bedside-tone floor lamps.' },
      { ...SHARED_DETAIL_SET.fabric, caption: 'Unbleached cotton drapery that softens afternoon glare without darkening the room.' },
      { ...SHARED_DETAIL_SET.stone, caption: 'Honed limestone coffee table surface sealed for low-maintenance daily use.' },
    ],
  },
  {
    slug: 'quiet-courtyard-bedroom',
    title: 'Quiet Courtyard Bedroom',
    subtitle: 'A restful primary bedroom shaped around natural teak, lime plaster and woven cotton.',
    roomType: 'Bedroom',
    style: 'Modern Indian',
    budget: 'Under ₹8 lakh',
    location: 'Jubilee Hills, Hyderabad',
    area: '290 sq ft',
    year: '2025',
    image: 'project_bedroom',
    alt: 'Restful bedroom with warm wood bed frame, layered bedding and soft daylight',
    featured: true,
    story: [
      'Designed for a young couple who wanted relief from screens and visual noise, this bedroom keeps only what earns its place. We centred a low solid-teak bed against a calm textured wall and built slender wardrobe shutters with concealed recessed pulls.',
      'Soft woven textiles and warm brass reading lights add quiet depth after sunset. The palette stays restrained so morning light and garden breeze become the main presence in the room.',
    ],
    details: [
      { ...SHARED_DETAIL_SET.wood, caption: 'Reclaimed teak headboard and bedside ledges finished in clear matte wax.' },
      { ...SHARED_DETAIL_SET.fabric, caption: 'Handloom cotton throws and layered linen bedding in muted stone shades.' },
      { ...SHARED_DETAIL_SET.lighting, caption: 'Focused bedside reading sconces wired on independent two-way switches.' },
      { ...SHARED_DETAIL_SET.stone, caption: 'Cool natural stone windowsill ledge doubling as a quiet resting shelf.' },
    ],
  },
  {
    slug: 'stone-and-teak-kitchen',
    title: 'Stone & Teak Kitchen',
    subtitle: 'A hard-working family kitchen pairing seamless stone counters with warm timber cabinetry.',
    roomType: 'Kitchen',
    style: 'Contemporary',
    budget: 'Above ₹15 lakh',
    location: 'Koregaon Park, Pune',
    area: '340 sq ft',
    year: '2026',
    image: 'project_kitchen',
    alt: 'Contemporary kitchen with stone island, warm cabinetry and uncluttered counters',
    featured: true,
    story: [
      'Built for daily Indian cooking as well as slow weekend breakfasts, this kitchen balances high durability with a calm living-space finish. Deep pull-out drawers keep cookware within arm’s reach, while pocket doors tuck small appliances neatly out of view.',
      'A matte stone backsplash runs seamlessly into the worktop to eliminate grime-catching joints. Warm upper timber shutters soften the crisp lines and tie the kitchen visually into the adjoining dining area.',
    ],
    details: [
      { ...SHARED_DETAIL_SET.stone, caption: 'Honed quartz-rich stone worktop and full-height seamless backsplash.' },
      { ...SHARED_DETAIL_SET.wood, caption: 'Moisture-treated timber veneer shutters matched carefully for continuous grain.' },
      { ...SHARED_DETAIL_SET.lighting, caption: 'Glare-free under-cabinet task strips paired with warm island pendants.' },
      { ...SHARED_DETAIL_SET.fabric, caption: 'Natural woven blinds suited to bright morning light and ventilation.' },
    ],
  },
  {
    slug: 'terrace-dining-room',
    title: 'Terrace Dining Room',
    subtitle: 'An unhurried dining space framed for shared meals and soft evening light.',
    roomType: 'Dining room',
    style: 'Warm minimal',
    budget: '₹8–15 lakh',
    location: 'Bandra West, Mumbai',
    area: '260 sq ft',
    year: '2024',
    image: 'project_dining',
    alt: 'Minimal dining room with solid timber table, sculptural chairs and calm walls',
    featured: false,
    story: [
      'Set beside a planted terrace door, this dining room anchors the apartment as a place to gather slowly. We commissioned a solid-wood table proportioned for six to eight guests while preserving clear circulation on all four sides.',
      'A slim crockery console along the back wall houses serving pieces and glassware out of sight, leaving the table free for food, conversation and a single low ceramic vessel.',
    ],
    details: [
      { ...SHARED_DETAIL_SET.wood, caption: 'Rounded-edge dining table crafted in kiln-dried ash with soft oil sheen.' },
      { ...SHARED_DETAIL_SET.lighting, caption: 'Low-hung pendant diffuser casting warm even light across the table.' },
      { ...SHARED_DETAIL_SET.fabric, caption: 'Upholstered seat cushions in stain-resistant muted oatmeal weave.' },
      { ...SHARED_DETAIL_SET.stone, caption: 'Natural travertine console top built to handle warm serving dishes.' },
    ],
  },
  {
    slug: 'timber-reading-study',
    title: 'Timber Reading Study',
    subtitle: 'A quiet home library and desk room tailored for long, distraction-free days.',
    roomType: 'Study',
    style: 'Modern Indian',
    budget: 'Under ₹8 lakh',
    location: 'Sadashivanagar, Bengaluru',
    area: '180 sq ft',
    year: '2025',
    image: 'project_study',
    alt: 'Home study with warm wood desk, built-in shelving and soft natural lighting',
    featured: false,
    story: [
      'Converted from a spare guest corner, this study supports both focused desk work and late-afternoon reading. A deep custom desk sits perpendicular to the window to prevent screen glare while keeping trees within view.',
      'Open shelving alternates with closed lower cabinets to balance personal books and paper files. Soft acoustic curtains and warm wood finishes keep voice calls calm and clear.',
    ],
    details: [
      { ...SHARED_DETAIL_SET.wood, caption: 'Full-width solid wood study desk with integrated cable trough.' },
      { ...SHARED_DETAIL_SET.fabric, caption: 'Heavyweight cotton drapes that dampen echo and soften afternoon sun.' },
      { ...SHARED_DETAIL_SET.lighting, caption: 'Dedicated warm desk lamp balanced with indirect shelf accents.' },
      { ...SHARED_DETAIL_SET.stone, caption: 'Solid stone bookends and matte tray accents matching the room palette.' },
    ],
  },
  {
    slug: 'limestone-bath-suite',
    title: 'Limestone Bath Suite',
    subtitle: 'A serene everyday bathroom finished in matte stone, muted brass and crisp joinery.',
    roomType: 'Bathroom',
    style: 'Contemporary',
    budget: 'Above ₹15 lakh',
    location: 'Vasant Vihar, New Delhi',
    area: '165 sq ft',
    year: '2026',
    image: 'project_bathroom',
    alt: 'Serene bathroom interior with matte stone surfaces, vanity mirror and soft light',
    featured: false,
    story: [
      'We re-planned the wet and dry zones to feel open, calm and effortless to maintain. Continuous matte limestone tiles wrap both floor and walls, eliminating busy grout lines and giving the compact footprint generous visual stillness.',
      'A floating vanity keeps the floor unobstructed while deep drawers hide daily essentials. Warm indirect mirror lighting turns early mornings and late evenings into a quiet routine.',
    ],
    details: [
      { ...SHARED_DETAIL_SET.stone, caption: 'Slip-resistant honed limestone flooring across dry and shower zones.' },
      { ...SHARED_DETAIL_SET.lighting, caption: 'Moisture-rated warm recessed ceiling spots and soft mirror backlighting.' },
      { ...SHARED_DETAIL_SET.wood, caption: 'Sealed walnut vanity drawers engineered for humid bathroom conditions.' },
      { ...SHARED_DETAIL_SET.fabric, caption: 'Heavy waffle-weave cotton towels echoing the soft neutral wall tone.' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'full-home-design',
    title: 'Full-home interior design',
    summary: 'Complete concept, drawings, material palette and site coordination for apartments and houses.',
    description:
      'From initial mood boards to the final cushion placed on handover day, we guide the entire home under one calm visual language. You work with a single studio point of contact who aligns architects, carpenters, electricians and fabricators so decisions stay clear.',
    duration: '14–22 weeks end to end',
    image: 'service_design',
    alt: 'Interior design consultation with material samples and architectural sketches',
    deliverables: [
      { heading: 'Design direction', text: 'Room-by-room spatial concepts, finish palettes and calm 3D lighting studies.' },
      { heading: 'Technical drawings', text: 'Detailed electrical, ceiling, plumbing and custom millwork drawings for site teams.' },
      { heading: 'Site supervision', text: 'Scheduled site walk-throughs, vendor alignment and finishing quality checks.' },
    ],
  },
  {
    id: 'space-planning',
    title: 'Space planning & layout',
    summary: 'Clear floor plans that improve circulation, natural light, ventilation and everyday storage.',
    description:
      'Before choosing a single finish, we study how you move through each room across the day. Careful furniture scaling, sensible storage walls and uncluttered sightlines make even modest city apartments feel noticeably calmer and more generous.',
    duration: '3–5 weeks',
    image: 'service_planning',
    alt: 'Designer reviewing measured architectural floor plans on a studio table',
    deliverables: [
      { heading: 'Measured layouts', text: 'Accurate scaled furniture plans with clear walkways and door-swing checks.' },
      { heading: 'Storage mapping', text: 'Built-in wardrobe, utility and pantry volumes planned around real household items.' },
      { heading: 'Lighting zones', text: 'Layered day-to-night switch circuits designed for comfort and energy restraint.' },
    ],
  },
  {
    id: 'kitchen-wardrobes',
    title: 'Kitchen & wardrobe design',
    summary: 'Durable modular and custom joinery designed around daily cooking, storage and quiet surfaces.',
    description:
      'Kitchens and wardrobes work hardest in any home. We pair smart internal hardware and honest moisture-resistant cores with matte, easy-to-wipe exteriors that stay quiet visually and hold up reliably over years of family use.',
    duration: '6–10 weeks',
    image: 'service_kitchen',
    alt: 'Detailed kitchen cabinetry finishes and functional counter layout',
    deliverables: [
      { heading: 'Ergonomic zones', text: 'Prep, cooking, washing and pantry sequences tailored to how your family cooks.' },
      { heading: 'Material specification', text: 'Worktops, shutters, edge bands and fittings chosen for longevity and repairability.' },
      { heading: 'Joinery drawings', text: 'Elevation and internal divider drawings ready for factory or carpenter build.' },
    ],
  },
  {
    id: 'furniture-styling',
    title: 'Furniture & soft styling',
    summary: 'Thoughtful sourcing of furniture, rugs, drapery, lighting and quiet objects that complete a home.',
    description:
      'For homes where the architectural shell is already ready, we bring warmth and cohesion through proportion-matched furniture, handwoven rugs, breathable curtains, ceramic objects and soft evening lighting—never over-filled, always settled.',
    duration: '4–8 weeks',
    image: 'service_styling',
    alt: 'Curated interior corner with natural textures, ceramics and warm styling',
    deliverables: [
      { heading: 'Furniture curation', text: 'Custom and ready pieces sized accurately to room width and ceiling height.' },
      { heading: 'Textiles & window dress', text: 'Curtains, sheer layers, cushions and rugs matched for tone and daylight control.' },
      { heading: 'Final installation', text: 'Delivery coordination, placement and styling completed before you step back in.' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'consult',
    title: 'Consult',
    duration: '1–2 weeks',
    description:
      'We visit your space or review your floor plan, listen to daily routines, align on realistic budget brackets and map out scope.',
  },
  {
    id: 'design',
    title: 'Design',
    duration: '4–6 weeks',
    description:
      'We develop layouts, tactile material boards, lighting intent and detailed working drawings so every surface is resolved before build begins.',
  },
  {
    id: 'build',
    title: 'Build',
    duration: '8–16 weeks',
    description:
      'Trusted craft partners execute civil updates, joinery, lighting and finishes while our studio tracks progress, quality and timelines.',
  },
  {
    id: 'handover',
    title: 'Handover',
    duration: '1 week',
    description:
      'We complete snag checks, install furniture, hang drapery, tune evening light levels and hand over a home ready to live in from day one.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-budget',
    question: 'What budget range does Nivara Studio work with?',
    answer:
      'Single-room projects typically begin under ₹8 lakh, while multi-room renovations and full apartments generally fall between ₹8–15 lakh or above ₹15 lakh depending on square footage, custom carpentry and stone choices. We confirm a clear estimate before detailed drawings begin.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does a full apartment interior usually take?',
    answer:
      'Design and working drawings take 4 to 6 weeks, followed by 8 to 16 weeks for on-site work, joinery fabrication and final installation. Focused single-room refreshes move faster, usually completing within 6 to 10 weeks from approval.',
  },
  {
    id: 'faq-single-room',
    question: 'Can I hire the studio for just one room or a kitchen?',
    answer:
      'Yes. Many clients start with a living room, primary bedroom, study or kitchen renovation. We design it to sit harmoniously with the rest of your home without requiring a full-house overhaul.',
  },
  {
    id: 'faq-existing',
    question: 'Do you incorporate furniture and heirloom pieces we already own?',
    answer:
      'Gladly. A settled home builds on what already carries meaning. During the consult phase we measure and catalogue existing pieces you want to keep so new joinery, upholstery and wall tones complement them naturally.',
  },
  {
    id: 'faq-visit',
    question: 'What happens during the first consultation or site visit?',
    answer:
      'We walk through the space (or review your builder plan remotely), discuss how each room will be used, review preferred finishes and share honest feedback on timeline, scope and budget before you commit to a design fee.',
  },
];

export const STUDIO_VALUES: StudioValue[] = [
  {
    id: 'proportion',
    title: 'Quiet proportion',
    description:
      'Rooms feel calm when circulation, ceiling height and furniture scale relate easily to one another. We leave generous breathing room so daily life has space to unfold.',
  },
  {
    id: 'materials',
    title: 'Honest materials',
    description:
      'Solid timber, matte stone, lime finishes and woven natural fabrics age gracefully and feel reassuring to touch. We choose finishes that look better five years from now.',
  },
  {
    id: 'clarity',
    title: 'Clear execution',
    description:
      'Good design depends on calm planning. Detailed drawings, transparent budgets and steady communication keep homeowners informed without overwhelming them with noise.',
  },
];
