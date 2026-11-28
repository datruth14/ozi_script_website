import type { Metadata, Viewport } from "next";
import "./globals.css";
import OziNavbar from "@/components/site/OziNavbar";
import OziFooter from "@/components/OziFooter";
import OziFloatingAction from "@/components/site/OziFloatingAction";

export const metadata: Metadata = {
  title: {
    default: "oziScript — Learn once, build anywhere",
    template: "%s | oziScript",
  },
  description:
    "Documentation for oziScript: a large-app ready PHP framework for web, PWA and native apps, built with dependency widgets and PSR-4 cores.",
  metadataBase: new URL("https://ozi-script.14eter.org"),
};

export const viewport: Viewport = {
  themeColor: "#4f46e5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      </head>
      <body className="font-sans text-slate-900 antialiased">
        <div className="flex min-h-screen flex-col">
          <OziNavbar />
          <main className="flex-1">{children}</main>
          <OziFooter />
          <OziFloatingAction />
        </div>
      </body>
    </html>
  );
}
