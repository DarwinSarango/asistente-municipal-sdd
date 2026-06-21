## Why

Los ciudadanos necesitan consultar requisitos, costos, horarios, tiempos estimados y orientación básica de trámites municipales sin depender de visitas presenciales o llamadas. Este cambio establece la capacidad inicial del asistente virtual para responder consultas en lenguaje natural usando una base de conocimiento local y un módulo NLP simulado.

## What Changes

- Agregar consulta ciudadana en lenguaje natural para los 10 primeros trámites municipales definidos en datos simulados.
- Mostrar requisitos oficiales simulados, costos, horarios, tiempos estimados e información complementaria disponible para cada trámite.
- Identificar el trámite solicitado mediante reglas simples y palabras clave, sin integración real con OpenAI.
- Pedir aclaración cuando la consulta sea ambigua y escalar a atención humana después de 3 intentos fallidos.
- Restringir respuestas al dominio de trámites municipales; ante preguntas fuera de dominio, responder que no puede ayudar con eso.
- Mantener trazabilidad SDD entre RF/RNF, criterios de aceptación, diseño, tareas, código y pruebas.

## Capabilities

### New Capabilities

- `municipal-requirements-query`: consulta de requisitos de trámites municipales mediante lenguaje natural para ciudadanos, incluyendo identificación simulada de trámite, respuesta con información oficial simulada, aclaraciones, fallback controlado y escalamiento.

### Modified Capabilities

- None.

## Impact

- Actores afectados: Ciudadano y Asistente Virtual; Funcionario Municipal solo como destino de escalamiento conceptual.
- Requisitos impactados: RF01, RF02, RF03, RF04, RF05, RF06, RF07, RF08, RF10 y RF11; RF09 queda fuera del primer alcance porque no se incluye gestión administrativa.
- RNF impactados: RNF01, RNF03, RNF04, RNF05 y RNF06; RNF02 queda como objetivo futuro validado solo en ejecución local.
- Sistemas afectados: frontend Next.js, backend NestJS, API REST, SQLite, Prisma, módulo NLP simulado y datos semilla de trámites municipales.
- Pruebas esperadas: unitarias, integración backend, validación de UI y escenarios funcionales para consulta válida, ambigua, fuera de dominio, trámite no encontrado, fallo NLP y escalamiento tras 3 intentos.
- Criterios de éxito: flujo conversacional funcional, API validada, UI completa, pruebas automatizadas y trazabilidad SDD completa.

## Non-goals

- No integrar OpenAI ni otros proveedores reales de IA en esta práctica.
- No implementar administración de la base de conocimiento por parte del Administrador GAD en este primer cambio.
- No cubrir trámites fuera de los 10 primeros definidos en los datos simulados.
- No responder preguntas ajenas al dominio de trámites municipales.
