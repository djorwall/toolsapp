import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Toolsapp - Free QR Code Generator | Create QR Codes Instantly",
  description:
    "Generate unlimited QR codes absolutely free! Create QR codes for Google Reviews, Yelp, TripAdvisor, Facebook reviews, restaurant menus, websites and more. No registration required, instant download.",
  keywords:
    "free qr code generator, qr code maker, google review qr code, yelp review qr code, tripadvisor qr code, facebook review qr code, restaurant menu qr code, toolsapp, free tools",
  openGraph: {
    title: "Toolsapp - Free QR Code Generator",
    description:
      "Create professional QR codes for Google, Yelp, TripAdvisor, Facebook reviews and more. Perfect for businesses, restaurants, and personal use.",
    type: "website",
  },
  robots: "index, follow",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
