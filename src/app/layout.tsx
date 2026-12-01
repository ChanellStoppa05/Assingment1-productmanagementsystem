
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Laptop Store",
  description: "Browse and manage laptops",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">

          <main className="content flex-1">
              {children}
          </main>

          <nav className="bottomNav">
              <Link href="/">
                  <span>⌂</span>
                  Home
              </Link>

              <Link href="/products">
                  <span>▣</span>
                  Products
              </Link>

              <Link href="/add">
                  <span>＋</span>
                  Add Product
              </Link>
          </nav>

      </body> 
    </html>
  );
}
