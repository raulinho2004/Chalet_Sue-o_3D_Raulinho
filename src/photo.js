import * as T from 'three'
const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve))
function png(canvas){return new Promise((ok,fail)=>canvas.toBlob(blob=>blob?ok(blob):fail(Error('PNG vacío')),'image/png'))}

// Hornea la veta de roble grisáceo para que el path tracer conserve la madera real en lugar de un gris plano.
function bakedParquetTexture(srcTex){
 const img=srcTex?.image
 if(!img||!img.width)return null
 const c=document.createElement('canvas')
 c.width=Math.min(1024,img.width);c.height=Math.min(1024,img.height)
 const ctx=c.getContext('2d')
 ctx.drawImage(img,0,0,c.width,c.height)
 const data=ctx.getImageData(0,0,c.width,c.height),d=data.data
 for(let i=0;i<d.length;i+=4){
   const r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255
   const l=Math.min(.62,Math.max(.09,(r*.25+g*.60+b*.15)*1.18+.13))
   d[i]=Math.round(l*255);d[i+1]=Math.round(l*.98*255);d[i+2]=Math.round(l*.96*255)
 }
 ctx.putImageData(data,0,0)
 const tex=new T.CanvasTexture(c)
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true
 return tex
}

// Filtro bilateral preservador de bordes + supresión de fireflies para limpiar ruido Monte Carlo.
function denoiseCanvas(srcCanvas){
 const w=srcCanvas.width,h=srcCanvas.height
 const out=document.createElement('canvas');out.width=w;out.height=h
 const ctx=out.getContext('2d')
 ctx.drawImage(srcCanvas,0,0)
 const img=ctx.getImageData(0,0,w,h),src=new Uint8ClampedArray(img.data),dst=img.data
 const sigmaColor=26,inv2S=1/(2*sigmaColor*sigmaColor)
 const kWeights=[.5,.85,1,.85,.5]
 // Pasada 3x3 rápida con detección de fireflies y preservación estricta de aristas arquitectónicas
 for(let y=1;y<h-1;y++){
   const row=y*w
   for(let x=1;x<w-1;x++){
     const idx=(row+x)*4
     const r0=src[idx],g0=src[idx+1],b0=src[idx+2]
     const lum0=r0*.299+g0*.587+b0*.114
     let sr=0,sg=0,sb=0,sw=0,neighLum=0
     for(let dy=-1;dy<=1;dy++){
       const nr=(y+dy)*w
       for(let dx=-1;dx<=1;dx++){
         const ni=(nr+x+dx)*4
         const r=src[ni],g=src[ni+1],b=src[ni+2]
         const nl=r*.299+g*.587+b*.114
         if(dx||dy)neighLum+=nl
         const diff=(r-r0)*(r-r0)+(g-g0)*(g-g0)+(b-b0)*(b-b0)
         const wSp=(dx===0&&dy===0)?1.2:(dx===0||dy===0)?.75:.5
         const weight=wSp*Math.exp(-diff*inv2S)
         sr+=r*weight;sg+=g*weight;sb+=b*weight;sw+=weight
       }
     }
     const avgN=neighLum/8
     // Si el píxel es un firefly aislado (>65 por encima de sus 8 vecinos), reemplázalo por la media vecinal suave
     if(lum0-avgN>65&&sw<1.5){
       let nr=0,ng=0,nb=0
       for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
         if(!dx&&!dy)continue
         const ni=((y+dy)*w+(x+dx))*4
         nr+=src[ni];ng+=src[ni+1];nb+=src[ni+2]
       }
       dst[idx]=nr/8;dst[idx+1]=ng/8;dst[idx+2]=nb/8
     }else{
       dst[idx]=sr/sw;dst[idx+1]=sg/sw;dst[idx+2]=sb/sw
     }
     dst[idx+3]=255
   }
 }
 ctx.putImageData(img,0,0)
 return out
}

