const $ = selector => document.querySelector(selector)
const icons = {
  out:'M5 19 19 5M6 5h13v13',
  arrow:'M3 12h18m-7-7 7 7-7 7',
  play:'M8 5v14l11-7z',
  menu:'M2 6h20M2 12h20M2 18h20',
  web:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2C6 7 6 17 12 22 18 17 18 7 12 2',
  apps:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  crm:'M2 21v-2a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v2M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M16 3a4 4 0 0 1 0 8M18 14q4 1 4 6',
  shop:'M4 7h16l2 15H2zM8 10V6a4 4 0 0 1 8 0v4',
  auto:'M13 2 3 14h8l-1 8 11-13h-9z'
}
function icon(key){
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[key]+'"/></svg>'
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const services = [
  ['E-commerce','shop','Your online store,','on autopilot.','Sell plants online, send order updates, and get WhatsApp alerts before your bestsellers run out.'],
  ['AI websites','web','Turn questions','into leads.','Help visitors find the right service, answer their questions, and collect project details around the clock.'],
  ['Business apps','apps','Approvals without','the back and forth.','Give your team a shared workspace for requests, spending limits, and approvals.'],
  ['CRM','crm','Every task has','an owner.','Track projects, deadlines, and team hours. Tara CRM keeps meeting notes and next steps with the work, even when it changes hands.'],
  ['Automation','auto','Less sorting.','Faster replies.','Automatically route messages to the right team and prepare a response for review.']
]
const agents = [
  ['Tara ECOM','Track orders and stock, alert suppliers when you approve a reorder, and keep customers updated through delivery.'],
  ['Tara AI','Answer website questions around the clock and turn visitor interest into qualified leads for your team.'],
  ['Tara Apps','Route requests for approval, check spending limits, and keep your business records up to date.'],
  ['Tara CRM','Turn meeting notes into assigned tasks, track deadlines, and keep customer follow-ups moving.'],
  ['Tara Aut','Connect your tools, route incoming messages, and alert you when a request needs a human decision.']
]
const routes=['ecommerce','websites','business-apps','crm','automation']
const options = items => items.map(name=>'<option>'+name+'</option>').join('')
const dialog=$('dialog'), panel=$('#panel')
function openPanel(html){
  panel.innerHTML=html
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog && !dialog.matches(':hover'))dialog.close()}
function contact(index){
  openPanel('<div class="label">Let’s talk</div><h2 id="title">Start a project</h2><form><label>What do you need?<select name="service">'+options([...services.map(([name],i)=>name+' · '+agents[i][0]),'Custom Tara agent','Help choosing a solution'])+'</select></label><label>Your name<input name="person" autocomplete="name" required maxlength="80"></label><label>Email<input name="email" type="email" autocomplete="email" required maxlength="150"></label><label>Project goals<textarea name="goals" rows="3" required maxlength="800" placeholder="What would you like to improve?"></textarea></label><button class="primary">Open email draft '+icon('out')+'</button><small>Review and send in your email app to hello@marketplaceai.io.</small></form>')
  $('#panel form select').selectedIndex=index
  $('#panel form').onsubmit=e=>{
    e.preventDefault()
    const {person,email,service,goals}=Object.fromEntries(new FormData(e.target))
    location.href='mailto:hello@marketplaceai.io?subject='+encodeURIComponent('Project inquiry — '+service)+'&body='+encodeURIComponent(goals+'\n\n'+person+'\n'+email)
  }
}

