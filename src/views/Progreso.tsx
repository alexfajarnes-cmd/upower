import {useEffect,useRef,useState} from 'react';
import {DAYS} from '../data';
import {Icon,Ring} from '../common';
import {useData} from '../store';
import {monday,weekW,dkey,wKcal,wName,wIcon,SP,distTxt,sortedWeights} from '../logic';
import type {Sport,Weight} from '../types';
import {useUI,setPtab,openSheet} from '../ui';

function WeightChart({ws}:{ws:Weight[]}){
  const ref=useRef<SVGSVGElement>(null),[[W,H],setSize]=useState([0,0]);
  useEffect(()=>{const s=ref.current!;const m=()=>setSize([s.clientWidth,s.clientHeight]);const ro=new ResizeObserver(m);ro.observe(s);m();return()=>ro.disconnect()},[]);
  let body=null;
  if(W&&ws.length<2)body=<text x={W/2} y={H/2} fill="#9aa19c" textAnchor="middle">Registra al menos dos pesos</text>;
  else if(W){
    const v=ws.map(x=>x.kg),lo=Math.min(...v)-.5,hi=Math.max(...v)+.5,px=(i:number)=>14+i*(W-28)/(ws.length-1),py=(k:number)=>10+(hi-k)/(hi-lo)*(H-34);
    const pts=ws.map((x,i)=>px(i)+','+py(x.kg)).join(' ');
    body=<><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b6f23a" stopOpacity=".35"/><stop offset="1" stopColor="#b6f23a" stopOpacity="0"/></linearGradient></defs>
      <polygon points={`${px(0)},${H-24} ${pts} ${px(ws.length-1)},${H-24}`} fill="url(#wg)"/><polyline points={pts} fill="none" stroke="#b6f23a" strokeWidth="3" strokeLinejoin="round"/>
      {ws.map((x,i)=><circle key={i} cx={px(i)} cy={py(x.kg)} r="4" fill="#0b0c0d" stroke="#b6f23a" strokeWidth="2"/>)}
      {W>320&&ws.map((x,i)=>i%Math.ceil(ws.length/5)===0||i===ws.length-1?<text key={i} x={px(i)} y={H-6} fill="#9aa19c" fontSize="11" textAnchor="middle">{new Date(x.date+'T12:00').toLocaleDateString('es',{day:'numeric',month:'short'})}</text>:null)}</>;
  }
  return <div className="fig" style={{marginTop:10}}><svg ref={ref}>{body}</svg></div>;
}

export default function Progreso(){
  const S=useData(),{ptab}=useUI(),m=monday(),w=weekW(S),g=S.goals;
  const counts=DAYS.map((_,i)=>{const d=new Date(m);d.setDate(d.getDate()+i);return S.workouts.filter(x=>x.date===dkey(d))});
  const kcalW=w.reduce((a,x)=>a+wKcal(x),0),min=w.reduce((a,x)=>a+x.min,0);
  const by:Record<string,{n:string;i:string;c:number;min:number;d:number;sp:Sport|null}>={};
  w.forEach(x=>{const k=x.sport||'fuerza';const o=by[k]||(by[k]={n:x.sport?SP(x.sport).n:'Fuerza',i:wIcon(x),c:0,min:0,d:0,sp:x.sport?SP(x.sport):null});o.c++;o.min+=x.min;o.d+=x.dist||0});
  const ws=sortedWeights(S),first=ws[0],last=ws[ws.length-1],bys=Object.values(by);
  return <>
    <h1>Progreso</h1>
    <div className="tabs"><button className={ptab==='resumen'?'on':''} onClick={()=>setPtab('resumen')}>Esta semana</button><button className={ptab==='peso'?'on':''} onClick={()=>setPtab('peso')}>Peso corporal</button></div>
    {ptab==='resumen'?<>
      <div className="card"><div className="row sp"><div><div className="mute">Frecuencia</div><div className="big">{w.length} <span className="mute" style={{font:'14px Barlow'}}>entrenos de {g.weekly}</span></div></div></div>
        <div className="freq">{counts.map((c,i)=><div key={i}><span className={c.length?'':'z'} style={{height:(c.length?Math.min(100,Math.max(30,c.reduce((a,x)=>a+x.min,0)/80*100)):8)+'%'}} title={c.map(wName).join(', ')}/><small>{DAYS[i]}</small></div>)}</div></div>
      <div className="grid2" style={{marginTop:12}}><div className="card"><div className="mute">Calorías quemadas</div><div className="big">{kcalW.toLocaleString('es')}</div><div className="mute">kcal (estimado)</div></div><div className="card"><div className="mute">Tiempo activo</div><div className="big">{Math.floor(min/60)}h {min%60}m</div><div className="mute">esta semana</div></div></div>
      <h2>Por deporte</h2><div className="list">{bys.length?bys.map(o=><div className="item" key={o.n}><div className="thumb"><Icon k={o.i}/></div><div className="g"><b>{o.n}</b><span className="mute">{o.c} {o.c>1?'sesiones':'sesión'} · {Math.floor(o.min/60)?Math.floor(o.min/60)+' h ':''}{o.min%60} min</span></div><b>{o.sp?distTxt(o.sp,o.d):''}</b></div>):<p className="mute">Nada registrado esta semana.</p>}</div>
      <div className="card" style={{marginTop:12}}><div className="row sp"><div><div className="mute">Objetivo semanal</div><h3>{w.length>=g.weekly?'¡Cumplido!':`Te faltan ${g.weekly-w.length}`}</h3></div><Ring pct={w.length/g.weekly} size={70} color="var(--yel)"><b>{Math.round(w.length/g.weekly*100)}%</b></Ring></div></div>
    </>:<>
      <div className="card"><div className="row sp"><div><div className="mute">Peso actual</div><div className="big">{last?last.kg.toFixed(1):'–'} kg</div></div>{first&&last&&<div style={{textAlign:'right'}}><div className="mute">Desde el inicio</div><b style={{color:last.kg<=first.kg?'var(--lime)':'var(--org)'}}>{(last.kg-first.kg>0?'+':'')+(last.kg-first.kg).toFixed(1)} kg</b></div>}</div>
        <WeightChart ws={ws}/></div>
      <button className="btn full" style={{marginTop:12}} onClick={()=>openSheet({k:'peso'})}><Icon k="plus" style={{width:18}}/> Registrar peso</button>
      <h2>Registros</h2><div className="list">{ws.slice().reverse().map(x=><div className="item" key={x.date}><div className="g"><b>{x.kg.toFixed(1)} kg</b><span className="mute">{new Date(x.date+'T12:00').toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'})}</span></div></div>)}</div>
    </>}
  </>;
}
