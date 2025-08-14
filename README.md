# Sistema de Evaluación INVEST + MoSCoW

## Descripción
Sistema web interactivo para evaluar user stories usando criterios INVEST y clasificar requisitos con el framework MoSCoW.

## Características
- ✅ 100% client-side (no requiere backend)
- ✅ Evaluación INVEST con scoring automático
- ✅ Clasificación MoSCoW con recomendaciones
- ✅ Persistencia local de datos
- ✅ Interfaz responsive con Bootstrap 5.3
- ✅ Sistema de ayuda contextual

## Instalación y Uso

### Opción 1: Servidor Local Simple
### Opción 1: Scripts Automáticos (Recomendado)
```bash
# Windows
start-server.bat

# Linux/Mac (hacer ejecutable primero: chmod +x start-server.sh)
./start-server.sh
```

### Opción 2: Servidor Manual
```bash
# Con Python 3 (recomendado)
python -m http.server 8000

# Con Node.js
npx http-server

# Con PHP
php -S localhost:8000
```

### Opción 3: Live Server (VS Code)
1. Instala la extensión "Live Server" en VS Code
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"

### Opción 4: Solo Vista Previa
Si no puedes usar un servidor HTTP, abre `simple-test.html` directamente para ver los estilos.

### Opción 5: Servidor Web
Sube todos los archivos a cualquier servidor web (Apache, Nginx, etc.)

## Estructura del Proyecto
```
sistema-evaluacion-web/
├── index.html              # Página principal
├── test.html              # Página de pruebas
├── css/
│   ├── app.css            # Estilos principales
│   └── components.css     # Estilos de componentes
├── js/
│   ├── app.js            # Controlador principal
│   ├── data-manager.js   # Gestión de datos
│   ├── router.js         # Navegación
│   ├── ui-manager.js     # Interfaz de usuario
│   ├── evaluation-engine.js # Lógica de evaluación
│   └── utils.js          # Utilidades
└── data/
    ├── invest-criteria.json
    ├── moscow-categories.json
    ├── roles.json
    ├── contexts.json
    ├── questions.json
    ├── help-content.json
    ├── summary-templates.json
    └── ui-config.json
```

## Pruebas

### Test Automático
1. **`test.html`** - Test completo con Chart.js
2. **`test-no-charts.html`** - Test sin Chart.js (más compatible)
3. **`simple-test.html`** - Solo vista previa de estilos
4. Verifica que todos los módulos se carguen correctamente
3. Revisa que no haya errores en la consola

### Test Manual
1. Abre `index.html` en tu navegador
2. Navega entre las diferentes secciones
3. Prueba crear una evaluación INVEST
4. Verifica que los datos se guarden localmente

## Navegación
- **Dashboard** (`#/`) - Página principal con resumen
- **Evaluación INVEST** (`#/invest`) - Evaluar user stories
- **Priorización MoSCoW** (`#/moscow`) - Clasificar requisitos
- **Evaluación Completa** (`#/complete`) - Proceso integrado
- **Reportes** (`#/reports`) - Métricas y visualizaciones

## Tecnologías Utilizadas
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos
- **JavaScript ES6+** - Lógica de aplicación
- **Bootstrap 5.3** - Framework CSS
- **Chart.js 4.x** - Visualizaciones
- **LocalStorage** - Persistencia de datos

## Compatibilidad
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## Solución de Problemas

### ❌ Error: "Cannot use import statement outside a module"
**Causa:** Estás abriendo `index.html` directamente desde el sistema de archivos.

**Solución:** Debes usar un servidor HTTP local:

```bash
# Opción 1: Python 3 (más común)
python -m http.server 8000
# Luego abre: http://localhost:8000

# Opción 2: Node.js
npx http-server
# Luego abre: http://localhost:8080

# Opción 3: PHP
php -S localhost:8000
# Luego abre: http://localhost:8000
```

**Alternativa:** Usa `simple-test.html` para ver solo los estilos sin funcionalidad.

### ❌ Error: "Failed to fetch"
- Verifica que todos los archivos JSON estén en la carpeta `data/`
- Comprueba que el servidor web esté funcionando
- Asegúrate de acceder vía HTTP (no file://)

### ❌ Error: Chart.js "Cannot use import statement outside a module"
**Causa:** Conflicto entre Chart.js v4.x y módulos ES6.

**Solución:** El sistema usa Chart.js v3.9.1 para compatibilidad. Si persiste:
- Usa `test-no-charts.html` para probar sin gráficos
- Los gráficos son opcionales, el sistema funciona sin ellos

### ❌ Los datos no se guardan
- Verifica que localStorage esté habilitado en tu navegador
- Comprueba que no estés en modo incógnito
- Algunos navegadores bloquean localStorage en file://

### ✅ Archivos de Prueba
- **`test.html`** - Test completo con servidor HTTP
- **`simple-test.html`** - Vista previa de estilos sin servidor

## Desarrollo

### Agregar Nuevos Criterios INVEST
Edita `data/invest-criteria.json`:
```json
{
  "id": "nuevo-criterio",
  "name": "Nuevo Criterio",
  "description": "Descripción del criterio",
  "maxScore": 3
}
```

### Agregar Nuevos Roles
Edita `data/roles.json`:
```json
{
  "id": "nuevo-rol",
  "name": "Nuevo Rol",
  "description": "Descripción del rol",
  "color": "#hexcolor"
}
```

### Personalizar Ayuda
Edita `data/help-content.json` para agregar ejemplos específicos y guías contextuales.

## Estado del Proyecto
**Fase 1 Completada** ✅
- [x] Estructura base del proyecto
- [x] Sistema de navegación
- [x] Gestión de datos con localStorage
- [x] Lógica de evaluación INVEST
- [x] Clasificación MoSCoW
- [x] Sistema de recomendaciones

**Próximas Fases:**
- [ ] Formularios interactivos completos
- [ ] Sistema de ayuda contextual
- [ ] Reportes con visualizaciones
- [ ] Evaluación completa integrada

## Licencia
MIT License - Ver archivo LICENSE para más detalles.

## Contribuciones
Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request