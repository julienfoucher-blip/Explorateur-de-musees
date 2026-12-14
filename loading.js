// Project #1 — US-4: loading the museums from the API. No document here.
// Copy this file at the root of your project (explorateur-musees), next to logic.js.
// Tested by projet-1-us4.test.js (in your project: node --test projet-1-us4.test.js).

// US-4 — loadMuseums(url) demande les musées à cette adresse et renvoie une promesse :
// le tableau des musées (le champ « data » de la réponse), ou null si la réponse n'est pas ok (404, 500...).
// (Écrite avec le groupe, pendant le pas à pas.)

//Déclaration de la function qui lis l'API (url)
export async function loadMuseums(url) {
  // fetch : la requête pour avoir les musées part ; await attend la réponse
  const response = await fetch(url);
  // Réponse pas ok (404 (coté client), 500 (coté serveur)...) : rien à lire, rappel : !reponse.ok est égale à "!=="" : "différent de" dans une structure conditionnelle
  if (!response.ok) {
    // null : « pas de musées », la page le dira
    return null;
  }

  // json() transforme la réponse en objets JavaScript museum = {name, Ville etc...}
  const answer = await response.json();

  // Le tableau des musées est dans la propriété data
  return answer.data;
}