import {readFile,writeFile} from 'node:fs/promises'
const json=async name=>JSON.parse(await readFile('tests/'+name+'.json','utf8'))
const labels=['Acceso','Fachada','Salón','Gaming','Suite','Club','Piscina','Gimnasio']
const keys=['chrome','msedge','chrome-performance']
const stats=await Promise.all(keys.map(k=>json(k+'-metrics')))
const walks=await Promise.all(keys.map(k=>json(k+'-moving')))
const fmt=x=>x.toLocaleString('es-ES',{minimumFractionDigits:1,maximumFractionDigits:1})
const data=labels.map((label,i)=>{
 const id=stats[0][i].id
 const fps=stats.map(rows=>rows.find(r=>r.id===id).actual)
 return '| '+label+' | '+fps.map(fmt).join(' | ')+' |'
})
data.push('| Recorrido en movimiento | '+walks.map(r=>fmt(r.actual)).join(' | ')+' |')
const patio=await Promise.all(keys.map(k=>json(k+'-patio').catch(()=>null)))
data.push('| Paseo lateral junto a la piscina | '+patio.map(r=>r?fmt(r.actual):'Sin medir').join(' | ')+' |')
const qa=await json('qa339'),rev=await json('revision'),routes=await json('routes')
const small=await json('final-sueltos')
const report=[
 '# Villa Sitges · Verificación local',
 '',
 'El lanzador de la raíz del proyecto abre esta edición. Los renders de IA se mantienen como referencia artística. La geometría actual se puede ver en el paseo, el comparador B y las [capturas del visor](../public/refs/).',
 '',
 '## Pruebas a 2560 × 1440',
 '',
 'Medias en FPS con la RTX 3090 de este equipo y Playwright en Windows. Cada punto se mide girando la cámara durante algo más de dos segundos tras calentar el visor. Se sincroniza la GPU al terminar. La última fila cubre la entrada desde la calle hasta el interior. El perfil Rendimiento se ha medido en la misma gráfica. No equivale a una prueba en un PC de gama baja.',
 '',
 '| Zona | Chrome Ultra | Edge Ultra | Chrome Rendimiento |',
 '|---|---:|---:|---:|',
 ...data,
 '',
 'Durante la revisión se midió entre un 51 % y un 70 % de utilización de GPU incluso con los navegadores de ensayo cerrados. Es una medición con carga compartida. No se han cerrado otras aplicaciones del equipo.',
 '',
 ...keys.flatMap((k,i)=>patio[i]?['- '+k+' junto a la piscina, '+patio[i].frames+' fotogramas. El percentil 95 del tiempo entre fotogramas fue de '+fmt(patio[i].p95ms)+' ms.']:[]),
 '',
 'Estas medias no garantizan un mínimo por fotograma. La compilación de sombreadores, una visita en frío, la resolución, otros procesos y los reflejos pueden cambiar el resultado. En la última prueba se recorren 13,35 metros junto al agua mirando hacia la piscina. Las fotos trazadas corresponden a las visitas completas anteriores a los últimos retoques de interiorismo.',
 '',
 '## Comprobaciones',
 '',
 '- El paseo de comprobación incluye la rampa y la puerta del recibidor en ambos sentidos, los huecos de los sofás del salón, el porche y la terraza, y los techos de la suite, el vestidor y el baño. [Resultados de los tramos](../tests/paseo-mapa.json).',
 '- '+qa.assets.length+' modelos cargados, '+qa.dims.length+' colocaciones y '+qa.mounted+' fijaciones móviles. Se registraron '+qa.fail.length+' fallos de carga en la colección.',
 '- '+qa.doors+' puertas muestreadas. Se detectaron '+qa.doorsHit.length+' cruces con las cajas de modelos. De '+qa.overlaps.length+' parejas de cajas con solape se confirmaron '+qa.contacts.length+' intersecciones entre sus mallas. La prueba de apoyos devolvió '+small.length+' grupos sueltos.',
 '- '+routes.targets+' objetivos de interacción y '+routes.missing.length+' sin acceso en la prueba de rutas. '+rev.checks+' comprobaciones de revisión, con '+rev.failed.length+' fallos. Se registraron '+rev.mirrors.length+' espejos, '+rev.blinds+' persianas y '+rev.curtains+' cortinas.',
 '- [Serie de 45 intervenciones y límites de las pruebas](revision-206.md). Las pruebas de proximidad no descartan defectos de orientación, artefactos de materiales o solapes con cualquier pieza procedural. Conviene revisar las vistas a escala de persona.',
 '- [Foto trazada en Chrome](../tests/chrome-traced.png) · [Foto trazada en Edge](../tests/msedge-traced.png) · [Revisión visual autónoma](../Revisión%20del%20modelo%203D.html).',
 '',
 '## Primeros planos del visor',
 '',
 '| Gaming | Garaje | Vestidor |',
 '|---|---|---|',
 '| ![Paneles](../tests/check-panel.jpg) | ![Cristal lateral](../tests/check-side.jpg) | ![Armarios](../tests/check-closet.jpg) |',
 '',
 '| Aseo del club | Planta baja | Estudios | Invitados | Suite |',
 '|---|---|---|---|---|',
 '| ![Club](../tests/check-WC-club.jpg) | ![Baja](../tests/check-WC-baja.jpg) | ![Estudios](../tests/check-WC.jpg) | ![Invitados](../tests/check-WC-invitados.jpg) | ![Suite](../tests/check-WC-spa.jpg) |',
 ''
]
await writeFile('docs/pruebas-locales.md',report.join('\n'))
console.log(data.join('\n'))
