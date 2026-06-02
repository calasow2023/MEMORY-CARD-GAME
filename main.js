const board = document.getElementById('board');
const scoreEl = document.getElementById('score');
const timerEl = document.getElementById('timer');
const restartBtn = document.getElementById('restart-btn');

// Diyaarinta 8 laboood oo icons ah (FontAwesome) oo ka dhigaya 16 kaard
const icons = [
    'fa-bolt', 'fa-ghost', 'fa-gamepad', 'fa-skull',
    'fa-rocket', 'fa-diamond', 'fa-crown', 'fa-dragon'
];
let cardDeck = [...icons, ...icons]; 

let flippedCards = [];
let matchedCount = 0;
let score = 0;
let timer = null;
let seconds = 0;
let gameStarted = false;

// Tallaabada 1-aad: Isku dhex-shandheey kaararka (Shuffle)
function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}
D
// Tallaabada 2-aad: Bilow ciyaarta oo dhis Grid-ka
function initGame() {
    board.innerHTML = '';
    flippedCards = [];
    matchedCount = 0;
    score = 0;
    seconds = 0;
    gameStarted = false;
    scoreEl.innerText = score;
    timerEl.innerText = '00:00';
    clearInterval(timer);

    let shuffledCards = shuffle(cardDeck);

    shuffledCards.forEach((icon, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.icon = icon;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <i class="fas ${icon}"></i>
                </div>
                <div class="card-back">
                    <i class="fas fa-question"></i>
                </div>
            </div>
        `;

        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

// Tallaabada 3-aad: Flipped Logic (Gariirinta kaarka)
function flipCard() {
    if (!gameStarted) {
        startTimer();
        gameStarted = true;
    }

    // Iska ilaali in la gujiyo kaard hore u furnaa ama labo kaard wax ka badan isku mar
    if (this.classList.contains('flipped') || this.classList.contains('matched') || flippedCards.length >= 2) {
        return;
    }

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

// Tallaabada 4-aad: Check Match (Hubaalinta inay is leeyihiin)
function checkMatch() {
    const [card1, card2] = flippedCards;

    if (card1.dataset.icon === card2.dataset.icon) {
        // Haddi ay is leeyihiin (Match)
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedCount += 2;
        score += 10;
        scoreEl.innerText = score;
        flippedCards = [];

        // Haddi la wada helay dhamaan kaararka
        if (matchedCount === cardDeck.length) {
            clearInterval(timer);
            setTimeout(() => alert(`Guul! Waad dhammaysay ciyaarta. Score-kaagu waa: ${score}`), 500);
        }
    } else {
        // Haddii ay khaldamaan, dib u gura 800ms kadib
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 800);
    }
}

// Saacadda (Timer Logic)
function startTimer() {
    timer = setInterval(() => {
        seconds++;
        let mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        let secs = (seconds % 60).toString().padStart(2, '0');
        timerEl.innerText = `${mins}:${secs}`;
    }, 1000);
}

// badanka dib u bilaabista
restartBtn.addEventListener('click', initGame);

// Markuu browser-ku kaco toos u bilow ciyaarta
initGame();