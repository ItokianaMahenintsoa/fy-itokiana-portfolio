import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
};

const buttonStyles =
  "inline-flex h-13 items-center rounded-pill bg-text px-7 font-medium text-bg transition-transform duration-300 ease-smooth hover:-translate-y-0.5 focus-visible:-translate-y-0.5";

export function Button({ href, className, children, ...props }: ButtonProps) {
  return (
    <a
      {...props}
      href={href}
      className={className ? `${buttonStyles} ${className}` : buttonStyles}
    >
      {children}
    </a>
  );
}
