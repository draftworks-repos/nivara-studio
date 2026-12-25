export interface AssetEntry {
  url: string;
  name: string;
}

export const ASSETS = {
  hero_main: {
    url: 'https://images.pexels.com/photos/12119218/pexels-photo-12119218.jpeg?auto=compress&cs=tinysrgb&w=2400',
    name: 'hero-main',
  },
  project_living: {
    url: 'https://images.pexels.com/photos/15533020/pexels-photo-15533020.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'project-living',
  },
  project_bedroom: {
    url: 'https://images.pexels.com/photos/14101565/pexels-photo-14101565.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'project-bedroom',
  },
  project_kitchen: {
    url: 'https://images.pexels.com/photos/35361418/pexels-photo-35361418.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'project-kitchen',
  },
  project_dining: {
    url: 'https://images.pexels.com/photos/35928717/pexels-photo-35928717.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'project-dining',
  },
  project_study: {
    url: 'https://images.pexels.com/photos/12700377/pexels-photo-12700377.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'project-study',
  },
  project_bathroom: {
    url: 'https://images.pexels.com/photos/31267707/pexels-photo-31267707.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'project-bathroom',
  },
  service_design: {
    url: 'https://images.pexels.com/photos/4968698/pexels-photo-4968698.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'service-design',
  },
  service_planning: {
    url: 'https://images.pexels.com/photos/5292194/pexels-photo-5292194.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'service-planning',
  },
  service_kitchen: {
    url: 'https://images.pexels.com/photos/5008398/pexels-photo-5008398.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'service-kitchen',
  },
  service_styling: {
    url: 'https://images.pexels.com/photos/34117279/pexels-photo-34117279.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'service-styling',
  },
  detail_wood: {
    url: 'https://images.pexels.com/photos/9280999/pexels-photo-9280999.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'detail-wood',
  },
  detail_lighting: {
    url: 'https://images.pexels.com/photos/31206787/pexels-photo-31206787.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'detail-lighting',
  },
  detail_fabric: {
    url: 'https://images.pexels.com/photos/7232409/pexels-photo-7232409.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'detail-fabric',
  },
  detail_stone: {
    url: 'https://images.pexels.com/photos/4709482/pexels-photo-4709482.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'detail-stone',
  },
  about_studio: {
    url: 'https://images.pexels.com/photos/5483233/pexels-photo-5483233.jpeg?auto=compress&cs=tinysrgb&w=1400',
    name: 'about-studio',
  },
  evening_day: {
    url: '/images/evening-day.jpg',
    name: 'evening-day',
  },
  evening_night: {
    url: '/images/evening-night.jpg',
    name: 'evening-night',
  },
} as const satisfies Record<string, AssetEntry>;

export type AssetKey = keyof typeof ASSETS;
