let panier = [];

function toggleDetails(elementId, buttonElement) {
  const detailsBox = document.getElementById(elementId);

  if (detailsBox.style.display === "block") {
    detailsBox.style.display = "none";
    buttonElement.textContent = "Détails";
  } else {
    detailsBox.style.display = "block";
    buttonElement.textContent = "Masquer";
  }
}

function acheter(nomProduit, prixProduit) {
  const produitExistant = panier.find((item) => item.nom === nomProduit);

  if (produitExistant) {
    produitExistant.quantite++;
  } else {
    panier.push({
      nom: nomProduit,
      prix: prixProduit,
      quantite: 1,
    });
  }

  mettreAJourPanier();
  alert(
    `🎉 Excellent choix ! Le produit "${nomProduit}" a été ajouté avec succès à votre panier.`,
  );
}

function mettreAJourPanier() {
  let totalCount = 0;
  let totalPrix = 0;
  const container = document.getElementById("cart-items-container");

  container.innerHTML = "";

  if (panier.length === 0) {
    container.innerHTML =
      '<p class="empty-cart-msg">Votre panier est vide.</p>';
  } else {
    panier.forEach((item) => {
      totalCount += item.quantite;
      totalPrix += item.prix * item.quantite;

      const itemHTML = `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.nom}</h4>
                        <p>Quantité : ${item.quantite} x ${item.prix} €</p>
                    </div>
                    <div class="cart-item-price">
                        ${(item.prix * item.quantite).toFixed(2)} €
                    </div>
                </div>
            `;
      container.innerHTML += itemHTML;
    });
  }

  document.getElementById("cart-count").textContent = totalCount;
  document.getElementById("cart-total-price").textContent =
    totalPrix.toFixed(2);
}

function toggleCartModal() {
  const modal = document.getElementById("cart-modal");
  if (modal.style.display === "block") {
    modal.style.display = "none";
  } else {
    modal.style.display = "block";
  }
}

function viderPanier() {
  panier = [];
  mettreAJourPanier();
}

function commander() {
  if (panier.length === 0) {
    alert("⚠️ Votre panier est vide !");
  } else {
    alert("🎉 Commande validée avec succès ! Merci pour votre confiance.");
    viderPanier();
    toggleCartModal();
  }
}
