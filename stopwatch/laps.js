
window.onload = function () {

    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");
    const tens = document.getElementById("tens");

    const startBtn = document.getElementById("start-btn");
    const stopBtn = document.getElementById("stop-btn");
    const resetBtn = document.getElementById("reset-btn");

    const lapTime = document.getElementById("lap-time");
    const laps = document.getElementById("laps");

    let minutesSet = 0;
    let secondsSet = 0;
    let tensSet = 0;

    let Interval = null;

    // START BUTTON
    startBtn.onclick = function () {

        // Prevent multiple intervals
        if (Interval !== null) return;

        Interval = setInterval(startTimer, 10);

        lapTime.classList.add("dimming-effect");
    };

    // STOP BUTTON
    stopBtn.onclick = function () {

        clearInterval(Interval);
        Interval = null;

        lapTime.classList.remove("dimming-effect");

        // Create a lap
        const li = document.createElement("li");

        li.innerHTML = `Lap: ${minutes.innerHTML}:${seconds.innerHTML},${tens.innerHTML}`;

        laps.appendChild(li);
    };

    // RESET BUTTON
    resetBtn.onclick = function () {

        clearInterval(Interval);
        Interval = null;

        minutesSet = 0;
        secondsSet = 0;
        tensSet = 0;

        minutes.innerHTML = "00";
        seconds.innerHTML = "00";
        tens.innerHTML = "00";

        laps.innerHTML = "";

        lapTime.classList.remove("dimming-effect");
    };

    // TIMER FUNCTION
    function startTimer() {

        tensSet++;

        // Hundredths of a second
        tens.innerHTML = tensSet < 10 ? "0" + tensSet : tensSet;

        if (tensSet > 99) {

            tensSet = 0;
            tens.innerHTML = "00";

            secondsSet++;

            seconds.innerHTML =
                secondsSet < 10 ? "0" + secondsSet : secondsSet;
        }

        // Seconds
        if (secondsSet > 59) {

            secondsSet = 0;
            seconds.innerHTML = "00";

            minutesSet++;

            minutes.innerHTML =
                minutesSet < 10 ? "0" + minutesSet : minutesSet;
        }
    };

};
