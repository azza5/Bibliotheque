
let panier = [];


// Fonction pour ajouter un livre dans le panier
function AjoutPanier(titre, prix) {
    const livre = panier.find((i) => i.titre === titre);
    if (livre) {
        livre.quantité += 1;
    } else {
        panier.push({ titre, prix, quantité: 1 });
    }
    alert(`${titre} a été ajouté au panier.`); 
    MajPanier();
} 

 
// Fonction pour mettre à jour l'affichage du panier
function MajPanier() {
    const articlesPanier = document.getElementById('Article');
    const totalPrix = document.getElementById('PrixTotal');

    
    articlesPanier.innerHTML = '';

    // total
    const total = panier.reduce((sum, livre) => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.innerHTML = `${livre.titre} - ${livre.quantité} x ${livre.prix}€ 
                        <button class="btn btn-sm btn-danger" data-titre="${livre.titre}">Supprimer</button>`;
        articlesPanier.appendChild(li);

      
        li.querySelector('button').addEventListener('click', () => SupprimerArticle(livre.titre));

        return sum + (livre.prix * livre.quantité);  // Calcul du total
    }, 0);

    
    totalPrix.textContent = total.toFixed(2);  
}

// supprimer
function SupprimerArticle(titre) {
   
    const index = panier.findIndex((article) => article.titre === titre);

 
    if (index !== -1) {
        panier.splice(index, 1); 
        MajPanier(); 
    }
}


// Fonction d'affichage/masquage de texte
function afficherMasquer(id) {
    var points = document.getElementById("point" + id);
    var moreText = document.getElementById("more" + id);
    var btnText = document.getElementById("myBtn" + id);

    if (moreText.style.display === "none") {
        moreText.style.display = "inline";
        points.style.display = "none";
        btnText.innerHTML = "Voir moins";
    } else {
        moreText.style.display = "none";
        points.style.display = "inline";
        btnText.innerHTML = "Voir plus";
    }
}

// Fonction pour vider le panier
function ViderPanier() {
    panier.length = 0; 
    MajPanier(); 
}


document.getElementById('cancel-order-btn').addEventListener('click', () => {
    const modal = new bootstrap.Modal(document.getElementById('confirmAnnulation'));
    modal.show(); 
});


document.getElementById('confirmAnnulationBtn').addEventListener('click', () => {
    ViderPanier();

    // Fermer la modale 
    const modal = bootstrap.Modal.getInstance(document.getElementById('confirmAnnulation'));
    modal.hide(); //supprimer le modal 


});
