import fs from "fs"
import { yarg } from "./config/plugins/yargs";

const {b:base, l:limit, s:show} = yarg;
console.log(yarg);

let outputMessage = '';


let header = `
============================
        tabla del ${base}         
============================\n`


for (let i = 1; i <= limit; i++) {
        outputMessage += `${base} * ${i} = ${base * i}\n` ;

   
}


 
outputMessage =  header + outputMessage;

if(show){
        console.log(outputMessage)
}


// console.log(resultados)

 fs.writeFileSync(`outputs/tabla-${base}.txt`, outputMessage )

