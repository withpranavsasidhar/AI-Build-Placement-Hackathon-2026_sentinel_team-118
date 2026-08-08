import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";
import "./globals.css";
import "./utilities.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sentinel — Enterprise Trust Intelligence Platform",
    template: "%s | Sentinel",
  },
  description:
    "AI-Powered Trust & Safety Platform for Modern Digital Marketplaces. Trust Every Decision. Protect Every Marketplace.",
  keywords: [
    "trust intelligence",
    "marketplace safety",
    "fraud detection",
    "counterfeit detection",
    "review intelligence",
    "enterprise platform",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          <TooltipProvider>
            {children}
          </TooltipProvider>
          <Toaster
            position="bottom-right"
            toastOptions={{
              className: "sentinel-card",
              duration: 4000,
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
