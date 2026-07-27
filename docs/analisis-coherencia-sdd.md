# Análisis de Coherencia SDD

Cambio analizado: `consultar-requisitos-tramite-municipal`

Artefactos revisados:
- `openspec/changes/consultar-requisitos-tramite-municipal/proposal.md`
- `openspec/changes/consultar-requisitos-tramite-municipal/specs/municipal-requirements-query/spec.md`
- `openspec/changes/consultar-requisitos-tramite-municipal/design.md`
- `openspec/changes/consultar-requisitos-tramite-municipal/tasks.md`
- Código en `apps/backend` y `apps/frontend`
- Pruebas Jest, Supertest y React Testing Library

## Matriz de Coherencia

| Requisito | Escenario Gherkin | Componente de diseño | Archivo de código | Prueba asociada | Estado | Discrepancia encontrada | Corrección aplicada o pendiente |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RF01, RF02: consulta ciudadana de requisitos municipales | Consulta válida de requisitos de un trámite municipal | `ChatController`, `MunicipalQueryService`, `KnowledgeBaseRepository`, `ChatAssistant` | `apps/backend/src/chat/chat.controller.ts`, `apps/backend/src/chat/municipal-query.service.ts`, `apps/backend/src/chat/knowledge-base.repository.ts`, `apps/frontend/components/chat-assistant.tsx` | `apps/backend/test/chat.e2e-spec.ts`, `apps/backend/src/chat/municipal-query.service.spec.ts`, `apps/frontend/components/chat-assistant.test.tsx` | Coherente | El mensaje inicial de respuesta era más genérico que el esperado por la práctica. | Se ajustó `MunicipalResponseFactory.answer()` a `Para el trámite X, los requisitos son:`. |
| RF01, RF02, RNF04: consulta vacía o sin contenido útil | Consulta vacía o sin contenido útil | `MunicipalQueryService`, `MunicipalResponseFactory` | `apps/backend/src/chat/municipal-query.service.ts`, `apps/backend/src/chat/municipal-response.factory.ts` | `apps/backend/test/chat.e2e-spec.ts` | Coherente | Sin discrepancia funcional relevante. | No aplica. |
| RF03, RF10: identificación simulada del trámite | Identificación por palabras clave | `SimulatedNlpService`, `KnowledgeBaseRepository` | `apps/backend/src/chat/simulated-nlp.service.ts`, `apps/backend/src/chat/knowledge-base.repository.ts`, `apps/backend/prisma/seed.ts` | `apps/backend/src/chat/simulated-nlp.service.spec.ts`, `apps/backend/src/chat/municipal-query.service.spec.ts` | Coherente | El scoring inicial podía producir falsos positivos por tokens genéricos. | Se filtraron tokens genéricos en `SimulatedNlpService`. |
| RF10, RNF05: fallo controlado del módulo NLP | Fallo controlado del módulo NLP simulado | `SimulatedNlpService`, `MunicipalResponseFactory` | `apps/backend/src/chat/simulated-nlp.service.ts`, `apps/backend/src/chat/municipal-response.factory.ts` | `apps/backend/src/chat/simulated-nlp.service.spec.ts` | Coherente | Sin discrepancia funcional relevante. | No aplica. |
| RF02, RF11, RNF04, RNF05: respuesta integral | Respuesta con información completa disponible | `MunicipalQueryService`, `KnowledgeBaseRepository`, `ChatAssistant` | `apps/backend/src/chat/municipal-query.service.ts`, `apps/backend/prisma/seed.ts`, `apps/frontend/components/chat-assistant.tsx` | `apps/backend/src/chat/municipal-query.service.spec.ts`, `apps/frontend/components/chat-assistant.test.tsx` | Coherente | Sin discrepancia funcional relevante. | No aplica. |
| RF02, RF11, RNF05: dato complementario no disponible | Dato complementario no disponible | `MunicipalResponseFactory`, `ChatAssistant` | `apps/backend/src/chat/municipal-response.factory.ts`, `apps/frontend/components/chat-assistant.tsx` | Cobertura indirecta en UI por renderizado `No disponible` | Parcialmente coherente | No existe prueba dedicada para un trámite con costo, horario o tiempo nulo. | Pendiente recomendada: agregar seed/test con dato complementario nulo. |
| RF04, RF06, RF07: aclaración de consultas ambiguas | Consulta ambigua con opciones de aclaración | `SimulatedNlpService`, `ConversationSessionService`, `MunicipalResponseFactory` | `apps/backend/src/chat/simulated-nlp.service.ts`, `apps/backend/src/chat/conversation-session.service.ts`, `apps/backend/src/chat/municipal-response.factory.ts` | `apps/backend/src/chat/simulated-nlp.service.spec.ts`, `apps/backend/src/chat/municipal-query.service.spec.ts`, `apps/frontend/components/chat-assistant.test.tsx` | Coherente | El texto de aclaración inicial era menos específico que el solicitado en la corrección. | Se cambió a `Tu consulta es un poco general...` y se agregaron casos `permiso`, `certificado`, `pago`, `licencia`. |
| RF04, RF06: resolución de ambigüedad con contexto | Resolución de ambigüedad con contexto conversacional | `ConversationSessionService`, `MunicipalQueryService` | `apps/backend/src/chat/conversation-session.service.ts`, `apps/backend/src/chat/municipal-query.service.ts` | `apps/backend/src/chat/conversation-session.service.spec.ts` | Parcialmente coherente | El servicio mantiene contexto e intentos, pero no hay prueba e2e completa que simule seleccionar una opción después de ambigüedad. | Pendiente recomendada: agregar prueba e2e de ida y vuelta aclaración-resolución. |
| RF05, RF06: escalamiento tras intentos fallidos | Escalamiento después de tres intentos fallidos | `ConversationSessionService`, `MunicipalResponseFactory` | `apps/backend/src/chat/conversation-session.service.ts`, `apps/backend/src/chat/municipal-query.service.ts`, `apps/backend/src/chat/municipal-response.factory.ts` | `apps/backend/src/chat/conversation-session.service.spec.ts`, `apps/frontend/components/chat-assistant.test.tsx` | Coherente | Sin discrepancia funcional relevante. | No aplica. |
| RF05, RF06: reinicio de contador | Reinicio de contador al resolver una aclaración | `ConversationSessionService` | `apps/backend/src/chat/conversation-session.service.ts` | `apps/backend/src/chat/conversation-session.service.spec.ts` | Coherente | Sin discrepancia funcional relevante. | No aplica. |
| RF08, RNF05, RNF03: restricción al dominio municipal | Consulta fuera del dominio municipal | `SimulatedNlpService`, `MunicipalResponseFactory` | `apps/backend/src/chat/simulated-nlp.service.ts`, `apps/backend/src/chat/municipal-response.factory.ts` | `apps/backend/src/chat/simulated-nlp.service.spec.ts`, `apps/backend/src/chat/municipal-query.service.spec.ts`, `apps/frontend/components/chat-assistant.test.tsx` | Coherente | Saludos como `hola` eran clasificados como fuera de dominio. Consultas de cédula podían confundirse con trámite no disponible. | Se agregó clasificación `greeting` y lista explícita de términos no municipales como `cédula`, `pasaporte` y `matrícula vehicular`. |
| RF08, RNF05: consulta municipal fuera del alcance soportado | Consulta municipal no relacionada con requisitos de trámite | `SimulatedNlpService`, `MunicipalResponseFactory` | `apps/backend/src/chat/simulated-nlp.service.ts`, `apps/backend/src/chat/municipal-response.factory.ts` | Cobertura indirecta en `municipal-query.service.spec.ts` para trámite municipal no registrado | Parcialmente coherente | La spec distingue consulta municipal fuera del alcance y trámite municipal no disponible; el código converge ambos hacia `not_found` cuando parece municipal pero no está en base. | Aceptado para alcance actual; pendiente si se requiere diferenciar subtipos de consulta municipal. |
| RF01, RF10, RNF05: trámite no encontrado | Trámite municipal no disponible | `SimulatedNlpService`, `MunicipalResponseFactory`, `KnowledgeBaseRepository` | `apps/backend/src/chat/simulated-nlp.service.ts`, `apps/backend/src/chat/municipal-response.factory.ts`, `apps/backend/prisma/seed.ts` | `apps/backend/src/chat/simulated-nlp.service.spec.ts`, `apps/backend/src/chat/municipal-query.service.spec.ts`, `apps/frontend/components/chat-assistant.test.tsx` | Coherente | La lista de trámites disponibles debía mostrarse explícitamente después del mensaje. | `MunicipalResponseFactory.notFound()` devuelve `options`; UI renderiza la lista. |
| RNF01, RNF02: rendimiento local | Respuesta dentro del tiempo esperado | `ChatController`, `MunicipalQueryService` | `apps/backend/test/chat.e2e-spec.ts` | `apps/backend/test/chat.e2e-spec.ts` | Coherente | La prueba mide la ruta e2e con servicio mockeado, no la ruta completa con Prisma real. | Pendiente recomendada: agregar prueba de integración con SQLite seeded si se requiere medición realista. |
| RNF03, RNF05: protección de datos personales | Consulta sin datos personales obligatorios | `ChatAssistant`, `ConversationSessionService`, `QueryDto` | `apps/frontend/lib/chat-store.ts`, `apps/backend/src/chat/conversation-session.service.ts`, `apps/backend/src/chat/dto/query.dto.ts` | Cobertura indirecta en `municipal-response.factory.spec.ts` y pruebas de UI | Coherente | La consulta puede incluir texto libre del usuario, pero el sistema no solicita datos personales. | Se usa `sessionId` técnico generado localmente; no se solicita identidad. |
| RF01-RF11, RNF01-RNF06: base de conocimiento simulada | Consulta válida, no encontrado, respuesta integral | `SQLite + Prisma`, `KnowledgeBaseRepository` | `apps/backend/prisma/schema.prisma`, `apps/backend/prisma/seed.ts`, `apps/backend/prisma/migrations/20260621000000_init/migration.sql` | Validado por `npm run db:migrate`, `npm run db:seed`, pruebas de servicios con fixtures | Coherente | El diseño dejó abierta la pregunta sobre nombres exactos de los 10 trámites; la implementación ya los fijó. | Documentado en `docs/tramites-simulados.md`. |
| RNF04: usabilidad de UI | No estaba como escenario Gherkin explícito, pero deriva de RNF04 y tareas 4.8/7.5 | `ChatAssistant`, `Web Frontend` | `apps/frontend/components/chat-assistant.tsx`, `apps/frontend/components/chat-assistant.module.css` | `apps/frontend/components/chat-assistant.test.tsx` | Coherente | El chat podía crecer indefinidamente al escribir o acumular mensajes. | Se acotó altura del panel, scroll vertical de mensajes y `textarea` con `max-height`, `overflow-y: auto` y `resize: none`. |
| Mejora correctiva posterior: saludos | No existe escenario Gherkin formal en `spec.md`; deriva de RF04/RF08/RNF04 | `SimulatedNlpService`, `MunicipalResponseFactory`, `ChatAssistant` | `apps/backend/src/chat/simulated-nlp.service.ts`, `apps/backend/src/chat/municipal-response.factory.ts`, `apps/frontend/components/chat-assistant.tsx` | `apps/backend/src/chat/simulated-nlp.service.spec.ts`, `apps/backend/src/chat/municipal-query.service.spec.ts`, `apps/frontend/components/chat-assistant.test.tsx` | Implementado con discrepancia documental menor | La spec original no menciona saludos como categoría separada. | Código y pruebas actualizados; pendiente recomendada: agregar escenario Gherkin formal para saludos si se sincroniza la spec. |

