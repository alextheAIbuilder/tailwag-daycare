import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TailWag Daycare — Where Every Tail Wags",
  description:
    "Premium dog daycare, boarding, grooming & training. A place where your pup plays, learns, and thrives every single day.",
  keywords: "dog daycare, dog boarding, dog grooming, dog training, pet care",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
