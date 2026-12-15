export type ArticleCategory =
  | 'Streaming'
  | 'Entertainment'
  | 'News'
  | 'Sports'
  | 'Gaming';

export interface ArticleDataPoint {
  label: string;
  value: string;
  delta?: string;
}

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
}

export interface Article {
  id: string;
  slug: string;
  category: ArticleCategory;
  title: string;
  deck: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTimeMinutes: number;
  tier: 'lead' | 'feature' | 'dispatch';
  imageUrl?: string;
  imageCaption?: string;
  imageAlt: string;
  pullQuote?: string;
  marginNote?: {
    title: string;
    body: string;
  };
  dataTable?: {
    caption: string;
    rows: ArticleDataPoint[];
  };
  sections: ArticleSection[];
}

export type AdSlotId =
  | 'header_leaderboard'
  | 'sidebar_rectangle'
  | 'in_article_native'
  | 'in_feed_banner'
  | 'sidebar_skyscraper'
  | 'global_social_bar';

export interface AdSlotConfig {
  id: AdSlotId;
  name: string;
  formatLabel: string;
  dimensions: string;
  placementNote: string;
  enabled: boolean;
  adsterraKey: string;
  customScriptUrl: string;
}

export interface AdsterraSettings {
  publisherDomain: string;
  verificationMetaTag: string;
  showBlueprintGuides: boolean;
  slots: Record<AdSlotId, AdSlotConfig>;
}

export type LegalPageId =
  | 'about'
  | 'editorial'
  | 'privacy'
  | 'terms'
  | 'dmca'
  | 'contact';

export interface LegalPageContent {
  id: LegalPageId;
  title: string;
  subtitle: string;
  updatedAt: string;
  paragraphs: string[];
}
