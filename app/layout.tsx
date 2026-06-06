import type { Metadata } from "next"
import { Playfair_Display, DM_Sans } from "next/font/google"
import "./globals.css"

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Mani Happy — แพลตฟอร์มสินเชื่อและประกันออนไลน์",
  description:
    "ยื่นขอสินเชื่อ ประกัน และผลิตภัณฑ์การเงิน ผ่านระบบคัดกรองอัตโนมัติ ส่งตรงถึงสถาบันการเงินที่เหมาะสม",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="th"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#040C1E] text-[#E8EFF8]">
        {children}
      </body>
    </html>
  )
}
