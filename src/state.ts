import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import type { Interface } from "node:readline/promises";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { inspect } from "node:util";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokedex: Record<string, Pokemon>
    pokeAPI: PokeAPI;
    nextLocationsURL: string | null;
    prevLocationsURL: string | null; 
    
}

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
}

export function initState(): State{

   return {
       readline : initReadline(),
       commands : getCommands(),
       pokedex: {},
       pokeAPI: new PokeAPI(),
       nextLocationsURL: null,
       prevLocationsURL: null,
   } 
   
}

function initReadline(){

   return createInterface({
   input: stdin,
   output: stdout,
   prompt: "Pokedex > ",
   });
}

 function getCommands(): Record<string, CLICommand>{

    return{
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },

        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },

        map: {
            name: "map",
            description: "Displays 20 location areas",
            callback: commandMap,
        },

        mapb: {
            name: "mapb",
            description: "Displays the previous 20 location areas",
            callback: commandMapb,
        },

        explore:{
            name:"explore",
            description: "Explore a location area",
            callback: commandExplore,
        },

        catch:{
            name:"catch",
            description: "Attempt to catch a Pokemon by name",
            callback: commandCatch,
        },

        inspect:{
            name:"inspect",
            description: "View details of a caught Pokemon by name",
            callback: commandInspect,
        },

        pokedex:{
            name:"pokedex",
            description: "List all Pokemon you have caught",
            callback: commandPokedex,
        },
    }
}