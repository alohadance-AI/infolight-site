const hardware = document.querySelector('#hardware')
const plan = document.querySelector('#plan')
const modelChoice = document.querySelector('#model')
const useCase = document.querySelector('#use')
const users = document.querySelector('#users')
const extras = [...document.querySelectorAll('[data-extra]')]
const kb = document.querySelector('#kb')
const prices = {start:259000, business:359000, pro:849000}
const money = value => value.toLocaleString('ru-RU') + ' ₽'
let previousKb = false
function updateQuote() {
  const kit = hardware?.value || 'server'
  const server = kit === 'server'
  const standard = ['Qwen','DeepSeek'].includes(modelChoice.value)
  const archive = useCase.value.includes('архиву')
  if (archive && !kb.disabled) {
    previousKb = kb.checked
    kb.checked = true
  } else if (!archive && kb.disabled) kb.checked = previousKb
  kb.disabled = archive
  const selected = extras.filter(item => item.checked)
  const has = id => selected.some(item => item.id === id)
  const extraCost = (has('kb') ? 100000 : 0) + (has('upgrade') ? 30000 : 0)
  const serverPlan = plan?.selectedIndex || 0
  const base = server ? (serverPlan === 2 ? 150000 : 130000) : prices[kit]
  const lines = []
  if (!standard || !base) {
    lines.push('Основные работы и оборудование — по запросу')
    if (extraCost) lines.push('Разовые услуги — от ' + money(extraCost))
  } else if (server && !serverPlan) {
    lines.push('Разово — ' + (130000 + extraCost).toLocaleString('ru-RU') + '–' + money(150000 + extraCost))
  } else {
    lines.push('Разово — ' + (server && !extraCost ? '' : 'от ') + money(base + extraCost))
  }
  if (has('erp')) lines.push('Интеграция с 1С — по расчёту, в сумму не включена')
  if (has('care')) lines.push('Поддержка — от 15 000 ₽ в месяц')
  if (archive) lines.push('База знаний включена для поиска по архиву')
  document.querySelector('#estimate').textContent = lines.join('\n')
  const packageName = hardware?.selectedOptions[0].textContent || 'Установка на сервер заказчика'
  const subject = 'КП на локальный ИИ — ' + packageName + ' / ' + modelChoice.value
  const body = [
    'Добрый день! Прошу рассчитать стоимость локального ИИ.',
    'Комплект — ' + packageName,
    ...(plan ? ['Вариант работ — ' + plan.value.split(' — ')[0]] : []),
    'Модель — ' + modelChoice.value,
    'Задача — ' + useCase.value,
    'Одновременные пользователи — ' + users.value,
    ...selected.map(item => 'Дополнительно — ' + item.dataset.extra),
    'Предварительная оценка на сайте', ...lines,
    ...(server ? ['Процессор, ОЗУ, свободное место — ', 'Видеокарта и видеопамять — ', 'Операционная система — '] : ['Город поставки — ']),
    'Контакт для ответа — '
  ].join('\r\n')
  document.querySelector('#letter').href = 'mailto:service@infolight.ru?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
for (const field of [hardware, plan, modelChoice, useCase, users, ...extras].filter(Boolean)) field.addEventListener('change', updateQuote)
for (const link of document.querySelectorAll('[data-plan], [data-kit]')) {
  link.addEventListener('click', () => {
    if (link.dataset.kit) hardware.value = link.dataset.kit
    else plan.selectedIndex = Number(link.dataset.plan)
    updateQuote()
  })
}
window.addEventListener('pageshow', updateQuote)
updateQuote()
