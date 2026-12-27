const english = document.documentElement.lang === 'en'
const root = english ? '../' : ''
const services = english ? [
  {
    id: 'basic', title: 'English for dental appointments', price: '90 BYN', format: '60 minutes', terms: '2 500 ₽',
    intro: 'Practise speaking English with patients in a one-to-one online consultation. Bring a situation from your practice where you often struggle to find the right words, and we’ll work through it together.',
    groups: [
      ['The initial consultation', 'Practise starting a conversation, asking about symptoms and taking a medical history.', 'Learn to explain a treatment plan and describe X-ray findings in language your patient can understand.'],
      ['Vocabulary and pronunciation', 'Review and practise dental terminology, useful phrases and everyday expressions for talking to patients.', 'Work on pronunciation and intonation. We’ll identify common mistakes and practise correcting them.']
    ]
  },
  {
    id: 'advanced', title: 'Challenging clinical conversations', price: '120 BYN', format: '60 minutes', terms: '3 300 ₽',
    intro: 'In this one-to-one online session, we’ll work through challenging conversations with patients and colleagues. Practise discussing clinical cases, reassuring anxious patients and resolving conflicts.',
    groups: [
      ['Clinical case discussions', 'Role-play conversations with patients and colleagues.', 'Review anonymised cases and X-rays to practise explaining your observations.', 'As a language exercise, draft sample treatment plans in line with professional standards and discuss them in English.'],
      ['Patient communication', 'Practise techniques for reassuring anxious patients and supporting their motivation.', 'Adapt your explanations to patients with different levels of health literacy.', 'Work through a step-by-step approach to de-escalating conflict in the clinic.']
    ]
  },
  {
    id: 'cv', title: 'CV and cover letter', price: 'From 160 BYN', terms: 'Basic editing · 160–220 BYN / 4 400–6 000 ₽<br>Extended editing · 220–300 BYN / 6 000–8 200 ₽<br>Full preparation · 300–400 BYN / 8 200–10 500 ₽', format: 'Delivered in Word and PDF',
    intro: 'I’ll edit your existing documents in 5 days or prepare a new CV and cover letter in 7–10 days. I’ll tailor your CV to a specific vacancy and check it against NZDC and AHPRA standards.',
    groups: [
      ['Editing and tailoring your documents', 'I’ll review your experience, skills and career goals in the context of the Australian and New Zealand job markets. We’ll discuss the suggested edits during a 30-minute Zoom call.', 'I’ll check your CV against NZDC and AHPRA standards, organise the information according to international practice and highlight achievements and skills relevant to the position.', 'I’ll optimise your CV for applicant tracking systems (ATS).', 'Your cover letter will explain why you’re a good fit for the role, taking local business culture and employer expectations into account.', 'The basic package suits early-career professionals. The extended package is for experienced candidates. The scope of editing depends in part on how many positions you’ve held.'],
      ['Full CV and cover letter preparation', 'I’ll interview you in Russian or English to discuss your skills, experience and career goals.', 'I’ll prepare your CV with NZDC and AHPRA standards and ATS requirements in mind, highlighting any relevant international experience.', 'Your cover letter will explain your motivation for working in the country, your understanding of local dental standards and the clinic’s culture, and your readiness to adapt to a new workplace.', 'The final cost depends on the number of documents and the scope of work.']
    ]
  },
  {
    id: 'interview', title: 'Mock interview', price: 'From 190 BYN', terms: 'Express 190 BYN · Full interview 320 BYN', format: 'Interview in English',
    intro: 'Rehearse an interview for a dental clinic in Australia or New Zealand. Choose a 75-minute session with verbal feedback or a 90–120-minute interview with written recommendations.',
    groups: [
      ['Express interview · 75 minutes', 'Rehearse answers to common interview questions and discuss clinical cases.', 'Get immediate feedback on typical scenarios, mistakes and answers that might raise concerns for employers.', 'Practise adjusting your approach and presenting your experience clearly.'],
      ['Full interview · 90–120 minutes', 'Discuss clinical cases, sterilisation protocols and working with local communities.', 'Review common mistakes and practise answering questions about cultural safety and respect for patients’ traditions.', 'Within three working days, I’ll send you a written checklist of areas to work on and a guide to infection control protocols in New Zealand and Australia.']
    ]
  }
] : [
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
    intro: 'На индивидуальной онлайн-сессии разберём сложные разговоры с пациентами и коллегами. Потренируемся обсуждать клинические случаи, снижать тревогу пациента и разрешать конфликты.',
    groups: [
      ['Обсуждение клинических случаев', 'Разыграем диалоги врача с пациентом и врача с коллегой.', 'Разберём учебные клинические случаи и рентгеновские снимки на обезличенных примерах.', 'В учебных целях составим типовые планы лечения по стандартам и обсудим их на английском.'],
      ['Общение с пациентами', 'Отработаем приёмы, которые помогают успокоить тревожного пациента и поддержать его мотивацию.', 'Адаптируем объяснения для пациентов с низким уровнем медицинской грамотности.', 'Разберём по шагам, как действовать в конфликтных ситуациях в клинике.']
    ]
  },
  {
    id: 'cv', title: 'Резюме и сопроводительное письмо', price: 'от 160 BYN', terms: 'Базовая правка · 160–220 BYN / 4 400–6 000 ₽<br>Расширенная правка · 220–300 BYN / 6 000–8 200 ₽<br>Под ключ · 300–400 BYN / 8 200–10 500 ₽', format: 'Готовые документы в Word и PDF',
    intro: 'Отредактирую ваши документы за 5 дней или подготовлю их под ключ за 7–10 дней. Адаптирую резюме под конкретную вакансию и проверю его на соответствие стандартам NZDC и AHPRA.',
    groups: [
      ['Правка и адаптация документов', 'Изучу ваш опыт, навыки и карьерные цели с учётом требований рынка труда Австралии и Новой Зеландии. Правки обсудим в Zoom за 30 минут.', 'Проверю резюме на соответствие стандартам NZDC и AHPRA. Выстрою структуру по международным стандартам, выделю важные для вакансии компетенции и достижения.', 'Адаптирую резюме для систем автоматического отбора кандидатов (ATS).', 'В сопроводительном письме объясню, почему вы подходите на эту позицию, с учётом местной деловой культуры и ожиданий работодателя.', 'Базовый пакет подойдёт начинающим специалистам, расширенный рассчитан на опытных. Объём правок зависит в том числе от количества мест работы.'],
      ['Подготовка документов под ключ', 'Проведу подробное интервью на русском или английском. Обсудим ваши навыки, опыт и карьерные цели.', 'Составлю резюме с учётом стандартов NZDC и AHPRA и требований систем отбора ATS. Выделю международный опыт, если он важен для вакансии.', 'В письме покажу вашу мотивацию работать в выбранной стране, знание местных стандартов стоматологической практики, понимание культуры клиники и готовность адаптироваться.', 'Итоговая стоимость зависит от количества документов и глубины проработки.']
    ]
  },
  {
    id: 'interview', title: 'Пробное собеседование', price: 'от 190 BYN', terms: 'Экспресс 190 BYN · Полная версия 320 BYN', format: 'Интервью на английском',
    intro: 'Проведём пробное интервью на английском для работы в клинике Австралии или Новой Зеландии. Можно выбрать экспресс-разбор ответов за 75 минут или подробное интервью на 90–120 минут с письменными рекомендациями.',
    groups: [
      ['Экспресс-симуляция · 75 минут', 'Отрепетируем ответы на основные вопросы работодателя и обсудим клинические случаи.', 'Сразу разберём типичные сценарии, ошибки и ответы, которые могут насторожить работодателя.', 'Подскажу, как скорректировать поведение на собеседовании и точнее рассказать о своём опыте.'],
      ['Полное погружение · 90–120 минут', 'Обсудим клинические случаи, вопросы по стерилизации и особенности работы с местным населением.', 'Разберём ошибки и типичные ситуации. Отработаем вопросы о культурной безопасности и уважении к традициям пациентов.', 'В течение трёх рабочих дней после встречи пришлю письменный чек-лист с темами для доработки и руководство по протоколам инфекционного контроля в Новой Зеландии и Австралии.']
    ]
  }
]
const form = document.querySelector('form')
const select = form.elements.service
const rates = document.querySelector('#rates')
rates.innerHTML = english
  ? '<a href="#contacts" data-choice="0">Consultation · 30 minutes <strong>Free ↗</strong></a>'
  : '<a href="#contacts" data-choice="0">Консультация · 30 минут <strong>Бесплатно ↗</strong></a>'
