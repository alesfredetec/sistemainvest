// Main Application Controller
// Sistema de Evaluación INVEST + MoSCoW

import { DataManager } from './data-manager.js';
import { Router } from './router.js';
import { UIManager } from './ui-manager.js';
import { EvaluationEngine } from './evaluation-engine.js';
import { ChartManager } from './chart-manager.js';
import { ErrorHandler } from './utils.js';

class EvaluationApp {
    constructor() {
        this.dataManager = new DataManager();
        this.evaluationEngine = new EvaluationEngine(this.dataManager);
        this.chartManager = new ChartManager(this.dataManager);
        this.uiManager = new UIManager(this.dataManager, this.evaluationEngine, this.chartManager);
        this.router = new Router(this.uiManager);
        this.errorHandler = new ErrorHandler();

        this.isInitialized = false;
    }

    async init() {
        try {
            console.log('🚀 Iniciando Sistema de Evaluación INVEST + MoSCoW...');

            // Show loading spinner
            this.showLoading(true);

            // Initialize error handling
            this.errorHandler.init();

            // Load configurations
            console.log('📁 Cargando configuraciones...');
            await this.dataManager.loadConfigurations();

            // Initialize UI Manager
            console.log('🎨 Inicializando interfaz de usuario...');
            await this.uiManager.init();

            // Initialize router
            console.log('🧭 Configurando navegación...');
            this.router.init();

            // Hide loading spinner
            this.showLoading(false);

            // Mark as initialized
            this.isInitialized = true;

            console.log('✅ Sistema inicializado correctamente');

            // Show welcome toast
            this.showToast('success', 'Sistema cargado correctamente', 'Bienvenido al Sistema de Evaluación INVEST + MoSCoW');

        } catch (error) {
            console.error('❌ Error inicializando la aplicación:', error);
            this.showError('Error al inicializar la aplicación', error.message);
            this.showLoading(false);
        }
    }

    showLoading(show) {
        const spinner = document.getElementById('loading-spinner');
        const mainContent = document.getElementById('main-content');

        if (show) {
            spinner?.classList.remove('d-none');
            mainContent?.classList.add('d-none');
        } else {
            spinner?.classList.add('d-none');
            mainContent?.classList.remove('d-none');
        }
    }

    showError(title, message) {
        const errorContainer = document.getElementById('error-container');
        const errorMessage = document.getElementById('error-message');

        if (errorContainer && errorMessage) {
            errorMessage.textContent = `${title}: ${message}`;
            errorContainer.classList.remove('d-none');
        }
    }

    showToast(type, title, message) {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;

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
                    <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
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

    // Public API methods
    getDataManager() {
        return this.dataManager;
    }

    getEvaluationEngine() {
        return this.evaluationEngine;
    }

    getUIManager() {
        return this.uiManager;
    }

    getRouter() {
        return this.router;
    }

    isReady() {
        return this.isInitialized;
    }
}

// Global app instance
window.EvaluationApp = EvaluationApp;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    try {
        window.app = new EvaluationApp();
        await window.app.init();
    } catch (error) {
        console.error('Failed to initialize app:', error);

        // Show basic error message if app fails to initialize
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <h4 class="alert-heading">Error de Inicialización</h4>
                    <p>No se pudo inicializar la aplicación. Por favor, recarga la página.</p>
                    <hr>
                    <p class="mb-0">Error técnico: ${error.message}</p>
                    <button class="btn btn-outline-danger mt-2" onclick="window.location.reload()">
                        <i class="bi bi-arrow-clockwise me-2"></i>Recargar Página
                    </button>
                </div>
            `;
        }
    }
});

// Handle page visibility changes for auto-save
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && window.app?.isReady()) {
        // Save any pending data when page becomes hidden
        window.app.getDataManager().saveToStorage();
    }
});

// Handle beforeunload for final save
window.addEventListener('beforeunload', () => {
    if (window.app?.isReady()) {
        window.app.getDataManager().saveToStorage();
    }
});

export { EvaluationApp };