import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug, getPosts } from '@/lib/posts';

export const dynamicParams = true;

export async function generateStaticParams() {
    const posts = await getPosts();
    return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({params,}: 
    {
        params: Promise<{ slug: string }>;
    }): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPostBySlug(slug);
    if (!post) return { title: 'Post no encontrado' };
    return { title: post.titulo, description: post.resumen };
}

export default async function PostPage({ params, }: 
    {
        params: Promise<{ slug: string }>;
    }) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);
    if (!post) notFound();

    return (
        <article className="mx-auto max-w-3xl px-6 py-12">
            <header className="mb-10 border-b border-slate-800 pb-8">
                <Link href="/blog" className="text-sm font-semibold text-cyan-400 transition hover:text-cyan-300">
                ← Volver a los artículos
                </Link>

                <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-violet-400">
                    Pixel Blog / Reseña
                </p>

                <h1 className="mt-4 text-4xl font-bold leading-tight">
                    {post.titulo}
                </h1>

                <p className="mt-4 text-sm text-slate-500">
                    Publicado el {post.fecha}
                </p>
            </header>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">
                <p className="whitespace-pre-line text-base leading-8 text-slate-300">
                    {post.contenido}
                </p>
            </div>

            <footer className="mt-10 border-t border-slate-800 pt-6">
                <Link href="/blog" className="font-semibold text-violet-400 transition hover:text-violet-300">
                    ← Más artículos
                </Link>
            </footer>
    </article>
    );
}