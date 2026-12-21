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
  ['E-commerce','Follow an order through checkout, WhatsApp alerts, and restocking.','shop','#dc83fc','Find a bag for your trip','Daily commute|Weekend trip|Long hike',[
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
  if(index===3){ dialog.close(); location.hash='ecommerce'; document.getElementById('ecommerce').scrollIntoView(); return }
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

// The storefront walkthrough uses local sample records only.
const modules = [
  ['Inventory','apps'],['Orders','shop'],['AI suggestions','auto'],
  ['Customers','crm'],['Vendors','web'],['Team','crm']
]
const store=$('#store')
const pack='/city-pack.webp'
const check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m4 12 5 5L20 6"/></svg>'
let stage=1, selected=0
store.innerHTML=`
  <div class="journey">
    <div class="order sheet">
      <div class="between"><strong>Store checkout</strong><span class="sample">Sample data</span></div>
      <div class="item"><img src="${pack}" alt="Cobalt blue City Pack"><div><h3>City Pack</h3><p>Cobalt blue · 16 L</p><p>Quantity 1</p></div><strong>$69</strong></div>
      <div id="receipt" aria-live="polite"></div>
      <div class="controls"><button class="primary" id="next"></button><button id="reset">Reset</button></div>
    </div>
    <div class="sheet messages"><div class="between"><strong>Order notifications</strong><small>Simulated</small></div>
      <div id="inbox"></div>
    </div>
  </div>
  <div class="between office"><h3>Store management</h3><small>Explore all six views</small></div>
  <div class="modules"></div>
  <div class="sheet report" aria-live="polite"></div>
  <button id="discuss">Discuss my store ${icon('arrow')}</button>`
const statuses=['Ready for checkout','Order placed','Shipped','Stock replenished']
const actions=['Place sample order','Ship order','Receive 45 units','Run again']
const quantity=()=>[5,4,4,49][stage]
const message=(label,body,style='')=>`<div class="notice ${style}"><b>${label}</b><div>${body}</div></div>`
function refreshOrder(){
  $('#receipt').innerHTML=`<div class="between"><b>${stage?'#1048 · Maya R.':'Maya R.'}</b><span class="pill">${statuses[stage]}</span></div>
  <div class="track">${['Paid','Shipped','Restocked'].map((s,i)=>`<span class="${stage>i?'done':''}">${stage>i?check:''}${s}</span>`).join('')}</div>`
  $('#next').innerHTML=actions[stage]+icon('arrow')
  $('#reset').disabled=stage===0
  $('#inbox').innerHTML=stage===0?message('Waiting for checkout','There are 5 City Packs in stock. Placing this order will bring stock below the alert threshold of 5.') :
    message('Customer · Email',stage===1?'Thanks, Maya! We received your $69 payment for order #1048. We’ll email you when your City Pack ships.':'Maya, your City Pack is on its way! Order #1048 has shipped. Tracking reference MP1048.')+
    message('Admin · Store alert',stage===1?'New paid order #1048 · 1 City Pack · $69. Assigned to Priya for packing.':stage===2?'Priya shipped #1048. The customer received a tracking update.':'Leo received 45 City Packs from Northline Supply. Stock alert cleared.')+
    message('<span class="chatmark">☏</span> WhatsApp · Store manager',stage<3?'Hey! City Pack is selling fast — 21 sold this week, up 50% from last week. Only 4 left. Reorder 45 today to cover two weeks of sales plus a buffer.':'Hey! City Pack is back up to 49 units. At 3 sales a day, that’s about 16 days of stock.','whatsapp')
  report()
}
function rows(list){
  return list.map(([a,b,c])=>`<div class="record"><strong>${a}</strong><span>${b}</span><em>${c}</em></div>`).join('')
}
function report(){
  const n=quantity(), low=n<5, sold=stage?21:20
  const data=[
    ['Stock on hand',n+' units',low?'Low stock · 5 unit threshold':'Above or at the 5 unit threshold',
      `<div class="gauge"><span style="width:${n*2}%;background:${low?'#ffad62':'#609fff'}"></span></div>`+
      rows([['City Pack','Cobalt blue · CP-16',low?'Reorder now':'In stock'],['Weekender','Slate · WK-35','32 in stock'],['Trail Pack','Olive · TP-45','18 in stock']])],
    ['Order management',stage?'$69 paid':'$69 cart','City Pack · 1 item',
      rows([['Payment','Maya R.',stage?'Received':'Waiting'],['Fulfillment','Priya',stage>=2?'Shipped':stage?'Pack now':'Unassigned'],['Tracking','Email',stage>=2?'MP1048':'Pending']])],
    ['City Pack sales',stage?'+50%':'+43%','Units sold vs. previous week',
      `<div class="bars">Last week <span style="width:55%">14</span>This week <span style="width:${sold*4}%">${sold}</span></div><p>${low?'At 3 sales a day, 4 units will last about 32 hours. Order 45 more to reach 42 units for two weeks plus 7 in reserve. Ask for expedited delivery.':stage?'49 units cover two weeks of sales plus a 7-unit buffer. Pause reorders for now.':'Only 5 remain. Prepare a purchase order before the next sale.'}</p>`],
    ['Customer profile','Maya R.',stage?'Returning shopper · 3 orders':'Returning shopper · 2 orders',
      rows([['Lifetime spend','Paid orders',stage?'$233':'$164'],['Latest purchase',stage?'City Pack':'Weekender',stage?'$69':'$95'],['Last email','Order updates',stage>=2?'Tracking sent':stage?'Receipt sent':'Delivered']])],
    ['Vendor management','Northline Supply','City Pack · Preferred supplier',
      rows([['Restock','45 units',stage===3?'Received':low?'Suggested':'Draft'],['Lead time','Standard','4 days'],['Next step','Leo',stage===3?'Verify invoice':low?'Request rush shipping':'Review stock']])],
    ['Team assignments',stage===1?'2 open tasks':stage===2?'1 open task':'0 open tasks','Order #1048 · Store operations',
      rows([['Priya','Pack and ship',stage>=2?'Done':stage?'Assigned':'Waiting'],['Leo','Restock City Pack',stage===3?'Done':low?'Assigned':'Waiting'],['Mina','Customer updates',stage?'Automated':'Waiting']])]
  ][selected]
  $('.report').innerHTML=`<div class="metric">${icon(modules[selected][1])}<p>${data[0]}</p><strong>${data[1]}</strong><small>${data[2]}</small></div><div>${data[3]}</div>`
  document.querySelectorAll('.modules button').forEach((b,i)=>b.setAttribute('aria-pressed',String(selected===i)))
}
modules.forEach(([title,key],i)=>{
  const button=document.createElement('button')
  button.innerHTML=icon(key)+title
  button.onclick=()=>{selected=i;report()}
  $('.modules').append(button)
})
$('#next').onclick=()=>{stage=(stage+1)%4;refreshOrder()}
$('#reset').onclick=()=>{stage=0;refreshOrder()}
$('#discuss').onclick=()=>contact(3)
refreshOrder()
