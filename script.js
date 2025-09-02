// Clave para localStorage
const STORAGE_KEY = 'torneo_equipos_estado';

// Estado de la aplicación
let teamsState = {};

// Elementos del DOM
let teamsGrid;
let availableCount;
let unavailableCount;
let resetBtn;
let exportBtn;

// Timer para actualizar cronómetros
let timerInterval;

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Aplicar configuración personalizada
    applyCustomConfig();
    
    // Obtener elementos del DOM
    teamsGrid = document.getElementById('teamsGrid');
    availableCount = document.getElementById('availableCount');
    unavailableCount = document.getElementById('unavailableCount');
    resetBtn = document.getElementById('resetBtn');
    exportBtn = document.getElementById('exportBtn');
    
    // Cargar estado guardado o crear estado inicial
    loadTeamsState();
    
    // Renderizar equipos
    renderTeams();
    
    // Actualizar contadores
    updateCounters();
    
    // Agregar event listeners
    resetBtn?.addEventListener('click', resetAllTeams);
    exportBtn?.addEventListener('click', exportState);
    
    // Agregar listener para guardar estado antes de cerrar/recargar
    window.addEventListener('beforeunload', function() {
        saveTeamsState();
        if (timerInterval) {
            clearInterval(timerInterval);
        }
    });
    
    // Agregar listener para cambios de visibilidad (cuando se bloquea el móvil)
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            saveTeamsState();
        }
    });
    
    // Iniciar timer para actualizar cronómetros
    startTimer();
}

function applyCustomConfig() {
    // Aplicar título y subtítulo personalizados
    const titleElement = document.getElementById('appTitle');
    const subtitleElement = document.getElementById('appSubtitle');
    
    if (titleElement && CONFIG.APP_TITLE) {
        titleElement.textContent = CONFIG.APP_TITLE;
    }
    
    if (subtitleElement && CONFIG.APP_SUBTITLE) {
        subtitleElement.textContent = CONFIG.APP_SUBTITLE;
    }
    
    // Aplicar colores personalizados si están definidos
    if (CONFIG.COLORS) {
        const style = document.createElement('style');
        style.textContent = `
            .team-card.available::before { background: ${CONFIG.COLORS.available} !important; }
            .team-card.available { border-color: ${CONFIG.COLORS.available} !important; }
            .team-card.unavailable { border-color: ${CONFIG.COLORS.unavailable} !important; }
            body { background: linear-gradient(135deg, ${CONFIG.COLORS.primary} 0%, ${CONFIG.COLORS.secondary} 100%) !important; }
        `;
        document.head.appendChild(style);
    }
}

function startTimer() {
    // Actualizar cronómetros cada segundo
    timerInterval = setInterval(updateTimers, 1000);
}

function updateTimers() {
    /** @type {NodeListOf<HTMLElement>} */
    const timerElements = document.querySelectorAll('.team-timer');
    timerElements.forEach(timerElement => {
        const teamName = timerElement.dataset.team;
        const lastUpdated = teamsState[teamName]?.lastUpdated || Date.now();
        timerElement.textContent = formatTimeElapsed(lastUpdated);
    });
}

function formatTimeElapsed(timestamp) {
    const now = Date.now();
    const elapsed = now - timestamp;
    
    const seconds = Math.floor(elapsed / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) {
        return `${days}d ${hours % 24}h ${minutes % 60}m`;
    } else if (hours > 0) {
        return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
    } else if (minutes > 0) {
        return `${minutes}m ${seconds % 60}s`;
    } else {
        return `${seconds}s`;
    }
}

function loadTeamsState() {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
        try {
            teamsState = JSON.parse(savedState);
        } catch (e) {
            console.error('Error al cargar estado guardado:', e);
            teamsState = {};
        }
    }
    
    // Inicializar equipos que no estén en el estado guardado
    CONFIG.TEAMS.forEach(team => {
        if (!(team in teamsState)) {
            teamsState[team] = { available: true, lastUpdated: Date.now() };
        }
    });
}

function saveTeamsState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(teamsState));
    } catch (e) {
        console.error('Error al guardar estado:', e);
    }
}