## Observaciones Sobre Sincronización Entre Especificación y Código

- El `proposal.md` y el código están alineados en alcance: NLP simulado, base de conocimiento local, 10 trámites, sin OpenAI y sin administración GAD.
- El `design.md` describe una arquitectura objetivo que sí fue implementada: frontend Next.js, backend NestJS, API `POST /chat/query`, Prisma/SQLite, `SimulatedNlpService`, `ConversationSessionService`, `KnowledgeBaseRepository` y `MunicipalResponseFactory`.
- El contrato API del `design.md` quedó parcialmente desactualizado porque el código agregó el tipo de respuesta `greeting`; la sección `API Contract` aún enumera `answer|clarification|out_of_domain|not_found|fallback|escalation` y no incluye `greeting`.
- La mejora de saludos está implementada y probada, pero no existe como escenario Gherkin explícito en `spec.md`; conviene sincronizar la spec con un escenario para `Saludo o mensaje de cortesía`.
- La corrección para `cédula`, `pasaporte` y `matrícula vehicular` está implementada como fuera de dominio y probada, pero la spec solo define el comportamiento general de consulta fuera de dominio; si se requiere trazabilidad más fina, se deben agregar ejemplos específicos al escenario.
- Las tareas están marcadas como completas y son coherentes con la implementación, aunque la mejora correctiva posterior no generó nuevas tareas OpenSpec formales; quedó registrada en documentación de trazabilidad.
- Las pruebas cubren los casos críticos actuales: saludo, cédula fuera de dominio, trámite disponible, ambigüedad genérica, trámite no disponible, escalamiento, fallback, UI y build.
- La verificación cross-browser se mantiene como validación básica de CSS responsive y build de Next.js; no hay automatización con navegadores reales.
- La medición de rendimiento menor a 3 segundos existe en e2e con servicio mockeado; para mayor fidelidad se recomienda una prueba de integración con SQLite real y seed cargado.
- No se detectan desviaciones de alcance respecto a no usar OpenAI ni implementar administración GAD.

