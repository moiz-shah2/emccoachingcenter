import "./globals.css";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { ReactNode } from "react";

export const metadata = {
  title: "EMC Coaching",
  description: "Empowering Minds Coaching – Learn, Grow, Succeed.",
};

// ✅ Add type to children
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
