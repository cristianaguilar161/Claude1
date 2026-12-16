# Amigo invisible

Web para el amigo invisible familiar. Cada persona entra con su link personal,
tilda qué necesita y ve a quién le regala y qué pidió esa persona.

## Publicar en Vercel

1. Importar este repositorio en Vercel y poner **Root Directory** = `amigo-invisible`.
2. En **Storage**, crear una base **Upstash Redis** y conectarla al proyecto
   (agrega sola las variables `KV_REST_API_URL` y `KV_REST_API_TOKEN`).
3. En **Settings > Environment Variables**, crear `SECRETO` con una frase larga
   inventada (mínimo 12 caracteres, sin espacios). No compartirla.
4. Volver a desplegar.

## Links personales

Abrir `https://TU-DOMINIO/api/admin?clave=SECRETO` para ver el link de cada
persona y quién ya cargó su pedido. Agregando `&reiniciar=si` se borra todo y
se sortea de nuevo.

## Cambiar participantes o reglas

Todo está en `api/_config.js`: personas, parejas que no se pueden tocar, pares
fijos y opciones para tildar. Si se cambia después del sorteo, hay que reiniciar.
