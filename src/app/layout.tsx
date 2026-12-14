import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import SiteNav from "./site-nav";
import Footer from "./footer";
import CookieConsent from "./cookie-consent";
import WhatsappFloat from "./whatsapp-float";
import { site } from "./contact";

/* Fontes servidas pelo próprio site (next/font); o globals.css usa as variáveis em --display e --sans */
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-display",
});
const sans = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const title = "Priz · Sistemas sob medida e sites para pequenos negócios · Florianópolis";
const description =
  "Sistemas sob medida (agendamento, pedidos, orçamentos, acompanhamento de serviços) e sites para pequenos negócios, com preço acessível.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s | Priz" },
  description,
  openGraph: {
    title,
    description,
    siteName: "Priz",
    locale: "pt_BR",
    type: "website",
  },
  icons: {
    icon: [{ url: "/priz-favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* marca que há JS antes da pintura: sem JS, o conteúdo com data-reveal aparece normalmente */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="priz" suppressHydrationWarning>
        <div className="grain" aria-hidden />
        <SiteNav />
        {children}
        <Footer />
        <WhatsappFloat />
        <CookieConsent />
      </body>
    </html>
  );
}
