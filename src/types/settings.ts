import type { Localized } from "@/lib/i18n";

export interface NavigationItem {
  id: number;
  name: string;
  description?: string;
  path: string;
  icon: string;
  tr?: { name: string; description?: string };
}

export interface SocialLink {
  id: number;
  name: string;
  label: string;
  icon: string;
  path: string;
}

export interface ProjectLogo {
  src: string;
  monochrome?: boolean;
}

export interface Project {
  id: string | number;
  name: string;
  explain?: string;
  image?: string;
  icon?: string;
  logo?: ProjectLogo;
  live?: string;
  repo?: string;
  tech: string;
  year?: string | number;
  tr?: { explain?: string };
}

export interface Experience {
  id: number;
  image?: string;
  icon?: string;
  /** Square logo shown on a dark tile. */
  logo?: string;
  name: string;
  title: string;
  year: string;
  period: string;
  path: string;
  description: string;
  projects: Project[];
  tr?: { title: string; description: string };
}

export interface StackCategory {
  id: number;
  label: string;
  items: string[];
}

export interface PageSettings {
  heading: string;
  description: string;
  error?: string;
  path: string;
  tr?: { heading: string; description: string; error?: string };
}

export interface SeoSettings {
  description: string;
  locale: string;
  ogLocale: string;
  themeColor: string;
  googleSiteVerification?: string;
  ahrefsSiteVerification?: string;
}

export interface AnalyticsSettings {
  googleAnalyticsId?: string;
  webVitalsEndpoint?: string;
}

export interface BlogSettings {
  contentDirectory: string;
  repository: string;
  repositoryBranch: string;
}

export interface GalleryPhoto {
  id: string;
  name: string;
  src: string;
  tr?: { name: string };
}

/** Home page copy; one full set per language. */
export interface HomeCopy {
  /** Text before the company chip. */
  greeting: string;
  /** Text right after the company chip (Turkish needs a suffix here). */
  afterCompany: string;
  projectsIntroduction: string;
  and: string;
  afterProjects: string;
  closing: string;
  personal: string;
  status: string;
  email: string;
  resume: string;
  activity: string;
  /** `{count}` is replaced with the number. */
  contributions: string;
  less: string;
  more: string;
  experience: string;
  allExperience: string;
  now: string;
  projects: string;
  moreProjects: string;
  writing: string;
  allPosts: string;
  year: string;
  date: string;
  title: string;
}

export interface HomeContent {
  companyId: number;
  /** Projects mentioned inline in the introduction. */
  introProjectIds: string[];
  /** Project cards. */
  projectIds: string[];
  postLimit: number;
  copy: Localized<HomeCopy>;
}

export interface Settings {
  routes: { home: string; works: string; write: string; rss: string };
  name: string;
  slug: string;
  title: string;
  github?: string;
  keywords: string[];
  hiring: boolean;
  resume: string;
  url: string;
  about: string;
  /** Altbilgide ve OG kartında görünen tek satırlık tanım. */
  tagline: string;
  tr: { title: string; tagline: string };
  /** Blog category labels. */
  categories: Record<string, Localized>;
  /** Şehir/ülke — künyede ve OG kartında kullanılıyor. */
  location: string;
  currentCompany?: string;
  image: string;
  nav: NavigationItem[];
  social: SocialLink[];
  experience: Experience[];
  work: Project[];
  projects: Record<string, Project>;
  gallery: GalleryPhoto[];
  home: HomeContent;
  stack: StackCategory[];
  pages: {
    write: PageSettings;
    works: PageSettings;
    projects: PageSettings;
    stack: PageSettings;
  };
  seo: SeoSettings;
  analytics: AnalyticsSettings;
  blog: BlogSettings;
}
