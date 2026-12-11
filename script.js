
const surpriseBtn = document.getElementById("surpriseBtn");

const surprise = document.getElementById("surprise");

surpriseBtn.addEventListener("click", function() {

    surprise.classList.toggle("hidden");

    if (surprise.classList.contains("hidden")) {
        surpriseBtn.textContent = "Open your surprise 💌";
    } else {
        surpriseBtn.textContent = "Close your letter ♡";
    }

});
