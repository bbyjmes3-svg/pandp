import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} | Saint Lucia Trip Planner & Island Stays`,
  description:
    "Plan your Saint Lucia escape in seconds. Compare flights into Hewanorra (UVF), serene rainforest resorts, Piton excursions, and private island transfers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[#F7F5EE] text-[#13251F] font-sans selection:bg-[#1F5B48] selection:text-white">
        {children}
      </body>
    </html>
  );
}
