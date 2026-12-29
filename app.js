const english = document.documentElement.lang === 'en'
const root = english ? '../' : ''
const services = english ? [
  {
    id: 'basic', title: 'English for dental appointments', format: '60 minutes',
    intro: 'Practise speaking English with patients in a one-to-one online consultation. Bring a situation from your practice where you often struggle to find the right words, and we’ll work through it together.',
    groups: [
      ['The initial consultation', 'Practise starting a conversation, asking about symptoms and taking a medical history.', 'Learn to explain a treatment plan and describe X-ray findings in language your patient can understand.'],
      ['Vocabulary and pronunciation', 'Review and practise dental terminology, useful phrases and everyday expressions for talking to patients.', 'Work on pronunciation and intonation. We’ll identify common mistakes and practise correcting them.']
    ]
  },
  {
    id: 'advanced', title: 'Challenging clinical conversations', format: '60 minutes',
    intro: 'In this one-to-one online session, we’ll work through challenging conversations with patients and colleagues. Practise discussing clinical cases, reassuring anxious patients and resolving conflicts.',
    groups: [
      ['Clinical case discussions', 'Role-play conversations with patients and colleagues.', 'Review anonymised cases and X-rays to practise explaining your observations.', 'As a language exercise, draft sample treatment plans in line with professional standards and discuss them in English.'],
      ['Patient communication', 'Practise techniques for reassuring anxious patients and supporting their motivation.', 'Adapt your explanations to patients with different levels of health literacy.', 'Work through a step-by-step approach to de-escalating conflict in the clinic.']
    ]
  },
  {
    id: 'cv', title: 'CV and cover letter', format: 'Delivered in Word and PDF',
    intro: 'I’ll edit your existing documents in 5 days or prepare a new CV and cover letter in 7–10 calendar days. I’ll tailor your CV to a specific vacancy and check it against NZDC and AHPRA standards.',
    groups: [
      ['Editing and tailoring your documents', 'I’ll review your experience, skills and career goals in the context of the Australian and New Zealand job markets. We’ll discuss the suggested edits during a 30-minute Zoom call.', 'I’ll check your CV against NZDC and AHPRA standards, organise the information according to international practice and highlight achievements and skills relevant to the position.', 'I’ll optimise your CV for applicant tracking systems (ATS).', 'Your cover letter will explain why you’re a good fit for the role, taking local business culture and employer expectations into account.', 'The basic package suits early-career professionals. The extended package is for experienced candidates. The scope of editing depends in part on how many positions you’ve held.'],
      ['Full CV and cover letter preparation', 'I’ll interview you in English to discuss your skills, experience and career goals.', 'I’ll prepare your CV with NZDC and AHPRA standards and ATS requirements in mind, highlighting any relevant international experience.', 'Your cover letter will explain your motivation for working in the country, your understanding of local dental standards and the clinic’s culture, and your readiness to adapt to a new workplace.', 'Unlimited CV revisions are included for 10 working days after you receive your CV.', 'The final cost depends on the number of documents and the scope of work.']
    ]
  },
  {
    id: 'interview', title: 'Mock interview', format: 'Interview in English',
    intro: 'Rehearse an interview for a dental clinic in Australia or New Zealand. Choose a 75-minute session with verbal feedback or a 90–120-minute interview with written recommendations.',
    groups: [
      ['Express interview · 75 minutes', 'Rehearse answers to common interview questions and discuss clinical cases.', 'Get immediate feedback on typical scenarios, mistakes and answers that might raise concerns for employers.', 'Practise adjusting your approach and presenting your experience clearly.'],
      ['Full interview · 90–120 minutes', 'Discuss clinical cases, sterilisation protocols and working with local communities.', 'Review common mistakes and practise answering questions about cultural safety and respect for patients’ traditions.', 'Within three working days, I’ll send you a written checklist of areas to work on and a guide to infection control protocols in New Zealand and Australia.']
    ]
  }
] : [
  {
    id: 'basic', title: 'Английский на приёме', format: '60 минут',
    intro: 'На индивидуальной онлайн-консультации отработаем базовые навыки общения с пациентом на английском. Выберите ситуацию из своей практики, в которой вам бывает трудно подобрать слова.',
    groups: [
      ['Первичный приём', 'Потренируемся начинать разговор, уточнять жалобы и собирать анамнез.', 'Обсудим, как объяснить план лечения и рассказать простым языком, что видно на рентгеновском снимке.'],
      ['Лексика и произношение', 'Подберём и закрепим профильные термины, фразы и устойчивые выражения для общения с пациентом.', 'Поработаем над произношением и интонацией. Разберём типичные ошибки и способы их исправить.']
    ]
  },
  {
    id: 'advanced', title: 'Сложные диалоги в клинике', format: '60 минут',
    intro: 'На индивидуальной онлайн-сессии разберём сложные разговоры с пациентами и коллегами. Потренируемся обсуждать клинические случаи, снижать тревогу пациента и разрешать конфликты.',
    groups: [
      ['Обсуждение клинических случаев', 'Разыграем диалоги врача с пациентом и врача с коллегой.', 'Разберём учебные клинические случаи и рентгеновские снимки на обезличенных примерах.', 'В учебных целях составим типовые планы лечения по стандартам и обсудим их на английском.'],
      ['Общение с пациентами', 'Отработаем приёмы, которые помогают успокоить тревожного пациента и поддержать его мотивацию.', 'Адаптируем объяснения для пациентов с низким уровнем медицинской грамотности.', 'Разберём по шагам, как действовать в конфликтных ситуациях в клинике.']
    ]
  },
  {
    id: 'cv', title: 'Резюме и сопроводительное письмо', format: 'Готовые документы в Word и PDF',
    intro: 'Отредактирую ваши документы за 5 дней или подготовлю их под ключ за 7–10 календарных дней. Адаптирую резюме под конкретную вакансию и проверю его на соответствие стандартам NZDC и AHPRA.',
    groups: [
      ['Правка и адаптация документов', 'Изучу ваш опыт, навыки и карьерные цели с учётом требований рынка труда Австралии и Новой Зеландии. Правки обсудим в Zoom за 30 минут.', 'Проверю резюме на соответствие стандартам NZDC и AHPRA. Выстрою структуру по международным стандартам, выделю важные для вакансии компетенции и достижения.', 'Адаптирую резюме для систем автоматического отбора кандидатов (ATS).', 'В сопроводительном письме объясню, почему вы подходите на эту позицию, с учётом местной деловой культуры и ожиданий работодателя.', 'Базовый пакет подойдёт начинающим специалистам, расширенный рассчитан на опытных. Объём правок зависит в том числе от количества мест работы.'],
      ['Подготовка документов под ключ', 'Проведу подробное интервью на русском языке. Обсудим ваши навыки, опыт и карьерные цели.', 'Составлю резюме с учётом стандартов NZDC и AHPRA и требований систем отбора ATS. Выделю международный опыт, если он важен для вакансии.', 'В письме покажу вашу мотивацию работать в выбранной стране, знание местных стандартов стоматологической практики, понимание культуры клиники и готовность адаптироваться.', 'В течение 10 рабочих дней после получения резюме вы можете запросить любое количество правок резюме.', 'Итоговая стоимость зависит от количества документов и глубины проработки.']
    ]
  },
  {
    id: 'interview', title: 'Пробное собеседование', format: 'Интервью на английском',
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
// One entry per bookable option, shared by pricing and the enquiry form.
const promptOption = new Option(english ? 'Choose a service' : 'Выберите услугу', '')
promptOption.disabled = true
select.add(promptOption)
const offers = [
  ['free', 'Бесплатная консультация', 'Free consultation', '30', '', '', ''],
  ['basic', 'Английский на приёме', 'English for dental appointments', '60', '90', '2 500', '35'],
  ['advanced', 'Сложные диалоги в клинике', 'Challenging clinical conversations', '60', '120', '3 300', '45'],
  ['cv-basic', 'Базовая правка', 'Basic editing', '', '160–220', '4 400–6 000', '50–80'],
  ['cv-extended', 'Расширенная правка', 'Extended editing', '', '220–300', '6 000–8 200', '80–105'],
  ['cv-full', 'Подготовка под ключ', 'Full preparation', '', '300–400', '8 200–10 500', '100–135'],
  ['express', 'Экспресс', 'Express interview', '75', '190', '5 200', '65'],
  ['full', 'Полное собеседование', 'Full interview', '90–120', '300', '8 200', '110']
]
const groupTitles = english
  ? ['Consultations', 'CV and cover letter', 'Mock interview']
  : ['Консультации', 'Резюме и сопроводительное письмо', 'Пробное собеседование']
let group
offers.forEach(([key, ru, en, minutes, byn, rub, usd], index) => {
  const section = [0, 3, 6].indexOf(index)
  if (section >= 0) {
    group = document.createElement('optgroup')
    group.label = groupTitles[section]
    select.append(group)
    rates.insertAdjacentHTML('beforeend', `<h3>${group.label}</h3>`)
  }
  const title = english ? en : ru
  const time = minutes ? ' · ' + minutes + (english ? ' min' : ' мин') : ''
  const price = usd ? (english ? '$' + usd + ' USD' : byn + ' BYN') : (english ? 'Free' : 'Бесплатно')
  const label = (key.startsWith('cv-') ? (english ? 'CV · ' : 'Резюме · ') : key === 'express' && !english ? 'Собеседование · ' : '') + title + time
  group.append(new Option(label + (usd ? ' · ' + price : ''), key))
  rates.insertAdjacentHTML('beforeend', `<a href="#contacts" data-choice="${key}">
    <span>${title}${time}</span><strong>${price} ↗${!english && rub ? '<small>'+rub+' ₽</small>' : ''}</strong></a>`)
})
select.value = 'free'
services.forEach(({id, title, format, intro, groups}, i) => {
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
        <div class="cost"><a href="#prices">${english ? 'Pricing' : 'Стоимость'} ↓</a><a href="#contacts" data-choice="${id}">${english ? 'Book now' : 'Записаться'} ↗</a></div>
      </div>
    </article>`)
})
document.querySelectorAll('[data-choice]').forEach(link => {
  link.onclick = () => {
    const key = link.dataset.choice
    promptOption.text = english ? 'Choose a service' : 'Выберите услугу'
    if (key === 'cv' || key === 'interview') {
      select.value = ''
      select.options[0].text = (english ? 'Choose an option · ' : 'Выберите вариант · ') + groupTitles[key === 'cv' ? 1 : 2]
    } else select.value = key
    select.dispatchEvent(new Event('input', { bubbles: true }))
  }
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
const draft = fallback.querySelector('textarea')
const statusText = document.querySelector('#receipt')
const copy = document.querySelector('#copy')
const sent = document.querySelector('#sent')
form.oninput = () => {
  fallback.hidden = true
  statusText.hidden = true
}
form.onsubmit = event => {
  event.preventDefault()
  const data = Object.fromEntries(new FormData(form))
  const service = select.selectedOptions[0].text
  const telegram = event.submitter?.value === 'telegram'
  const heading = english ? 'Hello Natalia! I’d like to book a session.' : 'Здравствуйте, Наталья! Хочу записаться.'
  const body = [heading, service, data.person.trim(), data.contact.trim(), data.message.trim()].filter(Boolean).join('\n')
  draft.value = body
  copy.textContent = english ? 'Copy message' : 'Скопировать текст'
  fallback.querySelector('p').textContent = telegram
    ? (english ? 'Send your message to @dentgrasp in Telegram. If the draft is missing, copy it below.' : 'Отправьте сообщение @dentgrasp в Telegram. Если текст не появился, скопируйте его ниже.')
    : (english ? 'Send your email to dentgrasp@gmail.com. If the app didn’t open, copy the text below.' : 'Отправьте письмо на dentgrasp@gmail.com. Если почта не открылась, скопируйте текст ниже.')
  fallback.hidden = false
  statusText.hidden = true
  fallback.scrollIntoView({block:'nearest'})
  if (telegram) window.open('https://t.me/dentgrasp?text=' + encodeURIComponent(body), '_blank', 'noopener,noreferrer')
  else location.href = 'mailto:dentgrasp@gmail.com?subject='+encodeURIComponent('DentGrasp · '+service)+'&body='+encodeURIComponent(body)
}
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(draft.value)
    copy.textContent = english ? 'Copied' : 'Скопировано'
  } catch {
    draft.select()
    copy.textContent = english ? 'Select Copy on your device' : 'Нажмите «Копировать» на устройстве'
  }
}
sent.onclick = () => {
  fallback.hidden = true
  form.reset()
  select.value = 'free'
  draft.value = ''
  statusText.hidden = false
  statusText.focus()
}

const quickChat = document.querySelector('.quick-chat')
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(() => {
    quickChat.hidden = document.querySelector('.hero').getBoundingClientRect().bottom > 0 ||
      document.querySelector('#contacts').getBoundingClientRect().top < window.innerHeight
  })
  observer.observe(document.querySelector('.hero'))
  observer.observe(document.querySelector('#contacts'))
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
