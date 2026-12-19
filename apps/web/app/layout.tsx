import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Catalyst | Earn Your Wings",
  description: "Explore Morgan 6’s Project Catalyst for SOF Week 2027 in the mobile app or on the web.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
