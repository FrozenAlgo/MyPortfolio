import Header from "@/components/layout/Header";
import "./globals.css";
import {
  Montserrat,
  Bitcount_Single,
  Google_Sans_Code,
} from "next/font/google";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/ThemeProvider";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-montserrat",
});
const bitcountSingle = Bitcount_Single({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal"],
  display: "swap",
  variable: "--font-bitcount",
});
const googleSansCode = Google_Sans_Code({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal"],
  display: "swap",
  variable: "--font-sanscode",
});
export const metadata = {
  title: "Arham · Software Engineer",
  description: "Portfolio of Muhammad Arham Rehan — full-stack developer building client work and experiments.",
};

export default function RootLayout({ children }) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${montserrat.variable} ${bitcountSingle.variable} ${googleSansCode.variable} h-full scroll-smooth antialiased `}
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-300 scroll-smooth antialiased">
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
