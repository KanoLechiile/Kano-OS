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