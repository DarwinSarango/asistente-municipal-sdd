---
source_pdf: "ES-2_Sarango_Darwin.pdf"
source_sha256: "27162eb0bad39af9ee4918488846a4263c006ddd20339978ca732129448c3092"
source_bytes: 1037767
pages: 23
figures_total: 23
raster_images_total: 35
tables_total: 20
scanned_pages: 0
generated_with: "pymupdf4llm 1.28.0, pymupdf 1.28.0"
default_render_dpi: 150
render_command: "python \"C:/Users/Usuario iTC/Desktop/asistente-municipal-sdd/.agents/skills/read-pdfs/scripts/render_page.py\" \"C:/Users/Usuario iTC/Desktop/asistente-municipal-sdd/docs/ES-2_Sarango_Darwin\" <page>"
---
# ES-2_Sarango_Darwin.pdf — Markdown extract

## What this file is (Markdown vs. the original PDF)

- **Text, headings, lists, and tables** from all 23 page(s) are captured as Markdown below — read these directly.
- **Images, figures, charts, diagrams, and photos are NOT embedded.** Each is replaced, at its position in the text, by a placeholder token such as `[[fig:p4:1]]` that carries its page number.
- The original is preserved alongside this file as `ES-2_Sarango_Darwin.pdf` (SHA-256 `27162eb0bad39af9…`).

## How to view a visual

When a question needs the actual pixels of a figure (not just its caption), find its `[[fig:p<page>:…]]` placeholder, note the page number, then render that one page and read the resulting PNG:

```bash
python "C:/Users/Usuario iTC/Desktop/asistente-municipal-sdd/.agents/skills/read-pdfs/scripts/render_page.py" "C:/Users/Usuario iTC/Desktop/asistente-municipal-sdd/docs/ES-2_Sarango_Darwin" <page>
```

Rendering one page costs far fewer tokens than ingesting the whole PDF, so render only the pages you actually need to see.

## Figure & image index

| Placeholder | Page | Caption / note |
| --- | --- | --- |
| `[[fig:p1:1]]` | 1 | image, no caption |
| `[[fig:p2:1]]` | 2 | image, no caption |
| `[[fig:p3:1]]` | 3 | image, no caption |
| `[[fig:p4:1]]` | 4 | image, no caption |
| `[[fig:p5:1]]` | 5 | image, no caption |
| `[[fig:p6:1]]` | 6 | image, no caption |
| `[[fig:p7:1]]` | 7 | image, no caption |
| `[[fig:p8:1]]` | 8 | image, no caption |
| `[[fig:p9:1]]` | 9 | image, no caption |
| `[[fig:p10:1]]` | 10 | image, no caption |
| `[[fig:p11:1]]` | 11 | image, no caption |
| `[[fig:p12:1]]` | 12 | image, no caption |
| `[[fig:p13:1]]` | 13 | image, no caption |
| `[[fig:p14:1]]` | 14 | image, no caption |
| `[[fig:p15:1]]` | 15 | image, no caption |
| `[[fig:p16:1]]` | 16 | image, no caption |
| `[[fig:p17:1]]` | 17 | image, no caption |
| `[[fig:p18:1]]` | 18 | image, no caption |
| `[[fig:p19:1]]` | 19 | image, no caption |
| `[[fig:p20:1]]` | 20 | image, no caption |
| `[[fig:p21:1]]` | 21 | image, no caption |
| `[[fig:p22:1]]` | 22 | image, no caption |
| `[[fig:p23:1]]` | 23 | image, no caption |

## Caveats

- Scanned / image-only pages have little or no text here — render them to read.
- Vector charts may have no extractable text; the caption is captured but the chart itself needs a render.
- Complex multi-column or heavily designed layouts may reflow; render the page to confirm exact layout.

---
<!-- ===== PAGE 1 of 23 ===== -->

## Page 1

⚠ [[fig:p1:1]] — image(s) on this page without a caption; render page 1 to view.

**FEIRNNR - Carrera de Computación**

# **Universidad Nacional de Loja**

FACULTAD DE LA ENERGÍA, LAS INDUSTRIAS Y LOS RECURSOS NATURALES NO RENOVABLES

Carrera de Ingeniería en Sistemas/Computación

**Arquitectura de un Asistente Virtual Basado en NLP para la Consulta Automatizada de Requisitos de Trámites Municipales**

**Asignatura:**

Software Engineering Models

## **DOCENTE:**

Ing. Wilman Patricio Chamba Zaragocín

**ESTUDIANTE:**

Darwin Andrés Sarango Soto

**CICLO:** Séptimo “A”

**FECHA:** 19/06/2026

<!-- ===== PAGE 2 of 23 ===== -->

## Page 2

⚠ [[fig:p2:1]] — image(s) on this page without a caption; render page 2 to view.

**FEIRNNR - Carrera de Computación**

## **1. INTRODUCCIÓN**

