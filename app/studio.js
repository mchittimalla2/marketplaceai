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

// The storefront walkthrough uses local sample records only.
const modules = [
  ['Inventory','apps'],['Orders','shop'],['AI suggestions','auto'],
  ['Customers','crm'],['Vendors','web'],['Team','crm']
]
const store=$('#store')

const check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m4 12 5 5L20 6"/></svg>'
let stage=1, selected=0
store.innerHTML=`
  <div class="journey">
    <div class="order sheet">
      <div class="between"><strong>Store checkout</strong><span class="sample">Sample data</span></div>
      <div class="item"><div class="plant p0" role="img" aria-label="Monstera in a ceramic planter"></div><div><h3>Monstera</h3><p>Ivory pot · 6 in</p><p>Quantity 1</p></div><strong>$69</strong></div>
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
  $('#inbox').innerHTML=stage===0?message('Waiting for checkout','There are 5 Monsteras in stock. Placing this order will bring stock below the alert threshold of 5.') :
    message('Customer · Email',stage===1?'Thanks, Maya! We received your $69 payment for order #1048. We’ll email you when your Monstera ships.':'Maya, your Monstera is on its way! Order #1048 has shipped. Tracking reference MP1048.')+
    message('Admin · Store alert',stage===1?'New paid order #1048 · 1 Monstera · $69. Assigned to Priya for packing.':stage===2?'Priya shipped #1048. The customer received a tracking update.':'Leo received 45 Monsteras from Evergreen Nursery. Stock alert cleared.')+
    message('<span class="chatmark">☏</span> WhatsApp · Store manager',stage<3?'Hey! Monsteras are selling fast — 21 sold this week, up 50% from last week. Only 4 left. Reorder 45 today to cover two weeks of sales plus a buffer.':'Hey! You’re back up to 49 Monsteras. At 3 sales a day, that’s about 16 days of stock.','whatsapp')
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
      rows([['Monstera','Ivory pot · 6 in',low?'Reorder now':'In stock'],['Snake Plant','Clay pot · 8 in','32 in stock'],['Calathea','Blush pot · 6 in','18 in stock']])],
    ['Order management',stage?'$69 paid':'$69 cart','Monstera · 1 item',
      rows([['Payment','Maya R.',stage?'Received':'Waiting'],['Fulfillment','Priya',stage>=2?'Shipped':stage?'Pack now':'Unassigned'],['Tracking','Email',stage>=2?'MP1048':'Pending']])],
    ['Monstera sales',stage?'+50%':'+43%','Units sold vs. previous week',
      `<div class="bars">Last week <span style="width:55%">14</span>This week <span style="width:${sold*4}%">${sold}</span></div><p>${low?'At 3 sales a day, 4 units will last about 32 hours. Order 45 more to reach 42 units for two weeks plus 7 in reserve. Ask for expedited delivery.':stage?'49 units cover two weeks of sales plus a 7-unit buffer. Pause reorders for now.':'Only 5 remain. Prepare a purchase order before the next sale.'}</p>`],
    ['Customer profile','Maya R.',stage?'Returning shopper · 3 orders':'Returning shopper · 2 orders',
      rows([['Lifetime spend','Paid orders',stage?'$233':'$164'],['Latest purchase',stage?'Monstera':'Snake Plant',stage?'$69':'$95'],['Last email','Order updates',stage>=2?'Tracking sent':stage?'Receipt sent':'Delivered']])],
    ['Vendor management','Evergreen Nursery','Monstera · Preferred supplier',
      rows([['Restock','45 units',stage===3?'Received':low?'Suggested':'Draft'],['Lead time','Standard','4 days'],['Next step','Leo',stage===3?'Verify invoice':low?'Request rush shipping':'Review stock']])],
    ['Team assignments',stage===1?'2 open tasks':stage===2?'1 open task':'0 open tasks','Order #1048 · Store operations',
      rows([['Priya','Pack and ship',stage>=2?'Done':stage?'Assigned':'Waiting'],['Leo','Restock Monstera',stage===3?'Done':low?'Assigned':'Waiting'],['Mina','Customer updates',stage?'Automated':'Waiting']])]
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
$('#discuss').onclick=()=>contact(0)
refreshOrder()

// Animated product stories. Each frame has a matching status and notification.
const stories=[
  [
    ['New order · #1048','Maya ordered a Monstera for $69. Priya has been assigned to pack it.'],
    ['Email sent to Maya','Thanks for your order! We’ll send tracking details when your Monstera ships.'],
    ['WhatsApp · Low stock','Hey! Just 4 Monsteras left. You sold 21 this week, up 50%. Reorder 45 today.'],
    ['AI restock suggestion','At 3 sales a day, you have 32 hours left. Request rush delivery from Evergreen Nursery.']
  ],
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
const products=['Monstera','Snake Plant','Calathea','Parlor Palm']
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let solution=0, step=0, playing=!motion.matches, visible=true, timer
const leaf='<svg viewBox="0 0 32 32" fill="currentColor"><path d="M15 29C2 26 1 15 2 9q15 1 13 20M17 26Q12 6 30 2q3 20-13 24"/></svg>'
function shop(){
  return `<div class="window"><div class="windowbar"><b>${leaf}Leaf & Co.</b><span>Shop plants　　 Plant care　　 About</span>${icon('shop')}</div>
    <div class="catalog"><strong>Indoor plants</strong><small>4 products</small></div>
    <div class="products">${products.map((p,i)=>`<div><div class="plant p${i}" role="img" aria-label="${p}"></div><b>${p}</b><span>$${[69,39,45,55][i]}</span></div>`).join('')}</div>
    <div class="orderline">${icon('shop')} Order #1048 <b>✓ Paid</b></div>
  </div>`
}
function board(){
  const [title,names,states]=boards[solution]
  return `<div class="window board"><div class="windowbar"><b>${icon(services[solution][1])}${title}</b><span>Workspace</span></div>
  ${names.map((name,i)=>`<div class="task"><i>${name[0]}</i>${name}<b>${i?['','In review','Complete'][i]:states[step]}</b></div>`).join('')}</div>`
}
function schedule(){
  clearTimeout(timer)
  if(playing && visible && !document.hidden)timer=setTimeout(()=>{step=(step+1)%stories[solution].length;renderFrame()},4200)
}
function renderFrame(){
  const [title,body]=stories[solution][step]
  const wa=solution===0&&step===2
  $('#scene').innerHTML=(solution?board():shop())+
    `<div class="toast ${wa?'green':''}"><i>${wa?'☏':step===3?'✦':icon(step===0?'shop':'auto')}</i><div><b>${title}</b><p>${body}</p></div></div>
    <div class="pointer pos${step}" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M2 2 29 13 16 17 12 30Z" fill="#6758ff" stroke="white" stroke-width="2"/></svg></div>`
  document.querySelectorAll('#dots button').forEach((el,i)=>el.setAttribute('aria-pressed',String(step===i)))
  $('#playback').innerHTML=playing?'<svg viewBox="0 0 20 20"><path d="M7 4v12m6-12v12" stroke="currentColor" stroke-width="3"/></svg>':icon('play')
  $('#playback').setAttribute('aria-label',playing?'Pause animation':'Play animation')
  schedule()
}
function choose(i){
  solution=i;step=0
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
$('#playback').onclick=()=>{playing=!playing;renderFrame()}
$('#start').onclick=()=>contact(solution)
motion.onchange=()=>{playing=!motion.matches;renderFrame()}
document.addEventListener('visibilitychange',schedule)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe($('.movie'))
choose(0)