const menu=$('#menu'), nav=$('nav')
function toggle(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function updateNav(){
  const links=[...nav.children]
  const current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=140).pop()||links[0]
  links.forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',updateNav,{passive:true})
updateNav()

// Chapter start times match the 10.5-second order film.
const orderFilm=$('#order'), crmFilm=$('#crmfilm')
let film=orderFilm
const orderTimes=[0,1.6,3.6,5.45,7.65], crmTimes=[0,3,6,9,12]
let chapters=orderTimes
const stories=[
  [['Checkout'],['Owner alert and stock update'],['Customer and packing team'],['AI and vendor reorder'],['Shipping notifications']],
  [['Visitor question','Which plant can handle low light?'],['AI assistant','Try a snake plant. It tolerates low light and needs little water.'],['New inquiry','Maya requested a quote for 12 office plants.']],
  [['New request','Priya submitted a $360 travel expense.'],['Policy check','Travel is within the $500 approval limit.'],['Request approved','The travel ledger is updated and Priya has been notified.']],
  [['Assignment'],['Meeting action'],['Handoff'],['Workload'],['Completion']],
  [['New message','I need help with a refund for my order.'],['Intent detected','Refund request assigned to the billing team.'],['Draft ready','Please share your order number so we can check your refund.']]
]
const boards=[null,
  ['Website assistant',['Plant finder','Office plants','Care guide'],['Question received','Advice sent','Quote requested']],
  ['Expense approvals',['Travel · $360','Equipment · $920','Supplies · $125'],['Submitted','Checking limit','Approved']],
  ['Sales pipeline',['North Studio','Green House','Clover Design'],['New lead','Discovery','Won']],
  ['Shared inbox',['Refund request','Account access','Product tour'],['New message','Assigned','Draft ready']]
]
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let solution=0, step=0, playing=!motion.matches, visible=true, timer
function board(){
  const [title,names,states]=boards[solution]
  return `<div class="window board"><div class="windowbar"><b>${icon(services[solution][1])}${title}</b><span>${agents[solution][0]}</span></div>
  ${names.map((name,i)=>`<div class="task"><i>${name[0]}</i>${name}<b>${i?['','In review','Complete'][i]:states[step]}</b></div>`).join('')}</div>`
}
function indicators(){
  document.querySelectorAll('#dots button').forEach((el,i)=>el.setAttribute('aria-pressed',String(step===i)))
}
orderFilm.ontimeupdate=crmFilm.ontimeupdate=()=>{
  if(!film)return
  const chapter=chapters.filter(start=>start<=film.currentTime).length-1
  if(step!==chapter){step=chapter;indicators()}
}
function schedule(){
  clearTimeout(timer)
  const active=playing && visible && !document.hidden
  if(film && active){
    film.play().catch(error=>{
      if(film && error.name!=='AbortError'){playing=false;updateControl()}
    })
  }else{
    film?.pause()
    if(active && !film) timer=setTimeout(()=>{step=(step+1)%stories[solution].length;renderFrame()},4200)
  }
}
function renderFrame(){
  if(film){
    film.currentTime=chapters[step]+(playing?0:solution===3?2:[.85,1,1,1,1.6][step])
  }else{
    const [title,body]=stories[solution][step]
    $('#scene').innerHTML=board()+
      `<div class="toast"><i>${icon(step===0?'shop':'auto')}</i><div><b>${title}</b><p>${body}</p></div></div>
      <div class="pointer pos${step}" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M2 2 29 13 16 17 12 30Z" fill="#6758ff" stroke="white" stroke-width="2"/></svg></div>`
  }
  indicators()
  updateControl()
  schedule()
}
function updateControl(){
  $('#playback').innerHTML=playing?'<svg viewBox="0 0 20 20"><path d="M7 4v12m6-12v12" stroke="currentColor" stroke-width="3"/></svg>':icon('play')
  $('#playback').setAttribute('aria-label',playing?'Pause animation':'Play animation')
}
const originalFAQ=$('#faq').innerHTML
const baseStart=$('#start').innerHTML
const baseContact=$('.end button').innerHTML
const crmFAQ=`<div><div class="label">Tara CRM</div><h2>Common questions</h2></div>
  <div>
    <details><summary>Can we start with one team?</summary><p>Yes. A first rollout can focus on one project, its existing task list, and a small group of users before expanding.</p></details>
    <details><summary>How would Tara handle meeting notes?</summary><p>With an approved meeting source, Tara can draft a recap and suggest owners and deadlines. A teammate reviews the actions before publishing them. The demo lets you try that review with sample notes.</p></details>
    <details><summary>Who receives reminders?</summary><p>Task owners can receive email and Slack reminders. WhatsApp is optional for each person and can be turned off at any time. This demo previews messages locally.</p></details>
    <details><summary>Can we use this for live projects?</summary><p>This is a sample workspace. Request a demo to discuss team access, data migration, integrations, and pricing for a hosted workspace.</p></details>
  </div>`
function choose(i){
  film?.pause()
  solution=i;step=0
  const crm=i===3
  film=crm?crmFilm:i===0?orderFilm:null
  chapters=crm?crmTimes:orderTimes
  orderFilm.hidden=i!==0
  crmFilm.hidden=!crm
  $('#order-flow').hidden=i!==0
  $('#workspace').hidden=!crm
  $('#faq').innerHTML=crm?crmFAQ:originalFAQ
  document.querySelectorAll('.store-answer').forEach(el=>el.hidden=i!==0)
  $('#start').innerHTML=crm?'Try the demo '+icon('arrow'):baseStart
  $('.end button').innerHTML=crm?'Request a demo '+icon('arrow'):baseContact
  $('#gif').hidden=!film
  $('#gif').href=crm?'/crm.gif':'/order.gif?v=ecom'
  $('#gif').download=crm?'Tara-CRM.gif':'Tara-ECOM.gif'
  $('#gif').setAttribute('aria-label',crm?'Download Tara CRM animation as GIF':'Download Tara ECOM animation as GIF')
  $('#scene').hidden=!!film
  playing=!motion.matches
  const [,key,title,accent,desc]=services[i]
  $('#category').innerHTML=icon(key)+agents[i][0]
  $('#headline').innerHTML=title+' <span>'+accent+'</span>'
  $('#description').textContent=desc
  document.querySelectorAll('#cards button').forEach((el,k)=>el.setAttribute('aria-pressed',String(k===i)))
  $('#dots').replaceChildren()
  stories[i].forEach(([label],k)=>{
    const dot=document.createElement('button')
    dot.setAttribute('aria-label',label)
    dot.onclick=()=>{step=k;playing=false;renderFrame()}
    $('#dots').append(dot)
  })
  renderFrame()
}
services.forEach(([name,key],i)=>{
  const b=document.createElement('button')
  b.innerHTML=icon(key)+name
  b.onclick=()=>{
    choose(i)
    history.replaceState(null,'','#'+routes[i])
  }
  $('#cards').append(b)
  const link=document.createElement('a')
  link.href='#'+routes[i]
  link.innerHTML='<div><i>'+icon(key)+'</i><span>'+name+'</span>'+icon('out')+'</div><h3>'+agents[i][0]+'</h3><p>'+agents[i][1]+'</p>'
  link.onclick=e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    history.pushState(null,'',link.href)
    choose(i)
    $('#solutions').scrollIntoView()
    b.focus({preventScroll:true})
  }
  $('#agents').append(link)
})
$('#playback').onclick=()=>{playing=!playing;updateControl();schedule()}
$('#start').onclick=()=>solution===3?$('#workspace').scrollIntoView():contact(solution)
function requestDemo(){
  contact(3)
  $('#title').textContent='Request a Tara CRM demo'
  $('#panel form textarea').value='Please show me Tara CRM for our team. '
}
$('#crm-demo').onclick=requestDemo
document.querySelectorAll('[data-contact]').forEach(el=>el.onclick=()=>solution===3?requestDemo():contact(services.length+1))
motion.onchange=()=>{playing=!motion.matches;updateControl();schedule()}
document.addEventListener('visibilitychange',schedule)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe($('.movie'))
$('#customize').onclick=()=>{
  contact(services.length)
  $('#title').textContent='Customize Tara'
  $('#panel textarea').placeholder='Which tasks should Tara handle, and when should we notify you?'
}
function routeSolution(){
  const hash=location.hash.slice(1)
  const index=routes.indexOf(hash)
  if(index>=0){
    choose(index)
    $('#solutions').scrollIntoView({behavior:'instant'})
  }else if(hash==='workspace'||hash==='order-flow'){
    choose(hash==='workspace'?3:0)
    document.getElementById(hash).scrollIntoView({behavior:'instant'})
  }
}
addEventListener('hashchange',routeSolution)
choose(0)
routeSolution()
