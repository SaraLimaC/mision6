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
    contenido:'Después de años de espera, Hollow Knight: Silksong nos lleva de nuevo a un mundo lleno de secretos, criaturas extrañas y desafíos. Esta vez acompañamos a Hornet, que cuenta con un estilo de combate mucho más ágil y dinámico. Su movilidad permite explorar escenarios verticales y enfrentarse a enemigos con estrategias diferentes. Uno de los puntos más destacados es su apartado artístico: los escenarios dibujados a mano mantienen la identidad visual del primer juego y consiguen transmitir una atmósfera única. La exploración sigue siendo una parte fundamental de la experiencia, ya que cada zona esconde caminos alternativos, personajes y descubrimientos. Su dificultad puede resultar exigente, especialmente para quienes no están acostumbrados a los juegos de acción y plataformas, pero aprender los patrones de los enemigos forma parte de su atractivo. Silksong demuestra que una buena secuela no necesita abandonar sus raíces para ofrecer una experiencia diferente. Es una aventura recomendable para quienes disfrutan explorando mundos complejos y superando retos.',
    fecha: '2026-11-02',
  },
  {
    slug: 'zelda-tears-of-the-kingdom',
    titulo: 'Tears of the Kingdom y la libertad creativa',
    resumen: 'Construir vehículos absurdos nunca fue tan divertido.',
    contenido: 'The Legend of Zelda: Tears of the Kingdom amplía las posibilidades de exploración y creatividad que ya conocíamos. En esta aventura, Hyrule vuelve a ser el escenario principal, pero ahora también podemos descubrir misterios en las islas del cielo y en las profundidades. Su mayor novedad está en las habilidades de Link, que permiten combinar objetos, construir vehículos y resolver situaciones de muchas maneras diferentes. Podemos diseñar máquinas para desplazarnos, crear mecanismos para superar obstáculos o experimentar con los elementos del entorno. Esta libertad hace que cada jugador pueda encontrar soluciones distintas para un mismo problema. Además, el mundo está lleno de actividades secundarias, santuarios y secretos que invitan a explorar sin seguir necesariamente el camino principal. Su apartado artístico mantiene el estilo de la entrega anterior y consigue que el mundo resulte reconocible, pero con suficientes novedades para sorprender. Tears of the Kingdom destaca por convertir la imaginación del jugador en una parte esencial de la aventura.',    fecha: '2026-10-15',
  },
  {
    slug: 'balatro-adiccion-roguelike',
    titulo: 'Balatro: el póker que no te deja dormir',
    resumen: 'Un deckbuilder que engancha desde la primera partida.',
    contenido: 'Balatro es un juego que demuestra que una idea sencilla puede convertirse en una experiencia sorprendentemente profunda. Su propuesta combina las reglas del póker con elementos propios de los juegos roguelike y de construcción de mazos. El objetivo es conseguir suficientes puntos en cada ronda, pero la verdadera diversión aparece al descubrir las combinaciones de cartas y los efectos especiales que podemos utilizar. Los comodines son una de sus mecánicas más importantes, ya que modifican las reglas y permiten crear estrategias muy diferentes. Cada partida ofrece oportunidades nuevas y obliga a adaptar nuestra forma de jugar según las cartas disponibles. Su presentación visual es sencilla, con una estética inspirada en los juegos de cartas clásicos, pero resulta muy efectiva. Aunque al principio parece fácil de entender, dominar sus posibilidades requiere planificación y experimentar con distintas combinaciones. Balatro consigue transformar una partida de cartas en un desafío estratégico lleno de sorpresas. Es una propuesta especialmente interesante para quienes disfrutan optimizando estrategias y buscando nuevas formas de conseguir puntuaciones cada vez más altas.',
    fecha: '2026-09-28',
  },
]);

export function generarSlug(titulo: string): string {
  return titulo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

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
  const slug = generarSlug(datos.titulo);

  if (!slug || posts.some((p) => p.slug === slug)) return null;

  const nuevo: Post = {
    slug,
    ...datos,
    fecha: new Date().toISOString().slice(0, 10),
  };
  posts.unshift(nuevo);
  return nuevo;
}