services.forEach(({id, title, price, format, terms, intro, groups}, i) => {
  select.add(new Option(title))
  rates.insertAdjacentHTML('beforeend', `<a href="#contacts" data-choice="${i+1}"><span>${title}<small>${terms}</small></span><strong>${price} ↗</strong></a>`)
  const section = document.querySelector(i < 2 ? '#english .cards' : '#career .cards')
  section.insertAdjacentHTML('beforeend', `
    <article id="${id}">
      <img src="${root}assets/service${i}.jpg" alt="" loading="lazy">
      <div class="description">
        <h3>${title}</h3>
        <p>${format}</p>
        <div class="overview">${intro}</div>
        <details>
          <summary>${english ? (i < 2 ? 'What’s included?' : 'Compare options') : (i < 2 ? 'Что входит в консультацию' : 'Сравнить варианты')}</summary>
          ${groups.map(([heading, ...items]) => `<h4>${heading}</h4>
            <ul>${items.map(item => '<li>'+item+'</li>').join('')}</ul>`).join('')}
        </details>
        <div class="cost"><a href="#prices">${english ? 'Pricing' : 'Стоимость'} ↓</a><a href="#contacts" data-choice="${i+1}">${english ? 'Book now' : 'Записаться'} ↗</a></div>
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
const captions = {
  44: 'Graduation at AUT, Auckland', 34: 'Graduation ceremony', 52: 'Academic award',
  43: 'Clinical skills practice at AUT', 48: 'With colleagues', 49: 'Mobile dental van',
  36: 'Working in a mobile dental van', 46: 'My workstation at the clinic', 47: 'Dental treatment room'
}
let current = 0
function slide(step) {
  current = (current + step + photos.length) % photos.length
  const [file, caption] = photos[current]
  const text = english ? captions[file] : caption
  const image = document.querySelector('#archive')
  image.src = root + 'photo_2026-12-14_21-38-'+file+'.jpg'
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

const languageLink = document.querySelector('.languages a')
if (languageLink) {
  const target = new URL(languageLink.href)
  if (location.protocol === 'file:') target.pathname += 'index.html'
  languageLink.href = target.href
  let requested = location.hash
  window.addEventListener('hashchange', () => { requested = location.hash })
  window.addEventListener('scrollend', () => { requested = '' })
  languageLink.addEventListener('click', () => {
    if (requested && document.getElementById(requested.slice(1))) {
      target.hash = requested
      languageLink.href = target.href
      return
    }
    const sections = [...document.querySelectorAll('main[id], section[id], article[id]')]
    const active = sections.reverse().find(el => {
      const rect = el.getBoundingClientRect()
      return rect.top <= 115 && rect.bottom > 115 && el.getClientRects().length
    })
    target.hash = active && active.id !== 'top' ? active.id : ''
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2) target.hash = 'contacts'
    languageLink.href = target.href
  })
}
