export type CmsSection = {
  id: string;
  title?: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  badge?: string;
  isVisible: boolean;
  order: number;
};

export type CmsPage = {
  id: string;
  path: string;
  label: string;
  group: string;
  sections: Record<string, CmsSection>;
};

export type CmsContentState = {
  pages: Record<string, Record<string, Partial<CmsSection>>>;
  global: {
    siteName?: string;
    logoUrl?: string;
    faviconUrl?: string;
    headerTagline?: string;
    footerText?: string;
    primaryColor?: string;
    secondaryColor?: string;
    socials?: { label: string; href: string }[];
  };
};

export type MediaAsset = {
  id: string;
  name: string;
  url: string;
  source: "upload" | "unsplash" | "url";
  size?: number;
  type?: string;
  createdAt: number;
  tags?: string[];
};
