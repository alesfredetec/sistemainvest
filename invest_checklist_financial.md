# INVEST Framework - Sistema de Scoring y Completitud
## Sistemas Financieros | .NET Core | Microservicios | Azure AKS

---

# 📊 **SISTEMA DE SCORING INVEST**

## **Criterios de Evaluación:**
- **🔴 OBLIGATORIO** = Crítico para el éxito, debe completarse 100%
- **🟡 CONDICIONAL** = Requerido bajo ciertas condiciones específicas
- **🟢 OPCIONAL** = Mejora la calidad pero no es crítico
- **⚫ NO APLICA** = No relevante para este tipo de funcionalidad

## **Cálculo de Completitud:**
- **INVEST Score** = (Suma de pesos completados / Suma de pesos aplicables) × 100
- **Umbral mínimo** = 85% para proceder a sprint
- **Umbral óptimo** = 95% para funcionalidades críticas financieras

---

# 🔸 **I - INDEPENDENT (INDEPENDIENTE)** 
**Peso Total: 100 pts | Mínimo Requerido: 85 pts**

## **👤 ANALISTA FUNCIONAL** *(30 pts totales)*

### **🔴 OBLIGATORIO - Mapeo de procesos de negocio** *(8 pts)*
- [ ] **2 pts** - Identificar proceso principal (pagos/wallet/QR/POS)
- [ ] **2 pts** - Mapear inputs del proceso 
- [ ] **2 pts** - Mapear outputs del proceso
- [ ] **2 pts** - Documentar estados del proceso
- **Condición**: Siempre obligatorio para funcionalidades financieras
- **Verificación**: Diagrama de proceso validado por stakeholder

### **🔴 OBLIGATORIO - Análisis de dependencias funcionales** *(10 pts)*
- [ ] **3 pts** - Identificar dependencias upstream (que consume)
- [ ] **3 pts** - Identificar dependencias downstream (que lo consume)
- [ ] **2 pts** - Evaluar criticidad de cada dependencia
- [ ] **2 pts** - Definir fallbacks para dependencias críticas
- **Condición**: Obligatorio para todas las funcionalidades
- **Verificación**: Matrix de dependencias aprobada

### **🟡 CONDICIONAL - Validación con stakeholders** *(6 pts)*
- [ ] **2 pts** - Sesión con product owner realizada
- [ ] **2 pts** - Sesión con usuarios finales (si aplica)
- [ ] **2 pts** - Aprobación documentada de independencia funcional
- **Condición**: Obligatorio si impacta >1 área de negocio
- **Verificación**: Actas de reunión firmadas

### **🔴 OBLIGATORIO - Identificación de datos compartidos** *(4 pts)*
- [ ] **2 pts** - Catalogar entidades de datos propias
- [ ] **2 pts** - Identificar datos compartidos con otros módulos
- **Condición**: Siempre obligatorio
- **Verificación**: Diagrama de entidades validado

### **🟢 OPCIONAL - Definición de interfaces de negocio** *(2 pts)*
- [ ] **1 pt** - Especificar contratos funcionales
- [ ] **1 pt** - Definir SLAs de proceso
- **Condición**: Opcional, mejora la documentación
- **Verificación**: Documentos de interface disponibles

## **👤 LÍDER TÉCNICO** *(35 pts totales)*

### **🔴 OBLIGATORIO - Análisis de acoplamiento técnico** *(12 pts)*
- [ ] **3 pts** - Evaluar acoplamiento de datos (tight/loose)
- [ ] **3 pts** - Evaluar acoplamiento de funciones
- [ ] **3 pts** - Evaluar acoplamiento temporal (sync/async)
- [ ] **3 pts** - Documentar estrategias de desacoplamiento
- **Condición**: Obligatorio para todas las funcionalidades
- **Verificación**: Reporte de análisis de acoplamiento

### **🔴 OBLIGATORIO - Evaluación de APIs compartidas** *(10 pts)*
- [ ] **3 pts** - Identificar APIs externas críticas (Coelsa/Visa)
- [ ] **3 pts** - Evaluar SLAs y disponibilidad
- [ ] **2 pts** - Definir estrategias de contingencia
- [ ] **2 pts** - Implementar circuit breakers
- **Condición**: Obligatorio si usa APIs externas
- **Verificación**: Documento de APIs y contingencias

### **🟡 CONDICIONAL - Validación de recursos compartidos** *(8 pts)*
- [ ] **2 pts** - Evaluar uso de base de datos compartida
- [ ] **2 pts** - Evaluar uso de cache compartido (Redis)
- [ ] **2 pts** - Evaluar uso de message queues compartidos
- [ ] **2 pts** - Documentar estrategia de aislamiento
- **Condición**: Obligatorio si comparte recursos
- **Verificación**: Plan de aislamiento de recursos

### **🔴 OBLIGATORIO - Análisis de deployment independiente** *(3 pts)*
- [ ] **1 pt** - Confirmar deployment independiente posible
- [ ] **1 pt** - Validar rollback independiente
- [ ] **1 pt** - Documentar procedimiento de deployment
- **Condición**: Siempre obligatorio
- **Verificación**: Procedimiento de deployment documentado

### **🟢 OPCIONAL - Evaluación de transacciones distribuidas** *(2 pts)*
- [ ] **1 pt** - Identificar transacciones distribuidas necesarias
- [ ] **1 pt** - Evaluar alternativas (Saga pattern)
- **Condición**: Solo si requiere transacciones distribuidas
- **Verificación**: Análisis de transacciones documentado

## **👤 ARQUITECTO DE SOFTWARE** *(25 pts totales)*

### **🔴 OBLIGATORIO - Definición de bounded context** *(10 pts)*
- [ ] **3 pts** - Definir límites del dominio usando DDD
- [ ] **3 pts** - Identificar aggregates del dominio
- [ ] **2 pts** - Definir domain events
- [ ] **2 pts** - Validar con domain expert
- **Condición**: Obligatorio para arquitectura DDD
- **Verificación**: Modelo de dominio documentado

