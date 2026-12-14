import fs from 'node:fs'
const root='/infolight-site/'
const data=(p,mime)=>'data:'+mime+';base64,'+fs.readFileSync(p).toString('base64')
const css=fs.readFileSync('site.css','utf8').replace('fonts/cyr/manrope-cyrillic-400700.woff2',data('fonts/cyr/manrope-cyrillic-400700.woff2','font/woff2'))
const pages={},images={}
for(const m of fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>https:\/\/alohadance-ai.github.io\/infolight-site\/(.*?)<\/loc>/g)){
 const p=m[1]
 if(p==='contact/')continue
 const html=fs.readFileSync(p+'index.html','utf8')
 pages[p]=html.split('<body id="top">')[1].split('</body>')[0]
 .replaceAll('href="'+root,'href="#/')
 .replace(/href="#\/(contact|privacy|blog)([^"]*)"/g,'href="https://alohadance-ai.github.io/infolight-site/$1$2"')
 .replace(/src="\/infolight-site\/([^"]+)"/g,(_,name)=>{
 images[name]=data(name,name.endsWith('png')?'image/png':'image/jpeg')
 return 'data-file="'+name+'"'
 })
}
fs.writeFileSync('../../outputs/KMR-Systems.html',`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KMR Systems</title><style>${css}</style><body id="top"><div id="view"></div><script>
const pages=${JSON.stringify(pages)},images=${JSON.stringify(images)}
let events
function render(){
 const view=document.getElementById('view')
 const pageKey=location.hash.slice(2)
 if(!Object.hasOwn(pages,pageKey))return
 events?.abort()
 events=new AbortController()
 document.getElementById('view').innerHTML=pages[pageKey]
 document.querySelectorAll('[data-file]').forEach(i=>i.src=images[i.dataset.file])
 document.querySelectorAll('a[href="#top"]').forEach(a=>a.onclick=e=>{e.preventDefault();scrollTo(0,0)})
 scrollTo(0,0)
 const listen=(name,callback)=>document.addEventListener(name,callback,{signal:events.signal})
 ${fs.readFileSync('site.js','utf8').replaceAll("document.addEventListener","listen")}
}
window.onhashchange=render;render()
</script></body></html>`)
