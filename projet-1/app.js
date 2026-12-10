// Project #1 — the display: it reads and writes the page. Checked in the browser, not by the tests.
// The two import lines are already written: they bring the data and the functions of logic.js
// (modules are explained in week 10). Open the page with Live Preview, never with a double click.
//importation des données de l'api
import { buildMuseumsUrl } from './api.js';
//debug pour le test erreur avec "./data/absent.json" à la ligne 49
console.log(buildMuseumsUrl)
//importation de la function qui lis l'api et renvoie soit les données soit null si absent
import { loadMuseums } from './loading.js'

//logic.js renvoie "museum.name - museums.city"
import { museumLabel } from './logic.js';
//logic.js trie la recherche avec musuems (liste des musées) et query (entrée de recherche) en minscules et sans espaces au début et à la fin (.trim()) (pour aucun soucis de comparaison dans la recherche)
import { searchMuseums } from './logic.js'
//logic.js renvoie le nombre trouvés selon la recherche avec length et change l'affichage si aucun trouvé affiche aucun musée trouvé, si 1 affiche 1 musée sinon affiche (nombre) musées
import { resultSummary } from './logic.js'


// US-1 — la liste (live coding du jeudi) :
// TODO 1 : sélectionnez le résumé (#resume) et la liste (#liste).
// TODO 2 : dans le résumé, écrivez « 34 musées » avec MUSEUMS.length et textContent.
// TODO 3 : pour chaque musée (for...of), créez un <li>, mettez-y museumLabel(museum)
//          avec textContent, puis ajoutez-le à la liste (append).

//QuerySelector sur tout les éléments du HTML

const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const form = document.querySelector('#recherche');
const field = document.querySelector('#champ-recherche')
const error = document.querySelector('#erreur-recherche')
// Ce paragraphe affichera chargement lors de l'attente des données de l'api
const stateBox = document.querySelector('#etat');

// Le tableau des musées : vide avant la réponse
let museums = [];

//démarrage au chargement de la page
start()

// async : cette fonction attend la réponse de l'API
async function start() {
    //StateBox affiche chargement en attente des musées, n'étant pas dans await est directement actif
  stateBox.textContent = 'Chargement des musées...';

  //try va essayer d'avaoir le await, si ça échoue le await va être ignoré et passer au catch (erreur)
try {
  // await : on attend les musées, sans bloquer la page
  const recieved = await loadMuseums(buildMuseumsUrl());
  //Dans le cas ou reçu est nul
  if(recieved === null){
    stateBox.textContent = "Serveur en panne, réessayez plus tard";
    return;
  }
  //On range reçu dans museums
  museums = recieved;
  //Lorsque les données arrivent, chargement disparaît (ajoute hidden à la balise HTML)
  stateBox.hidden = true;
  // La liste, avec les musées reçus dans la function showList qui elle va prendre en compte la recherche
  showList(museums);
}
catch (error) {
    //Pour le développeur nous mettons l'erreur dans la console
    console.error(error);
    //Pour les utilisateurs nous affichons l'erreur dans un message claire (Pas de connexion, chargemenet impossible recharger la page par exemple)
    stateBox.textContent = "Pas de connexion, rechargez la page"
}

//Ajout d'un écouteur d'évenement : Si on clique sur le boutton


// 1- On écris dans la barre de recherche
// Dans la fonction de searchMuseums compare les caractères avec ce que l'on tape et renvoie la liste complète si vide sinon ce qui correspond à la recherche
// 2 - On séléction la barre de recherche avec field = document.querySelector
// 3 - comprarer la recherche avec la function 


function showList(museums) {

    //entrée est égale à la comparaison via la function searcHMuseums de museums donc la liste de l'api et de l'entrée dans la barre de recherche
    const entree = searchMuseums(museums, field.value);
    //Au bout de 0 secondes la le nombre de recherches ainsi que la liste apparaissent
     summary.textContent = resultSummary(entree.length, museums.length);

     //Fait en priorité, remet vide la liste n'étant pas dans le timeout est fait instantanément
    list.textContent = "";


    //Une boucle qui lis tout les objets
for(const museum of entree){
    //Création d'une liste
    const item = document.createElement('li');
    //Son texte est la logique : museumLabel
    item.textContent = museumLabel(museum);
    //Ajouter à la liste
    list.append(item);
}
}


// LES BOUTTONS VONT APPELER LA FONCTION

// form avec un écouteur d'evenement et écoute submit puis déclare event pur la ligne suivante
form.addEventListener('submit', (event) => {

    //event est repris et ne rafraichis pas la page
    event.preventDefault();
    //cliquer sur le bouton chargera l'api selon votre recherche
    start()

})

// t2-boutton qui efface la recherche

const clearButton = document.querySelector('#effacer');

// Au clic efface ce qui est dans la recherche

clearButton.addEventListener('click', () => {
    // Le champs de recherche est vidé
    field.value = "";
    //Le message d'erreur est vidé
    error.textContent = "";
    // Le bouton supprimer effacera la recherche et fera apparaître la liste complète des musées de l'api
    start()
})}