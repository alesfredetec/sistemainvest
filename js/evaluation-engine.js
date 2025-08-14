// Evaluation Engine - Core evaluation logic
// Sistema de Evaluación INVEST + MoSCoW

export class EvaluationEngine {
    constructor(dataManager) {
        this.dataManager = dataManager;
        this.contextWeights = this.loadContextWeights();
        this.roleWeights = this.loadRoleWeights();
    }
    
    loadContextWeights() {
        // Default context weights for INVEST criteria
        return {
            financial: {
                independent: 1.2, // More important in financial systems
                negotiable: 0.8,  // Less flexible due to regulations
                valuable: 1.1,
                estimable: 1.0,
                small: 1.0,
                testable: 1.3     // Critical for financial systems
            },
            integration: {
                independent: 1.3, // Very important for integrations
                negotiable: 1.0,
                valuable: 1.0,
                estimable: 0.9,   // Often harder to estimate
                small: 1.1,
                testable: 1.2
            },
            frontend: {
                independent: 1.0,
                negotiable: 1.2,  // More flexible in UI decisions
                valuable: 1.1,
                estimable: 1.0,
                small: 1.0,
                testable: 1.0
            },
            backend: {
                independent: 1.1,
                negotiable: 0.9,
                valuable: 1.0,
                estimable: 1.0,
                small: 1.0,
                testable: 1.1
            }
        };
    }
    
    loadRoleWeights() {
        // Default role weights for INVEST criteria
        return {
            'product-owner': {
                independent: 0.9,
                negotiable: 1.2,  // PO focuses on negotiability
                valuable: 1.3,    // Most important for PO
                estimable: 0.8,
                small: 1.0,
                testable: 1.0
            },
            'tech-lead': {
                independent: 1.2,
                negotiable: 1.0,
                valuable: 0.9,
                estimable: 1.3,   // Tech lead focuses on estimability
                small: 1.1,
                testable: 1.1
            },
            'developer': {
                independent: 1.1,
                negotiable: 1.0,
                valuable: 0.8,
                estimable: 1.2,
                small: 1.3,      // Developers care about size
                testable: 1.2
            },
            'architect': {
                independent: 1.3, // Very important for architects
                negotiable: 0.9,
                valuable: 0.9,
                estimable: 1.1,
                small: 1.0,
                testable: 1.0
            },
            'analyst': {
                independent: 1.0,
                negotiable: 1.1,
                valuable: 1.2,
                estimable: 1.0,
                small: 1.0,
                testable: 1.1
            },
            'scrum-master': {
                independent: 1.0,
                negotiable: 1.0,
                valuable: 1.0,
                estimable: 1.0,
                small: 1.2,      // SM focuses on manageable size
                testable: 1.0
            }
        };
    }
    
