// UI Manager - Handles UI interactions and updates
// Sistema de Evaluación INVEST + MoSCoW

export class UIManager {
    constructor(dataManager, evaluationEngine, chartManager = null) {
        this.dataManager = dataManager;
        this.evaluationEngine = evaluationEngine;
        this.chartManager = chartManager;
        this.currentPage = null;
        this.templates = new Map();
        this.eventListeners = new Map();
        this.progressState = {};
    }
    
    async init() {
        console.log('🎨 Inicializando UI Manager...');
        
        // Setup global event listeners
        this.setupGlobalEventListeners();
        
        // Initialize navigation
        await this.initializeNavigation();
        
        // Setup keyboard shortcuts
        this.setupKeyboardShortcuts();
        
        console.log('✅ UI Manager inicializado');
    }
    
    async initializeNavigation() {
        const navigation = this.dataManager.config.ui?.navigation || [];
        const navContainer = document.getElementById('main-navigation');
        
        if (navContainer && navigation.length > 0) {
            navContainer.innerHTML = navigation.map(item => `
                <li class="nav-item">
                    <a class="nav-link" href="#${item.route}" data-route="${item.route}">
                        <i class="bi bi-${item.icon} me-2"></i>
                        ${item.label}
                    </a>
                </li>
            `).join('');
        }
    }
    
