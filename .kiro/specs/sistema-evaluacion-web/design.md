# Design Document

## Overview

Este documento describe el diseño técnico para el Sistema de Evaluación INVEST + MoSCoW, una aplicación web completamente client-side que unifica los frameworks de evaluación existentes en una herramienta interactiva y moderna. La solución está diseñada como MVP/POC que funciona 100% en el navegador sin requerir backend.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Client Browser"
        A[HTML Pages] --> B[JavaScript Modules]
        B --> C[JSON Data Files]
        B --> D[LocalStorage]
        B --> E[Chart.js/D3.js]
        B --> F[Bootstrap/Tailwind CSS]
    end
    
    subgraph "Static Assets"
        G[index.html]
        H[CSS Files]
        I[JS Modules]
        J[JSON Config]
        K[Help Content]
    end
    
    G --> A
    H --> F
    I --> B
    J --> C
    K --> C
```

### Technology Stack

**Frontend Framework:** Vanilla JavaScript (ES6+) con módulos
**UI Framework:** Bootstrap 5.3 + Custom CSS
**Charts:** Chart.js 4.x para visualizaciones
**Icons:** Bootstrap Icons
**Storage:** LocalStorage + SessionStorage
**Build:** No build process - archivos estáticos servidos directamente

### Client-Side Only Constraints

- **No Backend:** Todo funciona en el navegador
- **No Database:** Datos en LocalStorage/SessionStorage
- **No Server Processing:** Toda lógica en JavaScript
- **Static Hosting:** Puede servirse desde cualquier servidor web estático
- **Offline Capable:** Funciona sin conexión una vez cargado

## Components and Interfaces

### Core JavaScript Modules

#### 1. App Controller (`js/app.js`)
```javascript
// Main application controller
class EvaluationApp {
    constructor() {
        this.router = new Router();
        this.dataManager = new DataManager();
        this.uiManager = new UIManager();
    }
    
    async init() {
        await this.dataManager.loadConfigurations();
        this.router.init();
        this.uiManager.init();
    }
}
```

#### 2. Data Manager (`js/data-manager.js`)
```javascript
// Handles all data operations
class DataManager {
    constructor() {
        this.config = {};
        this.evaluations = [];
        this.currentUser = null;
    }
    
    async loadConfigurations() {
        // Load all JSON config files
        this.config.invest = await this.loadJSON('data/invest-criteria.json');
        this.config.moscow = await this.loadJSON('data/moscow-categories.json');
        this.config.roles = await this.loadJSON('data/roles.json');
        this.config.help = await this.loadJSON('data/help-content.json');
    }
    
    saveEvaluation(evaluation) {
        // Save to localStorage
        const evaluations = this.getEvaluations();
        evaluations.push(evaluation);
        localStorage.setItem('evaluations', JSON.stringify(evaluations));
    }
    
    getEvaluations() {
        return JSON.parse(localStorage.getItem('evaluations') || '[]');
    }
}
```

#### 3. Router (`js/router.js`)
```javascript
// Simple client-side routing
class Router {
    constructor() {
        this.routes = {
            '/': 'dashboard',
            '/invest': 'invest-evaluation',
            '/moscow': 'moscow-evaluation', 
            '/complete': 'complete-evaluation',
            '/reports': 'reports'
        };
    }
    
    init() {
        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute();
    }
    
    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const page = this.routes[hash];
        if (page) {
            this.loadPage(page);
        }
    }
}
```

#### 4. UI Manager (`js/ui-manager.js`)
```javascript
// Handles UI interactions and updates
class UIManager {
    constructor(dataManager) {
        this.dataManager = dataManager;
        this.currentPage = null;
    }
    
    renderPage(pageId, data = {}) {
        const container = document.getElementById('main-content');
        const template = this.getTemplate(pageId);
        container.innerHTML = this.processTemplate(template, data);
        this.bindEvents();
    }
    
    showHelp(criterionId, context = 'general') {
        const helpContent = this.dataManager.getHelpContent(criterionId, context);
        this.showModal('help-modal', helpContent);
    }
    
    showSummary(evaluationResult) {
        const summaryData = this.generateSummary(evaluationResult);
        this.showModal('summary-modal', summaryData);
    }
}
```

#### 5. Evaluation Engine (`js/evaluation-engine.js`)
```javascript
// Core evaluation logic
class EvaluationEngine {
    calculateINVESTScore(responses, context = 'general', role = 'general') {
        const criteria = this.dataManager.config.invest.criteria;
        let totalScore = 0;
        let maxScore = 0;
        
        criteria.forEach(criterion => {
            const weight = this.getWeight(criterion, context, role);
            const score = responses[criterion.id] || 0;
            totalScore += score * weight;
            maxScore += criterion.maxScore * weight;
        });
        
        return {
            score: totalScore,
            maxScore: maxScore,
            percentage: (totalScore / maxScore) * 100,
            status: this.getINVESTStatus(totalScore, maxScore)
        };
    }
    
