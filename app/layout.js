import { Inter, Oswald, Unbounded, Poppins } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });
const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: "--font-unbounded",
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: "--font-poppins",
})

export const metadata = {
  title: "NegotiumPlus Learning Management System",
  description: "Welcome to NegotiumPlus Learning Management System",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${inter.variable} ${oswald.variable} ${unbounded.variable} ${poppins.variable}`}>
        <body className="font-inter">{children}</body>
      </html>
    </ClerkProvider>
  );
}
