// AUTO-GENERATED CONTENT SNAPSHOT FROM TICOSO VISUAL CMS BUILDER
import { SiteContent } from '../context/ContentContext';
import { defaultSiteContent } from '../content/defaultContent';

export const INITIAL_SITE_CONTENT: SiteContent = defaultSiteContent;

export const programmes = INITIAL_SITE_CONTENT.programmes;
export const impactStatistics = INITIAL_SITE_CONTENT.stats;
export const newsArticles = INITIAL_SITE_CONTENT.news;

export const projects = [
  {
    id: 'proj-solar-irr',
    title: 'Shire Valley Solar Drip Irrigation Scheme',
    programmeId: 'prog-agri',
    description: 'Constructing solar-powered irrigation schemes to enable dry-season farming for over 350 rural households.',
    longDescription: 'This project installs photovoltaic water pump systems along floodplains, diverting sustainable water sources to dry-season crops. Farmers who previously relied on unreliable rain can now harvest three times a year, ensuring food security and earning cash income through surplus vegetable sales.',
    location: 'Makhanga Area, Nsanje',
    status: 'ongoing',
    beneficiaryTarget: 1750,
    budgetUSD: 45000,
    startDate: '2025-02-15',
    endDate: '2026-08-30',
    imageUrl: '',
    featured: true
  },
  {
    id: 'proj-wash-school',
    title: 'Safe WASH facilities in Primary Schools',
    programmeId: 'prog-edu',
    description: 'Building modern toilet structures, drilling clean water boreholes, and distributing sanitary wear to ensure girls stay in school.',
    longDescription: 'By constructing modern, VIP-latrines with private changing rooms and installing water handpumps inside schools, we are improving hygienic safety and removing major educational barriers for adolescent girls.',
    location: 'Tengani and Chimombo Schools',
    status: 'completed',
    beneficiaryTarget: 3400,
    budgetUSD: 28000,
    startDate: '2024-06-01',
    endDate: '2025-05-15',
    imageUrl: '',
    featured: true
  },
  {
    id: 'proj-maternal-mobile',
    title: 'Ndamera Mobile Maternal & Infant Health Outposts',
    programmeId: 'prog-health',
    description: 'Deploying motorcycle-ambulance referrals and monthly nutritional screening clinics in hard-to-reach rural zones.',
    longDescription: 'Ndamera border communities face long distances to health centers. Our mobile outposts ensure expectant mothers receive prenatal checkups, tetanus vaccinations, and emergency transport assistance.',
    location: 'Ndamera and Nyachilenda, Nsanje',
    status: 'ongoing',
    beneficiaryTarget: 4200,
    budgetUSD: 32000,
    startDate: '2025-01-10',
    endDate: '2026-12-31',
    imageUrl: '',
    featured: true
  }
];

export const galleryItems: any[] = [];
export const partners = INITIAL_SITE_CONTENT.partners || [];
export const staffMembers = INITIAL_SITE_CONTENT.team || [];
export const reports = INITIAL_SITE_CONTENT.resources?.documents || [];
export const successStories = INITIAL_SITE_CONTENT.news || [];
