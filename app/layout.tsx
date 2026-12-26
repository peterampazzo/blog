import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  title: "Pietro Rampazzo — Copenhagen, projects & everyday life",
  description:
    "A personal corner of the internet: small projects, life in Denmark, photographs, and the occasional batch of fresh pasta.",
  openGraph: {
    title: "Pietro Rampazzo",
    description:
      "A personal corner of the internet: small projects, life in Denmark, photographs, and the occasional batch of fresh pasta.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pietro Rampazzo",
    description:
      "A personal corner of the internet: small projects, life in Denmark, photographs, and the occasional batch of fresh pasta.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