    classifyMoSCoW(responses) {
        const rules = this.dataManager.config.moscow.categories;
        let scores = {};
        
        rules.forEach(category => {
            scores[category.id] = this.calculateCategoryScore(category, responses);
        });
        
        return this.getBestMatch(scores);
    }
    
    generateRecommendations(evaluationResult) {
        // Generate specific recommendations based on results
        return this.recommendationEngine.generate(evaluationResult);
    }
}
```

### Page Components

#### 1. Dashboard (`pages/dashboard.html`)
```html
<div class="dashboard-container">
    <div class="row">
        <div class="col-md-6 col-lg-3 mb-4">
            <div class="card evaluation-card" data-route="/invest">
                <div class="card-body text-center">
                    <i class="bi bi-check-square-fill text-primary fs-1"></i>
                    <h5 class="card-title mt-3">Evaluación INVEST</h5>
                    <p class="card-text">Evalúa user stories con criterios INVEST</p>
                </div>
            </div>
        </div>
        <!-- More cards... -->
    </div>
    
    <div class="row mt-4">
        <div class="col-12">
            <div class="card">
                <div class="card-header">
                    <h5>Evaluaciones Recientes</h5>
                </div>
                <div class="card-body">
                    <div id="recent-evaluations"></div>
                </div>
            </div>
        </div>
    </div>
</div>
```

#### 2. INVEST Evaluation (`pages/invest-evaluation.html`)
```html
<div class="invest-evaluation-container">
    <div class="progress mb-4">
        <div class="progress-bar" id="progress-bar"></div>
    </div>
    
    <form id="invest-form">
        <div class="card mb-4">
            <div class="card-header">
                <h5>Información Básica</h5>
            </div>
            <div class="card-body">
                <div class="row">
                    <div class="col-md-6">
                        <label class="form-label">Rol del Evaluador</label>
                        <select class="form-select" id="evaluator-role">
                            <!-- Options loaded from roles.json -->
                        </select>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label">Contexto</label>
                        <select class="form-select" id="context">
                            <!-- Options loaded from contexts.json -->
                        </select>
                    </div>
                </div>
                <div class="mt-3">
                    <label class="form-label">User Story</label>
                    <textarea class="form-control" id="user-story" rows="3" 
                              placeholder="Como [rol], quiero [funcionalidad], para [beneficio]"></textarea>
                </div>
            </div>
        </div>
        
        <!-- INVEST Criteria Cards -->
        <div id="invest-criteria-container">
            <!-- Dynamically generated from invest-criteria.json -->
        </div>
        
        <div class="text-center mt-4">
            <button type="button" class="btn btn-primary btn-lg" id="calculate-score">
                Calcular Puntuación INVEST
            </button>
        </div>
    </form>
