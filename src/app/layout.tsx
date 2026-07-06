import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import SmartNudge from "@/components/SmartNudge";

const fredoka = Fredoka({ subsets: ["latin"], variable: '--font-fredoka' });
const nunito = Nunito({ subsets: ["latin"], variable: '--font-nunito' });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FFF8F0", // Warm cream background
};

export const metadata: Metadata = {
  title: "FuelUp",
  description: "Hydration and Nutrition Tracker",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "FuelUp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${fredoka.variable} font-body bg-[#FFF8F0] text-slate-800 antialiased min-h-screen relative`}>
        <SmartNudge />
        <main className="max-w-md mx-auto min-h-screen px-6 pt-10 pb-24">
          {children}
        </main>
        <Navigation />
      </body>
    </html>
  );
}
