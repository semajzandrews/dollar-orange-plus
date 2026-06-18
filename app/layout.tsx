import type { Metadata } from "next";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dollar-orange-plus.vercel.app"),
  title: "$1 Orange (Plus) — Everything starts at a dollar · 356 Main St, Orange NJ",
  description:
    "The neighborhood discount store on Main Street, Orange NJ. Household, snacks, party, beauty, phone accessories and more. Everything starts at $1, the Plus aisles go deeper. Open 7 days.",
  openGraph: {
    title: "$1 Orange (Plus) · Orange NJ",
    description:
      "Everything starts at a dollar. The Plus goes deeper. 356 Main St, Orange NJ.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="antialiased">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&f[]=general-sans@400,500,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper text-ink min-h-screen">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var r=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&document.visibilityState!=='hidden'){r.classList.add('reveal-armed');}setTimeout(function(){r.classList.add('reveal-done');},2400);}catch(e){}",
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
