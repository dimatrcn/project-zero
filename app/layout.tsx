import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
// ... existing code ...
import { SiteHeader } from "../components/site-header"
// ... existing code ...
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Project Zero",
  description: "From beginner to indie hacker — building in public.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
