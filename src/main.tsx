import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import '@fontsource/barlow/latin-400.css';
import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-600.css';
import '@fontsource/barlow/latin-700.css';
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import './styles.css';
import App from './App';
import {initRouting} from './ui';

// Guarda la app en el dispositivo para que abra sin conexión y se actualice sola
registerSW({immediate:true});
// Pide al navegador que no borre los datos guardados por falta de espacio
navigator.storage?.persist?.().catch(()=>{});

initRouting();
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
