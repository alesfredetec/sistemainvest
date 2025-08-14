# **Evaluación INVEST + MoSCoW** 

Sistema de Evaluación INVEST + MoSCoW está diseñado para facilitar este proceso, ofreciendo evaluación INVEST con scoring automático y clasificación MoSCoW con recomendaciones.

Para evaluar historias de usuario de forma detallada, utilizando el sistema de Evaluación INVEST + MoSCoW, se deben considerar una serie de preguntas específicas y criterios de validación para cada una de las características INVEST. Este sistema está diseñado para sistemas financieros y asigna responsabilidades claras a diferentes roles.

A continuación, se detallan las preguntas y opciones de evaluación para cada criterio INVEST:

### **Sistema de Scoring y Umbrales de Calidad INVEST**
El sistema de evaluación asigna un puntaje a cada criterio INVEST basado en la completitud de las tareas asociadas.

*   **Criterios de Evaluación**:
    *   **🔴 OBLIGATORIO**: Crítico para el éxito, debe completarse al 100%.
    *   **🟡 CONDICIONAL**: Requerido bajo ciertas condiciones específicas.
    *   **🟢 OPCIONAL**: Mejora la calidad, pero no es crítico.
    *   **⚫ NO APLICA**: No relevante para el tipo de funcionalidad.

*   **Cálculo de Completitud**:
    *   **INVEST Score** = (Suma de pesos completados / Suma de pesos aplicables) × 100.
    *   **Umbral mínimo** = 85% para proceder a sprint.
    *   **Umbral óptimo** = 95% para funcionalidades críticas financieras.

*   **Umbrales de Calidad Generales**:
    *   **🔴 Crítico**: < 70% - Bloquear sprint, refinamiento obligatorio.
    *   **🟡 En Riesgo**: 70-84% - Revisión con Product Owner (PO) y Líder Técnico.
    *   **🟢 Aceptable**: 85-94% - Proceder con monitoreo.
    *   **⭐ Óptimo**: ≥ 95% - Proceder sin restricciones.

Los ítems marcados como "NO APLICA" se excluyen automáticamente del cálculo, y los CONDICIONALES se evalúan automáticamente según el contexto.

---

### **🔸 I - INDEPENDENT (INDEPENDIENTE)**
Una historia de usuario es independiente si puede desarrollarse sin depender de otras.

**Peso Total: 100 pts | Mínimo Requerido: 85 pts**

*   **👤 ANALISTA FUNCIONAL** (30 pts totales)
    *   **🔴 OBLIGATORIO - Mapeo de procesos de negocio (8 pts)**
        *   ¿Se identifica el proceso principal (pagos/wallet/QR/POS)? (2 pts)
        *   ¿Se mapean los inputs del proceso? (2 pts)
        *   ¿Se mapean los outputs del proceso? (2 pts)
        *   ¿Se documentan los estados del proceso? (2 pts)
        *   *Condición*: Siempre obligatorio para funcionalidades financieras.
        *   *Verificación*: Diagrama de proceso validado por stakeholder.
    *   **🔴 OBLIGATORIO - Análisis de dependencias funcionales (10 pts)**
        *   ¿Se identifican dependencias upstream (que consume)? (3 pts)
        *   ¿Se identifican dependencias downstream (que lo consume)? (3 pts)
        *   ¿Se evalúa la criticidad de cada dependencia? (2 pts)
        *   ¿Se definen fallbacks para dependencias críticas? (2 pts)
        *   *Condición*: Obligatorio para todas las funcionalidades.
        *   *Verificación*: Matriz de dependencias aprobada.
    *   **🟡 CONDICIONAL - Validación con stakeholders (6 pts)**
        *   ¿Se realizó una sesión con el Product Owner? (2 pts)
        *   ¿Se realizó una sesión con usuarios finales (si aplica)? (2 pts)
        *   ¿Se obtuvo aprobación documentada de independencia funcional? (2 pts).
        *   *Condición*: Obligatorio si impacta >1 área de negocio.
        *   *Verificación*: Actas de reunión firmadas.
    *   **🔴 OBLIGATORIO - Identificación de datos compartidos (4 pts)**
        *   ¿Se catalogan entidades de datos propias? (2 pts)
        *   ¿Se identifican datos compartidos con otros módulos? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Diagrama de entidades validado.
    *   **🟢 OPCIONAL - Definición de interfaces de negocio (2 pts)**
        *   ¿Se especifican contratos funcionales? (1 pt)
        *   ¿Se definen SLAs de proceso? (1 pt)
        *   *Condición*: Opcional, mejora la documentación.
        *   *Verificación*: Documentos de interface disponibles.
*   **👤 LÍDER TÉCNICO** (35 pts totales)
    *   **🔴 OBLIGATORIO - Análisis de acoplamiento técnico (12 pts)**
        *   ¿Se evalúa el acoplamiento de datos (tight/loose)? (3 pts)
        *   ¿Se evalúa el acoplamiento de funciones? (3 pts)
        *   ¿Se evalúa el acoplamiento temporal (sync/async)? (3 pts)
        *   ¿Se documentan estrategias de desacoplamiento? (3 pts)
        *   *Condición*: Obligatorio para todas las funcionalidades.
        *   *Verificación*: Reporte de análisis de acoplamiento.
    *   **🔴 OBLIGATORIO - Evaluación de APIs compartidas (10 pts)**
        *   ¿Se identifican APIs externas críticas (Coelsa/Visa)? (3 pts)
        *   ¿Se evalúan SLAs y disponibilidad? (3 pts)
        *   ¿Se definen estrategias de contingencia? (2 pts)
        *   ¿Se implementan circuit breakers? (2 pts)
        *   *Condición*: Obligatorio si usa APIs externas.
        *   *Verificación*: Documento de APIs y contingencias.
    *   **🟡 CONDICIONAL - Validación de recursos compartidos (8 pts)**
        *   ¿Se evalúa el uso de base de datos compartida? (2 pts)
        *   ¿Se evalúa el uso de cache compartido (Redis)? (2 pts)
        *   ¿Se evalúa el uso de message queues compartidos? (2 pts)
        *   ¿Se documenta la estrategia de aislamiento? (2 pts)
        *   *Condición*: Obligatorio si comparte recursos.
        *   *Verificación*: Plan de aislamiento de recursos.
    *   **🔴 OBLIGATORIO - Análisis de deployment independiente (3 pts)**
        *   ¿Se confirma que el deployment independiente es posible? (1 pt)
        *   ¿Se valida el rollback independiente? (1 pt)
        *   ¿Se documenta el procedimiento de deployment? (1 pt)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Procedimiento de deployment documentado.
    *   **🟢 OPCIONAL - Evaluación de transacciones distribuidas (2 pts)**
        *   ¿Se identifican transacciones distribuidas necesarias? (1 pt)
        *   ¿Se evalúan alternativas (Saga pattern)? (1 pt)
        *   *Condición*: Solo si requiere transacciones distribuidas.
        *   *Verificación*: Análisis de transacciones documentado.
