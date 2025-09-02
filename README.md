# 🏆 Gestor de Torneo de Equipos

Una aplicación web moderna y responsive para gestionar la disponibilidad de equipos durante un torneo.

## ✨ Características

- **N equipos predefinidos**
- **Estado visual claro**: Verde para disponible, Rojo para no disponible
- **Diseño responsive** optimizado para móviles
- **Persistencia de datos** usando localStorage
- **Guardado automático** cada 30 segundos y al cambiar de pestaña
- **Interfaz intuitiva** con toques/click para cambiar estados
- **Contadores en tiempo real** de equipos disponibles/no disponibles
- **Cronómetros** que muestran cuánto tiempo llevan los equipos en su estado actual
- **Ordenamiento automático**: Equipos disponibles arriba, no disponibles abajo
- **Funciones de utilidad**: Reiniciar todo y exportar estado

## 🚀 Cómo usar

1. **Abrir la aplicación** en tu navegador (móvil o desktop)
2. **Ver equipos disponibles** (todos aparecen en verde inicialmente)
3. **Tocar/hacer click** en cualquier equipo para cambiar su estado
4. **Ver contadores** actualizados en tiempo real
5. **Observar cronómetros** que muestran el tiempo en cada estado
6. **Ver ordenamiento automático** (disponibles arriba, no disponibles abajo)
7. **Usar botones** para reiniciar o exportar el estado

## 📱 Optimizado para móviles

- Diseño que ocupa toda la pantalla
- **Layout horizontal** en móviles: estado y cronómetro en la misma fila
- **Más equipos visibles** en pantalla móvil
- Botones grandes y fáciles de tocar
- Gestos táctiles soportados
- Guardado automático al bloquear la pantalla
- Interfaz adaptativa para diferentes tamaños de pantalla

## 💾 Persistencia de datos

La aplicación guarda automáticamente:
- Al cambiar el estado de un equipo
- Cada 30 segundos como respaldo
- Al cambiar de pestaña o minimizar
- Al cerrar/recargar la página

## 🎨 Personalización

Para personalizar la aplicación, edita el archivo `config.js`:

```javascript
const CONFIG = {
    // Nombres de los equipos
    TEAMS: [
        'Tu Equipo 1',
        'Tu Equipo 2',
        // ... más equipos
    ],
    
    // Título y subtítulo personalizados
    APP_TITLE: '🏆 Tu Torneo Personalizado',
    APP_SUBTITLE: 'Descripción personalizada',
    
    // Colores personalizables
    COLORS: {
        available: '#4CAF50',      // Verde para disponible
        unavailable: '#f44336',    // Rojo para no disponible
        primary: '#667eea',        // Color principal del gradiente
        secondary: '#764ba2'       // Color secundario del gradiente
    }
};
```

## 📁 Archivos

- `index.html` - Estructura HTML principal
- `styles.css` - Estilos CSS responsive y modernos
- `script.js` - Lógica JavaScript completa
- `config.js` - Archivo de configuración personalizable
- `manifest.json` - Configuración PWA para instalación en móviles
- `README.md` - Este archivo de documentación

## 🌐 Compatibilidad

- Chrome, Firefox, Safari, Edge
- Dispositivos móviles (iOS, Android)
- Navegadores modernos con soporte para ES6+

## 🔧 Instalación

### Uso básico
1. Descarga todos los archivos en una carpeta
2. Abre `index.html` en tu navegador
3. ¡Listo para usar!

### Instalación como PWA (móviles)
1. Abre la aplicación en Chrome/Safari en tu móvil
2. Toca el botón "Instalar" o "Añadir a pantalla de inicio"
3. La aplicación se instalará como una app nativa
4. Accede desde tu pantalla de inicio sin abrir el navegador

## 📊 Exportar datos

Usa el botón "Exportar Estado" para descargar un archivo JSON con:
- Estado actual de todos los equipos
- Timestamp de la exportación
- Resumen de equipos disponibles/no disponibles

---

Desarrollado para gestión eficiente de torneos deportivos 🎯 