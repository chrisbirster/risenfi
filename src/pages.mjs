import {experiments} from './experiments.mjs'
import {categories, stories, story, latestEpisode, escapeHTML as e} from './catalog.mjs'
import {card, saveButton, player} from './layout.mjs'
import {icon, star} from './icons.mjs'

const underline = `<svg class="underline" viewBox="0 0 245 24" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M2 16C54 1 149-6 231 7L239 10L227 10L245 14C151 5 67 11 7 23L11 20L0 21Z"/><path d="M19 22Q134 3 223 16Q124 8 19 24Z" fill="currentColor"/></svg>`
export const intro = 'A podcast and blog for everyday people building multiple income streams on the road to financial independence.'
export function home(){
  return `<section class="wrap hero">
    <div class="hero-copy">
      <h1>Build income.<br>Buy back <em>time.${underline}</em></h1>
      <p>Practical ideas, honest numbers, and stories to help you escape the 9–5 and build multiple income streams.</p>
      <div class="hero-actions">
        <a class="btn orange" href="/start-here/">${icon('compass',21)} Start here</a>
        <button class="listen" aria-controls="player" aria-pressed="false"><span>${icon('play',17)}${icon('pause',16)}</span><strong>Play latest episode</strong></button>
      </div>
    </div>
    <img class="leap" fetchpriority="high" src="/art/leap.webp" width="1536" height="1024" alt="An office worker leaps from a city cliff toward the mountains with his briefcase in tow.">
  </section>
  <section class="wrap latest" id="latest">
    <div class="section-hd"><h2>${star}The latest</h2>
      <div class="filters" role="group" aria-label="Filter stories">
        <button data-filter="all" aria-pressed="true">All</button>
        ${categories.map(({type,title})=>`<button data-filter="${type}" aria-pressed="false">${icon(type,17)}${title}</button>`).join('')}
      </div>
    </div>
    <div class="grid" id="feed">${stories.map(card).join('')}</div>
    <div class="more"><button id="more" hidden class="btn outline">${icon('plus',18)} Show more</button></div>
  </section>
  <section class="wrap challenge">
    <div><small id="week-label">This week’s experiment</small>
      <div aria-live="polite">${experiments.map(([slug,headline,copy],index)=>`<article class="experiment" ${index?'hidden':''}>
        <h2>${e(headline)}</h2><p>${e(copy)}</p></article>`).join('')}</div>
    </div>
    <div class="stack">
      ${experiments.map(([slug],index)=>`<a href="${story(slug).path}" class="btn black experiment-link" ${index?'hidden':''}>${story(slug).type==='article'?'Read the guide':story(slug).type==='video'?'Watch the video':'Hear the idea'}</a>`).join('')}
      <button class="text-btn" data-next>${icon('shuffle',17)} Try another idea</button>
    </div>
    </section>${player()}`
}

const heading = {
  article:['Articles','A little more breathing room, one bill, customer, or free Saturday at a time.'],
  podcast:['The Rise N FI Podcast','Short audio experiments you can take on your commute. Each pilot pairs one business idea with a way to test it after work.'],
  video:['Videos','See where the money and the hours go. Follow a worked example, then try it with your own numbers.']
}
export function archive(type){
  const [title,description] = heading[type]
  return `<div class="wrap archive">
    <div class="section-hd"><div><h1>${title}</h1><p class="lead">${description}</p></div>
    ${type==='podcast'?'<button class="btn black" data-dialog="subscribe">'+icon('rss',16)+' Follow the show</button>':''}</div>
    <div class="grid">${stories.filter(s=>s.type===type).map(card).join('')}</div>
  </div>`
}

function media(s) {
  if(s.type==='article') return `<img class="article-art" src="${s.image}" width="768" height="512" alt="">`
  return `${s.type==='video'?`
    <video controls playsinline preload="metadata" poster="${s.image}" aria-label="${e(s.title)}" src="${s.media}">
      <track kind="captions" src="/media/${s.slug}.vtt" srclang="en" label="English">
    </video>`:`<div class="episode"><img src="${s.image}" width="768" height="512" alt="">
      <div><strong>Rise N FI · Episode ${s.episode}</strong><audio controls preload="metadata" src="${s.media}" aria-label="${e(s.title)}"></audio>
      <a href="${s.media}" download>Download MP3</a></div></div>`}
      <p class="note">Original ${s.type==='video'?'explainer':'pilot episode'} with synthetic narration. The example is illustrative.</p>`
}

