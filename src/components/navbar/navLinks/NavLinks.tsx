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
            <li>
              <Link href="https://eatwith.mike-le.info/" target="_blank">
                Eat With Mike Le
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
