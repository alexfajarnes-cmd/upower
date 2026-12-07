// Hojas inferiores (las ventanas que suben desde abajo)
import {useEffect,useState} from 'react';
import type {FormEvent} from 'react';
import {ROUTINES,FOODS,MEALS,SPORTS,MUS,LC} from '../data';
import {SheetHead,Icon} from '../common';
import {useData,mutate,getState,replaceState} from '../store';
import {R,SP,stats,musFor,thr,daysAgo,ensureDay,estKcal,distTxt,paceTxt,today,wName,wKcal,wDetail,wEx,nf} from '../logic';
import {go,closeSheet,setPtab,toast} from '../ui';
import type {Sheet} from '../ui';
import {finishWorkout,showLevelUps} from '../actions';
import type {Pend,State,Workout} from '../types';

function FoodSheet({meal}:{meal:string}){
  const [q,setQ]=useState(''),[grams,setGrams]=useState<Record<number,string>>({});
  const n=MEALS.find(m=>m[0]===meal)![1];
  const l=FOODS.map((f,i)=>[f,i] as const).filter(([f])=>f[0].toLowerCase().includes(q.toLowerCase()));
  return <>
    <SheetHead title={'Añadir a '+n.toLowerCase()} onClose={closeSheet}/>
    <input placeholder="Buscar alimento…" value={q} onChange={e=>setQ(e.target.value)} style={{margin:'14px 0'}} autoComplete="off" autoFocus/>
    <div className="list">{l.length?l.map(([f,i])=><div className="item" key={i}><div className="g"><b>{f[0]}</b><span className="mute">{f[1]} kcal · P {f[2]} · C {f[3]} · G {f[4]} (100 g)</span></div>
      <input type="number" style={{width:72}} value={grams[i]??String(f[5])} onChange={e=>setGrams({...grams,[i]:e.target.value})} aria-label={'Gramos de '+f[0]}/><span className="mute">g</span>
      <button className="btn sm" aria-label="Añadir" onClick={()=>{const g=+(grams[i]??f[5])||f[5];mutate(s=>{const L=ensureDay(s);(L.meals[meal]||(L.meals[meal]=[])).push({n:f[0],g})});closeSheet();toast(`${f[0]} añadido`)}}>+</button></div>)
      :<p className="mute">No hay resultados.</p>}</div>
  </>;
}

