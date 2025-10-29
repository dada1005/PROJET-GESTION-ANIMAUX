"use strict"
import { Animaux } from "./Animaux.js";
try{
    
    let animal1 = new Animaux("poupy","chat", true);
    animal1.affiche();
    let animal2 = new Animaux("jack", "chien", false)
    animal2.affiche();

    
} catch(err){
    console.error(err.message);
}


