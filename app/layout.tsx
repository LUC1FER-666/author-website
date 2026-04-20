import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import NavbarClient from "./navbar";

export const metadata: Metadata = {
  title: "Author Name",
  description: "Official website of Author Name",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0a] text-[#ededed] min-h-screen flex flex-col">
        <Providers>
          <NavbarClient />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer className="w-full border-t border-white/10 px-10 py-8 text-center text-sm text-white/40">
      <p>© {new Date().getFullYear()} Author Name. All rights reserved.</p>
    </footer>
  );
}