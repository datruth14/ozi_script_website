import type { Metadata, Viewport } from "next";
import "./globals.css";
import OziSidebar from "@/components/OziSidebar";

export const metadata: Metadata = {
  title: "oziScript App",
  description:
    "oziScript is a large-app ready PHP framework for PWAs and hybrid apps: widgets, PSR-4 services, built-in security, tests and CI.",
};

export const viewport: Viewport = {
  themeColor: "#4f46e5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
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
      <body>
        <div id="content">
          <OziSidebar>{children}</OziSidebar>
        </div>
      </body>
    </html>
  );
}
