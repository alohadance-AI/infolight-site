const useCase = document.querySelector('#use')
const users = document.querySelector('#users')
function updateQuote() {
  const subject = 'КП на ASUS Ascent GX10 + Qwen'
  const body = [
    'Добрый день! Прошу рассчитать поставку ASUS Ascent GX10 (128 ГБ, SSD 1 ТБ) с установкой Qwen3.6-35B-A3B.',
    'Задача — ' + useCase.value,
    'Одновременные пользователи — ' + users.value,
    'Город поставки — ',
    'Контакт для ответа — '
  ].join('\r\n')
  document.querySelector('#letter').href = 'mailto:service@infolight.ru?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
for (const field of [useCase, users]) field.addEventListener('change', updateQuote)
updateQuote()
