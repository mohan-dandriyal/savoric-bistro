import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { restaurant } from "@/data/restaurant";
import "swiper/css";
import "./globals.css";

const displayFont = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-display",
});

const bodyFont = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: { default: restaurant.header.imageAlt, template: `%s | Savoric Bistro` },
  description: restaurant.footer.middleSection.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body id="top">
        <noscript><style>{`.reveal, .hero-content * { opacity: 1 !important; transform: none !important; }`}</style></noscript>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header data={restaurant.header} hours={restaurant.footer.middleSection.workingHours} />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
