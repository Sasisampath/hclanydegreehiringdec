import type { Metadata, Viewport } from "next";
import "./globals.css";
const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://hclanydegreehiringdec.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "HCLTech Fresher Hiring – Graduate Trainee | Product with Sasi",
  description: "Explore the HCLTech Graduate Trainee – Global Service Desk registration for eligible 2024, 2025 and 2026 graduates. Check eligibility, prior salary and selection details, and official career resources.",
  icons:{icon:"/assets/favicon.svg"},
  openGraph:{type:"website",title:"HCLTech Fresher Hiring | Graduate Trainee",description:"2024, 2025 & 2026 graduates • Graduate Trainee – Global Service Desk • Check eligibility and registration",images:[{url:"/cover.png",width:1200,height:630,alt:"HCLTech Fresher Hiring resource curated by Product with Sasi"}]},
  twitter:{card:"summary_large_image",title:"HCLTech Fresher Hiring",description:"Graduate Trainee – Global Service Desk • Check eligibility and registration",images:["/cover.png"]},
  referrer:"no-referrer",
};
export const viewport: Viewport = {width:"device-width",initialScale:1,viewportFit:"cover",themeColor:"#ffffff"};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
