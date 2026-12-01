import {useRef} from 'react';
import type {FormEvent} from 'react';
import {Icon} from '../common';
import {useData,mutate,getState,parseBackup} from '../store';
import {today} from '../logic';
import {openSheet,toast} from '../ui';

const three={gridTemplateColumns:'repeat(3,minmax(0,1fr))'};

function exportData(){
  const blob=new Blob([JSON.stringify({app:'upower',version:1,exported:new Date().toISOString(),data:{...getState(),active:null}})],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`upower-copia-${today()}.json`;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  toast('Copia descargada');
}

export default function Perfil(){
  const S=useData(),g=S.goals,file=useRef<HTMLInputElement>(null);
  const submit=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();const fd=new FormData(e.currentTarget);
    const n=(id:string)=>Math.max(0,parseInt(String(fd.get(id)))||0);
    mutate(s=>{s.name=String(fd.get('pname')).trim()||'Atleta';s.goals={kcal:n('pk')||2000,p:n('pp'),c:n('pc'),f:n('pg'),weekly:Math.min(7,n('pw')||3),water:Math.min(16,n('pa')||8)}});
    toast('Objetivos guardados');
  };
  return <>
    <h1>Perfil</h1><div className="mute">Tus datos y objetivos</div>
    <form className="card" style={{marginTop:16}} onSubmit={submit} key={S.name+JSON.stringify(g)}>
      <label htmlFor="pname">Nombre</label><input id="pname" name="pname" defaultValue={S.name}/>
      <label htmlFor="pw">Entrenos por semana</label><input id="pw" name="pw" type="number" min="1" max="7" defaultValue={g.weekly}/>
      <label htmlFor="pk">Calorías diarias (kcal)</label><input id="pk" name="pk" type="number" min="1000" step="50" defaultValue={g.kcal}/>
      <div className="grid2" style={three}><div><label htmlFor="pp">Proteína g</label><input id="pp" name="pp" type="number" defaultValue={g.p}/></div><div><label htmlFor="pc">Carbos g</label><input id="pc" name="pc" type="number" defaultValue={g.c}/></div><div><label htmlFor="pg">Grasas g</label><input id="pg" name="pg" type="number" defaultValue={g.f}/></div></div>
      <label htmlFor="pa">Vasos de agua al día</label><input id="pa" name="pa" type="number" min="1" max="16" defaultValue={g.water}/>
      <button className="btn full" style={{marginTop:16}}>Guardar cambios</button></form>
    <h2>Datos</h2><div className="card"><p className="mute" style={{marginTop:0}}>{S.sample?'Ahora mismo ves datos de ejemplo.':'Tus datos se guardan en este dispositivo.'}</p><button className="btn ghost full" onClick={()=>openSheet({k:'reset'})}>Empezar de cero</button></div>
    <h2>Copia de seguridad</h2><div className="card"><p className="mute" style={{marginTop:0}}>Guarda todos tus datos en un archivo, o recupéralos desde una copia (por ejemplo, al cambiar de móvil).</p>
      <button className="btn ghost full" onClick={exportData}><Icon k="upl" style={{width:18,transform:'rotate(180deg)'}}/> Exportar mis datos</button>
      <button className="btn ghost full" style={{marginTop:10}} onClick={()=>{file.current!.value='';file.current!.click()}}><Icon k="upl" style={{width:18}}/> Importar una copia</button>
      <input type="file" ref={file} accept=".json,application/json,text/plain" hidden onChange={async e=>{const f=e.target.files?.[0];if(!f)return;try{openSheet({k:'import',data:parseBackup(await f.text())})}catch(err){toast((err as Error).message)}}}/></div>
    <h2>Conexiones</h2><div className="card"><div className="row sp"><b>Strava</b><span className="mute">Próximamente</span></div><div className="row sp" style={{marginTop:8}}><b>Garmin Connect</b><span className="mute">Próximamente</span></div>
      <p className="mute" style={{marginBottom:0}}>La sincronización automática llegará en la versión completa. Mientras tanto, exporta la actividad en .gpx e impórtala desde Entrenos.</p></div>
  </>;
}
