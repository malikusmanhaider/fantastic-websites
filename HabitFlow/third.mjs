import {frame,workspace} from './third-view.mjs';
import {STORAGE_KEY,categories,dateKey,shiftDate,parseDate,weekDates,seedState,validState,completed,eligibleHabits,dayStats,toggleHabit,streak,periodStats,addHabit,completionColor} from './model.mjs';

const app=document.querySelector('#app');
const params=new URLSearchParams(location.search);
let motionPaused=matchMedia('(prefers-reduced-motion: reduce)').matches;
let page='today',filter='all',selected=dateKey(),today=dateKey(),state=seedState(today),memoryOnly=false;
try { const stored=localStorage.getItem(STORAGE_KEY); if(stored) { const parsed=JSON.parse(stored);if(validState(parsed))state={...parsed,moods:parsed.moods||{}}; } } catch { memoryOnly=true; }
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(name)=>{
  const paths={
    cloud:'<path d="M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11-2 5 5 0 0 0 0 10Z"/>',
    minus:'<path d="M5 12h14"/>',
    smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1 3 4 3 4-3 4-3M8 9h.01M16 9h.01"/>',
    sparkle:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    book:'<path d="M12 5c-3-2-7-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-6-1-9 1v15"/>',
    move:'<path d="m4 16 4-8 4 9 4-10 4 9M3 20h18"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
    drop:'<path d="M12 3s-7 7-7 12a7 7 0 0 0 14 0c0-5-7-12-7-12Z"/>',
    chart:'<path d="M4 20V10m8 10V4m8 16v-6"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-12 4h1m4 0h1"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    arrow:'<path d="M5 19 19 5M5 5h14v14"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    leaf:'<path d="M20 4C8 2 2 8 5 15c3 7 15 4 15-11ZM5 19l9-9"/>',
  };
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.sun}</svg>`;
};
const shortDate=key=>parseDate(key).toLocaleDateString('en-US',{month:'short',day:'numeric'});
function save() {try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{memoryOnly=true;notify('Storage is unavailable. Your changes will last for this visit.');} }
let toastTimer;
function notify(message) {const toast=document.querySelector('#toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2800);}
function navigation() {
  return [['today','grid','Overview'],['week','calendar','Your week'],['habits','leaf','Your habits'],['insights','chart','Insights']].map(([key,i,label])=>`<button class="nav-item ${page===key?'active':''}" data-page="${key}" ${page===key?'aria-current="page"':''}>${icon(i)}<span>${label}</span>${page===key?'<span class="nav-dot"></span>':''}</button>`).join('');
}
function habitRow(h,compact=false) {
  const cat=categories[h.category],done=completed(state,selected,h.id),run=streak(state,h.id,selected);
  return `<article class="habit-row ${done?'is-done':''}"><span class="habit-icon" style="--habit-color:${cat.color}">${icon(cat.icon)}</span><div class="habit-text"><h3>${esc(h.name)}</h3><p>${esc(h.goal)} <span>· ${cat.label}</span></p></div><span class="habit-streak" title="Consecutive completed days">${run}<span> day${run===1?'':'s'}</span>${icon('sun')}</span><button class="check-button ${done?'checked':''}" aria-label="${done?'Undo':'Complete'} ${esc(h.name)} for ${shortDate(selected)}" aria-pressed="${done}" data-toggle="${esc(h.id)}">${done?icon('check'):icon('plus')}</button></article>`;
}
function weekStrip() {
  return `<div class="week-strip">${weekDates(selected).map(key=>{
    const s=dayStats(state,key),future=key>today;
    return `<button class="day-tile ${key===selected?'selected':''} ${future?'future':''}" data-date="${key}" ${future?'disabled':''} aria-label="${shortDate(key)}, ${s.count} of ${s.total} habits complete" ${key===selected?'aria-pressed="true"':'aria-pressed="false"'}><span>${parseDate(key).toLocaleDateString('en-US',{weekday:'short'})}</span><b>${parseDate(key).getDate()}</b><span class="day-progress">${future?'<i></i>':s.total && s.count===s.total?icon('check'):`<i style="--day-fill:${s.percent}%"></i>`}</span>${key===today?'<small>TODAY</small>':'<small>&nbsp;</small>'}</button>`;
  }).join('')}</div>`;
}
function filterBar() {
  return `<div class="filter-bar" aria-label="Filter habits">${[['all','All habits'],['open','To do'],['done','Completed']].map(([id,label])=>`<button class="${filter===id?'active':''}" data-filter="${id}" aria-pressed="${filter===id}">${label}</button>`).join('')}</div>`;
}
function habitsPanel() {
  const all=eligibleHabits(state,selected),s=dayStats(state,selected),shown=all.filter(h=>filter==='all'||(filter==='done'?completed(state,selected,h.id):!completed(state,selected,h.id)));
  return `<section class="habits-panel panel"><div class="section-heading"><div><span class="eyebrow">YOUR DAILY RITUALS</span><h2>${selected===today?'A little better, today.':`Your rituals, ${shortDate(selected)}.`}</h2></div><span class="count-label">${s.count} / ${s.total} done</span></div>${filterBar()}<div class="habit-list">${shown.length?shown.map(h=>habitRow(h)).join(''):`<div class="empty-state">${icon('leaf')}<h3>${filter==='done'?'Your first little win is waiting.':filter==='open'?'You showed up for everything.':'Make room for your first ritual.'}</h3><p>${filter==='open'?'Enjoy the rest of your day.':'Small is a good place to start.'}</p></div>`}</div><button class="add-habit-inline" data-action="add"><span class="add-label">${icon('plus')} Add a new habit</span><span class="arrow-fill" aria-hidden="true"><span>Add a new habit</span>${icon('arrow')}</span></button></section>`;
}
function progressPanel() {
  const s=dayStats(state,selected),left=s.total-s.count;
  return `<section class="progress-panel"><div class="section-heading"><span class="eyebrow">TODAY’S MOMENTUM</span>${icon('arrow')}</div><div class="progress-ring" style="--progress:${s.percent}%"><div><strong>${s.percent}<span>%</span></strong><p>of your daily rituals</p></div></div><h3>${left===0&&s.total?'Look at you, showing up.':left===1?'One little step to go.':`${left} little steps to go.`}</h3><p>${left?'Progress feels good. Make a little more.':'A good day, built one small choice at a time.'}</p><div class="progress-foot"><span class="progress-dot"></span><span>${s.count} completed</span><span>${left} remaining</span></div></section>`;
}
function reflectionPanel() {
  const chosen=state.moods?.[selected];
  return `<section class="reflection-panel panel"><span class="eyebrow">A MOMENT FOR YOU</span><h2>How’s your day feeling?</h2><p>No right answer. Just check in.</p><div class="moods">${[['low','Low','cloud'],['okay','Okay','minus'],['good','Good','smile'],['great','Great','sparkle']].map(([id,label,symbol])=>`<button data-mood="${id}" class="${chosen===id?'selected':''}" aria-pressed="${chosen===id}" aria-label="Feeling ${label.toLowerCase()}">${icon(symbol)}<small>${label}</small></button>`).join('')}</div></section>`;
}
function chartPanel(full=false) {
  const keys=weekDates(selected),s=periodStats(state,keys,today);
  return `<section class="chart-panel panel ${full?'chart-large':''}"><div class="section-heading"><div><span class="eyebrow">CONSISTENCY, NOT PERFECTION</span><h2>Your week, in rhythm.</h2></div><span class="week-percentage">${s.percent}<small>%</small></span></div><div class="bars" role="img" aria-label="Weekly completion ${s.percent} percent. ${keys.filter(k=>k<=today).map(k=>`${shortDate(k)}: ${dayStats(state,k).percent}%`).join('; ')}">${keys.map(k=>{const d=dayStats(state,k),future=k>today;return `<div class="bar-column ${k===selected?'selected':''} ${future?'future':''}"><span class="bar-value">${future?'—':`${d.percent}%`}</span><div class="bar-track"><i style="height:${future?0:d.percent}%;--day-color:${completionColor(d.percent)}"></i></div><small>${parseDate(k).toLocaleDateString('en-US',{weekday:'short'}).slice(0,1)}</small></div>`;}).join('')}</div><div class="chart-footer"><span><i></i>Daily completion</span><span>${s.count} little wins this week</span></div></section>`;
}
function heatmap() {
  const start=shiftDate(today,-34),keys=Array.from({length:35},(_,i)=>shiftDate(start,i));
  return `<section class="heatmap-panel panel"><div class="section-heading"><div><span class="eyebrow">THE BIGGER PICTURE</span><h2>Keep the good going.</h2></div>${icon('calendar')}</div><p>Every square is a day you made a little room for yourself.</p><div class="heatmap">${keys.map(k=>{const s=dayStats(state,k);return `<button data-date="${k}" class="heat-cell ${k===selected?'selected':''}" style="--heat:${s.percent/100}" title="${shortDate(k)} · ${s.count}/${s.total}" aria-label="${shortDate(k)}: ${s.count} of ${s.total} completed">${parseDate(k).getDate()}</button>`;}).join('')}</div><div class="chart-footer"><span>${shortDate(start)} — ${shortDate(today)}</span><span>Less <i class="heat-key"></i><i class="heat-key middle"></i><i class="heat-key more"></i> More</span></div></section>`;
}
function insights() {
  const keys=Array.from({length:28},(_,i)=>shiftDate(today,-27+i)),stats=periodStats(state,keys,today);
  const best=[...state.habits].sort((a,b)=>streak(state,b.id,today)-streak(state,a.id,today))[0];
  return `<div class="insight-stats"><div class="panel"><span class="eyebrow">LAST 28 DAYS</span><strong>${stats.count}</strong><p>Rituals completed</p></div><div class="panel"><span class="eyebrow">YOUR CONSISTENCY</span><strong>${stats.percent}<small>%</small></strong><p>Of scheduled rituals</p></div><div class="panel"><span class="eyebrow">LONGEST CURRENT STREAK</span><strong>${best?streak(state,best.id,today):0}<small> days</small></strong><p>${best?esc(best.name):'Your next habit'}</p></div></div><div class="insights-grid">${chartPanel(true)}${heatmap()}</div>`;
}
function render() {
  if(!document.querySelector('#workspace')) {
    app.innerHTML=frame(icon);
    const video=document.querySelector('#scene-video');
    video.muted=true;
    video.addEventListener('error',()=>document.body.classList.add('video-unavailable'));
    video.querySelector('source').addEventListener('error',()=>document.body.classList.add('video-unavailable'));
    if(motionPaused) video.pause();
    else video.play().catch(()=>{motionPaused=true;updateMotion();});
  }
  document.querySelector('#workspace').innerHTML=workspace({page,selected,today,state,memoryOnly,icon,shortDate,parseDate,dayStats,periodStats,shiftDate,navigation,weekStrip,habitsPanel,progressPanel,reflectionPanel,chartPanel,heatmap,insights,weekDates});
  updateMotion();
}
function updateMotion() {
  const button=document.querySelector('[data-action="motion"]');
  if(button){button.textContent=motionPaused?'▷':'Ⅱ';button.setAttribute('aria-label',motionPaused?'Play background video':'Pause background video');button.setAttribute('aria-pressed',String(motionPaused));}
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button)return;
  if(button.dataset.page){page=button.dataset.page;filter='all';render();return;}
  if(button.dataset.filter){filter=button.dataset.filter;render();return;}
  if(button.dataset.date){selected=button.dataset.date;render();return;}
  if(button.dataset.toggle){const id=button.dataset.toggle,wasDone=completed(state,selected,id);state=toggleHabit(state,selected,id);save();render();requestAnimationFrame(()=>document.querySelector(`[data-toggle="${CSS.escape(id)}"]`)?.focus({preventScroll:true}));if(!wasDone)notify(dayStats(state,selected).count===dayStats(state,selected).total?'Every ritual complete. Enjoy your day.':'A little win. Nicely done.');return;}
  if(button.dataset.mood){state={...state,sample:false,moods:{...state.moods,[selected]:button.dataset.mood}};save();render();requestAnimationFrame(()=>document.querySelector(`[data-mood="${button.dataset.mood}"]`)?.focus({preventScroll:true}));notify('A little check-in, saved.');return;}
  const action=button.dataset.action;
  if(action==='motion'){const video=document.querySelector('#scene-video');motionPaused=!motionPaused;if(motionPaused)video.pause();else video.play().catch(()=>{motionPaused=true;updateMotion();});updateMotion();}
  if(action==='add'){document.querySelector('#habit-form').reset();document.querySelector('#habit-dialog').showModal();}
  if(action==='close-dialog')document.querySelector('#habit-dialog').close();
  if(action==='previous'){selected=shiftDate(selected,-7);render();}
  if(action==='next'){selected=[shiftDate(selected,7),today].sort()[0];render();}
  if(action==='today'){selected=today;render();}
  if(action==='reset')document.querySelector('#confirm-dialog').showModal();
  if(action==='export'){
    const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download=`habitflow-${today}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify('Your habit data, exported.');
  }
});
document.querySelector('#habit-form').addEventListener('submit',event=>{
  event.preventDefault();
  try{state=addHabit(state,Object.fromEntries(new FormData(event.target)),today,crypto.randomUUID());selected=today;filter='all';page='today';save();document.querySelector('#habit-dialog').close();render();notify('A new little ritual. Let’s make it yours.');}catch(error){notify(error.message);}
});
document.querySelector('#confirm-dialog').addEventListener('close',event=>{if(event.target.returnValue==='reset'){state=seedState(today);selected=today;filter='all';save();render();notify('Original demo habits restored.');}});
window.addEventListener('storage',event=>{if(event.key===STORAGE_KEY&&event.newValue){try{const updated=JSON.parse(event.newValue);if(validState(updated)){state={...updated,moods:updated.moods||{}};render();}}catch{}}});
document.addEventListener('visibilitychange',()=>{const video=document.querySelector('#scene-video');if(document.hidden)video?.pause();else if(!motionPaused)video?.play().catch(()=>{motionPaused=true;updateMotion();});if(!document.hidden){const now=dateKey();if(now!==today){const wasToday=selected===today;today=now;if(wasToday)selected=today;render();}}});
render();

