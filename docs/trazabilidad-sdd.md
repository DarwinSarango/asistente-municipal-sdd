# Matriz de Trazabilidad SDD

## Requisitos Funcionales

| RF | Nombre | Endpoint / Servicio | Controlador | Caso de Uso | Estado |
| --- | --- | --- | --- | --- | --- |
| RF01 | Consulta de trámites municipales | `POST /chat/query` | `ChatController.query()` | CU-01 | Implementado |
| RF02 | Visualización de requisitos oficiales | `MunicipalQueryService.process()` -> `MunicipalResponseFactory.answer()` | `ChatController.query()` | CU-01 | Implementado |
| RF03 | Identificación automática del trámite | `SimulatedNlpService.identify()` | `ChatController.query()` | CU-01 | Implementado |
| RF04 | Solicitud de aclaraciones | `ConversationSessionService.markAmbiguous()` + `MunicipalResponseFactory.clarification()` | `ChatController.query()` | CU-01 | Implementado |
| RF05 | Escalamiento a atención humana | `MunicipalResponseFactory.escalation()` tras 3 intentos | `ChatController.query()` | CU-02 | Implementado |
| RF06 | Consulta de costos y horarios | Seed Prisma (costo, horario, tiempoEstimado) + respuesta en `MunicipalResponseFactory.answer()` | `ChatController.query()` | CU-01 | Implementado |
| RF07 | Gestión contextual de conversación | `ConversationSessionService` (sesión, candidatos, reintentos) | `ChatController.query()` | CU-01 | Implementado |
| RF08 | Sugerencia de trámites relacionados | `MunicipalResponseFactory.clarification()` con opciones | `ChatController.query()` | CU-01 | Implementado |
| RF09 | Restricción al dominio municipal | `SimulatedNlpService` (MUNICIPAL_TERMS, NON_MUNICIPAL_TERMS) | `ChatController.query()` | CU-01 | Implementado |
| RF10 | Actualización de base de conocimiento | `GET /tramites`, `POST /tramites`, `PUT /tramites/:id`, `DELETE /tramites/:id` | `TramitesController` | — | Implementado (sin auth) |
| RF11 | Manejo de fallos NLP | `SimulatedNlpService` try/catch + `MunicipalResponseFactory.fallback()` | `ChatController.query()` | CU-01 | Implementado |

## Requisitos No Funcionales

| RNF | Nombre | Implementación | Estado |
| --- | --- | --- | --- |
| RNF01 | Tiempo de respuesta | Respuesta < 3s (validado en e2e con mock) | Implementado |
| RNF02 | Disponibilidad del sistema | Arquitectura Cliente/Servidor, sin SPOF crítico en MVP local | Implementado |
| RNF03 | Seguridad de la información | sessionId técnico sin datos personales; no se solicita identidad | Implementado |
| RNF04 | Usabilidad del sistema | UI responsive, chat con altura acotada, scroll, resize: none | Implementado |
| RNF05 | Precisión de respuestas | Respuestas controladas desde base de conocimiento simulada | Implementado |
| RNF06 | Mantenibilidad | Arquitectura modular (NestJS módulos, repositorios, inyección de dependencias) | Implementado |

## Matriz de Trazabilidad SDD Original

