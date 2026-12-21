const moves=["Foot contact\nA   /   Foot awareness\nSit with both feet supported. Notice heel and forefoot contact. Leave\nthe toes long.\nBeginner\nNotice contact for two easy breaths.\nIntermediate\nGently spread the toes and soften twice.\nExpert\nRepeat twice, pausing for two seconds before each release.", "Chair rise\nA   /   Leg control\nUse a high armchair secured against a wall. Feet stay supported. Exhale\nas you rise.\nBeginner\nStay seated. Gently engage the thighs, then relax twice.\nIntermediate\nUse both armrests if comfortable. Stand and sit once or\ntwice.\nExpert\nKeep the support. Take three seconds to sit down, up to\ntwice.", "Seated hip control\nB   /   Hip coordination\nSit back with thighs supported. Let one knee move slightly out and\nreturn. Keep the foot free to follow.\nBeginner\nTry one small opening and return per side.\nIntermediate\nAlternate sides twice each. Keep the pelvis quiet.\nExpert\nPause for two seconds before each slow return. Try twice per\nside.", "Forearm glide\nB   /   Shoulder comfort\nRest a forearm on a towel on a low table. Keep the elbow below the\nshoulder. Let the blade follow the arm.\nBeginner\nRest the arm and let the neck soften for two breaths.\nIntermediate\nSlide forward a few centimetres and return twice.\nExpert\nKeep that distance. Return over three counts, twice.", "Seated rhythm\nC   /   Timing and agility\nSit supported with both feet resting. Tap your thighs lightly with relaxed\nhands. Follow a slow beat.\nBeginner\nTap one side for four counts, then rest.\nIntermediate\nAlternate left and right for eight counts.\nExpert\nSwitch the leading hand on my cue. Try two four-count\nphrases."];
const demo=location.protocol==='file:'||window.COCODEMO, $=s=>document.querySelector(s), main=$('main'),nav=$('nav')
let token='',role=demo?'Participant':'',tab=0,day=1,entries=[],draft={},rec,db,timer,busy=false,unread=false
const coach=()=>role==='Coach',other=()=>coach()?'Participant':'Coach',esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const week=()=>Math.floor((day-1)/7),ix=()=>(day-1)%7,phases=['Reconnect','Strengthen','Integrate'],plans=['Ground','Ease','Support','Ease','Rhythm','Open day','Rest'],topics=['Feet & legs','Your undercurrent','Hips & shoulders','Your undercurrent','Timing & coordination','Choose your pace','Quiet reflection']
const label=()=>day===21?'Reflect':plans[ix()], key=()=>role+'-'+day
const btn=(a,t,c='')=>`<button data-a="${a}" class="${c}">${t}</button>`
function toast(t){$('#msg').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#msg').textContent='',4200)}
function local(k,v){return new Promise((ok,no)=>{const tx=db.transaction('notes',v===undefined?'readonly':'readwrite'),s=tx.objectStore('notes'),q=v===undefined?s.get(k):s.put(v,k);tx.oncomplete=()=>ok(q.result);tx.onabort=()=>no(Error('Storage full or unavailable. Keep this page open.'))})}
async function api(path='/api',body){let r=await fetch(path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});if(!r.ok)throw Error(r.status===401?'Check your access key.':'Exchange failed. Keep your draft and retry.');return path.startsWith('/audio')?r.blob():r.json()}
async function sync(){if(demo){entries=await local('log')||[];return}let result=await api();role=result.role;entries=result.entries}
async function show(t=tab,d=day){if(rec)return toast('Finish recording first.');tab=t;day=d;draft=await local(key())||{};render();scrollTo(0,0)}
const icons=['M3 10L12 3L21 10V21H14V14H10V21H3Z','M8 11V6A4 4 0 0 1 16 6V11A4 4 0 0 1 8 11M5 11A7 7 0 0 0 19 11M12 18V22M9 22H15','M3 4H21V19H3ZM3 6L12 13L21 6','M4 20V13M12 20V4M20 20V9']
function days(){return `<div class=row>${btn('prev','‹','next')}<b>Week ${week()+1} · ${phases[week()]}</b>${btn('next','›','next')}</div><div class=days>${plans.map((a,i)=>{let d=7*week()+i+1;return btn('day'+d,`<span>${['A','Easy','B','Easy','C','Open','Rest'][i]}</span>${d}`,(day===d?'on ':'')+(entries.some(e=>e.day===d&&e.role===role)?'done':''))}).join('')}</div>`}
function exercise(i){let [name,tag,...rest]=moves[i].split('\n');let [setup,...items]=rest.join(' ').split(/(Beginner|Intermediate|Expert)/);return `<details><summary>${name}</summary>${setup}${[0,2,4].map(j=>`<p><small>${items[j]}</small><br>${items[j+1]}</p>`).join('')}<div class=hint>${['No gripping or pressing into the midfoot.','Only after clearance for standing and foot loading.','Keep the foot free to follow. Stop if it twists.','Skip painful motion or shrugging.','Stay seated. Keep the trunk quiet.'][i]}</div></details>`}
function today(){let i=ix();return `<div class=hero><small>Day ${day} of 21 · ${topics[i]}</small><h1>${label()}</h1><p>${coach()?'Coaching plan for Participant':'Participant’s practice'} · ${phases[week()]}</p></div><br>${days()}<small>${[0,2,4].includes(i)?'Together · 25–30 min':i===6?'Full rest':'Optional · 10–15 min'}</small><h2 style="margin-top:6px">${['Start at the feet','A quiet undercurrent','Move with support','Make space to breathe','Bring the drums','Follow your energy',day===21?'What would you keep?':'Let the week settle'][i]}</h2>
<p>${['Notice support as you move from sitting to standing.','Settle into a supported seat. Rest or revisit one familiar option.','Keep the neck relaxed and notice what the hips can do.','Make room for quiet sitting or journaling.','Choose a slow track. Tap the beat, then teach Coach one cue.','A familiar walk, swim or dance can count. Rest is welcome.','Leave the exercises for another day. Notice your energy.'][i]}</p>
${i!==6?'<p class=hint>Review the guide’s safety notes and agree on movements with your clinician first. Choose one comfortable version per movement. Stop for pain, dizziness or instability.</p>':''}
${[[0,1],[],[2,3],[],[4],[],[]][i].map(exercise).join('')}
${i===6?'':`<details><summary>Daily practice · 10–15 min</summary>2–3 minutes of easy seated breathing, 4–6 minutes exploring one approved movement with pauses, then 4–6 minutes of quiet reflection. This can be part of your session.</details>`}
${btn('tab1',coach()?'Prepare a coaching note':'Record a check-in','primary')}<details><summary>Movement library · 5 options</summary>${moves.map((_,j)=>exercise(j)).join('')}</details>`}
const prompts=['What support felt steady?','How was your energy this morning?','What helped your neck stay relaxed?','What needs more space today?','How did it feel to change the lead?','What did you choose for yourself?','What would you carry forward?']
function box(k,l,area=false){return `<label>${l}${area?`<textarea data-k="${k}">${esc(draft[k])}</textarea>`:`<input maxlength="200" data-k="${k}" value="${esc(draft[k])}">`}</label>`}
function journal(){return days()+`<small>Day ${day} · ${label()}</small><h1>${coach()?'Coach’s note':'In your own words'}</h1><p>${coach()?'What did you observe? What would you like to try together?':day===21?'What felt different in your everyday life?':prompts[ix()]}</p><div class=card>
${draft.audio?`<audio controls src="${draft.audio}"></audio>${btn('remove','Remove recording','link')}`:''}
${btn('record','●  Record voice note','primary voice')}<label>Or attach audio · up to 15 MB<input type=file accept="audio/*" id=file></label>
<div class=muted>Private draft on this device. Only the fields below marked for sharing and the recording will go to ${other()} after review.</div>
${box('note','Shared note · type or use keyboard dictation',true)}
<div class=grid>${(coach()?[['cue','Coaching cue'],['next','Next session']]:[['activity','What I did'],['feeling','How it felt'],['version','Version / support'],['effort','Effort · 0–10'],['control','Control · 1–3'],['posture','Posture · 1–3'],['timing','Seconds or cues'],['energy','Energy next day']]).map(x=>box(...x)).join('')}</div>
${coach()?'':'<p class=muted>1 frequent resets · 2 occasional cue · 3 steady. Effort is separate. Leave any fields blank.</p>'}</div>
${box('private','Private reflection · stays on this device',true)}<p id=state class=muted>Draft saved as you type on this browser.</p>${btn('review','Review before sharing','primary')}${btn('clear','Clear local draft','link')}`}
function fields(a){return Object.entries(a).filter(([k,v])=>v).map(([k,v])=>`<p class=text><b>${esc(k)}</b> · ${esc(v)}</p>`).join('')}
function shared(){let {audio,private:mine,id,...a}=draft;return a}
function review(){return `<h1>Share with ${other()}?</h1><p>Day ${day} · ${label()}</p><article class=card>${draft.audio?`<audio controls src="${draft.audio}"></audio>`:''}${fields(shared())}</article><p>${demo?'Preview only. This copy stays in this browser. Both views share one test device.':'The other person and the server operator can access this copy. Approved agents with access can read it. Deleting your draft won’t recall shared copies.'}</p><label><input id=agree type=checkbox> I approve sharing these fields${draft.audio?', the original audio and its full transcript for local processing':''}.</label>${btn('send',demo?'Save test handoff':'Share with '+other(),'primary')}${btn('tab1','Back to draft')}`}
function inbox(){return `<div class=row><h2>Exchange</h2>${btn('sync','Refresh','link')}</div><p class=muted>Shared copies only. ${demo?'Transcription is manual in preview.':'Machine transcripts require listening and review.'}</p>`+entries.map((a,i)=>`<article class=card><small>Day ${a.day} · ${esc(a.role)} · ${new Date(a.time).toLocaleDateString()}</small>${fields(a.fields)}${a.audio||a.file?`<hr>${btn('play'+i,'▶  Original recording')}<h3>Full transcript</h3><p class=text>${esc(a.transcript||a.status)}</p>${a.correction?`<small>Speaker’s revision</small><p class=text>${esc(a.correction)}</p>`:''}${a.role===role?`<details><summary>Add or correct transcript</summary><textarea>${esc(a.correction||a.transcript)}</textarea>${btn('fix'+i,'Share revision')}</details>`:''}`:''}${a.role!==role?btn('reply'+i,'Reply for day '+a.day,'primary'):''}</article>`).join('')+(entries.length?'':'<div class=card>Nothing shared yet. Drafts stay on the device.</div>')}
function log(){return `<h1>Worksheet</h1><p>${new Set(entries.filter(a=>a.role==='Participant').map(a=>a.day)).size} of 21 days shared · select a day to revisit it.</p>${Array.from({length:21},(_,i)=>`<details><summary>${i+1} · ${plans[i%7]} &nbsp; ${entries.filter(a=>a.day===i+1).length} notes</summary>${entries.filter(a=>a.day===i+1).map(a=>'<hr>'+esc(a.role)+fields(a.fields)).join('')}${btn('day'+(i+1),'Open practice')}</details>`).join('')}${btn('export','Export shared worksheet · JSON')}<p class=muted>Includes shared text and transcripts. Store the download privately.</p>`}
function render(){
 main.innerHTML=`<header><strong class=logo>COCO</strong><span class=pill>${demo?'Preview · ':''}${role}</span>${btn(demo?'switch':'logout',demo?'View as '+other():'Lock','link')}</header>`+[today,journal,inbox,log,review][tab]()+`<footer>${demo?'Single-browser preview · use sample data only.':'Private test · synthetic data only.'} ${demo?btn('reset','Erase preview','link'):''}</footer>`
 nav.innerHTML=['Today',coach()?'Coach':'Journal','Exchange','Worksheet'].map((a,i)=>btn('tab'+i,`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[i]}"/></svg>${a}`,i===tab?'active':'')).join('')
}
function login(){nav.innerHTML='';main.innerHTML=`<div class=hero><small>COCO · 21 DAYS</small><h1>The Architecture of Strength</h1></div><h2>Private exchange</h2><p>Test environment · use sample notes only.</p><label>Personal access key<input type=password id=access autocomplete=off></label>${btn('enter','Open my space','primary')}`}
function save(){return local(key(),draft)}
document.oninput=e=>{if(e.target.dataset.k){draft[e.target.dataset.k]=e.target.value;save().catch(e=>toast(e.message))}}
async function attach(blob){if(!blob.size||blob.size>15000000)throw Error('Use a recording under 15 MB.');draft.audio=await new Promise((ok,no)=>{let r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(blob)});await save();render()}
document.onchange=e=>{if(e.target.id==='file'&&e.target.files[0]&&!rec)attach(e.target.files[0]).catch(e=>toast(e.message))}
async function record(b){
 if(rec){rec.stop();return}
 if(!navigator.mediaDevices||!window.MediaRecorder)throw Error('Use HTTPS or localhost, or attach audio instead.')
 let stream=await navigator.mediaDevices.getUserMedia({audio:true}),parts=[]
 try{rec=new MediaRecorder(stream);const rm=rec;let stop=setTimeout(()=>{if(rm.state==='recording')rm.stop()},180000)
 rec.ondataavailable=e=>parts.push(e.data)
 rec.onstop=async()=>{clearTimeout(stop);stream.getTracks().forEach(t=>t.stop());rec=null;try{await attach(new Blob(parts,{type:rm.mimeType}))}catch(e){toast(e.message);render()}}
 rec.start();b.textContent='■  Stop recording · 3 min limit'
 }catch(e){stream.getTracks().forEach(t=>t.stop());rec=null;throw e}
}
document.onclick=async e=>{
 const b=e.target.closest('button');if(!b||busy)return
 let a=b.dataset.a,i=Number(a.match(/\d+/)?.[0]),item=entries[i];if(rec&&a!=='record')return toast('Stop recording first.')
 busy=true
 try{
 if(a==='enter'){token=$('#access').value.trim();await sync();await show(coach()?2:0)}
 if(a==='logout')location.reload()
 if(a==='switch'){role=other();await show(coach()?2:0)}
 if(a.startsWith('tab'))await show(i)
 if(a.startsWith('day'))await show(tab===1?1:0,i)
 if(a==='prev'||a==='next')await show(tab,Math.min(21,Math.max(1,day+(a==='next'?7:-7))))
 if(a==='record')await record(b)
 if(a==='remove'){delete draft.audio;await save();render()}
 if(a==='clear'&&confirm('Erase this local draft including the private reflection?')){draft={};await save();render()}
 if(a==='review'){
 if(!draft.audio&&!Object.values(shared()).some(v=>v.trim()))return toast('Add a shared note, field or recording first.')
 for(let [k,min,max] of [['effort',0,10],['control',1,3],['posture',1,3]])if(draft[k]&&!Array.from({length:max-min+1},(_,i)=>String(i+min)).includes(draft[k].trim()))return toast('Check '+k+' ('+min+'–'+max+').')
 await show(4)}
 if(a==='send'){
 if(!$('#agree').checked)return toast('Confirm what you want to share first.')
 draft.id ||= crypto.randomUUID();await save()
 let packet={id:draft.id,role,day,time:Date.now(),fields:shared(),audio:draft.audio||'',status:'Manual transcript pending'}
 if(demo){if(!entries.some(v=>v.id===packet.id))entries.unshift(packet);await local('log',entries)}else await api('/api',packet)
 draft={private:draft.private||''};await save();await sync();await show(2);toast('Shared copy saved')}
 if(a==='sync'){await sync();render()}
 if(a.startsWith('play')){let player=document.createElement('audio');player.controls=true;player.src=item.audio||URL.createObjectURL(await api('/audio/'+item.id));b.replaceWith(player);player.play().catch(()=>{})}
 if(a.startsWith('reply'))await show(1,item.day)
 if(a.startsWith('fix')){let text=b.previousElementSibling.value;if(demo){item.correction=text;await local('log',entries)}else{await api('/correct',{id:item.id,text});await sync()}render()}
 if(a==='reset'&&confirm('Clear both preview spaces and drafts?')){db.transaction('notes','readwrite').objectStore('notes').clear().onsuccess=()=>location.reload()}
 if(a==='export'){let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(entries.map(({audio,...v})=>v),null,2)],{type:'application/json'}));link.download='COCO-shared.json';link.click()}
 }catch(e){toast(e.message)}finally{busy=false}
}
let openDB=indexedDB.open(demo?'coco-sample':'coco-pair',1)
openDB.onupgradeneeded=()=>openDB.result.createObjectStore('notes')
openDB.onerror=()=>main.textContent='Local browser storage required. Open in a regular browser window.'
openDB.onsuccess=async()=>{db=openDB.result;if(demo){await sync();await show()}else login()}
setInterval(async()=>{if(role&&!demo&&!busy&&!rec){try{let result=await api();if(JSON.stringify(result.entries)!==JSON.stringify(entries))toast('Exchange updated. Tap Refresh in Exchange.')}catch{toast('Offline. Your draft stays here.')}}},60000)