### **🔴 OBLIGATORIO - Diseño de eventos de dominio** *(8 pts)*
- [ ] **2 pts** - Identificar eventos que publica
- [ ] **2 pts** - Identificar eventos que consume
- [ ] **2 pts** - Definir schema de eventos
- [ ] **2 pts** - Documentar event sourcing (si aplica)
- **Condición**: Obligatorio para arquitectura event-driven
- **Verificación**: Catálogo de eventos documentado

### **🟡 CONDICIONAL - Patrón Saga vs Transacciones** *(4 pts)*
- [ ] **2 pts** - Evaluar necesidad de Saga pattern
- [ ] **2 pts** - Diseñar compensating actions
- **Condición**: Solo si requiere transacciones complejas
- **Verificación**: Diseño de Saga documentado

### **🟢 OPCIONAL - API Gateway configuration** *(2 pts)*
- [ ] **1 pt** - Configurar routing rules
- [ ] **1 pt** - Configurar rate limiting
- **Condición**: Opcional, mejora la gestión
- **Verificación**: Configuración de gateway

### **🟢 OPCIONAL - Service mesh design** *(1 pt)*
- [ ] **1 pt** - Configurar service mesh policies
- **Condición**: Solo si usa service mesh
- **Verificación**: Políticas configuradas

## **👤 DESARROLLADOR** *(10 pts totales)*

### **🔴 OBLIGATORIO - Implementación de interfaces** *(4 pts)*
- [ ] **2 pts** - Crear abstracciones para dependencias externas
- [ ] **2 pts** - Implementar interfaces con DI
- **Condición**: Siempre obligatorio
- **Verificación**: Código de interfaces implementado

### **🔴 OBLIGATORIO - Inyección de dependencias** *(3 pts)*
- [ ] **2 pts** - Configurar DI container (.NET Core)
- [ ] **1 pt** - Documentar configuración
- **Condición**: Siempre obligatorio
- **Verificación**: Configuración DI funcional

### **🔴 OBLIGATORIO - Circuit breaker patterns** *(3 pts)*
- [ ] **2 pts** - Implementar Polly policies
- [ ] **1 pt** - Configurar timeouts y retries
- **Condición**: Obligatorio si usa servicios externos
- **Verificación**: Políticas Polly implementadas

---

# 🔸 **N - NEGOTIABLE (NEGOCIABLE)**
**Peso Total: 100 pts | Mínimo Requerido: 70 pts**

## **👤 PRODUCT OWNER / NEGOCIO** *(40 pts totales)*

### **🔴 OBLIGATORIO - Priorización de features** *(15 pts)*
- [ ] **5 pts** - Definir Must Have features
- [ ] **5 pts** - Definir Should Have features  
- [ ] **3 pts** - Definir Could Have features
- [ ] **2 pts** - Definir Won't Have features (este sprint)
- **Condición**: Siempre obligatorio usando MoSCoW
- **Verificación**: Lista MoSCoW aprobada

### **🔴 OBLIGATORIO - Criterios de aceptación flexibles** *(12 pts)*
- [ ] **4 pts** - Redactar criterios core (no negociables)
- [ ] **4 pts** - Redactar criterios secundarios (negociables)
- [ ] **2 pts** - Definir criterios de fallback
- [ ] **2 pts** - Establecer umbrales de aceptación
- **Condición**: Siempre obligatorio
- **Verificación**: Criterios categorizados y aprobados

### **🟡 CONDICIONAL - Feedback loops definidos** *(8 pts)*
- [ ] **3 pts** - Definir checkpoints de revisión
- [ ] **3 pts** - Establecer canales de feedback
- [ ] **2 pts** - Planificar sesiones de demo
- **Condición**: Obligatorio para funcionalidades >5 story points
- **Verificación**: Calendario de feedback establecido

### **🟢 OPCIONAL - Trade-offs de negocio** *(3 pts)*
- [ ] **2 pts** - Documentar trade-offs aceptables
- [ ] **1 pt** - Definir criterios de decisión
- **Condición**: Opcional, mejora la flexibilidad
- **Verificación**: Documento de trade-offs

### **🟡 CONDICIONAL - Regulatory constraints** *(2 pts)*
- [ ] **1 pt** - Identificar aspectos no negociables (PCI DSS)
- [ ] **1 pt** - Documentar compliance requerido
- **Condición**: Obligatorio para funcionalidades financieras
- **Verificación**: Lista de constraints regulatorios

## **👤 ANALISTA FUNCIONAL** *(30 pts totales)*

### **🔴 OBLIGATORIO - User stories refinables** *(12 pts)*
- [ ] **3 pts** - Escribir historias con formato estándar
- [ ] **3 pts** - Incluir contexto de refinamiento posible
- [ ] **3 pts** - Definir criterios de división
- [ ] **3 pts** - Establecer prioridades internas
- **Condición**: Siempre obligatorio
- **Verificación**: User stories formateadas correctamente

### **🔴 OBLIGATORIO - Acceptance criteria evolution** *(10 pts)*
- [ ] **3 pts** - Criterios escritos en formato Given-When-Then
- [ ] **3 pts** - Incluir variaciones permitidas
- [ ] **2 pts** - Definir métricas de aceptación
- [ ] **2 pts** - Establecer rangos aceptables
- **Condición**: Siempre obligatorio
- **Verificación**: Criterios evolutivos documentados

### **🟡 CONDICIONAL - Prototype validation** *(5 pts)*
- [ ] **3 pts** - Planificar prototipo de validación
- [ ] **2 pts** - Definir hipótesis a validar
- **Condición**: Obligatorio para funcionalidades nuevas/complejas
- **Verificación**: Plan de prototipado

