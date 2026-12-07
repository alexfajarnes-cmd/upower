// Acciones que cambian datos y se usan desde varias pantallas
import {getState,mutate} from './store';
import {R,stats,levelUps,today,ensureDay} from './logic';
import {go,openSheet,toast} from './ui';
import type {Stats} from './logic';

/** Tras guardar un entreno: enseña «¡Subes de nivel!» si toca. Devuelve true si la ha enseñado. */
export function showLevelUps(before:Stats){
  const ups=levelUps(before,stats(getState().workouts));
  if(!ups.length)return false;
  openSheet({k:'lvl',ups});return true;
}

export function startWorkout(id:string){
  const r=R(id);if(!r)return;
  const a=getState().active;
  if(!a||a.r!==id)mutate(s=>{s.active={r:id,t0:Date.now(),done:r.ex.map(e=>Array.from({length:e[1]},()=>({ok:false,kg:e[3],reps:parseInt(String(e[2]))||0})))}});
  openSheet({k:'workout'});
}

export function finishWorkout(){
  const S=getState(),a=S.active;if(!a)return;
  const r=R(a.r),sets=a.done.flat().filter(x=>x.ok).length;
  if(!sets){toast('Marca al menos una serie');return}
  const before=stats(S.workouts);
  mutate(s=>{s.workouts.push({date:today(),r:a.r,min:Math.max(1,Math.round((Date.now()-a.t0)/60000)),sets,ex:(r?r.ex:[]).map((e,i):[string,number]=>[e[0],a.done[i].filter(x=>x.ok).length]).filter(e=>e[1]),
    det:(r?r.ex:[]).map((e,i):[string,[number,number][]]=>[e[0],a.done[i].filter(x=>x.ok).map((x):[number,number]=>[x.kg,x.reps])]).filter(e=>e[1].length)});s.active=null});
  go('cuerpo');
  if(!showLevelUps(before))toast('¡Entreno guardado! Mira tu cuerpo');
}

export function addWater(){
  mutate(s=>{const L=ensureDay(s);L.water=Math.min(s.goals.water,L.water+1)});
  const s=getState();toast(`Agua: ${s.log[today()].water}/${s.goals.water} vasos`);
}