La transformación digital en las instituciones públicas se ha convertido en una necesidad para mejorar la calidad de atención a los ciudadanos y optimizar los procesos administrativos. En este contexto, el Gobierno Autónomo Descentralizado (GAD) Municipal de Loja enfrenta dificultades relacionadas con la consulta y acceso a información sobre trámites municipales, lo que genera retrasos, visitas innecesarias y altos niveles de insatisfacción ciudadana.

El presente documento desarrolla el modelado técnico de una propuesta de software basada en un asistente virtual inteligente con capacidades de Procesamiento de Lenguaje Natural (NLP), orientado a automatizar la consulta de requisitos de trámites municipales. La propuesta incluye la especificación de requisitos, diagramas UML, arquitectura tentativa y modelado de procesos de negocio mediante BPMN 2.0.

El objetivo principal es demostrar la viabilidad técnica y conceptual de la solución mediante modelos formales que permitan representar adecuadamente el funcionamiento del sistema y su alineación con las necesidades del entorno municipal.

## **2. FORMULACIÓN DEL PROBLEMA**

## **2.1 Contexto**

El Gobierno Autónomo Descentralizado (GAD) Municipal de Loja, en el marco de la Ordenanza para la Transformación Digital, busca modernizar los procesos de atención ciudadana mediante soluciones tecnológicas que faciliten el acceso a información y reduzcan los tiempos de atención [6].

Actualmente, muchos ciudadanos requieren acudir presencialmente a las oficinas municipales para conocer los requisitos de trámites relacionados con permisos, certificados y pagos municipales, generando congestión en las instalaciones y sobrecarga operativa para el personal de atención.

## **2.2 Problemática**

Los ciudadanos frecuentemente desconocen los requisitos específicos de los trámites municipales, lo que provoca largas filas, visitas y retrasos en la atención. Además, la información disponible en medios digitales no siempre es clara, accesible o actualizada, obligando a los usuarios a revisar documentos extensos o realizar consultas presenciales.

Según datos de satisfacción ciudadana del Municipio de Loja (2023), un porcentaje de usuarios se mostró satisfecho con los tiempos de atención y la interacción con el personal municipal [6].

Esta problemática afecta principalmente a ciudadanos con escasas competencias digitales o residentes de sectores alejados, limitando el acceso eficiente a los servicios públicos.

<!-- ===== PAGE 3 of 23 ===== -->

## Page 3

⚠ [[fig:p3:1]] — image(s) on this page without a caption; render page 3 to view.

**FEIRNNR - Carrera de Computación**

## **3. Documento Técnico MDA/MDD Completo**

El documento técnico MDA/MDD constituye la evidencia principal de la evaluación sumativa, ya que integra los modelos desarrollados en prácticas anteriores y los transforma progresivamente hasta obtener un Producto Mínimo Viable funcional. Para el presente trabajo se toma como base el proyecto “Arquitectura de un Asistente Virtual Basado en NLP para la Consulta Automatizada de Requisitos de Trámites Municipales”, cuyo propósito es facilitar a los ciudadanos la consulta de información oficial sobre trámites municipales mediante lenguaje natural.

El desarrollo del documento seguirá el ciclo CIM → PIM → PSM → IM, relacionando los modelos independientes del negocio con los modelos técnicos y finalmente con la implementación del MVP. Además, se integrará el enfoque Spec-Driven Development (SDD) mediante el uso de OpenCode y OpenSpec, con el fin de mantener trazabilidad entre requisitos, especificaciones, diseño, tareas, código y pruebas.

## **Sección 1: Modelo CIM**

## **3.1 Computational Independent Model**

El modelo CIM representa el sistema desde una perspectiva independiente de la tecnología. En esta sección se describe el problema del negocio, los actores involucrados, los requisitos actualizados y el proceso principal que será automatizado por el asistente virtual.

## **3.1.1 Especificación de requisitos actualizada**

El sistema está orientado a resolver la dificultad que tienen los ciudadanos para conocer los requisitos de trámites municipales, situación que genera visitas innecesarias, tiempos de espera y sobrecarga en la atención presencial. Por ello, el MVP permitirá consultar información de trámites municipales mediante lenguaje natural, mostrando requisitos oficiales desde una base de conocimiento simulada.

## **Requisitos Funcionales**

|Número de requisito|RF01|
|---|---|
|Nombre de requisito|Consulta de trámites municipales|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe permitir a los ciudadanos consultar información sobre trámites<br>municipales mediante lenguaje natural.|
|Prioridad del requisito|Alta|

<!-- ===== PAGE 4 of 23 ===== -->

## Page 4

⚠ [[fig:p4:1]] — image(s) on this page without a caption; render page 4 to view.

**FEIRNNR - Carrera de Computación**

|Número de requisito|RF02|
|---|---|
|Nombre de requisito|Visualización de requisitos oficiales|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe mostrar únicamente requisitos oficiales y actualizados para cada<br>trámite municipal.|
|Prioridad del requisito|Alta|
|Número de requisito|RF03|
|Nombre de requisito|Identificación automática del trámite|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe identificar automáticamente el trámite solicitado a partir de la<br>consulta realizada por el ciudadano.|
|Prioridad del requisito|Alta|
|Número de requisito|RF04|
|Nombre de requisito|Solicitud de aclaraciones|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe solicitar información adicional cuando la consulta del usuario sea<br>ambigua o incompleta.|
|Prioridad del requisito|Media|
|Número de requisito|RF05|
|Nombre de requisito|Escalamiento a atención humana|
|Tipo|Funcional|