### **🟢 OPCIONAL - Alternative flows** *(2 pts)*
- [ ] **1 pt** - Identificar flujos alternativos
- [ ] **1 pt** - Priorizar implementación
- **Condición**: Opcional, mejora la robustez
- **Verificación**: Documentación de flujos alternativos

### **🟢 OPCIONAL - Progressive disclosure** *(1 pt)*
- [ ] **1 pt** - Planificar entrega por fases
- **Condición**: Opcional para funcionalidades complejas
- **Verificación**: Plan de entrega por fases

## **👤 DISEÑADOR TÉCNICO** *(20 pts totales)*

### **🔴 OBLIGATORIO - Modular design** *(8 pts)*
- [ ] **3 pts** - Diseñar componentes modulares
- [ ] **3 pts** - Definir interfaces entre módulos
- [ ] **2 pts** - Documentar dependencias entre módulos
- **Condición**: Siempre obligatorio
- **Verificación**: Diseño modular documentado

### **🟡 CONDICIONAL - Extension points** *(6 pts)*
- [ ] **3 pts** - Identificar puntos de extensión futuros
- [ ] **3 pts** - Diseñar interfaces extensibles
- **Condición**: Obligatorio para plataformas/frameworks
- **Verificación**: Puntos de extensión documentados

### **🟢 OPCIONAL - Configuration-driven features** *(4 pts)*
- [ ] **2 pts** - Identificar features configurables
- [ ] **2 pts** - Diseñar sistema de configuración
- **Condición**: Opcional, mejora la flexibilidad
- **Verificación**: Sistema de configuración diseñado

### **🟢 OPCIONAL - Database schema flexibility** *(2 pts)*
- [ ] **1 pt** - Diseñar schema evolutivo
- [ ] **1 pt** - Planificar estrategias de migración
- **Condición**: Opcional para esquemas estables
- **Verificación**: Estrategia de evolución de schema

## **👤 DESARROLLADOR** *(10 pts totales)*

### **🔴 OBLIGATORIO - Clean code practices** *(4 pts)*
- [ ] **2 pts** - Aplicar principios SOLID
- [ ] **2 pts** - Implementar código legible y mantenible
- **Condición**: Siempre obligatorio
- **Verificación**: Code review aprobado

### **🟡 CONDICIONAL - Strategy pattern implementation** *(3 pts)*
- [ ] **2 pts** - Implementar strategy pattern donde aplique
- [ ] **1 pt** - Documentar estrategias alternativas
- **Condición**: Solo si hay múltiples algoritmos posibles
- **Verificación**: Patrón strategy implementado

### **🟢 OPCIONAL - Feature flags** *(2 pts)*
- [ ] **1 pt** - Implementar feature toggles
- [ ] **1 pt** - Configurar sistema de flags
- **Condición**: Opcional, mejora la flexibilidad de deployment
- **Verificación**: Sistema de feature flags funcional

### **🟢 OPCIONAL - Comprehensive logging** *(1 pt)*
- [ ] **1 pt** - Implementar logging detallado con Serilog
- **Condición**: Opcional, mejora el debugging
- **Verificación**: Logs implementados correctamente

---

# 🔸 **V - VALUABLE (VALIOSO)**
**Peso Total: 100 pts | Mínimo Requerido: 90 pts**

## **👤 PRODUCT OWNER / NEGOCIO** *(50 pts totales)*

### **🔴 OBLIGATORIO - ROI calculation** *(20 pts)*
- [ ] **5 pts** - Calcular inversión total estimada
- [ ] **5 pts** - Estimar ingresos/ahorros generados
- [ ] **5 pts** - Calcular tiempo de recuperación (payback)
- [ ] **3 pts** - Definir métricas de éxito
- [ ] **2 pts** - Establecer timeframe de evaluación
- **Condición**: Siempre obligatorio para funcionalidades financieras
- **Verificación**: Business case con ROI calculado

### **🔴 OBLIGATORIO - KPIs definition** *(15 pts)*
- [ ] **4 pts** - Definir KPIs de conversión
- [ ] **4 pts** - Definir KPIs de volumen transaccional
- [ ] **3 pts** - Definir KPIs de tiempo de respuesta
- [ ] **2 pts** - Definir KPIs de satisfacción usuario
- [ ] **2 pts** - Establecer baselines actuales
- **Condición**: Siempre obligatorio
- **Verificación**: Dashboard de KPIs definido

### **🔴 OBLIGATORIO - Business case validation** *(10 pts)*
- [ ] **3 pts** - Validar problema de negocio real
- [ ] **3 pts** - Confirmar que la solución aborda el problema
- [ ] **2 pts** - Validar con stakeholders clave
- [ ] **2 pts** - Obtener aprobación formal
- **Condición**: Siempre obligatorio
- **Verificación**: Business case aprobado por stakeholders

### **🟡 CONDICIONAL - Competitive advantage** *(3 pts)*
- [ ] **2 pts** - Analizar ventaja competitiva
- [ ] **1 pt** - Documentar diferenciadores
- **Condición**: Obligatorio para funcionalidades de diferenciación
- **Verificación**: Análisis competitivo documentado

### **🟢 OPCIONAL - Customer impact assessment** *(2 pts)*
- [ ] **1 pt** - Evaluar impacto en experiencia cliente
- [ ] **1 pt** - Proyectar mejoras en satisfacción
- **Condición**: Opcional, mejora la justificación
- **Verificación**: Análisis de impacto al cliente

## **👤 ANALISTA FUNCIONAL** *(25 pts totales)*

### **🔴 OBLIGATORIO - User journey improvement** *(10 pts)*
- [ ] **3 pts** - Mapear journey actual del usuario
- [ ] **3 pts** - Diseñar journey mejorado
- [ ] **2 pts** - Identificar puntos de dolor eliminados
- [ ] **2 pts** - Cuantificar mejoras en experiencia
- **Condición**: Siempre obligatorio
- **Verificación**: Journey maps antes/después documentados

