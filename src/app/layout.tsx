import type { Metadata, Viewport } from "next";
import { Poppins, Pacifico } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { cn } from "@/lib/utils";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pacifico",
});

export const metadata: Metadata = {
  title: "Admin",
  description: "Administração do sistema",
  generator: "Next.js",
  manifest: "/manifest.json",
  keywords: ["admin", "administração", "sistema"],
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#fff" }],
  authors: [
    {
      name: "Guilherme Andrade Lacerda",
      url: "https://www.linkedin.com/in/lacerda53/",
    },
  ],
  icons: [
    { rel: "apple-touch-icon", url: "icons/icon-128x128.png" },
    { rel: "icon", url: "icons/icon-128x128.png" },
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  maximumScale: 1.0,
  userScalable: false,
  viewportFit: "contain",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body
        className={cn(
          "min-h-screen bg-background font-poppins font-pacifico antialiased",
          poppins.variable,
          pacifico.variable
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
