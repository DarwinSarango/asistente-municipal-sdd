# Asistente Virtual de Trámites Municipales

Asistente conversacional para que ciudadanos consulten requisitos, costos, horarios y tiempos de trámites municipales mediante lenguaje natural. Incluye un panel administrativo para la gestión de la base de conocimiento.

---

## Stack

| Capa | Tecnología |
|---|---|
| Frontend | Next.js 14, React 18, TypeScript, Zustand |
| Backend | NestJS 10, TypeScript |
| ORM | Prisma 5, SQLite |
| NLP | Motor híbrido: clasificador basado en reglas + Google Gemini AI (opcional) |
| Testing | Jest, Supertest, React Testing Library |
| Documentación API | Swagger (OpenAPI) |
| Monorepo | npm workspaces |

---

## Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                   Frontend (Next.js)                 │
│  ┌──────────────────────────────────────────────┐   │
│  │  / (Chat ciudadano)     /admin/tramites (CRUD)│   │
│  │  ChatAssistant          TramitesAdmin         │   │
│  │  └─ chat-store (Zustand)  └─ tramites-api    │   │
│  └──────────────────────────────────────────────┘   │
└──────────────────────┬──────────────────────────────┘
                       │ HTTP (POST /chat/query)
                       │ HTTP (GET/POST/PUT/DELETE /tramites)
┌──────────────────────▼──────────────────────────────┐
│                   Backend (NestJS)                   │
│                                                      │
│  ┌───────────────┐  ┌─────────────────────────────┐ │
│  │  ChatModule   │  │     TramitesModule           │ │
│  │               │  │  CRUD /tramites              │ │
│  │  MunicipalQueryService    │                     │ │
│  │  ├─ IntentClassifier     │                     │ │
│  │  ├─ INlpService (DIP)    │                     │ │
│  │  │  ├─ GeminiNlpService  │                     │ │
│  │  │  └─ SimulatedNlpService│                    │ │
│  │  ├─ ConversationSession  │                     │ │
│  │  └─ ResponseFactory      │                     │ │
│  └───────┬──────────────────┘                     │ │
│          │ Prisma                                  │ │
│  ┌───────▼────────────────────────────────────────┐ │
│  │              SQLite                             │ │
│  │  Tramite, Requisito, Keyword,                  │ │
│  │  ConversationSession, Party, Accountability    │ │
│  └────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

### Flujo de una consulta

```
Ciudadano → POST /chat/query { sessionId, message }
  → IntentClassifier (reglas locales: saludo, fuera-de-dominio,
    solicitud-definición, consulta-municipal)
  → Si es consulta municipal:
      → SimulatedNlpService / GeminiNlpService (identifica trámite)
      → MunicipalResponseFactory (construye respuesta)
  → ChatResponse { type, message, tramite, options }
```

---

## Funcionalidades

### Chat ciudadano
- Consulta de trámites municipales en lenguaje natural
- Identificación automática del trámite por palabras clave o IA
- Respuesta estructurada con descripción, costo, horario, tiempo estimado y requisitos
- Solicitud de definición breve de un trámite
- Detección de saludos y respuestas de orientación
- Restricción al dominio municipal (consulta de cédula, pasaporte, etc.)
- Manejo de consultas ambiguas con opciones de aclaración
- Escalamiento a atención humana tras 3 intentos fallidos
- Sesiones persistentes con contexto conversacional

### Panel administrativo
- CRUD completo de trámites municipales
- Gestión de requisitos y palabras clave
- Activación/desactivación lógica de trámites
- Los cambios impactan inmediatamente al módulo de chat

---

## Inicio rápido

```bash
# Clonar e instalar dependencias
npm install

# Generar cliente Prisma y sembrar base de datos
npm run db:generate
npm run db:migrate
npm run db:seed

# Iniciar frontend y backend en paralelo
npm run dev
```

- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:3001
- **Documentación API:** http://localhost:3001/docs

### Configuración (opcional: Gemini AI)

