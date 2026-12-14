export type Post = {
  slug: string;
  titulo: string;
  resumen: string;
  contenido: string;
  fecha: string;
};

const posts: Post[] = [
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
];
//devuelve los posts
export async function getPosts(): Promise<Post[]> {
  return posts;
}
//busca el primer post que coincida con el slug, si no hay devuleve undefined
export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  return posts.find((p) => p.slug === slug);
}