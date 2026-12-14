import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://tay-zar-aung-and-su-lae-mon.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dr. Tay Zar Aung & Dr. Su Lae Mon - Wedding Invitation",
  description:
    "ထိမ်းမြားမင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ — Dr. တေဇာအောင် နှင့် Dr. ဆုလဲ့မွန် (၁.၁.၂၀၂၇၊ The Palace by Golden Duck၊ မန္တလေးမြို့)",
  openGraph: {
    title: "Dr. Tay Zar Aung & Dr. Su Lae Mon - Wedding Invitation",
    description:
      "ထိမ်းမြားမင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ — Dr. တေဇာအောင် နှင့် Dr. ဆုလဲ့မွန် (၁.၁.၂၀၂၇၊ The Palace by Golden Duck၊ မန္တလေးမြို့)",
    url: siteUrl,
    siteName: "Dr. Tay Zar Aung & Dr. Su Lae Mon Wedding",
    images: [
      {
        url: `${siteUrl}/og-image.jpg?v=3`,
        width: 1200,
        height: 630,
        alt: "Dr. Tay Zar Aung & Dr. Su Lae Mon Wedding Invitation",
      },
    ],
    locale: "my_MM",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Tay Zar Aung & Dr. Su Lae Mon - Wedding Invitation",
    description:
      "ထိမ်းမြားမင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ — Dr. တေဇာအောင် နှင့် Dr. ဆုလဲ့မွန် (၁.၁.၂၀၂၇)",
    images: [`${siteUrl}/og-image.jpg?v=3`],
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