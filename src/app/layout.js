import { Geist, Geist_Mono } from "next/font/google";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import "./globals.css";

// Components
import Header from "./components/navbar";
import Footer from "./components/footer";
import Button from "./components/button";

// Load fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// SEO metadata
export const metadata = {
  title: "PassingGuru | Empowering Your Learning Journey",
  description: "Join PassingGuru to access expert-curated study plans, tutorials, and resources to elevate your learning experience.",
};

// Root layout
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head />
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Button />
      </body>
    </html>
  );
}
