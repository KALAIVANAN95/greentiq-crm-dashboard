import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
export const metadata:Metadata={title:"GreenIQ CRM Dashboard",description:"Advanced customer management dashboard"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><Providers>{children}</Providers></body></html>}
