import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anybody/wdth.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

const description =
  "Junior Moremong builds secure systems and leads a DevOps and cloud team in Gaborone, Botswana.";

export const metadata: Metadata = {
  title: "Junior Moremong, DevOps, cloud and security",
  description,
  openGraph: { title: "Junior Moremong", description, type: "website", locale: "en_GB" },
};

export const viewport: Viewport = { themeColor: "#1c0d15", colorScheme: "dark" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
