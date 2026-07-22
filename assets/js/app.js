const hour = new Date().getHours();


// Greeting
const greeting = document.getElementById("greeting");

if (hour < 12) {
    greeting.textContent = "Good morning, Kano.";
}
else if (hour < 18) {
    greeting.textContent = "Good afternoon, Kano.";
}
else {
    greeting.textContent = "Good evening, Kano.";
}


// Next Move
const nextMove = document.getElementById("next-move");

if (hour < 12) {
    nextMove.textContent = "Start the day strong. Choose your first win.";
}
else if (hour < 18) {
    nextMove.textContent = "Build momentum. Complete your next important action.";
}
else {
    nextMove.textContent = "Reflect, reset, and prepare for tomorrow.";
}


//Mode
const mode = document.getElementById("mode");


// Load saved mode
const savedMode = localStorage.getItem("kanoMode");

if (savedMode) {
    mode.value = savedMode;
}


// Change mode
mode.addEventListener("change", function() {

    localStorage.setItem("kanoMode", mode.value);


    if (mode.value === "school") {
        nextMove.textContent = "Maintain your foundations. Focus on your studies.";
    }

    else {
        nextMove.textContent = "Build yourself. Learn, grow, and explore.";
    }

});