import fs from 'node:fs';
import path from 'node:path';
// Static export uses a shared root layout. Set the actual document language
// on exported Malay pages, including their initial no-JavaScript HTML.
const routes=[['index.html','en-MY'],['bm.html','ms-MY'],['vendor.html','en-MY'],['bm/vendor.html','ms-MY'],['website.html','en-MY'],['bm/website.html','ms-MY']];
const serviceSlugs=["system-development","app-development","ecommerce-development","ai-automation","systems-integration"];
for(const slug of serviceSlugs)routes.push(['services/'+slug+'.html','en-MY'],['bm/services/'+slug+'.html','ms-MY']);
for(const [file,lang] of routes){
 const fallback=file.replace(/\.html$/,'/index.html');
 const target=[file,fallback].map(x=>path.join('out',x)).find(x=>fs.existsSync(x));
 if(!target)throw new Error('Missing exported route: '+file);
 let html=fs.readFileSync(target,'utf8');
 if(!/<html\b[^>]*\blang="[^"]+"/i.test(html))throw new Error('Missing HTML language: '+target);
 html=html.replace(/(<html\b[^>]*\blang=")[^"]+"/i,'$1'+lang+'"');
 fs.writeFileSync(target,html);
 const sales=file.endsWith('website.html');
 if(!html.includes('lang="'+lang+'"')||(!sales&&(!html.includes('unified-header')||!html.includes('unified-footer'))))throw new Error('Export verification failed: '+target);
 if(file==='index.html'||file==='bm.html'||sales){
  if(!html.includes('RM599')||!html.includes('wa.me/60123533587'))throw new Error('Campaign regression: '+target);
 }
 if(sales&&(!html.includes('/brand/uniras-logo.svg')||!html.includes('/brand/website-demo-')||!html.includes('Web hosting')&&!html.includes('Web Hosting')&&!html.includes('web hosting')))throw new Error('Sales page regression: '+target);

 const expected=file==='index.html'?'/':file.replace(/\.html$/,'').replace(/^/,'/');
 if(!html.includes('rel="canonical"')||!html.includes('https://www.uniras.my'+expected)||!html.includes('application/ld+json')||!html.includes('https://www.uniras.my/#organization'))throw new Error('Search metadata missing: '+target);
 if(file.includes('services/')&&(!html.includes('wa.me/60123533587')||!html.includes('"@type":"Service"')))throw new Error('Service conversion or schema missing: '+target);
 console.log('PASS',target,lang);
}
for(const file of ['company-profile-en.pdf','company-profile-bm.pdf','asset banner uniras offer web.png']){
 const target=path.join('out',file);
 if(!fs.existsSync(target)||fs.statSync(target).size===0)throw new Error('Missing static asset: '+file);
 if(file.endsWith('.pdf')&&fs.readFileSync(target).subarray(0,5).toString()!=='%PDF-')throw new Error('Invalid PDF: '+file);
 console.log('PASS asset',file,fs.statSync(target).size);
}

for(const file of ['robots.txt','sitemap.xml','llms.txt']){
 const target=path.join('out',file);
 if(!fs.existsSync(target)||!fs.readFileSync(target,'utf8').includes('https://www.uniras.my'))throw new Error('Missing search discovery asset: '+file);
 console.log('PASS search asset',file);
}

const sitemap=fs.readFileSync(path.join('out','sitemap.xml'),'utf8');
for(const slug of serviceSlugs)for(const prefix of ['','/bm'])if(!sitemap.includes('<loc>https://www.uniras.my'+prefix+'/services/'+slug+'</loc>'))throw new Error('Service sitemap missing: '+slug);

for(const size of [48,180,192,512])if(!fs.existsSync(path.join('out','brand','icon-'+size+'.png')))throw new Error('Missing icon '+size);
const variants=fs.readdirSync(path.join('out','brand')).filter(f=>/^website-demo-\d+\.webp$/.test(f));
if(!variants.length)throw new Error('Missing optimized campaign images');
for(const f of variants){const bytes=fs.statSync(path.join('out','brand',f)).size;console.log('Optimized',f,bytes);if(bytes>=fs.statSync(path.join('out','asset banner uniras offer web.png')).size)throw new Error('Optimized image exceeds source size');}
