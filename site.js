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

const details = document.querySelector('footer details')
if (details) {
  details.id = 'details'
  const showDetails = () => {
    if (location.hash === '#details') {
      details.open = true
      details.scrollIntoView()
    }
  }
  showDetails()
  window.addEventListener('hashchange',showDetails)
}
const sheet = document.querySelector('#printSheet')
if (sheet) {
  sheet.hidden = false
  sheet.onclick = () => window.print()
}
const service = document.querySelector('#serviceChoice')
if (service) {
  const topics = {"":"Обслуживание оборудования","ibp":"Техническое обслуживание ИБП и диагностика АКБ","led-ekrany":"Техническое обслуживание светодиодных экранов и видеостен","muzei":"ТО аудиовизуальных систем музеев","interaktivnye-poly":"Интерактивные LED-полы","crestron":"Программирование и обслуживание Crestron","vyveski":"Ремонт световых вывесок","sistemy-opoveshcheniya":"Системы информирования и оповещения","dozor-77":"Ремонт оборудования «Дозор-77»"}
  for (const [key,title] of Object.entries(topics)) service.add(new Option(title,key))
  const incoming = new URLSearchParams(location.search).get('service')
  service.value = Object.hasOwn(topics,incoming) ? incoming : ''
  service.hidden = document.querySelector('#chooseLabel').hidden = false
  function prepareRequest() {
    const topic = topics[service.value]
    const body = ['Добрый день! Прошу подготовить предложение.',topic,'Город и объект — ','Модели и количество — ','Описание задачи — ','Желаемые сроки — ','Связаться со мной — '].join('\r\n')
    document.querySelector('#requestMail').href = 'mailto:service@infolight.ru?subject=' + encodeURIComponent('Запрос КП — ' + topic) + '&body=' + encodeURIComponent(body)
  }
  service.onchange = prepareRequest
  prepareRequest()
}
for (const button of document.querySelectorAll('[data-copy]')) {
  const source = document.querySelector('#letter,#requestMail')
  if (!source) continue
  button.hidden = false
  const feedback = button.nextElementSibling
  button.onclick = async () => {
    const text = new URL(source.href).searchParams.get('body')
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      feedback.textContent = 'Запрос скопирован'
    } catch {
      const field = document.createElement('textarea')
      field.value = text
      field.readOnly = true
      field.setAttribute('aria-label','Текст для копирования')
      feedback.replaceChildren(field)
      field.select()
    }
  }
  document.addEventListener('change',()=>feedback.replaceChildren())
  document.querySelectorAll('[data-kit],[data-plan]').forEach(link=>link.addEventListener('click',()=>feedback.replaceChildren()))
}

if (details && location.pathname.includes('/about/')) {
  document.querySelector('main section')?.insertAdjacentHTML('afterend', `<div class="wrap proof"><div><strong>ИП Смирнов Егор Викторович</strong><p>Регистрация ИП — 15 марта 2023 года</p></div><a href="/infolight-site/about/#details">Реквизиты исполнителя →</a><a href="https://egrul.nalog.ru/">Проверить в ЕГРИП ↗</a></div>`)
  if (location.hash === '#details') details.scrollIntoView()
}
