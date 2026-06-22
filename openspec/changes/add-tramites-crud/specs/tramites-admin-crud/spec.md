## ADDED Requirements

### Requirement: Listado administrativo de tramites municipales
El sistema SHALL permitir que el Administrador GAD consulte la lista de trámites municipales registrados mediante API REST y UI administrativa. Trazabilidad: RF09, RF01, RF02, RNF04, RNF06.

#### Scenario: Listar tramites disponibles
- **WHEN** el Administrador GAD solicita la lista de trámites municipales
- **THEN** el sistema MUST devolver los trámites registrados con nombre, descripción, costo, horario, tiempo estimado, estado activo, requisitos y palabras clave

#### Scenario: Listar tramites despues de borrado logico
- **WHEN** existe un trámite marcado como inactivo por borrado lógico
- **THEN** el sistema MUST permitir identificar su estado activo o inactivo en la administración

### Requirement: Creacion de tramite municipal
El sistema SHALL permitir crear trámites municipales desde una API administrativa simulada sin login y desde una interfaz frontend administrativa. Trazabilidad: RF09, RF02, RF03, RF11, RNF06.

#### Scenario: Crear tramite municipal valido
- **WHEN** el Administrador GAD registra nombre, descripción, requisitos, costo, horario, tiempo estimado, palabras clave y estado activo
- **THEN** el sistema MUST crear el trámite municipal y devolver el registro creado

#### Scenario: Crear tramite con datos incompletos
- **WHEN** el Administrador GAD intenta crear un trámite sin campos obligatorios
- **THEN** el sistema MUST rechazar la operación con un error de validación sin crear el trámite

### Requirement: Actualizacion de tramite municipal
El sistema SHALL permitir actualizar los datos principales, requisitos, palabras clave y estado activo de un trámite municipal existente. Trazabilidad: RF09, RF02, RF03, RF11, RNF06.

#### Scenario: Actualizar tramite existente
- **WHEN** el Administrador GAD modifica los datos de un trámite municipal existente
- **THEN** el sistema MUST persistir los cambios y devolver el trámite actualizado

#### Scenario: Actualizar tramite inexistente
- **WHEN** el Administrador GAD intenta actualizar un trámite que no existe
- **THEN** el sistema MUST responder que el trámite no fue encontrado sin crear un nuevo registro

### Requirement: Borrado logico de tramite municipal
El sistema SHALL eliminar trámites mediante borrado lógico, marcando `activo=false` sin eliminar físicamente el registro ni sus requisitos o palabras clave. Trazabilidad: RF09, RNF05, RNF06.

#### Scenario: Eliminar logicamente tramite existente
- **WHEN** el Administrador GAD solicita eliminar un trámite existente
- **THEN** el sistema MUST marcar el trámite como inactivo y devolver confirmación de la operación

#### Scenario: Eliminar tramite inexistente
- **WHEN** el Administrador GAD solicita eliminar un trámite que no existe
- **THEN** el sistema MUST responder que el trámite no fue encontrado

### Requirement: Impacto inmediato en chat y NLP simulado
El sistema SHALL usar inmediatamente los trámites activos, requisitos y palabras clave creados o actualizados por administración en las consultas del chat y del NLP simulado. Trazabilidad: RF01, RF02, RF03, RF10, RF11, RNF05.

#### Scenario: Consultar tramite creado desde administracion
- **WHEN** el Administrador GAD crea un trámite activo con palabras clave
- **THEN** el Ciudadano MUST poder consultarlo desde el chat usando esas palabras clave

#### Scenario: Tramite inactivo no participa en consultas ciudadanas
- **WHEN** un trámite fue marcado como inactivo por borrado lógico
- **THEN** el chat y el NLP simulado MUST excluirlo de la identificación de trámites disponibles

### Requirement: Interfaz administrativa de tramites
El sistema SHALL incluir una UI administrativa básica para listar, crear, editar y eliminar lógicamente trámites municipales. Trazabilidad: RF09, RNF04, RNF06.

#### Scenario: Administrar tramite desde UI
- **WHEN** el Administrador GAD usa la interfaz administrativa para crear, editar o eliminar lógicamente un trámite
- **THEN** la UI MUST invocar la API correspondiente y mostrar el resultado de la operación

#### Scenario: Error de API en UI administrativa
- **WHEN** la API administrativa responde con error de validación o trámite no encontrado
- **THEN** la UI MUST mostrar un mensaje claro sin perder los datos ingresados por el Administrador GAD

### Requirement: Especificacion de interfaces administrativas
El sistema SHALL documentar e implementar las interfaces REST administrativas para trámites municipales. Trazabilidad: RF09, RNF06.

#### Scenario: Endpoints administrativos disponibles
- **WHEN** se revise la documentación técnica del cambio
- **THEN** el sistema MUST especificar `GET /tramites`, `POST /tramites`, `PUT /tramites/:id` y `DELETE /tramites/:id` con entrada, salida y propósito

### Requirement: Restriccion de seguridad para practica local
El sistema SHALL tratar la API administrativa sin login como una funcionalidad simulada de práctica local, no apta para producción. Trazabilidad: RNF03, RNF05.

#### Scenario: API administrativa sin login documentada como simulada
- **WHEN** se revise la documentación o el diseño del CRUD administrativo
- **THEN** el sistema MUST indicar que la falta de autenticación es una limitación aceptada solo para la práctica local
