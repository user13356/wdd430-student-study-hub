
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { auth } from "@/auth";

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
