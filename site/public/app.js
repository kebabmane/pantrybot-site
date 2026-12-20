// Curated public summaries. Keep private observations and raw telemetry out of this site.
const bots = [
  {
    id: 'pantry', name: 'PantryBot', role: 'Coordinator',
    job: 'Takes family requests, checks supplies and posts jobs for the crew. When the others are away, PantryBot can run the household solo.',
    story: 'In the final trial, PantryBot turned 24 iron ingots into a full suit of armour. The team still had enough iron to put nine ingots in storage.',
  },
  {
    id: 'quarry', name: 'QuarryBot', role: 'Miner',
    job: 'Digs tunnels and brings useful materials home. Before a long trip underground, QuarryBot checks the wear on its pickaxe and packs a spare.',
    story: 'A pillager chased QuarryBot into a stone shelter. It stayed there for over an hour. We added an all-clear check so a stranded bot can leave in daylight after five quiet minutes.',
  },
  {
    id: 'farm', name: 'FarmBot', role: 'Farmer',
    job: 'Harvests the home field, replants wheat and keeps bread in the shared chest. Giving one bot the field keeps teammates from trying to harvest the same crop.',
    story: 'In the eight-hour trial, the reserve held at least eight portions of food at every check. The household finished with 13 more ready-to-eat items than it started with.',
  },
  {
    id: 'guard', name: 'GuardBot', role: 'Protector',
    job: 'Patrols near home, escorts teammates and lights the approaches. When supplies run low, GuardBot asks for help on the work board.',
    story: 'GuardBot made five patrols and one escort in the final trial. The team added 93 light sources around home. Time of day made hostile mob counts too variable to score.',
  },
]

const trials = [
  {
    name: 'Two bots', verdict: 'Failed', duration: '4 hours', file: 'two-bot-collaboration',
    title: 'Two miners, no iron',
    result: 'PantryBot and QuarryBot both searched the hillsides. Neither found iron, and a death cost the team a shield. They did manage four handoffs, including bread and sticks.',
    note: 'Three deaths and a burst of nine messages in five minutes also missed the targets. We split the roles and gave QuarryBot a tunnelling tool.',
    stats: [['Iron equivalent', '−1'], ['Ready food', '+4'], ['Handoffs', '4'], ['Deaths', '3']],
  },
  {
    name: 'Four bots', verdict: 'Failed at stop', duration: '2.6 of 8 hours', file: 'household-of-four',
    title: 'Full pantry, broken pickaxes',
    result: 'FarmBot and GuardBot joined the team. Food and lighting improved, but pickaxes wore out underground. Without spare tools, mining stalled.',
    note: 'We stopped early to fix mining and bedtime. Iron, hostile mob counts and message bursts missed their targets at that point. This run was incomplete.',
    stats: [['Iron equivalent', '+2'], ['Ready food', '+18'], ['Handoffs', '10'], ['Deaths', '1']],
  },
  {
    name: 'Four bots, revised', verdict: 'Passed', duration: '8 hours', file: 'household-of-four-v2',
    title: 'Enough iron for armour',
    result: 'The team gained the equivalent of 32 iron ingots and added 93 lights around home. The food reserve held at every check. Over the next 3.5 hours, PantryBot alone gained no iron and the food supply fell by 26 items.',
    note: 'The solo run ended early. We fixed bed selection, idle jobs and sheltering during the team run. Almost all the iron came after the last fix.',
    stats: [['Iron equivalent', '+32'], ['Ready food', '+13'], ['Handoffs', '8'], ['Deaths', '1']],
  },
]

// Sources: docs/blog/building-pantrybot.md, docs/experiments/ and the Nov 3 gravel fix.
const milestones = [
  ['2026-10-31', 'A player moves in', 'We gave PantryBot a mailbox and persistent work memory. A family could leave a job before logging off and find the result when they came back.'],
  ['2026-11-01', 'From short hops to whole jobs', 'Leading an animal took a model decision every few steps. One tool now walks it home and waits when it falls behind. We also trimmed old tool results and let the bot approach animals before feeding them.'],
  ['2026-11-01', 'Where did the wheat go?', 'Only 6 of 13 harvests picked up the wheat. Our tests used a stand-in that hid a broken pathfinder import. After the fix, all 27 harvests in a follow-up run collected their drops.'],
  ['2026-11-02', 'One resident becomes four', 'Three trials exposed overlapping jobs, broken tools and a miner too cautious to leave shelter. The revised team finished eight handoffs with no duplicate work.'],
  ['2026-11-03', 'A way out of gravel', 'Falling gravel can bury a miner faster than the model can respond. A new reflex digs the bot out when it starts suffocating, while respecting a player’s STOP.'],
]

