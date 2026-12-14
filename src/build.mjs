import fs from 'node:fs'
import {dirname} from 'node:path'
const read=p=>fs.readFileSync(p,'utf8')
const write=(p,s)=>{fs.mkdirSync(dirname(p),{recursive:true});fs.writeFileSync(p,s)}
const services=JSON.parse(read('src/services.json'))
const legacy=read('src/legacy.html')
const base='/infolight-site/', origin='https://alohadance-ai.github.io'+base
const menu=[['work','Услуги'],['industries','Отрасли'],['projects','Примеры работ'],['procurement','Закупки'],['about','О компании'],['contact','Контакты']]
const photos={hall:'1771911644758-cd625f3bc7da',art:'1593073862407-a3ce22748763'}
const link=(p,t,c='')=>`<a class="${c}" href="${base+p}${p&&!p.includes('?')?'/':''}">${t}</a>`
const work=i=>'work/'+services[i].slug
const logo=link('','<img width="190" height="27" src="'+base+'kmr-systems.png" alt="KMR Systems">','logo')
const pic=(img,external='',eager=false)=>`<div class="photo"><img alt="" ${eager?'fetchpriority="high"':'loading="lazy"'} src="${base}media/gen/${img}.jpg">${external?`<img alt="" loading="lazy" referrerpolicy="no-referrer" class="remote" src="https://images.unsplash.com/photo-${photos[external]}?w=1400&amp;fit=crop&amp;q=82&amp;fm=jpg" onload="this.style.opacity=1" onerror="this.remove()">`:''}</div>`
const header=p=>`<a class="skip" href="#main">К содержимому</a><header><div class="wrap bar">${logo}<button id="toggle" aria-controls="nav" aria-expanded="false">Меню</button><nav id="nav">${menu.map(([k,t])=>link(k,t,k===p.split('/')[0]?'active':'')).join('')}</nav></div></header>`
const footer=`<footer><div class="wrap"><div class="row"><strong>KMR Systems</strong>${link('contact','Оставить заявку ↗','btn')}</div><div class="foot"><div><a href="mailto:service@infolight.ru">service@infolight.ru</a><br><a href="tel:88005550155">8 (800) 555-01-55</a><p>г. Кимры, Тверская область — выезд по всей России</p></div><div>${link('partners','Партнёрам')}${link('lab','Оборудование')}${link('blog','Блог')}${link('privacy','Политика конфиденциальности')}</div><div><a href="https://t.me/infolight_service">Telegram</a><a href="https://wa.me/78005550155">WhatsApp</a><a href="https://vk.com/infolight">ВКонтакте</a><a href="#top">Наверх ↑</a></div></div><details><summary>Реквизиты</summary><p>ИП Смирнов Егор Викторович<br>ИНН 691011352955 · ОГРНИП 323695200012558<br>Юридический адрес: 171507, Россия, Тверская обл., г. Кимры, ул. Желябова, д. 1, кв. 67<br>Р/с 40802810900004436171 в АО «ТБанк»<br>БИК 044525974 · К/с 30101810145250000974</p></details><small>© 2026 KMR Systems</small></div></footer>
<aside id="cookies" hidden>Мы используем cookie и Яндекс.Метрику для аналитики посещаемости. Продолжая пользоваться сайтом, вы соглашаетесь с ${link('privacy','политикой конфиденциальности')}. <button>Принять</button></aside>`
const pages={}
function page(p,title,desc,body,img='w-museum'){
 const url=origin+(p?p+'/':'')
 const meta=title+' | KMR Systems'
 pages[p]=`<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${meta}</title>
<meta name="description" content="${desc}"><link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:title" content="${meta}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${origin}media/gen/${img}.jpg"><meta property="og:type" content="website">
<link rel="icon" href="${base}kmr-icon.png"><link rel="stylesheet" href="${base}site.css"><script defer src="${base}site.js"></script>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':p.startsWith('work/')?'Service':'WebPage',name:title,description:desc,url,publisher:{'@type':'Organization',name:'KMR Systems',url:origin,logo:origin+'kmr-systems.png'}})}</script></head>
<body id="top">${header(p)}<main id="main">${body}</main>${footer}</body></html>`
 write((p?p+'/':'')+'index.html',pages[p])
}
const block=(title,body,shade='')=>`<section class="${shade}"><div class="wrap">${title?`<h2>${title}</h2>`:''}${body}</div></section>`
const grid=items=>'<div class="grid">'+items.join('')+'</div>'
const cards=items=>grid(items.map(([h,d,l],i)=>`<article><b>0${i+1}</b><h3>${h}</h3><p>${d}</p>${l||''}</article>`))
const intro=(title,desc,tag='KMR Systems',action='')=>block('',`<div class="tag">${link('','Главная')} / ${tag}</div><h1>${title}</h1><p class="lead">${desc}</p>${action}`,'intro')
const detail=(p,title,desc,body,action='')=>page(p,title,desc,intro(title,desc,title,action)+body)
const cta=link('contact','Запросить КП ↗','btn')
const groups=[['Все услуги',[0,1,2,3,4,5,6]],['Музеи и выставки',[1,2,3,0]],['Офисы и залы',[3,1,0,4]],['Предприятия',[0,5,4,6]],['Учреждения',[5,0,1,6]]]
const directory=block('Направления работ',`<div class="filters" aria-label="Тип объекта">${groups.map(([name,ids],i)=>`<button data-ids="${ids}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
<div class="catalog">${services.map((s,i)=>link(work(i),`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s.icon}"/></svg><span><strong>${s.short}</strong><small>${s.description}</small></span><i>↗</i>`,'service')).join('')}${link('procurement','<strong>Несколько систем на одном объекте?</strong><span>Как подготовить единое ТЗ →</span>','special')}</div>`)
const stages=block('Как проходит обслуживание',cards([['Согласуем объём','Сверяем перечень оборудования, условия доступа и сроки. Отдельно оговариваем запасные части и выезды по заявкам.'],['Проводим работы','Назначаем время с учётом режима объекта. Проверяем оборудование по регламенту и фиксируем отклонения.'],['Передаём отчёт','Указываем, что проверили и какие дефекты нашли. Согласуем дальнейшие действия и оформляем акт.',link('report','Пример отчёта →')]]),'tint')
const faq=block('Частые вопросы',[
['Можно заказать один выезд?','Да. Укажите город, модель и симптомы неисправности. Для разовой диагностики согласуем доступ, время и стоимость выезда.'],
['Как рассчитывается стоимость годового ТО?','Учитываем количество систем, расположение объектов, периодичность ТО, сроки реакции и объём отчётности. Аварийные выезды можно выделить отдельной строкой.'],
['Включены ли запчасти в цену?','Состав расходных материалов и лимит на замену деталей определяем в договоре. Работы за пределами согласованного объёма оцениваем отдельно.'],
['Что делать, если нет готового ТЗ?','Начните с перечня техники и адресов. Укажите, когда можно остановить оборудование и как часто требуются проверки. '+link('procurement','Скачать шаблон перечня →')]
].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join(''))
const examples=block('Примеры задач',grid([[1,'Музейная экспозиция','art'],[3,'Конференц-зал','hall'],[4,'Фасад здания','']].map(([i,title,img])=>`<article class="example">${pic(services[i].img,img)}<h3>${title}</h3><p>${services[i].task}</p>${link(work(i),'Состав работ →')}</article>`))+'<p class="note">Фотографии иллюстрируют типы объектов.</p>')
const hero=`<section class="hero">${pic('w-museum','art',true)}<div class="wrap"><div class="tag">KMR Systems &nbsp; / &nbsp; Сервис по России</div><h1>Сервис ИБП<br>и мультимедийных<br><em>систем</em></h1><p>Обслуживаем технику в музеях, конференц-залах и на предприятиях. Проводим диагностику, ремонт и плановое ТО по договору.</p><div class="actions">${cta}${link('work','Выбрать услугу ↓','outline')}</div></div></section>`
const buy=block('',`<div class="row"><div><div class="tag">44-ФЗ &nbsp; / &nbsp; 223-ФЗ &nbsp; / &nbsp; Коммерческие закупки</div><h2>Готовите закупку?</h2><p>Соберите данные для расчёта стоимости обслуживания по каждому объекту.</p></div>${link('procurement','Материалы для закупки →','btn')}</div>`,'buy')
page('','Техническое обслуживание и ремонт оборудования','Сервис ИБП, мультимедийных систем, Crestron и систем оповещения для организаций по России. Разовые работы и годовое ТО.',hero.replace('услугу ↓','услугу →')+directory+buy+examples+stages+faq)
detail('work','Услуги для организаций','Выберите тип объекта, чтобы найти подходящие услуги. В каждом разделе указаны состав работ и данные для расчёта.',directory+buy+faq)
services.forEach((s,i)=>{
 const action=link('contact?service='+s.slug,'Обсудить работы ↗','btn')
 page(work(i),s.title,s.description,intro(s.title,s.description,link('work','Услуги'),action)+block('',`<div class="split"><div><h2>Состав работ</h2><ol>${s.scope.map(x=>'<li>'+x+'</li>').join('')}</ol></div>${pic(s.img,i===1?'art':i===3?'hall':'')}</div>`)+block('',cards([['Пример задачи',s.task],['Что получит заказчик',s.result],['Для расчёта',s.needs,action]]),'tint')+buy,s.img)
})
detail('industries','Объекты обслуживания','Для каждого объекта согласуем график, условия доступа и допустимое время перерыва в работе систем.',block('',groups.slice(1).map(([name,ids],i)=>`<div class="industry"><h2>${name}</h2><div><p>${['Проверки до открытия экспозиции, синхронизация видео и звука, тестирование интерактивных зон.','Проверка переговорных перед совещаниями, настройка панелей и восстановление видеосвязи.','Плановое обслуживание источников питания, проверка оповещения и диагностика оборудования по участкам.','Обслуживание по адресному перечню, оформление журналов ТО и сводных ведомостей.'][i]}</p>${ids.map(id=>link(work(id),services[id].short+' ↗')).join(' ')}</div></div>`).join(''))+buy)
detail('projects','Примеры сервисных работ','Типовые ситуации на объектах и способы их решения. Фотографии приведены для иллюстрации.',examples+block('Другие задачи',cards([0,2,5,6].map(i=>[services[i].short,services[i].task,link(work(i),'Подробнее →')])),'tint'))
const csv='\ufeffГород;Адрес;Помещение;Тип оборудования;Производитель;Модель;Количество;Периодичность ТО;Срок договора;Допустимое время остановки;Срок реакции;Запчасти;Примечания\r\n'
const download='<a class="btn" download="KMR-equipment.csv" href="data:text/csv;charset=utf-8,'+encodeURIComponent(csv)+'">Скачать шаблон для Excel ↓</a>'
detail('procurement','Для отдела закупок','Подготовьте запрос коммерческого предложения для обоснования НМЦК или сравнения стоимости сервиса по 44-ФЗ, 223-ФЗ и коммерческим закупкам.',block('Что указать в запросе',cards([['Оборудование','Для каждой модели укажите количество и адрес. Отметьте технику с известными неисправностями.'],['Регламент','Укажите срок договора, количество плановых выездов, часы доступа и время реакции на аварии.'],['Условия расчёта','Уточните, нужны ли запчасти, какая отчётность требуется и до какой даты вы ждёте предложение.']]))+block('Как сравнить предложения','<p>Запросите отдельно цену планового ТО, дополнительного выезда, расходных материалов и ремонта. Для нескольких адресов попросите разбивку по объектам.</p>'+cta,'tint')+faq,download)
detail('report','Пример отчёта о ТО','Учебный пример заполнения для мультимедийного зала. Фактический состав отчёта зависит от договора.',block('Результаты проверки',cards([['Проектор № 1','Воспроизведение с основного источника стабильное. При переключении на резервный вход периодически пропадает сигнал.'],['Коммутатор','На тестовом кабеле сигнал восстановлен. Дефект повторяется со штатным кабелем.'],['Рекомендации','Согласовать замену кабеля и повторное тестирование обоих входов до следующего показа.']])+'<p>В итоговом документе указываются адрес, дата, инвентарные номера, ответственные лица и подписи сторон.</p><button class="btn" onclick="window.print()">Печать / PDF</button>'))
detail('about','О KMR Systems','Обслуживаем технические системы организаций по России. Согласуем график с эксплуатационной службой и готовим документы для приёмки работ.',stages+block('Форматы сотрудничества',cards([['Разовые работы','Диагностика, настройка и согласованный ремонт.',link('work','Услуги →')],['Сервисный договор','Плановые выезды, журнал обслуживания и работа по заявкам.',link('procurement','Для закупщиков →')],['Региональное сотрудничество','Привлекаем специалистов для работ на объектах в регионах.',link('partners','Партнёрам →')]]))+faq)
detail('partners','Региональным партнёрам','Приглашаем к сотрудничеству сервисные компании и профильных инженеров для выездов на объекты.',block('Что рассказать о себе',cards([['География','Укажите город, радиус выезда и доступные часы работы.'],['Компетенции','Перечислите модели оборудования, с которыми работали, приборы и профильные допуски.'],['Условия','Укажите ориентир стоимости выезда, ставку за смену и опыт подготовки отчётов.']])+'<p>В теме письма укажите «Партнёрство», город и специализацию.</p>'+link('contact','Контакты','btn')))
detail('lab','Оборудование и модели','Посмотрите, какие сведения о технике нужны инженеру для оценки задачи.',block('',services.map((s,i)=>'<details><summary>'+s.short+'</summary><p>'+s.needs+'</p>'+link(work(i),'Перейти к услуге →')+'</details>').join('')))
const aliases={'led-ekrany':'muzei','proektory':'muzei','servisnye-kontrakty':'','cisco':''}
for(const [old,id] of Object.entries(aliases)){
 const dest=base+'work/'+(id?id+'/':'')
 write('work/'+old+'/index.html','<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="robots" content="noindex"><title>KMR Systems</title><a href="'+dest+'">Каталог услуг</a><script>location.replace("'+dest+'"+location.search+location.hash)</script></html>')
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...Object.keys(pages),'contact'].map(p=>'  <url><loc>'+origin+(p?p+'/':'')+'</loc></url>').join('\n')+'\n</urlset>')
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'sitemap.xml\n')
// Keep original forms, analytics block and React routes intact.
const bundle=read('kmr-systems.js')
const nav='const kmrNavigation = '+JSON.stringify(menu.map(([id,label])=>({id,label,href:'/'+id})))+';'
if(!bundle.includes('const kmrNavigation = '))throw Error('Missing header')
write('kmr-systems.js',bundle.replace(/const kmrNavigation = [^\n]+/,nav))
const shell=legacy.replace('kmr-systems.js?v=3','kmr-systems.js?v=4').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,'').replace('https://infolight.ru/',origin).replace('</head>',`<script>
if(location.pathname.endsWith('/')) history.replaceState(null,'',location.pathname.slice(0,-1)+location.search+location.hash)
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||a.origin!==location.origin)return
 const p=a.pathname.slice(${base.length}).replace(/\\/$/,'')
 if(${JSON.stringify(Object.keys(pages))}.includes(p)||p.startsWith('work/')){
 e.preventDefault();e.stopPropagation();location.assign(a.href)
 }
},true)
</script></head>`)
for(const p of ['contact','privacy','blog','login','admin','landing'])write(p+'/index.html',shell.replace('property="og:url" content="'+origin+'"','property="og:url" content="'+origin+p+'/"'))
write('404.html',shell.replace('<head>','<head><meta name="robots" content="noindex">'))
for(const [p,html] of Object.entries(pages)){
 for(const [,url] of html.matchAll(/(?:href|src)="\/infolight-site\/([^"?]*)/g)){
 if(!fs.existsSync(url.endsWith('/')||!url?url+'index.html':url==='contact'?'contact/index.html':url))throw Error(p+' → '+url)
 }
}
console.log(Object.keys(pages).length+' static pages OK')
