import {ROUTINES,MUS,LC,BASE,FRONT,BACK} from '../data';
import {useData} from '../store';
import {stats,musFor,thr,daysAgo,nf,barPct} from '../logic';
import type {Stats} from '../logic';
import {openSheet} from '../ui';

function Body({parts,st,lab}:{parts:[string,string][];st:Stats;lab:string}){
  const P=({k,d}:{k:string;d:string})=>{const L=st.M[k].L;return <path className="mu" d={d} fill={LC[L]} filter={L===10?'url(#glow)':undefined} onClick={()=>openSheet({k:'muscle',m:k})}><title>{MUS[k]} · nivel {L}</title></path>};
  return <svg viewBox="30 8 140 366" role="img" aria-label={'Cuerpo '+lab}>
    <g dangerouslySetInnerHTML={{__html:BASE}}/>
    {parts.map(([k,d],i)=><g key={i}><P k={k} d={d}/><g transform="translate(200 0) scale(-1 1)"><P k={k} d={d}/></g></g>)}
  </svg>;
}

export default function Cuerpo(){
  const S=useData(),st=stats(S.workouts),ks=Object.keys(MUS),sorted=ks.slice().sort((a,b)=>st.M[a].xp-st.M[b].xp),weak=sorted[0];
  const forgot=ks.filter(k=>st.M[k].last&&daysAgo(st.M[k].last)!>=8).sort((a,b)=>daysAgo(st.M[b].last)!-daysAgo(st.M[a].last)!)[0];
  const sug=(k:string)=>{const s:string[]=[];ROUTINES.forEach(r=>r.ex.forEach(e=>{if(musFor(e[0])[0].includes(k)&&!s.includes(e[0]))s.push(e[0])}));return s};
  const open=(m:string)=>()=>openSheet({k:'muscle',m});
  return <>
    <h1>Tu cuerpo</h1><div className="mute">Cada serie suma puntos al músculo que trabaja. Toca un músculo para verlo.</div>
    <div className="card hero" style={{marginTop:16}}><div className="row sp"><div><div className="mute">Nivel global</div><div className="big" style={{fontSize:40}}>{nf(st.avg)}</div></div><div style={{textAlign:'right'}}><div className="mute">Rango</div><h3 style={{fontSize:28,color:'var(--lime)'}}>{st.rank}</h3></div></div>
      <div className="mute" style={{marginTop:6}}>{st.total.toLocaleString('es')} puntos de experiencia en total</div></div>
    <div className="bodies"><div><span className="mute">Frente</span><Body parts={FRONT} st={st} lab="de frente"/></div><div><span className="mute">Espalda</span><Body parts={BACK} st={st} lab="de espalda"/></div></div>
    <div className="legend"><span className="mute">Nv 0</span><div>{LC.map(c=><i key={c} style={{background:c}}/>)}</div><span className="mute">Nv 10</span></div>
    <div className="grid2" style={{marginTop:14}}>
      <button className="card mcard" onClick={open(weak)}><div className="mute">Punto débil</div><h3>{MUS[weak]}</h3><div className="mute">Nivel {st.M[weak].L}{sug(weak)[0]?' · prueba '+sug(weak)[0].replace(/\s*\(.*\)/,'').toLowerCase():''}</div></button>
      {forgot?<button className="card mcard" onClick={open(forgot)}><div className="mute">Te echa de menos</div><h3>{MUS[forgot]}</h3><div className="mute">Hace {daysAgo(st.M[forgot].last)} días sin entrenar</div></button>
      :<div className="card"><div className="mute">Resistencia</div><h3>Nivel {st.res.L}</h3><div className="mute">Sube con el cardio</div></div>}</div>
    <div className="card" style={{marginTop:12}}><div className="row sp"><b>❤ Resistencia</b><span className="mute">Nivel {st.res.L}</span></div><div className="bar" style={{marginTop:8}}><i style={{width:barPct(st.res)+'%',background:'var(--red)'}}/></div></div>
    <h2>Todos los músculos</h2><div className="list">{ks.slice().sort((a,b)=>st.M[b].xp-st.M[a].xp).map(k=>{const o=st.M[k];return <button className="item mrow" key={k} onClick={open(k)}><div className="thumb" style={{background:LC[o.L],color:o.L>=6?'#111':'#fff'}}>{o.L}</div><div className="g"><b>{MUS[k]}</b><div className="bar" style={{marginTop:6}}><i style={{width:barPct(o)+'%',background:LC[Math.max(o.L,5)]}}/></div></div><span className="mute">{o.L>=10?'MÁX':Math.round(thr(o.L+1)-o.xp)+' xp'}</span></button>})}</div>
    <p className="note">Puntos: 10 por serie al músculo principal y 4 a los que ayudan. El cardio suma por minuto.</p>
  </>;
}
