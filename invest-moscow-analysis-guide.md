# Guía de Análisis y Diseño - Framework INVEST + MoSCoW
## Manual de Procedimientos, Validaciones y Checklists para Sistemas Financieros

---

## 🎯 1. FRAMEWORK DE TRABAJO INTEGRADO

### 1.1 Modelo de Madurez del Análisis

```mermaid
graph LR
    A[Necesidad Bruta] -->|MoSCoW| B[Requisitos Priorizados]
    B -->|INVEST| C[User Stories Validadas]
    C -->|Decomposition| D[Tareas Técnicas]
    D -->|Validation| E[Sprint Ready]
    E -->|DoD| F[Implementación]
```

### 1.2 Matriz de Decisión INVEST-MoSCoW

| Prioridad MoSCoW | Criterio INVEST | Acción Requerida | SLA de Análisis |
|------------------|-----------------|------------------|-----------------|
| **MUST Have** | Cumple 6/6 INVEST | Análisis Inmediato | 24-48 horas |
| **MUST Have** | Cumple 4-5/6 INVEST | Refinamiento Urgente | 48-72 horas |
| **SHOULD Have** | Cumple 5-6/6 INVEST | Análisis Estándar | 3-5 días |
| **COULD Have** | Cumple 3-4/6 INVEST | Análisis Diferido | 5-7 días |
| **WON'T Have** | < 3/6 INVEST | Backlog Futuro | Revisión trimestral |

---

## 📊 2. PROCEDIMIENTO MoSCoW PARA PRIORIZACIÓN

### 2.1 Clasificación MoSCoW Detallada

#### **MUST Have (Mandatorio)**
**Definición:** Sin esto, el sistema NO es viable o NO cumple regulaciones

**Criterios de Clasificación:**
```yaml
Requisito_MUST_cuando:
  Regulatorio:
    - Cumplimiento PCI DSS obligatorio
    - Normativa BCRA vigente
    - Requisitos legales/contractuales
    - SLA comprometidos con clientes
  
  Crítico_Negocio:
    - Core del producto/servicio
    - Impacto directo en revenue
    - Bloqueante para otros sistemas
    - Riesgo operacional alto sin esto
  
  Técnico_Esencial:
    - Seguridad crítica (autenticación, autorización)
    - Integridad de datos transaccionales
    - Disponibilidad de servicios core
    - Prevención de pérdida de datos
```

**Checklist MUST Have:**
- [ ] ¿El sistema falla completamente sin esto?
- [ ] ¿Hay penalización regulatoria sin esto?
- [ ] ¿Se pierde dinero directamente sin esto?
- [ ] ¿Los usuarios no pueden operar sin esto?
- [ ] ¿Compromete la seguridad crítica su ausencia?
- [ ] **Validación:** Si alguna respuesta es SÍ → ES MUST

#### **SHOULD Have (Importante)**
**Definición:** Importante pero con workaround temporal aceptable

**Criterios de Clasificación:**
```yaml
Requisito_SHOULD_cuando:
  Valor_Alto:
    - Mejora significativa de UX
    - Optimización de procesos (>30% mejora)
    - Reducción de costos operativos
    - Diferenciador competitivo
  
  Impacto_Medio:
    - Afecta eficiencia pero no operación
    - Mejora reporting/analytics
    - Automatización de tareas manuales
    - Escalabilidad futura
```

**Checklist SHOULD Have:**
- [ ] ¿Existe workaround manual aceptable?
- [ ] ¿El impacto es en eficiencia, no en operación?
- [ ] ¿Se puede postergar 1-2 sprints sin consecuencias graves?
- [ ] ¿Los usuarios pueden adaptarse temporalmente?
- [ ] **Validación:** 3+ respuestas SÍ → ES SHOULD

#### **COULD Have (Deseable)**
**Definición:** Agrega valor pero no es crítico para el release

**Criterios de Clasificación:**
```yaml
Requisito_COULD_cuando:
  Nice_to_Have:
    - Mejoras cosméticas de UI
    - Features de conveniencia
    - Optimizaciones menores (<10% mejora)
    - Reportes adicionales no críticos
  
  Valor_Futuro:
    - Preparación para features futuras
    - Mejoras de mantenibilidad
    - Refactoring no crítico
```

**Checklist COULD Have:**
- [ ] ¿Es principalmente cosmético o de conveniencia?
- [ ] ¿El valor es marginal para el usuario final?
- [ ] ¿Puede esperar al próximo release sin impacto?
- [ ] ¿Es preparación para el futuro más que necesidad actual?
- [ ] **Validación:** 3+ respuestas SÍ → ES COULD