</div>
```

#### 3. Criterion Card Template
```html
<div class="card mb-4 criterion-card" data-criterion="{{criterionId}}">
    <div class="card-header d-flex justify-content-between align-items-center">
        <h6 class="mb-0">{{criterionName}}</h6>
        <button type="button" class="btn btn-outline-info btn-sm help-btn" 
                data-criterion="{{criterionId}}">
            <i class="bi bi-question-circle"></i>
        </button>
    </div>
    <div class="card-body">
        <p class="text-muted">{{criterionDescription}}</p>
        
        <div class="scoring-options">
            {{#each scoringLevels}}
            <div class="form-check mb-2">
                <input class="form-check-input" type="radio" 
                       name="{{../criterionId}}" value="{{score}}" id="{{../criterionId}}_{{score}}">
                <label class="form-check-label" for="{{../criterionId}}_{{score}}">
                    <strong>{{score}} puntos:</strong> {{label}}
                    <small class="text-muted d-block">{{description}}</small>
                </label>
            </div>
            {{/each}}
        </div>
    </div>
</div>
```

## Data Models

### Evaluation Data Model
```javascript
// Core evaluation object structure
const EvaluationModel = {
    id: 'uuid-v4',
    timestamp: '2025-01-14T10:30:00Z',
    type: 'invest|moscow|complete',
    evaluator: {
        role: 'product-owner',
        name: 'Optional user name'
    },
    context: 'financial',
    userStory: {
        title: 'User story title',
        description: 'Como [rol], quiero [funcionalidad], para [beneficio]',
        acceptanceCriteria: ['Criterion 1', 'Criterion 2']
    },
    responses: {
        independent: 3,
        negotiable: 2,
        valuable: 3,
        estimable: 2,
        small: 1,
        testable: 3
    },
    results: {
        investScore: {
            total: 14,
            maxPossible: 18,
            percentage: 77.8,
            status: 'needsRefinement'
        },
        moscowClassification: {
            category: 'should',
            confidence: 0.85,
            reasoning: ['Has workaround available', 'Improves efficiency']
        },
        recommendations: [
            {
                criterion: 'small',
                priority: 'high',
                action: 'Consider splitting into smaller stories',
                details: 'Current story seems too large for single sprint'
            }
        ]
    }
};
```

### Configuration Data Models
```javascript
// Simplified JSON structures (as defined in requirements)
const ConfigModels = {
    investCriteria: {
        criteria: [
            {
                id: 'independent',
                name: 'Independent',
                description: 'Story can be developed without dependencies',
                maxScore: 3
            }
        ],
        scoreThresholds: {
            ready: 16,
            needsRefinement: 12,
            needsRewrite: 8
        }
    },
    
    moscowCategories: {
        categories: [
            {
                id: 'must',
                name: 'MUST Have',
                description: 'Critical for system viability',
                color: '#dc3545',
                icon: 'exclamation-triangle'
            }
        ],
        distributionTarget: {
            must: 60,
            should: 30,
            could: 10,
            wont: 0
        }
    }
};
```

## Error Handling

### Client-Side Error Management
```javascript
class ErrorHandler {
    constructor() {
        this.errors = [];
        this.setupGlobalHandlers();
    }
    
    setupGlobalHandlers() {
        window.addEventListener('error', (event) => {
            this.logError('JavaScript Error', event.error);
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            this.logError('Promise Rejection', event.reason);
        });
    }
    
    logError(type, error) {
        const errorEntry = {
            timestamp: new Date().toISOString(),
            type: type,
            message: error.message || error,
            stack: error.stack,
            url: window.location.href
        };
        
        this.errors.push(errorEntry);
        this.saveToStorage();
        this.showUserFriendlyMessage(type);
    }
    
    showUserFriendlyMessage(type) {
        const toast = this.createToast('error', 
            'Algo salió mal. Los datos se han guardado automáticamente.');
        this.showToast(toast);
    }
}
```

### Data Validation
```javascript
class DataValidator {
    validateEvaluationForm(formData) {
        const errors = [];
        
        if (!formData.userStory || formData.userStory.trim().length < 10) {
            errors.push('User story debe tener al menos 10 caracteres');
        }
        
        if (!formData.evaluatorRole) {
            errors.push('Debe seleccionar un rol de evaluador');
        }
        
        // Validate INVEST responses
        const requiredCriteria = ['independent', 'negotiable', 'valuable', 'estimable', 'small', 'testable'];
        requiredCriteria.forEach(criterion => {
            if (formData.responses[criterion] === undefined) {
                errors.push(`Debe evaluar el criterio: ${criterion}`);
            }
        });
        
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }
}
```

## Testing Strategy

### Unit Testing (Optional for MVP)
```javascript
// Simple testing framework for critical functions
class SimpleTest {
    constructor() {
        this.tests = [];
        this.results = [];
    }
    
    test(name, testFunction) {
        this.tests.push({ name, testFunction });
    }
    
    run() {
        this.tests.forEach(test => {
            try {
                test.testFunction();
                this.results.push({ name: test.name, status: 'PASS' });
            } catch (error) {
                this.results.push({ name: test.name, status: 'FAIL', error: error.message });
            }
        });
        
        this.displayResults();
    }
}

// Example tests
const tests = new SimpleTest();

tests.test('INVEST Score Calculation', () => {
    const engine = new EvaluationEngine();
    const responses = { independent: 3, negotiable: 2, valuable: 3, estimable: 2, small: 1, testable: 3 };
    const result = engine.calculateINVESTScore(responses);
    
    if (result.total !== 14) throw new Error('Expected total score 14');
    if (result.status !== 'needsRefinement') throw new Error('Expected needsRefinement status');
});
```

### Manual Testing Checklist
- [ ] All pages load correctly
- [ ] Forms validate properly
- [ ] Data persists in localStorage
- [ ] Help modals display correctly
- [ ] Charts render properly
- [ ] Responsive design works on mobile
- [ ] Offline functionality works
- [ ] Error handling displays user-friendly messages

## File Structure

```
sistema-evaluacion-web/
├── index.html                 # Main entry point
├── css/
│   ├── bootstrap.min.css     # Bootstrap 5.3
│   ├── app.css              # Custom styles
│   └── components.css       # Component-specific styles
├── js/
│   ├── app.js              # Main application controller
│   ├── data-manager.js     # Data handling and persistence
│   ├── router.js           # Client-side routing
│   ├── ui-manager.js       # UI interactions and updates
│   ├── evaluation-engine.js # Core evaluation logic
│   ├── chart-manager.js    # Chart generation and updates
│   ├── help-system.js      # Help and guidance system
│   └── utils.js            # Utility functions
├── data/
│   ├── invest-criteria.json    # INVEST criteria configuration
│   ├── moscow-categories.json  # MoSCoW categories
│   ├── roles.json             # User roles definition
│   ├── contexts.json          # Evaluation contexts
│   ├── questions.json         # Questions by criterion
│   ├── help-content.json      # Help content and examples
│   ├── summary-templates.json # Summary templates
│   └── ui-config.json         # UI configuration
├── pages/
│   ├── dashboard.html         # Dashboard template
│   ├── invest-evaluation.html # INVEST evaluation form
│   ├── moscow-evaluation.html # MoSCoW classification form
│   ├── complete-evaluation.html # Combined evaluation
│   └── reports.html           # Reports and analytics
├── components/
│   ├── criterion-card.html    # Reusable criterion card
│   ├── help-modal.html        # Help modal template
│   ├── summary-modal.html     # Summary modal template
│   └── navigation.html        # Navigation component
└── lib/
    ├── bootstrap.bundle.min.js # Bootstrap JavaScript
    ├── chart.min.js           # Chart.js library
    └── bootstrap-icons.css    # Bootstrap Icons
```

## Performance Considerations

### Loading Strategy
- **Lazy Loading:** Load JSON files only when needed
- **Caching:** Cache loaded configurations in memory
- **Minification:** Minify CSS/JS for production
- **Compression:** Enable gzip compression on server

### Memory Management
- **Cleanup:** Remove event listeners when changing pages
- **Storage Limits:** Monitor localStorage usage
- **Garbage Collection:** Avoid memory leaks in long-running sessions

### Offline Support
- **Service Worker:** Cache static assets for offline use
- **Data Sync:** Queue changes when offline, sync when online
- **Fallbacks:** Graceful degradation when resources unavailable

## Security Considerations

### Client-Side Security
- **Input Validation:** Sanitize all user inputs
- **XSS Prevention:** Escape HTML content
- **Data Encryption:** Encrypt sensitive data in localStorage
- **Content Security Policy:** Implement CSP headers

### Data Privacy
- **Local Storage:** All data stays on user's device
- **No Tracking:** No external analytics or tracking
- **Data Export:** Allow users to export their data
- **Data Deletion:** Provide clear data deletion options

## Deployment

### Static Hosting Options
- **GitHub Pages:** Free hosting for public repositories
- **Netlify:** Easy deployment with form handling
- **Vercel:** Fast static site hosting
- **AWS S3:** Scalable static website hosting
- **Local Server:** Can run on any web server (Apache, Nginx, IIS)

### Build Process (Optional)
```bash
# Simple build script for production
#!/bin/bash
mkdir -p dist
cp -r *.html css js data pages components lib dist/
# Minify files if needed
# uglifyjs js/*.js -o dist/js/app.min.js
# cleancss css/*.css -o dist/css/app.min.css
```

### Configuration for Different Environments
```javascript
// config/environment.js
const ENV_CONFIG = {
    development: {
        debug: true,
        logLevel: 'debug',
        autoSave: true
    },
    production: {
        debug: false,
        logLevel: 'error',
        autoSave: true
    }
};
```

## Detailed Implementation Context

### MVP/POC Specific Considerations

#### Critical Success Factors for ASAP Delivery
1. **Zero Configuration Setup** - Must work immediately after download
2. **Complete Offline Functionality** - No external dependencies after initial load
3. **Intuitive UX** - Self-explanatory interface requiring minimal training
4. **Immediate Value** - Functional evaluations from first use
5. **Data Persistence** - Never lose user work, even on browser crashes

#### Technical Debt Acceptable for MVP
- **No user authentication** - Single user mode only
- **Basic error handling** - User-friendly messages, detailed logging for debugging
- **Simple templating** - String replacement instead of complex templating engine
- **Manual testing** - Automated tests deferred to post-MVP
- **Basic responsive design** - Mobile-friendly but not pixel-perfect

### Enhanced Component Details

#### Advanced Data Manager Implementation
```javascript
class DataManager {
    constructor() {
        this.config = {};
        this.evaluations = [];
        this.currentUser = { role: 'general', name: 'Usuario' };
        this.autoSaveInterval = null;
        this.configCache = new Map();
    }
    
    async loadConfigurations() {
        const configFiles = [
            'data/invest-criteria.json',
            'data/moscow-categories.json', 
            'data/roles.json',
            'data/contexts.json',
            'data/questions.json',
            'data/help-content.json',
            'data/summary-templates.json',
            'data/ui-config.json'
        ];
        
        // Load all configs in parallel for faster startup
        const promises = configFiles.map(file => this.loadJSONWithFallback(file));
        const results = await Promise.allSettled(promises);
        
        // Process results and handle failures gracefully
        results.forEach((result, index) => {
            const configName = this.getConfigName(configFiles[index]);
            if (result.status === 'fulfilled') {
                this.config[configName] = result.value;
                this.configCache.set(configName, result.value);
            } else {
                console.warn(`Failed to load ${configFiles[index]}, using defaults`);
                this.config[configName] = this.getDefaultConfig(configName);
            }
        });
        
        this.validateConfigurations();
        this.setupAutoSave();
    }
    
    async loadJSONWithFallback(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return await response.json();
        } catch (error) {
            console.error(`Error loading ${url}:`, error);
            throw error;
        }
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
            throw new Error('Invalid MoSCoW categories configuration');
        }
    }
    
    setupAutoSave() {
        // Auto-save every 30 seconds
        this.autoSaveInterval = setInterval(() => {
            this.saveToStorage();
        }, 30000);
        
        // Save on page unload
        window.addEventListener('beforeunload', () => {
            this.saveToStorage();
        });
    }
    
    saveEvaluation(evaluation) {
        evaluation.id = evaluation.id || this.generateUUID();
        evaluation.timestamp = new Date().toISOString();
        evaluation.version = '1.0';
        
        const evaluations = this.getEvaluations();
        const existingIndex = evaluations.findIndex(e => e.id === evaluation.id);
        
        if (existingIndex >= 0) {
            evaluations[existingIndex] = evaluation;
        } else {
            evaluations.push(evaluation);
        }
        
        localStorage.setItem('evaluations', JSON.stringify(evaluations));
        this.triggerEvent('evaluationSaved', evaluation);
    }
    
    getEvaluationsByContext(context) {
        return this.getEvaluations().filter(e => e.context === context);
    }
    
    getEvaluationsByRole(role) {
        return this.getEvaluations().filter(e => e.evaluator.role === role);
    }
    
    exportEvaluations(format = 'json') {
        const evaluations = this.getEvaluations();
        switch (format) {
            case 'json':
                return JSON.stringify(evaluations, null, 2);
            case 'csv':
                return this.convertToCSV(evaluations);
            default:
                throw new Error(`Unsupported export format: ${format}`);
        }
    }
}
```

#### Enhanced Evaluation Engine with Context Awareness
```javascript
class EvaluationEngine {
    constructor(dataManager) {
        this.dataManager = dataManager;
        this.contextWeights = this.loadContextWeights();
        this.roleWeights = this.loadRoleWeights();
    }
    
