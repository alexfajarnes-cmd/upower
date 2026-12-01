import {useEffect,useRef,useState} from 'react';
import {TABS} from './data';
import {Icon,Logo,Wordmark} from './common';
import {useData} from './store';
import {useUI,go,closeSheet} from './ui';
import Inicio from './views/Inicio';
import Entrenos from './views/Entrenos';
import Cuerpo from './views/Cuerpo';
import Comida from './views/Comida';
import Progreso from './views/Progreso';
import Perfil from './views/Perfil';
import SheetBody from './sheets/Sheets';

const VIEWS:Record<string,()=>React.ReactNode>={inicio:Inicio,entrenos:Entrenos,cuerpo:Cuerpo,comida:Comida,progreso:Progreso,perfil:Perfil};

function Splash(){
  const [st,setSt]=useState<'on'|'off'|'gone'>('on');
  useEffect(()=>{const a=setTimeout(()=>setSt('off'),1100),b=setTimeout(()=>setSt('gone'),1700);return()=>{clearTimeout(a);clearTimeout(b)}},[]);
  if(st==='gone')return null;
  return <div id="splash" className={st==='off'?'off':''}><Logo label="Logo Upower"/><Wordmark/></div>;
}

export default function App(){
  const S=useData(),ui=useUI(),main=useRef<HTMLElement>(null),View=VIEWS[ui.tab]||Inicio;
  useEffect(()=>{if(main.current)main.current.scrollTop=0},[ui.nav]);
  return <div className="phone">
    <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg>
    <Splash/>
    <header className="top"><Logo/><Wordmark/><button className="av" onClick={()=>go('perfil')} aria-label="Perfil">{(S.name.trim()[0]||'U').toUpperCase()}</button></header>
    <main ref={main}><View/></main>
    <nav>{TABS.map(([k,n,i])=><button key={k} className={ui.tab===k?'on':''} onClick={()=>go(k)}><Icon k={i}/>{n}</button>)}</nav>
    <div className={'sheet'+(ui.sheet?' on':'')} onClick={e=>{if(e.target===e.currentTarget)closeSheet()}}>{ui.sheet&&<div><SheetBody sheet={ui.sheet}/></div>}</div>
    <div className={'toast'+(ui.toastOn?' on':'')} role="status">{ui.toast}</div>
  </div>;
}
