## ADDED Requirements

### Requirement: Consulta ciudadana de requisitos municipales
El sistema SHALL permitir que un Ciudadano consulte en lenguaje natural los requisitos de los 10 primeros trámites municipales definidos en la base de conocimiento local simulada. Trazabilidad: RF01, RF02, RNF04, RNF06.

#### Scenario: Consulta valida de requisitos de un tramite municipal
- **WHEN** el Ciudadano realiza una consulta en lenguaje natural sobre uno de los 10 trámites municipales disponibles
- **THEN** el sistema MUST responder con el nombre del trámite identificado y sus requisitos oficiales simulados

#### Scenario: Consulta vacia o sin contenido util
- **WHEN** el Ciudadano envía una consulta vacía o sin términos relevantes
- **THEN** el sistema MUST solicitar que reformule la consulta indicando el trámite municipal que desea consultar

### Requirement: Identificacion simulada del tramite
El sistema SHALL identificar el trámite solicitado mediante un módulo NLP simulado basado en palabras clave y reglas simples, sin consumir proveedores externos de IA. Trazabilidad: RF03, RF10, RNF01, RNF05, RNF06.

#### Scenario: Identificacion por palabras clave
- **WHEN** la consulta contiene palabras clave asociadas a un trámite municipal disponible
- **THEN** el sistema MUST seleccionar el trámite con mayor coincidencia según las reglas del módulo NLP simulado

#### Scenario: Fallo controlado del modulo NLP simulado
- **WHEN** el módulo NLP simulado no puede procesar la consulta por un error controlado
- **THEN** el sistema MUST responder con un mensaje genérico controlado sin inventar información del trámite

### Requirement: Respuesta integral del tramite municipal
El sistema SHALL responder con requisitos, costos, horarios, tiempos estimados e información complementaria disponible para el trámite identificado. Trazabilidad: RF02, RF11, RNF04, RNF05.

#### Scenario: Respuesta con informacion completa disponible
- **WHEN** el trámite identificado contiene requisitos, costos, horarios y tiempos estimados en la base de conocimiento local
- **THEN** el sistema MUST presentar todos esos datos de forma clara para el Ciudadano

#### Scenario: Dato complementario no disponible
- **WHEN** el trámite identificado no contiene algún dato complementario como costo, horario o tiempo estimado
- **THEN** el sistema MUST indicar que ese dato no está disponible en la base de conocimiento simulada y MUST evitar inventarlo

### Requirement: Aclaracion de consultas ambiguas
El sistema SHALL solicitar aclaración cuando una consulta pueda corresponder a más de un trámite municipal y SHALL mantener el contexto durante la sesión activa. Trazabilidad: RF04, RF06, RF07, RNF04, RNF05.

#### Scenario: Consulta ambigua con opciones de aclaracion
- **WHEN** la consulta del Ciudadano coincide con más de un trámite municipal disponible
- **THEN** el sistema MUST pedir una aclaración y mostrar opciones probables de trámites relacionados

#### Scenario: Resolucion de ambiguedad con contexto conversacional
- **WHEN** el Ciudadano responde a una solicitud de aclaración seleccionando o describiendo una de las opciones sugeridas
- **THEN** el sistema MUST usar el contexto de la sesión para identificar el trámite y responder con su información municipal disponible

### Requirement: Escalamiento tras intentos fallidos de aclaracion
El sistema SHALL escalar a atención humana cuando no pueda resolver una consulta ambigua después de 3 intentos de aclaración. Trazabilidad: RF05, RF06, RNF04.

#### Scenario: Escalamiento despues de tres intentos fallidos
- **WHEN** el Ciudadano no logra aclarar la consulta luego de 3 intentos consecutivos en la misma sesión
- **THEN** el sistema MUST informar que la consulta será escalada a atención humana y MUST proporcionar una orientación de contacto municipal simulada

#### Scenario: Reinicio de contador al resolver una aclaracion
- **WHEN** el Ciudadano aclara correctamente el trámite antes del tercer intento fallido
- **THEN** el sistema MUST responder la consulta y MUST reiniciar el contador de intentos fallidos para la siguiente interacción

### Requirement: Restriccion al dominio municipal
El sistema SHALL limitar sus respuestas al dominio de trámites municipales y rechazar consultas fuera de ese alcance. Trazabilidad: RF08, RNF05, RNF03.

#### Scenario: Consulta fuera del dominio municipal
- **WHEN** el Ciudadano pregunta sobre un tema que no está relacionado con trámites municipales
- **THEN** el sistema MUST responder que no puede ayudar con eso y MUST evitar ofrecer información ajena al dominio municipal

#### Scenario: Consulta municipal no relacionada con requisitos de tramite
- **WHEN** el Ciudadano realiza una consulta municipal que no corresponde a requisitos, costos, horarios o tiempos estimados de trámites disponibles
- **THEN** el sistema MUST explicar el alcance soportado y MUST invitar al Ciudadano a consultar un trámite municipal disponible

### Requirement: Tramite no encontrado
El sistema SHALL manejar consultas sobre trámites municipales que no estén dentro de los 10 trámites simulados iniciales sin inventar requisitos. Trazabilidad: RF01, RF10, RNF05.

#### Scenario: Tramite municipal no disponible
- **WHEN** el Ciudadano consulta un trámite municipal que no existe en la base de conocimiento local simulada
- **THEN** el sistema MUST indicar que el trámite no está disponible y MUST sugerir consultar uno de los trámites disponibles o contactar atención municipal

### Requirement: Rendimiento y ejecucion local
El sistema SHALL responder las consultas soportadas en menos de 3 segundos durante la ejecución local de la práctica. Trazabilidad: RNF01, RNF02.

#### Scenario: Respuesta dentro del tiempo esperado
- **WHEN** el Ciudadano realiza una consulta soportada durante la ejecución local
- **THEN** el sistema MUST entregar una respuesta en menos de 3 segundos

### Requirement: Proteccion de datos personales
El sistema SHALL minimizar el tratamiento de datos personales y MUST evitar solicitar información personal innecesaria para consultar requisitos de trámites. Trazabilidad: RNF03, RNF05.

#### Scenario: Consulta sin datos personales obligatorios
- **WHEN** el Ciudadano consulta requisitos de un trámite municipal
- **THEN** el sistema MUST responder sin exigir nombres, números de identificación, direcciones u otros datos personales no necesarios para la consulta informativa
