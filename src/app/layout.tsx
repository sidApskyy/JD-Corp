import type { Metadata } from "next";
import { Manrope, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/header";
import { ScrollProgress } from "@/components/motion-ui";
import { AmbientSpotlight } from "@/components/ambient-spotlight";
import { Footer } from "@/components/footer";
import { MagneticButtons } from "@/components/magnetic-buttons";
import { IntroCurtain } from "@/components/intro-curtain";
import { InlineScript } from "@/components/inline-script";
import { site } from "@/data/site";
import "./globals.css";
import "./luxury-theme.css";
import "./motion-fx.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], variable: "--font-serif", weight: "400", style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "JD CORP — Business Beyond Boundaries", template: "%s | JD CORP" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title: "JD CORP — Business Beyond Boundaries", description: site.description, siteName: site.name, type: "website", images: ["/images/hero-walnut-wall.jpg"] },
  twitter: { card: "summary_large_image" },
};

const introScript = `try{var d=document.documentElement;if(location.pathname==="/"&&!sessionStorage.getItem("jd-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("jd-intro","1");d.classList.add("intro-play");setTimeout(function(){d.classList.remove("intro-play")},4000)}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${manrope.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before first paint: the home-page intro curtain plays once per session. */}
        <InlineScript html={introScript} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollProgress />
        <AmbientSpotlight />
        <MagneticButtons />
        <IntroCurtain />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
