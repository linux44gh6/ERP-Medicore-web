import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedCore Verify by Bsellium — Medicine Authentication & Healthcare Intelligence",
  description:
    "Public medicine verification portal by Bsellium, powered by MedCore ERP. Scan QR codes or barcodes to detect counterfeit, expired, or recalled medicines with real-time supply-chain visualizations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#F6F8FB] text-slate-900">
        {children}
      </body>
    </html>
  );
}
