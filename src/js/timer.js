const days = window.document.querySelector("#display_dd");
const hours = window.document.querySelector("#display_hh");
const minutes = window.document.querySelector("#display_mm");
const segunds = window.document.querySelector("#display_ss");
const milisegunds = window.document.querySelector("#display_ml");
    const btnStart = document.querySelector("#startTimer");
    const btnPause = document.querySelector("#pauseTimer");
    const btnReturn = document.querySelector("#returnTimer");
    const btnDefine = document.querySelector("#defineTimer");
    const btnReset = document.querySelector("#resetTimer");
    const btnPrint = document.querySelector("#printTimer");

    let timeTracker = null;

function showTime() {
    // Lógica de atualização do display aqui
    console.log(new Date().toLocaleTimeString());
}

function startTimer() {
    // Evita criar múltiplos intervalos se clicar em iniciar várias vezes
    if (!timeTracker) {
        timeTracker = setInterval(showTime, 1000);
    }
}

// 4. Inicialização dos Eventos
function initEventListeners() {
    btnStart.addEventListener("click", startTimer);
    btnPause.addEventListener("click", pauseTimer);
    btnReturn.addEventListener("click", returnTimer);
    btnDefine.addEventListener("click", defineTimer);
    btnReset.addEventListener("click", resetTimer);
    btnPrint.addEventListener("click", printTimer);
}