### **🔴 OBLIGATORIO - Process efficiency gains** *(8 pts)*
- [ ] **3 pts** - Identificar ineficiencias actuales
- [ ] **3 pts** - Cuantificar mejoras de eficiencia
- [ ] **2 pts** - Documentar nuevos procesos optimizados
- **Condición**: Siempre obligatorio
- **Verificación**: Análisis de eficiencia de procesos

### **🟡 CONDICIONAL - Error reduction** *(4 pts)*
- [ ] **2 pts** - Identificar errores actuales en transacciones
- [ ] **2 pts** - Proyectar reducción de errores
- **Condición**: Obligatorio si aborda problemas de calidad
- **Verificación**: Análisis de reducción de errores

### **🟢 OPCIONAL - Operational cost reduction** *(2 pts)*
- [ ] **1 pt** - Identificar ahorros operacionales
- [ ] **1 pt** - Cuantificar ahorros proyectados
- **Condición**: Opcional, mejora el business case
- **Verificación**: Análisis de ahorros operacionales

### **🟢 OPCIONAL - Compliance value** *(1 pt)*
- [ ] **1 pt** - Evaluar mejoras en cumplimiento regulatorio
- **Condición**: Opcional para funcionalidades de compliance
- **Verificación**: Análisis de valor de compliance

## **👤 LÍDER TÉCNICO** *(15 pts totales)*

### **🟡 CONDICIONAL - Performance impact** *(6 pts)*
- [ ] **3 pts** - Evaluar mejoras en performance
- [ ] **3 pts** - Cuantificar mejoras en concurrencia
- **Condición**: Obligatorio si aborda problemas de performance
- **Verificación**: Benchmarks de performance

### **🟡 CONDICIONAL - Scalability value** *(4 pts)*
- [ ] **2 pts** - Evaluar mejoras en escalabilidad
- [ ] **2 pts** - Proyectar capacidad futura
- **Condición**: Obligatorio para funcionalidades de alto volumen
- **Verificación**: Análisis de escalabilidad

### **🟢 OPCIONAL - Maintenance cost reduction** *(3 pts)*
- [ ] **2 pts** - Evaluar reducción costos mantenimiento
- [ ] **1 pt** - Proyectar ahorros a largo plazo
- **Condición**: Opcional, mejora el business case técnico
- **Verificación**: Análisis de costos de mantenimiento

### **🟢 OPCIONAL - Technical debt reduction** *(2 pts)*
- [ ] **1 pt** - Identificar deuda técnica eliminada
- [ ] **1 pt** - Cuantificar beneficio de eliminación
- **Condición**: Opcional si aborda deuda técnica
- **Verificación**: Análisis de deuda técnica

## **👤 ARQUITECTO DE SOFTWARE** *(10 pts totales)*

### **🟡 CONDICIONAL - Architectural value** *(4 pts)*
- [ ] **2 pts** - Evaluar contribución a arquitectura general
- [ ] **2 pts** - Documentar mejoras arquitecturales
- **Condición**: Obligatorio para cambios arquitecturales significativos
- **Verificación**: Análisis de impacto arquitectural

### **🟡 CONDICIONAL - Reusability assessment** *(3 pts)*
- [ ] **2 pts** - Identificar componentes reutilizables
- [ ] **1 pt** - Proyectar valor de reutilización
- **Condición**: Obligatorio para componentes de plataforma
- **Verificación**: Análisis de reutilización

### **🟢 OPCIONAL - Platform value** *(2 pts)*
- [ ] **1 pt** - Evaluar contribución a capacidades plataforma
- [ ] **1 pt** - Documentar habilitadores para futuro
- **Condición**: Opcional para funcionalidades de plataforma
- **Verificación**: Análisis de valor de plataforma

### **🟢 OPCIONAL - Evolution enablement** *(1 pt)*
- [ ] **1 pt** - Evaluar facilitación de evoluciones futuras
- **Condición**: Opcional, valor a largo plazo
- **Verificación**: Análisis de capacidad evolutiva

---

# 🔸 **E - ESTIMABLE (ESTIMABLE)**
**Peso Total: 100 pts | Mínimo Requerido: 95 pts**

## **👤 PRODUCT OWNER / NEGOCIO** *(20 pts totales)*

### **🔴 OBLIGATORIO - Business complexity assessment** *(8 pts)*
- [ ] **3 pts** - Evaluar complejidad de reglas financieras (Simple/Media/Alta)
- [ ] **3 pts** - Catalogar número de reglas de negocio
- [ ] **2 pts** - Identificar excepciones y casos especiales
- **Condición**: Siempre obligatorio
- **Verificación**: Assessment de complejidad documentado

### **🔴 OBLIGATORIO - Regulatory complexity** *(6 pts)*
- [ ] **3 pts** - Evaluar impacto PCI DSS (Nivel 1-4)
- [ ] **2 pts** - Evaluar controles OWASP requeridos
- [ ] **1 pt** - Identificar otros compliance necesarios
- **Condición**: Obligatorio para funcionalidades financieras
- **Verificación**: Análisis de compliance completado

### **🔴 OBLIGATORIO - Integration complexity** *(4 pts)*
- [ ] **2 pts** - Evaluar complejidad integraciones PSPs
- [ ] **2 pts** - Catalogar APIs externas necesarias
- **Condición**: Obligatorio si requiere integraciones
- **Verificación**: Matriz de integraciones documentada

### **🟢 OPCIONAL - Data volume estimation** *(2 pts)*
- [ ] **1 pt** - Estimar volumen transaccional
- [ ] **1 pt** - Proyectar crecimiento de datos
- **Condición**: Opcional, mejora estimación técnica
- **Verificación**: Proyecciones de volumen

