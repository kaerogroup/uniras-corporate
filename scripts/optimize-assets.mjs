import fs from 'node:fs';
import sharp from 'sharp';
const source='public/asset banner uniras offer web.png';
const icon='app/icon.svg';
fs.mkdirSync('public/brand',{recursive:true});
for(const size of [48,180,192,512]){
 await sharp(icon).resize(size,size).png().toFile('public/brand/icon-'+size+'.png');
}
const meta=await sharp(source).metadata();
if(!meta.width||!meta.height)throw new Error('Missing image dimensions');
const widths=[...new Set([Math.min(480,meta.width),Math.min(960,meta.width),Math.min(1440,meta.width)])];
for(const width of widths){
 await sharp(source).resize({width,withoutEnlargement:true}).webp({quality:84}).toFile('public/brand/website-demo-'+width+'.webp');
}
fs.writeFileSync('app/generated-image.ts','export const demo='+JSON.stringify({width:meta.width,height:meta.height,widths})+' as const;\n');
console.log('Optimized campaign image',meta.width,meta.height,widths.map(w=>[w,fs.statSync('public/brand/website-demo-'+w+'.webp').size]));
