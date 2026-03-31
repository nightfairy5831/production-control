import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "ProControl - Production Control System",
  description: "Monitor and optimize production operations in real-time with actionable insights and interactive dashboards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full font-poppins">
        <div className="flex h-full">
          <Sidebar />
          <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 p-4 md:p-6 overflow-auto">
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