#### **WON'T Have (Descartado)**
**Definición:** Explícitamente fuera del alcance actual

**Criterios de Clasificación:**
```yaml
Requisito_WONT_cuando:
  Fuera_de_Alcance:
    - No alineado con objetivos del release
    - Requiere arquitectura no disponible
    - Costo/beneficio negativo
    - Complejidad desproporcionada
  
  Para_Futuro:
    - Siguiente fase del proyecto
    - Requiere investigación adicional
    - Dependencias no resueltas
```

### 2.2 Procedimiento de Priorización MoSCoW

```markdown
## PROCEDIMIENTO PASO A PASO

### Paso 1: Reunión de Priorización (2 horas)
Participantes: Product Owner, Tech Lead, Analista, Stakeholder principal

1. Listar todos los requisitos identificados
2. Aplicar checklist de clasificación a cada uno
3. Asignar categoría MoSCoW inicial
4. Validar con matriz de decisión

### Paso 2: Validación de Capacidad (1 hora)
1. Sumar esfuerzo estimado de MUST Have
2. Verificar: MUST ≤ 60% capacidad sprint
3. Si excede: re-evaluar o dividir sprint
4. SHOULD ≤ 30% capacidad
5. COULD ≤ 10% capacidad

### Paso 3: Documentación (30 min)
1. Registrar decisiones y justificaciones
2. Comunicar a todo el equipo
3. Actualizar backlog con etiquetas
```

---

## ✅ 3. FRAMEWORK INVEST PARA USER STORIES

### 3.1 Validación INVEST Detallada

#### **I - INDEPENDENT (Independiente)**

**Definición:** La story puede desarrollarse sin depender de otras

**Checklist de Independencia:**
- [ ] ¿Puede implementarse en cualquier orden?
- [ ] ¿Tiene todas las APIs necesarias disponibles?
- [ ] ¿Los datos requeridos existen o se crean en la story?
- [ ] ¿Puede testearse aisladamente?
- [ ] ¿El valor se entrega sin esperar otras stories?

**Técnicas para Lograr Independencia:**
```yaml
Estrategias:
  1. Crear_Mocks:
     - Simular dependencias externas
     - Usar datos de prueba autosuficientes
  
  2. Verticalizar:
     - Incluir backend + frontend en una story
     - Agregar persistencia necesaria
  
  3. Feature_Flags:
     - Desplegar sin activar
     - Activación independiente post-deploy
```

**🔴 Red Flags de Dependencia:**
- "Después de que se complete la story X..."
- "Requiere que primero se implemente..."
- "Usa el resultado de..."

#### **N - NEGOTIABLE (Negociable)**

**Definición:** Los detalles pueden refinarse durante el sprint

**Checklist de Negociabilidad:**
- [ ] ¿Define el QUÉ, no el CÓMO?
- [ ] ¿Deja espacio para decisiones técnicas?
- [ ] ¿Los criterios son de negocio, no técnicos?
- [ ] ¿Permite diferentes aproximaciones de solución?
- [ ] ¿El equipo puede proponer alternativas?

**Elementos Negociables vs No Negociables:**
```yaml
NO_Negociable:
  - Requisitos regulatorios (PCI DSS)
  - SLAs comprometidos
  - Formatos de integración definidos
  - Reglas de negocio core

Negociable:
  - Implementación técnica
  - Estructura de datos interna
  - Algoritmos específicos
  - Diseño de UI (dentro de guidelines)
```

#### **V - VALUABLE (Valiosa)**

**Definición:** Entrega valor tangible al usuario o negocio

**Checklist de Valor:**
- [ ] ¿El usuario puede hacer algo nuevo?
- [ ] ¿Resuelve un problema específico?
- [ ] ¿Genera revenue o reduce costos?
- [ ] ¿Mejora métricas clave (KPIs)?
- [ ] ¿El PO puede explicar el valor en 1 frase?

**Matriz de Valor:**
| Tipo de Valor | Métrica | Ejemplo |
|---------------|---------|---------|
| **Revenue** | +% ingresos | "Aumenta conversión 5%" |
| **Costo** | -% gastos | "Reduce llamadas soporte 20%" |
| **Riesgo** | -% incidentes | "Elimina fraudes tipo X" |
| **Eficiencia** | -% tiempo | "Reduce proceso de 5 a 2 min" |
| **Compliance** | 100% cumplimiento | "Cumple normativa BCRA" |

#### **E - ESTIMABLE (Estimable)**

**Definición:** El equipo puede estimar el esfuerzo con confianza

