#!/bin/bash

echo "========================================"
echo " Sistema de Evaluación INVEST + MoSCoW"
echo "========================================"
echo ""
echo "Iniciando servidor HTTP local..."
echo ""

# Función para verificar si un comando existe
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Intentar Python 3 primero
if command_exists python3; then
    echo "✅ Python 3 encontrado"
    echo "🚀 Iniciando servidor en puerto 8000..."
    echo ""
    echo "📱 Abre tu navegador en: http://localhost:8000"
    echo "⏹️  Presiona Ctrl+C para detener el servidor"
    echo ""
    python3 -m http.server 8000
elif command_exists python; then
    echo "✅ Python encontrado"
    echo "🚀 Iniciando servidor en puerto 8000..."
    echo ""
    echo "📱 Abre tu navegador en: http://localhost:8000"
    echo "⏹️  Presiona Ctrl+C para detener el servidor"
    echo ""
    python -m http.server 8000
elif command_exists node; then
    echo "✅ Node.js encontrado"
    echo "🚀 Iniciando servidor con http-server..."
    echo ""
    echo "📱 Abre tu navegador en: http://localhost:8080"
    echo "⏹️  Presiona Ctrl+C para detener el servidor"
    echo ""
    npx http-server
elif command_exists php; then
    echo "✅ PHP encontrado"
    echo "🚀 Iniciando servidor en puerto 8000..."
    echo ""
    echo "📱 Abre tu navegador en: http://localhost:8000"
    echo "⏹️  Presiona Ctrl+C para detener el servidor"
    echo ""
    php -S localhost:8000
else
    echo "❌ ERROR: No se encontró ningún servidor HTTP disponible"
    echo ""
    echo "Por favor instala uno de los siguientes:"
    echo "• Python 3: https://python.org"
    echo "• Node.js: https://nodejs.org"
    echo "• PHP: https://php.net"
    echo ""
    echo "Alternativamente, puedes abrir 'simple-test.html' para ver los estilos."
    exit 1
fi

echo ""
echo "🛑 Servidor detenido."