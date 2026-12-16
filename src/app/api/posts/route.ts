import { NextResponse } from 'next/server';
import { getPosts, crearPost, generarSlug } from '@/lib/posts';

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
    return NextResponse.json({ error: 'JSON no válido' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return NextResponse.json(
      { error: 'El cuerpo debe ser un objeto' },
      { status: 400 }
    );
  }

  const datos = body as Record<string, unknown>;
  const titulo = String(datos.titulo ?? '').trim();
  const resumen = String(datos.resumen ?? '').trim();
  const contenido = String(datos.contenido ?? '').trim();

  if (!titulo || !resumen || !generarSlug(titulo)) {
    return NextResponse.json(
      { error: 'Título y resumen obligatorios (el título debe tener letras o números)' },
      { status: 400 }
    );
  }

  const nuevo = await crearPost({ titulo, resumen, contenido });
  if (!nuevo) {
    return NextResponse.json(
      { error: 'Ya existe un post con ese título' },
      { status: 409 }
    );
  }

  return NextResponse.json(nuevo, { status: 201 });
}