## **👤 ANALISTA FUNCIONAL** *(25 pts totales)*

### **🔴 OBLIGATORIO - Functional points analysis** *(10 pts)*
- [ ] **3 pts** - Contar External Inputs (EI)
- [ ] **3 pts** - Contar External Outputs (EO)
- [ ] **2 pts** - Contar External Inquiries (EQ)
- [ ] **2 pts** - Aplicar factor de complejidad
- **Condición**: Siempre obligatorio para sizing formal
- **Verificación**: Análisis FP documentado

### **🔴 OBLIGATORIO - User story decomposition** *(8 pts)*
- [ ] **3 pts** - Dividir en historias <8 story points
- [ ] **3 pts** - Validar independencia de sub-historias
- [ ] **2 pts** - Asegurar valor incremental
- **Condición**: Obligatorio para historias >13 story points
- **Verificación**: Descomposición aprobada por PO

### **🔴 OBLIGATORIO - Business rules complexity** *(5 pts)*
- [ ] **3 pts** - Catalogar reglas por tipo (validación/cálculo/proceso)
- [ ] **2 pts** - Evaluar complejidad de cada regla (1-5)
- **Condición**: Siempre obligatorio
- **Verificación**: Catálogo de reglas con complejidad

### **🟢 OPCIONAL - Validation logic complexity** *(2 pts)*
- [ ] **1 pt** - Identificar validaciones complejas
- [ ] **1 pt** - Estimar esfuerzo de validación
- **Condición**: Opcional para validaciones estándar
- **Verificación**: Análisis de validaciones

## **👤 LÍDER TÉCNICO** *(30 pts totales)*

### **🔴 OBLIGATORIO - Technical complexity assessment** *(12 pts)*
- [ ] **4 pts** - Aplicar escala de complejidad (Fibonacci/T-shirt)
- [ ] **4 pts** - Evaluar algoritmos complejos necesarios
- [ ] **2 pts** - Identificar componentes técnicos nuevos
- [ ] **2 pts** - Consensuar estimación con equipo técnico
- **Condición**: Siempre obligatorio
- **Verificación**: Planning poker completado

### **🔴 OBLIGATORIO - Architecture impact evaluation** *(8 pts)*
- [ ] **3 pts** - Evaluar cambios en arquitectura existente
- [ ] **3 pts** - Identificar nuevos patrones requeridos
- [ ] **2 pts** - Evaluar impacto en otros microservicios
- **Condición**: Siempre obligatorio
- **Verificación**: Assessment de impacto arquitectural

### **🔴 OBLIGATORIO - Third-party integration effort** *(6 pts)*
- [ ] **3 pts** - Estimar esfuerzo integración APIs externas
- [ ] **2 pts** - Evaluar esfuerzo de testing integración
- [ ] **1 pt** - Considerar tiempo de coordinación externa
- **Condición**: Obligatorio si usa servicios externos
- **Verificación**: Estimación de integraciones

### **🟡 CONDICIONAL - Performance requirements impact** *(4 pts)*
- [ ] **2 pts** - Evaluar esfuerzo para cumplir SLAs
- [ ] **2 pts** - Estimar esfuerzo de optimización
- **Condición**: Obligatorio si tiene SLAs específicos
- **Verificación**: Análisis de performance requirements

## **👤 DISEÑADOR TÉCNICO** *(15 pts totales)*

### **🔴 OBLIGATORIO - Database design effort** *(6 pts)*
- [ ] **3 pts** - Estimar esfuerzo diseño de schema
- [ ] **2 pts** - Evaluar complejidad de migraciones
- [ ] **1 pt** - Considerar esfuerzo de indexación
- **Condición**: Siempre obligatorio si modifica BD
- **Verificación**: Estimación de diseño DB

### **🔴 OBLIGATORIO - API design complexity** *(5 pts)*
- [ ] **3 pts** - Evaluar número y complejidad de endpoints
- [ ] **2 pts** - Estimar esfuerzo de documentación OpenAPI
- **Condición**: Siempre obligatorio para APIs
- **Verificación**: Estimación de diseño API

### **🟡 CONDICIONAL - Message queuing design** *(4 pts)*
- [ ] **2 pts** - Evaluar complejidad de eventos/mensajes
- [ ] **2 pts** - Estimar configuración MassTransit
- **Condición**: Obligatorio si usa messaging
- **Verificación**: Estimación de messaging design

## **👤 DESARROLLADOR SENIOR** *(10 pts totales)*

### **🔴 OBLIGATORIO - Coding effort estimation** *(5 pts)*
- [ ] **3 pts** - Estimar horas por componente/capa
- [ ] **2 pts** - Aplicar factor de complejidad personal
- **Condición**: Siempre obligatorio
- **Verificación**: Estimación detallada por desarrollador

### **🔴 OBLIGATORIO - Unit testing effort** *(3 pts)*
- [ ] **2 pts** - Estimar esfuerzo para >80% cobertura
- [ ] **1 pt** - Considerar complejidad de mocks
- **Condición**: Siempre obligatorio
- **Verificación**: Estimación de testing

### **🟢 OPCIONAL - Documentation effort** *(2 pts)*
- [ ] **1 pt** - Estimar tiempo documentación técnica
- [ ] **1 pt** - Considerar documentación de APIs
- **Condición**: Opcional según estándares equipo
- **Verificación**: Estimación de documentación

---

# 🔸 **S - SMALL (PEQUEÑO)**
**Peso Total: 100 pts | Mínimo Requerido: 90 pts**

## **👤 SCRUM MASTER / PMO** *(30 pts totales)*

### **🔴 OBLIGATORIO - Sprint capacity validation** *(12 pts)*
- [ ] **4 pts** - Validar capacity total del equipo (horas disponibles)
- [ ] **4 pts** - Considerar ausencias planificadas del sprint
- [ ] **2 pts** - Aplicar factor de foco (meetings, interrupciones)
- [ ] **2 pts** - Confirmar que estimación cabe en capacity
- **Condición**: Siempre obligatorio
- **Verificación**: Cálculo de capacity vs demand

