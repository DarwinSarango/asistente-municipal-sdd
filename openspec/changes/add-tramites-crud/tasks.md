## 1. Preparación y modelo de datos

- [x] 1.1 Revisar el modelo Prisma existente para confirmar que `Tramite`, `Requisito` y `Keyword` soportan el CRUD administrativo.
- [x] 1.2 Verificar que la migración SQLite existente incluya `activo` y relaciones necesarias para borrado lógico.
- [x] 1.3 Ajustar seed de trámites simulados solo si el CRUD requiere datos faltantes para administración.
- [x] 1.4 Ejecutar `npm run db:generate` para verificar cliente Prisma actualizado.

## 2. Backend NestJS - API administrativa

- [x] 2.1 Crear `TramitesModule` en backend NestJS.
- [x] 2.2 Crear DTOs para crear y actualizar trámites con validación de campos obligatorios.
- [x] 2.3 Implementar `TramitesRepository` para listar, crear, actualizar y desactivar trámites con Prisma.
- [x] 2.4 Implementar reemplazo completo de requisitos y palabras clave en actualización.
- [x] 2.5 Implementar `TramitesService` con reglas de validación, manejo de no encontrado y borrado lógico.
- [x] 2.6 Implementar `TramitesController` con `GET /tramites`, `POST /tramites`, `PUT /tramites/:id` y `DELETE /tramites/:id`.
- [x] 2.7 Integrar `TramitesModule` en `AppModule`.
- [x] 2.8 Verificar que el chat y `SimulatedNlpService` sigan consultando solo trámites activos.
- [x] 2.9 Documentar en código o documentación que la API administrativa sin login es solo para práctica local.

## 3. Frontend Next.js - UI administrativa

- [x] 3.1 Crear cliente frontend para consumir endpoints `/tramites`.
- [x] 3.2 Crear ruta o sección administrativa para listar trámites con estado activo/inactivo.
- [x] 3.3 Crear formulario para registrar trámite con nombre, descripción, costo, horario, tiempo estimado, activo, requisitos y palabras clave.
- [x] 3.4 Permitir editar un trámite existente cargando sus datos en el formulario.
- [x] 3.5 Permitir eliminación lógica desde la UI mediante `DELETE /tramites/:id`.
- [x] 3.6 Mostrar errores de validación o no encontrado sin perder los datos ingresados.
- [x] 3.7 Verificar que la UI administrativa sea usable en escritorio y móvil.

## 4. Pruebas backend

- [x] 4.1 Agregar pruebas unitarias de `TramitesService` para creación válida.
- [x] 4.2 Agregar pruebas unitarias de `TramitesService` para validación de datos incompletos.
- [x] 4.3 Agregar pruebas unitarias de actualización y reemplazo de requisitos/keywords.
- [x] 4.4 Agregar pruebas unitarias de borrado lógico `activo=false`.
- [x] 4.5 Agregar pruebas unitarias de trámite no encontrado en actualización y eliminación.
- [x] 4.6 Agregar pruebas con Supertest para `GET /tramites`.
- [x] 4.7 Agregar pruebas con Supertest para `POST /tramites`.
- [x] 4.8 Agregar pruebas con Supertest para `PUT /tramites/:id`.
- [x] 4.9 Agregar pruebas con Supertest para `DELETE /tramites/:id`.
- [x] 4.10 Agregar prueba que valide que un trámite inactivo no participa en el NLP simulado.

## 5. Pruebas frontend

- [x] 5.1 Agregar prueba de renderizado de la UI administrativa.
- [x] 5.2 Agregar prueba de listado de trámites activos e inactivos.
- [x] 5.3 Agregar prueba de creación de trámite desde formulario.
- [x] 5.4 Agregar prueba de edición de trámite existente.
- [x] 5.5 Agregar prueba de borrado lógico desde UI.
- [x] 5.6 Agregar prueba de error de validación sin pérdida de datos del formulario.

## 6. Documentación y trazabilidad

- [x] 6.1 Actualizar documentación de APIs con `GET /tramites`, `POST /tramites`, `PUT /tramites/:id` y `DELETE /tramites/:id`.
- [x] 6.2 Actualizar trazabilidad RF/RNF, spec, diseño, tareas, código y pruebas para RF09.
- [x] 6.3 Registrar limitación de seguridad de API administrativa sin login.
- [x] 6.4 Actualizar diagramas UML si la implementación difiere del diseño aprobado.
- [x] 6.5 Documentar conclusiones y lecciones aprendidas del CRUD administrativo.

## 7. Validación final

- [x] 7.1 Ejecutar `npm run db:generate` y registrar resultado.
- [x] 7.2 Ejecutar pruebas unitarias backend y registrar resultado.
- [x] 7.3 Ejecutar pruebas de integración backend con Supertest y registrar resultado.
- [x] 7.4 Ejecutar pruebas frontend con React Testing Library y registrar resultado.
- [x] 7.5 Ejecutar `npm run build` y registrar resultado.
- [x] 7.6 Verificar manualmente que crear o actualizar keywords afecta inmediatamente al chat.
- [x] 7.7 Verificar manualmente que un trámite desactivado no aparece como disponible para el chat.
- [x] 7.8 Verificar que el cambio no introduce OpenAI ni autenticación falsa no documentada.
