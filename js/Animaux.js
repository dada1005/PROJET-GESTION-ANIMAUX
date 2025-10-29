"use strict";
export class Animaux {
    #nom;
    #race;
    #vol = false;

    //constructor
    constructor(nom, race, vol = false){
    this.#setNom(nom);
    this.#setRace(race);
    this.#setVol(vol);
   
    }
     // setters
     #setNom(nom){
        if (!nom) throw new Error("ERR: champ 'nom' est obligatoire");
        if (typeof(nom) != "string")  throw new Error("ERR: champ 'nom' est une chaîne de caractère");
        if (nom.length < 4)  throw new Error("ERR: champ 'nom' contient au moins 4 caractères");   
        this.#nom = nom;
     }

     #setRace(race){
        if (!race) throw new Error("ERR: champ 'race' est obligatoire");
        if (typeof(race) != "string")  throw new Error("ERR: champ 'race' est une chaîne de caractère");
        if(race.length < 2) throw new Error("ERR: champ 'race' contient au moins 2 caractères");
        this.#race = race;
     }
     #setVol(vol){
        if(typeof(vol) != "boolean") throw new Error("ERR: champ 'vol' est un booléen");
        this.#vol = vol;
     }
     //getters
     getNom(){
        return this.#nom;
     }
     getRace(){
        return this.#race;
     }
     getVol() {
        return this.#vol
     }

     affiche(){
        console.log("le nom  de l'animal est : " + this.#nom + " sa race: il est " + this.#race + " et il(elle) "+ (this.#vol? "vole" : "ne vole pas"));
     }
     
     toString() {
         return "le nom  de l'animal est : " + this.#nom + " sa race: il est " + this.#race + " et il(elle) "+ (this.#vol? "vole" : "ne vole pas");
     }
}

