## Context

El cambio implementa la capacidad `municipal-requirements-query` para que un Ciudadano consulte requisitos de trámites municipales mediante lenguaje natural. El repositorio aún no contiene estructura de aplicación, por lo que este diseño define la arquitectura objetivo para una solución local con Next.js, NestJS, SQLite, Prisma y un módulo NLP simulado.

Restricciones principales:
- La fuente de verdad será una base de conocimiento local con datos simulados para los 10 primeros trámites municipales.
- El NLP será determinístico, basado en palabras clave y reglas simples; OpenAI queda como mejora futura.
- El sistema debe evitar respuestas inventadas y rechazar consultas fuera del dominio municipal.
- La consulta informativa no debe requerir datos personales del Ciudadano.

## Goals / Non-Goals

**Goals:**
- Proveer un flujo conversacional funcional para consultar requisitos, costos, horarios y tiempos estimados.
- Identificar trámites disponibles mediante NLP simulado y reglas trazables.
- Solicitar aclaración ante ambigüedad, conservar contexto de sesión y escalar tras 3 intentos fallidos.
- Exponer una API REST desde NestJS para el frontend Next.js.
- Persistir trámites, requisitos y datos complementarios en SQLite mediante Prisma.
- Mantener trazabilidad con RF01-RF08, RF10-RF11 y RNF01-RNF06.

**Non-Goals:**
- No integrar OpenAI ni servicios externos de IA.
- No implementar administración de trámites por Administrador GAD.
- No cubrir trámites fuera de los 10 datos simulados iniciales.
- No almacenar datos personales para la consulta informativa.

## Architecture

### C4 Context

```mermaid
C4Context
  title System Context - Asistente Municipal NLP

  Person(ciudadano, "Ciudadano", "Consulta requisitos de trámites municipales")
  Person(funcionario, "Funcionario Municipal", "Recibe escalamiento conceptual")
  System(asistente, "Asistente Municipal", "Plataforma web para consultar trámites municipales con NLP simulado")

  Rel(ciudadano, asistente, "Consulta trámites usando lenguaje natural", "HTTPS local")
  Rel(asistente, funcionario, "Orienta escalamiento tras 3 intentos fallidos", "Referencia de contacto simulada")
```

### C4 Container

```mermaid
C4Container
  title Container Diagram - Consulta de Requisitos Municipales

  Person(ciudadano, "Ciudadano", "Usuario final")

  System_Boundary(system, "Asistente Municipal") {
    Container(web, "Web Frontend", "Next.js, TypeScript, Tailwind CSS, Zustand", "Interfaz conversacional y estado de sesión")
    Container(api, "Backend API", "NestJS, TypeScript", "Orquesta consulta, reglas de dominio y respuestas")
    Container(nlp, "NLP Simulado", "TypeScript rules", "Detecta intención y candidatos por palabras clave")
    ContainerDb(db, "Base de Conocimiento", "SQLite + Prisma", "Trámites, requisitos, costos, horarios y tiempos")
  }

  Rel(ciudadano, web, "Envía consulta y lee respuesta")
  Rel(web, api, "POST /chat/query", "JSON/HTTP")
  Rel(api, nlp, "Clasifica intención y trámite")
  Rel(api, db, "Lee trámites y requisitos", "Prisma")
  Rel(nlp, db, "Consulta palabras clave/candidatos", "Prisma")
```

### Backend Components

```mermaid
C4Component
  title Component Diagram - Backend API

  ContainerDb(db, "SQLite", "Prisma", "Base de conocimiento local")

  Container_Boundary(api, "NestJS Backend") {
    Component(chatController, "ChatController", "NestJS Controller", "Recibe consultas ciudadanas")
    Component(queryService, "MunicipalQueryService", "Application Service", "Orquesta consulta y respuesta")
    Component(nlpService, "SimulatedNlpService", "Domain Service", "Evalúa palabras clave y ambigüedad")
    Component(sessionService, "ConversationSessionService", "Application Service", "Gestiona contexto e intentos")
    Component(knowledgeRepo, "KnowledgeBaseRepository", "Prisma Repository", "Lee trámites y requisitos")
    Component(responseFactory, "MunicipalResponseFactory", "Domain Service", "Construye respuestas controladas")
  }

  Rel(chatController, queryService, "Envía consulta")
  Rel(queryService, nlpService, "Detecta trámite")
  Rel(queryService, sessionService, "Lee/actualiza contexto")
  Rel(queryService, knowledgeRepo, "Obtiene datos oficiales simulados")
  Rel(queryService, responseFactory, "Construye respuesta")
  Rel(knowledgeRepo, db, "Consulta", "Prisma")
```

