let score = 0;

function moveCat() {
    const cat = document.getElementById("cat");
    const maxX = window.innerWidth - 100;
    const maxY = window.innerHeight - 100;
    
    cat.style.left = Math.random() * maxX + "px";
    cat.style.top = Math.random() * maxY + "px";
}

function catchCat() {
    score++;
    document.getElementById("score").innerText = score;

    if (score > petData.catchHighScore) {
        petData.catchHighScore = score;
        petData.happiness += 5;
        clampStats();
        savePet();
    }

    moveCat();
}

setInterval(moveCat, 1000);
setInterval(() => {
    petData.happiness -= 1;
    clampStats();
    savePet();
}, 5000);