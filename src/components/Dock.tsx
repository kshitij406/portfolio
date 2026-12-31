"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Glyph, { type GlyphName, type GlyphTone } from "@/components/Glyph";

const ITEMS: [string, string, GlyphName, GlyphTone][] = [
  ["Home", "/", "home", "orange"],
  ["Projects", "/work", "work", "blue"],
  ["Experience", "/experience", "briefcase", "lilac"],
  ["About", "/about", "person", "green"],
  ["Contact", "/contact", "mail", "pink"],
];

/** Bottom-centre dock of big glossy icons, each with its name under it. The current page has its name filled in. */
export default function Dock() {
  const path = usePathname();
  return (
    <nav className="dock" aria-label="Main">
      {ITEMS.map(([label, href, icon, tone]) => {
        const on = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <Link key={href} href={href} className="dock-item" aria-current={on ? "page" : undefined}>
            <span className="dock-tile">
              <Glyph name={icon} tone={tone} size={34} />
            </span>
            <span className="dock-name">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
