import {writeFile,copyFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {front,elevation} from '../src/south.js'
import {specs,finishes} from '../src/program.js'
globalThis.window={}
const {getRoom,rooms,square}=await import('../src/site.js')
const fmt=v=>v.toFixed(2).replace('.',',')
const quote=v=>'"'+String(v).replaceAll('"','""')+'"'
const rows=[['Nº','ID','Nivel','Zona','Estancia','Contorno del modelo (m)','Área geométrica (m²)','Uso y mobiliario','Acabados de intención','Luz propuesta','Por revisar con el equipo de proyecto']]
for(const [id,[title,codes,use,lamp,ask]] of Object.entries(specs)){
 const r=getRoom(id)
 const dim=id==='ext_pool'?'11,00 × 4,80 + 3,20 × 2,60':[r,r.extraRect].filter(Boolean).map(q=>fmt(q.w)+' × '+fmt(q.d)).join(' + ')
 rows.push([rows.length,id,({'f0':'Baja','f-1':'Sótano',f1:'Planta 1',f2:'Planta 2'})[r.floor],r.isExt?'Exterior':'Interior',title,dim,fmt(square(r)),use,[...codes].map(k=>finishes[k][0]).join(', '),lamp,ask])
}
assert.equal(rows.length-1,rooms.length)
assert.equal(rooms.length,34)
for(const o of front)assert(Math.abs((o.a+o.b)/2-o.center)<1e-8)
await writeFile('Cuadro de estancias.csv','\ufeff'+rows.map(r=>r.map(quote).join(';')).join('\r\n')+'\r\n')
await writeFile('Alzado sur.svg',elevation())
await copyFile('Cuadro de estancias.csv','public/Cuadro-estancias.csv')
