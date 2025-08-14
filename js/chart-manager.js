// Chart Manager - Handles chart generation and updates
// Sistema de Evaluación INVEST + MoSCoW

export class ChartManager {
    constructor(dataManager = null) {
        this.charts = new Map();
        this.dataManager = dataManager;
        this.defaultColors = [
            '#0d6efd', '#6610f2', '#d63384', '#dc3545', '#fd7e14',
            '#ffc107', '#198754', '#20c997', '#0dcaf0', '#6c757d'
        ];
    }

    isChartJSAvailable() {
        return typeof Chart !== 'undefined';
    }

    createINVESTBreakdownChart(canvasId, criteriaScores) {
        if (!this.isChartJSAvailable()) {
            console.warn('Chart.js not available, skipping chart creation');
            return null;
        }

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.warn(`Canvas with id ${canvasId} not found`);
            return null;
        }

        const ctx = canvas.getContext('2d');

        if (this.charts.has(canvasId)) {
            this.charts.get(canvasId).destroy();
        }

        const labels = Object.keys(criteriaScores).map(key =>
            key.charAt(0).toUpperCase() + key.slice(1)
        );

        const scores = Object.values(criteriaScores).map(data => data.score);
        const maxScores = Object.values(criteriaScores).map(data => data.maxScore);

