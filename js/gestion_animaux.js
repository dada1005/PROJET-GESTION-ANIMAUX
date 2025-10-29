"use strict"
import { Animaux } from "./Animaux.js";

// récupération des éléments HTML
let inputNom = document.getElementById("idNom");
let inputRace = document.getElementById("idRace");
let inputVol = document.getElementById("idVol");
let btnCré = document.getElementById("créer");
let btnSup = document.getElementById("supprimer");
let divErr = document.getElementById("idErr");
let divListe = document.getElementById("idListe");


//Abonnement
btnCré.addEventListener("click", recupChamp);
btnSup.addEventListener("click", supListe);

//recupChamp()
function recupChamp(event) {
    let nom = inputNom.value;
    let race = inputRace.value;
    let vol = inputVol.checked;
    
    // créer un animal
    try{
        let animal = new Animaux (nom, race, vol);
        animal.affiche();

        //ajout de l'animal créer dans la liste 
        divListe.innerHTML += animal.toString() + "\n<br>\n";


    } catch(err) {
        divErr.innerHTML = err.message;

    }

}
// supListe()
function supListe() {
    divListe.innerHTML = " ";
}

