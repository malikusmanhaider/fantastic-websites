export const STORAGE_KEY = 'prettysites.dayform.v1';
export const categories = {
  mind: { label: 'Mind', color: '#c5c6ed', icon: 'book' },
  body: { label: 'Body', color: '#c8d8b9', icon: 'move' },
  focus: { label: 'Focus', color: '#efc4a1', icon: 'sun' },
  care: { label: 'Self-care', color: '#bed6e0', icon: 'drop' },
};
export function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
export function shiftDate(key, offset) {
  const [y,m,d] = key.split('-').map(Number);
  return dateKey(new Date(y,m-1,d+offset,12));
}
export function parseDate(key) {
  const [y,m,d] = key.split('-').map(Number);
  return new Date(y,m-1,d,12);
}
export function weekDates(key) {
  const day = parseDate(key).getDay();
  const monday = shiftDate(key,-((day+6)%7));
  return Array.from({length:7},(_,i)=>shiftDate(monday,i));
}
export function seedState(today = dateKey()) {
  const habits = [
    {id:'read',name:'Read a little',goal:'10 pages',category:'mind',created:shiftDate(today,-40)},
    {id:'move',name:'Move your body',goal:'30 minutes',category:'body',created:shiftDate(today,-40)},
    {id:'focus',name:'Make space to focus',goal:'One deep-work session',category:'focus',created:shiftDate(today,-40)},
    {id:'water',name:'Stay hydrated',goal:'8 glasses of water',category:'care',created:shiftDate(today,-40)},
    {id:'breathe',name:'Take a mindful moment',goal:'5 minutes',category:'mind',created:shiftDate(today,-40)},
  ];
  const logs = {};
  for(let offset=-34;offset<=0;offset++) {
    const key=shiftDate(today,offset);
    logs[key]=habits.filter((h,i)=>offset===0 ? [0,3,4].includes(i) : ((-offset+i*3)%7!==0 && (-offset+i)%9!==0)).map(h=>h.id);
  }
  return {version:1,habits,logs,moods:{},sample:true};
}
export function validState(value) {
  if(!value || value.version!==1 || !Array.isArray(value.habits) || value.habits.length>100 || !value.logs || typeof value.logs!=='object' || Array.isArray(value.logs)) return false;
  const ids = new Set();
  for(const h of value.habits) {
    if(!h || typeof h.id!=='string' || ids.has(h.id) || typeof h.name!=='string' || !h.name.trim() || h.name.length>60 || typeof h.goal!=='string' || h.goal.length>32 || !categories[h.category] || !/^\d{4}-\d{2}-\d{2}$/.test(h.created)) return false;
    ids.add(h.id);
  }
  return Object.entries(value.logs).every(([key,logs])=>/^\d{4}-\d{2}-\d{2}$/.test(key) && Array.isArray(logs) && logs.every(id=>typeof id==='string'));
}
export function completed(state,key,id) { return (state.logs[key]||[]).includes(id); }
export function eligibleHabits(state,key) { return state.habits.filter(h=>h.created<=key); }
export function dayStats(state,key) {
  const habits=eligibleHabits(state,key);
  const count=habits.filter(h=>completed(state,key,h.id)).length;
  return {count,total:habits.length,percent:habits.length ? Math.round(count/habits.length*100) : 0};
}
export function toggleHabit(state,key,id) {
  const habit=state.habits.find(h=>h.id===id);
  if(!habit || habit.created>key) return state;
  const values=new Set(state.logs[key]||[]);
  values.has(id) ? values.delete(id) : values.add(id);
  return {...state,sample:false,logs:{...state.logs,[key]:[...values]}};
}
export function streak(state,id,today) {
  const habit=state.habits.find(h=>h.id===id);
  if(!habit) return 0;
  let key=completed(state,today,id) ? today : shiftDate(today,-1);
  let count=0;
  while(key>=habit.created && completed(state,key,id) && count<10000) { count++; key=shiftDate(key,-1); }
  return count;
}
export function periodStats(state,keys,today) {
  let count=0,total=0;
  for(const key of keys.filter(key=>key<=today)) { const day=dayStats(state,key);count+=day.count;total+=day.total; }
  return {count,total,percent:total ? Math.round(count/total*100) : 0};
}
export function addHabit(state,{name,goal,category},today,id) {
  name=String(name||'').trim();goal=String(goal||'').trim();
  if(!name || name.length>60 || !goal || goal.length>32 || !categories[category] || state.habits.length>=100 || state.habits.some(h=>h.id===id)) throw new Error('Please enter a habit name and a daily goal.');
  return {...state,sample:false,habits:[...state.habits,{id,name,goal,category,created:today}]};
}

// Shared completion palette for the redesigned daily bars and weekly trend.
export function completionColor(percent) {
  return percent <= 40 ? '#df5e52' : percent <= 60 ? '#ee9638' : percent < 100 ? '#e9ba36' : '#2b9c59';
}