<!-- ===== PAGE 5 of 23 ===== -->

## Page 5

⚠ [[fig:p5:1]] — image(s) on this page without a caption; render page 5 to view.

**FEIRNNR - Carrera de Computación**

|Descripción del<br>requerimiento|El sistema debe derivar consultas complejas o no resueltas al personal de atención<br>ciudadana.|
|---|---|
|Prioridad del requisito|Alta|
|Número de requisito|RF06|
|Nombre de requisito|Consulta de costos y horarios|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe proporcionar información sobre costos, horarios y tiempos<br>estimados de los trámites municipales.|
|Prioridad del requisito|Alta|
|Número de requisito|RF07|
|Nombre de requisito|Gestión contextual de conversación|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe mantener el contexto conversacional durante la sesión activa del<br>usuario.|
|Prioridad del requisito|Alta|
|Número de requisito|RF08|
|Nombre de requisito|Sugerencia de trámites relacionados|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe sugerir trámites relacionados según la consulta realizada por el<br>ciudadano.|
|Prioridad del requisito|Alta|

<!-- ===== PAGE 6 of 23 ===== -->

## Page 6

⚠ [[fig:p6:1]] — image(s) on this page without a caption; render page 6 to view.

**FEIRNNR - Carrera de Computación**

|Número de requisito|RF09|
|---|---|
|Nombre de requisito|Restricción al dominio municipal|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe responder únicamente consultas relacionadas con trámites y<br>servicios municipales.|
|Prioridad del requisito|Alta|
|Número de requisito|RF10|
|Nombre de requisito|Actualización de base de conocimiento|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El administrador debe poder actualizar la información oficial de los trámites<br>municipales.|
|Prioridad del requisito|Alta|
|Número de requisito|RF11|
|Nombre de requisito|Manejo de fallos NLP|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe entregar respuestas genéricas controladas cuando el servicio NLP<br>falle.|
|Prioridad del requisito|Alta|

## **Requisitos No Funcionales**

|Número de requisito|RNF01|
|---|---|
|Nombre de requisito|Tiempo de respuesta|

<!-- ===== PAGE 7 of 23 ===== -->

## Page 7

⚠ [[fig:p7:1]] — image(s) on this page without a caption; render page 7 to view.

**FEIRNNR - Carrera de Computación**

|Tipo|No Funcional|
|---|---|
|Descripción del<br>requerimiento|El sistema debe responder las consultas en un tiempo menor a 3 segundos.|
|Prioridad del requisito|Alta|

|Número de requisito|RNF02|
|---|---|
|Nombre de requisito|Disponibilidad del sistema|
|Tipo|No Funcional|
|Descripción del<br>requerimiento|El sistema debe encontrarse disponible las 24 horas del día.|
|Prioridad del requisito|Alta|

|Número de requisito|RNF03|
|---|---|
|Nombre de requisito|Seguridad de la información|
|Tipo|No Funcional|
|Descripción del<br>requerimiento|El sistema debe proteger los datos personales proporcionados por los usuarios<br>conforme a la LOPDP.|
|Prioridad del requisito|Alta|
|Número de requisito|RNF04|
|Nombre de requisito|Usabilidad del sistema|
|Tipo|No Funcional|
|Descripción del<br>requerimiento|La interfaz del sistema debe ser intuitiva, sencilla y fácil de utilizar para cualquier<br>ciudadano.|
|Prioridad del requisito|Alta|

<!-- ===== PAGE 8 of 23 ===== -->

## Page 8

⚠ [[fig:p8:1]] — image(s) on this page without a caption; render page 8 to view.

**FEIRNNR - Carrera de Computación**

|Número de requisito|RNF05|
|---|---|
|Nombre de requisito|Precisión de respuestas|
|Tipo|No Funcional|
|Descripción del<br>requerimiento|El sistema debe minimizar respuestas inventadas y priorizar información oficial<br>municipal.|
|Prioridad del requisito|Alta|
|Número de requisito|RNF06|
|Nombre de requisito|Mantenibilidad|
|Tipo|No Funcional|
|Descripción del<br>requerimiento|El sistema debe facilitar futuras modificaciones y mantenimiento mediante<br>arquitectura modular.|
|Prioridad del requisito|Alta|

## **3.1.2 Diagrama de proceso de negocio BPMN 2.0**

El proceso de negocio principal corresponde a la consulta ciudadana de requisitos de trámites municipales. El flujo inicia cuando el ciudadano ingresa una consulta en lenguaje natural. Luego, el asistente virtual analiza el mensaje, identifica si corresponde a un trámite municipal y consulta la base de conocimiento. Si el trámite existe, el sistema muestra los requisitos correspondientes. Si la consulta es ambigua, solicita aclaración. Si no pertenece al dominio municipal, muestra una respuesta controlada. Si no puede resolverse, se deriva a atención humana.

