"use strict";
import { Animaux } from "./Animaux.js";

// SCENARIO NOMINAL
let jack = new Animaux("jack", "perroquet", true);
jack.affiche();
let poupy = new Animaux("poupu", "chien", false);
poupy.affiche();

try{
    
    let minou = new Animaux("minou","chat", false);
    minou.affiche();
    
} catch(err){
    console.error(err.message);
}
