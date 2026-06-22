## Context

El sistema ya cuenta con una base de conocimiento local en SQLite/Prisma usada por el chat y el módulo NLP simulado. Este cambio agrega administración simulada de trámites municipales para que el Administrador GAD pueda listar, crear, actualizar y eliminar lógicamente trámites desde API REST y UI.

Restricciones:
- La API administrativa no tendrá login por el momento y solo será válida para práctica local.
- El borrado será lógico mediante `activo=false`.
- El chat y el NLP simulado deben usar inmediatamente los trámites activos y palabras clave actualizadas.
- No se integra OpenAI ni se cambia el proveedor NLP simulado.

## Goals / Non-Goals

**Goals:**
- Exponer endpoints REST `GET /tramites`, `POST /tramites`, `PUT /tramites/:id` y `DELETE /tramites/:id`.
- Crear una UI administrativa básica en Next.js para gestionar trámites.
- Reutilizar Prisma/SQLite y el modelo existente `Tramite`, `Requisito`, `Keyword`.
- Mantener trazabilidad con RF09 y el impacto indirecto sobre RF01, RF02, RF03, RF10 y RF11.
- Documentar explícitamente que la API sin login es simulada y no apta para producción.

**Non-Goals:**
- No implementar autenticación/autorización real.
- No implementar auditoría avanzada ni historial de cambios.
- No cambiar el módulo NLP simulado por OpenAI u otro proveedor.
- No desplegar esta administración como funcionalidad productiva segura.

## Architecture

### C4 Context

```mermaid
C4Context
  title System Context - Administración de Trámites Municipales

  Person(admin, "Administrador GAD", "Gestiona trámites municipales")
  Person(ciudadano, "Ciudadano", "Consulta trámites desde el chat")
  System(asistente, "Asistente Municipal", "Consulta y administración de trámites municipales")

  Rel(admin, asistente, "Administra trámites", "HTTP local")
  Rel(ciudadano, asistente, "Consulta trámites activos", "Chat web")
```

### C4 Container

```mermaid
C4Container
  title Container Diagram - CRUD de Trámites

  Person(admin, "Administrador GAD", "Usuario administrativo simulado")
  Person(ciudadano, "Ciudadano", "Usuario final")

  System_Boundary(system, "Asistente Municipal") {
    Container(web, "Frontend Web", "Next.js, TypeScript, Zustand", "Chat ciudadano y UI administrativa")
    Container(api, "Backend API", "NestJS, TypeScript", "Chat y administración REST")
    Container(nlp, "NLP Simulado", "TypeScript rules", "Identifica trámites activos por keywords")
    ContainerDb(db, "Base de Conocimiento", "SQLite + Prisma", "Trámites, requisitos y palabras clave")
  }

  Rel(admin, web, "Gestiona trámites")
  Rel(web, api, "Invoca /tramites", "JSON/HTTP")
  Rel(ciudadano, web, "Consulta chat")
  Rel(web, api, "Invoca /chat/query", "JSON/HTTP")
  Rel(api, db, "Lee/escribe trámites", "Prisma")
  Rel(nlp, db, "Lee trámites activos y keywords", "Prisma")
```

### Backend Components

```mermaid
C4Component
  title Component Diagram - Administración de Trámites

  ContainerDb(db, "SQLite", "Prisma", "Base de conocimiento local")

  Container_Boundary(api, "NestJS Backend") {
    Component(tramitesController, "TramitesController", "NestJS Controller", "Expone endpoints /tramites")
    Component(tramitesService, "TramitesService", "Application Service", "Valida y orquesta CRUD")
    Component(tramitesRepository, "TramitesRepository", "Prisma Repository", "Persiste trámites, requisitos y keywords")
    Component(chatService, "MunicipalQueryService", "Application Service", "Consulta trámites activos")
    Component(nlpService, "SimulatedNlpService", "Domain Service", "Usa keywords activas")
  }

  Rel(tramitesController, tramitesService, "Envía comandos CRUD")
  Rel(tramitesService, tramitesRepository, "Lee/escribe datos")
  Rel(tramitesRepository, db, "Persiste", "Prisma")
  Rel(chatService, db, "Lee trámites activos", "Prisma")
  Rel(nlpService, db, "Lee keywords activas", "Prisma")
```

## Domain Model

```plantuml
@startuml
skinparam classAttributeIconSize 0

class AdministradorGAD {
  +nombre: string
}

class Tramite {
  +id: string
  +nombre: string
  +descripcion: string
  +costo: string
  +horario: string
  +tiempoEstimado: string
  +activo: boolean
}

class Requisito {
  +id: string
  +descripcion: string
  +obligatorio: boolean
  +orden: number
}

class Keyword {
  +id: string
  +valor: string
  +peso: number
}

class TramitesService {
  +listar(): Tramite[]
  +crear(dto): Tramite
  +actualizar(id, dto): Tramite
  +eliminar(id): Tramite
}

AdministradorGAD --> TramitesService : administra
TramitesService --> Tramite : crea/actualiza/desactiva
Tramite *-- Requisito
Tramite *-- Keyword
@enduml
```

## 3.4 Especificación de interfaces y APIs

Se documentan las interfaces principales que permiten la comunicación entre frontend y backend para administración de trámites.

