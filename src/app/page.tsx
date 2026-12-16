
import Link from 'next/link';

export default function Home() {
  return (
    <main className="p-8">
      <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center md:py-32">
        <span className="mb-6 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300">
          🎮 TU ESPACIO GAMING
        </span>

        <h1 className="text-5xl font-black tracking-tight sm:text-7xl">
          PIXEL
          <span className="text-violet-400"> BLOG</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl">
          Más que videojuegos. Descubre reseñas, opiniones y novedades
          del mundo gaming desde otra perspectiva.
        </p>

        <Link href="/blog"className="mt-10 rounded-xl bg-violet-600 px-8 py-4 font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:-translate-y-1 hover:bg-violet-500">
          Explorar artículos →
        </Link>
      </section>

      <div className="mx-auto max-w-5xl border-t border-slate-800" />

      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-16 md:grid-cols-3">
        <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-violet-500/50">
          <span className="text-3xl">🕹️</span>
          <h2 className="mt-4 text-xl font-bold">Reseñas</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Analizamos juegos, mecánicas y experiencias para descubrir
            cuáles merecen tu tiempo.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-violet-500/50">
          <span className="text-3xl">⚡</span>
          <h2 className="mt-4 text-xl font-bold">Actualidad</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Novedades, lanzamientos y acontecimientos del universo
            de los videojuegos.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-violet-500/50">
          <span className="text-3xl">💬</span>
          <h2 className="mt-4 text-xl font-bold">Opinión</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Un espacio para compartir ideas y perspectivas sobre
            nuestros juegos favoritos.
          </p>
        </article>
      </section>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        PIXEL BLOG · Cada partida tiene una historia.
      </footer>
    </main>
  );
}
