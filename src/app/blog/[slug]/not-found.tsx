import Link from 'next/link';

export default function PostNotFound() {
  return (
    <div className="rounded-lg border border-zinc-800 p-8">
      <h2 className="text-xl font-semibold text-red-400">
        Post no encontrado
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        No existe ninguna entrada con ese identificador o fue eliminada.
      </p>
      <Link
        href="/blog"
        className="mt-4 inline-block text-sm underline hover:text-zinc-200"
      >
        Volver al listado del blog
      </Link>
    </div>
  );
}
