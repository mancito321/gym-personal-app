import type { Metadata } from "next";
import { Geist } from "next/font/google";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import "./globals.css";
import { AppThemeProvider } from "@/theme/AppThemeProvider";
import { AppShell } from "@/components/layout/AppShell";
import { messages } from "@/constants/messages";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: messages.brand.name,
    template: `%s · ${messages.brand.name}`,
  },
  description: messages.home.bannerBody,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <InitColorSchemeScript
          attribute="data-color-scheme"
          defaultMode="system"
          modeStorageKey="masters-color-mode"
        />
        <AppThemeProvider>
          <AppShell>{children}</AppShell>
        </AppThemeProvider>
      </body>
    </html>
  );
}
