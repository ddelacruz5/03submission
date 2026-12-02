// Accordion (Lesson 23): the same toggle pattern as CS #15/#16 and Lessons 18 and 20.
// Every .toggle-btn (an <h3> with a <button> inside) opens or closes the panel right after it.

const toggleButtons = document.querySelectorAll(".toggle-btn");

toggleButtons.forEach((toggleButton) => {
    toggleButton.addEventListener("click", function (event) {
        event.stopPropagation();
        this.nextElementSibling.classList.toggle("expanded");
    });
});

// Modal window: opens 3 seconds after the page loads, closes with the Close button.
const myModal = document.querySelector(".modal");

window.addEventListener("load", function () {
    setTimeout(function open() {
        myModal.style.display = "flex";
        document.body.style.overflow = "hidden";
    }, 3000);
});

document.getElementById("close").addEventListener("click", function () {
    myModal.style.display = "none";
    document.body.style.overflow = "visible";
});

// README: every link opens the modal too (forEach pattern from Lesson 23).
const modalLinks = document.querySelectorAll('a[href="#signup-modal"]');

modalLinks.forEach((modalLink) => {
    modalLink.addEventListener("click", function () {
        myModal.style.display = "flex";
        document.body.style.overflow = "hidden";
    });
});
