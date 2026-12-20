import "./globals.css";
import { Header, Footer } from "@/components/SiteChrome";
import { OfflineIndicator } from "@/components/OfflineTools";

export const metadata = {
  title: "The Real Paradigm — Cybertechnology & AI Defence",
  description:
    "Let people believe that the Great Paradigm has come. A learning app mostly about cybertechnology: cybersecurity, digital safety, networks, cyber careers, and how AI helps defend people online. Structured offline self-learning: lessons, commands, flashcards, quiz — no internet needed after first load.",
  manifest: "/manifest.webmanifest",
  applicationName: "The Real Paradigm",
  appleWebApp: { capable: true, title: "Real Paradigm", statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icon-192.png",
  },
};

export const viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <OfflineIndicator />
      </body>
    </html>
  );
}
