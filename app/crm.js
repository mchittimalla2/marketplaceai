const q=s=>document.querySelector(s)
const clean=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const names=['Maya','Priya','Leo','Ava']
const states=['Planned','In progress','Review','Done']
const views=['Project board','Admin workload','Meeting notes','Notifications']
const day=offset=>{
  const d=new Date()
  d.setDate(d.getDate()+offset)
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
const dateLabel=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'})
const options=(list,current)=>list.map((x,i)=>`<option value="${i}" ${i===current?'selected':''}>${clean(x)}</option>`).join('')
const avatar=i=>`<span class="owner"><span class="face f${i}">${names[i][0]}</span>${names[i]}</span>`
const dialog=q('dialog'),body=q('#workbody')
let projects,tasks,alerts,prefs,notes,view,filter
function init(){
  projects=[
    ['Spring fundraiser','Bright Futures · Nina Patel'],
    ['Client onboarding','North Studio · Sam Kim'],
    ['Product launch','Cedar Labs · Elise Park']
  ]
  tasks=[
    [0,'Confirm venue',2,3,-2,3],[0,'Send invitations',1,1,1,6.5],[0,'Brief volunteers',0,0,3,0],[0,'Share guest list',0,3,0,5],
    [1,'Review client brief',3,2,-1,4],[1,'Schedule kickoff',0,1,2,1.5],[1,'Prepare welcome kit',2,0,5,0],
    [2,'Publish launch page',1,2,4,5],[2,'Approve campaign copy',3,1,1,3],[2,'Send release notes',2,0,6,0]
  ].map(([p,title,owner,status,d,h],id)=>({id,p,title,owner,status,due:day(d),hours:{[owner]:h},history:[]}))
  tasks[1].history=['Maya → Priya · Guest list approved. Use the final copy.']
  prefs=names.map(()=>[true,true,false])
  alerts=[]
  notes=[{p:0,text:'The venue is booked. Maya will share the guest list with Priya before invitations go out.',id:3}]
  filter=-1;view=0
  notify(tasks[1],'Handoff from Maya')
  notify(tasks[4],'Overdue reminder')
  render()
}
function notify(task,reason){
  const channels=['Email','Slack','WhatsApp'].filter((_,i)=>prefs[task.owner][i])
  alerts.unshift({p:task.p,owner:task.owner,channels,title:task.title,reason,due:task.due})
}
const scoped=list=>list.filter(t=>filter===-1||filter===t.p)
const total=t=>Object.values(t.hours).reduce((a,b)=>a+b,0)
const late=t=>t.status!==3&&t.due<day(0)
function table(list){
  return projects.map(([title,client],p)=>{
    if(filter!==-1&&filter!==p)return ''
    const rows=list.filter(t=>t.p===p)
    const count=rows.filter(t=>t.status===3).length
    return `<section class="group g${p%3}"><div class="group-head"><h3>${clean(title)}</h3><span>${clean(client)}</span><b>${count} / ${rows.length} done</b></div>
      ${rows.length?`<div class="gridrow colheads"><span>Task</span><span>Owner</span><span>Status</span><span>Due date</span><span>Time</span></div>`:''}
      ${rows.map(t=>`<button class="gridrow" data-edit="${t.id}"><strong>${clean(t.title)}</strong>${avatar(t.owner)}<span class="badge s${t.status}">${states[t.status]}</span><span class="${late(t)?'late':''}">${dateLabel(t.due)}${late(t)?' · Late':''}</span><span>${total(t)} h</span></button>`).join('')}
      <button class="addrow" data-add="${p}">＋ Add task</button></section>`
  }).join('')
}
function admin(list){
  const hours=names.map((_,i)=>list.reduce((sum,t)=>sum+(t.hours[i]||0),0))
  return '<div class="people">'+names.map((name,i)=>{
    const assigned=list.filter(t=>t.owner===i&&t.status!==3)
    const tracked=list.filter(t=>t.hours[i]>0||assigned.includes(t))
    return `<article>${avatar(i)}<strong>${hours[i]} h logged</strong><div class="meter"><div style="width:${hours[i]/Math.max(...hours,1)*100}%"></div></div>
      <p>${assigned.length} open · ${assigned.filter(late).length} overdue</p>
      ${tracked.map(t=>`<button data-edit="${t.id}"><span>${clean(t.title)}<small>${clean(projects[t.p][0])} · ${t.owner!==i?'Handed off':states[t.status]}</small></span><b>${t.hours[i]||0} h</b></button>`).join('')}</article>`
  }).join('')+'</div>'
}
function meeting(){
  return `<div class="split"><form id="noteform"><h3>Meeting recap</h3><label>Project<select name="project">${options(projects.map(p=>p[0]),Math.max(0,filter))}</select></label>
    <label>Meeting notes<textarea required name="text" maxlength="750" rows="3">The team agreed to review the campaign budget before Friday.</textarea></label>
    <label>Follow-up task<input required name="action" maxlength="80" value="Review campaign budget"></label>
    <div class="pair"><label>Assign to<select name="owner">${options(names,0)}</select></label><label>Deadline<input required type="date" name="due" value="${day(2)}"></label></div>
    <button class="primary">Save notes &amp; create task</button></form>
    <div><h3>Meeting history</h3>${scoped(notes).map(n=>`<article><b>${clean(projects[n.p][0])}</b><p>${clean(n.text)}</p><button data-edit="${n.id}">${clean(tasks[n.id].title)} → ${names[tasks[n.id].owner]}</button></article>`).join('')||'<p>No meetings saved for this project.</p>'}</div></div>`
}
function messages(){
  return `<div class="split"><div><h3>Message preferences</h3><p>Preview each teammate’s choices. WhatsApp starts off and requires individual opt-in.</p>
  ${names.map((n,i)=>`<fieldset><legend>${n}</legend>${['Email','Slack','WhatsApp'].map((c,k)=>`<label><input type="checkbox" data-pref="${i}-${k}" ${prefs[i][k]?'checked':''}> ${c}</label>`).join('')}</fieldset>`).join('')}</div>
  <div><h3>Notification previews</h3><p>Open any task to preview a reminder using the current preferences.</p>
  ${scoped(alerts).map(a=>`<article><small>${clean(a.reason)} · ${clean(projects[a.p][0])}</small><strong>${names[a.owner]} · ${clean(a.title)}</strong>Due ${dateLabel(a.due)}<p>${a.channels.join(' + ')||'All channels muted'}</p></article>`).join('')}</div></div>`
}
function render(message=''){
  const list=scoped(tasks)
  q('#project').innerHTML='<option value="-1">All projects</option>'+options(projects.map(p=>p[0]),filter)
  q('.desk-tabs').innerHTML=views.map((v,i)=>`<button data-view="${i}" aria-pressed="${view===i}">${v}</button>`).join('')
  body.innerHTML=`<div class="summary"><span><b>${list.length}</b> Tasks</span><span><b>${list.filter(t=>t.status===3).length}</b> Done</span><span class="late"><b>${list.filter(late).length}</b> Overdue</span><span><b>${list.reduce((s,t)=>s+total(t),0)}</b> Hours logged</span>${view===0?'<button id="newProject">＋ New project</button>':''}</div>`+[table,admin,meeting,messages][view](list)
  q('#feedback').textContent=message
}
function modal(title,html,save){
  q('#panel').innerHTML=`<div class="label">Tara CRM · Sample workspace</div><h2 id="title">${title}</h2><form>${html}</form>`
  dialog.showModal()
  dialog.scrollTop=0
  q('#panel form').onsubmit=e=>{
    e.preventDefault()
    const data=Object.fromEntries(new FormData(e.target))
    dialog.close()
    save(data)
  }
}
function createTask(p,title,owner,due,status=0){
  const t={p,title,owner,due,status,id:tasks.length,hours:{},history:[]}
  tasks.push(t)
  return t
}
function edit(t,p){
  const i=t?.owner??0
  modal(t?'Task details':'New task',`
    <label>Task name<input required pattern=".*\\S.*" name="title" value="${clean(t?.title||'')}" maxlength="80"></label>
    <div class="pair"><label>Owner<select name="owner">${options(names,i)}</select></label>
    <label>Status<select name="state">${options(states,t?.status??0)}</select></label></div>
    <div class="pair"><label>Due date<input required name="due" type="date" value="${t?.due||day(1)}"></label>
    <label>Add hours for ${names[i]}<input type="number" min="0" max="24" step=".25" name="hours" value="0"></label></div>
    <label>Handoff note<textarea name="note" rows="2" maxlength="300" placeholder="What should the next owner know?"></textarea></label>
    <div id="trail">${(t?.history||[]).map(h=>'<p>'+clean(h)+'</p>').join('')}</div>
    <button class="primary">${t?'Save changes':'Create task'}</button>
    ${t&&t.status!==3?'<button id="remind" type="button">Preview reminder for '+names[i]+'</button>':''}`,d=>{
      const owner=+d.owner
      const task=t||createTask(p,d.title,owner,d.due)
      const moved=t&&i!==owner
      const credit=t?i:owner
      task.hours[credit]=(task.hours[credit]||0)+Number(d.hours)
      const event=moved?names[i]+' → '+names[owner]:states[+d.state]
      task.history.unshift(event+' · '+dateLabel(day(0))+(d.note?' · '+d.note:''))
      Object.assign(task,{title:d.title,owner,due:d.due,status:+d.state})
      if(!t||moved||task.status===3)notify(task,moved?'Handoff from '+names[i]:task.status===3?'Completed':'New assignment')
      render(moved?'Handed off to '+names[owner]+'. See Notifications for the preview.':'Task saved.')
    })
  const ownerField=q('#panel [name=owner]')
  ownerField.onchange=()=>{
    const moving=t&&+ownerField.value!==i
    q('#panel textarea').required=!!moving
    q('#panel textarea').placeholder=moving?'Required for handoff. Add the next step.':'What should the next owner know?'
    if(!t)q('#panel [name=hours]').parentNode.firstChild.textContent='Add hours for '+names[+ownerField.value]
  }
  if(q('#remind'))q('#remind').onclick=()=>{
    notify(t,'Deadline reminder')
    dialog.close();view=3;render('Reminder preview created.')
  }
}
q('#workspace').addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.dataset.view!==undefined){view=+b.dataset.view;render()}
  if(b.dataset.edit!==undefined)edit(tasks[+b.dataset.edit])
  if(b.dataset.add!==undefined)edit(null,+b.dataset.add)
  if(b.id==='newProject')modal('New project','<label>Project<input required name="title" maxlength="50"></label><label>Client or partner<input required name="client" maxlength="60"></label><button class="primary">Create project</button>',d=>{
    projects.push([d.title,d.client]);filter=projects.length-1;render('Project created. Add your first task.')
  })
  if(b.id==='resetDemo')init()
})
q('#workspace').onchange=e=>{
  if(e.target.id==='project'){filter=+e.target.value;render()}
  if(e.target.dataset.pref){
    const [i,k]=e.target.dataset.pref.split('-')
    prefs[i][k]=e.target.checked
    q('#feedback').textContent=names[i]+'’s preferences updated for future previews.'
  }
}
q('#workspace').onsubmit=e=>{
  e.preventDefault()
  const d=Object.fromEntries(new FormData(e.target))
  const t=createTask(+d.project,d.action,+d.owner,d.due)
  notes.unshift({id:t.id,p:t.p,text:d.text})
  t.history.push('Meeting notes · '+d.text)
  notify(t,'Meeting follow-up')
  render('Meeting saved. Follow-up added to the project board.')
}
init()
