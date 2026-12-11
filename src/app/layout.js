import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileTabBar from "@/components/layout/MobileTabBar";
import AiAssistant from "@/components/ai/AiAssistant";
import Providers from "@/context/Providers";
import HideOnAuth from "@/components/layout/HideOnAuth";
import "./globals.css";

export const metadata = {
  title: { default: "Milo · Find parking and EV charging in Ahmedabad", template: "%s · Milo" },
  description:
    "Milo is a free parking and EV charging marketplace for Ahmedabad. Find a space, talk to the owner directly. Meet. Link. Go.",
  applicationName: "Milo",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: { title: "Milo · Meet. Link. Go.", description: "Parking and EV charging in Ahmedabad, straight from the owner.", siteName: "Milo" },
};

export const viewport = { themeColor: "#101010", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&display=block"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] bg-lime text-on-lime px-3 py-2 rounded">
            Skip to content
          </a>
          <HideOnAuth><Header /></HideOnAuth>
          <main id="main" className="flex-1">{children}</main>
          <HideOnAuth>
            <Footer />
            <MobileTabBar />
            <AiAssistant />
          </HideOnAuth>
        </Providers>
      </body>
    </html>
  );
}
