"use client";

import { useState } from "react";
import type { ReactNode } from "react";

/**
 * One tile of the campus grid. A transparent link covers the whole tile and
 * hovering it switches the tile to its "on" state, as the original script does.
 */
export function FlexyTile({
  className,
  href,
  target,
  background,
  backgroundClassName = "screen userBG",
  children,
}: {
  className: string;
  href: string;
  target?: string;
  background?: string;
  backgroundClassName?: string;
  children: ReactNode;
}) {
  const [on, setOn] = useState(false);

  return (
    <div className={`${className}${on ? " on" : ""}`}>
      {background && (
        <div
          className={backgroundClassName}
          style={{ backgroundImage: `url('${background}')` }}
        ></div>
      )}
      <a
        href={href}
        className="blocklinks"
        target={target}
        onMouseEnter={() => setOn(true)}
        onMouseLeave={() => setOn(false)}
      ></a>
      <div className="lilcontent">{children}</div>
    </div>
  );
}
