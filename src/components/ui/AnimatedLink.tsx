import type { ComponentPropsWithoutRef } from "react";

type AnimatedLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
};

const underline =
  "relative inline-block after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-smooth hover:after:scale-x-100 focus-visible:after:scale-x-100";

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
      className={className ? `${underline} ${className}` : underline}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
}