<!-- ===== PAGE 9 of 23 ===== -->

## Page 9

⚠ [[fig:p9:1]] — image(s) on this page without a caption; render page 9 to view.

**FEIRNNR - Carrera de Computación**

_Figura 1. Diagrama BPMN del proceso de consulta de trámites municipales._

## **3.1.3 Diagrama de casos de uso revisado**

El diagrama de casos de uso representa la interacción entre los actores y las funcionalidades principales del sistema. Los actores considerados son: Ciudadano, Administrador GAD, Funcionario Municipal y Asistente Virtual. Entre los casos de uso principales se encuentran: consultar trámite municipal, visualizar requisitos, solicitar aclaración, sugerir trámites relacionados, escalar consulta, actualizar base de conocimiento y restringir consultas fuera del dominio municipal.

_Figura 2. Diagrama de casos de uso revisado del asistente virtual._

<!-- ===== PAGE 10 of 23 ===== -->

## Page 10

⚠ [[fig:p10:1]] — image(s) on this page without a caption; render page 10 to view.

**FEIRNNR - Carrera de Computación**

## **3.1.4 Validación con stakeholders hipotéticos**

La validación del modelo CIM se realiza considerando stakeholders hipotéticos del proyecto. La ciudadanía requiere obtener información clara y rápida; el GAD Municipal busca reducir la carga operativa y mejorar la atención; las áreas responsables de trámites necesitan mantener actualizada la información; y los funcionarios municipales deben atender consultas derivadas cuando el asistente no pueda resolverlas automáticamente.

**Tabla 1. Validación hipotética con stakeholders.**

|**Stakeholder**|**Necesidad**<br>**identificada**|**Validación realizada**|**Observación**|
|---|---|---|---|
|Ciudadanía|Obtener<br>requisitos<br>claros yrápidos|Revisión de consultas<br>frecuentes|El asistente debe responder<br>con lenguaje sencillo|
|GAD Municipal|Reducir<br>carga<br>operativa|Análisis del proceso de<br>atención|El MVP puede disminuir<br>consultasrepetitivas|
|Áreas responsables<br>de trámites|Mantener información<br>actualizada|Validación de base de<br>conocimiento|Se<br>requiere<br>panel<br>o<br>mecanismo de actualización|
|Funcionario<br>municipal|Recibir<br>consultas<br>complejas|Revisión de flujo de<br>escalamiento|El sistema debe derivar casos<br>no resueltos|

## **Sección 2: Modelo PIM**

## **3.2 Platform Independent Model**

El modelo PIM describe la lógica del sistema sin depender todavía de una tecnología específica. En esta sección se presentan las clases del dominio, los modelos de comportamiento, los casos de uso principales y las reglas de negocio.

## **3.2.1 Diagrama de clases del dominio completo**

El modelo de dominio identifica las entidades principales que participan en el funcionamiento del asistente virtual. Las clases principales son: Ciudadano, Consulta, Trámite, Requisito, BaseDeConocimiento, AsistenteVirtual, FuncionarioMunicipal y Respuesta. Estas clases permiten representar la consulta realizada por el ciudadano, el análisis del mensaje, la búsqueda del trámite y la entrega de una respuesta.

<!-- ===== PAGE 11 of 23 ===== -->

## Page 11

⚠ [[fig:p11:1]] — image(s) on this page without a caption; render page 11 to view.

**FEIRNNR - Carrera de Computación**

_Figura 3. Diagrama de clases del dominio del asistente virtual._

## **3.2.2 Modelos de comportamiento**

Se incluyen dos modelos de comportamiento para representar los principales flujos del sistema. El primer diagrama corresponde a la consulta exitosa de un trámite municipal, donde el ciudadano escribe una consulta, el sistema identifica el trámite, busca los requisitos y devuelve una respuesta. El segundo diagrama representa una consulta ambigua o fuera del dominio, donde el sistema solicita aclaración o muestra una respuesta controlada.

<!-- ===== PAGE 12 of 23 ===== -->

## Page 12

⚠ [[fig:p12:1]] — image(s) on this page without a caption; render page 12 to view.

**FEIRNNR - Carrera de Computación**

_Figura 4. Diagrama de secuencia: consulta exitosa de trámite municipal._

_Figura 5. Diagrama de secuencia: consulta ambigua y escalamiento_

## **3.2.3 Especificación detallada de dos casos de uso clave**

Para el MVP se seleccionan dos casos de uso principales. El primero es Consultar requisitos de trámite municipal, ya que representa la funcionalidad central del asistente virtual. El segundo es Gestionar base de conocimiento, porque permite mantener la información de los trámites municipales disponibles.

## **Caso de uso 1: Consultar requisitos de trámite municipal**

|**Elemento**|**Descripción **|
|---|---|
|Actor principal|Ciudadano|
|Objetivo|Consultar los requisitos de un trámite municipal mediante lenguaje natural|
|Precondición|El sistema debe estar disponible y contar con una base de conocimiento cargada|

