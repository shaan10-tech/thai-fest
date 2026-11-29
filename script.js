const envelope = document.querySelector(".envelope");
const openButton = document.querySelector(".open-btn");

openButton.addEventListener("click", function() {
    envelope.classList.toggle("open");
});
