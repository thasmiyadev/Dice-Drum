
// Sound map for dice 1-6
const soundMap = {
  1: "sounds/crash.mp3",
  2: "sounds/kick-bass.mp3",
  3: "sounds/snare.mp3",
  4: "sounds/tom-1.mp3",
  5: "sounds/tom-2.mp3",
  6: "sounds/tom-3.mp3"
};

// Roll Dice + Play Matching Drum
function rollDice() {
  const diceNumber = Math.floor(Math.random() * 6) + 1;

  const diceImg = document.querySelector(".dice-img");
  diceImg.classList.add("rolling");

  setTimeout(() => {
    diceImg.classList.remove("rolling");
    diceImg.setAttribute("src", "dicesimages/dice" + diceNumber + ".png");

    playDrum(diceNumber);
    animateDrum(diceNumber);
  }, 600);
}

// Play Drum Sound
function playDrum(num) {
  const soundFile = soundMap[num];
  if (soundFile) {
    const audio = new Audio(soundFile);
    audio.play();
  }
}

// Animate the Drum Button
function animateDrum(num) {
  const button = document.getElementById(num);
  if (button) {
    button.classList.add("pressed");
    setTimeout(() => {
      button.classList.remove("pressed");
    }, 200);
  }
}















