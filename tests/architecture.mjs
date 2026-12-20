import {createServer} from 'vite'
import {chromium} from 'playwright'
const server=await createServer({server:{hmr:false,watch:null,host:'127.0.0.1',port:5199,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
const p=await b.newPage()
p.on('pageerror',console.error)
await p.goto('http://127.0.0.1:5199/tests/preview.html')
await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:95000})

const report=await p.evaluate(async()=>{
 const reasons=[],checks=[]
 const verify=(label,pass)=>{checks.push([label,Boolean(pass)]);if(!pass)reasons.push(label)}
 const r=id=>rooms.find(r=>r.id===id),s=stage,m=s.models,g=s.groups,M=s.M
 const near=(a,b)=>Math.abs(a-b)<.001
 const windowAt=(floor,p,a,b,axis='x')=>walls.some(w=>w.axis===axis&&w.floor===floor&&near(w.p,p)&&w.ops.some(o=>near(o.a,a)&&near(o.b,b)))
 const items=(f,mat)=>s.solids.filter(a=>a.floor===f&&a.name===mat)
 const rig=m.garageRig
 const placed=(id,floor)=>s.catalog.placed.filter(o=>o.id===id&&o.floor===floor).length
 const has=(...keys)=>keys.every(k=>counts['build'+k]>0)
 verify('01 Parcela y entorno',rooms.length===34&&g.coast.children.length>8&&items('ext','slateBlack').some(a=>a.x2>29.9)&&items('ext','slateBlack').some(a=>a.z2>33.9))
 verify('02 Voladizos y forjados',floors.slice(1,3).every(f=>s.roofCeilingMeshes[f].length&&items(f,'stuccoWhite').length>5)&&!!g.roof)
 verify('03 Materiales de fachada',[M.stuccoWhite,M.slateBlack,M.woodDark].every(mat=>mat.roughnessMap&&mat.normalMap))
 verify('04 Acabados interiores y pavimentos',[M.parquetGray,M.neroMarquina,M.calacatta,M.garageEpoxy,M.gymRubber,M.industrial].every(mat=>mat&&mat.roughness>0))
 verify('05 Ejes sur, vidrio opaco y dos accesos',rig.housePanels.length===5&&rig.leftLeaf&&rig.rightLeaf&&windowAt('f0',26.6,11.55,13.25)&&windowAt('f0',26.6,3.1,9.2)&&[['f1',26.6],['f2',25]].every(([f,p])=>windowAt(f,p,4.65,7.65)&&windowAt(f,p,11.15,13.65))&&items('ext','glassDarkOpaque').some(a=>near(a.x1,15.7)&&near(a.x2,18.2)))
 verify('06 Ventanas de oeste',windowAt('f0',2.4,14.6,15.7,'z')&&windowAt('f0',2.4,16.8,19,'z')&&windowAt('f1',2.4,15,18.4,'z')&&windowAt('f2',3.6,16,18.4,'z'))
 const shades=m.animatedShades
 verify('07 Persianas y cortinas',shades.some(a=>a.kind==='curtain'&&near(a.width,16.6))&&shades.some(a=>a.kind==='blind'&&a.width>16)&&shades.every(a=>r(a.room)))
 verify('08 Césped y portería',has('PlanterTree')&&placed('ext_football_goal','ext')===1&&M.grass.map&&M.hedge.map)
 verify('09 Piscina y jacuzzi',near(s.poolMesh.geometry.parameters.width,10.94)&&m.poolLights.length===3&&s.bubbles&&[9,10,11,12].every(x=>walk.height(x,5,0)<0))
 verify('10 Escalera en U y alineación de los cuatro niveles',s.stairs.length===3&&floors.every(f=>rooms.some(a=>a.floor===f&&a.id.includes('stairs')&&a.x===14.8&&a.z===19.8&&a.w===4.2&&a.d===6.6)))
 verify('11 Eje de la planta baja',r('p0_living').w===18&&r('p0_living').d===7.6&&has('KitchenAndDining','CinemaLounge','DiningChair')&&counts.buildDiningChair>=8)
 const plant=r('bm_tech')
 verify('12 Club, gimnasio, patio y depuradora',has('BasementClub','GymEquipment','BasementWC')&&plant.x>=8.5&&plant.z>=2.6&&plant.x+plant.w<=19.5&&plant.z+plant.d<=7.4&&walk.height(14,5,-3)===-4.35&&windowAt('f-1',23.4,11.3,15.7,'z'))
 verify('13 Estudios e invitados',has('DrumKit','GamingSetup','CinemaCamera','KallaxTealOrangeWall')&&r('p1_gaming').x<r('p1_gbath').x&&r('p1_gbath').x<r('p1_guest').x&&windowAt('f1',11.4,10.6,14.8)&&windowAt('f1',11.4,20,25))
 verify('14 Suite, spa, vestidor y terraza',has('MasterBedroom','UDressingRoom','SpaBathroom','FirePitAndTerraceLounge')&&windowAt('f2',19.4,8,9.1)&&windowAt('f2',19.4,13.45,14.55)&&windowAt('f2',15,12.2,19,'z')&&walls.filter(w=>w.floor==='f2'&&w.axis==='x'&&near(w.p,11.8)).every(w=>w.ops.every(o=>o.b<=7.8)))
 verify('15 Equipamiento de los cinco baños',counts.buildWC===5&&counts.buildVanityUnit===5&&counts.buildTowelWarmer===5&&counts.buildShowerFixtures===4)
 verify('16 Solar, baterías y recarga',placed('garage_ev_wallbox','f0')===2&&placed('roof_solar_panel_array','roof')===14&&placed('roof_hvac_aircon_unit','roof')===2&&placed('roof_solar_inverter','roof')===1&&placed('tech_tesla_powerwall','f-1')===4)
 verify('Referencias de cámaras y fichas',shots.length===24&&shots.every(q=>getCam(q.camId)&&r(q.roomId)&&window.VILLA_RENDER_PROMPTS[q.id]&&window.VILLA_IMG2IMG_PROMPTS[q.id])&&rooms.every(q=>getCam(q.camId)))
 const boxes=rooms.filter(a=>!a.isExt).flatMap(a=>[a,a.extraRect].filter(Boolean).map(b=>({...b,floor:a.floor})))
 verify('Superficies sin solapes',boxes.every((a,i)=>boxes.slice(i+1).every(b=>a.floor!==b.floor||a.x+a.w<=b.x+.001||b.x+b.w<=a.x+.001||a.z+a.d<=b.z+.001||b.z+b.d<=a.z+.001)))
 const pass=[]
 for(let i=0;i<7;i++){
   preset(stage,i);s.update(1)
   const p=s.state.power
   pass.push([s.state.gate&&!s.state.shade,p.tv&&p.fire&&s.state.shades[shades.findIndex(a=>a.width>16)],p.dj&&p.games,p.studio,p.spa&&s.state.blue,!s.state.blue&&p.pool,!s.state.lights&&Object.values(p).every(v=>!v)][i])
 }
 verify('Siete ambientes',pass.every(Boolean))
 for(const v of [true,false]){
  for(const d of doors)d.open=v
  for(const o of s.switches)o.open=v
  s.state.shade=v;s.state.shades={};s.state.gate=v;s.state.garage=!v
  s.update(1)
  verify('Movimiento de hojas, cajones, persianas y portones '+v,doors.every(d=>d.amount===+v)&&s.switches.every(o=>o.v===+v)&&shades.every(o=>o.cur===+v)&&s.times[0]===+v&&s.times[1]===+!v)
 }
 let seatTest=true
 walk.go('entry')
 const seats=walk.targets.filter(t=>/Sentarse|jacuzzi/i.test(t.label()))
 for(const t of seats){
   t.action();seatTest&&=!!walk.seated;walk.use();seatTest&&=!walk.seated
 }
 verify('Sentarse, levantarse y jacuzzi',seats.length>=19&&seatTest)
 return {reasons,checks,doors:doors.length,shades:shades.length,drawers:s.switches.length,seats:seats.length,keys:s.keys.length}
})
console.log(JSON.stringify(report))
await (await import('node:fs/promises')).writeFile('tests/architecture.json',JSON.stringify(report,null,2))
if(report.reasons.length)process.exitCode=1
}finally{await b.close();await server.close()}
