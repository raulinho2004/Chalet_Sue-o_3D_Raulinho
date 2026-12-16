import {ArrowUp,ArrowDown,ArrowUpRight,ArrowRight,ArrowLeft,ChevronLeft,ChevronRight,MapPin,Play,Box,Maximize,Minimize,X,Camera,Footprints,SlidersHorizontal,Map,Volume2,VolumeX,Pause,Sun,Moon,Sunset,CloudMoon,Layers,Focus,Grid2x2,Download,Copy,MoveHorizontal,Image,Plus,Minus,RotateCcw,Lightbulb,ChevronDown,PanelRight,DoorOpen,CircleHelp,Scan,Eye,Check,Navigation,Armchair,Settings2,Expand,House,Info,SwitchCamera,Blinds,createIcons} from 'lucide'
const icons={ArrowUp,ArrowDown,ArrowUpRight,ArrowRight,ArrowLeft,ChevronLeft,ChevronRight,MapPin,Play,Box,Maximize,Minimize,X,Camera,Footprints,SlidersHorizontal,Map,Volume2,VolumeX,Pause,Sun,Moon,Sunset,CloudMoon,Layers,Focus,Grid2x2,Download,Copy,MoveHorizontal,Image,Plus,Minus,RotateCcw,Lightbulb,ChevronDown,PanelRight,DoorOpen,CircleHelp,Scan,Eye,Check,Navigation,Armchair,Settings2,Expand,House,Info,SwitchCamera,Blinds}
export const $=q=>document.querySelector(q)
export const $$=q=>[...document.querySelectorAll(q)]
export const paint=()=>createIcons({icons,nameAttr:'data-icon',attrs:{'stroke-width':1.55}})
export const icon=name=>'<i data-icon="'+name+'"></i>'
export const buttons=(array,key,value)=>array.map(([id,label,ico])=>`<button data-${key}="${id}" class="${id===value?'selected':''}">${ico?icon(ico):''}${label}</button>`).join('')
export const num=n=>String(n).padStart(2,'0')
export const modal=$('#modal')
export function popup(content,cls=''){
 modal.className=cls;modal.innerHTML='<button data-close class="round close" aria-label="Cerrar">'+icon('X')+'</button>'+content
 if(!modal.open)modal.showModal()
 paint()
}
let timer
export function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('#toast').hidden=true,3400)}
export function save(url,name){const a=document.createElement('a');a.href=url;a.download=name;a.click()}
export async function copy(t){try{await navigator.clipboard.writeText(t);toast('Texto copiado')}catch{popup('<textarea readonly></textarea>');$('textarea').value=t;$('textarea').select()}}
modal.addEventListener('click',ev=>{if(ev.target===modal||ev.target.closest('[data-close]'))modal.close()})
