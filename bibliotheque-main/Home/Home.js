document.addEventListener("DOMContentLoaded", () => {
    console.log("Bienvenue sur Ma Bibliothèque en Ligne");

    // Gestion des clics pour la navigation
    document.querySelectorAll(".nav-link").forEach(link =>
        link.addEventListener("click", () =>
            console.log(`Navigation vers: ${link.textContent}`)
        )
    );

    // Bouton "Explorer les Livres"
    const exploreButton = document.querySelector("a[href='#books']");
    if (exploreButton) {
        exploreButton.addEventListener("click", () => {
            alert("Découvrons les livres disponibles !");
        });
    }
});
