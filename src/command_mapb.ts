import { stat } from "node:fs";
import { State } from "./state";
import { error } from "node:console";


export async function commandMapb(state: State) {
    
    if(!state.prevLocationsURL){
        console.log("you're on the first page");
         return;
    }


    const data = await state.pokeAPI.fetchLocations(state.prevLocationsURL ?? undefined);

    for(const location of data.results){
        console.log(location.name);
    }
    
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;

}