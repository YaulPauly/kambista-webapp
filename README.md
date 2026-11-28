# Kambista Web

Frontend de la prueba técnica de Kambista, construido con Nuxt 4, Vue 3 y TypeScript.

La aplicación funciona como SPA y el servidor de desarrollo usa el puerto `5173`.

## Instalación

Usa npm como gestor de paquetes:

```bash
npm install
```

## Desarrollo

Inicia el servidor en `http://localhost:5173`:

```bash
npm run dev
```

La aplicación consume el backend desde `http://localhost:3000` por defecto. Puedes cambiarlo
con `NUXT_PUBLIC_API_BASE_URL`; para desarrollo local, copia `.env.example` como `.env` si
necesitas declarar explícitamente la variable.

## Validaciones

```bash
npm test
npm run format:check
npm run lint
npm run typecheck
npm run validate
```

Para corregir automáticamente el formato y los problemas de ESLint:

```bash
npm run format
npm run lint:fix
```

## Build y preview

Genera la aplicación para producción:

```bash
npm run build
```

Previsualiza localmente el build:

```bash
npm run preview
```

## Estructura

La arquitectura y las decisiones de organización están documentadas en [`docs/architecture.md`](docs/architecture.md) y en los ADR de [`docs/adr`](docs/adr).
