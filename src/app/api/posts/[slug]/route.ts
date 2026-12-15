import { NextResponse } from 'next/server';
import { getPostBySlug } from '@/lib/posts';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params; // asíncrono, como en las páginas
  const post = await getPostBySlug(slug);

  if (!post) {
    return NextResponse.json({ error: 'No encontrado' }, { status: 404 });
  }
  return NextResponse.json(post);
}