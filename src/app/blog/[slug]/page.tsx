import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPostBySlug, getPosts } from '@/lib/posts';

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
        <article className="mx-auto max-w-3xl p-8">
        <h1 className="text-3xl font-bold">{post.titulo}</h1>
        <p className="text-sm text-gray-400">{post.fecha}</p>
        <p className="mt-6">{post.contenido}</p>
        </article>
    );
}