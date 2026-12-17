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

const aiPath = '/infolight-site/local-ai/'
const navigation = document.getElementById('nav')
if (navigation && !navigation.querySelector('a[href="' + aiPath + '"]')) {
  const link = document.createElement('a')
  link.href = aiPath
  link.textContent = 'Локальный ИИ'
  navigation.prepend(link)
}
const page = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '')
const intro = document.querySelector('main > section:first-child')
if (intro && ['/infolight-site', '/infolight-site/work', '/infolight-site/lab'].includes(page)) {
  intro.insertAdjacentHTML('afterend', `
    <aside class="wrap" aria-label="Локальный ИИ для бизнеса">
      <div class="quote-strip">
        <div><h2 style="font-size:clamp(22px,2vw,30px);margin-bottom:8px">ASUS Ascent GX10 с локальной Qwen</h2>
        <p>128 ГБ памяти · SSD 1 ТБ · Поставка и настройка ИИ для работы с документами без облака.</p></div>
        <a class="btn" href="/infolight-site/local-ai/">Посмотреть комплект →</a>
      </div>
    </aside>`)
}
