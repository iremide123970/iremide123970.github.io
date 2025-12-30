// Show welcome message when page loads
window.onload = function () {
    alert("Welcome to my site!");
    document.getElementById("year").textContent = new Date().getFullYear();
};

// Change intro text when button is clicked
function changeText() {
    document.getElementById("intro-text").textContent =
        "Aspiring Software Engineer";
}
