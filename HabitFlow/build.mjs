import fs from 'node:fs/promises';
const files=["index.html","styles.css","app.mjs","model.mjs","view.mjs","third.css","third.mjs","third-view.mjs","light.html","glass.html"];
await fs.mkdir('dist',{recursive:true});
for(const file of files)await fs.copyFile(file,'dist/'+file);
await fs.cp('public','dist/public',{recursive:true});
console.log('HabitFlow: both designs ready in dist');

