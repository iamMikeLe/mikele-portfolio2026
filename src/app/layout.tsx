import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/navbar/Navbar";
import "bulma/css/bulma.min.css";
import type { Metadata } from "next";
import { Merriweather } from "next/font/google";
import "./styles/base.css";
import "./styles/sections.css";
import "./styles/resume.css";
import "./styles/print.css";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-merriweather",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mike-le.info"),
  title: { default: "Mike Le - Fullstack Developer", template: "%s | Mike Le" },
  description:
    "Portfolio of Mike Le, a fullstack developer in Prague: resume, cover letter and ways to get in touch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={merriweather.variable}>
      <body>
        <section className="hero is-default is-bold background-white">
          <Navbar />
          {children}
        </section>
        <Analytics />
      </body>
    </html>
  );
}
