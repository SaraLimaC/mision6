'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NuevoPostForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // guardarlo antes del await
    const datos = Object.fromEntries(new FormData(form));

    setEnviando(true);
    setError('');
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? 'Error desconocido');
        return;
      }
      form.reset();
      router.refresh(); // vuelve a pedir los datos al servidor
    } catch {
      setError('No se pudo conectar con la API');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 rounded-lg border border-gray-800 p-4">
      <h2 className="text-xl font-semibold">Nuevo post</h2>
      <input name="titulo" placeholder="Título" className="rounded border border-gray-700 bg-gray-900 px-2 py-1" />
      <input name="resumen" placeholder="Resumen" className="rounded border border-gray-700 bg-gray-900 px-2 py-1" />
      <textarea name="contenido" placeholder="Contenido" rows={4} className="rounded border border-gray-700 bg-gray-900 px-2 py-1" />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button disabled={enviando} className="rounded bg-indigo-600 px-4 py-2 disabled:opacity-50">
        {enviando ? 'Guardando…' : 'Publicar'}
      </button>
    </form>
  );
}