import './brief.css'
import {shots,rooms,getRoom,floors,square,base,data} from './site.js'
import {labels} from './villa-2d.js'
import {specs,finishes} from './program.js'
import {front,elevation,n2} from './south.js'
import {$,buttons,paint,icon,num,save} from './ui.js'

const chapters=[['south','Fachada'],['pool','Piscina'],['rooms','34 estancias'],['palette','Materiales'],['program','Criterios y superficies']]
const order=['f0','f-1','f1','f2']
const sorted=order.flatMap(f=>Object.keys(specs).map(getRoom).filter(r=>r.floor===f))
let id='p0_living', model=false, axes=true, chapter='south'
const pairText='Los ejes A y B pasan por el centro del garaje y de la puerta. Las cuatro ventanas se apilan de dos en dos. La última planta se retranquea 1,60 m, por lo que la perspectiva puede desplazar su posición aparente.'
const truth='La imagen de día es la referencia original de Gemini. La nocturna se generó cambiando la iluminación. Para el replanteo conceptual prevalece el alzado. En 3D se aprecia la ventana alta del baño y el acceso peatonal cerrado.'
const decisions=[
 ['Parcela y escala','El esquema parte de 30 × 34 m, con la calle al sur y el jardín al norte. Antes de fijar la planta, contrastar orientación, topografía, retranqueos, alturas y edificabilidad con la parcela que se elija. El mar y el vecindario son ilustrativos.'],
 ['Estructura y agua','Estudiar juntos el gran vano del salón, el balcón norte, la terraza este y la escalera en U. El fondo del vaso llega a −1,95 m y el techo técnico a −1,96 m. El centímetro intermedio es una separación gráfica. Resolver en sección estructura, impermeabilización y mantenimiento.'],
 ['Circulación','Probar a escala las maniobras de los dos coches, los pasos alrededor de las islas y el uso de las puertas. Estudiar una reserva de ascensor entre los cuatro niveles y el acceso sin escalones desde la calle.'],
 ['Confort y sonido','Coordinar la cabina de batería, el croma, el club y el cine con un especialista acústico. Estudiar ventilación silenciosa, control solar, oscurecimiento y climatización por zonas.'],
 ['Energía y control','La propuesta incorpora 14 paneles solares, baterías, aerotermia y dos puntos de recarga. Dimensionar los equipos según uso y espacio de mantenimiento. Definir los circuitos y mandos físicos de cada escena.'],
 ['Interiorismo','Antes de hacer pedidos, preparar muestras de madera, pizarra, textiles y piedra bajo luz de día y artificial. Dibujar los frentes de cocina y vestidor y verificar las medidas de cada mueble con las tomas de electricidad y agua.']
]
const surfaces='Suma de los contornos interiores del modelo por nivel, con escaleras e instalaciones. El balcón y la terraza suman '+n2(data.meta.terraceArea)+' m² adicionales. El dosier inicial citaba 618 m² construidos y 168 m² de terrazas. Las cifras no son equivalentes. El arquitecto deberá calcular las superficies útiles y construidas.'
const limits='Propuesta conceptual para el encargo de arquitectura e interiorismo. Las dimensiones son orientativas. Los renders de IA sirven para ilustrar el ambiente. La posición de los huecos y las cotas se consultan en el modelo, los planos y el alzado.'
const light='Como punto de partida, probar luz cálida regulable de 2.700 K en zonas de descanso y 3.000 K en cocina y baños. Reservar luz técnica ajustable para los estudios. Confirmar las temperaturas con muestras reales.'
const note=t=>'<p class="projectNote">'+t+'</p>'
const head=(k,h)=>'<div class="kicker">'+k+'</div><h3>'+h+'</h3>'
const dimensions=r=>r.id==='ext_pool'?'11,00 × 4,80 + 3,20 × 2,60 m':[r,r.extraRect].filter(Boolean).map(a=>n2(a.w)+' × '+n2(a.d)).join(' + ')+' m'
const plate=r=>num(sorted.indexOf(r)+1)+' / 34 &nbsp; · &nbsp; '+labels[r.floor]+(r.isExt?' &nbsp; · &nbsp; Exterior':'')
const fig=r=>shots.find(s=>r.renderId===s.id)
const ref=r=>fig(r)?.ref||'./refs/'+r.id+'.jpg'
function swatch(k){
 const [title,,image,color]=finishes[k]
 return `<span class="sample sw${k}" title="${title}" style="background-color:${color};${image?'background-image:url(./assets/'+image+'_diff_2k.jpg)':''}"></span>`
}
function info(r){
 const [,codes,intent,lamp,ask]=specs[r.id]
 return `<div class="dims"><strong>${n2(square(r))} m²</strong> ${dimensions(r)}</div>
 <div class="prose"><h4>Distribución y mobiliario</h4><p>${intent}</p><h4>Acabados propuestos</h4>
 <div class="samples">${[...codes].map(k=>'<span>'+swatch(k)+finishes[k][0]+'</span>').join('')}</div>
 <h4>Iluminación</h4><p>${lamp}</p><h4>Por resolver en proyecto</h4><p>${ask}</p></div>`
}
const mainPair=()=>chapter==='pool'?[1,19,'Rojo','Azul']: [0,18,'Día','Noche']
function pair(){
 const pool=chapter==='pool',[i,j,l,r]=mainPair(),k=model?'ref':'file'
 return `<div class="spread"><div class="lightPair">
 <img src="${shots[j][k]}" alt="${shots[j].name}"><img src="${shots[i][k]}" alt="${shots[i].name}">
 <span>${l}</span><span>${r}</span><div><b>${icon('MoveHorizontal')}</b></div>
 <input id="pairSlider" type="range" min="0" max="100" value="50" aria-label="Comparar ${l} y ${r}">
 </div><aside>${head(pool?'Jardín norte · 02':'Acceso sur · 01',pool?'Una piscina, dos luces':'Dos ejes de fachada')}
 <div class="actions">${buttons([['file','Render IA'],['ref','Modelo 3D']],'source',k).replace('class="selected"','class="pill selected"').replace('class=""','class="pill"')}</div>
 <p>${pool?'Arrastra para alternar el color del vaso y del jacuzzi. La piedra volcánica oscura, los cuatro peldaños y la conexión visual con el porche definen el conjunto.':pairText}</p>
 ${note(model?'Las dos capturas salen de la misma cámara del visor. Desliza la línea para comprobar la geometría.':pool?'Los dos renders parten de una misma vista. En el modelo puedes elegir el color en Domótica.':truth)}
 <div class="actions"><button class="ink" data-view="${i}">${icon('Box')}Abrir en 3D</button><button class="under" data-view="${j}">${pool?'Ver en azul':'Vista de noche'} ${icon('ArrowUpRight')}</button></div></aside></div>
 ${pool?'<div class="projectSection">'+head('Instalaciones · Sección de estudio','Bajo el agua')+'<p>'+decisions[1][1]+'</p><div class="actions"><button class="under" data-spec="ext_pool">Ficha de la piscina</button><button class="under" data-spec="bm_tech">Ficha de la depuradora</button></div></div>':south()}`
}
function south(){
 return `<div class="projectSection spread reverse"><div><div class="row">${head('Geometría del modelo','Alzado sur')}<button class="under" id="axes">${axes?'Ocultar':'Mostrar'} ejes y cotas</button></div><div id="frontPlane">${elevation(axes)}</div></div><aside>
 ${head('Ancho × alto · metros','Huecos por eje')}
 <table><thead><tr><th>Eje</th><th>Ubicación</th><th>Dimensiones</th></tr></thead><tbody>${[0,1].flatMap(i=>front.filter(o=>o.column===i)).map(o=>'<tr><td>'+('AB'[o.column])+'</td><td>'+o.name+'</td><td>'+n2(o.w)+' × '+n2(o.h)+'</td></tr>').join('')}</tbody></table>
 ${note('Las distancias horizontales parten del límite oeste de la parcela. El dibujo omite la valla para mostrar los accesos. La torre de vidrio opaco separa los dos ejes del ala este.')}
 <button class="under" id="saveFront">${icon('Download')}Descargar alzado SVG</button></aside></div>`
}
function roomPage(){
 const r=getRoom(id),s=fig(r)
 return `<div class="selectRoom"><button data-step="-1" aria-label="Estancia anterior">${icon('ArrowLeft')}</button><select aria-label="Seleccionar estancia" id="roomChoice">${order.map(f=>'<optgroup label="'+labels[f]+'">'+sorted.filter(z=>z.floor===f).map(z=>'<option value="'+z.id+'" '+(r===z?'selected':'')+'>'+num(sorted.indexOf(z)+1)+' · '+specs[z.id][0]+'</option>').join('')+'</optgroup>').join('')}</select><button data-step="1" aria-label="Estancia siguiente">${icon('ArrowRight')}</button></div>
 <div class="spread roomSpread"><div><img class="roomImage" src="${s&&!model?s.file:ref(r)}" alt="${specs[id][0]}">
 <div class="actions">${s?'<button class="under" data-source="'+(model?'file':'ref')+'">'+icon('SwitchCamera')+(model?'Mostrar render IA':'Mostrar captura 3D')+'</button><button class="under" data-shot="'+shots.indexOf(s)+'">Comparar</button>':'Captura del modelo 3D'}${id==='p0_living'?'<button class="under" data-shot="4">Ver cocina</button>':''}</div>
 </div><aside>${head(plate(r),specs[id][0])}${info(r)}
 <div class="actions"><button class="ink" data-walk="${id}">${icon('Footprints')}Pasear</button><button class="under" data-cam="${r.camId}">Vista 3D</button><button class="under" data-specplan="${id}">Ubicar en plano</button></div>
 </aside></div>`
}
function palette(){
 return '<div class="palette">'+Object.entries(finishes).map(([k,[name,text]])=>'<article>'+swatch(k)+'<div><h4>'+name+'</h4><p>'+text+'</p></div></article>').join('')+'</div>'+note('Muestrario de intención. Los tonos de pantalla y las texturas digitales son orientativos. '+light)
}
const program=()=>`<div class="spread reverse"><div>${head('Encargo inicial','Decisiones abiertas')}<div class="decisions">${decisions.map(([h,t])=>'<article><h4>'+h+'</h4><p>'+t+'</p></article>').join('')}</div></div><aside>
 ${head('30 × 34 m · Parcela de 1.020 m²','Superficies')}
 <table><thead><tr><th>Nivel</th><th>Cota</th><th>Interior</th></tr></thead><tbody>${floors.map(f=>'<tr><td>'+labels[f]+'</td><td>'+n2(base(f))+' m</td><td>'+n2(data.meta.roomAreas[f])+' m²</td></tr>').join('')}<tr><th colspan="2">Suma geométrica</th><th>${n2(Object.values(data.meta.roomAreas).reduce((a,b)=>a+b))} m²</th></tr></tbody></table>
 ${note(surfaces)}${note(limits)}<div class="actions"><button class="under" data-go="plans">Consultar los planos ${icon('ArrowUpRight')}</button><a class="under" href="./Cuadro-estancias.csv" download>${icon('Download')}Cuadro de estancias CSV</a></div></aside></div>`
