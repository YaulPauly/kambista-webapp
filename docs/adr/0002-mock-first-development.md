# ADR 0002: Desarrollo inicial con mocks tipados

- Estado: aceptado
- Fecha: 2026-11-27

## Contexto

El backend está en desarrollo y sus contratos definitivos deben confirmarse antes de integrar solicitudes reales. El frontend necesita avanzar en composición, estados de UI y validaciones sin bloquearse por disponibilidad del API.

## Decisión

Las primeras fases usarán datos mock tipados, aislados dentro de cada feature y consumidos mediante servicios con interfaces estables. La integración HTTP se incorporará posteriormente sustituyendo la implementación del servicio, no la UI.

## Consecuencias

- Se pueden desarrollar estados de carga, error, vacío y éxito de forma determinista.
- Los mocks deben reflejar contratos plausibles y no inventar capacidades comerciales.
- Antes de integrar el backend se deben validar nombres, payloads, errores y reglas de autorización.
