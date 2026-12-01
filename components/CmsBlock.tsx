import type { ReactNode } from "react";

type CmsField = "prose" | "leadin" | "rich1" | "rich2" | "teaser";

/**
 * Wrapper the original CMS puts around every editable region.
 * The stylesheets target these class names, so they are kept verbatim.
 */
export function CmsBlock({
  id,
  field,
  children,
}: {
  id: number;
  field: CmsField;
  children?: ReactNode;
}) {
  return (
    <div
      className={`bizango_cms bizango_cms_content bizango_content_${field} textdiv_${field}`}
      id={`content_${id}_${field}`}
    >
      {children}
    </div>
  );
}

/** Outer shell shared by every page block. */
export function BlockContainer({ id, children }: { id: number; children: ReactNode }) {
  return (
    <div className="block_container " data-content-id={id}>
      <div className="block__bg-img block_container__bg-img" style={{ display: "none" }}></div>
      {children}
    </div>
  );
}
