const years = document.querySelector("#yy");
const days = document.querySelector("#dd");
const hours = document.querySelector("#hh");
const minutes = document.querySelector("#mm");
const seconds = document.querySelector("#ss");
const milliseconds = document.querySelector("#ml");

const btnStart = document.querySelector("#startTimer");
const btnPause = document.querySelector("#pauseTimer");
const btnReturn = document.querySelector("#returnTimer");
const btnReset = document.querySelector("#resetTimer");
const btnPrint = document.querySelector("#printTimer");
const listaHistorico = document.querySelector("#listaHistorico");
const btnDefine = document.querySelector("#defineTimer");

const displayClock = document.querySelector(".display_clock");
const dialNumbers = document.querySelectorAll(".dial_numbers");

let timeTracker = null;
let tempoAcumulado = 0;
let click;

// Função para controlar visibilidade dos botões conforme estado
function updateButtonState(state) {
    btnStart.classList.remove("hidden");
    btnPause.classList.remove("hidden");
    btnReset.classList.remove("hidden");
    btnPrint.classList.remove("hidden");

    switch(state) {
        case "initial":
            btnPause.classList.add("hidden");
            btnReset.classList.add("hidden");
            btnPrint.classList.add("hidden");
            btnStart.textContent = "INICIAR";
            break;
        case "running":
            btnStart.classList.add("hidden");
            btnPause.textContent = "PAUSAR";
            break;
        case "paused":
            btnPause.classList.add("hidden");
            btnStart.textContent = "RETOMAR";
            break;
    }
}

function calcular(totalms) {
    const msCalc = totalms % 1000;
    const secCalc = Math.floor(totalms / 1000) % 60;
    const minCalc = Math.floor(totalms / 60000) % 60;
    const hrCalc = Math.floor(totalms / 3600000) % 24;
    const dayCalc = Math.floor(totalms / 86400000) % 30;
    const yearCalc = Math.floor(totalms / 31536000000);
    return {
        year: yearCalc,
        days: dayCalc,
        hours: hrCalc,
        minutes: minCalc,
        seconds: secCalc,
        milliseconds: msCalc
    };
}

    function showTime() {
        const tempoDecorrido = tempoAcumulado + (Date.now() - click);
        const calculoDevolvido = calcular(tempoDecorrido);
            milliseconds.textContent = calculoDevolvido.milliseconds.toString().padStart(3, "0");
            seconds.textContent = calculoDevolvido.seconds.toString().padStart(2, "0");
            minutes.textContent = calculoDevolvido.minutes.toString().padStart(2, "0");
            hours.textContent = calculoDevolvido.hours.toString().padStart(2, "0");
            days.textContent = calculoDevolvido.days.toString().padStart(2, "0");
            years.textContent = calculoDevolvido.year.toString().padStart(2, "0");
    }

    function startTimer() {
        // Evita criar múltiplos intervalos se clicar em iniciar várias vezes
    if (!timeTracker) {
        click = Date.now();
        timeTracker = setInterval(showTime, 10);
        updateButtonState("running");
         // Conferir se logica esta correta no DevTools:
         console.log("▶️ INICIOU/RETOMOU | click:", click, "| tempoAcumulado:", tempoAcumulado);
    }
}

    function pauseTimer() {
        if (timeTracker) {
            clearInterval(timeTracker);
            timeTracker = null;
            updateButtonState("paused");
            tempoAcumulado += (Date.now() - click);
        }
          // Conferir se logica esta correta no DevTools:
        console.log("⏸️ PAUSOU | timeTracker:", timeTracker, "| tempoAcumulado total (ms):", tempoAcumulado);
    }

    
    function printTimer() {
        const tempoAtual = timeTracker
        ? tempoAcumulado + (Date.now() - click)
        : tempoAcumulado;
        const calculoDevolvido = calcular(tempoAtual);
        const listaHist = document.createElement("li");
            listaHist.textContent = [
                calculoDevolvido.year.toString().padStart(2, "0"),
                calculoDevolvido.days.toString().padStart(2, "0"),
                calculoDevolvido.hours.toString().padStart(2, "0"),
                calculoDevolvido.minutes.toString().padStart(2, "0"),
                calculoDevolvido.seconds.toString().padStart(2, "0")
            ].join(":") + "." + calculoDevolvido.milliseconds.toString().padStart(3, "0");
            listaHistorico.appendChild(listaHist);
          // Conferir se logica esta correta no DevTools:
        console.log("🚩 MARCOU | Rodando?:", Boolean(timeTracker), "| ms:", tempoAtual, "| Texto:", listaHist.textContent);
    }

    function clearTimer() {
        clearInterval(timeTracker);
        timeTracker = null;
        tempoAcumulado = 0;
          // Reseta os números exibidos na tela
        milliseconds.textContent = "000";
        seconds.textContent = "00";
        minutes.textContent = "00";
        hours.textContent = "00";
        days.textContent = "00";
        years.textContent = "00";
          // Volta o texto do botão principal ao estado inicial
        updateButtonState("initial");
        listaHistorico.innerHTML = "";
          // Conferir se logica esta correta no DevTools:
        console.log("🔄 ZEROU | timeTracker:", timeTracker, "| tempoAcumulado:", tempoAcumulado, "| Itens na lista:", listaHistorico.children.length);
    }
    function defineTimer() {
        
    }
        // 4. Inicialização dos Eventos
function initEventListeners() {
    btnStart.addEventListener("click", startTimer);
    btnPause.addEventListener("click", pauseTimer);
    btnReset.addEventListener("click", clearTimer);
    btnPrint.addEventListener("click", printTimer);
    btnDefine.addEventListener("click", defineTimer);
}

// Inicializa no estado inicial
updateButtonState("initial");
initEventListeners();