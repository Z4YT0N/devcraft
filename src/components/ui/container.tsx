import type { ElementType, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ContainerProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  id?: string;
  /** `nav` uses the wider 1820px track the navbar sits on. */
  width?: "content" | "nav";
};

/** Content column — 1597px (sections) or 1820px (navbar) at 1920. */
export function Container({
  as: Tag = "div",
  className,
  children,
  id,
  width = "content",
}: ContainerProps) {
  return (
    <Tag
      id={id}
      className={cn(width === "nav" ? "container-nav" : "container-page", className)}
    >
      {children}
    </Tag>
  );
}