```bash
# apps/backend/.env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY="tu-api-key-de-gemini"
```

Sin `GEMINI_API_KEY` el sistema funciona con el motor de NLP simulado basado en palabras clave.

---

## Estructura del proyecto

```
asistente-municipal-sdd/
├── apps/
│   ├── backend/                    # NestJS API
│   │   ├── prisma/
│   │   │   ├── schema.prisma       # Modelo de datos
│   │   │   └── seed.ts             # 10 trámites de ejemplo
│   │   ├── src/
│   │   │   ├── chat/               # Módulo de consultas ciudadanas
│   │   │   │   ├── intent-classifier.ts
│   │   │   │   ├── gemini-nlp.service.ts
│   │   │   │   ├── simulated-nlp.service.ts
│   │   │   │   ├── municipal-query.service.ts
│   │   │   │   ├── municipal-response.factory.ts
│   │   │   │   ├── conversation-session.service.ts
│   │   │   │   └── knowledge-base.repository.ts
│   │   │   ├── tramites/           # Módulo de administración CRUD
│   │   │   ├── app.module.ts
│   │   │   ├── main.ts             # Punto de entrada
│   │   │   └── prisma.service.ts
│   │   └── test/                   # Tests e2e
│   └── frontend/                   # Next.js
│       ├── app/
│       │   ├── page.tsx            # Chat ciudadano
│       │   └── admin/tramites/     # Panel administrativo
│       ├── components/
│       │   ├── chat-assistant.tsx
│       │   └── tramites-admin.tsx
│       └── lib/
│           ├── chat-store.ts       # Estado del chat (Zustand)
│           ├── tramites-api.ts     # Cliente CRUD
│           └── types.ts
├── docs/                           # Documentación académica SDD
├── openspec/                       # Especificaciones SDD
│   └── changes/
│       ├── consultar-requisitos-tramite-municipal/
│       └── add-tramites-crud/
└── package.json                    # Monorepo root
```

---

## API

### `POST /chat/query`
Procesa una consulta ciudadana.

```json
// Request
{ "sessionId": "session-abc", "message": "¿qué necesito para la patente municipal?" }

// Response (answer)
{
  "type": "answer",
  "message": "...",
  "tramite": {
    "id": "patente-municipal",
    "nombre": "Patente municipal",
    "descripcion": "Autorización municipal para ejercer una actividad económica.",
    "costo": "USD 25 referencial",
    "horario": "Lunes a viernes, 08h00 a 17h00",
    "tiempoEstimado": "2 días laborables",
    "requisitos": [
      { "descripcion": "Copia de cédula", "obligatorio": true }
    ]
  },
  "options": [],
  "trace": {}
}
```

Tipos de respuesta: `answer`, `definition`, `clarification`, `out_of_domain`, `not_found`, `greeting`, `escalation`, `fallback`.

### `GET /tramites`
Lista todos los trámites registrados.

### `POST /tramites`
Crea un nuevo trámite con requisitos y palabras clave.

### `PUT /tramites/:id`
Actualiza un trámite existente.

### `DELETE /tramites/:id`
Desactiva un trámite (borrado lógico).

---

## Testing

```bash
# Todos los tests
npm test

# Solo backend (44 tests)
npm run test:backend

# Solo frontend (15 tests)
npm run test:frontend

# Tests e2e del backend
npm run test:backend:e2e
```

---

## Modelo de datos

```
Tramite ──┬── Requisito
          └── Keyword

ConversationSession (contexto por sesión)

Party ── Accountability ── Party  (Fowler)
TipoTramite ── ReglaNegocio  (Knowledge Level)
```

Patrones de Martin Fowler aplicados:
- **Party** — supertipo común para ciudadano/funcionario/administrador
- **Accountability** — relaciones temporales entre entidades
- **Knowledge Level** — separación entre reglas de negocio y datos operativos

---

## Licencia

Proyecto académico — SDD (Specification-Driven Development).