*   **👤 ARQUITECTO DE SOFTWARE** (25 pts totales)
    *   **🔴 OBLIGATORIO - Definición de bounded context (10 pts)**
        *   ¿Se definen límites del dominio usando DDD? (3 pts)
        *   ¿Se identifican aggregates del dominio? (3 pts)
        *   ¿Se definen domain events? (2 pts)
        *   ¿Se valida con el experto de dominio? (2 pts)
        *   *Condición*: Obligatorio para arquitectura DDD.
        *   *Verificación*: Modelo de dominio documentado.
    *   **🔴 OBLIGATORIO - Diseño de eventos de dominio (8 pts)**
        *   ¿Se identifican eventos que publica? (2 pts)
        *   ¿Se identifican eventos que consume? (2 pts)
        *   ¿Se define el schema de eventos? (2 pts)
        *   ¿Se documenta el event sourcing (si aplica)? (2 pts)
        *   *Condición*: Obligatorio para arquitectura event-driven.
        *   *Verificación*: Catálogo de eventos documentado.
    *   **🟡 CONDICIONAL - Patrón Saga vs Transacciones (4 pts)**
        *   ¿Se evalúa la necesidad del patrón Saga? (2 pts)
        *   ¿Se diseñan compensating actions? (2 pts)
        *   *Condición*: Solo si requiere transacciones complejas.
        *   *Verificación*: Diseño de Saga documentado.
    *   **🟢 OPCIONAL - API Gateway configuration (2 pts)**
        *   ¿Se configuran routing rules? (1 pt)
        *   ¿Se configuran rate limiting? (1 pt)
        *   *Condición*: Opcional, mejora la gestión.
        *   *Verificación*: Configuración de gateway.
    *   **🟢 OPCIONAL - Service mesh design (1 pt)**
        *   ¿Se configuran service mesh policies? (1 pt)
        *   *Condición*: Solo si usa service mesh.
        *   *Verificación*: Políticas configuradas.
*   **👤 DESARROLLADOR** (10 pts totales)
    *   **🔴 OBLIGATORIO - Implementación de interfaces (4 pts)**
        *   ¿Se crean abstracciones para dependencias externas? (2 pts)
        *   ¿Se implementan interfaces con DI? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Código de interfaces implementado.
    *   **🔴 OBLIGATORIO - Inyección de dependencias (3 pts)**
        *   ¿Se configura el DI container (.NET Core)? (2 pts)
        *   ¿Se documenta la configuración? (1 pt)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Configuración DI funcional.
    *   **🔴 OBLIGATORIO - Circuit breaker patterns (3 pts)**
        *   ¿Se implementan Polly policies? (2 pts)
        *   ¿Se configuran timeouts y retries? (1 pt)
        *   *Condición*: Obligatorio si usa servicios externos.
        *   *Verificación*: Políticas Polly implementadas.

---

### **🔸 N - NEGOTIABLE (NEGOCIABLE)**
Los detalles de la historia pueden refinarse durante el sprint, centrándose en el "QUÉ" más que en el "CÓMO".

**Peso Total: 100 pts | Mínimo Requerido: 70 pts**

*   **👤 PRODUCT OWNER / NEGOCIO** (40 pts totales)
    *   **🔴 OBLIGATORIO - Priorización de features (15 pts)**
        *   ¿Se definen Must Have features? (5 pts)
        *   ¿Se definen Should Have features? (5 pts)
        *   ¿Se definen Could Have features? (3 pts)
        *   ¿Se definen Won't Have features (para este sprint)? (2 pts)
        *   *Condición*: Siempre obligatorio usando MoSCoW.
        *   *Verificación*: Lista MoSCoW aprobada.
    *   **🔴 OBLIGATORIO - Criterios de aceptación flexibles (12 pts)**
        *   ¿Se redactan criterios core (no negociables)? (4 pts)
        *   ¿Se redactan criterios secundarios (negociables)? (4 pts)
        *   ¿Se definen criterios de fallback? (2 pts)
        *   ¿Se establecen umbrales de aceptación? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Criterios categorizados y aprobados.
    *   **🟡 CONDICIONAL - Feedback loops definidos (8 pts)**
        *   ¿Se definen checkpoints de revisión? (3 pts)
        *   ¿Se establecen canales de feedback? (3 pts)
        *   ¿Se planifican sesiones de demo? (2 pts)
        *   *Condición*: Obligatorio para funcionalidades >5 story points.
        *   *Verificación*: Calendario de feedback establecido.
    *   **🟢 OPCIONAL - Trade-offs de negocio (3 pts)**
        *   ¿Se documentan trade-offs aceptables? (2 pts)
        *   ¿Se definen criterios de decisión? (1 pt)
        *   *Condición*: Opcional, mejora la flexibilidad.
        *   *Verificación*: Documento de trade-offs.
    *   **🟡 CONDICIONAL - Regulatory constraints (2 pts)**
        *   ¿Se identifican aspectos no negociables (PCI DSS)? (1 pt)
        *   ¿Se documenta el compliance requerido? (1 pt)
        *   *Condición*: Obligatorio para funcionalidades financieras.
        *   *Verificación*: Lista de constraints regulatorios.
