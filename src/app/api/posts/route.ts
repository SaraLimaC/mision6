import { NextResponse } from 'next/server';
import { getPosts, getPostBySlug, crearPost, generarSlug } from '@/lib/posts';

// GET /api/posts → 200
export async function GET() {
  return NextResponse.json(await getPosts());
}

// POST /api/posts → 201, 400 o 409
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: 'Cuerpo no válido' }, { status: 400 });
  }

  const datos = body as {
    titulo?: unknown;
    resumen?: unknown;
    contenido?: unknown;
  };

  if (typeof datos.titulo !== 'string' || typeof datos.resumen !== 'string' || typeof datos.contenido !== 'string') {
    return NextResponse.json(
      { error: 'El título, resumen y contenido deben ser textos' },
      { status: 400 }
    );
  }

  const titulo = datos.titulo.trim();
  const resumen = datos.resumen.trim();
  const contenido = datos.contenido.trim();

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
      { error: 'Ya existe un post con ese slug' },
      { status: 409 }
    );
  }

  const nuevo = await crearPost({ titulo, resumen, contenido });

  if (!nuevo) {
    return NextResponse.json(
      { error: 'Ya existe un post con ese slug' },
      { status: 409 }
    );
  }
  return NextResponse.json(nuevo, { status: 201 });
}
