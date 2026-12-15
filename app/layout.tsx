import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://tayzar-sulae.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dr. Tay Zar Aung & Dr. Hsu Lae Mon",
  description: "Dr. Tay Zar Aung & Dr. Hsu Lae Mon",
  openGraph: {
    title: "Dr. Tay Zar Aung & Dr. Hsu Lae Mon",
    description: "Dr. Tay Zar Aung & Dr. Hsu Lae Mon",
    url: siteUrl,
    siteName: "Dr. Tay Zar Aung & Dr. Hsu Lae Mon",
    images: [
      {
        url: `${siteUrl}/og-image.jpg?v=5`,
        secureUrl: `${siteUrl}/og-image.jpg?v=5`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Dr. Tay Zar Aung & Dr. Hsu Lae Mon",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Tay Zar Aung & Dr. Hsu Lae Mon",
    description: "Dr. Tay Zar Aung & Dr. Hsu   Lae Mon",
    images: [`${siteUrl}/og-image.jpg?v=5`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-amber-100">{children}</body>
    </html>
  );
}