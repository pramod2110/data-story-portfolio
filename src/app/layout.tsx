import "./globals.css";
import type { Metadata } from "next";
import SmoothScroll from "@/components/smooth-scroll";
import Header from "@/components/header";

export const metadata: Metadata = {
  title: "YourName — Data Story Portfolio",
  description: "Interactive data-story portfolio.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <Header />   {/* 👈 Nav lives here */}
        {children}
      </body>
    </html>
  );
}