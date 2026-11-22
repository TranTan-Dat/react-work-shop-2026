import type { HTMLAttributes } from "react";
import { cn } from "../utils/cn";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  /** Max content width in px (Figma content width is 1240). */
  width?: 1240 | 1183 | 1440;
};

export function Container({ className, width = 1240, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-[calc(100%-32px)]", className)}
      style={{ maxWidth: width }}
      {...props}
    />
  );
}
