const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]

let dismiss
function notify(message) {
  const box = $('#toast')
  clearTimeout(dismiss)
  box.textContent = message
  dismiss=setTimeout(()=>{ box.textContent='' },2400)
}
function getSet(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key)||'[]')) }
  catch { return new Set() }
}
function persist(key, items) {
  try { localStorage.setItem(key,JSON.stringify([...items])) }
  catch { notify('Browser storage is disabled. Changes last only on this page.') }
}

const menu=$('#menu')
function openMenu(open) {
  menu.setAttribute('aria-expanded',String(open))
  $('#pages').classList.toggle('open',open)
}
menu.onclick=()=>openMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',event=>{
  if(!event.target.closest('header')) openMenu(false)
})
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && menu.getAttribute('aria-expanded')==='true') {
    openMenu(false)
    menu.focus()
  }
  if(event.key==='/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
    !event.target.closest('input,textarea,dialog')){
    event.preventDefault()
    $('[data-dialog="search"]').click()
  }
})
for(const btn of all('[data-dialog]')){
  btn.onclick=()=>{
    openMenu(false)
    const target=document.getElementById(btn.dataset.dialog)
    if(target.id==='search'){
      $('#query').value=''
      search()
    }
    target.showModal()
    target.scrollTop=0
  }
}
for(const modal of all('dialog')){
  modal.querySelector('[data-close]').onclick=()=>modal.close()
  modal.addEventListener('click',event=>{
    if(event.target!==modal) return
    const box=modal.getBoundingClientRect()
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) modal.close()
  })
}
function normalize(text) {
  return text.toLowerCase().replace(/[–—-]/g,' ').replace(/[,.’'$]/g,'')
}
function search(){
  const words=normalize($('#query').value).trim().split(/\s+/)
  for(const row of all('#search .row')){
    const source=normalize(row.textContent+' '+row.dataset.topic)
    row.hidden=!words.every(word=>source.includes(word))
  }
  $('#search .empty').hidden=!!$('#search .row:not([hidden])')
}
$('#query').oninput=search

const saveKey='risenfi:saved'
let saved=getSet(saveKey)
function renderSaved(){
  for(const btn of all('[data-save]')){
    const selected=saved.has(btn.dataset.save)
    btn.setAttribute('aria-pressed',String(selected))
    const label=btn.querySelector('span')
    if(label)label.textContent=selected?'Saved':'Save'
  }
  for(const row of all('#saved .row'))row.hidden=!saved.has(row.dataset.story)
  const any=!!$('#saved .row:not([hidden])')
  $('.marker').hidden=!any
  $('#saved .empty').hidden=any
}
for(const btn of all('[data-save]'))btn.onclick=()=>{
  const slug=btn.dataset.save
  if(saved.has(slug))saved.delete(slug)
  else saved.add(slug)
  if(!btn.closest('dialog'))notify(saved.has(slug)?'Added to saved stories':'Removed from saved stories')
  persist(saveKey,saved)
  renderSaved()
  if(btn.closest('#saved'))$('#saved [data-close]').focus()
}
const checklist='risenfi:steps'
let steps=getSet(checklist)
function renderSteps(){
  const inputs=all('[data-step]')
  if(!inputs.length)return
  for(const input of inputs)input.checked=steps.has(input.dataset.step)
  const done=inputs.filter(i=>i.checked).length
  $('progress').value=done
  $('#progress').textContent=done+' of '+inputs.length+' complete'
}
for(const input of all('[data-step]'))input.onchange=()=>{
  if(input.checked)steps.add(input.dataset.step)
  else steps.delete(input.dataset.step)
  persist(checklist,steps)
  renderSteps()
}
function refresh(){
  saved=getSet(saveKey)
  steps=getSet(checklist)
  renderSaved()
  renderSteps()
}
refresh()
window.addEventListener('pageshow',refresh)
window.addEventListener('storage',refresh)

for(const btn of all('[data-copy]')){
  const label=btn.querySelector('span')
  const original=label.textContent
  btn.onclick=async()=>{
    const url=new URL(btn.dataset.copy,location.href).href
    try {
      await navigator.clipboard.writeText(url)
      label.textContent='Copied!'
      setTimeout(()=>{label.textContent=original},1800)
    }catch{
      window.prompt('Copy this link',url)
    }
  }
}

const cards=all('#feed .card')
if(cards.length){
  let format='all', limit=6
  function filterFeed() {
    let shown=0
    for(const item of cards){
      const match=format==='all'||item.dataset.type===format
      item.hidden=!match || ++shown>limit
    }
    $('#more').hidden=shown<=limit
    for(const btn of all('[data-filter]'))btn.setAttribute('aria-pressed',String(btn.dataset.filter===format))
  }
  for(const btn of all('[data-filter]'))btn.onclick=()=>{
    format=btn.dataset.filter
    limit=6
    filterFeed()
  }
  $('#more').onclick=()=>{
    const first=cards.find(c=>c.hidden && (format==='all'||c.dataset.type===format))
    limit+=6
    filterFeed()
    first?.querySelector('h3 a').focus({preventScroll:true})
  }
  const bets=all('.experiment'), links=all('.experiment-link')
  const today=new Date()
  const day=Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  const week=Math.floor((day-Date.UTC(2026,11,14))/604800000)
  const current=((week % bets.length)+bets.length) % bets.length
  let index=current
  function showBet(){
    $('#week-label').textContent=index===current?'This week’s experiment':'Another experiment'
    bets.forEach((item,i)=>{item.hidden=links[i].hidden=i!==index})
  }
  $('[data-next]').onclick=()=>{
    index=(index+1)%bets.length
    showBet()
  }
  showBet()
  filterFeed()
}

const dock=$('#player')
if(dock){
  const audio=dock.querySelector('audio')
  const button=$('.listen')
  const state=()=>{
    button.setAttribute('aria-pressed',String(!audio.paused))
    button.querySelector('strong').textContent=audio.paused?'Play latest episode':'Pause episode'
  }
  audio.onplay=audio.onpause=state
  button.onclick=async()=>{
    dock.hidden=false
    if(!audio.paused){ audio.pause(); return }
    try{await audio.play()}catch{notify('Press play in the audio controls to listen.')}
  }
  dock.querySelector('[data-close]').onclick=()=>{
    audio.pause()
    dock.hidden=true
    button.focus({preventScroll:true})
  }
}
