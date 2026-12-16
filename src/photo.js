import * as T from 'three'
const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve))
function png(canvas){return new Promise((ok,fail)=>canvas.toBlob(blob=>blob?ok(blob):fail(Error('PNG vacío')),'image/png'))}
export async function capture(e,kind,n,progress,cancel){
 const trace=kind==='trace',w=kind==='hd'?1600:3840,h=w*9/16
 const {renderer,scene,camera}=e
 if(!trace){e.resize(w,h);e.invalidate();e.draw();return png(e.canvas)}
 if(renderer.clippingPlanes.length)throw Error('Restablece los cortes para trazar rayos')
 const {WebGLPathTracer}=await import('three-gpu-pathtracer')
 const gl=renderer.getContext()
 if(!gl.getExtension('EXT_color_buffer_float'))throw Error('No hay soporte flotante')
 const tracer=new WebGLPathTracer(renderer)
 const snapshot=new T.Scene()
 const disposable=[]
 try{
   progress(0,'Calculando la geometría y los materiales…');await tick()
   if(cancel())return
   renderer.setSize(w,h,false);camera.aspect=16/9;camera.updateProjectionMatrix();camera.updateMatrixWorld()
   scene.updateMatrixWorld(true)
   for(const name of ['environment','background','backgroundIntensity','environmentIntensity'])snapshot[name]=scene[name]
   snapshot.environmentRotation.copy(scene.environmentRotation);snapshot.backgroundRotation.copy(scene.backgroundRotation)
   scene.traverseVisible(o=>{
    if(o.isMesh&&(o.material.isMeshStandardMaterial||o.material.isMeshPhysicalMaterial)){
     const mat=o.material
     const m=new T.Mesh(o.geometry,mat)
     if(mat.name==='parquetGray'||mat.name==='darkPoolWater'){
       m.material=mat.clone();disposable.push(m.material)
       if(mat.name==='parquetGray'){m.material.color.setHex(0xa6a5a2);m.material.map=null}
       else{m.material.transparent=true;m.material.opacity=.58}
     }
     o.matrixWorld.decompose(m.position,m.quaternion,m.scale)
     snapshot.add(m)
    }
    if(o.isPointLight||o.isDirectionalLight)snapshot.add(o.clone())
   })
   tracer.tiles.set(5,3);tracer.textureSize.set(1024,1024)
   tracer.minSamples=1;tracer.fadeDuration=0;tracer.renderDelay=0
   tracer.rasterizeScene=false;tracer.bounces=5;tracer.transmissiveBounces=7;tracer.filterGlossyFactor=.38
   tracer.setScene(snapshot,camera)
   const start=performance.now()
   while(tracer.samples<n){
     if(cancel())return
     if(gl.isContextLost()||performance.now()-start>210000&&tracer.samples<.01)throw Error('No se pudo compilar el trazador')
     tracer.renderSample()
     progress(tracer.samples/n,tracer.samples<1?'Preparando la primera muestra 4K. Puede tardar varios minutos…':'Trazado 4K · '+Math.floor(tracer.samples)+' de '+n+' muestras')
     await tick()
   }
   tracer.pausePathTracing=true;tracer.renderSample()
   if(cancel())return
   return await png(e.canvas)
 }finally{
   tracer.dispose();disposable.forEach(m=>m.dispose())
   renderer.setRenderTarget(null);renderer.resetState()
 }
}
