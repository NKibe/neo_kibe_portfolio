export type SectionKey = 'impact' | 'experience' | 'about' | 'contact';

export type AppStoreLink = {
  label: string;
  url: string;
};

export type ExperienceRole = {
  role: string;
  dates: string;
  description: string;
  highlights: string[];
  appStoreLinks?: AppStoreLink[];
};

export type ExperienceEntry = {
  company: string;
  dates: string;
  location: string;
  role?: string;
  description?: string;
  highlights?: string[];
  appStoreLinks?: AppStoreLink[];
  logo?: number;
  roles?: ExperienceRole[];
};
