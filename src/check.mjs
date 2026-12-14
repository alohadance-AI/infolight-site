import fs from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import crypto from 'node:crypto'
const read=p=>fs.readFileSync(p,'utf8')
const services=JSON.parse(read('src/services.json'))
const legacy=read('src/legacy.html')
const js=read('kmr-systems.js')
const original=js.replace(/const kmrNavigation = [^\n]+/,'const kmrNavigation = ue.menu.rows.filter(({id}) => id !== "home");')
assert.equal(crypto.createHash('sha1').update('blob '+Buffer.byteLength(original)+'\0'+original).digest('hex'),'efb6f33a92a59f636ec8749ddeb42aa5916136b0')
for(const p of ['contact','landing','privacy','blog','login','admin']){
 const html=read(p+'/index.html')
 for(const match of legacy.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.ok(html.includes(match[0]))
 for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1])
 assert.ok(html.includes(legacy.match(/<!-- Яндекс.Метрика[\s\S]*?-->/)[0]))
}
for(const {slug} of services){
 assert.ok(read('work/'+slug+'/index.html').includes('contact?service='+slug+'"'))
 assert.ok(js.includes('slug: "'+slug+'"'))
}
const home=read('index.html')
const items=services.map(()=>({}))
const filters=[...home.matchAll(/data-ids="([0-9,]+)"/g)].map(m=>({dataset:{ids:m[1]},setAttribute(k,v){this[k]=v}}))
const toggle={setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]},focus(){}},button={},banner={querySelector:()=>button}
const document={querySelector:()=>toggle,querySelectorAll:s=>s==='.service'?items:filters,getElementById:()=>banner,addEventListener(){}}
vm.runInNewContext(read('site.js'),{document})
toggle.onclick();assert.equal(toggle['aria-expanded'],'true')
toggle.onclick();assert.equal(toggle['aria-expanded'],'false')
assert.equal(filters.length,5)
filters.forEach((f,i)=>{f.onclick();assert.equal(items.filter(x=>!x.hidden).length,i===0?7:4)})
assert.equal(banner.hidden,false);button.onclick();assert.equal(banner.hidden,true)
const preview='../../outputs/KMR-Systems.html'
if(fs.existsSync(preview))new vm.Script(read(preview).split('<script>')[1].split('</script>')[0])
console.log('Bundle integrity, legacy scripts, seven service links, mobile toggle, filters and banner OK')
