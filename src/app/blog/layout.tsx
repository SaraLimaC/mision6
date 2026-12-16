import type { ReactNode } from 'react';

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-6">
      <div className="mb-6 border-b border-zinc-800 pb-3">
        <p className="text-xs uppercase tracking-wider text-zinc-400">Pixel Blog · Reseñas</p>
        <p className="text-sm text-zinc-300">Lo mejor de los videojuegos, reseñas y noticias sobre la industria.</p>
      </div>
      {children}
    </section>
  );
}
