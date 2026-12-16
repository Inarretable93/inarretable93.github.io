// ===== Menu pour téléphone =====
const burger = document.getElementById("burger"); // Récupère le bouton Menu
const menu = document.getElementById("menu"); // Récupère la liste des liens

burger.addEventListener("click", function () { // Quand on clique sur Menu
  const ouvert = menu.classList.toggle("ouvert"); // Ouvre ou ferme le menu
  burger.setAttribute("aria-expanded", ouvert); // Informe les lecteurs d'écran
}); // Fin du clic

menu.querySelectorAll("a").forEach(function (lien) { // Pour chaque lien du menu
  lien.addEventListener("click", function () { // Quand on clique dessus
    menu.classList.remove("ouvert"); // Referme le menu
    burger.setAttribute("aria-expanded", "false"); // Met à jour l'information
  }); // Fin du clic
}); // Fin de la boucle

// ===== Bouton START =====
document.getElementById("start").addEventListener("click", function () { // Quand on clique sur START
  document.getElementById("pourquoi").scrollIntoView({ behavior: "smooth" }); // Descend vers le niveau 1
}); // Fin du clic

// ===== Barres d'XP qui se remplissent =====
const barres = document.querySelectorAll(".rempli"); // Récupère toutes les barres

function remplir(barre) { // Fonction qui remplit une barre
  barre.style.width = barre.dataset.niveau + "%"; // Applique le pourcentage choisi dans le HTML
} // Fin de la fonction

if ("IntersectionObserver" in window) { // Si le navigateur sait détecter l'écran visible
  const observateur = new IntersectionObserver(function (elements) { // Surveille les barres
    elements.forEach(function (element) { // Pour chaque barre surveillée
      if (element.isIntersecting) { // Si elle apparaît à l'écran
        remplir(element.target); // Remplit la barre
        observateur.unobserve(element.target); // Arrête de la surveiller
      } // Fin du si
    }); // Fin de la boucle
  }, { threshold: 0.5 }); // Se déclenche quand la moitié est visible
  barres.forEach(function (barre) { observateur.observe(barre); }); // Surveille chaque barre
} else { // Sinon (vieux navigateur)
  barres.forEach(remplir); // Remplit toutes les barres tout de suite
} // Fin du sinon

// ===== Année du bas de page =====
document.getElementById("annee").textContent = new Date().getFullYear(); // Écrit l'année actuelle
