// Data Manager - JavaScript Vanilla
// Sistema de Evaluación INVEST + MoSCoW

window.DataManager = function() {
    this.data = {};
    this.evaluations = [];
    this.currentUser = { role: 'general', name: 'Usuario' };
    this.autoSaveInterval = null;
    this.eventListeners = {};
    this.isLoaded = false;
};

window.DataManager.prototype.loadData = function() {
    var self = this;
    
    return new Promise(function(resolve, reject) {
        var configFiles = [
            { key: 'invest', file: 'data/invest-criteria.json' },
            { key: 'moscow', file: 'data/moscow-categories.json' },
            { key: 'roles', file: 'data/roles.json' },
            { key: 'contexts', file: 'data/contexts.json' },
            { key: 'questions', file: 'data/questions.json' },
            { key: 'help', file: 'data/help-content.json' },
            { key: 'scoringOptions', file: 'data/scoring-options.json' },
            { key: 'roleChecklists', file: 'data/role-checklists.json' },
            { key: 'evaluationConfig', file: 'data/evaluation-config.json' },
            { key: 'financialChecklist', file: 'data/financial-invest-checklist.json' },
            { key: 'integratedFramework', file: 'data/integrated-evaluation-framework.json' },
            { key: 'summaryTemplates', file: 'data/summary-templates.json' },
            { key: 'ui', file: 'data/ui-config.json' }
        ];
        
        console.log('📁 Cargando archivos de configuración...');
        
        var loadPromises = configFiles.map(function(config) {
            return self.loadJSONWithFallback(config.file, config.key);
        });
        
        Promise.allSettled(loadPromises).then(function(results) {
            results.forEach(function(result, index) {
                var key = configFiles[index].key;
                if (result.status === 'fulfilled') {
                    self.data[key] = result.value;
                    console.log('✅ Configuración cargada: ' + key);
                } else {
                    console.warn('⚠️ Error cargando ' + key + ', usando configuración por defecto');
                    self.data[key] = self.getDefaultConfig(key);
                }
            });
            
            // Validate critical configurations
            self.validateConfigurations();
            
            // Load existing evaluations from localStorage
            self.loadEvaluationsFromStorage();
            
            // Setup auto-save
            self.setupAutoSave();
            
            self.isLoaded = true;
            console.log('✅ Todas las configuraciones cargadas');
            resolve();
        }).catch(function(error) {
            console.error('Error in loadData:', error);
            self.isLoaded = true; // Set to true to prevent infinite loading
            reject(error);
        });
    });
};

window.DataManager.prototype.loadJSONWithFallback = function(url, configKey) {
    var self = this;
    
    return new Promise(function(resolve, reject) {
        fetch(url)
            .then(function(response) {
                if (!response.ok) {
                    throw new Error('HTTP ' + response.status + ': ' + response.statusText);
                }
                return response.json();
            })
            .then(function(data) {
                resolve(data);
            })
            .catch(function(error) {
                console.error('Error loading ' + url + ':', error);
                // Return default configuration instead of throwing
                resolve(self.getDefaultConfig(configKey));
            });
    });
};

