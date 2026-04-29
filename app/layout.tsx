import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

export const metadata: Metadata = {
  title: "J@far Shaikh | Full Stack Web Developer",
  description:
    "Personal branding portfolio of J@far Shaikh — Full Stack Web Developer building premium websites, dashboards, SaaS UI, and client-winning digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}