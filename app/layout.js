import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "Unime - Carteirinha",
  description:
    "Gere sua carteirinha digital de estudante UNIME. Informe nome e curso, a validade é calculada automaticamente.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Unime - Carteirinha",
  },
};

export const viewport = {
  themeColor: "#0a0608",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
