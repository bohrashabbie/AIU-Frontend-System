"use client";

import Link from "next/link";
import { Fragment, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import {
  VOID_HREF,
  careersLinks,
  mainNav,
  mobileQuickLinks,
  quickLinks,
  type NavLink,
  type NavSection,
} from "@/lib/navigation";
import { VoidLink } from "./VoidLink";

/**
 * Mirrors jQuery's `.toggle()`: untouched elements keep the display the
 * stylesheet gives them, toggled ones get an explicit inline `display`.
 */
function toggledStyle(shown: boolean | undefined): CSSProperties | undefined {
  if (shown === undefined) return undefined;
  return { display: shown ? "block" : "none" };
}

const isDisplayed = (element: Element | null | undefined) =>
  !!element && getComputedStyle(element).display !== "none";

function SubmenuItems({ links }: { links: NavLink[] }) {
  return (
    <>
      {links.map((link) => (
        <Fragment key={link.label}>
          <li>
            <a href={link.href} target={link.target}>
              {link.label}
            </a>
          </li>{" "}
        </Fragment>
      ))}
    </>
  );
}

function SectionLink({
  section,
  current = false,
  children,
}: {
  section: NavSection;
  current?: boolean;
  children: ReactNode;
}) {
  const className = current ? "current" : undefined;
  return section.href === VOID_HREF ? (
    <VoidLink id={section.id} rel={section.rel} className={className}>
      {children}
    </VoidLink>
  ) : (
    <a id={section.id} rel={section.rel} href={section.href} className={className}>
      {children}
    </a>
  );
}

/** `currentNav` is the id of the main-menu entry to highlight, e.g. `nav_about`. */
export function Header({ currentNav }: { currentNav?: string }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<boolean | undefined>(undefined);
  // Mobile submenus: `shown` is the inline display state, `active` the chevron state.
  const [submenus, setSubmenus] = useState<Record<string, { shown: boolean; active: boolean }>>({});
  const searchInput = useRef<HTMLInputElement>(null);

  const toggleSubmenu = (key: string) => (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const submenu = event.currentTarget.closest("li")?.querySelector(".submenu");
    const currentlyShown = isDisplayed(submenu);
    setSubmenus((current) => ({
      ...current,
      [key]: { shown: !currentlyShown, active: !current[key]?.active },
    }));
  };

  const toggleMobileNav = (event: MouseEvent<HTMLButtonElement>) => {
    const container = event.currentTarget.parentElement?.querySelector(".mobile_nav__container");
    setMobileOpen(!isDisplayed(container));
  };

  const chevron = (key: string) => (
    <span
      data-toggle=".submenu"
      className={`icon-chevron-down${submenus[key]?.active ? " toggle-active" : ""}`}
      onClick={toggleSubmenu(key)}
    ></span>
  );

  return (
    <div id="nav_frame">
      <div className="page_frame group">
        <div className="logo-holder">
          <Link id="logo" href="/">
            &nbsp;
          </Link>
        </div>
        <div id="utility">
          <form
            method="get"
            action="/search"
            className={`search-in-nav__form${searchOpen ? " open" : ""}`}
            data-target="open"
            onTransitionEnd={(event) => {
              if (event.target === event.currentTarget && searchOpen) searchInput.current?.focus();
            }}
          >
            <input ref={searchInput} type="text" name="addsearch" placeholder="Search" />
          </form>
          <div className="extender"></div>
          {/* The items of this list sit flush against each other, as on the original. */}
          <ul className="fr utility-nav">
            <li className="has-submenu">
              <a href="/about/careers">Careers</a>{" "}
              <ul className="submenu">
                <SubmenuItems links={careersLinks} />
              </ul>
            </li>
            <li>
              <a href="/campus-store">Campus Store</a>
            </li>
            <li>
              <a href="/business-services">Business Services</a>
            </li>
            <li>
              <a rel="contact" href="/contact">
                Request Info
              </a>
            </li>
            <li>
              <a href="/location">Location</a>
            </li>
            <li className="has-submenu brownish">
              <VoidLink>Quick Links</VoidLink>{" "}
              <ul className="submenu">
                <SubmenuItems links={quickLinks} />
              </ul>
            </li>
            <li
              className="search-in-nav"
              data-trigger="open"
              onClick={() => setSearchOpen((open) => !open)}
            >
              <VoidLink>
                <span className="icon-search"></span>
              </VoidLink>
            </li>
          </ul>
        </div>

        <div id="nav">
          <ul className="nav">
            {mainNav.map((section) => (
              <Fragment key={section.label}>
                <li>
                  <SectionLink section={section} current={!!currentNav && section.id === currentNav}>
                    {section.label}
                  </SectionLink>{" "}
                  <ul className="submenu">
                    <SubmenuItems links={section.children} />
                  </ul>
                </li>{" "}
              </Fragment>
            ))}
          </ul>
        </div>

        <div id="mobile_nav">
          <button
            className="header__nav-toggle"
            aria-label="Menu"
            aria-haspopup="true"
            aria-expanded={mobileOpen ? "true" : "false"}
            onClick={toggleMobileNav}
          >
            <span className="nav-toggle nav-toggle--blue"></span>
            <span className="nav-toggle nav-toggle--green"></span>
            <span className="nav-toggle nav-toggle--orange"></span>
          </button>{" "}
          <div className="mobile_nav__container" style={toggledStyle(mobileOpen)}>
            <ul className="nav">
              <li className="has-submenu quick-links">
                <VoidLink
                  data-toggle=".submenu"
                  className={submenus["quick-links"]?.active ? "toggle-active" : undefined}
                  onClick={toggleSubmenu("quick-links")}
                >
                  Quick Links&nbsp;&nbsp;<span className="icon-chevron-down"></span>
                </VoidLink>{" "}
                <ul className="submenu" style={toggledStyle(submenus["quick-links"]?.shown)}>
                  <SubmenuItems links={mobileQuickLinks} />
                </ul>
              </li>{" "}
              {mainNav.map((section) => (
                <Fragment key={section.label}>
                  <li className="has-submenu">
                    <SectionLink section={section}>
                      {section.label}&nbsp;&nbsp;{chevron(section.label)}
                    </SectionLink>{" "}
                    <ul className="submenu" style={toggledStyle(submenus[section.label]?.shown)}>
                      <SubmenuItems links={section.children} />
                    </ul>
                  </li>{" "}
                </Fragment>
              ))}
            </ul>

            <div className="mobile-utility">
              <div className="mobile-utility__nav-container">
                <ul className="mobile-utility__nav">
                  <li className="has-submenu">
                    <a href="/about/careers">
                      Careers<span className="no-pointer-events">&nbsp;&nbsp;</span>
                      {chevron("careers")}
                    </a>{" "}
                    <ul className="submenu" style={toggledStyle(submenus["careers"]?.shown)}>
                      <SubmenuItems links={careersLinks} />
                    </ul>
                  </li>
                  <li>
                    <a href="/campus-store">Campus Store</a>
                  </li>
                  <li>
                    <a href="/business-services">Business Services</a>
                  </li>
                </ul>{" "}
                <ul className="mobile-utility__nav">
                  <li>
                    <a rel="contact" href="/contact">
                      Request Info
                    </a>
                  </li>
                  <li>
                    <a href="/location">Location</a>
                  </li>
                </ul>
              </div>{" "}
              <form className="mobile-utility__form" method="get" action="/search">
                <input type="text" name="addsearch" placeholder="Search" />
                <button type="submit">
                  <span className="icon-search"></span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
