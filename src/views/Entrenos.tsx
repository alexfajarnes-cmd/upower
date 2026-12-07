import {useRef} from 'react';
import {ROUTINES,SPORTS} from '../data';
import {Icon,playStyle} from '../common';
import {useData,mutate} from '../store';
import {R,wName,wKcal,wIcon,wDetail} from '../logic';
import {useUI,setSub,openSheet,openSport,toast} from '../ui';
import {startWorkout} from '../actions';
import {parseGpx} from '../gpx';

const three={gridTemplateColumns:'repeat(3,minmax(0,1fr))'};

export default function Entrenos(){
  const S=useData(),{sub}=useUI(),gpx=useRef<HTMLInputElement>(null);
  const r=R(sub||undefined);
  if(r)return <>
    <div className="row"><button className="x" onClick={()=>setSub(null)} aria-label="Volver"><Icon k="back"/></button><h1>{r.name}</h1></div>
    <div className="mute" style={{margin:'4px 0 14px'}}>{r.mus}</div>
    <div className="grid2" style={three}><div className="card" style={{textAlign:'center'}}><div className="big">{r.ex.length}</div><div className="mute">Ejercicios</div></div><div className="card" style={{textAlign:'center'}}><div className="big">{r.min}</div><div className="mute">Minutos</div></div><div className="card" style={{textAlign:'center'}}><div className="big">{r.ex.reduce((a,e)=>a+e[1],0)}</div><div className="mute">Series</div></div></div>
    <button className="btn full" style={{margin:'16px 0'}} onClick={()=>startWorkout(r.id)}><Icon k="play" style={playStyle}/> Empezar entreno</button>
    <h2>Ejercicios</h2><div className="list">{r.ex.map((e,i)=><div className="item" key={e[0]}><div className="thumb">{i+1}</div><div className="g"><b>{e[0]}</b><span className="mute">{e[1]} series × {e[2]} reps{e[3]?' · '+e[3]+' kg':''}</span></div></div>)}</div>
  </>;
  const hist=S.workouts.slice().sort((a,b)=>a.date<b.date?1:-1).slice(0,10);
  const act=S.active&&R(S.active.r);
  return <>
    <h1>Entrenos</h1><div className="mute">Elige una rutina o retoma la de hoy</div>
    {act&&<div className="card hero" style={{marginTop:16}}><h3>Entreno en curso: {act.name}</h3><button className="btn" style={{marginTop:10}} onClick={()=>openSheet({k:'workout'})}>Continuar</button></div>}
    <h2>Cardio y otros deportes</h2>
    <div className="qa">{SPORTS.map(s=><button key={s.id} onClick={()=>openSport({sport:s.id})}><Icon k={s.i}/>{s.n}</button>)}</div>
    <button className="btn ghost full sm" style={{marginTop:10}} onClick={()=>{gpx.current!.value='';gpx.current!.click()}}><Icon k="upl" style={{width:18}}/> Importar actividad (.gpx de Strava o Garmin)</button>
    <input type="file" ref={gpx} accept=".gpx,application/gpx+xml" hidden onChange={async e=>{const f=e.target.files?.[0];if(!f)return;try{openSport(parseGpx(await f.text()))}catch(err){toast((err as Error).message||'No se pudo leer el archivo')}}}/>
    <h2>Rutinas de fuerza</h2><div className="list">{ROUTINES.map(r=><button className="item" key={r.id} style={{width:'100%',textAlign:'left',color:'inherit',font:'inherit',cursor:'pointer'}} onClick={()=>setSub(r.id)}><div className="thumb"><Icon k="dumb"/></div><div className="g"><b>{r.name}</b><span className="mute">{r.mus} · {r.min} min</span></div><span className="mute">›</span></button>)}</div>
    <h2>Historial</h2><div className="list">{hist.length?hist.map(w=>{const idx=S.workouts.indexOf(w);return <div className="item" key={idx} role="button" tabIndex={0} style={{cursor:'pointer'}} onClick={()=>openSheet({k:'detail',i:idx})} onKeyDown={e=>{if(e.key==='Enter'&&e.target===e.currentTarget)openSheet({k:'detail',i:idx})}}><div className="thumb"><Icon k={wIcon(w)}/></div><div className="g"><b>{w.title||wName(w)}</b><span className="mute">{new Date(w.date+'T12:00').toLocaleDateString('es',{weekday:'long',day:'numeric',month:'short'})}</span><span className="mute" style={{display:'block'}}>{wDetail(w)}</span></div><span className="mute">{wKcal(w)} kcal</span><button className="x" aria-label="Borrar actividad" onClick={e=>{e.stopPropagation();mutate(s=>{s.workouts.splice(idx,1)});toast('Actividad borrada')}}>×</button></div>}):<p className="mute">Aún no has registrado entrenos.</p>}</div>
  </>;
}
