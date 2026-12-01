import type {Routine,Food,Sport} from './types';
export const I={
home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
dumb:'<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 6s1 4 3 4v8"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
fire:'<path d="M12 3s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3 1-3s1 2 2 2c0-4 2-8 2-8z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
drop:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
scale:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 9a4 4 0 0 1 6 0l-3 3"/>',
play:'<path d="M7 4l13 8-13 8z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
run:'<circle cx="15" cy="4.5" r="2"/><path d="M7 21l3.5-5.5 3 2.5v4M12.5 15.5l-1-5.5 4 2.5 3.5-1M7.5 10.5l4-2.5"/>',
swim:'<path d="M2 18c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M5 13l6-4 3 3 4-2"/><circle cx="18" cy="6" r="2"/>',
bike:'<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="M6 16l4-7h5l3 7M9 6h3M15 9l-3 7"/>',
pulse:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',
body:'<circle cx="12" cy="4.5" r="2.2"/><path d="M4.5 8.5l7.5 1.6 7.5-1.6M12 10v5.5M12 15.5l-3 6M12 15.5l3 6"/>',
upl:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>'
};
export type IconName=keyof typeof I;
export const ROUTINES:Routine[]=[
{id:'empuje',name:'Empuje',mus:'Pecho, hombro, tríceps, core',min:60,ex:[['Press inclinado',3,10,40],['Aperturas',3,12,35],['Press militar',3,10,40],['Elevaciones laterales',3,15,0],['Extensión de tríceps (polea)',3,12,32.5],['Máquina de tríceps',3,12,110],['Dragon flags',3,'10-12',0]]},
{id:'tiron',name:'Tirón',mus:'Espalda, bíceps, hombro posterior',min:60,ex:[['Jalón al pecho agarre medio (polea)',3,10,75],['Dorsal unilateral (Hammer)',3,10,45],['Remo en T (abierto)',3,10,50],['Apertura reversa',3,15,20],['Curl de bíceps',3,10,30],['Curl bayesian',3,12,0],['Dominadas',3,'3-7',0]]},
{id:'pierna',name:'Pierna atlética',mus:'Tríseries A-B-C: fuerza + pliometría',min:65,ex:[['A1 · Sentadilla pesada (talones elevados)',4,5,0],['A2 · Peso muerto rumano',4,6,0],['A3 · Drop jump',4,4,0],['B1 · Sentadilla búlgara (por pierna)',3,8,15],['B2 · Salto al cajón desde rodilla (por pierna)',3,3,0],['B3 · Zancadas reactivas (por pierna)',3,6,0],['C1 · Sóleo sentado',3,15,0]]},
{id:'core',name:'Core y cardio',mus:'Abdomen, resistencia',min:35,ex:[['Plancha (seg)',3,45,0],['Rueda abdominal',3,10,0],['Elevación de piernas',3,12,0],['Remo ergómetro (min)',1,15,0]]}
];
export const FOODS:Food[]=[
['Avena',389,17,66,7,60],['Plátano',89,1.1,23,.3,120],['Leche semidesnatada',46,3.4,4.8,1.6,250],['Huevo',143,13,1,10,60],['Claras de huevo',52,11,.7,.2,150],
['Pechuga de pollo',165,31,0,3.6,150],['Arroz blanco cocido',130,2.7,28,.3,200],['Arroz integral cocido',123,2.7,26,1,200],['Pasta cocida',158,5.8,31,.9,200],
['Salmón',208,20,0,13,150],['Atún al natural',116,26,0,1,80],['Ternera magra',158,26,0,6,150],['Lentejas cocidas',116,9,20,.4,200],['Garbanzos cocidos',164,8.9,27,2.6,200],
['Patata cocida',87,1.9,20,.1,200],['Boniato asado',90,2,21,.2,200],['Brócoli',34,2.8,7,.4,150],['Ensalada mixta',20,1.3,3.5,.2,150],['Aguacate',160,2,9,15,70],
['Aceite de oliva',884,0,0,100,10],['Pan integral',247,13,41,3.4,60],['Yogur griego natural',97,9,3.6,5,125],['Queso fresco batido 0%',46,8,3.5,.2,250],
['Almendras',579,21,22,50,30],['Manzana',52,.3,14,.2,180],['Proteína whey (cacito)',400,80,8,6,30],['Quinoa cocida',120,4.4,21,1.9,180],['Pavo en lonchas',104,21,1.5,1.5,60]
];
export const SPORTS:Sport[]=[
{id:'correr',n:'Correr',met:9.8,u:'km',pace:'km',i:'run'},{id:'natacion',n:'Natación',met:7,u:'m',pace:'100m',i:'swim'},
{id:'bici',n:'Ciclismo',met:7.5,u:'km',pace:'kmh',i:'bike'},{id:'caminar',n:'Caminar',met:3.8,u:'km',pace:'km',i:'run'},
{id:'senderismo',n:'Senderismo',met:6,u:'km',pace:'km',i:'run'},{id:'eliptica',n:'Elíptica',met:5,u:null,i:'pulse'},
{id:'padel',n:'Pádel',met:6,u:null,i:'pulse'},{id:'futbol',n:'Fútbol',met:7,u:null,i:'pulse'},
{id:'yoga',n:'Yoga',met:2.5,u:null,i:'pulse'},{id:'otro',n:'Otro deporte',met:5,u:null,i:'pulse'}
];
export const MEALS:[string,string][]=[['desayuno','Desayuno'],['comida','Comida'],['merienda','Merienda'],['cena','Cena']];
export const DAYS=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
export const TABS:[string,string,IconName][]=[['inicio','Inicio','home'],['entrenos','Entrenos','dumb'],['cuerpo','Cuerpo','body'],['comida','Comida','food'],['progreso','Progreso','chart']];
export const PQ=['Constancia antes que perfección.','Lo difícil hoy es lo fácil mañana.','Tu única competición eres tú.','Un día más, un paso más.'];
export const MUS:Record<string,string>={pecho:'Pecho',hombros:'Hombros',trapecio:'Trapecio',espalda:'Espalda',lumbar:'Lumbar',biceps:'Bíceps',triceps:'Tríceps',antebrazos:'Antebrazos',abdomen:'Abdomen',gluteos:'Glúteos',cuadriceps:'Cuádriceps',femoral:'Femoral',gemelos:'Gemelos'};
export const EXM:Record<string,[string[],string[]]>={'A1 · Sentadilla pesada (talones elevados)':[['cuadriceps','gluteos'],['lumbar','abdomen']],'A2 · Peso muerto rumano':[['femoral','gluteos'],['lumbar']],'A3 · Drop jump':[['cuadriceps','gluteos','gemelos'],['femoral']],'B1 · Sentadilla búlgara (por pierna)':[['cuadriceps','gluteos'],['femoral']],'B2 · Salto al cajón desde rodilla (por pierna)':[['gluteos','cuadriceps'],['gemelos','abdomen']],'B3 · Zancadas reactivas (por pierna)':[['cuadriceps','gluteos'],['gemelos','femoral']],'C1 · Sóleo sentado':[['gemelos'],[]],'Saltos al cajón':[['cuadriceps','gluteos'],['gemelos']],'Salto de longitud':[['gluteos','cuadriceps'],['femoral','gemelos']],'Saltos de patinador (por lado)':[['gluteos','cuadriceps'],['gemelos','abdomen']],'Sentadilla búlgara (por pierna)':[['cuadriceps','gluteos'],['femoral']],'Curl nórdico':[['femoral'],[]],'Saltos pogo':[['gemelos'],[]],'Dragon flags':[['abdomen'],['lumbar']],'Press inclinado':[['pecho'],['hombros','triceps']],'Aperturas':[['pecho'],['hombros']],'Extensión de tríceps (polea)':[['triceps'],[]],'Máquina de tríceps':[['triceps'],[]],'Jalón al pecho agarre medio (polea)':[['espalda'],['biceps']],'Dorsal unilateral (Hammer)':[['espalda'],['biceps']],'Remo en T (abierto)':[['espalda','trapecio'],['hombros','biceps','lumbar']],'Apertura reversa':[['hombros','trapecio'],[]],'Curl de bíceps':[['biceps'],['antebrazos']],'Curl bayesian':[['biceps'],[]],'Press de banca':[['pecho'],['triceps','hombros']],'Press inclinado mancuernas':[['pecho'],['hombros','triceps']],'Press militar':[['hombros'],['triceps','trapecio']],'Elevaciones laterales':[['hombros'],['trapecio']],'Fondos en paralelas':[['triceps','pecho'],['hombros']],'Extensión tríceps polea':[['triceps'],[]],'Dominadas':[['espalda'],['biceps','antebrazos']],'Remo con barra':[['espalda'],['biceps','lumbar','trapecio']],'Jalón al pecho':[['espalda'],['biceps']],'Face pull':[['hombros','trapecio'],[]],'Curl con barra':[['biceps'],['antebrazos']],'Curl martillo':[['biceps','antebrazos'],[]],'Sentadilla':[['cuadriceps','gluteos'],['lumbar','abdomen']],'Peso muerto rumano':[['femoral','gluteos'],['lumbar']],'Prensa':[['cuadriceps'],['gluteos']],'Zancadas':[['cuadriceps','gluteos'],['femoral']],'Curl femoral':[['femoral'],[]],'Gemelos de pie':[['gemelos'],[]],'Plancha (seg)':[['abdomen'],['lumbar']],'Rueda abdominal':[['abdomen'],[]],'Elevación de piernas':[['abdomen'],[]],'Remo ergómetro (min)':[['espalda'],['cuadriceps','biceps']]};
export const KW:[RegExp,string][]=[[/femoral|peso muerto|buenos d/,'femoral'],[/hip thrust|gl[uú]teo|patada/,'gluteos'],[/gemelo|pantorrilla/,'gemelos'],[/sentadilla|prensa|zancada|b[uú]lgara|hack|cu[aá]driceps/,'cuadriceps'],[/banca|pecho|apertura|cruce|flexi[oó]n|push/,'pecho'],[/militar|hombro|lateral|frontal|arnold|p[aá]jaro/,'hombros'],[/tr[ií]ceps|franc[eé]s|fondos|cerrado/,'triceps'],[/curl|b[ií]ceps/,'biceps'],[/dominada|remo|jal[oó]n|pull/,'espalda'],[/encogimiento|trapecio/,'trapecio'],[/lumbar|hiperext/,'lumbar'],[/antebrazo|mu[nñ]eca|farmer/,'antebrazos'],[/abdominal|plancha|crunch|core|rueda|elevaci[oó]n de piernas/,'abdomen']];
export const CARDIO:Record<string,Record<string,number>>={correr:{cuadriceps:.8,gemelos:.6,femoral:.5,gluteos:.5},caminar:{cuadriceps:.3,gemelos:.3,gluteos:.2},senderismo:{cuadriceps:.5,gluteos:.5,gemelos:.4,femoral:.3},bici:{cuadriceps:.8,gluteos:.5,gemelos:.4},natacion:{espalda:.7,hombros:.7,pecho:.4,triceps:.4},eliptica:{cuadriceps:.4,gluteos:.3,hombros:.2},padel:{hombros:.4,cuadriceps:.4,gemelos:.4,antebrazos:.3},futbol:{cuadriceps:.6,femoral:.5,gemelos:.5,gluteos:.3},yoga:{abdomen:.4,lumbar:.4,hombros:.2},otro:{cuadriceps:.3,abdomen:.2}};
export const LC=['#2a2e32','#2d4a1b','#3a6420','#4a8024','#5f9e27','#7dbd2b','#b6f23a','#dcf53a','#ffd24a','#ffa53a','#ff6a2e'];
export const RANKS:[number,string][]=[[0,'Novato'],[1,'Aprendiz'],[3,'Atleta'],[5,'Guerrero'],[7,'Titán'],[9,'Leyenda']];
const BB='#1d2023';
export const mirror=(s:string)=>`${s}<g transform="translate(200 0) scale(-1 1)">${s}</g>`;
export const BASE=mirror(`<path d="M62 80Q54 110 50 140Q46 165 42 190" stroke="${BB}" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="41" cy="198" r="8" fill="${BB}"/><path d="M86 180L84 268L84 350" stroke="${BB}" stroke-width="28" stroke-linecap="round" fill="none"/><ellipse cx="80" cy="362" rx="13" ry="7" fill="${BB}"/>`)+`<circle cx="100" cy="32" r="19" fill="${BB}"/><rect x="90" y="46" width="20" height="20" fill="${BB}"/><path d="M70 66Q100 58 130 66L136 110Q130 150 126 186L74 186Q70 150 64 110Z" fill="${BB}"/>`;
export const ARM={h:'M71 69Q52 70 49 96Q58 102 66 94Q74 82 71 69Z',up:'M51 102Q45 120 49 138Q57 140 61 130Q63 113 60 101Z',fo:'M47 144Q39 166 40 186Q46 190 51 186Q58 164 58 144Z'};
export const FRONT:[string,string][]=[['trapecio','M92 60L74 70Q84 70 93 68Z'],['hombros',ARM.h],['pecho','M98 72L74 74Q66 92 72 108Q86 115 98 109Z'],['biceps',ARM.up],['antebrazos',ARM.fo],['abdomen','M88 113L99 113L99 128L88 128ZM88 131L99 131L99 146L88 146ZM88 149L99 149L99 168Q93 170 88 166ZM74 112Q72 140 82 170L85 166L85 113Z'],['cuadriceps','M77 188Q68 222 74 262Q85 268 95 262Q99 222 98 190Z'],['gemelos','M76 282Q71 312 78 348L88 348Q94 312 92 282Z']];
export const BACK:[string,string][]=[['trapecio','M100 54L76 70Q90 78 100 104Z'],['hombros',ARM.h],['espalda','M98 108L75 82Q67 110 78 142Q90 152 98 152Z'],['lumbar','M89 154L99 154L99 180L90 180Z'],['triceps',ARM.up],['antebrazos',ARM.fo],['gluteos','M99 184Q78 180 76 198Q78 220 99 220Z'],['femoral','M77 226Q71 250 76 266L96 266Q99 246 98 226Z'],['gemelos','M76 282Q67 302 75 330Q84 336 92 328Q97 302 92 282Z']];
