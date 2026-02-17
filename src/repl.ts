import { State } from "./state.js";

export async function startREPL(state: State){    
const commands = state.commands;

state.readline.prompt();

state.readline.on("line", async (line) => {
try{
    const inputs = cleanInput(line);

    if(inputs.length === 0){
        state.readline.prompt();
        return;
    }

   const command = state.commands[inputs[0]];

   if(command){
       await command.callback(state, ...inputs.slice(1));
   }else{
    console.log("Unknown command");
   }
}catch(error){
    console.log("Something went wrong: ",error);
}

    state.readline.prompt();
});
}

export function cleanInput(input: string): string[]{

    input = input.trim().toLowerCase();

    if(!input || input.length === 0) return [];
    
    const words = input.split(" ");
    
    return words;
}