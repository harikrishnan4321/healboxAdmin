import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Healboxx Admin Panel",
  description: "Admin panel for managing Healboxx gallery and expert details.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
