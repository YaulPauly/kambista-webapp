# ADR 0001: Arquitectura frontend basada en features

- Estado: aceptado
- Fecha: 2026-11-27

## Contexto

El frontend crecerá desde un scaffold mínimo hacia flujos de autenticación, cambio de divisas e historial. Una organización global por `components`, `services` y `types` puede mezclar dominios y aumentar el acoplamiento a medida que se incorporen roles y monedas.

## Decisión

Organizar el comportamiento de negocio dentro de `app/features/<feature>`. Cada feature será dueña de sus componentes, composables, servicios, schemas, tipos, mocks y stores cuando sean necesarios. Las páginas permanecerán como puntos de composición de Nuxt.

Los elementos verdaderamente transversales vivirán en `app/components`, `app/composables` o `app/utils`.

## Consecuencias

- Las reglas de un dominio se encuentran juntas y son más fáciles de probar.
- Las páginas no concentran validaciones ni peticiones HTTP.
- Puede existir una pequeña duplicación inicial hasta demostrar reutilización real.
- No se crearán carpetas ni abstracciones antes de tener una primera necesidad concreta.
