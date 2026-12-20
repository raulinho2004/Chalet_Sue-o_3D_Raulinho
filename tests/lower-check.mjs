import {createServer} from 'vite'
import {chromium} from 'playwright'
import {writeFile} from 'node:fs/promises'
const origin='http://127.0.0.1:5242'
const server=await createServer({server:{watch:null,hmr:false,host:'127.0.0.1',port:5242,strictPort:true}})
await server.listen()
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu']})
try{
 const p=await b.newPage({viewport:{width:1024,height:690}})
 p.on('pageerror',err=>console.error(err))
 if(process.argv[2]==='source'){
   await p.route('**/tests/previews/*.glb',r=>r.continue({url:r.request().url().replace('/tests/previews/','/collection/')}))
   await p.goto(origin+'/tests/new_probe.html')
   await p.waitForFunction(()=>window.probeGLB!==undefined)
   for(const id of ['dining_chair_modern','dining_tableware_set','kitchen_range_hood','kitchen_sink_faucet','ext_bbq_grill','ext_football_goal','ext_outdoor_shower','dining_marble_table']){
     const r=await p.evaluate(async id=>probeGLB(id,true),id)
     if(!r.ok)throw Error(r.err)
     console.log(id,r.size,r.mats)
     await writeFile('tests/lower-original-'+id+'.jpg',Buffer.from(r.img.split(',')[1],'base64'))
   }
 }else{
   await p.goto(origin+'/tests/preview.html'+(process.argv[2]==='quick'?'?profile=performance':''))
   await p.waitForFunction(()=>window.shoot!==undefined,null,{timeout:150000})
   const clearance=await p.evaluate(()=>{
     const m=stage.models,{leftLeaf,rightLeaf}=m.garageRig
     const box=stage.catalog.placed[0].bounds.clone()
     let side=Infinity,middle=Infinity
     for(let i=0;i<=100;i++){
       m.setGarageState(i/100,0)
       leftLeaf.updateWorldMatrix(true,true)
       rightLeaf.updateWorldMatrix(true,true)
       box.setFromObject(leftLeaf,true)
       const inner=box.max.x
       side=Math.min(side,box.min.x+15-2.64)
       box.setFromObject(rightLeaf,true)
       side=Math.min(side,9.56-15-box.max.x)
       middle=Math.min(middle,box.min.x-inner)
     }
     m.setGarageState(...stage.times)
     return {side,middle}
   })
   if(clearance.side<.039||clearance.middle<.029)throw Error('Portón sin holgura '+JSON.stringify(clearance))
   console.log('Holguras del portón en metros',clearance)
   for(const [name,pos,target,fov=64] of [
     ['goal',[20,1.53,29.03],[25.4,1.05,30.5]],
     ['shower',[23.77,1.61,7.56],[25.05,1.24,4.84]],
     ['bbq',[11.93,2.13,8.85],[9.63,1.34,10.05],76],
     ['sink',[11.78,2.33,9.23],[10.78,1.19,10.05]],
     ['dining',[13.04,2.55,12.79],[14.78,1.05,15.46],75],
     ['plate',[12.68,2.3,14.53],[14.29,1.12,14.55],61],
     ['hood',[9.02,2.39,15.34],[11.03,2.29,16.0],75],
     ['closed',[6.1,1.73,29.22],[6.1,1.17,33.85],79],
     ['open',[5.78,2.52,28.09],[6.1,.94,32.54],86]
   ]){
     if(process.argv[2]==='quick'&&!['plate','shower'].includes(name))continue
     const data=await p.evaluate(({name,pos,target,fov})=>{
        stage.cameraTo({id:name,pos,target,fov})
        stage.state.gate=name==='open'
        stage.update(1,1.5);stage.draw()
        return stage.canvas.toDataURL('image/jpeg',.94).split(',')[1]
     },{name,pos,target,fov})
     await writeFile('tests/lower-'+name+'.jpg',Buffer.from(data,'base64'))
   }
 }
}finally{await b.close();await server.close()}
