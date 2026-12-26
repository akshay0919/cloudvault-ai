import type { Metadata, Viewport } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { APP_DESCRIPTION, APP_NAME } from "@/constants/app"
import { AppProviders } from "@/providers/app-providers"
import "./globals.css"

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: { default: `${APP_NAME} — Dashboard`, template: `%s — ${APP_NAME}` },
  description: APP_DESCRIPTION,
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} bg-background h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  )
}
