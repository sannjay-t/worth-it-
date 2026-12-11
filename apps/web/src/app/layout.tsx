import type { Metadata } from "next";
import SiteFrame from "@/components/SiteFrame";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Worth It? — Streaming catalogue ratings",
    template: "%s · Worth It?",
  },
  description:
    "Compare streaming catalogues by country with source ratings, coverage, and freshness shown clearly.",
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
