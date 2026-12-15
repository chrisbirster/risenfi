import {categories, stories, latestEpisode, escapeHTML as e} from './catalog.mjs'
import {icon, logo} from './icons.mjs'

const links = [
  {title:'Home', path:'/'}, ...categories, {title:'Tools',path:'/tools/'}, {title:'About',path:'/about/'}
]
const navLinks = active => links.map(({title,path}) =>
  `<a href="${path}" ${active===path?'aria-current="page"':''}>${title}</a>`).join('')
const subscribe = `<button class="btn black sub" data-dialog="subscribe">${icon('rss',17)} Subscribe</button>`
const close = `<button class="symbol" aria-label="Close" data-close>${icon('close',23)}</button>`

function header(active) {
  return `<a class="skip" href="#main">Skip to content</a>
  <header class="mast"><div class="wrap mast-inner">${logo}
    <nav aria-label="Main" class="nav" id="pages">${navLinks(active)}
     <a class="mobile" href="/start-here/">Start here</a><button class="mobile" data-dialog="subscribe">Subscribe</button>
    </nav>
    <div class="actions">
      <button class="symbol" aria-label="Search" data-dialog="search">${icon('search',23)}</button>
      <button class="symbol" aria-label="Saved stories" data-dialog="saved">${icon('bookmark',22)}<span class="marker" hidden></span></button>
      ${subscribe}
      <button class="symbol mobile" id="menu" aria-controls="pages" aria-expanded="false" aria-label="Menu">${icon('menu',24)}${icon('close',24)}</button>
    </div>
  </div></header>`
}

function footer() {
  return `<footer><div class="wrap">
    <div class="foot-top">${logo}
      <nav aria-label="Footer"><a href="/start-here/">Start here</a>${navLinks('').replace('<a href="/" >Home</a>','')}</nav>
      ${subscribe}
    </div>
    <div class="foot-bottom"><span>© 2026 Rise N FI</span><span>For education only. Examples are illustrative. Earnings vary.</span><a href="/about/#privacy">Privacy & disclosures</a></div>
  </div></footer>`
}

export function saveButton(s, detailed=false) {
  return `<button type="button" class="save ${detailed?'text-btn':'symbol'}" data-save="${s.slug}" aria-label="Save ${e(s.title)}" aria-pressed="false">${icon('bookmark',19)}${detailed?'<span>Save</span>':''}</button>`
}
export function card(s,index) {
  return `<article class="card" data-type="${s.type}">
    <a href="${s.path}" class="cover" aria-label="${e(s.title)}" tabindex="-1">
      <img ${index>2?'loading="lazy"':''} src="${s.image}" width="768" height="512" alt="">
      <span class="tag">${icon(s.type,16)} ${s.label}</span>
      ${s.media?`<span class="length">${icon(s.type==='podcast'?'headphones':'play',14)} ${s.time}</span>`:''}
    </a>
    <div class="kicker"><span>${s.episode?'Ep. '+String(s.episode).padStart(2,'0')+' · ':''}${e(s.topic)}${!s.media?' · '+s.time:''}</span>${saveButton(s)}</div>
    <h3><a href="${s.path}">${e(s.title)}</a></h3>
    <p>${e(s.description)}</p>
  </article>`
}

function dialog(id,title,body) {
  return `<dialog id="${id}" aria-labelledby="${id}-title">
    <div class="dialog-hd"><h2 id="${id}-title">${title}</h2>${close}</div>${body}
  </dialog>`
}
function dialogs() {
  const rows = (saved) => stories.map(s=>`
    <div class="row" data-story="${s.slug}" data-topic="${e(s.topic)}">
      <a href="${s.path}"><img width="84" height="60" src="${s.image}" loading="lazy" alt="">
      <div><small>${s.label} · ${s.time}</small><strong>${e(s.title)}</strong></div></a>${saved?saveButton(s):''}
    </div>`).join('')
  const feeds=[['All stories','/feed.xml'], ['Podcast only','/podcast.xml']].map(([name,feed])=>
    `<div class="feed"><a href="${feed}">${icon('rss',19)}${name}</a><button class="text-btn" data-copy="${feed}">${icon('copy',16)} <span>Copy link</span></button></div>`).join('')
  return dialog('search','Search Rise N FI',`
    <label class="search-box">${icon('search')}<input id="query" autofocus type="search" placeholder="Search by title, topic, or format" aria-label="Search stories"></label>
    <div class="rows">${rows(false)}</div>
    <p class="empty" role="status" hidden>No results. Try “side income”, “Fridays” or “podcast”.</p>`) +
    dialog('saved','Saved stories',`<p class="dialog-intro">Your reading and listening list, kept in this browser.</p><div class="rows">${rows(true)}</div>
    <p class="empty" hidden>Tap a bookmark on a story to save it here.</p>`) +
    dialog('subscribe','Subscribe to Rise N FI',`<p class="dialog-intro">Get each new story in your RSS reader, or follow the show in your podcast app. Copy a feed link and choose “Add by URL” in your app.</p>
      ${feeds}
      ${process.env.NEWSLETTER_URL?`<a class="btn orange" href="${e(new URL(process.env.NEWSLETTER_URL).href)}">Join the email list</a>`:''}
      <p class="note">Free to follow. You can unsubscribe in your reader at any time.</p>`) +
    `<div id="toast" role="status"></div>`
}

export function layout({title, description, active, body, path, image='/art/leap.webp', origin, kind='website'}) {
 const pageTitle = e(title+' — Rise N FI')
 return `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${pageTitle}</title>
  <meta name="description" content="${e(description)}">
  <meta name="theme-color" content="#faf9f4">
  <meta property="og:title" content="${pageTitle}">
  <meta property="og:type" content="${kind}">
  <meta property="og:description" content="${e(description)}">
  <meta property="og:image" content="${origin+image}">
  <meta property="og:url" content="${origin+path}">
  <link rel="canonical" href="${origin+path}">
  <link rel="alternate" type="application/rss+xml" title="Rise N FI" href="/feed.xml">
  <link rel="alternate" type="application/rss+xml" title="Rise N FI Podcast" href="/podcast.xml">
  <link rel="icon" href="/sun.svg">
  <link rel="preload" href="/fonts/dm-800.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css">
  <script type="module" src="/app.js"></script>
</head><body>
  ${header(active)}<main id="main">${body}</main>
  ${footer()}${dialogs()}
</body></html>`
}

export function player(s=latestEpisode) {
 return `<div id="player" class="dock" hidden>
  <div class="wrap dock-controls">
    <img width="64" height="48" src="${s.image}" alt="">
    <a href="${s.path}"><small>Rise N FI · Ep. ${s.episode} · Synthetic narration</small><strong>${e(s.title)}</strong></a>
    <audio controls preload="none" src="${s.media}" aria-label="${e(s.title)}"></audio>${close}
  </div></div>`
}