### **🔴 OBLIGATORIO - Team velocity analysis** *(10 pts)*
- [ ] **3 pts** - Calcular velocity promedio últimos 3 sprints
- [ ] **3 pts** - Considerar variabilidad de velocity
- [ ] **2 pts** - Ajustar por composición actual del equipo
- [ ] **2 pts** - Validar que story points caben en velocity
- **Condición**: Siempre obligatorio
- **Verificación**: Análisis de velocity documentado

### **🟡 CONDICIONAL - Dependencies timeline** *(5 pts)*
- [ ] **3 pts** - Mapear dependencias externas críticas
- [ ] **2 pts** - Validar timeline de dependencias
- **Condición**: Obligatorio si tiene dependencias externas
- **Verificación**: Timeline de dependencias

### **🟢 OPCIONAL - Risk mitigation planning** *(2 pts)*
- [ ] **1 pt** - Identificar riesgos que pueden extender sprint
- [ ] **1 pt** - Planificar acciones de mitigación
- **Condición**: Opcional para historias de bajo riesgo
- **Verificación**: Plan de mitigación de riesgos

### **🟢 OPCIONAL - Definition of Done compliance** *(1 pt)*
- [ ] **1 pt** - Verificar que DoD es alcanzable en el sprint
- **Condición**: Opcional si DoD está bien establecida
- **Verificación**: Checklist de DoD validado

## **👤 PRODUCT OWNER / NEGOCIO** *(25 pts totales)*

### **🔴 OBLIGATORIO - MVP scope definition** *(10 pts)*
- [ ] **4 pts** - Definir funcionalidad mínima viable
- [ ] **3 pts** - Validar que MVP aporta valor
- [ ] **2 pts** - Confirmar que MVP es demostrable
- [ ] **1 pt** - Asegurar que MVP es deployable
- **Condición**: Siempre obligatorio
- **Verificación**: MVP definition aprobada

### **🔴 OBLIGATORIO - Must-have vs Nice-to-have** *(8 pts)*
- [ ] **4 pts** - Categorizar todos los requisitos (MoSCoW)
- [ ] **2 pts** - Validar Must-have con stakeholders
- [ ] **2 pts** - Planificar Nice-to-have para sprints futuros
- **Condición**: Siempre obligatorio
- **Verificación**: Categorización MoSCoW completada

### **🟡 CONDICIONAL - Progressive delivery** *(4 pts)*
- [ ] **2 pts** - Planificar entregas incrementales
- [ ] **2 pts** - Definir criterios de progresión
- **Condición**: Obligatorio para funcionalidades >8 story points
- **Verificación**: Plan de entrega incremental

### **🟢 OPCIONAL - User feedback points** *(2 pts)*
- [ ] **1 pt** - Definir puntos de validación temprana
- [ ] **1 pt** - Planificar sesiones de feedback
- **Condición**: Opcional, mejora la validación
- **Verificación**: Plan de feedback definido

### **🟢 OPCIONAL - Scope creep prevention** *(1 pt)*
- [ ] **1 pt** - Establecer proceso de control de cambios
- **Condición**: Opcional para equipos maduros
- **Verificación**: Proceso de control de cambios

## **👤 ANALISTA FUNCIONAL** *(20 pts totales)*

### **🔴 OBLIGATORIO - User story splitting** *(8 pts)*
- [ ] **3 pts** - Aplicar técnicas INVEST para splitting
- [ ] **3 pts** - Mantener valor en cada historia dividida
- [ ] **2 pts** - Validar independencia de historias resultantes
- **Condición**: Obligatorio para historias >8 story points
- **Verificación**: Historias divididas y validadas

### **🔴 OBLIGATORIO - Acceptance criteria pruning** *(6 pts)*
- [ ] **3 pts** - Identificar criterios esenciales vs opcionales
- [ ] **3 pts** - Diferir criterios no críticos
- **Condición**: Siempre obligatorio
- **Verificación**: Criterios priorizados y diferidos

### **🟡 CONDICIONAL - Edge cases prioritization** *(4 pts)*
- [ ] **2 pts** - Catalogar casos edge identificados
- [ ] **2 pts** - Priorizar casos críticos vs diferibles
- **Condición**: Obligatorio si se identificaron casos edge
- **Verificación**: Priorización de casos edge

### **🟢 OPCIONAL - Workflow simplification** *(2 pts)*
- [ ] **1 pt** - Identificar simplificaciones posibles
- [ ] **1 pt** - Mantener valor core del flujo
- **Condición**: Opcional para flujos complejos
- **Verificación**: Flujos simplificados documentados

## **👤 LÍDER TÉCNICO** *(15 pts totales)*

### **🔴 OBLIGATORIO - Technical task breakdown** *(8 pts)*
- [ ] **4 pts** - Dividir en tareas ≤8 horas cada una
- [ ] **2 pts** - Asignar tareas a desarrolladores
- [ ] **2 pts** - Validar que suma total cabe en sprint
- **Condición**: Siempre obligatorio
- **Verificación**: Task breakdown completado

### **🟡 CONDICIONAL - Complexity reduction** *(4 pts)*
- [ ] **2 pts** - Identificar simplificaciones técnicas posibles
- [ ] **2 pts** - Evaluar trade-offs calidad vs tiempo
- **Condición**: Obligatorio si complejidad es alta
- **Verificación**: Plan de simplificación técnica

### **🟢 OPCIONAL - Parallel development** *(2 pts)*
- [ ] **1 pt** - Identificar tareas paralelizables
- [ ] **1 pt** - Planificar coordinación entre desarrolladores
- **Condición**: Opcional para equipos >2 desarrolladores
- **Verificación**: Plan de desarrollo paralelo

