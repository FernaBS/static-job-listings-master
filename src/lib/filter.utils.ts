import type { Filter, FilterCategory, JobListing } from "@/types/job";

export const filterJobs = (
  jobs: JobListing[],
  filters: Filter[]
): JobListing[] => {
  const hasNoFilters = filters.length === 0;

  const filterValidators = {
    role: (job: JobListing, value: string) => job.role === value,
    level: (job: JobListing, value: string) => job.level === value,
    languages: (job: JobListing, value: string) =>
      job.languages.includes(value),
    tools: (job: JobListing, value: string) => job.tools.includes(value),
  };

  const jobMatchesFilter = (job: JobListing, filter: Filter): boolean => {
    const validator = filterValidators[filter.category];
    return validator ? validator(job, filter.value) : false;
  };

  const jobMatchesAllFilters = (job: JobListing): boolean => {
    return filters.every(filter => jobMatchesFilter(job, filter));
  };

  return hasNoFilters ? jobs : jobs.filter(jobMatchesAllFilters);
};

export const createFilter = (
  category: FilterCategory,
  value: string
): Filter => {
  return { category, value };
};

export const removeFilter = (
  filters: Filter[],
  filterToRemove: Filter
): Filter[] => {
  return filters.filter(
    filter =>
      !(
        filter.category === filterToRemove.category &&
        filter.value === filterToRemove.value
      )
  );
};

export const clearAllFilters = (): Filter[] => {
  return [];
};
