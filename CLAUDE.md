# CLAUDE.md — Preferencias de desarrollo de Joel

Este archivo define cómo construir TODAS las aplicaciones nuevas.
Claude Code lo lee automáticamente al iniciar cada sesión en este directorio.

---

## Stack obligatorio (alineado con Lovable)

Usa SIEMPRE este stack salvo que se indique lo contrario:

| Capa | Tecnología |
|------|-----------|
| Framework | React 18 + TypeScript |
| Build tool | Vite |
| Estilos | Tailwind CSS + shadcn/ui + Radix UI |
| Routing | React Router DOM v6 |
| Data fetching / cache | TanStack Query (React Query) v5 |
| Backend / DB | Supabase (PostgreSQL, auth, storage) |
| Fallback sin backend | localStorage (temporal, fácil de migrar) |
| Iconos | lucide-react |
| Despliegue | Vercel (conectado a GitHub, auto-deploy) |

---

## Estructura de carpetas

```
src/
├── components/
│   └── ui/             ← componentes shadcn/ui (Button, Card, Input…)
├── hooks/              ← custom hooks (useDreams.ts, useUser.ts…)
├── integrations/
│   └── supabase/       ← cliente supabase, tipos auto-generados, queries
├── lib/
│   └── utils.ts        ← helper cn() de Tailwind
├── pages/              ← una página por ruta (Index.tsx, NewDream.tsx…)
├── types.ts            ← tipos globales de la app
├── App.tsx             ← configuración de rutas con React Router
└── main.tsx            ← punto de entrada, providers (QueryClient, etc.)
```

---

## Configuración obligatoria en cada proyecto nuevo

### 1. Path alias
- `@/` apunta a `src/`
- Configurado en `vite.config.ts` y `tsconfig.json`

### 2. Tailwind
- `tailwind.config.ts` con colores via CSS variables (soporte dark mode)
- `postcss.config.js` con autoprefixer
- `src/index.css` con `@tailwind base/components/utilities` y las variables

### 3. shadcn/ui
- `components.json` en la raíz
- Componentes copiados en `src/components/ui/`
- Usar CVA (class-variance-authority) para variantes

### 4. React Router
- Rutas en español cuando tenga sentido: `/nuevo`, `/sueno/:id`, `/editar`
- Layout compartido en `src/components/Layout.tsx`

### 5. React Query
- `QueryClient` inicializado en `main.tsx`
- Hooks en `src/hooks/` usando `useQuery` y `useMutation`
- `queryKey` siempre como array: `['dreams']`, `['dreams', id]`

---

## Patrón de datos (localStorage → Supabase)

Cuando no hay Supabase aún, usar este patrón en los hooks para que
la migración a Supabase sea un simple cambio de "storage client":

```ts
// Fácil de reemplazar por llamadas a Supabase
const dreamStorage = {
  getAll(): Dream[] { /* localStorage */ },
  save(items: Dream[]): void { /* localStorage */ },
}
```

---

## Convenciones de código

- Nombres de componentes: `PascalCase`
- Nombres de hooks: `camelCase` con prefijo `use`
- Nombres de páginas: `PascalCase` (ej. `Index.tsx`, `DreamDetail.tsx`)
- Imports: usar `@/` siempre (nunca rutas relativas largas como `../../`)
- No CSS personalizado salvo que Tailwind no pueda hacer algo
- No añadir librerías sin preguntar antes

---

## Cómo iniciar un proyecto nuevo

1. Crear repo en GitHub
2. Clonar en local
3. Copiar esta estructura base del proyecto `bitacora-de-suenos`
4. Ajustar `package.json` (nombre, descripción)
5. Instalar dependencias: `npm install`
6. Arrancar: `npm run dev`
7. Conectar a Vercel para auto-deploy

---

## Proyectos construidos

| Proyecto | Repo | Deploy | Descripción |
|----------|------|--------|-------------|
| Bitácora de Sueños | `joelsct98/Bit-cora-sue-os` | — | App para registrar sueños |
