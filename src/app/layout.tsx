import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"OPECLAX — Control Plane",description:"One control plane for managed developer infrastructure and projects."};
export const viewport: Viewport = {width:"device-width",initialScale:1,maximumScale:1,viewportFit:"cover",themeColor:"#080a0c"};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}