## Domain Model

```plantuml
@startuml
skinparam classAttributeIconSize 0

class Ciudadano {
  +sessionId: string
}

class Consulta {
  +texto: string
  +fecha: DateTime
  +intentosAclaracion: number
}

class AsistenteVirtual {
  +procesarConsulta(consulta): Respuesta
}

class Tramite {
  +id: string
  +nombre: string
  +descripcion: string
  +costo: string
  +horario: string
  +tiempoEstimado: string
  +palabrasClave: string[]
}

class Requisito {
  +id: string
  +descripcion: string
  +obligatorio: boolean
}

class BaseDeConocimiento {
  +buscarTramites(texto): Tramite[]
  +obtenerTramite(id): Tramite
}

class FuncionarioMunicipal {
  +canalContacto: string
}

class Respuesta {
  +tipo: string
  +mensaje: string
  +opciones: string[]
}

Ciudadano --> Consulta : realiza
Consulta --> AsistenteVirtual : enviada a
AsistenteVirtual --> BaseDeConocimiento : consulta
BaseDeConocimiento *-- Tramite
Tramite *-- Requisito
AsistenteVirtual --> Respuesta : genera
AsistenteVirtual --> FuncionarioMunicipal : escala si aplica
@enduml
```

## Key Flows

### Consulta valida

```plantuml
@startuml
actor Ciudadano
participant "Next.js Chat UI" as UI
participant "ChatController" as Controller
participant "MunicipalQueryService" as Service
participant "SimulatedNlpService" as NLP
database "SQLite/Prisma" as DB

Ciudadano -> UI: Escribe consulta de trámite
UI -> Controller: POST /chat/query
Controller -> Service: procesarConsulta(texto, sessionId)
Service -> NLP: identificarTramite(texto)
NLP -> DB: obtener palabras clave y trámites
DB --> NLP: candidatos
NLP --> Service: trámite identificado
Service -> DB: obtener requisitos y datos complementarios
DB --> Service: trámite completo
Service --> Controller: respuesta municipal controlada
Controller --> UI: requisitos, costo, horario, tiempo
UI --> Ciudadano: Muestra respuesta
@enduml
```

### Consulta ambigua y escalamiento

```plantuml
@startuml
actor Ciudadano
participant "Next.js Chat UI" as UI
participant "MunicipalQueryService" as Service
participant "ConversationSessionService" as Session
participant "SimulatedNlpService" as NLP

Ciudadano -> UI: Consulta ambigua
UI -> Service: procesarConsulta(texto, sessionId)
Service -> NLP: identificarTramite(texto)
NLP --> Service: múltiples candidatos
Service -> Session: incrementar intento y guardar opciones
Session --> Service: intentos actuales
alt intentos < 3
  Service --> UI: pedir aclaración con opciones
else intentos = 3
  Service --> UI: escalar a atención humana simulada
end
@enduml
```

## Decisions

### ADR-001: Usar NLP simulado determinístico
Decisión: implementar `SimulatedNlpService` con reglas, palabras clave, normalización básica y puntaje de coincidencia.

Rationale: cumple el alcance académico, evita costos y riesgos de respuestas no determinísticas, y facilita pruebas unitarias.

Alternativas consideradas: OpenAI API, embeddings locales, búsqueda full-text. Se descartan para este cambio por complejidad, dependencias externas y alcance aprobado.

### ADR-002: Persistir conocimiento municipal en SQLite con Prisma
Decisión: modelar trámites, requisitos y palabras clave en SQLite usando Prisma y datos semilla simulados.

Rationale: permite consultas reproducibles, instalación local simple y futura migración a PostgreSQL.

