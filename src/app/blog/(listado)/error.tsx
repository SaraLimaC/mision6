'use client'; // error.tsx SIEMPRE es Client Component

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
      <button onClick={reset} className="mt-2 underline">Reintentar</button>
    </div>
  );
}