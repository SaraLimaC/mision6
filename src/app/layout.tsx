import type { Metadata } from "next";
import link from "next/link";
import "./globals.css";
import Link from "next/link";



export const metadata: Metadata = {
  title: "Pixel Blog",
  description: "Reseñas y noticias sobre videojuegos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-full bg-gray-950 text-gray-100">
        <nav className=" flex gap-6 border-b border-gray-800 p-4">
          <Link href="/" className="text-lg font-bold"> Inicio </Link>
          <Link href="/blog" className="hover: underline"> Blog </Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
