let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-button");
let newGameBtn = document.querySelector("#new-button");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#message");

let turnO = true; // true = O's turn, false = X's turn

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6]              // diagonals
];

const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
  document.querySelectorAll(".confetti").forEach(c => c.remove());
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      box.classList.add("o");
      turnO = false;
    } else {
      box.innerText = "X";
      box.classList.add("x");
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const disableBoxes = () => {
  boxes.forEach(box => box.disabled = true);
};

const enableBoxes = () => {
  boxes.forEach(box => {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("o","x","pop","winner");
    box.style.backgroundColor = "";
  });
};


const showWinner = (winner) => {
  msg.innerText = `🎉 Congratulations, ${winner} wins! 🎉`;
  msgContainer.classList.remove("hide");
  launchConfetti();
  disableBoxes();
};

const showDraw = () => {
  msg.innerText = "😮 It's a Draw!";
  msgContainer.classList.remove("hide");
};

const checkWinner = () => {
  let isWinner = false;

  winPatterns.forEach(pattern => {
    let [a, b, c] = pattern;
    let val1 = boxes[a].innerText;
    let val2 = boxes[b].innerText;
    let val3 = boxes[c].innerText;

    if (val1 && val1 === val2 && val2 === val3) {
      isWinner = true;
      boxes[a].classList.add("winner");
      boxes[b].classList.add("winner");
      boxes[c].classList.add("winner");
      showWinner(val1);
    }
  });

  // Check for draw if no winner
  if (!isWinner) {
    let allFilled = [...boxes].every(box => box.innerText !== "");
    if (allFilled) {
      showDraw();
    }
  }
};

function launchConfetti() {
  const duration = 2000;
  const end = Date.now() + duration;

  (function frame() {
    const colors = ["#ff0a54", "#ff477e", "#ff85a1", "#fbb1bd", "#f9bec7", "#ffdd57", "#38b000", "#00b4d8"];
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 3000);

    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);

box.classList.add('o','pop');
box.addEventListener('animationend', () => box.classList.remove('pop'), { once: true });