## Evidencia de Validación Reciente

- `npm run test:backend`: 7 suites, 37 pruebas aprobadas.
- `npm run test:backend:e2e`: 2 suites, 10 pruebas aprobadas.
- `npm run test:frontend`: 2 suites, 15 pruebas aprobadas.
- `npm run build`: backend NestJS y frontend Next.js compilan correctamente.

## Mejoras Aplicadas (Julio 2026)

### 1. Corrección de trazabilidad RF06/RF11
- **Antes**: `trazabilidad-sdd.md` línea 11 asignaba RF11 a "Costos, horarios y tiempos".
- **Después**: RF06 correctamente mapeado a costos/horarios, RF11 a manejo de fallos NLP.
- RF11 ahora documentado como `MunicipalResponseFactory.fallback()`.

### 2. Patrón DIP (Dependency Inversion) para NLP
- **Antes**: `MunicipalQueryService` dependía de la clase concreta `SimulatedNlpService`.
- **Después**: Se creó `INlpService` interface con token `NLP_SERVICE`. `SimulatedNlpService` implementa `INlpService`. `MunicipalQueryService` usa `@Inject(NLP_SERVICE)`.
- **Beneficio**: Se puede intercambiar la implementación NLP sin modificar la lógica de negocio (OpenAI API real, otro proveedor, mock testing).

