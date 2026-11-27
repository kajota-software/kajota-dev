import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import MetaPixel from "@/components/MetaPixel";
import RefCapture from "@/components/RefCapture";
import { SITE_NAME, SITE_URL } from "@/lib/config";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const title = "Kajota Software | Claridad para su negocio";
const description =
  "Sistemas a la medida con IA para negocios en Costa Rica. Unimos la información regada en cuadernos, Excel y WhatsApp para que usted y su equipo sepan cómo va el negocio: créditos, cobros, ventas, inventario, compras y gastos.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  keywords: [
    "sistema a la medida",
    "software para negocios Costa Rica",
    "control de créditos y cobros",
    "control de inventario",
    "Turrialba",
    "Kajota Software",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: "/",
    siteName: SITE_NAME,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-CR"
      className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body className="min-h-dvh bg-white font-sans text-ink">
        {children}
        <MetaPixel />
        <RefCapture />
      </body>
    </html>
  );
}
