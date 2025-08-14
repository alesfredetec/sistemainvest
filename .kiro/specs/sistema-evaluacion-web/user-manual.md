# Manual de Usuario - Sistema de Evaluación INVEST + MoSCoW

## Resumen Ejecutivo

El Sistema de Evaluación INVEST + MoSCoW es una herramienta web interactiva que unifica los frameworks de evaluación de requisitos más utilizados en desarrollo ágil. Permite a los equipos evaluar la calidad de user stories (INVEST) y priorizar requisitos (MoSCoW) de manera sistemática, generando reportes automáticos y recomendaciones accionables.

### Beneficios Clave
- **Evaluación sistemática** de user stories con criterios objetivos
- **Priorización consistente** de requisitos usando MoSCoW
- **Recomendaciones automáticas** para mejorar calidad
- **Reportes visuales** para stakeholders
- **Funciona offline** - no requiere conexión a internet
- **Datos seguros** - toda la información permanece en tu dispositivo

## Funcionalidades Principales

### 1. Dashboard Principal
**Propósito:** Punto de entrada central con navegación clara y métricas de resumen.

**Funcionalidades:**
- **Cards de navegación** para acceder a cada tipo de evaluación
- **Evaluaciones recientes** con acceso rápido a trabajos anteriores
- **Métricas de resumen** (total de evaluaciones, distribución MoSCoW)
- **Gráficos de tendencias** para visualizar progreso del equipo

**Cómo usar:**
1. Al abrir la aplicación, verás el dashboard principal
2. Haz clic en cualquier card para iniciar una evaluación:
   - **Evaluación INVEST** - Para evaluar user stories
   - **Priorización MoSCoW** - Para clasificar requisitos
   - **Evaluación Completa** - Combina ambos frameworks
   - **Reportes** - Ver análisis y métricas

### 2. Evaluación INVEST
**Propósito:** Evaluar la calidad de user stories usando los 6 criterios INVEST.

**Criterios Evaluados:**
- **I**ndependent - Puede desarrollarse sin dependencias
- **N**egotiable - Los detalles pueden refinarse
- **V**aluable - Entrega valor tangible
- **E**stimable - El equipo puede estimar el esfuerzo
- **S**mall - Completable en un sprint
- **T**estable - Se puede verificar objetivamente

**Proceso paso a paso:**

#### Paso 1: Información Básica
1. **Selecciona tu rol** (Product Owner, Developer, Architect, etc.)
2. **Elige el contexto** (Financiero, Integración, Frontend, Backend)
3. **Ingresa la user story** en formato: "Como [rol], quiero [funcionalidad], para [beneficio]"

#### Paso 2: Evaluación por Criterios
Para cada criterio INVEST:
1. **Lee la descripción** del criterio
2. **Haz clic en el ícono de ayuda (?)** para ver ejemplos específicos
3. **Selecciona la puntuación** (0-3 puntos):
   - **3 puntos:** Cumple completamente
   - **2 puntos:** Cumple mayormente
   - **1 punto:** Cumple parcialmente
   - **0 puntos:** No cumple

#### Paso 3: Resultados y Recomendaciones
- **Score total** se calcula automáticamente (0-18 puntos)
- **Estado de la story:**
  - **Ready (≥16 puntos):** Lista para sprint
  - **Needs Refinement (12-15 puntos):** Requiere mejoras
  - **Needs Rewrite (<12 puntos):** Debe reescribirse
- **Recomendaciones específicas** para mejorar criterios bajos
- **Próximos pasos** accionables

**Mejores Prácticas:**
- Evalúa con tu equipo para obtener perspectivas múltiples
- Usa la ayuda contextual para entender cada criterio
- Revisa las recomendaciones antes de proceder al sprint
- Guarda evaluaciones para referencia futura

### 3. Priorización MoSCoW
**Propósito:** Clasificar requisitos según su criticidad para el proyecto.

**Categorías MoSCoW:**
- **MUST Have** - Sin esto, el sistema NO es viable
- **SHOULD Have** - Importante pero con workaround aceptable
- **COULD Have** - Agrega valor pero no es crítico
- **WON'T Have** - Fuera del alcance actual

