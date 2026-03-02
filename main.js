let player_score = 0;
let cpu_score = 0;

let player_score_text = document.getElementById("player-score");
let cpu_score_text = document.getElementById("cpu-score");

let player_slot = document.getElementById("player-choice");
let cpu_slot = document.getElementById("cpu-choice");

const CHOICES = {
    ROCK: 0,
    PAPER: 1,
    SCISSORS: 2
};

const RESULTS = {
    LOOSE: 0,
    WIN: 1,
    DRAW: 2
};

document.getElementById("rock-button").addEventListener("click", function() { initiateGameTurn(CHOICES.ROCK); });
document.getElementById("paper-button").addEventListener("click", function() { initiateGameTurn(CHOICES.PAPER); });
document.getElementById("scissors-button").addEventListener("click", function() { initiateGameTurn(CHOICES.SCISSORS); });

function initiateGameTurn(playerChoice) {
    let cpuChoice = Math.floor(Math.random() * 3); //from 0 to 2

    setIcons(playerChoice, cpuChoice);

    let result = getResult(playerChoice, cpuChoice);
    if (result == RESULTS.WIN) {
        player_score++;
        player_score_text.innerHTML = String(player_score);
    } else if (result == RESULTS.LOOSE) {
        cpu_score++;
        cpu_score_text.innerHTML = String(cpu_score);
    }
}

function getResult(playerChoice, cpuChoice) {
    if (playerChoice == CHOICES.ROCK) {
        if (cpuChoice == CHOICES.SCISSORS) return RESULTS.WIN;
        else if (cpuChoice == CHOICES.PAPER) return RESULTS.LOOSE;
    } else if (playerChoice == CHOICES.PAPER) {
        if (cpuChoice == CHOICES.ROCK) return RESULTS.WIN;
        else if (cpuChoice == CHOICES.SCISSORS) return RESULTS.LOOSE;
    } else if (playerChoice == CHOICES.SCISSORS) {
        if (cpuChoice == CHOICES.PAPER) return RESULTS.WIN;
        else if (cpuChoice == CHOICES.ROCK) return RESULTS.LOOSE;
    }

    return CHOICES.DRAW;
}

function setIcons(playerChoice, cpuChoice) {
    switch(playerChoice) {
        case CHOICES.ROCK:
            player_slot.innerHTML = "✊";
            break;
        case CHOICES.PAPER:
            player_slot.innerHTML = "✋";
            break;
        case CHOICES.SCISSORS:
            player_slot.innerHTML = "✌️";
            break;
    }
    switch(cpuChoice) {
        case CHOICES.ROCK:
            cpu_slot.innerHTML = "✊";
            break;
        case CHOICES.PAPER:
            cpu_slot.innerHTML = "✋";
            break;
        case CHOICES.SCISSORS:
            cpu_slot.innerHTML = "✌️";
            break;
    }
}