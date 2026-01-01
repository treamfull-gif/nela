let current = 0;
const pages = document.querySelectorAll(".page");

function showPage(index) {
    pages.forEach(page => page.classList.remove("active"));
    pages[index].classList.add("active");
}

function nextPage() {
    if (current < pages.length - 1) {
        current++;
        showPage(current);
    }
}

function prevPage() {
    if (current > 0) {
        current--;
        showPage(current);
    }
}

/* Asegura que siempre inicie en la primera */
window.onload = () => {
    current = 0;
    showPage(current);
};
