import multiparty from 'multiparty';
import { createReadStream, createWriteStream, mkdirSync } from 'fs';
import chalk from 'chalk';

// const form = new multiparty.Form();

// form.parse(request, (err, fields, files) => {
// })

// const dirName = path.dirname(fileURLToPath(import.meta.url));

// const requestMult = {
//     test: [
//         {
//             fieldName: 'test',
//             originalFilename: 'Nugal_John_Moises_A_Ctrl_Alt.jpg',
//             path: 'C:\\Users\\moises\\AppData\\Local\\Temp\\grzNnS7To6Q8CsnTrGJE-v0y.jpg',
//             headers: [Object],
//             size: 14816
//         }
//     ],
//     test2: [
//         {
//             fieldName: 'test2',
//             originalFilename: 'about',
//             path: 'C:\\Users\\moises\\AppData\\Local\\Temp\\Q4Mytu0uFDeG32Kz7MIMRUiL',
//             headers: [Object],
//             size: 232
//         }
//     ]
// }

function mapFileRequest(request) {
    const form = new multiparty.Form();
    const mapFiles = new Map();
    form.parse(request, (err, fields, files) => {
        if (err) throw err;

        Object.keys(files).forEach(keys => mapFiles.set(keys, files[keys]));
    });

    return mapFiles;
}

export function saveFileRequest(request) {
    const form = new multiparty.Form();

    form.parse(request, (err, fields, files) => {
        const propFileName = Object.keys(files);
        if (propFileName.length > 1) {
            propFileName.forEach(key => {
                const fileObj = files[key][0];
                saveFile(fileObj);
            })
        } else saveFile(files[propFileName[0]][0]);

    })

    const saveFile = (fileObj) => {
        const temp = fileObj.path;
        const dest = fileObj.originalFilename;
        // const dirName = path.dirname(fileURLToPath(import.meta.url));
        
        saveFileStream(temp, dest)
        // fs.copyFileSync(temp, `${dirName}/uploads/${dest}`);
    }
}

function saveFileStream(fileTemp, filename){
    const readableFile = createReadStream(fileTemp);
    mkdirSync('./uploads/' , {recursive : true});
    readableFile.pipe(createWriteStream('uploads/' + filename));
    readableFile.on('end', () => console.log(chalk.green('File uploaded')));
}