<!-- ===== PAGE 13 of 23 ===== -->

## Page 13

⚠ [[fig:p13:1]] — image(s) on this page without a caption; render page 13 to view.

**FEIRNNR - Carrera de Computación**

|Flujo principal|El ciudadano escribe una consulta, el sistema identifica el trámite, busca los requisitos<br>y muestra la respuesta|
|---|---|
|Flujo<br>alternativo|Si la consulta es ambigua, el sistema solicita aclaración|
|Postcondición|El ciudadano obtiene una respuesta relacionada con el trámite consultado|

**Caso de uso 2: Gestionar base de conocimiento**

|**Elemento**|**Descripción**|
|---|---|
|Actorprincipal|AdministradorGAD|
|Objetivo|Registrar, actualizar o eliminar trámites municipales de la base de conocimiento|
|Precondición|El administrador debe tener acceso al módulo de gestión|
|Flujo principal|El administrador accede al panel, registra o modifica un trámite y guarda los cambios|
|Flujo alternativo|Si los datos están incompletos, elsistemamuestra una validación|
|Postcondición|La información del trámite queda actualizada en la base de conocimiento|

## **3.2.4 Reglas de negocio formalizadas**

Las reglas de negocio definen el comportamiento esperado del asistente virtual. Estas reglas permiten controlar las respuestas del sistema y evitar que se entreguen datos incorrectos o fuera del dominio municipal.

|**Código**|**Regla de negocio**|
|---|---|
|RN01|El sistema solo debe responder consultas relacionadas con trámites municipales|
|RN02|Si el usuario escribe un saludo, el sistema debe responder cordialmente y orientar hacia<br>trámites municipales|
|RN03|Si la consulta es ambigua, el sistema debe solicitar aclaración|
|RN04|Sieltrámite existe en la base de conocimiento, elsistema debemostrarsusrequisitos|
|RN05|Si el trámite municipal no está disponible, el sistema debe informar al usuario y mostrar<br>trámites disponibles|
|RN06|Si la consulta no pertenece al dominio municipal, el sistema debe responder con un mensaje<br>controlado|
|RN07|Si el sistema no puede resolver la consulta, debe permitir escalamiento a atención humana|

## **Sección 3: Modelo PSM**

## **3.3 Platform Specific Model**

El modelo PSM transforma el diseño independiente de plataforma hacia una arquitectura específica. Para el MVP se considera una aplicación web desarrollada con Next.js en el frontend, NestJS en el backend, SQLite como base de datos local, Prisma como ORM y un módulo NLP simulado basado en palabras clave.

## **3.3.1 Diagrama de clases con anotaciones tecnológicas**

En esta sección se presenta la adaptación del modelo de dominio a elementos propios de la tecnología seleccionada. Por ejemplo, la clase Trámite puede transformarse en una entidad o modelo gestionado por Prisma; la clase Consulta puede representarse mediante un DTO; y la lógica del asistente puede ubicarse en servicios de NestJS como ChatService, NlpService o TramiteService.

<!-- ===== PAGE 14 of 23 ===== -->

## Page 14

⚠ [[fig:p14:1]] — image(s) on this page without a caption; render page 14 to view.

**FEIRNNR - Carrera de Computación**

_Figura 6. Diagrama de clases tecnológico con anotaciones NestJS, Prisma y TypeScript._

## **3.3.2 Diagrama de componentes específicos de plataforma**

El diagrama de componentes muestra cómo se organiza el MVP en módulos técnicos. El frontend contiene el componente de chat y la interfaz de consulta. El backend expone una API REST que recibe la consulta, invoca el módulo NLP simulado y consulta la base de conocimiento. La persistencia se maneja mediante SQLite y Prisma.

<!-- ===== PAGE 15 of 23 ===== -->

## Page 15

⚠ [[fig:p15:1]] — image(s) on this page without a caption; render page 15 to view.

**FEIRNNR - Carrera de Computación**

_Figura 7. Diagrama de componentes del MVP._

Componentes principales:

|**Componente**|**Tecnología**|**Responsabilidad**|
|---|---|---|
|Interfaz Web|Next.js|Permitir al ciudadano escribir consultas|
|Componente Chat|React/TypeScript|Mostrar mensajes del usuario y del asistente|
|API REST|NestJS|Recibirconsultas y devolver respuestas|
|Módulo NLP simulado|TypeScript|Clasificar intención e identificar trámites|
|Base de conocimiento|SQLite/Prisma|Almacenar trámites y requisitos|
|Módulo de administración|Next.js/NestJS|Gestionar trámites simulados|

<!-- ===== PAGE 16 of 23 ===== -->

## Page 16

⚠ [[fig:p16:1]] — image(s) on this page without a caption; render page 16 to view.

**FEIRNNR - Carrera de Computación**

## **3.3.3 Diagrama de despliegue técnico**

El diagrama de despliegue representa el entorno donde se ejecuta el MVP. Para la práctica, la aplicación se ejecuta de manera local. El navegador accede al frontend en Next.js, el frontend se comunica con el backend NestJS mediante HTTP local, y el backend accede a la base de datos SQLite mediante Prisma.

