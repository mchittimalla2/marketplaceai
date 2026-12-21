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
  ['CRM systems','crm','Every lead gets','a next step.','Organize customer conversations, assign owners, and keep every deal moving.'],
  ['Automation','auto','Less sorting.','Faster replies.','Automatically route messages to the right team and prepare a response for review.']
]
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
  openPanel('<div class="label">Let’s talk</div><h2 id="title">Start a project</h2><form><label>What do you need?<select name="service">'+options([...services.map(s=>s[0]),'Custom AI agent','Help choosing a solution'])+'</select></label><label>Your name<input name="person" autocomplete="name" required maxlength="80"></label><label>Email<input name="email" type="email" autocomplete="email" required maxlength="150"></label><label>Project goals<textarea name="goals" rows="3" required maxlength="800" placeholder="What would you like to improve?"></textarea></label><button class="primary">Open email draft '+icon('out')+'</button><small>Review and send in your email app to hello@marketplaceai.io.</small></form>')
  $('select').selectedIndex=index
  $('form').onsubmit=e=>{
    e.preventDefault()
    const {person,email,service,goals}=Object.fromEntries(new FormData(e.target))
    location.href='mailto:hello@marketplaceai.io?subject='+encodeURIComponent('Project inquiry — '+service)+'&body='+encodeURIComponent(goals+'\n\n'+person+'\n'+email)
  }
}
document.querySelectorAll('[data-contact]').forEach(el=>el.onclick=()=>contact(services.length+1))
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
const film=$('#order')
const chapters=[0,1.6,3.6,5.45,7.65]
const stories=[
  [['Checkout'],['Owner alert and stock update'],['Customer and packing team'],['AI and vendor reorder'],['Shipping notifications']],
  [['Visitor question','Which plant can handle low light?'],['AI assistant','Try a snake plant. It tolerates low light and needs little water.'],['New inquiry','Maya requested a quote for 12 office plants.']],
  [['New request','Priya submitted a $360 travel expense.'],['Policy check','Travel is within the $500 approval limit.'],['Request approved','The travel ledger is updated and Priya has been notified.']],
  [['New lead','North Studio requested a product tour.'],['Discovery call','Mina recorded the requirements and prepared a quote.'],['Proposal accepted','The delivery team can now schedule a kickoff.']],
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
  return `<div class="window board"><div class="windowbar"><b>${icon(services[solution][1])}${title}</b><span>Workspace</span></div>
  ${names.map((name,i)=>`<div class="task"><i>${name[0]}</i>${name}<b>${i?['','In review','Complete'][i]:states[step]}</b></div>`).join('')}</div>`
}
function indicators(){
  document.querySelectorAll('#dots button').forEach((el,i)=>el.setAttribute('aria-pressed',String(step===i)))
}
film.ontimeupdate=()=>{
  if(solution!==0)return
  const chapter=chapters.filter(start=>start<=film.currentTime).length-1
  if(step!==chapter){step=chapter;indicators()}
}
function schedule(){
  clearTimeout(timer)
  const active=playing && visible && !document.hidden
  if(solution===0 && active){
    film.play().catch(error=>{
      if(!solution && error.name!=='AbortError'){playing=false;updateControl()}
    })
  }else{
    film.pause()
    if(active) timer=setTimeout(()=>{step=(step+1)%stories[solution].length;renderFrame()},4200)
  }
}
function renderFrame(){
  if(solution===0){
    film.currentTime=chapters[step]+(playing?0:[.85,1,1,1,1.6][step])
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
function choose(i){
  solution=i;step=0
  film.hidden=i!==0
  document.getElementById("order-flow").hidden=i!==0
  $('#gif').hidden=i!==0
  $('#scene').hidden=i===0
  playing=!motion.matches
  const [name,key,title,accent,desc]=services[i]
  $('#category').innerHTML=icon(key)+name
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
  b.onclick=()=>choose(i)
  $('#cards').append(b)
})
$('#playback').onclick=()=>{playing=!playing;updateControl();schedule()}
$('#start').onclick=()=>contact(solution)
motion.onchange=()=>{playing=!motion.matches;updateControl();schedule()}
document.addEventListener('visibilitychange',schedule)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe($('.movie'))
choose(0)
