import { Playfair_Display } from "next/font/google"

const display = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
})

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className={`${display.variable} min-h-screen`}>{children}</div>
}
