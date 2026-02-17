import { State } from "./state.js";


export async function commandPokedex(state: State){

    if(Object.keys(state.pokedex).length === 0){
        console.log("You haven't caught any Pokemon");
        return;
    }

    console.log("Your Pokedex:");
    Object.keys(state.pokedex).forEach(p => {
        console.log(` - ${p}`);
    })
}