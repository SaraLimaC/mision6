export type Post = {
  slug: string;
  titulo: string;
  resumen: string;
  contenido: string;
  fecha: string;
};

const almacen = globalThis as typeof globalThis & { __posts?: Post[] };

const posts: Post[] = (almacen.__posts ??= [
  {
    slug: 'hollow-knight-silksong',
    titulo: 'Hollow Knight: Silksong, ¿merece la espera?',
    resumen: 'Años de espera para un metroidvania exigente y precioso.',
    contenido: 'Aquí va el texto largo de la reseña...',
    fecha: '2026-11-02',
  },
  {
    slug: 'zelda-tears-of-the-kingdom',
    titulo: 'Tears of the Kingdom y la libertad creativa',
    resumen: 'Construir vehículos absurdos nunca fue tan divertido.',
    contenido: 'Aquí va el texto largo de la reseña...',
    fecha: '2026-10-15',
  },
  {
    slug: 'balatro-adiccion-roguelike',
    titulo: 'Balatro: el póker que no te deja dormir',
    resumen: 'Un deckbuilder que engancha desde la primera partida.',
    contenido: 'Aquí va el texto largo de la reseña...',
    fecha: '2026-09-28',
  },
]);

export async function getPosts(): Promise<Post[]> {
  return posts;
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return posts.find((p) => p.slug === slug);
}

export async function crearPost(datos: {
  titulo: string;
  resumen: string;
  contenido: string;
}): Promise<Post | null> {
  const slug = datos.titulo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  if (!slug || posts.some((p) => p.slug === slug)) return null;

  const nuevo: Post = {
    slug,
    ...datos,
    fecha: new Date().toISOString().slice(0, 10),
  };
  posts.unshift(nuevo);
  return nuevo;
}