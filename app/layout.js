import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata = {
  title: "BICMAS Learning Management System",
  description: "Welcome to BICMAS Learning Management System",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
        <body className="font-inter">{children}</body>
      </html>
    </ClerkProvider>
  );
}
