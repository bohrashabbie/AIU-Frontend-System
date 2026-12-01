"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * Runs the same slick carousel (v1.6.0) the original page uses, with the
 * same options: a plain stack below 768px, auto-playing slider above it.
 */
export function HeroSlider({ children }: { children: ReactNode }) {
  const slider = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = slider.current;
    if (!element) return;
    let cancelled = false;
    let destroy = () => {};

    (async () => {
      const $ = (await import("jquery")).default;
      // @ts-expect-error -- side-effect import: the typings only augment JQuery, they are not a module
      await import("slick-carousel");
      if (cancelled) return;
      const $slider = $(element);
      $slider.slick({
        mobileFirst: true,
        responsive: [
          { breakpoint: 0, settings: "unslick" },
          { breakpoint: 768, settings: { autoplay: true, autoplaySpeed: 3000, arrows: false } },
        ],
      });
      destroy = () => {
        if ($slider.hasClass("slick-initialized")) $slider.slick("unslick");
      };
    })();

    return () => {
      cancelled = true;
      destroy();
    };
  }, []);

  return (
    <div className="slider" ref={slider}>
      {children}
    </div>
  );
}

/** The call-to-action strip under the hero; the toggler expands it on small screens. */
export function HeroLinks() {
  const [on, setOn] = useState(false);
  const linkClass = on ? "on" : undefined;

  return (
    <div className="bottom_links tAc">
      <div className="toggler " onClick={() => setOn((value) => !value)}></div>
      <div
        className="bizango_cms bizango_cms_content bizango_content_leadin textdiv_leadin"
        id="content_212612_leadin"
      >
        <p>
          <a href="/academics" className={linkClass}>
            Find a Program
          </a>{" "}
          <a href="/admissions" className={linkClass}>
            apply
          </a>{" "}
          <a href="/contact" className={linkClass}>
            Request Info
          </a>
        </p>
      </div>
    </div>
  );
}
