"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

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

const apps = [
  {
    name: "Eat With Mike",
    href: "https://eatwith.mike-le.info/",
  },
  {
    name: "Football With Mike",
    href: "https://fotbal.mike-le.info/",
  },
  {
    name: "Old portfolio (2024)",
    href: "https://oldportfolio.mike-le.info/",
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/iammikele/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "GitHub",
    href: "https://github.com/iamMikeLe",
    path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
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
  const [isAppsOpen, setIsAppsOpen] = useState(false);
  const appsRef = useRef<HTMLLIElement>(null);
  const appsButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isAppsOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !appsRef.current?.contains(event.target)) {
        setIsAppsOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isAppsOpen]);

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
            <li
              ref={appsRef}
              className="apps-menu"
              onKeyDown={(event) => {
                if (event.key === "Escape" && isAppsOpen) {
                  setIsAppsOpen(false);
                  appsButtonRef.current?.focus();
                }
              }}
            >
              <button
                ref={appsButtonRef}
                type="button"
                className="apps-menu-button"
                aria-expanded={isAppsOpen}
                aria-controls="appsPanel"
                onClick={() => setIsAppsOpen(!isAppsOpen)}
              >
                My apps <span aria-hidden="true">▾</span>
              </button>
              <div id="appsPanel" className="apps-panel" hidden={!isAppsOpen}>
                <p className="apps-panel-heading">Other apps I&apos;ve built</p>
                {apps.map((app) => (
                  <Link
                    key={app.name}
                    href={app.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setIsAppsOpen(false);
                      onNavigate();
                    }}
                  >
                    {app.name} ↗
                  </Link>
                ))}
              </div>
            </li>
            <li className="social-links">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  onClick={onNavigate}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </Link>
              ))}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