### **🟢 OPCIONAL - Technical debt management** *(1 pt)*
- [ ] **1 pt** - Balancear calidad técnica vs tiempo
- **Condición**: Opcional según políticas del equipo
- **Verificación**: Decisiones de deuda técnica documentadas

## **👤 DESARROLLADOR** *(10 pts totales)*

### **🔴 OBLIGATORIO - Development task sizing** *(5 pts)*
- [ ] **3 pts** - Confirmar que cada tarea individual <8 horas
- [ ] **2 pts** - Validar estimación personal vs tiempo disponible
- **Condición**: Siempre obligatorio
- **Verificación**: Confirmación de sizing por desarrollador

### **🟡 CONDICIONAL - Code reuse opportunities** *(3 pts)*
- [ ] **2 pts** - Identificar código/componentes reutilizables
- [ ] **1 pt** - Planificar refactoring para reutilización
- **Condición**: Obligatorio si existe código similar
- **Verificación**: Plan de reutilización identificado

### **🟢 OPCIONAL - Incremental development** *(2 pts)*
- [ ] **1 pt** - Planificar checkpoints de desarrollo
- [ ] **1 pt** - Definir entregables incrementales
- **Condición**: Opcional, mejora el seguimiento
- **Verificación**: Plan de desarrollo incremental

---

# 🔸 **T - TESTABLE (PROBABLE)**
**Peso Total: 100 pts | Mínimo Requerido: 95 pts**

## **👤 ANALISTA FUNCIONAL** *(25 pts totales)*

### **🔴 OBLIGATORIO - Given-When-Then format** *(10 pts)*
- [ ] **4 pts** - Todos los criterios en formato GWT
- [ ] **3 pts** - Precondiciones claramente definidas (Given)
- [ ] **2 pts** - Acciones específicas definidas (When)
- [ ] **1 pt** - Resultados esperados específicos (Then)
- **Condición**: Siempre obligatorio
- **Verificación**: 100% criterios en formato GWT

### **🔴 OBLIGATORIO - Measurable outcomes** *(8 pts)*
- [ ] **3 pts** - Resultados cuantificables definidos
- [ ] **3 pts** - Métricas específicas establecidas
- [ ] **2 pts** - Umbrales de aceptación numéricos
- **Condición**: Siempre obligatorio
- **Verificación**: Criterios cuantificables documentados

### **🔴 OBLIGATORIO - Business rule verification** *(5 pts)*
- [ ] **3 pts** - Cada regla tiene criterio específico
- [ ] **2 pts** - Casos de prueba por regla definidos
- **Condición**: Siempre obligatorio
- **Verificación**: Mapping reglas-criterios completo

### **🟢 OPCIONAL - Error scenarios coverage** *(2 pts)*
- [ ] **1 pt** - Escenarios de error identificados
- [ ] **1 pt** - Criterios para manejo de errores
- **Condición**: Opcional para flujos simples
- **Verificación**: Escenarios de error documentados

## **👤 TESTER / QA LEAD** *(30 pts totales)*

### **🔴 OBLIGATORIO - Test case design** *(12 pts)*
- [ ] **4 pts** - Test cases para cada criterio de aceptación
- [ ] **4 pts** - Test cases para happy path completo
- [ ] **2 pts** - Test cases para casos edge principales
- [ ] **2 pts** - Test cases para validaciones de entrada
- **Condición**: Siempre obligatorio
- **Verificación**: Suite de test cases completa

### **🔴 OBLIGATORIO - Test data preparation** *(8 pts)*
- [ ] **3 pts** - Datos de prueba para casos positivos
- [ ] **3 pts** - Datos de prueba para casos negativos
- [ ] **2 pts** - Datos de prueba para casos límite
- **Condición**: Siempre obligatorio
- **Verificación**: Dataset de prueba completo

### **🔴 OBLIGATORIO - Environment setup** *(6 pts)*
- [ ] **3 pts** - Ambiente de testing configurado
- [ ] **2 pts** - Datos de referencia cargados
- [ ] **1 pt** - Conectividad con servicios externos validada
- **Condición**: Siempre obligatorio
- **Verificación**: Ambiente de testing operativo

### **🟡 CONDICIONAL - Security testing plan** *(4 pts)*
- [ ] **2 pts** - Plan de testing OWASP Top 10
- [ ] **2 pts** - Plan de testing PCI DSS específico
- **Condición**: Obligatorio para funcionalidades financieras
- **Verificación**: Plan de security testing documentado

## **👤 DESARROLLADOR** *(25 pts totales)*

### **🔴 OBLIGATORIO - Unit tests implementation** *(10 pts)*
- [ ] **4 pts** - Tests unitarios con >80% cobertura líneas
- [ ] **3 pts** - Tests unitarios con >70% cobertura branches
- [ ] **2 pts** - Tests para todos los métodos públicos críticos
- [ ] **1 pt** - Tests ejecutables en pipeline CI/CD
- **Condición**: Siempre obligatorio
- **Verificación**: Reporte de cobertura >80%

### **🔴 OBLIGATORIO - Integration tests** *(8 pts)*
- [ ] **3 pts** - Tests de integración con base de datos
- [ ] **3 pts** - Tests de integración con servicios externos
- [ ] **2 pts** - Tests de integración end-to-end críticos
- **Condición**: Obligatorio si usa servicios externos o BD
- **Verificación**: Suite de integration tests funcional

### **🔴 OBLIGATORIO - API tests** *(5 pts)*
- [ ] **3 pts** - Tests de todos los endpoints críticos
- [ ] **2 pts** - Tests de validación de contratos API
- **Condición**: Obligatorio para APIs REST
- **Verificación**: API tests automatizados

