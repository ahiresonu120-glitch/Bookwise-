import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Bookwise — Read Less. Learn More.",
  description: "A free library of thoughtful book summaries."
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
