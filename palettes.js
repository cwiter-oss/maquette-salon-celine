/* palettes.js – MAQUETTE UNIQUEMENT
   Quand on clique sur un bouton du sélecteur, on change l'attribut
   data-palette de la balise <html>. Le fichier style.css contient une
   série de couleurs pour chaque valeur : toute la page change de couleur.
   Le choix est aussi ajouté à l'adresse (#palette=sauge) pour pouvoir
   envoyer un lien direct vers une palette.
   À SUPPRIMER à la mise en ligne. */

const racine = document.documentElement;
const boutons = document.querySelectorAll('[data-choix]');

function appliquerPalette(nom) {
  racine.dataset.palette = nom;
  // Indique au lecteur d'écran quel bouton est actif
  boutons.forEach(function (b) {
    b.setAttribute('aria-pressed', b.dataset.choix === nom ? 'true' : 'false');
  });
  history.replaceState(null, '', '#palette=' + nom);
  // Mémorise le choix le temps de la visite (pour la page mentions légales)
  sessionStorage.setItem('palette', nom);
}

boutons.forEach(function (b) {
  b.addEventListener('click', function () {
    appliquerPalette(b.dataset.choix);
  });
});

// Au chargement : si l'adresse contient #palette=..., on applique cette palette
const demande = location.hash.match(/palette=(\w+)/);
if (demande && document.querySelector('[data-choix="' + demande[1] + '"]')) {
  appliquerPalette(demande[1]);
}
