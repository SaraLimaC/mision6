import { NextResponse } from 'next/server';
import { getPosts, crearPost } from '@/lib/posts';

// GET /api/posts → 200
export async function GET() {
    return NextResponse.json(await getPosts());
}

// POST /api/posts → 201, 400 o 409
export async function POST(request: Request) {
    let body: Record<string, unknown>;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: 'JSON no válido' }, { status: 400 });
    }

    // Comprobar que sea un objeto plano y no null ni array
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        return NextResponse.json(
        { error: 'El cuerpo debe ser un objeto JSON.' },{ status: 400 });
    }

    const titulo = String(body.titulo ?? '').trim();
    const resumen = String(body.resumen ?? '').trim();
    const contenido = String(body.contenido ?? '').trim();

    if (!titulo || !resumen) {
        return NextResponse.json(
        { error: 'El título y el resumen son obligatorios' },{ status: 400 });
    }

    const nuevo = await crearPost({ titulo, resumen, contenido });
    if (!nuevo) {
        return NextResponse.json(
        { error: 'Ya existe un post con ese título (o no es válido)' },{ status: 409 });
    }

    return NextResponse.json(nuevo, { status: 201 });
}