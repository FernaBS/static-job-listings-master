import type { IconImageProps } from "@/types/job";
import Image from "next/image";
import React from "react";

type TagProps = {
  children?: React.ReactNode;
  icon?: React.ReactNode | IconImageProps;
  iconPosition?: "left" | "right";
  onClick?: () => void;
  iconClickOnly?: boolean;
};

const Tag = ({
  children,
  icon,
  iconPosition,
  onClick,
  iconClickOnly = false,
}: TagProps) => {
  const isImage =
    typeof icon === "object" && icon !== null && "src" in icon && "alt" in icon;

  return (
    <span
      onClick={!iconClickOnly ? onClick : undefined}
      className={`relative flex items-center py-1 px-2 bg-neutral-green-50 text-primary-green font-bold font-spartan text-body rounded-md transition-colors ${!iconClickOnly ? "cursor-pointer hover:bg-primary-green hover:text-white" : ""}`}
    >
      {icon &&
        iconPosition === "left" &&
        (isImage ? (
          <div
            onClick={iconClickOnly ? onClick : undefined}
            className={`ml-2 h-[calc(100%+0.5rem)] aspect-square bg-primary-green rounded-r-sm flex items-center justify-center ${iconClickOnly ? "cursor-pointer hover:bg-primary-green-600" : ""}`}
          >
            <Image
              src={icon.src}
              alt={icon.alt}
              width={20}
              height={20}
              className="object-contain"
            />
          </div>
        ) : (
          <span className="inline-flex items-center mr-2">{icon}</span>
        ))}
      {children}
      {icon &&
        iconPosition === "right" &&
        (isImage ? (
          <div
            onClick={iconClickOnly ? onClick : undefined}
            className={`ml-2 h-[calc(100%+0.5rem)] aspect-square bg-primary-green rounded-r-sm flex items-center justify-center ${iconClickOnly ? "cursor-pointer hover:bg-primary-green-600" : ""}`}
          >
            <Image
              src={icon.src}
              alt={icon.alt}
              width={20}
              height={20}
              className="object-contain"
            />
          </div>
        ) : (
          <span className="inline-flex items-center ml-2">{icon}</span>
        ))}
    </span>
  );
};

export default Tag;
