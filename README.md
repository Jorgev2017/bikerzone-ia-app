# BikerZone

Tienda en línea de accesorios para motociclistas, construida con **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS** y **Supabase**, usando un flujo de **Vibe Coding** (desarrollo guiado por IA).

Proyecto de la actividad evaluada "Implementación de Aplicación Next.js mediante Vibe Coding" del bootcamp Full Stack Junior 36 de KODIGO Academy.

- **Aplicación en producción:** https://bikerzone-ia-app-jorgev2017.vercel.app/
- **Repositorio:** https://github.com/Jorgev2017/bikerzone-ia-app
- **Bitácora del proceso con IA:** [VIBE_CODING.md](./VIBE_CODING.md)
- **Autor:** Jorge Adalberto Valladares Guevara

## Funcionalidades

- Página de inicio con producto principal, destacados y categorías.
- Catálogo con búsqueda, filtro por categoría, filtro de ofertas y ordenamiento.
- Detalle de producto con precio, oferta, disponibilidad y productos relacionados.
- Listado de categorías y marcas.
- Formulario de contacto con validación en cliente y servidor, que guarda los mensajes en Supabase.
- Estados de carga (`loading.tsx`), error (`error.tsx`) y página 404 (`not-found.tsx`).
- Diseño responsive para móvil y escritorio.

## Rutas

| Ruta | Tipo | Descripción |
| --- | --- | --- |
| `/` | Server Component | Inicio |
| `/productos` | Server + Client Component | Catálogo con filtros |
| `/productos/[slug]` | Server Component | Detalle de producto |
| `/categorias` | Server Component | Categorías y marcas |
| `/contacto` | Server + Client Component | Formulario de contacto |
| `/api/productos` | Route Handler (GET) | Productos en JSON |
| `/api/contacto` | Route Handler (POST) | Guarda un mensaje de contacto |

## Tecnologías

- Next.js 16 (App Router) y React
- TypeScript
- Tailwind CSS 4
- Supabase (PostgreSQL y `@supabase/supabase-js`)
- Vercel para el despliegue

## Instalación y uso

Requisitos: Node.js 20 o superior y un proyecto de Supabase.

```bash
git clone https://github.com/Jorgev2017/bikerzone-ia-app.git
cd bikerzone-ia-app
npm install
cp .env.example .env.local
npm run dev
```

En Windows (PowerShell) usa `copy .env.example .env.local`. Luego completa `.env.local` con tus valores y abre http://localhost:3000.

### Variables de entorno

| Variable | Descripción |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto, en Project Settings > API (termina en `.supabase.co`, sin `/rest/v1/`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública (publishable o anon) del proyecto |

Nunca subas `.env.local` al repositorio ni uses la clave secreta en esta aplicación.

### Scripts

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | Análisis con ESLint |

## Base de datos (Supabase)

Tablas: `categorias`, `marcas`, `productos` y `mensajes_contacto`.

Seguridad con Row Level Security (RLS):

- `categorias`, `marcas` y `productos`: lectura pública.
- `mensajes_contacto`: solo inserción para el rol `anon`; no se pueden leer desde la web.

## API

### GET /api/productos

Parámetros opcionales: `q` (texto) y `categoria` (slug).

```bash
curl "http://localhost:3000/api/productos?categoria=cascos"
```

Respuesta: `{ "total": 3, "productos": [ ... ] }`

### POST /api/contacto

Cuerpo JSON: `nombre` (2-100 caracteres), `email` (válido) y `mensaje` (10-1000 caracteres).

| Código | Significado |
| --- | --- |
| 201 | Mensaje guardado |
| 400 | JSON inválido |
| 422 | Errores de validación por campo |
| 500 | Error al guardar |

## Estructura del proyecto

```
src/
  app/
    api/            Route Handlers (productos, contacto)
    categorias/     Categorías y marcas
    contacto/       Formulario de contacto
    productos/      Catálogo y detalle [slug]
    error.tsx       Interfaz de error
    loading.tsx     Interfaz de carga
    not-found.tsx   Página 404
  components/       Componentes de interfaz
  lib/              Cliente de Supabase, acceso a datos y formato
  types/            Tipos de TypeScript
```

## Decisiones de arquitectura

- Las páginas que leen datos son Server Components; solo lo interactivo (menú, filtros y formulario) es Client Component.
- El acceso a Supabase está centralizado en `src/lib/data.ts`.
- La validación del formulario se repite en el servidor para no confiar en el cliente.
- Las claves se gestionan con variables de entorno y `.env.example` documenta las necesarias.