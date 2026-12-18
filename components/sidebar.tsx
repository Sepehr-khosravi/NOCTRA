
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Disc3,
  Heart,
  Home,
  Library,
  Search,
  TrendingUp,
  Clock3,
} from "lucide-react";

const main = [
  { href: "/", label: "Home", icon: Home },
  { href: "/genres", label: "Discover", icon: Compass },
  { href: "/search", label: "Search", icon: Search },
  { href: "/trending", label: "Trending", icon: TrendingUp },
];

const collection = [
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/recent", label: "Recently played", icon: Clock3 },
  { href: "/queue", label: "Your queue", icon: Library },
];

export function Sidebar() {
  const path = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/" className="brand">
        <span className="brand-mark">
          <Disc3 size={22} />
        </span>
        <span>
          NOCTRA<span className="brand-dot">.</span>
        </span>
      </Link>

      <div className="side-label">LIBRARY</div>

      <nav>
        {main.map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className={`nav-link ${path === href ? "active" : ""}`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="side-label side-gap">YOUR COLLECTION</div>

      <nav>
        {collection.map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className={`nav-link ${path === href ? "active" : ""}`}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="mini-equalizer">
          <i /><i /><i /><i />
        </div>
        <span>
          Music for the
          <br />
          moments between.
        </span>
      </div>
    </aside>
  );
}