### 3. Patrón Strategy para procesamiento NLP
- **Antes**: `SimulatedNlpService` no implementaba ninguna interfaz común.
- **Después**: `SimulatedNlpService implements INlpService`. Cualquier nueva estrategia NLP (por ejemplo, `OpenAiNlpService` o `HuggingFaceNlpService`) solo necesita implementar la misma interface.

### 4. Trazabilidad RF-CU en controladores
- **Antes**: `ChatController` y `TramitesController` no tenían comentarios de trazabilidad.
- **Después**: Cada método de controlador documenta los RF y CU que implementa.

### 5. Pruebas de controladores
- **Antes**: Faltaban `chat.controller.spec.ts` y `tramites.controller.spec.ts`.
- **Después**: Se agregaron ambas suites. Total: 7 suites backend, 37 tests.

### 6. Prueba específica RF06 (costos y horarios)
- **Antes**: No existía prueba que verificara costo/horario/tiempoEstimado en la respuesta.
- **Después**: `MunicipalResponseFactory` incluye test `incluye costo, horario y tiempo estimado en la respuesta de tipo answer`.

### 7. Historias de usuario formales
- **Antes**: No existían en formato "Como [actor], quiero [funcionalidad], para [beneficio]".
- **Después**: Se creó `docs/historias-de-usuario.md` con 12 HU (10 ciudadano, 1 admin, 1 funcionario).

### 8. Modelo de dominio con patrones Fowler
- **Antes**: Prisma schema con solo 4 modelos operacionales.
- **Después**: Se agregaron modelos `Party`, `Accountability`, `TipoTramite`, `ReglaNegocio` implementando los patrones del catálogo de Fowler.
  - **Party**: Supertipo común para Ciudadano/FuncionarioMunicipal/AdministradorGAD.
  - **Accountability**: Relaciones temporales de responsabilidad entre partes.
  - **Knowledge Level**: Separación entre reglas de negocio (`TipoTramite`, `ReglaNegocio`) y datos operacionales (`Tramite`, `Consulta`).

## Coherencia Agregada Para RF09

- `GET /tramites`, `POST /tramites`, `PUT /tramites/:id` y `DELETE /tramites/:id` están documentados en `docs/apis-tramites.md` y diseñados en `openspec/changes/add-tramites-crud/design.md`.
- El backend implementa `TramitesModule`, `TramitesController`, `TramitesService` y `TramitesRepository`.
- El frontend implementa la ruta `/admin/tramites` con listado, creación, edición y borrado lógico.
- La API administrativa sin login está documentada como simulada para práctica local y no apta para producción.
