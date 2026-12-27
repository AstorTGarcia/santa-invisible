# Santa Invisible — Amigo invisible para gamers

Web para organizar un **amigo invisible (Santa invisible) entre jugadores**: cada persona deja su wishlist de Steam y sus gustos por categorías, el anfitrión fija un presupuesto orientativo y la app hace un sorteo limpio en el que nadie se regala a sí mismo.

> Proyecto fan sin ánimo de lucro. No está afiliado a Valve Corporation. Steam es una marca registrada de Valve Corporation.

## Cómo funciona

1. **Crear la sala.** Una persona actúa como anfitriona: rellena su nombre, el enlace a su wishlist/perfil de Steam y marca entre 1 y 8 categorías de juegos que le gustan. La app genera un **código de 6 caracteres** (letras y números, sin caracteres ambiguos) para invitar al grupo.
2. **Unirse con el código.** Cada participante entra en `/sala/[código]`, completa su ficha (nombre, wishlist de Steam y categorías) y aparece en el lobby.
3. **Preparar el sorteo.** El anfitrión puede ajustar un presupuesto orientativo (1–10 000 €) y expulsar participantes si hace falta. Todos ven quién está apuntado, pero no las asignaciones.
4. **Sortear.** Cuando hay al menos 3 participantes, el anfitrión pulsa para comenzar el sorteo. Cada persona ve entonces **a quién le regala**: su nombre, su wishlist de Steam (con enlace directo) y sus categorías favoritas.

### Reglas que garantiza la app

- Nadie se regala a sí mismo.
- Cada persona regala a exactamente otra y recibe el regalo de otra distinta (un único ciclo que pasa por todos).
- Mínimo 3 participantes para sortear; máximo 50 por sala.
- No puede haber dos participantes con el mismo nombre en una sala.
- El presupuesto es orientativo: lo fija el anfitrión antes del sorteo y deja de poder editarse cuando el sorteo empieza.
- Las salas abiertas con menos de 2 personas se borran solas a los 30 minutos; cualquier sala caduca a los 30 días.
- Cada conexión (IP) puede tener como máximo 3 salas activas.

## Características

- **Wishlists de Steam normalizadas**: acepta enlaces de wishlist (`store.steampowered.com/wishlist/...`), perfiles de comunidad (`steamcommunity.com/id/...` o `/profiles/...`) o un SteamID64, y los convierte en el enlace canónico a la wishlist.
- **Gustos por categorías**: 25 géneros y etiquetas de Steam (Acción, Roguelike, Cooperativo, Narrativo…) para orientar el regalo.
- **Sorteo atómico**: se ejecuta dentro de una transacción con bloqueo de la sala; no se puede lanzar dos veces ni con datos a medias.
- **Sesión por cookie httpOnly**: cada participante recibe un token aleatorio que le identifica dentro de la sala, sin registro ni contraseñas. Solo se guarda el hash de la IP del anfitrión para limitar la creación de salas.
- **Interfaz estilo Steam**: tema oscuro, tipografías Barlow / Barlow Semi Condensed, componentes propios basados en shadcn/ui y Tailwind CSS v4, accesible y responsive.
- **Limpieza automática**: las salas caducadas se purgan de forma perezosa al consultar la base de datos.

## Stack