_Figura 8. Diagrama de despliegue técnico del MVP._

## **3.3.4 Especificación de interfaces y APIs**

Se documentan las interfaces principales que permiten la comunicación entre frontend y backend.

|**Método**|**Endpoint**|**Descripción**|**Entrada**|**Salida**|
|---|---|---|---|---|
|POST|/chat|Procesa<br>una<br>consulta<br>ciudadana|Mensaje<br>del<br>usuario|Respuesta<br>del<br>asistente|
|GET|/tramites|Lista trámites disponibles|Ninguna|Lista de trámites|
|POST|/tramites|Registra un trámite|Datos del trámite|Trámite creado|

<!-- ===== PAGE 17 of 23 ===== -->

## Page 17

⚠ [[fig:p17:1]] — image(s) on this page without a caption; render page 17 to view.

**FEIRNNR - Carrera de Computación**

|PUT|/tramites/:id|Actualiza un trámite|Datos modificados|Trámite actualizado|
|---|---|---|---|---|
|DELETE|/tramites/:id|Elimina un trámite|ID del trámite|Confirmación|

_Figura 9. Evidencia de prueba de endpoints_

**Sección 4: Modelo IM**

## **3.4 Implementation Model**

El modelo IM representa la implementación final del MVP. En esta sección se evidencia el código generado o asistido por IA, la estructura del proyecto, la configuración, las pruebas y la ejecución de las funcionalidades.

## **3.4.1 Código generado automáticamente**

Durante la implementación se utilizó OpenCode con apoyo de OpenSpec para generar artefactos técnicos y código a partir de las especificaciones. El flujo SDD permitió crear o guiar documentos como proposal.md, spec.md, design.md y tasks.md, además de código relacionado con la interfaz del chat, servicios de backend, módulo NLP simulado y pruebas.

<!-- ===== PAGE 18 of 23 ===== -->

## Page 18

⚠ [[fig:p18:1]] — image(s) on this page without a caption; render page 18 to view.

**FEIRNNR - Carrera de Computación**

_Figura 10. Evidencia de generación de código asistida por IA en OpenCode._

## **3.4.2 Código implementado manualmente**

Además del código generado con asistencia de IA, se realizaron ajustes manuales para adaptar la solución al dominio municipal. Entre estos ajustes se consideran la validación de saludos, clasificación de consultas fuera del dominio, manejo de trámites no disponibles, respuestas controladas y corrección visual del chat para evitar que el área de escritura crezca indefinidamente.

_Figura 11. Código del módulo NLP simulado y validaciones del chat._

<!-- ===== PAGE 19 of 23 ===== -->

## Page 19

⚠ [[fig:p19:1]] — image(s) on this page without a caption; render page 19 to view.

**FEIRNNR - Carrera de Computación**

## **3.4.3 Estructura de proyectos y configuración**

El MVP se organiza en dos partes principales: frontend y backend. El frontend contiene la interfaz web del asistente virtual, mientras que el backend contiene la lógica de negocio, los servicios de consulta, el módulo NLP simulado y el acceso a la base de conocimiento. También se incluyen archivos de configuración de OpenSpec y OpenCode.

_Figura 12. Estructura del proyecto en Visual Studio Code._

## **3.4.4 Pruebas unitarias básicas**

Luego de implementar la funcionalidad, se generaron y ejecutaron pruebas básicas para validar el comportamiento esperado. Las pruebas se relacionaron con los escenarios Gherkin definidos previamente, verificando que el sistema responda correctamente ante una consulta válida, una consulta ambigua, una consulta fuera del dominio municipal, un trámite no encontrado y un fallo controlado.

Este paso permitió comprobar que el código generado no solo compila o se ejecuta, sino que también responde a las especificaciones definidas en la etapa inicial.

_Figura 13. Ejecución de pruebas unitarias en terminal._

<!-- ===== PAGE 20 of 23 ===== -->

## Page 20

⚠ [[fig:p20:1]] — image(s) on this page without a caption; render page 20 to view.

**FEIRNNR - Carrera de Computación**

## **3.5 Matriz de trazabilidad modelos → código**

La matriz de trazabilidad permite comprobar que los requisitos definidos en el nivel CIM tienen correspondencia con los modelos PIM, los componentes PSM y el código implementado en el nivel IM. Esta matriz demuestra que el desarrollo siguió una transformación progresiva y coherente.

**Tabla 5. Matriz de trazabilidad CIM → PIM → PSM → IM.**

