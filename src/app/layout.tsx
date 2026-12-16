import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../../styles.css";

export const metadata: Metadata = {
  title: "Mouldcraft Sound | Audio, Visual & Electrical Solutions in Nairobi",
  description:
    "Professional audio, visual production and electrical solutions for events, churches, conferences and organizations in Nairobi, Kenya.",
  applicationName: "Mouldcraft Sound",
  openGraph: {
    title: "Mouldcraft Sound | Engineering Sound. Connecting Experiences.",
    description:
      "Professional audio, visual production and electrical solutions in Nairobi, Kenya.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#071930"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
