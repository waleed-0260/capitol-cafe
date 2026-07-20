import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CartProvider } from "@/context/cart-context";
import { Toaster } from "@/components/ui/sonner";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Capitol Cafe — Bukit Bintang Kopitiam",
  description:
    "Capitol Cafe is a classic Malaysian kopitiam in Bukit Bintang, Kuala Lumpur. Order online or reserve a table for kopitiam favourites like Hainanese Chicken Chop, Kaya Toast, and Teh Tarik.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster />
        </CartProvider>
        <script async src="https://delivery-bot-frontend.vercel.app/embed.js" data-slug="spearing"></script>
      </body>
    </html>
  );
}
