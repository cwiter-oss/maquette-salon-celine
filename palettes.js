/* palettes.js – MAQUETTE UNIQUEMENT
   Quand on clique sur un bouton du sélecteur, on change l'attribut
   data-palette de la balise <html>. Le fichier style.css contient une
   série de couleurs pour chaque valeur : toute la page change de couleur.
   Le choix est mémorisé le temps de la visite (sessionStorage, pas un cookie)
   pour que la palette reste la même quand on change de page.
   On peut aussi envoyer un lien direct : index.html#palette=sauge
   À SUPPRIMER à la mise en ligne. */

const racine = document.documentElement;
const boutons = document.querySelectorAll('[data-choix]');

function appliquerPalette(nom) {
  racine.dataset.palette = nom;
  // Indique au lecteur d'écran quel bouton est actif
  boutons.forEach(function (b) {
    b.setAttribute('aria-pressed', b.dataset.choix === nom ? 'true' : 'false');
  });
  sessionStorage.setItem('palette', nom);
}

boutons.forEach(function (b) {
  b.addEventListener('click', function () {
    appliquerPalette(b.dataset.choix);
  });
});

// Au chargement : d'abord la palette demandée dans l'adresse, sinon celle déjà choisie pendant la visite
const demande = (location.hash.match(/palette=(\w+)/) || [])[1] || sessionStorage.getItem('palette');
if (demande && document.querySelector('[data-choix="' + demande + '"]')) {
  appliquerPalette(demande);
}