export function detail(s){
  const related = s.slug==='fridays' ? ['costs','calendar','one-bill'] :
    s.type==='article'?['first-customer','fridays','boring']:['first-1000','weekend','calendar']
  const hourly = s.slug!=='fridays' && s.slug!=='one-bill' && s.slug!=='calendar'
  const category = categories.find(c=>c.type===s.type)
  return `<article class="reading wrap">
    <div class="meta"><a href="${category.path}">${icon(s.type,17)} ${category.title}</a> · ${s.episode?'Episode '+s.episode+' · ':''}${e(s.topic)} · ${s.time}</div>
    <h1>${e(s.title)}</h1>
    <p class="lead">${e(s.description)}</p>
    <div class="byline"><b>Rise N FI</b>${saveButton(s,true)}
      <button class="text-btn" data-copy="${s.path}">${icon('copy',17)}<span>Copy link</span></button>
    </div>
    ${media(s)}
    <div class="prose">
    ${s.sections?s.sections.map(section=>`
      ${section.heading?`<h2>${e(section.heading)}</h2>`:''}
      ${section.paragraphs.map(p=>`<p>${e(p)}</p>`).join('')}`).join(''):
      `<details open><summary>Transcript</summary>${s.transcript.map(p=>`<p>${e(p)}</p>`).join('')}</details>`}
    </div>
    <aside class="try">
      <h2>${hourly?'What’s an hour of your time worth?':'How much would a free Friday cost?'}</h2>
      <a class="btn black" href="/tools/#${hourly?'hourly':'fridays'}">Try the calculator</a>
    </aside>
  </article>
  <section class="wrap related"><h2>${star}Up next</h2>
    <div class="grid">${related.map(story).map(card).join('')}</div>
  </section>`
}

const steps = [
  ['Pick a bill you’d love to cover.', 'Start with something small and recurring. Write down the cost and the number of evenings you’re willing to trade for it.', 'one-bill'],
  ['Find one annoying problem.', 'Look at the last three things someone asked you for help with. Pick the one you can deliver in a single evening.', 'first-customer'],
  ['Name the price and the finish line.', 'Describe exactly what a buyer gets and when. Offer it to one real person. Count a polite “no” as useful evidence.', 'first-1000'],
  ['Put your time back in the math.', 'Log the entire job, including travel, revisions and every “quick question.” Would you do the same job again?', 'costs'],
  ['Protect your day off.', 'Plan your ideal week. If the next project swallows all the time you meant to save, change the offer before you take it.', 'calendar']
]
export function start() {
  return `<div class="wrap guide">
    <h1>Your first income stream outside work.</h1>
    <p class="lead">One small experiment, from the first idea to deciding whether to do it again. Check off each step as you go.</p>
    <div class="progress-hd"><span id="progress" role="status">0 of 5 complete</span><span>Saved in this browser</span></div>
    <progress max="${steps.length}" value="0" aria-label="Guide progress"></progress>
    ${steps.map(([title,body,slug])=>`<section class="step">
      <input type="checkbox" id="step-${slug}" data-step="${slug}">
      <div><h2><label for="step-${slug}">${title}</label></h2><p>${body}</p>
        <a href="${story(slug).path}">${icon(story(slug).type,18)} ${e(story(slug).title)}</a>
      </div></section>`).join('')}
    <aside class="try"><h2>Ready for a second stream?</h2><a class="btn black" href="/podcast/second-stream/">Play the episode</a></aside>
  </div>`
}

export function about(){
 return `<article class="wrap reading about">
    <h1>What would you do with a free Friday?</h1>
    <p class="lead">Rise N FI is a publication about financial independence for people who still have a boss.</p>
    <img class="leap" src="/art/leap.webp" width="1536" height="1024" alt="">
    <div class="prose"><p>Maybe you’d pick up your kid at school. Maybe you’d ride a bike until lunch, build a tiny app, or sit at the kitchen table with coffee and absolutely no plans.</p>
    <p>That’s the point of the money. Here we work backward from a day you’d like to own. How much would you lose by cutting a shift? What could you sell this weekend? How many Saturdays will that clever idea eat?</p>
    <h2>Our editorial rule</h2>
    <p>Show the work behind the dollar sign. That means counting costs, looking for hidden hours and asking what would make a project worth repeating. The launch stories use illustrative scenarios. Nobody here is claiming they made $1,000 at a climbing gym.</p>
    <p>The pilot scripts, illustrations, articles and videos were created with AI assistance. Pilot audio uses synthetic narration. Figures are examples for education and don’t predict your results or offer personal financial advice.</p>
    <h2 id="privacy">Privacy & disclosures</h2>
    <p>This site stores your bookmarks and starter checklist in this browser. Remove them one at a time or clear your site data. Calculator inputs stay in the current tab. Rise N FI has no advertising trackers or affiliate commissions in this edition.</p>
    <p>Your feed reader may request updates automatically. Like other site requests, those requests go through the hosting provider. You can unsubscribe in your reader.</p></div>
    <a class="btn orange" href="/start-here/">Start here</a>
  </article>`
}
