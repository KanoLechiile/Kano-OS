const nextMove = document.getElementById("next-move");

const hour = new Date().getHours();

if (hour < 12) {
    nextMove.textContent = "Start the day strong. Choose your first win.";
} 
else if (hour < 18) {
    nextMove.textContent = "Build momentum. Complete your next important action.";
} 
else {
    nextMove.textContent = "Reflect, reset, and prepare for tomorrow.";
}