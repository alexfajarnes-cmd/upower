import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig({
  // Rutas relativas: la app funciona en cualquier dirección (p. ej. usuario.github.io/upower/)
  base:'./',
  plugins:[
    react(),
    VitePWA({
      registerType:'autoUpdate',
      includeAssets:['favicon.svg','apple-touch-icon.png'],
      manifest:{
        name:'Upower',short_name:'Upower',description:'Entrena · come · avanza',lang:'es',
        start_url:'.',scope:'.',display:'standalone',orientation:'portrait',
        background_color:'#0b0c0d',theme_color:'#0b0c0d',
        icons:[
          {src:'icon-192.png',sizes:'192x192',type:'image/png'},
          {src:'icon-512.png',sizes:'512x512',type:'image/png'},
          {src:'icon-maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'},
        ],
      },
      workbox:{globPatterns:['**/*.{js,css,html,svg,png,woff2}']},
    }),
  ],
});