|**Requisito**|**CIM**|**PIM**|**PSM**|**IM**|**Estado**|
|---|---|---|---|---|---|
|RF01<br>Consulta<br>de<br>trámites<br>municipales|Requisito<br>funcional|Caso<br>de<br>uso<br>y<br>secuencia|Endpoint<br>`/chat`|Servicio<br>de<br>chat<br>implementado|Cumple|
|RF03<br>Identificación<br>automática<br>del trámite|Requisito<br>funcional|Regla de negocio|Módulo<br>NLP<br>simulado|Clasificación<br>por<br>palabras<br>clave|Cumple|
|RF04<br>Solicitud<br>de<br>aclaraciones|Flujo<br>alternativo|Diagrama<br>de<br>secuencia|Lógica de<br>validación|Respuesta de<br>aclaración|Cumple|
|RF09<br>Restricción al<br>dominio<br>municipal|Regla<br>de<br>negocio|Validación<br>de<br>dominio|Servicio<br>NLP|Respuesta<br>controlada|Cumple|
|RF10<br>Actualización<br>de base de<br>conocimiento|Caso<br>de<br>administración|Clase<br>BaseDeConocimiento|CRUD de<br>trámites|Endpoint<br>de<br>gestión|Parcial/Cumple|

## **3.6 Análisis de coherencia entre niveles**

El análisis de coherencia demuestra que los modelos desarrollados en las prácticas anteriores fueron utilizados como base para la implementación del MVP. El problema identificado en el CIM se refleja en los casos de uso y reglas de negocio del PIM; estos elementos se transforman en componentes técnicos dentro del PSM; y finalmente se implementan como código, servicios, endpoints y pruebas en el IM.

Se evidenció que el enfoque MDA/MDD permitió mantener una relación clara entre el problema del negocio y la solución implementada. Asimismo, el uso de SDD ayudó a controlar el proceso de desarrollo, evitando generar código sin antes contar con especificaciones, diseño y tareas definidas.

**Tabla 6. Análisis de coherencia entre especificación, diseño, código y pruebas.**

|**Elemento**<br>**del sistema**|**CIM**|**PIM**|**PSM**|**IM**|**Coherenci**<br>**a**|
|---|---|---|---|---|---|
|Consulta de<br>trámites<br>municipales|Necesidad de<br>que<br>el<br>ciudadano|Caso<br>de<br>uso<br>“Consultar requisitos<br>de trámite”|ChatController<br>y<br>ChatService|Endpoint<br>y<br>lógica<br>de<br>consulta<br>implementada|Cumple|

<!-- ===== PAGE 21 of 23 ===== -->

## Page 21

⚠ [[fig:p21:1]] — image(s) on this page without a caption; render page 21 to view.

**FEIRNNR - Carrera de Computación**

||consulte<br>requisitos|||||
|---|---|---|---|---|---|
|Identificació<br>n del trámite|El<br>sistema<br>debe<br>reconocer el<br>trámite<br>solicitado|Clase<br>Consulta<br>y<br>regla<br>de<br>identificación|NlpSimuladoServic<br>e|Clasificación<br>mediante<br>palabras clave|Cumple|
|Visualizació<br>n<br>de<br>requisitos|El ciudadano<br>requiere<br>información<br>clara y oficial|Clase<br>Tramite<br>relacionada<br>con<br>Requisito|TramiteEntity<br>y<br>RequisitoEntity|Consulta<br>a<br>base<br>de<br>conocimiento<br>local|Cumple|
|Consulta<br>ambigua|El<br>sistema<br>debe<br>pedir<br>aclaración|Flujo alternativo del<br>caso de uso|Validación<br>en<br>ChatService|Respuesta de<br>aclaración<br>implementada|Cumple|
|Restricción<br>al<br>dominio<br>municipal|El<br>sistema<br>solo atiende<br>trámites<br>municipales|Regla de negocio de<br>dominio|Método<br>de<br>validación<br>en<br>NlpSimuladoServic<br>e|Respuesta<br>controlada<br>fuera<br>de<br>dominio|Cumple|
|Gestión<br>de<br>trámites|El<br>administrado<br>r<br>actualiza<br>información|Caso<br>de<br>uso<br>“Gestionar base de<br>conocimiento”|TramiteController y<br>TramiteService|CRUD<br>de<br>trámites<br>implementado|Cumple|
|Base<br>de<br>conocimiento|Información<br>de<br>trámites<br>municipales|Clase<br>BaseDeConocimient<br>o|SQLite con Prisma<br>ORM|schema.prism<br>a<br>y<br>datos<br>simulados|Cumple|
|Manejo<br>de<br>fallos NLP|Respuesta<br>controlada<br>ante errores|Flujo alternativo del<br>asistente|Control de errores<br>en servicios|Mensajes<br>genéricos<br>controlados|Cumple|

## **3.7 Lecciones aprendidas del proceso MDA**

El proceso MDA permitió comprender que el desarrollo de software no debe iniciar directamente desde el código, sino desde una comprensión clara del problema, los actores, los requisitos y los procesos del negocio. Al transformar el sistema desde CIM hasta IM, se logró mantener una mayor trazabilidad y coherencia entre lo que se necesita, lo que se modela y lo que finalmente se implementa.

También se evidenció que el uso de herramientas de IA y SDD puede acelerar la generación de artefactos técnicos, pero requiere supervisión constante. La IA puede proponer código, diagramas o tareas, pero el estudiante debe validar que estos elementos respeten el dominio municipal y no agreguen funcionalidades fuera del alcance.

