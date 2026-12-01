import {cp,mkdir} from 'node:fs/promises';
await mkdir('public/vendor',{recursive:true});
await cp('node_modules/ionicons/dist/ionicons','public/vendor/ionicons',{recursive:true});