**Proceso paso a paso:**

#### Paso 1: Descripción del Requisito
1. **Título del requisito** - Nombre descriptivo
2. **Descripción detallada** - Qué se necesita exactamente
3. **Justificación de negocio** - Por qué es importante
4. **Contexto del proyecto** - Dominio o área afectada

#### Paso 2: Evaluación de Criterios
Responde las preguntas de clasificación:

**Para MUST Have:**
- ¿El sistema falla completamente sin esto?
- ¿Hay penalización regulatoria sin esto?
- ¿Se pierde dinero directamente sin esto?

**Para SHOULD Have:**
- ¿Existe workaround manual aceptable?
- ¿El impacto es en eficiencia, no en operación?
- ¿Se puede postergar 1-2 sprints sin consecuencias graves?

**Para COULD Have:**
- ¿Es principalmente cosmético o de conveniencia?
- ¿El valor es marginal para el usuario final?
- ¿Puede esperar al próximo release sin impacto?

#### Paso 3: Clasificación Automática
- El sistema **sugiere una categoría** basada en tus respuestas
- **Nivel de confianza** indica qué tan clara es la clasificación
- **Puedes ajustar** la clasificación si no estás de acuerdo
- **Justificación automática** explica el razonamiento

#### Paso 4: Validación de Distribución
- **Distribución objetivo:** 60% MUST, 30% SHOULD, 10% COULD
- **Alertas automáticas** si la distribución está desbalanceada
- **Recomendaciones** para rebalancear el portfolio

**Mejores Prácticas:**
- Sé honesto sobre la criticidad real
- Evita clasificar todo como MUST
- Considera el contexto del release actual
- Valida con stakeholders clave
- Revisa la distribución regularmente

### 4. Evaluación Completa (Wizard)
**Propósito:** Combinar INVEST y MoSCoW para una evaluación integral.

**Flujo del Wizard:**

#### Paso 1: Información del Requisito
- Datos básicos del requisito o user story
- Contexto y stakeholders involucrados
- Métricas de impacto (ROI, costos, beneficios)

#### Paso 2: Evaluación INVEST
- Evaluación completa de los 6 criterios
- Ayuda contextual específica por rol
- Cálculo automático de score

#### Paso 3: Clasificación MoSCoW
- Respuesta a criterios de priorización
- Clasificación automática con confianza
- Validación de distribución

#### Paso 4: Detección de Inconsistencias
El sistema detecta automáticamente:
- **Alta calidad INVEST pero baja prioridad MoSCoW**
- **Baja calidad INVEST pero alta prioridad MoSCoW**
- **Conflictos entre evaluadores** (si hay múltiples evaluaciones)

#### Paso 5: Resumen Consolidado
- **Score INVEST** con breakdown por criterio
- **Clasificación MoSCoW** con justificación
- **Lista de inconsistencias** detectadas
- **Recomendaciones integradas** para resolver problemas
- **Plan de acción** con próximos pasos priorizados

**Cuándo usar la Evaluación Completa:**
- Requisitos críticos o complejos
- Cuando necesitas justificación completa
- Para requisitos con stakeholders múltiples
- Cuando hay dudas sobre prioridad vs calidad

### 5. Sistema de Reportes y Analytics
**Propósito:** Visualizar métricas del equipo y tendencias de calidad.

**Tipos de Reportes:**

#### Dashboard de Métricas
- **Distribución MoSCoW** - Gráfico de dona con porcentajes
- **Scores INVEST** - Histograma de puntuaciones
- **Tendencias temporales** - Evolución de calidad en el tiempo
- **Comparación por contexto** - Performance por dominio

#### Reportes por Filtros
**Filtros disponibles:**
- **Rango de fechas** - Últimos 30 días, trimestre, año
- **Rol del evaluador** - Ver métricas por rol específico
- **Contexto/Dominio** - Financiero, integración, frontend, etc.
- **Estado de evaluación** - Ready, refinement, rewrite

