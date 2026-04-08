import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Puffin Deliveries Dashboard",
  description: "Operations dashboard for Puffin Deliveries",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Sidebar />
        <main className="md:ml-64 min-h-screen p-6 md:p-8">
          {children}
        </main>
      </body>
    </html>
  );
}
