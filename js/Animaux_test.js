"use strict";
import { Animaux } from "./Animaux.js";

// SCENARIO NOMINAL
let jack = new Animaux("jack", "perroquet", true)
    jack.affiche();


try{
    
    let animal1 = new Animaux("poupy","chat", false);
    animal1.affiche();
    
} catch(err){
    console.error(err.message);
}
