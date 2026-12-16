import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "ИХ БУЯНТ РЕЗИДЕНС-2 | IKH BUYANT RESIDENCE-2",
    template: "%s | ИХ БУЯНТ РЕЗИДЕНС-2",
  },
  description:
    "Хан-Уул дүүргийн 25-р хороо, Нисэхийн дэнжийн зүүн талд байрлах 7 блок, 16 давхар, 786 айлын бүрэн цутгамал орон сууцны цогцолбор. ЦЭЭБ ХХК.",
  openGraph: {
    title: "ИХ БУЯНТ РЕЗИДЕНС-2 | IKH BUYANT RESIDENCE-2",
    description:
      "Нисэхийн дэнжид байрлах, тав тухтай амьдралын орчныг бүрдүүлсэн 7 блок, 16 давхар орон сууцны цогцолбор.",
    type: "website",
    locale: "mn_MN",
    images: [
      {
        url: "/images/03_hero_aerial_masterplan.webp",
        width: 1200,
        height: 630,
        alt: "ИХ БУЯНТ РЕЗИДЕНС-2",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#17213B] antialiased">
        <LanguageProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
