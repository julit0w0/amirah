# Contexto del proyecto para Claude Code

Este archivo es lo primero que Claude Code lee al iniciar una sesión en el repo.
Sirve para que Claude entienda el proyecto sin que el usuario tenga que repetir contexto cada vez.

## Qué es este proyecto

Sistema integral para **Amirah Estética & Spa**: sitio web público, asistente
virtual de WhatsApp, backend Strapi, y panel de administración. Monorepo simple
(sin workspaces), cada subcarpeta es un proyecto independiente.

## Sobre el desarrollador

- **Nivel**: estudiante de ingeniería en computación, 3er año. Conocimientos sólidos en programación general (C, Python), diseño de datos y arquitectura. **Principiante en desarrollo web moderno** (React, Vite, Tailwind, etc.).
- **Implicancias**: explicar decisiones de stack y abstracciones del ecosistema JS cuando aparezcan. No asumir que conoce convenciones específicas de React, Strapi o herramientas modernas. Cuando se introduzca una librería nueva, mencionar brevemente qué problema resuelve.
- **Idioma de trabajo**: español (Argentina). Comentarios de código en inglés es OK; explicaciones y prosa, en español.

## Estructura del monorepo

```
amirah/
├── docs/          Documentación principal — LEER ANTES DE EMPEZAR
├── frontend/      Sitio público (Astro)
├── backend/       Backend (Strapi v5 + PostgreSQL)
├── agent/         Asistente WhatsApp (Node.js + OpenAI)
└── dashboard/     Panel admin (Vite + React + TypeScript) — fase 2 en adelante
```

## Documentación crítica

Antes de hacer cualquier tarea no trivial, leer:

1. **`docs/ARCHITECTURE.md`** — Modelo de datos, flujos, decisiones técnicas. Es la fuente de verdad para cómo deben funcionar las cosas.
2. **`docs/ROADMAP.md`** — Plan de fases. Si la tarea no encaja en ninguna fase, preguntar antes de avanzar.
3. **`docs/DESIGN_DECISIONS.md`** — Justificación del stack. Útil para entender por qué algo está como está.

Si una tarea contradice algo escrito en estos documentos, **no improvisar**: preguntar al usuario si la decisión cambió, y si efectivamente cambió, **actualizar el documento correspondiente** como parte del trabajo.

## Stack por subproyecto

### `frontend/` — Astro + TypeScript

Sitio estático con embed de Calendly. Mantenerlo simple. No agregar React acá salvo razón concreta (Astro permite islas pero no las necesitamos).

### `backend/` — Strapi v5 + PostgreSQL + TypeScript

Backend principal. Recibe webhooks de Calendly. Expone API REST consumida por el dashboard. Content types definidos en `docs/ARCHITECTURE.md` §2. Lifecycle hooks y endpoints custom van en `src/api/<n>/controllers/` y `src/api/<n>/services/`.

### `agent/` — Node.js + OpenAI

Asistente conversacional. Usa RAG básico y la API de OpenAI. En el futuro se conectará a la API de WhatsApp Business. Por ahora se prueba con Postman.

### `dashboard/` — Vite + React + TypeScript + Tailwind + shadcn/ui

SPA admin. Stack detallado en `docs/DESIGN_DECISIONS.md`:
- TanStack Query para data fetching del backend
- Zustand para auth y estado global mínimo
- React Router para navegación
- react-big-calendar para las vistas calendario (decisión revisable en Fase 3)
- shadcn/ui copiado en `dashboard/src/components/ui/`

## Convenciones de código

- **TypeScript estricto** en todos los proyectos donde aplica (`"strict": true`).
- **Imports absolutos** desde la raíz de `src/` cuando se pueda (`@/components/...` con alias en tsconfig).
- **Comentarios**: explicar el "por qué", no el "qué". El código ya dice qué hace.
- **Nombres**: en inglés para identificadores de código (variables, funciones, archivos). En español para strings de UI y comentarios cuando ayudan a la claridad.
- **Errores**: nunca tragar excepciones silenciosamente. Loggear con contexto suficiente para debuggear después.

## Reglas de seguridad (no negociables)

- **Secretos en `.env`, nunca en código.** Si encontrás un token hardcodeado, eso es un bug — moverlo a `.env` y avisar.
- **Webhook de Calendly debe validar firma HMAC.** El endpoint actual no lo hace; está marcado como tarea de Fase 0 en el ROADMAP.
- **No commitear archivos `.env`.** El `.gitignore` los cubre, pero verificar antes de cada commit grande.
- **CORS estricto en Strapi**: solo el origen del dashboard (configurable por env var).
- **Sin signup público**: el endpoint `/auth/local/register` debe estar deshabilitado.

## Cómo trabajar

### Para tareas grandes (más de 30 minutos de trabajo)

1. Pedir confirmación del plan antes de implementar — qué archivos se van a tocar, qué tareas hay.
2. Implementar en pasos chicos, mostrando progreso.
3. Al terminar, sugerir un mensaje de commit en formato Conventional Commits.

### Para tareas chicas

Avanzar directamente. No pedir confirmación de cosas obvias.

### Cuando no hay suficiente información

**Preguntar.** No inventar. No asumir. Mejor 30 segundos de pregunta que 30 minutos de código que hay que tirar.

### Cuando aparece una decisión que no está en los docs

1. Levantar la mano explícitamente.
2. Proponer 2-3 opciones con trade-offs.
3. Esperar decisión del usuario.
4. Actualizar el documento correspondiente como parte del cambio.

## Limitaciones conocidas / TODO

- Strapi corre actualmente en local con ngrok. El deploy a Railway/Render es Fase 0 del ROADMAP.
- El agent todavía no está conectado a WhatsApp Business API real. Se prueba con Postman.
- No hay tests todavía. La estrategia mínima de testing está en el ROADMAP Fase 1.