        const chart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Puntuación Actual',
                    data: scores,
                    backgroundColor: 'rgba(13, 110, 253, 0.2)',
                    borderColor: 'rgba(13, 110, 253, 1)',
                    borderWidth: 2
                }, {
                    label: 'Puntuación Máxima',
                    data: maxScores,
                    backgroundColor: 'rgba(108, 117, 125, 0.1)',
                    borderColor: 'rgba(108, 117, 125, 0.5)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: Math.max(...maxScores)
                    }
                }
            }
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    createMoSCoWDistributionChart(canvasId, distribution) {
        if (!this.isChartJSAvailable()) {
            console.warn('Chart.js not available, skipping chart creation');
            return null;
        }

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.warn(`Canvas with id ${canvasId} not found`);
            return null;
        }

        const ctx = canvas.getContext('2d');

        if (this.charts.has(canvasId)) {
            this.charts.get(canvasId).destroy();
        }

        const chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['MUST Have', 'SHOULD Have', 'COULD Have', 'WON\'T Have'],
                datasets: [{
                    data: [
                        distribution.must || 0,
                        distribution.should || 0,
                        distribution.could || 0,
                        distribution.wont || 0
                    ],
                    backgroundColor: this.getMoSCoWColors(),
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    createINVESTHistogram(canvasId, evaluations) {
        if (!this.isChartJSAvailable()) {
            console.warn('Chart.js not available, skipping chart creation');
            return null;
        }

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.warn(`Canvas with id ${canvasId} not found`);
            return null;
        }

        const ctx = canvas.getContext('2d');

        if (this.charts.has(canvasId)) {
            this.charts.get(canvasId).destroy();
        }

        const thresholds = this.getINVESTThresholds();
        const scoreRanges = {
            [`Ready (${thresholds.ready}-18)`]: 0,
            [`Refinement (${thresholds.needsRefinement}-${thresholds.ready - 1})`]: 0,
            [`Rewrite (0-${thresholds.needsRefinement - 1})`]: 0
        };

        evaluations.forEach(evaluation => {
            const score = evaluation.results?.investScore?.total || 0;
            if (score >= thresholds.ready) {
                scoreRanges[`Ready (${thresholds.ready}-18)`]++;
            } else if (score >= thresholds.needsRefinement) {
                scoreRanges[`Refinement (${thresholds.needsRefinement}-${thresholds.ready - 1})`]++;
            } else {
                scoreRanges[`Rewrite (0-${thresholds.needsRefinement - 1})`]++;
            }
        });

        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(scoreRanges),
                datasets: [{
                    label: 'Número de Evaluaciones',
                    data: Object.values(scoreRanges),
                    backgroundColor: this.getINVESTStatusColors()
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    createTrendChart(canvasId, evaluations) {
        if (!this.isChartJSAvailable()) {
            console.warn('Chart.js not available, skipping chart creation');
            return null;
        }

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.warn(`Canvas with id ${canvasId} not found`);
            return null;
        }

        const ctx = canvas.getContext('2d');

        if (this.charts.has(canvasId)) {
            this.charts.get(canvasId).destroy();
        }

        const dateGroups = {};
        evaluations.forEach(evaluation => {
            const date = new Date(evaluation.timestamp).toLocaleDateString();
            if (!dateGroups[date]) {
                dateGroups[date] = [];
            }
            dateGroups[date].push(evaluation.results?.investScore?.total || 0);
        });

        const dates = Object.keys(dateGroups).sort();
        const averageScores = dates.map(date => {
            const scores = dateGroups[date];
            return scores.reduce((sum, score) => sum + score, 0) / scores.length;
        });

        const chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: dates,
                datasets: [{
                    label: 'Puntuación Promedio INVEST',
                    data: averageScores,
                    borderColor: this.getPrimaryColor(),
                    backgroundColor: this.getPrimaryColor() + '1A',
                    borderWidth: 2,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 18
                    }
                }
            }
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    createComparisonChart(canvasId, evaluations, criterionId) {
        if (!this.isChartJSAvailable()) {
            console.warn('Chart.js not available, skipping chart creation');
            return null;
        }

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.warn(`Canvas with id ${canvasId} not found`);
            return null;
        }

        const ctx = canvas.getContext('2d');

        if (this.charts.has(canvasId)) {
            this.charts.get(canvasId).destroy();
        }

        const labels = evaluations.map((evaluation, index) => `Evaluación ${index + 1}`);
        const scores = evaluations.map(evaluation => {
            return evaluation.results?.investScore?.criteriaBreakdown?.[criterionId]?.score || 0;
        });

        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: `Puntuación ${criterionId}`,
                    data: scores,
                    backgroundColor: this.defaultColors[0]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 3
                    }
                }
            }
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    createRolePerformanceChart(canvasId, evaluations) {
        if (!this.isChartJSAvailable()) {
            console.warn('Chart.js not available, skipping chart creation');
            return null;
        }

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.warn(`Canvas with id ${canvasId} not found`);
            return null;
        }

        const ctx = canvas.getContext('2d');

        if (this.charts.has(canvasId)) {
            this.charts.get(canvasId).destroy();
        }

        const roleGroups = {};
        evaluations.forEach(evaluation => {
            const role = evaluation.evaluator?.role || 'Unknown';
            if (!roleGroups[role]) {
                roleGroups[role] = [];
            }
            roleGroups[role].push(evaluation.results?.investScore?.total || 0);
        });

        const roles = Object.keys(roleGroups);
        const averageScores = roles.map(role => {
            const scores = roleGroups[role];
            return scores.reduce((sum, score) => sum + score, 0) / scores.length;
        });

        const chart = new Chart(ctx, {
            type: 'horizontalBar',
            data: {
                labels: roles,
                datasets: [{
                    label: 'Puntuación Promedio',
                    data: averageScores,
                    backgroundColor: this.defaultColors.slice(0, roles.length)
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 18
                    }
                }
            }
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    createContextPerformanceChart(canvasId, evaluations) {
        if (!this.isChartJSAvailable()) {
            console.warn('Chart.js not available, skipping chart creation');
            return null;
        }

        const canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.warn(`Canvas with id ${canvasId} not found`);
            return null;
        }

        const ctx = canvas.getContext('2d');

        if (this.charts.has(canvasId)) {
            this.charts.get(canvasId).destroy();
        }

        const contextGroups = {};
        evaluations.forEach(evaluation => {
            const context = evaluation.context || 'Unknown';
            if (!contextGroups[context]) {
                contextGroups[context] = [];
            }
            contextGroups[context].push(evaluation.results?.investScore?.total || 0);
        });

        const contexts = Object.keys(contextGroups);
        const averageScores = contexts.map(context => {
            const scores = contextGroups[context];
            return scores.reduce((sum, score) => sum + score, 0) / scores.length;
        });

        const chart = new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: contexts,
                datasets: [{
                    data: averageScores,
                    backgroundColor: this.defaultColors.slice(0, contexts.length).map(color => color + '80'),
                    borderColor: this.defaultColors.slice(0, contexts.length),
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 18
                    }
                }
            }
        });

        this.charts.set(canvasId, chart);
        return chart;
    }

    updateChart(canvasId, newData) {
        const chart = this.charts.get(canvasId);
        if (chart) {
            chart.data = newData;
            chart.update();
        }
    }

    destroyChart(canvasId) {
        const chart = this.charts.get(canvasId);
        if (chart) {
            chart.destroy();
            this.charts.delete(canvasId);
        }
    }

    destroyAllCharts() {
        this.charts.forEach((chart) => {
            chart.destroy();
        });
        this.charts.clear();
    }

    createFallbackVisualization(containerId, data) {
        const container = document.getElementById(containerId);
        if (!container) {
            console.warn(`Container ${containerId} not found for fallback visualization`);
            return;
        }

        container.innerHTML = `
            <div class="chart-fallback">
                <div class="alert alert-info">
                    <i class="bi bi-info-circle me-2"></i>
                    <strong>Visualización simplificada</strong><br>
                    Chart.js no está disponible. Mostrando datos en formato de tabla.
                </div>
                <div class="table-responsive">
                    <table class="table table-striped">
                        <thead>
                            <tr>
                                <th>Elemento</th>
                                <th>Valor</th>
                                <th>Porcentaje</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.generateFallbackTableRows(data)}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    generateFallbackTableRows(data) {
        if (Array.isArray(data)) {
            return data.map((item, index) => `
                <tr>
                    <td>Elemento ${index + 1}</td>
                    <td>${item}</td>
                    <td>-</td>
                </tr>
            `).join('');
        } else if (typeof data === 'object') {
            const total = Object.values(data).reduce((sum, val) => sum + (typeof val === 'number' ? val : 0), 0);
            return Object.entries(data).map(([key, value]) => {
                const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
                return `
                    <tr>
                        <td>${key}</td>
                        <td>${value}</td>
                        <td>${percentage}%</td>
                    </tr>
                `;
            }).join('');
        }
        return '<tr><td colspan="3">No hay datos disponibles</td></tr>';
    }
    
    // Helper methods to get data from JSON files
    getINVESTThresholds() {
        if (this.dataManager && this.dataManager.config.invest?.scoreThresholds) {
            return this.dataManager.config.invest.scoreThresholds;
        }
        // Fallback values
        return { ready: 16, needsRefinement: 12, needsRewrite: 8 };
    }
    
    getMoSCoWColors() {
        if (this.dataManager && this.dataManager.config.moscow?.categories) {
            return this.dataManager.config.moscow.categories.map(cat => cat.color);
        }
        // Fallback colors
        return ['#dc3545', '#fd7e14', '#20c997', '#6c757d'];
    }
    
    getINVESTStatusColors() {
        if (this.dataManager && this.dataManager.config.ui?.theme) {
            const theme = this.dataManager.config.ui.theme;
            return [theme.success, theme.warning, theme.danger];
        }
        // Fallback colors
        return ['#198754', '#ffc107', '#dc3545'];
    }
    
    getPrimaryColor() {
        if (this.dataManager && this.dataManager.config.ui?.theme?.primary) {
            return this.dataManager.config.ui.theme.primary;
        }
        // Fallback color
        return '#0d6efd';
    }
    
    getRoleColors() {
        if (this.dataManager && this.dataManager.config.roles?.roles) {
            return this.dataManager.config.roles.roles.map(role => role.color);
        }
        // Fallback to default colors
        return this.defaultColors;
    }
}