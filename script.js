let userScore = 0;
let cpuScore = 0;
let playerName = "";
let gameOver = false;
let userChoiceHistory = []; 
let cpuChoiceHistory = [];

function startGame() {
    const input = document.getElementById('username-input').value;
    if (input.trim() === "") { alert("İsim yaz kanka!"); return; }
    
    playerName = input;
    document.getElementById('display-name').innerText = playerName;
    document.getElementById('label-user').innerText = playerName;
    
    // Geçmiş tablosu başlığı: İSİM SİKEN (BÜYÜK HARF)
    document.getElementById('history-cpu-header').innerText = playerName.toUpperCase() + " SİKEN";

    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'flex';
}

function play(userChoice) {
    if (gameOver) return;

    if (userChoiceHistory.length >= 2 && 
        userChoiceHistory[userChoiceHistory.length - 1] === userChoice && 
        userChoiceHistory[userChoiceHistory.length - 2] === userChoice) {
        alert("Üst üste 3 kere aynı şeyi seçemezsin kanka!");
        return;
    }

    const choices = ['tas', 'kagit', 'makas'];
    let cpuChoice;

    // ZORLAŞTIRILMIŞ CPU
    do {
        if (Math.random() < 0.4 && userChoiceHistory.length > 0) {
            const lastUserMove = userChoiceHistory[userChoiceHistory.length - 1];
            if(lastUserMove === 'tas') cpuChoice = 'kagit';
            else if(lastUserMove === 'kagit') cpuChoice = 'makas';
            else cpuChoice = 'tas';
        } else {
            const randomIndex = window.crypto.getRandomValues(new Uint32Array(1))[0] % 3;
            cpuChoice = choices[randomIndex];
        }
    } while (cpuChoiceHistory.length >= 2 && 
             cpuChoiceHistory[cpuChoiceHistory.length - 1] === cpuChoice && 
             cpuChoiceHistory[cpuChoiceHistory.length - 2] === cpuChoice);

    userChoiceHistory.push(userChoice);
    cpuChoiceHistory.push(cpuChoice);
    
    document.getElementById('cpu-selection-box').innerHTML = `<img src="${cpuChoice}.png" alt="CPU">`;

    let res = "";
    if (userChoice === cpuChoice) {
        res = "Berabere";
    } else if (
        (userChoice === 'tas' && cpuChoice === 'makas') ||
        (userChoice === 'kagit' && cpuChoice === 'tas') ||
        (userChoice === 'makas' && cpuChoice === 'kagit')
    ) {
        userScore++;
        res = "Sen";
    } else {
        cpuScore++;
        res = "Sikildin";
    }

    updateUI(res, userChoice, cpuChoice);
    checkWinner();
}

function updateUI(res, uChoice, cChoice) {
    document.getElementById('user-score').innerText = userScore;
    document.getElementById('cpu-score').innerText = cpuScore;
    
    const statusMsg = (res === "Berabere") ? "Berabere!" : (res === "Sen" ? "Bu tur senin!" : "Bilgisayar kaptı!");
    document.getElementById('round-result').innerText = statusMsg;

    const tbody = document.getElementById('history-body');
    const row = `<tr>
                    <td style="text-transform: uppercase; font-weight: bold;">${uChoice}</td>
                    <td style="text-transform: uppercase;">${cChoice}</td>
                    <td style="font-weight: bold; color: ${res === 'Sen' ? '#2ecc71' : (res === 'Sikildin' ? '#e74c3c' : '#f1c40f')}">${res}</td>
                 </tr>`;
    tbody.innerHTML = row + tbody.innerHTML;
}

function checkWinner() {
    if (userScore === 3 || cpuScore === 3) {
        gameOver = true;
        const finalArea = document.getElementById('final-result-area');
        const finalImg = document.getElementById('final-image');
        const finalSub = document.getElementById('final-subtext');

        finalArea.style.display = "flex";

        if (userScore === 3) {
            document.getElementById('round-result').innerHTML = `<span style="color: #2ecc71">KAZANDIN!</span>`;
            finalImg.src = "kazandin.png";
            finalSub.innerText = `${playerName} Kupanı Al 🏆 Götüne Sok`;
        } else {
            document.getElementById('round-result').innerHTML = `<span style="color: #e74c3c">KAYBETTİN!</span>`;
            finalImg.src = "kaybettin.png";
            finalSub.innerHTML = `${playerName} Nah Kazanırsın Bir Daha Dene <span onclick="resetGame()" style="cursor:pointer;">🔄</span>`;
        }
        document.getElementById('reset-btn').style.display = "inline-block";
    }
}

function resetGame() {
    userScore = 0; cpuScore = 0; gameOver = false;
    userChoiceHistory = []; cpuChoiceHistory = [];
    document.getElementById('user-score').innerText = "0";
    document.getElementById('cpu-score').innerText = "0";
    document.getElementById('history-body').innerHTML = "";
    document.getElementById('round-result').innerText = "Hamleni Yap!";
    document.getElementById('cpu-selection-box').innerText = "?";
    document.getElementById('final-result-area').style.display = "none";
    document.getElementById('reset-btn').style.display = "none";
}