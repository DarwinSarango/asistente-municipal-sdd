## 1. Setup del proyecto

- [x] 1.1 Crear estructura inicial de monorepo o carpetas separadas para frontend Next.js y backend NestJS.
- [x] 1.2 Configurar TypeScript, ESLint y scripts base de desarrollo para frontend y backend.
- [x] 1.3 Configurar Jest para pruebas unitarias en backend y frontend.
- [x] 1.4 Configurar Supertest para pruebas de integración del backend NestJS.
- [x] 1.5 Configurar React Testing Library para pruebas de la UI conversacional.

## 2. Base de datos y conocimiento municipal

- [x] 2.1 Instalar y configurar Prisma con SQLite para ejecución local.
- [x] 2.2 Crear modelo Prisma para Tramite, Requisito, Keyword y ConversationSession.
- [x] 2.3 Crear migración inicial de SQLite y verificar generación del cliente Prisma.
- [x] 2.4 Definir los 10 trámites municipales simulados iniciales con requisitos, costos, horarios y tiempos estimados.
- [x] 2.5 Crear seed de datos simulados para trámites, requisitos y palabras clave.
- [x] 2.6 Agregar script de carga de datos simulados y documentar cómo ejecutarlo.

## 3. Backend NestJS

- [x] 3.1 Crear módulo backend para consulta municipal y endpoint `POST /chat/query`.
- [x] 3.2 Implementar DTOs y validaciones para `sessionId` y `message`.
- [x] 3.3 Implementar `KnowledgeBaseRepository` usando Prisma para leer trámites, requisitos y keywords.
- [x] 3.4 Implementar `SimulatedNlpService` con normalización básica, palabras clave y puntaje de coincidencia.
- [x] 3.5 Implementar detección de consulta vacía o sin términos útiles.
- [x] 3.6 Implementar detección de consulta fuera del dominio municipal.
- [x] 3.7 Implementar detección de trámite no encontrado sin inventar información.
- [x] 3.8 Implementar detección de consulta ambigua con opciones probables.
- [x] 3.9 Implementar `ConversationSessionService` para contexto, candidatos pendientes e intentos de aclaración.
- [x] 3.10 Implementar escalamiento conceptual tras 3 intentos fallidos de aclaración.
- [x] 3.11 Implementar reinicio del contador cuando la aclaración se resuelve correctamente.
- [x] 3.12 Implementar `MunicipalResponseFactory` para respuestas controladas de éxito, aclaración, fuera de dominio, no encontrado, fallback y escalamiento.
- [x] 3.13 Implementar respuesta integral con requisitos, costos, horarios, tiempos estimados e información complementaria disponible.
- [x] 3.14 Verificar que ninguna regla de dominio solicite datos personales innecesarios.
- [x] 3.15 Verificar que las respuestas del backend provengan de datos simulados o plantillas controladas.

## 4. Frontend Next.js

- [x] 4.1 Crear interfaz conversacional para que el Ciudadano escriba consultas en lenguaje natural.
- [x] 4.2 Crear estado de sesión con Zustand y generación local de `sessionId` sin datos personales.
- [x] 4.3 Integrar llamada al endpoint `POST /chat/query` desde la UI.
- [x] 4.4 Renderizar respuestas de tipo `answer` con nombre del trámite, requisitos, costos, horarios y tiempos estimados.
- [x] 4.5 Renderizar respuestas de tipo `clarification` con opciones probables de trámites.
- [x] 4.6 Renderizar respuestas de tipo `out_of_domain`, `not_found`, `fallback` y `escalation` con mensajes claros.
- [x] 4.7 Agregar estados de carga, error controlado y reintento para fallos de red.
- [x] 4.8 Validar usabilidad básica en escritorio y móvil.

## 5. Pruebas backend

- [x] 5.1 Agregar pruebas unitarias de `SimulatedNlpService` para identificación por palabras clave.
- [x] 5.2 Agregar pruebas unitarias de consulta ambigua con múltiples candidatos.
- [x] 5.3 Agregar pruebas unitarias de consulta fuera de dominio municipal.
- [x] 5.4 Agregar pruebas unitarias de trámite municipal no encontrado.
- [x] 5.5 Agregar pruebas unitarias de fallo NLP controlado sin información inventada.
- [x] 5.6 Agregar pruebas unitarias de contador de aclaraciones y escalamiento tras 3 intentos.
- [x] 5.7 Agregar pruebas unitarias de `MunicipalResponseFactory` para plantillas controladas.
- [x] 5.8 Agregar pruebas con Supertest para consulta válida en `POST /chat/query`.
- [x] 5.9 Agregar pruebas con Supertest para consulta vacía, ambigua, fuera de dominio y no encontrada.
- [x] 5.10 Agregar prueba de rendimiento local que valide respuesta menor a 3 segundos para consulta soportada.

## 6. Pruebas frontend

- [x] 6.1 Agregar prueba de renderizado inicial de la UI conversacional.
- [x] 6.2 Agregar prueba de envío de consulta válida y visualización de requisitos.
- [x] 6.3 Agregar prueba de visualización de opciones para consulta ambigua.
- [x] 6.4 Agregar prueba de mensaje fuera de dominio: no puede ayudar con eso.
- [x] 6.5 Agregar prueba de mensaje de escalamiento tras respuesta simulada del backend.
- [x] 6.6 Agregar prueba de estado de carga y error controlado de red.

## 7. Validación funcional y calidad

- [x] 7.1 Ejecutar pruebas unitarias backend y registrar resultado.
- [x] 7.2 Ejecutar pruebas de integración backend con Supertest y registrar resultado.
- [x] 7.3 Ejecutar pruebas frontend con React Testing Library y registrar resultado.
- [x] 7.4 Verificar manualmente consulta válida, consulta vacía, consulta ambigua, fuera de dominio, trámite no encontrado, fallo NLP y escalamiento.
- [x] 7.5 Realizar verificación cross-browser básica para cambios de UI.
- [x] 7.6 Revisar que los cambios no implementen administración GAD ni integración OpenAI fuera del alcance aprobado.

## 8. Documentación y trazabilidad SDD

- [x] 8.1 Actualizar diagramas UML afectados si el código implementado difiere del diseño aprobado.
- [x] 8.2 Documentar los 10 trámites simulados usados como base de conocimiento.
- [x] 8.3 Crear matriz de trazabilidad entre RF/RNF, escenarios de spec, tareas, código y pruebas.
- [x] 8.4 Registrar discrepancias encontradas entre spec, design, tasks, código y pruebas.
- [x] 8.5 Documentar correcciones aplicadas durante la implementación.
- [x] 8.6 Documentar conclusiones y lecciones aprendidas de la práctica.
- [x] 8.7 Verificar coherencia final entre proposal, spec, design, tasks, código y pruebas antes de archivar el cambio.
