// Data Manager - Handles all data operations
// Sistema de Evaluación INVEST + MoSCoW

export class DataManager {
    constructor() {
        this.config = {};
        this.evaluations = [];
        this.currentUser = { role: 'general', name: 'Usuario' };
        this.autoSaveInterval = null;
        this.configCache = new Map();
        this.eventListeners = new Map();
    }
    
    async loadConfigurations() {
        const configFiles = [
            { key: 'invest', file: 'data/invest-criteria.json' },
            { key: 'moscow', file: 'data/moscow-categories.json' },
            { key: 'roles', file: 'data/roles.json' },
            { key: 'contexts', file: 'data/contexts.json' },
            { key: 'questions', file: 'data/questions.json' },
            { key: 'help', file: 'data/help-content.json' },
            { key: 'scoringOptions', file: 'data/scoring-options.json' },
            { key: 'roleChecklists', file: 'data/role-checklists.json' },
            { key: 'financialChecklist', file: 'data/financial-invest-checklist.json' },
            { key: 'integratedFramework', file: 'data/integrated-evaluation-framework.json' },
            { key: 'evaluationConfig', file: 'data/evaluation-config.json' },
            { key: 'summaryTemplates', file: 'data/summary-templates.json' },
            { key: 'ui', file: 'data/ui-config.json' }
        ];
        
        console.log('📁 Cargando archivos de configuración...');
        
        // Load all configs in parallel for faster startup
        const promises = configFiles.map(({ key, file }) => 
            this.loadJSONWithFallback(file, key)
        );
        
        const results = await Promise.allSettled(promises);
        
        // Process results and handle failures gracefully
        results.forEach((result, index) => {
            const { key } = configFiles[index];
            if (result.status === 'fulfilled') {
                this.config[key] = result.value;
                this.configCache.set(key, result.value);
                console.log(`✅ Configuración cargada: ${key}`);
            } else {
                console.warn(`⚠️ Error cargando ${key}, usando configuración por defecto`);
                this.config[key] = this.getDefaultConfig(key);
            }
        });
        
        // Validate critical configurations
        this.validateConfigurations();
        
        // Load existing evaluations from localStorage
        this.loadEvaluationsFromStorage();
        
        // Setup auto-save
        this.setupAutoSave();
        
        console.log('✅ Todas las configuraciones cargadas');
    }
    
