import React from "react";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

const Badge = ({ children, className }: BadgeProps) => {
  return (
    <span
      className={`inline-block text-white font-bold text-body leading-7 px-2 rounded-4xl ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