## **10. CONCLUSIONES**

- El modelado formal de una propuesta de software mediante UML 2.5 y BPMN 2.0 permite establecer una base sólida y verificable para el desarrollo, ya que las notaciones estándar facilitan la comunicación entre todos los involucrados, técnicos y no técnicos, y reducen la ambigüedad en los requisitos del sistema.

- El proceso MDA permitió comprender que el desarrollo de software no debe iniciar directamente desde el código, sino desde una comprensión clara del problema, los actores, los requisitos y los procesos del negocio. Al transformar el sistema desde CIM hasta IM, se logró mantener una mayor

<!-- ===== PAGE 22 of 23 ===== -->

## Page 22

⚠ [[fig:p22:1]] — image(s) on this page without a caption; render page 22 to view.

**FEIRNNR - Carrera de Computación**

trazabilidad y coherencia entre lo que se necesita, lo que se modela y lo que finalmente se implementa.

- Se evidenció que el uso de herramientas de IA y SDD puede acelerar la generación de artefactos técnicos, pero requiere supervisión constante. La IA puede proponer código, diagramas o tareas, pero el estudiante debe validar que estos elementos respeten el dominio municipal y no agreguen funcionalidades fuera del alcance.

## **11. RECOMENDACIONES**

- Para escalar el MVP hacia una solución más completa, se recomienda integrar una API real de procesamiento de lenguaje natural, migrar la base de datos local SQLite hacia PostgreSQL, implementar autenticación para administradores, mejorar el panel de gestión de trámites, desplegar el sistema en la nube y conectar la base de conocimiento con fuentes oficiales del GAD Municipal.

- También se recomienda mantener actualizado el flujo SDD en futuras funcionalidades, de manera que cada cambio parta de una especificación aprobada, se transforme en diseño, se descomponga en tareas y se valide mediante pruebas.

## **12. REFERENCIAS**

[1] Object Management Group, “Business Process Model and Notation (BPMN) Version 2.0.2”, 2014.

- [2] Sommerville, I. “Software Engineering”, 10th Edition, Pearson, 2016.

- [3] Pressman, R. “Ingeniería del Software: Un Enfoque Práctico”, McGraw-Hill, 2018.

- [4] SWEBOK Guide V3.0, IEEE Computer Society, 2014.

- [5] IBM, “¿Qué es BPMN?”, IBM Documentation.

[6] “Ordenanza para la transformación digital en el gobierno autónomo descentralizado municipal de loja”. Municipio de Loja |. Accedido el 11 de mayo de 2026. [En línea]. Disponible: <u>https://www.loja.gob.ec/files/documentos/2025-01/0068-</u> - - - - - <u>2024_ordenanza_para_transformacion_digital_gad_municipal_loja_final signed signed signed signed signed.pdf</u>

## **13. ANEXOS**

Diagramas de proceso de negocio (BPMN 2.0): <u>https://drive.google.com/file/d/1qiS_xyytUCzL3s_YfHNbg2ODLE9he8QV/view?usp=sharing</u>

Diagrama de casos de uso revisado:

<u>https://drive.google.com/file/d/1y2tCCkpqFdaMNkS04g79SvkIimW4KsA3/view?usp=sharing</u>

<!-- ===== PAGE 23 of 23 ===== -->

## Page 23

⚠ [[fig:p23:1]] — image(s) on this page without a caption; render page 23 to view.

**FEIRNNR - Carrera de Computación**

Diagrama de clases del dominio completo:

<u>https://drive.google.com/file/d/1vPFruiQdLagU9tGjt1CpxIkuvLhDoUIR/view?usp=sharing</u>

Modelos de comportamiento (2 diagramas de secuencia o actividad): <u>https://drive.google.com/file/d/1veDzQq1lNgBW4JOnaCO9ST6QO5V5Kiii/view?usp=sharing</u>

- Diagrama de clases con anotaciones tecnológicas: https://drive.google.com/file/d/10FX <u>A49fIHqkOf27_Ar3O8EjDqgIKk4a/view?usp=sharing</u>

Diagrama de componentes específicos de plataforma: - = <u>https://drive.google.com/file/d/1Xj5JY1uw0c67huA4cNTlzLOPCvx33KH /view?usp sharing</u>

- - Link del Repositorio: https://github.com/DarwinSarango/asistente <u>municipal sdd.git</u>

Link a los archivos

proposal.md: <u>https://drive.google.com/file/d/1JiSKzQeK0S5Us4b9r4UBx9VKsOaXSSlK/view?usp=sharing</u> - = spec.md: https://drive.google.com/file/d/1h8iMp8ANnR6JEty4CkkFuYofGo <u>GVe7v/view?usp sharing</u> - - = design.md: <u>https://drive.google.com/file/d/1Lx WD4PjKFxejA0cfOy 6i4ZCtDqcn1Z/view?usp sharing</u> tasks.md: https://drive.google.com/file/d/1woElENWmoub- <u>8qC0DqUBiKqwrOuQquK5/view?usp=sharing</u>