    setupGlobalEventListeners() {
        // Handle navigation clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-route]') || e.target.closest('[data-route]')) {
                e.preventDefault();
                const link = e.target.matches('[data-route]') ? e.target : e.target.closest('[data-route]');
                const route = link.getAttribute('data-route');
                window.location.hash = route;
            }
        });
        
        // Handle form submissions
        document.addEventListener('submit', (e) => {
            if (e.target.matches('.evaluation-form')) {
                e.preventDefault();
                this.handleFormSubmission(e.target);
            }
        });
        
        // Handle help button clicks
        document.addEventListener('click', (e) => {
            if (e.target.matches('.help-btn') || e.target.closest('.help-btn')) {
                e.preventDefault();
                const btn = e.target.matches('.help-btn') ? e.target : e.target.closest('.help-btn');
                const criterion = btn.getAttribute('data-criterion');
                this.showHelp(criterion);
            }
        });
    }
    
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S to save
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                this.saveCurrentForm();
            }
            
            // Escape to close modals
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    }
    
    async renderPage(pageId, data = {}) {
        try {
            console.log(`🎨 Renderizando página: ${pageId}`);
            
            const container = document.getElementById('main-content');
            if (!container) {
                throw new Error('Main content container not found');
            }
            
            // Show loading state
            this.showLoadingState(container);
            
            // Generate page content based on pageId
            const pageContent = await this.generatePageContent(pageId, data);
            
            // Update container
            container.innerHTML = pageContent;
            
            // Initialize page-specific functionality
            await this.initializePage(pageId, data);
            
            // Update current page reference
            this.currentPage = pageId;
            
            // Add fade-in animation
            container.classList.add('fade-in');
            
            console.log(`✅ Página renderizada: ${pageId}`);
            
        } catch (error) {
            console.error(`Error rendering page ${pageId}:`, error);
            this.showErrorState(container, error);
        }
    }
    
    async generatePageContent(pageId, data) {
        switch (pageId) {
            case 'dashboard':
                return this.generateDashboard(data);
            case 'invest-evaluation':
                return this.generateINVESTEvaluation(data);
            case 'moscow-evaluation':
                return this.generateMoSCoWEvaluation(data);
            case 'complete-evaluation':
                return this.generateCompleteEvaluation(data);
            case 'reports':
                return this.generateReports(data);
            default:
                throw new Error(`Unknown page: ${pageId}`);
        }
    }
    
    generateDashboard(data) {
        const recentEvaluations = this.dataManager.getRecentEvaluations(5);
        const totalEvaluations = this.dataManager.getEvaluations().length;
        
        return `
            <div class="container">
                <div class="row mb-4">
                    <div class="col-12">
                        <h1 class="h2 mb-3">
                            <i class="bi bi-speedometer2 text-primary me-2"></i>
                            Dashboard
                        </h1>
                        <p class="text-muted">Sistema de Evaluación INVEST + MoSCoW</p>
                    </div>
                </div>
                
                <div class="row mb-4">
                    <div class="col-md-6 col-lg-3 mb-4">
                        <div class="card evaluation-card" data-route="/invest">
                            <div class="card-body">
                                <i class="bi bi-check-square-fill fs-1"></i>
                                <h5 class="card-title">Evaluación INVEST</h5>
                                <p class="card-text">Evalúa user stories con criterios INVEST</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-md-6 col-lg-3 mb-4">
                        <div class="card evaluation-card" data-route="/moscow">
                            <div class="card-body">
                                <i class="bi bi-sort-numeric-down fs-1"></i>
                                <h5 class="card-title">Priorización MoSCoW</h5>
                                <p class="card-text">Clasifica requisitos por prioridad</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-md-6 col-lg-3 mb-4">
                        <div class="card evaluation-card" data-route="/complete">
                            <div class="card-body">
                                <i class="bi bi-clipboard-check fs-1"></i>
                                <h5 class="card-title">Evaluación Completa</h5>
                                <p class="card-text">Combina INVEST + MoSCoW</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-md-6 col-lg-3 mb-4">
                        <div class="card evaluation-card" data-route="/reports">
                            <div class="card-body">
                                <i class="bi bi-bar-chart fs-1"></i>
                                <h5 class="card-title">Reportes</h5>
                                <p class="card-text">Visualiza métricas y tendencias</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="row">
                    <div class="col-lg-8 mb-4">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="mb-0">
                                    <i class="bi bi-clock-history me-2"></i>
                                    Evaluaciones Recientes
                                </h5>
                            </div>
                            <div class="card-body">
                                ${this.generateRecentEvaluationsList(recentEvaluations)}
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-lg-4 mb-4">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="mb-0">
                                    <i class="bi bi-graph-up me-2"></i>
                                    Estadísticas
                                </h5>
                            </div>
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <span>Total Evaluaciones</span>
                                    <span class="badge bg-primary fs-6">${totalEvaluations}</span>
                                </div>
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <span>Esta Semana</span>
                                    <span class="badge bg-success fs-6">${this.getWeeklyEvaluations()}</span>
                                </div>
                                <div class="d-flex justify-content-between align-items-center">
                                    <span>Promedio Score INVEST</span>
                                    <span class="badge bg-info fs-6">${this.getAverageINVESTScore()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    generateRecentEvaluationsList(evaluations) {
        if (evaluations.length === 0) {
            return `
                <div class="text-center text-muted py-4">
                    <i class="bi bi-inbox fs-1 mb-3"></i>
                    <p>No hay evaluaciones recientes</p>
                    <p class="small">Comienza creando tu primera evaluación</p>
                </div>
            `;
        }
        
        return evaluations.map(evaluation => {
            const date = new Date(evaluation.timestamp).toLocaleDateString();
            const time = new Date(evaluation.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            const score = evaluation.results?.investScore?.total || 'N/A';
            const status = evaluation.results?.investScore?.status || 'unknown';
            
            return `
                <div class="recent-evaluation-item">
                    <div class="recent-evaluation-icon bg-primary text-white">
                        <i class="bi bi-${this.getEvaluationIcon(evaluation.type)}"></i>
                    </div>
                    <div class="recent-evaluation-content">
                        <div class="recent-evaluation-title">
                            ${evaluation.userStory?.title || evaluation.requirement?.title || 'Sin título'}
                        </div>
                        <div class="recent-evaluation-meta">
                            ${date} ${time} • ${evaluation.evaluator?.role || 'Sin rol'} • ${evaluation.context || 'Sin contexto'}
                        </div>
                    </div>
                    <div class="recent-evaluation-score text-${this.getStatusColor(status)}">
                        ${score}
                    </div>
                </div>
            `;
        }).join('');
    }
    
    generateINVESTEvaluation(data) {
        return `
            <div class="container">
                <!-- Page Header -->
                <div class="row mb-5">
                    <div class="col-12">
                        <div class="page-header">
                            <div class="page-header-content">
                                <div class="page-icon">
                                    <i class="bi bi-check-square"></i>
                                </div>
                                <div class="page-info">
                                    <h1 class="page-title">Evaluación INVEST</h1>
                                    <p class="page-subtitle">Evalúa la calidad de tus user stories usando los 6 criterios INVEST</p>
                                </div>
                            </div>
                            <div class="page-progress">
                                <div class="progress-info">
                                    <span class="progress-label">Progreso de evaluación</span>
                                    <span class="progress-percentage" id="progress-percentage">0%</span>
                                </div>
                                <div class="progress progress-modern">
                                    <div class="progress-bar" id="invest-progress-bar" style="width: 0%"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <form id="invest-form" class="evaluation-form">
                    <div class="card mb-4">
                        <div class="card-header">
                            <h5>Información Básica</h5>
                        </div>
                        <div class="card-body">
                            <div class="row">
                                <div class="col-md-6 mb-3">
                                    <label class="form-label">Rol del Evaluador</label>
                                    <select class="form-select" id="evaluator-role" required>
                                        <option value="">Selecciona tu rol</option>
                                        ${this.generateRoleOptions()}
                                    </select>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <label class="form-label">Contexto</label>
                                    <select class="form-select" id="context" required>
                                        <option value="">Selecciona el contexto</option>
                                        ${this.generateContextOptions()}
                                    </select>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">User Story</label>
                                <textarea class="form-control" id="user-story" rows="3" 
                                          placeholder="Como [rol], quiero [funcionalidad], para [beneficio]" required></textarea>
                            </div>
                        </div>
                    </div>
                    
                    <div id="invest-criteria-container">
                        <!-- Criterion cards will be generated here -->
                    </div>
                    
                    <div class="text-center mt-5">
                        <button type="button" class="btn btn-secondary btn-lg px-5 py-3" id="calculate-invest-score" disabled>
                            <i class="bi bi-hourglass-split me-2"></i>
                            Completa todos los criterios (0/6)
                        </button>
                        <div class="mt-3">
                            <small class="text-muted">
                                <i class="bi bi-info-circle me-1"></i>
                                Evalúa todos los criterios INVEST para calcular la puntuación
                            </small>
                        </div>
                    </div>
                </form>
            </div>
        `;
    }
    
    generateMoSCoWEvaluation(data) {
        return `
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <h1 class="h2 mb-4">
                            <i class="bi bi-sort-numeric-down text-warning me-2"></i>
                            Priorización MoSCoW
                        </h1>
                        <p class="text-muted mb-4">Clasifica requisitos según su criticidad para el proyecto</p>
                    </div>
                </div>
                
                <form id="moscow-form" class="evaluation-form">
                    <div class="card mb-4">
                        <div class="card-header">
                            <h5>Información del Requisito</h5>
                        </div>
                        <div class="card-body">
                            <div class="row">
                                <div class="col-md-8 mb-3">
                                    <label class="form-label">Título del Requisito</label>
                                    <input type="text" class="form-control" id="requirement-title" 
                                           placeholder="Nombre descriptivo del requisito" required>
                                </div>
                                <div class="col-md-4 mb-3">
                                    <label class="form-label">Contexto</label>
                                    <select class="form-select" id="moscow-context" required>
                                        <option value="">Selecciona contexto</option>
                                        ${this.generateContextOptions()}
                                    </select>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Descripción Detallada</label>
                                <textarea class="form-control" id="requirement-description" rows="3" 
                                          placeholder="Describe qué se necesita exactamente" required></textarea>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Justificación de Negocio</label>
                                <textarea class="form-control" id="business-justification" rows="2" 
                                          placeholder="Por qué es importante este requisito"></textarea>
                            </div>
                        </div>
                    </div>
                    
                    <div id="moscow-criteria-container">
                        <!-- MoSCoW criteria will be generated here -->
                    </div>
                    
                    <div class="text-center mt-4">
                        <button type="button" class="btn btn-warning btn-lg" id="classify-moscow">
                            <i class="bi bi-tags me-2"></i>
                            Clasificar con MoSCoW
                        </button>
                    </div>
                </form>
            </div>
        `;
    }
    
    generateCompleteEvaluation(data) {
        return `
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <h1 class="h2 mb-4">
                            <i class="bi bi-clipboard-check text-success me-2"></i>
                            Evaluación Completa
                        </h1>
                        <p class="text-muted mb-4">Combina evaluación INVEST y priorización MoSCoW</p>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-body text-center py-5">
                        <i class="bi bi-tools fs-1 text-muted mb-3"></i>
                        <h3>Próximamente</h3>
                        <p class="text-muted">La evaluación completa estará disponible en la siguiente fase</p>
                        <div class="mt-4">
                            <a href="#/invest" class="btn btn-primary me-2">
                                <i class="bi bi-check-square me-2"></i>
                                Evaluación INVEST
                            </a>
                            <a href="#/moscow" class="btn btn-warning">
                                <i class="bi bi-sort-numeric-down me-2"></i>
                                Priorización MoSCoW
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    generateReports(data) {
        return `
            <div class="container">
                <div class="row">
                    <div class="col-12">
                        <h1 class="h2 mb-4">
                            <i class="bi bi-bar-chart text-info me-2"></i>
                            Reportes y Analytics
                        </h1>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-body text-center py-5">
                        <i class="bi bi-graph-up fs-1 text-muted mb-3"></i>
                        <h3>Reportes en Desarrollo</h3>
                        <p class="text-muted">Los reportes y analytics estarán disponibles una vez que tengas evaluaciones guardadas</p>
                        <div class="mt-4">
                            <a href="#/invest" class="btn btn-primary me-2">
                                <i class="bi bi-plus-circle me-2"></i>
                                Crear Primera Evaluación
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    async initializePage(pageId, data) {
        switch (pageId) {
            case 'invest-evaluation':
                await this.initializeINVESTEvaluation(data);
                break;
            case 'moscow-evaluation':
                await this.initializeMoSCoWEvaluation(data);
                break;
            case 'complete-evaluation':
                await this.initializeCompleteEvaluation(data);
                break;
            case 'reports':
                await this.initializeReports(data);
                break;
            case 'dashboard':
                await this.initializeDashboard(data);
                break;
        }
    }
    
    async initializeINVESTEvaluation(data) {
        // Generate criterion cards
        this.generateINVESTCriterionCards();
        
        // Setup form validation and auto-save
        this.setupFormValidation('invest-form');
        this.setupAutoSave('invest-form');
        
        // Setup progress tracking
        this.setupINVESTProgressTracking();
        
        // Setup calculate button
        this.setupINVESTCalculation();
        
        // Restore form state if exists
        this.restoreFormState('invest-evaluation');
    }
    
    generateINVESTCriterionCards() {
        const container = document.getElementById('invest-criteria-container');
        const criteria = this.dataManager.getINVESTCriteria();
        
        if (!container || !criteria.length) return;
        
        container.innerHTML = criteria.map(criterion => 
            this.generateCriterionCard(criterion)
        ).join('');
    }
    
    generateCriterionCard(criterion) {
        // Get contextual questions for this criterion
        const currentRole = document.getElementById('evaluator-role')?.value || 'general';
        const currentContext = document.getElementById('context')?.value || 'general';
        const questions = this.getContextualQuestions(criterion.id, currentRole, currentContext);
        
        return `
            <div class="card mb-4 criterion-card" data-criterion="${criterion.id}">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <h6 class="mb-0">
                        <i class="bi bi-check-square me-2 text-primary"></i>
                        ${criterion.name}
                    </h6>
                    <button type="button" class="btn btn-outline-info btn-sm help-btn" 
                            data-criterion="${criterion.id}">
                        <i class="bi bi-question-circle me-1"></i>
                        Ayuda
                    </button>
                </div>
                <div class="card-body">
                    <p class="criterion-description text-muted mb-3">${criterion.description}</p>
                    
                    ${questions.length > 0 ? `
                        <div class="contextual-questions mb-4">
                            <h6 class="text-primary mb-2">
                                <i class="bi bi-lightbulb me-1"></i>
                                Preguntas guía:
                            </h6>
                            <ul class="list-unstyled">
                                ${questions.map(question => `
                                    <li class="mb-1">
                                        <i class="bi bi-arrow-right text-muted me-2"></i>
                                        <small class="text-dark">${question}</small>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    
                    <div class="scoring-options">
                        ${this.generateScoringOptions(criterion)}
                    </div>
                </div>
            </div>
        `;
    }
    
    getContextualQuestions(criterionId, role, context) {
        const questions = this.dataManager.getQuestions('invest', criterionId);
        
        if (!questions || typeof questions !== 'object') {
            console.warn(`No questions found for criterion: ${criterionId}`);
            return [];
        }
        
        // Try role-specific questions first
        if (questions[role] && Array.isArray(questions[role])) {
            return questions[role].map(q => typeof q === 'object' ? q.text : q).filter(Boolean);
        }
        
        // Try context-specific questions
        if (questions[context] && Array.isArray(questions[context])) {
            return questions[context].map(q => typeof q === 'object' ? q.text : q).filter(Boolean);
        }
        
        // Fall back to general questions
        if (questions.general && Array.isArray(questions.general)) {
            return questions.general.map(q => typeof q === 'object' ? q.text : q).filter(Boolean);
        }
        
        return [];
    }
    
    generateScoringOptions(criterion) {
        let options = '';
        for (let score = 0; score <= criterion.maxScore; score++) {
            const label = this.getScoreLabel(score, criterion.maxScore, criterion.id);
            const description = this.getScoreDescription(score, criterion.maxScore, criterion.id);
            
            // Get examples from help content if available
            const helpContent = this.dataManager.getHelpContent(criterion.id);
            const examples = helpContent?.scoringGuide?.[score]?.examples || [];
            
            options += `
                <div class="scoring-option" data-score="${score}" onclick="this.querySelector('input').click()">
                    <input type="radio" name="${criterion.id}" value="${score}" id="${criterion.id}_${score}">
                    <div class="radio-custom"></div>
                    <div class="score-badge">${score}</div>
                    <div class="option-content">
                        <div class="option-label">${label}</div>
                        <div class="option-description">${description}</div>
                        ${examples.length > 0 ? `
                            <div class="option-examples mt-2">
                                <small class="text-muted">
                                    <strong>Ejemplo:</strong> ${examples[0]}
                                </small>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        }
        return options;
    }
    
    getScoreLabel(score, maxScore, criterionId = null) {
        // Try to get from scoring options JSON first
        const scoringOptions = this.dataManager.config.scoringOptions?.investScoring?.[criterionId]?.[score];
        if (scoringOptions?.label) {
            return scoringOptions.label;
        }
        
        // Try to get from help content
        if (criterionId) {
            const helpContent = this.dataManager.getHelpContent(criterionId);
            if (helpContent?.scoringGuide?.[score]?.label) {
                return helpContent.scoringGuide[score].label;
            }
        }
        
        // Try to get from invest criteria JSON
        const investCriteria = this.dataManager.config.invest?.scoringLevels?.[score];
        if (investCriteria?.label) {
            return investCriteria.label;
        }
        
        // Fallback to generic labels
        const labels = {
            0: 'No cumple',
            1: 'Parcial', 
            2: 'Bueno',
            3: 'Excelente'
        };
        
        return labels[score] || `${score} puntos`;
    }
    
    getScoreDescription(score, maxScore, criterionId = null) {
        // Try to get from scoring options JSON first
        const scoringOptions = this.dataManager.config.scoringOptions?.investScoring?.[criterionId]?.[score];
        if (scoringOptions?.description) {
            return scoringOptions.description;
        }
        
        // Try to get from help content
        if (criterionId) {
            const helpContent = this.dataManager.getHelpContent(criterionId);
            if (helpContent?.scoringGuide?.[score]?.description) {
                return helpContent.scoringGuide[score].description;
            }
        }
        
        // Try to get from invest criteria JSON
        const investCriteria = this.dataManager.config.invest?.scoringLevels?.[score];
        if (investCriteria?.description) {
            return investCriteria.description;
        }
        
        // Fallback descriptions
        const descriptions = {
            0: 'No satisface el criterio',
            1: 'Cumple parcialmente el criterio',
            2: 'Cumple satisfactoriamente el criterio', 
            3: 'Cumple completamente el criterio'
        };
        
        return descriptions[score] || `Puntuación: ${score} de ${maxScore}`;
    }
    
    // Helper methods
    generateRoleOptions() {
        return this.dataManager.getRoles().map(role => 
            `<option value="${role.id}">${role.name}</option>`
        ).join('');
    }
    
    generateContextOptions() {
        const contexts = this.dataManager.getContexts();
        if (!contexts || !Array.isArray(contexts)) {
            console.warn('No contexts data available');
            return '<option value="general">General</option>';
        }
        return contexts.map(context => 
            `<option value="${context.id}">${context.name}</option>`
        ).join('');
    }
    
    getEvaluationIcon(type) {
        const icons = {
            'invest': 'check-square',
            'moscow': 'sort-numeric-down',
            'complete': 'clipboard-check'
        };
        return icons[type] || 'file-text';
    }
    
    getStatusColor(status) {
        const colors = {
            'ready': 'success',
            'needsRefinement': 'warning',
            'needsRewrite': 'danger'
        };
        return colors[status] || 'secondary';
    }
    
    getWeeklyEvaluations() {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        
        return this.dataManager.getEvaluations().filter(evaluation => 
            new Date(evaluation.timestamp) > oneWeekAgo
        ).length;
    }
    
    getAverageINVESTScore() {
        const evaluations = this.dataManager.getEvaluations()
            .filter(evaluation => evaluation.results?.investScore?.total);
        
        if (evaluations.length === 0) return 'N/A';
        
        const average = evaluations.reduce((sum, evaluation) => 
            sum + evaluation.results.investScore.total, 0
        ) / evaluations.length;
        
        return average.toFixed(1);
    }
    
    setupFormValidation(formId) {
        console.log(`Setting up validation for ${formId}`);
        
        const form = document.getElementById(formId);
        if (!form) {
            console.warn(`Form ${formId} not found`);
            return;
        }
        
        // Add real-time validation
        const requiredFields = form.querySelectorAll('[required]');
        requiredFields.forEach(field => {
            field.addEventListener('blur', () => {
                this.validateField(field);
            });
            
            field.addEventListener('input', () => {
                // Clear validation state on input
                field.classList.remove('is-invalid', 'is-valid');
                const feedback = field.parentNode.querySelector('.invalid-feedback');
                if (feedback) {
                    feedback.remove();
                }
            });
        });
        
        // Validate form on submit
        form.addEventListener('submit', (e) => {
            if (!this.validateForm(form)) {
                e.preventDefault();
                e.stopPropagation();
            }
        });
        
        console.log(`Validation set up for ${formId}`);
    }
    
    validateField(field) {
        const isValid = field.checkValidity();
        
        // Remove existing feedback
        const existingFeedback = field.parentNode.querySelector('.invalid-feedback');
        if (existingFeedback) {
            existingFeedback.remove();
        }
        
        if (isValid) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
        } else {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
            
            // Add error message
            const feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            feedback.textContent = field.validationMessage || 'Este campo es requerido';
            field.parentNode.appendChild(feedback);
        }
        
        return isValid;
    }
    
    validateForm(form) {
        const fields = form.querySelectorAll('[required]');
        let isValid = true;
        
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    setupAutoSave(formId) {
        console.log(`Setting up auto-save for ${formId}`);
        
        const form = document.getElementById(formId);
        if (!form) {
            console.warn(`Form ${formId} not found`);
            return;
        }
        
        let autoSaveTimeout;
        const pageId = this.currentPage;
        
        // Auto-save on form changes
        form.addEventListener('input', () => {
            clearTimeout(autoSaveTimeout);
            autoSaveTimeout = setTimeout(() => {
                this.saveFormState(pageId, form);
            }, 2000); // Save after 2 seconds of inactivity
        });
        
        form.addEventListener('change', () => {
            clearTimeout(autoSaveTimeout);
            autoSaveTimeout = setTimeout(() => {
                this.saveFormState(pageId, form);
            }, 1000); // Save after 1 second for select/radio changes
        });
        
        console.log(`Auto-save set up for ${formId}`);
    }
    
    saveFormState(pageId, form) {
        try {
            const formData = {};
            
            // Collect form data
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                if (input.type === 'radio') {
                    if (input.checked) {
                        formData[input.name] = input.value;
                    }
                } else if (input.type === 'checkbox') {
                    formData[input.id] = input.checked;
                } else {
                    formData[input.id] = input.value;
                }
            });
            
            // Save to localStorage
            localStorage.setItem(`formState_${pageId}`, JSON.stringify(formData));
            
            // Show auto-save indicator
            this.showAutoSaveIndicator();
            
            console.log(`Form state saved for ${pageId}`);
            
        } catch (error) {
            console.error(`Error saving form state for ${pageId}:`, error);
        }
    }
    
    showAutoSaveIndicator() {
        // Remove existing indicator
        const existing = document.querySelector('.auto-save-indicator');
        if (existing) {
            existing.remove();
        }
        
        // Create new indicator
        const indicator = document.createElement('div');
        indicator.className = 'auto-save-indicator position-fixed bottom-0 end-0 m-3';
        indicator.innerHTML = `
            <div class="toast show" role="alert">
                <div class="toast-body bg-success text-white">
                    <i class="bi bi-check-circle me-2"></i>
                    Guardado automáticamente
                </div>
            </div>
        `;
        
        document.body.appendChild(indicator);
        
        // Remove after 2 seconds
        setTimeout(() => {
            indicator.remove();
        }, 2000);
    }
    
    setupINVESTProgressTracking() {
        console.log('Setting up INVEST progress tracking');
    }
    
    setupINVESTCalculation() {
        // Setup radio button interactions
        this.setupScoringInteractions();
        
        const button = document.getElementById('calculate-invest-score');
        if (button) {
            button.addEventListener('click', () => {
                this.calculateAndShowINVESTScore();
            });
        }
    }
    
    setupScoringInteractions() {
        // Add event listeners for radio button interactions
        document.addEventListener('change', (e) => {
            if (e.target.type === 'radio' && e.target.name) {
                // Update visual state
                this.updateScoringOptionState(e.target);
                
                // Update progress
                this.updateINVESTProgress();
            }
        });
        
        // Add click handlers for scoring options
        document.addEventListener('click', (e) => {
            const scoringOption = e.target.closest('.scoring-option');
            if (scoringOption) {
                const radio = scoringOption.querySelector('input[type="radio"]');
                if (radio && !radio.checked) {
                    radio.checked = true;
                    radio.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }
        });
    }
    
    updateScoringOptionState(radioInput) {
        const criterionCard = radioInput.closest('.criterion-card');
        if (!criterionCard) return;
        
        // Remove selected class from all options in this criterion
        const allOptions = criterionCard.querySelectorAll('.scoring-option');
        allOptions.forEach(option => {
            option.classList.remove('selected', 'score-excellent', 'score-good', 'score-fair', 'score-poor');
        });
        
        // Add selected class to the chosen option
        const selectedOption = radioInput.closest('.scoring-option');
        if (selectedOption) {
            selectedOption.classList.add('selected');
            
            // Add visual feedback based on score
            const score = parseInt(radioInput.value);
            const criterionId = radioInput.name;
            const criteria = this.dataManager.getINVESTCriteria();
            const criterion = criteria.find(c => c.id === criterionId);
            const maxScore = criterion ? criterion.maxScore : 3;
            const percentage = (score / maxScore) * 100;
            
            // Add appropriate score class
            if (percentage === 100) {
                selectedOption.classList.add('score-excellent');
            } else if (percentage >= 67) {
                selectedOption.classList.add('score-good');
            } else if (percentage >= 33) {
                selectedOption.classList.add('score-fair');
            } else {
                selectedOption.classList.add('score-poor');
            }
            
            // Update criterion card header with score indicator
            this.updateCriterionCardHeader(criterionCard, score, maxScore);
        }
    }
    
    updateCriterionCardHeader(criterionCard, score, maxScore) {
        const header = criterionCard.querySelector('.card-header');
        if (!header) return;
        
        // Remove existing score indicator
        const existingIndicator = header.querySelector('.score-indicator');
        if (existingIndicator) {
            existingIndicator.remove();
        }
        
        // Add new score indicator
        const percentage = (score / maxScore) * 100;
        let indicatorClass = 'bg-secondary';
        let indicatorIcon = 'circle';
        
        if (percentage === 100) {
            indicatorClass = 'bg-success';
            indicatorIcon = 'check-circle-fill';
        } else if (percentage >= 67) {
            indicatorClass = 'bg-info';
            indicatorIcon = 'check-circle';
        } else if (percentage >= 33) {
            indicatorClass = 'bg-warning';
            indicatorIcon = 'exclamation-circle';
        } else {
            indicatorClass = 'bg-danger';
            indicatorIcon = 'x-circle';
        }
        
        const indicator = document.createElement('span');
        indicator.className = `score-indicator badge ${indicatorClass} ms-2`;
        indicator.innerHTML = `<i class="bi bi-${indicatorIcon} me-1"></i>${score}/${maxScore}`;
        
        const title = header.querySelector('h6');
        if (title) {
            title.appendChild(indicator);
        }
    }
    
    updateINVESTProgress() {
        const criteria = this.dataManager.getINVESTCriteria();
        let completedCriteria = 0;
        
        criteria.forEach(criterion => {
            const selected = document.querySelector(`input[name="${criterion.id}"]:checked`);
            if (selected) {
                completedCriteria++;
            }
        });
        
        const progress = (completedCriteria / criteria.length) * 100;
        const progressBar = document.getElementById('invest-progress-bar');
        const progressPercentage = document.getElementById('progress-percentage');
        
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
            progressBar.setAttribute('aria-valuenow', progress);
        }
        
        if (progressPercentage) {
            progressPercentage.textContent = `${Math.round(progress)}%`;
        }
        
        // Enable/disable calculate button based on completion
        const calculateButton = document.getElementById('calculate-invest-score');
        if (calculateButton) {
            if (progress === 100) {
                calculateButton.disabled = false;
                calculateButton.classList.remove('btn-secondary');
                calculateButton.classList.add('btn-primary');
                calculateButton.innerHTML = '<i class="bi bi-calculator me-2"></i>Calcular Puntuación INVEST';
            } else {
                calculateButton.disabled = true;
                calculateButton.classList.remove('btn-primary');
                calculateButton.classList.add('btn-secondary');
                calculateButton.innerHTML = `<i class="bi bi-hourglass-split me-2"></i>Completa todos los criterios (${completedCriteria}/${criteria.length})`;
            }
        }
    }
    
    calculateAndShowINVESTScore() {
        const formData = this.collectINVESTFormData();
        
        if (!this.validateINVESTForm(formData)) {
            this.showToast('warning', 'Formulario incompleto', 'Por favor completa todos los campos requeridos');
            return;
        }
        
        try {
            const result = this.evaluationEngine.calculateINVESTScore(
                formData.responses,
                formData.context,
                formData.role
            );
            
            this.showINVESTResults(result, formData);
            
            // Save evaluation
            const evaluation = {
                type: 'invest',
                evaluator: { role: formData.role },
                context: formData.context,
                userStory: { 
                    title: formData.userStory.substring(0, 50) + '...',
                    description: formData.userStory 
                },
                responses: formData.responses,
                results: { investScore: result }
            };
            
            this.dataManager.saveEvaluation(evaluation);
            
        } catch (error) {
            console.error('Error calculating INVEST score:', error);
            this.showToast('error', 'Error de cálculo', 'No se pudo calcular la puntuación INVEST');
        }
    }
    
    collectINVESTFormData() {
        const role = document.getElementById('evaluator-role')?.value || '';
        const context = document.getElementById('context')?.value || '';
        const userStory = document.getElementById('user-story')?.value || '';
        
        const responses = {};
        const criteria = this.dataManager.getINVESTCriteria();
        
        criteria.forEach(criterion => {
            const selected = document.querySelector(`input[name="${criterion.id}"]:checked`);
            if (selected) {
                responses[criterion.id] = parseInt(selected.value);
            }
        });
        
        return { role, context, userStory, responses };
    }
    
    validateINVESTForm(formData) {
        if (!formData.role || !formData.context || !formData.userStory) {
            return false;
        }
        
        const criteria = this.dataManager.getINVESTCriteria();
        return criteria.every(criterion => 
            formData.responses.hasOwnProperty(criterion.id)
        );
    }
    
    showINVESTResults(result, formData) {
        // Create and show results modal
        const modal = this.createINVESTResultsModal(result, formData);
        document.body.appendChild(modal);
        
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
        
        // Create chart after modal is shown
        modal.addEventListener('shown.bs.modal', () => {
            if (this.chartManager && this.chartManager.isChartJSAvailable()) {
                setTimeout(() => {
                    this.chartManager.createINVESTBreakdownChart('invest-breakdown-chart', result.criteriaBreakdown);
                }, 100);
            }
        });
        
        // Remove modal when hidden
        modal.addEventListener('hidden.bs.modal', () => {
            if (this.chartManager) {
                this.chartManager.destroyChart('invest-breakdown-chart');
            }
            modal.remove();
        });
    }
    
    createINVESTResultsModal(result, formData) {
        const statusClass = {
            'ready': 'success',
            'needsRefinement': 'warning', 
            'needsRewrite': 'danger'
        }[result.status] || 'secondary';
        
        const statusIcon = {
            'ready': 'check-circle-fill',
            'needsRefinement': 'exclamation-triangle-fill',
            'needsRewrite': 'x-circle-fill'
        }[result.status] || 'info-circle-fill';
        
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-${statusClass} text-white">
                        <h5 class="modal-title">
                            <i class="bi bi-${statusIcon} me-2"></i>
                            Resultado Evaluación INVEST
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="text-center mb-4">
                            <div class="score-display score-status-${result.status}">
                                <div class="score-number">${result.total}</div>
                                <div class="score-label">de ${result.maxPossible} puntos (${result.percentage}%)</div>
                            </div>
                        </div>
                        
                        <div class="criteria-breakdown mb-4">
                            ${this.chartManager && this.chartManager.isChartJSAvailable() ? 
                                '<div class="chart-container"><canvas id="invest-breakdown-chart"></canvas></div>' :
                                this.generateCriteriaBreakdown(result.criteriaBreakdown)
                            }
                        </div>
                        
                        ${result.recommendations.length > 0 ? `
                            <div class="recommendations">
                                <h6><i class="bi bi-lightbulb me-2"></i>Recomendaciones</h6>
                                <div class="recommendations-list">
                                    ${result.recommendations.map(rec => `
                                        <div class="recommendation-item">
                                            <div class="recommendation-priority ${rec.priority}"></div>
                                            <div>
                                                <strong>${rec.action}</strong>
                                                <p class="mb-0 text-muted small">${rec.details}</p>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        <button type="button" class="btn btn-primary" onclick="window.location.hash = '/reports'">
                            Ver Reportes
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        return modal;
    }
    
    generateCriteriaBreakdown(breakdown) {
        return Object.entries(breakdown).map(([criterionId, data]) => `
            <div class="criterion-score">
                <div class="criterion-name">${criterionId.charAt(0).toUpperCase() + criterionId.slice(1)}</div>
                <div class="criterion-points">${data.score}/${data.maxScore}</div>
                <div class="progress mt-1" style="height: 4px;">
                    <div class="progress-bar" style="width: ${data.percentage}%"></div>
                </div>
            </div>
        `).join('');
    }
    
    showToast(type, title, message) {
        // Use the app's toast system if available
        if (window.app && window.app.showToast) {
            window.app.showToast(type, title, message);
            return;
        }
        
        // Fallback: create our own toast
        const toastContainer = document.getElementById('toast-container') || this.createToastContainer();
        
        const toastId = `toast-${Date.now()}`;
        const iconClass = {
            success: 'bi-check-circle-fill',
            error: 'bi-exclamation-triangle-fill',
            warning: 'bi-exclamation-circle-fill',
            info: 'bi-info-circle-fill'
        }[type] || 'bi-info-circle-fill';

        const bgClass = {
            success: 'bg-success',
            error: 'bg-danger',
            warning: 'bg-warning',
            info: 'bg-info'
        }[type] || 'bg-info';

        const toastHTML = `
            <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="toast-header ${bgClass} text-white">
                    <i class="bi ${iconClass} me-2"></i>
                    <strong class="me-auto">${title}</strong>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
                <div class="toast-body">
                    ${message}
                </div>
            </div>
        `;

        toastContainer.insertAdjacentHTML('beforeend', toastHTML);

        const toastElement = document.getElementById(toastId);
        const toast = new bootstrap.Toast(toastElement, {
            autohide: true,
            delay: type === 'error' ? 8000 : 5000
        });

        toast.show();

        // Remove toast element after it's hidden
        toastElement.addEventListener('hidden.bs.toast', () => {
            toastElement.remove();
        });
    }
    
    createToastContainer() {
        const container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        document.body.appendChild(container);
        return container;
    }
    
    restoreFormState(pageId) {
        console.log(`Restoring form state for ${pageId}`);
        
        try {
            const savedState = localStorage.getItem(`formState_${pageId}`);
            if (!savedState) {
                console.log(`No saved state found for ${pageId}`);
                return;
            }
            
            const formData = JSON.parse(savedState);
            console.log(`Restoring form data for ${pageId}:`, formData);
            
            // Restore basic form fields
            Object.entries(formData).forEach(([fieldId, value]) => {
                const field = document.getElementById(fieldId);
                if (field) {
                    if (field.type === 'radio') {
                        // Handle radio buttons
                        const radioButton = document.querySelector(`input[name="${fieldId}"][value="${value}"]`);
                        if (radioButton) {
                            radioButton.checked = true;
                            this.updateScoringOptionState(radioButton);
                        }
                    } else {
                        // Handle regular inputs, selects, textareas
                        field.value = value;
                    }
                }
            });
            
            // Update progress if this is INVEST evaluation
            if (pageId === 'invest-evaluation') {
                this.updateINVESTProgress();
            }
            
            console.log(`Form state restored for ${pageId}`);
            
        } catch (error) {
            console.error(`Error restoring form state for ${pageId}:`, error);
        }
    }
    
    initializeMoSCoWEvaluation(data) {
        console.log('Initializing MoSCoW evaluation');
        
        // Generate MoSCoW criterion cards
        this.generateMoSCoWCriterionCards();
        
        // Setup form validation and auto-save
        this.setupFormValidation('moscow-form');
        this.setupAutoSave('moscow-form');
        
        // Setup classify button
        this.setupMoSCoWClassification();
        
        // Restore form state if exists
        this.restoreFormState('moscow-evaluation');
    }
    
    generateMoSCoWCriterionCards() {
        const container = document.getElementById('moscow-criteria-container');
        if (!container) {
            console.warn('MoSCoW criteria container not found');
            return;
        }
        
        const questions = this.dataManager.getQuestions('moscow');
        const categories = this.dataManager.getMoSCoWCategories();
        
        if (!questions || !categories) {
            console.error('Missing MoSCoW data');
            container.innerHTML = '<div class="alert alert-warning">Error loading MoSCoW data</div>';
            return;
        }
        
        let cardsHTML = '<div class="row">';
        
        categories.forEach(category => {
            const categoryQuestions = questions[category.id] || [];
            
            // Ensure categoryQuestions is an array
            const questionsArray = Array.isArray(categoryQuestions) ? categoryQuestions : [];
            
            cardsHTML += `
                <div class="col-md-6 mb-4">
                    <div class="card h-100 moscow-category-card" data-category="${category.id}">
                        <div class="card-header" style="background-color: ${category.color}; color: white;">
                            <h6 class="mb-0">
                                <i class="bi bi-${category.icon} me-2"></i>
                                ${category.name}
                            </h6>
                        </div>
                        <div class="card-body">
                            <p class="text-muted small mb-3">${category.description}</p>
                            
                            <div class="moscow-questions">
                                ${questionsArray.map((question, index) => `
                                    <div class="form-check mb-2">
                                        <input class="form-check-input" type="checkbox" 
                                               id="${category.id}_q${index}" 
                                               name="moscow_${category.id}" 
                                               value="${index}"
                                               data-weight="${question.weight || 1}">
                                        <label class="form-check-label small" for="${category.id}_q${index}">
                                            ${question.text || question}
                                        </label>
                                    </div>
                                `).join('')}
                            </div>
                            
                            <div class="category-score mt-3">
                                <div class="progress" style="height: 8px;">
                                    <div class="progress-bar" style="background-color: ${category.color}; width: 0%"></div>
                                </div>
                                <small class="text-muted">Coincidencias: <span class="score">0</span>/${questionsArray.length}</small>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        cardsHTML += '</div>';
        container.innerHTML = cardsHTML;
        
        // Setup question change listeners
        this.setupMoSCoWQuestionListeners();
    }
    
    setupMoSCoWQuestionListeners() {
        document.addEventListener('change', (e) => {
            if (e.target.matches('input[name^="moscow_"]')) {
                this.updateMoSCoWCategoryScore(e.target);
            }
        });
    }
    
    updateMoSCoWCategoryScore(checkbox) {
        const card = checkbox.closest('.moscow-category-card');
        if (!card) return;
        
        const category = card.getAttribute('data-category');
        const checkboxes = card.querySelectorAll(`input[name="moscow_${category}"]`);
        const checkedCount = card.querySelectorAll(`input[name="moscow_${category}"]:checked`).length;
        const totalCount = checkboxes.length;
        
        // Update progress bar
        const progressBar = card.querySelector('.progress-bar');
        const scoreSpan = card.querySelector('.score');
        
        if (progressBar && scoreSpan) {
            const percentage = totalCount > 0 ? (checkedCount / totalCount) * 100 : 0;
            progressBar.style.width = `${percentage}%`;
            scoreSpan.textContent = checkedCount;
        }
    }
    
    setupMoSCoWClassification() {
        const button = document.getElementById('classify-moscow');
        if (button) {
            button.addEventListener('click', () => {
                this.calculateAndShowMoSCoWResults();
            });
        }
    }
    
    calculateAndShowMoSCoWResults() {
        const formData = this.collectMoSCoWFormData();
        
        if (!this.validateMoSCoWForm(formData)) {
            this.showToast('warning', 'Formulario incompleto', 'Por favor completa la información del requisito');
            return;
        }
        
        try {
            const result = this.evaluationEngine.classifyMoSCoW(
                formData.responses,
                formData.context
            );
            
            this.showMoSCoWResults(result, formData);
            
            // Save evaluation
            const evaluation = {
                type: 'moscow',
                context: formData.context,
                requirement: {
                    title: formData.title,
                    description: formData.description,
                    justification: formData.justification
                },
                responses: formData.responses,
                results: { moscowClassification: result }
            };
            
            this.dataManager.saveEvaluation(evaluation);
            
        } catch (error) {
            console.error('Error calculating MoSCoW classification:', error);
            this.showToast('error', 'Error de clasificación', 'No se pudo calcular la clasificación MoSCoW');
        }
    }
    
    collectMoSCoWFormData() {
        const title = document.getElementById('requirement-title')?.value || '';
        const description = document.getElementById('requirement-description')?.value || '';
        const context = document.getElementById('moscow-context')?.value || '';
        const justification = document.getElementById('business-justification')?.value || '';
        
        const responses = {};
        const categories = this.dataManager.getMoSCoWCategories();
        
        categories.forEach(category => {
            const checkboxes = document.querySelectorAll(`input[name="moscow_${category.id}"]:checked`);
            responses[category.id] = Array.from(checkboxes).map(cb => parseInt(cb.value));
        });
        
        return { title, description, context, justification, responses };
    }
    
    validateMoSCoWForm(formData) {
        return formData.title && formData.description && formData.context;
    }
    
    showMoSCoWResults(result, formData) {
        // Create and show results modal
        const modal = this.createMoSCoWResultsModal(result, formData);
        document.body.appendChild(modal);
        
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
        
        // Remove modal when hidden
        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }
    
    createMoSCoWResultsModal(result, formData) {
        const category = this.dataManager.getMoSCoWCategories().find(cat => cat.id === result.classification);
        const categoryColor = category ? category.color : '#6c757d';
        const categoryName = category ? category.name : result.classification;
        
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header text-white" style="background-color: ${categoryColor}">
                        <h5 class="modal-title">
                            <i class="bi bi-${category?.icon || 'tag'} me-2"></i>
                            Clasificación MoSCoW
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="text-center mb-4">
                            <div class="classification-result">
                                <div class="classification-badge" style="background-color: ${categoryColor}">
                                    ${categoryName}
                                </div>
                                <div class="confidence-indicator mt-2">
                                    <small class="text-muted">Confianza: ${Math.round(result.confidence * 100)}%</small>
                                    <div class="progress mt-1" style="height: 6px;">
                                        <div class="progress-bar" style="width: ${result.confidence * 100}%; background-color: ${categoryColor}"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="requirement-summary mb-4">
                            <h6>Requisito Evaluado</h6>
                            <p><strong>${formData.title}</strong></p>
                            <p class="text-muted small">${formData.description}</p>
                        </div>
                        
                        ${result.reasoning.length > 0 ? `
                            <div class="reasoning mb-4">
                                <h6><i class="bi bi-lightbulb me-2"></i>Razonamiento</h6>
                                <ul class="list-unstyled">
                                    ${result.reasoning.map(reason => `
                                        <li class="mb-2">
                                            <i class="bi bi-arrow-right text-muted me-2"></i>
                                            ${reason}
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        ` : ''}
                        
                        ${result.recommendations.length > 0 ? `
                            <div class="recommendations">
                                <h6><i class="bi bi-exclamation-triangle me-2"></i>Recomendaciones</h6>
                                <div class="recommendations-list">
                                    ${result.recommendations.map(rec => `
                                        <div class="recommendation-item">
                                            <div class="recommendation-priority ${rec.priority}"></div>
                                            <div>
                                                <strong>${rec.action}</strong>
                                                <p class="mb-0 text-muted small">${rec.details}</p>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        <button type="button" class="btn btn-primary" onclick="window.location.hash = '/reports'">
                            Ver Reportes
                        </button>
                    </div>
                </div>
            </div>
        `;
        return modal;
    }
    
    initializeCompleteEvaluation(data) {
        console.log('Initializing complete evaluation');
    }
    
    initializeReports(data) {
        console.log('Initializing reports');
        
        // Generate reports content
        this.generateReportsContent();
        
        // Setup filters
        this.setupReportsFilters();
        
        // Setup export functionality
        this.setupReportsExport();
        
        // Load initial data
        this.loadReportsData();
    }
    
    generateReportsContent() {
        const container = document.getElementById('main-content');
        if (!container) return;
        
        const evaluations = this.dataManager.getEvaluations();
        
        container.innerHTML = `
            <div class="container">
                <div class="row mb-4">
                    <div class="col-12">
                        <h1 class="h2 mb-3">
                            <i class="bi bi-bar-chart text-info me-2"></i>
                            Reportes y Analytics
                        </h1>
                        <p class="text-muted">Análisis detallado de evaluaciones INVEST y clasificaciones MoSCoW</p>
                    </div>
                </div>
                
                <!-- Filters -->
                <div class="row mb-4">
                    <div class="col-12">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="mb-0">
                                    <i class="bi bi-funnel me-2"></i>
                                    Filtros
                                </h5>
                            </div>
                            <div class="card-body">
                                <div class="row">
                                    <div class="col-md-3 mb-3">
                                        <label class="form-label">Fecha Desde</label>
                                        <input type="date" class="form-control" id="filter-date-from">
                                    </div>
                                    <div class="col-md-3 mb-3">
                                        <label class="form-label">Fecha Hasta</label>
                                        <input type="date" class="form-control" id="filter-date-to">
                                    </div>
                                    <div class="col-md-3 mb-3">
                                        <label class="form-label">Rol</label>
                                        <select class="form-select" id="filter-role">
                                            <option value="">Todos los roles</option>
                                            ${this.generateRoleOptions()}
                                        </select>
                                    </div>
                                    <div class="col-md-3 mb-3">
                                        <label class="form-label">Contexto</label>
                                        <select class="form-select" id="filter-context">
                                            <option value="">Todos los contextos</option>
                                            ${this.generateContextOptions()}
                                        </select>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <label class="form-label">Tipo de Evaluación</label>
                                        <select class="form-select" id="filter-type">
                                            <option value="">Todos los tipos</option>
                                            <option value="invest">INVEST</option>
                                            <option value="moscow">MoSCoW</option>
                                            <option value="complete">Completa</option>
                                        </select>
                                    </div>
                                    <div class="col-md-6 mb-3 d-flex align-items-end">
                                        <button type="button" class="btn btn-primary me-2" id="apply-filters">
                                            <i class="bi bi-search me-2"></i>Aplicar Filtros
                                        </button>
                                        <button type="button" class="btn btn-outline-secondary" id="clear-filters">
                                            <i class="bi bi-x-circle me-2"></i>Limpiar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Summary Cards -->
                <div class="row mb-4">
                    <div class="col-md-3 mb-3">
                        <div class="card text-center">
                            <div class="card-body">
                                <i class="bi bi-clipboard-data fs-1 text-primary mb-2"></i>
                                <h3 class="mb-1" id="total-evaluations">${evaluations.length}</h3>
                                <p class="text-muted mb-0">Total Evaluaciones</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 mb-3">
                        <div class="card text-center">
                            <div class="card-body">
                                <i class="bi bi-check-circle fs-1 text-success mb-2"></i>
                                <h3 class="mb-1" id="ready-stories">0</h3>
                                <p class="text-muted mb-0">Stories Listas</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 mb-3">
                        <div class="card text-center">
                            <div class="card-body">
                                <i class="bi bi-star fs-1 text-warning mb-2"></i>
                                <h3 class="mb-1" id="average-score">0</h3>
                                <p class="text-muted mb-0">Score Promedio</p>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-3 mb-3">
                        <div class="card text-center">
                            <div class="card-body">
                                <i class="bi bi-calendar-week fs-1 text-info mb-2"></i>
                                <h3 class="mb-1" id="this-week">0</h3>
                                <p class="text-muted mb-0">Esta Semana</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Charts -->
                <div class="row mb-4">
                    <div class="col-lg-6 mb-4">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="mb-0">
                                    <i class="bi bi-pie-chart me-2"></i>
                                    Distribución por Estado INVEST
                                </h5>
                            </div>
                            <div class="card-body">
                                <div class="chart-container">
                                    <canvas id="invest-status-chart"></canvas>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6 mb-4">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="mb-0">
                                    <i class="bi bi-bar-chart me-2"></i>
                                    Distribución MoSCoW
                                </h5>
                            </div>
                            <div class="card-body">
                                <div class="chart-container">
                                    <canvas id="moscow-distribution-chart"></canvas>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="row mb-4">
                    <div class="col-lg-8 mb-4">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="mb-0">
                                    <i class="bi bi-graph-up me-2"></i>
                                    Tendencia de Puntuaciones
                                </h5>
                            </div>
                            <div class="card-body">
                                <div class="chart-container">
                                    <canvas id="trend-chart"></canvas>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-4 mb-4">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="mb-0">
                                    <i class="bi bi-people me-2"></i>
                                    Rendimiento por Rol
                                </h5>
                            </div>
                            <div class="card-body">
                                <div class="chart-container">
                                    <canvas id="role-performance-chart"></canvas>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Export Section -->
                <div class="row mb-4">
                    <div class="col-12">
                        <div class="card">
                            <div class="card-header">
                                <h5 class="mb-0">
                                    <i class="bi bi-download me-2"></i>
                                    Exportar Datos
                                </h5>
                            </div>
                            <div class="card-body">
                                <div class="row">
                                    <div class="col-md-6">
                                        <p class="text-muted">Exporta los datos de evaluaciones en diferentes formatos</p>
                                        <div class="btn-group" role="group">
                                            <button type="button" class="btn btn-outline-primary" id="export-json">
                                                <i class="bi bi-file-earmark-code me-2"></i>JSON
                                            </button>
                                            <button type="button" class="btn btn-outline-success" id="export-csv">
                                                <i class="bi bi-file-earmark-spreadsheet me-2"></i>CSV
                                            </button>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <p class="text-muted">Importar evaluaciones desde archivo</p>
                                        <input type="file" class="form-control" id="import-file" accept=".json,.csv">
                                        <button type="button" class="btn btn-outline-info mt-2" id="import-data">
                                            <i class="bi bi-upload me-2"></i>Importar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                ${evaluations.length === 0 ? `
                    <div class="row">
                        <div class="col-12">
                            <div class="card">
                                <div class="card-body text-center py-5">
                                    <i class="bi bi-inbox fs-1 text-muted mb-3"></i>
                                    <h3>No hay evaluaciones disponibles</h3>
                                    <p class="text-muted">Crea tu primera evaluación para ver reportes detallados</p>
                                    <div class="mt-4">
                                        <a href="#/invest" class="btn btn-primary me-2">
                                            <i class="bi bi-plus-circle me-2"></i>Evaluación INVEST
                                        </a>
                                        <a href="#/moscow" class="btn btn-warning">
                                            <i class="bi bi-plus-circle me-2"></i>Clasificación MoSCoW
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    setupReportsFilters() {
        const applyButton = document.getElementById('apply-filters');
        const clearButton = document.getElementById('clear-filters');
        
        if (applyButton) {
            applyButton.addEventListener('click', () => {
                this.applyReportsFilters();
            });
        }
        
        if (clearButton) {
            clearButton.addEventListener('click', () => {
                this.clearReportsFilters();
            });
        }
    }
    
    applyReportsFilters() {
        const filters = {
            dateFrom: document.getElementById('filter-date-from')?.value,
            dateTo: document.getElementById('filter-date-to')?.value,
            role: document.getElementById('filter-role')?.value,
            context: document.getElementById('filter-context')?.value,
            type: document.getElementById('filter-type')?.value
        };
        
        console.log('Applying filters:', filters);
        
        // Filter evaluations
        let evaluations = this.dataManager.getEvaluations();
        
        if (filters.dateFrom) {
            const fromDate = new Date(filters.dateFrom);
            evaluations = evaluations.filter(evaluation => new Date(evaluation.timestamp) >= fromDate);
        }
        
        if (filters.dateTo) {
            const toDate = new Date(filters.dateTo);
            toDate.setHours(23, 59, 59, 999); // End of day
            evaluations = evaluations.filter(evaluation => new Date(evaluation.timestamp) <= toDate);
        }
        
        if (filters.role) {
            evaluations = evaluations.filter(evaluation => evaluation.evaluator?.role === filters.role);
        }
        
        if (filters.context) {
            evaluations = evaluations.filter(evaluation => evaluation.context === filters.context);
        }
        
        if (filters.type) {
            evaluations = evaluations.filter(evaluation => evaluation.type === filters.type);
        }
        
        // Update reports with filtered data
        this.updateReportsData(evaluations);
        
        this.showToast('success', 'Filtros aplicados', `Mostrando ${evaluations.length} evaluaciones`);
    }
    
    clearReportsFilters() {
        document.getElementById('filter-date-from').value = '';
        document.getElementById('filter-date-to').value = '';
        document.getElementById('filter-role').value = '';
        document.getElementById('filter-context').value = '';
        document.getElementById('filter-type').value = '';
        
        // Reset to all data
        this.loadReportsData();
        
        this.showToast('info', 'Filtros limpiados', 'Mostrando todas las evaluaciones');
    }
    
    loadReportsData() {
        const evaluations = this.dataManager.getEvaluations();
        this.updateReportsData(evaluations);
    }
    
    updateReportsData(evaluations) {
        // Update summary cards
        this.updateSummaryCards(evaluations);
        
        // Update charts
        this.updateReportsCharts(evaluations);
    }
    
    updateSummaryCards(evaluations) {
        const totalElement = document.getElementById('total-evaluations');
        const readyElement = document.getElementById('ready-stories');
        const averageElement = document.getElementById('average-score');
        const weekElement = document.getElementById('this-week');
        
        if (totalElement) totalElement.textContent = evaluations.length;
        
        // Count ready stories
        const readyStories = evaluations.filter(evaluation => 
            evaluation.results?.investScore?.status === 'ready'
        ).length;
        if (readyElement) readyElement.textContent = readyStories;
        
        // Calculate average score
        const investEvaluations = evaluations.filter(evaluation => evaluation.results?.investScore?.total);
        const averageScore = investEvaluations.length > 0 
            ? investEvaluations.reduce((sum, evaluation) => sum + evaluation.results.investScore.total, 0) / investEvaluations.length
            : 0;
        if (averageElement) averageElement.textContent = averageScore.toFixed(1);
        
        // Count this week's evaluations
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        const thisWeek = evaluations.filter(evaluation => 
            new Date(evaluation.timestamp) > oneWeekAgo
        ).length;
        if (weekElement) weekElement.textContent = thisWeek;
    }
    
    updateReportsCharts(evaluations) {
        if (!this.chartManager) {
            console.warn('Chart Manager not available');
            return;
        }
        
        // INVEST Status Distribution
        const investEvaluations = evaluations.filter(evaluation => evaluation.results?.investScore);
        const statusDistribution = {
            ready: 0,
            needsRefinement: 0,
            needsRewrite: 0
        };
        
        investEvaluations.forEach(evaluation => {
            const status = evaluation.results.investScore.status;
            if (statusDistribution.hasOwnProperty(status)) {
                statusDistribution[status]++;
            }
        });
        
        this.chartManager.createMoSCoWDistributionChart('invest-status-chart', {
            ready: statusDistribution.ready,
            refinement: statusDistribution.needsRefinement,
            rewrite: statusDistribution.needsRewrite,
            unused: 0
        });
        
        // MoSCoW Distribution
        const moscowEvaluations = evaluations.filter(evaluation => evaluation.results?.moscowClassification);
        const moscowDistribution = {
            must: 0,
            should: 0,
            could: 0,
            wont: 0
        };
        
        moscowEvaluations.forEach(evaluation => {
            const category = evaluation.results.moscowClassification.classification;
            if (moscowDistribution.hasOwnProperty(category)) {
                moscowDistribution[category]++;
            }
        });
        
        this.chartManager.createMoSCoWDistributionChart('moscow-distribution-chart', moscowDistribution);
        
        // Trend Chart
        this.chartManager.createTrendChart('trend-chart', investEvaluations);
        
        // Role Performance Chart
        this.chartManager.createRolePerformanceChart('role-performance-chart', investEvaluations);
    }
    
    setupReportsExport() {
        const exportJsonBtn = document.getElementById('export-json');
        const exportCsvBtn = document.getElementById('export-csv');
        const importBtn = document.getElementById('import-data');
        const importFile = document.getElementById('import-file');
        
        if (exportJsonBtn) {
            exportJsonBtn.addEventListener('click', () => {
                this.exportData('json');
            });
        }
        
        if (exportCsvBtn) {
            exportCsvBtn.addEventListener('click', () => {
                this.exportData('csv');
            });
        }
        
        if (importBtn && importFile) {
            importBtn.addEventListener('click', () => {
                this.importData(importFile);
            });
        }
    }
    
    exportData(format) {
        try {
            const data = this.dataManager.exportEvaluations(format);
            const filename = `evaluaciones_${new Date().toISOString().split('T')[0]}.${format}`;
            
            const blob = new Blob([data], { 
                type: format === 'json' ? 'application/json' : 'text/csv' 
            });
            
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            this.showToast('success', 'Exportación exitosa', `Archivo ${filename} descargado`);
            
        } catch (error) {
            console.error('Error exporting data:', error);
            this.showToast('error', 'Error de exportación', 'No se pudo exportar los datos');
        }
    }
    
    importData(fileInput) {
        const file = fileInput.files[0];
        if (!file) {
            this.showToast('warning', 'No hay archivo', 'Por favor selecciona un archivo para importar');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = e.target.result;
                const format = file.name.endsWith('.csv') ? 'csv' : 'json';
                
                const result = this.dataManager.importEvaluations(data, format);
                
                this.showToast('success', 'Importación exitosa', 
                    `${result.imported} nuevas evaluaciones, ${result.updated} actualizadas`);
                
                // Refresh reports
                this.loadReportsData();
                
                // Clear file input
                fileInput.value = '';
                
            } catch (error) {
                console.error('Error importing data:', error);
                this.showToast('error', 'Error de importación', 'No se pudo importar el archivo');
            }
        };
        
        reader.readAsText(file);
    }
    
    initializeDashboard(data) {
        console.log('Initializing dashboard');
    }
    
    showHelp(criterionId) {
        console.log(`Showing help for ${criterionId}`);
        
        const helpContent = this.dataManager.getHelpContent(criterionId);
        if (!helpContent) {
            console.warn(`No help content found for criterion: ${criterionId}`);
            this.showToast('warning', 'Ayuda no disponible', `No hay contenido de ayuda para ${criterionId}`);
            return;
        }
        
        // Create help modal
        const modal = this.createHelpModal(criterionId, helpContent);
        document.body.appendChild(modal);
        
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
        
        // Remove modal when hidden
        modal.addEventListener('hidden.bs.modal', () => {
            modal.remove();
        });
    }
    
    createHelpModal(criterionId, helpContent) {
        const modal = document.createElement('div');
        modal.className = 'modal fade';
        modal.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-info text-white">
                        <h5 class="modal-title">
                            <i class="bi bi-question-circle me-2"></i>
                            ${helpContent.title || `Ayuda: ${criterionId}`}
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="help-content">
                            <p class="lead">${helpContent.description || 'Descripción no disponible'}</p>
                            
                            ${helpContent.scoringGuide ? this.generateScoringGuideHTML(helpContent.scoringGuide) : ''}
                            
                            ${helpContent.tips ? `
                                <div class="mt-4">
                                    <h6><i class="bi bi-lightbulb me-2"></i>Tips Útiles</h6>
                                    <ul class="list-unstyled">
                                        ${helpContent.tips.map(tip => `
                                            <li class="mb-2">
                                                <i class="bi bi-check-circle text-success me-2"></i>
                                                ${tip}
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                    </div>
                </div>
            </div>
        `;
        return modal;
    }
    
    generateScoringGuideHTML(scoringGuide) {
        return `
            <div class="scoring-guide mt-4">
                <h6><i class="bi bi-star me-2"></i>Guía de Puntuación</h6>
                <div class="row">
                    ${Object.entries(scoringGuide).map(([score, data]) => `
                        <div class="col-md-6 mb-3">
                            <div class="card h-100">
                                <div class="card-body">
                                    <div class="d-flex align-items-center mb-2">
                                        <span class="badge bg-primary me-2">${score}</span>
                                        <strong>${data.label}</strong>
                                    </div>
                                    <p class="small text-muted mb-2">${data.description}</p>
                                    ${data.examples ? `
                                        <div class="examples">
                                            <small class="text-muted"><strong>Ejemplos:</strong></small>
                                            <ul class="small mt-1">
                                                ${data.examples.map(example => `<li>${example}</li>`).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    handleFormSubmission(form) {
        console.log('Form submitted:', form.id);
    }
    
    saveCurrentForm() {
        console.log('Saving current form');
    }
    
    closeAllModals() {
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            const bsModal = bootstrap.Modal.getInstance(modal);
            if (bsModal) bsModal.hide();
        });
    }
    
    showLoadingState(container) {
        container.innerHTML = `
            <div class="text-center py-5">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Cargando...</span>
                </div>
                <p class="mt-3 text-muted">Cargando página...</p>
            </div>
        `;
    }
    
    showErrorState(container, error) {
        if (!container) {
            console.error('Container not provided to showErrorState');
            return;
        }
        
        container.innerHTML = `
            <div class="alert alert-danger" role="alert">
                <h4 class="alert-heading">Error</h4>
                <p>No se pudo cargar el contenido de la página.</p>
                <hr>
                <p class="mb-0">Error técnico: ${error.message}</p>
                <button class="btn btn-outline-danger mt-2" onclick="window.location.reload()">
                    <i class="bi bi-arrow-clockwise me-2"></i>Recargar Página
                </button>
            </div>
        `;
    }

    // Helper methods for generating options
    generateRoleOptions() {
        const roles = this.dataManager.getRoles();
        if (!roles || !Array.isArray(roles)) {
            console.warn('No roles data available');
            return '';
        }
        return roles.map(role => 
            `<option value="${role.id}">${role.name}</option>`
        ).join('');
    }
    

    
    // Helper methods for evaluation display
    getEvaluationIcon(type) {
        const icons = {
            'invest': 'check-square',
            'moscow': 'sort-numeric-down',
            'complete': 'clipboard-check',
            'integrated': 'clipboard-check'
        };
        return icons[type] || 'file-text';
    }
    
    getStatusColor(status) {
        const colors = {
            'ready': 'success',
            'needsRefinement': 'warning',
            'needsRewrite': 'danger'
        };
        return colors[status] || 'secondary';
    }
    
    getWeeklyEvaluations() {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        
        return this.dataManager.getEvaluations()
            .filter(evaluation => new Date(evaluation.timestamp) > oneWeekAgo)
            .length;
    }
    
    getAverageINVESTScore() {
        const evaluations = this.dataManager.getEvaluations()
            .filter(evaluation => evaluation.results?.investScore?.total);
        
        if (evaluations.length === 0) return '0';
        
        const totalScore = evaluations.reduce((sum, evaluation) => 
            sum + evaluation.results.investScore.total, 0);
        
        return Math.round((totalScore / evaluations.length) * 10) / 10;
    }
    
    // Form handling methods
    setupFormValidation(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        
        // Add real-time validation
        form.addEventListener('input', (e) => {
            this.validateField(e.target);
        });
        
        form.addEventListener('change', (e) => {
            this.validateField(e.target);
            this.updateProgress(formId);
        });
    }
    
    validateField(field) {
        if (!field) return;
        
        const isValid = field.checkValidity();
        field.classList.toggle('is-valid', isValid && field.value);
        field.classList.toggle('is-invalid', !isValid && field.value);
    }
    
    setupAutoSave(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        
        // Auto-save every 30 seconds
        setInterval(() => {
            this.saveFormState(formId);
        }, 30000);
        
        // Save on form change
        form.addEventListener('change', () => {
            this.saveFormState(formId);
        });
    }
    
    saveFormState(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        
        const formData = new FormData(form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        localStorage.setItem(`formState_${formId}`, JSON.stringify(data));
    }
    
    restoreFormState(pageId) {
        const formId = `${pageId.replace('-', '_')}_form`;
        const savedData = localStorage.getItem(`formState_${formId}`);
        
        if (!savedData) return;
        
        try {
            const data = JSON.parse(savedData);
            
            Object.entries(data).forEach(([key, value]) => {
                const field = document.querySelector(`[name="${key}"]`);
                if (field) {
                    field.value = value;
                    if (field.type === 'radio' && field.value === value) {
                        field.checked = true;
                    }
                }
            });
            
        } catch (error) {
            console.error('Error restoring form state:', error);
        }
    }
    
    setupINVESTProgressTracking() {
        const form = document.getElementById('invest-form');
        if (!form) return;
        
        form.addEventListener('change', () => {
            this.updateINVESTProgress();
        });
    }
    
    updateINVESTProgress() {
        const criteria = this.dataManager.getINVESTCriteria();
        let completedCriteria = 0;
        
        criteria.forEach(criterion => {
            const selected = document.querySelector(`input[name="${criterion.id}"]:checked`);
            if (selected) {
                completedCriteria++;
            }
        });
        
        const percentage = (completedCriteria / criteria.length) * 100;
        const progressBar = document.getElementById('invest-progress-bar');
        const progressText = document.getElementById('progress-percentage');
        const calculateBtn = document.getElementById('calculate-invest-score');
        
        if (progressBar) {
            progressBar.style.width = `${percentage}%`;
        }
        
        if (progressText) {
            progressText.textContent = `${Math.round(percentage)}%`;
        }
        
        if (calculateBtn) {
            if (completedCriteria === criteria.length) {
                calculateBtn.disabled = false;
                calculateBtn.className = 'btn btn-primary btn-lg px-5 py-3';
                calculateBtn.innerHTML = '<i class="bi bi-calculator me-2"></i>Calcular Puntuación INVEST';
            } else {
                calculateBtn.disabled = true;
                calculateBtn.className = 'btn btn-secondary btn-lg px-5 py-3';
                calculateBtn.innerHTML = `<i class="bi bi-hourglass-split me-2"></i>Completa todos los criterios (${completedCriteria}/${criteria.length})`;
            }
        }
    }
    
    setupINVESTCalculation() {
        const calculateBtn = document.getElementById('calculate-invest-score');
        if (!calculateBtn) return;
        
        calculateBtn.addEventListener('click', () => {
            this.calculateAndShowINVESTResults();
        });
    }
    
    calculateAndShowINVESTResults() {
        const form = document.getElementById('invest-form');
        if (!form) return;
        
        const formData = new FormData(form);
        const responses = {};
        const evaluatorRole = formData.get('evaluator-role');
        const context = formData.get('context');
        const userStory = formData.get('user-story');
        
        // Collect INVEST responses
        this.dataManager.getINVESTCriteria().forEach(criterion => {
            responses[criterion.id] = parseInt(formData.get(criterion.id)) || 0;
        });
        
        // Calculate score
        const results = this.evaluationEngine.calculateINVESTScore(responses, context, evaluatorRole);
        
        // Save evaluation
        const evaluation = {
            type: 'invest',
            evaluator: { role: evaluatorRole },
            context: context,
            userStory: { title: userStory.substring(0, 50) + '...', description: userStory },
            responses: responses,
            results: { investScore: results }
        };
        
        this.dataManager.saveEvaluation(evaluation);
        
        // Show results modal
        this.showINVESTResults(results);
    }
    
    showINVESTResults(results) {
        // Create and show results modal
        const modalHtml = this.generateINVESTResultsModal(results);
        
        // Remove existing modal if any
        const existingModal = document.getElementById('invest-results-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add modal to page
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('invest-results-modal'));
        modal.show();
    }
    
    generateINVESTResultsModal(results) {
        const statusClass = this.getStatusColor(results.status);
        const statusText = {
            'ready': 'Lista para Sprint',
            'needsRefinement': 'Necesita Refinamiento',
            'needsRewrite': 'Necesita Reescritura'
        }[results.status] || 'Estado Desconocido';
        
        return `
            <div class="modal fade" id="invest-results-modal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header bg-${statusClass} text-white">
                            <h5 class="modal-title">
                                <i class="bi bi-check-square me-2"></i>
                                Resultados Evaluación INVEST
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row mb-4">
                                <div class="col-md-6">
                                    <div class="score-display score-status-${results.status}">
                                        <div class="score-number">${results.total}</div>
                                        <div class="score-label">de ${results.maxPossible} puntos</div>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="text-center">
                                        <h4 class="text-${statusClass}">${statusText}</h4>
                                        <p class="text-muted">${results.percentage}% de calidad INVEST</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="criteria-breakdown mb-4">
                                <h6>Desglose por Criterio:</h6>
                                <div class="row">
                                    ${Object.entries(results.criteriaBreakdown).map(([criterion, data]) => `
                                        <div class="col-md-4 mb-2">
                                            <div class="criterion-score">
                                                <div class="criterion-name">${criterion.toUpperCase()}</div>
                                                <div class="criterion-points">${data.score}/${data.maxScore}</div>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            
                            ${results.recommendations.length > 0 ? `
                                <div class="recommendations">
                                    <h6>Recomendaciones:</h6>
                                    <ul class="recommendations-list">
                                        ${results.recommendations.map(rec => `
                                            <li class="recommendation-item">
                                                <div class="recommendation-priority ${rec.priority}"></div>
                                                <div>
                                                    <strong>${rec.action}</strong><br>
                                                    <small class="text-muted">${rec.details}</small>
                                                </div>
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            ` : ''}
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                            <button type="button" class="btn btn-primary" onclick="window.location.hash = '/dashboard'">
                                Ir al Dashboard
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Initialize methods for other evaluation types
    async initializeMoSCoWEvaluation(data) {
        // Generate MoSCoW criteria cards
        this.generateMoSCoWCriteriaCards();
        
        // Setup form validation and auto-save
        this.setupFormValidation('moscow-form');
        this.setupAutoSave('moscow-form');
        
        // Setup classification button
        this.setupMoSCoWClassification();
        
        // Restore form state if exists
        this.restoreFormState('moscow-evaluation');
    }
    
    generateMoSCoWCriteriaCards() {
        const container = document.getElementById('moscow-criteria-container');
        const categories = this.dataManager.getMoSCoWCategories();
        
        if (!container || !categories.length) return;
        
        container.innerHTML = categories.map(category => 
            this.generateMoSCoWCategoryCard(category)
        ).join('');
    }
    
    generateMoSCoWCategoryCard(category) {
        const questions = this.dataManager.getQuestions('moscow', category.id);
        
        return `
            <div class="card mb-4 moscow-${category.id}">
                <div class="card-header" style="border-left: 4px solid ${category.color}">
                    <h6 class="mb-0">
                        <i class="bi bi-${category.icon} me-2" style="color: ${category.color}"></i>
                        ${category.name}
                    </h6>
                </div>
                <div class="card-body">
                    <p class="text-muted mb-3">${category.description}</p>
                    
                    ${Array.isArray(questions) && questions.length > 0 ? `
                        <div class="moscow-questions">
                            ${questions.map((question, index) => `
                                <div class="form-check mb-2">
                                    <input class="form-check-input" type="checkbox" 
                                           id="${category.id}_${index}" 
                                           name="moscow_${category.id}" 
                                           value="${index}">
                                    <label class="form-check-label" for="${category.id}_${index}">
                                        ${typeof question === 'object' ? question.text : question}
                                    </label>
                                </div>
                            `).join('')}
                        </div>
                    ` : `
                        <p class="text-muted"><em>No hay preguntas específicas para esta categoría</em></p>
                    `}
                </div>
            </div>
        `;
    }
    
    setupMoSCoWClassification() {
        const classifyBtn = document.getElementById('classify-moscow');
        if (!classifyBtn) return;
        
        classifyBtn.addEventListener('click', () => {
            this.calculateAndShowMoSCoWResults();
        });
    }
    
    calculateAndShowMoSCoWResults() {
        const form = document.getElementById('moscow-form');
        if (!form) return;
        
        const formData = new FormData(form);
        const responses = {};
        const context = formData.get('moscow-context');
        const title = formData.get('requirement-title');
        const description = formData.get('requirement-description');
        
        // Collect MoSCoW responses
        this.dataManager.getMoSCoWCategories().forEach(category => {
            const categoryResponses = formData.getAll(`moscow_${category.id}`);
            responses[`${category.id}_questions`] = categoryResponses;
        });
        
        // Calculate classification
        const results = this.evaluationEngine.classifyMoSCoW(responses, context);
        
        // Save evaluation
        const evaluation = {
            type: 'moscow',
            context: context,
            requirement: { title: title, description: description },
            responses: responses,
            results: { moscowClassification: results }
        };
        
        this.dataManager.saveEvaluation(evaluation);
        
        // Show results
        this.showMoSCoWResults(results);
    }
    
    showMoSCoWResults(results) {
        // Create and show results modal
        const modalHtml = this.generateMoSCoWResultsModal(results);
        
        // Remove existing modal if any
        const existingModal = document.getElementById('moscow-results-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add modal to page
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('moscow-results-modal'));
        modal.show();
    }
    
    generateMoSCoWResultsModal(results) {
        const category = this.dataManager.getMoSCoWCategories()
            .find(cat => cat.id === results.classification);
        
        const categoryColor = category?.color || '#6c757d';
        const categoryName = category?.name || results.classification.toUpperCase();
        
        return `
            <div class="modal fade" id="moscow-results-modal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header" style="background-color: ${categoryColor}; color: white;">
                            <h5 class="modal-title">
                                <i class="bi bi-sort-numeric-down me-2"></i>
                                Clasificación MoSCoW
                            </h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="text-center mb-4">
                                <div class="classification-badge" style="background-color: ${categoryColor}; color: white;">
                                    ${categoryName}
                                </div>
                                <p class="mt-2 text-muted">Confianza: ${Math.round(results.confidence * 100)}%</p>
                            </div>
                            
                            ${results.reasoning.length > 0 ? `
                                <div class="mb-4">
                                    <h6>Justificación:</h6>
                                    <ul>
                                        ${results.reasoning.map(reason => `<li>${reason}</li>`).join('')}
                                    </ul>
                                </div>
                            ` : ''}
                            
                            ${results.recommendations.length > 0 ? `
                                <div class="recommendations">
                                    <h6>Recomendaciones:</h6>
                                    <ul class="recommendations-list">
                                        ${results.recommendations.map(rec => `
                                            <li class="recommendation-item">
                                                <div class="recommendation-priority ${rec.priority}"></div>
                                                <div>
                                                    <strong>${rec.action}</strong><br>
                                                    <small class="text-muted">${rec.details}</small>
                                                </div>
                                            </li>
                                        `).join('')}
                                    </ul>
                                </div>
                            ` : ''}
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                            <button type="button" class="btn btn-primary" onclick="window.location.hash = '/dashboard'">
                                Ir al Dashboard
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    async initializeCompleteEvaluation(data) {
        // Placeholder for complete evaluation initialization
        console.log('Complete evaluation initialized');
    }
    
    async initializeReports(data) {
        // Placeholder for reports initialization
        console.log('Reports initialized');
    }
    
    async initializeDashboard(data) {
        // Initialize dashboard charts if chart manager is available
        if (this.chartManager) {
            this.initializeDashboardCharts();
        }
        
        // Update dashboard metrics
        this.updateDashboardMetrics();
    }
    
    initializeDashboardCharts() {
        // Initialize MoSCoW distribution chart
        const moscowCanvas = document.getElementById('moscow-distribution-chart');
        if (moscowCanvas && this.chartManager) {
            this.chartManager.createMoSCoWDistributionChart('moscow-distribution-chart');
        }
    }
    
    updateDashboardMetrics() {
        // Update total evaluations
        const totalElement = document.getElementById('total-evaluations');
        if (totalElement) {
            totalElement.textContent = this.dataManager.getEvaluations().length;
        }
        
        // Update ready stories
        const readyElement = document.getElementById('ready-stories');
        if (readyElement) {
            const readyCount = this.dataManager.getEvaluations()
                .filter(e => e.results?.investScore?.status === 'ready').length;
            readyElement.textContent = readyCount;
        }
        
        // Update MUST have count
        const mustElement = document.getElementById('must-have-count');
        if (mustElement) {
            const mustCount = this.dataManager.getEvaluations()
                .filter(e => e.results?.moscowClassification?.classification === 'must').length;
            mustElement.textContent = mustCount;
        }
        
        // Update average INVEST score
        const avgElement = document.getElementById('avg-invest-score');
        if (avgElement) {
            avgElement.textContent = this.getAverageINVESTScore();
        }
    }
    
    // Utility methods
    showLoadingState(container) {
        container.innerHTML = `
            <div class="text-center py-5">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Cargando...</span>
                </div>
                <p class="mt-3 text-muted">Cargando contenido...</p>
            </div>
        `;
    }
    

    
    showHelp(criterionId, context = 'general', role = 'general') {
        const helpContent = this.dataManager.getHelpContent(criterionId, context, role);
        
        if (!helpContent) {
            console.warn(`No help content found for criterion: ${criterionId}`);
            return;
        }
        
        // Show help modal with content
        this.showHelpModal(helpContent);
    }
    
    showHelpModal(helpContent) {
        const modalHtml = `
            <div class="modal fade" id="help-modal-dynamic" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${helpContent.title}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <p class="lead">${helpContent.description}</p>
                            
                            ${helpContent.scoringGuide ? `
                                <div class="scoring-guide">
                                    <h6>Guía de Puntuación:</h6>
                                    ${Object.entries(helpContent.scoringGuide).map(([score, guide]) => `
                                        <div class="card mb-2">
                                            <div class="card-body">
                                                <h6 class="card-title">${score} puntos - ${guide.label}</h6>
                                                <p class="card-text">${guide.description}</p>
                                                ${guide.examples && guide.examples.length > 0 ? `
                                                    <div class="examples">
                                                        <strong>Ejemplos:</strong>
                                                        <ul>
                                                            ${guide.examples.map(example => `<li>${example}</li>`).join('')}
                                                        </ul>
                                                    </div>
                                                ` : ''}
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            ` : ''}
                            
                            ${helpContent.tips && helpContent.tips.length > 0 ? `
                                <div class="tips mt-4">
                                    <h6>Consejos:</h6>
                                    <ul>
                                        ${helpContent.tips.map(tip => `<li>${tip}</li>`).join('')}
                                    </ul>
                                </div>
                            ` : ''}
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Remove existing modal if any
        const existingModal = document.getElementById('help-modal-dynamic');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Add modal to page
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('help-modal-dynamic'));
        modal.show();
    }
    
    saveCurrentForm() {
        if (this.currentPage) {
            this.saveFormState(`${this.currentPage.replace('-', '_')}_form`);
        }
    }
    
    closeAllModals() {
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            const bsModal = bootstrap.Modal.getInstance(modal);
            if (bsModal) {
                bsModal.hide();
            }
        });
    }
    
    handleFormSubmission(form) {
        // Prevent default form submission and handle via JavaScript
        console.log('Form submitted:', form.id);
        
        if (form.id === 'invest-form') {
            this.calculateAndShowINVESTResults();
        } else if (form.id === 'moscow-form') {
            this.calculateAndShowMoSCoWResults();
        }
    }
    
    updateProgress(formId) {
        if (formId === 'invest-form') {
            this.updateINVESTProgress();
        }
        // Add other form progress updates as needed
    }
}