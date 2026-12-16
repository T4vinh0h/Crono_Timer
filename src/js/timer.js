const days = document.querySelector("#display_dd");
const hours = document.querySelector("#display_hh");
const minutes = document.querySelector("#display_mm");
const segunds = document.querySelector("#display_ss");
const milisegunds = document.querySelector("#display_ml");

const TimeTracker = Date.now();

function initEventListeners() {
    startTimer.addEventListener("onclick", startbtn);
    pauseTimer.addEventListener("onclick", pausebtn);
    returnTimer.addEventListener("onclick", returnbtn);
    defineTimer.addEventListener("onclick", definebtn);
    resetTimer.addEventListener("onclick", resetbtn);
    printTimer.addEventListener("onclick", printbtn);
    
}
initEventListeners();
