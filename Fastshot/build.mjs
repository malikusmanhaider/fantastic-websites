import {mkdir,readFile,writeFile,copyFile} from 'node:fs/promises';
import {build} from 'esbuild';
const result=await build({entryPoints:['src/background.js'],bundle:true,minify:true,format:'iife',write:false,legalComments:'inline',target:['es2020']});
let html=await readFile('index.html','utf8');
for(const [name,type] of [['inter.woff2','woff2'],['pixelify-sans.ttf','ttf']]){const data=await readFile('public/media/'+name);html=html.replace('public/media/'+name,'data:font/'+type+';base64,'+data.toString('base64'));}
html=html.replace('__SHADER_RUNTIME__',()=>result.outputFiles[0].text.replaceAll('</script','<\\/script'));
await mkdir('dist',{recursive:true});await writeFile('dist/index.html',html);
for(const name of ['INTER-LICENSE.txt','PIXELIFY-LICENSE.txt','THREE-LICENSE.txt'])await copyFile('public/media/'+name,'dist/'+name);
console.log('Built portable Fastshot HTML with inline shaders, scripts and fonts');

