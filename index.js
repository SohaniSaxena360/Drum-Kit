var currentVolume = 0.5;
document.getElementById("volume").addEventListener("input", function() {
  currentVolume = this.value;
});

var numberOfDrumButtons = document.querySelectorAll(".drum").length;

for (var i = 0; i < numberOfDrumButtons; i++) {

  document.querySelectorAll(".drum")[i].addEventListener("click", function() {

    var buttonInnerHTML = this.innerHTML;

    makeSound(buttonInnerHTML);

    buttonAnimation(buttonInnerHTML);

  });

}

document.addEventListener("keypress", function(event) {

  makeSound(event.key);

  buttonAnimation(event.key);

});

/*
function makeSound(key) {

  switch (key) {
    case "w":
      var tom1 = new Audio("sounds/tom-1.mp3");
      tom1.play();
      break;

    case "a":
      var tom2 = new Audio("sounds/tom-2.mp3");
      tom2.play();
      break;

    case "s":
      var tom3 = new Audio('sounds/tom-3.mp3');
      tom3.play();
      break;

    case "d":
      var tom4 = new Audio('sounds/tom-4.mp3');
      tom4.play();
      break;

    case "j":
      var snare = new Audio('sounds/snare.mp3');
      snare.play();
      break;

    case "k":
      var crash = new Audio('sounds/crash.mp3');
      crash.play();
      break;

    case "l":
      var kick = new Audio('sounds/kick-bass.mp3');
      kick.play();
      break;


    default: console.log(key);

  }
}
  */
function makeSound(key) {
  var sound;
  switch (key) {
    case "w":
      sound = new Audio("sounds/tom-1.mp3");
      break;
    case "a":
      sound = new Audio("sounds/tom-2.mp3");
      break;
    case "s":
      sound = new Audio('sounds/tom-3.mp3');
      break;
    case "d":
      sound = new Audio('sounds/tom-4.mp3');
      break;
    case "j":
      sound = new Audio('sounds/snare.mp3');
      break;
    case "k":
      sound = new Audio('sounds/crash.mp3');
      break;
    case "l":
      sound = new Audio('sounds/kick-bass.mp3');
      break;
    default:
      console.log(key);
      return;
  }
  sound.volume = currentVolume;
  sound.play();
}



function buttonAnimation(currentKey) {

  var activeButton = document.querySelector("." + currentKey);

  activeButton.classList.add("pressed");

  setTimeout(function() {
    activeButton.classList.remove("pressed");
  }, 100);

}
var isRecording = false;
var recordedSequence = [];
var recordStartTime = 0;

document.getElementById("record").onclick = function() {
  isRecording = true;
  recordedSequence = [];
  recordStartTime = Date.now();
  this.disabled = true;
  document.getElementById("stop").disabled = false;
};

document.getElementById("stop").onclick = function() {
  isRecording = false;
  this.disabled = true;
  document.getElementById("play").disabled = false;
  document.getElementById("record").disabled = false;
};

document.getElementById("play").onclick = function() {
  if (recordedSequence.length === 0) return;
  let startTime = recordedSequence[0].time;
  recordedSequence.forEach(item => {
    setTimeout(() => {
      makeSound(item.key);
      buttonAnimation(item.key);
    }, item.time - startTime);
  });
};

function recordKey(key) {
  if (isRecording) {
    recordedSequence.push({ key: key, time: Date.now() });
  }
}

// Modify your event listeners to call recordKey
for (var i = 0; i < numberOfDrumButtons; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", function() {
    var buttonInnerHTML = this.innerHTML;
    makeSound(buttonInnerHTML);
    buttonAnimation(buttonInnerHTML);
    recordKey(buttonInnerHTML);
  });
}

document.addEventListener("keypress", function(event) {
  makeSound(event.key);
  buttonAnimation(event.key);
  recordKey(event.key);
});
var metronomeInterval;
document.getElementById("metronome").onclick = function() {
  if (metronomeInterval) {
    clearInterval(metronomeInterval);
    metronomeInterval = null;
    this.textContent = "Metronome";
  } else {
    var bpm = document.getElementById("bpm").value;
    var interval = 60000 / bpm;
    metronomeInterval = setInterval(function() {
      var metronome = new Audio('sounds/metronome.mp3');
      metronome.volume = currentVolume;
      metronome.play();
    }, interval);
    this.textContent = "Stop Metronome";
  }
};