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
  /*  {
    name: "Blog",
    href: "/blog",
  }, */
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
];

export default function NavLinks({ isMenuActive }: { isMenuActive: boolean }) {
  const pathname = usePathname();

  return (
    <div
      id="navbarMenu"
      className={`navbar-menu ${isMenuActive ? "is-active" : ""}`}
    >
      <div className="navbar-end">
        <div className="tabs is-right">
          <ul>
            {navLinks.map((navLink) => (
              <li
                key={navLink.name}
                className={`link ${
                  pathname === navLink.href ? "is-active" : ""
                }`}
              >
                <Link href={navLink.href}>{navLink.name}</Link>
              </li>
            ))}
            {externalLinks.map((externalLink) => (
              <li key={externalLink.name}>
                <Link href={externalLink.href} target="_blank">
                  {externalLink.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
