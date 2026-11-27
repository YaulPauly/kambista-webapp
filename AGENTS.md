# Kambista Web — Convenciones de desarrollo

## Objetivo

Este repositorio contiene el frontend de Kambista. La aplicación se ejecuta como SPA con Nuxt 4, Vue 3, Composition API y TypeScript strict.

## Comandos

- `npm install`: instala dependencias.
- `npm run dev`: inicia el servidor en `http://localhost:3001`.
- `npm test`: ejecuta las pruebas unitarias.
- `npm run validate`: ejecuta formato, ESLint y typecheck.
- `npm run build`: genera el build de producción.

Usar npm como único gestor de paquetes. Toda dependencia nueva debe estar justificada por una necesidad concreta del producto o de la calidad del código.

## Arquitectura

El código de negocio se organiza por features dentro de `app/features`. Cada feature puede contener `components`, `composables`, `services`, `schemas`, `stores`, `types`, `data` y `utils` según sus necesidades reales.

- Las páginas de `app/pages` componen la pantalla y delegan comportamiento a componentes de feature.
- Los componentes compartidos viven en `app/components/ui` o `app/components/layout` únicamente cuando existe reutilización real.
- Los mocks tipados viven en `data` dentro de su feature; no se escriben dentro de las vistas.
- Las peticiones HTTP viven en `services`; nunca en componentes presentacionales.
- Pinia se reserva para estado compartido. Para estado local se prefieren `ref`, `reactive` y `computed`.
- Los contratos y tipos reutilizados se mantienen explícitos y tipados con TypeScript.

No crear carpetas vacías ni abstracciones anticipadas. Una página debe mantenerse delgada y una feature debe encapsular su propio comportamiento.

## UI y accesibilidad

Usar HTML semántico, componentes accesibles y diseño responsive. Centralizar tokens visuales y evitar valores arbitrarios duplicados. Los diseños de Stitch sirven como referencia visual; el código generado debe revisarse y adaptarse a componentes Vue mantenibles.

## Seguridad y datos

- No exponer secretos en `runtimeConfig.public`.
- La autorización real pertenece al backend; los guards y permisos de UI son complementarios.
- No almacenar información sensible innecesariamente.
- No integrar endpoints reales hasta confirmar sus contratos.
- Usar aritmética decimal para valores monetarios.

## Calidad

Antes de entregar cambios, ejecutar `npm run validate` y `npm run build`. Los cambios deben incluir pruebas cuando agreguen comportamiento observable.
