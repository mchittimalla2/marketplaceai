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
  ['AI websites','Guide visitors to the right service and capture qualified leads.','web','#599aff','Choose a visitor question','What do you offer?|Can I get a quote?|How do I get support?',[
    'Website assistant → Explore five services or try a workflow before starting a project.',
    'Website assistant → Tell us your timeline, goals and current tools in the project form.',
    'Website assistant → Include the affected page and steps to reproduce the issue in your message.'
  ]],
  ['Business apps','Track requests, approvals, and team workloads in one place.','apps','#937aff','Expense request · approval limit $500','Travel · $360|Equipment · $920|Supplies · $125',[
    'Approved · $360 added to the travel ledger.','Pending · Sent to the department lead for review.','Approved · $125 added to office expenses.'
  ]],
  ['CRM systems','Turn inquiries into organized leads with clear next steps.','crm','#50d3ed','Update a sample lead · North Studio','New inquiry|Discovery complete|Proposal accepted',[
    'Owner → Sales team. Next task → Schedule a discovery call.','Owner → Account manager. Next task → Prepare a proposal.','Owner → Delivery team. Next task → Book the kickoff.'
  ]],
  ['E-commerce','Help shoppers discover products that match their needs.','shop','#dc83fc','Find a bag for your trip','Daily commute|Weekend trip|Long hike',[
    'City pack · 16 L · $69 — Padded laptop sleeve and a slim profile.','Weekender · 35 L · $95 — Room for two outfits and a separate shoe pocket.','Trail pack · 45 L · $129 — Hip belt, rain cover and hydration sleeve.'
  ]],
  ['Automation','Route messages and trigger follow-ups across your tools.','auto','#638aff','Route an incoming message','I need a refund|I cannot sign in|I want a product tour',[
    'Billing → Open a refund review → Request the order number.','Support → Create an access ticket → Send recovery instructions.','Sales → Create a CRM lead → Offer a demo appointment.'
  ]]
]
const options = items => items.map(name=>'<option>'+name+'</option>').join('')
services.forEach(([title,desc,key,color],index)=>{
  const card=document.createElement('button')
  card.className='card'
  card.style.setProperty('--tone',color)
  card.innerHTML=icon(key)+'<i>'+icon('out')+'</i><strong>'+title+'</strong><small>'+desc+'</small>'
  card.onclick=()=>demo(index)
  $('#cards').append(card)
})
const dialog=$('dialog'), panel=$('#panel')
function openPanel(html){
  panel.innerHTML=html
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog && !dialog.matches(':hover'))dialog.close()}
function demo(index){
  const [name,description,,,label,choices,answers]=services[index]
  openPanel('<div class="label">Interactive demo</div><h2 id="title">'+name+'</h2><label>Solution<select id="solution">'+options(services.map(s=>s[0]))+'</select></label><p>'+description+'</p><label>'+label+'<select id="choice">'+options(choices.split('|'))+'</select></label><output aria-live="polite"></output><small>Simulated example with sample data. No actions are sent.</small><button class="primary">Discuss this project '+icon('arrow')+'</button>')
  $('#solution').selectedIndex=index
  $('#solution').onchange=e=>{demo(e.target.selectedIndex);$('#solution').focus()}
  const render=()=> $('output').textContent=answers[$('#choice').selectedIndex]
  $('#choice').onchange=render
  render()
  $('#panel button').onclick=()=>contact(index)
}
$('#preview').onclick=()=>demo(0)
function contact(index){
  openPanel('<div class="label">Let’s talk</div><h2 id="title">Start a project</h2><form><label>What do you need?<select name="service">'+options([...services.map(s=>s[0]),'Help choosing a solution'])+'</select></label><label>Your name<input name="person" autocomplete="name" required maxlength="80"></label><label>Email<input name="email" type="email" autocomplete="email" required maxlength="150"></label><label>Project goals<textarea name="goals" rows="3" required maxlength="800" placeholder="What would you like to improve?"></textarea></label><button class="primary">Open email draft '+icon('out')+'</button><small>Review and send in your email app to hello@marketplaceai.io.</small></form>')
  $('select').selectedIndex=index
  $('form').onsubmit=e=>{
    e.preventDefault()
    const {person,email,service,goals}=Object.fromEntries(new FormData(e.target))
    location.href='mailto:hello@marketplaceai.io?subject='+encodeURIComponent('Project inquiry — '+service)+'&body='+encodeURIComponent(goals+'\n\n'+person+'\n'+email)
  }
}
document.querySelectorAll('[data-contact]').forEach(el=>el.onclick=()=>contact(services.length))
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

// Draw a field of drifting points. Pointer movement shifts the depth layers.
const canvas=$('canvas'), ctx=canvas.getContext('2d')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const points=Array.from({length:370},()=>[Math.random(),Math.random(),Math.random()])
let x=0,y=0,frame
$('.hero').onpointermove=e=>{x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5}
function draw(time){
  const w=canvas.width,h=canvas.height
  ctx.clearRect(0,0,w,h)
  for(const [u,v,d] of points){
    ctx.fillStyle='rgba(135,165,255,'+(.12+d*.52)+')'
    ctx.beginPath()
    ctx.arc(u*w+x*d*40,((v-time*.000012*d)%1+1)%1*h+y*d*40,d*1.9+.45,0,Math.PI*2)
    ctx.fill()
  }
  if(!motion.matches)frame=requestAnimationFrame(draw)
}
canvas.width=1600
canvas.height=1300
let visible=false
function restart(){cancelAnimationFrame(frame);if(visible)draw(0)}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart()}).observe(canvas)
motion.onchange=restart
