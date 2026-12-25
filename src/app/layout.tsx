import type { Metadata } from "next";
import "./globals.css";
import "moment/locale/id";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Brogangin",
    description: "Portfolio website of Bima Maulana Hariady",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                {children}
                {/* <main className="container min-h-screen">{children}</main> */}
                {/* <footer className="p-[40px] bg-zinc-100 mt-2 text-center">
          Made by <strong>Bima Maulana</strong>
        </footer> */}
            </body>
        </html>
    );
}
