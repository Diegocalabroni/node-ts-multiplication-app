import { CreateTable } from "../domain/use-cases/create-table.used-case";
import { SaveFile } from "../domain/use-cases/save-file.use-case";


interface RunOptions {
    base: number;
    limit: number;
    show: boolean;
    name: string;
    destination: string;
}


export class ServerApp {

    static run({base, limit, show, name, destination}: RunOptions) {
        console.log('Servidor corriendo...');

        const table = new CreateTable().execute({base, limit});
        
        const wasSaved = new SaveFile().execute({ fileContent: table, fileName: name, FileDestination: destination  });

        if(table) console.log(table);

        (wasSaved)
        ? console.log('File Created!!!')
        : console.error('File Not created!!!');
    }

}