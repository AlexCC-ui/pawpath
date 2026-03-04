// Select toggle button
const toggleButton = document.getElementById("modeToggle");

// Add click event listener
toggleButton.addEventListener("click", function () {

    // Toggle dark-mode class on body
    document.body.classList.toggle("dark-mode");

});