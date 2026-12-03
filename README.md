<div align="center">

<img src="./icon-192.png" alt="Loss Reckon Services" width="90" height="90">

# LRS Tech Hub

**Field Operations & Training · Loss Reckon Services**

El entorno digital del Departamento Técnico para aprender, documentar, reportar, organizar y facturar actividades de campo.

[**Abrir LRS Tech Hub**](https://lrsbyor.github.io/LRS-hub/) · **PWA** · **ES / EN** · **Light / Dark / System** · **Local-first**

[**POWERED BY OPTIMUS REFRAME**](https://www.optimusreframe.com/)

</div>

---

## Descripción

**LRS Tech Hub** es una aplicación web progresiva (PWA) diseñada para el Departamento Técnico de Loss Reckon Services. Integra la capacitación operativa de técnicos principales (TP) y auxiliares (TA), los procedimientos de documentación y reporte, accesos a las herramientas oficiales de trabajo de campo, el registro personal de actividades, el tabulador de tarifas, la calculadora de trabajos y la generación de facturas.

El Hub sigue un enfoque **local-first**: el perfil, los registros personales, borradores, facturas, preferencias y progreso de aprendizaje permanecen en el dispositivo del técnico. Las conexiones con recursos externos permiten consultar información actualizada o abrir herramientas oficiales cuando se dispone de acceso y conexión. El Hub no expone una base de datos compartida de facturas o clientes.

## 1. Experiencia de usuario

| Área | Experiencia |
| :--- | :--- |
| Inicio | Dashboard con saludo, fecha y hora, clima local, estado de conexión a tarifas y 12 accesos directos ordenados por flujo operativo: Academy, Google Calendar, Google Chat, Xactimate, Insta360, Matterport, Jotform, Correo, Pagos, Factura, Mi Calendario y Ajustes. |
| Desktop / tablet | Vista dividida inspirada en aplicaciones nativas: barra superior, sidebar por módulos, panel de contenido adaptativo y cuadrículas que aprovechan el ancho. |
| Móvil | Navegación inferior compacta, menú deslizante con desplazamiento táctil, controles accesibles y respeto de áreas seguras. |
| Sidebar | Categorías organizadas por módulo; una categoría a la vez se despliega y el módulo activo se destaca. Idioma, tema e instalación permanecen visibles en el footer. |
| Identidad | Fondos LRS en ambos temas, logo vigente del Departamento Técnico, logos de aplicativos monocromáticos y estilo visual definido en [DESIGN.md](./DESIGN.md). |

El tema inicial sigue el sistema. La apariencia y el idioma pueden cambiarse manualmente. En dispositivos compatibles, el Hub puede instalarse como PWA.

## 2. Academy · Field Operations & Training

Academy es el centro de capacitación. Ofrece un recorrido de 13 capítulos en español e inglés, con preguntas interactivas, progreso automático al responder correctamente, búsqueda de capítulos y ejemplos de trabajo. El progreso solo se conserva localmente; no constituye una certificación profesional.

| Capítulo | Contenido |
| :--- | :--- |
| 01 | Bienvenida y propósito del Departamento Técnico |
| 02 | Roles, responsabilidades y seguridad: TP y TA |
| 03 | Aplicativos oficiales y cuándo utilizarlos |
| 04 | Equipos y herramientas: catálogo ilustrado de 11 tipos con 18 fotografías; módulo de herramientas en desarrollo |
| 05 | Preparación antes de salir al campo |
| 06 | Google Chat, horarios, traslados, novedades y cierre |
| 07 | Documentación fotográfica y captura 360° |
| 08 | Actividades, casos y códigos de Xactimate |
| 09 | Xactimate: expedientes, álbumes, captura Local y nube |
| 10 | Reporte por correo al Departamento Técnico |
| 11 | Jotform: hoja de trabajo y confirmación |
| 12 | Cierre operativo y documental; checklist por caso |
| 13 | Biblioteca, manual operativo descargable, práctica y glosario de 100 términos técnicos |

El catálogo de equipos diferencia filtración y calidad del aire, control de humedad/secado y circulación de aire. Las ilustraciones identifican las variantes entregadas por LRS; los usos se explican de manera educativa y deben validarse contra el modelo, instrucciones del fabricante, alcance y supervisión. El módulo no sustituye capacitación técnica profesional.

La biblioteca integra el **Manual Operativo de Documentación y Reportes** en español y permite visualizarlo o descargarlo incluso desde el archivo HTML local. Las fotografías, logos y fondos se integran en la aplicación; no dependen de una CDN en tiempo de ejecución.

### Responsabilidades y flujo de trabajo

```
Google Calendar → Preparación de la actividad → Google Chat
       ↓
Evidencia inicial y 360° → Trabajo y seguimiento → Cierre operativo
       ↓
Xactimate Local + nube → Correo con ficha y captura → Jotform
       ↓
Revisión del Departamento Técnico
```

- El TA mantiene actualizado Google Chat inicialmente, fotografía y documenta tareas delegadas, prepara herramientas y materiales, y apoya la instalación de equipos.
- El TP dirige el trabajo, atiende al cliente, toma decisiones dentro de su autoridad, verifica evidencias y es responsable de la entrega documental completa.
- Un Space de Google Chat corresponde al cliente; actividades y casos se reportan por separado.
- Se registran las horas reales y se distinguen los traslados, la llegada, el inicio, la finalización y las incidencias.
- Un cliente con varios casos necesita proyectos Xactimate, reportes y hojas de trabajo diferenciados cuando correspondan.
- El plazo del reporte formal es de **24 horas desde el fin del último día de trabajo**.

La asistente **Mandy**, AI Assistant del Departamento Técnico, apoya los flujos organizativos administrados por LRS. Las automatizaciones de recepción, coordinación y control de calidad se ejecutan fuera del Hub: el sitio no incorpora un agente conversacional ni envía reportes automáticamente.

## 3. Operaciones y reportes

| Herramienta | Función |
| :--- | :--- |
| Google Calendar | Consultar las asignaciones oficiales, instrucciones, horarios y equipo. |
| Google Chat | Abrir los Spaces de clientes para comunicación operativa del personal. |
| Insta360 / Matterport | Acceder a las herramientas de fotografía panorámica y captura 360°. |
| Xactimate | Acceso a la aplicación oficial y tutorial de creación, clasificación y entrega de expedientes. |
| Correo | Generador interactivo de ficha con actividad, caso, cliente, fecha inicial/final, TP, TA, nombre de Xactimate y notas. |
| Jotform | Acceso a la hoja de trabajo oficial del Departamento Técnico. |

El generador de códigos distingue el nombre de la actividad del nombre del proyecto en Xactimate y conserva el nombre exacto de Local cuando ya existe. Incluye los códigos de mitigación, remediación, pickups y TARP establecidos en la guía. En trabajo de techo, se diferencia alcance solo TARP de trabajo con equipos.

El correo oficial es **dptotecnico.lrs@gmail.com**. El Hub prepara la ficha y abre el borrador en la aplicación de correo elegida; el técnico debe verificar, adjuntar la captura Local y enviar. La opción de borrador EML puede incorporar una imagen seleccionada, si el cliente de correo admite ese formato. No se envían emails sin intervención del técnico.

## 4. Pagos, cálculo y facturación

- **Tabulador de tarifas:** consulta por Activity, Case, Technician / Role y Pay Type. Lee las fuentes de Dashboard LRS, con última copia válida cuando la conexión no está disponible.
- **Selection / Calculadora:** permite agregar actividades, seleccionar roles y etapas de pago, completar cliente/fecha de forma inline y calcular una estimación de trabajo. Los pickups se distinguen como actividades independientes.
- **FIRE:** admite fechas de inicio y fin, extras por zonas DEMO+CLEAN / SOLO CLEAN y viajes cuando corresponda.
- **Horas:** registra jornadas y viajes con las tarifas que apliquen; no descuenta descansos pagados.
- **Invoice:** permite crear trabajos desde selección/correo o directamente, agregar conceptos manuales, extras y horas, validar los datos, previsualizar y generar PDF Carta vertical. Inglés predeterminado, español opcional.
- **Historial:** numeración automática desde 0001, alternativa manual, datos de empresa y personalización. Un borrador o vista previa no consume número.
- **Mi Calendario:** calendario personal local con vistas de día, semana, mes y año. Comparte registros con Factura y Correo, sin sincronizarse con Apple Calendar ni Google Calendar.

La estimación o factura creada en el Hub no equivale a una aprobación del Departamento Técnico, liquidación de nómina ni confirmación de pago.

## 5. Datos y persistencia

| Capa | Responsabilidad |
| :--- | :--- |
| HTML / CSS / JS | Interfaz, navegación, aprendizaje, validación, cálculo, generación de fichas y PDF del lado del cliente. |
| IndexedDB / localStorage | Datos personales, trabajos, borradores, facturas, historial, preferencias y progreso de Academy. |
| Dashboard LRS | Fuente de tarifas y roster técnico; conexión de lectura y fallback a la última copia válida. |
| Google / aplicaciones externas | Servicios independientes de asignación, Chat, correo y documentación. No hay integración de escritura automática de los datos del Hub en esas plataformas. |
| Clima | Ubicación aproximada autorizada por el usuario o selección manual de ciudad, datos meteorológicos disponibles en el servicio consultado. |
| PWA / service worker | Cache de la aplicación y recursos base para volver a abrir tras una carga exitosa. El estado de conexión refleja los servicios disponibles; las tarifas, clima y servicios externos requieren conexión. |

Las preferencias y registros son independientes en cada navegador, dispositivo y perfil. Un dispositivo puede tener su propio historial; el Hub no lo sincroniza automáticamente con otro. Desde Ajustes se puede exportar un respaldo JSON e importarlo para restaurar los datos contemplados. Los puntos de restauración se generan al usar la aplicación después del intervalo configurado, no mientras está cerrada.

## 6. Arquitectura e identidad de diseño

- **Static frontend** sin backend propio para datos personales.
- **Hash navigation** para Home, Academy, operaciones y organización; permite acceder a rutas internas y usar navegación del navegador.
- **Responsive split view** y versión móvil con sidebar acordeón; categorías activas, controles fijos y ancho adaptativo.
- **Design tokens** para tipografía, espaciado, color, radios, densidad y estados.
- **Assets embebidos** para fondos LRS, logos, ilustraciones y equipos; manual PDF integrado y descarga mediante Blob.
- **Accesibilidad:** respeto de zoom, contraste, tema/sistema, movimiento reducido, controles táctiles y estados visibles.

El sistema visual mantiene la identidad de Loss Reckon Services, con una estética operativa compacta inspirada en interfaces Apple, en lugar de un diseño de landing page. Las convenciones se documentan en [DESIGN.md](./DESIGN.md).

## 7. Evolución funcional

| Generación | Enfoque |
| :--- | :--- |
| Guía técnica | Tutorial ilustrado de documentación, Xactimate y correo. |
| Hub interactivo | Generadores, idiomas, tema, navegación y PWA. |
| Operaciones | Tabulador, calculadora, facturas, calendario y respaldos. |
| Centro de campo | Inicio con accesos rápidos, clima, perfil y herramientas oficiales. |
| Academy / Field Operations & Training | Formación en 13 capítulos, responsabilidades, Google Chat, documentación, equipos, evaluación, glosario y manual descargable. |
| Workspace compacto | Diseño adaptativo desktop/tablet/móvil, sidebar modular, fondos LRS integrados y densidad visual coherente. |

---

<div align="center">

**LOSS RECKON SERVICES · DEPARTAMENTO TÉCNICO**

<a href="https://www.optimusreframe.com/"><strong>POWERED BY OPTIMUS REFRAME</strong></a>

</div>

### Actualización V27 · Academy de campo

Interfaz móvil compacta con jerarquía visual y objetivos táctiles accesibles. Las 11 fichas de equipos permiten abrir detalles bilingües de función, uso y aplicación, con referencias técnicas de fabricante y seguridad; los modelos específicos se validan contra la placa y el manual de cada equipo.

### V28 · Workspace compacto

Jerarquía de pantallas con títulos compactos, introducciones desplegables y acceso directo al contenido operativo. Academy prioriza el progreso y los capítulos, con aprendizaje contextual. Home, Pagos, Factura, Calendario y Ajustes utilizan controles compactos y paneles de acciones sin encabezados redundantes.

### V29 · Búsqueda y guía local Mandy

Búsqueda global instantánea y conversación de consulta sin IA ni llamadas a servidores. Indexa automáticamente el contenido instructivo de cada versión del Hub en español e inglés, con coincidencias de palabras, prefijos y sinónimos. Devuelve extractos de las fuentes publicadas y enlaza a la sección correspondiente. No indexa datos personales, facturas, mensajes ni formularios del usuario. Las consultas son temporales y se procesan en el navegador. Acceso desde Inicio, barra superior y Ctrl/⌘ + K.

### V30 · Mandy

Acceso flotante con avatar ejecutivo y presentación institucional bilingüe. Mandy orienta sobre el Hub y su contenido; las consultas avanzadas, externas o sobre casos particulares se dirigen al canal oficial del Departamento Técnico.

### V31 · Experiencia Mandy

Panel de consulta adaptado al viewport móvil y teclado, resultados de altura estable, navegación y envío sin saltos de foco; respuestas con orientación contextual, sugerencias y mensajes ocasionales limitados a tres por 30 minutos.
