import {MEALS} from '../data';
import {Icon,Ring} from '../common';
import {useData,mutate} from '../store';
import {getDay,ensureDay,dayTot,sum,macro} from '../logic';
import {openSheet} from '../ui';

const MB=({n,v,goal,col}:{n:string;v:number;goal:number;col:string})=><div><div className="row sp"><span>{n}</span><span className="mute">{Math.round(v)} / {goal} g</span></div><div className="bar"><i style={{width:Math.min(100,v/goal*100)+'%',background:col}}/></div></div>;

export default function Comida(){
  const S=useData(),L=getDay(S),t=dayTot(S),g=S.goals,left=g.kcal-t.kcal;
  return <>
    <h1>Alimentación</h1><div className="mute">{new Date().toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'})}</div>
    <div className="card" style={{marginTop:16}}><div className="row" style={{gap:18}}>
      <Ring pct={t.kcal/g.kcal} size={128} color={t.kcal>g.kcal?'var(--red)':'var(--yel)'}><span className="big">{Math.round(t.kcal).toLocaleString('es')}</span><span className="mute">de {g.kcal.toLocaleString('es')} kcal</span></Ring>
      <div style={{flex:1}} className="list"><MB n="Proteína" v={t.p} goal={g.p} col="var(--lime)"/><MB n="Carbohidratos" v={t.c} goal={g.c} col="var(--org)"/><MB n="Grasas" v={t.f} goal={g.f} col="var(--vio)"/></div></div>
      <p className="mute" style={{margin:'12px 0 0'}}>{left>=0?<>Te quedan <b style={{color:'var(--ink)'}}>{Math.round(left)} kcal</b> para hoy.</>:<>Te has pasado <b style={{color:'var(--red)'}}>{Math.round(-left)} kcal</b>.</>}</p></div>
    <div className="card" style={{marginTop:12}}><div className="row sp"><b>Agua</b><span className="mute">{L.water} / {g.water} vasos</span></div>
      <div className="water">{Array.from({length:g.water},(_,i)=><button key={i} aria-label={'Vaso '+(i+1)} className={i<L.water?'on':''} onClick={()=>mutate(s=>{const D=ensureDay(s),n=i+1;D.water=D.water===n?n-1:n})}/>)}</div></div>
    {MEALS.map(([k,n])=>{const it=L.meals[k]||[],s=sum(it);return <div key={k}><div className="row sp"><h2>{n}</h2><span className="mute">{Math.round(s.kcal)} kcal</span></div>
      <div className="list">{it.map((x,i)=>{const m=macro(x);return <div className="item" key={i+x.n}><div className="thumb" style={{background:'#2a2214',color:'var(--yel)'}}>{x.n[0]}</div><div className="g"><b>{x.n}</b><span className="mute">{x.g} g · P {Math.round(m.p)} · C {Math.round(m.c)} · G {Math.round(m.f)}</span></div><span>{Math.round(m.kcal)}</span><button className="x" aria-label="Quitar" onClick={()=>mutate(s=>{ensureDay(s).meals[k].splice(i,1)})}>×</button></div>})}
      <button className="btn ghost full sm" onClick={()=>openSheet({k:'food',meal:k})}><Icon k="plus" style={{width:18}}/> Añadir a {n.toLowerCase()}</button></div></div>})}
  </>;
}
