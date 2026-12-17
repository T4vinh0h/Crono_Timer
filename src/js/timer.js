const days = document.querySelector(".dd")
const hours = document.querySelector(".hh")
const minutes = document.querySelector(".mm");
const segonds = document.querySelector(".ss");
const mileseconds = document.querySelector(".ml");
    const btnStart = document.querySelector("#startTimer");
    const btnPause = document.querySelector("#pauseTimer");
    const btnReturn = document.querySelector("#returnTimer");
    const btnDefine = document.querySelector("#defineTimer");
    const btnReset = document.querySelector("#resetTimer");
    const btnPrint = document.querySelector("#printTimer");
    
    let over_time = document.getElementById("display_numbers");
    let timeTracker;
    
    function startTimer() {
    // Evita criar múltiplos intervalos se clicar em iniciar várias vezes
    if (!timeTracker) {
        timeTracker = setInterval(showTime, 10);
    }
}

    function showTime() {
        
    console.log(new Date().toLocaleTimeString());
}

// 4. Inicialização dos Eventos
function initEventListeners() {
    btnStart.addEventListener("click", startTimer);
    // btnPause.addEventListener("click", pauseTimer);
    // btnReturn.addEventListener("click", returnTimer);
    // btnDefine.addEventListener("click", defineTimer);
    // btnReset.addEventListener("click", resetTimer);
    // btnPrint.addEventListener("click", printTimer);
}
initEventListeners();