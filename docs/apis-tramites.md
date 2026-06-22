# Especificación de Interfaces y APIs

La documentación interactiva Swagger/OpenAPI está disponible cuando el backend está ejecutándose en:

`http://localhost:3001/docs`

Si se define otro `PORT`, la ruta mantiene `/docs` en ese puerto.

## Chat Ciudadano

| Método | Endpoint | Descripción | Entrada | Salida |
| --- | --- | --- | --- | --- |
| `POST` | `/chat/query` | Procesa una consulta ciudadana | `sessionId`, `message` | Respuesta del asistente con `type`, `message`, `tramite`, `options`, `trace` |

## Administración de Trámites

API administrativa simulada para práctica local. No tiene autenticación ni autorización real y no debe usarse en producción.

| Método | Endpoint | Descripción | Entrada | Salida |
| --- | --- | --- | --- | --- |
| `GET` | `/tramites` | Lista trámites registrados, activos e inactivos | Ninguna | Lista de trámites con requisitos, palabras clave y estado `activo` |
| `POST` | `/tramites` | Registra un trámite municipal | `nombre`, `descripcion`, `costo`, `horario`, `tiempoEstimado`, `activo`, `requisitos[]`, `keywords[]` | Trámite creado |
| `PUT` | `/tramites/:id` | Actualiza un trámite existente | Datos modificados del trámite, requisitos y palabras clave | Trámite actualizado |
| `DELETE` | `/tramites/:id` | Elimina lógicamente un trámite | ID del trámite | Trámite con `activo=false` |

## DTO Administrativo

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

## Errores

- `400 Bad Request`: campos obligatorios incompletos o arreglos vacíos de requisitos/keywords.
- `404 Not Found`: trámite inexistente en actualización o eliminación.

## Impacto en NLP

Los trámites activos y sus palabras clave son leídos por el módulo NLP simulado. Un trámite creado o actualizado con `activo=true` queda disponible para consultas del chat; un trámite con `activo=false` queda excluido.
