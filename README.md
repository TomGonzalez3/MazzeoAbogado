# MazzeoAbogado

Sitio web institucional y landing de consultas del Dr. Ezequiel Mazzeo, abogado en CABA y Provincia de Buenos Aires (Accidentes de Tránsito, ART, Derecho Laboral y Sucesiones).

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- GSAP + Lenis
- Motion (Framer Motion) y Radix UI

## Comandos

```bash
npm install
npm run dev
npm run build
```

Para verificación de tipos y lint:

```bash
npm run typecheck
npm run lint
```

## Configuración de datos

Los datos de contacto, textos de secciones, áreas de práctica, preguntas frecuentes y visibilidad de bloques se editan en [`src/data/site-config.ts`](src/data/site-config.ts).

## Deploy en Oracle Cloud (Always Free)

El sitio se compila como **static export** de Next.js (`output: "export"` en [`next.config.ts`](next.config.ts)). `npm run build` genera el sitio 100% estático en `out/`, sin necesidad de un servidor Node en producción.

El deploy lo ejecuta el workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Se dispara con cada `push` a `main` o manualmente con `workflow_dispatch`.
2. Corre `npm ci`, `npm run typecheck`, `npm run lint` y `npm run build`.
3. Si los secrets de la VPS están configurados, sincroniza `out/` a la VPS con `rsync` por SSH.

### GitHub Secrets requeridos

| Secret | Descripción |
| --- | --- |
| `VPS_HOST` | IP o hostname de la instancia de Oracle Cloud. |
| `VPS_USER` | Usuario SSH de deploy (si se omite, el workflow usa `deploy`). |
| `VPS_SSH_KEY` | Clave privada SSH (contenido completo del archivo) para ese usuario. |

### Variable opcional

- `SITE_URL` (GitHub Actions *variable*, no secret): dominio público del sitio. Se inyecta como `NEXT_PUBLIC_SITE_URL` durante el build para resolver `metadataBase`, canonical y Open Graph. Si no está definida, se usa `https://estudiomazzeo.com.ar`.

Mientras `VPS_HOST` o `VPS_SSH_KEY` no existan, el workflow omite el paso de deploy con un `::notice::` y termina en verde: el primer push a `main` no falla por secrets faltantes.

En la VPS, Caddy sirve el contenido estático desde `/var/www/mazzeo-abogado` (el destino del `rsync`), así que no hace falta reiniciar ningún proceso después de cada deploy.
