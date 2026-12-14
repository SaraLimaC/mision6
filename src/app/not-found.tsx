import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Game over: página no encontrada</h1>
      <Link href="/blog" className="mt-4 inline-block underline">
        Volver al blog
      </Link>
    </main>
  );
}