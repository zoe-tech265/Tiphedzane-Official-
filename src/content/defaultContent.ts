/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * Pure TypeScript Default Content Store (No JSON Files)
 */

import { SiteContent, DownloadableFile, NewsArticleItem } from '../context/ContentContext';

export const defaultNavigationContent = {
  topBar: {
    locationLabel: "NSANJE DISTRICT, MALAWI",
    registrationLabel: "NGO/R/14/08",
    email: "info@tiphedzane.org",
    phone: "+265 888 123 456"
  },
  branding: {
    organizationName: "TIPHEDZANE",
    subTitle: "Community Support Organisation",
    motto: "Let us support each other"
  },
  navGroups: [
    {
      label: "About Us",
      trigger: "about",
      items: [
        { label: "Who We Are", path: "/about" },
        { label: "Vision & Mission", path: "/about/vision" },
        { label: "Our Story", path: "/about/story" }
      ]
    },
    {
      label: "Work",
      trigger: "work",
      items: [
        { label: "Programmes", path: "/programmes" },
        { label: "Projects", path: "/projects" }
      ]
    },
    {
      label: "Impact",
      trigger: "impact",
      items: [
        { label: "Statistics", path: "/impact" },
        { label: "Success Stories", path: "/impact/success" },
        { label: "Gallery", path: "/gallery" }
      ]
    },
    {
      label: "Resources",
      trigger: "resources",
      items: [
        { label: "News & Media", path: "/news" },
        { label: "Upcoming Events", path: "/events" },
        { label: "Resources & Publications", path: "/resources" },
        { label: "Partners & Donors", path: "/partners" }
      ]
    },
    {
      label: "Get Involved",
      trigger: "involved",
      items: [
        { label: "Volunteer", path: "/volunteer" },
        { label: "Careers", path: "/careers" },
        { label: "Partner With Us", path: "/partners" },
        { label: "Donate", path: "/donate" },
        { label: "Contact Community Team", path: "/contact" }
      ]
    }
  ],
  actions: {
    donateButtonLabel: "Donate Now",
    donatePath: "/donate",
    cmsStudioButtonLabel: "CMS Studio"
  }
};

