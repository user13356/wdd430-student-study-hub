
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { auth } from "@/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Student Study Hub",
    template: "%s | Student Study Hub",
  },
  description:
    "Student Study Hub helps students access study resources, manage their learning, and improve their academic performance.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {/* Navbar - Only show if logged in */}
        {session && <Navbar />}

        {/* Main Page Content */}
        <div className="p-4 flex-grow">
          {children}
        </div>

        {/* Footer - Show on all pages */}
        <Footer />
      </body>
    </html>
  );
}
