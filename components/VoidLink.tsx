"use client";

import type { AnchorHTMLAttributes } from "react";

/** Stand-in for the original `href="javascript:void(0)"` links: clickable, goes nowhere. */
export function VoidLink({ onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href="#"
      {...props}
      onClick={(event) => {
        event.preventDefault();
        onClick?.(event);
      }}
    />
  );
}
