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
import { favoriteLabel, museumLabel, toogleFavorite } from './logic.js';
//logic.js trie la recherche avec musuems (liste des musées) et query (entrée de recherche) en minscules et sans espaces au début et à la fin (.trim()) (pour aucun soucis de comparaison dans la recherche)
import { searchMuseums } from './logic.js'
//logic.js renvoie le nombre trouvés selon la recherche avec length et change l'affichage si aucun trouvé affiche aucun musée trouvé, si 1 affiche 1 musée sinon affiche (nombre) musées
import { resultSummary } from './logic.js'
//importer depuis le fichier favorites.js
import { FAVORITES_KEY, readFavorites } from './favorites.js';

//ETAPE DE LECTURE DU PROGRAMME
// 1- start() : Lis l'API au chargement et affiche la liste complète des musées (barre de recherche vide par défaut)
//                                                 start() lis la fonction showMuseums
// 2- showMuseums : Regarde si la barre de recherche à une valeur (si oui la compare pour afficher la recherche), puis lis chaque musées pour
//                  y afficher le nom - la ville dans la liste

//QuerySelector sur tout les éléments du HTML

//Summary est le nombre de musées
const summary = document.querySelector('#resume');
//Liste est la liste non ordonnée qui sert à afficher les musées
const list = document.querySelector('#liste');
//Le formulaire complet, servira pour le lecteur d'evenement de validation de la recherche
const form = document.querySelector('#recherche');
//la barre de recherche, qui servira quand on la rempli à selectionner le musée ou la ville du musée
const field = document.querySelector('#champ-recherche')
//Le message d'erreur si il y en à un
const error = document.querySelector('#erreur-recherche')
// Ce paragraphe affichera chargement lors de l'attente des données de l'api
const stateBox = document.querySelector('#etat');
// T5 : FAVORIS
//T5 : Le paragraphe du compteur des favoris
const favoritesText = document.querySelector('#favoris')

// Le tableau des musées : vide avant la réponse
let museums = [];

//démarrage au chargement de la page, lis tous les musées de l'api au chargement
start()

// async : cette fonction attend la réponse de l'API
async function start() {
    //StateBox affiche chargement en attente des musées, n'étant pas dans await est directement actif
  stateBox.textContent = 'Chargement des musées...';

  //try va essayer d'avaoir le await, si ça échoue le await va être ignoré et passer au catch (erreur)
try {
  // await : on attend les musées, loadMuseums(url) dans ce cas l'url est l'API officielle des musées
  const recieved = await loadMuseums(buildMuseumsUrl());
  //Dans le cas ou dans loading.js null à été renvoyé va dans le bloc, sinon le saute pour aller dans l'EQUIVALENT DE ELSE
  if(recieved === null){
    //Renvoie un message d'erreur
    stateBox.textContent = "Serveur en panne, réessayez plus tard";
    //Retun vide, saute juste le bloc suivant et passe à catch(errror) qui va attraper l'erreur
    return;
  }
  // EQUIVALENT DE ELSE !!!
  //On range reçu dans museums
  museums = recieved;
  //Lorsque les données arrivent, chargement disparaît (ajoute hidden à la balise HTML)
  stateBox.hidden = true;
  // La liste, avec les musées reçus dans la function showList qui elle va prendre en compte la recherche
  showList(museums);
}
//Attrape l'erreur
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

    //entrée est égale à la comparaison via la function searcHMuseums de museums donc la liste de l'api et de l'entrée dans la barre de recherche (field.value)
    const entree = searchMuseums(museums, field.value);
    //Au bout de 0 secondes la le nombre de recherches ainsi que la liste apparaissent
     summary.textContent = resultSummary(entree.length, museums.length);

     //Fait en priorité, remet vide la liste n'étant pas dans le timeout est fait instantanément
    list.textContent = "";

            //us-7-favoris : Favoris

        // US-7 : au chargement, les favoris enregistrés
// lis depuis readFavorites qui renvoie un tableau vide ou un texte sous forme de tableau avec comme entrée l'obtention (getItem) des favoris (FAVORITE_KEY)
let favorites = readFavorites(localStorage.getItem(FAVORITES_KEY));


    //Une boucle qui lis tout les objets, un tour est égal à un musée de lu. Il y à autant de tours que de musées
for(const museum of entree){
    //Création d'un élement de liste pour le musée
    const item = document.createElement('li');
    //T5 : Un bouton pour les favoris
    const favoriteButton = document.createElement('button');
    // typeButton fais que le button n'envoie pas de formulaires
    favoriteButton.type = "button";
    //Le texte dépends des favoris (regarde avec includes(id))
    //Opérateur ternaire : Si présent retirer des favoris apparaît :(sinon) ajouter aux favoris apparaît
    favoriteButton.textContent = favorites.includes(museums.Identifiant) ? "Retirer des favoris" : "Ajouter aux favoris";
    //Son texte est la logique : museumLabel => museumLabel renvoie name - city (nom du musée - ville du musée), l'élement li n'est toujours pas visible
    item.textContent = museumLabel(museum);
    item.append(favoriteButton);
    //Ajouter à la liste, l'élement li est visible
    list.append(item);

// Rangé en format JSON , avec la clé FAVORITE_KEY
localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

    //Au click du boutton on ajoute ou on retire puis on met à jour le texte
    favoriteButton.addEventListener('click', () => {

        //Un nouveau tableau ou le musée est ajouté ou retiré des favoris
        favorites = toogleFavorite(favorites, museums.Identifiant);
         //Opérateur ternaire : Si présent retirer des favoris apparaît :(sinon) ajouter aux favoris apparaît
        favoriteButton.textContent = favorites.includes(museums.Identifiant) ? "Retirer des favoris" : "Ajouter aux favoris";

    //Le compteur change à ce moment
    favoritesText.textContent = favoriteLabel(favorites.length);

})
}}

// LES BOUTTONS VONT APPELER LA FONCTION

// Ecouteur d'evenement sur le formulaire (form)
form.addEventListener('submit', (event) => {

    //event est repris et ne rafraichis pas la page
    event.preventDefault();
    //cliquer sur le bouton chargera la fonction qui lis l'API, si la barre de recherche est vide comme par défaut au chargement de la page
    //affichera tous les musées, si il y à une recherche affichera la recherche suite à la comparaison de searchMuseums;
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