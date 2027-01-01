import type { Metadata } from "next";
import "antd/dist/reset.css";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import AppLayout from "@/components/AppLayout";
export const metadata: Metadata = {
  metadataBase: new URL("https://www.albertzhang.dev"),
  title: {
    default: "Albert Zhang — Software Engineer",
    template: "%s | Albert Zhang",
  },
  description:
    "Software engineer with a UC Berkeley mathematics and data science background. Explore backend, full-stack, and applied AI projects, engineering internships, and public code.",
  openGraph: {
    title: "Albert Zhang — Software Engineer",
    description:
      "From interface to infrastructure. Explore my projects, engineering experience, and the systems behind them.",
    type: "website",
    locale: "en_US",
    siteName: "Albert Zhang",
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <AppLayout>{children}</AppLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
