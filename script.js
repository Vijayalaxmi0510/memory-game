const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const resetBtn = document.getElementById("resetBtn");

//We are adding 36 cards that is 6 rows and 6 columns
const totalCards = 36; 
const totalPairs = Math.floor(totalCards / 2); 

let cardValues = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let seconds = 0;
let timerInterval = null;

// This is the start function to begin game
function startGame() {
  createCardValues();
  shuffle(cardValues);
  createBoard();
  resetStats();
}

function createCardValues() {
  cardValues = [];
  for (let i = 1; i <= totalPairs; i++) {
    cardValues.push(i, i); 
  }
  if (totalCards % 2 !== 0) cardValues.push(totalPairs + 1); 
}

// This is the creating the grid
function createBoard() {
  gameBoard.innerHTML = "";
  cardValues.forEach((value) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const front = document.createElement("div");
    front.classList.add("front");
    front.textContent = "Match Me!";

    const back = document.createElement("div");
    back.classList.add("back");
    back.textContent = value;

    card.appendChild(front);
    card.appendChild(back);
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Flip card logic 
function flipCard(event) {
  const clickedCard = event.currentTarget;
  if (!timerInterval) startTimer();

  if (
    flippedCards.length === 2 ||
    clickedCard.classList.contains("flipped") ||
    clickedCard.classList.contains("matched")
  )
    return;

  clickedCard.classList.add("flipped");
  flippedCards.push(clickedCard);

  if (flippedCards.length === 2) {
    moves++;
    movesDisplay.textContent = `Moves: ${moves}`;
    setTimeout(checkMatch, 700);
  }
}

// Check for match when you flip the 2 cards
function checkMatch() {
  const [card1, card2] = flippedCards;
  const value1 = card1.querySelector(".back").textContent;
  const value2 = card2.querySelector(".back").textContent;

  if (value1 === value2) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    matchedPairs++;

    if (matchedPairs === totalPairs) {
      clearInterval(timerInterval);
      setTimeout(() => {
        alert(` You won! Moves: ${moves}, Time: ${seconds}s`);
        startGame();
      }, 500);
    }
  } else {
    card1.classList.remove("flipped");
    card2.classList.remove("flipped");
  }
  flippedCards = [];
}

// Timer functions this shows the how much time you took for finish this game 
function startTimer() {
  timerInterval = setInterval(() => {
    seconds++;
    timerDisplay.textContent = `Time: ${seconds}s`;
  }, 1000);
}

function resetStats() {
  matchedPairs = 0;
  moves = 0;
  seconds = 0;
  flippedCards = [];
  clearInterval(timerInterval);
  timerInterval = null;
  movesDisplay.textContent = "Moves: 0";
  timerDisplay.textContent = "Time: 0s";
}

// if you want to restart the game then reset
resetBtn.addEventListener("click", startGame);

// after reset start again
startGame();
