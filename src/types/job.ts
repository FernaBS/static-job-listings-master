export type JobListing = {
  id: number;
  company: string;
  logo: string;
  new: boolean;
  featured: boolean;
  position: string;
  role: string;
  level: string;
  postedAt: string;
  contract: string;
  location: string;
  languages: string[];
  tools: string[];
};

export type FilterCategory = "role" | "level" | "languages" | "tools";

export type Filter = {
  category: FilterCategory;
  value: string;
};

export type FilterState = {
  activeFilters: Filter[];
};

export type IconImageProps = {
  src: string;
  alt: string;
};