*   **👤 ANALISTA FUNCIONAL** (30 pts totales)
    *   **🔴 OBLIGATORIO - User stories refinables (12 pts)**
        *   ¿Se escriben historias con formato estándar? (3 pts)
        *   ¿Se incluye contexto de refinamiento posible? (3 pts)
        *   ¿Se definen criterios de división? (3 pts)
        *   ¿Se establecen prioridades internas? (3 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: User stories formateadas correctamente.
    *   **🔴 OBLIGATORIO - Acceptance criteria evolution (10 pts)**
        *   ¿Se escriben criterios en formato Given-When-Then? (3 pts)
        *   ¿Se incluyen variaciones permitidas? (3 pts)
        *   ¿Se definen métricas de aceptación? (2 pts)
        *   ¿Se establecen rangos aceptables? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Criterios evolutivos documentados.
    *   **🟡 CONDICIONAL - Prototype validation (5 pts)**
        *   ¿Se planifica un prototipo de validación? (3 pts)
        *   ¿Se definen hipótesis a validar? (2 pts)
        *   *Condición*: Obligatorio para funcionalidades nuevas/complejas.
        *   *Verificación*: Plan de prototipado.
    *   **🟢 OPCIONAL - Alternative flows (2 pts)**
        *   ¿Se identifican flujos alternativos? (1 pt)
        *   ¿Se prioriza su implementación? (1 pt)
        *   *Condición*: Opcional, mejora la robustez.
        *   *Verificación*: Documentación de flujos alternativos.
    *   **🟢 OPCIONAL - Progressive disclosure (1 pt)**
        *   ¿Se planifica la entrega por fases? (1 pt)
        *   *Condición*: Opcional para funcionalidades complejas.
        *   *Verificación*: Plan de entrega por fases.
*   **👤 DISEÑADOR TÉCNICO** (20 pts totales)
    *   **🔴 OBLIGATORIO - Modular design (8 pts)**
        *   ¿Se diseñan componentes modulares? (3 pts)
        *   ¿Se definen interfaces entre módulos? (3 pts)
        *   ¿Se documentan dependencias entre módulos? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Diseño modular documentado.
    *   **🟡 CONDICIONAL - Extension points (6 pts)**
        *   ¿Se identifican puntos de extensión futuros? (3 pts)
        *   ¿Se diseñan interfaces extensibles? (3 pts)
        *   *Condición*: Obligatorio para plataformas/frameworks.
        *   *Verificación*: Puntos de extensión documentados.
    *   **🟢 OPCIONAL - Configuration-driven features (4 pts)**
        *   ¿Se identifican features configurables? (2 pts)
        *   ¿Se diseña un sistema de configuración? (2 pts)
        *   *Condición*: Opcional, mejora la flexibilidad.
        *   *Verificación*: Sistema de configuración diseñado.
    *   **🟢 OPCIONAL - Database schema flexibility (2 pts)**
        *   ¿Se diseña un esquema evolutivo? (1 pt)
        *   ¿Se planifican estrategias de migración? (1 pt)
        *   *Condición*: Opcional para esquemas estables.
        *   *Verificación*: Estrategia de evolución de schema.
*   **👤 DESARROLLADOR** (10 pts totales)
    *   **🔴 OBLIGATORIO - Clean code practices (4 pts)**
        *   ¿Se aplican principios SOLID? (2 pts)
        *   ¿Se implementa código legible y mantenible? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Code review aprobado.
    *   **🟡 CONDICIONAL - Strategy pattern implementation (3 pts)**
        *   ¿Se implementa el patrón strategy donde aplica? (2 pts)
        *   ¿Se documentan estrategias alternativas? (1 pt)
        *   *Condición*: Solo si hay múltiples algoritmos posibles.
        *   *Verificación*: Patrón strategy implementado.
    *   **🟢 OPCIONAL - Feature flags (2 pts)**
        *   ¿Se implementan feature toggles? (1 pt)
        *   ¿Se configura el sistema de flags? (1 pt)
        *   *Condición*: Opcional, mejora la flexibilidad de deployment.
        *   *Verificación*: Sistema de feature flags funcional.
    *   **🟢 OPCIONAL - Comprehensive logging (1 pt)**
        *   ¿Se implementa logging detallado con Serilog? (1 pt)
        *   *Condición*: Opcional, mejora el debugging.
        *   *Verificación*: Logs implementados correctamente.

---

### **🔸 V - VALUABLE (VALIOSA)**
Una historia de usuario es valiosa si entrega un valor tangible al usuario o negocio.

**Peso Total: 100 pts | Mínimo Requerido: 90 pts**

*   **👤 PRODUCT OWNER / NEGOCIO** (50 pts totales)
    *   **🔴 OBLIGATORIO - ROI calculation (20 pts)**
        *   ¿Se calcula la inversión total estimada? (5 pts)
        *   ¿Se estiman los ingresos/ahorros generados? (5 pts)
        *   ¿Se calcula el tiempo de recuperación (payback)? (5 pts)
        *   ¿Se definen métricas de éxito? (3 pts)
        *   ¿Se establece el timeframe de evaluación? (2 pts)
        *   *Condición*: Siempre obligatorio para funcionalidades financieras.
        *   *Verificación*: Business case con ROI calculado.
    *   **🔴 OBLIGATORIO - KPIs definition (15 pts)**
        *   ¿Se definen KPIs de conversión? (4 pts)
        *   ¿Se definen KPIs de volumen transaccional? (4 pts)
        *   ¿Se definen KPIs de tiempo de respuesta? (3 pts)
        *   ¿Se definen KPIs de satisfacción del usuario? (2 pts)
        *   ¿Se establecen baselines actuales? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Dashboard de KPIs definido.
    *   **🔴 OBLIGATORIO - Business case validation (10 pts)**
        *   ¿Se valida el problema de negocio real? (3 pts)
        *   ¿Se confirma que la solución aborda el problema? (3 pts)
        *   ¿Se valida con stakeholders clave? (2 pts)
        *   ¿Se obtiene aprobación formal? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Business case aprobado por stakeholders.
    *   **🟡 CONDICIONAL - Competitive advantage (3 pts)**
        *   ¿Se analiza la ventaja competitiva? (2 pts)
        *   ¿Se documentan los diferenciadores? (1 pt)
        *   *Condición*: Obligatorio para funcionalidades de diferenciación.
        *   *Verificación*: Análisis competitivo documentado.
    *   **🟢 OPCIONAL - Customer impact assessment (2 pts)**
        *   ¿Se evalúa el impacto en la experiencia del cliente? (1 pt)
        *   ¿Se proyectan mejoras en la satisfacción? (1 pt)
        *   *Condición*: Opcional, mejora la justificación.
        *   *Verificación*: Análisis de impacto al cliente.
*   **👤 ANALISTA FUNCIONAL** (25 pts totales)
    *   **🔴 OBLIGATORIO - User journey improvement (10 pts)**
        *   ¿Se mapea el journey actual del usuario? (3 pts)
        *   ¿Se diseña el journey mejorado? (3 pts)
        *   ¿Se identifican puntos de dolor eliminados? (2 pts)
        *   ¿Se cuantifican mejoras en la experiencia? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Journey maps antes/después documentados.
    *   **🔴 OBLIGATORIO - Process efficiency gains (8 pts)**
        *   ¿Se identifican ineficiencias actuales? (3 pts)
        *   ¿Se cuantifican mejoras de eficiencia? (3 pts)
        *   ¿Se documentan nuevos procesos optimizados? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Análisis de eficiencia de procesos.
    *   **🟡 CONDICIONAL - Error reduction (4 pts)**
        *   ¿Se identifican errores actuales en transacciones? (2 pts)
        *   ¿Se proyecta la reducción de errores? (2 pts)
        *   *Condición*: Obligatorio si aborda problemas de calidad.
        *   *Verificación*: Análisis de reducción de errores.
    *   **🟢 OPCIONAL - Operational cost reduction (2 pts)**
        *   ¿Se identifican ahorros operacionales? (1 pt)
        *   ¿Se cuantifican ahorros proyectados? (1 pt)
        *   *Condición*: Opcional, mejora el business case.
        *   *Verificación*: Análisis de ahorros operacionales.
    *   **🟢 OPCIONAL - Compliance value (1 pt)**
        *   ¿Se evalúan mejoras en el cumplimiento regulatorio? (1 pt)
        *   *Condición*: Opcional para funcionalidades de compliance.
        *   *Verificación*: Análisis de valor de compliance.
*   **👤 LÍDER TÉCNICO** (15 pts totales)
    *   **🟡 CONDICIONAL - Performance impact (6 pts)**
        *   ¿Se evalúan mejoras en performance? (3 pts)
        *   ¿Se cuantifican mejoras en concurrencia? (3 pts)
        *   *Condición*: Obligatorio si aborda problemas de performance.
        *   *Verificación*: Benchmarks de performance.
    *   **🟡 CONDICIONAL - Scalability value (4 pts)**
        *   ¿Se evalúan mejoras en escalabilidad? (2 pts)
        *   ¿Se proyecta la capacidad futura? (2 pts)
        *   *Condición*: Obligatorio para funcionalidades de alto volumen.
        *   *Verificación*: Análisis de escalabilidad.
    *   **🟢 OPCIONAL - Maintenance cost reduction (3 pts)**
        *   ¿Se evalúa la reducción de costos de mantenimiento? (2 pts)
        *   ¿Se proyectan ahorros a largo plazo? (1 pt)
        *   *Condición*: Opcional, mejora el business case técnico.
        *   *Verificación*: Análisis de costos de mantenimiento.
    *   **🟢 OPCIONAL - Technical debt reduction (2 pts)**
        *   ¿Se identifica deuda técnica eliminada? (1 pt)
        *   ¿Se cuantifica el beneficio de eliminación? (1 pt)
        *   *Condición*: Opcional si aborda deuda técnica.
        *   *Verificación*: Análisis de deuda técnica.
*   **👤 ARQUITECTO DE SOFTWARE** (10 pts totales)
    *   **🟡 CONDICIONAL - Architectural value (4 pts)**
        *   ¿Se evalúa la contribución a la arquitectura general? (2 pts)
        *   ¿Se documentan mejoras arquitecturales? (2 pts)
        *   *Condición*: Obligatorio para cambios arquitecturales significativos.
        *   *Verificación*: Análisis de impacto arquitectural.
    *   **🟡 CONDICIONAL - Reusability assessment (3 pts)**
        *   ¿Se identifican componentes reutilizables? (2 pts)
        *   ¿Se proyecta el valor de reutilización? (1 pt)
        *   *Condición*: Obligatorio para componentes de plataforma.
        *   *Verificación*: Análisis de reutilización.
    *   **🟢 OPCIONAL - Platform value (2 pts)**
        *   ¿Se evalúa la contribución a las capacidades de la plataforma? (1 pt)
        *   ¿Se documentan los habilitadores para el futuro? (1 pt)
        *   *Condición*: Opcional para funcionalidades de plataforma.
        *   *Verificación*: Análisis de valor de plataforma.
    *   **🟢 OPCIONAL - Evolution enablement (1 pt)**
        *   ¿Se evalúa la facilitación de evoluciones futuras? (1 pt)
        *   *Condición*: Opcional, valor a largo plazo.
        *   *Verificación*: Análisis de capacidad evolutiva.

---

### **🔸 E - ESTIMABLE (ESTIMABLE)**
El equipo puede estimar el esfuerzo con confianza.

**Peso Total: 100 pts | Mínimo Requerido: 95 pts**

*   **👤 PRODUCT OWNER / NEGOCIO** (20 pts totales)
    *   **🔴 OBLIGATORIO - Business complexity assessment (8 pts)**
        *   ¿Se evalúa la complejidad de reglas financieras (Simple/Media/Alta)? (3 pts)
        *   ¿Se cataloga el número de reglas de negocio? (3 pts)
        *   ¿Se identifican excepciones y casos especiales? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Assessment de complejidad documentado.
    *   **🔴 OBLIGATORIO - Regulatory complexity (6 pts)**
        *   ¿Se evalúa el impacto PCI DSS (Nivel 1-4)? (3 pts)
        *   ¿Se evalúan los controles OWASP requeridos? (2 pts)
        *   ¿Se identifican otros compliance necesarios? (1 pt)
        *   *Condición*: Obligatorio para funcionalidades financieras.
        *   *Verificación*: Análisis de compliance completado.
    *   **🔴 OBLIGATORIO - Integration complexity (4 pts)**
        *   ¿Se evalúa la complejidad de integraciones PSPs? (2 pts)
        *   ¿Se catalogan las APIs externas necesarias? (2 pts)
        *   *Condición*: Obligatorio si requiere integraciones.
        *   *Verificación*: Matriz de integraciones documentada.
    *   **🟢 OPCIONAL - Data volume estimation (2 pts)**
        *   ¿Se estima el volumen transaccional? (1 pt)
        *   ¿Se proyecta el crecimiento de datos? (1 pt)
        *   *Condición*: Opcional, mejora la estimación técnica.
        *   *Verificación*: Proyecciones de volumen.
*   **👤 ANALISTA FUNCIONAL** (25 pts totales)
    *   **🔴 OBLIGATORIO - Functional points analysis (10 pts)**
        *   ¿Se cuentan External Inputs (EI)? (3 pts)
        *   ¿Se cuentan External Outputs (EO)? (3 pts)
        *   ¿Se cuentan External Inquiries (EQ)? (2 pts)
        *   ¿Se aplica el factor de complejidad? (2 pts)
        *   *Condición*: Siempre obligatorio para sizing formal.
        *   *Verificación*: Análisis FP documentado.
    *   **🔴 OBLIGATORIO - User story decomposition (8 pts)**
        *   ¿Se dividen en historias <8 story points? (3 pts)
        *   ¿Se valida la independencia de sub-historias? (3 pts)
        *   ¿Se asegura el valor incremental? (2 pts)
        *   *Condición*: Obligatorio para historias >13 story points.
        *   *Verificación*: Descomposición aprobada por PO.
    *   **🔴 OBLIGATORIO - Business rules complexity (5 pts)**
        *   ¿Se catalogan reglas por tipo (validación/cálculo/proceso)? (3 pts)
        *   ¿Se evalúa la complejidad de cada regla (1-5)? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Catálogo de reglas con complejidad.
    *   **🟢 OPCIONAL - Validation logic complexity (2 pts)**
        *   ¿Se identifican validaciones complejas? (1 pt)
        *   ¿Se estima el esfuerzo de validación? (1 pt)
        *   *Condición*: Opcional para validaciones estándar.
        *   *Verificación*: Análisis de validaciones.
*   **👤 LÍDER TÉCNICO** (30 pts totales)
    *   **🔴 OBLIGATORIO - Technical complexity assessment (12 pts)**
        *   ¿Se aplica escala de complejidad (Fibonacci/T-shirt)? (4 pts)
        *   ¿Se evalúan algoritmos complejos necesarios? (4 pts)
        *   ¿Se identifican componentes técnicos nuevos? (2 pts)
        *   ¿Se consensua la estimación con el equipo técnico? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Planning poker completado.
    *   **🔴 OBLIGATORIO - Architecture impact evaluation (8 pts)**
        *   ¿Se evalúan cambios en la arquitectura existente? (3 pts)
        *   ¿Se identifican nuevos patrones requeridos? (3 pts)
        *   ¿Se evalúa el impacto en otros microservicios? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Assessment de impacto arquitectural.
    *   **🔴 OBLIGATORIO - Third-party integration effort (6 pts)**
        *   ¿Se estima el esfuerzo de integración de APIs externas? (3 pts)
        *   ¿Se evalúa el esfuerzo de testing de integración? (2 pts)
        *   ¿Se considera el tiempo de coordinación externa? (1 pt)
        *   *Condición*: Obligatorio si usa servicios externos.
        *   *Verificación*: Estimación de integraciones.
    *   **🟡 CONDICIONAL - Performance requirements impact (4 pts)**
        *   ¿Se evalúa el esfuerzo para cumplir SLAs? (2 pts)
        *   ¿Se estima el esfuerzo de optimización? (2 pts)
        *   *Condición*: Obligatorio si tiene SLAs específicos.
        *   *Verificación*: Análisis de performance requirements.
*   **👤 DISEÑADOR TÉCNICO** (15 pts totales)
    *   **🔴 OBLIGATORIO - Database design effort (6 pts)**
        *   ¿Se estima el esfuerzo de diseño de schema? (3 pts)
        *   ¿Se evalúa la complejidad de migraciones? (2 pts)
        *   ¿Se considera el esfuerzo de indexación? (1 pt)
        *   *Condición*: Siempre obligatorio si modifica BD.
        *   *Verificación*: Estimación de diseño DB.
    *   **🔴 OBLIGATORIO - API design complexity (5 pts)**
        *   ¿Se evalúa el número y complejidad de endpoints? (3 pts)
        *   ¿Se estima el esfuerzo de documentación OpenAPI? (2 pts)
        *   *Condición*: Siempre obligatorio para APIs.
        *   *Verificación*: Estimación de diseño API.
    *   **🟡 CONDICIONAL - Message queuing design (4 pts)**
        *   ¿Se evalúa la complejidad de eventos/mensajes? (2 pts)
        *   ¿Se estima la configuración MassTransit? (2 pts)
        *   *Condición*: Obligatorio si usa messaging.
        *   *Verificación*: Estimación de messaging design.
*   **👤 DESARROLLADOR SENIOR** (10 pts totales)
    *   **🔴 OBLIGATORIO - Coding effort estimation (5 pts)**
        *   ¿Se estiman las horas por componente/capa? (3 pts)
        *   ¿Se aplica el factor de complejidad personal? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Estimación detallada por desarrollador.
    *   **🔴 OBLIGATORIO - Unit testing effort (3 pts)**
        *   ¿Se estima el esfuerzo para >80% cobertura? (2 pts)
        *   ¿Se considera la complejidad de mocks? (1 pt)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Estimación de testing.
    *   **🟢 OPCIONAL - Documentation effort (2 pts)**
        *   ¿Se estima el tiempo de documentación técnica? (1 pt)
        *   ¿Se considera la documentación de APIs? (1 pt)
        *   *Condición*: Opcional según estándares del equipo.
        *   *Verificación*: Estimación de documentación.

---

### **🔸 S - SMALL (PEQUEÑA)**
La historia debe ser completable dentro de un sprint.

**Peso Total: 100 pts | Mínimo Requerido: 90 pts**

*   **👤 SCRUM MASTER / PMO** (30 pts totales)
    *   **🔴 OBLIGATORIO - Sprint capacity validation (12 pts)**
        *   ¿Se valida la capacity total del equipo (horas disponibles)? (4 pts)
        *   ¿Se consideran ausencias planificadas del sprint? (4 pts)
        *   ¿Se aplica el factor de foco (meetings, interrupciones)? (2 pts)
        *   ¿Se confirma que la estimación cabe en la capacity? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Cálculo de capacity vs demand.
    *   **🔴 OBLIGATORIO - Team velocity analysis (10 pts)**
        *   ¿Se calcula la velocity promedio de los últimos 3 sprints? (3 pts)
        *   ¿Se considera la variabilidad de velocity? (3 pts)
        *   ¿Se ajusta por la composición actual del equipo? (2 pts)
        *   ¿Se valida que los story points caben en la velocity? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Análisis de velocity documentado.
    *   **🟡 CONDICIONAL - Dependencies timeline (5 pts)**
        *   ¿Se mapean las dependencias externas críticas? (3 pts)
        *   ¿Se valida el timeline de dependencias? (2 pts)
        *   *Condición*: Obligatorio si tiene dependencias externas.
        *   *Verificación*: Timeline de dependencias.
    *   **🟢 OPCIONAL - Risk mitigation planning (2 pts)**
        *   ¿Se identifican riesgos que pueden extender el sprint? (1 pt)
        *   ¿Se planifican acciones de mitigación? (1 pt)
        *   *Condición*: Opcional para historias de bajo riesgo.
        *   *Verificación*: Plan de mitigación de riesgos.
    *   **🟢 OPCIONAL - Definition of Done compliance (1 pt)**
        *   ¿Se verifica que el DoD es alcanzable en el sprint? (1 pt)
        *   *Condición*: Opcional si el DoD está bien establecido.
        *   *Verificación*: Checklist de DoD validado.
*   **👤 PRODUCT OWNER / NEGOCIO** (25 pts totales)
    *   **🔴 OBLIGATORIO - MVP scope definition (10 pts)**
        *   ¿Se define la funcionalidad mínima viable? (4 pts)
        *   ¿Se valida que el MVP aporta valor? (3 pts)
        *   ¿Se confirma que el MVP es demostrable? (2 pts)
        *   ¿Se asegura que el MVP es deployable? (1 pt)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: MVP definition aprobada.
    *   **🔴 OBLIGATORIO - Must-have vs Nice-to-have (8 pts)**
        *   ¿Se categorizan todos los requisitos (MoSCoW)? (4 pts)
        *   ¿Se validan los Must-have con stakeholders? (2 pts)
        *   ¿Se planifican los Nice-to-have para sprints futuros? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Categorización MoSCoW completada.
    *   **🟡 CONDICIONAL - Progressive delivery (4 pts)**
        *   ¿Se planifican entregas incrementales? (2 pts)
        *   ¿Se definen criterios de progresión? (2 pts)
        *   *Condición*: Obligatorio para funcionalidades >8 story points.
        *   *Verificación*: Plan de entrega incremental.
    *   **🟢 OPCIONAL - User feedback points (2 pts)**
        *   ¿Se definen puntos de validación temprana? (1 pt)
        *   ¿Se planifican sesiones de feedback? (1 pt)
        *   *Condición*: Opcional, mejora la validación.
        *   *Verificación*: Plan de feedback definido.
    *   **🟢 OPCIONAL - Scope creep prevention (1 pt)**
        *   ¿Se establece un proceso de control de cambios? (1 pt)
        *   *Condición*: Opcional para equipos maduros.
        *   *Verificación*: Proceso de control de cambios.
*   **👤 ANALISTA FUNCIONAL** (20 pts totales)
    *   **🔴 OBLIGATORIO - User story splitting (8 pts)**
        *   ¿Se aplican técnicas INVEST para splitting? (3 pts)
        *   ¿Se mantiene el valor en cada historia dividida? (3 pts)
        *   ¿Se valida la independencia de historias resultantes? (2 pts)
        *   *Condición*: Obligatorio para historias >8 story points.
        *   *Verificación*: Historias divididas y validadas.
    *   **🔴 OBLIGATORIO - Acceptance criteria pruning (6 pts)**
        *   ¿Se identifican criterios esenciales vs opcionales? (3 pts)
        *   ¿Se difieren criterios no críticos? (3 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Criterios priorizados y diferidos.
    *   **🟡 CONDICIONAL - Edge cases prioritization (4 pts)**
        *   ¿Se catalogan casos edge identificados? (2 pts)
        *   ¿Se priorizan casos críticos vs diferibles? (2 pts)
        *   *Condición*: Obligatorio si se identificaron casos edge.
        *   *Verificación*: Priorización de casos edge.
    *   **🟢 OPCIONAL - Workflow simplification (2 pts)**
        *   ¿Se identifican simplificaciones posibles? (1 pt)
        *   ¿Se mantiene el valor core del flujo? (1 pt)
        *   *Condición*: Opcional para flujos complejos.
        *   *Verificación*: Flujos simplificados documentados.
*   **👤 LÍDER TÉCNICO** (15 pts totales)
    *   **🔴 OBLIGATORIO - Technical task breakdown (8 pts)**
        *   ¿Se dividen en tareas ≤8 horas cada una? (4 pts)
        *   ¿Se asignan tareas a desarrolladores? (2 pts)
        *   ¿Se valida que la suma total cabe en el sprint? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Task breakdown completado.
    *   **🟡 CONDICIONAL - Complexity reduction (4 pts)**
        *   ¿Se identifican simplificaciones técnicas posibles? (2 pts)
        *   ¿Se evalúan trade-offs calidad vs tiempo? (2 pts)
        *   *Condición*: Obligatorio si la complejidad es alta.
        *   *Verificación*: Plan de simplificación técnica.
    *   **🟢 OPCIONAL - Parallel development (2 pts)**
        *   ¿Se identifican tareas paralelizables? (1 pt)
        *   ¿Se planifica la coordinación entre desarrolladores? (1 pt)
        *   *Condición*: Opcional para equipos >2 desarrolladores.
        *   *Verificación*: Plan de desarrollo paralelo.
    *   **🟢 OPCIONAL - Technical debt management (1 pt)**
        *   ¿Se balancea la calidad técnica vs el tiempo? (1 pt)
        *   *Condición*: Opcional según políticas del equipo.
        *   *Verificación*: Decisiones de deuda técnica documentadas.
*   **👤 DESARROLLADOR** (10 pts totales)
    *   **🔴 OBLIGATORIO - Development task sizing (5 pts)**
        *   ¿Se confirma que cada tarea individual <8 horas? (3 pts)
        *   ¿Se valida la estimación personal vs el tiempo disponible? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Confirmación de sizing por desarrollador.
    *   **🟡 CONDICIONAL - Code reuse opportunities (3 pts)**
        *   ¿Se identifica código/componentes reutilizables? (2 pts)
        *   ¿Se planifica el refactoring para reutilización? (1 pt)
        *   *Condición*: Obligatorio si existe código similar.
        *   *Verificación*: Plan de reutilización identificado.
    *   **🟢 OPCIONAL - Incremental development (2 pts)**
        *   ¿Se planifican checkpoints de desarrollo? (1 pt)
        *   ¿Se definen entregables incrementales? (1 pt)
        *   *Condición*: Opcional, mejora el seguimiento.
        *   *Verificación*: Plan de desarrollo incremental.

---

### **🔸 T - TESTABLE (PROBABLE)**
Se puede verificar objetivamente si la historia está completa.

**Peso Total: 100 pts | Mínimo Requerido: 95 pts**

*   **👤 ANALISTA FUNCIONAL** (25 pts totales)
    *   **🔴 OBLIGATORIO - Given-When-Then format (10 pts)**
        *   ¿Están todos los criterios en formato GWT? (4 pts)
        *   ¿Están las precondiciones claramente definidas (Given)? (3 pts)
        *   ¿Están las acciones específicas definidas (When)? (2 pts)
        *   ¿Están los resultados esperados específicos (Then)? (1 pt)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: 100% criterios en formato GWT.
    *   **🔴 OBLIGATORIO - Measurable outcomes (8 pts)**
        *   ¿Están los resultados cuantificables definidos? (3 pts)
        *   ¿Están las métricas específicas establecidas? (3 pts)
        *   ¿Están los umbrales de aceptación numéricos? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Criterios cuantificables documentados.
    *   **🔴 OBLIGATORIO - Business rule verification (5 pts)**
        *   ¿Cada regla tiene un criterio específico? (3 pts)
        *   ¿Están los casos de prueba por regla definidos? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Mapping reglas-criterios completo.
    *   **🟢 OPCIONAL - Error scenarios coverage (2 pts)**
        *   ¿Se identifican escenarios de error? (1 pt)
        *   ¿Se definen criterios para el manejo de errores? (1 pt)
        *   *Condición*: Opcional para flujos simples.
        *   *Verificación*: Escenarios de error documentados.
*   **👤 TESTER / QA LEAD** (30 pts totales)
    *   **🔴 OBLIGATORIO - Test case design (12 pts)**
        *   ¿Se diseñan test cases para cada criterio de aceptación? (4 pts)
        *   ¿Se diseñan test cases para el happy path completo? (4 pts)
        *   ¿Se diseñan test cases para los casos edge principales? (2 pts)
        *   ¿Se diseñan test cases para las validaciones de entrada? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Suite de test cases completa.
    *   **🔴 OBLIGATORIO - Test data preparation (8 pts)**
        *   ¿Se preparan datos de prueba para casos positivos? (3 pts)
        *   ¿Se preparan datos de prueba para casos negativos? (3 pts)
        *   ¿Se preparan datos de prueba para casos límite? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Dataset de prueba completo.
    *   **🔴 OBLIGATORIO - Environment setup (6 pts)**
        *   ¿Está el ambiente de testing configurado? (3 pts)
        *   ¿Están los datos de referencia cargados? (2 pts)
        *   ¿Está la conectividad con servicios externos validada? (1 pt)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Ambiente de testing operativo.
    *   **🟡 CONDICIONAL - Security testing plan (4 pts)**
        *   ¿Existe un plan de testing OWASP Top 10? (2 pts)
        *   ¿Existe un plan de testing PCI DSS específico? (2 pts)
        *   *Condición*: Obligatorio para funcionalidades financieras.
        *   *Verificación*: Plan de security testing documentado.
*   **👤 DESARROLLADOR** (25 pts totales)
    *   **🔴 OBLIGATORIO - Unit tests implementation (10 pts)**
        *   ¿Se implementan tests unitarios con >80% cobertura de líneas? (4 pts)
        *   ¿Se implementan tests unitarios con >70% cobertura de branches? (3 pts)
        *   ¿Se implementan tests para todos los métodos públicos críticos? (2 pts)
        *   ¿Los tests son ejecutables en el pipeline CI/CD? (1 pt)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Reporte de cobertura >80%.
    *   **🔴 OBLIGATORIO - Integration tests (8 pts)**
        *   ¿Se implementan tests de integración con base de datos? (3 pts)
        *   ¿Se implementan tests de integración con servicios externos? (3 pts)
        *   ¿Se implementan tests de integración end-to-end críticos? (2 pts)
        *   *Condición*: Obligatorio si usa servicios externos o BD.
        *   *Verificación*: Suite de integration tests funcional.
    *   **🔴 OBLIGATORIO - API tests (5 pts)**
        *   ¿Se implementan tests de todos los endpoints críticos? (3 pts)
        *   ¿Se implementan tests de validación de contratos API? (2 pts)
        *   *Condición*: Obligatorio para APIs REST.
        *   *Verificación*: API tests automatizados.
    *   **🟢 OPCIONAL - Testable code architecture (2 pts)**
        *   ¿El código tiene inyección de dependencias? (1 pt)
        *   ¿Existen interfaces para componentes externos? (1 pt)
        *   *Condición*: Opcional, mejora la testabilidad.
        *   *Verificación*: Code review aprobado.
*   **👤 DevOps / INFRAESTRUCTURA** (10 pts totales)
    *   **🔴 OBLIGATORIO - CI/CD pipeline testing (5 pts)**
        *   ¿El pipeline ejecuta tests automáticamente? (3 pts)
        *   ¿El pipeline falla si los tests fallan? (2 pts)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Pipeline de CI/CD funcional.
    *   **🔴 OBLIGATORIO - Environment provisioning (3 pts)**
        *   ¿Los ambientes son provisionados automáticamente? (2 pts)
        *   ¿La configuración es consistente entre ambientes? (1 pt)
        *   *Condición*: Siempre obligatorio.
        *   *Verificación*: Provisioning automatizado funcional.
    *   **🟢 OPCIONAL - Performance monitoring (2 pts)**
        *   ¿Existe monitoring en ambientes de testing? (1 pt)
        *   ¿Están las baselines de performance establecidas? (1 pt)
        *   *Condición*: Opcional, mejora la observabilidad.
        *   *Verificación*: Monitoring configurado.
*   **👤 SECURITY ENGINEER** (10 pts totales)
    *   **🔴 OBLIGATORIO - OWASP Top 10 testing (5 pts)**
        *   ¿Se implementan tests automatizados para vulnerabilidades críticas? (3 pts)
        *   ¿Se implementan tests manuales para casos complejos? (2 pts)
        *   *Condición*: Obligatorio para funcionalidades web.
        *   *Verificación*: Suite de security tests.
    *   **🔴 OBLIGATORIO - PCI DSS compliance testing (4 pts)**
        *   ¿Se implementan tests de controles PCI DSS aplicables? (2 pts)
        *   ¿Se valida el manejo de datos sensibles? (2 pts)
        *   *Condición*: Obligatorio para funcionalidades financieras.
        *   *Verificación*: Compliance tests documentados.
    *   **🟢 OPCIONAL - Authentication/Authorization testing (1 pt)**
        *   ¿Se implementan tests de autenticación y autorización? (1 pt)
        *   *Condición*: Opcional si no maneja autenticación.
        *   *Verificación*: Tests de autenticación implementados.

---

Este enfoque detallado permite un análisis exhaustivo y una evaluación precisa de las historias de usuario, asegurando que cumplan con los altos estándares de calidad requeridos en sistemas financieros. El sistema web interactivo que mencionaste permite la evaluación INVEST con scoring automático y la persistencia local de datos para estas evaluaciones. Además, se puede personalizar el contenido de ayuda y los criterios INVEST para adaptarlos a necesidades específicas.

 -------------
 

# **MoSCoW procedimientos y validaciones** ##

## 1. Introducción
    Esta guía es un manual de procedimientos y validaciones diseñado para evaluar la calidad de las historias de usuario y priorizar requisitos de negocio utilizando los frameworks INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable) y MoSCoW (Must Have, Should Have, Could Have, Won't Have). Su objetivo es asegurar un proceso de análisis y diseño robusto, coherente y eficiente en proyectos de sistemas, particularmente en el sector financiero.

    El sistema web "Sistema de Evaluación INVEST + MoSCoW" está diseñado para facilitar este proceso, ofreciendo evaluación INVEST con scoring automático y clasificación MoSCoW con recomendaciones.

## 2. Conceptos Clave

    • INVEST: Un acrónimo para los criterios que debe cumplir una buena historia de usuario: Independiente, Negociable, Valiosa, Estimable, Pequeña (Small), Testeable.

    • MoSCoW: Un método de priorización de requisitos que clasifica las funcionalidades en cuatro categorías: 

        Must Have (Obligatorio),
        Should Have (Debería tener),
        Could Have (Podría tener),
        Won't Have (No tendrá).


## 3. Matriz de Decisión INVEST-MoSCoW Integrada
Esta matriz es fundamental para determinar la acción requerida y el SLA de análisis en función de la prioridad MoSCoW y el nivel de cumplimiento INVEST.

    # TABLA RELACION  INVEST-MoSCoW

        MUST Have           Cumple 6/6  INVEST      Análisis  OK
        MUST Have           Cumple 4,5,6 INVEST     Refinamiento Urgente
        SHOULD Have         Cumple 5,6 INVEST       Análisis Estándar 
        COULD Have          Cumple 3,4,5,6 INVEST   Diferido
        WON'T Have          Cumple < 3/6 INVEST     Backlog Futuro


## 4. Proceso Integrado de Análisis y Diseño por Fases
Este procedimiento detalla un workflow completo con gates de validación.

### FASE 1: DESCUBRIMIENTO
    • Entrada: Idea o necesidad de negocio.
    • Salida: Lista de requisitos crudos.
    • Propósito: Identificar y capturar las necesidades iniciales del negocio.

        Checklist de Descubrimiento (Ejemplos):
        • [ ] Objetivos de negocio claros.
        • [ ] Stakeholders clave identificados y entrevistados.
        • [ ] Alcance inicial definido.

### FASE 2: PRIORIZACIÓN MoSCoW
• Entrada: Lista de requisitos crudos.
• Salida: Requisitos priorizados con justificación.
• Propósito: Clasificar los requisitos en función de su importancia y necesidad para el sistema, generalmente responsabilidad del Product Owner/Negocio.

#### 2.1 Clasificación MoSCoW Detallada
##### • MUST Have (Mandatorio)
    ◦ Definición: Sin esto, el sistema NO es viable o NO cumple regulaciones.
    ◦ Criterios de Clasificación: Es absolutamente esencial para el funcionamiento, la legalidad o la seguridad.
    ◦ Checklist MUST Have:
        ▪ [ ] ¿El sistema falla completamente sin esto?
        ▪ [ ] ¿Hay penalización regulatoria sin esto?
        ▪ [ ] ¿Se pierde dinero directamente sin esto?
        ▪ [ ] ¿Los usuarios no pueden operar sin esto?
        ▪ [ ] ¿Compromete la seguridad crítica su ausencia?
        ▪ Validación: Si alguna respuesta es SÍ → ES MUST.

##### • SHOULD Have (Importante)
    ◦ Definición: Importante pero con workaround temporal aceptable.
    ◦ Criterios de Clasificación: Mejora significativamente el sistema, pero no es crítico para su viabilidad inicial.

    ◦ Checklist SHOULD Have:
        ▪ [ ] ¿Existe workaround manual aceptable?
        ▪ [ ] ¿El impacto es en eficiencia, no en operación?
        ▪ [ ] ¿Se puede postergar 1-2 sprints sin consecuencias graves?
        ▪ [ ] ¿Los usuarios pueden adaptarse temporalmente?
        ▪ Validación: 3+ respuestas SÍ → ES SHOULD.

##### • COULD Have (Deseable)
    ◦ Definición: Agrega valor pero no es crítico para el release actual.
    ◦ Criterios de Clasificación: Funcionalidades "nice-to-have" que mejoran la experiencia o son para el futuro.

    ◦ Checklist COULD Have:
        ▪ [ ] ¿Es principalmente cosmético o de conveniencia?
        ▪ [ ] ¿El valor es marginal para el usuario final?
        ▪ [ ] ¿Puede esperar al próximo release sin impacto?
        ▪ [ ] ¿Es preparación para el futuro más que necesidad actual?
        ▪ Validación: 3+ respuestas SÍ → ES COULD.

##### • WON'T Have (Descartado)
    ◦ Definición: Explícitamente fuera del alcance actual.
    ◦ Criterios de Clasificación: Requisitos que no se implementarán en el período actual y pueden ser descartados o considerados para un futuro muy lejano.


#### 2.2 Procedimiento de Priorización MoSCoW
El Product Owner / Negocio es el principal responsable de esta priorización. 
Matriz de Decisión Rápida para Priorización (Ejemplos):

    • ¿Sistema inoperable sin esto? → MUST
    • ¿Pérdida directa de dinero? → MUST
    • ¿Multa regulatoria? → MUST
    • ¿Mejora significativa (>30%)? → SHOULD
    • ¿Valor agregado claro? → COULD


