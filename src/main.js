import './style.css'
import {motion,televisions,themes,neutral} from './ambient.js'
let screenRoom='p0_living',lightRoom='p0_living'
import {renderBrief} from './brief.js'
import {$,$$,icon,paint,buttons,popup,modal,toast,save,num,copy} from './ui.js'
import {shots,rooms,views,details,collectionViews,floors,square,getRoom,getCam,base,doors,planeAt} from './site.js'
import {plan,labels} from './villa-2d.js'
import {Walk,preset,scenes,devices} from './walk.js'
import {Vector3} from 'three'

const tabs=[['home','La villa'],['explore','Explorar 3D'],['walk','Pasear'],['tour','Tour'],['plans','Planos'],['gallery','Galería'],['brief','Proyecto']]
const hero=[18,1,5,14,17],times=[['day','Día','Sun'],['sunset','Atardecer','Sunset'],['blue','Hora azul','CloudMoon'],['night','Noche','Moon']]
const canvas=$('#canvas'),panel=$('#panel'),map=$('#map')
const clean=s=>s.replace(/^[^A-Za-zÁÉÍÓÚ0-9]+/u,'')
let mode='home',slide=0,category='Todas',shot=0,comparing=false,stage,walk,boot,ready=false,photoBusy=false,card='',sound=false,openingRoom=''
let chapter=0,elapsed=0,playing=false,scene=-1,previous=0,floor='f0',technical=false,current='p0_living'
const routes=[0,3,4,5,2,1,6,8,9,10,11,12,13,14,15,16,17,18]
const finish=s=>{document.body.dataset.mode=mode=s;$('#nav').innerHTML=buttons(tabs,'go',s);for(const section of ['home','gallery','plans','viewer','brief'])$('#'+section).hidden=section!==s&&!(section==='viewer'&&['explore','walk','tour'].includes(s))}
function heroSlide(index){
 slide=(index+hero.length)%hero.length
 const s=shots[hero[slide]]
 $('#counter').textContent=num(slide+1)
 $('#lines').innerHTML=hero.map((id,i)=>`<button title="${shots[id].name}" aria-label="${shots[id].name}" data-page="${i}" class="${i===slide?'selected':''}"></button>`).join('')
 const i=new Image();i.alt=s.name
 i.onload=()=>{
   if(s!==shots[hero[slide]])return
   if(!$('#cover').firstChild)i.classList.add('on')
   $('#cover').append(i);requestAnimationFrame(()=>i.classList.add('on'))
   setTimeout(()=>{if(i.isConnected)while(i.previousElementSibling)i.previousElementSibling.remove()},900)
 }
 i.src=s.file
}
heroSlide(0);finish('home')
$('#homes').innerHTML=[['-1','Club y deporte',8],['00','Vida en común',4],['+1','Estudios',12],['+2','Suite privada',14]].map(([f,title,i])=>`<button data-shot="${i}"><figure><img src="${shots[i].file}" loading="lazy" alt="${title}"></figure><span class="kicker">Planta ${f}</span><b>${title}</b></button>`).join('')
$('#discover').onclick=()=>$('#story').scrollIntoView({behavior:'smooth'})
$('#allprompts').onclick=()=>copy(shots.map(s=>s.name+'\n'+window.VILLA_RENDER_PROMPTS[s.id]+'\n'+window.VILLA_IMG2IMG_PROMPTS[s.id]).join('\n\n'))
function gallery(){
 const cats=['Todas',...new Set(shots.map(s=>s.category))]
 $('#filters').innerHTML=buttons(cats.map(c=>[c,c]),'cat',category)
 $('#galleryGrid').innerHTML=shots.map((s,i)=>category==='Todas'||category===s.category?`<button data-shot="${i}"><figure><img loading="lazy" src="${s.file}" alt="${s.name}"></figure><span><small>${num(i+1)}</small>${s.name}${icon('ArrowUpRight')}</span></button>`:'').join('')
 paint()
}
function lightbox(i,compare=false){
 comparing=compare;shot=(i+shots.length)%shots.length
 const s=shots[shot]
 popup(`<div class="comparison"><img src="${s.file}" alt="${s.name}">${compare?`<img id="compimg" src="${s.ref}" alt="Referencia 3D"><input type="range" id="reveal" min="0" max="100" aria-label="Comparar 3D e imagen"><b>${icon('MoveHorizontal')}</b><span class="tag">Visor 3D</span><span class="tag">Render IA</span>`:''}</div>
 <div class="lightbar"><div class="actions"><button data-next="-1" aria-label="Anterior">${icon('ChevronLeft')}</button>${num(shot+1)} / 24<button data-next="1" aria-label="Siguiente">${icon('ChevronRight')}</button><strong>${s.name}</strong></div>
 <div class="actions">${[0,18,1,19].includes(shot)?'<button class="ghost" data-pair="'+([0,18].includes(shot)?'south':'pool')+'">'+([0,18].includes(shot)?'Día y noche':'Rojo y azul')+'</button>':''}<button class="ghost" id="compare">${icon('MoveHorizontal')}${compare?'Ocultar 3D':'Comparar'}</button>
 <button class="cream" data-view="${shot}">${icon('Box')}Ver en 3D</button><button class="ghost" data-walk="${s.roomId==='ext_front'?'entry':s.camId==='p0_kitchen'?'p0_kitchen':s.roomId}">${icon('Footprints')}Pasear</button></div></div>
 <details><summary>${s.category} &nbsp; · &nbsp; Ficha, descargas y prompts</summary><div>${s.desc}
 <div class="actions"><a download href="${s.file}">${icon('Download')}Imagen</a><a download href="${s.ref}">${icon('Download')}Ref. 3D</a><button data-copy="text">Prompt de texto</button><button data-copy="img">Prompt con referencia</button></div></div></details>`,'view')
 if(compare)$('#reveal').oninput=e=>$('.comparison').style.setProperty('--reveal',e.target.value+'%')
 $('#compare').onclick=()=>lightbox(shot,!compare)
}
function compareFurniture(index){
 const n=collectionViews.length,i=(index+n)%n,v=collectionViews[i]
 popup(`<div class="comparison"><img src="./looks/full-${v.key}.jpg" alt="Mobiliario actual"><img id="compimg" src="./looks/base-${v.key}.jpg" alt="Mobiliario anterior">
 <input type="range" id="reveal" min="0" max="100" aria-label="Comparar mobiliario anterior y actual"><b>${icon('MoveHorizontal')}</b>
 <span class="tag">Antes</span><span class="tag">Ahora</span></div>
 <div class="lightbar"><div class="actions"><button data-look="${i-1}" aria-label="Anterior">${icon('ChevronLeft')}</button>${num(i+1)} / ${n}<button data-look="${i+1}" aria-label="Siguiente">${icon('ChevronRight')}</button><strong>${v.label}</strong></div>
 <button class="cream" data-cam="${v.id}">${icon('Box')}Ver en 3D</button></div>`,'view furnishing')
 modal.dataset.current=String(i)
 $('#reveal').oninput=e=>$('.comparison').style.setProperty('--reveal',e.target.value+'%')
}