    calculateINVESTScore(responses, context = 'general', role = 'general') {
        const criteria = this.dataManager.config.invest.criteria;
        let totalScore = 0;
        let maxScore = 0;
        let criteriaScores = {};
        
        criteria.forEach(criterion => {
            const baseWeight = 1.0;
            const contextWeight = this.getContextWeight(criterion.id, context);
            const roleWeight = this.getRoleWeight(criterion.id, role);
            const finalWeight = baseWeight * contextWeight * roleWeight;
            
            const score = responses[criterion.id] || 0;
            const weightedScore = score * finalWeight;
            
            totalScore += weightedScore;
            maxScore += criterion.maxScore * finalWeight;
            
            criteriaScores[criterion.id] = {
                score: score,
                maxScore: criterion.maxScore,
                weight: finalWeight,
                weightedScore: weightedScore,
                percentage: (score / criterion.maxScore) * 100
            };
        });
        
        const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;
        const status = this.getINVESTStatus(totalScore, maxScore);
        
        return {
            total: Math.round(totalScore * 100) / 100,
            maxPossible: Math.round(maxScore * 100) / 100,
            percentage: Math.round(percentage * 100) / 100,
            status: status,
            criteriaBreakdown: criteriaScores,
            recommendations: this.generateINVESTRecommendations(criteriaScores, status)
        };
    }
    
