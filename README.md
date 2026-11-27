# Kambista Web

Frontend de la prueba técnica de Kambista, construido con Nuxt 4, Vue 3 y TypeScript.

La aplicación funciona como SPA y el servidor de desarrollo usa el puerto `3001`.

## Instalación

Usa npm como gestor de paquetes:

```bash
npm install
```

## Desarrollo

Inicia el servidor en `http://localhost:3001`:

```bash
npm run dev
```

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
