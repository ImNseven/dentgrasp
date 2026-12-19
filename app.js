const services = [
  {
    id: 'basic', title: 'Английский на приёме', price: '90 BYN', format: '60 минут', terms: '2 500 ₽',
    items: ['Отрепетируем первичный приём и сбор анамнеза', 'Объясним снимок и план лечения простыми словами', 'Разберём профессиональную лексику, произношение и интонацию']
  },
  {
    id: 'advanced', title: 'Сложные диалоги в клинике', price: '120 BYN', format: '60 минут', terms: '3 300 ₽',
    items: ['Обсудим с коллегой обезличенный клинический случай', 'Подберём слова, чтобы успокоить тревожного пациента', 'Потренируемся отвечать на возражения и разрешать конфликты']
  },
  {
    id: 'cv', title: 'Резюме и сопроводительное письмо', price: 'от 160 BYN', terms: 'Правка 160–220 BYN или 220–300 BYN для расширенного пакета. С нуля 300–400 BYN.', format: 'Готовые документы в Word и PDF',
    items: ['Адаптируем ваш опыт под конкретную вакансию', 'Отредактирую документы за 5 дней и обсужу с вами правки на 30-минутном созвоне', 'Подготовка с нуля по итогам интервью за 5–7 дней']
  },
  {
    id: 'interview', title: 'Пробное собеседование', price: 'от 190 BYN', terms: 'Экспресс 190 BYN · Полная версия 320 BYN', format: 'Интервью на английском',
    items: ['Прорепетируем ответы на вопросы работодателя и разберём клинические ситуации', 'Экспресс-формат с устным разбором, 75 минут', 'Полная версия, 90–120 минут. В течение трёх рабочих дней получите чек-лист и памятку по инфекционному контролю']
  }
]
const form = document.querySelector('form')
const select = form.elements.service
const rates = document.querySelector('#rates')
rates.innerHTML = '<a href="#contacts" data-choice="0">Вводная встреча · 30 минут <strong>Бесплатно ↗</strong></a>'
services.forEach(({id, title, price, format, terms, items}, i) => {
  select.add(new Option(title))
  rates.insertAdjacentHTML('beforeend', `<a href="#contacts" data-choice="${i+1}"><span>${title}<small>${terms}</small></span><strong>${price} ↗</strong></a>`)
  const section = document.querySelector(i < 2 ? '#english .cards' : '#career .cards')
  section.insertAdjacentHTML('beforeend', `
    <article id="${id}">
      <img src="assets/service${i}.jpg" alt="" loading="lazy">
      <div class="description">
        <h3>${title}</h3>
        <p>${format}</p>
        <ul>${items.map(item => '<li>'+item+'</li>').join('')}</ul>
        <div class="cost"><a href="#prices">Стоимость ↓</a><a href="#contacts" data-choice="${i+1}">Записаться ↗</a></div>
      </div>
    </article>`)
})
document.querySelectorAll('[data-choice]').forEach(link => {
  link.onclick = () => { select.selectedIndex = Number(link.dataset.choice) }
})
const menu = document.querySelector('#menu')
const toggle = document.querySelector('#toggle')
function showMenu(open) {
  toggle.setAttribute('aria-expanded', open)
  toggle.textContent = open ? '×' : '☰'
  menu.classList.toggle('open', open)
}
toggle.onclick = () => showMenu(!menu.classList.contains('open'))
document.addEventListener('click', event => {
  if (event.target !== toggle) showMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') showMenu(false)
})
const photos = [
  [44, 'Выпускной в AUT, Окленд'], [34, 'Вручение дипломов'], [52, 'Академическая награда'],
  [43, 'Работа в клинике'], [48, 'С коллегами'], [49, 'Мобильная клиника WaiKids'],
  [36, 'Стоматологический кабинет'], [46, 'Рабочее место в клинике'], [47, 'Кабинет для приёма пациентов']
]
let current = 0
function slide(step) {
  current = (current + step + photos.length) % photos.length
  const [file, text] = photos[current]
  const image = document.querySelector('#archive')
  image.src = 'photo_2026-12-14_21-38-'+file+'.jpg'
  image.alt = text
  image.classList.toggle('sideways',file === 48)
  document.querySelector('#caption').textContent = text
}
document.querySelector('#prev').onclick = () => slide(-1)
document.querySelector('#next').onclick = () => slide(1)
const wave = document.querySelector('.wave')
for (let i=0; i<35; i++) {
  const line = document.createElement('i')
  line.style.height = (4 + Math.abs(Math.sin(i*1.82)*Math.sin(i*.27))*24)+'px'
  line.style.animationDelay = -i*.17+'s'
  wave.append(line)
}
const fallback = document.querySelector('#fallback')
form.oninput = () => {fallback.hidden = true}
form.onsubmit = event => {
  event.preventDefault()
  const data = Object.fromEntries(new FormData(form))
  const body = [data.person, data.contact, data.service, data.message].join('\n')
  fallback.hidden = false
  fallback.querySelector('textarea').value = body
  location.href = 'mailto:dentgrasp@gmail.com?subject='+encodeURIComponent('DentGrasp — '+data.service)+'&body='+encodeURIComponent(body)
}
