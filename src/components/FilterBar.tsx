import type { Filter, IconImageProps } from "@/types/job";
import Tag from "./Tag";

type FilterBarProps = {
  activeFilters: Filter[];
  onRemoveFilter: (filter: Filter) => void;
  onClearFilters: () => void;
  className?: string;
};

const FilterBar = ({
  activeFilters,
  onRemoveFilter,
  onClearFilters,
}: FilterBarProps) => {
  return (
    <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[90%] h-auto bg-white shadow-md rounded-md flex items-center px-6 py-2">
      <div className="flex flex-wrap gap-4 pt-2">
        {activeFilters.map((filter, index) => (
          <Tag
            key={`${filter.category}-${filter.value}-${index}`}
            icon={
              {
                src: "/images/icon-remove.svg",
                alt: "remove icon",
              } as IconImageProps
            }
            iconPosition="right"
            onClick={() => onRemoveFilter(filter)}
            iconClickOnly={true}
          >
            {filter.value}
          </Tag>
        ))}
      </div>
      <button
        onClick={onClearFilters}
        className="ml-auto text-body text-neutral-gray-400 font-bold hover:text-primary-green"
      >
        Clear
      </button>
    </div>
  );
};

export default FilterBar;