export const defaultSiteContent: SiteContent = {
  hero: {
    badge: "TIPHEDZANE COMMUNITY SUPPORT ORGANISATION",
    orgTitle: "Tiphedzane Community Support Organisation (TICOSO)",
    titleMain: "Empowering Communities.",
    titleAccent: "Transforming Lives.",
    titleGradient: "Building a Better Malawi.",
    description: "Tiphedzane Community Support Organisation (TICOSO) is a registered Malawian non-profit organisation working with communities to improve health, education, livelihoods, environmental sustainability and social wellbeing. Since 2003, we have partnered with communities and stakeholders to create lasting positive change across Malawi.",
    primaryCta: "Our Programmes",
    primaryCtaPath: "/programmes",
    secondaryCta: "Get Involved",
    secondaryCtaPath: "/contact",
    bgImageUrl: "",
    bgImagePosition: "center"
  },
  stats: [
    { id: "1", number: "20+", label: "Years of Community Service", subtext: "Partnering with communities across Malawi since 2003" },
    { id: "2", number: "Health", label: "Community Health Care", subtext: "Essential health services & HIV prevention" },
    { id: "3", number: "Education", label: "Youth & Children", subtext: "Promoting quality education and youth development" },
    { id: "4", number: "Livelihoods", label: "Food & Agriculture", subtext: "Strengthening household incomes and resilience" },
    { id: "5", number: "Conservation", label: "Environmental Health", subtext: "Tree planting and climate change awareness" }
  ],
  programmes: [
    {
      id: "health-1",
      title: "Health",
      tagline: "Essential Healthcare & Prevention",
      desc: "Supporting community health, HIV prevention, care and access to essential health services.",
      icon: "HeartPulse",
      metric: "Active Community Outreach",
      color: "from-rose-500 to-emerald-600",
      bgColor: "bg-rose-500/10",
      imageUrl: "",
      featured: true
    },
    {
      id: "edu-2",
      title: "Education",
      tagline: "Youth & Child Development",
      desc: "Promoting quality education, youth development and opportunities for vulnerable children.",
      icon: "GraduationCap",
      metric: "Youth Empowerment",
      color: "from-indigo-500 to-purple-600",
      bgColor: "bg-indigo-500/10",
      imageUrl: "",
      featured: true
    },
    {
      id: "food-3",
      title: "Food Security & Livelihoods",
      tagline: "Agricultural Income & Resilience",
      desc: "Helping families strengthen food production, household incomes and resilience.",
      icon: "Sprout",
      metric: "Household Resilience",
      color: "from-amber-500 to-emerald-600",
      bgColor: "bg-amber-500/10",
      imageUrl: "",
      featured: true
    },
    {
      id: "env-4",
      title: "Environment & Climate",
      tagline: "Conservation & Tree Planting",
      desc: "Promoting tree planting, environmental conservation and climate change awareness.",
      icon: "Trees",
      metric: "Tree Planting & Care",
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-500/10",
      imageUrl: "",
      featured: true
    }
  ],
  contact: {
    email: "info@tiphedzane.org",
    address: "TICOSO Field HQ, Main Road, Nsanje Boma",
    district: "Nsanje District, Shire Valley, Southern Malawi",
    registration: "NGO Board Reg: NGO/R/14/08 | CONGOMA Reg: C568/2013",
    auditor: "Independent Annual Audit Compliance",
    phone: "+265 888 123 456 / +265 999 654 321"
  },
  social: {
    facebookUrl: "https://facebook.com/ticosomalawi",
    twitterUrl: "https://twitter.com/ticoso_mw",
    instagramUrl: "https://instagram.com/ticoso_malawi",
    linkedinUrl: "https://linkedin.com/company/ticoso-malawi",
    youtubeUrl: "https://youtube.com/c/ticosomalawi",
    whatsappNumber: "+265888123456"
  },
  documents: [
    {
      id: "doc-2025-audit",
      title: "TICOSO Audited Financial Report FY 2025",
      category: "Audit & Finance",
      description: "Full independent external audit report covering donor expenditure, programme overheads, and asset registers.",
      fileSize: "2.4 MB",
      fileType: "PDF",
      fileDataUrl: "#",
      uploadDate: "15/01/2026",
      downloadCount: 428
    },
    {
      id: "doc-2025-annual",
      title: "Annual Impact & Field Evaluation Report 2025",
      category: "Annual Report",
      description: "Comprehensive multi-sector impact metrics, beneficiary case studies, and field survey results across 5 traditional authorities in Nsanje.",
      fileSize: "5.1 MB",
      fileType: "PDF",
      fileDataUrl: "#",
      uploadDate: "10/01/2026",
      downloadCount: 612
    }
  ] as DownloadableFile[],
  about: {
    headline: "About Tiphedzane Community Support Organisation",
    subheadline: "A Registered Malawian Non-Profit Organisation Established in 2003",
    story: "Tiphedzane Community Support Organisation (TICOSO) is a registered Malawian non-profit organisation established in 2003. The organisation was founded in response to the growing impact of HIV and AIDS on vulnerable households in Nsanje District. Over the years, TICOSO has expanded its work to improve health, education, livelihoods, environmental sustainability and community resilience.",
    mission: "To empower communities through sustainable development programmes that improve quality of life and promote self-reliance.",
    vision: "Healthy, empowered and resilient communities living with dignity.",
    values: "Integrity • Accountability • Transparency • Community Participation • Respect • Inclusion • Sustainability"
  },
  team: [
    {
      id: "team-1",
      name: "Mike Dansa",
      role: "CEO",
      department: "",
      email: "mike@tiphedzane.org",
      bio: "",
      imageUrl: "https://res.cloudinary.com/zv3kqqqa/image/upload/v1786717155/TICOSO_1210099935_ikhseg_ca9ada.webp"
    },
    {
      id: "team-2",
      name: "Timmy Mayamiko Kawiya",
      role: "Finance and Administration Manager",
      department: "",
      email: "timmy@tiphedzane.org",
      bio: "",
      imageUrl: "https://res.cloudinary.com/zv3kqqqa/image/upload/v1786717131/1786212161432.jpg_pizyis_ca9ada.webp"
    },
    {
      id: "team-3",
      name: "Grace Njola",
      role: "Programs Manager",
      department: "",
      email: "grace@tiphedzane.org",
      bio: "",
      imageUrl: "https://res.cloudinary.com/zv3kqqqa/image/upload/v1786717142/TICOSO-6_1210099934_dvwue0_ca9ada.webp"
    },
    {
      id: "team-4",
      name: "Jacqueline Macheso",
      role: "Resource Mobilization Officer",
      department: "",
      email: "jacqueline@tiphedzane.org",
      bio: "",
      imageUrl: "https://res.cloudinary.com/zv3kqqqa/image/upload/v1786717168/Screenshot_14-8-2026_16927_web.whatsapp.com_whdba9_ca9ada.webp"
    },
    {
      id: "team-5",
      name: "Maria Bauleni",
      role: "Accounts Assistant",
      department: "",
      email: "maria@tiphedzane.org",
      bio: "",
      imageUrl: "https://res.cloudinary.com/zv3kqqqa/image/upload/v1786717136/IMG-20260309-WA0200.jpg_svgjei_ca9ada.jpg"
    }
  ],
  news: [] as NewsArticleItem[],
  board: [],
  stories: [],
  faqs: [
    {
      id: "faq-1",
      question: "Where does TICOSO operate?",
      answer: "TICOSO works directly in Nsanje District, southern Malawi, focusing on community health, education, livelihoods, and environment.",
      category: "General"
    }
  ],
  getInvolved: {
    heroHeadline: "Partner with Us to Build Resilient Communities",
    heroSubheadline: "Support grassroots development, volunteer, or fund audited field projects.",
    volunteerIntro: "Join our field team in Nsanje or contribute remotely through technical assistance.",
    donateIntro: "Direct donations fund clean water boreholes, maternal health supplies, and farm kits.",
    bankName: "National Bank of Malawi - Nsanje Branch",
    accountNumber: "1004829103",
    mobileMoneyNumber: "+265 888 123 456"
  },
  sectionOrder: ["hero", "stats", "programmes", "about", "news", "documents", "contact"],
  seo: {
    siteTitle: "TICOSO Malawi | Tiphedzane Community Support Organisation",
    metaDescription: "Audited grassroots NGO delivering healthcare, education, agriculture, and environmental conservation in Nsanje District, Malawi.",
    faviconUrl: "",
    ogImageUrl: ""
  }
};