    classifyMoSCoW(responses, context = 'general') {
        const categories = this.dataManager.config.moscow.categories;
        let categoryScores = {};
        
        categories.forEach(category => {
            const questions = this.getMoSCoWQuestions(category.id);
            let score = 0;
            let maxScore = questions.length;
            
            questions.forEach(question => {
                if (responses[question.id]) {
                    score += 1;
                }
            });
            
            categoryScores[category.id] = {
                score: score,
                maxScore: maxScore,
                percentage: (score / maxScore) * 100,
                confidence: this.calculateConfidence(score, maxScore)
            };
        });
        
        const bestMatch = this.getBestMoSCoWMatch(categoryScores);
        
        return {
            classification: bestMatch.category,
            confidence: bestMatch.confidence,
            scores: categoryScores,
            reasoning: this.generateMoSCoWReasoning(responses, bestMatch),
            recommendations: this.generateMoSCoWRecommendations(bestMatch, categoryScores)
        };
    }
    
    generateCompleteEvaluation(investResponses, moscowResponses, context, role) {
        const investResult = this.calculateINVESTScore(investResponses, context, role);
        const moscowResult = this.classifyMoSCoW(moscowResponses, context);
        
        // Check for inconsistencies
        const inconsistencies = this.detectInconsistencies(investResult, moscowResult);
        
        return {
            invest: investResult,
            moscow: moscowResult,
            inconsistencies: inconsistencies,
            overallRecommendations: this.generateOverallRecommendations(investResult, moscowResult, inconsistencies),
            readinessScore: this.calculateReadinessScore(investResult, moscowResult),
            nextSteps: this.generateNextSteps(investResult, moscowResult, inconsistencies)
        };
    }
    
