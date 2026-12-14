import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-4">Bienvenido a Pixel Blog</h1>
      <p className="text-lg mb-8">Este es un blog dedicado a reseñas y noticias sobre videojuegos.</p>
      <Link href="/blog" className= "mt-4 inline-block underline"> Ver los posts </Link>
    </main>
  );
}
