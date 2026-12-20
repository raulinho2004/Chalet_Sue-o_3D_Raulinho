import {readFile,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const json=async path=>JSON.parse(await readFile('tests/'+path+'.json','utf8'))
const qa=await json('revision'),routes=await json('routes'),mix=await json('sound')
assert(!qa.failed.length&&!routes.missing.length&&!mix.errors.length)
const inventory=await json('qa339')
const photo=async key=>'data:image/jpeg;base64,'+(await readFile(key.startsWith('look/')?'public/looks/'+key.slice(5)+'.jpg':/^(?:actual|antes|mood|paseo|lower|basement|primera)-/.test(key)?'tests/'+key+'.jpg':key.startsWith('r0')||key==='r22'||key==='r19'||key.startsWith('bm_')?'public/refs/'+key+'.jpg':'tests/qa-'+key+'.jpg')).toString('base64')
const switcher=async (label,items)=>`<section class="view"><div class="strip"><h2>${label}</h2><nav>${items.map(([t],i)=>'<button aria-pressed="'+(i===0)+'">'+t+'</button>').join('')}</nav></div>
${(await Promise.all(items.map(async([t,k],i)=>'<img '+(i?'hidden':'')+' src="'+await photo(k)+'" alt="'+label+' · '+t+'">'))).join('')}</section>`
const card=async([k,title,summary])=>`<figure><img alt="${title}" src="${await photo(k)}"><figcaption><h3>${title}</h3>${summary}</figcaption></figure>`
const plans=await switcher('Plantas y cubierta',[['Sótano','actual-f-1'],['Baja','actual-f0'],['Primera','actual-f1'],['Segunda','actual-f2'],['Solar','actual-roof']])
const kitchen=await switcher('Cocina y comedor',[['Vitrina','detalle-ovens'],['Hornos abiertos','hornos-abiertos'],['Mesa','lower-dining'],['Vajilla','lower-plate'],['Campana','lower-hood']])
const outdoor=await switcher('Accesos y jardín',[['Portón','lower-open'],['Garaje','paseo-parking'],['Portería','lower-goal'],['Ducha','lower-shower'],['Barbacoa','lower-sink']])
const club=await switcher('Sótano',[['Cabina DJ','basement-mix'],['Bar','basement-bar'],['Depuradora','basement-stairs'],['Patio','basement-patio']])
const studios=await switcher('Estudios y dormitorio de invitados',[['Croma','primera-filming2'],['Instrumentos','primera-guitars'],['Teclado','primera-musicdesk'],['Gaming','primera-gaming'],['Cama','primera-guestbed'],['Armario','primera-guestopen']])
const ceilings=await switcher('Última planta en modo paseo',[['Rellano','paseo-rellano'],['Suite','paseo-techo'],['Vestidor','paseo-vestidor'],['Baño','paseo-spa']])
const mounts=await switcher('Cuadros y apoyos',[['Salón','actual-art4'],['Antes','antes-art3'],['Club','actual-club'],['Estudio','actual-music'],['Escalera','actual-art16']])
const ambient=await switcher('Luz y pantallas',[['Salón','mood-salon'],['Suite','mood-suite'],['Gimnasio','mood-gym'],['Terraza','mood-terraza']])
const glb=await switcher('Estudio de música',[['Actual','look/full-musicSeat'],['Antes','look/base-musicSeat']])
const suiteSeat=await switcher('Rincón de lectura de la suite',[['Actual','look/full-read'],['Antes','look/base-read']])
const scenes=[
 ['look/full-cosy','Dormitorio de invitados','La butaca y la alfombra delimitan el rincón de lectura.'],
 ['look/full-diningDetail','Comedor','Sillas tapizadas alrededor de la mesa principal.'],
 ['look/full-fruit','Cocina','Fruta y cafetera junto a la encimera de piedra oscura.'],
 ['look/full-workshop','Garaje','Herramientas y almacenaje junto a la zona de trabajo.'],
 ['actual-pergola','Terraza de la suite','Lamas de madera, luminarias verticales y agaves en la jardinera junto al ventanal.'],
 ['actual-balcony','Balcón de invitados','Dos sillones y una mesa baja junto a la barandilla acristalada.'],
 ['detalle-cold','Cocina','El frigorífico se integra en el retorno de la L. Se conserva libre la entrada desde el recibidor.'],
 ['detalle-round','Espejo del recibidor','En el cristal se reflejan la escalera y la obra del descansillo. Los ocho espejos toman la imagen de la escena.'],
 ['detalle-art','Escalera','Huellas de cuarzo, perfiles metálicos, vidrio ahumado y pasamanos de nogal. Los cuadros se apoyan en el muro de los descansillos.'],
 ['invitados','Dormitorio de invitados','El cuadro queda encima del cabecero y deja libres las dos puertas. La de la derecha da paso al baño.'],
 ['detalle-guestwc','Baño privado','El sanitario ocupa el centro de la pared sur, a la izquierda según se entra. Enfrente del acceso queda el tocador.'],
 ['gaming','Sala de gaming','El interruptor queda al alcance de la mano al entrar. Mira hacia el teclado iluminado y pulsa E.'],
 ['club','Entrada del club','El tabique cierra el distribuidor. La hoja abierta se recoge a la izquierda, contra la pared exterior del club.'],
 ['basement-bar','Club privado','El neón ocupa el paño libre junto a la estantería. Hay cuatro taburetes junto a la barra.'],
 ['r22','Aseo del club','Se entra desde el distribuidor a un único recinto de 3,80 × 6,20 m con tocador, banco, almacenaje e inodoro.'],
 ['bm_patio','Patio del gimnasio','El banco y el techo de lamas quedan bajo el voladizo. La jardinera recibe luz a través de la parte abierta del patio.']
]
const data=await Promise.all(scenes.map(card))
const intro=await switcher('Fachada sur',[['Día','r01'],['Noche','r19']])
const shade=await switcher('Invitados · ventana sur',[['Cerrada','cerrada'],['Abierta','abierta'],['Persiana','persiana'],['Cortina','cortina']])
const html=`<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Villa Sitges Voladizo · Revisión del modelo</title>
<style>
*{box-sizing:border-box}body{background:#f6f3eb;color:#232823;font:16px/1.53 system-ui;margin:0 auto;width:min(92%,1130px);padding:4vw 0}
h1,h2,h3{font:normal clamp(39px,6vw,80px)/1.07 Georgia,serif;letter-spacing:-.03em;margin:12px 0}
h2{font-size:clamp(26px,3vw,39px)}h3{font-size:28px;margin:15px 0 7px}
small{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#7a5735}
p{max-width:76ch}section{margin:40px 0;border-top:1px solid #c7bca9;padding-top:16px;break-inside:avoid}
.strip,nav{display:flex;align-items:center;flex-wrap:wrap;gap:6px}.strip{justify-content:space-between;margin-bottom:12px}
button{color:#34342b;background:none;border:1px solid #baaf9f;cursor:pointer;font:inherit;padding:7px 17px;border-radius:4px}button[aria-pressed=true]{background:#252c26;color:white;border-color:#252c26}
img{width:100%;vertical-align:middle}figure{margin:0;break-inside:avoid}figcaption{padding-right:7%}
main{display:grid;grid-template-columns:repeat(2,1fr);gap:42px 28px}
@media(max-width:680px){main{grid-template-columns:1fr}button{padding:5px 10px}}
@media print{body{width:100%;font-size:11pt}nav{display:none}figure{margin:0}img{max-height:56vh;object-fit:contain}}
</style>
<small>Sitges &nbsp; / &nbsp; Revisión del modelo 3D</small>
<h1>Villa Sitges <em>Voladizo</em></h1>
<p>Estas capturas corresponden a la edición local con ${inventory.assets.length} modelos, ${inventory.dims.length} colocaciones y ${inventory.mounted} anclajes móviles. Las 24 imágenes de IA de la galería se mantienen como referencias de ambiente.</p>
${outdoor}${club}${studios}<p>En el dormitorio de invitados, apunta al centro del armario y pulsa <b>E</b> para deslizar las hojas. Detrás de la mesa de mezclas, la misma tecla activa la música.</p>${ceilings}
${intro}${glb}${suiteSeat}<p>Pulsa <b>B</b> en Explorar 3D para ver la edición anterior y la actual desde 18 encuadres. Desde cada una puedes visitar esa parte de la casa.</p>${plans}${mounts}
<p>Se han comprobado seis puntos de pared en cada una de las 14 láminas, los tres discos enmarcados y los cuatro televisores. El análisis geométrico complementa la inspección visual.</p>
${kitchen}<p>En el paseo, apunta al tirador de cada horno y pulsa <b>E</b> para abrir y cerrar la puerta. En <b>Explorar 3D</b> puedes elegir las vistas de detalle de la vitrina, el frente de columnas y la mesa puesta.</p>
${ambient}<p>Pulsa <b>T</b> para ajustar la luz de cada estancia o elegir la fotografía o animación de cada televisor. El panel de domótica permite aplicar el mismo canal a los cuatro.</p>
<main>${data.join('')}</main>${shade}
<p>En el paseo, pulsa <b>V</b> para elegir la estancia. Cada ventana, corredera, cortina y persiana tiene su propio control. Al abrir el hueco, se recogen las protecciones. Al cerrar una protección, se cierra la hoja.</p>
<section><small>Audio y recorrido</small><h2>Una visita con sonido</h2><p>Activa el altavoz de la cabecera. Prueba los pasos sobre el cuarzo de la escalera y el caucho del gimnasio. Entra en el club con la escena <b>Fiesta</b> y vuelve al distribuidor para escuchar el cambio de acústica. En <b>Domótica</b> puedes equilibrar pasos, mecanismos, música y ambiente.</p>
<p>Se ha comprobado el acceso a las 34 zonas, el ascenso y el descenso entre las cuatro plantas y la posibilidad de apuntar a ${routes.targets} puntos de interacción. El modelo tiene ${qa.windows} ventanas, ${qa.blinds} persianas y ${qa.curtains} cortinas motorizadas.</p>
<p>Para la visita interactiva en Windows, ejecuta <b>Abrir Villa Sitges.bat</b>. Los planos y las dimensiones son conceptuales. El equipo de arquitectura deberá validarlos en la parcela elegida.</p></section>
<script>
for(const view of document.querySelectorAll('.view')){
 const buttons=[...view.querySelectorAll('button')]
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach((other,k)=>other.setAttribute('aria-pressed',String(k===i)))
  view.querySelectorAll('img').forEach((img,k)=>img.hidden=k!==i)
 })
}
</script></html>`
await writeFile('Revisión del modelo 3D.html',html)
console.log('Revisión visual autónoma',html.length)
