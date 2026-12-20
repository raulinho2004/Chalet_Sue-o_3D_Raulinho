import './villa-data.js'
import './render-prompts.js'
export const data = window.VILLA_REAL_DATA
export const floors = ['f-1','f0','f1','f2']
export const court={x:23.4,edge:26.75,end:29.05,z:11.2,south:15.8}
export const ramp={x:6.15,width:6.4,top:26.58,toe:28.32,high:.35,low:.03}
export const flight={start:21.10,turn:24.50,finish:26.28,treads:10,west:14.94,east:18.80,left:16.31,right:17.47}
export const elevations = [-3,.35,3.85,7.10]
export const base = f => elevations[floors.indexOf(f)] ?? 0
export const views = data.cameras
export const rooms = data.rooms
export const shots = data.renders
export const getRoom = id=>rooms.find(r=>r.id===id)
export const getCam = id=>views.find(c=>c.id===id)
export const planeAt = (x,z,floor)=>rooms.find(r=>r.floor===floor && [r,r.extraRect].some(s=>s && x>=s.x && x<s.x+s.w && z>=s.z && z<s.z+s.d))
export const walls = []
export const doors = []
export const square = r=>r.id==='ext_pool'?11*4.8+3.2*2.6:r.w*r.d+(r.extraRect?r.extraRect.w*r.extraRect.d:0)
export const names=['Fachada sur','Piscina volcánica','Porche y barbacoa','Vestíbulo y escalera','Cocina y comedor','Salón de cine','Garaje','Baño de día','Club privado','Gimnasio','Estudio audiovisual','Estudio de música','Gaming · Teal & Orange','Suite de invitados','Suite principal','Baño spa','Vestidor','Terraza panorámica','Fachada nocturna','Piscina azul','Vista aérea','Aseo del club','Baño de los estudios','Baño de invitados']
const captions=[
 'Dos ejes de ventanas ordenan la fachada sur. La torre de vidrio oscuro protege la escalera de las vistas desde la calle.',
 'La piscina de 11 × 4,8 m tiene cuatro peldaños sumergidos. Una línea roja recorre la piedra volcánica y el borde del jacuzzi elevado.',
 'Bajo el voladizo norte, un techo de listones de nogal une la cocina exterior, la mesa del porche y el estar junto al agua.',
 'A la derecha del acceso, los peldaños de cuarzo blanco suben junto a un muro de pizarra que recorre las cuatro plantas.',
 'Desde la isla de Nero Marquina se ve todo el eje de la planta baja, desde el comedor hasta la pantalla del salón.',
 'La chimenea lineal y la pantalla OLED de 98 pulgadas comparten la pared este. El sofá en L se abre hacia el porche.',
 'Dos plazas a nivel de calle con recarga eléctrica y suelo continuo de resina gris. Hay accesos interiores al vestíbulo y al trastero.',
 'La zona de ducha se distingue por el mármol Calacatta. La ventana alta deja entrar luz y mantiene la privacidad de la estancia.',
 'La cabina de DJ se sitúa frente a las mesas de juego. La barra, el botellero y los pinballs completan el club del sótano.',
 'El patio inglés acristalado lleva luz natural hasta la zona de pesas. El suelo es de caucho negro y el espejo recorre la pared norte.',
 'El ciclorama verde curvo y los focos comparten el estudio con el puesto de edición. Los acabados antracita limitan los reflejos.',
 'Una cabina acristalada separa la batería de la mesa de producción. La zona de escucha y los discos ocupan el otro brazo de la sala.',
 'Tres pantallas curvas, una pared de estanterías turquesa y luz naranja. La corredera comunica el estudio con el balcón norte.',
 'El dormitorio de invitados se abre al balcón. El escritorio aprovecha la luz del sur y el baño privado lo separa del estudio de juegos.',
 'El cabecero iluminado enmarca la cama de dos metros. La pared norte queda libre de ventanas y el dormitorio se abre al este.',
 'La bañera exenta queda junto a las lamas de la fachada oeste. Al norte, una ventana alta ilumina la ducha de lluvia.',
 'Los armarios de vidrio ahumado rodean la isla de Calacatta, con una vitrina para relojes bajo su tapa de cristal.',
 'Del estar cubierto a las tumbonas hay un paso continuo. La chimenea central queda al abrigo del techo de nogal.'
]
const extra=[
 ['ext_front','ext_front','Exterior','Los dos ejes de ventanas, el vidrio opaco y los voladizos iluminados desde la calle.'],
 ['ext_pool','ext_pool','Exterior','Cuatro escalones de piedra volcánica. La iluminación sumergida dibuja el perímetro azul eléctrico.'],
 ['drone','ext_front','Exterior','Parcela completa con acceso sur, piscina al norte, última planta retranqueada y dos filas de paneles solares.'],
 ['bm_wc','bm_wc','Sótano -1','Aseo sin ducha con lavabo suspendido, espejo retroiluminado y sanitario de pared.'],
 ['p1_sbath','p1_sbath','Planta +1','Ducha a ras de suelo en Calacatta, ventana esmerilada y lavabo negro.'],
 ['p1_gbath','p1_gbath','Planta +1','Baño privado con ducha de lluvia, mampara transparente y tocador iluminado.']
]
for(const [id,label,pos,target,floor='all'] of [
 ['sport','Jardín sur',[18,1.64,28],[25.3,1.08,30.5]],
 ['drone','Vista aérea',[31,41,-17],[15,1.8,16]],
 ['ext_east','Fachada este',[41,6.8,20],[19,4.2,19]],
 ['bm_wc','Aseo del club',[19.45,-1.47,22.58],[21.5,-1.85,20.72],'f-1'],
 ['bm_tech','Depuradora',[14.6,-2.74,7.05],[13.2,-3.3,4.1],'f-1'],
 ['p0_laundry','Lavandería',[6.15,1.94,13.3],[3.3,1.5,15],'f0'],
 ['p0_storage','Almacenaje',[5.85,2,19.1],[3.6,1.53,16.9],'f0'],
 ['ext_dry','Tendedero',[1.42,1.62,18.3],[1.5,1.4,13]],
 ['p1_balcony','Balcón norte',[8.9,5.48,10.45],[22,5,9.3]],
 ['bm_dist','Distribuidor del club',[17.6,-1.3,18.5],[13.1,-1.55,18.3],'f-1'],
 ['bm_corr','Paso técnico',[14.6,-1.76,9.78],[14.55,-3.63,7.32],'f-1'],
 ['bm_patio','Patio inglés',[24.1,-1.48,11.9],[24.3,-1.65,14.4],'f-1'],
 ['p1_dist','Distribuidor de estudios',[10.2,5.46,18.55],[17.2,5.2,18.6],'f1'],
 ['p2_foyer','Vestíbulo privado',[12.15,8.8,20.1],[13.1,8.46,24.6],'f2'],
 ...floors.map((f,i)=>[['bm_stairs','p0_landing','p1_stairs','p2_stairs'][i],'Escalera '+(i-1),[16.85,elevations[i]+1.6,20.27],[17,elevations[i]+(i===3?0:2),25.7],f])
])views.push({id,label,pos,target,floor,group:'Más espacios'})
for(const [i,[camId,roomId,category,desc]] of extra.entries()){
 const id='r'+(i+19), title=names[18+i]
 shots.push({id,title,camId,roomId,category,desc,file:'./renders/'+id+'.png',floor:getRoom(roomId).floor,materials:[]})
 window.VILLA_RENDER_PROMPTS[id]='Villa Sitges Voladizo, fotografía inmobiliaria 16:9. '+title+'. '+desc+' Materiales acromáticos y luz mediterránea. Sin personas ni texto.'
 window.VILLA_IMG2IMG_PROMPTS[id]='Usar la captura como referencia de arquitectura, perspectiva y proporciones. Conservar cada hueco y el mobiliario. '+window.VILLA_RENDER_PROMPTS[id]
}
Object.assign(getCam('ext_west'),{pos:[-4.15,5.64,19],target:[5.6,4.65,19],fov:86})
Object.assign(getCam('ext_east'),{pos:[36.83,6.81,19.96],target:[20,4.4,18.5],fov:72})
Object.assign(getCam('p0_garage'),{pos:[6.15,2.39,26.24],target:[6.15,1.11,22.18],fov:67})
Object.assign(getCam('p0_kitchen'),{pos:[7.85,2.07,15.9],target:[15.25,1.63,16.02],fov:62})
Object.assign(getCam('p1_sbath'),{pos:[14.22,5.47,23.58],target:[12.29,5.1,25.69]})
Object.assign(getCam('p1_gbath'),{pos:[18.38,5.46,17.04],target:[16.78,5,13.75]})
Object.assign(getCam('ext_front'),{pos:[12.4,4.36,51.25],target:[12.4,4.36,24],fov:33.8})
Object.assign(getCam('ext_pool'),{pos:[14.5,11.2,-6.7],target:[14.5,2.4,11.4]})
for(const [i,s] of shots.entries()){
 if(i===18)s.file='./renders/fachada-noche.png'
 if(i===1)s.file='./renders/piscina-roja.png'
 if(i===8)s.file='./renders/r09.png'
 s.name=names[i];s.ref='./refs/'+s.id+'.jpg'
 if(captions[i])s.desc=captions[i]
 s.time=['day','blue','blue','sunset','day','blue','day','day','night','day','night','sunset','blue','day','sunset','day','sunset','sunset','night','blue','day','sunset','day','day'][i]
}
for(const r of rooms){
 if(getCam(r.id)&&r.id!=='p0_living')r.camId=r.id
 r.renderId=shots.find(s=>s.roomId===r.id)?.id || (r.id==='p0_stairs'?'r04':null)
 r.short=r.short.replace(/\s*\([\d.,]+ m²\)/,'');r.area=square(r)
 if(r.renderId&&!['p0_living','p0_foyer'].includes(r.id))r.summary=shots.find(s=>s.id===r.renderId).desc
 r.name=r.name.replace(/\s*\(\+0,35 m\)/,'')
}
export const details=[
 ['ovens','Cocina · Hornos y vitrina','p0_living',[9.91,1.965,16.678],[7.38,1.82,17.094]],
 ['dinner','Comedor · Mesa para ocho','p0_living',[16.23,1.98,18.589],[14.67,1.28,15.77]],
 ['cold','Cocina · Frente de columnas','p0_living',[10.16,1.98,16.56],[8.49,1.74,19.22]],
 ['round','Recibidor · Espejo y consola','p0_foyer',[12.57,1.96,24.28],[10.23,1.8,24.53]],
 ['cards','Club · Zona de estar','bm_games',[11.58,-1.47,16.18],[8.79,-1.88,18.55]],
 ['gymcourt','Patio · Desde el jardín','bm_patio',[27.16,-1.48,14.61],[24.47,-1.74,13.21]],
 ['guestwc','Invitados · Pared sur del baño','p1_gbath',[17.64,5.43,14.22],[17.31,4.87,17.1]],
 ['art','Escalera · Descansillo','p0_stairs',[15.54,3.54,25.39],[18.83,3.44,25.28]],
 ['doorway','Club · Entrada','bm_dist',[16.84,-1.39,18.86],[12.68,-1.72,18.84]]
].map(([id,label,roomId,pos,target])=>({id,label,roomId,pos,target,fov:66,group:'Detalles'}))
views.push(...details)
export const collectionViews=[
 ["musicSeat","Estudio musical · Sofá de cuero","p1_music",[7.36,5.23,15.77],[5.49,4.87,18.75],63],
 ["read","Suite · Butaca de lectura","p2_master",[11.449,8.27,15.142],[13.545,7.901,13.946],60],
 ["diningDetail","Comedor · Sillas tapizadas","p0_living",[12.68,1.569,18.909],[14.881,1.098,16.211],69],
 ["cosy","Invitados · Rincón de lectura","p1_guest",[22.143,5.069,14.265],[23.854,4.428,12.245],57],
 ["loungeMaterial","Salón · Tapicería y nogal","p0_living",[22.274,1.83,17.543],[19.17,0.975,15.17],75],
 ["fruit","Cocina · Café y frutero","p0_living",[8.73,2.035,17.92],[8.225,1.466,19.12],54],
 ["guestDesk","Invitados · Escritorio","p1_guest",[24.32,5.37,17.04],[22.33,4.87,18.913],70],
 ["bar","Club · Barra y botellero","bm_games",[5.38,-1.333,15.371],[3.885,-1.58,16.963],61],
 ["balconySet","Balcón · Sillones de madera","p1_balcony",[20.75,5.08,8.765],[20.82,4.501,9.808],102],
 ["porch","Porche · Estar de verano","ext_porch",[17.52,1.83,11.98],[19.9,0.947,9.953],62],
 ["gymMaterial","Gimnasio · Suelo de caucho","bm_gym",[20.382,-1.426,15.714],[16.19,-2.14,12.543],74],
 ["studioTable","Estudio de vídeo · Mesa y cámara","p1_av",[7.198,5.016,24.031],[6.26,4.457,24.886],59],
 ["console","Gaming · Consola y monitores","p1_gaming",[12.036,5.283,16.243],[10.789,4.887,15.132],68],
 ["terrace","Terraza · Zona de sol","p2_terrace",[21.035,8.263,17.92],[23.19,7.54,14.881],68],
 ["lights","Recibidor · Espejo","p0_foyer",[12.374,1.839,24.18],[10.41,1.676,24.562],61],
 ["laundry","Lavandería · Cestería","p0_laundry",[4.89,2.02,13.872],[4.54,1.488,15.63],65],
 ["workshop","Garaje · Banco de trabajo","p0_garage",[3.417,1.988,22.58],[2.786,1.51,23.34],77],
 ["stone","Fachada · Pizarra y nogal","ext_front",[10.48,2.38,30.095],[12.879,2.49,26.553],72]
].map(([key,label,roomId,pos,target,fov])=>({id:'piece-'+key,key,label,roomId,pos,target,fov,group:'Mobiliario'}))
views.push(...collectionViews)
export const photoView=s=>({...getCam(s.camId),time:s.time,blue:s.id==='r20'})
getRoom('ext_front').camId='sport';getRoom('ext_front').renderId=null
getRoom('p0_living').renderId='r06'
getRoom('ext_front').summary='Jardín delantero de césped artificial con una portería junto al muro este.'
getRoom('p0_stairs').summary='Escalera abierta con dos tramos por planta y descansillos de cuarzo blanco.'
getRoom('p0_stairs').camId='p0_landing';getRoom('p0_stairs').renderId=null
getRoom('p0_living').summary='De oeste a este, la cocina negra en L y la isla de Nero Marquina dan paso al comedor para ocho. Frente al sofá modular, la pantalla OLED de 98 pulgadas, el sonido 5.1 y la chimenea se integran en la pared de pizarra.'
getRoom('p0_living').name='Salón, comedor y cocina'
getRoom('p2_terrace').name='Terraza este y solárium'
getRoom('p1_guest').summary='Dormitorio con escritorio y balcón norte. El baño privado lo separa de la sala de juegos.'
getRoom('p2_dressing').summary='El vestidor en U deja libre la ventana sur. Las vitrinas de vidrio ahumado rodean la isla de Calacatta con la colección de relojes.'
getRoom('p2_terrace').summary='Desde el dormitorio se sale a una terraza continua. La zona de estar, con techo de nogal y chimenea, comparte espacio con las tumbonas de la pérgola.'
// El aseo integra el antiguo anteaseo. La zona abierta del patio rebasa el vuelo de la casa.
Object.assign(getRoom('bm_wc'),{z:17,d:6.2,summary:'Un solo aseo con acceso desde el distribuidor, tocador continuo, banco, almacenaje y sanitario en el extremo sur.'})
Object.assign(getRoom('bm_patio'),{x:court.x,z:court.z,w:+(court.end-court.x).toFixed(2),d:+(court.south-court.z).toFixed(2),summary:'Una corredera une el gimnasio con un porche de madera. Más allá del voladizo, el patio se abre al cielo sobre un jardín de grava y olivo.'})
for(const r of rooms)r.area=square(r)
Object.assign(getCam('bm_wc'),{pos:[19.56,-1.47,19.02],target:[21.4,-1.79,22.58],fov:67})
Object.assign(getCam('bm_patio'),{pos:[23.98,-1.48,11.86],target:[27.92,-1.53,13.89],fov:71})
Object.assign(getCam('p1_gbath'),{pos:[18.38,5.48,16.63],target:[16.9,5.12,13.69],fov:70})
Object.assign(getCam('bm_games'),{pos:[12.65,-1.42,18.55],target:[6.5,-1.72,15.2],fov:75})
getRoom('p1_gbath').summary='Ducha de lluvia al norte y tocador en el oeste. El inodoro se centra en el paño sur, a la izquierda según se entra.'
getRoom('bm_dist').summary='Desde el pie de la escalera se entra directamente al club, al gimnasio y al aseo.'
getRoom('bm_tech').summary='Depuradora y aerotermia a −4,35 m bajo el vaso de la piscina. Se accede desde el gimnasio por una escalera de servicio.'
data.meta.roomAreas=Object.fromEntries(floors.map(f=>[f,+rooms.filter(r=>r.floor===f&&!r.isExt).reduce((a,r)=>a+square(r),0).toFixed(2)]))
data.meta.terraceArea=+['p1_balcony','p2_terrace'].reduce((t,k)=>t+square(getRoom(k)),0).toFixed(2)
export const points = {ext_front:[18,28],ext_pool:[9.22,5.25],ext_porch:[13,11.5],ext_dry:[1.65,13.6],bm_tech:[14.5,6.4],bm_corr:[14.55,8.6],bm_wc:[20.36,19.42],bm_patio:[26.05,13.62],p0_living:[17.35,16.3],p1_dist:[16,18.5],p1_music:[6.5,15.2],p1_gbath:[17.55,15.37],p1_balcony:[16,10],p2_dressing:[9.55,22.2],p2_terrace:[21.4,15.7],p2_master:[13,15.8],p0_garage:[6.1,23.2],p0_foyer:[12.3,24.8],bm_gym:[17.5,15.9],bm_games:[12.58,18.16]}
for(const r of rooms)r.start=points[r.id]||(/stairs/.test(r.id)?[16.92,20.48]:[r.x+r.w/2,r.z+r.d/2])
for(const id of ['r01','r19']){
 const prompt='Villa Sitges Voladizo. Fotografía arquitectónica frontal sur, cámara nivelada, 16:9. '+(id==='r01'?'Pleno día.':'Noche azul con iluminación cálida rasante.')+' Pizarra antracita, vuelos blancos, acceso de nogal. Cuatro ventanas al oeste de la torre de escalera de vidrio opaco. Eje A sobre centro del garaje: ventana inferior de 3 × 1,15 m y superior de 3 × 0,85 m. Eje B sobre centro de la puerta: inferior esmerilada de 2,50 × 1,15 m y superior de 2,50 × 1,75 m. Nada de huecos entre ejes. A la derecha de la torre, volumen de invitados y terraza con pérgola. Sin textos ni personas.'
 window.VILLA_RENDER_PROMPTS[id]=prompt
 window.VILLA_IMG2IMG_PROMPTS[id]='Partir de la fachada diurna de Gemini y cambiar únicamente la luz. Bloquear cámara, perspectiva, píxeles de los bordes de todos los huecos, alturas, valla, puertas y vegetación. '+prompt
}
for(const id of ['r02','r20'])window.VILLA_IMG2IMG_PROMPTS[id]='Partir de la misma vista de la piscina en hora azul. Conservar geometría, cámara, fondo, mobiliario y vegetación. Cambiar solo el color de los LED del vaso y del jacuzzi y su reflejo a '+(id==='r02'?'rojo.':'azul eléctrico.')
