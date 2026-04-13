const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const questionBox = document.getElementById("question-box");
const resultBox = document.getElementById("result-box");

// YES click
yesBtn.addEventListener("click", () => {
  questionBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
});

// NO button crazy move 😆
noBtn.addEventListener("mouseover", () => {
  moveButton();
});

noBtn.addEventListener("click", () => {
  moveButton();
});

function moveButton() {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";

  // size change 😈
  let size = Math.random() * 30 + 12;
  noBtn.style.fontSize = size + "px";
}
// // Heart animation
// function createHeart() {
//   const heart = document.createElement("div");
//   heart.classList.add("heart");
//   heart.innerText = "❤️";

//   heart.style.left = Math.random() * 100 + "vw";
//   heart.style.fontSize = Math.random() * 100 + 60 + "px";

//   document.body.appendChild(heart);

//   setTimeout(() => {
//     heart.remove();
//   }, 4000);
// }

// // Auto run
// setInterval(createHeart, 300);

