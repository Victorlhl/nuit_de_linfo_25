/* =========================================
   SCRIPT.JS - Logique du Jeu
   ========================================= */

// --- DATA DES MISSIONS ---
const missions = {
    'context': {
        title: 'STAGE 1: L\'INVASION',
        bg: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 10h2v2h-2zm4 0h2v2h-2zm4 0h2v2h-2zm4 0h2v2h-2zm-10 2h10v2h-10zm-2 2h2v2h-2zm2 0h2v2h-2zm6 0h2v2h-2zm-2 2h2v2h-2zm2 0h2v2h-2zm-8 2h2v2h-2zm12 0h2v2h-2z' fill='%2300ff41' fill-opacity='0.2'/%3E%3C/svg%3E"), linear-gradient(to bottom, #000, #0a1a0a)`,
        text: `<h3>LE CONSTAT : GOLIATH FRAPPE</h3><p>En octobre 2025, le support de <strong>Windows 10</strong> s'arrête.</p><p>Les établissements scolaires se retrouvent confrontés à un empire numérique puissant :</p><ul><li>⚠️ <strong>Obsolescence programmée</strong></li><li>💰 <strong>Coûts colossaux</strong></li><li>🔒 <strong>Écosystèmes fermés</strong></li></ul><p></p>`,
    },
    'actors': {
        title: 'STAGE 2: LA GUILDE',
        bg: `repeating-linear-gradient(0deg, transparent, transparent 19px, #003366 20px), repeating-linear-gradient(90deg, transparent, transparent 19px, #003366 20px), #000`,
        text: `<h3>LES ACTEURS DU PROJET NIRD</h3><p>Pour un Numérique Inclusif, Responsable et Durable :</p><ul><li>👨‍🏫 <strong>Collectif enseignant NIRD</strong></li><li>🏫 <strong>Lycée Carnot</strong> (Bruay-la-Buissière)</li><li>🌱 <strong>Élèves & Éco-délégués</strong></li><li>🔧 <strong>Techniciens & Admins</strong></li><li>🤝 <strong>La Forge</strong></li></ul>`,
    },
    'actions': {
        title: 'STAGE 3: CONSTRUCTION',
        bg: `linear-gradient(135deg, #000 25%, transparent 25%) -50px 0, linear-gradient(225deg, #000 25%, transparent 25%) -50px 0, linear-gradient(315deg, #000 25%, transparent 25%), linear-gradient(45deg, #000 25%, transparent 25%), radial-gradient(circle, #330033 0%, #000 100%)`,
        bgSize: '100px 100px, 100px 100px, 100px 100px, 100px 100px, cover',
        text: `<h3>SES ACTIVITÉS PRINCIPALES</h3><p>Comment résister ? Par l'action concrète :</p><ul><li>🐧 <strong>Opération LINUX :</strong> Lutter contre l'obsolescence.</li><li>♻️ <strong>Réemploi :</strong> Reconditionner le matériel.</li><li>🛠️ <strong>La Forge :</strong> Mutualiser les outils libres.</li><li>🧠 <strong>Sensibilisation :</strong> Écocitoyenneté.</li><li>En parlant d'outil, saviez vous que konamie mettais un code secret sur tout leur jeux dans leur menu principale ?</li></ul>`,
    },
    'resources': {
        title: 'STAGE 4: ARCHIVES',
        bg: `repeating-linear-gradient(90deg, #111 0, #111 10px, #220000 10px, #220000 20px), linear-gradient(to bottom, #200, #000)`,
        text: `<h3>DONNÉES & RESSOURCES CLÉS</h3><p>Preuves de l'urgence à agir :</p><ul style="font-size: 0.9rem;"><li>📺 <a href="#">Windows 11 : l'alternative des logiciels libres</a> (France 3)</li><li>📻 <a href="#">Mises à jour Windows : Obsolescence ?</a> (France Inter)</li><li>📺 <a href="#">Logiciel obsolète : l'État obligé de jeter ?</a> (France Info)</li></ul>`,

    }
};

// --- AUDIO ---
function playBeep() {
    try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if(AC) {
            const ctx = new AC();
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = 'square'; o.frequency.value = 200 + Math.random()*200;
            g.gain.value = 0.1; o.connect(g); g.connect(ctx.destination);
            o.start(); setTimeout(() => o.stop(), 100);
        }
    } catch(e){}
}

// --- LOGIQUE PAR PAGE ---

// 1. STAGE (MISSIONS)
function loadMission() {
    const params = new URLSearchParams(window.location.search);
    const missionKey = params.get('mission');

    if (missionKey && missions[missionKey]) {
        const data = missions[missionKey];
        const screen = document.getElementById('screen-stage');

        // Background
        screen.style.background = data.bg;
        if(data.bgSize) screen.style.backgroundSize = data.bgSize;

        // Content
        document.getElementById('stage-title-display').innerText = data.title;
        document.getElementById('stage-text').innerHTML = data.text;
''
        const btn = document.getElementById('primary-action-btn');
        btn.innerText = data.action;
        btn.onclick = () => { playBeep(); alert("Action simulée: " + data.action); };

        // Anim barre de vie
        const health = document.getElementById('health-fill');
        health.style.width = '10%';
        setTimeout(() => { health.style.width = '100%'; }, 200);
    }
}

// 2. KONAMI CODE (MENU)
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

function checkKonami(e) {
    const key = e.key.toLowerCase();
    const codeKey = (key === 'b' || key === 'a') ? key : e.code;

    // Simplification pour correspondre aux event.code des flèches
    let input = e.code;
    if(key === 'b') input = 'b';
    if(key === 'a') input = 'a';

    if (input === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            playBeep();
            window.location.href = 'secret.html';
        }
    } else {
        konamiIndex = 0;
    }
}