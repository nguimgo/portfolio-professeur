// Effet d’écriture pour le titre
document.addEventListener("DOMContentLoaded", function () {
    const text = "Bienvenue sur mon portfolio académique";
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            document.getElementById("typing").innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    typeWriter();
});