| Capa | Tecnología |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) + React 19 |
| Lenguaje | TypeScript |
| Estilos | Tailwind CSS v4, shadcn/ui, `lucide-react` |
| Datos | PostgreSQL ([Neon](https://neon.tech)), [Drizzle ORM](https://orm.drizzle.team) + `pg` |
| Cliente | SWR para datos en vivo de la sala |
| Analítica | `@vercel/analytics` |

## Estructura del proyecto

```text
app/
  page.tsx                     Portada: crear sala, unirse con código y reglas
  sala/[code]/page.tsx         Sala: lobby, presupuesto, sorteo y asignación
  layout.tsx                   Fuentes, metadatos y layout raíz
  globals.css                  Tokens de diseño y utilidades (estilo Steam)
  api/rooms/
    route.ts                   POST  crear sala
    [code]/route.ts            GET estado de la sala · PATCH presupuesto
    [code]/join/route.ts       POST  unirse a una sala
    [code]/start/route.ts      POST  lanzar el sorteo (solo anfitrión)
    [code]/participants/[id]/route.ts   DELETE expulsar participante (anfitrión)
components/
  home/                        Formularios de creación y unión
  room/                        Lobby, lista de participantes, presupuesto, código, asignación
  site-header.tsx, site-footer.tsx, steam-panel.tsx, category-picker.tsx, ...
lib/
  db/schema.ts                 Tablas Drizzle (`rooms`, `participants`)
  db/index.ts                  Pool de PostgreSQL + cliente Drizzle
  store.ts                     Lógica de salas, sorteo y purga
  validation.ts                Validación y normalización de entradas
  steam-categories.ts          Catálogo de categorías de Steam
  session.ts                   Cookies de sesión y carga de la sala
  ip.ts                        Obtención y hash de la IP
  api-client.ts, types.ts      Cliente HTTP y tipos compartidos
```

## API

Todas las respuestas son JSON. Los errores tienen la forma `{ "error": "mensaje" }`.

| Método | Ruta | Descripción |
| --- | --- | --- |
| `POST` | `/api/rooms` | Crea una sala con `{ name, wishlist, categories }`. Devuelve `{ code }` y fija la cookie de sesión. |
| `GET` | `/api/rooms/[code]` | Devuelve el estado público de la sala, tus datos (`me`) y tu asignación si el sorteo ya se celebró. |
| `PATCH` | `/api/rooms/[code]` | El anfitrión fija el presupuesto: `{ budget }` (número o `null`). |
| `POST` | `/api/rooms/[code]/join` | Se une a la sala con `{ name, wishlist, categories }` y fija la cookie de sesión. |
| `DELETE` | `/api/rooms/[code]/participants/[id]` | El anfitrión expulsa a un participante mientras la sala está abierta. |
| `POST` | `/api/rooms/[code]/start` | El anfitrión lanza el sorteo. Requiere al menos 3 participantes. |

## Modelo de datos

El esquema está definido en `lib/db/schema.ts`. El proyecto no incluye un sistema de migraciones: crea las tablas una vez en tu base de datos PostgreSQL con este SQL.

```sql
CREATE TABLE IF NOT EXISTS rooms (
  code text PRIMARY KEY,
  status text NOT NULL DEFAULT 'open',          -- 'open' | 'started'
  creator_id uuid NOT NULL,
  budget double precision,
  creator_ip_hash text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_code text NOT NULL,
  token text NOT NULL UNIQUE,
  name text NOT NULL,
  wishlist_url text NOT NULL,
  categories text[] NOT NULL DEFAULT '{}',
  joined_at timestamptz NOT NULL DEFAULT now(),
  receiver_id uuid
);
```

- `rooms.code` es el código de invitación de 6 caracteres.
- `participants.token` es el secreto de la cookie de sesión.
- `participants.receiver_id` se rellena al celebrar el sorteo con la persona a la que regala cada participante.

## Puesta en marcha

Requisitos: Node.js 20+ y [pnpm](https://pnpm.io) (el proyecto fija `pnpm@12.3.4`). Necesitas una base de datos PostgreSQL accesible, por ejemplo un proyecto gratuito de [Neon](https://neon.tech).

1. Instala las dependencias:

   ```bash
   pnpm install
   ```

2. Configura las variables de entorno (copia `.env.example` a `.env.local`):

   | Variable | Obligatoria | Descripción |
   | --- | --- | --- |
   | `DATABASE_URL` | Sí | Cadena de conexión de PostgreSQL (recomendado usar la conexión *pooled* de Neon). |

3. Crea las tablas con el SQL de la sección [Modelo de datos](#modelo-de-datos).

4. Arranca en desarrollo:

   ```bash
   pnpm dev
   ```

   La app estará en `http://localhost:3000`. El campo *Wishlist en Steam* del footer apunta a la wishlist general de Steam; cámbialo si quieres enlazar a la tuya.

### Scripts

| Script | Descripción |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo con Turbopack. |
| `pnpm build` | Build de producción. |
| `pnpm start` | Sirve el build de producción. |

## Despliegue

Está pensado para [Vercel](https://vercel.com): importa el repositorio, define `DATABASE_URL` en las variables de entorno del proyecto y publica. `next.config.mjs` ya añade cabeceras de seguridad básicas (`X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, `X-Frame-Options` y `Permissions-Policy`).

> Nota: la cookie de sesión se marca como `SameSite=None; Secure` para que funcione dentro de la vista previa embebida, así que en local conviene usar `localhost` (los navegadores la aceptan como contexto seguro).

## Privacidad y seguridad

- No hay cuentas ni contraseñas: la identidad en una sala es un token aleatorio guardado en una cookie `httpOnly`.
- Solo el anfitrión puede fijar el presupuesto, expulsar participantes y lanzar el sorteo; se comprueba en el servidor en cada petición.
- Las asignaciones del sorteo solo se devuelven a su destinatario; antes del sorteo nadie recibe información de a quién regala otra persona.
- Las IP se guardan siempre como hash SHA-256, nunca en claro, y solo se usan para limitar la creación de salas.
- Todas las entradas se validan y normalizan en el servidor antes de tocar la base de datos.

## Autor

Creado por [AstorTGarcia](https://github.com/AstorTGarcia).
