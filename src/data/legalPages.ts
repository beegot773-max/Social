import { AdsterraSettings, LegalPageContent, LegalPageId } from '../types/editorial';

export const DEFAULT_ADSTERRA_SETTINGS: AdsterraSettings = {
  publisherDomain: '',
  verificationMetaTag: '',
  showBlueprintGuides: true,
  slots: {
    header_leaderboard: {
      id: 'header_leaderboard',
      name: 'Masthead Leaderboard',
      formatLabel: 'Banner 728×90 / 320×50',
      dimensions: '728 × 90 px',
      placementNote: 'Above-the-fold masthead slot directly beneath primary navigation.',
      enabled: true,
      adsterraKey: '',
      customScriptUrl: ''
    },
    sidebar_rectangle: {
      id: 'sidebar_rectangle',
      name: 'Right Rail Medium Rectangle',
      formatLabel: 'Banner 300×250',
      dimensions: '300 × 250 px',
      placementNote: 'High-viewability sidebar slot aligned beside top stories and article body.',
      enabled: true,
      adsterraKey: '',
      customScriptUrl: ''
    },
    in_article_native: {
      id: 'in_article_native',
      name: 'In-Article Native Banner',
      formatLabel: 'Native Banner (4:1 / 2×2)',
      dimensions: 'Responsive Fluid',
      placementNote: 'Embedded mid-article between editorial sections for peak reader CTR.',
      enabled: true,
      adsterraKey: '',
      customScriptUrl: ''
    },
    in_feed_banner: {
      id: 'in_feed_banner',
      name: 'Mid-Page Editorial Strip',
      formatLabel: 'Banner 728×90 / Native',
      dimensions: '728 × 90 px',
      placementNote: 'Separates featured visual stories from the Department Dispatches archive.',
      enabled: true,
      adsterraKey: '',
      customScriptUrl: ''
    },
    sidebar_skyscraper: {
      id: 'sidebar_skyscraper',
      name: 'Sticky Half-Page / Skyscraper',
      formatLabel: 'Banner 160×600 / 300×600',
      dimensions: '300 × 600 px',
      placementNote: 'Sticky rail placement staying visible throughout long-form reading sessions.',
      enabled: true,
      adsterraKey: '',
      customScriptUrl: ''
    },
    global_social_bar: {
      id: 'global_social_bar',
      name: 'Social Bar / Popunder Head Script',
      formatLabel: 'Social Bar / Direct Link',
      dimensions: 'Overlay / Global',
      placementNote: 'Optional site-wide Adsterra Social Bar or Direct Link script URL.',
      enabled: false,
      adsterraKey: '',
      customScriptUrl: ''
    }
  }
};

export const LEGAL_PAGES: Record<LegalPageId, LegalPageContent> = {
  about: {
    id: 'about',
    title: 'About Meridian Press',
    subtitle: 'Independent reporting across cinema, entertainment, world affairs, sports, and interactive media.',
    updatedAt: 'December 2026',
    paragraphs: [
      'Meridian Press is an independent digital publication founded on the principle that cultural coverage—from theatrical film economics and live music tours to tactical sports analysis and PC hardware engineering—deserves the same rigor as business and policy journalism.',
      'Our newsroom publishes original features, box-office and telemetry breakdowns, and daily dispatches across five core desks: Streaming & Movies, Entertainment, Global News, Sports, and Gaming.',
      'Meridian Press is reader-accessible without a paywall and is supported by display and native advertising partnerships configured for transparent, non-intrusive reading.'
    ]
  },
  editorial: {
    id: 'editorial',
    title: 'Editorial Policy & Standards',
    subtitle: 'How we verify sources, separate news from opinion, and label commercial sponsorships.',
    updatedAt: 'December 2026',
    paragraphs: [
      'Every feature and dispatch published by Meridian Press undergoes fact-checking against primary industry data, official studio or league disclosures, and direct technical benchmarks before publication.',
      'Advertising and sponsored placements are strictly separated from editorial selection. Writers and editors do not accept undisclosed compensation from studios, publishers, leagues, or hardware manufacturers.',
      'Any third-party display or native advertising units served through our ad network partners are clearly labeled as "Advertisement" or "Sponsored" so readers can always distinguish editorial journalism from commercial content.'
    ]
  },
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy & Cookie Notice',
    subtitle: 'Transparent disclosure regarding browser storage, analytics, and third-party advertising networks.',
    updatedAt: 'December 2026',
    paragraphs: [
      'Meridian Press respects reader privacy. Reading preferences—such as your light or dark display mode and saved bookmark list—are stored locally in your browser via localStorage and are never sold to data brokers.',
      'To keep our journalism free to access, Meridian Press utilizes third-party advertising partners, including Adsterra, to serve display banners and native content recommendations. These partners may use cookies, web beacons, or standard browser identifiers to measure ad viewability, prevent click fraud, and deliver relevant non-intrusive advertisements.',
      'You can disable cookies or clear site storage at any time through your browser settings. Under applicable regulations (including GDPR and CCPA), readers may contact our privacy desk to request information about data handling or opt out of personalized ad targeting.'
    ]
  },
  terms: {
    id: 'terms',
    title: 'Terms of Service',
    subtitle: 'Guidelines for accessing Meridian Press articles, data tables, and interactive features.',
    updatedAt: 'December 2026',
    paragraphs: [
      'By accessing Meridian Press, you agree to use our articles, commentary, and archival materials solely for personal, non-commercial reading unless otherwise licensed in writing.',
      'All original reporting, typography, and editorial photography presented on this site remain the intellectual property of Meridian Press and respective contributors. Automated scraping or bulk republication without attribution is prohibited.',
      'External links and third-party advertisements are provided for informational convenience. Meridian Press is not responsible for the content or practices of external destinations.'
    ]
  },
  dmca: {
    id: 'dmca',
    title: 'DMCA & Copyright Compliance',
    subtitle: 'Procedure for submitting copyright notices and intellectual property inquiries.',
    updatedAt: 'December 2026',
    paragraphs: [
      'Meridian Press respects the intellectual property rights of filmmakers, musicians, sports organizations, game studios, and photographers. All editorial photography and commentary are created or licensed for journalism and review.',
      'If you believe that material published on Meridian Press infringes your copyright under the Digital Millennium Copyright Act (DMCA), please submit a written notice identifying the copyrighted work, the exact URL in question, and your contact information to our designated copyright agent.',
      'Upon receipt of a valid notice, we promptly investigate and remove or attribute disputed material in accordance with applicable law.'
    ]
  },
  contact: {
    id: 'contact',
    title: 'Contact the Newsroom & Ad Desk',
    subtitle: 'Editorial tips, press releases, corrections, and advertising inquiries.',
    updatedAt: 'December 2026',
    paragraphs: [
      'Editorial & Corrections Desk: editorial@meridianpress.example — For story pitches, press credentials, screening invitations, or factual corrections.',
      'Advertising & Publisher Operations: ads@meridianpress.example — For direct sponsorships, Adsterra zone verification, and brand-safety inquiries.',
      'Newsroom Hours: Monday through Friday, 08:30–18:30 EST, with weekend coverage for major box-office, sports, and live event dispatches.'
    ]
  }
};
