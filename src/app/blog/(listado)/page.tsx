import Link from 'next/link';
import NuevoPostForm from '@/componentes/NuevoPostsForm';
import type { Post } from '@/lib/posts';

export const dynamic = 'force-dynamic';

async function getPostsDesdeApi(): Promise<Post[]> {
  const base = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000';

  const res = await fetch(`${base}/api/posts`, { cache: 'no-store' });
  if (!res.ok) throw new Error('No se pudieron cargar los posts'); // lo recoge error.tsx
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPostsDesdeApi();

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-bold">Blog</h1>
      <ul className="mt-6 space-y-4">
        {posts.map((p) => (
          <li key={p.slug} className="rounded-lg border border-gray-800 p-4">
            <Link href={`/blog/${p.slug}`} className="text-xl font-semibold hover:underline">
              {p.titulo}
            </Link>
            <p className="text-sm text-gray-400">{p.fecha}</p>
            <p className="mt-2">{p.resumen}</p>
          </li>
        ))}
      </ul>
      <NuevoPostForm />
    </main>
  );
}