// Heckler Loadout Quiz

const crowdStats = {
    totalLoadouts: 0,
    personaSpread: {
        banana: 0,
        apple: 0,
        lemon: 0
    },
    splatStats: {
        boosRedirected: 0,
        ampsSpared: 0,
        cleanupFeesAvoided: 0
    }
};

const quizQuestions = [
    {
        question: "The vocalist misses a note so badly the plants wilt. What's your instinct?",
        options: [
            { text: "Wind up and deliver a precise arc shot.", personality: "apple", impact: "precisionStrike" },
            { text: "Start a ripple of sarcastic claps first.", personality: "lemon", impact: "crowdWarmup" },
            { text: "Launch immediately and ask questions later.", personality: "banana", impact: "chaosStart" }
        ],
        fact: "Peak heckler discipline waits for the second offense before escalating."
    },
    {
        question: "Security is patrolling the pit. How do you stay stealthy?",
        options: [
            { text: "Blend into the crowd, then fastball when the lights drop.", personality: "lemon", impact: "stealthMode" },
            { text: "Hide ammo under a hoodie and feign innocence.", personality: "apple", impact: "tacticalPrep" },
            { text: "Distract the guard with dance moves while friends throw.", personality: "banana", impact: "distraction" }
        ],
        fact: "Diversion tactics raise splatter success by 28%."
    },
    {
        question: "An 8-minute drum solo starts. What now?",
        options: [
            { text: "Organize the crowd into a unified chant.", personality: "lemon", impact: "crowdControl" },
            { text: "Line up multiple fruits for a volley.", personality: "apple", impact: "multiShot" },
            { text: "Go for slapstick—banana peel on the kit riser.", personality: "banana", impact: "comedyRelief" }
        ],
        fact: "Coordinated volleys end solos 40% faster than single throws."
    },
    {
        question: "Post-throw, how do you exit?",
        options: [
            { text: "Melt into the merch line and swap hoodies.", personality: "apple", impact: "cleanExit" },
            { text: "Lead a triumphant wave like nothing happened.", personality: "banana", impact: "victoryLap" },
            { text: "Film the splash for evidence, then vanish.", personality: "lemon", impact: "documentarian" }
        ],
        fact: "Documentation earns bonus heckler credibility online."
    }
];

const hecklerPersonas = {
    banana: {
        name: "Chaos Conductor Banana",
        description: "You thrive on slapstick energy. Your throws are part performance art, part crowd therapy.",
        recommendations: ["Percussion Pair", "Full Orchestra Barrage"],
        crowdControl: {
            highlight: "Your antics rally the pit before security knows what happened.",
            proTip: "Keep a spare peel for emergency pratfalls."
        },
        venueTip: getVenueTip("banana")
    },
    apple: {
        name: "Sniper Apple",
        description: "Calculated arcs, perfect timing, zero wasted motion. You only throw when it will really sting.",
        recommendations: ["Opening Act Pack", "Full Orchestra Barrage"],
        crowdControl: {
            highlight: "You neutralize bad notes with surgical precision.",
            proTip: "Use balcony rails to stabilize high-arc lobs."
        },
        venueTip: getVenueTip("apple")
    },
    lemon: {
        name: "Splash Specialist Lemon",
        description: "You're the dramatic finish. When the splash hits, the encore quits.",
        recommendations: ["Backstage Citrus Kit", "Percussion Pair"],
        crowdControl: {
            highlight: "Your acidic finale stops solos mid-screech.",
            proTip: "Squeeze the rind mid-flight for bonus mist."
        },
        venueTip: getVenueTip("lemon")
    }
};

let currentQuestion = 0;
let personaScores = {
    banana: 0,
    apple: 0,
    lemon: 0
};
let chaosScore = 0;

function getVenueTip(fruit) {
    const tips = {
        banana: "Best deployed near drum risers for maximum comedic payoff.",
        apple: "Use balcony corners for perfect parabolic arcs.",
        lemon: "Aim for spotlight halos to make the splash glitter."
    };
    return tips[fruit];
}

function startQuiz() {
    currentQuestion = 0;
    personaScores = { banana: 0, apple: 0, lemon: 0 };
    chaosScore = 0;
    displayQuestion();
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-questions').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
}

function displayQuestion() {
    const questionContainer = document.getElementById('quiz-questions');
    const question = quizQuestions[currentQuestion];
    
    questionContainer.innerHTML = `
        <h3>Question ${currentQuestion + 1} of ${quizQuestions.length}</h3>
        <p class="question">${question.question}</p>
        <div class="fun-fact">${question.fact}</div>
        <div class="options">
            ${question.options.map((option) => `
                <button onclick="selectOption('${option.personality}', '${option.impact}')" class="quiz-option">
                    ${option.text}
                </button>
            `).join('')}
        </div>
        <div class="quiz-progress">
            <div class="progress-bar" style="width: ${(currentQuestion + 1) / quizQuestions.length * 100}%"></div>
        </div>
    `;
}