function body(){
 $('#briefContent').innerHTML=chapter==='rooms'?roomPage():chapter==='program'?program():chapter==='palette'?palette():pair()
 if($('#pairSlider'))$('#pairSlider').oninput=e=>$('.lightPair').style.setProperty('--divide',e.target.value+'%')
 if($('#roomChoice'))$('#roomChoice').onchange=e=>{id=e.target.value;body();$('#roomChoice').focus({preventScroll:true})}
 paint()
}
export function renderBrief(arg){
 chapter=getRoom(arg)?'rooms':arg==='pool'?'pool':'south'
 if(chapter==='rooms')id=arg
 model=false
 const box=$('#brief')
 box.innerHTML=`<div class="row"><div><div class="kicker">Arquitectura e interiorismo &nbsp; / &nbsp; Villa Sitges</div><h2>Cuaderno de <em>proyecto</em></h2></div><a href="./Dosier-Villa-Sitges.pdf" class="ink" download>${icon('Download')}Descargar dosier PDF</a></div>
 <div class="tabs" id="projectTabs"></div><div id="briefContent"></div>`
 const tab=()=>{$('#projectTabs').innerHTML=buttons(chapters,'chapterid',chapter);body()}
 tab()
 box.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(d.chapterid){chapter=d.chapterid;model=false;tab()}
  if(d.source){model=d.source==='ref';body()}
  if(d.step){id=sorted[(sorted.indexOf(getRoom(id))+(+d.step)+sorted.length)%sorted.length].id;body()}
  if(b.id==='axes'){axes=!axes;$('#frontPlane').innerHTML=elevation(axes);b.textContent=(axes?'Ocultar':'Mostrar')+' ejes y cotas'}
  if(b.id==='saveFront'){
   const url=URL.createObjectURL(new Blob([elevation(axes)],{type:'image/svg+xml;charset=utf-8'}))
   save(url,'Villa Sitges - Alzado sur.svg');setTimeout(()=>URL.revokeObjectURL(url),5000)
  }
 }
}
function locator(r){
 const rect=(z,c)=>'<rect x="'+z.x+'" y="'+z.z+'" width="'+z.w+'" height="'+z.d+'" fill="'+c+'" stroke="#514b43" stroke-width=".08"/>'
 return '<svg viewBox="-1 -1 32 36" role="img" aria-label="Ubicación en planta"><rect width="30" height="34" fill="#e1dfd1"/>'+rooms.filter(q=>q.floor===r.floor).map(q=>[q,q.extraRect].filter(Boolean).map(z=>rect(z,r===q?'#96673e':q.isExt?'#cccfb7':'#faf9f4')).join('')).join('')+'</svg>'
}
export function printBook(){
 const printPhoto=(file,label)=>'<figure><img src="'+file+'"><figcaption>'+label+'</figcaption></figure>'
 const page=(name,body,cls='')=>'<section class="sheet '+cls+'"><header><b>VILLA SITGES &nbsp; / &nbsp; VOLADIZO</b><span>'+name+'</span></header>'+body+'<footer><span>Arquitectura e interiorismo &nbsp; · &nbsp; Documento conceptual &nbsp; · &nbsp; Diciembre 2026</span><strong></strong></footer></section>'
 const index=order.map(f=>'<section><h4>'+labels[f]+'</h4>'+sorted.filter(z=>z.floor===f).map(z=>'<div class="toc"><span>'+specs[z.id][0]+'</span><b>'+num(sorted.indexOf(z)+8)+'</b></div>').join('')+'</section>').join('')
 const pages=[
 '<section class="sheet bookCover"><img src="'+shots[18].file+'"><div><div class="kicker">Programa de vivienda &nbsp; / &nbsp; Costa de Barcelona</div><h1>Villa Sitges <em>Voladizo</em></h1><p>Arquitectura e interiorismo &nbsp; · &nbsp; Diciembre de 2026</p></div></section>',
 page('Índice de estancias',head('El encargo','Una casa para vivir, crear y recibir')+'<p>Dos suites, tres estudios y un club privado. La escalera enlaza cuatro niveles entre la calle al sur y el jardín al norte. El salón, la cocina y el porche forman un único espacio de reunión frente a la piscina.</p><div class="bookIndex">'+index+'</div>'+note(limits)),
 page('Bases del proyecto',program()),
 page('Fachada sur &nbsp; / &nbsp; Luz y composición',head('Acceso desde la calle','La misma vista, de día y de noche')+'<div class="duo">'+printPhoto(shots[0].file,'Día · Referencia original de Gemini')+printPhoto(shots[18].file,'Noche · Interpretación a partir de la referencia diurna')+'</div><p>'+pairText+'</p>'+note(truth)),
 page('Fachada sur &nbsp; / &nbsp; Geometría',south()+'<div class="band">'+[0,18].map(i=>printPhoto(shots[i].ref,'Modelo 3D · '+shots[i].name)).join('')+'</div>'),
 page('Acabados y luz',head('Selección de intención','Materia y textura')+palette()),
 page('Jardín norte &nbsp; / &nbsp; Agua y luz',head('Dos escenas de piscina','Piedra volcánica y luz sumergida')+'<div class="duo">'+printPhoto(shots[1].file,'Rojo · Interpretación de ambiente')+printPhoto(shots[19].file,'Azul eléctrico · Interpretación de ambiente')+'</div><p>'+decisions[1][1]+'</p>'+note('La lámina de planta baja sitúa los vasos y el porche. Véanse también la ficha de piscina y la de instalaciones en el sótano.')),
 ...sorted.map(r=>{
  const s=fig(r)
  return page(plate(r),'<div class="roomBook"><div>'+printPhoto(s?.file||ref(r),s?'Ambiente · Render IA':'Vista del modelo 3D')+'<div class="locator">'+locator(r)+'<div>'+head('Norte arriba · '+labels[r.floor],specs[r.id][0])+'<p>'+r.summary+'</p></div></div></div><div>'+head('Ficha de estancia',specs[r.id][0])+info(r)+'</div></div>')
 }),
 page('Planta baja &nbsp; / &nbsp; Anexo de mobiliario',head('El eje de la planta baja','La isla y la mesa de ocho')+'<div class="duo">'+printPhoto(shots[4].file,'Ambiente · Render IA')+printPhoto(shots[4].ref,'Modelo 3D · Cámara de cocina')+'</div><p>Combinar el acabado mate de los frentes con la veta de la isla. Reservar un área para el café, un frente de cajones para la vajilla y tomas accesibles en la zona de preparación. La luz de encimera debe poder apagarse desde la zona de cine.</p>'),
 page('Implantación &nbsp; / &nbsp; Anexo exterior',head('Entorno de referencia','La parcela desde el norte')+'<div class="duo">'+printPhoto(shots[20].file,'Ambiente · Interpretación aérea')+printPhoto(shots[20].ref,'Modelo 3D · Vista aérea')+'</div><p>'+decisions[0][1]+'</p>'+note('Documento complementario · Planos Villa Sitges, seis láminas de parcela, plantas y cubierta.'))
 ]
 document.body.innerHTML='<main id="book" class="paper">'+pages.join('')+'</main>'
 document.querySelectorAll('#book footer strong').forEach((el,i)=>el.textContent=num(i+2)+' / '+pages.length)
}
