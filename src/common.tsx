import type {CSSProperties,ReactNode} from 'react';
import {I} from './data';

export function Icon({k,style}:{k:string;style?:CSSProperties}){
  return <svg className="icon" viewBox="0 0 24 24" style={style} dangerouslySetInnerHTML={{__html:(I as Record<string,string>)[k]||''}}/>;
}
export const playStyle:CSSProperties={width:18,fill:'#111',stroke:'none'};

export function Ring({pct,size,color,children}:{pct:number;size:number;color:string;children:ReactNode}){
  const r=44,c=2*Math.PI*r,p=Math.max(0,Math.min(1,pct||0));
  return <div className="ring" style={{width:size,height:size}}>
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r={r} fill="none" stroke="#24282b" strokeWidth="9"/><circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${c*p} ${c}`}/></svg>
    <div className="c">{children}</div></div>;
}

export function Logo({label}:{label?:string}){
  return <svg viewBox="0 0 48 48" role={label?'img':undefined} aria-label={label} aria-hidden={label?undefined:true}>
    <rect width="48" height="48" rx="12" fill="#b6f23a"/>
    <path d="M5 19h7M3 25h8M5 31h6" stroke="#111" strokeWidth="2.8" strokeLinecap="round"/>
    <path d="M22 10.5L18.1 26.5Q15.9 37 25.7 37Q33.9 37 35.9 27.5L39.5 10.5" fill="none" stroke="#111" strokeWidth="6.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
export const Wordmark=()=><div className="wm"><b>U<span>POWER</span></b><small>entrena · come · avanza</small></div>;

export const SheetHead=({title,onClose,label='Cerrar'}:{title:string;onClose:()=>void;label?:string})=>
  <div className="row sp"><h1>{title}</h1><button className="x" onClick={onClose} aria-label={label}>×</button></div>;