function selectOption(persona, chaosCategory) {
    personaScores[persona]++;
    chaosScore += calculateChaosScore(chaosCategory);
    
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        updateCrowdStats();
        showResult();
    }
}

function calculateChaosScore(category) {
    const chaosTable = {
        precisionStrike: 12,
        crowdWarmup: 9,
        chaosStart: 15,
        stealthMode: 10,
        tacticalPrep: 11,
        distraction: 14,
        crowdControl: 13,
        multiShot: 16,
        comedyRelief: 8,
        cleanExit: 7,
        victoryLap: 10,
        documentarian: 12
    };
    return chaosTable[category] || 5;
}

function updateCrowdStats() {
    crowdStats.totalLoadouts++;
    const result = Object.entries(personaScores).reduce((a, b) => a[1] > b[1] ? a : b)[0];
    crowdStats.personaSpread[result]++;

    crowdStats.splatStats.boosRedirected += Math.round(chaosScore * 1.5);
    crowdStats.splatStats.ampsSpared += Math.floor(chaosScore / 8);
    crowdStats.splatStats.cleanupFeesAvoided += Math.round(chaosScore * 0.8);
}

function showResult() {
    const result = Object.entries(personaScores).reduce((a, b) => a[1] > b[1] ? a : b)[0];
    const persona = hecklerPersonas[result];
    const resultContainer = document.getElementById('quiz-result');
    
    document.getElementById('quiz-questions').style.display = 'none';
    resultContainer.style.display = 'block';
    
    resultContainer.innerHTML = `
        <h2>Your Loadout Persona: ${persona.name}</h2>
        <p class="personality-description">${persona.description}</p>
        
        <div class="impact-section">
            <h3>📣 Crowd Control Forecast</h3>
            <p>${persona.crowdControl.highlight}</p>
            <p class="impact-action">👉 ${persona.crowdControl.proTip}</p>
            <div class="impact-stats">
                <div class="impact-stat">
                    <span class="impact-number">${Math.round(chaosScore * 1.5)}</span>
                    <span class="impact-label">Boo Volume Redirected</span>
                </div>
                <div class="impact-stat">
                    <span class="impact-number">${Math.floor(chaosScore / 8)}</span>
                    <span class="impact-label">Amps Spared</span>
                </div>
                <div class="impact-stat">
                    <span class="impact-number">${Math.round(chaosScore * 0.8)}€</span>
                    <span class="impact-label">Cleanup Fees Avoided</span>
                </div>
            </div>
        </div>

        <div class="seasonal-section">
            <h3>🎭 Venue Tip</h3>
            <p>${persona.venueTip}</p>
        </div>

        <div class="recommendations">
            <h3>🥊 Recommended Bundles for You:</h3>
            <ul>
                ${persona.recommendations.map(bundle => `
                    <li><a href="bundles.html">${bundle}</a></li>
                `).join('')}
            </ul>
        </div>

        <div class="global-impact">
            <h3>🌐 Heckler Network Stats</h3>
            <p>You’re the ${crowdStats.personaSpread[result]}th ${persona.name} in our registry.</p>
            <div class="global-stats">
                <div class="stat">
                    <span class="number">${crowdStats.totalLoadouts}</span>
                    <span class="label">Loadouts Generated</span>
                </div>
                <div class="stat">
                    <span class="number">${crowdStats.splatStats.boosRedirected}</span>
                    <span class="label">Boos Redirected</span>
                </div>
                <div class="stat">
                    <span class="number">${crowdStats.splatStats.cleanupFeesAvoided}€</span>
                    <span class="label">Cleanup Saved</span>
                </div>
            </div>
        </div>

        <div class="share-section">
            <h3>📢 Share Your Persona</h3>
            <p>Recruit more hecklers who know when to throw.</p>
            <div class="share-buttons">
                <button onclick="shareResult('twitter')" class="share-button twitter">Share on Twitter</button>
                <button onclick="shareResult('facebook')" class="share-button facebook">Share on Facebook</button>
            </div>
        </div>

        <button onclick="startQuiz()" class="retry-button">Try Again</button>
    `;
}

function shareResult(platform) {
    const result = Object.entries(personaScores).reduce((a, b) => a[1] > b[1] ? a : b)[0];
    const persona = hecklerPersonas[result];
    const shareText = `I just calibrated my overripe ammo: I’m the ${persona.name} with a chaos score of ${chaosScore}! Build your own loadout at the Overripe Fruit Shop 🎯🍌🍏🍋 #HecklerPersona`;
    
    const shareUrls = {
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(shareText)}`
    };
    
    window.open(shareUrls[platform], '_blank');
}