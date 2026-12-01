// Cálculos de la app. Son los mismos que los del prototipo, solo que reciben los datos (s) como parámetro.
import {ROUTINES,FOODS,SPORTS,MUS,EXM,KW,CARDIO,RANKS} from './data';
import type {State,Sport,Workout,Item,DayLog,Food} from './types';

export const SP=(id?:string):Sport=>SPORTS.find(s=>s.id===id)||SPORTS.at(-1)!;
export const R=(id?:string)=>ROUTINES.find(r=>r.id===id);
export const sortedWeights=(s:State)=>s.weights.slice().sort((a,b)=>a.date<b.date?-1:1);
export const curKg=(s:State)=>(sortedWeights(s).at(-1)||{kg:75}).kg;
export const fmtMin=(m:number)=>{const s=Math.round(m*60);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
export const nf=(v:number,d=1)=>v.toFixed(d).replace('.',',');
export const distTxt=(sp:Sport,d?:number)=>!d||!sp.u?'':sp.u==='m'?Math.round(d).toLocaleString('es')+' m':nf(d,2)+' km';
export const paceTxt=(sp:Sport,d?:number,min?:number)=>{if(!d||!min||!sp.u)return'';if(sp.pace==='km')return fmtMin(min/d)+' /km';if(sp.pace==='100m')return fmtMin(min/(d/100))+' /100 m';return nf(d/(min/60))+' km/h'};
export const estKcal=(s:State,sp:Sport,min:number)=>Math.round(sp.met*curKg(s)*min/60);
export const wName=(w:Workout)=>w.sport?SP(w.sport).n:R(w.r)?.name??'Entreno';
export const wKcal=(w:Workout)=>w.kcal??Math.round(w.min*8);
export const wIcon=(w:Workout)=>w.sport?SP(w.sport).i:'dumb';
export const wDetail=(w:Workout)=>{if(!w.sport)return `${w.min} min · ${w.sets} series`;const sp=SP(w.sport);return [distTxt(sp,w.dist),w.min+' min',paceTxt(sp,w.dist,w.min),w.elev?'+'+w.elev+' m':'',w.hr?w.hr+' ppm':''].filter(Boolean).join(' · ')};

export const dkey=(d:Date|number|string)=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
export const today=()=>dkey(new Date());
export const ago=(n:number)=>{const d=new Date();d.setDate(d.getDate()-n);return dkey(d)};
export const monday=()=>{const d=new Date();const w=(d.getDay()+6)%7;d.setDate(d.getDate()-w);d.setHours(0,0,0,0);return d};
export const daysAgo=(d:string|null)=>d?Math.round((+new Date(today()+'T12:00')- +new Date(d+'T12:00'))/864e5):null;

const emptyDay=():DayLog=>({meals:{desayuno:[],comida:[],merienda:[],cena:[]},water:0});
/** Lee el día sin modificar nada */
export const getDay=(s:State,k=today()):DayLog=>s.log[k]||emptyDay();
/** Devuelve el día creándolo si no existe (para usar al guardar cambios) */
export const ensureDay=(s:State,k=today()):DayLog=>s.log[k]||(s.log[k]=emptyDay());
export const food=(n:string):Food=>FOODS.find(f=>f[0]===n)||[n,0,0,0,0,100];
export const macro=(it:Item)=>{const f=food(it.n),k=it.g/100;return{kcal:f[1]*k,p:f[2]*k,c:f[3]*k,f:f[4]*k}};
export const sum=(items:Item[])=>items.reduce((a,it)=>{const m=macro(it);a.kcal+=m.kcal;a.p+=m.p;a.c+=m.c;a.f+=m.f;return a},{kcal:0,p:0,c:0,f:0});
export const dayTot=(s:State)=>sum(Object.values(getDay(s).meals).flat());
export const weekW=(s:State)=>{const m=monday();return s.workouts.filter(w=>new Date(w.date+'T12:00')>=m)};
export const nextRoutine=(s:State)=>{const last=s.workouts.filter(w=>w.r).slice().sort((a,b)=>b.date<a.date?-1:1)[0];const order=['empuje','tiron','pierna','core'];if(!last)return R('empuje')!;return R(order[(order.indexOf(last.r!)+1)%order.length])!};

// ── Gamificación ──
export const musFor=(n:string):[string[],string[]]=>{if(EXM[n])return EXM[n];const l=n.toLowerCase();const k=KW.find(([r])=>r.test(l));return k?[[k[1]],[]]:[[],[]]};
export const thr=(L:number)=>Math.round(60*L**1.8);
export const lvl=(xp:number)=>{let L=0;while(L<10&&xp>=thr(L+1))L++;return L};
export interface MStat{xp:number;last:string|null;L:number}
export const wEx=(w:Workout):[string,number][]=>{if(w.ex)return w.ex;const r=R(w.r);return r?r.ex.map(e=>[e[0],e[1]]):[]};
export function stats(list:Workout[]){
  const M:Record<string,MStat>={};for(const k in MUS)M[k]={xp:0,last:null,L:0};const res:MStat={xp:0,last:null,L:0};
  const add=(k:string,x:number,d:string)=>{const o=M[k];if(!o)return;o.xp+=x;if(!o.last||d>o.last)o.last=d};
  for(const w of list){
    if(w.sport){const c=CARDIO[w.sport]||CARDIO.otro;for(const k in c)add(k,c[k]*w.min,w.date);res.xp+=w.min*1.2*SP(w.sport).met/7;if(!res.last||w.date>res.last)res.last=w.date}
    else for(const[n,s]of wEx(w)){const[p,q]=musFor(n);p.forEach(k=>add(k,10*s,w.date));q.forEach(k=>add(k,4*s,w.date))}
  }
  for(const k in M)M[k].L=lvl(M[k].xp);res.L=lvl(res.xp);
  const avg=Object.values(M).reduce((a,o)=>a+o.L,0)/Object.keys(M).length;
  return{M,res,avg,rank:RANKS.filter(r=>avg>=r[0]).at(-1)![1],total:Math.round(Object.values(M).reduce((a,o)=>a+o.xp,0)+res.xp)};
}
export type Stats=ReturnType<typeof stats>;
export const barPct=(o:MStat)=>{const a=thr(o.L),b=thr(o.L+1);return o.L>=10?100:Math.round((o.xp-a)/(b-a)*100)};
/** Músculos (y Resistencia) que han subido de nivel entre dos momentos */
export function levelUps(before:Stats,after:Stats){const ups:[string,number][]=[];for(const k in MUS)if(after.M[k].L>before.M[k].L)ups.push([MUS[k],after.M[k].L]);if(after.res.L>before.res.L)ups.push(['Resistencia',after.res.L]);return ups}
