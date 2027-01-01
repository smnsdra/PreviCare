import {useState,useEffect} from 'react'
import Buddy from './Buddy'
import {Rings} from './brand'
import {goalDefaults,thresholds,moodLevel} from './data'
const M=[['water','Water','L',0,10,'#37C3E8'],['sleep','Sleep','hours',0,24,'#9EDBEF'],['steps','Steps','steps',0,100000,'#ACD036'],['weight','Weight','kg',2,400,'#D5E382'],['height','Height','cm',40,260,'#D6F1FA'],['heart','Heart rate','bpm',30,230,'#F6B5AB']]
const moods=['Great','Good','Okay','Low','Stressed']
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)
function load(key='previcare.track'){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
const stage=r=>thresholds.filter(t=>r>=t).length
export default function HealthTrack(){
 const today=iso(new Date())
 const[all,setAll]=useState(load),[date,setDate]=useState(today),[draft,setDraft]=useState({}),[msg,setMsg]=useState(''),[view,setView]=useState('day'),[metric,setMetric]=useState('water')
 const[goals,setGoals]=useState(()=>({...goalDefaults,...load('previcare.goals')}))
 function setGoal(k,x){const n={...goals,[k]:x};setGoals(n);try{localStorage.setItem('previcare.goals',JSON.stringify(n))}catch{setMsg('Could not save your goal.')}}
 useEffect(()=>setDraft(all[date]||{}),[date,all])
 function store(next,ok){try{localStorage.setItem('previcare.track',JSON.stringify(next));setAll(next);setMsg(ok)}catch{setMsg('Could not save. Your browser is blocking storage.')}}
 function save(e){e.preventDefault()
  const bad=M.find(([k,,,min,max])=>draft[k]&&(+draft[k]<min||+draft[k]>max))
  if(bad)return setMsg(`${bad[1]} must be between ${bad[3]} and ${bad[4]} ${bad[2]}.`)
  if(!Object.values(draft).some(Boolean))return setMsg('Add at least one value before saving.')
  store({...all,[date]:draft},`Saved entry for ${date}.`)}
 function remove(d){if(!confirm(`Delete the entry for ${d}?`))return;const n={...all};delete n[d];store(n,'Entry deleted.')}
 const set=(k,x)=>setDraft({...draft,[k]:x})
 const week=[...Array(7)].map((_,i)=>{const d=new Date(date+'T12:00');d.setDate(d.getDate()-6+i);return iso(d)})
 const m=M.find(x=>x[0]===metric),top=Math.max(1,...week.map(d=>+all[d]?.[metric]||0))
 // Only water, sleep and steps have daily goals. Weight follows the target you set.
 const daily=['water','sleep','steps']
 const ratio=k=>goals[k]>0?(+draft[k]||0)/goals[k]:0
 const prev=Object.keys(all).filter(d=>d<date&&all[d].weight).sort().pop()
 const now=+draft.weight||0,before=prev?+all[prev].weight:0,target=+goals.targetWeight>=2&&+goals.targetWeight<=400?+goals.targetWeight:0
 const gap=x=>Math.abs(x-target)
 const weightFace=!now||!target?2:gap(now)<=0.5?4:!before||gap(now)===gap(before)?2:gap(now)<gap(before)?3:1
 const face=k=>daily.includes(k)?stage(ratio(k)):k==='weight'?weightFace:draft[k]?3:2
 return <div className="wrap relative isolate py-12"><Rings c="-z-10 -right-24 top-0 w-80 opacity-30"/><h1>HealthTrack</h1><p className="my-3">For personal monitoring only. It does not replace professional medical advice. Data stays in this browser.</p>
  <div className="my-5 flex flex-wrap items-center gap-3"><label>Date <input type="date" className="field !w-auto" value={date} max={today} onChange={e=>e.target.value&&setDate(e.target.value)}/></label>
  {['day','week'].map(x=><button key={x} aria-pressed={view===x} className={'btn '+(view===x?'':'alt')} onClick={()=>setView(x)}>{x==='day'?'Daily':'Weekly'}</button>)}</div>
  {view==='day'?<form onSubmit={save} noValidate><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{M.map(([k,name,unit,min,max])=><div key={k} className="glass deco"><div className="flex justify-between"><Buddy type={k} level={face(k)} className="size-20"/>
    {daily.includes(k)&&<div role="img" aria-label={`${Math.round(ratio(k)*100)}% of your goal`} className="ring grid size-16 place-items-center rounded-full" style={{'--p':Math.min(1,ratio(k))*360+'deg'}}><span className="grid size-12 place-items-center rounded-full bg-white text-sm">{Math.round(ratio(k)*100)}%</span></div>}</div>
    <label className="mt-2 block font-semibold">{name} ({unit})<input type="number" step="any" min={min} max={max} className="field" value={draft[k]||''} onChange={e=>set(k,e.target.value)}/></label>{daily.includes(k)&&<label className="mt-2 block text-base">Daily goal ({unit})<input type="number" min="1" step="any" className="field" value={goals[k]} onChange={e=>setGoal(k,e.target.value)}/></label>}
    {k==='weight'&&<><label className="mt-2 block text-base">Target weight (kg, optional)<input type="number" min="2" max="400" step="any" className="field" value={goals.targetWeight||''} onChange={e=>setGoal('targetWeight',e.target.value)}/></label>
     <p className="mt-2 text-base">{now&&before?`${now>before?'+':''}${(now-before).toFixed(1)} kg since ${prev}`:'Your change appears once there is an earlier entry.'}</p></>}</div>)}</div>
   <fieldset className="glass deco mt-4"><legend className="font-semibold">Mood</legend><Buddy level={moodLevel[draft.mood]??2} className="mb-2 size-24"/><div className="flex flex-wrap gap-3">{moods.map((x,i)=><button type="button" key={x} aria-pressed={draft.mood===x} onClick={()=>set('mood',x)} className={'rounded-3xl p-2 '+(draft.mood===x?'bg-mist':'')}><Buddy level={moodLevel[x]}/>{x}</button>)}</div></fieldset>
   <label className="glass deco mt-4 block font-semibold"><Buddy type="notes" level={draft.notes?3:2}/>Personal notes<textarea className="field" rows="3" value={draft.notes||''} onChange={e=>set('notes',e.target.value)}/></label>
   <button className="btn mt-4">{all[date]?'Update entry':'Save entry'}</button></form>
  :<div className="glass"><label>Measure <select className="field !w-auto" value={metric} onChange={e=>setMetric(e.target.value)}>{M.map(x=><option key={x[0]} value={x[0]}>{x[1]}</option>)}</select></label>
   {week.some(d=>all[d]?.[metric])?<div className="mt-6 flex h-56 items-end gap-2">{week.map(d=><div key={d} className="flex h-full flex-1 flex-col justify-end text-center text-sm"><span>{all[d]?.[metric]||'–'}</span><div className="rounded-t-full bg-action" style={{height:`${(+all[d]?.[metric]||0)/top*75}%`}}/><span>{d.slice(5)}</span></div>)}</div>:<p className="mt-6">No {m[1].toLowerCase()} logged in these 7 days. Switch to Daily to add it.</p>}</div>}
  <p role="status" className="my-4 font-semibold">{msg}</p><h2>History</h2>
  {Object.keys(all).length?<ul>{Object.keys(all).sort().reverse().map(d=><li key={d} className="glass mt-3 flex flex-wrap items-center gap-3 !p-4"><b className="mr-auto">{d}{all[d].mood&&`, feeling ${all[d].mood.toLowerCase()}`}</b><button className="btn alt" onClick={()=>{setDate(d);setView('day');scrollTo(0,0)}}>Edit</button><button className="btn alt" onClick={()=>remove(d)}>Delete</button></li>)}</ul>:<div className="glass mt-3 flex items-center gap-4"><Rings c="!static w-16"/>No entries yet. Save today’s to start your history.</div>}</div>}
