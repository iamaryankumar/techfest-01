import {build} from 'esbuild';import fs from 'fs';
const r=await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',write:false,legalComments:'inline'});
const js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script');
fs.writeFileSync('index.html',fs.readFileSync('src/template.html','utf8').replace('/*BUNDLE*/',()=>js));
