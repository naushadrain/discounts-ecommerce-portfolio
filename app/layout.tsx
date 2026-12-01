import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { defaultMetadata } from "@/config/seo";
import "./globals.css";

export const metadata = defaultMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
