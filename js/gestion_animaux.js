"use strict"
import { Animaux } from "./Animaux.js";

// récupération des éléments HTML
let inputNom = document.getElementById("idNom");
let inputRace = document.getElementById("idRace");
let inputVol = document.getElementById("idVol");
let btnCre = document.getElementById("créer");
let btnSup = document.getElementById("supprimer");
let divErr = document.getElementById("idErr");
let divListe = document.getElementById("idListe");


//Abonnement
btnCre.addEventListener("click", recupChamp);
btnSup.addEventListener("click", supListe);


//Ajouter les animaux à sauvegarder
 divListe.innerHTML = " ";
 let liste = localStorage.getItem("listeAnimaux");
//divListe.innerHTML = liste;
  if (liste){
     let tAnimaux = liste.split(" ; ");
     for(let animalString of tAnimaux){
//         // console.log(animal)
//         let animalJSON = JSON.parse(animalString);
//         console.log(animalJSON);

//         let animal = new Animaux(animalJSON.nom, animalJSON.race, animalJSON.vol);
//         divListe.innerHTML += animal.toString() + "\n<br>\n";
        divListe.innerHTML += animalString + "<br>";
     }
  }

//recupChamp()
function recupChamp(event) {
    let nom = inputNom.value;
    let race = inputRace.value;
    let vol = inputVol.checked;
    
    // créer un animal
    try{
        let animal = new Animaux (nom, race, vol);
        animal.affiche();

        //ajout de l'animal crée dans la liste 
        divListe.innerHTML += animal.toString() + "\n<br>\n";
        
        //Sauvegarder les caractéristiques de chaque animal dans un localStorage
        let carAnimaux = '{"nom":"' +nom +'","race":"'+race+'","vol":'+vol+'}';
        console.log(carAnimaux);

        let listeAnimaux = localStorage.getItem("listeAnimaux");
        if (listeAnimaux) 
            listeAnimaux += " ; " +carAnimaux; 
        else
            listeAnimaux = carAnimaux;
        
        localStorage.setItem("listeAnimaux", listeAnimaux);

    } catch(err) {
        divErr.innerHTML = err.message;
    }

}
// supListe()
function supListe() {
    divListe.innerHTML = " ";
    localStorage.removeItem("listeAnimaux");
}