Alternativas consideradas: JSON estático, PostgreSQL desde el inicio. JSON limita validaciones relacionales; PostgreSQL excede la práctica local inicial.

### ADR-003: Mantener sesión conversacional en frontend y backend
Decisión: el frontend enviará `sessionId`; backend mantendrá contexto mínimo de candidatos, último trámite e intentos de aclaración.

Rationale: habilita aclaraciones y escalamiento tras 3 intentos sin solicitar datos personales.

Alternativas consideradas: sesiones autenticadas o almacenamiento persistente de usuario. Se descartan porque la consulta informativa no requiere identidad.

### ADR-004: Respuestas controladas por fábrica de dominio
Decisión: centralizar mensajes de éxito, ambigüedad, fuera de dominio, no encontrado, fallo NLP y escalamiento en `MunicipalResponseFactory`.

Rationale: reduce respuestas inventadas, mantiene tono consistente y facilita pruebas contra RNF05.

Alternativas consideradas: construir respuestas en controladores o UI. Se descarta porque dispersa reglas de dominio.

## Data Model

Entidades iniciales:
- `Tramite`: `id`, `nombre`, `descripcion`, `costo`, `horario`, `tiempoEstimado`, `activo`.
- `Requisito`: `id`, `tramiteId`, `descripcion`, `obligatorio`, `orden`.
- `Keyword`: `id`, `tramiteId`, `valor`, `peso`.
- `ConversationSession`: `sessionId`, `lastTramiteId`, `pendingCandidateIds`, `clarificationAttempts`, `updatedAt`.

Los datos semilla deben incluir exactamente 10 trámites municipales iniciales con requisitos y datos complementarios simulados.

## API Contract

Endpoint principal:
- `POST /chat/query`
- Request: `{ "sessionId": "string", "message": "string" }`
- Response: `{ "type": "answer|clarification|out_of_domain|not_found|fallback|escalation", "message": "string", "tramite": object|null, "options": array, "trace": object }`

Validaciones:
- `message` no debe estar vacío.
- `sessionId` no debe contener datos personales; si no existe, el frontend puede generarlo localmente.
- Toda respuesta debe provenir de datos simulados o plantillas controladas.

## Validation and Error Handling

- Consulta vacía: solicitar reformulación.
- Consulta fuera de dominio: responder que no puede ayudar con eso.
- Trámite no encontrado: informar no disponibilidad y sugerir trámites disponibles o contacto municipal.
- Ambigüedad: devolver opciones; tras 3 intentos fallidos, escalar.
- Fallo NLP: devolver fallback controlado sin inventar información.
- Tiempo de respuesta: medir ruta principal y mantenerla bajo 3 segundos en local.

## Migration Plan

1. Crear estructura Next.js y NestJS si no existe.
2. Configurar Prisma con SQLite local.
3. Crear migración y seed con 10 trámites simulados.
4. Implementar backend por capas: controller, application service, domain services, repository.
5. Implementar UI conversacional y estado de sesión con Zustand.
6. Agregar pruebas unitarias, integración API y pruebas de UI.

Rollback: al ser una práctica local inicial, revertir cambios de código y eliminar la base SQLite generada. No hay migración de datos productivos.

## Risks / Trade-offs

- [Riesgo] Las reglas por palabras clave pueden fallar con lenguaje natural muy variado. → Mitigación: usar sinónimos simulados, normalización y opciones de aclaración.
- [Riesgo] El usuario puede esperar cobertura de más de 10 trámites. → Mitigación: mensaje explícito de trámite no disponible y sugerencia de trámites soportados.
- [Riesgo] El escalamiento es conceptual y no conecta con un funcionario real. → Mitigación: documentarlo como contacto municipal simulado y mejora futura.
- [Riesgo] Persistir sesiones puede acumular datos innecesarios. → Mitigación: guardar solo contexto técnico sin datos personales y permitir expiración futura.

## Open Questions

- ¿Cuáles serán los nombres exactos de los 10 trámites municipales simulados?
- ¿Qué canal de contacto simulado se mostrará para escalamiento: teléfono, correo, ventanilla o combinación?
- ¿El frontend debe mostrar trazabilidad técnica de la respuesta en modo visible o solo conservarla para pruebas/documentación?