window.DataManager.prototype.getDefaultConfig = function(configKey) {
    var defaults = {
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
};

window.DataManager.prototype.validateConfigurations = function() {
    // Validate critical configurations
    var requiredConfigs = ['invest', 'moscow', 'roles', 'contexts'];
    var self = this;
    
    requiredConfigs.forEach(function(config) {
        if (!self.data[config]) {
            throw new Error('Critical configuration missing: ' + config);
        }
    });
    
    // Validate INVEST criteria structure
    if (!this.data.invest.criteria || !Array.isArray(this.data.invest.criteria)) {
        throw new Error('Invalid INVEST criteria configuration');
    }
    
    // Validate MoSCoW categories
    if (!this.data.moscow.categories || this.data.moscow.categories.length !== 4) {
        console.warn('MoSCoW categories configuration may be incomplete');
    }
    
    console.log('✅ Configuraciones validadas correctamente');
};

window.DataManager.prototype.setupAutoSave = function() {
    var self = this;
    // Auto-save every 30 seconds
    this.autoSaveInterval = setInterval(function() {
        self.saveToStorage();
    }, 30000);
    
    console.log('💾 Auto-guardado configurado (cada 30 segundos)');
};

window.DataManager.prototype.loadEvaluationsFromStorage = function() {
    try {
        var stored = localStorage.getItem('evaluations');
        if (stored) {
            this.evaluations = JSON.parse(stored);
            console.log('📊 ' + this.evaluations.length + ' evaluaciones cargadas desde localStorage');
        }
    } catch (error) {
        console.error('Error loading evaluations from storage:', error);
        this.evaluations = [];
    }
};

window.DataManager.prototype.saveToStorage = function() {
    try {
        localStorage.setItem('evaluations', JSON.stringify(this.evaluations));
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        localStorage.setItem('lastSave', new Date().toISOString());
    } catch (error) {
        console.error('Error saving to storage:', error);
    }
};

window.DataManager.prototype.saveEvaluation = function(evaluation) {
    evaluation.id = evaluation.id || this.generateUUID();
    evaluation.timestamp = new Date().toISOString();
    evaluation.version = '1.0';
    
    var existingIndex = -1;
    for (var i = 0; i < this.evaluations.length; i++) {
        if (this.evaluations[i].id === evaluation.id) {
            existingIndex = i;
            break;
        }
    }
    
    if (existingIndex >= 0) {
        this.evaluations[existingIndex] = evaluation;
        console.log('📝 Evaluación actualizada: ' + evaluation.id);
    } else {
        this.evaluations.push(evaluation);
        console.log('📝 Nueva evaluación guardada: ' + evaluation.id);
    }
    
    this.saveToStorage();
    this.triggerEvent('evaluationSaved', evaluation);
    
    return evaluation;
};

window.DataManager.prototype.getEvaluations = function() {
    return this.evaluations.slice(); // Return copy to prevent direct modification
};

window.DataManager.prototype.getEvaluationById = function(id) {
    for (var i = 0; i < this.evaluations.length; i++) {
        if (this.evaluations[i].id === id) {
            return this.evaluations[i];
        }
    }
    return null;
};

window.DataManager.prototype.getRecentEvaluations = function(limit) {
    limit = limit || 5;
    return this.evaluations
        .slice()
        .sort(function(a, b) {
            return new Date(b.timestamp) - new Date(a.timestamp);
        })
        .slice(0, limit);
};

window.DataManager.prototype.generateUUID = function() {
    return 'eval-' + Date.now() + '-' + Math.random().toString(36).substring(2, 11);
};

// Event system for reactive updates
window.DataManager.prototype.addEventListener = function(event, callback) {
    if (!this.eventListeners[event]) {
        this.eventListeners[event] = [];
    }
    this.eventListeners[event].push(callback);
};

window.DataManager.prototype.triggerEvent = function(event, data) {
    if (this.eventListeners[event]) {
        var self = this;
        this.eventListeners[event].forEach(function(callback) {
            try {
                callback(data);
            } catch (error) {
                console.error('Error in event listener for ' + event + ':', error);
            }
        });
    }
};

// Configuration getters
window.DataManager.prototype.getINVESTCriteria = function() {
    return this.data.invest && this.data.invest.criteria ? this.data.invest.criteria : [];
};

window.DataManager.prototype.getMoSCoWCategories = function() {
    return this.data.moscow && this.data.moscow.categories ? this.data.moscow.categories : [];
};

window.DataManager.prototype.getRoles = function() {
    return this.data.roles && this.data.roles.roles ? this.data.roles.roles : [];
};

window.DataManager.prototype.getContexts = function() {
    return this.data.contexts && this.data.contexts.contexts ? this.data.contexts.contexts : [];
};

window.DataManager.prototype.getHelpContent = function(criterionId, context, role) {
    context = context || 'general';
    role = role || 'general';
    
    var helpContent = this.data.help && this.data.help.investHelp && this.data.help.investHelp[criterionId];
    if (!helpContent) {
        console.warn('No help found for criterion: ' + criterionId);
        return {
            title: criterionId.charAt(0).toUpperCase() + criterionId.slice(1),
            description: 'Ayuda para el criterio ' + criterionId,
            examples: [],
            roleGuidance: ''
        };
    }
    
    // Clone the help content to avoid modifying the original
    var contextualHelp = JSON.parse(JSON.stringify(helpContent));
    
    // Add contextual examples if available
    if (helpContent.contextualExamples && helpContent.contextualExamples[context]) {
        contextualHelp.contextualExamples = helpContent.contextualExamples[context];
    }
    
    // Add role-specific tips if available
    if (helpContent.roleTips && helpContent.roleTips[role]) {
        contextualHelp.roleTips = helpContent.roleTips[role];
    }
    
    return contextualHelp;
};

window.DataManager.prototype.getQuestions = function(type, criterionId) {
    if (type === 'invest') {
        return this.data.questions && this.data.questions.investQuestions && this.data.questions.investQuestions[criterionId] ? 
               this.data.questions.investQuestions[criterionId] : {};
    } else if (type === 'moscow') {
        return this.data.questions && this.data.questions.moscowQuestions ? 
               this.data.questions.moscowQuestions : {};
    }
    return {};
};

window.DataManager.prototype.getQuestionsByRole = function(criterion, role, context) {
    context = context || 'all';
    var questions = this.getQuestions('invest', criterion);
    
    if (!questions) {
        console.warn('No questions found for criterion: ' + criterion);
        return [];
    }
    
    var roleQuestions = questions[role] || [];
    var generalQuestions = questions.general || [];
    
    // Ensure questions are arrays and have proper structure
    if (!Array.isArray(roleQuestions)) roleQuestions = [];
    if (!Array.isArray(generalQuestions)) generalQuestions = [];
    
    // Filter by context if specified
    if (context !== 'all') {
        roleQuestions = roleQuestions.filter(function(q) {
            return q && typeof q === 'object' && (q.context === 'all' || q.context === context);
        });
        generalQuestions = generalQuestions.filter(function(q) {
            return q && typeof q === 'object' && (q.context === 'all' || q.context === context);
        });
    }
    
    var allQuestions = generalQuestions.concat(roleQuestions);
    console.log('Questions for ' + criterion + ', role ' + role + ', context ' + context + ':', allQuestions);
    return allQuestions;
};

window.DataManager.prototype.getScoringOptions = function(criterion, score) {
    if (!this.data.scoringOptions || !this.data.scoringOptions.investScoring || !this.data.scoringOptions.investScoring[criterion]) {
        console.warn('No scoring options found for criterion: ' + criterion);
        return {
            label: 'Score ' + score,
            description: 'Puntuación ' + score + ' para ' + criterion,
            examples: [],
            indicators: []
        };
    }
    
    var options = this.data.scoringOptions.investScoring[criterion][score.toString()];
    if (!options) {
        console.warn('No scoring options found for ' + criterion + ' score ' + score);
        return {
            label: 'Score ' + score,
            description: 'Puntuación ' + score + ' para ' + criterion,
            examples: [],
            indicators: []
        };
    }
    
    return options;
};

// User management
window.DataManager.prototype.setCurrentUser = function(user) {
    this.currentUser = Object.assign({}, this.currentUser, user);
    localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    this.triggerEvent('userChanged', this.currentUser);
};

window.DataManager.prototype.getCurrentUser = function() {
    return Object.assign({}, this.currentUser);
};

// Cleanup
window.DataManager.prototype.destroy = function() {
    if (this.autoSaveInterval) {
        clearInterval(this.autoSaveInterval);
    }
    this.saveToStorage();
    this.eventListeners = {};
};