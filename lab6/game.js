/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let results = []; 

function startGame() {
    let nameInput = document.getElementById("playerName").value.trim();

    if (nameInput === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;
    document.getElementById("welcomeMsg").innerHTML = "Welcome, " + nameInput + "!";
    document.getElementById("startTime").innerHTML = "Game started on: " + new Date();
}

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

function playRound(playerChoice) {
    // Prevent playing before clicking Start Game
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();

    document.getElementById("playerImg").src = playerChoice + ".webp";
    document.getElementById("computerImg").src = computerChoice + ".webp";

    let outcome = "";
    let resultElement = document.getElementById("result");

    if (playerChoice === computerChoice) {
        outcome = "Draw";
        draws++;
        resultElement.innerHTML = "It's a Draw!";
        resultElement.style.color = "grey";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        outcome = "Win";
        wins++;
        resultElement.innerHTML = "You Win!";
        resultElement.style.color = "green";
    } else {
        outcome = "Lose";
        losses++;
        resultElement.innerHTML = "You Lose!";
        resultElement.style.color = "red";
    }
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    results.push(outcome);
    let roundNumber = results.length;
    let historyBody = document.getElementById("historyBody");

    historyBody.innerHTML +=
        "<tr>" +
            "<td>" + roundNumber + "</td>" +
            "<td>" + playerChoice.toUpperCase() + "</td>" +
            "<td>" + computerChoice.toUpperCase() + "</td>" +
            "<td>" + outcome + "</td>" +
        "</tr>";
}

function showSummary() {
    let totalRounds = results.length;

    if (totalRounds === 0) {
        document.getElementById("summaryText").innerHTML = "No rounds played yet.";
        return;
    }
    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }
    let winPercentage = Math.round((winCount / totalRounds) * 100);
    document.getElementById("summaryText").innerHTML =
        "You played " + totalRounds + " rounds and won " + winPercentage + "%.";
}
function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    results = [];

    document.getElementById("wins").innerHTML = "0";
    document.getElementById("losses").innerHTML = "0";
    document.getElementById("draws").innerHTML = "0";
    document.getElementById("result").innerHTML = "";
    document.getElementById("summaryText").innerHTML = "";
    document.getElementById("historyBody").innerHTML = "";
    // Reset default images to rock.webp
    document.getElementById("playerImg").src = "rock.webp";
    document.getElementById("computerImg").src = "rock.webp";
}
