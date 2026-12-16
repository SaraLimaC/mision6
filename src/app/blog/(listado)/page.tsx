import Link from 'next/link';
import NuevoPostForm from '@/componentes/NuevoPostsForm';
import type { Post } from '@/lib/posts';

export const dynamic = 'force-dynamic';

async function getPostsDesdeApi(): Promise<Post[]> {
  const base =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

  console.log('URL de la API:', `${base}/api/posts`);

  const res = await fetch(`${base}/api/posts`, { cache: 'no-store' });
  console.log('Respuesta:', res.status, res.url, res.headers.get('content-type'));
  if (!res.ok) throw new Error('No se pudieron cargar los posts'); 
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPostsDesdeApi();

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <header className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-400">
          Pixel Blog / Biblioteca
        </p>

        <h1 className="mt-3 text-4xl font-bold">
          Nuestros <span className="text-violet-400">artículos</span>
        </h1>

        <p className="mt-3 text-slate-400">
          Reseñas y noticias del mundo de los videojuegos.
        </p>
      </header>

      <ul className="space-y-4">
        {posts.map((p) => (
          <li key={p.slug} className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-violet-500/60">
            <Link href={`/blog/${p.slug}`} className="text-xl font-semibold transition hover:text-violet-400">
              {p.titulo}
            </Link>

            <p className="mt-2 text-sm text-slate-500">{p.fecha}</p>

            <p className="mt-3 leading-relaxed text-slate-400">
              {p.resumen}
            </p>
            <Link href={`/blog/${p.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition hover:gap-3">
            Leer artículo <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-12 border-t border-slate-800 pt-8">
        <h2 className="mb-2 text-2xl font-bold">
          Comparte tu <span className="text-cyan-400">opinión</span>
        </h2>

        <p className="mb-5 text-sm text-slate-400">
          Publica tu propio artículo en Pixel Blog.
        </p>

        <NuevoPostForm />
      </section>
    </main>
  );

}