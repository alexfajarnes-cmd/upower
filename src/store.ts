// Datos de la app. Se guardan en este dispositivo (localStorage, clave «fitapp», el mismo formato que el prototipo).
import {useSyncExternalStore} from 'react';
import {ago,today} from './logic';
import type {State,Item} from './types';

const KEY='fitapp';

export function seed():State{
  const f=(n:string,g:number):Item=>({n,g});
  return {name:'Alex',goals:{kcal:2400,p:160,c:260,f:75,weekly:5,water:8},
  log:{[today()]:{meals:{desayuno:[f('Avena',70),f('Leche semidesnatada',250),f('Plátano',120)],comida:[f('Pechuga de pollo',180),f('Arroz blanco cocido',220),f('Ensalada mixta',150),f('Aceite de oliva',10)],merienda:[f('Yogur griego natural',125),f('Almendras',25)],cena:[]},water:5}},
  workouts:[{date:ago(1),r:'tiron',min:52,sets:22},{date:ago(2),sport:'correr',min:32,dist:6.1,kcal:418,hr:152,elev:45},{date:ago(3),r:'empuje',min:48,sets:20},{date:ago(4),sport:'natacion',min:40,dist:1800,kcal:373},{date:ago(5),r:'pierna',min:61,sets:22},{date:ago(6),sport:'bici',min:75,dist:28.4,kcal:750,elev:310},{date:ago(8),r:'empuje',min:50,sets:20}],
  weights:([[42,81.6],[35,81.2],[28,80.9],[21,80.3],[14,80.1],[7,79.6],[0,79.4]] as const).map(([a,k])=>({date:ago(a),kg:k})),
  active:null,sample:true};
}

/** Comprueba que un texto es una copia válida de Upower y la deja lista para usar */
export function parseBackup(txt:string):State{
  let d:any;try{d=JSON.parse(txt)}catch{throw new Error('El archivo no es una copia de Upower')}
  if(d&&d.app==='upower'&&d.data)d=d.data;
  if(!d||typeof d!=='object'||!d.goals||typeof d.goals!=='object')throw new Error('El archivo no es una copia de Upower');
  const num=(v:unknown,def:number)=>Number.isFinite(+(v as number))&&+(v as number)>0?+(v as number):def;
  return {name:typeof d.name==='string'&&d.name.trim()?d.name:'Atleta',
    goals:{kcal:num(d.goals.kcal,2000),p:num(d.goals.p,0),c:num(d.goals.c,0),f:num(d.goals.f,0),weekly:num(d.goals.weekly,3),water:num(d.goals.water,8)},
    log:d.log&&typeof d.log==='object'?d.log:{},
    workouts:Array.isArray(d.workouts)?d.workouts.filter((w:any)=>w&&typeof w.date==='string'&&Number.isFinite(w.min)):[],
    weights:Array.isArray(d.weights)?d.weights.filter((w:any)=>w&&typeof w.date==='string'&&Number.isFinite(w.kg)):[],
    photos:Array.isArray(d.photos)?d.photos.filter((p:any)=>p&&typeof p.src==='string'&&p.src.startsWith('data:image/')):[],
    active:null,sample:!!d.sample};
}

function load():State{
  try{const raw=localStorage.getItem(KEY);if(raw){const s=JSON.parse(raw);if(s&&s.goals)return s}}catch{}
  return seed();
}
let S=load();
const subs=new Set<()=>void>();
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch{return false}};

export const getState=()=>S;
/** Cambia los datos, los guarda y repinta la app. Devuelve false si no se han podido guardar (p. ej. sin espacio). */
export function mutate(fn:(s:State)=>void){fn(S);S={...S};const ok=persist();subs.forEach(f=>f());return ok}
export function replaceState(s:State){S=s;const ok=persist();subs.forEach(f=>f());return ok}
export const useData=()=>useSyncExternalStore(cb=>{subs.add(cb);return()=>subs.delete(cb)},getState);
