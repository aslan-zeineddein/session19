 const buttons = document.querySelectorAll(".btn");
        const startBtn = document.getElementById("startBtn");
        const statusEl = document.getElementById("status");
        const nameEl = document.getElementById("name");
        let sequence = [];
        let playerSequence = [];
        let level = 0;

        let playerName = "";
        window.addEventListener("DOMContentLoaded", () => {
            playerName = prompt("Enter your name:") || "Player";
            nameEl.textContent = playerName;
        });

        function playSound(color) {
            const greenSound = new Audio("green.mp3");
            const redSound = new Audio("red.mp3");
            const yellowSound = new Audio("yellow.mp3");
            const blueSound = new Audio("blue.mp3");

            if (color === "green") greenSound.play();
            if (color === "red") redSound.play();
            if (color === "yellow") yellowSound.play();
            if (color === "blue") blueSound.play();
        }

        function flashButton(color) {
            const btn = document.querySelector(`.${color}`);
            btn.classList.add("active");
            playSound(color);
            setTimeout(() => btn.classList.remove("active"), 400);
        }

        function nextRound() {
            playerSequence = [];
            level++;
            statusEl.textContent = `Lvl : ${level}`;
            document.getElementById("cotation").style.visibility = "hidden";
            const randomColor = ["green", "red", "yellow", "blue"][Math.floor(Math.random() * 4)];
            sequence.push(randomColor);
            playSequence();

        }

        function playSequence() {
            sequence.forEach((color, index) => {
                setTimeout(() => flashButton(color), (index + 1) * 800);
            });
        }

        function handleClick(e) {
            const color = e.target.dataset.color;
            playerSequence.push(color);
            flashButton(color);


            const wrongSound = new Audio("wrong.mp3");
            if (playerSequence[playerSequence.length - 1] !== sequence[playerSequence.length - 1]) {
                wrongSound.play();
                document.getElementById("cotation").textContent = `You lost Lvl: ${level - 1}`;
                document.getElementById("cotation").style.visibility = "visible";
                setButtonsEnabled(false);
                setTimeout(() => {
                    document.getElementById("cotation").style.visibility = "hidden";
                    startBtn.textContent = "Start!"
                    startBtn.disabled = false;
                }, 1500);
                sequence = [];
                playerSequence = [];
                level = 0;
                statusEl.textContent = `Lvl : ${level}`;
                return;
            }


            if (playerSequence.length === sequence.length) {
                setTimeout(() => {
                    document.getElementById("cotation").textContent = `You won Lvl: ${level}`;
                    document.getElementById("cotation").style.visibility = "visible";
                    setTimeout(() => {
                        document.getElementById("cotation").style.visibility = "hidden";
                        nextRound();
                    }, 1500);
                }, 1000);
            }
        }
        startBtn.addEventListener("click", () => {
            startBtn.textContent = "...";
            startBtn.disabled = true;
            setButtonsEnabled(true); 
            sequence = [];
            playerSequence = [];
            level = 0;
            nextRound();
        });
        function setButtonsEnabled(enabled) {
            buttons.forEach(btn => {
                btn.style.pointerEvents = enabled ? "auto" : "none";
                btn.style.opacity = enabled ? "0.8" : "0.4";
            });
        }

        setButtonsEnabled(false);
        buttons.forEach(btn => btn.addEventListener("click", handleClick));