"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Resume",
    href: "/resume",
  },
  {
    name: "Cover letter",
    href: "/hire-me",
  },
];

const externalLinks = [
  {
    name: "Eat With Mike",
    href: "https://eatwith.mike-le.info/",
  },
  {
    name: "Football With Mike",
    href: "https://fotbal.mike-le.info/",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/iammikele/",
  },
  {
    name: "GitHub",
    href: "https://github.com/iamMikeLe",
  },
];

export default function NavLinks({
  isMenuActive,
  onNavigate,
}: {
  isMenuActive: boolean;
  onNavigate: () => void;
}) {
  const pathname = usePathname();

  return (
    <div id="navbarMenu" className={`navbar-menu ${isMenuActive ? "is-active" : ""}`}>
      <div className="navbar-end">
        <div className="tabs is-right">
          <ul>
            {navLinks.map((navLink) => (
              <li
                key={navLink.name}
                className={`link ${pathname === navLink.href ? "is-active" : ""}`}
              >
                <Link href={navLink.href} onClick={onNavigate}>
                  {navLink.name}
                </Link>
              </li>
            ))}
            {externalLinks.map((externalLink) => (
              <li key={externalLink.name}>
                <Link
                  href={externalLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onNavigate}
                >
                  {externalLink.name} ↗
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
