import { State } from "./state.js";


export async function commandExplore(state: State, ...args: string[]){

    if(args.length === 0)
    {
        console.log("Error in command body you miss arg explore <arg>")
    }

    const locationName = args[0];

    console.log(`Exploring ${locationName}...`);

    const data = await state.pokeAPI.fetchLocation(locationName);

     console.log("Found Pokemon:");
    
    for(const location of data.pokemon_encounters){
        console.log(" - " + location.pokemon.name);
    }

}