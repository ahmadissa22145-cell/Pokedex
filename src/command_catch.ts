import { State } from "./state.js";


export async function commandCatch(state: State, ...args: string[]){

    const pokemonName = args[0];

    if (!pokemonName) {
        console.log("You must provide a Pokemon name.");
        return;
    }
    
    try{

    let result = "";  
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName); 

    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    const maxExp = 300;

    const chance = Math.max(0.1, 1 - pokemon.base_experience / maxExp);


    if(Math.random() > chance){
       console.log(`${pokemonName} escaped!`);
       return;
    }

    console.log(`${pokemonName} was caught!`);
    console.log("You may now inspect it with the inspect command.");
    state.pokedex[pokemonName] = pokemon;

    }catch{
        console.log(`No pokemon with name : ${pokemonName}`);
    }

}