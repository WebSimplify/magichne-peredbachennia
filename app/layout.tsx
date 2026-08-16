import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Магічне передбачення",
  description: "Обери сферу життя та відкрий своє магічне передбачення.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body className="antialiased">{children}</body>
    </html>
  );
}