### **🟢 OPCIONAL - Testable code architecture** *(2 pts)*
- [ ] **1 pt** - Código con inyección de dependencias
- [ ] **1 pt** - Interfaces para componentes externos
- **Condición**: Opcional, mejora la testabilidad
- **Verificación**: Code review aprobado

## **👤 DevOps / INFRAESTRUCTURA** *(10 pts totales)*

### **🔴 OBLIGATORIO - CI/CD pipeline testing** *(5 pts)*
- [ ] **3 pts** - Pipeline ejecuta tests automáticamente
- [ ] **2 pts** - Pipeline falla si tests fallan
- **Condición**: Siempre obligatorio
- **Verificación**: Pipeline de CI/CD funcional

### **🔴 OBLIGATORIO - Environment provisioning** *(3 pts)*
- [ ] **2 pts** - Ambientes provisionados automáticamente
- [ ] **1 pt** - Configuración consistent entre ambientes
- **Condición**: Siempre obligatorio
- **Verificación**: Provisioning automatizado funcional

### **🟢 OPCIONAL - Performance monitoring** *(2 pts)*
- [ ] **1 pt** - Monitoring en ambientes de testing
- [ ] **1 pt** - Baselines de performance establecidos
- **Condición**: Opcional, mejora la observabilidad
- **Verificación**: Monitoring configurado

## **👤 SECURITY ENGINEER** *(10 pts totales)*

### **🔴 OBLIGATORIO - OWASP Top 10 testing** *(5 pts)*
- [ ] **3 pts** - Tests automatizados para vulnerabilidades críticas
- [ ] **2 pts** - Tests manuales para casos complejos
- **Condición**: Obligatorio para funcionalidades web
- **Verificación**: Suite de security tests

### **🔴 OBLIGATORIO - PCI DSS compliance testing** *(4 pts)*
- [ ] **2 pts** - Tests de controles PCI DSS aplicables
- [ ] **2 pts** - Validación de manejo de datos sensibles
- **Condición**: Obligatorio para funcionalidades financieras
- **Verificación**: Compliance tests documentados

### **🟢 OPCIONAL - Authentication/Authorization testing** *(1 pt)*
- [ ] **1 pt** - Tests de autenticación y autorización
- **Condición**: Opcional si no maneja autenticación
- **Verificación**: Tests de autenticación implementados

---

# 📊 **SISTEMA DE SCORING Y DASHBOARD**

## **🎯 Fórmulas de Cálculo**

### **Score Individual por Criterio INVEST:**
```
Score_Criterio = (Σ Puntos_Completados / Σ Puntos_Aplicables) × 100
```

### **Score Total INVEST:**
```
Score_INVEST = (Score_I + Score_N + Score_V + Score_E + Score_S + Score_T) / 6
```

### **Score Ponderado (Criticidad Financiera):**
```
Score_Ponderado = (Score_I×0.2 + Score_N×0.1 + Score_V×0.25 + Score_E×0.2 + Score_S×0.1 + Score_T×0.15)
```

## **🚦 Umbrales de Calidad**

| **Nivel** | **Score INVEST** | **Acción Requerida** |
|-----------|------------------|---------------------|
| 🔴 **Crítico** | < 70% | Bloquear sprint, refinamiento obligatorio |
| 🟡 **En Riesgo** | 70-84% | Revisión con PO y Líder Técnico |
| 🟢 **Aceptable** | 85-94% | Proceder con monitoreo |
| ⭐ **Óptimo** | ≥ 95% | Proceder sin restricciones |

## **📈 Dashboard de Métricas PMO**

### **Vista Sprint Planning:**
```
┌─────────────────────────────────────────────┐
│ INVEST READINESS DASHBOARD                  │
├─────────────────────────────────────────────┤
│ Story: Payment QR Integration               │
│ Sprint: 2024-S15                           │
│                                            │
│ I - Independent:     ████████░░  82%       │
│ N - Negotiable:      ██████████  95%       │
│ V - Valuable:        ████████░░  87%       │
│ E - Estimable:       ██████████  98%       │
│ S - Small:           ███████░░░  74%       │
│ T - Testable:        ████████░░  85%       │
│                                            │
│ OVERALL SCORE:       ████████░░  87%       │
│ STATUS: 🟢 READY FOR SPRINT                │
└─────────────────────────────────────────────┘
```

### **Vista por Responsable:**
```
┌─────────────────────────────────────────────┐
│ TEAM READINESS BY ROLE                      │
├─────────────────────────────────────────────┤
│ 👤 Product Owner:    ████████░░  85%       │
│ 👤 Analista Func:    ██████████  92%       │
│ 👤 Líder Técnico:    ███████░░░  78%       │
│ 👤 Arquitecto:       ████████░░  88%       │
│ 👤 Desarrollador:    ██████░░░░  65% ⚠️    │
│ 👤 QA/Tester:        ████████░░  83%       │
│                                            │
│ BLOCKING ITEMS: 3                          │
│ NEXT ACTION: Dev estimation session        │
└─────────────────────────────────────────────┘
```

## **🔧 Herramientas de Automatización**

### **Checklist Inteligente:**
- ✅ **Auto-Skip**: Items marcados como "NO APLICA" se excluyen automáticamente del cálculo
- ✅ **Conditional Logic**: Items CONDICIONALES se evalúan automáticamente según contexto
- ✅ **Progress Tracking**: Seguimiento en tiempo real del progreso por rol
- ✅ **Blocking Detection**: Identificación automática de blockers críticos

### **Integration con Herramientas:**
- **Azure DevOps**: Sincronización con work items y capacity planning
- **Confluence**: Documentación automática de análisis INVEST
- **Slack/Teams**: Notificaciones de progress y blockers
- **Power BI**: Dashboards ejecutivos y métricas de equipo

*💡 **Nota**: Este sistema de scoring debe calibrarse con el equipo durante las primeras 2-3 iteraciones para ajustar pesos y umbrales según la realidad específica del contexto financiero y el stack tecnológico.*