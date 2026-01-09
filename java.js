// Scroll to services
document.getElementById("scrollBtn").addEventListener("click", () => {
    document.querySelector(".services").scrollIntoView({
        behavior: "smooth"
    });
});

// Modal
function openModal() {
    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// Form validation
function submitForm() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let msg = document.getElementById("msg");

    if (name === "" || phone === "") {
        msg.style.color = "red";
        msg.textContent = "Iltimos, barcha maydonlarni to‘ldiring!";
    } else {
        msg.style.color = "green";
        msg.textContent = "So‘rovingiz yuborildi! Tez orada bog‘lanamiz.";
    }
}

// Close modal on outside click
window.onclick = function(e) {
    let modal = document.getElementById("modal");
    if (e.target === modal) {
        modal.style.display = "none";
    }
}
