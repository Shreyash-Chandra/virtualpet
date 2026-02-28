let score = 0;
let secretClickCount = 0;
let secretTimer = null;

// Ensure the pet image is set to the default image as soon as the page loads
window.onload = () => {
    updateTimeDecay();
    const minutesAway = Math.floor((Date.now() - petData.lastVisit) / 60000);

    if (minutesAway > 10) {
    alert(`You came back, ${petData.username}! I missed you`);
    }

    const petImg = document.getElementById("pet");
    petImg.src = "cat.webp";

    updateStatusMessage();
    updateHighScores();
    updateStatBars();
};


function moveBall() {
  const ball = document.getElementById("ball");
  ball.style.top = Math.random() * 300 + "px";
  ball.style.left = Math.random() * 300 + "px";
}

function catchBall() {
  score++;
  document.getElementById("score").innerText = `Score: ${score}`;
  // The image remains the same unless an action button is clicked
}

setInterval(moveBall, 1200);

// Function to change cat's action and update image
function changeCatAction(action) {
    const petImg = document.getElementById("pet");
    const statusText = document.getElementById("status");

    if (action === "feed") {
        petImg.src = "eatingcat.gif";
        petData.hunger += 20;
        petData.happiness += 5;
        statusText.innerText = "Mmm... Yummy!";
        playSound("feed.mp3");

    } else if (action === "play") {
        petImg.src = "playingcat.gif";
        petData.happiness += 15;
        petData.energy -= 10;
        statusText.innerText = "Yay! Playing is fun!";
        playSound("play.mp3");

    } else if (action === "clean") {
        petImg.src = "cleaningcat.gif";
        petData.cleanliness += 25;
        statusText.innerText = "All clean and fresh!";
        playSound("clean.mp3");

    } else if (action === "sleep") {
        petImg.src = "sleeping.gif";
        petData.energy += 30;
        statusText.innerText = "Zzz... Sleeping!";
        playSound("sleeping.mp3");
    }

    clampStats();
    savePet();
    updateStatusMessage();
    updateStatBars();

    setTimeout(() => {
        petImg.src = "cat.webp";
        updateStatusMessage();
    }, 5000);
}

function updateStatBars() {
    updateBar("hunger-bar", petData.hunger);
    updateBar("energy-bar", petData.energy);
    updateBar("happiness-bar", petData.happiness);
    updateBar("clean-bar", petData.cleanliness);
}

function updateBar(id, value) {
    const bar = document.getElementById(id);
    bar.style.width = value + "%";

        if (value > 70) {
        
        bar.style.background = "#ff8eb8";
    }   else if (value > 30) {
        bar.style.background = "#ffb3cc";
    }   else {
        bar.style.background = "#e57399";
    }
}

// Function to play sound
function playSound(soundFile) {
    const audio = new Audio(soundFile);
    audio.volume = 0.5;
    audio.play();
}

function updateHighScores() {
    document.getElementById("simon-score").innerText = petData.simonHighScore;
    document.getElementById("catch-score").innerText = petData.catchHighScore;
    document.getElementById("ttt-wins").innerText = petData.tttWins;
}

function updateStatBars() {
    document.getElementById("hunger-bar").style.width = petData.hunger + "%";
    document.getElementById("energy-bar").style.width = petData.energy + "%";
    document.getElementById("happiness-bar").style.width = petData.happiness + "%";
    document.getElementById("clean-bar").style.width = petData.cleanliness + "%";
}

function secretClick() {
    secretClickCount++;

    if (secretTimer) clearTimeout(secretTimer);

    secretTimer = setTimeout(() => {
        secretClickCount = 0;
    }, 2000);

    if (secretClickCount >= 15) {
        activateLoveMode();
        secretClickCount = 0;
    }
}

function activateLoveMode() {
    document.body.style.background = "linear-gradient(135deg, #ffe6f0, #ffd1e8)";

    const statusText = document.getElementById("status");
    statusText.innerText = `Okay okay... I like you too, ${petData.username} 💖`;

    petData.happiness = 100;
    clampStats();
    savePet();
    updateStatBars();

    setTimeout(() => {
        document.body.style.animation = "rainbowBackground 15s ease-in-out infinite";
    }, 5000);
}