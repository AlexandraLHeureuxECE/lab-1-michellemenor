const board = document.querySelector('.board');
const cells = Array.from(document.querySelectorAll('[data-cell]'));
const turnChip = document.getElementById('turn-chip');
const turnText = document.getElementById('turn-text');
const message = document.getElementById('message');
const resetButton = document.getElementById('reset');

let currentPlayer = 'X';
let gameActive = true;

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const updateTurnDisplay = () => {
  turnChip.textContent = currentPlayer;
  turnText.textContent = `Player ${currentPlayer} to move`;
  turnChip.style.background = currentPlayer === 'X' ? 'var(--x)' : 'var(--o)';
};

const getBoardState = () => cells.map((cell) => cell.textContent.trim());

const getWinningCombo = (board) => {
  for (const combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
};

const isDraw = (board) => board.every((cell) => cell !== '');

const endGame = (result) => {
  gameActive = false;
  board.classList.add('game-over');
  turnText.textContent = 'Game over';
  if (result === 'draw') {
    message.textContent = "It's a draw.";
  } else {
    message.textContent = `Player ${result} wins!`;
  }
};

const handleCellClick = (event) => {
  const cell = event.currentTarget;
  if (!gameActive || cell.textContent.trim() !== '') {
    return;
  }

  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  cell.setAttribute('aria-label', `${cell.getAttribute('aria-label')}, ${currentPlayer}`);

  const board = getBoardState();
  const winningCombo = getWinningCombo(board);
  if (winningCombo) {
    winningCombo.forEach((index) => cells[index].classList.add('win'));
    endGame(currentPlayer);
    return;
  }

  if (isDraw(board)) {
    endGame('draw');
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateTurnDisplay();
};

const resetBoard = () => {
  cells.forEach((cell) => {
    cell.textContent = '';
    cell.classList.remove('x', 'o', 'win');
    cell.setAttribute('aria-label', cell.getAttribute('aria-label').split(',')[0]);
  });
  currentPlayer = 'X';
  gameActive = true;
  board.classList.remove('game-over');
  message.textContent = '';
  updateTurnDisplay();
};

cells.forEach((cell) => {
  cell.addEventListener('click', handleCellClick);
});

resetButton.addEventListener('click', resetBoard);

updateTurnDisplay();
