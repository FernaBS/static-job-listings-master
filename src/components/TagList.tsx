import type { FilterCategory, IconImageProps } from "@/types/job";
import React from "react";
import Tag from "./Tag";

type TagListProps = {
  role?: string;
  level?: string;
  languages?: string[];
  tools?: string[];
  icon?: React.ReactNode | IconImageProps;
  iconPosition?: "left" | "right";
  onAddFilter?: (category: FilterCategory, value: string) => void;
};

const TagList = ({
  role,
  level,
  languages,
  tools,
  icon,
  iconPosition,
  onAddFilter,
}: TagListProps) => {
  const tagData = [
    ...(role ? [{ category: "role" as const, value: role }] : []),
    ...(level ? [{ category: "level" as const, value: level }] : []),
    ...(languages?.map(lang => ({
      category: "languages" as const,
      value: lang,
    })) ?? []),
    ...(tools?.map(tool => ({ category: "tools" as const, value: tool })) ??
      []),
  ];

  return (
    <div className="flex flex-wrap gap-4 pt-2 md:pt-0 md:justify-end">
      {tagData.map((tag, index) => (
        <Tag
          key={`${tag.category}-${tag.value}-${index}`}
          icon={icon}
          iconPosition={iconPosition}
          onClick={() => onAddFilter?.(tag.category, tag.value)}
        >
          {tag.value}
        </Tag>
      ))}
    </div>
  );
};

export default TagList;
