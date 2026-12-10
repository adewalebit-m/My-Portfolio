import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adewale Ebitigha | Engineering Portfolio",
  description:
    "Mechanical engineering portfolio showcasing mechanical design, robotics, simulation and engineering projects."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