| Método | Endpoint | Descripción | Entrada | Salida |
| --- | --- | --- | --- | --- |
| `GET` | `/tramites` | Lista trámites registrados, activos e inactivos, para administración | Ninguna | Lista de trámites con requisitos, palabras clave y estado `activo` |
| `POST` | `/tramites` | Registra un trámite municipal | `nombre`, `descripcion`, `costo`, `horario`, `tiempoEstimado`, `activo`, `requisitos[]`, `keywords[]` | Trámite creado |
| `PUT` | `/tramites/:id` | Actualiza un trámite municipal existente | Datos modificados del trámite, requisitos y palabras clave | Trámite actualizado |
| `DELETE` | `/tramites/:id` | Elimina lógicamente un trámite municipal | ID del trámite | Confirmación y trámite con `activo=false` |

DTO base:

```ts
interface TramiteInput {
  nombre: string;
  descripcion: string;
  costo: string;
  horario: string;
  tiempoEstimado: string;
  activo: boolean;
  requisitos: Array<{ descripcion: string; obligatorio: boolean }>;
  keywords: Array<{ valor: string; peso: number }>;
}
```

Errores esperados:
- `400 Bad Request`: datos obligatorios incompletos o inválidos.
- `404 Not Found`: trámite inexistente en `PUT` o `DELETE`.

Nota de seguridad: estos endpoints no tendrán login en este cambio y deben quedar documentados como API administrativa simulada para práctica local.

## Key Flows

### Crear trámite y consultarlo en chat

```plantuml
@startuml
actor "Administrador GAD" as Admin
participant "Admin UI" as UI
participant "TramitesController" as Controller
participant "TramitesService" as Service
database "SQLite/Prisma" as DB
actor Ciudadano
participant "Chat" as Chat
participant "SimulatedNlpService" as NLP

Admin -> UI: Ingresa datos del trámite
UI -> Controller: POST /tramites
Controller -> Service: crear(dto)
Service -> DB: Guardar trámite, requisitos y keywords
DB --> Service: Trámite creado
Service --> UI: Trámite creado
Ciudadano -> Chat: Consulta por keyword nueva
Chat -> NLP: identificarTramite(texto)
NLP -> DB: Leer trámites activos y keywords
DB --> NLP: Trámite nuevo activo
NLP --> Chat: Trámite identificado
@enduml
```

### Borrado lógico

```plantuml
@startuml
actor "Administrador GAD" as Admin
participant "Admin UI" as UI
participant "TramitesController" as Controller
participant "TramitesService" as Service
database "SQLite/Prisma" as DB

Admin -> UI: Solicita eliminar trámite
UI -> Controller: DELETE /tramites/:id
Controller -> Service: eliminar(id)
Service -> DB: actualizar activo=false
DB --> Service: trámite inactivo
Service --> UI: confirmación
@enduml
```

## Decisions

### ADR-001: API administrativa sin login solo para práctica local
Decisión: implementar endpoints sin autenticación por solicitud explícita del alcance.

Rationale: reduce complejidad y permite demostrar RF09 en práctica local.

Alternativas consideradas: JWT, sesión administrativa, API key. Se posponen porque autenticación real está fuera de alcance.

### ADR-002: Borrado lógico con `activo=false`
Decisión: `DELETE /tramites/:id` no eliminará registros físicos; marcará el trámite como inactivo.

Rationale: conserva requisitos y palabras clave para administración y evita pérdida accidental de datos.

Alternativas consideradas: eliminación física. Se descarta por trazabilidad y seguridad de datos.

### ADR-003: Reemplazo completo de requisitos y keywords en actualización
Decisión: `PUT /tramites/:id` reemplazará los arreglos de requisitos y palabras clave enviados.

Rationale: simplifica UI, validación y pruebas para la práctica.

Alternativas consideradas: endpoints separados para requisitos y keywords. Se descartan por mayor complejidad.

### ADR-004: Reutilizar lectura activa del chat
Decisión: el chat continuará usando repositorios que consultan solo `activo=true`.

Rationale: garantiza que altas/ediciones impacten inmediatamente y que trámites inactivos no participen en NLP.

Alternativas consideradas: caché de trámites. Se descarta para evitar invalidación y mantener simplicidad local.

## Validation and Error Handling

- Validar campos obligatorios en `POST` y `PUT`.
- Rechazar arreglos vacíos de requisitos y keywords.
- Normalizar keywords sin cambiar el texto mostrado al administrador.
- Responder `404` si el trámite no existe.
- Mantener `activo=false` visible en administración, pero excluido del chat ciudadano.

## Migration Plan

1. Reutilizar tablas `Tramite`, `Requisito` y `Keyword` existentes.
2. Crear módulo NestJS `TramitesModule` con controller, service, repository y DTOs.
3. Crear cliente frontend para `/tramites`.
4. Agregar vista administrativa básica en Next.js.
5. Agregar pruebas unitarias, Supertest y RTL.
6. Actualizar documentación técnica y trazabilidad.

Rollback: remover módulo y UI administrativa. No requiere migración destructiva porque se reutiliza el esquema actual.

## Risks / Trade-offs

- [Riesgo] API sin login puede confundirse con funcionalidad productiva segura. → Mitigación: documentar explícitamente que es simulada para práctica local.
- [Riesgo] Reemplazar requisitos/keywords en `PUT` puede borrar datos por error. → Mitigación: UI debe mostrar datos existentes antes de guardar.
- [Riesgo] Nuevas keywords pueden provocar ambigüedad en NLP. → Mitigación: mantener flujo de aclaración existente.
- [Riesgo] Borrado lógico puede dejar datos inactivos visibles en administración. → Mitigación: mostrar claramente estado `activo`.

## Open Questions

- ¿La UI administrativa debe estar en una ruta específica como `/admin/tramites` o integrada en la página principal?
- ¿Se debe permitir reactivar un trámite inactivo desde la UI usando `PUT /tramites/:id` con `activo=true`?
