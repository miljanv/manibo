"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type SectionLinkProps = ComponentProps<typeof Link>;

export function SectionLink({
  href,
  onClick,
  ...props
}: SectionLinkProps) {
  const pathname = usePathname();
  const hrefString = href.toString();

  if (hrefString.startsWith("/#")) {
    const sectionId = hrefString.slice(2);

    return (
      <Link
        href={href}
        {...props}
        onClick={(event) => {
          onClick?.(event);

          if (pathname === "/" && !event.defaultPrevented) {
            event.preventDefault();
            document.getElementById(sectionId)?.scrollIntoView({
              behavior: "smooth",
            });
            window.history.replaceState(null, "", `#${sectionId}`);
          }
        }}
      />
    );
  }

  return <Link href={href} onClick={onClick} {...props} />;
}
