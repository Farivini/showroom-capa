import { mkdir,copyFile } from 'node:fs/promises';
await mkdir('dist',{recursive:true});
await Promise.all(['index.html','gallery.css','gallery.js','silicone.webp','clear.webp','armor.webp','fariv-logo.webp'].map(x=>copyFile(x,'dist/'+x)));
