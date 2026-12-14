import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://tay-zar-and-su-lae.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dr. Tay Zar Aung & Dr. Su Lae Mon",
  description: "Dr. Tay Zar Aung & Dr. Su Lae Mon",
  openGraph: {
    title: "Dr. Tay Zar Aung & Dr. Su Lae Mon",
    description: "Dr. Tay Zar Aung & Dr. Su Lae Mon",
    url: siteUrl,
    siteName: "Dr. Tay Zar Aung & Dr. Su Lae Mon",
    images: [
      {
        url: `${siteUrl}/og-image.jpg?v=5`,
        secureUrl: `${siteUrl}/og-image.jpg?v=5`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Dr. Tay Zar Aung & Dr. Su Lae Mon",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Tay Zar Aung & Dr. Su Lae Mon",
    description: "Dr. Tay Zar Aung & Dr. Su Lae Mon",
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