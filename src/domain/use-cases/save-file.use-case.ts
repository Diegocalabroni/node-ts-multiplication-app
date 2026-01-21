import fs from 'fs'

export interface SaveFileUseCase {
    execute(options: Options): boolean;
}

export interface Options {
    fileContent: string;
    FileDestination?: string;
    fileName?: string;
}

export class SaveFile implements SaveFileUseCase{

    constructor(

    ){}


execute({
    fileContent,
    FileDestination = 'Outputs',
    fileName = 'table',

}: Options): boolean {

    try {
        fs.mkdirSync( FileDestination, {recursive : true});
        fs.writeFileSync(`${FileDestination}/${fileName}.txt`, fileContent );
        console.log('File Created')
        return true;
    } catch (error) {
        console.error(error);
        return false
    }


}

}