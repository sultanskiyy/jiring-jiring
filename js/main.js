let inputTime = document.getElementById("time");
let audio = document.getElementById("audio");
let stopBtn = document.getElementById("stop");
let continueBtn = document.getElementById("continue");

let sekundamer = setInterval(() => {
    let date = new Date();

    let h = String(date.getHours()).padStart(2, "0");
    let m = String(date.getMinutes()).padStart(2, "0");

    let currentTime = `${h}:${m}`;

    if (inputTime.value === currentTime) {
        audio.play();
    }
}, 1000);


stopBtn.addEventListener("click", function () {
    clearInterval(sekundamer)
    audio.pause();
});


continueBtn.addEventListener("click", function () {
    audio.play();
});
