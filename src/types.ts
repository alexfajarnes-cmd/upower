export type Ex=[name:string,sets:number,reps:number|string,kg:number];
export interface Routine{id:string;name:string;mus:string;min:number;ex:Ex[]}
export type Food=[name:string,kcal:number,p:number,c:number,f:number,grams:number];
export interface Sport{id:string;n:string;met:number;u:'km'|'m'|null;pace?:'km'|'100m'|'kmh';i:string}
export interface Item{n:string;g:number}
export interface DayLog{meals:Record<string,Item[]>;water:number}
export interface Workout{date:string;r?:string;sport?:string;min:number;sets?:number;ex?:[string,number][];/** kg y reps de cada serie hecha, por ejercicio */det?:[string,[kg:number,reps:number][]][];dist?:number;kcal?:number;hr?:number;elev?:number;title?:string}
export interface SetState{ok:boolean;kg:number;reps:number}
export interface Active{r:string;t0:number;done:SetState[][]}
export interface Goals{kcal:number;p:number;c:number;f:number;weekly:number;water:number}
export interface Weight{date:string;kg:number}
export interface Photo{src:string;q:string}
export interface State{name:string;goals:Goals;log:Record<string,DayLog>;workouts:Workout[];weights:Weight[];active:Active|null;sample?:boolean;photos?:Photo[]}
/** Datos del formulario de cardio (también lo que devuelve el lector de GPX) */
export interface Pend{sport:string;gpx?:boolean;title?:string;date?:string;min?:number;dist?:number;hr?:number;elev?:number}
