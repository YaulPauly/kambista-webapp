# Arquitectura frontend

## Estado actual

El proyecto parte de un scaffold Nuxt 4. La aplicación se ejecuta como SPA (`ssr: false`) y el servidor de desarrollo usa el puerto `5173`.

El documento original de requerimientos de la prueba no está presente en este repositorio. Hasta incorporarlo, el contexto funcional pegado en la conversación es la referencia provisional.

## Principios

- Organizar el código por feature y no por tipo técnico global.
- Mantener las páginas delgadas: componen layout y feature components.
- Mantener los servicios HTTP fuera de la UI.
- Mantener los mocks tipados y reemplazables por servicios reales.
- Compartir solo componentes, tipos y utilidades cuyo uso sea realmente transversal.
- Priorizar composición, accesibilidad y tipado explícito.

## Estructura objetivo

```text
app/
├── assets/css/              # Estilos globales y tokens
├── components/
│   ├── layout/              # Shell, navegación y estructura compartida
│   └── ui/                  # Primitivas reutilizables
├── composables/             # Composables transversales
├── features/
│   ├── auth/
│   ├── currencies/
│   ├── exchange-rates/
│   └── transactions/
├── layouts/
├── middleware/
├── pages/
├── plugins/
├── utils/
└── app.vue
tests/
docs/
└── adr/
```

Las carpetas se crean cuando reciben su primera implementación. No se agregan directorios vacíos para anticipar funcionalidades.

## Responsabilidades

```mermaid
flowchart LR
  Page[Nuxt page] --> Layout[Layout / shared components]
  Page --> Feature[Feature components]
  Feature --> Composable[Feature composables]
  Composable --> Service[Feature service]
  Service --> Mock[Typed mock data]
  Service -. future .-> API[Backend API]
  Feature --> Schema[Validation schema]
```

- `pages`: rutas y composición de pantalla.
- `components/layout`: estructura visual compartida.
- `components/ui`: controles reutilizables y accesibles.
- `features/*`: comportamiento, UI y contratos propios del dominio.
- `services`: frontera de comunicación con el backend.
- `data`: mocks aislados de los componentes.
- `schemas`: validación de entradas y payloads.
- `stores`: solo estado compartido entre varias rutas o features.

## Flujo de evolución

```mermaid
sequenceDiagram
  participant Page as Página
  participant Feature as Feature
  participant Source as Mock tipado / API
  participant Backend as Backend Kambista

  Page->>Feature: compone la pantalla
  Feature->>Source: solicita datos mediante service
  Source-->>Feature: devuelve contrato tipado
  Feature-->>Page: expone estado y acciones
  Note over Source,Backend: El mock se reemplaza por API sin cambiar la UI pública
```

## Decisiones pendientes para fases posteriores

- Confirmar contratos de sesión, roles y expiración con el backend.
- Confirmar endpoints de cotización, operación e historial.
- Consultar Stitch antes de fijar tokens visuales definitivos.
- Añadir Pinia, Zod, decimal.js, Nuxt UI y Tailwind solo al implementar los flujos que los necesiten.