**Checklist de Estimabilidad:**
- [ ] ¿El alcance está claro y acotado?
- [ ] ¿El equipo entiende los requisitos?
- [ ] ¿Hay suficiente detalle técnico?
- [ ] ¿Los riesgos están identificados?
- [ ] ¿Existen referencias similares previas?

**Técnicas para Mejorar Estimabilidad:**
```yaml
Si_no_es_estimable:
  1. Crear_Spike:
     - Investigación timeboxed (1-2 días)
     - POC técnico
     - Análisis de factibilidad
  
  2. Dividir_Story:
     - Parte conocida vs desconocida
     - Core vs mejoras
     - Camino feliz vs excepciones
  
  3. Añadir_Información:
     - Mockups detallados
     - Casos de uso específicos
     - Criterios de aceptación precisos
```

#### **S - SMALL (Pequeña)**

**Definición:** Completable dentro de un sprint

**Checklist de Tamaño:**
- [ ] ¿Es ≤ 8 story points?
- [ ] ¿Puede completarse en ≤ 5 días?
- [ ] ¿Una persona o par puede hacerla?
- [ ] ¿El testing cabe en el sprint?
- [ ] ¿La revisión/deploy es manejable?

**Estrategias de División:**
```yaml
Patrones_de_División:
  1. Por_Flujo:
     - Camino feliz (MUST)
     - Validaciones (SHOULD)
     - Casos edge (COULD)
  
  2. Por_CRUD:
     - Create (MUST)
     - Read (MUST)
     - Update (SHOULD)
     - Delete (COULD)
  
  3. Por_Rol:
     - Admin (MUST)
     - Usuario regular (MUST)
     - Usuario premium (SHOULD)
  
  4. Por_Volumen:
     - 1-100 transacciones (MUST)
     - 100-1000 transacciones (SHOULD)
     - >1000 transacciones (COULD)
```

#### **T - TESTABLE (Testeable)**

**Definición:** Se puede verificar objetivamente si está completa

**Checklist de Testeabilidad:**
- [ ] ¿Cada criterio es binario (pasa/falla)?
- [ ] ¿Hay casos de prueba definibles?
- [ ] ¿Los resultados son medibles?
- [ ] ¿QA puede crear plan de pruebas?
- [ ] ¿Existen criterios de aceptación claros?

**Formato de Criterios Testeables:**
```gherkin
# FORMATO GIVEN-WHEN-THEN

GIVEN [contexto inicial]
WHEN [acción del usuario/sistema]
THEN [resultado esperado medible]

# EJEMPLO FINANCIERO
GIVEN una tarjeta de crédito válida con fondos
WHEN se procesa un pago de $1000 ARS
THEN la transacción se aprueba en <100ms
  AND se genera ID único de transacción
  AND se envía confirmación al comercio
  AND se registra en log de auditoría
```

### 3.2 Scorecard INVEST

```markdown
## SCORECARD DE VALIDACIÓN INVEST

### Story: [Título de la User Story]

| Criterio | Puntos (0-3) | Evidencia | Acción Requerida |
|----------|--------------|-----------|------------------|
| **Independent** | [ ]/3 | [Describir dependencias] | [Plan para independizar] |
| **Negotiable** | [ ]/3 | [Aspectos fijos vs flexibles] | [Áreas para negociar] |
| **Valuable** | [ ]/3 | [Valor específico] | [Cómo aumentar valor] |
| **Estimable** | [ ]/3 | [Nivel de claridad] | [Info faltante] |
| **Small** | [ ]/3 | [Tamaño en puntos] | [Cómo dividir] |
| **Testable** | [ ]/3 | [Criterios medibles] | [Mejorar criterios] |
| **TOTAL** | [ ]/18 | - | - |

### Interpretación:
- 16-18 puntos: ✅ Lista para sprint
- 12-15 puntos: ⚠️ Requiere refinamiento menor
- 8-11 puntos: 🔶 Necesita trabajo significativo
- <8 puntos: 🔴 No lista, requiere reescritura
```

---

## 🔄 4. PROCEDIMIENTO INTEGRADO DE ANÁLISIS Y DISEÑO

### 4.1 Workflow Completo con Gates de Validación

```mermaid
stateDiagram-v2
    [*] --> Descubrimiento
    Descubrimiento --> PriorizaciónMoSCoW
    PriorizaciónMoSCoW --> ValidaciónINVEST
    ValidaciónINVEST --> RefinamientoStory: Score >= 12
    ValidaciónINVEST --> Descubrimiento: Score < 12
    RefinamientoStory --> DiseñoTécnico
    DiseñoTécnico --> DescomposiciónTareas
    DescomposiciónTareas --> EstimaciónEquipo
    EstimaciónEquipo --> SprintReady
    SprintReady --> [*]
```

