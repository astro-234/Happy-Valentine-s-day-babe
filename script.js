const music = document.getElementById("bgMusic");
const message = document.getElementById("startMessage");

document.addEventListener("click", function () {
    music.currentTime = 59;  // start from 59 seconds
    music.play();
    message.style.display = "none"; // hide message
}, { once: true });