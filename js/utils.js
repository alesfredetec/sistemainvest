// Utility Functions and Error Handler
// Sistema de Evaluación INVEST + MoSCoW

// Global Error Handler
function ErrorHandler() {
    this.errors = [];
    this.maxErrors = 50; // Keep only last 50 errors
    this.lastErrorToast = 0;
}

ErrorHandler.prototype.init = function() {
        this.setupGlobalHandlers();
        this.loadErrorsFromStorage();
        console.log('🛡️ Error handler inicializado');
};

ErrorHandler.prototype.setupGlobalHandlers = function() {
        // Handle JavaScript errors
        window.addEventListener('error', (event) => {
            this.logError('JavaScript Error', event.error || new Error(event.message), {
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno
            });
        });
        
        // Handle unhandled promise rejections
        window.addEventListener('unhandledrejection', (event) => {
            this.logError('Promise Rejection', event.reason, {
                promise: event.promise
            });
        });
        
        // Handle fetch errors (network issues)
        const originalFetch = window.fetch;
        window.fetch = async (...args) => {
            try {
                const response = await originalFetch(...args);
                if (!response.ok) {
                    this.logError('Network Error', new Error(`HTTP ${response.status}: ${response.statusText}`), {
                        url: args[0],
                        status: response.status
                    });
                }
                return response;
            } catch (error) {
                this.logError('Network Error', error, {
                    url: args[0]
                });
                throw error;
            }
        };
    }
    
    logError(type, error, context = {}) {
        const errorEntry = {
            id: this.generateErrorId(),
            timestamp: new Date().toISOString(),
            type: type,
            message: error.message || String(error),
            stack: error.stack,
            url: window.location.href,
            userAgent: navigator.userAgent,
            context: context
        };
        
        // Add to errors array
        this.errors.push(errorEntry);
        
        // Keep only last maxErrors
        if (this.errors.length > this.maxErrors) {
            this.errors = this.errors.slice(-this.maxErrors);
        }
        
        // Save to localStorage for debugging
        this.saveErrorsToStorage();
        
        // Log to console
        console.error(`[${type}]`, error, context);
        
        // Show user-friendly message for critical errors
        if (this.isCriticalError(type, error)) {
            this.showUserFriendlyMessage(type, error);
        }
    }
    
    isCriticalError(type, error) {
        const criticalTypes = ['Network Error', 'JavaScript Error'];
        const criticalMessages = ['Failed to fetch', 'Script error', 'ChunkLoadError'];
        
        return criticalTypes.includes(type) || 
               criticalMessages.some(msg => error.message?.includes(msg));
    }
    
    showUserFriendlyMessage(type, error) {
        // Don't show multiple error messages rapidly
        if (this.lastErrorToast && Date.now() - this.lastErrorToast < 5000) {
            return;
        }
        
        this.lastErrorToast = Date.now();
        
        // Show toast notification if available
        if (window.app && window.app.showToast) {
            const userMessage = this.getUserFriendlyMessage(type, error);
            window.app.showToast('error', 'Error del Sistema', userMessage);
        }
    }
    
    getUserFriendlyMessage(type, error) {
        const messages = {
            'Network Error': 'Problema de conexión. Verifica tu conexión a internet.',
            'JavaScript Error': 'Error interno de la aplicación. Intenta recargar la página.',
            'Promise Rejection': 'Error procesando datos. Intenta la operación nuevamente.',
            'Storage Error': 'Error guardando datos. Verifica el espacio disponible.',
            'Validation Error': 'Error de validación. Verifica los datos ingresados.'
        };
        
        return messages[type] || 'Ha ocurrido un error inesperado. Intenta recargar la página.';
    }
    
    generateErrorId() {
        return 'err-' + Date.now() + '-' + Math.random().toString(36).substring(2, 11);
    }
    
    saveErrorsToStorage() {
        try {
            localStorage.setItem('app_errors', JSON.stringify(this.errors));
        } catch (error) {
            console.warn('Could not save errors to localStorage:', error);
        }
    }
    
    loadErrorsFromStorage() {
        try {
            const stored = localStorage.getItem('app_errors');
            if (stored) {
                this.errors = JSON.parse(stored);
            }
        } catch (error) {
            console.warn('Could not load errors from localStorage:', error);
            this.errors = [];
        }
    }
    
    // Public methods for error management
    getErrors(limit = null) {
        const errors = [...this.errors].reverse(); // Most recent first
        return limit ? errors.slice(0, limit) : errors;
    }
    
    getErrorsByType(type) {
        return this.errors.filter(error => error.type === type);
    }
    
    getRecentErrors(minutes = 60) {
        const cutoff = new Date(Date.now() - minutes * 60 * 1000);
        return this.errors.filter(error => new Date(error.timestamp) > cutoff);
    }
    
    clearErrors() {
        this.errors = [];
        localStorage.removeItem('app_errors');
        console.log('Error log cleared');
    }
    
    exportErrors() {
        const exportData = {
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href,
            errors: this.errors
        };
        
        return JSON.stringify(exportData, null, 2);
    }
    
    getErrorStats() {
        const stats = {
            total: this.errors.length,
            byType: {},
            recent: this.getRecentErrors(60).length,
            critical: this.errors.filter(e => this.isCriticalError(e.type, e)).length
        };
        
        this.errors.forEach(error => {
            stats.byType[error.type] = (stats.byType[error.type] || 0) + 1;
        });
        
        return stats;
    }
}