    detectInconsistencies(investResult, moscowResult) {
        const inconsistencies = [];
        
        // High INVEST score but low priority classification
        if (investResult.percentage > 80 && moscowResult.classification === 'could') {
            inconsistencies.push({
                type: 'priority_mismatch',
                severity: 'medium',
                message: 'Alta calidad INVEST pero baja prioridad MoSCoW',
                suggestion: 'Revisar si la priorización es correcta'
            });
        }
        
        // Low INVEST score but high priority
        if (investResult.percentage < 60 && moscowResult.classification === 'must') {
            inconsistencies.push({
                type: 'quality_mismatch',
                severity: 'high',
                message: 'Baja calidad INVEST pero alta prioridad MoSCoW',
                suggestion: 'Mejorar calidad antes de implementar'
            });
        }
        
        return inconsistencies;
    }
}
```

#### Advanced UI Manager with Progressive Enhancement
```javascript
class UIManager {
    constructor(dataManager, evaluationEngine) {
        this.dataManager = dataManager;
        this.evaluationEngine = evaluationEngine;
        this.currentPage = null;
        this.templates = new Map();
        this.eventListeners = new Map();
        this.progressState = {};
    }
    
    async init() {
        await this.loadTemplates();
        this.setupGlobalEventListeners();
        this.initializeProgressTracking();
        this.setupKeyboardShortcuts();
    }
    
    async loadTemplates() {
        const templateFiles = [
            'components/criterion-card.html',
            'components/help-modal.html',
            'components/summary-modal.html',
            'components/navigation.html'
        ];
        
        for (const file of templateFiles) {
            try {
                const response = await fetch(file);
                const template = await response.text();
                const templateName = file.split('/').pop().replace('.html', '');
                this.templates.set(templateName, template);
            } catch (error) {
                console.warn(`Failed to load template ${file}:`, error);
            }
        }
    }
    
    renderPage(pageId, data = {}) {
        const container = document.getElementById('main-content');
        if (!container) {
            throw new Error('Main content container not found');
        }
        
        // Show loading state
        this.showLoadingState(container);
        
        // Load page template
        this.loadPageTemplate(pageId).then(template => {
            const processedTemplate = this.processTemplate(template, data);
            container.innerHTML = processedTemplate;
            
            // Initialize page-specific functionality
            this.initializePage(pageId, data);
            
            // Update navigation state
            this.updateNavigationState(pageId);
            
            // Track page view
            this.trackPageView(pageId);
            
        }).catch(error => {
            this.showErrorState(container, error);
        });
    }
    
    initializePage(pageId, data) {
        switch (pageId) {
            case 'invest-evaluation':
                this.initializeINVESTEvaluation(data);
                break;
            case 'moscow-evaluation':
                this.initializeMoSCoWEvaluation(data);
                break;
            case 'complete-evaluation':
                this.initializeCompleteEvaluation(data);
                break;
            case 'reports':
                this.initializeReports(data);
                break;
            case 'dashboard':
                this.initializeDashboard(data);
                break;
        }
    }
    
    initializeINVESTEvaluation(data) {
        // Load roles and contexts
        this.populateSelect('evaluator-role', this.dataManager.config.roles.roles);
        this.populateSelect('context', this.dataManager.config.contexts.contexts);
        
        // Generate criterion cards
        this.generateCriterionCards();
        
        // Setup form validation
        this.setupFormValidation('invest-form');
        
        // Setup auto-save
        this.setupAutoSave('invest-form');
        
        // Setup progress tracking
        this.setupProgressTracking();
        
        // Restore previous state if exists
        this.restoreFormState('invest-evaluation');
    }
    
    generateCriterionCards() {
        const container = document.getElementById('invest-criteria-container');
        const template = this.templates.get('criterion-card');
        
        if (!container || !template) {
            console.error('Cannot generate criterion cards: missing container or template');
            return;
        }
        
        const criteria = this.dataManager.config.invest.criteria;
        let cardsHTML = '';
        
        criteria.forEach(criterion => {
            const cardData = {
                criterionId: criterion.id,
                criterionName: criterion.name,
                criterionDescription: criterion.description,
                scoringLevels: this.generateScoringLevels(criterion)
            };
            
            cardsHTML += this.processTemplate(template, cardData);
        });
        
        container.innerHTML = cardsHTML;
        
        // Bind events for each card
        this.bindCriterionCardEvents();
    }
    
    generateScoringLevels(criterion) {
        const levels = [];
        const helpContent = this.dataManager.config.help?.investHelp?.[criterion.id];
        
        for (let score = 0; score <= criterion.maxScore; score++) {
            const levelData = helpContent?.scoringGuide?.[score.toString()];
            levels.push({
                score: score,
                label: levelData?.label || `${score} puntos`,
                description: levelData?.description || `Puntuación ${score} para ${criterion.name}`,
                examples: levelData?.examples || []
            });
        }
        
        return levels;
    }
    
    showHelp(criterionId, context = 'general', role = 'general') {
        const helpContent = this.getContextualHelp(criterionId, context, role);
        const modal = this.createHelpModal(helpContent);
        this.showModal(modal);
    }
    
