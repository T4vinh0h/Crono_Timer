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

    function startTimer() {
        // Evita criar múltiplos intervalos se clicar em iniciar várias vezes
    if (!timeTracker) {
        click = Date.now() 
        timeTracker = setInterval(showTime, 10);
    }
}


    function showTime() {
        const tempoDecorrido = Date.now() - click;
        const calculoDevolvido = calcular(tempoDecorrido);
    console.log(new Date().toLocaleTimeString());
    console.log(tempoDecorrido);
    console.log(calculoDevolvido);
    milliseconds.textContent = calculoDevolvido.milliseconds;
    seconds.textContent = calculoDevolvido.seconds;
    minutes.textContent = calculoDevolvido.minutes;
    hours.textContent = calculoDevolvido.hours;
    days.textContent = calculoDevolvido.days;
}

    function pauseTimer() {
        clearInterval(timeTracker);
    }

// 4. Inicialização dos Eventos
function initEventListeners() {
    btnStart.addEventListener("click", startTimer);
    btnPause.addEventListener("click", pauseTimer);
    // btnReturn.addEventListener("click", returnTimer);
    // btnDefine.addEventListener("click", defineTimer);
    // btnReset.addEventListener("click", resetTimer);
    // btnPrint.addEventListener("click", printTimer);
}
initEventListeners();