import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
await Promise.all(['index.html','style.css','lab.js','case.webp','display.woff2','FONT-LICENSE.txt'].map(x=>copyFile(x,'dist/'+x)));