### 4.2 Checklist Maestro por Fase

#### **FASE 1: DESCUBRIMIENTO (Día 1-2)**

**Entrada:** Idea o necesidad de negocio
**Salida:** Lista de requisitos crudos

**Checklist de Descubrimiento:**
```yaml
Información_a_Capturar:
  Contexto_Negocio:
    - [ ] Problema a resolver documentado
    - [ ] Stakeholders identificados
    - [ ] Impacto económico estimado
    - [ ] Urgencia/deadline definido
    - [ ] Restricciones conocidas
  
  Contexto_Técnico:
    - [ ] Sistemas afectados identificados
    - [ ] Integraciones requeridas listadas
    - [ ] Volúmenes esperados documentados
    - [ ] NFRs preliminares (performance, seguridad)
    - [ ] Deuda técnica relacionada
  
  Contexto_Regulatorio:
    - [ ] Normativas aplicables (PCI, BCRA)
    - [ ] Requisitos de auditoría
    - [ ] Impacto en compliance
    - [ ] Certificaciones requeridas
```

**Plantilla de Captura:**
```markdown
## REQUISITO-[ID]: [Nombre]

### Fuente: [Stakeholder/Documento]
### Fecha: [DD/MM/YYYY]

### Descripción:
[Descripción en lenguaje natural]

### Justificación de Negocio:
[Por qué es necesario]

### Impacto si NO se hace:
[Consecuencias de no implementar]

### Métricas de Éxito:
[Cómo medimos que funciona]

### Notas Adicionales:
[Consideraciones, riesgos, dependencias]
```

#### **FASE 2: PRIORIZACIÓN MoSCoW (Día 3)**

**Entrada:** Lista de requisitos crudos
**Salida:** Requisitos priorizados con justificación

**Checklist de Priorización:**
```yaml
Por_cada_requisito:
  - [ ] Categoría MoSCoW asignada
  - [ ] Justificación documentada
  - [ ] Impacto en revenue/costo calculado
  - [ ] Dependencias identificadas
  - [ ] Riesgos evaluados
  
Validación_Portfolio:
  - [ ] Balance 60/30/10 verificado
  - [ ] MUST have son realmente críticos
  - [ ] Sin gold-plating en SHOULD/COULD
  - [ ] WON'T explícitamente comunicado
  - [ ] Stakeholders alineados
```

**Matriz de Decisión Rápida:**
| Pregunta | Sí → | No → |
|----------|------|------|
| ¿Sistema inoperable sin esto? | MUST | Siguiente pregunta |
| ¿Pérdida directa de dinero? | MUST | Siguiente pregunta |
| ¿Multa regulatoria? | MUST | Siguiente pregunta |
| ¿Mejora significativa (>30%)? | SHOULD | Siguiente pregunta |
| ¿Valor agregado claro? | COULD | WON'T |

#### **FASE 3: CREACIÓN DE USER STORIES (Día 4-5)**

**Entrada:** Requisitos priorizados
**Salida:** User Stories validadas con INVEST

**Checklist de Creación:**
```yaml
Estructura_Story:
  - [ ] Formato "Como... quiero... para..."
  - [ ] Rol específico identificado
  - [ ] Funcionalidad clara
  - [ ] Beneficio medible
  
Criterios_Aceptación:
  - [ ] Mínimo 3 criterios
  - [ ] Formato GIVEN-WHEN-THEN
  - [ ] Casos edge incluidos
  - [ ] NFRs especificados
  - [ ] Medibles y binarios
  
Documentación_Soporte:
  - [ ] Mockups/wireframes adjuntos
  - [ ] Diagramas de flujo
  - [ ] Modelo de datos
  - [ ] Contratos de API
  - [ ] Casos de prueba
```

