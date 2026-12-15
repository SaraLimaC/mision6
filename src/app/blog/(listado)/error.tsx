'use client'; // error.tsx es Client Component

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="p-8">
      <h2 className="text-red-400">Algo ha fallado</h2>
      <p className="text-sm text-gray-400">{error.message}</p>
      <button onClick={reset} className="mt-2 underline">Reintentar</button>
    </div>
  );
}