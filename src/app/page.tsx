"use client";

import data from "@/../data.json";
import Card from "@/components/Card";
import FilterBar from "@/components/FilterBar";
import {
  clearAllFilters,
  createFilter,
  filterJobs,
  removeFilter,
} from "@/lib/filter.utils";
import type { Filter, FilterCategory, JobListing } from "@/types/job";
import { useState } from "react";

export default function Home() {
  const jobData: JobListing[] = data as JobListing[];
  const [activeFilters, setActiveFilters] = useState<Filter[]>([]);

  const filteredJobs = filterJobs(jobData, activeFilters);

  const handleAddFilter = (category: FilterCategory, value: string) => {
    const newFilter = createFilter(category, value);
    const exists = activeFilters.some(
      filter =>
        filter.category === newFilter.category &&
        filter.value === newFilter.value
    );

    if (!exists) {
      setActiveFilters([...activeFilters, newFilter]);
    }
  };

  const handleRemoveFilter = (filterToRemove: Filter) => {
    setActiveFilters(removeFilter(activeFilters, filterToRemove));
  };

  const handleClearFilters = () => {
    setActiveFilters(clearAllFilters());
  };

  return (
    <main className="relative flex flex-col min-h-screen w-full pt-15 bg-neutral-green-50">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8">
        {activeFilters.length > 0 && (
          <div className="mb-30 md:mb-10">
            <FilterBar
              activeFilters={activeFilters}
              onRemoveFilter={handleRemoveFilter}
              onClearFilters={handleClearFilters}
            />
          </div>
        )}
        <div className="flex flex-col justify-center items-center gap-20 md:gap-6 pb-8">
          {filteredJobs.map(job => (
            <Card
              key={job.id}
              job={job}
              onAddFilter={handleAddFilter}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