**Template de User Story Completa:**
```markdown
## US-[ID]: [Título Descriptivo]
### Prioridad MoSCoW: [MUST/SHOULD/COULD]
### Score INVEST: [XX/18]

### User Story:
Como [rol específico],
quiero [funcionalidad clara],
para [beneficio medible].

### Contexto:
[Información adicional relevante]

### Criterios de Aceptación:

#### CA1: [Nombre del Criterio]
GIVEN [estado inicial]
WHEN [acción]
THEN [resultado esperado]

#### CA2: Validaciones de Seguridad
GIVEN un request con datos maliciosos
WHEN se intenta procesar
THEN el sistema debe rechazar con error 400
  AND registrar intento en log de seguridad
  AND no procesar ningún dato

#### CA3: Performance
GIVEN carga normal (<1000 TPS)
WHEN se ejecuta la transacción
THEN la respuesta debe ser <100ms p95
  AND CPU <70%
  AND memoria <2GB

### Reglas de Negocio:
- RN1: [Regla específica]
- RN2: [Regla específica]

### Casos Edge:
- CE1: [Descripción] → [Comportamiento esperado]
- CE2: [Descripción] → [Comportamiento esperado]

### Dependencias:
- Sistema X debe proveer API Y
- Tabla Z debe existir en BD

### Notas Técnicas:
- Usar patrón CQRS para separar comandos
- Implementar cache con Redis (TTL 5 min)
- Log con Serilog nivel INFO

### Mockups:
[Enlaces o imágenes]
```

#### **FASE 4: DISEÑO TÉCNICO (Día 6-7)**

**Entrada:** User Stories validadas
**Salida:** Diseño técnico y arquitectura

**Checklist de Diseño:**
```yaml
Arquitectura:
  - [ ] Componentes identificados
  - [ ] Responsabilidades definidas
  - [ ] Interfaces especificadas
  - [ ] Patrones seleccionados (CQRS, Repository)
  - [ ] Estrategia de datos definida
  
Integración:
  - [ ] APIs a consumir documentadas
  - [ ] APIs a exponer diseñadas
  - [ ] Formatos de mensajes definidos
  - [ ] Estrategia de retry/circuit breaker
  - [ ] Manejo de errores especificado
  
Seguridad:
  - [ ] Autenticación/autorización diseñada
  - [ ] Encriptación de datos sensibles
  - [ ] Validación de inputs definida
  - [ ] Auditoría especificada
  - [ ] Cumplimiento PCI validado
  
Performance:
  - [ ] Estrategia de cache definida
  - [ ] Índices de BD identificados
  - [ ] Particionamiento considerado
  - [ ] Estrategia de escalamiento
  - [ ] Monitoreo definido
```

**Documento de Diseño Técnico:**
```markdown
## Diseño Técnico: [Feature/Story]

### Arquitectura de Alto Nivel
[Diagrama de componentes]

### Componentes

#### API Gateway
- Tecnología: .NET Core 8 + Ocelot
- Responsabilidad: Routing, auth, rate limiting
- Endpoints:
  - POST /api/v1/payments
  - GET /api/v1/payments/{id}

#### Servicio de Procesamiento
- Patrón: CQRS + MediatR
- Commands:
  - ProcessPaymentCommand
  - RefundPaymentCommand
- Queries:
  - GetPaymentByIdQuery
  - GetPaymentHistoryQuery

#### Capa de Datos
- SQL Server + EF Core
- Redis para cache
- Estrategia:
  - Read replicas para queries
  - Write master para commands
  - Cache aside pattern

### Flujo de Proceso
1. Request llega a API Gateway
2. Validación JWT + rate limiting
3. Command enviado vía MassTransit
4. Procesamiento con Saga pattern
5. Persistencia transaccional
6. Evento publicado a suscriptores
7. Response al cliente

### Manejo de Errores
- Polly retry policy: 3 intentos, exponential backoff
- Circuit breaker: 5 fallos en 1 min
- Dead letter queue para mensajes fallidos
- Compensación para Saga failures

### Consideraciones de Seguridad
- Token JWT con RS256
- Certificados en Azure Key Vault
- TLS 1.3 obligatorio
- Input validation con FluentValidation
- SQL injection prevention con EF Core
- XSS prevention con encoding

### Métricas y Monitoreo
- Application Insights para telemetría
- Serilog para logging estructurado
- Health checks cada 30 segundos
- Alertas en Grafana
- SLA dashboard en PowerBI
```

#### **FASE 5: DESCOMPOSICIÓN EN TAREAS (Día 8)**

**Entrada:** Diseño técnico aprobado
**Salida:** Tareas técnicas para desarrollo

