# Pixel Blog

Misión 6 «Boss Final: Next.js».

## Cómo ejecutarlo

Ejecuta:

npm install
npm run dev      

O para la producción: 

npm run build && npm start   

Vercel : https://mision6-omega.vercel.app/

Se trata de una página de reseñas de videojuegos donde puedes ver otras o publicar una tu mismo.

## Uso de IA

Usé a Claude y Chatgpt para :

- Generar una estructura base de carpetas archivos para un proyecto de blog en Next.js.

- Diseño e interfaz con Tailwind CSS (fondos con color, títulos decorados y botones).

- Mejoras técnicas y de contenido para el proyecto: reforzar la validación del POST, limpiar layout.tsx, añadir not-found.tsx en blog/[slug] y rellenar los posts con contenido más realista.

- Revisión de los Route Handlers en route.ts y errores que me faltaban de 400 y comprobaciones de body, como la falta de comprobar que sea un objeto.

- Para revisar la combinación de generateStaticParams() y dynamicParams en la página de detalle de los artículos.

Me devolvió: 
- El orden y la estructura completa de carpetas para organizar el blog.

- Clases y estilos de Tailwind CSS para los fondos, títulos y botones.

- Validación en POST /api/posts para comprobar que el body sea un objeto plano, ni null ni array y devolver 400 si el título no genera un slug válido.

- Contenido más real para los 3 posts.

- Observaciones adicionales en la revisión de la API, route.ts.

- Me dijo que  la línea : dynamicParams = true permite resolver también slugs que no estaban incluidos en esa lista

Y lo comprobé copiando y arracando el proyecto 
## Autopsia (decisiones discutibles)

1. La lista hace fetch a mi propia API en vez de llamar a getPosts() directamente. Lo hice para consumir mi Route Handler desde el servidor, porque es una condición de lla misión. La alternativa descartada era importando getPosts(), en la página es más directo y suele ser el patrón habitual recomendado en Next.js pero entonces no cumplía el requisito.

2. Datos en un array en memoria guardado en globalThis. Funciona sin base de datos, pero no persiste entre reinicios ni entre instancias. La alternativa descartada: una base de datos real o un fichero JSON, pero el el servidor no la compartía entre distintas instancias y los usamos para los ejercicios.