// Récupération de tous les éléments contenant les minutes
var playlist = document.querySelectorAll("ytd-playlist-panel-video-renderer div.badge-shape-wiz__text");
// Compteur
var count = 0;

playlist = Object.entries(playlist);

// si besoin
playlist.slice(80);

playlist.forEach((e, index) => {
  count += parseFloat(e[1].innerText.replace(':', '.')); 
  console.log(`Minute de la playlist ${index + 1} :`, e[1].innerText);
  console.log("Compteur", count);
});

count /= 60.0;
console.log("le temps de visionnage restant est de : ", count, " heures");
count = 0;