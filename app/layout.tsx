import "./globals.css";
import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/JsonLd";
import { seo } from "@/data/seo";

export const metadata: Metadata = {
  metadataBase: new URL(seo.domain),
  title: { default: seo.siteName, template: `%s | ${seo.siteName}` },
  description: seo.description,
  applicationName: seo.siteName,
  alternates: { canonical: "/" },
  robots: { index:true, follow:true, googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1} },
  openGraph: { type:"website", siteName:seo.siteName, title:seo.siteName, description:seo.description, url:"/", locale:"en_US" },
  twitter: { card:"summary_large_image", title:seo.siteName, description:seo.description },
  icons: { icon:"/icon.svg" }
};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#0F172A"};

const businessSchema={
  "@context":"https://schema.org",
  "@type":["HVACBusiness","LocalBusiness"],
  name:seo.siteName,
  url:seo.domain,
  telephone:seo.phone,
  description:seo.description,
  areaServed:seo.areaServed.map(name=>({"@type":"City",name})),
  priceRange:"$$",
  knowsAbout:["Residential heating","Residential air conditioning","Heat pumps","Furnaces","Boilers","Indoor air quality"]
};

export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><JsonLd data={businessSchema}/>{children}</body></html>;
}
