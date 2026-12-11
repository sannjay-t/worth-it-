import type { Metadata } from "next";
import SiteFrame from "@/components/SiteFrame";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Stream Index — Streaming catalogue intelligence",
    template: "%s · Stream Index",
  },
  description:
    "A transparent, country-specific index of streaming catalogues, source ratings, and data coverage.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
