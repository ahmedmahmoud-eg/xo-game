
const status = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const cells = document.querySelectorAll('.cell');

let current = 'X';
let state = ['', '', '', '', '', '', '', '', ''];
let over = false;

const wins = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function winner() {
  for (let i = 0; i < wins.length; i++) {
    const a = wins[i][0], b = wins[i][1], c = wins[i][2];
    if (state[a] && state[a] === state[b] && state[a] === state[c]) {
      return state[a];
    }
  }
  return '';
}

function render() {
  cells.forEach(function (cell, i) {
    cell.textContent = state[i];
    cell.className = 'cell';
    if (state[i] === 'X') cell.classList.add('x');
    if (state[i] === 'O') cell.classList.add('o');
  });
}

function play(index) {
  if (over || state[index]) return;
  state[index] = current;
  const w = winner();
  if (w) {
    over = true;
    render();
    status.textContent = 'Player ' + w + ' wins!';
    return;
  }
  if (state.indexOf('') === -1) {
    over = true;
    render();
    status.textContent = 'Draw!';
    return;
  }
  current = current === 'X' ? 'O' : 'X';
  render();
  status.textContent = 'Player ' + current + ' turn';
}

cells.forEach(function (cell) {
  cell.addEventListener('click', function () {
    play(Number(cell.dataset.index));
  });
});

restartBtn.addEventListener('click', function () {
  state = ['', '', '', '', '', '', '', '', ''];
  current = 'X';
  over = false;
  render();
  status.textContent = 'Player X turn';
});

const themeBtn = document.getElementById('theme');

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? 'Light mode' : 'Dark mode';
});

document.addEventListener('keydown', function (e) {
  const n = Number(e.key);
  if (n >= 1 && n <= 9) {
    play(n - 1);
  }
});

function markWinner() {
  for (let i = 0; i < wins.length; i++) {
    const a = wins[i][0], b = wins[i][1], c = wins[i][2];
    if (state[a] && state[a] === state[b] && state[a] === state[c]) {
      cells[a].classList.add('win');
      cells[b].classList.add('win');
      cells[c].classList.add('win');
    }
  }
}

new MutationObserver(function () {
  if (status.textContent.indexOf('wins!') > -1) markWinner();
}).observe(status, { childList: true, characterData: true, subtree: true });

const resetScoreBtn = document.getElementById('resetScore');

resetScoreBtn.addEventListener('click', function () {
  sx = 0;
  so = 0;
  sd = 0;
  scoreEl.textContent = 'X: 0  O: 0  Draws: 0';
});