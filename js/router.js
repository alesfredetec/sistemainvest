// Simple Client-Side Router
// Sistema de Evaluación INVEST + MoSCoW

export class Router {
    constructor(uiManager) {
        this.uiManager = uiManager;
        this.routes = {
            '/': 'dashboard',
            '/invest': 'invest-evaluation',
            '/moscow': 'moscow-evaluation', 
            '/complete': 'complete-evaluation',
            '/reports': 'reports'
        };
        this.currentRoute = null;
        this.isInitialized = false;
    }
    
    init() {
        // Listen for hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Listen for popstate (back/forward buttons)
        window.addEventListener('popstate', () => this.handleRoute());
        
        // Handle initial route
        this.handleRoute();
        
        this.isInitialized = true;
        console.log('🧭 Router inicializado');
    }
    
    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const page = this.routes[hash];
        
        if (page) {
            this.loadPage(page, hash);
        } else {
            console.warn(`Ruta no encontrada: ${hash}`);
            this.loadPage('dashboard', '/');
            this.navigate('/');
        }
    }
    
    async loadPage(pageId, route) {
        try {
            console.log(`📄 Cargando página: ${pageId}`);
            
            // Update current route
            this.currentRoute = route;
            
            // Update navigation state
            this.updateNavigationState(pageId);
            
            // Load page through UI Manager
            await this.uiManager.renderPage(pageId);
            
            // Update page title
            this.updatePageTitle(pageId);
            
            console.log(`✅ Página cargada: ${pageId}`);
            
        } catch (error) {
            console.error(`Error loading page ${pageId}:`, error);
            this.showErrorPage(error);
        }
    }
    
    updateNavigationState(pageId) {
        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to current page nav link
        const activeLink = document.querySelector(`[data-route="${this.currentRoute}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    updatePageTitle(pageId) {
        const titles = {
            'dashboard': 'Dashboard - Sistema INVEST + MoSCoW',
            'invest-evaluation': 'Evaluación INVEST - Sistema INVEST + MoSCoW',
            'moscow-evaluation': 'Priorización MoSCoW - Sistema INVEST + MoSCoW',
            'complete-evaluation': 'Evaluación Completa - Sistema INVEST + MoSCoW',
            'reports': 'Reportes - Sistema INVEST + MoSCoW'
        };
        
        document.title = titles[pageId] || 'Sistema INVEST + MoSCoW';
    }
    
    showErrorPage(error) {
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.innerHTML = `
                <div class="container">
                    <div class="alert alert-danger" role="alert">
                        <h4 class="alert-heading">Error de Navegación</h4>
                        <p>No se pudo cargar la página solicitada.</p>
                        <hr>
                        <p class="mb-0">Error: ${error.message}</p>
                        <button class="btn btn-outline-danger mt-2" onclick="window.location.hash = '/'">
                            <i class="bi bi-house me-2"></i>Ir al Dashboard
                        </button>
                    </div>
                </div>
            `;
        }
    }
    
    // Public navigation methods
    navigate(route) {
        if (this.routes[route]) {
            window.location.hash = route;
        } else {
            console.warn(`Invalid route: ${route}`);
        }
    }
    
    getCurrentRoute() {
        return this.currentRoute;
    }
    
    goBack() {
        window.history.back();
    }
    
    goForward() {
        window.history.forward();
    }
    
    // Programmatic navigation with state
    navigateWithState(route, state = {}) {
        if (this.routes[route]) {
            window.history.pushState(state, '', `#${route}`);
            this.handleRoute();
        }
    }
    
    // Get route parameters (for future use with parameterized routes)
    getRouteParams() {
        const hash = window.location.hash.slice(1);
        const [route, ...params] = hash.split('/');
        return {
            route: route || '/',
            params: params
        };
    }
    
    // Check if route exists
    isValidRoute(route) {
        return this.routes.hasOwnProperty(route);
    }
    
    // Get all available routes
    getAvailableRoutes() {
        return Object.keys(this.routes);
    }
}