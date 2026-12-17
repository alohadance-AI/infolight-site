const hardware = document.querySelector('#hardware')
const modelChoice = document.querySelector('#model')
const useCase = document.querySelector('#use')
const users = document.querySelector('#users')
function updateQuote() {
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
