## Why

El sistema necesita permitir que el Administrador GAD mantenga la base de conocimiento de trámites municipales sin editar seeds o base de datos manualmente. Esto habilita RF09 y permite que el chat use trámites creados o actualizados mediante una API administrativa simulada.

## What Changes

- Agregar API REST administrativa sin login por el momento para listar, crear, actualizar y eliminar lógicamente trámites municipales.
- Agregar interfaz frontend administrativa para gestionar trámites existentes y nuevos.
- Permitir administrar nombre, descripción, requisitos, costo, horario, tiempo estimado, palabras clave y estado activo.
- Implementar borrado lógico mediante `activo=false` para conservar datos.
- Hacer que los cambios de trámites y palabras clave afecten inmediatamente las consultas del chat/NLP simulado.
- Documentar la especificación de interfaces y APIs para `GET /tramites`, `POST /tramites`, `PUT /tramites/:id` y `DELETE /tramites/:id`.

## Capabilities

### New Capabilities

- `tramites-admin-crud`: administración simulada de trámites municipales por API REST y UI, incluyendo listado, creación, actualización, borrado lógico y actualización de requisitos/palabras clave usadas por el NLP simulado.

### Modified Capabilities

- None.

## Impact

- Actores afectados: Administrador GAD, Asistente Virtual y Ciudadano de forma indirecta.
- Requisitos impactados: RF01, RF02, RF03, RF08, RF09, RF10 y RF11; RF09 pasa a estar dentro del alcance de este cambio.
- RNF impactados: RNF01, RNF03, RNF04, RNF05 y RNF06.
- Sistemas afectados: backend NestJS, Prisma/SQLite, frontend Next.js, Zustand, módulo NLP simulado y pruebas Jest/Supertest/RTL.
- Riesgos: al no tener login, la API administrativa solo será aceptable como práctica local simulada; no debe presentarse como segura para producción.
- Criterios de éxito: endpoints CRUD funcionales, UI administrativa básica, borrado lógico, datos actualizados visibles para el chat, pruebas automatizadas y documentación API coherente.

## Non-goals

- No implementar autenticación/autorización real en este cambio.
- No integrar OpenAI ni modificar el proveedor NLP simulado.
- No implementar auditoría avanzada ni historial de cambios.
- No desplegar la API administrativa en producción.
