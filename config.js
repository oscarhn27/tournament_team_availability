// Configuración personalizable para la aplicación de torneo
// Modifica estos valores según tus necesidades

const CONFIG = {
    // Nombres de los equipos - Personaliza aquí
    TEAMS: [
        'Equipo A',
        'Equipo B', 
        'Equipo C',
        'Equipo D',
        'Equipo E',
        'Equipo F',
        'Equipo G',
        'Equipo H'
    ],
    
    // Título de la aplicación
    APP_TITLE: '🏆 Torneo de Equipos',
    
    // Subtítulo
    APP_SUBTITLE: 'Gestiona la disponibilidad de los equipos',
    
    // Colores personalizables
    COLORS: {
        available: '#4CAF50',      // Verde para disponible
        unavailable: '#f44336',    // Rojo para no disponible
        primary: '#667eea',        // Color principal del gradiente
        secondary: '#764ba2'       // Color secundario del gradiente
    },
    
    // Configuración de guardado
    AUTO_SAVE_INTERVAL: 30000,    // Guardar cada 30 segundos (en milisegundos)
    
    // Configuración de notificaciones
    NOTIFICATIONS: {
        duration: 3000,            // Duración en milisegundos
        position: 'top-right'      // Posición: 'top-right', 'top-left', 'bottom-right', 'bottom-left'
    }
};
