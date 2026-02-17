import { State } from "./state";


export async function commandMap(state: State){

    
   const data = await state.pokeAPI.fetchLocations(state.nextLocationsURL ?? undefined);

   for(const location of data.results){
        console.log(location.name);
   }

   state.nextLocationsURL = data.next;
   state.prevLocationsURL = data.previous
}