export async function capture(e,kind,n,progress,cancel,opts={}){
 const trace=kind==='trace',w=kind==='hd'?1600:3840,h=w*9/16
 const {renderer,scene,camera}=e
 const prevPr=renderer.getPixelRatio()
 if(!trace){
   renderer.setPixelRatio(1)
   try{e.resize(w,h);e.invalidate();e.draw();return await png(e.canvas)}
   finally{renderer.setPixelRatio(prevPr)}
 }
 if(renderer.clippingPlanes.length)throw Error('Restablece los cortes para trazar rayos')
 const {WebGLPathTracer}=await import('three-gpu-pathtracer')
 const gl=renderer.getContext()
 if(!gl.getExtension('EXT_color_buffer_float'))throw Error('No hay soporte flotante')
 const tracer=new WebGLPathTracer(renderer)
 const snapshot=new T.Scene()
 const disposable=[]
 const disposableTex=[]
 let parquetTex=null
 try{
   progress(0,'Calculando geometría, maderas y materiales PBR…');await tick()
   if(cancel())return
   renderer.setPixelRatio(1)
   renderer.setSize(w,h,false);camera.aspect=16/9;camera.updateProjectionMatrix();camera.updateMatrixWorld()
   scene.updateMatrixWorld(true)
   for(const name of ['environment','background','backgroundIntensity','environmentIntensity'])snapshot[name]=scene[name]
   snapshot.environmentRotation.copy(scene.environmentRotation);snapshot.backgroundRotation.copy(scene.backgroundRotation)
   const texSet=new Set()
   scene.traverseVisible(o=>{
    if(o.isMesh&&(o.material.isMeshStandardMaterial||o.material.isMeshPhysicalMaterial)){
     const mat=o.material
     const m=new T.Mesh(o.geometry,mat)
     if(mat.name==='parquetGray'||mat.name==='darkPoolWater'){
       m.material=mat.clone();disposable.push(m.material)
       if(mat.name==='parquetGray'){
         if(!parquetTex&&mat.map){parquetTex=bakedParquetTexture(mat.map);if(parquetTex)disposableTex.push(parquetTex)}
         m.material.map=parquetTex||null
         m.material.color.setHex(parquetTex?0xffffff:0xa6a5a2)
         m.material.roughness=.55
       }else{m.material.transparent=true;m.material.opacity=.58}
     }
     for(const k in m.material){const v=m.material[k];if(v&&v.isTexture)texSet.add(v)}
     o.matrixWorld.decompose(m.position,m.quaternion,m.scale)
     snapshot.add(m)
    }
    if(o.isPointLight||o.isDirectionalLight)snapshot.add(o.clone())
   })
   // Ajusta dinámicamente el atlas 2DArray al presupuesto seguro de WebGL2/ANGLE (<=384 MB) para la colección + 13 PBR
   const maxBudget=384*1024*1024
   const rawDim=Math.floor(Math.sqrt(maxBudget/(4*Math.max(1,texSet.size))))
   const texDim=Math.max(1,Math.min(1024,Math.floor(rawDim/32)*32||rawDim))
   tracer.tiles.set(5,3);tracer.textureSize.set(texDim,texDim)
   tracer.minSamples=1;tracer.fadeDuration=0;tracer.renderDelay=0
   tracer.rasterizeScene=false;tracer.bounces=6;tracer.transmissiveBounces=8;tracer.filterGlossyFactor=.45
   tracer.setScene(snapshot,camera)
   const start=performance.now()
   while(tracer.samples<n){
     if(cancel())return
     if(gl.isContextLost()||performance.now()-start>210000&&tracer.samples<.01)throw Error('No se pudo compilar el trazador')
     tracer.renderSample()
     progress(tracer.samples/n,tracer.samples<1?'Preparando la primera muestra 4K. Puede tardar varios minutos…':'Trazado 4K · '+Math.floor(tracer.samples)+' de '+n+' muestras')
     await tick()
   }
   if(cancel())return
   if(opts.denoise!==false){
     progress(.98,'Aplicando reducción de ruido preservando aristas…');await tick()
     if(cancel())return
     // Vuelve a presentar el búfer acumulado en el mismo frame antes de leerlo (preserveDrawingBuffer=false)
     tracer.pausePathTracing=true;tracer.renderSample()
     return await png(denoiseCanvas(e.canvas))
   }
   tracer.pausePathTracing=true;tracer.renderSample()
   return await png(e.canvas)
 }finally{
   tracer.dispose();disposable.forEach(m=>m.dispose());disposableTex.forEach(t=>t.dispose())
   renderer.setPixelRatio(prevPr)
   renderer.setRenderTarget(null);renderer.resetState()
 }
}