**Checklist de Descomposición:**
```yaml
Tareas_Backend:
  - [ ] Modelos de dominio
  - [ ] Capa de datos/repositorios
  - [ ] Lógica de negocio/servicios
  - [ ] Controllers/endpoints
  - [ ] Validaciones
  - [ ] Mappers/DTOs
  
Tareas_Integración:
  - [ ] Clientes HTTP
  - [ ] Message handlers
  - [ ] Mapeo de mensajes
  - [ ] Retry policies
  - [ ] Circuit breakers
  
Tareas_Base_Datos:
  - [ ] Scripts de creación
  - [ ] Migraciones
  - [ ] Índices
  - [ ] Stored procedures
  - [ ] Datos de prueba
  
Tareas_Testing:
  - [ ] Unit tests
  - [ ] Integration tests
  - [ ] Performance tests
  - [ ] Security tests
  - [ ] E2E tests
  
Tareas_DevOps:
  - [ ] Pipeline CI/CD
  - [ ] Configuración K8s
  - [ ] Secrets management
  - [ ] Monitoring setup
  - [ ] Documentación
```

**Template de Tarea Técnica:**
```markdown
## TASK-[ID]: [Nombre de la Tarea]
### Story Padre: US-[ID]
### Tipo: [Backend/Frontend/DB/DevOps/Test]
### Prioridad: [1-5]
### Estimación: [Horas]

### Descripción:
[Qué hay que hacer específicamente]

### Criterios de Completitud:
- [ ] Código implementado según estándares
- [ ] Unit tests con cobertura >80%
- [ ] Code review aprobado
- [ ] Sin issues de SonarQube
- [ ] Documentación actualizada

### Detalles Técnicos:
```csharp
// Ejemplo de interfaz esperada
public interface IPaymentService
{
    Task<PaymentResult> ProcessPaymentAsync(PaymentRequest request);
    Task<bool> ValidatePaymentAsync(string paymentId);
}
```

### Dependencias:
- Requiere TASK-[X] completada
- Necesita acceso a [recurso]

### Notas:
- Considerar [aspecto técnico]
- Referencia: [documentación]
```

#### **FASE 6: VALIDACIÓN FINAL (Día 9)**

**Entrada:** Tareas descompuestas
**Salida:** Backlog listo para sprint

**Checklist de Validación Final:**
```yaml
Completitud:
  - [ ] Todas las stories tienen tareas
  - [ ] Todas las tareas están estimadas
  - [ ] Dependencias resueltas o plan B
  - [ ] Riesgos identificados y mitigados
  - [ ] Definition of Done claro
  
Calidad:
  - [ ] Stories cumplen INVEST (>12 puntos)
  - [ ] Priorización MoSCoW validada
  - [ ] Criterios de aceptación completos
  - [ ] Casos edge documentados
  - [ ] NFRs especificados
  
Preparación:
  - [ ] Equipo entiende el alcance
  - [ ] Ambiente de desarrollo listo
  - [ ] Datos de prueba disponibles
  - [ ] Herramientas configuradas
  - [ ] Accesos otorgados
  
Comunicación:
  - [ ] Stakeholders informados
  - [ ] Expectativas alineadas
  - [ ] Plan de demo preparado
  - [ ] Escalation path definido
  - [ ] Calendario de reuniones
```

---

## 📈 5. MÉTRICAS Y KPIs DE PROCESO

### 5.1 Métricas de Calidad del Análisis

| Métrica | Fórmula | Target | Frecuencia |
|---------|---------|--------|------------|
| **INVEST Compliance** | Stories >12 pts / Total stories | >90% | Sprint |
| **MoSCoW Balance** | MUST/SHOULD/COULD ratio | 60/30/10 | Sprint |
| **Refinement Cycles** | Promedio iteraciones hasta ready | <3 | Story |
| **Defect Leakage** | Bugs por requisitos ambiguos | <5% | Release |
| **Story Rejection Rate** | Stories devueltas en sprint | <10% | Sprint |
| **Estimation Accuracy** | |Actual - Estimado| / Estimado | <20% | Sprint |

### 5.2 Dashboard de Salud del Backlog

```yaml
Indicadores_Backlog:
  Preparación:
    Ready_Stories: ">= 2 sprints de trabajo"
    INVEST_Score_Promedio: ">= 14/18"
    Dependencias_Resueltas: ">= 95%"
  
  Balance:
    Technical_Debt_Ratio: "< 20% del sprint"
    Feature_vs_Bug_Ratio: "70/30"
    Innovation_vs_Maintenance: "60/40"
  
  Velocity:
    Story_Completion_Rate: ">= 85%"
    Scope_Creep: "< 10%"
    Unplanned_Work: "< 15%"
```

---

## 🛠️ 6. HERRAMIENTAS Y AUTOMATIZACIÓN

### 6.1 Checklist de Herramientas por Fase