function SportSheet({p}:{p:Pend}){
  const S=useData(),s0=(v?:number)=>v?String(v):'';
  const [f,setF]=useState({sport:SP(p.sport).id,date:p.date||today(),min:s0(p.min),dist:s0(p.dist),hr:s0(p.hr),elev:s0(p.elev)});
  const sp=SP(f.sport),num=(v:string)=>parseFloat(v)||0,min=num(f.min),dist=sp.u?num(f.dist):0;
  const set=(k:keyof typeof f)=>(e:{target:{value:string}})=>setF({...f,[k]:e.target.value});
  const submit=(e:FormEvent)=>{
    e.preventDefault();if(!min){toast('Falta la duración');return}
    const hr=num(f.hr),elev=num(f.elev);
    const w:Workout={date:f.date||today(),sport:f.sport,min:Math.round(min),kcal:estKcal(S,sp,min)};
    if(sp.u&&dist)w.dist=dist;if(hr)w.hr=Math.round(hr);if(elev)w.elev=Math.round(elev);if(p.title)w.title=p.title;
    const before=stats(S.workouts);mutate(s=>{s.workouts.push(w)});go('entrenos');if(!showLevelUps(before))toast(`${sp.n} guardado`);
  };
  return <>
    <SheetHead title={p.gpx?'Actividad importada':'Registrar actividad'} onClose={closeSheet}/>
    {p.title&&<p className="mute" style={{margin:'6px 0 0'}}>{p.title}</p>}
    <form onSubmit={submit}><label htmlFor="csport">Deporte</label><select id="csport" value={f.sport} onChange={e=>{const n=SP(e.target.value);setF({...f,sport:n.id,dist:n.u!==sp.u?'':f.dist})}}>{SPORTS.map(s=><option key={s.id} value={s.id}>{s.n}</option>)}</select>
      <div className="grid2"><div><label htmlFor="cdate">Fecha</label><input id="cdate" type="date" value={f.date} onChange={set('date')}/></div><div><label htmlFor="cmin">Duración (min)</label><input id="cmin" type="number" min="1" step="1" value={f.min} onChange={set('min')} placeholder="45"/></div></div>
      {sp.u&&<><label htmlFor="cdist">Distancia ({sp.u==='m'?'metros':'km'})</label><input id="cdist" type="number" min="0" step={sp.u==='m'?25:0.01} value={f.dist} onChange={set('dist')} placeholder={sp.u==='m'?'1500':'5'}/></>}
      <div className="grid2"><div><label htmlFor="chr">Pulso medio (opcional)</label><input id="chr" type="number" min="40" max="220" value={f.hr} onChange={set('hr')} placeholder="ppm"/></div><div><label htmlFor="celev">Desnivel + (m)</label><input id="celev" type="number" min="0" value={f.elev} onChange={set('elev')} placeholder="0"/></div></div>
      <div className="card" style={{marginTop:16,textAlign:'center'}}>{min?<><div className="big">{estKcal(S,sp,min)} kcal</div><div className="mute">{[distTxt(sp,dist),paceTxt(sp,dist,min)].filter(Boolean).join(' · ')||'estimación según tu peso'}</div></>:<span className="mute">Pon la duración para estimar calorías y ritmo</span>}</div>
      <button className="btn full" style={{marginTop:16}}>Guardar actividad</button></form>
  </>;
}

