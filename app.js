let container = document.querySelector("#container");
let game = document.querySelector("#game");
let boxes = document.querySelectorAll(".box");
let newGameBtn = document.querySelector("#newGameBtn");
let resetBtn = document.querySelector("#resetBtn");
let turnX = true;

let winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnX) {
      box.innerText = "X";
      box.style.color = "rgba(209, 25, 25, 0.81)";
      turnX = false;
    } else {
      box.innerText = "O";
      turnX = true;
      box.style.color = "rgba(22, 22, 196, 0.77)";
    }
    box.disabled = true;

    checkWinner();

    let filled = 0;

    boxes.forEach((box) => {
      if (box.disabled) {
        filled++;
      }

      let winner = checkWinner();

      if (!winner && filled === 9) {
        let winheading = document.querySelector("#winHeading");
        winheading.innerText = "Game Draw, Play Again";

        let winbox = document.querySelector(".winBox");
        winbox.classList.remove("disapear");
      }
    });
  });
});

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        let winbox = document.querySelector(".winBox");
        winbox.classList.remove("disapear");
        let winheading = document.querySelector("#winHeading");
        winheading.innerHTML = `Winner : <h1>${pos1Val}</h1>`;
        boxes.forEach((box) => {
          box.disabled = true;
        });

        return true;
      }
    }
  }

  return false;
};

resetBtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
});

newGameBtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
    let winbox = document.querySelector(".winBox");
    winbox.classList.add("disapear");
  });
});