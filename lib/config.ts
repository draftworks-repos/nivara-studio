export interface StudioStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: 'Nivara Studio',
  tagline: 'Residential interior design studio focused on calm, lived-in homes.',
  phone: '+91XXXXXXXXXX',
  whatsapp: '+91XXXXXXXXXX',
  email: 'hello@example.com',
  whatsappGreeting: 'Hello Nivara Studio, I would like to discuss an interior design project.',
  emailSubject: 'Interior design enquiry — Nivara Studio',
  studioLocation: 'Indiranagar, Bengaluru',
  studioHours: 'Monday to Saturday, 10:00 am – 6:30 pm',
  copyrightYear: 2026,
  // Sample values — update here to adjust the studio counters across Home and About pages.
  stats: [
    {
      id: 'years',
      value: 10,
      suffix: '+',
      label: 'Years of practice',
      description: 'Shaping quiet, enduring homes across apartments and independent houses.',
    },
    {
      id: 'projects',
      value: 120,
      suffix: '+',
      label: 'Completed projects',
      description: 'Full interiors and focused room renovations handed over ready to live in.',
    },
    {
      id: 'partners',
      value: 30,
      suffix: '+',
      label: 'Craft partners',
      description: 'Trusted carpenters, stone yards, textile weavers and lighting workshops.',
    },
    {
      id: 'satisfaction',
      value: 95,
      suffix: '%',
      label: 'Happy clients',
      description: 'Homeowners who refer us to family or return when they move again.',
    },
  ] satisfies StudioStat[],
} as const;
