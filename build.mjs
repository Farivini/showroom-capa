import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
await Promise.all(['index.html','store.css','store.js','silicone.webp','clear.webp','armor.webp','display.woff2','FONT-LICENSE.txt'].map(x=>copyFile(x,'dist/'+x)));
