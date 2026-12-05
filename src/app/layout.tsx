import Navbar from "@/components/navbar/Navbar";
import "bulma/css/bulma.min.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles/base.css";
import "./styles/sections.css";
import "./styles/resume.css";
import "./styles/print.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mike's Territory",
  description: "Mike's portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <section className="hero is-default is-bold background-white">
          <Navbar />
          {children}
        </section>
      </body>
    </html>
  );
}
