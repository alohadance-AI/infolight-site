const hardware = document.querySelector('#hardware')
const modelChoice = document.querySelector('#model')
const useCase = document.querySelector('#use')
const users = document.querySelector('#users')
function updateQuote() {
  const standard = ['Qwen', 'DeepSeek'].includes(modelChoice.value) && !useCase.value.includes('архиву')
  const estimate = standard ? ['Комплект от 849 000 ₽', 'Установка от 59 000 ₽'][hardware.selectedIndex] : null
  document.querySelector('#estimate').textContent = estimate || 'Индивидуальный расчёт по вашей задаче'
  const subject = 'КП на локальный ИИ — ' + modelChoice.value
  const body = [
    'Добрый день! Прошу рассчитать стоимость установки локального ИИ.',
    'Оборудование — ' + hardware.value,
    'Модель — ' + modelChoice.value,
    'Задача — ' + useCase.value,
    'Одновременные пользователи — ' + users.value,
    'Город поставки — ',
    'Контакт для ответа — '
  ].join('\r\n')
  document.querySelector('#letter').href = 'mailto:service@infolight.ru?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
for (const field of [hardware, modelChoice, useCase, users]) field.addEventListener('change', updateQuote)
updateQuote()
