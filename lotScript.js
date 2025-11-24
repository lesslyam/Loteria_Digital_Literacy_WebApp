let cardImages = [
    "app_store.png",
    "clearCaptions.png",
    "GFiber.png",
    "Gmail.png",
    "Google_Chrome.png",
    "GPlay.png",
    "HEB.png",
    "keyboard.png",
    "laptop.png",
    "log_in.png",
    "monitor.png",
    "mouse.png",
    "OTP.png",
    "password.png",
    "phone.png",
    "pick_up_capital_metro.png",
    "rentcafe.png",
    "Safari_browser.png",
    "Settings_App.png",
    "SignUp.png",
    "tablet.png",
    "WiFi1.png",
    "Yahoo.png"
];

let deck = [];
let currentIndex = 0;
let historyList = [];

// Fisher–Yates Shuffle
function shuffleDeck(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Shuffle animation
function animateShuffle(callback) {
    let anim = document.getElementById("shuffleAnimation");
    if (!anim) {
        // If animation element is missing, just call back after delay
        setTimeout(callback, 500);
        return;
    }

    anim.style.display = "block";

    setTimeout(() => {
        anim.style.display = "none";
        callback();
    }, 1500);
}

document.addEventListener('DOMContentLoaded', (event) => {
    // Cache buttons
    const startBtn = document.getElementById("startBtn");
    const nextBtn = document.getElementById("nextBtn");
    const restartBtn = document.getElementById("restartBtn");

    // Start new game
    function startGame() {
        animateShuffle(() => {
            deck = Array.from({ length: cardImages.length }, (_, i) => i);
            shuffleDeck(deck);

            currentIndex = 0;

            // reset history and UI
            historyList = [];
            updateHistory();

            showCard();
            generatePlayerBoard();

            // enable controls
            if (nextBtn) nextBtn.disabled = false;
            if (restartBtn) restartBtn.disabled = false;
        });
    }

    // Next card
    function nextCard() {
        if (currentIndex < deck.length - 1) {
            currentIndex++;
            showCard();

            // If we reached the last card, disable Next
            if (currentIndex === deck.length - 1) {
                if (nextBtn) nextBtn.disabled = true;
                alert("Last card shown. Click Restart to start a new game.");
            }
        } else {
            // Already at last card
            alert("Game over! Click Restart to start a new game.");
            if (nextBtn) nextBtn.disabled = true;
        }
    }

    // Show card + add to history
    function showCard() {
        const fileName = cardImages[deck[currentIndex]];
        const currentImg = document.getElementById("currentCard");
        if (currentImg) {
            currentImg.src = `images/${fileName}`;
            currentImg.alt = fileName;
        }

        historyList.push(fileName);
        updateHistory();
    }

    // Restart game button
    function restartGame() {
        startGame();
    }

    // Update card history list
    function updateHistory() {
        let historyDiv = document.getElementById("history");
        if (!historyDiv) return;

        // Build content once to avoid many DOM writes
        let content = historyList.map((card, index) => `${index + 1}. ${card}`).join("<br>");
        historyDiv.innerHTML = content;
    }

    // Player Board (16 random cards)
    function generatePlayerBoard() {
        let boardContainer = document.getElementById("playerBoard");
        if (!boardContainer) return;
        boardContainer.innerHTML = "";

        // Make a shallow copy, shuffle it and take first 16 unique cards
        let board = [...cardImages];
        shuffleDeck(board);

        let boardCards = board.slice(0, 16); // 16 unique cards

        boardCards.forEach(name => {
            let img = document.createElement("img");
            img.src = `images/${name}`;
            img.alt = name;
            boardContainer.appendChild(img);
        });
    }

    // Expose functions globally so inline onclick in HTML works
    window.startGame = startGame;
    window.nextCard = nextCard;
    window.restartGame = restartGame;

    // Initial state: disable Next / Restart until a game starts
    if (nextBtn) nextBtn.disabled = true;
    if (restartBtn) restartBtn.disabled = true;
});