#### Analytics Avanzados
- **Accuracy de estimaciones** - Qué tan precisas son las evaluaciones
- **Patrones de problemas** - Criterios que fallan más frecuentemente
- **Velocity de mejora** - Cómo mejora la calidad en el tiempo
- **Hotspots de riesgo** - Áreas que requieren más atención

**Exportación de Reportes:**
- **JSON** - Para integración con otras herramientas
- **CSV** - Para análisis en Excel
- **Imágenes** - Gráficos para presentaciones
- **PDF** - Reportes ejecutivos (opcional)

### 6. Sistema de Ayuda Contextual
**Propósito:** Guiar a los usuarios con ejemplos específicos y mejores prácticas.

**Tipos de Ayuda:**

#### Ayuda por Criterio
Cada criterio INVEST incluye:
- **Descripción detallada** con contexto
- **Guía de puntuación** (0-3 puntos) con ejemplos
- **Casos de uso específicos** por dominio
- **Errores comunes** y cómo evitarlos
- **Tips prácticos** para evaluación

#### Ayuda Contextual por Rol
**Product Owner:**
- Enfoque en valor de negocio
- Ejemplos de ROI y métricas
- Guías de priorización

**Developer:**
- Consideraciones técnicas
- Dependencias y APIs
- Estimación de esfuerzo

**Architect:**
- Impacto arquitectural
- Patrones y estándares
- Deuda técnica

#### Biblioteca de Conocimiento
- **Artículos** sobre mejores prácticas
- **Casos de estudio** reales
- **Templates** para diferentes industrias
- **FAQ** con preguntas frecuentes
- **Glosario** de términos técnicos

**Cómo acceder a la ayuda:**
1. **Íconos de ayuda (?)** junto a cada campo
2. **Menú de ayuda** en la navegación principal
3. **Búsqueda** por palabra clave o tema
4. **Tours guiados** para nuevos usuarios

## Flujos de Trabajo Recomendados

### Para Product Owners
1. **Inicio de Sprint:**
   - Evaluar user stories con INVEST
   - Priorizar backlog con MoSCoW
   - Generar reporte para stakeholders

2. **Durante el Sprint:**
   - Revisar evaluaciones de stories nuevas
   - Ajustar prioridades según feedback
   - Monitorear métricas de calidad

3. **Retrospectiva:**
   - Analizar tendencias de calidad
   - Identificar patrones de problemas
   - Planificar mejoras para próximo sprint

### Para Equipos de Desarrollo
1. **Planning:**
   - Validar que stories cumplen INVEST
   - Identificar dependencias y riesgos
   - Estimar con mayor precisión

2. **Refinement:**
   - Usar recomendaciones para mejorar stories
   - Dividir stories grandes (criterio Small)
   - Clarificar criterios de aceptación (Testable)

3. **Review:**
   - Evaluar calidad de entregables
   - Documentar lecciones aprendidas
   - Actualizar criterios de evaluación

### Para Scrum Masters
1. **Facilitación:**
   - Guiar sesiones de evaluación grupal
   - Resolver conflictos en priorizaciones
   - Asegurar que el proceso se sigue

2. **Métricas:**
   - Monitorear velocity vs calidad
   - Identificar impedimentos recurrentes
   - Reportar métricas a management

3. **Mejora Continua:**
   - Analizar efectividad del proceso
   - Proponer ajustes en criterios
   - Capacitar al equipo en mejores prácticas

## Mejores Prácticas Generales

### Evaluación Efectiva
1. **Sé objetivo** - Usa criterios específicos, no intuición
2. **Busca consenso** - Evalúa en equipo cuando sea posible
3. **Usa ejemplos** - Consulta la ayuda contextual frecuentemente
4. **Documenta decisiones** - Guarda justificaciones para referencia
5. **Revisa regularmente** - Las evaluaciones pueden cambiar con el tiempo

### Priorización Consistente
1. **Define criterios claros** - Qué significa realmente MUST vs SHOULD
2. **Considera el contexto** - La prioridad puede variar por release
3. **Valida con stakeholders** - Asegura alineación organizacional
4. **Mantén balance** - Evita que todo sea MUST
5. **Revisa distribución** - Usa las alertas del sistema

