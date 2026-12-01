import {useRef} from 'react';
import {I,PQ} from '../data';
import {SCENES} from '../scenes';
import {Icon,Ring,playStyle} from '../common';
import {useData,mutate} from '../store';
import {weekW,dayTot,nextRoutine,stats,nf,today} from '../logic';
import {go,openSheet,toast} from '../ui';
import {startWorkout,addWater} from '../actions';

const scenes=SCENES as [string,()=>string][];

async function addPhoto(f:File){
  try{
    const bmp=await createImageBitmap(f),k=Math.min(1,900/Math.max(bmp.width,bmp.height)),cv=document.createElement('canvas');
    cv.width=Math.round(bmp.width*k);cv.height=Math.round(bmp.height*k);cv.getContext('2d')!.drawImage(bmp,0,0,cv.width,cv.height);
    const src=cv.toDataURL('image/jpeg',.72);
    const ok=mutate(s=>{s.photos=s.photos||[];s.photos.unshift({src,q:PQ[s.photos.length%PQ.length]})});
    if(!ok){mutate(s=>{s.photos!.shift()});toast('No caben más fotos, quita alguna');return}
    toast('Foto añadida');
  }catch{toast('No se pudo abrir la imagen')}
}

function Carousel(){
  const S=useData(),carr=useRef<HTMLDivElement>(null),file=useRef<HTMLInputElement>(null);
  const doy=Math.floor((Date.now()- +new Date(new Date().getFullYear(),0,0))/864e5),n=scenes.length;
  const sc=Array.from({length:n},(_,i)=>scenes[(doy+i)%n]);
  const move=(d:number)=>{const c=carr.current!;c.scrollBy({left:d*c.clientWidth*.88,behavior:'smooth'})};
  return <>
    <div className="row sp"><h2>Motivación</h2><div className="row" style={{gap:8}}><button className="arr" onClick={()=>move(-1)} aria-label="Anterior">‹</button><button className="arr" onClick={()=>move(1)} aria-label="Siguiente">›</button></div></div>
    <div className="carr" ref={carr} tabIndex={0} aria-label="Imágenes de motivación" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}>
      {(S.photos||[]).map((p,i)=><div className="slide" key={'p'+i+p.src.length}><img src={p.src} alt="Tu foto"/><div className="q">{p.q}</div><button className="x" onClick={()=>{mutate(s=>{s.photos!.splice(i,1)});toast('Foto quitada')}} aria-label="Quitar foto">×</button></div>)}
      {sc.map(([q,f])=><div className="slide" key={q}><div style={{display:'contents'}} dangerouslySetInnerHTML={{__html:f()}}/><div className="q">{q}</div></div>)}
      <button className="slide add" onClick={()=>{file.current!.value='';file.current!.click()}}><Icon k="plus"/>Añade tus fotos</button>
    </div>
    <input type="file" ref={file} accept="image/*" hidden onChange={e=>{const f=e.target.files?.[0];if(f)addPhoto(f)}}/>
  </>;
}

export default function Inicio(){
  const S=useData(),w=weekW(S),t=dayTot(S),g=S.goals,nr=nextRoutine(S),hrs=w.reduce((a,x)=>a+x.min,0);
  const done=S.workouts.some(x=>x.date===today()),st=stats(S.workouts);
  return <>
    <div className="row sp"><div><div className="mute">Hola, {S.name}</div><h1>¿Listo para entrenar?</h1></div></div>
    <div className="card" style={{marginTop:18}}><div className="row" style={{gap:18}}>
      <Ring pct={w.length/g.weekly} size={118} color="var(--lime)"><span className="big">{Math.round(w.length/g.weekly*100)}%</span><span className="mute">{w.length}/{g.weekly} entrenos</span></Ring>
      <div style={{flex:1}} className="list">
        <div className="stat"><div className="ic" style={{color:'var(--org)'}}><Icon k="fire"/></div><div><div className="mute">Calorías hoy</div><b>{Math.round(t.kcal).toLocaleString('es')} / {g.kcal.toLocaleString('es')}</b></div></div>
        <div className="stat"><div className="ic" style={{color:'var(--lime)'}}><Icon k="clock"/></div><div><div className="mute">Tiempo esta semana</div><b>{Math.floor(hrs/60)} h {hrs%60} min</b></div></div>
      </div></div></div>
    <button className="card mcard row" onClick={()=>go('cuerpo')} style={{marginTop:12,width:'100%'}}><div className="ic" style={{color:'var(--lime)',width:40,height:40,borderRadius:12,background:'var(--card2)',display:'grid',placeItems:'center',flex:'none'}}><Icon k="body"/></div><div style={{flex:1,textAlign:'left'}}><div className="mute">Tu cuerpo</div><b>Nivel {nf(st.avg)} · {st.rank}</b></div><span className="mute">›</span></button>
    <h2>{done?'Hoy ya has entrenado, ¿otra ronda?':'Entreno de hoy'}</h2>
    <div className="card hero"><svg className="deco" viewBox="0 0 24 24" fill="none" stroke="#b6f23a" strokeWidth="2" dangerouslySetInnerHTML={{__html:I.dumb}}/>
      <h3 style={{fontSize:26}}>{nr.name}</h3><div className="mute">{nr.mus}</div>
      <div style={{margin:'12px 0'}}><span className="tag"><Icon k="dumb" style={{width:16}}/> {nr.ex.length} ejercicios</span><span className="tag"><Icon k="clock" style={{width:16}}/> {nr.min} min</span></div>
      <button className="btn" onClick={()=>startWorkout(nr.id)}><Icon k="play" style={playStyle}/> Empezar entreno</button></div>
    <Carousel/>
    <h2>Accesos rápidos</h2>
    <div className="qa"><button onClick={()=>go('entrenos')}><Icon k="dumb"/>Rutinas</button><button onClick={()=>go('comida')}><Icon k="food"/>Comida</button><button onClick={addWater}><Icon k="drop"/>+ Agua</button><button onClick={()=>openSheet({k:'peso'})}><Icon k="scale"/>Peso</button></div>
    {S.sample&&<p className="note">Datos de ejemplo. Puedes borrarlos en Perfil.</p>}
  </>;
}
