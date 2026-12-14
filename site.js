const toggle=document.querySelector('#toggle')
function menu(open){
 toggle.setAttribute('aria-expanded',String(open))
 toggle.textContent=open?'Закрыть':'Меню'
}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){menu(false);toggle.focus()}
})
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu(false)})
const filters=document.querySelectorAll('[data-ids]')
for(const button of filters)button.onclick=()=>{
 for(const item of filters)item.setAttribute('aria-pressed',String(item===button))
 const ids=button.dataset.ids.split(',')
 document.querySelectorAll('.service').forEach((item,i)=>item.hidden=!ids.includes(String(i)))
}
const banner=document.getElementById('cookies'),key='infolight_cookie_consent'
try{banner.hidden=!!localStorage.getItem(key)}catch{banner.hidden=false}
banner.querySelector('button').onclick=()=>{
 try{localStorage.setItem(key,String(Date.now()))}catch{}
 banner.hidden=true
}
