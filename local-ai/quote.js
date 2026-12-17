const hardware = document.querySelector('#hardware')
const plan = document.querySelector('#plan')
const modelChoice = document.querySelector('#model')
const useCase = document.querySelector('#use')
const users = document.querySelector('#users')
function updateQuote() {
  const server = Boolean(plan) || hardware.selectedIndex === 1
  const standard = ['Qwen', 'DeepSeek'].includes(modelChoice.value) && !useCase.value.includes('архиву')
  let estimate = 'Индивидуальный расчёт по вашей задаче'
  if (standard && server) {
    estimate = ['Установка на сервер — 130 000–150 000 ₽','Установка и запуск — 130 000 ₽','Запуск с нагрузочным тестом — 150 000 ₽'][plan?.selectedIndex || 0]
  } else if (standard && hardware.selectedIndex === 0) {
    estimate = 'Комплект от 849 000 ₽'
  }
  document.querySelector('#estimate').textContent = estimate
  const subject = (server ? 'Установка ИИ на сервер заказчика — ' : 'КП на локальный ИИ — ') + modelChoice.value
  const body = [
    'Добрый день! Прошу рассчитать стоимость установки локального ИИ.',
    'Оборудование — ' + (hardware?.value || 'Сервер заказчика'),
    ...(plan ? ['Вариант работ — ' + plan.value.split(' — ')[0]] : []),
    estimate,
    'Модель — ' + modelChoice.value,
    'Задача — ' + useCase.value,
    'Одновременные пользователи — ' + users.value,
    ...(server ? ['Процессор, ОЗУ, свободное место — ', 'Видеокарта и видеопамять — ', 'Операционная система — '] : ['Город поставки — ']),
    'Контакт для ответа — '
  ].join('\r\n')
  document.querySelector('#letter').href = 'mailto:service@infolight.ru?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
for (const field of [hardware, plan, modelChoice, useCase, users].filter(Boolean)) field.addEventListener('change', updateQuote)
for (const link of document.querySelectorAll('[data-plan]')) {
  link.addEventListener('click', () => {
    plan.selectedIndex = Number(link.dataset.plan)
    updateQuote()
  })
}
updateQuote()
