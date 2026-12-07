// Estado de la interfaz: pestaña actual, hoja inferior abierta y avisos (toast)
import {useSyncExternalStore} from 'react';
import {TABS} from './data';
import type {Pend,State} from './types';

export type Sheet=
  |{k:'food';meal:string}|{k:'sport';p:Pend;n:number}|{k:'workout'}|{k:'muscle';m:string}
  |{k:'lvl';ups:[string,number][]}|{k:'detail';i:number}|{k:'peso'}|{k:'reset'}|{k:'import';data:State};
interface UI{tab:string;sub:string|null;ptab:'resumen'|'peso';sheet:Sheet|null;toast:string;toastOn:boolean;nav:number}

let U:UI={tab:'inicio',sub:null,ptab:'resumen',sheet:null,toast:'',toastOn:false,nav:0};
const subs=new Set<()=>void>();
const set=(p:Partial<UI>)=>{U={...U,...p};subs.forEach(f=>f())};
export const useUI=()=>useSyncExternalStore(cb=>{subs.add(cb);return()=>subs.delete(cb)},()=>U);

export function go(t:string){
  if(location.hash!=='#'+t)history.replaceState(null,'','#'+t);
  set({tab:t,sub:null,sheet:null,nav:U.nav+1});
}
export const setSub=(sub:string|null)=>set({sub});
export const setPtab=(ptab:UI['ptab'])=>set({ptab});
let sheetN=0;
export const openSheet=(sheet:Sheet)=>set({sheet});
export const openSport=(p:Pend)=>set({sheet:{k:'sport',p,n:++sheetN}});
export const closeSheet=()=>set({sheet:null});
let tt=0;
export function toast(t:string){set({toast:t,toastOn:true});clearTimeout(tt);tt=window.setTimeout(()=>set({toastOn:false}),1600)}

const fromHash=()=>{const h=location.hash.slice(1);go(TABS.some(t=>t[0]===h)||h==='perfil'?h:'inicio')};
export function initRouting(){window.addEventListener('hashchange',fromHash);fromHash()}
