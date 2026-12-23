const services = [
  {
    id: 'basic', title: 'Английский на приёме', price: '90 BYN', format: '60 минут', terms: '2 500 ₽',
    intro: 'На индивидуальной онлайн-консультации отработаем базовые навыки общения с пациентом на английском. Выберите ситуацию из своей практики, в которой вам бывает трудно подобрать слова.',
    groups: [
      ['Первичный приём', 'Потренируемся начинать разговор, уточнять жалобы и собирать анамнез.', 'Обсудим, как объяснить план лечения и рассказать простым языком, что видно на рентгеновском снимке.'],
      ['Лексика и произношение', 'Подберём и закрепим профильные термины, фразы и устойчивые выражения для общения с пациентом.', 'Поработаем над произношением и интонацией. Разберём типичные ошибки и способы их исправить.']
    ]
  },
  {
    id: 'advanced', title: 'Сложные диалоги в клинике', price: '120 BYN', format: '60 минут', terms: '3 300 ₽',
    intro: 'На индивидуальной онлайн-консультации разберём сложные разговоры с пациентами и коллегами. Потренируемся обсуждать клинические случаи, снижать тревогу пациента и разрешать конфликты.',
    groups: [
      ['Обсуждение клинических случаев', 'Разыграем диалоги врача с пациентом и врача с коллегой.', 'Разберём учебные клинические случаи и рентгеновские снимки на обезличенных примерах.', 'В учебных целях составим типовые планы лечения по стандартам и обсудим их на английском.'],
      ['Общение с пациентами', 'Отработаем приёмы, которые помогают успокоить тревожного пациента и поддержать его мотивацию.', 'Адаптируем объяснения для пациентов с низким уровнем медицинской грамотности.', 'Разберём по шагам, как действовать в конфликтных ситуациях в клинике.']
    ]
  },
  {
    id: 'cv', title: 'Резюме и сопроводительное письмо', price: 'от 160 BYN', terms: 'Базовая правка · 160–220 BYN / 4 400–6 000 ₽<br>Расширенная правка · 220–300 BYN / 6 000–8 200 ₽<br>Под ключ · 300–400 BYN / 8 200–10 500 ₽', format: 'Готовые документы в Word и PDF',
    intro: 'Отредактирую ваши документы за 5 дней или подготовлю их под ключ за 5–7 дней. Адаптирую резюме под конкретную вакансию и проверю его на соответствие стандартам NZDC и AHPRA.',
    groups: [
      ['Правка и адаптация документов', 'Изучу ваш опыт, навыки и карьерные цели с учётом требований рынка труда Австралии и Новой Зеландии. Правки обсудим в Zoom за 30 минут.', 'Проверю резюме на соответствие стандартам NZDC и AHPRA. Выстрою структуру по международным стандартам, выделю важные для вакансии компетенции и достижения.', 'Адаптирую резюме для систем автоматического отбора кандидатов (ATS).', 'В сопроводительном письме объясню, почему вы подходите на эту позицию, с учётом местной деловой культуры и ожиданий работодателя.', 'Базовый пакет подойдёт начинающим специалистам, расширенный рассчитан на опытных. Объём правок зависит в том числе от количества мест работы.'],
      ['Подготовка документов под ключ', 'Проведу подробное интервью на русском или английском. Обсудим ваши навыки, опыт и карьерные цели, в том числе как представить нестандартный профессиональный путь.', 'Составлю резюме с учётом стандартов NZDC и AHPRA и требований систем отбора ATS. Выделю международный опыт, если он важен для вакансии.', 'В письме покажу вашу мотивацию работать в выбранной стране, знание местных стандартов стоматологической практики, понимание культуры клиники и готовность адаптироваться.', 'После ответа работодателя возможна доработка документов под его запросы. Итоговая стоимость зависит от количества документов и глубины проработки.']
    ]
  },
  {
    id: 'interview', title: 'Пробное собеседование', price: 'от 190 BYN', terms: 'Экспресс 190 BYN · Полная версия 320 BYN', format: 'Интервью на английском',
    intro: 'Проведём пробное интервью на английском для работы в клинике Австралии или Новой Зеландии. Можно выбрать экспресс-разбор ответов за 75 минут или подробное интервью на 90–120 минут с письменными рекомендациями.',
    groups: [
      ['Экспресс-симуляция · 75 минут', 'Отрепетируем ответы на основные вопросы работодателя и обсудим клинические случаи.', 'Сразу разберём типичные сценарии, ошибки и ответы, которые могут насторожить работодателя.', 'Подскажу, как скорректировать поведение на собеседовании и точнее рассказать о своём опыте.'],
      ['Полное погружение · 90–120 минут', 'Подробно обсудим клинические случаи, стерилизацию и особенности работы с местным населением.', 'Разберём ошибки и типичные ситуации. Отработаем вопросы о культурной безопасности и уважении к традициям пациентов.', 'В течение трёх рабочих дней после встречи пришлю письменный чек-лист с темами для доработки и руководство по протоколам инфекционного контроля в Новой Зеландии и Австралии.']
    ]
  }
]
const form = document.querySelector('form')
const select = form.elements.service
const rates = document.querySelector('#rates')
rates.innerHTML = '<a href="#contacts" data-choice="0">Вводная встреча · 30 минут <strong>Бесплатно ↗</strong></a>'
services.forEach(({id, title, price, format, terms, intro, groups}, i) => {
  select.add(new Option(title))
  rates.insertAdjacentHTML('beforeend', `<a href="#contacts" data-choice="${i+1}"><span>${title}<small>${terms}</small></span><strong>${price} ↗</strong></a>`)
  const section = document.querySelector(i < 2 ? '#english .cards' : '#career .cards')
  section.insertAdjacentHTML('beforeend', `
    <article id="${id}">
      <img src="assets/service${i}.jpg" alt="" loading="lazy">
      <div class="description">
        <h3>${title}</h3>
        <p>${format}</p>
        <div class="overview">${intro}</div>
        <details>
          <summary>${i < 2 ? 'Что входит в консультацию' : 'Сравнить варианты'}</summary>
          ${groups.map(([heading, ...items]) => `<h4>${heading}</h4>
            <ul>${items.map(item => '<li>'+item+'</li>').join('')}</ul>`).join('')}
        </details>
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
  [43, 'Отработка навыков в AUT'], [48, 'С коллегами'], [49, 'Мобильный стоматологический фургон'],
  [36, 'Работа в мобильном стоматологическом фургоне'], [46, 'Рабочее место в клинике'], [47, 'Кабинет для приёма пациентов']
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