function renderTeams() {
    teamsGrid.innerHTML = '';
    
    // Ordenar equipos: disponibles arriba, no disponibles abajo
    const sortedTeams = CONFIG.TEAMS.sort((a, b) => {
        const aAvailable = teamsState[a]?.available !== false;
        const bAvailable = teamsState[b]?.available !== false;
        
        if (aAvailable === bAvailable) {
            // Si ambos tienen el mismo estado, ordenar por nombre
            return a.localeCompare(b);
        }
        // Disponibles primero (true), no disponibles después (false)
        return bAvailable ? 1 : -1;
    });
    
    sortedTeams.forEach(team => {
        const teamCard = createTeamCard(team);
        teamsGrid.appendChild(teamCard);
    });
}

function createTeamCard(teamName) {
    const card = document.createElement('div');
    const isAvailable = teamsState[teamName]?.available !== false;
    const lastUpdated = teamsState[teamName]?.lastUpdated || Date.now();
    
    card.className = `team-card ${isAvailable ? 'available' : 'unavailable'}`;
    card.innerHTML = `
        <div class="team-info">
            <div class="team-name">${teamName}</div>
            <div class="team-status-row">
                <div class="team-status ${isAvailable ? 'available' : 'unavailable'}">
                    ${isAvailable ? '✅ Disponible' : '❌ No Disponible'}
                </div>
                <div class="team-timer" data-team="${teamName}">
                    ${formatTimeElapsed(lastUpdated)}
                </div>
            </div>
        </div>
    `;
    
    // Agregar event listener para cambiar estado
    card.addEventListener('click', () => toggleTeamStatus(teamName));
    
    return card;
}

function toggleTeamStatus(teamName) {
    // Cambiar estado del equipo
    if (!teamsState[teamName]) {
        teamsState[teamName] = { available: true, lastUpdated: Date.now() };
    }
    
    teamsState[teamName].available = !teamsState[teamName].available;
    teamsState[teamName].lastUpdated = Date.now();
    
    // Guardar estado
    saveTeamsState();
    
    // Re-renderizar equipos
    renderTeams();
    
    // Actualizar contadores
    updateCounters();
    
    // Agregar feedback visual
    showToggleFeedback(teamName, teamsState[teamName].available);
}

function showToggleFeedback(teamName, isAvailable) {
    // Crear notificación temporal
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${isAvailable ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    notification.textContent = `${teamName} ${isAvailable ? 'disponible' : 'no disponible'}`;
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover después del tiempo configurado
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, CONFIG.NOTIFICATIONS?.duration || 3000);
}

function updateCounters() {
    let available = 0;
    let unavailable = 0;
    
    Object.values(teamsState).forEach(team => {
        if (team.available) {
            available++;
        } else {
            unavailable++;
        }
    });
    
    availableCount.textContent = available;
    unavailableCount.textContent = unavailable;
}

function resetAllTeams() {
    // Confirmar antes de resetear
    if (confirm('¿Estás seguro de que quieres marcar todos los equipos como disponibles?')) {
        CONFIG.TEAMS.forEach(team => {
            teamsState[team] = { available: true, lastUpdated: Date.now() };
        });
        
        saveTeamsState();
        renderTeams();
        updateCounters();
        
        // Mostrar feedback
        showResetFeedback();
    }
}

function showResetFeedback() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #4CAF50;
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.3);
        z-index: 1000;
        font-weight: 600;
        font-size: 1.1rem;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    notification.textContent = '✅ Todos los equipos marcados como disponibles';
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 100);
    
    // Remover después de 2 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 2000);
}

function exportState() {
    const exportData = {
        timestamp: new Date().toISOString(),
        teams: teamsState,
        summary: {
            available: Object.values(teamsState).filter(t => t.available).length,
            unavailable: Object.values(teamsState).filter(t => !t.available).length
        },
        timeInfo: {
            currentTime: Date.now(),
            timeFormat: 'milliseconds since epoch'
        }
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `torneo_equipos_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    // Mostrar feedback
    showExportFeedback();
}

function showExportFeedback() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #2196F3;
        color: white;
        padding: 12px 20px;
        border-radius: 25px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: 500;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    notification.textContent = '📤 Estado exportado correctamente';
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 100);
    
    // Remover después de 3 segundos
    guardarEstado();
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Función para guardar estado automáticamente
function guardarEstado() {
    saveTeamsState();
}

// Guardar estado automáticamente según la configuración
setInterval(guardarEstado, CONFIG.AUTO_SAVE_INTERVAL || 30000);

// Agregar soporte para gestos táctiles en móviles
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe hacia arriba - podría usarse para futuras funcionalidades
            console.log('Swipe hacia arriba detectado');
        } else {
            // Swipe hacia abajo - podría usarse para futuras funcionalidades
            console.log('Swipe hacia abajo detectado');
        }
    }
} 