# Amirah Estética & Spa

Sistema integral de captación y gestión de clientes para Amirah Estética & Spa.
Monorepo con todas las piezas del producto.

## Estructura del repositorio

```
amirah/
├── docs/         Documentación del proyecto (arquitectura, roadmap, decisiones)
├── frontend/     Sitio público (Astro) — landing + embed Calendly
├── backend/      Backend (Strapi v5 + PostgreSQL) — fuente de verdad
├── agent/        Asistente virtual para WhatsApp (Node.js + OpenAI)
└── dashboard/    Panel de administración (Vite + React + TypeScript)
```

Cada subproyecto es independiente: tiene su propio `package.json`, sus propias
dependencias, y se ejecuta con sus propios comandos. No hay workspace tooling
compartido — es deliberado, mantiene las cosas simples.

## Documentación

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Diseño técnico del sistema, modelo de datos, flujos principales, decisiones de seguridad.
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — Plan de ejecución por fases, con criterios de "hecho" para cada una.
- [`docs/DESIGN_DECISIONS.md`](docs/DESIGN_DECISIONS.md) — Por qué cada pieza del stack está donde está. Pensado para entender el ecosistema desde cero.

Si recién llegás al proyecto, leer en ese orden: `DESIGN_DECISIONS.md` → `ARCHITECTURE.md` → `ROADMAP.md`.

## Cómo correr cada pieza

> Cada subcarpeta tiene su propio README con detalles. Esto es solo el resumen.

### `frontend/` (sitio público)

```bash
cd frontend
npm install
npm run dev          # http://localhost:4321
```

### `backend/` (Strapi)

```bash
cd backend
cp .env.example .env # completar las variables
npm install
npm run develop      # http://localhost:1337/admin
```

Se necesita PostgreSQL corriendo localmente (o Docker) y un túnel ngrok para que Calendly pueda llegar al webhook en desarrollo:

```bash
ngrok http 1337
# después configurar la URL pública en Calendly Webhook Settings
```

### `agent/` (asistente WhatsApp)

```bash
cd agent
cp .env.example .env # completar variables (OpenAI key, etc.)
npm install
npm run dev
```

### `dashboard/` (admin SPA)

```bash
cd dashboard
cp .env.example .env # completar VITE_API_URL apuntando al backend
npm install
npm run dev          # http://localhost:5173
```

## Convenciones del repo

- **Branches**: trabajamos en `main` directamente para cambios chicos; branches `feat/*`, `fix/*`, `refactor/*` para cambios grandes con PR.
- **Commits**: estilo [Conventional Commits](https://www.conventionalcommits.org) (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).
- **Secretos**: nunca al repo. Cada subproyecto tiene su `.env.example` con los **nombres** de las variables, sin valores.
- **Documentación**: si una decisión técnica no es obvia, va en `docs/`. Si afecta a futuros contribuyentes, va en el `README` del subproyecto.

## Estado del proyecto

En desarrollo activo. Ver `docs/ROADMAP.md` para el detalle por fases.

## Licencia

Privado — todos los derechos reservados.