| Fase | Herramienta Principal | Herramientas de Apoyo |
|------|----------------------|------------------------|
| **Descubrimiento** | Miro/Mural | Teams, Confluence |
| **Priorización** | Excel/Jira | PowerBI para métricas |
| **User Stories** | Jira/Azure DevOps | Figma para mockups |
| **Diseño** | Draw.io/Lucidchart | PlantUML, C4 Model |
| **Estimación** | Planning Poker | Jira, Azure DevOps |
| **Validación** | Checklists en Confluence | SonarQube, Veracode |

### 6.2 Scripts de Validación Automatizada

```javascript
// Validador INVEST para Jira/Azure DevOps
function validateINVEST(story) {
    const score = {
        independent: checkDependencies(story) ? 3 : 0,
        negotiable: hasFlexibleCriteria(story) ? 3 : 0,
        valuable: hasBusinessValue(story) ? 3 : 0,
        estimable: hasEstimate(story) ? 3 : 0,
        small: storyPoints <= 8 ? 3 : 0,
        testable: hasTestCriteria(story) ? 3 : 0
    };
    
    const total = Object.values(score).reduce((a, b) => a + b, 0);
    
    return {
        score: score,
        total: total,
        ready: total >= 12,
        recommendations: generateRecommendations(score)
    };
}

// Validador MoSCoW Balance
function validateMoSCoWBalance(sprint) {
    const stories = getSprintStories(sprint);
    const distribution = {
        must: stories.filter(s => s.priority === 'MUST').length,
        should: stories.filter(s => s.priority === 'SHOULD').length,
        could: stories.filter(s => s.priority === 'COULD').length,
        wont: stories.filter(s => s.priority === 'WONT').length
    };
    
    const total = stories.length;
    const balance = {
        must: (distribution.must / total) * 100,
        should: (distribution.should / total) * 100,
        could: (distribution.could / total) * 100
    };
    
    return {
        distribution: distribution,
        balance: balance,
        isBalanced: balance.must <= 60 && balance.should <= 30,
        recommendations: balanceRecommendations(balance)
    };
}
```

---

## 🎯 7. CASOS DE USO Y EJEMPLOS PRÁCTICOS

### 7.1 Ejemplo Completo: Sistema de Pagos QR

#### **Paso 1: Requisito Inicial**
```markdown
"Necesitamos procesar pagos con QR para comercios"
```

#### **Paso 2: Aplicar MoSCoW**
```yaml
MUST_Have:
  - Generar QR único por transacción
  - Validar pago en <3 segundos
  - Cumplir normativa BCRA QR interoperable

SHOULD_Have:
  - Dashboard de transacciones real-time
  - Notificaciones push al comercio
  - Reporte diario automático

COULD_Have:
  - QR estático para donaciones
  - Integración con programa de puntos
  - Análisis de comportamiento de compra

WONT_Have:
  - Pagos offline
  - Criptomonedas
  - QR para transferencias P2P
```

#### **Paso 3: Crear User Story INVEST**
```markdown
## US-PAY-001: Procesamiento de Pago QR
### MoSCoW: MUST | INVEST Score: 16/18

### User Story:
Como comercio adherido,
quiero cobrar mediante QR interoperable,
para recibir pagos instantáneos con confirmación en menos de 3 segundos.

### Validación INVEST:
- ✅ Independent (3/3): No requiere otras stories
- ✅ Negotiable (2/3): UI flexible, core fijo por normativa
- ✅ Valuable (3/3): Revenue directo, reduce efectivo
- ✅ Estimable (3/3): Similar a pagos con tarjeta
- ✅ Small (2/3): 8 story points, límite del sprint
- ✅ Testable (3/3): Criterios medibles definidos

### Criterios de Aceptación:
1. GIVEN un QR válido BCRA-compliant
   WHEN el usuario escanea y confirma pago
   THEN la transacción se procesa en <3 segundos
   AND el comercio recibe confirmación
   AND se genera comprobante fiscal

2. GIVEN un intento de pago
   WHEN falla la validación
   THEN se rechaza en <1 segundo
   AND se notifica razón específica
   AND se registra para análisis
```

#### **Paso 4: Descomponer en Tareas**
```yaml
Tareas_Técnicas:
  TASK-001:
    Nombre: "Implementar generador QR BCRA"
    Tipo: Backend
    Estimación: 8h
    Detalles: "EMVCo + formato BCRA A.7154"
  
  TASK-002:
    Nombre: "Integrar con switch de pagos"
    Tipo: Integración
    Estimación: 16h
    Detalles: "API Coelsa + circuit breaker"
  
  TASK-003:
    Nombre: "Crear servicio de validación"
    Tipo: Backend
    Estimación: 12h
    Detalles: "Rules engine + cache Redis"
  
  TASK-004:
    Nombre: "Implementar webhook comercios"
    Tipo: Backend
    Estimación: 6h
    Detalles: "RabbitMQ + retry policy"
  
  TASK-005:
    Nombre: "Tests E2E flujo completo"
    Tipo: QA
    Estimación: 8h
    Detalles: "Happy path + 10 casos edge"
```

