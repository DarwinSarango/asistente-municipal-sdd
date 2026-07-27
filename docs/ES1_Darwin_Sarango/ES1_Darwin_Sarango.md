---
source_pdf: "ES1_Darwin_Sarango.pdf"
source_sha256: "4cd38e6986b6266d3e3a4618d61bf4720433f8d22de5b7578b0068bd42789fd2"
source_bytes: 1002695
pages: 18
figures_total: 18
raster_images_total: 24
tables_total: 11
scanned_pages: 0
generated_with: "pymupdf4llm 1.28.0, pymupdf 1.28.0"
default_render_dpi: 150
render_command: "python \"C:/Users/Usuario iTC/Desktop/asistente-municipal-sdd/.agents/skills/read-pdfs/scripts/render_page.py\" \"C:/Users/Usuario iTC/Desktop/asistente-municipal-sdd/docs/ES1_Darwin_Sarango\" <page>"
---
# ES1_Darwin_Sarango.pdf — Markdown extract

## What this file is (Markdown vs. the original PDF)

- **Text, headings, lists, and tables** from all 18 page(s) are captured as Markdown below — read these directly.
- **Images, figures, charts, diagrams, and photos are NOT embedded.** Each is replaced, at its position in the text, by a placeholder token such as `[[fig:p4:1]]` that carries its page number.
- The original is preserved alongside this file as `ES1_Darwin_Sarango.pdf` (SHA-256 `4cd38e6986b6266d…`).

## How to view a visual

When a question needs the actual pixels of a figure (not just its caption), find its `[[fig:p<page>:…]]` placeholder, note the page number, then render that one page and read the resulting PNG:

