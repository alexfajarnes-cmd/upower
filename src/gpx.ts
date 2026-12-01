// Lector de actividades .gpx exportadas de Strava o Garmin (igual que en el prototipo)
import {SP,dkey,today} from './logic';
import type {Pend} from './types';

export function parseGpx(txt:string):Pend{
  const x=new DOMParser().parseFromString(txt,'application/xml');
  if(x.getElementsByTagName('parsererror').length)throw new Error('El archivo no es un GPX válido');
  const pts=[...x.getElementsByTagName('trkpt')];
  if(pts.length<2)throw new Error('El GPX no tiene recorrido (las piscinas sin GPS no lo incluyen)');
  const rad=(v:number)=>v*Math.PI/180;let d=0,up=0,pe:number|null=null;
  const ll=pts.map(p=>[+p.getAttribute('lat')!,+p.getAttribute('lon')!]);
  for(let i=1;i<ll.length;i++){const[a,b]=ll[i-1],[c,e]=ll[i];const h=Math.sin(rad(c-a)/2)**2+Math.cos(rad(a))*Math.cos(rad(c))*Math.sin(rad(e-b)/2)**2;d+=12742*Math.asin(Math.sqrt(h))}
  pts.forEach(p=>{const el=p.getElementsByTagName('ele')[0];if(el){const v=+el.textContent!;if(pe!==null&&v>pe)up+=v-pe;pe=v}});
  const tt=pts.map(p=>p.getElementsByTagName('time')[0]).filter(Boolean).map(t=>new Date(t.textContent!));
  const min=tt.length>1?Math.round((+tt.at(-1)!- +tt[0])/60000):0;
  const hrs=[...x.getElementsByTagNameNS('*','hr')].map(h=>+h.textContent!).filter(Boolean);
  const ty=(x.getElementsByTagName('type')[0]?.textContent||'').toLowerCase();
  const sport=/swim|nata/.test(ty)?'natacion':/cycl|ride|bik|bici/.test(ty)?'bici':/hik|send/.test(ty)?'senderismo':/walk|camin/.test(ty)?'caminar':'correr';
  const sp=SP(sport);
  return{gpx:true,sport,title:x.getElementsByTagName('name')[0]?.textContent||'',date:tt.length?dkey(tt[0]):today(),min,dist:sp.u==='m'?Math.round(d*1000):+d.toFixed(2),elev:Math.round(up),hr:hrs.length?Math.round(hrs.reduce((a,b)=>a+b,0)/hrs.length):0};
}