| RF/RNF | Escenario spec | Tareas | Código / pruebas |
| --- | --- | --- | --- |
| RF01, RF02 | Consulta válida de requisitos | 3.1, 3.13, 4.4, 5.8, 6.2 | `MunicipalQueryService`, `ChatAssistant` |
| RF03, RF10 | Identificación por palabras clave, fallo NLP | 3.4, 5.1, 5.5 | `SimulatedNlpService` |
| RF04, RF06, RF07 | Consulta ambigua y contexto | 3.8, 3.9, 4.5, 5.2, 6.3 | `ConversationSessionService` |
| RF05 | Escalamiento tras 3 intentos | 3.10, 5.6, 6.5 | `MunicipalResponseFactory` |
| RF08 | Consulta fuera de dominio | 3.6, 4.6, 5.3, 6.4 | `SimulatedNlpService` |
| RF01, RF03, RF04, RF08, RF10 | Corrección de saludos, cédula fuera de dominio, ambigüedad genérica y trámite municipal no registrado | Mejora correctiva de chat | `SimulatedNlpService`, `MunicipalResponseFactory`, pruebas backend/frontend |
| RF06 | Costos, horarios y tiempos | 2.4, 2.5, 3.13, 4.4 | Seed Prisma, UI de respuesta |
| RF11 | Manejo de fallos NLP | 3.12, 3.15, 5.7 | `MunicipalResponseFactory.fallback()`, `SimulatedNlpService` catch |
| RNF01 | Respuesta menor a 3 segundos | 5.10, 7.4 | Prueba e2e de rendimiento local |
| RNF03 | Protección de datos personales | 3.14, 4.2 | `sessionId` técnico sin datos personales |
| RNF04 | Usabilidad | 4.1, 4.8, 7.5 | UI responsive |
| RNF05 | No inventar información | 3.12, 3.15, 5.7 | Respuestas controladas |
| RNF06 | Modularidad | 3.1-3.15 | Módulo NestJS por servicios |
| RF09, RF01, RF02, RF03, RF10, RF11 | Administración CRUD de trámites y efecto inmediato en NLP | `add-tramites-crud` 1.1-7.8 | `TramitesModule`, `TramitesAdmin`, `/tramites`, pruebas Jest/Supertest/RTL |

## Discrepancias

- La implementación mantiene la arquitectura aprobada. No se requirió modificar los diagramas UML/C4 del `design.md`.
- La verificación cross-browser se limitó a validación básica de diseño responsive y build de Next.js; no se automatizó con navegadores reales.

## Correcciones Aplicadas

- Se filtraron tokens genéricos del nombre de trámites en `SimulatedNlpService` para evitar falsos positivos como consultas fuera de dominio que coincidían con palabras comunes.
- Se aisló el estado de Zustand en pruebas frontend para evitar contaminación entre escenarios.
- Se fijó ESLint en v8 para compatibilidad con `eslint-config-next` de Next.js 14.
- Se agregó API administrativa simulada sin login para RF09 y se documentó como no apta para producción.

## Conclusiones y Lecciones Aprendidas

- El enfoque SDD permitió separar alcance, comportamiento esperado, diseño técnico y tareas verificables antes de escribir código.
- Las respuestas controladas y el NLP determinístico facilitan probar que el sistema no inventa información fuera de la base simulada.
- La modularización backend separa reglas NLP, sesiones, repositorio y fábrica de respuestas, manteniendo trazabilidad con RF/RNF.

## Evidencia de Validación

- `npm install`: completado con advertencias de dependencias y vulnerabilidades reportadas por npm audit.
- `npm run db:generate`: Prisma Client generado correctamente.
- `npm run db:migrate`: migración SQLite aplicada y seed ejecutado correctamente.
- `npm run db:seed`: seed repetible ejecutado correctamente.
- `npm run test:backend`: 3 suites, 8 pruebas aprobadas.
- `npm run test:backend:e2e`: 1 suite, 5 pruebas aprobadas con Supertest.
- `npm run test:frontend`: 1 suite, 6 pruebas aprobadas con React Testing Library.
- `npm run build`: backend NestJS y frontend Next.js compilan correctamente.

## CRUD Administrativo de Trámites

- La implementación de RF09 agrega `GET /tramites`, `POST /tramites`, `PUT /tramites/:id` y `DELETE /tramites/:id`.
- `DELETE /tramites/:id` realiza borrado lógico con `activo=false`.
- La UI administrativa está disponible en `/admin/tramites`.
- La API administrativa no tiene login por alcance de práctica local; no debe considerarse segura para producción.
- Evidencia CRUD: `npm run db:generate` aprobado, `npm run test:backend` con 5 suites y 30 pruebas aprobadas, `npm run test:backend:e2e` con 2 suites y 10 pruebas aprobadas, `npm run test:frontend` con 2 suites y 15 pruebas aprobadas, `npm run build` aprobado.