---

## 📋 8. TEMPLATES Y FORMULARIOS RÁPIDOS

### 8.1 Formulario Rápido MoSCoW
```markdown
## Clasificación MoSCoW Rápida

Requisito: ___________________________________

□ ¿Falla el sistema sin esto? → MUST
□ ¿Hay multa/penalización? → MUST
□ ¿Pérdida directa de dinero? → MUST
□ ¿Existe workaround aceptable? → SHOULD
□ ¿Mejora >30% en métrica clave? → SHOULD
□ ¿Es nice-to-have? → COULD
□ ¿Para próximo release? → WON'T

**Clasificación Final:** ________________
**Justificación:** _______________________
```

### 8.2 Checklist Rápido INVEST
```markdown
## Validación INVEST Express

Story: ______________________________________

| I | N | V | E | S | T |
|---|---|---|---|---|---|
| □ | □ | □ | □ | □ | □ |

Puntaje: ___/6
Status: □ Ready (6/6) □ Refinar (4-5/6) □ Reescribir (<4/6)

Acción Inmediata: ____________________________
```

### 8.3 Template Sprint Planning
```markdown
## Sprint Planning - Sprint [N]

### Capacidad
- Desarrolladores: ___ (horas: ___)
- QA: ___ (horas: ___)
- Total Story Points: ___

### Distribución MoSCoW
- MUST: ___ stories (___ points) [___%]
- SHOULD: ___ stories (___ points) [___%]
- COULD: ___ stories (___ points) [___%]

### Top 5 Stories
1. [ID] - [Título] - [Puntos] - [MoSCoW]
2. [ID] - [Título] - [Puntos] - [MoSCoW]
3. [ID] - [Título] - [Puntos] - [MoSCoW]
4. [ID] - [Título] - [Puntos] - [MoSCoW]
5. [ID] - [Título] - [Puntos] - [MoSCoW]

### Riesgos Identificados
- R1: ________________________________
- R2: ________________________________

### Dependencias
- D1: ________________________________
- D2: ________________________________

### Compromisos
- Product Owner: _____________________
- Tech Lead: ________________________
- Equipo: ___________________________
```

---

## 🔄 9. PROCESO DE MEJORA CONTINUA

### 9.1 Retrospectiva de Proceso

**Frecuencia:** Cada 2 sprints

**Métricas a Revisar:**
```yaml
Análisis_de_Efectividad:
  - Stories rechazadas por mal análisis
  - Tiempo promedio de refinamiento
  - Cambios post-sprint planning
  - Defectos por requisitos ambiguos
  - Satisfacción del equipo con claridad

Preguntas_Clave:
  - ¿Qué stories no cumplieron INVEST y por qué?
  - ¿MoSCoW reflejó la realidad del sprint?
  - ¿Qué requisitos generaron más dudas?
  - ¿Qué mejoras propone el equipo?
```

### 9.2 Evolución del Framework

**Actualización Trimestral:**
- Revisar criterios INVEST según contexto
- Ajustar balance MoSCoW según velocidad
- Actualizar templates con lecciones aprendidas
- Incorporar nuevas herramientas/técnicas
- Calibrar métricas y targets

---

## 📚 ANEXOS

### A. Glosario de Términos
- **INVEST:** Independent, Negotiable, Valuable, Estimable, Small, Testable
- **MoSCoW:** Must have, Should have, Could have, Won't have
- **NFR:** Non-Functional Requirement
- **DoD:** Definition of Done
- **EARS:** Easy Approach to Requirements Syntax

### B. Referencias Normativas
- PCI DSS v4.0
- BCRA Comunicación A.7154 (QR Interoperable)
- OWASP ASVS 4.0
- ISO/IEC 25010 (Calidad de Software)

### C. Recursos Adicionales
- [Agile Alliance - INVEST](https://www.agilealliance.org/glossary/invest)
- [MoSCoW Method](https://www.productplan.com/glossary/moscow-prioritization)
- [User Story Mapping](https://www.jpattonassociates.com/user-story-mapping)

---

*Versión: 1.0*
*Última actualización: Enero 2025*
*Próxima revisión: Abril 2025*
*Propietario: Equipo de Análisis y Arquitectura*