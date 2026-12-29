# Portafolio de Ruth Ayala

Portafolio interactivo con Next.js. La portada es un museo: cada objeto abre una sala.

| Quiero... | Hago esto |
| --- | --- |
| Verlo en mi computadora | `npm install` y `npm run dev`, luego abrir http://localhost:3000 |
| Cambiar textos, empleos o proyectos | Editar `lib/profile.ts` |
| Agregar fotografías | Copiar las imágenes en `public/fotografia` |
| Agregar obras | Copiar las imágenes en `public/arte` |
| Publicar mi CV | Guardarlo como `public/cv.pdf`; el botón aparece en Contacto |
| Usar la portada en mejor calidad | Reemplazar `assets/portada.jpg` con el mismo encuadre y ejecutar `npm run cover` |
| Comprobar que todo funciona | `npm test` y `npm run build` |

El nombre del archivo se usa como título: `atardecer-en-la-ciudad.jpg` se muestra como "Atardecer en la ciudad".
Después de agregar imágenes o el CV hay que volver a ejecutar `npm run build` o publicar de nuevo.
