// ==========================================
// 1. HORLOGE ET CALENDRIER EN TEMPS RÉEL
// ==========================================
function updateDateTime() {
    const now = new Date();
    
    // Format Date : JJ/MM/AAAA
    const dateOptions = { day: '2-digit', month: '2-digit', year: 'numeric' };
    document.getElementById('widget-date').textContent = now.toLocaleDateString('fr-FR', dateOptions);
    
    // Format Heure : HH:MM:SS
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    document.getElementById('widget-time').textContent = now.toLocaleTimeString('fr-FR', timeOptions);
}

// Lancement automatique et mise à jour chaque seconde
setInterval(updateDateTime, 1000);
updateDateTime();


// ==========================================
// 2. GESTION DU MENU LATÉRAL (RESPONSIVE)
// ==========================================
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const btnOpenSidebar = document.getElementById('btn-open-sidebar');
const btnCloseSidebar = document.getElementById('btn-close-sidebar');

// Fonction pour ouvrir le menu
function openMenu() {
    sidebar.classList.remove('-translate-x-full');
    sidebarOverlay.classList.remove('hidden');
}

// Fonction pour fermer le menu
function closeMenu() {
    sidebar.classList.add('-translate-x-full');
    sidebarOverlay.classList.add('hidden');
}

// Écouteurs d'événements pour le menu
btnOpenSidebar.addEventListener('click', openMenu);
btnCloseSidebar.addEventListener('click', closeMenu);
sidebarOverlay.addEventListener('click', closeMenu);


// ==========================================
// 3. ALERTE SONORE (SIGNALS TELEGRAM)
// ==========================================
document.getElementById('btn-test-sound').addEventListener('click', () => {
    // Initialisation de l'API audio du navigateur
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Premier bip (Aigu)
    const oscillator1 = audioCtx.createOscillator();
    const gainNode1 = audioCtx.createGain();
    oscillator1.type = 'sine';
    oscillator1.frequency.setValueAtTime(880, audioCtx.currentTime); // Note La (A5)
    gainNode1.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode1.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
    
    oscillator1.connect(gainNode1);
    gainNode1.connect(audioCtx.destination);
    oscillator1.start();
    oscillator1.stop(audioCtx.currentTime + 0.15);
    
    // Deuxième bip rapide (Effet double notification)
    setTimeout(() => {
        const oscillator2 = audioCtx.createOscillator();
        const gainNode2 = audioCtx.createGain();
        oscillator2.type = 'sine';
        oscillator2.frequency.setValueAtTime(1200, audioCtx.currentTime); 
        gainNode2.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode2.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        
        oscillator2.connect(gainNode2);
        gainNode2.connect(audioCtx.destination);
        oscillator2.start();
        oscillator2.stop(audioCtx.currentTime + 0.2);
    }, 80);
});
