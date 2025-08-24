let user_score = 0;
let computer_score = 0;

const choices = document.querySelectorAll(".game");
const resultMessage = document.querySelector(".result-message");

const userScore_span = document.getElementById("user-score-value");
const computerScore_span = document.getElementById("computer-score-value");

// get choice and determine winner
const playgame = (userChoice) => {
  console.log("user choice: ", userChoice);
  //generate computer choice
  const computerChoice = getComputerChoice();
  console.log("computer choice: ", computerChoice);
  //determine winner
  if (userChoice == computerChoice) {
    resultMessage.textContent = "It's a draw! PLay again";
  } else {
    const result = determineWinner(userChoice, computerChoice);
    console.log(result);
    resultMessage.textContent = result;
  }
};

//loop through each click
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");

    playgame(userChoice);
  });
});

// using math functions for computer choice
const getComputerChoice = () => {
  const choices = ["rock", "paper", "scissors"];
  const randomNumber = Math.floor(Math.random() * 3);
  return choices[randomNumber];
};

//determine who wins
const determineWinner = (userChoice, computerChoice) => {
  if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "scissors" && computerChoice === "paper") ||
    (userChoice === "paper" && computerChoice === "rock")
  ) {
    user_score++;
    userScore_span.textContent = user_score;
    celebrate();
    return "You win! your " + userChoice + " beats " + computerChoice;
  } else {
    computer_score++;
    computerScore_span.textContent = computer_score;
    return "you lose! your " + userChoice + " was beaten by " + computerChoice;
  }
};

// for celebration
const celebrate = () => {
  const colors = ["#ff0a54", "#ff477e", "#ff85a1", "#fbb1b1", "#f9bec7"];
  const duration = 1000; // 2 seconds
  const end = Date.now() + duration;

  (function frame() {
    const confetti = document.createElement("div");
    confetti.style.position = "fixed";
    confetti.style.width = "10px";
    confetti.style.height = "10px";
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "0px";
    confetti.style.borderRadius = "50%";
    confetti.style.zIndex = 9999;
    confetti.style.opacity = 0.8;

    document.body.appendChild(confetti);

    const fall = setInterval(() => {
      let top = parseFloat(confetti.style.top);
      if (top < window.innerHeight) {
        confetti.style.top = top + 5 + "px";
      } else {
        clearInterval(fall);
        confetti.remove();
      }
    }, 16);

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
};