    async loadJSONWithFallback(url, configKey) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const data = await response.json();
            return data;
        } catch (error) {
            console.error(`Error loading ${url}:`, error);
            // Return default configuration instead of throwing
            return this.getDefaultConfig(configKey);
        }
    }
    
    getDefaultConfig(configKey) {
        const defaults = {
            invest: {
                criteria: [
                    { id: 'independent', name: 'Independent', description: 'La story puede desarrollarse sin depender de otras', maxScore: 3 },
                    { id: 'negotiable', name: 'Negotiable', description: 'Los detalles pueden refinarse durante el sprint', maxScore: 3 },
                    { id: 'valuable', name: 'Valuable', description: 'Entrega valor tangible al usuario o negocio', maxScore: 3 },
                    { id: 'estimable', name: 'Estimable', description: 'El equipo puede estimar el esfuerzo con confianza', maxScore: 3 },
                    { id: 'small', name: 'Small', description: 'Completable dentro de un sprint', maxScore: 3 },
                    { id: 'testable', name: 'Testable', description: 'Se puede verificar objetivamente si está completa', maxScore: 3 }
                ],
                scoreThresholds: { ready: 16, needsRefinement: 12, needsRewrite: 8 }
            },
            moscow: {
                categories: [
                    { id: 'must', name: 'MUST Have', description: 'Sin esto, el sistema NO es viable', color: '#dc3545', icon: 'exclamation-triangle' },
                    { id: 'should', name: 'SHOULD Have', description: 'Importante pero con workaround temporal aceptable', color: '#fd7e14', icon: 'star' },
                    { id: 'could', name: 'COULD Have', description: 'Agrega valor pero no es crítico para el release', color: '#20c997', icon: 'plus-circle' },
                    { id: 'wont', name: 'WON\'T Have', description: 'Explícitamente fuera del alcance actual', color: '#6c757d', icon: 'minus-circle' }
                ],
                distributionTarget: { must: 60, should: 30, could: 10, wont: 0 }
            },
            roles: {
                roles: [
                    { id: 'product-owner', name: 'Product Owner', description: 'Responsable de definir valor de negocio', color: '#0d6efd' },
                    { id: 'scrum-master', name: 'Scrum Master', description: 'Facilitador del proceso ágil', color: '#6f42c1' },
                    { id: 'tech-lead', name: 'Tech Lead', description: 'Líder técnico del equipo', color: '#dc3545' },
                    { id: 'developer', name: 'Developer', description: 'Desarrollador del equipo', color: '#198754' },
                    { id: 'analyst', name: 'Business Analyst', description: 'Analista funcional', color: '#fd7e14' },
                    { id: 'architect', name: 'Software Architect', description: 'Arquitecto de software', color: '#20c997' }
                ]
            },
            contexts: {
                contexts: [
                    { id: 'financial', name: 'Sistema Financiero', description: 'Funcionalidades de pagos, transacciones, compliance' },
                    { id: 'integration', name: 'Integración', description: 'APIs, servicios externos, middleware' },
                    { id: 'frontend', name: 'Frontend/UI', description: 'Interfaces de usuario, UX, responsive' },
                    { id: 'backend', name: 'Backend/API', description: 'Servicios, lógica de negocio, datos' }
                ]
            },
            questions: { investQuestions: {}, moscowQuestions: {} },
            help: { investHelp: {}, moscowHelp: {} },
            summaryTemplates: { investSummary: {}, moscowSummary: {} },
            ui: {
                theme: { primary: '#0d6efd', secondary: '#6c757d', success: '#198754', warning: '#ffc107', danger: '#dc3545', info: '#0dcaf0' },
                navigation: [
                    { id: 'dashboard', label: 'Dashboard', icon: 'house', route: '/' },
                    { id: 'invest', label: 'Evaluación INVEST', icon: 'check-square', route: '/invest' },
                    { id: 'moscow', label: 'Priorización MoSCoW', icon: 'sort-numeric-down', route: '/moscow' },
                    { id: 'reports', label: 'Reportes', icon: 'bar-chart', route: '/reports' }
                ]
            }
        };
        
        return defaults[configKey] || {};
    }
    
    validateConfigurations() {
        // Validate critical configurations
        const requiredConfigs = ['invest', 'moscow', 'roles', 'contexts'];
        requiredConfigs.forEach(config => {
            if (!this.config[config]) {
                throw new Error(`Critical configuration missing: ${config}`);
            }
        });
        
        // Validate INVEST criteria structure
        if (!this.config.invest.criteria || !Array.isArray(this.config.invest.criteria)) {
            throw new Error('Invalid INVEST criteria configuration');
        }
        
        // Validate MoSCoW categories
        if (!this.config.moscow.categories || this.config.moscow.categories.length !== 4) {
            console.warn('MoSCoW categories configuration may be incomplete');
        }
        
        console.log('✅ Configuraciones validadas correctamente');
    }
    
    setupAutoSave() {
        // Auto-save every 30 seconds
        this.autoSaveInterval = setInterval(() => {
            this.saveToStorage();
        }, 30000);
        
        console.log('💾 Auto-guardado configurado (cada 30 segundos)');
    }
    
    loadEvaluationsFromStorage() {
        try {
            const stored = localStorage.getItem('evaluations');
            if (stored) {
                this.evaluations = JSON.parse(stored);
                console.log(`📊 ${this.evaluations.length} evaluaciones cargadas desde localStorage`);
            }
        } catch (error) {
            console.error('Error loading evaluations from storage:', error);
            this.evaluations = [];
        }
    }
    
    saveToStorage() {
        try {
            localStorage.setItem('evaluations', JSON.stringify(this.evaluations));
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            localStorage.setItem('lastSave', new Date().toISOString());
        } catch (error) {
            console.error('Error saving to storage:', error);
        }
    }
    
    saveEvaluation(evaluation) {
        evaluation.id = evaluation.id || this.generateUUID();
        evaluation.timestamp = new Date().toISOString();
        evaluation.version = '1.0';
        
        const existingIndex = this.evaluations.findIndex(e => e.id === evaluation.id);
        
        if (existingIndex >= 0) {
            this.evaluations[existingIndex] = evaluation;
            console.log(`📝 Evaluación actualizada: ${evaluation.id}`);
        } else {
            this.evaluations.push(evaluation);
            console.log(`📝 Nueva evaluación guardada: ${evaluation.id}`);
        }
        
        this.saveToStorage();
        this.triggerEvent('evaluationSaved', evaluation);
        
        return evaluation;
    }
    
    getEvaluations() {
        return [...this.evaluations]; // Return copy to prevent direct modification
    }
    
    getEvaluationById(id) {
        return this.evaluations.find(e => e.id === id);
    }
    
    getEvaluationsByType(type) {
        return this.evaluations.filter(e => e.type === type);
    }
    
    getEvaluationsByContext(context) {
        return this.evaluations.filter(e => e.context === context);
    }
    
    getEvaluationsByRole(role) {
        return this.evaluations.filter(e => e.evaluator?.role === role);
    }
    
    getRecentEvaluations(limit = 5) {
        return this.evaluations
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, limit);
    }
    
    deleteEvaluation(id) {
        const index = this.evaluations.findIndex(e => e.id === id);
        if (index >= 0) {
            const deleted = this.evaluations.splice(index, 1)[0];
            this.saveToStorage();
            this.triggerEvent('evaluationDeleted', deleted);
            console.log(`🗑️ Evaluación eliminada: ${id}`);
            return deleted;
        }
        return null;
    }
    
    exportEvaluations(format = 'json') {
        const evaluations = this.getEvaluations();
        switch (format.toLowerCase()) {
            case 'json':
                return JSON.stringify(evaluations, null, 2);
            case 'csv':
                return this.convertToCSV(evaluations);
            default:
                throw new Error(`Unsupported export format: ${format}`);
        }
    }
    
    convertToCSV(evaluations) {
        if (evaluations.length === 0) return '';
        
        const headers = ['ID', 'Timestamp', 'Type', 'Role', 'Context', 'Title', 'Score', 'Status', 'Classification'];
        const rows = evaluations.map(evaluation => [
            evaluation.id,
            evaluation.timestamp,
            evaluation.type,
            evaluation.evaluator?.role || '',
            evaluation.context || '',
            evaluation.userStory?.title || evaluation.requirement?.title || '',
            evaluation.results?.investScore?.total || '',
            evaluation.results?.investScore?.status || '',
            evaluation.results?.moscowClassification?.category || ''
        ]);
        
        return [headers, ...rows]
            .map(row => row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(','))
            .join('\n');
    }
    
    importEvaluations(data, format = 'json') {
        try {
            let importedEvaluations;
            
            if (format === 'json') {
                importedEvaluations = JSON.parse(data);
            } else {
                throw new Error(`Import format ${format} not supported yet`);
            }
            
            if (!Array.isArray(importedEvaluations)) {
                throw new Error('Invalid data format: expected array of evaluations');
            }
            
            // Validate and merge evaluations
            let imported = 0;
            let updated = 0;
            
            importedEvaluations.forEach(evaluation => {
                if (this.validateEvaluation(evaluation)) {
                    const existing = this.getEvaluationById(evaluation.id);
                    if (existing) {
                        updated++;
                    } else {
                        imported++;
                    }
                    this.saveEvaluation(evaluation);
                }
            });
            
            console.log(`📥 Importación completada: ${imported} nuevas, ${updated} actualizadas`);
            return { imported, updated };
            
        } catch (error) {
            console.error('Error importing evaluations:', error);
            throw error;
        }
    }
    
    validateEvaluation(evaluation) {
        return evaluation && 
               evaluation.id && 
               evaluation.type && 
               evaluation.timestamp;
    }
    
    generateUUID() {
        return 'eval-' + Date.now() + '-' + Math.random().toString(36).substring(2, 11);
    }
    
    // Event system for reactive updates
    addEventListener(event, callback) {
        if (!this.eventListeners.has(event)) {
            this.eventListeners.set(event, []);
        }
        this.eventListeners.get(event).push(callback);
    }
    
    removeEventListener(event, callback) {
        if (this.eventListeners.has(event)) {
            const listeners = this.eventListeners.get(event);
            const index = listeners.indexOf(callback);
            if (index >= 0) {
                listeners.splice(index, 1);
            }
        }
    }
    
    triggerEvent(event, data) {
        if (this.eventListeners.has(event)) {
            this.eventListeners.get(event).forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error(`Error in event listener for ${event}:`, error);
                }
            });
        }
    }
    
    // Configuration getters
    getINVESTCriteria() {
        return this.config.invest?.criteria || [];
    }
    
    getMoSCoWCategories() {
        return this.data.moscow?.categories || [];
    }
    
    getRoles() {
        return this.config.roles?.roles || [];
    }
    
    getContexts() {
        return this.data.contexts?.contexts || [];
    }
    
    getHelpContent(criterionId, context = 'general', role = 'general') {
        const helpContent = this.config.help?.investHelp?.[criterionId];
        if (!helpContent) return null;
        
        // Clone the help content to avoid modifying the original
        const contextualHelp = JSON.parse(JSON.stringify(helpContent));
        
        // Add contextual examples if available
        if (helpContent.contextualExamples?.[context]) {
            contextualHelp.contextualExamples = helpContent.contextualExamples[context];
        }
        
        // Add role-specific tips if available
        if (helpContent.roleTips?.[role]) {
            contextualHelp.roleTips = helpContent.roleTips[role];
        }
        
        return contextualHelp;
    }
    
    getQuestions(type, criterionId) {
        if (type === 'invest') {
            return this.data.questions?.investQuestions?.[criterionId] || {};
        } else if (type === 'moscow') {
            return this.data.questions?.moscowQuestions || {};
        }
        return {};
    }
    
    // User management
    setCurrentUser(user) {
        this.currentUser = { ...this.currentUser, ...user };
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        this.triggerEvent('userChanged', this.currentUser);
    }
    
    getCurrentUser() {
        return { ...this.currentUser };
    }
    
    // Cleanup
    destroy() {
        if (this.autoSaveInterval) {
            clearInterval(this.autoSaveInterval);
        }
        this.saveToStorage();
        this.eventListeners.clear();
    }
}