//DARK MODE TOGGLE
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}


//DIGITAL CLOCK
function updateClock() {
    const clock = document.getElementById("digitalClock");
    if (clock) {
        const currentTime = new Date();
        clock.textContent = currentTime.toLocaleTimeString();
    }
}

//Update the clock every second
setInterval(updateClock, 1000);
updateClock();


//CHARACTER COUNTER
const messageBox = document.getElementById("messageBox");
const characterCount = document.getElementById("characterCount");
if (messageBox && characterCount) {
    messageBox.addEventListener("input", function() {
        const totalCharacters = messageBox.value.length;
        characterCount.textContent =
            "Characters typed: " + totalCharacters;
    });
}


//SHOW / HIDE CONTENT
function toggleContent() {
    const extraContent = document.getElementById("extraContent");
    if (extraContent.style.display === "none") {
        extraContent.style.display = "block";
    } else {
        extraContent.style.display = "none";
    }
}


//WELCOME MESSAGE
function displayWelcomeMessage() {
    const welcomeMessage = document.getElementById("welcomeMessage");
    if (!welcomeMessage) return;
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
        welcomeMessage.textContent = "Good Morning! Welcome to my website.";
    } else if (currentHour < 18) {
        welcomeMessage.textContent = "Good Afternoon! Welcome to my website.";
    } else {
        welcomeMessage.textContent = "Good Evening! Welcome to my website.";
    }
}
displayWelcomeMessage();