    calculateINVESTScore(responses, context = 'general', role = 'general') {
        const criteria = this.dataManager.getINVESTCriteria();
        let totalScore = 0;
        let maxScore = 0;
        let criteriaScores = {};
        
        console.log('🧮 Calculando score INVEST...', { responses, context, role });
        
        criteria.forEach(criterion => {
            const baseWeight = 1.0;
            const contextWeight = this.getContextWeight(criterion.id, context);
            const roleWeight = this.getRoleWeight(criterion.id, role);
            const finalWeight = baseWeight * contextWeight * roleWeight;
            
            const score = parseInt(responses[criterion.id]) || 0;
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
        
        const result = {
            total: Math.round(totalScore * 100) / 100,
            maxPossible: Math.round(maxScore * 100) / 100,
            percentage: Math.round(percentage * 100) / 100,
            status: status,
            criteriaBreakdown: criteriaScores,
            recommendations: this.generateINVESTRecommendations(criteriaScores, status)
        };
        
        console.log('✅ Score INVEST calculado:', result);
        return result;
    }
    
    getContextWeight(criterionId, context) {
        return this.contextWeights[context]?.[criterionId] || 1.0;
    }
    
    getRoleWeight(criterionId, role) {
        return this.roleWeights[role]?.[criterionId] || 1.0;
    }
    
    getINVESTStatus(totalScore, maxScore) {
        const thresholds = this.dataManager.config.invest?.scoreThresholds || {
            ready: 16,
            needsRefinement: 12,
            needsRewrite: 8
        };
        
        // Calculate percentage-based thresholds
        const percentage = (totalScore / maxScore) * 100;
        
        if (percentage >= 85) return 'ready';
        if (percentage >= 65) return 'needsRefinement';
        return 'needsRewrite';
    }
    
    generateINVESTRecommendations(criteriaScores, status) {
        const recommendations = [];
        
        // Find criteria with low scores
        Object.entries(criteriaScores).forEach(([criterionId, data]) => {
            if (data.percentage < 67) { // Less than 2/3 of max score
                const priority = data.percentage < 33 ? 'high' : 'medium';
                recommendations.push({
                    criterion: criterionId,
                    priority: priority,
                    action: this.getRecommendationAction(criterionId, data.percentage),
                    details: this.getRecommendationDetails(criterionId, data.percentage)
                });
            }
        });
        
        // Sort by priority and percentage
        recommendations.sort((a, b) => {
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
        
        // Add general recommendations based on status
        if (status === 'needsRewrite') {
            recommendations.unshift({
                criterion: 'general',
                priority: 'high',
                action: 'Reescribir la user story',
                details: 'La story necesita ser completamente reescrita para cumplir los criterios básicos INVEST'
            });
        } else if (status === 'needsRefinement') {
            recommendations.push({
                criterion: 'general',
                priority: 'medium',
                action: 'Programar sesión de refinamiento',
                details: 'Organizar una sesión con el equipo para mejorar los criterios deficientes'
            });
        }
        
        return recommendations;
    }
    
    getRecommendationAction(criterionId, percentage) {
        const actions = {
            independent: percentage < 33 ? 'Eliminar dependencias críticas' : 'Reducir dependencias',
            negotiable: percentage < 33 ? 'Redefinir como objetivo flexible' : 'Aumentar flexibilidad en detalles',
            valuable: percentage < 33 ? 'Redefinir valor de negocio' : 'Clarificar beneficios',
            estimable: percentage < 33 ? 'Dividir en partes más pequeñas' : 'Agregar más detalles',
            small: percentage < 33 ? 'Dividir en múltiples stories' : 'Reducir alcance',
            testable: percentage < 33 ? 'Redefinir criterios de aceptación' : 'Mejorar criterios de aceptación'
        };
        
        return actions[criterionId] || 'Revisar y mejorar este criterio';
    }
    
    getRecommendationDetails(criterionId, percentage) {
        const details = {
            independent: 'Identifica y elimina dependencias con otras stories. Considera usar mocks o datos de prueba.',
            negotiable: 'Define el QUÉ claramente pero deja flexibilidad en el CÓMO. Evita especificar detalles técnicos.',
            valuable: 'Clarifica el valor específico para el usuario o negocio. Define métricas de éxito.',
            estimable: 'Proporciona más contexto y detalles. Considera crear un spike si hay incertidumbre técnica.',
            small: 'Divide la story en partes más pequeñas que puedan completarse en menos tiempo.',
            testable: 'Define criterios de aceptación específicos y medibles usando formato Given-When-Then.'
        };
        
        return details[criterionId] || 'Revisa este criterio con el equipo para identificar mejoras específicas.';
    }
    
    classifyMoSCoW(responses, context = 'general') {
        console.log('🏷️ Clasificando con MoSCoW...', { responses, context });
        
        const categories = this.dataManager.getMoSCoWCategories();
        let categoryScores = {};
        
        // Calculate scores for each category based on responses
        categories.forEach(category => {
            const questions = this.getMoSCoWQuestions(category.id);
            let score = 0;
            let maxScore = questions.length;
            
            questions.forEach(questionId => {
                if (responses[questionId]) {
                    score += 1;
                }
            });
            
            categoryScores[category.id] = {
                score: score,
                maxScore: maxScore,
                percentage: maxScore > 0 ? (score / maxScore) * 100 : 0,
                confidence: this.calculateConfidence(score, maxScore)
            };
        });
        
        const bestMatch = this.getBestMoSCoWMatch(categoryScores);
        
        const result = {
            classification: bestMatch.category,
            confidence: bestMatch.confidence,
            scores: categoryScores,
            reasoning: this.generateMoSCoWReasoning(responses, bestMatch),
            recommendations: this.generateMoSCoWRecommendations(bestMatch, categoryScores)
        };
        
        console.log('✅ Clasificación MoSCoW completada:', result);
        return result;
    }
    
    getMoSCoWQuestions(categoryId) {
        const questions = this.dataManager.getQuestions('moscow');
        return questions[categoryId] || [];
    }
    
    calculateConfidence(score, maxScore) {
        if (maxScore === 0) return 0;
        const percentage = score / maxScore;
        
        // High confidence if clearly in one category
        if (percentage >= 0.8) return 0.9;
        if (percentage >= 0.6) return 0.7;
        if (percentage >= 0.4) return 0.5;
        return 0.3;
    }
    
    getBestMoSCoWMatch(categoryScores) {
        let bestCategory = 'could'; // Default
        let bestScore = 0;
        let bestConfidence = 0;
        
        Object.entries(categoryScores).forEach(([category, data]) => {
            if (data.percentage > bestScore) {
                bestCategory = category;
                bestScore = data.percentage;
                bestConfidence = data.confidence;
            }
        });
        
        return {
            category: bestCategory,
            confidence: bestConfidence,
            score: bestScore
        };
    }
    
    generateMoSCoWReasoning(responses, bestMatch) {
        const reasoning = [];
        
        // Add reasoning based on the classification
        switch (bestMatch.category) {
            case 'must':
                reasoning.push('Clasificado como MUST porque es crítico para el funcionamiento del sistema');
                break;
            case 'should':
                reasoning.push('Clasificado como SHOULD porque es importante pero tiene workarounds');
                break;
            case 'could':
                reasoning.push('Clasificado como COULD porque agrega valor pero no es crítico');
                break;
            case 'wont':
                reasoning.push('Clasificado como WON\'T porque está fuera del alcance actual');
                break;
        }
        
        // Add confidence reasoning
        if (bestMatch.confidence < 0.5) {
            reasoning.push('Clasificación con baja confianza - revisar criterios');
        }
        
        return reasoning;
    }
    
    generateMoSCoWRecommendations(bestMatch, categoryScores) {
        const recommendations = [];
        
        if (bestMatch.confidence < 0.6) {
            recommendations.push({
                type: 'review',
                priority: 'high',
                action: 'Revisar clasificación',
                details: 'La clasificación tiene baja confianza. Revisar criterios con stakeholders.'
            });
        }
        
        // Check for distribution balance (this would need multiple evaluations)
        const currentDistribution = this.getCurrentMoSCoWDistribution();
        if (currentDistribution.must > 70) {
            recommendations.push({
                type: 'balance',
                priority: 'medium',
                action: 'Revisar distribución',
                details: 'Demasiados requisitos clasificados como MUST. Considerar reclasificar algunos.'
            });
        }
        
        return recommendations;
    }
    
    getCurrentMoSCoWDistribution() {
        const evaluations = this.dataManager.getEvaluations()
            .filter(evaluation => evaluation.results?.moscowClassification);
        
        if (evaluations.length === 0) {
            return { must: 0, should: 0, could: 0, wont: 0 };
        }
        
        const distribution = { must: 0, should: 0, could: 0, wont: 0 };
        
        evaluations.forEach(evaluation => {
            const category = evaluation.results.moscowClassification.category;
            if (distribution.hasOwnProperty(category)) {
                distribution[category]++;
            }
        });
        
        // Convert to percentages
        const total = evaluations.length;
        Object.keys(distribution).forEach(key => {
            distribution[key] = (distribution[key] / total) * 100;
        });
        
        return distribution;
    }
    
    generateCompleteEvaluation(investResponses, moscowResponses, context, role) {
        console.log('🔄 Generando evaluación completa...');
        
        const investResult = this.calculateINVESTScore(investResponses, context, role);
        const moscowResult = this.classifyMoSCoW(moscowResponses, context);
        
        // Check for inconsistencies
        const inconsistencies = this.detectInconsistencies(investResult, moscowResult);
        
        const result = {
            invest: investResult,
            moscow: moscowResult,
            inconsistencies: inconsistencies,
            overallRecommendations: this.generateOverallRecommendations(investResult, moscowResult, inconsistencies),
            readinessScore: this.calculateReadinessScore(investResult, moscowResult),
            nextSteps: this.generateNextSteps(investResult, moscowResult, inconsistencies)
        };
        
        console.log('✅ Evaluación completa generada:', result);
        return result;
    }
    
    detectInconsistencies(investResult, moscowResult) {
        const inconsistencies = [];
        
        // High INVEST score but low priority classification
        if (investResult.percentage > 80 && moscowResult.classification === 'could') {
            inconsistencies.push({
                type: 'priority_mismatch',
                severity: 'medium',
                message: 'Alta calidad INVEST pero baja prioridad MoSCoW',
                suggestion: 'Revisar si la priorización es correcta o si la story necesita más contexto de negocio'
            });
        }
        
        // Low INVEST score but high priority
        if (investResult.percentage < 60 && moscowResult.classification === 'must') {
            inconsistencies.push({
                type: 'quality_mismatch',
                severity: 'high',
                message: 'Baja calidad INVEST pero alta prioridad MoSCoW',
                suggestion: 'Mejorar la calidad de la story antes de implementar, o reconsiderar la prioridad'
            });
        }
        
        // Low confidence in MoSCoW classification
        if (moscowResult.confidence < 0.5) {
            inconsistencies.push({
                type: 'classification_uncertainty',
                severity: 'medium',
                message: 'Clasificación MoSCoW con baja confianza',
                suggestion: 'Revisar criterios de clasificación con stakeholders para mayor claridad'
            });
        }
        
        return inconsistencies;
    }
    
    generateOverallRecommendations(investResult, moscowResult, inconsistencies) {
        const recommendations = [];
        
        // Add INVEST recommendations
        investResult.recommendations.forEach(rec => {
            recommendations.push({ ...rec, source: 'invest' });
        });
        
        // Add MoSCoW recommendations
        moscowResult.recommendations.forEach(rec => {
            recommendations.push({ ...rec, source: 'moscow' });
        });
        
        // Add inconsistency recommendations
        inconsistencies.forEach(inc => {
            recommendations.push({
                criterion: 'consistency',
                priority: inc.severity === 'high' ? 'high' : 'medium',
                action: inc.suggestion,
                details: inc.message,
                source: 'consistency'
            });
        });
        
        // Sort by priority
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        recommendations.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        
        return recommendations;
    }
    
    calculateReadinessScore(investResult, moscowResult) {
        // Combine INVEST score with MoSCoW confidence
        const investWeight = 0.7;
        const moscowWeight = 0.3;
        
        const investScore = investResult.percentage;
        const moscowScore = moscowResult.confidence * 100;
        
        return Math.round((investScore * investWeight + moscowScore * moscowWeight) * 100) / 100;
    }
    
    generateNextSteps(investResult, moscowResult, inconsistencies) {
        const nextSteps = [];
        
        if (investResult.status === 'ready' && moscowResult.confidence > 0.7 && inconsistencies.length === 0) {
            nextSteps.push('✅ Story lista para incluir en sprint planning');
            nextSteps.push('📋 Preparar casos de prueba detallados');
            nextSteps.push('👥 Asignar a desarrollador disponible');
        } else {
            if (investResult.status !== 'ready') {
                nextSteps.push('🔧 Refinar story según recomendaciones INVEST');
            }
            
            if (moscowResult.confidence < 0.7) {
                nextSteps.push('🎯 Clarificar priorización con stakeholders');
            }
            
            if (inconsistencies.length > 0) {
                nextSteps.push('⚖️ Resolver inconsistencias identificadas');
            }
            
            nextSteps.push('🔄 Re-evaluar después de aplicar mejoras');
        }
        
        return nextSteps;
    }
}