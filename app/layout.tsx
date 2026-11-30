import type { Metadata } from "next";
import "./globals.css";
import "./product-cta.css";
import "./corporate-v2.css";
import "./brand-system.css";
import ConversionEvents from "./conversion-events";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.uniras.my"),
  icons: {icon:[{url:"/brand/icon-48.png",sizes:"48x48",type:"image/png"}],apple:[{url:"/brand/icon-180.png",sizes:"180x180"}]},
  title: "UNIRAS SDN. BHD.: Digital Products, Applications and Business Systems",
  description:
    "UNIRAS SDN. BHD. is a Malaysian technology company building digital products, business applications, operational systems and automation.",
  keywords: [
    "UNIRAS",
    "software development Malaysia",
    "application development",
    "business systems",
    "digital product engineering",
    "AI automation",
  ],
  openGraph: {
    title: "UNIRAS SDN. BHD.: Digital Products, Applications and Business Systems",
    description:
      "Software for real business operations, including digital products, applications and operational systems by UNIRAS SDN. BHD.",
    type: "website",
    locale: "en_MY",
    siteName: "UNIRAS SDN. BHD.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-MY">
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://www.uniras.my/#organization","name":"UNIRAS SDN. BHD.","url":"https://www.uniras.my/","logo":"https://www.uniras.my/brand/uniras-logo.svg","email":"uniras.capital@gmail.com","telephone":"+60123533587","identifier":"1478108T / 202201032411","description":"Malaysian technology company developing websites, applications, digital products, business systems and automation."},{"@type":"WebSite","@id":"https://www.uniras.my/#website","url":"https://www.uniras.my/","name":"UNIRAS","publisher":{"@id":"https://www.uniras.my/#organization"},"inLanguage":["en-MY","ms-MY"]}]}).replace(/</g,"\\u003c")}}/>{children}<ConversionEvents/></body>
    </html>
  );
}
