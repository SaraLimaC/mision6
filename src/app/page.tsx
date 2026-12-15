import Link from 'next/link';

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Pixel Blog</h1>
      <p className="mt-2 text-gray-400">Reseñas y noticias de videojuegos.</p>
      <Link href="/blog" className="mt-4 inline-block underline">
        Ver todos los posts
      </Link>
    </main>
  );
}