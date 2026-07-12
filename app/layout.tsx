import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;

  return {
    title: "ABC Landscaping | Reliable Lawn & Landscape Care",
    description: "Reliable lawn care, trimming, and property cleanup. Call ABC Landscaping for a free estimate.",
    openGraph: {
      title: "ABC Landscaping",
      description: "Outdoor care, done right.",
      images: [{ url: imageUrl, width: 1736, height: 908, alt: "ABC Landscaping lawn care" }],
    },
    twitter: { card: "summary_large_image", images: [imageUrl] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
