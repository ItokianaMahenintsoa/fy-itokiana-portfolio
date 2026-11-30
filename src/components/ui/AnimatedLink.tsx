import type { ComponentPropsWithoutRef } from "react";

import { animatedUnderline } from "./animatedUnderline";

type AnimatedLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
};

export function AnimatedLink({
  href,
  className,
  children,
  ...props
}: AnimatedLinkProps) {
  const isExternal = href.startsWith("http");

  return (
    <a
      {...props}
      href={href}
      className={
        className ? `${animatedUnderline} ${className}` : animatedUnderline
      }
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
}
