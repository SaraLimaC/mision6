import { NextResponse } from 'next/server';
import { getPosts, getPostBySlug, crearPost, generarSlug } from '@/lib/posts';

// GET /api/posts → 200
export async function GET() {
  return NextResponse.json(await getPosts());
}

// POST /api/posts → 201 o 400
export async function POST(request: Request) {
  const body = await request.json();
  const titulo = String(body.titulo ?? '').trim();
  const resumen = String(body.resumen ?? '').trim();
  const contenido = String(body.contenido ?? '').trim();

  if (!titulo || !resumen) {
    return NextResponse.json(
      { error: 'El título y el resumen son obligatorios' },
      { status: 400 }
    );
  }

  const slug = generarSlug(titulo);
  if (!slug) {
    return NextResponse.json(
      { error: 'El título no genera un slug válido' },
      { status: 400 }
    );
  }

  if (await getPostBySlug(slug)) {
    return NextResponse.json(
      { error: 'Ya existe un post con ese título' },
      { status: 400 }
    );
  }

  const nuevo = await crearPost({ titulo, resumen, contenido });
  if (!nuevo) {
    return NextResponse.json(
      { error: 'No se pudo crear el post' },
      { status: 400 }
    );
  }

  return NextResponse.json(nuevo, { status: 201 });
}