async function ensure(){
 if(ready)return
 $('#loader').hidden=false
 try{
  boot??=import('./stage.js').then(async({Stage})=>{
   stage=new Stage(canvas);await stage.init()
   walk=new Walk(stage);ready=true
   if(new URLSearchParams(location.search).has('test'))Object.assign(window,{stage,walk,doors,rooms,shots})
  })
  await boot
 }catch(err){
   console.error(err);boot=null;finish('home');toast('No se pudo iniciar el visor. Comprueba WebGL 2 y la aceleración gráfica.');throw err
 }finally{$('#loader').hidden=true}
}
function toggleFull(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().catch(()=>toast('Pantalla completa no disponible'))}
$('#full').onclick=toggleFull
document.onfullscreenchange=()=>{$('#full').innerHTML=icon(document.fullscreenElement?'Minimize':'Maximize');paint()}
$('#sound').innerHTML=icon('VolumeX')
$('#sound').onclick=async()=>{
 await ensure();await walk.audio.toggle();sound=walk.audio.enabled;walk.audio.show(!$('#viewer').hidden);$('#sound').innerHTML=icon(sound?'Volume2':'VolumeX')
 $('#sound').title=sound?'Silenciar':'Activar sonido';paint();toast(sound?'Sonido espacial activado':'Sonido desactivado')
}
function release(){
 if(document.pointerLockElement)document.exitPointerLock()
 document.body.classList.remove('locked')
 walk?.keys.clear()
}
function closePanel(){card='';panel.hidden=true;panel.innerHTML=''}
async function navigate(next,arg){
 if(photoBusy)return
 release();closePanel()
 if(modal.open)modal.close()
 playing=false;window.scrollTo(0,0)
 if(next==='gallery')gallery()
 if(next==='brief')renderBrief(arg)
 finish(next)
 $('#nav .selected')?.scrollIntoView({block:'nearest',inline:'nearest'})
 if(ready)walk.audio.show(!$('#viewer').hidden)
  if(!['home','gallery','brief'].includes(next)){
   await ensure()
   if(mode!==next)return
   if(next==='plans'){renderPlan();return}
   stage.resize()
   stage.walking=next==='walk'
   stage.controls.enabled=next==='explore'
   stage.section(100,100);stage.floor('all')
   if(mode==='explore'){
    const s=typeof arg==='number'?shots[arg]:null
    if(s){stage.state.blue=s.id==='r20';await stage.sky(s.time,false)}
    if(mode!==next)return
    stage.cameraTo(s?.camId||arg||'ext_front')
   }else if(mode==='walk'){
    stage.camera.fov=65;stage.camera.updateProjectionMatrix();walk.go(arg)
    map.hidden=true;walk.step(0)
   }else{tourTo(0);playing=true}
   hud();stage.invalidate()
 }
}
function tourTo(i){
 chapter=(i+routes.length)%routes.length;elapsed=0
 const s=shots[routes[chapter]]
 stage.cameraTo(s.camId);stage.sky(s.time,false);stage.state.blue=s.id==='r20'
 if(mode==='tour')hud()
}
function hud(){
 const page=$('#vui'),t=mode==='tour',w=mode==='walk'
 const fa=(a,ico,title)=>`<button title="${title}" aria-label="${title}" data-panel="${a}" class="${a===card?'selected':''}">${icon(ico)}</button>`
 const caption=(k,title)=>`<div class="caption"><div class="kicker">${k}</div><strong id="here">${title}</strong></div>`
 page.className=t?'tour':''
 if(t){
   const s=shots[routes[chapter]]
   page.innerHTML=caption(num(chapter+1)+' &nbsp; / &nbsp; '+num(routes.length)+' &nbsp; — &nbsp; '+s.category,s.name)+`<div class="dock"><button data-chapter="-1" title="Anterior">${icon('ChevronLeft')}</button>
   <button id="pause" title="Reproducir o pausar">${icon(playing?'Pause':'Play')}</button><button data-chapter="1" title="Siguiente">${icon('ChevronRight')}</button>
   <span class="sep"></span>${fa('chapters','Grid2x2','Capítulos')}<button data-walk="${s.roomId==='ext_front'?'entry':s.camId==='p0_kitchen'?'p0_kitchen':s.roomId}">${icon('Footprints')}Pasear</button></div><div class="tourProgress"><div></div></div><div id="curtain"></div>`
   $('#pause').onclick=()=>{playing=!playing;hud()}
 }else{
   const cam=getCam(stage.view)
   page.innerHTML=caption(w?'Paseo libre':labels[stage.zone]||'Vista 3D',w?(walk.room?.short||'Exterior'):clean(cam?.label||'Vista libre'))+
   `<div class="float">${fa('places','Navigation','Ir a una estancia')}${fa('furniture','Armchair','Mobiliario y materiales (B)')}${fa('smart','SlidersHorizontal','Domótica y ambientes')}${fa('windows','Blinds','Ventanas, persianas y cortinas (V)')}${!w?fa('levels','Layers','Plantas y secciones'):fa('map','Map','Minimapa (M)')}${fa('camera','Camera','Fotografía 4K')}${fa('help','CircleHelp','Ayuda')}</div>`+
   (w?`<div class="dock"><button data-here="1">${icon('Info')}Ficha</button><span class="sep"></span><button id="lock">${icon('Footprints')}Clic para caminar</button><span class="sep"></span><button data-panel="help">WASD · Moverse &nbsp; E · Usar &nbsp; Esc · Salir</button></div>`:
   `<div class="dock">${buttons(times,'time',stage.time)}<span class="sep"></span><button data-walk="${['drone','ext_front','ext_east','ext_west'].includes(stage.view)?'entry':stage.view==='p0_kitchen'?'p0_kitchen':cam?.roomId||rooms.find(r=>r.camId===stage.view)?.id||shots.find(s=>s.camId===stage.view)?.roomId||'entry'}">${icon('Footprints')}Entrar</button></div>`)
   if(w)$('#lock').onclick=lock
 }
 paint()
}
function lock(){
 if(mode!=='walk'||modal.open||photoBusy)return
 closePanel()
 try{canvas.requestPointerLock()?.catch(()=>toast('Mantén pulsado el ratón para mirar y usa WASD.'))}catch{toast('Arrastra para mirar')}
}
let mapFloor=''
function updateMap(){
 if(map.hidden)return
 if(mapFloor!==walk.floor||!map.firstChild){
  mapFloor=walk.floor;map.replaceChildren(plan(mapFloor,false,null,true))
  $('#map svg').insertAdjacentHTML('beforeend','<g id="pin"><circle r="19" fill="#222f36" stroke="white" stroke-width="4"/><path d="M-9 8 L0 -13 9 8 0 5Z" fill="#fff"/></g>')
 }
 $('#pin').setAttribute('transform',`translate(${40+walk.p.x*24} ${40+Math.min(34.85,walk.p.z)*24}) rotate(${-walk.yaw*180/Math.PI})`)
}
function panels(id){
 if(id==='map'){map.hidden=!map.hidden;updateMap();return}
 if(card===id){closePanel();hud();return}
 if(id==='mood'){
   const r=mode==='walk'?walk.room?.id:getCam(stage.view)?.roomId||rooms.find(r=>r.camId===stage.view)?.id
   lightRoom=r||'ext'
   screenRoom=televisions.some(([k])=>k===r)?r:'p0_living'
 }
 if(id==='windows')openingRoom=mode==='walk'?walk.room?.id:getCam(stage.view)?.roomId||rooms.find(r=>r.camId===stage.view)?.id
 card=id;panel.hidden=false;panel.scrollTop=0;fill();hud()
}
function fill(){
 const s=stage.state,idx=card
 let html='',title=''
 const h=t=>'<h4>'+t+'</h4>',row=(a,k,v,list=false)=>'<div class="options '+(list?'list':'')+'">'+buttons(a,k,v)+'</div>'
 const toggle=(label,k,v)=>`<button data-toggle="${k}" class="${v?'selected':''}">${label}<small>${v?'SÍ':'NO'}</small></button>`
 const sel=(id,arr)=>`<select id="${id}" aria-label="${id}">${arr.map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}</select>`
 const range=(id,label,v,min=0,max=100)=>`<label>${label}<output id="${id}Value">${v}</output></label><input id="${id}" type="range" min="${min}" max="${max}" value="${v}">`
 if(idx==='places'){
   title='Estancias'
   html=mode==='walk'?'<button class="cream" data-walk="entry">Volver a la entrada</button>':row([['ext_front','Sur'],['ext_pool','Norte'],['ext_east','Este'],['ext_west','Oeste'],['drone','Vista aérea']],'cam',stage.view)
   if(mode==='explore')html+='<button class="cream go-furniture" data-panel="furniture">Mobiliario y materiales</button>'
   if(mode==='explore')html+=h('Detalles de la casa')+row(details.map(v=>[v.id,v.label]),'cam',stage.view,true)
   for(const f of floors)html+=h(labels[f])+row(rooms.filter(r=>r.floor===f).map(r=>[r.id,r.short]),'room',walk?.p&&mode==='walk'?walk.room?.id:null,true)
   if(mode==='explore')html+=h('Encuadres')+row(views.filter(v=>!details.includes(v)&&!collectionViews.includes(v)).map(v=>[v.id,clean(v.label)]),'cam',stage.view,true)
 }else if(idx==='furniture'){
   title='Mobiliario'
   const current=collectionViews.findIndex(v=>v.id===stage.view)
   html=`<button class="cream look-change" data-look="${Math.max(0,current)}">Comparar antes y ahora</button>
    <div class="look-grid">${collectionViews.map(v=>{
      const [room,subject]=v.label.split(' · ')
      return `<button data-cam="${v.id}" aria-pressed="${v.id===stage.view}"><img width="260" height="169" loading="lazy" src="./looks/full-${v.key}.jpg" alt=""><span><small>${room}</small>${subject}</span></button>`
    }).join('')}</div>
    <p>Catálogo local con más de 130 modelos 3D (BlenderKit CC0, Poly Haven, Khronos) y texturas PBR 2K (ambientCG). <a href="./collection/CREDITOS.txt" target="_blank" rel="noopener">Autores y licencias</a></p>`
 }else if(idx==='windows'){
   title='Ventanas y cortinas'
   const fabrics=stage.models.animatedShades
   const list=rooms.filter(r=>stage.apertures.some(a=>a.room===r.id))
   if(!list.some(r=>r.id===openingRoom))openingRoom='p0_living'
   const zone=openingRoom,group=stage.apertures.filter(w=>w.room===zone)
   const state=(text,k,on,a,b)=>`<button data-toggle="${k}" aria-pressed="${on}" class="${on?'selected':''}">${text}<small>${on?a:b}</small></button>`
   html=sel('estancia',list.map(r=>[r.id,labels[r.floor]+' · '+r.short]))
   if(group.some(w=>w.shades.length))html+=h('Toda la estancia')+'<div class="options list">'+state('Persianas y cortinas','zone/'+zone,group.every(d=>d.shades.every(i=>s.shades[i]??s.shade)),'Cerradas','Cerrar')+'</div>'
   for(const w of group){
     const key=w.sliding?'door/'+doors.indexOf(w):'window/'+stage.windows.indexOf(w)
     const same=group.filter(k=>k.face===w.face)
     html+=h(w.face+(same.length>1?' '+(same.indexOf(w)+1):'')+' · '+(w.b-w.a).toFixed(2).replace('.',',')+' m')+'<div class="options list">'+
       state(w.sliding?'Corredera':'Ventana',key,w.open,'Abierta','Cerrada')+
       w.shades.map(i=>state(fabrics[i].kind==='blind'?'Persiana':'Cortina','shade/'+i,s.shades[i]??s.shade,'Cerrada','Abierta')).join('')+'</div>'
   }
   html+='<p>Al abrir una hoja se recogen sus persianas y cortinas. Al bajarlas, la hoja se cierra.</p>'
 }else if(idx==='mood'){
   title='Luz y pantallas'
   const tv=s.tvs[screenRoom]??s.power.tv,tone=s.tones[lightRoom]||neutral
   const current=s.screens[screenRoom]??s.screen
   html='<button class="under" data-panel="smart">Volver a domótica</button>'+
   h('Iluminación por zona')+sel('luzZona',[['ext','Fachada y jardín'],...rooms.map(r=>[r.id,r.short])])+
   '<div class="options list">'+toggle('Luz de esta zona','room/'+lightRoom,stage.roomLight(lightRoom))+'</div>'+
   '<div class="options tints">'+Object.entries(themes).map(([k,[t,col]])=>`<button data-tone="${k}" aria-pressed="${tone.key===k}" class="${tone.key===k?'selected':''}"><i style="background:${col}"></i>${t}</button>`).join('')+'</div>'+
   range('dimmer','Intensidad (%)',tone.level,5,120)+
   h('Pantalla OLED')+sel('pantalla',televisions)+
   '<div class="options list">'+toggle('Televisor','tv/'+screenRoom,tv)+'</div>'+
   h('Arte en movimiento')+row(motion,'program',current)+
   h('Fotografía')+row([['coast','Mediterráneo'],['18','Fachada'],['19','Piscina'],['20','Aérea']],'program',current)+
   sel('fotoTv',[['','Elegir otra foto de la galería'],...shots.map((s,i)=>[i,(i+1)+' · '+s.title])])+
   '<p>Cada pantalla guarda su selección durante la visita. Las escenas recuperan el color y la intensidad originales.</p>'
 }else if(idx==='smart'){
   title='Domótica'
   const fabrics=stage.models.animatedShades
   const zones=[...new Set(fabrics.map(o=>o.room))]
   html='<button class="cream" data-panel="mood">Luz y pantallas · T</button>'+h('Escenas')+row(scenes.map((s,i)=>[i,s]),'scene',scene)+h('Luz natural')+row(times,'time',stage.time)+h('Mezcla de sonido')+'<button class="under" data-audio="1">'+(sound?'Silenciar':'Activar sonido espacial')+'</button>'+
   Object.entries({volume:'General',steps:'Pasos',effects:'Mecanismos y equipos',music:'Música',ambient:'Ambiente'}).map(([k,t])=>range('mix-'+k,t,walk.audio.gain[k])).join('')+h('Vivienda')+
   '<div class="options list">'+toggle('Iluminación general','lights',s.lights)+toggle('Cerrar persianas y cortinas','shade',fabrics.every((v,i)=>s.shades[i]??s.shade))+toggle('Portón exterior abierto','gate',s.gate)+toggle('Garaje abierto','garage',s.garage)+toggle('Piscina en azul','blue',s.blue)+Object.entries(devices).map(([k,t])=>toggle(t,k,s.power[k])).join('')+'</div>'+
   h('Todas las pantallas OLED')+row([['coast','Mediterráneo'],['18','Fachada'],['19','Piscina'],['20','Aérea']],'channel',Object.values(s.screens).some(k=>k!==s.screen)?'':s.screen)+
   '<div class="options list">'+televisions.map(([id,t])=>toggle('TV · '+t,'tv/'+id,s.tvs[id]??s.power.tv)).join('')+'</div>'+
   h('Iluminación por zona')+'<div class="options list">'+toggle('Fachada y jardín','room/ext',stage.roomLight('ext'))+rooms.map(r=>toggle(r.short,'room/'+r.id,stage.roomLight(r.id))).join('')+'</div>'+
   h('Cerrar por estancia')+'<div class="options list">'+zones.map(k=>toggle(getRoom(k).short,'zone/'+k,fabrics.every((v,i)=>v.room!==k||(s.shades[i]??s.shade)))).join('')+'</div>'+
   h('Persianas y cortinas')+'<div class="options list">'+stage.models.animatedShades.map((v,i)=>{
    return toggle((v.kind==='blind'?'Persiana':'Cortina')+' '+(i+1)+' · '+getRoom(v.room).short,'shade/'+i,s.shades[i]??s.shade)
   }).join('')+'</div>'+h('Abrir o cerrar')+'<div class="options list">'+doors.map((d,i)=>toggle((labels[d.floor]||'Calle')+' · '+d.label+' '+(i+1),'door/'+i,d.open)).join('')+'</div>'
 }else if(idx==='levels'){
   title='Arquitectura'
   html=row([['all','Villa completa'],...['roof',...floors].map(k=>[k,labels[k]])],'level',stage.zone)+h('Secciones')+range('clipX','Oeste a este',stage.clip[0],1)+range('clipZ','Norte a sur',stage.clip[1],1)+'<button class="under" data-level="all">Restablecer vista</button>'
 }else if(idx==='camera'){
   title='Fotografía'
   html=range('lens','Campo de visión',Math.round(stage.camera.fov),28,86)+h('Captura instantánea')+row([['hd','HD'],['4k','4K PNG']],'snap')+h('Trazado de rayos · 4K')+
   '<p>Rebotes físicos (6), conservación de madera real y filtro bilateral antirruido. Usa 8 para probar encuadre y 32–96 para fotografía final. Pulsa Esc para cancelar.</p>'+sel('samples',[[8,'8 muestras · Prueba rápida'],[32,'32 muestras · Estándar + Denoiser'],[96,'96 muestras · Alta calidad']])+'<div class="options list">'+toggle('Reducción de ruido (Denoiser)','denoise',stage.denoise!==false)+'</div><progress id="photoProgress" max="1" value="0"></progress><p id="stat"></p><button class="cream" id="trace">Renderizar y descargar</button>'
 }else if(idx==='chapters'){
   title='Capítulos';html=row(routes.map((v,j)=>[j,num(j+1)+' · '+shots[v].name]),'route',chapter,true)
 }else{
   title='Controles'
   const profList=[['performance','Rendimiento (PCs modestos)'],['high','Alto'],['ultra','Ultra (RTX 3090)'],['cinematic','Cinemático'],['photo','Fotografía 4K']]
   html='<p>En Explorar, arrastra para girar, usa el botón derecho para desplazar y la rueda para acercarte.</p><div class="help">'+[['WASD','Caminar'],['Mayús','Andar rápido'],['Ratón','Mirar'],['E','Usar o levantarse'],['V','Ventanas y cortinas'],['T','Luz y pantallas'],['B','Mobiliario y materiales'],['M','Minimapa'],['R','Volver a la entrada'],['F','Pantalla completa'],['Esc','Liberar ratón']].map(([key,t])=>'<p><kbd>'+key+'</kbd>'+t+'</p>').join('')+'</div><p>En Pasear, mira hacia una puerta, mueble o aparato y pulsa E cuando aparezca la acción. Sube por el tramo izquierdo de la escalera y gira en el rellano.</p><button class="cream" data-walk="entry">Volver a la calle</button>'+h('Perfil gráfico')+row(profList,'profile',stage.profile,true)+'<p><b>Rendimiento</b> asegura fluidez en PCs modestos; <b>Ultra</b> activa MSAA 2× y GTAO a >60 FPS en RTX 3090.</p><div class="options list">'+toggle('Oclusión y resplandor','post',stage.post)+'</div>'
 }
 panel.innerHTML=`<button class="round close" aria-label="Cerrar panel" data-panel="${card}">${icon('X')}</button><h3>${title}</h3>${html}`
 if(idx==='windows'){
   $('#estancia').value=openingRoom
   $('#estancia').onchange=ev=>{openingRoom=ev.target.value;fill()}
 }
 if(idx==='mood'){
   $('#luzZona').value=lightRoom;$('#pantalla').value=screenRoom
   $('#luzZona').onchange=ev=>{lightRoom=ev.target.value;fill()}
   $('#pantalla').onchange=ev=>{screenRoom=ev.target.value;fill()}
   const program=s.screens[screenRoom]??s.screen
   if(shots[program])$('#fotoTv').value=program
   $('#fotoTv').onchange=ev=>{if(ev.target.value!=='')programTV(ev.target.value)}
 }
 if(idx==='camera')$('#trace').onclick=ev=>{ev.stopPropagation();photo('trace')}
 for(const v of panel.querySelectorAll('input[type=range]'))v.oninput=()=>{
    $('#'+v.id+'Value').textContent=v.value
    if(v.id.startsWith('mix-'))walk.audio.setVolume(v.id.slice(4),+v.value)
    else if(v.id==='dimmer'){
      stage.tint(lightRoom,s.tones[lightRoom]?.key||'original',+v.value)
      s.lamps[lightRoom]=true;scene=-1
      const light=panel.querySelector('[data-toggle="room/'+lightRoom+'"]')
      light.classList.add('selected');light.querySelector('small').textContent='SÍ'
    }
    else if(v.id==='lens'){stage.camera.fov=+v.value;stage.camera.updateProjectionMatrix()}
    else stage.section($('#clipX').value,$('#clipZ').value)
 }
 paint()
}