const clock=(t0:number)=>{const s=Math.max(0,Math.floor((Date.now()-t0)/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function Timer({t0}:{t0:number}){
  const [,tick]=useState(0);
  useEffect(()=>{const id=setInterval(()=>tick(n=>n+1),1000);return()=>clearInterval(id)},[]);
  return <div className="timer">{clock(t0)}</div>;
}
function WorkoutSheet(){
  const S=useData(),a=S.active,r=a&&R(a.r);
  if(!a||!r)return null;
  const all=a.done.flat(),[ver,setVer]=useState(0);
  const addSet=(i:number)=>mutate(s=>{const d=s.active!.done[i],last=d.at(-1);d.push({ok:false,kg:last?last.kg:r.ex[i][3],reps:last?last.reps:parseInt(String(r.ex[i][2]))||0})});
  const delSet=(i:number,j:number)=>{mutate(s=>{s.active!.done[i].splice(j,1)});setVer(v=>v+1)};
  const edit=(i:number,j:number,k:'kg'|'reps',v:string)=>mutate(s=>{s.active!.done[i][j][k]=+v});
  return <>
    <SheetHead title={r.name} onClose={closeSheet} label="Minimizar"/>
    <Timer t0={a.t0}/><div className="mute" style={{textAlign:'center',marginBottom:8}}>{all.filter(x=>x.ok).length} de {all.length} series hechas</div>
    {r.ex.map((e,i)=><div className="card" style={{marginTop:12}} key={e[0]}><h3>{e[0]}</h3><div className="set mute" style={{fontSize:12}}><span>Serie</span><span>kg</span><span>Reps</span><span></span><span></span></div>
      {(a.done[i]||[]).map((s,j)=><div className="set" key={ver+':'+j}><span className="mute" style={{textAlign:'center'}}>{j+1}</span>
        <input type="number" inputMode="decimal" defaultValue={s.kg} onChange={ev=>edit(i,j,'kg',ev.target.value)} aria-label={'Kilos serie '+(j+1)}/>
        <input type="number" inputMode="numeric" defaultValue={s.reps} onChange={ev=>edit(i,j,'reps',ev.target.value)} aria-label={'Repeticiones serie '+(j+1)}/>
        <button className={'chk'+(s.ok?' on':'')} onClick={()=>mutate(st=>{const x=st.active!.done[i][j];x.ok=!x.ok})} aria-label="Serie hecha">✓</button>
        <button className="x del" onClick={()=>delSet(i,j)} aria-label={'Eliminar serie '+(j+1)}>×</button></div>)}
      <button className="btn ghost full sm" style={{marginTop:10}} onClick={()=>addSet(i)}><Icon k="plus" style={{width:18}}/> Añadir serie</button></div>)}
    <button className="btn full" style={{marginTop:18}} onClick={finishWorkout}>Terminar entreno</button>
    <button className="btn ghost full" style={{marginTop:10}} onClick={()=>{mutate(s=>{s.active=null});closeSheet()}}>Descartar</button>
  </>;
}

function MuscleSheet({k}:{k:string}){
  const S=useData(),st=stats(S.workouts),o=st.M[k],a=thr(o.L),b=thr(o.L+1),d=daysAgo(o.last);
  const ex:[string,boolean,string][]=[];
  ROUTINES.forEach(r=>r.ex.forEach(e=>{const[p,q]=musFor(e[0]);if((p.includes(k)||q.includes(k))&&!ex.some(x=>x[0]===e[0]))ex.push([e[0],p.includes(k),r.name])}));
  const col=LC[Math.max(o.L,5)];
  return <>
    <SheetHead title={MUS[k]} onClose={closeSheet}/>
    <div className="card" style={{marginTop:14}}><div className="row sp"><div className="big" style={{color:col}}>Nivel {o.L}</div><span className="mute">{o.L>=10?'¡Nivel máximo!':`${Math.round(o.xp-a)} / ${b-a} xp`}</span></div>
      <div className="bar" style={{marginTop:10}}><i style={{width:(o.L>=10?100:Math.round((o.xp-a)/(b-a)*100))+'%',background:col}}/></div>
      <p className="mute" style={{margin:'10px 0 0'}}>{d===null?'Aún no lo has entrenado.':d===0?'Entrenado hoy.':`Último entreno: hace ${d} ${d===1?'día':'días'}.`}</p></div>
    <h2>Ejercicios que lo suben</h2><div className="list">{ex.length?ex.sort((x,y)=>+y[1]- +x[1]).map(e=><div className="item" key={e[0]}><div className="g"><b>{e[0]}</b><span className="mute">{e[2]} · {e[1]?'principal (+10 por serie)':'ayuda (+4 por serie)'}</span></div></div>):<p className="mute">Ninguna de tus rutinas lo trabaja todavía. Lo sube el cardio.</p>}</div>
  </>;
}

const kgTxt=(kg:number)=>kg?nf(kg,Number.isInteger(kg)?0:1)+' kg':'Sin peso';
function DetailSheet({i}:{i:number}){
  const S=useData(),w=S.workouts[i];
  if(!w)return null;
  const ex=wEx(w);
  return <>
    <SheetHead title={w.title||wName(w)} onClose={closeSheet}/>
    <div className="mute" style={{marginTop:4}}>{new Date(w.date+'T12:00').toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</div>
    <div className="grid2" style={{marginTop:14}}><div className="card" style={{textAlign:'center'}}><div className="big">{w.min}</div><div className="mute">Minutos</div></div><div className="card" style={{textAlign:'center'}}><div className="big">{wKcal(w)}</div><div className="mute">kcal (estimado)</div></div></div>
    {w.sport?<div className="card" style={{marginTop:12}}><div className="mute">Resumen</div><b>{wDetail(w)}</b></div>
    :w.det?<><h2>Series hechas</h2>{w.det.map(([n,sets])=><div className="card" style={{marginTop:12}} key={n}><h3>{n}</h3>
        {sets.map(([kg,reps],j)=><div className="row sp" style={{marginTop:8}} key={j}><span className="mute">Serie {j+1}</span><b>{kgTxt(kg)} × {reps} reps</b></div>)}</div>)}</>
    :<><h2>Ejercicios</h2><div className="list">{ex.map(([n,s])=><div className="item" key={n}><div className="g"><b>{n}</b><span className="mute">{s} series</span></div></div>)}</div>
      <p className="note">Este entreno se guardó antes de que la app apuntara los kilos y repeticiones. Los próximos sí los tendrán.</p></>}
  </>;
}

function LevelSheet({ups}:{ups:[string,number][]}){
  return <>
    <div style={{textAlign:'center'}}><div className="big" style={{fontSize:52,color:'var(--lime)',marginTop:8}}>¡Subes de nivel!</div><p className="mute">Tu trabajo se nota</p></div>
    <div className="list">{ups.map(([n,L])=><div className="item" key={n}><div className="thumb" style={{background:LC[L],color:L>=6?'#111':'#fff'}}>{L}</div><div className="g"><b>{n}</b><span className="mute">Ahora nivel {L}</span></div></div>)}</div>
    <button className="btn full" style={{marginTop:16}} onClick={()=>go('cuerpo')}>Ver mi cuerpo</button>
  </>;
}

function PesoSheet(){
  const S=useData(),[v,setV]=useState(String((S.weights.at(-1)||{kg:75}).kg));
  const save=()=>{const kg=parseFloat(v);if(!(kg>20&&kg<400)){toast('Peso no válido');return}
    mutate(s=>{s.weights=s.weights.filter(x=>x.date!==today());s.weights.push({date:today(),kg})});setPtab('peso');go('progreso');toast('Peso guardado')};
  return <>
    <SheetHead title="Registrar peso" onClose={closeSheet}/>
    <label htmlFor="wkg">Peso de hoy (kg)</label><input id="wkg" type="number" inputMode="decimal" step="0.1" value={v} onChange={e=>setV(e.target.value)}/>
    <button className="btn full" style={{marginTop:16}} onClick={save}>Guardar</button>
  </>;
}

function ResetSheet(){
  return <>
    <h1>¿Empezar de cero?</h1><p className="mute">Se borrarán entrenos, comidas y pesos guardados en este dispositivo. Tus objetivos se mantienen.</p>
    <button className="btn full" onClick={()=>{const S=getState();replaceState({name:S.name,goals:S.goals,photos:S.photos||[],log:{},workouts:[],weights:[],active:null,sample:false});go('inicio');toast('Datos borrados')}}>Sí, borrar datos</button>
    <button className="btn ghost full" style={{marginTop:10}} onClick={closeSheet}>Cancelar</button>
  </>;
}

function ImportSheet({data}:{data:State}){
  const days=Object.keys(data.log).length;
  return <>
    <h1>¿Importar esta copia?</h1>
    <p className="mute">La copia es de <b style={{color:'var(--ink)'}}>{data.name}</b> y tiene {data.workouts.length} entrenos, {data.weights.length} pesos, {days} {days===1?'día':'días'} de comidas y {(data.photos||[]).length} fotos.</p>
    <p className="mute">Sustituirá todo lo que hay ahora en este dispositivo.</p>
    <button className="btn full" onClick={()=>{if(!replaceState(data)){toast('No cabe: la copia tiene demasiadas fotos');return}go('inicio');toast('Copia importada')}}>Sí, importar</button>
    <button className="btn ghost full" style={{marginTop:10}} onClick={closeSheet}>Cancelar</button>
  </>;
}

export default function SheetBody({sheet}:{sheet:Sheet}){
  switch(sheet.k){
    case 'food':return <FoodSheet meal={sheet.meal}/>;
    case 'sport':return <SportSheet key={sheet.n} p={sheet.p}/>;
    case 'workout':return <WorkoutSheet/>;
    case 'muscle':return <MuscleSheet k={sheet.m}/>;
    case 'lvl':return <LevelSheet ups={sheet.ups}/>;
    case 'detail':return <DetailSheet i={sheet.i}/>;
    case 'peso':return <PesoSheet/>;
    case 'reset':return <ResetSheet/>;
    case 'import':return <ImportSheet data={sheet.data}/>;
  }
}
