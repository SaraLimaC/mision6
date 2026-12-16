# Pixel Blog

Mini-blog de videojuegos hecho con Next.js 16 (App Router), TypeScript y Tailwind CSS v4. Misión 6 «Boss Final: Next.js».

## Cómo ejecutarlo

Ejecuta:

npm install
npm run dev      

O para la producción: 

npm run build && npm start   

Se trata de una página de reseñas de videojuegos donde puedes ver otras o publicar una tu mismo.

## Uso de IA



## Autopsia (decisiones discutibles)

1. La lista hace fetch a mi propia API en vez de llamar a getPosts() directamente. Lo hice para consumir mi Route Handler desde el servidor, porque es una condición de lla misión. La alternativa descartada era importando getPosts(), en la página es más directo y suele ser el patrón habitual recomendado en Next.js pero entonces no cumplía el requisito.

2. Datos en un array en memoria guardado en globalThis. Funciona sin base de datos, pero no persiste entre reinicios ni entre instancias. La alternativa descartada: una base de datos real o un fichero JSON, pero el el servidor no la compartía entre distintas instancias y los usamos para los ejercicios.