async function programTV(key){
 const room=screenRoom
 stage.state.tvs[room]=true;scene=-1
 try{await stage.setScreen(key,shots[key]?.file,room)}
 catch{toast('No se pudo abrir la fotografía')}
 if(card)fill()
}

function toggle(k){
 const s=stage.state,[key,part]=k.split('/')
 if(key==='post')stage.post=!stage.post
 else if(key==='denoise')stage.denoise=stage.denoise===false?true:false
 else if(key==='tv'&&part)s.tvs[part]=!(s.tvs[part]??s.power.tv)
 else if(key==='tv'){s.tvs={};s.power.tv=!s.power.tv}
 else if(key==='room')s.lamps[part]=!stage.roomLight(part)
 else if(key==='zone'){
   const fabrics=stage.models.animatedShades
   const closed=fabrics.every((v,i)=>v.room!==part||(s.shades[i]??s.shade))
   fabrics.forEach((v,i)=>{if(v.room===part)stage.setShade(i,!closed)})
 }
 else if(key==='door')stage.setDoor(doors[part],!doors[part].open)
 else if(key==='window')stage.setDoor(stage.windows[part],!stage.windows[part].open)
 else if(key==='shade'&&part)stage.setShade(+part,!(s.shades[part]??s.shade))
 else if(key==='shade'){
   s.shade=!stage.models.animatedShades.every((v,i)=>s.shades[i]??s.shade)
   s.shades={}
   if(s.shade)for(const d of stage.apertures)if(d.shades.length)stage.setDoor(d,false)
 }
 else if(k in s.power)s.power[k]=!s.power[k]
 else{
  s[k]=!s[k]
  if(k==='lights')s.lamps={}
 }
 scene=-1;stage.invalidate();fill()
}
let scale=1,tx=0,ty=0
function renderPlan(){
 const el=$('#plans'),grid=floor==='grid',ro=floor==='roof'
 const ids=grid?floors:[floor],f=floor==='plot'?'f0':floor
 const list=rooms.filter(r=>r.floor===f)
 const room=getRoom(current)
 const img=room&&shots.findIndex(s=>s.id===room.renderId)
 const overall=floor==='plot'?0:list.filter(r=>!r.isExt).reduce((a,r)=>a+square(r),0)
 const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:2})
 const area=square
 el.innerHTML=`<div class="row"><h2>Planos <em>de planta</em></h2><div class="actions">
 <button class="pill ${technical?'':'selected'}" data-style="home">Amueblado</button><button class="pill ${technical?'selected':''}" data-style="technical">Técnico</button>
 <button class="pill" data-export="svg">${icon('Download')} SVG</button><button class="pill" data-export="pdf">${icon('Download')} PDF</button></div></div>
 <div class="tabs">${buttons(['plot',...floors,'roof','grid'].map(k=>[k,labels[k]]),'floor',floor)}</div>
 <div class="planArea"><div id="board" class="${grid?'grid':''}"></div><div id="zoom"><button data-zoom="1.25" title="Ampliar">${icon('Plus')}</button><button data-zoom=".8" title="Reducir">${icon('Minus')}</button><button data-zoom="0" title="Centrar">${icon('RotateCcw')}</button></div>
 <aside id="planInfo">${room?`
 <img src="${img>=0?shots[img].file:'./refs/'+room.id+'.jpg'}" alt="">
 <div class="kicker">${labels[room.floor]} &nbsp; / &nbsp; ${fmt(area(room))} m²</div>
 <h3>${room.name}</h3>
 <p>${room.summary.replace(/^[\d,.]+ m²( ampliados)?[ :,]*/,'').replace(/^./,x=>x.toUpperCase())}</p>
 <div class="actions"><button class="ink" data-cam="${room.camId}">${icon('Box')}Ver 3D</button><button class="under" data-walk="${room.id}">Pasear ${icon('Footprints')}</button><button class="under" data-spec="${room.id}">Ficha</button>${img>=0?`<button data-shot="${img}" class="under">Ver render</button>`:''}</div>`:
 `<img src="${shots[20].file}" alt="Vista aérea"><div class="kicker">Villa Sitges Voladizo</div><h3>${labels[floor]}</h3>
 <p>${ro?'Cubierta blanca con dos filas de siete paneles fotovoltaicos. La pérgola de lamas se abre sobre el solárium este.':grid?'Selecciona una estancia para abrir su planta y entrar en el visor.':'Jardín norte con piscina, porche y jacuzzi. La entrada peatonal y el acceso al garaje dan a la calle sur.'}</p>
 <button class="ink" data-level="${ro?'roof':'all'}">Explorar en 3D</button>`}
 <small>${overall>0?'Suma de zonas interiores de la planta, incluida la escalera · '+fmt(overall)+' m². ':''}Medidas de modelo orientativas. Plano conceptual.</small></aside></div>`
 const board=$('#board')
 for(const id of ids)board.append(plan(id,technical,current))
 let drag
 board.onwheel=ev=>{ev.preventDefault();zoom(ev.deltaY>0?.89:1.12)}
 board.onpointerdown=ev=>{drag={x:ev.clientX-tx,y:ev.clientY-ty,start:ev.clientX,startY:ev.clientY}}
 board.onpointermove=ev=>{
   if(!drag||!ev.buttons||scale<=1)return
   tx=ev.clientX-drag.x;ty=ev.clientY-drag.y;transform()
 }
 board.onpointerup=ev=>{if(drag&&Math.hypot(drag.start-ev.clientX,drag.startY-ev.clientY)>5)board.dataset.pin='yes';drag=null}
 board.onclick=ev=>{if(board.dataset.pin){delete board.dataset.pin;ev.stopPropagation()}}
 board.onkeydown=ev=>{if(ev.key==='Enter')ev.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 transform();paint()
}
function zoom(v){scale=v?Math.max(1,Math.min(5,scale*v)):1;if(scale===1)tx=ty=0;transform()}
function transform(){for(const el of $$('#board>svg'))el.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`}
async function downloadPlan(type){
 const ids=floor==='grid'&&type==='pdf'?['plot',...floors,'roof']:floor==='grid'?floors:[floor]
 const exportSvg=id=>{
  const svg=plan(id,technical)
  svg.setAttribute('width',800);svg.setAttribute('height',896)
  return svg
 }
 if(type==='svg'){
  let out=exportSvg(ids[0])
  if(ids.length>1){
   out=document.createElementNS('http://www.w3.org/2000/svg','svg')
   out.setAttribute('viewBox','0 0 1600 1792')
   ids.forEach((v,i)=>{const a=exportSvg(v);a.setAttribute('x',i%2*800);a.setAttribute('y',Math.floor(i/2)*896);out.append(a)})
  }
  save('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(out)),'Villa-'+floor+'.svg')
 }else{
  const {jsPDF}=await import('jspdf');await import('svg2pdf.js')
  const pdf=new jsPDF({orientation:'portrait',unit:'mm',format:'a3'})
  for(const [i,id] of ids.entries()){
   if(i)pdf.addPage()
   const copper='#785337',ink='#242923',level=floors.includes(id)?(base(id)>0?'+':'')+base(id).toFixed(2).replace('.',',')+' m':id==='roof'?'+10,45 m':'1.020 m²'
   pdf.setTextColor(copper);pdf.setFont('helvetica','bold');pdf.setFontSize(10)
   pdf.text('VILLA SITGES    /    VOLADIZO',15.17,14)
   pdf.text((technical?'TÉCNICO':'AMUEBLADO')+'     /     '+num(i+1)+'   DE   '+num(ids.length),281.83,14,{align:'right'})
   pdf.setFont('times','normal');pdf.setTextColor(ink);pdf.setFontSize(27);pdf.text(labels[id],15.17,26)
   pdf.setFont('helvetica','normal');pdf.setFontSize(13);pdf.text(level,281.83,26,{align:'right'})
   pdf.setLineWidth(.25);pdf.setDrawColor('#baa78d');pdf.line(15.17,30,281.83,30)
   const svg=exportSvg(id)
   pdf.saveGraphicsState()
   await pdf.svg(svg,{x:15.167,y:34,width:800/3,height:896/3})
   pdf.restoreGraphicsState();pdf.setLineWidth(.18);pdf.setLineDashPattern([],0)
   const list=rooms.filter(r=>r.floor===(id==='plot'?'f0':id)&&(id!=='plot'||r.isExt))
   pdf.setFont('helvetica','bold');pdf.setFontSize(10);pdf.setTextColor(copper)
   pdf.text(id==='roof'?'CUBIERTA SOLAR':id==='plot'?'ZONAS EXTERIORES':'SUPERFICIES DEL MODELO',15.17,342)
   pdf.setFont('helvetica','normal');pdf.setTextColor(ink);pdf.setFontSize(10)
   if(id==='roof')pdf.text('Dos filas de siete paneles fotovoltaicos. Pérgola de lamas sobre el solárium este.',15.17,352)
   list.forEach((r,j)=>{
     const x=15.17+(j%3)*91.5,y=352+Math.floor(j/3)*8.5
     pdf.text(r.short,x,y);pdf.text(square(r).toFixed(2).replace('.',',')+' m²',x+83.4,y,{align:'right'})
     pdf.setDrawColor('#ded7c9');pdf.line(x,y+2.55,x+83.4,y+2.55)
   })
   const note=({'f-1':'Sala técnica a -4,35 m bajo el vaso. El acceso escalonado salva 1,35 m desde el gimnasio.',f0:'Cocina, comedor y salón forman un único ambiente. La piscina incluye el jacuzzi.',f1:'El balcón norte comunica con gaming e invitados. El baño privado queda entre ambas estancias.',f2:'El dormitorio se abre al este. El paño norte es ciego y las dos puertas del sur flanquean el cabecero.',plot:'La línea de fachada se refiere a la planta baja. Acceso peatonal y de vehículos desde la calle sur.',roof:'La geometría de cubierta es orientativa. Confirmar sombras y espacios de mantenimiento.'})[id]
   pdf.text(note,15.17,390)
   pdf.setDrawColor('#baa78d');pdf.line(15.17,396,281.83,396)
   pdf.setFontSize(9);pdf.setTextColor(copper);pdf.text('Plano conceptual   /   Medidas orientativas en metros',15.17,404)
   pdf.text('Escala gráfica   /   A3 sin ajustar   /   1 : 125',281.83,404,{align:'right'})
  }
  pdf.save('Villa-'+floor+'.pdf')
 }
}
let cancel=false
async function photo(kind){
 if(photoBusy){cancel=true;return}
 photoBusy=true;cancel=false
 stage.controls.enabled=false
 const status=$('#stat'),trace=$('#trace'),meter=$('#photoProgress')
 try{
  if(kind==='trace')trace.textContent='Cancelar'
  status.textContent='Preparando la captura…'
  const {capture}=await import('./photo.js')
  const file=await capture(stage,kind,+$('#samples').value,(v,msg)=>{status.textContent=msg;meter.value=v},()=>cancel,{denoise:stage.denoise!==false})
  if(file&&!cancel){
    const url=URL.createObjectURL(file)
    save(url,'Villa-Sitges-'+kind+'.png')
    setTimeout(()=>URL.revokeObjectURL(url),40000)
    status.textContent='Captura guardada';meter.value=1
  }else{status.textContent='Captura cancelada';meter.value=0}
 }catch(err){
   console.error(err);status.textContent='Render no disponible. Usa la captura instantánea 4K.'
 }finally{
  stage.resize();stage.controls.enabled=mode==='explore';stage.invalidate()
  trace.textContent='Renderizar y descargar';photoBusy=false
 }
}
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('button,[data-room]')
 if(!b)return
 if(photoBusy)return
 const d=b.dataset
 if(d.pair||d.spec)await navigate('brief',d.pair||d.spec)
 else if(d.specplan){
   current=d.specplan;floor=getRoom(current).floor;scale=1;tx=ty=0;await navigate('plans')
 }else if(d.here)await navigate('brief',walk.room?.id)
 else if(d.go)await navigate(d.go)
 else if(d.slide)heroSlide(slide+ +d.slide)
 else if(d.page)heroSlide(+d.page)
 else if(d.look!==undefined)compareFurniture(+d.look)
 else if(d.shot)lightbox(+d.shot)
 else if(d.next)lightbox(shot+ +d.next,comparing)
 else if(d.cat){category=d.cat;gallery()}
 else if(d.copy){
  await copy((d.copy==='img'?window.VILLA_IMG2IMG_PROMPTS:window.VILLA_RENDER_PROMPTS)[shots[shot].id]);b.textContent='Copiado'
 }else if(d.walk)await navigate('walk',d.walk)
 else if(d.view)await navigate('explore',+d.view)
 else if(d.cam)await navigate('explore',d.cam)
 else if(d.audio){await $('#sound').onclick();fill()}
 else if(d.panel)panels(d.panel)
 else if(d.scene){preset(stage,+d.scene);scene=+d.scene;fill();hud()}
 else if(d.tone){
   stage.state.lamps[lightRoom]=true;scene=-1
   stage.tint(lightRoom,d.tone,stage.state.tones[lightRoom]?.level||100)
   fill()
 }
 else if(d.program)await programTV(d.program)
 else if(d.channel){await stage.setScreen(d.channel,shots[d.channel]?.file);if(card)fill()}
 else if(d.time){stage.sky(d.time);hud();if(card)fill()}
 else if(d.toggle)toggle(d.toggle)
 else if(d.level){
  if(mode!=='explore')await navigate('explore')
  const y=d.level==='roof'?10.45:base(d.level)
  if(d.level==='all'){stage.cameraTo('ext_front');stage.section(100,100)}
  else{stage.cameraTo({id:'drone',pos:[15,y+34,22],target:[15,y,17]});stage.floor(d.level)}
  hud();if(card)fill()
 }else if(d.room){
  const r=getRoom(d.room)
  if(mode==='plans'){if(floor==='grid'){floor=r.floor;scale=1;tx=ty=0}current=d.room;renderPlan()}
  else if(mode==='walk')navigate('walk',d.room)
  else navigate('explore',r.camId)
 }else if(d.floor){
   floor=d.floor;current=({'f-1':'bm_games',f0:'p0_living',f1:'p1_gaming',f2:'p2_master'})[floor];scale=1;tx=ty=0;renderPlan()
 }else if(d.style){technical=d.style==='technical';renderPlan()}
 else if(d.export)downloadPlan(d.export)
 else if(d.zoom)zoom(+d.zoom)
 else if(d.chapter)tourTo(chapter+ +d.chapter)
 else if(d.route){closePanel();tourTo(+d.route)}
 else if(d.snap)photo(d.snap)
 else if(d.profile){
  stage.setProfile(d.profile)
  if(d.profile==='photo'){panels('camera');toast('Perfil Fotografía 4K listo para trazar rayos')}
  else{fill();toast('Perfil gráfico: '+d.profile.toUpperCase())}
 }
})
canvas.onclick=()=>{if(mode==='walk'&&!document.pointerLockElement)lock()}
document.addEventListener('pointerlockchange',()=>{document.body.classList.toggle('locked',!!document.pointerLockElement);walk?.keys.clear()})
window.addEventListener('mousemove',ev=>{if(mode==='walk'&&ready&&!photoBusy&&(document.pointerLockElement===canvas||ev.target===canvas&&ev.buttons))walk.look(ev.movementX,ev.movementY)})
window.addEventListener('keydown',ev=>{
 const code=ev.code
 if(modal.open){
   if(modal.classList.contains('furnishing')){
     if(ev.target.id!=='reveal'&&['ArrowLeft','ArrowRight'].includes(code))compareFurniture(+modal.dataset.current+(code==='ArrowRight'?1:-1))
     return
   }
   if(modal.classList.contains('view')&&ev.target.id!=='reveal'&&['ArrowLeft','ArrowRight'].includes(code))lightbox(shot+(code==='ArrowRight'?1:-1),comparing)
   return
 }
 if(ev.key==='Escape'){if(photoBusy)cancel=true;else if(card){closePanel();hud()}else release();return}
 if(photoBusy||ev.target.matches('input,textarea,select')||ev.ctrlKey||ev.altKey||ev.metaKey)return
 if(code==='KeyF'&&!ev.repeat)toggleFull()
 if(mode==='home'&&['ArrowLeft','ArrowRight'].includes(code))heroSlide(slide+(code==='ArrowRight'?1:-1))
 if(mode==='tour'&&ready){
  if(code==='Space'){ev.preventDefault();playing=!playing;hud()}
  if(['ArrowLeft','ArrowRight'].includes(code))tourTo(chapter+(code==='ArrowRight'?1:-1))
 }
 if(code==='KeyB'&&!ev.repeat&&ready&&['walk','explore'].includes(mode)){release();panels('furniture');return}
 if(code==='KeyT'&&!ev.repeat&&ready&&['walk','explore'].includes(mode)){release();panels('mood');return}
 if(code==='KeyV'&&!ev.repeat&&ready&&['walk','explore'].includes(mode)){release();panels('windows');return}
 if(mode!=='walk'||!ready||!walk.p)return
 walk.keys.add(code)
 if(ev.repeat)return
 if(code==='KeyM')panels('map')
 if(code==='KeyE'){walk.use();if(card)fill()}
 if(code==='KeyR'){walk.go('entry');toast('De vuelta en la entrada')}
})
window.addEventListener('keyup',ev=>walk?.keys.delete(ev.code))
document.addEventListener('visibilitychange',()=>walk?.audio.show(!document.hidden&&!$('#viewer').hidden))
window.addEventListener('blur',()=>walk?.keys.clear())
window.addEventListener('resize',()=>{if(ready&&!photoBusy)stage.resize()})
function frame(ms){
 requestAnimationFrame(frame)
 const dt=Math.min(.09,(ms-previous)*.001);previous=ms
 if(!ready||photoBusy||$('#viewer').hidden||document.hidden)return
 if(mode==='walk'&&walk.p){
   walk.step(dt)
   const here=$('#here'),label=walk.room?.short||'Exterior'
   if(here&&here.textContent!==label)here.textContent=label
   $('#hint').hidden=!walk.target
   if(walk.target&&$('#hint').textContent!=='E'+walk.target.label())$('#hint').innerHTML='<kbd>E</kbd>'+walk.target.label()
   updateMap()
 }else if(mode==='tour'&&$('.tourProgress')){
   if(playing)elapsed+=dt
   if(elapsed>7.5){
     if(chapter===routes.length-1){playing=false;elapsed=7.5;hud()}else tourTo(chapter+1)
   }
   const t=elapsed/7.5,cam=getCam(shots[routes[chapter]].camId),k=t*t*(3-2*t)
   stage.camera.fov=(cam.fov||56)-6*k;stage.camera.updateProjectionMatrix()
   stage.camera.position.set(cam.pos[0]-15+.16*k,cam.pos[1]-.08*k,cam.pos[2]-17)
   stage.camera.lookAt(cam.target[0]-15,cam.target[1],cam.target[2]-17)
   $('.tourProgress div').style.width=100*(chapter+t)/routes.length+'%'
   $('#curtain').style.opacity=!playing?0:Math.max(0,1-t*15,chapter===routes.length-1?0:1-(1-t)*15)
 }else if(mode==='explore')stage.controls.update()
 if(!walk?.p&&mode==='walk')return
 if(mode!=='walk'&&sound)walk.audio.tick(stage,{x:stage.camera.position.x+15,y:stage.camera.position.y-1.6,z:stage.camera.position.z+17},stage.camera.rotation.y)
 stage.update(dt,ms*.001);stage.draw()
}
requestAnimationFrame(frame);paint()
