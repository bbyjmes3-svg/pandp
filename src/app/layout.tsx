import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: `${siteConfig.brandName} | Saint Lucia Trip Planner & Island Stays`,
  description:
    "Plan your Saint Lucia escape in seconds. Compare flights into Hewanorra (UVF), serene rainforest resorts, Piton excursions, and private island transfers.",
};

const TRAVELPAYOUTS_DRIVE_SCRIPT = `
  (function () {
      var script = document.createElement("script");
      script.async = 1;
      script.setAttribute("data-cmp-ab","2");
      script.src = 'https://emrldco.com/NjI2MzIw.js?t=626320';
      document.head.appendChild(script);
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-[#F7F5EE] text-[#13251F] font-sans selection:bg-[#1F5B48] selection:text-white">
        {children}
        <Script
          id="travelpayouts-drive"
          strategy="beforeInteractive"
          data-noptimize="1"
          data-cfasync="false"
          data-wpfc-render="false"
          data-no-defer="1"
          data-cmp-ab="2"
          dangerouslySetInnerHTML={{ __html: TRAVELPAYOUTS_DRIVE_SCRIPT }}
        />
      </body>
    </html>
  );
}
