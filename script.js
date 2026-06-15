// ====================================================================================
// --- BASE DE DONNÉES CARDINALE STRICATE (140 Nombres Répartis sur 7 Paliers Fins) ---
// ====================================================================================
const cardinalData = [
    // NIVEAU 1 : Les Unités Absolues & Premiers Nombres (0 à 19) (20 entrées)
    { en: "Zero", fr: "Zéro", emoji: "0️⃣", level: 1 },
    { en: "One", fr: "Un", emoji: "1️⃣", level: 1 },
    { en: "Two", fr: "Deux", emoji: "2️⃣", level: 1 },
    { en: "Three", fr: "Trois", emoji: "3️⃣", level: 1 },
    { en: "Four", fr: "Quatre", emoji: "4️⃣", level: 1 },
    { en: "Five", fr: "Cinq", emoji: "5️⃣", level: 1 },
    { en: "Six", fr: "Six", emoji: "6️⃣", level: 1 },
    { en: "Seven", fr: "Sept", emoji: "7️⃣", level: 1 },
    { en: "Eight", fr: "Huit", emoji: "8️⃣", level: 1 },
    { en: "Nine", fr: "Neuf", emoji: "9️⃣", level: 1 },
    { en: "Ten", fr: "Dix", emoji: "🔟", level: 1 },
    { en: "Eleven", fr: "Onze", emoji: "🔢", level: 1 },
    { en: "Twelve", fr: "Douze", emoji: "🔢", level: 1 },
    { en: "Thirteen", fr: "Treize", emoji: "🔢", level: 1 },
    { en: "Fourteen", fr: "Quatorze", emoji: "🔢", level: 1 },
    { en: "Fifteen", fr: "Quinze", emoji: "🔢", level: 1 },
    { en: "Sixteen", fr: "Seize", emoji: "🔢", level: 1 },
    { en: "Seventeen", fr: "Dix-sept", emoji: "🔢", level: 1 },
    { en: "Eighteen", fr: "Dix-huit", emoji: "🔢", level: 1 },
    { en: "Nineteen", fr: "Dix-neuf", emoji: "🔢", level: 1 },

    // NIVEAU 2 : Escalade dans les Vingtaines & Trentaines (20 à 39) (20 entrées)
    { en: "Twenty", fr: "Vingt", emoji: "🔢", level: 2 },
    { en: "Twenty-one", fr: "Vingt-et-un", emoji: "🔢", level: 2 },
    { en: "Twenty-two", fr: "Vingt-deux", emoji: "🔢", level: 2 },
    { en: "Twenty-three", fr: "Vingt-trois", emoji: "🔢", level: 2 },
    { en: "Twenty-four", fr: "Vingt-quatre", emoji: "🔢", level: 2 },
    { en: "Twenty-five", fr: "Vingt-cinq", emoji: "🔢", level: 2 },
    { en: "Twenty-six", fr: "Vingt-six", emoji: "🔢", level: 2 },
    { en: "Twenty-seven", fr: "Vingt-sept", emoji: "🔢", level: 2 },
    { en: "Twenty-eight", fr: "Vingt-huit", emoji: "🔢", level: 2 },
    { en: "Twenty-nine", fr: "Vingt-neuf", emoji: "🔢", level: 2 },
    { en: "Thirty", fr: "Trente", emoji: "🔢", level: 2 },
    { en: "Thirty-one", fr: "Trente-et-un", emoji: "🔢", level: 2 },
    { en: "Thirty-two", fr: "Trente-deux", emoji: "🔢", level: 2 },
    { en: "Thirty-three", fr: "Trente-trois", emoji: "🔢", level: 2 },
    { en: "Thirty-four", fr: "Trente-quatre", emoji: "🔢", level: 2 },
    { en: "Thirty-five", fr: "Trente-cinq", emoji: "🔢", level: 2 },
    { en: "Thirty-six", fr: "Trente-six", emoji: "🔢", level: 2 },
    { en: "Thirty-seven", fr: "Trente-sept", emoji: "🔢", level: 2 },
    { en: "Thirty-eight", fr: "Trente-huit", emoji: "🔢", level: 2 },
    { en: "Thirty-nine", fr: "Trente-neuf", emoji: "🔢", level: 2 },

    // NIVEAU 3 : Quarantaines & Cinquantaines en Chaîne (40 à 59) (20 entrées)
    { en: "Forty", fr: "Quarante", emoji: "🔢", level: 3 },
    { en: "Forty-one", fr: "Quarante-et-un", emoji: "🔢", level: 3 },
    { en: "Forty-two", fr: "Quarante-deux", emoji: "🔢", level: 3 },
    { en: "Forty-three", fr: "Quarante-trois", emoji: "🔢", level: 3 },
    { en: "Forty-four", fr: "Quarante-quatre", emoji: "🔢", level: 3 },
    { en: "Forty-five", fr: "Quarante-cinq", emoji: "🔢", level: 3 },
    { en: "Forty-six", fr: "Quarante-six", emoji: "🔢", level: 3 },
    { en: "Forty-seven", fr: "Quarante-sept", emoji: "🔢", level: 3 },
    { en: "Forty-eight", fr: "Quarante-huit", emoji: "🔢", level: 3 },
    { en: "Forty-nine", fr: "Quarante-neuf", emoji: "🔢", level: 3 },
    { en: "Fifty", fr: "Cinquante", emoji: "🔢", level: 3 },
    { en: "Fifty-one", fr: "Cinquante-et-un", emoji: "🔢", level: 3 },
    { en: "Fifty-two", fr: "Cinquante-deux", emoji: "🔢", level: 3 },
    { en: "Fifty-three", fr: "Cinquante-trois", emoji: "🔢", level: 3 },
    { en: "Fifty-four", fr: "Cinquante-quatre", emoji: "🔢", level: 3 },
    { en: "Fifty-five", fr: "Cinquante-cinq", emoji: "🔢", level: 3 },
    { en: "Fifty-six", fr: "Cinquante-six", emoji: "🔢", level: 3 },
    { en: "Fifty-seven", fr: "Cinquante-sept", emoji: "🔢", level: 3 },
    { en: "Fifty-eight", fr: "Cinquante-huit", emoji: "🔢", level: 3 },
    { en: "Fifty-nine", fr: "Cinquante-neuf", emoji: "🔢", level: 3 },

    // NIVEAU 4 : Strate des Soixantaines & Septantaines (60 à 79) (20 entrées)
    { en: "Sixty", fr: "Soixante", emoji: "🔢", level: 4 },
    { en: "Sixty-one", fr: "Soixante-et-un", emoji: "🔢", level: 4 },
    { en: "Sixty-two", fr: "Soixante-deux", emoji: "🔢", level: 4 },
    { en: "Sixty-three", fr: "Soixante-trois", emoji: "🔢", level: 4 },
    { en: "Sixty-four", fr: "Soixante-quatre", emoji: "🔢", level: 4 },
    { en: "Sixty-five", fr: "Soixante-cinq", emoji: "🔢", level: 4 },
    { en: "Sixty-six", fr: "Soixante-six", emoji: "🔢", level: 4 },
    { en: "Sixty-seven", fr: "Soixante-sept", emoji: "🔢", level: 4 },
    { en: "Sixty-eight", fr: "Soixante-huit", emoji: "🔢", level: 4 },
    { en: "Sixty-nine", fr: "Soixante-neuf", emoji: "🔢", level: 4 },
    { en: "Seventy", fr: "Soixante-dix / Septante", emoji: "🔢", level: 4 },
    { en: "Seventy-one", fr: "Soixante-onze", emoji: "🔢", level: 4 },
    { en: "Seventy-two", fr: "Soixante-douze", emoji: "🔢", level: 4 },
    { en: "Seventy-three", fr: "Soixante-treize", emoji: "🔢", level: 4 },
    { en: "Seventy-four", fr: "Soixante-quatorze", emoji: "🔢", level: 4 },
    { en: "Seventy-five", fr: "Soixante-quinze", emoji: "🔢", level: 4 },
    { en: "Seventy-six", fr: "Soixante-seize", emoji: "🔢", level: 4 },
    { en: "Seventy-seven", fr: "Soixante-dix-sept", emoji: "🔢", level: 4 },
    { en: "Seventy-eight", fr: "Soixante-dix-huit", emoji: "🔢", level: 4 },
    { en: "Seventy-nine", fr: "Soixante-dix-neuf", emoji: "🔢", level: 4 },

    // NIVEAU 5 : Plafond des Octantes & Nonantes (80 à 99) (20 entrées)
    { en: "Eighty", fr: "Quatre-vingts", emoji: "🔢", level: 5 },
    { en: "Eighty-one", fr: "Quatre-vingt-un", emoji: "🔢", level: 5 },
    { en: "Eighty-two", fr: "Quatre-vingt-deux", emoji: "🔢", level: 5 },
    { en: "Eighty-three", fr: "Quatre-vingt-trois", emoji: "🔢", level: 5 },
    { en: "Eighty-four", fr: "Quatre-vingt-quatre", emoji: "🔢", level: 5 },
    { en: "Eighty-five", fr: "Quatre-vingt-cinq", emoji: "🔢", level: 5 },
    { en: "Eighty-six", fr: "Quatre-vingt-six", emoji: "🔢", level: 5 },
    { en: "Eighty-seven", fr: "Quatre-vingt-sept", emoji: "🔢", level: 5 },
    { en: "Eighty-eight", fr: "Quatre-vingt-huit", emoji: "🔢", level: 5 },
    { en: "Eighty-nine", fr: "Quatre-vingt-neuf", emoji: "🔢", level: 5 },
    { en: "Ninety", fr: "Quatre-vingt-dix / Nonante", emoji: "🔢", level: 5 },
    { en: "Ninety-one", fr: "Quatre-vingt-onze", emoji: "🔢", level: 5 },
    { en: "Ninety-two", fr: "Quatre-vingt-douze", emoji: "🔢", level: 5 },
    { en: "Ninety-three", fr: "Quatre-vingt-treize", emoji: "🔢", level: 5 },
    { en: "Ninety-four", fr: "Quatre-vingt-quatorze", emoji: "🔢", level: 5 },
    { en: "Ninety-five", fr: "Quatre-vingt-quinze", emoji: "🔢", level: 5 },
    { en: "Ninety-six", fr: "Quatre-vingt-seize", emoji: "🔢", level: 5 },
    { en: "Ninety-seven", fr: "Quatre-vingt-sept", emoji: "🔢", level: 5 },
    { en: "Ninety-eight", fr: "Quatre-vingt-dix-huit", emoji: "🔢", level: 5 },
    { en: "Ninety-nine", fr: "Quatre-vingt-dix-neuf", emoji: "🔢", level: 5 },

    // NIVEAU 6 : L'Étape des Centaines & Cap de 1 000 (20 entrées)
    { en: "One hundred", fr: "Cent", emoji: "💯", level: 6 },
    { en: "One hundred and one", fr: "Cent un", emoji: "🔢", level: 6 },
    { en: "One hundred and ten", fr: "Cent dix", emoji: "🔢", level: 6 },
    { en: "One hundred and twenty", fr: "Cent vingt", emoji: "🔢", level: 6 },
    { en: "One hundred and fifty", fr: "Cent cinquante", emoji: "🔢", level: 6 },
    { en: "Two hundred", fr: "Deux cents", emoji: "🔢", level: 6 },
    { en: "Three hundred", fr: "Trois cents", emoji: "🔢", level: 6 },
    { en: "Four hundred", fr: "Quatre cents", emoji: "🔢", level: 6 },
    { en: "Five hundred", fr: "Cinq cents", emoji: "🔢", level: 6 },
    { en: "Six hundred", fr: "Six cents", emoji: "🔢", level: 6 },
    { en: "Seven hundred", fr: "Sept cents", emoji: "🔢", level: 6 },
    { en: "Eight hundred", fr: "Huit cents", emoji: "🔢", level: 6 },
    { en: "Nine hundred", fr: "Neuf cents", emoji: "🔢", level: 6 },
    { en: "Nine hundred and ninety-nine", fr: "Neuf cent quatre-vingt-dix-neuf", emoji: "🔢", level: 6 },
    { en: "One thousand", fr: "Mille", emoji: "🔢", level: 6 },
    { en: "Two thousand", fr: "Deux mille", emoji: "🔢", level: 6 },
    { en: "Three thousand", fr: "Trois mille", emoji: "🔢", level: 6 },
    { en: "Five thousand", fr: "Cinq mille", emoji: "🔢", level: 6 },
    { en: "Ten thousand", fr: "Dix mille", emoji: "🔢", level: 6 },
    { en: "Twenty thousand", fr: "Vingt mille", emoji: "🔢", level: 6 },

    // NIVEAU 7 : Les Abysses de l'Infini (Millions, Milliards & Trillions) (20 entrées)
    { en: "Fifty thousand", fr: "Cinquante mille", emoji: "🔢", level: 7 },
    { en: "One hundred thousand", fr: "Cent mille", emoji: "🔢", level: 7 },
    { en: "Two hundred thousand", fr: "Deux cents mille", emoji: "🔢", level: 7 },
    { en: "Five hundred thousand", fr: "Cinq cents mille", emoji: "🔢", level: 7 },
    { en: "One million", fr: "Un million", emoji: "💎", level: 7 },
    { en: "Two million", fr: "Deux millions", emoji: "💎", level: 7 },
    { en: "Ten million", fr: "Dix millions", emoji: "💎", level: 7 },
    { en: "Fifty million", fr: "Cinquante millions", emoji: "💎", level: 7 },
    { en: "One hundred million", fr: "Cent millions", emoji: "💎", level: 7 },
    { en: "Five hundred million", fr: "Cinq cents millions", emoji: "💎", level: 7 },
    { en: "One billion", fr: "Un milliard", emoji: "👑", level: 7 },
    { en: "Two billion", fr: "Deux milliards", emoji: "👑", level: 7 },
    { en: "Ten billion", fr: "Dix milliards", emoji: "👑", level: 7 },
    { en: "One hundred billion", fr: "Cent milliards", emoji: "👑", level: 7 },
    { en: "One trillion", fr: "Un billion / Un trillion", emoji: "🪐", level: 7 },
    { en: "Ten trillion", fr: "Dix trillions", emoji: "🪐", level: 7 },
    { en: "One hundred trillion", fr: "Cent trillions", emoji: "🪐", level: 7 },
    { en: "One quadrillion", fr: "Un quadrillion", emoji: "🌌", level: 7 },
    { en: "One quintillion", fr: "Un quintillion", emoji: "🌌", level: 7 },
    { en: "One sextillion", fr: "Un sextillion", emoji: "♾️", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES DE CRYPTANALYSE ---
const badgesDatabase = [
    { id: "first_perfect", title: "Matrice Pure ! 🎯", desc: "Un perfect de 10/10 en Session d'Analyse. Alignement sans latence.", icon: "🧮", color: "bg-amber-500 shadow-[0_4px_10px_rgba(0,255,255,0.4)]" },
    { id: "streak_15", title: "Légende du Code ! 🔥", desc: "Série mythique de 15 nombres décodés à la chaîne sans crash de données.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(255,0,85,0.4)]" },
    { id: "time_20", title: "Overclocker Synchro 🕒", desc: "20 variables stabilisées au radar en mode Flux Hyper-Vitesse !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,255,255,0.4)]" },
    { id: "polyglotte", title: "Cryptanalyste Suprême G.O.A.T 🦾", desc: "Tu as percé les secrets des abysses numériques du niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = cardinalData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_cardinal_pure', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-headset text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-headset text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF0055', '#00FFFF', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES LIGNES COMPROMISES ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_cardinal_pure', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_cardinal_pure', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- PROGRESSION ET TITRES DE RANGS ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Décrypteur Junior 💾";
    if (pLevel >= 3) title = "Compilateur de Réseau 📡";
    if (pLevel >= 6) title = "Hacker de Code Linéaire ⚙️";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Analyseur de Spectres Pro 💻";
    if (pLevel >= 12) title = "Architecte de la Matrice 🏛️";
    if (pLevel >= 15) title = "Souverain du Chiffrement G.O.A.T 👑";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer le formatage complet du terminal et la purge de tes points d'alignement ?")) {
        const keysToRemove = ['oe_total_points_cardinal_pure', 'oe_high_quiz_cardinal_pure', 'oe_high_speak_cardinal_pure', 'oe_high_timeattack_cardinal_pure', 'oe_max_streak_cardinal_pure', 'oe_fav_cardinal_pure', 'oe_error_history_cardinal_pure', 'oe_unlocked_badges_cardinal_pure'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Console réinitialisée ! Noyau d'usine restauré.");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_cardinal_pure', totalPoints);
    localStorage.setItem('oe_high_quiz_cardinal_pure', highScores.quiz);
    localStorage.setItem('oe_high_speak_cardinal_pure', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_cardinal_pure', highScores.timeattack);
    localStorage.setItem('oe_max_streak_cardinal_pure', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_cardinal_pure')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_cardinal_pure')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_cardinal_pure')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_cardinal_pure')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_cardinal_pure')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_cardinal_pure')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_cardinal_pure')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_cardinal_pure')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}