```bash
python "C:/Users/Usuario iTC/Desktop/asistente-municipal-sdd/.agents/skills/read-pdfs/scripts/render_page.py" "C:/Users/Usuario iTC/Desktop/asistente-municipal-sdd/docs/ES1_Darwin_Sarango" <page>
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

## Caveats

- Scanned / image-only pages have little or no text here — render them to read.
- Vector charts may have no extractable text; the caption is captured but the chart itself needs a render.
- Complex multi-column or heavily designed layouts may reflow; render the page to confirm exact layout.

---
<!-- ===== PAGE 1 of 18 ===== -->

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

**FECHA:** 11/05/2026

<!-- ===== PAGE 2 of 18 ===== -->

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

<!-- ===== PAGE 3 of 18 ===== -->

## Page 3

⚠ [[fig:p3:1]] — image(s) on this page without a caption; render page 3 to view.

**FEIRNNR - Carrera de Computación**

## **2.3 Stakeholders**

|**Stakeholder**|**Rol**|**Interés**|
|---|---|---|
|Ciudadanía|Usuario principal|Obtener<br>requisitos<br>claros,<br>rápidos<br>y<br>actualizados sin leer manuales extensos|
|Municipio de Loja / GAD|Entidad beneficiaria|Mejorar atención, reducir carga operativa y<br>avanzar en transformación digital|
|Áreas<br>responsables<br>de<br>trámites|Gestores de información|Mantener actualizada la información de<br>cada trámite|
|Personal<br>de<br>atención<br>ciudadana|Funcionarios municipales|Atender consultas presenciales o por<br>teléfono, recibir derivaciones del asistente|

_Tabla 1. Lista de actores y funcionalidades clave donde interviene_

## **2.4 Justificación**

La implementación de un asistente virtual inteligente permitirá mejorar significativamente la atención ciudadana mediante la automatización de consultas relacionadas con trámites municipales.

La solución reducirá tiempos de espera, disminuirá la necesidad de visitas presenciales y facilitará el acceso a información oficial utilizando lenguaje natural. Además, contribuirá a optimizar la carga operativa del personal municipal y fortalecerá los procesos de transformación digital impulsados por el GAD Municipal de Loja.

## **3. ALCANCE Y PROPUESTA DE SOLUCIÓN**

El proyecto propone el diseño de la arquitectura de un asistente virtual basado en NLP capaz de responder preguntas relacionadas con requisitos de trámites municipales frecuentes.

## **El Producto Mínimo Viable (MVP) incluirá:**

- Consulta conversacional de requisitos de trámites municipales.

- Interfaz web accesible mediante navegador.

- Motor NLP para interpretar consultas en lenguaje natural.

- Base de conocimiento oficial y actualizada.

- Consulta de costos, horarios y tiempos estimados.

- Escalamiento a atención humana para casos complejos.

La solución permitirá reducir la dependencia de consultas presenciales y mejorará la experiencia de atención ciudadana.

## **4. ESPECIFICACIÓN DE REQUISITOS**

<!-- ===== PAGE 4 of 18 ===== -->

## Page 4

⚠ [[fig:p4:1]] — image(s) on this page without a caption; render page 4 to view.

**FEIRNNR - Carrera de Computación**

## **4.1 Requisitos Funcionales**

|Número de requisito|RF01|
|---|---|
|Nombre de requisito|Consulta de trámites municipales|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe permitir a los ciudadanos consultar información sobre trámites<br>municipales mediante lenguaje natural.|
|Prioridad del requisito|Alta|
|Número de requisito|RF02|
|Nombre de requisito|Visualización de requisitos oficiales|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe mostrar únicamente requisitos oficiales y actualizados para cada<br>trámite municipal.|
|Prioridad del requisito|Alta|
|Número de requisito|RF03|
|Nombre de requisito|Identificación automática del trámite|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe identificar automáticamente el trámite solicitado a partir de la<br>consulta realizada por el ciudadano.|
|Prioridad del requisito|Alta|

<!-- ===== PAGE 5 of 18 ===== -->

## Page 5

⚠ [[fig:p5:1]] — image(s) on this page without a caption; render page 5 to view.

**FEIRNNR - Carrera de Computación**

|Número de requisito|RF04|
|---|---|
|Nombre de requisito|Solicitud de aclaraciones|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe solicitar información adicional cuando la consulta del usuario sea<br>ambigua o incompleta.|
|Prioridad del requisito|Media|
|Número de requisito|RF05|
|Nombre de requisito|Escalamiento a atención humana|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe derivar consultas complejas o no resueltas al personal de atención<br>ciudadana.|
|Prioridad del requisito|Alta|
|Número de requisito|RF06|
|Nombre de requisito|Consulta de costos y horarios|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe proporcionar información sobre costos, horarios y tiempos<br>estimados de los trámites municipales.|
|Prioridad del requisito|Alta|
|Número de requisito|RF07|
|Nombre de requisito|Gestión contextual de conversación<br>No funcional|
|Tipo|Funcional|

<!-- ===== PAGE 6 of 18 ===== -->

## Page 6

⚠ [[fig:p6:1]] — image(s) on this page without a caption; render page 6 to view.

**FEIRNNR - Carrera de Computación**

|Descripción del<br>requerimiento|El sistema debe mantener el contexto conversacional durante la sesión activa del<br>usuario.|
|---|---|
|Prioridad del requisito|Alta|
|Número de requisito|RF08|
|Nombre de requisito|Sugerencia de trámites relacionados|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe sugerir trámites relacionados según la consulta realizada por el<br>ciudadano.|
|Prioridad del requisito|Alta|
|Número de requisito|RF09|
|Nombre de requisito|Restricción al dominio municipal|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe responder únicamente consultas relacionadas con trámites y<br>servicios municipales.|
|Prioridad del requisito|Alta|
|Número de requisito|RF10|
|Nombre de requisito|Actualización de base de conocimiento|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El administrador debe poder actualizar la información oficial de los trámites<br>municipales.|
|Prioridad del requisito|Alta|

<!-- ===== PAGE 7 of 18 ===== -->

## Page 7

⚠ [[fig:p7:1]] — image(s) on this page without a caption; render page 7 to view.

**FEIRNNR - Carrera de Computación**

|Número de requisito|RF11|
|---|---|
|Nombre de requisito|Manejo de fallos NLP|
|Tipo|Funcional|
|Descripción del<br>requerimiento|El sistema debe entregar respuestas genéricas controladas cuando el servicio NLP<br>falle.|
|Prioridad del requisito|Alta|

## **4.2 Requisitos No Funcionales**

|Número de requisito|RNF01|
|---|---|
|Nombre de requisito|Tiempo de respuesta|
|Tipo|No Funcional|
|Descripción del<br>requerimiento|El sistema debe responder las consultas en un tiempo menor a 3 segundos.|
|Prioridad del requisito|Alta|
|Número de requisito|RNF02|
|Nombre de requisito|Disponibilidad del sistema|
|Tipo|No Funcional|
|Descripción del<br>requerimiento|El sistema debe encontrarse disponible las 24 horas del día.|
|Prioridad del requisito|Alta|

<!-- ===== PAGE 8 of 18 ===== -->

## Page 8

⚠ [[fig:p8:1]] — image(s) on this page without a caption; render page 8 to view.

**FEIRNNR - Carrera de Computación**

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
|Número de requisito|RNF05|
|Nombre de requisito|Precisión de respuestas|
|Tipo|No Funcional|
|Descripción del<br>requerimiento|El sistema debe minimizar respuestas inventadas y priorizar información oficial<br>municipal.|
|Prioridad del requisito|Alta|
|Número de requisito|RNF06|
|Nombre de requisito|Mantenibilidad|
|Tipo|No Funcional|

<!-- ===== PAGE 9 of 18 ===== -->

## Page 9

⚠ [[fig:p9:1]] — image(s) on this page without a caption; render page 9 to view.

**FEIRNNR - Carrera de Computación**

|Descripción del<br>requerimiento|El sistema debe facilitar futuras modificaciones y mantenimiento mediante<br>arquitectura modular.|
|---|---|
|Prioridad del requisito|Alta|

## **5. MODELADO DE CASOS DE USO**

El diagrama de casos de uso representa las interacciones principales entre los actores del sistema (Ciudadano, Administrador GAD y Funcionario Municipal) y las funcionalidades que el asistente virtual debe proveer. Los casos de uso identificados son: Consultar Trámites Municipales, Consultar Requisitos del Trámite, Descargar Documentos de Trámites, Solicitar Atención Humana, Gestionar Trámites, Gestionar Base de Conocimiento, Gestionar Configuración del Sistema y Gestionar Consultas Escaladas.

## **5.1 Actores del Sistema**

|**Actor**|**Descripción**|
|---|---|
|Ciudadano|Realiza consultas sobre trámites municipales|
|Administrador GAD|Actualiza la información del sistema|
|Funcionario Municipal|Atiende consultas derivadas|

_Tabla 2. Actores del sistema_

## **5.2 Diagrama de Casos de Uso**

<!-- ===== PAGE 10 of 18 ===== -->

## Page 10

⚠ [[fig:p10:1]] — image(s) on this page without a caption; render page 10 to view.

**FEIRNNR - Carrera de Computación**

_Figura 1. Diagrama de casos de uso - Asistente Virtual_

## **5.3 Especificación de Caso de Uso**

**Caso de Uso CU-01: Consultar Trámite Municipal**

_Figura 2. Caso de Uso CU-01: Consultar Trámite Municipal_

<!-- ===== PAGE 11 of 18 ===== -->

## Page 11

⚠ [[fig:p11:1]] — image(s) on this page without a caption; render page 11 to view.

**FEIRNNR - Carrera de Computación**

|**Identificador**|CU-01|
|---|---|
|**Nombre**|Consultar Trámite Municipal|
|**Actor(es)**|Ciudadano|
|**Objetivo**|Obtener información sobre los requisitos, costos y tiempos de un trámite<br>municipal mediante lenguaje natural.|
|**Precondición**|El ciudadano accede a la interfaz web del asistente virtual.|
|**Postcondición**|El ciudadano obtiene la información oficial del trámite solicitado.|
|**Requisitos asociados**|RF01, RF02, RF03, RF04, RF06|
|**Flujo Principal**|1. El ciudadano ingresa su consulta en lenguaje natural.<br>2. El asistente identifica el trámite solicitado.<br>3. El asistente verifica que la consulta tenga suficiente detalle.<br>4. El sistema consulta la base de conocimiento.|
||5. El asistente muestra los requisitos oficiales, costos y tiempos estimados.<br>6. El ciudadano recibe la información y finaliza o continúa consultando.|
|**Flujo Alternativo A**|3a. Si la consulta no tiene suficiente contexto, el asistente solicita aclaraciones<br>al ciudadano. El flujo retorna al paso 2.|
|**Flujo Alternativo B**|4b. Si el trámite no existe en la base de datos, el asistente informa al<br>ciudadano y sugiere contactar al municipio.|

<!-- ===== PAGE 12 of 18 ===== -->

## Page 12

⚠ [[fig:p12:1]] — image(s) on this page without a caption; render page 12 to view.

**FEIRNNR - Carrera de Computación**

## **Caso de Uso CU-02: Escalar a Atención Humana**

_Figura 3. Caso de Uso CU-01: Consultar Trámite Municipal_

|**Identificador**|CU-02|
|---|---|
|**Nombre**|Escalar a Atención Humana|
|**Actor(es)**|Ciudadano, Funcionario Municipal|
|**Objetivo**|Derivar una consulta compleja o no resuelta a un funcionario municipal.|
|**Precondición**|El ciudadano ha realizado al menos 3 intentos de consulta sin obtener<br>respuesta satisfactoria, o la consulta implica un caso especial.|
|**Postcondición**|La consulta es atendida por un funcionario municipal.|
|**Requisitos asociados**|RF05|
|**Flujo Principal**|1. El asistente detecta que la consulta no puede ser resuelta automáticamente.<br>2. El asistente ofrece al ciudadano la opción de derivar a atención humana.<br>3. El ciudadano acepta la derivación.<br>4. El asistente notifica al funcionario municipal via correo o teléfono.<br>5. El funcionario atiende la consulta derivada.<br>6. El ciudadano recibe respuesta del funcionario.|
|**Flujo Alternativo A**|4a. Si no hay funcionario disponible, se agenda una cita o se registra la<br>consulta para respuesta posterior.|

<!-- ===== PAGE 13 of 18 ===== -->

## Page 13

⚠ [[fig:p13:1]] — image(s) on this page without a caption; render page 13 to view.

**FEIRNNR - Carrera de Computación**

## **6. MODELO CONCEPTUAL DEL DOMINIO**

## **6.1 Diagrama de Clases Conceptual**

El modelo conceptual del dominio captura las entidades clave que participan en las reglas del negocio del asistente virtual. Las clases identificadas son: Ciudadano, Consulta, Trámite, Requisito, BaseDeConocimiento, Asistente y FuncionarioMunicipal.

_Figura 4. Diagrama de clases - Asistente Virtual_

## **7. ARQUITECTURA DE LA SOLUCIÓN**

## **7.1 Diagrama de Componentes**

El Diagrama de Componentes muestra los módulos de software del sistema y sus interfaces de comunicación. Los componentes principales son: InterfazWeb, ProcesadorNLP, GestorConocimiento, GestorEscalamiento, ModuloAdministracion y BaseDatos.

<!-- ===== PAGE 14 of 18 ===== -->

## Page 14

⚠ [[fig:p14:1]] — image(s) on this page without a caption; render page 14 to view.

**FEIRNNR - Carrera de Computación**

_Figura 5. Diagrama de componentes - Asistente Virtual_

## **7.2 Diagrama de Despliegue**

El Diagrama de Despliegue modela la infraestructura física/virtual donde se ejecutan los componentes. El sistema se despliega en la nube con los siguientes nodos: Navegador del Ciudadano (cliente web), Servidor de Aplicación (API REST + NLP), Servidor de Base de Datos (PostgreSQL) y Servidor de Administración. La comunicación entre nodos se realiza mediante HTTPS.

<!-- ===== PAGE 15 of 18 ===== -->

## Page 15

⚠ [[fig:p15:1]] — image(s) on this page without a caption; render page 15 to view.

**FEIRNNR - Carrera de Computación**

_Figura 6. Diagrama de despliegue - Asistente Virtual_

## **7.3 Justificación Arquitectónica**

La arquitectura propuesta permite una separación modular entre interfaz, procesamiento NLP, gestión de conocimiento y administración.

Esta estructura facilita el mantenimiento, la escalabilidad y la integración futura de nuevos servicios municipales. Además, mejora la disponibilidad y seguridad del sistema al separar responsabilidades entre componentes especializados.

## **8. MODELADO DEL PROCESO DE NEGOCIO BPMN 2.0**

## **8.1 Proceso Mejorado (TO-BE)**

Con el asistente virtual, el ciudadano podrá realizar consultas desde una interfaz web utilizando lenguaje natural.

El sistema interpretará la consulta, validará la información y devolverá los requisitos oficiales correspondientes. En caso de consultas ambiguas o complejas, el sistema solicitará aclaraciones o derivará el caso a atención humana.

<!-- ===== PAGE 16 of 18 ===== -->

## Page 16

⚠ [[fig:p16:1]] — image(s) on this page without a caption; render page 16 to view.

**FEIRNNR - Carrera de Computación**

## **8.2 Diagrama BPMN**

_Figura 7. Diagrama BPMN (To-Be)_

## **9. ANÁLISIS DE VIABILIDAD**

## **9.1 Viabilidad Técnica**

Desde el punto de vista técnico, la propuesta es viable. Las tecnologías que se seleccionaron (Python/FastAPI, PostgreSQL, BERT/NLP, REST API, HTML/CSS/JS) son ampliamente documentadas y con una comunidad de soporte activa. La arquitectura en capas facilita el desarrollo incremental, permitiendo validar cada módulo de forma independiente antes de la integración.

## **9.2 Viabilidad Operativa**

El GAD Municipal de Loja ha manifestado su compromiso con la transformación digital a través de la Ordenanza 0068-2024, lo que indica disposición institucional para adoptar la solución. El sistema no requiere cambios organizacionales drásticos, sino una integración con los procesos existentes de atención ciudadana. El módulo administrativo facilita que el personal del GAD mantenga actualizada la base de conocimiento sin necesidad de conocimientos técnicos avanzados.

<!-- ===== PAGE 17 of 18 ===== -->

## Page 17

⚠ [[fig:p17:1]] — image(s) on this page without a caption; render page 17 to view.

**FEIRNNR - Carrera de Computación**

## **9.3 Viabilidad Económica**

La propuesta utiliza tecnologías de código abierto (Python, PostgreSQL, FastAPI, modelos NLP de HuggingFace), lo que reduce significativamente los costos de licenciamiento. El despliegue en la nube permite un modelo de pago por uso, adaptándose al presupuesto disponible. El retorno de inversión se justifica por la reducción en horas de trabajo del personal de atención ciudadana dedicadas a consultas rutinarias y por la mejora en la satisfacción ciudadana que puede cuantificarse en los indicadores de gestión municipal.

## **10. CONCLUSIONES**

- El modelado formal de una propuesta de software mediante UML 2.5 y BPMN 2.0 permite establecer una base sólida y verificable para el desarrollo, ya que las notaciones estándar facilitan la comunicación entre todos los involucrados, técnicos y no técnicos, y reducen la ambigüedad en los requisitos del sistema.

- La elaboración del Diagrama de Casos de Uso y del Diagrama de Clases del dominio permitió identificar los actores, las entidades clave y las reglas de negocio del asistente virtual municipal, confirmando que el sistema debe interactuar con ciudadanos, administradores del GAD y funcionarios de atención, con roles y responsabilidades claramente diferenciados.

- El modelado de la arquitectura tentativa mediante Diagramas de Componentes y Despliegue reveló que el sistema requiere una infraestructura distribuida con módulos independientes para NLP, gestión de conocimiento, escalamiento y administración, lo que tiene implicaciones directas en los requisitos de seguridad, disponibilidad y escalabilidad del sistema.

- La definición de cinco reglas de negocio (RN01-RN05) fue clave para poder establecer condiciones y restricciones dentro del sistema, asegurando que el comportamiento del asistente virtual sea coherente, confiable y alineado con los requerimientos legales del municipio, incluyendo el cumplimiento de la LOPDP para la protección de datos personales.

## **11. RECOMENDACIONES**

- Se recomienda validar los diagramas elaborados, especialmente el modelo de dominio y los diagramas BPMN, con personal real del GAD Municipal de Loja y con ciudadanos representativos, a fin de identificar inconsistencias entre el modelo y los procesos reales antes de avanzar al diseño detallado.

- Dado que el asistente virtual maneja datos personales de ciudadanos, se recomienda incorporar desde las fases tempranas los requisitos de cumplimiento de la LOPDP como parte integral de la arquitectura, no como un elemento añadido posteriormente.

- Se recomienda realizar pruebas de usuario (user testing) con ciudadanos de distintos perfiles socioeconómicos y digitales, para validar que la interfaz del asistente sea verdaderamente accesible e inclusiva, especialmente para adultos mayores y personas con bajas competencias digitales.

- Para fases futuras del proyecto, se recomienda extender el modelo de dominio para incluir la gestión de sesiones y el historial conversacional por ciudadano, lo que permitirá mejorar la personalización del asistente y facilitar auditorías del servicio.

<!-- ===== PAGE 18 of 18 ===== -->

## Page 18

⚠ [[fig:p18:1]] — image(s) on this page without a caption; render page 18 to view.

**FEIRNNR - Carrera de Computación**

## **12. REFERENCIAS**

[1] Object Management Group, “Business Process Model and Notation (BPMN) Version 2.0.2”, 2014.

[2] Sommerville, I. “Software Engineering”, 10th Edition, Pearson, 2016.

[3] Pressman, R. “Ingeniería del Software: Un Enfoque Práctico”, McGraw-Hill, 2018.

[4] SWEBOK Guide V3.0, IEEE Computer Society, 2014.

- [5] IBM, “¿Qué es BPMN?”, IBM Documentation.

[6] “Ordenanza para la transformación digital en el gobierno autónomo descentralizado municipal de loja”. Municipio de Loja |. Accedido el 11 de mayo de 2026. [En línea]. Disponible: <u>https://www.loja.gob.ec/files/documentos/2025-01/0068-</u> - - - - - <u>2024_ordenanza_para_transformacion_digital_gad_municipal_loja_final signed signed signed signed signed.pdf</u>

## **13. ANEXOS**

- **Link Diagrama Casos de uso:** https://lucid.app/lucidchart/94e9fd79-adb8-404e-83fdaac1f4090676/edit?viewport_loc=-418%2C-

   - 24%2C2414%2C1510%2C0_0&invitationId=inv_dd8b36a6-1980-4363-ad0c-28b938ea1215

- **Link Diagrama de clases:** https://lucid.app/lucidchart/94e9fd79-adb8-404e-83fdaac1f4090676/edit?viewport_loc=-2349%2C-

   - 2132%2C6253%2C3913%2CU0kVrju8sw6O&invitationId=inv_dd8b36a6-1980-4363-ad0c28b938ea1215

- **Link Diagrama de componentes:** https://lucid.app/lucidchart/94e9fd79-adb8-404e-83fdaac1f4090676/edit?viewport_loc=-2481%2C1157%2C6828%2C4273%2CmMlVHPGb~Ad&invitationId=inv_dd8b36a6-1980-4363-ad0c-28b938ea1215

- **Link Diagrama de componentes:** https://lucid.app/lucidchart/94e9fd79-adb8-404e-83fdaac1f4090676/edit?viewport_loc=-285%2C475%2C2813%2C1760%2C5nmV_ko3klF&invitationId=inv_dd8b36a6-1980-4363-ad0c-28b938ea1215

- **Link diagramas BPMN:** https://drive.google.com/file/d/1qiS_xyytUCzL3s_YfHNbg2ODLE9he8QV/view?usp=sharing

- **Link de prompt utilizado:** https://drive.google.com/file/d/1gwB7MwkEdNfcgx7yiDYp2VUS9XG0YgQg/view?usp=sharing
