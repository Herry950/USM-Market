//cette fonction va filtrer les produits en fonction de la catégorie sélectionnée
async function filtrerProduits(categorieChoisie) {
    // Mettre à jour l'apparence des boutons
    const boutons = document.querySelectorAll('.btn-cat');
    boutons.forEach(btn => btn.classList.remove('active'));
    // (Ajouter la classe active sur le bouton cliqué si besoin)

    const container = document.getElementById('products-container');
    container.innerHTML = "Chargement...";

    let query = window.itUSM.from('produits').select('*');

    // Si on choisit une porte spécifique, on filtre
    if (categorieChoisie !== 'Tous') {
        query = query.eq('categorie', categorieChoisie);
    }

    const { data: produits, error } = await query;

    if (error) {
        console.error("Erreur:", error);
        return;
    }

    container.innerHTML = ""; 
    produits.forEach(item => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${item.imahe_url || 'https://via.placeholder.com/150'}" class="product-image">
                <div class="product-info">
                    <div class="product-price">${item.prix}$</div>
                    <div class="product-name">${item.nom}</div>
                    <a href="https://wa.me/${item.vendeur_whatsapp}?text=Salut, je veux commander : ${item.nom}" 
                       class="btn-buy" target="_blank">Commander</a>
                </div>
            </div>`;
    });
}