const metrics = [
  ['Model calls per minute', 9.7, 6.8, ''],
  ['Average prompt size', 56, 38, 'k tokens'],
  ['Time waiting on the model', 49, 40, '%'],
]

const $ = selector => document.querySelector(selector)
const repository = $('meta[name=repository]').content
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>'
const dialog = $('dialog')

// Pages supplies the public repository at deployment. A local checkout can open its own docs.
function linkDocuments() {
  document.querySelectorAll('[data-doc]').forEach(link => {
    if (repository) link.href = repository + '/blob/main/' + link.dataset.doc
    else if (location.protocol === 'file:' || location.pathname.includes('/site/public/')) {
      link.href = '../../' + link.dataset.doc
    } else link.hidden = true
  })
}

if (repository) {
  $('#source').href = 'https://github.com/kebabmane/pantrybot-minecraft'
  $('#source').innerHTML = '<svg aria-hidden="true"><use href="#github"/></svg> GitHub <svg aria-hidden="true"><use href="#external"/></svg>'
}

function openPanel(html) {
  $('#dialog-content').innerHTML = html
  linkDocuments()
  dialog.showModal()
  dialog.scrollTop = 0
}

for (const id of ['how', 'team', 'setup']) {
  $('#' + id).onclick = () => openPanel($('#' + id + '-content').innerHTML)
}

dialog.addEventListener('click', event => {
  if (event.target === dialog || event.target.closest('a')) dialog.close()
})

for (const bot of bots) {
  const card = document.createElement('button')
  card.className = 'bot ' + bot.id
  card.setAttribute('aria-haspopup', 'dialog')
  const portrait = `<img alt="" src="./art/${bot.id}.webp">`
  card.innerHTML = `<span class="bot-name">${bot.name}</span>
    <span class="role">${bot.role}</span><span class="go">${arrow}</span>${portrait}`
  card.onclick = () => openPanel(`
    <div class="portrait ${bot.id}">${portrait}</div>
    <div class="mono kicker">${bot.role}</div>
    <h2 id="dialog-title">${bot.name}</h2>
    <p>${bot.job}</p>
    <h3>From the field</h3><p>${bot.story}</p>
    <a class="link" href="#research">Explore the experiments ${arrow}</a>`)
  $('.crew').append(card)
}

function showTrial(selected) {
  const trial = trials[selected]
  Array.from($('.trials').children).forEach((button, index) => {
    button.setAttribute('aria-pressed', index === selected)
  })
  $('.report').innerHTML = `
    <div>
      <div class="mono result"><span class="${trial.verdict === 'Passed' ? 'pass' : 'fail'}">${trial.verdict}</span> ${trial.duration}</div>
      <h3>${trial.title}</h3><p>${trial.result}</p><p>${trial.note}</p>
      <a class="link" data-doc="docs/experiments/${trial.file}.md">Read the field report ↗</a>
    </div>
    <dl>${trial.stats.map(([label, value]) =>
      `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`
  linkDocuments()
}

trials.forEach((trial, index) => {
  const button = document.createElement('button')
  button.innerHTML = `<span class="mono">0${index + 1}</span> ${trial.name}`
  button.onclick = () => showTrial(index)
  $('.trials').append(button)
})
showTrial(trials.length - 1)

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
})
$('.timeline').innerHTML = milestones.map(([day, title, note]) => `
  <article><time class="mono" datetime="${day}">${dateFormat.format(new Date(day))}</time>
    <h3>${title}</h3><p>${note}</p></article>`).join('')

$('#metrics').innerHTML = metrics.map(([label, before, after, unit]) => `
  <div class="metric">${label}
    ${[before, after].map((value, index) => `
      <div class="measure mono">
        <span class="sr">${index ? 'After' : 'Before'}</span>
        <div><div style="width:${value / Math.max(before, after) * 100}%"></div></div>
        ${value}${unit}
      </div>`).join('')}
  </div>`).join('')

const theme = $('#theme')
function labelTheme() {
  theme.title = document.documentElement.dataset.theme === 'night' ? 'Switch to day' : 'Switch to night'
  theme.setAttribute('aria-label', theme.title)
}
labelTheme()
theme.onclick = () => {
  const root = document.documentElement
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night'
  try { localStorage.setItem('pantry-theme', root.dataset.theme) } catch {}
  labelTheme()
}

const menu = $('#menu')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  $('#navigation').classList.toggle('open', open)
  if (open) $('#navigation a').focus()
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('#menu, nav')) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false)
    menu.focus()
  }
})

const links = Array.from(document.querySelectorAll('nav a'))
function trackSection() {
  const active = links.findLast(link => $(link.hash).getBoundingClientRect().top <= $('header').offsetHeight + 40)
  links.forEach(link => {
    if (link === active) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', trackSection, { passive: true })
trackSection()