### Uso de Reportes
1. **Revisa tendencias** - No solo métricas puntuales
2. **Identifica patrones** - Qué criterios fallan más frecuentemente
3. **Actúa sobre insights** - Usa los datos para mejorar procesos
4. **Comparte resultados** - Transparencia con stakeholders
5. **Ajusta criterios** - Evoluciona el proceso basado en datos

### Gestión de Datos
1. **Backup regular** - Exporta datos importantes
2. **Limpieza periódica** - Elimina evaluaciones obsoletas
3. **Configuración consistente** - Mantén criterios estables
4. **Versionado** - Documenta cambios en configuraciones
5. **Acceso controlado** - Define quién puede modificar qué

## Solución de Problemas Comunes

### Problemas de Evaluación

**"No sé cómo puntuar un criterio"**
- Consulta la ayuda contextual (ícono ?)
- Revisa ejemplos específicos para tu dominio
- Pregunta a colegas con experiencia
- Usa la biblioteca de conocimiento

**"Mis evaluaciones son inconsistentes"**
- Define criterios específicos para tu contexto
- Usa ejemplos concretos como referencia
- Evalúa en equipo para calibrar criterios
- Revisa evaluaciones anteriores similares

**"El score INVEST parece incorrecto"**
- Verifica que todos los criterios están evaluados
- Revisa si el contexto y rol afectan los pesos
- Consulta el breakdown detallado por criterio
- Valida que entiendes cada nivel de puntuación

### Problemas de Priorización

**"Todo parece MUST Have"**
- Pregúntate: ¿Realmente falla el sistema sin esto?
- Considera workarounds temporales
- Evalúa el impacto real vs percibido
- Consulta con stakeholders sobre trade-offs

**"La distribución está desbalanceada"**
- Revisa si algunos MUST pueden ser SHOULD
- Considera dividir el alcance en múltiples releases
- Valida criterios con stakeholders clave
- Usa las recomendaciones automáticas del sistema

**"Hay conflictos entre evaluadores"**
- Organiza sesión de calibración grupal
- Define criterios específicos para tu contexto
- Usa ejemplos concretos para alinear entendimiento
- Documenta decisiones para referencia futura

### Problemas Técnicos

**"Los datos no se guardan"**
- Verifica que localStorage está habilitado
- Revisa si hay espacio suficiente en el navegador
- Intenta en modo incógnito para descartar extensiones
- Exporta datos como backup

**"La aplicación es lenta"**
- Limpia datos antiguos innecesarios
- Cierra otras pestañas del navegador
- Verifica conexión a internet para CDNs
- Actualiza el navegador a la última versión

**"Los gráficos no se muestran"**
- Verifica que JavaScript está habilitado
- Revisa la consola del navegador por errores
- Intenta recargar la página
- Prueba en otro navegador

## Configuración y Personalización

### Configuración por Rol
Cada rol puede tener:
- **Pesos específicos** para criterios INVEST
- **Preguntas contextuales** adicionales
- **Ejemplos relevantes** a su responsabilidad
- **Métricas personalizadas** en reportes

### Configuración por Contexto
Cada contexto (Financiero, Integración, etc.) incluye:
- **Criterios específicos** del dominio
- **Ejemplos relevantes** al contexto
- **Estándares de compliance** aplicables
- **Métricas especializadas**

### Personalización de la Interfaz
- **Temas de color** para diferentes equipos
- **Configuración de navegación** según roles
- **Dashboards personalizados** por usuario
- **Notificaciones configurables**

## Integración con Otras Herramientas

### Exportación de Datos
- **Jira:** Exportar evaluaciones como custom fields
- **Azure DevOps:** Integrar con work items
- **Excel:** Análisis avanzado con datos CSV
- **PowerBI:** Dashboards ejecutivos

### APIs Futuras (Post-MVP)
- **REST API** para integración programática
- **Webhooks** para notificaciones automáticas
- **SSO Integration** para autenticación corporativa
- **Audit Trails** para compliance

Este manual proporciona una guía completa para usar efectivamente el Sistema de Evaluación INVEST + MoSCoW, desde funcionalidades básicas hasta flujos de trabajo avanzados y solución de problemas.