    getContextualHelp(criterionId, context, role) {
        const baseHelp = this.dataManager.config.help?.investHelp?.[criterionId];
        const contextualQuestions = this.dataManager.config.questions?.investQuestions?.[criterionId];
        
        return {
            title: baseHelp?.title || `Ayuda para ${criterionId}`,
            description: baseHelp?.description || 'Descripción no disponible',
            scoringGuide: baseHelp?.scoringGuide || {},
            questions: {
                general: contextualQuestions?.general || [],
                role: contextualQuestions?.[role] || [],
                context: contextualQuestions?.[context] || []
            },
            examples: baseHelp?.examples || [],
            tips: baseHelp?.tips || [],
            commonMistakes: baseHelp?.commonMistakes || []
        };
    }
    
    showSummary(evaluationResult) {
        const summaryData = this.generateSummaryData(evaluationResult);
        const modal = this.createSummaryModal(summaryData);
        this.showModal(modal);
    }
    
    generateSummaryData(evaluationResult) {
        const templates = this.dataManager.config.summaryTemplates;
        let summaryTemplate;
        
        if (evaluationResult.invest) {
            summaryTemplate = templates?.investSummary?.[evaluationResult.invest.status];
        } else if (evaluationResult.moscow) {
            const distribution = this.calculateMoSCoWDistribution();
            summaryTemplate = this.getMoSCoWSummaryTemplate(distribution);
        }
        
        return {
            title: summaryTemplate?.title || 'Resumen de Evaluación',
            message: summaryTemplate?.message || 'Evaluación completada',
            nextSteps: summaryTemplate?.nextSteps || [],
            recommendations: evaluationResult.recommendations || [],
            charts: this.generateSummaryCharts(evaluationResult),
            exportOptions: this.getExportOptions(evaluationResult)
        };
    }
}
```

### Complete JSON Data Structures with Examples

#### Enhanced help-content.json with Full Context
```json
{
  "investHelp": {
    "independent": {
      "title": "Criterio: Independent (Independiente)",
      "description": "La user story puede desarrollarse sin depender de otras stories del sprint actual",
      "detailedExplanation": "Una story independiente puede ser implementada, probada y desplegada sin esperar que otras stories estén completas. Esto permite flexibilidad en el orden de desarrollo y reduce riesgos de bloqueos.",
      "scoringGuide": {
        "3": {
          "label": "Completamente independiente",
          "description": "No requiere ninguna otra story, API o componente para ser implementada y probada completamente",
          "examples": [
            "Como usuario quiero ver mi saldo actual - usa datos existentes, no depende de otras funcionalidades",
            "Como admin quiero generar reporte mensual - accede a datos ya disponibles en el sistema",
            "Como cliente quiero actualizar mi perfil - operación autocontenida"
          ],
          "technicalIndicators": [
            "Todas las APIs necesarias ya existen",
            "Los datos requeridos están disponibles",
            "No requiere cambios en otros servicios",
            "Puede probarse de forma aislada"
          ]
        },
        "2": {
          "label": "Mayormente independiente",
          "description": "Requiere dependencias menores que están disponibles o son fáciles de crear",
          "examples": [
            "Como usuario quiero transferir dinero - depende de validación de cuenta (ya existe)",
            "Como comercio quiero procesar pago QR - usa API de pagos existente",
            "Como usuario quiero ver historial - requiere endpoint simple de consulta"
          ],
          "technicalIndicators": [
            "Dependencias menores identificadas y disponibles",
            "Requiere configuración mínima",
            "Puede usar mocks para testing",
            "Dependencias no bloquean el desarrollo"
          ]
        },
        "1": {
          "label": "Parcialmente dependiente",
          "description": "Requiere algunas dependencias que pueden resolverse dentro del sprint",
          "examples": [
            "Como usuario quiero pagar con nueva tarjeta - requiere integración simple con PSP",
            "Como admin quiero configurar límites - necesita nueva tabla (fácil de crear)",
            "Como usuario quiero recibir notificaciones - requiere servicio de notificaciones básico"
          ],
          "technicalIndicators": [
            "Dependencias identificadas y planificadas",
            "Requiere trabajo adicional pero factible",
            "Puede desarrollarse en paralelo con dependencias",
            "Riesgo bajo de bloqueo"
          ]
        },
        "0": {
          "label": "Altamente dependiente",
          "description": "Requiere múltiples dependencias complejas o no disponibles",
          "examples": [
            "Como usuario quiero pagar con criptomonedas - requiere nueva arquitectura completa",
            "Como banco quiero integrar con 10 PSPs - depende de múltiples integraciones complejas",
            "Como usuario quiero IA para recomendaciones - requiere modelo ML no existente"
          ],
          "technicalIndicators": [
            "Múltiples dependencias críticas no resueltas",
            "Requiere arquitectura nueva o cambios mayores",
            "Alto riesgo de bloqueo",
            "No puede completarse en un sprint"
          ]
        }
      },
      "contextualGuidance": {
        "financial": {
          "specificConsiderations": [
            "Considerar dependencias regulatorias (PCI DSS, BCRA)",
            "Validar que no requiere cambios en core bancario",
            "Verificar disponibilidad de APIs de PSPs",
            "Considerar impacto en sistemas de auditoría"
          ],
          "commonDependencies": [
            "Switch de pagos",
            "Servicios de validación KYC",
            "APIs de entidades financieras",
            "Sistemas de logging de auditoría"
          ]
        },
        "integration": {
          "specificConsiderations": [
            "Verificar disponibilidad de APIs externas",
            "Considerar SLAs de servicios terceros",
            "Validar formatos de datos compatibles",
            "Planificar manejo de errores de integración"
          ]
        }
      },
      "roleSpecificQuestions": {
        "developer": [
          "¿Las APIs necesarias están documentadas y disponibles?",
          "¿Los datos requeridos existen en el modelo actual?",
          "¿Puedo crear un ambiente de testing aislado?",
          "¿Hay librerías o frameworks necesarios ya disponibles?"
        ],
        "architect": [
          "¿Impacta la arquitectura existente?",
          "¿Requiere cambios en otros microservicios?",
          "¿Es consistente con los patrones arquitecturales actuales?",
          "¿Introduce nueva deuda técnica?"
        ],
        "product-owner": [
          "¿Puede demostrarse valor sin esperar otras features?",
          "¿Los usuarios pueden usar esta funcionalidad independientemente?",
          "¿Hay dependencias de proceso de negocio?",
          "¿Requiere capacitación o cambios organizacionales?"
        ]
      },
      "commonMistakes": [
        "Confundir dependencias técnicas con dependencias de negocio",
        "No considerar dependencias de datos o configuración",
        "Asumir que las APIs externas siempre están disponibles",
        "Ignorar dependencias de testing o deployment",
        "No considerar dependencias de performance o escalabilidad"
      ],
      "tips": [
        "Pregúntate: ¿Puedo demostrar esta funcionalidad sin esperar nada más?",
        "Considera usar mocks para dependencias externas durante desarrollo",
        "Divide stories grandes en partes independientes",
        "Documenta todas las dependencias identificadas",
        "Valida disponibilidad de dependencias antes del sprint"
      ],
      "redFlags": [
        "Frases como 'después de que se complete...'",
        "Dependencias de múltiples equipos externos",
        "Requiere cambios en sistemas legacy críticos",
        "Dependencias con fechas de entrega inciertas"
      ]
    }
  },
  "moscowHelp": {
    "must": {
      "title": "MUST Have - Mandatorio",
      "description": "Sin esto, el sistema NO es viable, NO cumple regulaciones, o NO puede operar",
      "detailedCriteria": "Los requisitos MUST Have son aquellos sin los cuales el sistema falla completamente, incumple regulaciones obligatorias, o no puede generar el valor mínimo esperado.",
      "decisionTree": [
        {
          "question": "¿El sistema falla completamente sin esto?",
          "yesAction": "Es MUST - Falla crítica del sistema",
          "noAction": "Continúa evaluando",
          "examples": [
            "Autenticación de usuarios en sistema bancario",
            "Procesamiento de pagos en plataforma de e-commerce",
            "Validación de datos en sistema crítico"
          ]
        },
        {
          "question": "¿Hay penalización regulatoria sin esto?",
          "yesAction": "Es MUST - Cumplimiento regulatorio obligatorio",
          "noAction": "Continúa evaluando",
          "examples": [
            "Cumplimiento PCI DSS para manejo de tarjetas",
            "Logging de auditoría según normativa BCRA",
            "Encriptación de datos personales (GDPR/LGPD)"
          ]
        },
        {
          "question": "¿Se pierde dinero directamente sin esto?",
          "yesAction": "Es MUST - Impacto financiero directo",
          "noAction": "Probablemente SHOULD o COULD",
          "examples": [
            "Prevención de fraude en transacciones",
            "Validación de límites de crédito",
            "Reconciliación automática de pagos"
          ]
        }
      ],
      "contextualExamples": {
        "financial": [
          "Autenticación de usuarios - sin esto no hay seguridad",
          "Validación PCI DSS - requerimiento regulatorio",
          "Procesamiento de pagos core - función principal del sistema",
          "Logging de transacciones - auditoría obligatoria",
          "Validación de límites - prevención de pérdidas"
        ],
        "integration": [
          "Conexión con switch de pagos - sin esto no hay transacciones",
          "Manejo de errores críticos - evita pérdida de dinero",
          "Timeout y retry policies - garantiza disponibilidad",
          "Validación de formatos - evita errores de procesamiento"
        ],
        "frontend": [
          "Login seguro - acceso al sistema",
          "Validación de formularios críticos - previene errores",
          "Manejo de sesiones - seguridad básica",
          "Responsive design básico - accesibilidad mínima"
        ]
      },
      "warningSignals": [
        "Usar MUST para features 'nice to have'",
        "Clasificar como MUST por presión política",
        "No validar realmente la criticidad",
        "Asumir que todo es MUST por defecto"
      ]
    }
  }
}
```

This enhanced design provides the deep context and detailed implementation guidance needed to create a functional MVP/POC quickly while ensuring completeness and quality.