// Utility Functions
export class Utils {
    // Date formatting utilities
    static formatDate(date, format = 'short') {
        const d = new Date(date);
        
        const formats = {
            short: { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            },
            long: { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            },
            time: {
                hour: '2-digit',
                minute: '2-digit'
            },
            relative: null // Special case
        };
        
        if (format === 'relative') {
            return this.getRelativeTime(d);
        }
        
        return d.toLocaleDateString('es-ES', formats[format] || formats.short);
    }
    
    static getRelativeTime(date) {
        const now = new Date();
        const diff = now - new Date(date);
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
        if (seconds < 60) return 'hace unos segundos';
        if (minutes < 60) return `hace ${minutes} minuto${minutes > 1 ? 's' : ''}`;
        if (hours < 24) return `hace ${hours} hora${hours > 1 ? 's' : ''}`;
        if (days < 7) return `hace ${days} día${days > 1 ? 's' : ''}`;
        
        return this.formatDate(date, 'short');
    }
    
    // String utilities
    static capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }
    
    static truncate(str, length = 50, suffix = '...') {
        if (str.length <= length) return str;
        return str.substring(0, length - suffix.length) + suffix;
    }
    
    static slugify(str) {
        return str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Remove accents
            .replace(/[^a-z0-9\s-]/g, '') // Remove special chars
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .replace(/-+/g, '-') // Remove multiple hyphens
            .trim('-'); // Remove leading/trailing hyphens
    }
    
    // Number utilities
    static formatNumber(num, decimals = 0) {
        return new Intl.NumberFormat('es-ES', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(num);
    }
    
    static formatPercentage(num, decimals = 1) {
        return new Intl.NumberFormat('es-ES', {
            style: 'percent',
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(num / 100);
    }
    
    static clamp(num, min, max) {
        return Math.min(Math.max(num, min), max);
    }
    
    static roundTo(num, decimals) {
        const factor = Math.pow(10, decimals);
        return Math.round(num * factor) / factor;
    }
    
    // Array utilities
    static groupBy(array, key) {
        return array.reduce((groups, item) => {
            const group = typeof key === 'function' ? key(item) : item[key];
            groups[group] = groups[group] || [];
            groups[group].push(item);
            return groups;
        }, {});
    }
    
    static sortBy(array, key, direction = 'asc') {
        return [...array].sort((a, b) => {
            const aVal = typeof key === 'function' ? key(a) : a[key];
            const bVal = typeof key === 'function' ? key(b) : b[key];
            
            if (aVal < bVal) return direction === 'asc' ? -1 : 1;
            if (aVal > bVal) return direction === 'asc' ? 1 : -1;
            return 0;
        });
    }
    
    static unique(array, key = null) {
        if (!key) return [...new Set(array)];
        
        const seen = new Set();
        return array.filter(item => {
            const value = typeof key === 'function' ? key(item) : item[key];
            if (seen.has(value)) return false;
            seen.add(value);
            return true;
        });
    }
    
    static chunk(array, size) {
        const chunks = [];
        for (let i = 0; i < array.length; i += size) {
            chunks.push(array.slice(i, i + size));
        }
        return chunks;
    }
    
    // Object utilities
    static deepClone(obj) {
        if (obj === null || typeof obj !== 'object') return obj;
        if (obj instanceof Date) return new Date(obj.getTime());
        if (obj instanceof Array) return obj.map(item => this.deepClone(item));
        
        const cloned = {};
        for (let key in obj) {
            if (obj.hasOwnProperty(key)) {
                cloned[key] = this.deepClone(obj[key]);
            }
        }
        return cloned;
    }
    
    static deepMerge(target, source) {
        const result = { ...target };
        
        for (let key in source) {
            if (source.hasOwnProperty(key)) {
                if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                    result[key] = this.deepMerge(result[key] || {}, source[key]);
                } else {
                    result[key] = source[key];
                }
            }
        }
        
        return result;
    }
    
    static pick(obj, keys) {
        const result = {};
        keys.forEach(key => {
            if (key in obj) {
                result[key] = obj[key];
            }
        });
        return result;
    }
    
    static omit(obj, keys) {
        const result = { ...obj };
        keys.forEach(key => {
            delete result[key];
        });
        return result;
    }
    
    // Validation utilities
    static isEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    static isURL(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }
    
    static isEmpty(value) {
        if (value == null) return true;
        if (typeof value === 'string') return value.trim() === '';
        if (Array.isArray(value)) return value.length === 0;
        if (typeof value === 'object') return Object.keys(value).length === 0;
        return false;
    }
    
    static isNumeric(value) {
        return !isNaN(parseFloat(value)) && isFinite(value);
    }
    
    // DOM utilities
    static createElement(tag, attributes = {}, children = []) {
        const element = document.createElement(tag);
        
        Object.entries(attributes).forEach(([key, value]) => {
            if (key === 'className') {
                element.className = value;
            } else if (key === 'innerHTML') {
                element.innerHTML = value;
            } else if (key === 'textContent') {
                element.textContent = value;
            } else {
                element.setAttribute(key, value);
            }
        });
        
        children.forEach(child => {
            if (typeof child === 'string') {
                element.appendChild(document.createTextNode(child));
            } else {
                element.appendChild(child);
            }
        });
        
        return element;
    }
    
    static getScrollPosition() {
        return {
            x: window.pageXOffset || document.documentElement.scrollLeft,
            y: window.pageYOffset || document.documentElement.scrollTop
        };
    }
    
    static scrollTo(element, offset = 0) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
    
    // Storage utilities
    static setStorage(key, value, type = 'local') {
        try {
            const storage = type === 'session' ? sessionStorage : localStorage;
            storage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    }
    
    static getStorage(key, defaultValue = null, type = 'local') {
        try {
            const storage = type === 'session' ? sessionStorage : localStorage;
            const item = storage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage error:', error);
            return defaultValue;
        }
    }
    
    static removeStorage(key, type = 'local') {
        try {
            const storage = type === 'session' ? sessionStorage : localStorage;
            storage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    }
    
    static clearStorage(type = 'local') {
        try {
            const storage = type === 'session' ? sessionStorage : localStorage;
            storage.clear();
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    }
    
    // Performance utilities
    static debounce(func, wait, immediate = false) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func(...args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func(...args);
        };
    }
    
    static throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // Random utilities
    static randomId(length = 8) {
        return Math.random().toString(36).substring(2, length + 2);
    }
    
    static randomColor() {
        return '#' + Math.floor(Math.random() * 16777215).toString(16);
    }
    
    static randomBetween(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    // File utilities
    static downloadFile(content, filename, type = 'text/plain') {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    static readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = e => resolve(e.target.result);
            reader.onerror = reject;
            reader.readAsText(file);
        });
    }
    
    // Color utilities
    static hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }
    
    static rgbToHex(r, g, b) {
        return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    }
    
    static lightenColor(hex, percent) {
        const rgb = this.hexToRgb(hex);
        if (!rgb) return hex;
        
        const factor = 1 + (percent / 100);
        const r = Math.min(255, Math.floor(rgb.r * factor));
        const g = Math.min(255, Math.floor(rgb.g * factor));
        const b = Math.min(255, Math.floor(rgb.b * factor));
        
        return this.rgbToHex(r, g, b);
    }
    
    static darkenColor(hex, percent) {
        const rgb = this.hexToRgb(hex);
        if (!rgb) return hex;
        
        const factor = 1 - (percent / 100);
        const r = Math.max(0, Math.floor(rgb.r * factor));
        const g = Math.max(0, Math.floor(rgb.g * factor));
        const b = Math.max(0, Math.floor(rgb.b * factor));
        
        return this.rgbToHex(r, g, b);
    }
}

// Logger class for structured logging
export class Logger {
    constructor(context = 'App') {
        this.context = context;
        this.levels = {
            ERROR: 0,
            WARN: 1,
            INFO: 2,
            DEBUG: 3
        };
        this.currentLevel = this.levels.INFO;
    }
    
    setLevel(level) {
        this.currentLevel = this.levels[level.toUpperCase()] ?? this.levels.INFO;
    }
    
    error(message, data = null) {
        if (this.currentLevel >= this.levels.ERROR) {
            console.error(`[${this.context}] ERROR:`, message, data);
        }
    }
    
    warn(message, data = null) {
        if (this.currentLevel >= this.levels.WARN) {
            console.warn(`[${this.context}] WARN:`, message, data);
        }
    }
    
    info(message, data = null) {
        if (this.currentLevel >= this.levels.INFO) {
            console.info(`[${this.context}] INFO:`, message, data);
        }
    }
    
    debug(message, data = null) {
        if (this.currentLevel >= this.levels.DEBUG) {
            console.debug(`[${this.context}] DEBUG:`, message, data);
        }
    }
}

// Export default instances
export const appErrorHandler = new ErrorHandler();
export const logger = new Logger('EvaluationApp');