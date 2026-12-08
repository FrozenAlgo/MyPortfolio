import Header from "@/components/layout/Header";
import "./globals.css";
import {
  Montserrat,
  Bitcount_Single,
  Google_Sans_Code,
} from "next/font/google";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import BackToTop from "@/components/ui/BackToTop";
import ToggleAssistant from "@/components/ai/ToggleAssistant";
import ScrollWatcher from "@/components/ui/ScrollWatcher";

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
      <body className="min-h-full flex flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-300 scroll-smooth antialiased relative">
        <ThemeProvider>
          <ScrollWatcher />
          <Header />
          <main>{children}</main>
          {/* ai assistance and back to top  */}
          <div className="fixed  bottom-0 right-0 flex  z-30">
            <BackToTop />
            <ToggleAssistant />
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
