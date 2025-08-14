// Utility Functions - JavaScript Vanilla
// Sistema de Evaluación INVEST + MoSCoW

// Global Error Handler
window.AppErrorHandler = function() {
    this.errors = [];
    this.maxErrors = 50;
    this.lastErrorToast = 0;
};

window.AppErrorHandler.prototype.init = function() {
    this.setupGlobalHandlers();
    console.log('🛡️ Error handler inicializado');
};

window.AppErrorHandler.prototype.setupGlobalHandlers = function() {
    var self = this;
    
    // Handle JavaScript errors
    window.addEventListener('error', function(event) {
        self.logError('JavaScript Error', event.error || new Error(event.message), {
            filename: event.filename,
            lineno: event.lineno,
            colno: event.colno
        });
    });
    
    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', function(event) {
        self.logError('Promise Rejection', event.reason, {
            promise: event.promise
        });
    });
};

window.AppErrorHandler.prototype.logError = function(type, error, context) {
    context = context || {};
    
    var errorEntry = {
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
    
    // Log to console
    console.error('[' + type + ']', error, context);
};

window.AppErrorHandler.prototype.generateErrorId = function() {
    return 'err-' + Date.now() + '-' + Math.random().toString(36).substring(2, 11);
};

window.AppErrorHandler.prototype.getErrors = function(limit) {
    var errors = this.errors.slice().reverse(); // Most recent first
    return limit ? errors.slice(0, limit) : errors;
};

// Global Utils Object
window.AppUtils = {
    // Date formatting utilities
    formatDate: function(date, format) {
        format = format || 'short';
        var d = new Date(date);
        
        var formats = {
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
            }
        };
        
        if (format === 'relative') {
            return this.getRelativeTime(d);
        }
        
        return d.toLocaleDateString('es-ES', formats[format] || formats.short);
    },
    
    getRelativeTime: function(date) {
        var now = new Date();
        var diff = now - new Date(date);
        var seconds = Math.floor(diff / 1000);
        var minutes = Math.floor(seconds / 60);
        var hours = Math.floor(minutes / 60);
        var days = Math.floor(hours / 24);
        
        if (seconds < 60) return 'hace unos segundos';
        if (minutes < 60) return 'hace ' + minutes + ' minuto' + (minutes > 1 ? 's' : '');
        if (hours < 24) return 'hace ' + hours + ' hora' + (hours > 1 ? 's' : '');
        if (days < 7) return 'hace ' + days + ' día' + (days > 1 ? 's' : '');
        
        return this.formatDate(date, 'short');
    },
    
    // String utilities
    capitalize: function(str) {
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },
    
    truncate: function(str, length, suffix) {
        length = length || 50;
        suffix = suffix || '...';
        if (str.length <= length) return str;
        return str.substring(0, length - suffix.length) + suffix;
    },
    
    slugify: function(str) {
        return str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Remove accents
            .replace(/[^a-z0-9\s-]/g, '') // Remove special chars
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .replace(/-+/g, '-') // Remove multiple hyphens
            .trim('-'); // Remove leading/trailing hyphens
    },
    
    // Number utilities
    formatNumber: function(num, decimals) {
        decimals = decimals || 0;
        return new Intl.NumberFormat('es-ES', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(num);
    },
    
    formatPercentage: function(num, decimals) {
        decimals = decimals || 1;
        return new Intl.NumberFormat('es-ES', {
            style: 'percent',
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(num / 100);
    },
    
    clamp: function(num, min, max) {
        return Math.min(Math.max(num, min), max);
    },
    
    roundTo: function(num, decimals) {
        var factor = Math.pow(10, decimals);
        return Math.round(num * factor) / factor;
    },
    
    // Array utilities
    groupBy: function(array, key) {
        return array.reduce(function(groups, item) {
            var group = typeof key === 'function' ? key(item) : item[key];
            groups[group] = groups[group] || [];
            groups[group].push(item);
            return groups;
        }, {});
    },
    
    sortBy: function(array, key, direction) {
        direction = direction || 'asc';
        return array.slice().sort(function(a, b) {
            var aVal = typeof key === 'function' ? key(a) : a[key];
            var bVal = typeof key === 'function' ? key(b) : b[key];
            
            if (aVal < bVal) return direction === 'asc' ? -1 : 1;
            if (aVal > bVal) return direction === 'asc' ? 1 : -1;
            return 0;
        });
    },
    
    unique: function(array, key) {
        if (!key) {
            return array.filter(function(item, index) {
                return array.indexOf(item) === index;
            });
        }
        
        var seen = [];
        return array.filter(function(item) {
            var value = typeof key === 'function' ? key(item) : item[key];
            if (seen.indexOf(value) !== -1) return false;
            seen.push(value);
            return true;
        });
    },
    
    // Object utilities
    deepClone: function(obj) {
        if (obj === null || typeof obj !== 'object') return obj;
        if (obj instanceof Date) return new Date(obj.getTime());
        if (obj instanceof Array) {
            var self = this;
            return obj.map(function(item) {
                return self.deepClone(item);
            });
        }
        
        var cloned = {};
        for (var key in obj) {
            if (obj.hasOwnProperty(key)) {
                cloned[key] = this.deepClone(obj[key]);
            }
        }
        return cloned;
    },
    
    pick: function(obj, keys) {
        var result = {};
        keys.forEach(function(key) {
            if (key in obj) {
                result[key] = obj[key];
            }
        });
        return result;
    },
    
    omit: function(obj, keys) {
        var result = {};
        for (var key in obj) {
            if (obj.hasOwnProperty(key) && keys.indexOf(key) === -1) {
                result[key] = obj[key];
            }
        }
        return result;
    },
    
    // Validation utilities
    isEmail: function(email) {
        var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    
    isURL: function(url) {
        try {
            new URL(url);
            return true;
        } catch (e) {
            return false;
        }
    },
    
    isEmpty: function(value) {
        if (value == null) return true;
        if (typeof value === 'string') return value.trim() === '';
        if (Array.isArray(value)) return value.length === 0;
        if (typeof value === 'object') return Object.keys(value).length === 0;
        return false;
    },
    
    isNumeric: function(value) {
        return !isNaN(parseFloat(value)) && isFinite(value);
    },
    
    // DOM utilities
    createElement: function(tag, attributes, children) {
        attributes = attributes || {};
        children = children || [];
        
        var element = document.createElement(tag);
        
        for (var key in attributes) {
            if (attributes.hasOwnProperty(key)) {
                var value = attributes[key];
                if (key === 'className') {
                    element.className = value;
                } else if (key === 'innerHTML') {
                    element.innerHTML = value;
                } else if (key === 'textContent') {
                    element.textContent = value;
                } else {
                    element.setAttribute(key, value);
                }
            }
        }
        
        children.forEach(function(child) {
            if (typeof child === 'string') {
                element.appendChild(document.createTextNode(child));
            } else {
                element.appendChild(child);
            }
        });
        
        return element;
    },
    
    getScrollPosition: function() {
        return {
            x: window.scrollX || document.documentElement.scrollLeft,
            y: window.scrollY || document.documentElement.scrollTop
        };
    },
    
    scrollTo: function(element, offset) {
        offset = offset || 0;
        var elementPosition = element.getBoundingClientRect().top;
        var offsetPosition = elementPosition + window.scrollY - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    },
    
    // Storage utilities
    setStorage: function(key, value, type) {
        type = type || 'local';
        try {
            var storage = type === 'session' ? sessionStorage : localStorage;
            storage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    },
    
    getStorage: function(key, defaultValue, type) {
        type = type || 'local';
        defaultValue = defaultValue || null;
        try {
            var storage = type === 'session' ? sessionStorage : localStorage;
            var item = storage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage error:', error);
            return defaultValue;
        }
    },
    
    removeStorage: function(key, type) {
        type = type || 'local';
        try {
            var storage = type === 'session' ? sessionStorage : localStorage;
            storage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Storage error:', error);
            return false;
        }
    },
    
    // Performance utilities
    debounce: function(func, wait, immediate) {
        var timeout;
        return function executedFunction() {
            var context = this;
            var args = arguments;
            var later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            var callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    },
    
    throttle: function(func, limit) {
        var inThrottle;
        return function() {
            var args = arguments;
            var context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    },
    
    // Random utilities
    randomId: function(length) {
        length = length || 8;
        return Math.random().toString(36).substring(2, length + 2);
    },
    
    randomColor: function() {
        return '#' + Math.floor(Math.random() * 16777215).toString(16);
    },
    
    randomBetween: function(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    // File utilities
    downloadFile: function(content, filename, type) {
        type = type || 'text/plain';
        var blob = new Blob([content], { type: type });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },
    
    readFile: function(file) {
        return new Promise(function(resolve, reject) {
            var reader = new FileReader();
            reader.onload = function(e) {
                resolve(e.target.result);
            };
            reader.onerror = reject;
            reader.readAsText(file);
        });
    }
};

// Global Logger
window.AppLogger = function(context) {
    this.context = context || 'App';
    this.levels = {
        ERROR: 0,
        WARN: 1,
        INFO: 2,
        DEBUG: 3
    };
    this.currentLevel = this.levels.INFO;
};

window.AppLogger.prototype.setLevel = function(level) {
    this.currentLevel = this.levels[level.toUpperCase()] || this.levels.INFO;
};

window.AppLogger.prototype.error = function(message, data) {
    if (this.currentLevel >= this.levels.ERROR) {
        console.error('[' + this.context + '] ERROR:', message, data);
    }
};

window.AppLogger.prototype.warn = function(message, data) {
    if (this.currentLevel >= this.levels.WARN) {
        console.warn('[' + this.context + '] WARN:', message, data);
    }
};

window.AppLogger.prototype.info = function(message, data) {
    if (this.currentLevel >= this.levels.INFO) {
        console.info('[' + this.context + '] INFO:', message, data);
    }
};

window.AppLogger.prototype.debug = function(message, data) {
    if (this.currentLevel >= this.levels.DEBUG) {
        console.debug('[' + this.context + '] DEBUG:', message, data);
    }
};

// Initialize global instances
window.appErrorHandler = new window.AppErrorHandler();
window.appLogger = new window.AppLogger('EvaluationApp');

// Initialize error handler when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        window.appErrorHandler.init();
    });
} else {
    window.appErrorHandler.init();
}