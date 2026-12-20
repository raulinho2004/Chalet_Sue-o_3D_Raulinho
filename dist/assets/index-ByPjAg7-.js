const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stage-Bhjesi7g.js","assets/Pass-isVXjikj.js","assets/svg2pdf.es.min-CxA532dZ.js","assets/_commonjsHelpers-Cpj98o6Y.js","assets/jspdf.es.min-B4z1mOnW.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const sh="modulepreload",oh=function(a){return"/"+a},ic={},fs=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let l=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),o=s?.nonce||s?.getAttribute("nonce");i=l(t.map(c=>{if(c=oh(c),c in ic)return;ic[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":sh,h||(u.as="script"),u.crossOrigin="",u.href=c,o&&u.setAttribute("nonce",o),document.head.appendChild(u),h)return new Promise((f,m)=>{u.addEventListener("load",f),u.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return i.then(s=>{for(const o of s||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};const Sl="181",Nv={ROTATE:0,DOLLY:1,PAN:2},Uv={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lh=0,ac=1,ch=2,Dd=1,dh=2,Jn=3,bi=0,Yt=1,Zn=2,ni=0,ba=1,rc=2,sc=3,oc=4,uh=5,Ni=100,hh=101,fh=102,ph=103,mh=104,gh=200,xh=201,_h=202,vh=203,wo=204,Ao=205,bh=206,yh=207,Mh=208,Sh=209,Eh=210,Th=211,wh=212,Ah=213,Rh=214,Ro=0,Co=1,Po=2,Ta=3,Lo=4,Io=5,Do=6,No=7,Nd=0,Ch=1,Ph=2,xi=0,Lh=1,Ih=2,Dh=3,Nh=4,Uh=5,Oh=6,Fh=7,lc="attached",zh="detached",Ud=300,wa=301,Aa=302,Uo=303,Oo=304,ws=306,Fo=1e3,Mn=1001,zo=1002,sn=1003,kh=1004,wr=1005,kt=1006,Fs=1007,mi=1008,Ov=1008,Fn=1009,Od=1010,Fd=1011,lr=1012,El=1013,Gi=1014,Sn=1015,Na=1016,Tl=1017,wl=1018,cr=1020,zd=35902,kd=35899,Bd=1021,Vd=1022,dn=1023,dr=1026,ur=1027,Al=1028,Rl=1029,Cl=1030,Pl=1031,Ll=1033,as=33776,rs=33777,ss=33778,os=33779,ko=35840,Bo=35841,Vo=35842,Go=35843,Ho=36196,Wo=37492,Xo=37496,jo=37808,qo=37809,$o=37810,Yo=37811,Ko=37812,Jo=37813,Zo=37814,Qo=37815,el=37816,tl=37817,nl=37818,il=37819,al=37820,rl=37821,sl=36492,ol=36494,ll=36495,cl=36283,dl=36284,ul=36285,hl=36286,ps=2300,fl=2301,zs=2302,cc=2400,dc=2401,uc=2402,Bh=2500,Fv=0,zv=1,kv=2,Vh=3200,Gh=3201,Il=0,Hh=1,pi="",tn="srgb",Ra="srgb-linear",ms="linear",mt="srgb",$i=7680,hc=519,Wh=512,Xh=513,jh=514,Gd=515,qh=516,$h=517,Yh=518,Kh=519,pl=35044,fc="300 es",Nn=2e3,gs=2001;function Hd(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function hr(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Jh(){const a=hr("canvas");return a.style.display="block",a}const pc={};function xs(...a){const e="THREE."+a.shift();console.log(e,...a)}function Le(...a){const e="THREE."+a.shift();console.warn(e,...a)}function Je(...a){const e="THREE."+a.shift();console.error(e,...a)}function fr(...a){const e=a.join(" ");e in pc||(pc[e]=!0,Le(...a))}function Zh(a,e,t){return new Promise(function(n,i){function r(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mc=1234567;const ir=Math.PI/180,Ca=180/Math.PI;function un(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[a&255]+Ft[a>>8&255]+Ft[a>>16&255]+Ft[a>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function ze(a,e,t){return Math.max(e,Math.min(t,a))}function Dl(a,e){return(a%e+e)%e}function Qh(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)}function ef(a,e,t){return a!==e?(t-a)/(e-a):0}function ar(a,e,t){return(1-t)*a+t*e}function tf(a,e,t,n){return ar(a,e,1-Math.exp(-t*n))}function nf(a,e=1){return e-Math.abs(Dl(a,e*2)-e)}function af(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*(3-2*a))}function rf(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e),a*a*a*(a*(a*6-15)+10))}function sf(a,e){return a+Math.floor(Math.random()*(e-a+1))}function of(a,e){return a+Math.random()*(e-a)}function lf(a){return a*(.5-Math.random())}function cf(a){a!==void 0&&(mc=a);let e=mc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function df(a){return a*ir}function uf(a){return a*Ca}function hf(a){return(a&a-1)===0&&a!==0}function ff(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function pf(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function mf(a,e,t,n,i){const r=Math.cos,s=Math.sin,o=r(t/2),l=s(t/2),c=r((e+n)/2),h=s((e+n)/2),d=r((e-n)/2),u=s((e-n)/2),f=r((n-e)/2),m=s((n-e)/2);switch(i){case"XYX":a.set(o*h,l*d,l*u,o*c);break;case"YZY":a.set(l*u,o*h,l*d,o*c);break;case"ZXZ":a.set(l*d,l*u,o*h,o*c);break;case"XZX":a.set(o*h,l*m,l*f,o*c);break;case"YXY":a.set(l*f,o*h,l*m,o*c);break;case"ZYZ":a.set(l*m,l*f,o*h,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function ut(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const ls={DEG2RAD:ir,RAD2DEG:Ca,generateUUID:un,clamp:ze,euclideanModulo:Dl,mapLinear:Qh,inverseLerp:ef,lerp:ar,damp:tf,pingpong:nf,smoothstep:af,smootherstep:rf,randInt:sf,randFloat:of,randFloatSpread:lf,seededRandom:cf,degToRad:df,radToDeg:uf,isPowerOfTwo:hf,ceilPowerOfTwo:ff,floorPowerOfTwo:pf,setQuaternionFromProperEuler:mf,normalize:ut,denormalize:vn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*i+e.x,this.y=r*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ua{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,s,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[s+0],f=r[s+1],m=r[s+2],x=r[s+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o>=1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*x;g<0&&(u=-u,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){const w=Math.acos(g),_=Math.sin(w);p=Math.sin(p*w)/_,o=Math.sin(o*w)/_,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o;const w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,s){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[s],u=r[s+1],f=r[s+2],m=r[s+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(s){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(s-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+s)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+s)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(s-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+i*c-r*l,this._y=i*h+s*l+r*o-n*c,this._z=r*h+s*c+n*l-i*o,this._w=s*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,s=-s,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*i-o*n),h=2*(o*t-r*i),d=2*(r*n-s*t);return this.x=t+l*c+s*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*s-n*l,this.z=n*o-i*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ks.copy(this).projectOnVector(e),this.sub(ks)}reflect(e){return this.sub(ks.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ks=new I,gc=new Ua;class je{constructor(e,t,n,i,r,s,o,l,c){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,l,c)}set(e,t,n,i,r,s,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],w=i[1],_=i[4],M=i[7],v=i[2],b=i[5],A=i[8];return r[0]=s*x+o*w+l*v,r[3]=s*g+o*_+l*b,r[6]=s*p+o*M+l*A,r[1]=c*x+h*w+d*v,r[4]=c*g+h*_+d*b,r[7]=c*p+h*M+d*A,r[2]=u*x+f*w+m*v,r[5]=u*g+f*_+m*b,r[8]=u*p+f*M+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*r*h+n*o*l+i*r*c-i*s*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*s-o*c,u=o*l-h*r,f=c*r-s*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*s)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(s*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,s,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-i*c,i*l,-i*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bs.makeScale(e,t)),this}rotate(e){return this.premultiply(Bs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Bs=new je,xc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){const a={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===mt&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===mt&&(i.r=ya(i.r),i.g=ya(i.g),i.b=ya(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?ms:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return fr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return fr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[Ra]:{primaries:e,whitePoint:n,transfer:ms,toXYZ:xc,fromXYZ:_c,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:xc,fromXYZ:_c,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),a}const st=gf();function ii(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function ya(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Yi;class xf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yi===void 0&&(Yi=hr("canvas")),Yi.width=e.width,Yi.height=e.height;const i=Yi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=ii(r[s]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _f=0;class Nl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(Vs(i[s].image)):r.push(Vs(i[s]))}else r=Vs(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Vs(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?xf.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let vf=0;const Gs=new I;class Ut extends Xi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=Mn,i=Mn,r=kt,s=mi,o=dn,l=Fn,c=Ut.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=un(),this.name="",this.source=new Nl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gs).x}get height(){return this.source.getSize(Gs).y}get depth(){return this.source.getSize(Gs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fo:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fo:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Ud;Ut.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,i=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,M=(f+1)/2,v=(p+1)/2,b=(h+u)/4,A=(d+x)/4,P=(m+g)/4;return _>M&&_>v?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=A/n):M>v?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=P/i):v<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(v),n=A/r,i=P/r),this.set(n,i,r,t),this}let w=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(d-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bf extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new Ut(i);this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Nl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends bf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ul extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bv extends yi{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ul(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}}class yf extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,mn):mn.fromBufferAttribute(r,s),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}const i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Va),Rr.subVectors(this.max,Va),Ki.subVectors(e.a,Va),Ji.subVectors(e.b,Va),Zi.subVectors(e.c,Va),oi.subVectors(Ji,Ki),li.subVectors(Zi,Ji),Ai.subVectors(Ki,Zi);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ai.z,Ai.y,oi.z,0,-oi.x,li.z,0,-li.x,Ai.z,0,-Ai.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ai.y,Ai.x,0];return!Hs(t,Ki,Ji,Zi,Rr)||(t=[1,0,0,0,1,0,0,0,1],!Hs(t,Ki,Ji,Zi,Rr))?!1:(Cr.crossVectors(oi,li),t=[Cr.x,Cr.y,Cr.z],Hs(t,Ki,Ji,Zi,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hn=[new I,new I,new I,new I,new I,new I,new I,new I],mn=new I,Ar=new Si,Ki=new I,Ji=new I,Zi=new I,oi=new I,li=new I,Ai=new I,Va=new I,Rr=new I,Cr=new I,Ri=new I;function Hs(a,e,t,n,i){for(let r=0,s=a.length-3;r<=s;r+=3){Ri.fromArray(a,r);const o=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Mf=new Si,Ga=new I,Ws=new I;class ri{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Mf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);const t=Ga.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ga,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ws.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(Ws)),this.expandByPoint(Ga.copy(e.center).sub(Ws))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Wn=new I,Xs=new I,Pr=new I,ci=new I,js=new I,Lr=new I,qs=new I;class As{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xs.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Xs);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Pr),o=ci.dot(this.direction),l=-ci.dot(Pr),c=ci.lengthSq(),h=Math.abs(1-s*s);let d,u,f,m;if(h>0)if(d=s*l-o,u=s*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+s*u+2*o)+u*(s*d+u+2*l)+c}else u=r,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-s*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(s*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=s>0?-r:r,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Xs).addScaledVector(Pr,u),f}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);const n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(i>r)return null;const s=Math.sqrt(r-i),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,s,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,i,r){js.subVectors(t,e),Lr.subVectors(n,e),qs.crossVectors(js,Lr);let s=this.direction.dot(qs),o;if(s>0){if(i)return null;o=1}else if(s<0)o=-1,s=-s;else return null;ci.subVectors(this.origin,e);const l=o*this.direction.dot(Lr.crossVectors(ci,Lr));if(l<0)return null;const c=o*this.direction.dot(js.cross(ci));if(c<0||l+c>s)return null;const h=-o*ci.dot(qs);return h<0?null:this.at(h/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,i,r,s,o,l,c,h,d,u,f,m,x,g){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,l,c,h,d,u,f,m,x,g)}set(e,t,n,i,r,s,o,l,c,h,d,u,f,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),s=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=s*h,f=s*d,m=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=s*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*o,t[4]=m*o-f,t[8]=s*c,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=s*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*o,t[4]=-s*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*h,t[9]=x-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const u=s*h,f=s*d,m=o*h,x=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const u=s*l,f=s*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){const u=s*l,f=s*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=s*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sf,e,Ef)}lookAt(e,t,n){const i=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),di.crossVectors(n,Zt),di.lengthSq()===0&&(Math.abs(n.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),di.crossVectors(n,Zt)),di.normalize(),Ir.crossVectors(Zt,di),i[0]=di.x,i[4]=Ir.x,i[8]=Zt.x,i[1]=di.y,i[5]=Ir.y,i[9]=Zt.y,i[2]=di.z,i[6]=Ir.z,i[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],w=n[3],_=n[7],M=n[11],v=n[15],b=i[0],A=i[4],P=i[8],E=i[12],S=i[1],L=i[5],F=i[9],B=i[13],G=i[2],W=i[6],j=i[10],ae=i[14],X=i[3],re=i[7],ce=i[11],we=i[15];return r[0]=s*b+o*S+l*G+c*X,r[4]=s*A+o*L+l*W+c*re,r[8]=s*P+o*F+l*j+c*ce,r[12]=s*E+o*B+l*ae+c*we,r[1]=h*b+d*S+u*G+f*X,r[5]=h*A+d*L+u*W+f*re,r[9]=h*P+d*F+u*j+f*ce,r[13]=h*E+d*B+u*ae+f*we,r[2]=m*b+x*S+g*G+p*X,r[6]=m*A+x*L+g*W+p*re,r[10]=m*P+x*F+g*j+p*ce,r[14]=m*E+x*B+g*ae+p*we,r[3]=w*b+_*S+M*G+v*X,r[7]=w*A+_*L+M*W+v*re,r[11]=w*P+_*F+M*j+v*ce,r[15]=w*E+_*B+M*ae+v*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*f-n*l*f)+x*(+t*l*f-t*c*u+r*s*u-i*s*f+i*c*h-r*l*h)+g*(+t*c*d-t*o*f-r*s*d+n*s*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*d+t*o*u+i*s*d-n*s*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],w=d*g*c-x*u*c+x*l*f-o*g*f-d*l*p+o*u*p,_=m*u*c-h*g*c-m*l*f+s*g*f+h*l*p-s*u*p,M=h*x*c-m*d*c+m*o*f-s*x*f-h*o*p+s*d*p,v=m*d*l-h*x*l-m*o*u+s*x*u+h*o*g-s*d*g,b=t*w+n*_+i*M+r*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=w*A,e[1]=(x*u*r-d*g*r-x*i*f+n*g*f+d*i*p-n*u*p)*A,e[2]=(o*g*r-x*l*r+x*i*c-n*g*c-o*i*p+n*l*p)*A,e[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*f-n*l*f)*A,e[4]=_*A,e[5]=(h*g*r-m*u*r+m*i*f-t*g*f-h*i*p+t*u*p)*A,e[6]=(m*l*r-s*g*r-m*i*c+t*g*c+s*i*p-t*l*p)*A,e[7]=(s*u*r-h*l*r+h*i*c-t*u*c-s*i*f+t*l*f)*A,e[8]=M*A,e[9]=(m*d*r-h*x*r-m*n*f+t*x*f+h*n*p-t*d*p)*A,e[10]=(s*x*r-m*o*r+m*n*c-t*x*c-s*n*p+t*o*p)*A,e[11]=(h*o*r-s*d*r-h*n*c+t*d*c+s*n*f-t*o*f)*A,e[12]=v*A,e[13]=(h*x*i-m*d*i+m*n*u-t*x*u-h*n*g+t*d*g)*A,e[14]=(m*o*i-s*x*i-m*n*l+t*x*l+s*n*g-t*o*g)*A,e[15]=(s*d*i-h*o*i+h*n*l-t*d*l-s*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,s=e.x,o=e.y,l=e.z,c=r*s,h=r*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*s,0,c*l-i*o,h*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,s){return this.set(1,n,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,h=s+s,d=o+o,u=r*c,f=r*h,m=r*d,x=s*h,g=s*d,p=o*d,w=l*c,_=l*h,M=l*d,v=n.x,b=n.y,A=n.z;return i[0]=(1-(x+p))*v,i[1]=(f+M)*v,i[2]=(m-_)*v,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(u+p))*b,i[6]=(g+w)*b,i[7]=0,i[8]=(m+_)*A,i[9]=(g-w)*A,i[10]=(1-(u+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Qi.set(i[0],i[1],i[2]).length();const s=Qi.set(i[4],i[5],i[6]).length(),o=Qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],gn.copy(this);const c=1/r,h=1/s,d=1/o;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),n.x=r,n.y=s,n.z=o,this}makePerspective(e,t,n,i,r,s,o=Nn,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let m,x;if(l)m=r/(s-r),x=s*r/(s-r);else if(o===Nn)m=-(s+r)/(s-r),x=-2*s*r/(s-r);else if(o===gs)m=-s/(s-r),x=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,s,o=Nn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let m,x;if(l)m=1/(s-r),x=s/(s-r);else if(o===Nn)m=-2/(s-r),x=-(s+r)/(s-r);else if(o===gs)m=-1/(s-r),x=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Qi=new I,gn=new Qe,Sf=new I(0,0,0),Ef=new I(1,1,1),di=new I,Ir=new I,Zt=new I,vc=new Qe,bc=new Ua;class zn{constructor(e=0,t=0,n=0,i=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";let Wd=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tf=0;const yc=new I,ea=new Ua,Xn=new Qe,Dr=new I,Ha=new I,wf=new I,Af=new Ua,Mc=new I(1,0,0),Sc=new I(0,1,0),Ec=new I(0,0,1),Tc={type:"added"},Rf={type:"removed"},ta={type:"childadded",child:null},$s={type:"childremoved",child:null};class wt extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new I,t=new zn,n=new Ua,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new je}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,t){return ea.setFromAxisAngle(e,t),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(Mc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(Ec,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(Ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ha,Dr,this.up):Xn.lookAt(Dr,Ha,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),ea.setFromRotationMatrix(Xn),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),ta.child=e,this.dispatchEvent(ta),ta.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rf),$s.child=e,this.dispatchEvent($s),$s.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,e,wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,Af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function s(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}wt.DEFAULT_UP=new I(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new I,jn=new I,Ys=new I,qn=new I,na=new I,ia=new I,wc=new I,Ks=new I,Js=new I,Zs=new I,Qs=new lt,eo=new lt,to=new lt;class bn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xn.subVectors(e,t),i.cross(xn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xn.subVectors(i,t),jn.subVectors(n,t),Ys.subVectors(e,t);const s=xn.dot(xn),o=xn.dot(jn),l=xn.dot(Ys),c=jn.dot(jn),h=jn.dot(Ys),d=s*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(s*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,i,r,s,o,l){return this.getBarycoord(e,t,n,i,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(s,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,s){return Qs.setScalar(0),eo.setScalar(0),to.setScalar(0),Qs.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(Qs,r.x),s.addScaledVector(eo,r.y),s.addScaledVector(to,r.z),s}static isFrontFacing(e,t,n,i){return xn.subVectors(n,t),jn.subVectors(e,t),xn.cross(jn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),xn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let s,o;na.subVectors(i,n),ia.subVectors(r,n),Ks.subVectors(e,n);const l=na.dot(Ks),c=ia.dot(Ks);if(l<=0&&c<=0)return t.copy(n);Js.subVectors(e,i);const h=na.dot(Js),d=ia.dot(Js);if(h>=0&&d<=h)return t.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(na,s);Zs.subVectors(e,r);const f=na.dot(Zs),m=ia.dot(Zs);if(m>=0&&f<=m)return t.copy(r);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ia,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return wc.subVectors(r,i),o=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(wc,o);const p=1/(g+x+u);return s=x*p,o=u*p,t.copy(n).addScaledVector(na,s).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function no(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Dl(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=no(s,r,e+1/3),this.g=no(s,r,e),this.b=no(s,r,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){const n=Xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return st.workingToColorSpace(zt.copy(this),e),Math.round(ze(zt.r*255,0,255))*65536+Math.round(ze(zt.g*255,0,255))*256+Math.round(ze(zt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(zt.copy(this),t);const n=zt.r,i=zt.g,r=zt.b,s=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+s)/2;if(o===s)l=0,c=0;else{const d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=tn){st.workingToColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,i=zt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Nr);const n=ar(ui.h,Nr.h,t),i=ar(ui.s,Nr.s,t),r=ar(ui.l,Nr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Ze;Ze.NAMES=Xd;let Cf=0;class Ei extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=un(),this.name="",this.type="Material",this.blending=ba,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=Ao,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ba&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ao&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const s=[];for(const o in r){const l=r[o];delete l.metadata,s.push(l)}return s}if(t){const r=i(e.textures),s=i(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class jd extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qn=Pf();function Pf(){const a=new ArrayBuffer(4),e=new Float32Array(a),t=new Uint32Array(a),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:s,offsetTable:o}}function Lf(a){Math.abs(a)>65504&&Le("DataUtils.toHalfFloat(): Value out of range."),a=ze(a,-65504,65504),Qn.floatView[0]=a;const e=Qn.uint32View[0],t=e>>23&511;return Qn.baseTable[t]+((e&8388607)>>Qn.shiftTable[t])}function If(a){const e=a>>10;return Qn.uint32View[0]=Qn.mantissaTable[Qn.offsetTable[e]+(a&1023)]+Qn.exponentTable[e],Qn.floatView[0]}class Gv{static toHalfFloat(e){return Lf(e)}static fromHalfFloat(e){return If(e)}}const At=new I,Ur=new le;let Df=0;class hn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}}class qd extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $d extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Nf=0;const ln=new Qe,io=new wt,aa=new I,Qt=new Si,Wa=new Si,Pt=new I;class Ot extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?$d:qd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const o=t[r];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(Qt.min,Wa.min),Qt.expandByPoint(Pt),Pt.addVectors(Qt.max,Wa.max),Qt.expandByPoint(Pt)):(Qt.expandByPoint(Wa.min),Qt.expandByPoint(Wa.max))}Qt.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)Pt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Pt));if(t)for(let r=0,s=t.length;r<s;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(aa.fromBufferAttribute(e,c),Pt.add(aa)),i=Math.max(i,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;const c=new I,h=new I,d=new I,u=new le,f=new le,m=new le,x=new I,g=new I;function p(P,E,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),o[P].add(x),o[E].add(x),o[S].add(x),l[P].add(g),l[E].add(g),l[S].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,E=w.length;P<E;++P){const S=w[P],L=S.start,F=S.count;for(let B=L,G=L+F;B<G;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const _=new I,M=new I,v=new I,b=new I;function A(P){v.fromBufferAttribute(i,P),b.copy(v);const E=o[P];_.copy(E),_.sub(v.multiplyScalar(v.dot(E))).normalize(),M.crossVectors(b,E);const L=M.dot(l[P])<0?-1:1;s.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,E=w.length;P<E;++P){const S=w[P],L=S.start,F=S.count;for(let B=L,G=L+F;B<G;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new I,r=new I,s=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),h.subVectors(s,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new hn(u,h,d)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,h=s.length;c<h;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ac=new Qe,Ci=new As,Or=new ri,Rc=new I,Fr=new I,zr=new I,kr=new I,ao=new I,Br=new I,Cc=new I,Vr=new I;class An extends wt{constructor(e=new Ot,t=new jd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(ao.fromBufferAttribute(d,e),s?Br.addScaledVector(ao,h):Br.addScaledVector(ao.sub(t),h))}t.add(Br)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(Or.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Or,Rc)===null||Ci.origin.distanceToSquared(Rc)>(e.far-e.near)**2))&&(Ac.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let i;const r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=s[g.materialIndex],w=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=w,v=_;M<v;M+=3){const b=o.getX(M),A=o.getX(M+1),P=o.getX(M+2);i=Gr(this,p,e,n,c,h,d,b,A,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const w=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);i=Gr(this,s,e,n,c,h,d,w,_,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=s[g.materialIndex],w=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=w,v=_;M<v;M+=3){const b=M,A=M+1,P=M+2;i=Gr(this,p,e,n,c,h,d,b,A,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const w=g,_=g+1,M=g+2;i=Gr(this,s,e,n,c,h,d,w,_,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Uf(a,e,t,n,i,r,s,o){let l;if(e.side===Yt?l=n.intersectTriangle(s,r,i,!0,o):l=n.intersectTriangle(i,r,s,e.side===bi,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(Vr);return c<t.near||c>t.far?null:{distance:c,point:Vr.clone(),object:a}}function Gr(a,e,t,n,i,r,s,o,l,c){a.getVertexPosition(o,Fr),a.getVertexPosition(l,zr),a.getVertexPosition(c,kr);const h=Uf(a,e,t,n,Fr,zr,kr,Cc);if(h){const d=new I;bn.getBarycoord(Cc,Fr,zr,kr,d),i&&(h.uv=bn.getInterpolatedAttribute(i,o,l,c,d,new le)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,d,new le)),s&&(h.normal=bn.getInterpolatedAttribute(s,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new I,materialIndex:0};bn.getNormal(Fr,zr,kr,u.normal),h.face=u,h.barycoord=d}return h}class yr extends Ot{constructor(e=1,t=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};const o=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,s,r,0),m("z","y","x",1,-1,n,t,-e,s,r,1),m("x","z","y",1,1,e,n,t,i,s,2),m("x","z","y",1,-1,e,n,-t,i,s,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2));function m(x,g,p,w,_,M,v,b,A,P,E){const S=M/A,L=v/P,F=M/2,B=v/2,G=b/2,W=A+1,j=P+1;let ae=0,X=0;const re=new I;for(let ce=0;ce<j;ce++){const we=ce*L-B;for(let Ye=0;Ye<W;Ye++){const et=Ye*S-F;re[x]=et*w,re[g]=we*_,re[p]=G,c.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[p]=b>0?1:-1,h.push(re.x,re.y,re.z),d.push(Ye/A),d.push(1-ce/P),ae+=1}}for(let ce=0;ce<P;ce++)for(let we=0;we<A;we++){const Ye=u+we+W*ce,et=u+we+W*(ce+1),ot=u+(we+1)+W*(ce+1),dt=u+(we+1)+W*ce;l.push(Ye,et,dt),l.push(et,ot,dt),X+=6}o.addGroup(f,X,E),f+=X,u+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Pa(a){const e={};for(const t in a){e[t]={};for(const n in a[t]){const i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(a){const e={};for(let t=0;t<a.length;t++){const n=Pa(a[t]);for(const i in n)e[i]=n[i]}return e}function Of(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function Yd(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Ff={clone:Pa,merge:Gt};var zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pa(e.uniforms),this.uniformsGroups=Of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}let Kd=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const hi=new I,Pc=new le,Lc=new le;class an extends Kd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Pc,Lc),t.subVectors(Lc,Pc)}setViewOffset(e,t,n,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ir*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*i/l,t-=s.offsetY*n/c,i*=s.width/l,n*=s.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ra=-90,sa=1;class Bf extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new an(ra,sa,e,t);i.layers=this.layers,this.add(i);const r=new an(ra,sa,e,t);r.layers=this.layers,this.add(r);const s=new an(ra,sa,e,t);s.layers=this.layers,this.add(s);const o=new an(ra,sa,e,t);o.layers=this.layers,this.add(o);const l=new an(ra,sa,e,t);l.layers=this.layers,this.add(l);const c=new an(ra,sa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,s,o,l]=t;for(const c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,s),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Jd extends Ut{constructor(e=[],t=wa,n,i,r,s,o,l,c,h){super(e,t,n,i,r,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vf extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Jd(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new yr(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Pa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:ni});r.uniforms.tEquirect.value=t;const s=new An(i,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=kt),new Bf(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(r)}}class Hr extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gf={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Hr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Wv extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Xv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vt=new I;class Zd{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zd(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ic=new I,Dc=new lt,Nc=new lt,Hf=new I,Uc=new Qe,Wr=new I,so=new ri,Oc=new Qe,oo=new As;class jv extends An{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lc,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wr),this.boundingBox.expandByPoint(Wr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wr),this.boundingSphere.expandByPoint(Wr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),e.ray.intersectsSphere(so)!==!1&&(Oc.copy(i).invert(),oo.copy(e.ray).applyMatrix4(Oc),!(this.boundingBox!==null&&oo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Dc.fromBufferAttribute(i.attributes.skinIndex,e),Nc.fromBufferAttribute(i.attributes.skinWeight,e),Ic.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const s=Nc.getComponent(r);if(s!==0){const o=Dc.getComponent(r);Uc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Hf.copy(Ic).applyMatrix4(Uc),s)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Wf extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rs extends Ut{constructor(e=null,t=1,n=1,i,r,s,o,l,c=sn,h=sn,d,u){super(null,s,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fc=new Qe,Xf=new Qe;class Qd{constructor(e=[],t=[]){this.uuid=un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,s=e.length;r<s;r++){const o=e[r]?e[r].matrixWorld:Xf;Fc.multiplyMatrices(o,t[r]),Fc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Qd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Rs(t,e,e,dn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let s=t[r];s===void 0&&(Le("Skeleton: No bone found with UUID:",r),s=new Wf),this.bones.push(s),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const s=t[i];e.bones.push(s.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class zc extends hn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const oa=new Qe,kc=new Qe,Xr=[],Bc=new Si,jf=new Qe,Xa=new An,ja=new ri;class qv extends An{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,jf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),Bc.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(Bc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),ja.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[s+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(n),e.ray.intersectsSphere(ja)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,oa),kc.multiplyMatrices(n,oa),Xa.matrixWorld=kc,Xa.raycast(e,Xr);for(let s=0,o=Xr.length;s<o;s++){const l=Xr[s];l.instanceId=r,l.object=this,t.push(l)}Xr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(i*this.count),i,this.count,Al,Sn));const r=this.morphTexture.source.data.data;let s=0;for(let c=0;c<n.length;c++)s+=n[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lo=new I,qf=new I,$f=new je;class Di{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=lo.subVectors(n,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(lo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||$f.getNormalMatrix(e),i=this.coplanarPoint(lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new ri,Yf=new le(.5,.5),jr=new I;class Ol{constructor(e=new Di,t=new Di,n=new Di,i=new Di,r=new Di,s=new Di){this.planes=[e,t,n,i,r,s]}set(e,t,n,i,r,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){const i=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],w=r[12],_=r[13],M=r[14],v=r[15];if(i[0].setComponents(c-s,f-h,p-m,v-w).normalize(),i[1].setComponents(c+s,f+h,p+m,v+w).normalize(),i[2].setComponents(c+o,f+d,p+x,v+_).normalize(),i[3].setComponents(c-o,f-d,p-x,v-_).normalize(),n)i[4].setComponents(l,u,g,M).normalize(),i[5].setComponents(c-l,f-u,p-g,v-M).normalize();else if(i[4].setComponents(c-l,f-u,p-g,v-M).normalize(),t===Nn)i[5].setComponents(c+l,f+u,p+g,v+M).normalize();else if(t===gs)i[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=Yf.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(jr.x=i.normal.x>0?e.max.x:e.min.x,jr.y=i.normal.y>0?e.max.y:e.min.y,jr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Kf extends Ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _s=new I,vs=new I,Vc=new Qe,qa=new As,qr=new ri,co=new I,Gc=new I;class eu extends wt{constructor(e=new Ot,t=new Kf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)_s.fromBufferAttribute(t,i-1),vs.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_s.distanceTo(vs);e.setAttribute("lineDistance",new ht(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;Vc.copy(i).invert(),qa.copy(e.ray).applyMatrix4(Vc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,s.start),m=Math.min(h.count,s.start+s.count);for(let x=f,g=m-1;x<g;x+=c){const p=h.getX(x),w=h.getX(x+1),_=$r(this,e,qa,l,p,w,x);_&&t.push(_)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=$r(this,e,qa,l,x,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,s.start),m=Math.min(u.count,s.start+s.count);for(let x=f,g=m-1;x<g;x+=c){const p=$r(this,e,qa,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=$r(this,e,qa,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function $r(a,e,t,n,i,r,s){const o=a.geometry.attributes.position;if(_s.fromBufferAttribute(o,i),vs.fromBufferAttribute(o,r),t.distanceSqToSegment(_s,vs,co,Gc)>n)return;co.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(co);if(!(c<e.near||c>e.far))return{distance:c,point:Gc.clone().applyMatrix4(a.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:a}}const Hc=new I,Wc=new I;class $v extends eu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Hc.fromBufferAttribute(t,i),Wc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Hc.distanceTo(Wc);e.setAttribute("lineDistance",new ht(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yv extends eu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Jf extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xc=new Qe,ml=new As,Yr=new ri,Kr=new I;class Kv extends wt{constructor(e=new Ot,t=new Jf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=r,e.ray.intersectsSphere(Yr)===!1)return;Xc.copy(i).invert(),ml.copy(e.ray).applyMatrix4(Xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let m=u,x=f;m<x;m++){const g=c.getX(m);Kr.fromBufferAttribute(d,g),jc(Kr,g,l,i,e,t,this)}}else{const u=Math.max(0,s.start),f=Math.min(d.count,s.start+s.count);for(let m=u,x=f;m<x;m++)Kr.fromBufferAttribute(d,m),jc(Kr,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jc(a,e,t,n,i,r,s){const o=ml.distanceSqToPoint(a);if(o<t){const l=new I;ml.closestPointToPoint(a,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class Zf extends Ut{constructor(e,t,n,i,r,s,o,l,c){super(e,t,n,i,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tu extends Ut{constructor(e,t,n=Gi,i,r,s,o=sn,l=sn,c,h=dr,d=1){if(h!==dr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,r,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class nu extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class iu extends Ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],s=[],o=[],l=[],c=new I,h=new le;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new iu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class au extends Ot{constructor(e=1,t=1,n=1,i=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=n/2;let p=0;w(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(f,2));function w(){const M=new I,v=new I;let b=0;const A=(t-e)/n;for(let P=0;P<=r;P++){const E=[],S=P/r,L=S*(t-e)+e;for(let F=0;F<=i;F++){const B=F/i,G=B*l+o,W=Math.sin(G),j=Math.cos(G);v.x=L*W,v.y=-S*n+g,v.z=L*j,d.push(v.x,v.y,v.z),M.set(W,A,j).normalize(),u.push(M.x,M.y,M.z),f.push(B,1-S),E.push(m++)}x.push(E)}for(let P=0;P<i;P++)for(let E=0;E<r;E++){const S=x[E][P],L=x[E+1][P],F=x[E+1][P+1],B=x[E][P+1];(e>0||E!==0)&&(h.push(S,L,B),b+=3),(t>0||E!==r-1)&&(h.push(L,F,B),b+=3)}c.addGroup(p,b,0),p+=b}function _(M){const v=m,b=new le,A=new I;let P=0;const E=M===!0?e:t,S=M===!0?1:-1;for(let F=1;F<=i;F++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;const L=m;for(let F=0;F<=i;F++){const G=F/i*l+o,W=Math.cos(G),j=Math.sin(G);A.x=E*j,A.y=g*S,A.z=E*W,d.push(A.x,A.y,A.z),u.push(0,S,0),b.x=W*.5+.5,b.y=j*.5*S+.5,f.push(b.x,b.y),m++}for(let F=0;F<i;F++){const B=v+F,G=L+F;M===!0?h.push(G,G+1,B):h.push(G+1,G,B),P+=3}c.addGroup(p,P,M===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new au(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let s;t?s=t:s=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-s,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===s)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(s-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),o=this.getPoint(r),l=t||(s.isVector2?new le:new I);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],r=[],s=[],o=new I,l=new Qe;for(let f=0;f<=e;f++){const m=f/e;i[f]=this.getTangentAt(m,new I)}r[0]=new I,s[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),s[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ze(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}s[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(ze(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),s[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Fl extends Gn{constructor(e=0,t=0,n=1,i=1,r=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qf extends Fl{constructor(e,t,n,i,r,s){super(e,t,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function zl(){let a=0,e=0,t=0,n=0;function i(r,s,o,l){a=r,e=o,t=-3*r+3*s-2*o-l,n=2*r-2*s+o+l}return{initCatmullRom:function(r,s,o,l,c){i(s,o,c*(o-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,o,l,c,h,d){let u=(s-r)/c-(o-r)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,f*=h,i(s,o,u,f)},calc:function(r){const s=r*r,o=s*r;return a+e*r+t*s+n*o}}}const Jr=new I,uo=new zl,ho=new zl,fo=new zl;class ep extends Gn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,s=(r-(this.closed?0:1))*e;let o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Jr.subVectors(i[0],i[1]).add(i[0]),c=Jr);const d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Jr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),uo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),ho.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),fo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(uo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ho.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),fo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(uo.calc(l),ho.calc(l),fo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function qc(a,e,t,n,i){const r=(n-e)*.5,s=(i-t)*.5,o=a*a,l=a*o;return(2*t-2*n+r+s)*l+(-3*t+3*n-2*r-s)*o+r*a+t}function tp(a,e){const t=1-a;return t*t*e}function np(a,e){return 2*(1-a)*a*e}function ip(a,e){return a*a*e}function rr(a,e,t,n){return tp(a,e)+np(a,t)+ip(a,n)}function ap(a,e){const t=1-a;return t*t*t*e}function rp(a,e){const t=1-a;return 3*t*t*a*e}function sp(a,e){return 3*(1-a)*a*a*e}function op(a,e){return a*a*a*e}function sr(a,e,t,n,i){return ap(a,e)+rp(a,t)+sp(a,n)+op(a,i)}class ru extends Gn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(sr(e,i.x,r.x,s.x,o.x),sr(e,i.y,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lp extends Gn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(sr(e,i.x,r.x,s.x,o.x),sr(e,i.y,r.y,s.y,o.y),sr(e,i.z,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class su extends Gn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cp extends Gn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends Gn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(rr(e,i.x,r.x,s.x),rr(e,i.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lu extends Gn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(rr(e,i.x,r.x,s.x),rr(e,i.y,r.y,s.y),rr(e,i.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cu extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,i=this.points,r=(i.length-1)*e,s=Math.floor(r),o=r-s,l=i[s===0?s:s-1],c=i[s],h=i[s>i.length-2?i.length-1:s+1],d=i[s>i.length-3?i.length-1:s+2];return n.set(qc(o,l.x,c.x,h.x,d.x),qc(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new le().fromArray(i))}return this}}var bs=Object.freeze({__proto__:null,ArcCurve:Qf,CatmullRomCurve3:ep,CubicBezierCurve:ru,CubicBezierCurve3:lp,EllipseCurve:Fl,LineCurve:su,LineCurve3:cp,QuadraticBezierCurve:ou,QuadraticBezierCurve3:lu,SplineCurve:cu});class dp extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bs[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const s=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new bs[i.type]().fromJSON(i))}return this}}class $c extends dp{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new su(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new ou(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,s){const o=new ru(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new cu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,s){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,s),this}absarc(e,t,n,i,r,s){return this.absellipse(e,t,n,n,i,r,s),this}ellipse(e,t,n,i,r,s,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,s,o,l),this}absellipse(e,t,n,i,r,s,o,l){const c=new Fl(e,t,n,i,r,s,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class up extends $c{constructor(e){super(e),this.uuid=un(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new $c().fromJSON(i))}return this}}function hp(a,e,t=2){const n=e&&e.length,i=n?e[0]*t:a.length;let r=du(a,0,i,t,!0);const s=[];if(!r||r.next===r.prev)return s;let o,l,c;if(n&&(r=xp(a,e,r,t)),a.length>80*t){o=a[0],l=a[1];let h=o,d=l;for(let u=t;u<i;u+=t){const f=a[u],m=a[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return pr(r,s,t,o,l,c,0),s}function du(a,e,t,n,i){let r;if(i===Rp(a,e,t,n)>0)for(let s=e;s<t;s+=n)r=Yc(s/n|0,a[s],a[s+1],r);else for(let s=t-n;s>=e;s-=n)r=Yc(s/n|0,a[s],a[s+1],r);return r&&La(r,r.next)&&(gr(r),r=r.next),r}function Hi(a,e){if(!a)return a;e||(e=a);let t=a,n;do if(n=!1,!t.steiner&&(La(t,t.next)||Mt(t.prev,t,t.next)===0)){if(gr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function pr(a,e,t,n,i,r,s){if(!a)return;!s&&r&&Mp(a,n,i,r);let o=a;for(;a.prev!==a.next;){const l=a.prev,c=a.next;if(r?pp(a,n,i,r):fp(a)){e.push(l.i,a.i,c.i),gr(a),a=c.next,o=c.next;continue}if(a=c,a===o){s?s===1?(a=mp(Hi(a),e),pr(a,e,t,n,i,r,2)):s===2&&gp(a,e,t,n,i,r):pr(Hi(a),e,t,n,i,r,1);break}}}function fp(a){const e=a.prev,t=a,n=a.next;if(Mt(e,t,n)>=0)return!1;const i=e.x,r=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,s),d=Math.min(o,l,c),u=Math.max(i,r,s),f=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Za(i,o,r,l,s,c,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function pp(a,e,t,n){const i=a.prev,r=a,s=a.next;if(Mt(i,r,s)>=0)return!1;const o=i.x,l=r.x,c=s.x,h=i.y,d=r.y,u=s.y,f=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),p=gl(f,m,e,t,n),w=gl(x,g,e,t,n);let _=a.prevZ,M=a.nextZ;for(;_&&_.z>=p&&M&&M.z<=w;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==s&&Za(o,h,l,d,c,u,_.x,_.y)&&Mt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==s&&Za(o,h,l,d,c,u,M.x,M.y)&&Mt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==s&&Za(o,h,l,d,c,u,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=w;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==s&&Za(o,h,l,d,c,u,M.x,M.y)&&Mt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function mp(a,e){let t=a;do{const n=t.prev,i=t.next.next;!La(n,i)&&hu(n,t,t.next,i)&&mr(n,i)&&mr(i,n)&&(e.push(n.i,t.i,i.i),gr(t),gr(t.next),t=a=i),t=t.next}while(t!==a);return Hi(t)}function gp(a,e,t,n,i,r){let s=a;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Tp(s,o)){let l=fu(s,o);s=Hi(s,s.next),l=Hi(l,l.next),pr(s,e,t,n,i,r,0),pr(l,e,t,n,i,r,0);return}o=o.next}s=s.next}while(s!==a)}function xp(a,e,t,n){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r]*n,l=r<s-1?e[r+1]*n:a.length,c=du(a,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ep(c))}i.sort(_p);for(let r=0;r<i.length;r++)t=vp(i[r],t);return t}function _p(a,e){let t=a.x-e.x;if(t===0&&(t=a.y-e.y,t===0)){const n=(a.next.y-a.y)/(a.next.x-a.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function vp(a,e){const t=bp(a,e);if(!t)return e;const n=fu(t,a);return Hi(n,n.next),Hi(t,t.next)}function bp(a,e){let t=e;const n=a.x,i=a.y;let r=-1/0,s;if(La(a,t))return t;do{if(La(a,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,s=t.x<t.next.x?t:t.next,d===n))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0;t=s;do{if(n>=t.x&&t.x>=l&&n!==t.x&&uu(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);mr(t,a)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&yp(s,t)))&&(s=t,h=d)}t=t.next}while(t!==o);return s}function yp(a,e){return Mt(a.prev,a,e.prev)<0&&Mt(e.next,a,a.next)<0}function Mp(a,e,t,n){let i=a;do i.z===0&&(i.z=gl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==a);i.prevZ.nextZ=null,i.prevZ=null,Sp(i)}function Sp(a){let e,t=1;do{let n=a,i;a=null;let r=null;for(e=0;n;){e++;let s=n,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(i=n,n=n.nextZ,o--):(i=s,s=s.nextZ,l--),r?r.nextZ=i:a=i,i.prevZ=r,r=i;n=s}r.nextZ=null,t*=2}while(e>1);return a}function gl(a,e,t,n,i){return a=(a-t)*i|0,e=(e-n)*i|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function Ep(a){let e=a,t=a;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==a);return t}function uu(a,e,t,n,i,r,s,o){return(i-s)*(e-o)>=(a-s)*(r-o)&&(a-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(i-s)*(n-o)}function Za(a,e,t,n,i,r,s,o){return!(a===s&&e===o)&&uu(a,e,t,n,i,r,s,o)}function Tp(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!wp(a,e)&&(mr(a,e)&&mr(e,a)&&Ap(a,e)&&(Mt(a.prev,a,e.prev)||Mt(a,e.prev,e))||La(a,e)&&Mt(a.prev,a,a.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(a,e,t){return(e.y-a.y)*(t.x-e.x)-(e.x-a.x)*(t.y-e.y)}function La(a,e){return a.x===e.x&&a.y===e.y}function hu(a,e,t,n){const i=Qr(Mt(a,e,t)),r=Qr(Mt(a,e,n)),s=Qr(Mt(t,n,a)),o=Qr(Mt(t,n,e));return!!(i!==r&&s!==o||i===0&&Zr(a,t,e)||r===0&&Zr(a,n,e)||s===0&&Zr(t,a,n)||o===0&&Zr(t,e,n))}function Zr(a,e,t){return e.x<=Math.max(a.x,t.x)&&e.x>=Math.min(a.x,t.x)&&e.y<=Math.max(a.y,t.y)&&e.y>=Math.min(a.y,t.y)}function Qr(a){return a>0?1:a<0?-1:0}function wp(a,e){let t=a;do{if(t.i!==a.i&&t.next.i!==a.i&&t.i!==e.i&&t.next.i!==e.i&&hu(t,t.next,a,e))return!0;t=t.next}while(t!==a);return!1}function mr(a,e){return Mt(a.prev,a,a.next)<0?Mt(a,e,a.next)>=0&&Mt(a,a.prev,e)>=0:Mt(a,e,a.prev)<0||Mt(a,a.next,e)<0}function Ap(a,e){let t=a,n=!1;const i=(a.x+e.x)/2,r=(a.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==a);return n}function fu(a,e){const t=xl(a.i,a.x,a.y),n=xl(e.i,e.x,e.y),i=a.next,r=e.prev;return a.next=e,e.prev=a,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yc(a,e,t,n){const i=xl(a,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function gr(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function xl(a,e,t){return{i:a,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rp(a,e,t,n){let i=0;for(let r=e,s=t-n;r<t;r+=n)i+=(a[s]-a[r])*(a[r+1]+a[s+1]),s=r;return i}class Cp{static triangulate(e,t,n=2){return hp(e,t,n)}}class ga{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ga.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Kc(e),Jc(n,e);let s=e.length;t.forEach(Kc);for(let l=0;l<t.length;l++)i.push(s),s+=t[l].length,Jc(n,t[l]);const o=Cp.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Kc(a){const e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function Jc(a,e){for(let t=0;t<e.length;t++)a.push(e[t].x),a.push(e[t].y)}class pu extends Ot{constructor(e=new up([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s(c)}this.setAttribute("position",new ht(i,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function s(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Pp;let _,M=!1,v,b,A,P;p&&(_=p.getSpacedPoints(h),M=!0,u=!1,v=p.computeFrenetFrames(h,!1),b=new I,A=new I,P=new I),u||(g=0,f=0,m=0,x=0);const E=o.extractPoints(c);let S=E.shape;const L=E.holes;if(!ga.isClockWise(S)){S=S.reverse();for(let Q=0,C=L.length;Q<C;Q++){const Z=L[Q];ga.isClockWise(Z)&&(L[Q]=Z.reverse())}}function B(Q){const Z=10000000000000001e-36;let ie=Q[0];for(let oe=1;oe<=Q.length;oe++){const te=oe%Q.length,Se=Q[te],pe=Se.x-ie.x,be=Se.y-ie.y,R=pe*pe+be*be,y=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(ie.x),Math.abs(ie.y)),O=Z*y*y;if(R<=O){Q.splice(te,1),oe--;continue}ie=Se}}B(S),L.forEach(B);const G=L.length,W=S;for(let Q=0;Q<G;Q++){const C=L[Q];S=S.concat(C)}function j(Q,C,Z){return C||Je("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(C,Z)}const ae=S.length;function X(Q,C,Z){let ie,oe,te;const Se=Q.x-C.x,pe=Q.y-C.y,be=Z.x-Q.x,R=Z.y-Q.y,y=Se*Se+pe*pe,O=Se*R-pe*be;if(Math.abs(O)>Number.EPSILON){const H=Math.sqrt(y),K=Math.sqrt(be*be+R*R),V=C.x-pe/H,Ce=C.y+Se/H,me=Z.x-R/K,Ie=Z.y+be/K,Ae=((me-V)*R-(Ie-Ce)*be)/(Se*R-pe*be);ie=V+Se*Ae-Q.x,oe=Ce+pe*Ae-Q.y;const ee=ie*ie+oe*oe;if(ee<=2)return new le(ie,oe);te=Math.sqrt(ee/2)}else{let H=!1;Se>Number.EPSILON?be>Number.EPSILON&&(H=!0):Se<-Number.EPSILON?be<-Number.EPSILON&&(H=!0):Math.sign(pe)===Math.sign(R)&&(H=!0),H?(ie=-pe,oe=Se,te=Math.sqrt(y)):(ie=Se,oe=pe,te=Math.sqrt(y/2))}return new le(ie/te,oe/te)}const re=[];for(let Q=0,C=W.length,Z=C-1,ie=Q+1;Q<C;Q++,Z++,ie++)Z===C&&(Z=0),ie===C&&(ie=0),re[Q]=X(W[Q],W[Z],W[ie]);const ce=[];let we,Ye=re.concat();for(let Q=0,C=G;Q<C;Q++){const Z=L[Q];we=[];for(let ie=0,oe=Z.length,te=oe-1,Se=ie+1;ie<oe;ie++,te++,Se++)te===oe&&(te=0),Se===oe&&(Se=0),we[ie]=X(Z[ie],Z[te],Z[Se]);ce.push(we),Ye=Ye.concat(we)}let et;if(g===0)et=ga.triangulateShape(W,L);else{const Q=[],C=[];for(let Z=0;Z<g;Z++){const ie=Z/g,oe=f*Math.cos(ie*Math.PI/2),te=m*Math.sin(ie*Math.PI/2)+x;for(let Se=0,pe=W.length;Se<pe;Se++){const be=j(W[Se],re[Se],te);Ne(be.x,be.y,-oe),ie===0&&Q.push(be)}for(let Se=0,pe=G;Se<pe;Se++){const be=L[Se];we=ce[Se];const R=[];for(let y=0,O=be.length;y<O;y++){const H=j(be[y],we[y],te);Ne(H.x,H.y,-oe),ie===0&&R.push(H)}ie===0&&C.push(R)}}et=ga.triangulateShape(Q,C)}const ot=et.length,dt=m+x;for(let Q=0;Q<ae;Q++){const C=u?j(S[Q],Ye[Q],dt):S[Q];M?(A.copy(v.normals[0]).multiplyScalar(C.x),b.copy(v.binormals[0]).multiplyScalar(C.y),P.copy(_[0]).add(A).add(b),Ne(P.x,P.y,P.z)):Ne(C.x,C.y,0)}for(let Q=1;Q<=h;Q++)for(let C=0;C<ae;C++){const Z=u?j(S[C],Ye[C],dt):S[C];M?(A.copy(v.normals[Q]).multiplyScalar(Z.x),b.copy(v.binormals[Q]).multiplyScalar(Z.y),P.copy(_[Q]).add(A).add(b),Ne(P.x,P.y,P.z)):Ne(Z.x,Z.y,d/h*Q)}for(let Q=g-1;Q>=0;Q--){const C=Q/g,Z=f*Math.cos(C*Math.PI/2),ie=m*Math.sin(C*Math.PI/2)+x;for(let oe=0,te=W.length;oe<te;oe++){const Se=j(W[oe],re[oe],ie);Ne(Se.x,Se.y,d+Z)}for(let oe=0,te=L.length;oe<te;oe++){const Se=L[oe];we=ce[oe];for(let pe=0,be=Se.length;pe<be;pe++){const R=j(Se[pe],we[pe],ie);M?Ne(R.x,R.y+_[h-1].y,_[h-1].x+Z):Ne(R.x,R.y,d+Z)}}}q(),J();function q(){const Q=i.length/3;if(u){let C=0,Z=ae*C;for(let ie=0;ie<ot;ie++){const oe=et[ie];Re(oe[2]+Z,oe[1]+Z,oe[0]+Z)}C=h+g*2,Z=ae*C;for(let ie=0;ie<ot;ie++){const oe=et[ie];Re(oe[0]+Z,oe[1]+Z,oe[2]+Z)}}else{for(let C=0;C<ot;C++){const Z=et[C];Re(Z[2],Z[1],Z[0])}for(let C=0;C<ot;C++){const Z=et[C];Re(Z[0]+ae*h,Z[1]+ae*h,Z[2]+ae*h)}}n.addGroup(Q,i.length/3-Q,0)}function J(){const Q=i.length/3;let C=0;ye(W,C),C+=W.length;for(let Z=0,ie=L.length;Z<ie;Z++){const oe=L[Z];ye(oe,C),C+=oe.length}n.addGroup(Q,i.length/3-Q,1)}function ye(Q,C){let Z=Q.length;for(;--Z>=0;){const ie=Z;let oe=Z-1;oe<0&&(oe=Q.length-1);for(let te=0,Se=h+g*2;te<Se;te++){const pe=ae*te,be=ae*(te+1),R=C+ie+pe,y=C+oe+pe,O=C+oe+be,H=C+ie+be;Ke(R,y,O,H)}}}function Ne(Q,C,Z){l.push(Q),l.push(C),l.push(Z)}function Re(Q,C,Z){xt(Q),xt(C),xt(Z);const ie=i.length/3,oe=w.generateTopUV(n,i,ie-3,ie-2,ie-1);Be(oe[0]),Be(oe[1]),Be(oe[2])}function Ke(Q,C,Z,ie){xt(Q),xt(C),xt(ie),xt(C),xt(Z),xt(ie);const oe=i.length/3,te=w.generateSideWallUV(n,i,oe-6,oe-3,oe-2,oe-1);Be(te[0]),Be(te[1]),Be(te[3]),Be(te[1]),Be(te[2]),Be(te[3])}function xt(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function Be(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Lp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new bs[i.type]().fromJSON(i)),new pu(n,e.options)}}const Pp={generateTopUV:function(a,e,t,n,i){const r=e[t*3],s=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new le(r,s),new le(o,l),new le(c,h)]},generateSideWallUV:function(a,e,t,n,i,r){const s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new le(s,1-l),new le(c,1-d),new le(u,1-m),new le(x,1-p)]:[new le(o,1-l),new le(h,1-d),new le(f,1-m),new le(g,1-p)]}};function Lp(a,e,t){if(t.shapes=[],Array.isArray(a))for(let n=0,i=a.length;n<i;n++){const r=a[n];t.shapes.push(r.uuid)}else t.shapes.push(a.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class mu extends Ot{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ze(i,0,Math.PI*2);const r=[],s=[],o=[],l=[],c=[],h=1/t,d=new I,u=new le,f=new I,m=new I,x=new I;let g=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let w=0;w<=t;w++){const _=n+w*h*i,M=Math.sin(_),v=Math.cos(_);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*M,d.y=e[b].y,d.z=e[b].x*v,s.push(d.x,d.y,d.z),u.x=w/t,u.y=b/(e.length-1),o.push(u.x,u.y);const A=l[3*b+0]*M,P=l[3*b+1],E=l[3*b+0]*v;c.push(A,P,E)}}for(let w=0;w<t;w++)for(let _=0;_<e.length-1;_++){const M=_+w*e.length,v=M,b=M+e.length,A=M+e.length+1,P=M+1;r.push(v,b,P),r.push(A,P,b)}this.setIndex(r),this.setAttribute("position",new ht(s,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mu(e.points,e.segments,e.phiStart,e.phiLength)}}class Cs extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,s=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const w=p*u-s;for(let _=0;_<c;_++){const M=_*d-r;m.push(M,-w,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){const _=w+c*p,M=w+c*(p+1),v=w+1+c*(p+1),b=w+1+c*p;f.push(_,M,b),f.push(M,v,b)}this.setIndex(f),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.widthSegments,e.heightSegments)}}class gu extends Ot{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(s+o,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const w=[],_=p/n;let M=0;p===0&&s===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let v=0;v<=t;v++){const b=v/t;d.x=-e*Math.cos(i+b*r)*Math.sin(s+_*o),d.y=e*Math.cos(s+_*o),d.z=e*Math.sin(i+b*r)*Math.sin(s+_*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(b+M,1-_),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){const _=h[p][w+1],M=h[p][w],v=h[p+1][w],b=h[p+1][w+1];(p!==0||s>0)&&f.push(_,M,b),(p!==n-1||l<Math.PI)&&f.push(M,v,b)}this.setIndex(f),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xu extends Ot{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const s=[],o=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const x=m/i*r,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,w=(i+1)*f+m;s.push(x,g,w),s.push(g,p,w)}this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class _u extends Ot{constructor(e=new lu(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new I,l=new I,c=new le;let h=new I;const d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ht(d,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(f,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),w(),p()}function g(_){h=e.getPointAt(_/t,h);const M=s.normals[_],v=s.binormals[_];for(let b=0;b<=i;b++){const A=b/i*Math.PI*2,P=Math.sin(A),E=-Math.cos(A);l.x=E*M.x+P*v.x,l.y=E*M.y+P*v.y,l.z=E*M.z+P*v.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let M=1;M<=i;M++){const v=(i+1)*(_-1)+(M-1),b=(i+1)*_+(M-1),A=(i+1)*_+M,P=(i+1)*(_-1)+M;m.push(v,b,P),m.push(b,A,P)}}function w(){for(let _=0;_<=t;_++)for(let M=0;M<=i;M++)c.x=_/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new _u(new bs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Jv extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ip extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zv extends Ip{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Qv extends Ei{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Dp extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Np extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function es(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function Up(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Op(a){function e(i,r){return a[i]-a[r]}const t=a.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Zc(a,e,t){const n=a.length,i=new a.constructor(n);for(let r=0,s=0;s!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[s++]=a[o+l]}return i}function vu(a,e,t,n){let i=1,r=a[0];for(;r!==void 0&&r[n]===void 0;)r=a[i++];if(r===void 0)return;let s=r[n];if(s!==void 0)if(Array.isArray(s))do s=r[n],s!==void 0&&(e.push(r.time),t.push(...s)),r=a[i++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[n],s!==void 0&&(e.push(r.time),s.toArray(t,t.length)),r=a[i++];while(r!==void 0);else do s=r[n],s!==void 0&&(e.push(r.time),t.push(s)),r=a[i++];while(r!==void 0)}class Ps{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let s;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}s=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}s=n,n=0;break t}break n}for(;n<s;){const o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Fp extends Ps{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,s=e+1,o=i[r],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=e,o=2*t-n;break;case uc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:s=e,l=2*n-t;break;case uc:s=1,l=n+i[1]-i[0];break;default:s=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(e,t,n,i){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,w=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,M=f*g-f*x;for(let v=0;v!==o;++v)r[v]=p*s[h+v]+w*s[c+v]+_*s[l+v]+M*s[d+v];return r}}class zp extends Ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=s[c+u]*d+s[l+u]*h;return r}}class kp extends Ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Cn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=es(t,this.TimeBufferType),this.values=es(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:es(e.times,Array),values:es(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case zs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return zs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,s=i-1;for(;r!==i&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);const o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Je("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(i!==void 0&&Up(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zs,r=e.length-1;let s=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const x=t[d+m];if(x!==t[u+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];const d=o*n,u=s*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=fl;class Oa extends Cn{constructor(e,t,n){super(e,t,n)}}Oa.prototype.ValueTypeName="bool";Oa.prototype.ValueBufferType=Array;Oa.prototype.DefaultInterpolation=ps;Oa.prototype.InterpolantFactoryMethodLinear=void 0;Oa.prototype.InterpolantFactoryMethodSmooth=void 0;class bu extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}bu.prototype.ValueTypeName="color";class ys extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}ys.prototype.ValueTypeName="number";class Bp extends Ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Ua.slerpFlat(r,0,s,c-o,s,c,l);return r}}class Ls extends Cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Bp(this.times,this.values,this.getValueSize(),e)}}Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Fa extends Cn{constructor(e,t,n){super(e,t,n)}}Fa.prototype.ValueTypeName="string";Fa.prototype.ValueBufferType=Array;Fa.prototype.DefaultInterpolation=ps;Fa.prototype.InterpolantFactoryMethodLinear=void 0;Fa.prototype.InterpolantFactoryMethodSmooth=void 0;class Ms extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}Ms.prototype.ValueTypeName="vector";class eb{constructor(e="",t=-1,n=[],i=Bh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(Gp(n[s]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,s=n.length;r!==s;++r)t.push(Cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,s=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Op(l);l=Zc(l,1,h),c=Zc(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),s.push(new ys(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(c)}}const s=[];for(const o in i)s.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return s}static parseAnimation(e,t){if(Le("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Je("AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,x){if(f.length!==0){const g=[],p=[];vu(f,g,p,m),g.length!==0&&x.push(new d(u,g,p))}},i=[],r=e.name||"default",s=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)f[u[m].morphTargets[x]]=-1;for(const x in f){const g=[],p=[];for(let w=0;w!==u[m].morphTargets.length;++w){const _=u[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new ys(".morphTargetInfluence["+x+"]",g,p))}l=f.length*s}else{const f=".bones["+t[d].name+"]";n(Ms,f+".position",u,"pos",i),n(Ls,f+".quaternion",u,"rot",i),n(Ms,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Vp(a){switch(a.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ys;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return bu;case"quaternion":return Ls;case"bool":case"boolean":return Oa;case"string":return Fa}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+a)}function Gp(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Vp(a.type);if(a.times===void 0){const t=[],n=[];vu(a.keys,t,n,"value"),a.times=t,a.values=n}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}const ei={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(this.files[a]=e)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class Hp{constructor(e,t,n){const i=this;let r=!1,s=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,s,o),r=!0},this.itemEnd=function(h){s++,i.onProgress!==void 0&&i.onProgress(h,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Wp=new Hp;class za{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}za.DEFAULT_MATERIAL_NAME="__DEFAULT";const $n={};class Xp extends Error{constructor(e,t){super(e),this.response=t}}class jp extends za{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ei.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if($n[e]!==void 0){$n[e].push({onLoad:t,onProgress:n,onError:i});return}$n[e]=[],$n[e].push({onLoad:t,onProgress:n,onError:i});const s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=$n[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let x=0;const g=new ReadableStream({start(p){w();function w(){d.read().then(({done:_,value:M})=>{if(_)p.close();else{x+=M.byteLength;const v=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,A=h.length;b<A;b++){const P=h[b];P.onProgress&&P.onProgress(v)}p.enqueue(M),w()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Xp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{ei.add(`file:${e}`,c);const h=$n[e];delete $n[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=$n[e];if(h===void 0)throw this.manager.itemError(e),c;delete $n[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const la=new WeakMap;class qp extends za{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,s=ei.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let d=la.get(s);d===void 0&&(d=[],la.set(s,d)),d.push({onLoad:t,onError:i})}return s}const o=hr("img");function l(){h(),t&&t(this);const d=la.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}la.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),ei.remove(`image:${e}`);const u=la.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}la.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ei.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class tb extends za{constructor(e){super(e)}load(e,t,n,i){const r=this,s=new Rs,o=new jp(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{h(h);return}}c.image!==void 0?s.image=c.image:c.data!==void 0&&(s.image.width=c.width,s.image.height=c.height,s.image.data=c.data),s.wrapS=c.wrapS!==void 0?c.wrapS:Mn,s.wrapT=c.wrapT!==void 0?c.wrapT:Mn,s.magFilter=c.magFilter!==void 0?c.magFilter:kt,s.minFilter=c.minFilter!==void 0?c.minFilter:kt,s.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(s.colorSpace=c.colorSpace),c.flipY!==void 0&&(s.flipY=c.flipY),c.format!==void 0&&(s.format=c.format),c.type!==void 0&&(s.type=c.type),c.mipmaps!==void 0&&(s.mipmaps=c.mipmaps,s.minFilter=mi),c.mipmapCount===1&&(s.minFilter=kt),c.generateMipmaps!==void 0&&(s.generateMipmaps=c.generateMipmaps),s.needsUpdate=!0,t&&t(s,c)},n,i),s}}class nb extends za{constructor(e){super(e)}load(e,t,n,i){const r=new Ut,s=new qp(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Is extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ib extends Is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const po=new Qe,Qc=new I,ed=new I;class kl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Qc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qc),ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ed),t.updateMatrixWorld(),po.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(po)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class $p extends kl{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ca*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ab extends Is{constructor(e,t,n=0,i=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new $p}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const td=new Qe,$a=new I,mo=new I;class Yp extends kl{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$a.setFromMatrixPosition(e.matrixWorld),n.position.copy($a),mo.copy(n.position),mo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(mo),n.updateMatrixWorld(),i.makeTranslation(-$a.x,-$a.y,-$a.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td,n.coordinateSystem,n.reversedDepth)}}class rb extends Is{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class yu extends Kd{constructor(e=-1,t=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,s=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Kp extends kl{constructor(){super(new yu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sb extends Is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Kp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ob{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const go=new WeakMap;class lb extends za{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,s=ei.get(`image-bitmap:${e}`);if(s!==void 0){if(r.manager.itemStart(e),s.then){s.then(c=>{if(go.has(s)===!0)i&&i(go.get(s)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0),s}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ei.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),go.set(l,c),ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ei.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Jp extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class cb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Bl="\\[\\]\\.:\\/",Zp=new RegExp("["+Bl+"]","g"),Vl="[^"+Bl+"]",Qp="[^"+Bl.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",Vl),tm=/(WCOD+)?/.source.replace("WCOD",Qp),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),am=new RegExp("^"+em+tm+nm+im+"$"),rm=["material","materials","bones","map"];class sm{constructor(e,t,n){const i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(e){const t=am.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let s=0;s<r.length;s++){const o=r[s];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const s=e[i];if(s===void 0){const c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=sm;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class db{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const nd=new I,ts=new I,ca=new I,da=new I,xo=new I,om=new I,lm=new I;class ub{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){nd.subVectors(e,this.start),ts.subVectors(this.end,this.start);const n=ts.dot(ts);let r=ts.dot(nd)/n;return t&&(r=ze(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=om,n=lm){const i=10000000000000001e-32;let r,s;const o=this.start,l=e.start,c=this.end,h=e.end;ca.subVectors(c,o),da.subVectors(h,l),xo.subVectors(o,l);const d=ca.dot(ca),u=da.dot(da),f=da.dot(xo);if(d<=i&&u<=i)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(d<=i)r=0,s=f/u,s=ze(s,0,1);else{const m=ca.dot(xo);if(u<=i)s=0,r=ze(-m/d,0,1);else{const x=ca.dot(da),g=d*u-x*x;g!==0?r=ze((x*f-m*u)/g,0,1):r=0,s=(x*r+f)/u,s<0?(s=0,r=ze(-m/d,0,1)):s>1&&(s=1,r=ze((x-m)/d,0,1))}}return t.copy(o).add(ca.multiplyScalar(r)),n.copy(l).add(da.multiplyScalar(s)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class hb extends Xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Le("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function id(a,e,t,n){const i=cm(n);switch(t){case Bd:return a*e;case Al:return a*e/i.components*i.byteLength;case Rl:return a*e/i.components*i.byteLength;case Cl:return a*e*2/i.components*i.byteLength;case Pl:return a*e*2/i.components*i.byteLength;case Vd:return a*e*3/i.components*i.byteLength;case dn:return a*e*4/i.components*i.byteLength;case Ll:return a*e*4/i.components*i.byteLength;case as:case rs:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case ss:case os:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Bo:case Go:return Math.max(a,16)*Math.max(e,8)/4;case ko:case Vo:return Math.max(a,8)*Math.max(e,8)/2;case Ho:case Wo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Xo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case $o:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case sl:case ol:case ll:return Math.ceil(a/4)*Math.ceil(e/4)*16;case cl:case dl:return Math.ceil(a/4)*Math.ceil(e/4)*8;case ul:case hl:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(a){switch(a){case Fn:case Od:return{byteLength:1,components:1};case lr:case Fd:case Na:return{byteLength:2,components:1};case Tl:case wl:return{byteLength:2,components:4};case Gi:case El:case Sn:return{byteLength:4,components:1};case zd:case kd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sl}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sl);function Mu(){let a=null,e=!1,t=null,n=null;function i(r,s){t(r,s),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){a=r}}}function dm(a){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,o),d.length===0)a.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];a.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(a.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:s}}var um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Em=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Tm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Nm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Om=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,i0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,c0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,b0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Y0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_g=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Tg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ag=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ig=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ug=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Og=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,kg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:um,alphahash_pars_fragment:hm,alphamap_fragment:fm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:vm,batching_vertex:bm,begin_vertex:ym,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:Em,bumpmap_pars_fragment:Tm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Im,color_vertex:Dm,common:Nm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Om,displacementmap_pars_vertex:Fm,displacementmap_vertex:zm,emissivemap_fragment:km,emissivemap_pars_fragment:Bm,colorspace_fragment:Vm,colorspace_pars_fragment:Gm,envmap_fragment:Hm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:i0,envmap_vertex:qm,fog_vertex:$m,fog_pars_vertex:Ym,fog_fragment:Km,fog_pars_fragment:Jm,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:Qm,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:a0,lights_toon_pars_fragment:r0,lights_phong_fragment:s0,lights_phong_pars_fragment:o0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:d0,lights_fragment_maps:u0,lights_fragment_end:h0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:v0,map_particle_pars_fragment:b0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:E0,morphnormal_vertex:T0,morphtarget_pars_vertex:w0,morphtarget_vertex:A0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:I0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:F0,opaque_fragment:z0,packing:k0,premultiplied_alpha_fragment:B0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:q0,shadowmap_vertex:$0,shadowmask_pars_fragment:Y0,skinbase_vertex:K0,skinning_pars_vertex:J0,skinning_vertex:Z0,skinnormal_vertex:Q0,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:ag,transmission_pars_fragment:rg,uv_pars_fragment:sg,uv_pars_vertex:og,uv_vertex:lg,worldpos_vertex:cg,background_vert:dg,background_frag:ug,backgroundCube_vert:hg,backgroundCube_frag:fg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distanceRGBA_vert:_g,distanceRGBA_frag:vg,equirect_vert:bg,equirect_frag:yg,linedashed_vert:Mg,linedashed_frag:Sg,meshbasic_vert:Eg,meshbasic_frag:Tg,meshlambert_vert:wg,meshlambert_frag:Ag,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Ig,meshphong_frag:Dg,meshphysical_vert:Ng,meshphysical_frag:Ug,meshtoon_vert:Og,meshtoon_frag:Fg,points_vert:zg,points_frag:kg,shadow_vert:Bg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Hg},ge={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},In={basic:{uniforms:Gt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Gt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Gt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Gt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Gt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ze(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Gt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Gt([ge.points,ge.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Gt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Gt([ge.common,ge.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Gt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Gt([ge.sprite,ge.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Gt([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Gt([ge.lights,ge.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};In.physical={uniforms:Gt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const ns={r:0,b:0,g:0},Li=new zn,Wg=new Qe;function Xg(a,e,t,n,i,r,s){const o=new Ze(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function x(_){let M=!1;const v=m(_);v===null?p(o,l):v&&v.isColor&&(p(v,1),M=!0);const b=a.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(a.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function g(_,M){const v=m(M);v&&(v.isCubeTexture||v.mapping===ws)?(h===void 0&&(h=new An(new yr(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Pa(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Li.copy(M.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Li)),h.material.toneMapped=st.getTransfer(v.colorSpace)!==mt,(d!==v||u!==v.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=a.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new An(new Cs(2,2),new kn({name:"BackgroundMaterial",uniforms:Pa(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=a.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(ns,Yd(a)),n.buffers.color.setClear(ns.r,ns.g,ns.b,M,s)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:g,dispose:w}}function jg(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,s=!1;function o(S,L,F,B,G){let W=!1;const j=d(B,F,L);r!==j&&(r=j,c(r.object)),W=f(S,B,F,G),W&&m(S,B,F,G),G!==null&&e.update(G,a.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,M(S,L,F,B),G!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return a.createVertexArray()}function c(S){return a.bindVertexArray(S)}function h(S){return a.deleteVertexArray(S)}function d(S,L,F){const B=F.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let W=G[L.id];W===void 0&&(W={},G[L.id]=W);let j=W[B];return j===void 0&&(j=u(l()),W[B]=j),j}function u(S){const L=[],F=[],B=[];for(let G=0;G<t;G++)L[G]=0,F[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:B,object:S,attributes:{},index:null}}function f(S,L,F,B){const G=r.attributes,W=L.attributes;let j=0;const ae=F.getAttributes();for(const X in ae)if(ae[X].location>=0){const ce=G[X];let we=W[X];if(we===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(we=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(we=S.instanceColor)),ce===void 0||ce.attribute!==we||we&&ce.data!==we.data)return!0;j++}return r.attributesNum!==j||r.index!==B}function m(S,L,F,B){const G={},W=L.attributes;let j=0;const ae=F.getAttributes();for(const X in ae)if(ae[X].location>=0){let ce=W[X];ce===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));const we={};we.attribute=ce,ce&&ce.data&&(we.data=ce.data),G[X]=we,j++}r.attributes=G,r.attributesNum=j,r.index=B}function x(){const S=r.newAttributes;for(let L=0,F=S.length;L<F;L++)S[L]=0}function g(S){p(S,0)}function p(S,L){const F=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;F[S]=1,B[S]===0&&(a.enableVertexAttribArray(S),B[S]=1),G[S]!==L&&(a.vertexAttribDivisor(S,L),G[S]=L)}function w(){const S=r.newAttributes,L=r.enabledAttributes;for(let F=0,B=L.length;F<B;F++)L[F]!==S[F]&&(a.disableVertexAttribArray(F),L[F]=0)}function _(S,L,F,B,G,W,j){j===!0?a.vertexAttribIPointer(S,L,F,G,W):a.vertexAttribPointer(S,L,F,B,G,W)}function M(S,L,F,B){x();const G=B.attributes,W=F.getAttributes(),j=L.defaultAttributeValues;for(const ae in W){const X=W[ae];if(X.location>=0){let re=G[ae];if(re===void 0&&(ae==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),ae==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){const ce=re.normalized,we=re.itemSize,Ye=e.get(re);if(Ye===void 0)continue;const et=Ye.buffer,ot=Ye.type,dt=Ye.bytesPerElement,q=ot===a.INT||ot===a.UNSIGNED_INT||re.gpuType===El;if(re.isInterleavedBufferAttribute){const J=re.data,ye=J.stride,Ne=re.offset;if(J.isInstancedInterleavedBuffer){for(let Re=0;Re<X.locationSize;Re++)p(X.location+Re,J.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Re=0;Re<X.locationSize;Re++)g(X.location+Re);a.bindBuffer(a.ARRAY_BUFFER,et);for(let Re=0;Re<X.locationSize;Re++)_(X.location+Re,we/X.locationSize,ot,ce,ye*dt,(Ne+we/X.locationSize*Re)*dt,q)}else{if(re.isInstancedBufferAttribute){for(let J=0;J<X.locationSize;J++)p(X.location+J,re.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let J=0;J<X.locationSize;J++)g(X.location+J);a.bindBuffer(a.ARRAY_BUFFER,et);for(let J=0;J<X.locationSize;J++)_(X.location+J,we/X.locationSize,ot,ce,we*dt,we/X.locationSize*J*dt,q)}}else if(j!==void 0){const ce=j[ae];if(ce!==void 0)switch(ce.length){case 2:a.vertexAttrib2fv(X.location,ce);break;case 3:a.vertexAttrib3fv(X.location,ce);break;case 4:a.vertexAttrib4fv(X.location,ce);break;default:a.vertexAttrib1fv(X.location,ce)}}}}w()}function v(){P();for(const S in n){const L=n[S];for(const F in L){const B=L[F];for(const G in B)h(B[G].object),delete B[G];delete L[F]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const F in L){const B=L[F];for(const G in B)h(B[G].object),delete B[G];delete L[F]}delete n[S.id]}function A(S){for(const L in n){const F=n[L];if(F[S.id]===void 0)continue;const B=F[S.id];for(const G in B)h(B[G].object),delete B[G];delete F[S.id]}}function P(){E(),s=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function qg(a,e,t){let n;function i(c){n=c}function r(c,h){a.drawArrays(n,c,h),t.update(h,n,1)}function s(c,h,d){d!==0&&(a.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)s(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $g(a,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(A){return!(A!==dn&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===Na&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Fn&&n.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Sn&&!P)}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),m=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=a.getParameter(a.MAX_TEXTURE_SIZE),g=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),w=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),_=a.getParameter(a.MAX_VARYING_VECTORS),M=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),v=m>0,b=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:v,maxSamples:b}}function Yg(a){const e=this;let t=null,n=0,i=!1,r=!1;const s=new Di,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=a.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const w=r?0:n,_=w*4;let M=p.clippingState||null;l.value=M,M=h(m,u,_,f);for(let v=0;v!==_;++v)M[v]=t[v];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,M=f;_!==x;++_,M+=4)s.copy(d[_]).applyMatrix4(w,o),s.normal.toArray(g,M),g[M+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Kg(a){let e=new WeakMap;function t(s,o){return o===Uo?s.mapping=wa:o===Oo&&(s.mapping=Aa),s}function n(s){if(s&&s.isTexture){const o=s.mapping;if(o===Uo||o===Oo)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new Vf(l.height);return c.fromEquirectangularTexture(a,s),e.set(s,c),s.addEventListener("dispose",i),t(c.texture,s.mapping)}else return null}}return s}function i(s){const o=s.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const gi=4,ad=[.125,.215,.35,.446,.526,.582],Ui=20,Jg=256,Ya=new yu,rd=new Ze;let _o=null,vo=0,bo=0,yo=!1;const Zg=new I;class sd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:s=256,position:o=Zg}=r;_o=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(_o,vo,bo),this._renderer.xr.enabled=yo,e.scissorTest=!1,ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wa||e.mapping===Aa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_o=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:Na,format:dn,colorSpace:Ra,depthBuffer:!1},i=od(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Qg(r)),this._blurMaterial=tx(r,e,t)}return i}_compileMaterial(e){const t=new An(new Ot,e);this._renderer.compile(t,Ya)}_sceneToCubeUV(e,t,n,i,r){const l=new an(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(rd),d.toneMapping=xi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new An(new yr,new jd({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,g=x.material;let p=!1;const w=e.background;w?w.isColor&&(g.color.copy(w),e.background=null,p=!0):(g.color.copy(rd),p=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));const v=this._cubeSize;ua(i,M*v,_>2?v:0,v,v),d.setRenderTarget(i),p&&d.render(x,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=w}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===wa||e.mapping===Aa;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());const r=i?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ua(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,Ya)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){const w=3*Math.max(this._cubeSize,16),_=4*this._cubeSize;this._ggxMaterial=ex(this._lodMax,w,_)}const s=this._ggxMaterial,o=this._lodMeshes[n];o.material=s;const l=s.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=.05+c*.95,f=d*u,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-gi?n-m+gi:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,ua(r,g,p,3*x,2*x),i.setRenderTarget(r),i.render(o,Ya),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,ua(e,g,p,3*x,2*x),i.setRenderTarget(e),i.render(o,Ya)}_blur(e,t,n,i,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",r),this._halfBlur(s,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&Je("blur direction must be either latitudinal or longitudinal!");const h=3,d=this._lodMeshes[i];d.material=c;const u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ui-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ui;g>Ui&&Le(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ui}`);const p=[];let w=0;for(let A=0;A<Ui;++A){const P=A/x,E=Math.exp(-P*P/2);p.push(E),A===0?w+=E:A<g&&(w+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;const M=this._sizeLods[i],v=3*M*(i>_-gi?i-_+gi:0),b=4*(this._cubeSize-M);ua(t,v,b,3*M,2*M),l.setRenderTarget(t),l.render(d,Ya)}}function Qg(a){const e=[],t=[],n=[];let i=a;const r=a-gi+1+ad.length;for(let s=0;s<r;s++){const o=Math.pow(2,i);e.push(o);let l=1/o;s>a-gi?l=ad[s-a+gi-1]:s===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,w=new Float32Array(x*m*f),_=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let b=0;b<f;b++){const A=b%3*2/3-1,P=b>2?0:-1,E=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];w.set(E,x*m*b),_.set(u,g*m*b);const S=[b,b,b,b,b,b];M.set(S,p*m*b)}const v=new Ot;v.setAttribute("position",new hn(w,x)),v.setAttribute("uv",new hn(_,g)),v.setAttribute("faceIndex",new hn(M,p)),n.push(new An(v,null)),i>gi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function od(a,e,t){const n=new yi(a,e,t);return n.texture.mapping=ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ua(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function ex(a,e,t){return new kn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Jg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ds(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function tx(a,e,t){const n=new Float32Array(Ui),i=new I(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ds(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function ld(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ds(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function cd(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ds(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ds(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nx(a){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Uo||l===Oo,h=l===wa||l===Aa;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new sd(a)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new sd(a)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function ix(a){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=a.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&fr("WebGLRenderer: "+n+" extension not supported."),i}}}function ax(a,e,t,n){const i={},r=new WeakMap;function s(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",s),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",s),i[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],a.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const w=f.array;x=f.version;for(let _=0,M=w.length;_<M;_+=3){const v=w[_+0],b=w[_+1],A=w[_+2];u.push(v,b,b,A,A,v)}}else if(m!==void 0){const w=m.array;x=m.version;for(let _=0,M=w.length/3-1;_<M;_+=3){const v=_+0,b=_+1,A=_+2;u.push(v,b,b,A,A,v)}}else return;const g=new(Hd(u)?$d:qd)(u,1);g.version=x;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function rx(a,e,t){let n;function i(u){n=u}let r,s;function o(u){r=u.type,s=u.bytesPerElement}function l(u,f){a.drawElements(n,f,r,u*s),t.update(f,n,1)}function c(u,f,m){m!==0&&(a.drawElementsInstanced(n,f,r,u*s,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/s,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*x[w];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function sx(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case a.TRIANGLES:t.triangles+=o*(r/3);break;case a.LINES:t.lines+=o*(r/2);break;case a.LINE_STRIP:t.lines+=o*(r-1);break;case a.LINE_LOOP:t.lines+=o*r;break;case a.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",s);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ox(a,e,t){const n=new WeakMap,i=new lt;function r(s,o,l){const c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let E=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let _=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,v=1;M>e.maxTextureSize&&(v=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const b=new Float32Array(M*v*4*d),A=new Ul(b,M,v,d);A.type=Sn,A.needsUpdate=!0;const P=_*4;for(let S=0;S<d;S++){const L=g[S],F=p[S],B=w[S],G=M*v*4*S;for(let W=0;W<L.count;W++){const j=W*P;f===!0&&(i.fromBufferAttribute(L,W),b[G+j+0]=i.x,b[G+j+1]=i.y,b[G+j+2]=i.z,b[G+j+3]=0),m===!0&&(i.fromBufferAttribute(F,W),b[G+j+4]=i.x,b[G+j+5]=i.y,b[G+j+6]=i.z,b[G+j+7]=0),x===!0&&(i.fromBufferAttribute(B,W),b[G+j+8]=i.x,b[G+j+9]=i.y,b[G+j+10]=i.z,b[G+j+11]=B.itemSize===4?i.w:1)}}u={count:d,texture:A,size:new le(M,v)},n.set(o,u),o.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",s.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(a,"morphTargetBaseInfluence",m),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:r}}function lx(a,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function s(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:s}}const Su=new Ut,dd=new tu(1,1),Eu=new Ul,Tu=new yf,wu=new Jd,ud=[],hd=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function ka(a,e,t){const n=a[0];if(n<=0||n>0)return a;const i=e*t;let r=ud[i];if(r===void 0&&(r=new Float32Array(i),ud[i]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,a[s].toArray(r,o)}return r}function Rt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function Ct(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function Ns(a,e){let t=hd[e];t===void 0&&(t=new Int32Array(e),hd[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function cx(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function dx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;a.uniform2fv(this.addr,e),Ct(t,e)}}function ux(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;a.uniform3fv(this.addr,e),Ct(t,e)}}function hx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;a.uniform4fv(this.addr,e),Ct(t,e)}}function fx(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;md.set(n),a.uniformMatrix2fv(this.addr,!1,md),Ct(t,n)}}function px(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;pd.set(n),a.uniformMatrix3fv(this.addr,!1,pd),Ct(t,n)}}function mx(a,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;fd.set(n),a.uniformMatrix4fv(this.addr,!1,fd),Ct(t,n)}}function gx(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function xx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;a.uniform2iv(this.addr,e),Ct(t,e)}}function _x(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;a.uniform3iv(this.addr,e),Ct(t,e)}}function vx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;a.uniform4iv(this.addr,e),Ct(t,e)}}function bx(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function yx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;a.uniform2uiv(this.addr,e),Ct(t,e)}}function Mx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;a.uniform3uiv(this.addr,e),Ct(t,e)}}function Sx(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;a.uniform4uiv(this.addr,e),Ct(t,e)}}function Ex(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let r;this.type===a.SAMPLER_2D_SHADOW?(dd.compareFunction=Gd,r=dd):r=Su,t.setTexture2D(e||r,i)}function Tx(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Tu,i)}function wx(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||wu,i)}function Ax(a,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Eu,i)}function Rx(a){switch(a){case 5126:return cx;case 35664:return dx;case 35665:return ux;case 35666:return hx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return _x;case 35669:case 35673:return vx;case 5125:return bx;case 36294:return yx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ax}}function Cx(a,e){a.uniform1fv(this.addr,e)}function Px(a,e){const t=ka(e,this.size,2);a.uniform2fv(this.addr,t)}function Lx(a,e){const t=ka(e,this.size,3);a.uniform3fv(this.addr,t)}function Ix(a,e){const t=ka(e,this.size,4);a.uniform4fv(this.addr,t)}function Dx(a,e){const t=ka(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function Nx(a,e){const t=ka(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function Ux(a,e){const t=ka(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function Ox(a,e){a.uniform1iv(this.addr,e)}function Fx(a,e){a.uniform2iv(this.addr,e)}function zx(a,e){a.uniform3iv(this.addr,e)}function kx(a,e){a.uniform4iv(this.addr,e)}function Bx(a,e){a.uniform1uiv(this.addr,e)}function Vx(a,e){a.uniform2uiv(this.addr,e)}function Gx(a,e){a.uniform3uiv(this.addr,e)}function Hx(a,e){a.uniform4uiv(this.addr,e)}function Wx(a,e,t){const n=this.cache,i=e.length,r=Ns(t,i);Rt(n,r)||(a.uniform1iv(this.addr,r),Ct(n,r));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||Su,r[s])}function Xx(a,e,t){const n=this.cache,i=e.length,r=Ns(t,i);Rt(n,r)||(a.uniform1iv(this.addr,r),Ct(n,r));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||Tu,r[s])}function jx(a,e,t){const n=this.cache,i=e.length,r=Ns(t,i);Rt(n,r)||(a.uniform1iv(this.addr,r),Ct(n,r));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||wu,r[s])}function qx(a,e,t){const n=this.cache,i=e.length,r=Ns(t,i);Rt(n,r)||(a.uniform1iv(this.addr,r),Ct(n,r));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||Eu,r[s])}function $x(a){switch(a){case 5126:return Cx;case 35664:return Px;case 35665:return Lx;case 35666:return Ix;case 35674:return Dx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Ox;case 35667:case 35671:return Fx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Bx;case 36294:return Vx;case 36295:return Gx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return qx}}class Yx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rx(t.type)}}class Kx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$x(t.type)}}class Jx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Mo=/(\w+)(\])?(\[|\.)?/g;function gd(a,e){a.seq.push(e),a.map[e.id]=e}function Zx(a,e,t){const n=a.name,i=n.length;for(Mo.lastIndex=0;;){const r=Mo.exec(n),s=Mo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===i){gd(t,c===void 0?new Yx(o,a,e):new Kx(o,a,e));break}else{let d=t.map[o];d===void 0&&(d=new Jx(o),gd(t,d)),t=d}}}class cs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),s=e.getUniformLocation(t,r.name);Zx(r,s,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,s=t.length;r!==s;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const s=e[i];s.id in t&&n.push(s)}return n}}function xd(a,e,t){const n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}const Qx=37297;let e1=0;function t1(a,e){const t=a.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=i;s<r;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const _d=new je;function n1(a){st._getMatrix(_d,st.workingColorSpace,a);const e=`mat3( ${_d.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(a)){case ms:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function vd(a,e,t){const n=a.getShaderParameter(e,a.COMPILE_STATUS),r=(a.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+t1(a.getShaderSource(e),o)}else return r}function i1(a,e){const t=n1(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a1(a,e){let t;switch(e){case Lh:t="Linear";break;case Ih:t="Reinhard";break;case Dh:t="Cineon";break;case Nh:t="ACESFilmic";break;case Oh:t="AgX";break;case Fh:t="Neutral";break;case Uh:t="Custom";break;default:Le("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const is=new I;function r1(){st.getLuminanceCoefficients(is);const a=is.x.toFixed(4),e=is.y.toFixed(4),t=is.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function o1(a){const e=[];for(const t in a){const n=a[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(a,e){const t={},n=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=a.getActiveAttrib(e,i),s=r.name;let o=1;r.type===a.FLOAT_MAT2&&(o=2),r.type===a.FLOAT_MAT3&&(o=3),r.type===a.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:a.getAttribLocation(e,s),locationSize:o}}return t}function Qa(a){return a!==""}function bd(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(a){return a.replace(c1,u1)}const d1=new Map;function u1(a,e){let t=qe[e];if(t===void 0){const n=d1.get(e);if(n!==void 0)t=qe[n],Le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _l(t)}const h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(a){return a.replace(h1,f1)}function f1(a,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sd(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function p1(a){let e="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Dd?e="SHADOWMAP_TYPE_PCF":a.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function m1(a){let e="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case wa:case Aa:e="ENVMAP_TYPE_CUBE";break;case ws:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g1(a){let e="ENVMAP_MODE_REFLECTION";return a.envMap&&a.envMapMode===Aa&&(e="ENVMAP_MODE_REFRACTION"),e}function x1(a){let e="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Nd:e="ENVMAP_BLENDING_MULTIPLY";break;case Ch:e="ENVMAP_BLENDING_MIX";break;case Ph:e="ENVMAP_BLENDING_ADD";break}return e}function _1(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function v1(a,e,t,n){const i=a.getContext(),r=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=p1(t),c=m1(t),h=g1(t),d=x1(t),u=_1(t),f=s1(t),m=o1(r),x=i.createProgram();let g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qa).join(`
`),p.length>0&&(p+=`
`)):(g=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),p=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?qe.tonemapping_pars_fragment:"",t.toneMapping!==xi?a1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,i1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),s=_l(s),s=bd(s,t),s=yd(s,t),o=_l(o),o=bd(o,t),o=yd(o,t),s=Md(s),o=Md(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=w+g+s,M=w+p+o,v=xd(i,i.VERTEX_SHADER,_),b=xd(i,i.FRAGMENT_SHADER,M);i.attachShader(x,v),i.attachShader(x,b),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(L){if(a.debug.checkShaderErrors){const F=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(v)||"",G=i.getShaderInfoLog(b)||"",W=F.trim(),j=B.trim(),ae=G.trim();let X=!0,re=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,x,v,b);else{const ce=vd(i,v,"vertex"),we=vd(i,b,"fragment");Je("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+ce+`
`+we)}else W!==""?Le("WebGLProgram: Program Info Log:",W):(j===""||ae==="")&&(re=!1);re&&(L.diagnostics={runnable:X,programLog:W,vertexShader:{log:j,prefix:g},fragmentShader:{log:ae,prefix:p}})}i.deleteShader(v),i.deleteShader(b),P=new cs(i,x),E=l1(i,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Qx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=b,this}let b1=0;class y1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new M1(e),t.set(e,n)),n}}class M1{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}}function S1(a,e,t,n,i,r,s){const o=new Wd,l=new y1,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,S,L,F,B){const G=F.fog,W=B.geometry,j=E.isMeshStandardMaterial?F.environment:null,ae=(E.isMeshStandardMaterial?t:e).get(E.envMap||j),X=ae&&ae.mapping===ws?ae.image.height:null,re=m[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&Le("WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,we=ce!==void 0?ce.length:0;let Ye=0;W.morphAttributes.position!==void 0&&(Ye=1),W.morphAttributes.normal!==void 0&&(Ye=2),W.morphAttributes.color!==void 0&&(Ye=3);let et,ot,dt,q;if(re){const ft=In[re];et=ft.vertexShader,ot=ft.fragmentShader}else et=E.vertexShader,ot=E.fragmentShader,l.update(E),dt=l.getVertexShaderID(E),q=l.getFragmentShaderID(E);const J=a.getRenderTarget(),ye=a.state.buffers.depth.getReversed(),Ne=B.isInstancedMesh===!0,Re=B.isBatchedMesh===!0,Ke=!!E.map,xt=!!E.matcap,Be=!!ae,Q=!!E.aoMap,C=!!E.lightMap,Z=!!E.bumpMap,ie=!!E.normalMap,oe=!!E.displacementMap,te=!!E.emissiveMap,Se=!!E.metalnessMap,pe=!!E.roughnessMap,be=E.anisotropy>0,R=E.clearcoat>0,y=E.dispersion>0,O=E.iridescence>0,H=E.sheen>0,K=E.transmission>0,V=be&&!!E.anisotropyMap,Ce=R&&!!E.clearcoatMap,me=R&&!!E.clearcoatNormalMap,Ie=R&&!!E.clearcoatRoughnessMap,Ae=O&&!!E.iridescenceMap,ee=O&&!!E.iridescenceThicknessMap,de=H&&!!E.sheenColorMap,ke=H&&!!E.sheenRoughnessMap,Oe=!!E.specularMap,ve=!!E.specularColorMap,Ge=!!E.specularIntensityMap,D=K&&!!E.transmissionMap,xe=K&&!!E.thicknessMap,he=!!E.gradientMap,fe=!!E.alphaMap,ne=E.alphaTest>0,$=!!E.alphaHash,Ee=!!E.extensions;let We=xi;E.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(We=a.toneMapping);const vt={shaderID:re,shaderType:E.type,shaderName:E.name,vertexShader:et,fragmentShader:ot,defines:E.defines,customVertexShaderID:dt,customFragmentShaderID:q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Re,batchingColor:Re&&B._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&B.instanceColor!==null,instancingMorph:Ne&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?a.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ra,alphaToCoverage:!!E.alphaToCoverage,map:Ke,matcap:xt,envMap:Be,envMapMode:Be&&ae.mapping,envMapCubeUVHeight:X,aoMap:Q,lightMap:C,bumpMap:Z,normalMap:ie,displacementMap:u&&oe,emissiveMap:te,normalMapObjectSpace:ie&&E.normalMapType===Hh,normalMapTangentSpace:ie&&E.normalMapType===Il,metalnessMap:Se,roughnessMap:pe,anisotropy:be,anisotropyMap:V,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:me,clearcoatRoughnessMap:Ie,dispersion:y,iridescence:O,iridescenceMap:Ae,iridescenceThicknessMap:ee,sheen:H,sheenColorMap:de,sheenRoughnessMap:ke,specularMap:Oe,specularColorMap:ve,specularIntensityMap:Ge,transmission:K,transmissionMap:D,thicknessMap:xe,gradientMap:he,opaque:E.transparent===!1&&E.blending===ba&&E.alphaToCoverage===!1,alphaMap:fe,alphaTest:ne,alphaHash:$,combine:E.combine,mapUv:Ke&&x(E.map.channel),aoMapUv:Q&&x(E.aoMap.channel),lightMapUv:C&&x(E.lightMap.channel),bumpMapUv:Z&&x(E.bumpMap.channel),normalMapUv:ie&&x(E.normalMap.channel),displacementMapUv:oe&&x(E.displacementMap.channel),emissiveMapUv:te&&x(E.emissiveMap.channel),metalnessMapUv:Se&&x(E.metalnessMap.channel),roughnessMapUv:pe&&x(E.roughnessMap.channel),anisotropyMapUv:V&&x(E.anisotropyMap.channel),clearcoatMapUv:Ce&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(E.sheenRoughnessMap.channel),specularMapUv:Oe&&x(E.specularMap.channel),specularColorMapUv:ve&&x(E.specularColorMap.channel),specularIntensityMapUv:Ge&&x(E.specularIntensityMap.channel),transmissionMapUv:D&&x(E.transmissionMap.channel),thicknessMapUv:xe&&x(E.thicknessMap.channel),alphaMapUv:fe&&x(E.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ie||be),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(Ke||fe),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ye,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:a.shadowMap.enabled&&L.length>0,shadowMapType:a.shadowMap.type,toneMapping:We,decodeVideoTexture:Ke&&E.map.isVideoTexture===!0&&st.getTransfer(E.map.colorSpace)===mt,decodeVideoTextureEmissive:te&&E.emissiveMap.isVideoTexture===!0&&st.getTransfer(E.emissiveMap.colorSpace)===mt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Zn,flipSided:E.side===Yt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ee&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&E.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)S.push(L),S.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(w(S,E),_(S,E),S.push(a.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function w(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function _(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function M(E){const S=m[E.type];let L;if(S){const F=In[S];L=Ff.clone(F.uniforms)}else L=E.uniforms;return L}function v(E,S){let L;for(let F=0,B=h.length;F<B;F++){const G=h[F];if(G.cacheKey===S){L=G,++L.usedTimes;break}}return L===void 0&&(L=new v1(a,S,E,r),h.push(L)),L}function b(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:v,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:P}}function E1(){let a=new WeakMap;function e(s){return a.has(s)}function t(s){let o=a.get(s);return o===void 0&&(o={},a.set(s,o)),o}function n(s){a.delete(s)}function i(s,o,l){a.get(s)[o]=l}function r(){a=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function T1(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.z!==e.z?a.z-e.z:a.id-e.id}function Ed(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Td(){const a=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function s(d,u,f,m,x,g){let p=a[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},a[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function o(d,u,f,m,x,g){const p=s(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,m,x,g){const p=s(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||T1),n.length>1&&n.sort(u||Ed),i.length>1&&i.sort(u||Ed)}function h(){for(let d=e,u=a.length;d<u;d++){const f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function w1(){let a=new WeakMap;function e(n,i){const r=a.get(n);let s;return r===void 0?(s=new Td,a.set(n,[s])):i>=r.length?(s=new Td,r.push(s)):s=r[i],s}function t(){a=new WeakMap}return{get:e,dispose:t}}function A1(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ze};break;case"SpotLight":t={position:new I,direction:new I,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new I,halfWidth:new I,halfHeight:new I};break}return a[e.id]=t,t}}}function R1(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let C1=0;function P1(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function L1(a){const e=new A1,t=R1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new Qe,s=new Qe;function o(c){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,w=0,_=0,M=0,v=0,b=0,A=0;c.sort(P1);for(let E=0,S=c.length;E<S;E++){const L=c[E],F=L.color,B=L.intensity,G=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*B,d+=F.g*B,u+=F.b*B;else if(L.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(L.sh.coefficients[j],B);A++}else if(L.isDirectionalLight){const j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ae=L.shadow,X=t.get(L);X.shadowIntensity=ae.intensity,X.shadowBias=ae.bias,X.shadowNormalBias=ae.normalBias,X.shadowRadius=ae.radius,X.shadowMapSize=ae.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,w++}n.directional[f]=j,f++}else if(L.isSpotLight){const j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(F).multiplyScalar(B),j.distance=G,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[x]=j;const ae=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,ae.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[x]=ae.matrix,L.castShadow){const X=t.get(L);X.shadowIntensity=ae.intensity,X.shadowBias=ae.bias,X.shadowNormalBias=ae.normalBias,X.shadowRadius=ae.radius,X.shadowMapSize=ae.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=W,M++}x++}else if(L.isRectAreaLight){const j=e.get(L);j.color.copy(F).multiplyScalar(B),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=j,g++}else if(L.isPointLight){const j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){const ae=L.shadow,X=t.get(L);X.shadowIntensity=ae.intensity,X.shadowBias=ae.bias,X.shadowNormalBias=ae.normalBias,X.shadowRadius=ae.radius,X.shadowMapSize=ae.mapSize,X.shadowCameraNear=ae.camera.near,X.shadowCameraFar=ae.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=j,m++}else if(L.isHemisphereLight){const j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(B),j.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=j,p++}}g>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==w||P.numPointShadows!==_||P.numSpotShadows!==M||P.numSpotMaps!==v||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+v-b,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=w,P.numPointShadows=_,P.numSpotShadows=M,P.numSpotMaps=v,P.numLightProbes=A,n.version=C1++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const _=c[p];if(_.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),d++}else if(_.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),f++}else if(_.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),s.identity(),r.copy(_.matrixWorld),r.premultiply(g),s.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),m++}else if(_.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function wd(a){const e=new L1(a),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function s(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function I1(a){let e=new WeakMap;function t(i,r=0){const s=e.get(i);let o;return s===void 0?(o=new wd(a),e.set(i,[o])):r>=s.length?(o=new wd(a),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function U1(a,e,t){let n=new Ol;const i=new le,r=new le,s=new lt,o=new Dp({depthPacking:Gh}),l=new Np,c={},h=t.maxTextureSize,d={[bi]:Yt,[Yt]:bi,[Zn]:Zn},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:D1,fragmentShader:N1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ot;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new An(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dd;let p=this.type;this.render=function(b,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const E=a.getRenderTarget(),S=a.getActiveCubeFace(),L=a.getActiveMipmapLevel(),F=a.state;F.setBlending(ni),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=p!==Jn&&this.type===Jn,G=p===Jn&&this.type!==Jn;for(let W=0,j=b.length;W<j;W++){const ae=b[W],X=ae.shadow;if(X===void 0){Le("WebGLShadowMap:",ae,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const re=X.getFrameExtents();if(i.multiply(re),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/re.x),i.x=r.x*re.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/re.y),i.y=r.y*re.y,X.mapSize.y=r.y)),X.map===null||B===!0||G===!0){const we=this.type!==Jn?{minFilter:sn,magFilter:sn}:{};X.map!==null&&X.map.dispose(),X.map=new yi(i.x,i.y,we),X.map.texture.name=ae.name+".shadowMap",X.camera.updateProjectionMatrix()}a.setRenderTarget(X.map),a.clear();const ce=X.getViewportCount();for(let we=0;we<ce;we++){const Ye=X.getViewport(we);s.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),F.viewport(s),X.updateMatrices(ae,we),n=X.getFrustum(),M(A,P,X.camera,ae,this.type)}X.isPointLightShadow!==!0&&this.type===Jn&&w(X,P),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,a.setRenderTarget(E,S,L)};function w(b,A){const P=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new yi(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,a.setRenderTarget(b.mapPass),a.clear(),a.renderBufferDirect(A,null,P,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,a.setRenderTarget(b.map),a.clear(),a.renderBufferDirect(A,null,P,f,x,null)}function _(b,A,P,E){let S=null;const L=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:o,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=S.uuid,B=A.uuid;let G=c[F];G===void 0&&(G={},c[F]=G);let W=G[B];W===void 0&&(W=S.clone(),G[B]=W,A.addEventListener("dispose",v)),S=W}if(S.visible=A.visible,S.wireframe=A.wireframe,E===Jn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=a.properties.get(S);F.light=P}return S}function M(b,A,P,E,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const B=e.update(b),G=b.material;if(Array.isArray(G)){const W=B.groups;for(let j=0,ae=W.length;j<ae;j++){const X=W[j],re=G[X.materialIndex];if(re&&re.visible){const ce=_(b,re,E,S);b.onBeforeShadow(a,b,A,P,B,ce,X),a.renderBufferDirect(P,null,B,ce,b,X),b.onAfterShadow(a,b,A,P,B,ce,X)}}}else if(G.visible){const W=_(b,G,E,S);b.onBeforeShadow(a,b,A,P,B,W,null),a.renderBufferDirect(P,null,B,W,b,null),b.onAfterShadow(a,b,A,P,B,W,null)}}const F=b.children;for(let B=0,G=F.length;B<G;B++)M(F[B],A,P,E,S)}function v(b){b.target.removeEventListener("dispose",v);for(const P in c){const E=c[P],S=b.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const O1={[Ro]:Co,[Po]:Do,[Lo]:No,[Ta]:Io,[Co]:Ro,[Do]:Po,[No]:Lo,[Io]:Ta};function F1(a,e){function t(){let D=!1;const xe=new lt;let he=null;const fe=new lt(0,0,0,0);return{setMask:function(ne){he!==ne&&!D&&(a.colorMask(ne,ne,ne,ne),he=ne)},setLocked:function(ne){D=ne},setClear:function(ne,$,Ee,We,vt){vt===!0&&(ne*=We,$*=We,Ee*=We),xe.set(ne,$,Ee,We),fe.equals(xe)===!1&&(a.clearColor(ne,$,Ee,We),fe.copy(xe))},reset:function(){D=!1,he=null,fe.set(-1,0,0,0)}}}function n(){let D=!1,xe=!1,he=null,fe=null,ne=null;return{setReversed:function($){if(xe!==$){const Ee=e.get("EXT_clip_control");$?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),xe=$;const We=ne;ne=null,this.setClear(We)}},getReversed:function(){return xe},setTest:function($){$?J(a.DEPTH_TEST):ye(a.DEPTH_TEST)},setMask:function($){he!==$&&!D&&(a.depthMask($),he=$)},setFunc:function($){if(xe&&($=O1[$]),fe!==$){switch($){case Ro:a.depthFunc(a.NEVER);break;case Co:a.depthFunc(a.ALWAYS);break;case Po:a.depthFunc(a.LESS);break;case Ta:a.depthFunc(a.LEQUAL);break;case Lo:a.depthFunc(a.EQUAL);break;case Io:a.depthFunc(a.GEQUAL);break;case Do:a.depthFunc(a.GREATER);break;case No:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}fe=$}},setLocked:function($){D=$},setClear:function($){ne!==$&&(xe&&($=1-$),a.clearDepth($),ne=$)},reset:function(){D=!1,he=null,fe=null,ne=null,xe=!1}}}function i(){let D=!1,xe=null,he=null,fe=null,ne=null,$=null,Ee=null,We=null,vt=null;return{setTest:function(ft){D||(ft?J(a.STENCIL_TEST):ye(a.STENCIL_TEST))},setMask:function(ft){xe!==ft&&!D&&(a.stencilMask(ft),xe=ft)},setFunc:function(ft,Pn,pn){(he!==ft||fe!==Pn||ne!==pn)&&(a.stencilFunc(ft,Pn,pn),he=ft,fe=Pn,ne=pn)},setOp:function(ft,Pn,pn){($!==ft||Ee!==Pn||We!==pn)&&(a.stencilOp(ft,Pn,pn),$=ft,Ee=Pn,We=pn)},setLocked:function(ft){D=ft},setClear:function(ft){vt!==ft&&(a.clearStencil(ft),vt=ft)},reset:function(){D=!1,xe=null,he=null,fe=null,ne=null,$=null,Ee=null,We=null,vt=null}}}const r=new t,s=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,w=null,_=null,M=null,v=null,b=null,A=new Ze(0,0,0),P=0,E=!1,S=null,L=null,F=null,B=null,G=null;const W=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ae=0;const X=a.getParameter(a.VERSION);X.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=ae>=1):X.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=ae>=2);let re=null,ce={};const we=a.getParameter(a.SCISSOR_BOX),Ye=a.getParameter(a.VIEWPORT),et=new lt().fromArray(we),ot=new lt().fromArray(Ye);function dt(D,xe,he,fe){const ne=new Uint8Array(4),$=a.createTexture();a.bindTexture(D,$),a.texParameteri(D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(D,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Ee=0;Ee<he;Ee++)D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY?a.texImage3D(xe,0,a.RGBA,1,1,fe,0,a.RGBA,a.UNSIGNED_BYTE,ne):a.texImage2D(xe+Ee,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ne);return $}const q={};q[a.TEXTURE_2D]=dt(a.TEXTURE_2D,a.TEXTURE_2D,1),q[a.TEXTURE_CUBE_MAP]=dt(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[a.TEXTURE_2D_ARRAY]=dt(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),q[a.TEXTURE_3D]=dt(a.TEXTURE_3D,a.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),J(a.DEPTH_TEST),s.setFunc(Ta),Z(!1),ie(ac),J(a.CULL_FACE),Q(ni);function J(D){h[D]!==!0&&(a.enable(D),h[D]=!0)}function ye(D){h[D]!==!1&&(a.disable(D),h[D]=!1)}function Ne(D,xe){return d[D]!==xe?(a.bindFramebuffer(D,xe),d[D]=xe,D===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=xe),D===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=xe),!0):!1}function Re(D,xe){let he=f,fe=!1;if(D){he=u.get(xe),he===void 0&&(he=[],u.set(xe,he));const ne=D.textures;if(he.length!==ne.length||he[0]!==a.COLOR_ATTACHMENT0){for(let $=0,Ee=ne.length;$<Ee;$++)he[$]=a.COLOR_ATTACHMENT0+$;he.length=ne.length,fe=!0}}else he[0]!==a.BACK&&(he[0]=a.BACK,fe=!0);fe&&a.drawBuffers(he)}function Ke(D){return m!==D?(a.useProgram(D),m=D,!0):!1}const xt={[Ni]:a.FUNC_ADD,[hh]:a.FUNC_SUBTRACT,[fh]:a.FUNC_REVERSE_SUBTRACT};xt[ph]=a.MIN,xt[mh]=a.MAX;const Be={[gh]:a.ZERO,[xh]:a.ONE,[_h]:a.SRC_COLOR,[wo]:a.SRC_ALPHA,[Eh]:a.SRC_ALPHA_SATURATE,[Mh]:a.DST_COLOR,[bh]:a.DST_ALPHA,[vh]:a.ONE_MINUS_SRC_COLOR,[Ao]:a.ONE_MINUS_SRC_ALPHA,[Sh]:a.ONE_MINUS_DST_COLOR,[yh]:a.ONE_MINUS_DST_ALPHA,[Th]:a.CONSTANT_COLOR,[wh]:a.ONE_MINUS_CONSTANT_COLOR,[Ah]:a.CONSTANT_ALPHA,[Rh]:a.ONE_MINUS_CONSTANT_ALPHA};function Q(D,xe,he,fe,ne,$,Ee,We,vt,ft){if(D===ni){x===!0&&(ye(a.BLEND),x=!1);return}if(x===!1&&(J(a.BLEND),x=!0),D!==uh){if(D!==g||ft!==E){if((p!==Ni||M!==Ni)&&(a.blendEquation(a.FUNC_ADD),p=Ni,M=Ni),ft)switch(D){case ba:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case rc:a.blendFunc(a.ONE,a.ONE);break;case sc:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case oc:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Je("WebGLState: Invalid blending: ",D);break}else switch(D){case ba:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case rc:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case sc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",D);break}w=null,_=null,v=null,b=null,A.set(0,0,0),P=0,g=D,E=ft}return}ne=ne||xe,$=$||he,Ee=Ee||fe,(xe!==p||ne!==M)&&(a.blendEquationSeparate(xt[xe],xt[ne]),p=xe,M=ne),(he!==w||fe!==_||$!==v||Ee!==b)&&(a.blendFuncSeparate(Be[he],Be[fe],Be[$],Be[Ee]),w=he,_=fe,v=$,b=Ee),(We.equals(A)===!1||vt!==P)&&(a.blendColor(We.r,We.g,We.b,vt),A.copy(We),P=vt),g=D,E=!1}function C(D,xe){D.side===Zn?ye(a.CULL_FACE):J(a.CULL_FACE);let he=D.side===Yt;xe&&(he=!he),Z(he),D.blending===ba&&D.transparent===!1?Q(ni):Q(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),r.setMask(D.colorWrite);const fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),te(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(a.SAMPLE_ALPHA_TO_COVERAGE):ye(a.SAMPLE_ALPHA_TO_COVERAGE)}function Z(D){S!==D&&(D?a.frontFace(a.CW):a.frontFace(a.CCW),S=D)}function ie(D){D!==lh?(J(a.CULL_FACE),D!==L&&(D===ac?a.cullFace(a.BACK):D===ch?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ye(a.CULL_FACE),L=D}function oe(D){D!==F&&(j&&a.lineWidth(D),F=D)}function te(D,xe,he){D?(J(a.POLYGON_OFFSET_FILL),(B!==xe||G!==he)&&(a.polygonOffset(xe,he),B=xe,G=he)):ye(a.POLYGON_OFFSET_FILL)}function Se(D){D?J(a.SCISSOR_TEST):ye(a.SCISSOR_TEST)}function pe(D){D===void 0&&(D=a.TEXTURE0+W-1),re!==D&&(a.activeTexture(D),re=D)}function be(D,xe,he){he===void 0&&(re===null?he=a.TEXTURE0+W-1:he=re);let fe=ce[he];fe===void 0&&(fe={type:void 0,texture:void 0},ce[he]=fe),(fe.type!==D||fe.texture!==xe)&&(re!==he&&(a.activeTexture(he),re=he),a.bindTexture(D,xe||q[D]),fe.type=D,fe.texture=xe)}function R(){const D=ce[re];D!==void 0&&D.type!==void 0&&(a.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{a.compressedTexImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function O(){try{a.compressedTexImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function H(){try{a.texSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function K(){try{a.texSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function V(){try{a.compressedTexSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Ce(){try{a.compressedTexSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function me(){try{a.texStorage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Ie(){try{a.texStorage3D(...arguments)}catch(D){D("WebGLState:",D)}}function Ae(){try{a.texImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function ee(){try{a.texImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function de(D){et.equals(D)===!1&&(a.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function ke(D){ot.equals(D)===!1&&(a.viewport(D.x,D.y,D.z,D.w),ot.copy(D))}function Oe(D,xe){let he=c.get(xe);he===void 0&&(he=new WeakMap,c.set(xe,he));let fe=he.get(D);fe===void 0&&(fe=a.getUniformBlockIndex(xe,D.name),he.set(D,fe))}function ve(D,xe){const fe=c.get(xe).get(D);l.get(xe)!==fe&&(a.uniformBlockBinding(xe,fe,D.__bindingPointIndex),l.set(xe,fe))}function Ge(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),s.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},re=null,ce={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,w=null,_=null,M=null,v=null,b=null,A=new Ze(0,0,0),P=0,E=!1,S=null,L=null,F=null,B=null,G=null,et.set(0,0,a.canvas.width,a.canvas.height),ot.set(0,0,a.canvas.width,a.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:J,disable:ye,bindFramebuffer:Ne,drawBuffers:Re,useProgram:Ke,setBlending:Q,setMaterial:C,setFlipSided:Z,setCullFace:ie,setLineWidth:oe,setPolygonOffset:te,setScissorTest:Se,activeTexture:pe,bindTexture:be,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:Ae,texImage3D:ee,updateUBOMapping:Oe,uniformBlockBinding:ve,texStorage2D:me,texStorage3D:Ie,texSubImage2D:H,texSubImage3D:K,compressedTexSubImage2D:V,compressedTexSubImage3D:Ce,scissor:de,viewport:ke,reset:Ge}}function z1(a,e,t,n,i,r,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return f?new OffscreenCanvas(R,y):hr("canvas")}function x(R,y,O){let H=1;const K=be(R);if((K.width>O||K.height>O)&&(H=O/Math.max(K.width,K.height)),H<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const V=Math.floor(H*K.width),Ce=Math.floor(H*K.height);d===void 0&&(d=m(V,Ce));const me=y?m(V,Ce):d;return me.width=V,me.height=Ce,me.getContext("2d").drawImage(R,0,0,V,Ce),Le("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+V+"x"+Ce+")."),me}else return"data"in R&&Le("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){a.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function _(R,y,O,H,K=!1){if(R!==null){if(a[R]!==void 0)return a[R];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let V=y;if(y===a.RED&&(O===a.FLOAT&&(V=a.R32F),O===a.HALF_FLOAT&&(V=a.R16F),O===a.UNSIGNED_BYTE&&(V=a.R8)),y===a.RED_INTEGER&&(O===a.UNSIGNED_BYTE&&(V=a.R8UI),O===a.UNSIGNED_SHORT&&(V=a.R16UI),O===a.UNSIGNED_INT&&(V=a.R32UI),O===a.BYTE&&(V=a.R8I),O===a.SHORT&&(V=a.R16I),O===a.INT&&(V=a.R32I)),y===a.RG&&(O===a.FLOAT&&(V=a.RG32F),O===a.HALF_FLOAT&&(V=a.RG16F),O===a.UNSIGNED_BYTE&&(V=a.RG8)),y===a.RG_INTEGER&&(O===a.UNSIGNED_BYTE&&(V=a.RG8UI),O===a.UNSIGNED_SHORT&&(V=a.RG16UI),O===a.UNSIGNED_INT&&(V=a.RG32UI),O===a.BYTE&&(V=a.RG8I),O===a.SHORT&&(V=a.RG16I),O===a.INT&&(V=a.RG32I)),y===a.RGB_INTEGER&&(O===a.UNSIGNED_BYTE&&(V=a.RGB8UI),O===a.UNSIGNED_SHORT&&(V=a.RGB16UI),O===a.UNSIGNED_INT&&(V=a.RGB32UI),O===a.BYTE&&(V=a.RGB8I),O===a.SHORT&&(V=a.RGB16I),O===a.INT&&(V=a.RGB32I)),y===a.RGBA_INTEGER&&(O===a.UNSIGNED_BYTE&&(V=a.RGBA8UI),O===a.UNSIGNED_SHORT&&(V=a.RGBA16UI),O===a.UNSIGNED_INT&&(V=a.RGBA32UI),O===a.BYTE&&(V=a.RGBA8I),O===a.SHORT&&(V=a.RGBA16I),O===a.INT&&(V=a.RGBA32I)),y===a.RGB&&(O===a.UNSIGNED_INT_5_9_9_9_REV&&(V=a.RGB9_E5),O===a.UNSIGNED_INT_10F_11F_11F_REV&&(V=a.R11F_G11F_B10F)),y===a.RGBA){const Ce=K?ms:st.getTransfer(H);O===a.FLOAT&&(V=a.RGBA32F),O===a.HALF_FLOAT&&(V=a.RGBA16F),O===a.UNSIGNED_BYTE&&(V=Ce===mt?a.SRGB8_ALPHA8:a.RGBA8),O===a.UNSIGNED_SHORT_4_4_4_4&&(V=a.RGBA4),O===a.UNSIGNED_SHORT_5_5_5_1&&(V=a.RGB5_A1)}return(V===a.R16F||V===a.R32F||V===a.RG16F||V===a.RG32F||V===a.RGBA16F||V===a.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function M(R,y){let O;return R?y===null||y===Gi||y===cr?O=a.DEPTH24_STENCIL8:y===Sn?O=a.DEPTH32F_STENCIL8:y===lr&&(O=a.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gi||y===cr?O=a.DEPTH_COMPONENT24:y===Sn?O=a.DEPTH_COMPONENT32F:y===lr&&(O=a.DEPTH_COMPONENT16),O}function v(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==kt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function b(R){const y=R.target;y.removeEventListener("dispose",b),P(y),y.isVideoTexture&&h.delete(y)}function A(R){const y=R.target;y.removeEventListener("dispose",A),S(y)}function P(R){const y=n.get(R);if(y.__webglInit===void 0)return;const O=R.source,H=u.get(O);if(H){const K=H[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(R),Object.keys(H).length===0&&u.delete(O)}n.remove(R)}function E(R){const y=n.get(R);a.deleteTexture(y.__webglTexture);const O=R.source,H=u.get(O);delete H[y.__cacheKey],s.memory.textures--}function S(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(y.__webglFramebuffer[H]))for(let K=0;K<y.__webglFramebuffer[H].length;K++)a.deleteFramebuffer(y.__webglFramebuffer[H][K]);else a.deleteFramebuffer(y.__webglFramebuffer[H]);y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer[H])}else{if(Array.isArray(y.__webglFramebuffer))for(let H=0;H<y.__webglFramebuffer.length;H++)a.deleteFramebuffer(y.__webglFramebuffer[H]);else a.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&a.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&a.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let H=0;H<y.__webglColorRenderbuffer.length;H++)y.__webglColorRenderbuffer[H]&&a.deleteRenderbuffer(y.__webglColorRenderbuffer[H]);y.__webglDepthRenderbuffer&&a.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=R.textures;for(let H=0,K=O.length;H<K;H++){const V=n.get(O[H]);V.__webglTexture&&(a.deleteTexture(V.__webglTexture),s.memory.textures--),n.remove(O[H])}n.remove(R)}let L=0;function F(){L=0}function B(){const R=L;return R>=i.maxTextures&&Le("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function G(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function W(R,y){const O=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const H=R.image;if(H===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,R,y);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,O.__webglTexture,a.TEXTURE0+y)}function j(R,y){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){q(O,R,y);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,O.__webglTexture,a.TEXTURE0+y)}function ae(R,y){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){q(O,R,y);return}t.bindTexture(a.TEXTURE_3D,O.__webglTexture,a.TEXTURE0+y)}function X(R,y){const O=n.get(R);if(R.version>0&&O.__version!==R.version){J(O,R,y);return}t.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+y)}const re={[Fo]:a.REPEAT,[Mn]:a.CLAMP_TO_EDGE,[zo]:a.MIRRORED_REPEAT},ce={[sn]:a.NEAREST,[kh]:a.NEAREST_MIPMAP_NEAREST,[wr]:a.NEAREST_MIPMAP_LINEAR,[kt]:a.LINEAR,[Fs]:a.LINEAR_MIPMAP_NEAREST,[mi]:a.LINEAR_MIPMAP_LINEAR},we={[Wh]:a.NEVER,[Kh]:a.ALWAYS,[Xh]:a.LESS,[Gd]:a.LEQUAL,[jh]:a.EQUAL,[Yh]:a.GEQUAL,[qh]:a.GREATER,[$h]:a.NOTEQUAL};function Ye(R,y){if(y.type===Sn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===kt||y.magFilter===Fs||y.magFilter===wr||y.magFilter===mi||y.minFilter===kt||y.minFilter===Fs||y.minFilter===wr||y.minFilter===mi)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(R,a.TEXTURE_WRAP_S,re[y.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,re[y.wrapT]),(R===a.TEXTURE_3D||R===a.TEXTURE_2D_ARRAY)&&a.texParameteri(R,a.TEXTURE_WRAP_R,re[y.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,ce[y.magFilter]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,ce[y.minFilter]),y.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,we[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===sn||y.minFilter!==wr&&y.minFilter!==mi||y.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");a.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function et(R,y){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",b));const H=y.source;let K=u.get(H);K===void 0&&(K={},u.set(H,K));const V=G(y);if(V!==R.__cacheKey){K[V]===void 0&&(K[V]={texture:a.createTexture(),usedTimes:0},s.memory.textures++,O=!0),K[V].usedTimes++;const Ce=K[R.__cacheKey];Ce!==void 0&&(K[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&E(y)),R.__cacheKey=V,R.__webglTexture=K[V].texture}return O}function ot(R,y,O){return Math.floor(Math.floor(R/O)/y)}function dt(R,y,O,H){const V=R.updateRanges;if(V.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,y.width,y.height,O,H,y.data);else{V.sort((ee,de)=>ee.start-de.start);let Ce=0;for(let ee=1;ee<V.length;ee++){const de=V[Ce],ke=V[ee],Oe=de.start+de.count,ve=ot(ke.start,y.width,4),Ge=ot(de.start,y.width,4);ke.start<=Oe+1&&ve===Ge&&ot(ke.start+ke.count-1,y.width,4)===ve?de.count=Math.max(de.count,ke.start+ke.count-de.start):(++Ce,V[Ce]=ke)}V.length=Ce+1;const me=a.getParameter(a.UNPACK_ROW_LENGTH),Ie=a.getParameter(a.UNPACK_SKIP_PIXELS),Ae=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,y.width);for(let ee=0,de=V.length;ee<de;ee++){const ke=V[ee],Oe=Math.floor(ke.start/4),ve=Math.ceil(ke.count/4),Ge=Oe%y.width,D=Math.floor(Oe/y.width),xe=ve,he=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,Ge),a.pixelStorei(a.UNPACK_SKIP_ROWS,D),t.texSubImage2D(a.TEXTURE_2D,0,Ge,D,xe,he,O,H,y.data)}R.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,me),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Ie),a.pixelStorei(a.UNPACK_SKIP_ROWS,Ae)}}function q(R,y,O){let H=a.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(H=a.TEXTURE_2D_ARRAY),y.isData3DTexture&&(H=a.TEXTURE_3D);const K=et(R,y),V=y.source;t.bindTexture(H,R.__webglTexture,a.TEXTURE0+O);const Ce=n.get(V);if(V.version!==Ce.__version||K===!0){t.activeTexture(a.TEXTURE0+O);const me=st.getPrimaries(st.workingColorSpace),Ie=y.colorSpace===pi?null:st.getPrimaries(y.colorSpace),Ae=y.colorSpace===pi||me===Ie?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ee=x(y.image,!1,i.maxTextureSize);ee=pe(y,ee);const de=r.convert(y.format,y.colorSpace),ke=r.convert(y.type);let Oe=_(y.internalFormat,de,ke,y.colorSpace,y.isVideoTexture);Ye(H,y);let ve;const Ge=y.mipmaps,D=y.isVideoTexture!==!0,xe=Ce.__version===void 0||K===!0,he=V.dataReady,fe=v(y,ee);if(y.isDepthTexture)Oe=M(y.format===ur,y.type),xe&&(D?t.texStorage2D(a.TEXTURE_2D,1,Oe,ee.width,ee.height):t.texImage2D(a.TEXTURE_2D,0,Oe,ee.width,ee.height,0,de,ke,null));else if(y.isDataTexture)if(Ge.length>0){D&&xe&&t.texStorage2D(a.TEXTURE_2D,fe,Oe,Ge[0].width,Ge[0].height);for(let ne=0,$=Ge.length;ne<$;ne++)ve=Ge[ne],D?he&&t.texSubImage2D(a.TEXTURE_2D,ne,0,0,ve.width,ve.height,de,ke,ve.data):t.texImage2D(a.TEXTURE_2D,ne,Oe,ve.width,ve.height,0,de,ke,ve.data);y.generateMipmaps=!1}else D?(xe&&t.texStorage2D(a.TEXTURE_2D,fe,Oe,ee.width,ee.height),he&&dt(y,ee,de,ke)):t.texImage2D(a.TEXTURE_2D,0,Oe,ee.width,ee.height,0,de,ke,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&xe&&t.texStorage3D(a.TEXTURE_2D_ARRAY,fe,Oe,Ge[0].width,Ge[0].height,ee.depth);for(let ne=0,$=Ge.length;ne<$;ne++)if(ve=Ge[ne],y.format!==dn)if(de!==null)if(D){if(he)if(y.layerUpdates.size>0){const Ee=id(ve.width,ve.height,y.format,y.type);for(const We of y.layerUpdates){const vt=ve.data.subarray(We*Ee/ve.data.BYTES_PER_ELEMENT,(We+1)*Ee/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ne,0,0,We,ve.width,ve.height,1,de,vt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,ne,0,0,0,ve.width,ve.height,ee.depth,de,ve.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,ne,Oe,ve.width,ve.height,ee.depth,0,ve.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?he&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,ne,0,0,0,ve.width,ve.height,ee.depth,de,ke,ve.data):t.texImage3D(a.TEXTURE_2D_ARRAY,ne,Oe,ve.width,ve.height,ee.depth,0,de,ke,ve.data)}else{D&&xe&&t.texStorage2D(a.TEXTURE_2D,fe,Oe,Ge[0].width,Ge[0].height);for(let ne=0,$=Ge.length;ne<$;ne++)ve=Ge[ne],y.format!==dn?de!==null?D?he&&t.compressedTexSubImage2D(a.TEXTURE_2D,ne,0,0,ve.width,ve.height,de,ve.data):t.compressedTexImage2D(a.TEXTURE_2D,ne,Oe,ve.width,ve.height,0,ve.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?he&&t.texSubImage2D(a.TEXTURE_2D,ne,0,0,ve.width,ve.height,de,ke,ve.data):t.texImage2D(a.TEXTURE_2D,ne,Oe,ve.width,ve.height,0,de,ke,ve.data)}else if(y.isDataArrayTexture)if(D){if(xe&&t.texStorage3D(a.TEXTURE_2D_ARRAY,fe,Oe,ee.width,ee.height,ee.depth),he)if(y.layerUpdates.size>0){const ne=id(ee.width,ee.height,y.format,y.type);for(const $ of y.layerUpdates){const Ee=ee.data.subarray($*ne/ee.data.BYTES_PER_ELEMENT,($+1)*ne/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,de,ke,Ee)}y.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,ke,ee.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,Oe,ee.width,ee.height,ee.depth,0,de,ke,ee.data);else if(y.isData3DTexture)D?(xe&&t.texStorage3D(a.TEXTURE_3D,fe,Oe,ee.width,ee.height,ee.depth),he&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,ke,ee.data)):t.texImage3D(a.TEXTURE_3D,0,Oe,ee.width,ee.height,ee.depth,0,de,ke,ee.data);else if(y.isFramebufferTexture){if(xe)if(D)t.texStorage2D(a.TEXTURE_2D,fe,Oe,ee.width,ee.height);else{let ne=ee.width,$=ee.height;for(let Ee=0;Ee<fe;Ee++)t.texImage2D(a.TEXTURE_2D,Ee,Oe,ne,$,0,de,ke,null),ne>>=1,$>>=1}}else if(Ge.length>0){if(D&&xe){const ne=be(Ge[0]);t.texStorage2D(a.TEXTURE_2D,fe,Oe,ne.width,ne.height)}for(let ne=0,$=Ge.length;ne<$;ne++)ve=Ge[ne],D?he&&t.texSubImage2D(a.TEXTURE_2D,ne,0,0,de,ke,ve):t.texImage2D(a.TEXTURE_2D,ne,Oe,de,ke,ve);y.generateMipmaps=!1}else if(D){if(xe){const ne=be(ee);t.texStorage2D(a.TEXTURE_2D,fe,Oe,ne.width,ne.height)}he&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,de,ke,ee)}else t.texImage2D(a.TEXTURE_2D,0,Oe,de,ke,ee);g(y)&&p(H),Ce.__version=V.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function J(R,y,O){if(y.image.length!==6)return;const H=et(R,y),K=y.source;t.bindTexture(a.TEXTURE_CUBE_MAP,R.__webglTexture,a.TEXTURE0+O);const V=n.get(K);if(K.version!==V.__version||H===!0){t.activeTexture(a.TEXTURE0+O);const Ce=st.getPrimaries(st.workingColorSpace),me=y.colorSpace===pi?null:st.getPrimaries(y.colorSpace),Ie=y.colorSpace===pi||Ce===me?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,y.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,y.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,ee=y.image[0]&&y.image[0].isDataTexture,de=[];for(let $=0;$<6;$++)!Ae&&!ee?de[$]=x(y.image[$],!0,i.maxCubemapSize):de[$]=ee?y.image[$].image:y.image[$],de[$]=pe(y,de[$]);const ke=de[0],Oe=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),Ge=_(y.internalFormat,Oe,ve,y.colorSpace),D=y.isVideoTexture!==!0,xe=V.__version===void 0||H===!0,he=K.dataReady;let fe=v(y,ke);Ye(a.TEXTURE_CUBE_MAP,y);let ne;if(Ae){D&&xe&&t.texStorage2D(a.TEXTURE_CUBE_MAP,fe,Ge,ke.width,ke.height);for(let $=0;$<6;$++){ne=de[$].mipmaps;for(let Ee=0;Ee<ne.length;Ee++){const We=ne[Ee];y.format!==dn?Oe!==null?D?he&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,0,0,We.width,We.height,Oe,We.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,Ge,We.width,We.height,0,We.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?he&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,0,0,We.width,We.height,Oe,ve,We.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,Ge,We.width,We.height,0,Oe,ve,We.data)}}}else{if(ne=y.mipmaps,D&&xe){ne.length>0&&fe++;const $=be(de[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,fe,Ge,$.width,$.height)}for(let $=0;$<6;$++)if(ee){D?he&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,de[$].width,de[$].height,Oe,ve,de[$].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ge,de[$].width,de[$].height,0,Oe,ve,de[$].data);for(let Ee=0;Ee<ne.length;Ee++){const vt=ne[Ee].image[$].image;D?he&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,0,0,vt.width,vt.height,Oe,ve,vt.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,Ge,vt.width,vt.height,0,Oe,ve,vt.data)}}else{D?he&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Oe,ve,de[$]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ge,Oe,ve,de[$]);for(let Ee=0;Ee<ne.length;Ee++){const We=ne[Ee];D?he&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,0,0,Oe,ve,We.image[$]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,Ge,Oe,ve,We.image[$])}}}g(y)&&p(a.TEXTURE_CUBE_MAP),V.__version=K.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ye(R,y,O,H,K,V){const Ce=r.convert(O.format,O.colorSpace),me=r.convert(O.type),Ie=_(O.internalFormat,Ce,me,O.colorSpace),Ae=n.get(y),ee=n.get(O);if(ee.__renderTarget=y,!Ae.__hasExternalTextures){const de=Math.max(1,y.width>>V),ke=Math.max(1,y.height>>V);K===a.TEXTURE_3D||K===a.TEXTURE_2D_ARRAY?t.texImage3D(K,V,Ie,de,ke,y.depth,0,Ce,me,null):t.texImage2D(K,V,Ie,de,ke,0,Ce,me,null)}t.bindFramebuffer(a.FRAMEBUFFER,R),te(y)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,H,K,ee.__webglTexture,0,oe(y)):(K===a.TEXTURE_2D||K>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,H,K,ee.__webglTexture,V),t.bindFramebuffer(a.FRAMEBUFFER,null)}function Ne(R,y,O){if(a.bindRenderbuffer(a.RENDERBUFFER,R),y.depthBuffer){const H=y.depthTexture,K=H&&H.isDepthTexture?H.type:null,V=M(y.stencilBuffer,K),Ce=y.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,me=oe(y);te(y)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,me,V,y.width,y.height):O?a.renderbufferStorageMultisample(a.RENDERBUFFER,me,V,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,V,y.width,y.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ce,a.RENDERBUFFER,R)}else{const H=y.textures;for(let K=0;K<H.length;K++){const V=H[K],Ce=r.convert(V.format,V.colorSpace),me=r.convert(V.type),Ie=_(V.internalFormat,Ce,me,V.colorSpace),Ae=oe(y);O&&te(y)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ae,Ie,y.width,y.height):te(y)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ae,Ie,y.width,y.height):a.renderbufferStorage(a.RENDERBUFFER,Ie,y.width,y.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Re(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(a.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=n.get(y.depthTexture);H.__renderTarget=y,(!H.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);const K=H.__webglTexture,V=oe(y);if(y.depthTexture.format===dr)te(y)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,K,0,V):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,K,0);else if(y.depthTexture.format===ur)te(y)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,K,0,V):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ke(R){const y=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const H=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),H){const K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,H.removeEventListener("dispose",K)};H.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=H}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const H=R.texture.mipmaps;H&&H.length>0?Re(y.__webglFramebuffer[0],R):Re(y.__webglFramebuffer,R)}else if(O){y.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer[H]),y.__webglDepthbuffer[H]===void 0)y.__webglDepthbuffer[H]=a.createRenderbuffer(),Ne(y.__webglDepthbuffer[H],R,!1);else{const K=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,V=y.__webglDepthbuffer[H];a.bindRenderbuffer(a.RENDERBUFFER,V),a.framebufferRenderbuffer(a.FRAMEBUFFER,K,a.RENDERBUFFER,V)}}else{const H=R.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=a.createRenderbuffer(),Ne(y.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,V=y.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,V),a.framebufferRenderbuffer(a.FRAMEBUFFER,K,a.RENDERBUFFER,V)}}t.bindFramebuffer(a.FRAMEBUFFER,null)}function xt(R,y,O){const H=n.get(R);y!==void 0&&ye(H.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),O!==void 0&&Ke(R)}function Be(R){const y=R.texture,O=n.get(R),H=n.get(y);R.addEventListener("dispose",A);const K=R.textures,V=R.isWebGLCubeRenderTarget===!0,Ce=K.length>1;if(Ce||(H.__webglTexture===void 0&&(H.__webglTexture=a.createTexture()),H.__version=y.version,s.memory.textures++),V){O.__webglFramebuffer=[];for(let me=0;me<6;me++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[me]=[];for(let Ie=0;Ie<y.mipmaps.length;Ie++)O.__webglFramebuffer[me][Ie]=a.createFramebuffer()}else O.__webglFramebuffer[me]=a.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let me=0;me<y.mipmaps.length;me++)O.__webglFramebuffer[me]=a.createFramebuffer()}else O.__webglFramebuffer=a.createFramebuffer();if(Ce)for(let me=0,Ie=K.length;me<Ie;me++){const Ae=n.get(K[me]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=a.createTexture(),s.memory.textures++)}if(R.samples>0&&te(R)===!1){O.__webglMultisampledFramebuffer=a.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let me=0;me<K.length;me++){const Ie=K[me];O.__webglColorRenderbuffer[me]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,O.__webglColorRenderbuffer[me]);const Ae=r.convert(Ie.format,Ie.colorSpace),ee=r.convert(Ie.type),de=_(Ie.internalFormat,Ae,ee,Ie.colorSpace,R.isXRRenderTarget===!0),ke=oe(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,ke,de,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+me,a.RENDERBUFFER,O.__webglColorRenderbuffer[me])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=a.createRenderbuffer(),Ne(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(V){t.bindTexture(a.TEXTURE_CUBE_MAP,H.__webglTexture),Ye(a.TEXTURE_CUBE_MAP,y);for(let me=0;me<6;me++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ie=0;Ie<y.mipmaps.length;Ie++)ye(O.__webglFramebuffer[me][Ie],R,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ie);else ye(O.__webglFramebuffer[me],R,y,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(y)&&p(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let me=0,Ie=K.length;me<Ie;me++){const Ae=K[me],ee=n.get(Ae);let de=a.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),Ye(de,Ae),ye(O.__webglFramebuffer,R,Ae,a.COLOR_ATTACHMENT0+me,de,0),g(Ae)&&p(de)}t.unbindTexture()}else{let me=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(me,H.__webglTexture),Ye(me,y),y.mipmaps&&y.mipmaps.length>0)for(let Ie=0;Ie<y.mipmaps.length;Ie++)ye(O.__webglFramebuffer[Ie],R,y,a.COLOR_ATTACHMENT0,me,Ie);else ye(O.__webglFramebuffer,R,y,a.COLOR_ATTACHMENT0,me,0);g(y)&&p(me),t.unbindTexture()}R.depthBuffer&&Ke(R)}function Q(R){const y=R.textures;for(let O=0,H=y.length;O<H;O++){const K=y[O];if(g(K)){const V=w(R),Ce=n.get(K).__webglTexture;t.bindTexture(V,Ce),p(V),t.unbindTexture()}}}const C=[],Z=[];function ie(R){if(R.samples>0){if(te(R)===!1){const y=R.textures,O=R.width,H=R.height;let K=a.COLOR_BUFFER_BIT;const V=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ce=n.get(R),me=y.length>1;if(me)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(a.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ae,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Ce.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ae,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Ie=R.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=a.STENCIL_BUFFER_BIT)),me){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const ee=n.get(y[Ae]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,ee,0)}a.blitFramebuffer(0,0,O,H,0,0,O,H,K,a.NEAREST),l===!0&&(C.length=0,Z.length=0,C.push(a.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.resolveDepthBuffer===!1&&(C.push(V),Z.push(V),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Z)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,C))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),me)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(a.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ae,a.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const ee=n.get(y[Ae]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Ce.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ae,a.TEXTURE_2D,ee,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const y=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[y])}}}function oe(R){return Math.min(i.maxSamples,R.samples)}function te(R){const y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Se(R){const y=s.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function pe(R,y){const O=R.colorSpace,H=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Ra&&O!==pi&&(st.getTransfer(O)===mt?(H!==dn||K!==Fn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",O)),y}function be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=j,this.setTexture3D=ae,this.setTextureCube=X,this.rebindTextures=xt,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=te}function k1(a,e){function t(n,i=pi){let r;const s=st.getTransfer(i);if(n===Fn)return a.UNSIGNED_BYTE;if(n===Tl)return a.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return a.UNSIGNED_SHORT_5_5_5_1;if(n===zd)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===kd)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===Od)return a.BYTE;if(n===Fd)return a.SHORT;if(n===lr)return a.UNSIGNED_SHORT;if(n===El)return a.INT;if(n===Gi)return a.UNSIGNED_INT;if(n===Sn)return a.FLOAT;if(n===Na)return a.HALF_FLOAT;if(n===Bd)return a.ALPHA;if(n===Vd)return a.RGB;if(n===dn)return a.RGBA;if(n===dr)return a.DEPTH_COMPONENT;if(n===ur)return a.DEPTH_STENCIL;if(n===Al)return a.RED;if(n===Rl)return a.RED_INTEGER;if(n===Cl)return a.RG;if(n===Pl)return a.RG_INTEGER;if(n===Ll)return a.RGBA_INTEGER;if(n===as||n===rs||n===ss||n===os)if(s===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===as)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===as)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ss)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===os)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Bo||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ho||n===Wo)return s===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===qo||n===$o||n===Yo||n===Ko||n===Jo||n===Zo||n===Qo||n===el||n===tl||n===nl||n===il||n===al||n===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qo)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===ol||n===ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return s===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===dl||n===ul||n===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:t}}const B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class G1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new nu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kn({vertexShader:B1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new An(new Cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H1 extends Xi{constructor(e,t){super();const n=this;let i=null,r=1,s=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new G1,p={},w=t.getContextAttributes();let _=null,M=null;const v=[],b=[],A=new le;let P=null;const E=new an;E.viewport=new lt;const S=new an;S.viewport=new lt;const L=[E,S],F=new Jp;let B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=v[q];return J===void 0&&(J=new ro,v[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=v[q];return J===void 0&&(J=new ro,v[q]=J),J.getGripSpace()},this.getHand=function(q){let J=v[q];return J===void 0&&(J=new ro,v[q]=J),J.getHandSpace()};function W(q){const J=b.indexOf(q.inputSource);if(J===-1)return;const ye=v[J];ye!==void 0&&(ye.update(q.inputSource,q.frame,c||s),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function j(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",ae);for(let q=0;q<v.length;q++){const J=b[q];J!==null&&(b[q]=null,v[q].disconnect(J))}B=null,G=null,g.reset();for(const q in p)delete p[q];e.setRenderTarget(_),f=null,u=null,d=null,i=null,M=null,dt.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",j),i.addEventListener("inputsourceschange",ae),w.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ne=null,Re=null;w.depth&&(Re=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=w.stencil?ur:dr,Ne=w.stencil?cr:Gi);const Ke={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ke),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new yi(u.textureWidth,u.textureHeight,{format:dn,type:Fn,depthTexture:new tu(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new yi(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await i.requestReferenceSpace(o),dt.setContext(i),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(q){for(let J=0;J<q.removed.length;J++){const ye=q.removed[J],Ne=b.indexOf(ye);Ne>=0&&(b[Ne]=null,v[Ne].disconnect(ye))}for(let J=0;J<q.added.length;J++){const ye=q.added[J];let Ne=b.indexOf(ye);if(Ne===-1){for(let Ke=0;Ke<v.length;Ke++)if(Ke>=b.length){b.push(ye),Ne=Ke;break}else if(b[Ke]===null){b[Ke]=ye,Ne=Ke;break}if(Ne===-1)break}const Re=v[Ne];Re&&Re.connect(ye)}}const X=new I,re=new I;function ce(q,J,ye){X.setFromMatrixPosition(J.matrixWorld),re.setFromMatrixPosition(ye.matrixWorld);const Ne=X.distanceTo(re),Re=J.projectionMatrix.elements,Ke=ye.projectionMatrix.elements,xt=Re[14]/(Re[10]-1),Be=Re[14]/(Re[10]+1),Q=(Re[9]+1)/Re[5],C=(Re[9]-1)/Re[5],Z=(Re[8]-1)/Re[0],ie=(Ke[8]+1)/Ke[0],oe=xt*Z,te=xt*ie,Se=Ne/(-Z+ie),pe=Se*-Z;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(pe),q.translateZ(Se),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Re[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const be=xt+Se,R=Be+Se,y=oe-pe,O=te+(Ne-pe),H=Q*Be/R*be,K=C*Be/R*be;q.projectionMatrix.makePerspective(y,O,H,K,be,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function we(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let J=q.near,ye=q.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),F.near=S.near=E.near=J,F.far=S.far=E.far=ye,(B!==F.near||G!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,G=F.far),F.layers.mask=q.layers.mask|6,E.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const Ne=q.parent,Re=F.cameras;we(F,Ne);for(let Ke=0;Ke<Re.length;Ke++)we(Re[Ke],Ne);Re.length===2?ce(F,E,S):F.projectionMatrix.copy(E.projectionMatrix),Ye(q,F,Ne)};function Ye(q,J,ye){ye===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ca*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(q){return p[q]};let et=null;function ot(q,J){if(h=J.getViewerPose(c||s),m=J,h!==null){const ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ne=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Ne=!0);for(let Be=0;Be<ye.length;Be++){const Q=ye[Be];let C=null;if(f!==null)C=f.getViewport(Q);else{const ie=d.getViewSubImage(u,Q);C=ie.viewport,Be===0&&(e.setRenderTargetTextures(M,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(M))}let Z=L[Be];Z===void 0&&(Z=new an,Z.layers.enable(Be),Z.viewport=new lt,L[Be]=Z),Z.matrix.fromArray(Q.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(C.x,C.y,C.width,C.height),Be===0&&(F.matrix.copy(Z.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ne===!0&&F.cameras.push(Z)}const Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Be=d.getDepthInformation(ye[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,i.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Be=0;Be<ye.length;Be++){const Q=ye[Be].camera;if(Q){let C=p[Q];C||(C=new nu,p[Q]=C);const Z=d.getCameraImage(Q);C.sourceTexture=Z}}}}for(let ye=0;ye<v.length;ye++){const Ne=b[ye],Re=v[ye];Ne!==null&&Re!==void 0&&Re.update(Ne,J,c||s)}et&&et(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const dt=new Mu;dt.setAnimationLoop(ot),this.setAnimationLoop=function(q){et=q},this.dispose=function(){}}}const Ii=new zn,W1=new Qe;function X1(a,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Yd(a)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,w,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,w,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Yt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Yt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=e.get(p),_=w.envMap,M=w.envMapRotation;_&&(g.envMap.value=_,Ii.copy(M),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),g.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(Ii)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function j1(a,e,t,n){let i={},r={},s=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,_){const M=_.program;n.uniformBlockBinding(w,M)}function c(w,_){let M=i[w.id];M===void 0&&(m(w),M=h(w),i[w.id]=M,w.addEventListener("dispose",g));const v=_.program;n.updateUBOMapping(w,v);const b=e.render.frame;r[w.id]!==b&&(u(w),r[w.id]=b)}function h(w){const _=d();w.__bindingPointIndex=_;const M=a.createBuffer(),v=w.__size,b=w.usage;return a.bindBuffer(a.UNIFORM_BUFFER,M),a.bufferData(a.UNIFORM_BUFFER,v,b),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,_,M),M}function d(){for(let w=0;w<o;w++)if(s.indexOf(w)===-1)return s.push(w),w;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const _=i[w.id],M=w.uniforms,v=w.__cache;a.bindBuffer(a.UNIFORM_BUFFER,_);for(let b=0,A=M.length;b<A;b++){const P=Array.isArray(M[b])?M[b]:[M[b]];for(let E=0,S=P.length;E<S;E++){const L=P[E];if(f(L,b,E,v)===!0){const F=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let G=0;for(let W=0;W<B.length;W++){const j=B[W],ae=x(j);typeof j=="number"||typeof j=="boolean"?(L.__data[0]=j,a.bufferSubData(a.UNIFORM_BUFFER,F+G,L.__data)):j.isMatrix3?(L.__data[0]=j.elements[0],L.__data[1]=j.elements[1],L.__data[2]=j.elements[2],L.__data[3]=0,L.__data[4]=j.elements[3],L.__data[5]=j.elements[4],L.__data[6]=j.elements[5],L.__data[7]=0,L.__data[8]=j.elements[6],L.__data[9]=j.elements[7],L.__data[10]=j.elements[8],L.__data[11]=0):(j.toArray(L.__data,G),G+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,F,L.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(w,_,M,v){const b=w.value,A=_+"_"+M;if(v[A]===void 0)return typeof b=="number"||typeof b=="boolean"?v[A]=b:v[A]=b.clone(),!0;{const P=v[A];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return v[A]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function m(w){const _=w.uniforms;let M=0;const v=16;for(let A=0,P=_.length;A<P;A++){const E=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,L=E.length;S<L;S++){const F=E[S],B=Array.isArray(F.value)?F.value:[F.value];for(let G=0,W=B.length;G<W;G++){const j=B[G],ae=x(j),X=M%v,re=X%ae.boundary,ce=X+re;M+=re,ce!==0&&v-ce<ae.storage&&(M+=v-ce),F.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=ae.storage}}}const b=M%v;return b>0&&(M+=v-b),w.__size=M,w.__cache={},this}function x(w){const _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Le("WebGLRenderer: Unsupported uniform value type.",w),_}function g(w){const _=w.target;_.removeEventListener("dispose",g);const M=s.indexOf(_.__bindingPointIndex);s.splice(M,1),a.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(const w in i)a.deleteBuffer(i[w]);s=[],i={},r={}}return{bind:l,update:c,dispose:p}}const q1=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Yn=null;function $1(){return Yn===null&&(Yn=new Rs(q1,32,32,Cl,Na),Yn.minFilter=kt,Yn.magFilter=kt,Yn.wrapS=Mn,Yn.wrapT=Mn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}class fb{constructor(e={}){const{canvas:t=Jh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=s;const m=new Set([Ll,Pl,Rl]),x=new Set([Fn,Gi,lr,cr,Tl,wl]),g=new Uint32Array(4),p=new Int32Array(4);let w=null,_=null;const M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let A=!1;this._outputColorSpace=tn;let P=0,E=0,S=null,L=-1,F=null;const B=new lt,G=new lt;let W=null;const j=new Ze(0);let ae=0,X=t.width,re=t.height,ce=1,we=null,Ye=null;const et=new lt(0,0,X,re),ot=new lt(0,0,X,re);let dt=!1;const q=new Ol;let J=!1,ye=!1;const Ne=new Qe,Re=new I,Ke=new lt,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Q(){return S===null?ce:1}let C=n;function Z(T,N){return t.getContext(T,N)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sl}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),C===null){const N="webgl2";if(C=Z(N,T),C===null)throw Z(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw T("WebGLRenderer: "+T.message),T}let ie,oe,te,Se,pe,be,R,y,O,H,K,V,Ce,me,Ie,Ae,ee,de,ke,Oe,ve,Ge,D,xe;function he(){ie=new ix(C),ie.init(),Ge=new k1(C,ie),oe=new $g(C,ie,e,Ge),te=new F1(C,ie),oe.reversedDepthBuffer&&u&&te.buffers.depth.setReversed(!0),Se=new sx(C),pe=new E1,be=new z1(C,ie,te,pe,oe,Ge,Se),R=new Kg(b),y=new nx(b),O=new dm(C),D=new jg(C,O),H=new ax(C,O,Se,D),K=new lx(C,H,O,Se),ke=new ox(C,oe,be),Ae=new Yg(pe),V=new S1(b,R,y,ie,oe,D,Ae),Ce=new X1(b,pe),me=new w1,Ie=new I1(ie),de=new Xg(b,R,y,te,K,f,l),ee=new U1(b,K,oe),xe=new j1(C,Se,oe,te),Oe=new qg(C,ie,Se),ve=new rx(C,ie,Se),Se.programs=V.programs,b.capabilities=oe,b.extensions=ie,b.properties=pe,b.renderLists=me,b.shadowMap=ee,b.state=te,b.info=Se}he();const fe=new H1(b,C);this.xr=fe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const T=ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(T){T!==void 0&&(ce=T,this.setSize(X,re,!1))},this.getSize=function(T){return T.set(X,re)},this.setSize=function(T,N,z=!0){if(fe.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,re=N,t.width=Math.floor(T*ce),t.height=Math.floor(N*ce),z===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(X*ce,re*ce).floor()},this.setDrawingBufferSize=function(T,N,z){X=T,re=N,ce=z,t.width=Math.floor(T*z),t.height=Math.floor(N*z),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(B)},this.getViewport=function(T){return T.copy(et)},this.setViewport=function(T,N,z,k){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,N,z,k),te.viewport(B.copy(et).multiplyScalar(ce).round())},this.getScissor=function(T){return T.copy(ot)},this.setScissor=function(T,N,z,k){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,N,z,k),te.scissor(G.copy(ot).multiplyScalar(ce).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){te.setScissorTest(dt=T)},this.setOpaqueSort=function(T){we=T},this.setTransparentSort=function(T){Ye=T},this.getClearColor=function(T){return T.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,z=!0){let k=0;if(T){let U=!1;if(S!==null){const se=S.texture.format;U=m.has(se)}if(U){const se=S.texture.type,_e=x.has(se),Te=de.getClearColor(),Me=de.getClearAlpha(),Fe=Te.r,Ve=Te.g,De=Te.b;_e?(g[0]=Fe,g[1]=Ve,g[2]=De,g[3]=Me,C.clearBufferuiv(C.COLOR,0,g)):(p[0]=Fe,p[1]=Ve,p[2]=De,p[3]=Me,C.clearBufferiv(C.COLOR,0,p))}else k|=C.COLOR_BUFFER_BIT}N&&(k|=C.DEPTH_BUFFER_BIT),z&&(k|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),de.dispose(),me.dispose(),Ie.dispose(),pe.dispose(),R.dispose(),y.dispose(),K.dispose(),D.dispose(),xe.dispose(),V.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Kl),fe.removeEventListener("sessionend",Jl),Ti.stop()};function ne(T){T.preventDefault(),xs("WebGLRenderer: Context Lost."),A=!0}function $(){xs("WebGLRenderer: Context Restored."),A=!1;const T=Se.autoReset,N=ee.enabled,z=ee.autoUpdate,k=ee.needsUpdate,U=ee.type;he(),Se.autoReset=T,ee.enabled=N,ee.autoUpdate=z,ee.needsUpdate=k,ee.type=U}function Ee(T){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){const N=T.target;N.removeEventListener("dispose",We),vt(N)}function vt(T){ft(T),pe.remove(T)}function ft(T){const N=pe.get(T).programs;N!==void 0&&(N.forEach(function(z){V.releaseProgram(z)}),T.isShaderMaterial&&V.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,z,k,U,se){N===null&&(N=xt);const _e=U.isMesh&&U.matrixWorld.determinant()<0,Te=eh(T,N,z,k,U);te.setMaterial(k,_e);let Me=z.index,Fe=1;if(k.wireframe===!0){if(Me=H.getWireframeAttribute(z),Me===void 0)return;Fe=2}const Ve=z.drawRange,De=z.attributes.position;let tt=Ve.start*Fe,pt=(Ve.start+Ve.count)*Fe;se!==null&&(tt=Math.max(tt,se.start*Fe),pt=Math.min(pt,(se.start+se.count)*Fe)),Me!==null?(tt=Math.max(tt,0),pt=Math.min(pt,Me.count)):De!=null&&(tt=Math.max(tt,0),pt=Math.min(pt,De.count));const St=pt-tt;if(St<0||St===1/0)return;D.setup(U,k,Te,z,Me);let Et,_t=Oe;if(Me!==null&&(Et=O.get(Me),_t=ve,_t.setIndex(Et)),U.isMesh)k.wireframe===!0?(te.setLineWidth(k.wireframeLinewidth*Q()),_t.setMode(C.LINES)):_t.setMode(C.TRIANGLES);else if(U.isLine){let Ue=k.linewidth;Ue===void 0&&(Ue=1),te.setLineWidth(Ue*Q()),U.isLineSegments?_t.setMode(C.LINES):U.isLineLoop?_t.setMode(C.LINE_LOOP):_t.setMode(C.LINE_STRIP)}else U.isPoints?_t.setMode(C.POINTS):U.isSprite&&_t.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)fr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))_t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ue=U._multiDrawStarts,bt=U._multiDrawCounts,rt=U._multiDrawCount,Kt=Me?O.get(Me).bytesPerElement:1,qi=pe.get(k).currentProgram.getUniforms();for(let Jt=0;Jt<rt;Jt++)qi.setValue(C,"_gl_DrawID",Jt),_t.render(Ue[Jt]/Kt,bt[Jt])}else if(U.isInstancedMesh)_t.renderInstances(tt,St,U.count);else if(z.isInstancedBufferGeometry){const Ue=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,bt=Math.min(z.instanceCount,Ue);_t.renderInstances(tt,St,bt)}else _t.render(tt,St)};function Pn(T,N,z){T.transparent===!0&&T.side===Zn&&T.forceSinglePass===!1?(T.side=Yt,T.needsUpdate=!0,Tr(T,N,z),T.side=bi,T.needsUpdate=!0,Tr(T,N,z),T.side=Zn):Tr(T,N,z)}this.compile=function(T,N,z=null){z===null&&(z=T),_=Ie.get(z),_.init(N),v.push(_),z.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(_.pushLight(U),U.castShadow&&_.pushShadow(U))}),T!==z&&T.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(_.pushLight(U),U.castShadow&&_.pushShadow(U))}),_.setupLights();const k=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const se=U.material;if(se)if(Array.isArray(se))for(let _e=0;_e<se.length;_e++){const Te=se[_e];Pn(Te,z,U),k.add(Te)}else Pn(se,z,U),k.add(se)}),_=v.pop(),k},this.compileAsync=function(T,N,z=null){const k=this.compile(T,N,z);return new Promise(U=>{function se(){if(k.forEach(function(_e){pe.get(_e).currentProgram.isReady()&&k.delete(_e)}),k.size===0){U(T);return}setTimeout(se,10)}ie.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let pn=null;function Qu(T){pn&&pn(T)}function Kl(){Ti.stop()}function Jl(){Ti.start()}const Ti=new Mu;Ti.setAnimationLoop(Qu),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(T){pn=T,fe.setAnimationLoop(T),T===null?Ti.stop():Ti.start()},fe.addEventListener("sessionstart",Kl),fe.addEventListener("sessionend",Jl),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(N),N=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,N,S),_=Ie.get(T,v.length),_.init(N),v.push(_),Ne.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(Ne,Nn,N.reversedDepth),ye=this.localClippingEnabled,J=Ae.init(this.clippingPlanes,ye),w=me.get(T,M.length),w.init(),M.push(w),fe.enabled===!0&&fe.isPresenting===!0){const se=b.xr.getDepthSensingMesh();se!==null&&Us(se,N,-1/0,b.sortObjects)}Us(T,N,0,b.sortObjects),w.finish(),b.sortObjects===!0&&w.sort(we,Ye),Be=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Be&&de.addToRenderList(w,T),this.info.render.frame++,J===!0&&Ae.beginShadows();const z=_.state.shadowsArray;ee.render(z,T,N),J===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=w.opaque,U=w.transmissive;if(_.setupLights(),N.isArrayCamera){const se=N.cameras;if(U.length>0)for(let _e=0,Te=se.length;_e<Te;_e++){const Me=se[_e];Ql(k,U,T,Me)}Be&&de.render(T);for(let _e=0,Te=se.length;_e<Te;_e++){const Me=se[_e];Zl(w,T,Me,Me.viewport)}}else U.length>0&&Ql(k,U,T,N),Be&&de.render(T),Zl(w,T,N);S!==null&&E===0&&(be.updateMultisampleRenderTarget(S),be.updateRenderTargetMipmap(S)),T.isScene===!0&&T.onAfterRender(b,T,N),D.resetDefaultState(),L=-1,F=null,v.pop(),v.length>0?(_=v[v.length-1],J===!0&&Ae.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,M.pop(),M.length>0?w=M[M.length-1]:w=null};function Us(T,N,z,k){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||q.intersectsSprite(T)){k&&Ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ne);const _e=K.update(T),Te=T.material;Te.visible&&w.push(T,_e,Te,z,Ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||q.intersectsObject(T))){const _e=K.update(T),Te=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ke.copy(T.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ke.copy(_e.boundingSphere.center)),Ke.applyMatrix4(T.matrixWorld).applyMatrix4(Ne)),Array.isArray(Te)){const Me=_e.groups;for(let Fe=0,Ve=Me.length;Fe<Ve;Fe++){const De=Me[Fe],tt=Te[De.materialIndex];tt&&tt.visible&&w.push(T,_e,tt,z,Ke.z,De)}}else Te.visible&&w.push(T,_e,Te,z,Ke.z,null)}}const se=T.children;for(let _e=0,Te=se.length;_e<Te;_e++)Us(se[_e],N,z,k)}function Zl(T,N,z,k){const{opaque:U,transmissive:se,transparent:_e}=T;_.setupLightsView(z),J===!0&&Ae.setGlobalState(b.clippingPlanes,z),k&&te.viewport(B.copy(k)),U.length>0&&Er(U,N,z),se.length>0&&Er(se,N,z),_e.length>0&&Er(_e,N,z),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Ql(T,N,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[k.id]===void 0&&(_.state.transmissionRenderTarget[k.id]=new yi(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Na:Fn,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const se=_.state.transmissionRenderTarget[k.id],_e=k.viewport||B;se.setSize(_e.z*b.transmissionResolutionScale,_e.w*b.transmissionResolutionScale);const Te=b.getRenderTarget(),Me=b.getActiveCubeFace(),Fe=b.getActiveMipmapLevel();b.setRenderTarget(se),b.getClearColor(j),ae=b.getClearAlpha(),ae<1&&b.setClearColor(16777215,.5),b.clear(),Be&&de.render(z);const Ve=b.toneMapping;b.toneMapping=xi;const De=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),_.setupLightsView(k),J===!0&&Ae.setGlobalState(b.clippingPlanes,k),Er(T,z,k),be.updateMultisampleRenderTarget(se),be.updateRenderTargetMipmap(se),ie.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let pt=0,St=N.length;pt<St;pt++){const Et=N[pt],{object:_t,geometry:Ue,material:bt,group:rt}=Et;if(bt.side===Zn&&_t.layers.test(k.layers)){const Kt=bt.side;bt.side=Yt,bt.needsUpdate=!0,ec(_t,z,k,Ue,bt,rt),bt.side=Kt,bt.needsUpdate=!0,tt=!0}}tt===!0&&(be.updateMultisampleRenderTarget(se),be.updateRenderTargetMipmap(se))}b.setRenderTarget(Te,Me,Fe),b.setClearColor(j,ae),De!==void 0&&(k.viewport=De),b.toneMapping=Ve}function Er(T,N,z){const k=N.isScene===!0?N.overrideMaterial:null;for(let U=0,se=T.length;U<se;U++){const _e=T[U],{object:Te,geometry:Me,group:Fe}=_e;let Ve=_e.material;Ve.allowOverride===!0&&k!==null&&(Ve=k),Te.layers.test(z.layers)&&ec(Te,N,z,Me,Ve,Fe)}}function ec(T,N,z,k,U,se){T.onBeforeRender(b,N,z,k,U,se),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(b,N,z,k,T,se),U.transparent===!0&&U.side===Zn&&U.forceSinglePass===!1?(U.side=Yt,U.needsUpdate=!0,b.renderBufferDirect(z,N,k,U,T,se),U.side=bi,U.needsUpdate=!0,b.renderBufferDirect(z,N,k,U,T,se),U.side=Zn):b.renderBufferDirect(z,N,k,U,T,se),T.onAfterRender(b,N,z,k,U,se)}function Tr(T,N,z){N.isScene!==!0&&(N=xt);const k=pe.get(T),U=_.state.lights,se=_.state.shadowsArray,_e=U.state.version,Te=V.getParameters(T,U.state,se,N,z),Me=V.getProgramCacheKey(Te);let Fe=k.programs;k.environment=T.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(T.isMeshStandardMaterial?y:R).get(T.envMap||k.environment),k.envMapRotation=k.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",We),Fe=new Map,k.programs=Fe);let Ve=Fe.get(Me);if(Ve!==void 0){if(k.currentProgram===Ve&&k.lightsStateVersion===_e)return nc(T,Te),Ve}else Te.uniforms=V.getUniforms(T),T.onBeforeCompile(Te,b),Ve=V.acquireProgram(Te,Me),Fe.set(Me,Ve),k.uniforms=Te.uniforms;const De=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=Ae.uniform),nc(T,Te),k.needsLights=nh(T),k.lightsStateVersion=_e,k.needsLights&&(De.ambientLightColor.value=U.state.ambient,De.lightProbe.value=U.state.probe,De.directionalLights.value=U.state.directional,De.directionalLightShadows.value=U.state.directionalShadow,De.spotLights.value=U.state.spot,De.spotLightShadows.value=U.state.spotShadow,De.rectAreaLights.value=U.state.rectArea,De.ltc_1.value=U.state.rectAreaLTC1,De.ltc_2.value=U.state.rectAreaLTC2,De.pointLights.value=U.state.point,De.pointLightShadows.value=U.state.pointShadow,De.hemisphereLights.value=U.state.hemi,De.directionalShadowMap.value=U.state.directionalShadowMap,De.directionalShadowMatrix.value=U.state.directionalShadowMatrix,De.spotShadowMap.value=U.state.spotShadowMap,De.spotLightMatrix.value=U.state.spotLightMatrix,De.spotLightMap.value=U.state.spotLightMap,De.pointShadowMap.value=U.state.pointShadowMap,De.pointShadowMatrix.value=U.state.pointShadowMatrix),k.currentProgram=Ve,k.uniformsList=null,Ve}function tc(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=cs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function nc(T,N){const z=pe.get(T);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function eh(T,N,z,k,U){N.isScene!==!0&&(N=xt),be.resetTextureUnits();const se=N.fog,_e=k.isMeshStandardMaterial?N.environment:null,Te=S===null?b.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ra,Me=(k.isMeshStandardMaterial?y:R).get(k.envMap||_e),Fe=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ve=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),De=!!z.morphAttributes.position,tt=!!z.morphAttributes.normal,pt=!!z.morphAttributes.color;let St=xi;k.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(St=b.toneMapping);const Et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_t=Et!==void 0?Et.length:0,Ue=pe.get(k),bt=_.state.lights;if(J===!0&&(ye===!0||T!==F)){const Bt=T===F&&k.id===L;Ae.setState(k,T,Bt)}let rt=!1;k.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==bt.state.version||Ue.outputColorSpace!==Te||U.isBatchedMesh&&Ue.batching===!1||!U.isBatchedMesh&&Ue.batching===!0||U.isBatchedMesh&&Ue.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ue.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ue.instancing===!1||!U.isInstancedMesh&&Ue.instancing===!0||U.isSkinnedMesh&&Ue.skinning===!1||!U.isSkinnedMesh&&Ue.skinning===!0||U.isInstancedMesh&&Ue.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ue.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ue.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ue.instancingMorph===!1&&U.morphTexture!==null||Ue.envMap!==Me||k.fog===!0&&Ue.fog!==se||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Ae.numPlanes||Ue.numIntersection!==Ae.numIntersection)||Ue.vertexAlphas!==Fe||Ue.vertexTangents!==Ve||Ue.morphTargets!==De||Ue.morphNormals!==tt||Ue.morphColors!==pt||Ue.toneMapping!==St||Ue.morphTargetsCount!==_t)&&(rt=!0):(rt=!0,Ue.__version=k.version);let Kt=Ue.currentProgram;rt===!0&&(Kt=Tr(k,N,U));let qi=!1,Jt=!1,Ba=!1;const yt=Kt.getUniforms(),Wt=Ue.uniforms;if(te.useProgram(Kt.program)&&(qi=!0,Jt=!0,Ba=!0),k.id!==L&&(L=k.id,Jt=!0),qi||F!==T){te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(C,"projectionMatrix",T.projectionMatrix),yt.setValue(C,"viewMatrix",T.matrixWorldInverse);const Xt=yt.map.cameraPosition;Xt!==void 0&&Xt.setValue(C,Re.setFromMatrixPosition(T.matrixWorld)),oe.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&yt.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),F!==T&&(F=T,Jt=!0,Ba=!0)}if(U.isSkinnedMesh){yt.setOptional(C,U,"bindMatrix"),yt.setOptional(C,U,"bindMatrixInverse");const Bt=U.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),yt.setValue(C,"boneTexture",Bt.boneTexture,be))}U.isBatchedMesh&&(yt.setOptional(C,U,"batchingTexture"),yt.setValue(C,"batchingTexture",U._matricesTexture,be),yt.setOptional(C,U,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",U._indirectTexture,be),yt.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",U._colorsTexture,be));const on=z.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ke.update(U,z,Kt),(Jt||Ue.receiveShadow!==U.receiveShadow)&&(Ue.receiveShadow=U.receiveShadow,yt.setValue(C,"receiveShadow",U.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Wt.envMap.value=Me,Wt.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(Wt.envMapIntensity.value=N.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=$1()),Jt&&(yt.setValue(C,"toneMappingExposure",b.toneMappingExposure),Ue.needsLights&&th(Wt,Ba),se&&k.fog===!0&&Ce.refreshFogUniforms(Wt,se),Ce.refreshMaterialUniforms(Wt,k,ce,re,_.state.transmissionRenderTarget[T.id]),cs.upload(C,tc(Ue),Wt,be)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(cs.upload(C,tc(Ue),Wt,be),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&yt.setValue(C,"center",U.center),yt.setValue(C,"modelViewMatrix",U.modelViewMatrix),yt.setValue(C,"normalMatrix",U.normalMatrix),yt.setValue(C,"modelMatrix",U.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Bt=k.uniformsGroups;for(let Xt=0,Os=Bt.length;Xt<Os;Xt++){const wi=Bt[Xt];xe.update(wi,Kt),xe.bind(wi,Kt)}}return Kt}function th(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function nh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(T,N,z){const k=pe.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),pe.get(T.texture).__webglTexture=N,pe.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){const z=pe.get(T);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const ih=C.createFramebuffer();this.setRenderTarget=function(T,N=0,z=0){S=T,P=N,E=z;let k=!0,U=null,se=!1,_e=!1;if(T){const Me=pe.get(T);if(Me.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(C.FRAMEBUFFER,null),k=!1;else if(Me.__webglFramebuffer===void 0)be.setupRenderTarget(T);else if(Me.__hasExternalTextures)be.rebindTextures(T,pe.get(T.texture).__webglTexture,pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const De=T.depthTexture;if(Me.__boundDepthTexture!==De){if(De!==null&&pe.has(De)&&(T.width!==De.image.width||T.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(T)}}const Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(_e=!0);const Ve=pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?U=Ve[N][z]:U=Ve[N],se=!0):T.samples>0&&be.useMultisampledRTT(T)===!1?U=pe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ve)?U=Ve[z]:U=Ve,B.copy(T.viewport),G.copy(T.scissor),W=T.scissorTest}else B.copy(et).multiplyScalar(ce).floor(),G.copy(ot).multiplyScalar(ce).floor(),W=dt;if(z!==0&&(U=ih),te.bindFramebuffer(C.FRAMEBUFFER,U)&&k&&te.drawBuffers(T,U),te.viewport(B),te.scissor(G),te.setScissorTest(W),se){const Me=pe.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,z)}else if(_e){const Me=N;for(let Fe=0;Fe<T.textures.length;Fe++){const Ve=pe.get(T.textures[Fe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Fe,Ve.__webglTexture,z,Me)}}else if(T!==null&&z!==0){const Me=pe.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Me.__webglTexture,z)}L=-1},this.readRenderTargetPixels=function(T,N,z,k,U,se,_e,Te=0){if(!(T&&T.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){te.bindFramebuffer(C.FRAMEBUFFER,Me);try{const Fe=T.textures[Te],Ve=Fe.format,De=Fe.type;if(!oe.textureFormatReadable(Ve)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(De)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-k&&z>=0&&z<=T.height-U&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te),C.readPixels(N,z,k,U,Ge.convert(Ve),Ge.convert(De),se))}finally{const Fe=S!==null?pe.get(S).__webglFramebuffer:null;te.bindFramebuffer(C.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,N,z,k,U,se,_e,Te=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me)if(N>=0&&N<=T.width-k&&z>=0&&z<=T.height-U){te.bindFramebuffer(C.FRAMEBUFFER,Me);const Fe=T.textures[Te],Ve=Fe.format,De=Fe.type;if(!oe.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.bufferData(C.PIXEL_PACK_BUFFER,se.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te),C.readPixels(N,z,k,U,Ge.convert(Ve),Ge.convert(De),0);const pt=S!==null?pe.get(S).__webglFramebuffer:null;te.bindFramebuffer(C.FRAMEBUFFER,pt);const St=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Zh(C,St,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,tt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,se),C.deleteBuffer(tt),C.deleteSync(St),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,z=0){const k=Math.pow(2,-z),U=Math.floor(T.image.width*k),se=Math.floor(T.image.height*k),_e=N!==null?N.x:0,Te=N!==null?N.y:0;be.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,_e,Te,U,se),te.unbindTexture()};const ah=C.createFramebuffer(),rh=C.createFramebuffer();this.copyTextureToTexture=function(T,N,z=null,k=null,U=0,se=null){se===null&&(U!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=U,U=0):se=0);let _e,Te,Me,Fe,Ve,De,tt,pt,St;const Et=T.isCompressedTexture?T.mipmaps[se]:T.image;if(z!==null)_e=z.max.x-z.min.x,Te=z.max.y-z.min.y,Me=z.isBox3?z.max.z-z.min.z:1,Fe=z.min.x,Ve=z.min.y,De=z.isBox3?z.min.z:0;else{const on=Math.pow(2,-U);_e=Math.floor(Et.width*on),Te=Math.floor(Et.height*on),T.isDataArrayTexture?Me=Et.depth:T.isData3DTexture?Me=Math.floor(Et.depth*on):Me=1,Fe=0,Ve=0,De=0}k!==null?(tt=k.x,pt=k.y,St=k.z):(tt=0,pt=0,St=0);const _t=Ge.convert(N.format),Ue=Ge.convert(N.type);let bt;N.isData3DTexture?(be.setTexture3D(N,0),bt=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(be.setTexture2DArray(N,0),bt=C.TEXTURE_2D_ARRAY):(be.setTexture2D(N,0),bt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const rt=C.getParameter(C.UNPACK_ROW_LENGTH),Kt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),qi=C.getParameter(C.UNPACK_SKIP_PIXELS),Jt=C.getParameter(C.UNPACK_SKIP_ROWS),Ba=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Et.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Et.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),C.pixelStorei(C.UNPACK_SKIP_IMAGES,De);const yt=T.isDataArrayTexture||T.isData3DTexture,Wt=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const on=pe.get(T),Bt=pe.get(N),Xt=pe.get(on.__renderTarget),Os=pe.get(Bt.__renderTarget);te.bindFramebuffer(C.READ_FRAMEBUFFER,Xt.__webglFramebuffer),te.bindFramebuffer(C.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let wi=0;wi<Me;wi++)yt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(T).__webglTexture,U,De+wi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(N).__webglTexture,se,St+wi)),C.blitFramebuffer(Fe,Ve,_e,Te,tt,pt,_e,Te,C.DEPTH_BUFFER_BIT,C.NEAREST);te.bindFramebuffer(C.READ_FRAMEBUFFER,null),te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||T.isRenderTargetTexture||pe.has(T)){const on=pe.get(T),Bt=pe.get(N);te.bindFramebuffer(C.READ_FRAMEBUFFER,ah),te.bindFramebuffer(C.DRAW_FRAMEBUFFER,rh);for(let Xt=0;Xt<Me;Xt++)yt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,on.__webglTexture,U,De+Xt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,on.__webglTexture,U),Wt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Bt.__webglTexture,se,St+Xt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Bt.__webglTexture,se),U!==0?C.blitFramebuffer(Fe,Ve,_e,Te,tt,pt,_e,Te,C.COLOR_BUFFER_BIT,C.NEAREST):Wt?C.copyTexSubImage3D(bt,se,tt,pt,St+Xt,Fe,Ve,_e,Te):C.copyTexSubImage2D(bt,se,tt,pt,Fe,Ve,_e,Te);te.bindFramebuffer(C.READ_FRAMEBUFFER,null),te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Wt?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(bt,se,tt,pt,St,_e,Te,Me,_t,Ue,Et.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(bt,se,tt,pt,St,_e,Te,Me,_t,Et.data):C.texSubImage3D(bt,se,tt,pt,St,_e,Te,Me,_t,Ue,Et):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,se,tt,pt,_e,Te,_t,Ue,Et.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,se,tt,pt,Et.width,Et.height,_t,Et.data):C.texSubImage2D(C.TEXTURE_2D,se,tt,pt,_e,Te,_t,Ue,Et);C.pixelStorei(C.UNPACK_ROW_LENGTH,rt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Kt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,qi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Jt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ba),se===0&&N.generateMipmaps&&C.generateMipmap(bt),te.unbindTexture()},this.initRenderTarget=function(T){pe.get(T).__webglFramebuffer===void 0&&be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?be.setTextureCube(T,0):T.isData3DTexture?be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?be.setTexture2DArray(T,0):be.setTexture2D(T,0),te.unbindTexture()},this.resetState=function(){P=0,E=0,S=null,te.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const vl=[["p0_living","Salón"],["p1_guest","Invitados"],["p2_master","Suite"],["bm_gym","Gimnasio"]],Y1=[["silk","Seda ámbar"],["tidal","Marea"],["dusk","Horizonte"],["pulse","Pulso"]],Au={original:["Original","#ffdeba"],honey:["Miel","#ffad60"],copper:["Cobre","#ff754a"],marine:["Océano","#43c6ff"],lilac:["Lavanda","#b491ff"],jade:["Jade","#51ebc1"],moon:["Luna","#b0d1ff"],linen:["Lino","#fff2dd"]};function K1(a="original",e=100){const t=a==="original"?null:new Ze(Au[a][1]),n=e/100;return{key:a,level:e,k:n,shade:t,rgb:t?t.toArray().map(i=>n*(.08+1.18*i)):[n,n,n]}}const J1=K1();function pb(a){const e=document.createElement("canvas"),t=e.width=960,n=e.height=540,i=e.getContext("2d",{alpha:!1}),r=new Zf(e);r.colorSpace=tn,r.generateMipmaps=!1,r.minFilter=kt;const{sin:s,cos:o,PI:l}=Math,c=(...x)=>{const g=i.createLinearGradient(0,0,0,n);x.forEach((p,w)=>g.addColorStop(w/(x.length-1),p)),i.fillStyle=g,i.fillRect(0,0,t,n)};function h(x,g,p,w){i.fillStyle=w,i.beginPath(),i.arc(x,g,p,0,l*2),i.fill()}function d(x){c("#1e244f","#a54c64","#ffbf71","#532652");const g=i.createRadialGradient(610,250,27,610,250,243);g.addColorStop(0,"#ffec93ee"),g.addColorStop(1,"#ff945500"),h(610,250,243,g),h(610,250,68,"#fff8c4");for(let p=0;p<90;p++)h((p*91.672+2*x)%t,18+152*(.5+.5*s(p*77)),.63+.56*s(x+p),"#fcf9eb");for(let p=0;p<8;p++){i.fillStyle=["#bd6469","#984967","#743967","#532c5b","#342059","#251a48","#141536","#0a1028"][p],i.beginPath(),i.moveTo(0,n);for(let w=0;w<=241;w++){const _=4*w,M=_+5*x*(1+p);i.lineTo(_,245+36*p+36*s(.007*M+p*2.9)+14*o(.024*M+p)+5*s(M*.05))}i.lineTo(t,n),i.fill()}}function u(x,g){c(...g?["#060e22","#062444","#071220"]:["#1b0c1a","#331819","#100714"]);const p=i.createLinearGradient(0,0,t,0);(g?["#2643ab","#4fc6ee","#c4fbe0","#278bd4","#615bef"]:["#ad3d35","#ff9943","#ffe8a2","#df6230","#fdabab"]).forEach((w,_)=>p.addColorStop(_*.25,w)),i.strokeStyle=p,i.lineWidth=1.5,i.globalCompositeOperation="lighter";for(let w=-48;w<49;w++){const _=w*.016;i.beginPath(),i.globalAlpha=.12+.48*(.5+.5*s(w*.19+x))**4;for(let M=0;M<=t;M+=6){const v=M*.007,b=v+x*.39,A=275+91*s(b+_)+75*o(.71*b-1.6*_)+30*o(1.82*v+x*.82+3*_)+_*67;i.lineTo(M,A)}i.stroke()}i.globalAlpha=1,i.globalCompositeOperation="source-over";for(let w=0;w<114;w++)h((w*97.21+6*x)%t,(w*183.931+6*s(3*w+x))%n,.92+.42*o(w),g?"#c9fffa71":"#ffeebd70")}function f(x){c("#131323","#170c18","#090c1f");for(let g=0;g<166;g++){const p=g*.038,w=66+61*(.5+.5*s(6*p+x*3))*o(x*3-2*p);i.lineWidth=4,i.strokeStyle="hsl("+(172+68*s(p+1.3*x))+",80%,60%)",i.beginPath(),i.moveTo(480+119*o(p),270+119*s(p)),i.lineTo(480+(118+w)*o(p),270+(118+w)*s(p)),i.stroke()}i.textAlign="center",i.fillStyle="#edfff9",i.font="600 28px sans-serif",i.fillText("P U L S O",480,272),i.font="13px sans-serif",i.fillStyle="#91ddd9",i.fillText("S I T G E S    /    0 4",480,303)}let m=-1;return r.userData.update=x=>{m!==Math.floor(x*15)&&(m=Math.floor(15*x),a==="dusk"?d(x):a==="pulse"?f(x):u(x,a==="tidal"),r.needsUpdate=!0)},r.userData.update(0),r}window.VILLA_REAL_DATA={meta:{name:"Villa Sitges Voladizo",subtitle:"Residencia Unifamiliar Contemporánea de Obra Nueva · Costa de Barcelona",location:"Urbanización Costera Residencial (Sitges / Castelldefels)",plotW:30,plotD:34,plotArea:1020,originalDossier:{builtArea:618,terraceArea:168},floorsCount:4,bedrooms:"2 Suites (Mega Suite P+2 + Suite Invitados P+1)",bathrooms:"4 Baños completos con ducha + 1 Aseo Sótano",creativeStudios:"3 Estudios (Audiovisual Croma + Música + Gaming Teal & Orange)"},levels:[{id:"all",label:"🏠 Villa Completa",short:"Todo",y:0,h:13.5,desc:"Vista completa de la parcela de 1.020 m² y las 4 plantas arquitectónicas."},{id:"f-1",label:"🎱 Planta -1 (Sótano)",short:"P-1 (-3.0m)",y:-3,h:2.85,desc:"Sótano de lujo: Club VIP/Juegos/DJ/Bar (99 m²), Gimnasio con patio inglés acristalado (71 m²), Aseo cortesía y Cuarto Depuradora 100% bajo la piscina."},{id:"f0",label:"🛋️ Planta 0 (Día)",short:"P0 (+0.35m)",y:.35,h:3.2,desc:"Zócalo elevado +35 cm: Eje lineal sagrado Cocina-Isla-Comedor-Salón Cine 5.1 (137 m²), Garaje 2 superdeportivos (izq.), Recibidor, Escalera blanca volada, Lavandería ↔ Tendedero, Almacenaje y Aseo + Ducha (der.)."},{id:"f1",label:"🎮 Planta +1 (Estudios)",short:"P+1 (+3.85m)",y:3.85,h:2.9,desc:"3 estudios agrupados sin pasillos muertos: Audiovisual con ciclorama croma curvo (57 m²), Música ampliado + cabina (60 m²), Gaming Teal & Orange (35 m²), Habitación Invitados ampliada con baño barrera acústica y Gran Balcón Norte."},{id:"f2",label:"👑 Planta +2 (Suite)",short:"P+2 (+7.10m)",y:7.1,h:3,desc:'Planta exclusiva propietario: Mega Dormitorio (55 m², pared Norte sólida para OLED 85"), Mega Baño Spa (ducha Calacatta con ventanita alta privada + bañera exenta), Mega Vestidor en U cristal ahumado y Mega Terraza Este continua (85 m²).'},{id:"roof",label:"☀️ Cubierta Solar",short:"Azotea",y:10.45,h:1.2,desc:"Cubierta plana minimalista blanca con peto perimetral y 2 filas de placas solares monocristalinas negras de perfil bajo."}],renders:[{id:"r01",file:"./renders/01_exterior_calle_dia.jpg",title:"Fachada Principal Calle Sur — Día Mediterráneo",floor:"f0",roomId:"ext_front",camId:"ext_front",category:"Exterior",lighting:"Día soleado mediterráneo",desc:"Fachada principal Sur 100% simétrica por ejes verticales y con mayor contraste en porcelánico pizarra negra antracita: a la izquierda, portón doble batiente motorizado en valla y puerta seccional doble real en pórtico negro de garaje alineada exactamente bajo las ventanas medianas de Audiovisual (3,0×1,15 m) y Mega Vestidor (3,0×0,85 m sobre armarios); en el centro, puerta pivotante maciza sin cristales alineada bajo Baño P+1 (2,5×1,15 m) y Recibidor P+2 (2,5×1,75 m) unidos por bandas horizontales negras; torre escalera con laterales negros finos y gran vidrio oscuro opaco (sin madera).",materials:["SATE Blanco Mate","Bandas Pizarra Negra Antracita","Doble Portón + Seccional Garaje","Escalera Vidrio Oscuro Opaco","Simetría Vertical 3 Plantas"]},{id:"r02",file:"./renders/02_exterior_piscina_atardecer.jpg",title:"Fachada Norte, Piscina Negra LED y Jacuzzi — Hora Azul",floor:"f0",roomId:"ext_pool",camId:"ext_pool",category:"Exterior",lighting:"Hora azul al atardecer + LEDs",desc:"Piscina de 11×4,8 m revestida en piedra volcánica negra mate con agua oscura profunda de efecto espejo, 4 escalones progresivos sumergidos visibles y tira LED roja sumergida recorriendo el perímetro y peldaños (alternable a azul), jacuzzi desbordante anexo, zócalo de +35 cm con 2 peldaños flotantes LED, Porche BBQ con listones 3D de nogal y fachada Norte escalonada.",materials:["Piedra Volcánica Negra Profunda","Tira LED Sumergida Roja / Azul","Zócalo +35 cm LED 2700K","Vidrio Laminado Gris Ahumado","Techo Listones 3D Nogal"]},{id:"r03",file:"./renders/03_porche_bbq_jardin.jpg",title:"Porche BBQ Cubierto y Chill-Out Exterior",floor:"f0",roomId:"ext_porch",camId:"ext_porch",category:"Exterior",lighting:"Luz dorada de tarde",desc:"Porche de 16×4 m integrado bajo el voladizo de Planta +1: techo en listones de madera tecnológica oscura con vigas y focos 2700K, cocina exterior completa en granito negro con barbacoa de obra, mesa comedor exterior para 6–8 personas, zona chill-out y conexión directa al salón mediante ventanal de hoja oculta.",materials:["Listones Nogal Tecnológico","Granito Negro Mate Exterior","Porcelánico Antideslizante Claro","Pilares Pizarra Antracita"]},{id:"r04",file:"./renders/04_recibidor_escalera_4pisos.jpg",title:"Recibidor Principal y Escalera Volada de 4 Plantas",floor:"f0",roomId:"p0_foyer",camId:"p0_stairs",category:"Planta 0",lighting:"Luz natural + LED vertical 2700K",desc:"Escalera escultórica en U (sin acuario para cero mantenimiento): peldaños volados en piedra blanca/cuarzo con tira LED bajo cada huella, barandillas de vidrio laminado gris ahumado y pared continua de 4 alturas en porcelánico pizarra negra atravesada por una línea LED vertical de 4 pisos y galería de arte gran formato.",materials:["Parquet Laminado Gris Claro-Medio XL","Peldaños Volados Cuarzo Blanco","Pared 4 Pisos Pizarra Negra","Vidrio Laminado Gris Ahumado","Línea LED Vertical 4 Alturas"]},{id:"r05",file:"./renders/05_cocina_isla_comedor.jpg",title:"Cocina en L Negro Mate, Isla Nero Marquina y Comedor",floor:"f0",roomId:"p0_living",camId:"p0_kitchen",category:"Planta 0",lighting:"Luz mediterránea + 4000K cocina",desc:"Inicio del eje lineal sagrado de 18×7,6 m: mobiliario sin tiradores negro mate antihuellas, encimera e isla escultórica en cascada de mármol negro Nero Marquina con vetas blancas, inducción orientada hacia la TV, campana negra minimalista, nevera americana integrada, comedor para 8–10 personas y vista directa al salón cine y a la piscina.",materials:["Laca Fenix Negro Mate sin Tiradores","Mármol Nero Marquina Vetas Blancas","Parquet Gris Claro-Medio XL","Campana Minimalista Negra"]},{id:"r06",file:"./renders/06_salon_cine_51.jpg",title:"Gran Salón Cine 5.1 y Chimenea Lineal Panorámica",floor:"f0",roomId:"p0_living",camId:"p0_living",category:"Planta 0",lighting:"Escena Cine 2700K atardecer",desc:'Mega sofá modular en L gris perla/marengo con 2 altavoces traseros 5.1, mesa de centro Nero Marquina y pared protagonista Este 100% sólida en porcelánico pizarra negra con 2 columnas salientes iluminadas, OLED 98", mueble flotante con chimenea lineal panorámica de vapor/bioetanol, 3 altavoces frontales 5.1 y cortinas blackout motorizadas ocultas.',materials:["Porcelánico Pizarra Negra con Relieve","Chimenea Lineal Vapor/Bioetanol","Sofá Modular Gris Perla","Sistema Hi-Fi 5.1 Integrado","Foseado LED 2700K KNX"]},{id:"r07",file:"./renders/07_garaje_superdeportivos.jpg",title:"Garaje de Lujo para 2 Superdeportivos + Wallbox EV",floor:"f0",roomId:"p0_garage",camId:"p0_garage",category:"Planta 0",lighting:"Iluminación lineal técnica 4000K",desc:"Garaje a nivel de calle de 51,7 m² con suelo industrial continuo de resina epoxi gris satinada, paredes gris oscuro, iluminación lineal LED en techo, 2 cargadores EV Wallbox, banco de herramientas modular y accesos interiores directos al Trastero y al Recibidor.",materials:["Resina Epoxi Gris Satinada sin Juntas","Paredes Gris Antracita Mate","2 Cargadores EV Wallbox","Portón Seccional Negro Mate"]},{id:"r08",file:"./renders/08_aseo_ducha_p0.jpg",title:"Aseo de Cortesía con Ducha Walk-in (Planta 0)",floor:"f0",roomId:"p0_bath",camId:"p0_bath",category:"Planta 0",lighting:"Luz limpia neutra 4000K",desc:"Baño completo de cortesía en planta baja: continuidad del suelo en porcelánico efecto madera gris claro-medio, zona húmeda y plato walk-in a ras en mármol blanco Calacatta con vetas negras, grifería empotrada negro mate, mueble suspendido negro y espejo retroiluminado.",materials:["Porcelánico Efecto Parquet Gris","Mármol Blanco Calacatta Vetas Negras","Grifería Empotrada Negro Mate","Mampara Extraclara Sin Perfil"]},{id:"r09",file:"./renders/09_sotano_club_juegos_dj.jpg",title:"Sótano -1 · Club VIP, Billar, Ping-Pong, DJ y Minibar",floor:"f-1",roomId:"bm_games",camId:"bm_games",category:"Sótano -1",lighting:"Escena Fiesta Club VIP RGBW",desc:"99 m² insonorizados de ocio nocturno de lujo: billar americano 9 pies negro, ping-pong negro de diseño, futbolín profesional, 2 pinballs, diana, ajedrez 3D mármol y latón, cabina DJ elevada con bola disco motorizada, barra de bar en L Nero Marquina con taburetes y sofá lounge.",materials:["Parquet Gris Claro-Medio XL","Mármol Nero Marquina en Barra","Pizarra Negra con Hornacinas RGBW","Insonorización Acústica Pro"]},{id:"r10",file:"./renders/10_sotano_gimnasio_patio.jpg",title:"Sótano -1 · Gimnasio Privado con Patio Inglés Acristalado",floor:"f-1",roomId:"bm_gym",camId:"bm_gym",category:"Sótano -1",lighting:"Luz natural patio inglés + LED 4000K",desc:"71 m² con pavimento profesional de caucho técnico negro moteado, paredes gris oscuro, espejo suelo-techo íntegro, patio inglés acristalado lateral que aporta luz natural y ventilación real al entrenar, 2 máquinas cardio, 3 estaciones de fuerza, rack de mancuernas, saco y TV deportiva en pared sólida.",materials:["Caucho Técnico Profesional Negro","Patio Inglés Acristalado Blanco","Espejo Suelo-Techo Enmarcado","Vigas Negras con LED Lineal"]},{id:"r11",file:"./renders/11_estudio_audiovisual_croma.jpg",title:"Planta +1 · Estudio Audiovisual y Ciclorama Croma Curvo",floor:"f1",roomId:"p1_av",camId:"p1_av",category:"Planta +1",lighting:"Estudio cinematográfico + Softboxes",desc:"La sala más grande de Planta +1 (57 m², sin balcón): paredes y techo en gris antracita muy oscuro mate anti-reflejos, ciclorama verde lima profesional curvo de pared a suelo, carriles técnicos en techo, cámara de cine en trípode, softboxes, vitrinas de lentes y zona de edición profesional Mac.",materials:["Pintura Gris Antracita Mate Anti-Reflejos","Ciclorama Curvo Verde Croma","Carriles Iluminación Techo","Parquet Gris Claro-Medio XL"]},{id:"r12",file:"./renders/12_estudio_musica_cabina.jpg",title:"Planta +1 · Estudio de Música + Cabina Acristalada",floor:"f1",roomId:"p1_music",camId:"p1_music",category:"Planta +1",lighting:"Estudio cálido arquitectónico",desc:"60 m² ampliados sin pasillos muertos ni balcón para máxima acústica: paneles profesionales de listones de madera oscura sobre fieltro acústico negro, cabina acristalada insonorizada con batería negra y micrófono condensador, escritorio de producción Mac + teclado 61 teclas, guitarras, amplificador y sofá jam.",materials:["Paneles Acústicos Nogal + Fieltro Negro","Doble Vidrio Acústico Cabina","Difusores Acústicos","Parquet Gris Claro-Medio XL"]},{id:"r13",file:"./renders/13_sala_gaming_teal_orange.jpg",title:"Planta +1 · Sala Gaming «Teal & Orange» (3 Monitores)",floor:"f1",roomId:"p1_gaming",camId:"p1_gaming",category:"Planta +1",lighting:"Escena Directo Teal & Orange",desc:"35 m² con salida al Balcón Norte: paredes gris medio-oscuro mate acogedor, escritorio recto XXL negro mate con 3 monitores curvos, cámara streaming centrada y PC RGB, y toda la pared trasera revestida de estanterías modulares IKEA Kallax en azul turquesa/teal con LEDs RGB en naranja cálido (contraste cinematográfico Teal & Orange estilo El Rubius).",materials:["Paredes Gris Medio-Oscuro Mate","Estanterías Kallax Azul Turquesa (Teal)","Tiras LED RGB Naranja Cálido","Escritorio XXL Negro Mate","Parquet Gris Claro-Medio XL"]},{id:"r14",file:"./renders/14_habitacion_invitados.jpg",title:"Planta +1 · Habitación Invitados Ampliada (Hotel Boutique)",floor:"f1",roomId:"p1_guest",camId:"p1_guest",category:"Planta +1",lighting:"Luz mediterránea natural",desc:"60,5 m² en solitario al Este (separada acústicamente por su baño en suite, salida solo al Balcón Norte): estética neutra de hotel boutique blanco/gris/negro, cama de matrimonio, TV 8K, escritorio completo para setup de invitado/compañero y gran armario empotrado sin tiradores en la pared Sur ampliada.",materials:["Parquet Gris Claro-Medio XL","Armario Empotrado Laca Mate sin Tiradores","Carpintería Negra Perfil Oculto","Textiles Hotel Blanco/Gris"]},{id:"r15",file:"./renders/15_mega_dormitorio_p2.jpg",title:"Planta +2 · Mega Dormitorio Principal (Suite Exclusiva)",floor:"f2",roomId:"p2_master",camId:"p2_master",category:"Planta +2",lighting:"Atardecer cálido 2700K",desc:'55 m² de pura serenidad: cama Super-King 200×200 baja italiana tapizada en gris antracita apoyada contra cabecero arquitectónico panelado pared a pared con LED cálido perimetral, mesitas flotantes con colgantes, pared Norte 100% sólida (0 ventanas) con OLED 85" entre columnas oscuras, rincón de lectura y mega ventanal corredero Este hacia la Mega Terraza.',materials:["Cabecero Panelado Gris/Negro LED 2700K","Cama Super-King Gris Antracita","Parquet Gris Claro-Medio XL",'Pared Norte Sólida OLED 85"',"Blackout Motorizado Oculto"]},{id:"r16",file:"./renders/16_mega_bano_spa_p2.jpg",title:"Planta +2 · Mega Baño Spa En Suite (Ventanita Alta Ducha)",floor:"f2",roomId:"p2_bath",camId:"p2_bath",category:"Planta +2",lighting:"Luz spa natural + retroiluminación",desc:"32 m² estilo spa de hotel 5 estrellas: continuidad en porcelánico gris madera, zona húmeda en mármol blanco Calacatta con vetas negras, gran ducha walk-in lluvia con plato a ras Calacatta y ventanita horizontal alta de privacidad por encima de la cabeza, bañera exenta ovalada Solid Surface blanco mate, doble lavabo suspendido negro mate, grifería empotrada negra y espejo XXL antivaho.",materials:["Mármol Blanco Calacatta Vetas Negras","Bañera Exenta Solid Surface Blanco Mate","Grifería Empotrada Negro Mate","Ventanita Alta Privacidad Ducha","Espejo XXL LED Antivaho"]},{id:"r17",file:"./renders/17_mega_vestidor_u_p2.jpg",title:"Planta +2 · Mega Vestidor en U con Vitrinas Cristal Ahumado",floor:"f2",roomId:"p2_dressing",camId:"p2_dressing",category:"Planta +2",lighting:"Boutique cálida 2700K integrada",desc:"42,6 m² en distribución simétrica en U: armarios suelo-techo con puertas de vidrio ahumado negro, perfiles aluminio negro, tiras LED cálidas en cada balda y barra, isla central de mármol Calacatta con vitrina superior de cristal para relojes/gafas y gran espejo suelo-techo frontal para ver el outfit completo.",materials:["Vitrinas Vidrio Ahumado Negro","Tiras LED 2700K Integradas","Isla Mármol Calacatta + Vitrina","Gran Espejo Suelo-Techo Frontal"]},{id:"r18",file:"./renders/18_mega_terraza_p2.jpg",title:"Planta +2 · Mega Terraza Este Continua (Cubierta + Solárium)",floor:"f2",roomId:"p2_terrace",camId:"p2_terrace",category:"Planta +2",lighting:"Hora dorada atardecer mediterráneo",desc:"85 m² continuos sin barreras intermedias: mitad cubierta con techo de listones madera oscura, sofás chill-out gris claro y mesa chimenea fire-pit; mitad abierta solárium con tumbonas y pérgola de lamas blancas en la transición; barandilla perimetral de vidrio ahumado mirando al jardín, la piscina negra y la costa.",materials:["Techo Listones Madera Oscura","Pérgola Lamas Blancas","Mesa Chimenea Fire-Pit","Vidrio Laminado Gris Ahumado","Porcelánico Claro Exterior"]}],rooms:[{id:"ext_pool",floor:"f0",isExt:!0,name:"Piscina Negra LED + Jacuzzi",short:"Piscina Negra",x:8.5,z:2.6,w:15.2,d:4.8,area:61,color:"#0c2d42",renderId:"r02",camId:"ext_pool",summary:"Piscina de 11×4,8 m en piedra volcánica negra con playa de entrada progresiva y LED azul/rojo sumergido + Jacuzzi desbordante anexo (3,2×2,6 m) + ducha exterior negra."},{id:"ext_porch",floor:"f0",isExt:!0,name:"Porche BBQ Cubierto (+0,35 m)",short:"Porche BBQ",x:7,z:8.2,w:16,d:4,area:64,color:"#3d2c20",renderId:"r03",camId:"ext_porch",summary:"Porche cubierto de 16×4 m con techo de listones de madera oscura, cocina exterior granito negro, mesa 6-8p, chill-out y 2 peldaños flotantes LED hacia el jardín."},{id:"ext_dry",floor:"f0",isExt:!0,name:"Tendedero Cubierto",short:"Tendedero",x:.6,z:12.2,w:1.8,d:5,area:9,color:"#334155",renderId:"r01",camId:"ext_front",summary:"Porche técnico cubierto en madera oscura conectado por puerta directa a la Lavandería."},{id:"ext_front",floor:"f0",isExt:!0,name:"Zona Deportiva Portería (Césped Artificial)",short:"Zona Portería",x:15.5,z:27,w:13.5,d:6.5,area:88,color:"#1d4d2b",renderId:"r01",camId:"ext_front",summary:"Césped artificial premium delantero derecho con portería compacta tipo Decathlon + calzada izquierda y camino peatonal central con balizas LED."},{id:"bm_games",floor:"f-1",name:"Sala Juegos / Club VIP / DJ / Bar",short:"Club Juegos / DJ",x:2.4,z:10.6,w:10.8,d:9.2,area:99,color:"#2b2140",renderId:"r09",camId:"bm_games",summary:"99 m² cerrados e insonorizados: billar 9 pies, ping-pong negro, futbolín, 2 pinballs, diana, ajedrez 3D, cabina DJ + bola disco, barra L Nero Marquina y sofá lounge."},{id:"bm_gym",floor:"f-1",name:"Gimnasio Privado",short:"Gimnasio",x:13.2,z:10,w:10.2,d:7,area:71,color:"#1e293b",renderId:"r10",camId:"bm_gym",summary:"71 m² con caucho técnico negro moteado, espejo suelo-techo, 2 cardio + 3 multiestaciones fuerza + mancuernas + TV en pared sólida + luz natural del patio inglés."},{id:"bm_patio",floor:"f-1",isExt:!0,name:"Patio Inglés Acristalado",short:"Patio Inglés",x:23.4,z:11.2,w:2.4,d:4.6,area:11,color:"#3b526b",renderId:"r10",camId:"bm_gym",summary:"Patio inglés hundido abierto al cielo con muros blancos reflectantes y corredera acristalada para dar luz natural y ventilación real al Gimnasio."},{id:"bm_dist",floor:"f-1",name:"Distribuidor Sótano",short:"Distribuidor -1",x:13.2,z:17,w:5.8,d:2.8,area:16,color:"#272e3a",renderId:"r04",camId:"bm_games",summary:"Conexión limpia desde la escalera en U hacia Sala de Juegos, Gimnasio y Aseo de cortesía."},{id:"bm_stairs",floor:"f-1",name:"Escalera en U (Arranque -1)",short:"Escalera U",x:14.8,z:19.8,w:4.2,d:6.6,area:28,color:"#171c24",renderId:"r04",camId:"p0_stairs",summary:"Peldaños volados blancos LED, cristal gris ahumado y pared continua de pizarra negra con línea LED vertical de 4 pisos."},{id:"bm_wc",floor:"f-1",name:"Aseo Cortesía Sótano",short:"Aseo -1",x:19,z:19.8,w:3.8,d:3.4,area:13,color:"#334155",renderId:"r08",camId:"bm_games",summary:"Aseo de cortesía sin ducha (inodoro suspendido + lavabo mármol Calacatta) para la planta sótano."},{id:"bm_tech",floor:"f-1",name:"Cuarto Depuradora + Aerotermia",short:"Depuradora",x:10,z:3.2,w:8,d:4,area:32,color:"#1f2937",renderId:"r02",camId:"bm_gym",summary:"100% directamente debajo del vaso de la Piscina Negra: bombas silenciosas, filtración salina, aerotermia y baterías solares."},{id:"bm_corr",floor:"f-1",name:"Paso Técnico",short:"Paso Téc.",x:13.6,z:7.2,w:2,d:2.8,area:6,color:"#1f2937",renderId:"r10",camId:"bm_gym",summary:"Acceso técnico discreto desde el Gimnasio al cuarto de depuradora bajo la piscina."},{id:"p0_laundry",floor:"f0",name:"Lavandería",short:"Lavandería",x:2.4,z:12.2,w:4.2,d:3.8,area:16,color:"#2d3748",renderId:"r05",camId:"p0_kitchen",summary:"Lavadora, secadora, pila y almacenaje de limpieza con puerta discreta a la esquina de la cocina y salida directa al tendedero exterior cubierto."},{id:"p0_storage",floor:"f0",name:"Almacenaje / Trastero",short:"Trastero",x:2.4,z:16,w:4.2,d:3.8,area:16,color:"#2d3748",renderId:"r07",camId:"p0_garage",summary:"Cuarto de almacenaje con estanterías suelo-techo y acceso directo desde el Garaje para descargar la compra y equipaje."},{id:"p0_living",floor:"f0",name:"Mega Salón · Comedor · Cocina 5.1",short:"Salón · Comedor · Cocina",x:6.6,z:12.2,w:18,d:7.6,area:137,color:"#252b36",renderId:"r06",camId:"p0_living",summary:'Eje lineal sagrado de 18×7,6 m: Cocina en L negro mate → Isla cascada Nero Marquina → Comedor 8-10p → Sofá L gris → Pared Cine Este pizarra negra + OLED 98" + chimenea lineal + 5.1.'},{id:"p0_garage",floor:"f0",name:"Garaje 2 Superdeportivos",short:"Garaje (2 Coches)",x:2.4,z:19.8,w:7.6,d:6.8,area:52,color:"#1f242d",renderId:"r07",camId:"p0_garage",summary:"A nivel de calle a la izquierda: suelo epoxi gris satinado, 2 plazas amplias, 2 cargadores Wallbox EV, banco de herramientas y puertas directas a Trastero y Recibidor."},{id:"p0_foyer",floor:"f0",name:"Recibidor Principal",short:"Recibidor",x:10,z:19.8,w:4.8,d:6.8,area:33,color:"#2c3442",renderId:"r04",camId:"p0_stairs",summary:"Puerta pivotante negra bajo visera de madera, armario gabanero sin tiradores, banco descalzador y consola con espejo circular LED."},{id:"p0_stairs",floor:"f0",name:"Escalera Protagonista 4 Pisos",short:"Escalera U",x:14.8,z:19.8,w:4.2,d:6.6,area:28,color:"#171c24",renderId:"r04",camId:"p0_stairs",summary:"Peldaños blancos volados LED, barandilla cristal ahumado, pared negra 4 alturas con línea LED vertical continua y galería de arte."},{id:"p0_bath",floor:"f0",name:"Aseo Cortesía + Ducha P0",short:"Aseo + Ducha",x:19,z:19.8,w:4.2,d:4.6,area:19,color:"#334155",renderId:"r08",camId:"p0_bath",summary:"Aseo de cortesía con ducha walk-in en mármol blanco Calacatta, grifería negra mate y suelo continuo porcelánico madera gris."},{id:"p1_balcony",floor:"f1",isExt:!0,name:"Gran Balcón Norte",short:"Gran Balcón Norte",x:6.5,z:8.6,w:19.7,d:2.8,area:55,color:"#2b394a",renderId:"r02",camId:"ext_pool",summary:"Balcón panorámico mirando al jardín y piscina (sin balcón lateral Este), accesible desde Sala Gaming e Invitados, con barandilla vidrio gris ahumado."},{id:"p1_music",floor:"f1",name:"Estudio de Música + Cabina",short:"Estudio Música",x:2.4,z:11.4,w:7.6,d:6,area:60,color:"#382c26",renderId:"r12",camId:"p1_music",extraRect:{x:2.4,z:17.4,w:6,d:2.4},summary:"60 m² ampliados (absorbiendo el antiguo pasillo Oeste): paneles acústicos nogal/fieltro negro, cabina acristalada (batería+micro), mesa Mac + teclado, guitarras, amp y zona jam."},{id:"p1_gaming",floor:"f1",name:"Sala Gaming Teal & Orange",short:"Gaming Teal&Orange",x:10,z:11.4,w:5.8,d:6,area:35,color:"#153d47",renderId:"r13",camId:"p1_gaming",summary:"Paredes gris medio-oscuro, escritorio XXL negro con 3 monitores curvos + cámara streaming + PC RGB, y pared opuesta entera de Kallax azul turquesa (teal) con LEDs naranja cálido."},{id:"p1_gbath",floor:"f1",name:"Baño En Suite Invitados",short:"Baño Invitados",x:15.8,z:11.4,w:3.2,d:6,area:19,color:"#334155",renderId:"r08",camId:"p1_gbath",summary:"Baño privado completo de la Habitación de Invitados (ducha walk-in Calacatta, lavabo negro mate, espejo LED e inodoro suspendido) actuando además de barrera acústica con la Sala Gaming."},{id:"p1_guest",floor:"f1",name:"Habitación Invitados Ampliada",short:"Hab. Invitados",x:19,z:11.4,w:7.2,d:8.4,area:60,color:"#2c3442",renderId:"r14",camId:"p1_guest",summary:"60,5 m² en solitario al Este (absorbiendo antiguo pasillo Este): hotel boutique blanco/gris/negro, cama matrimonio, TV, escritorio completo, gran armario Sur (4 m) y salida a Balcón Norte."},{id:"p1_dist",floor:"f1",name:"Distribuidor Compacto P+1",short:"Distribuidor P+1",x:8.4,z:17.4,w:10.6,d:2.4,area:39,color:"#272e3a",renderId:"r04",camId:"p0_stairs",extraRect:{x:10.8,z:19.8,w:4,d:3.4},summary:"Distribuidor compacto sin pasillos muertos conectando de forma independiente Música, Audiovisual, Gaming, Baño Compartido, Escalera e Invitados."},{id:"p1_av",floor:"f1",name:"Estudio Audiovisual (Croma)",short:"Estudio Audiovisual",x:2.4,z:19.8,w:8.4,d:6.8,area:57,color:"#1d2229",renderId:"r11",camId:"p1_av",summary:"57 m² sin balcón: paredes y techo gris antracita mate anti-reflejos, ciclorama verde croma curvo profesional, carriles techo, cámara cine, softboxes, vitrinas y edición Mac."},{id:"p1_sbath",floor:"f1",name:"Baño Compartido + Ducha",short:"Baño Estudios",x:10.8,z:23.2,w:4,d:3.4,area:14,color:"#334155",renderId:"r08",camId:"p1_sbath",summary:"Baño completo con ducha walk-in Calacatta, mueble lavabo negro mate, espejo LED, toallero e inodoro suspendido al servicio de los 3 estudios de Planta +1."},{id:"p1_stairs",floor:"f1",name:"Escalera en U (Planta +1)",short:"Escalera U",x:14.8,z:19.8,w:4.2,d:6.6,area:28,color:"#171c24",renderId:"r04",camId:"p0_stairs",summary:"Línea arquitectónica LED vertical continua sobre pizarra negra y cuadros de gran formato."},{id:"p2_bath",floor:"f2",name:"Mega Baño Spa En Suite",short:"Mega Baño Spa",x:3.6,z:11.8,w:4.2,d:7.6,area:32,color:"#334155",renderId:"r16",camId:"p2_bath",summary:"32 m²: ducha walk-in Calacatta con ventanita horizontal alta privada, bañera exenta Solid Surface blanca mate, doble lavabo negro mate, grifería empotrada negra y espejo XXL LED."},{id:"p2_master",floor:"f2",name:"Mega Dormitorio Principal",short:"Mega Dormitorio",x:7.8,z:11.8,w:7.2,d:7.6,area:55,color:"#28303e",renderId:"r15",camId:"p2_master",summary:'55 m²: Super-King 200×200 gris antracita con cabecero panelado retroiluminado pared a pared, pared Norte 100% sólida con OLED 85", rincón lectura y mega ventanal Este a Terraza.'},{id:"p2_dressing",floor:"f2",name:"Mega Vestidor en U",short:"Mega Vestidor U",x:3.6,z:19.4,w:7.6,d:5.6,area:43,color:"#2e2926",renderId:"r17",camId:"p2_dressing",summary:"43 m² en U: armarios suelo-techo de vidrio ahumado negro con tiras LED cálidas en cada balda, isla central Calacatta vitrina de relojes y gran espejo suelo-techo frontal."},{id:"p2_foyer",floor:"f2",name:"Recibidor Privado P+2",short:"Recibidor P+2",x:11.2,z:19.4,w:3.6,d:5.6,area:20,color:"#272e3a",renderId:"r04",camId:"p2_master",summary:"Acceso privado desde la escalera en U hacia la Mega Suite con consola y espejo LED."},{id:"p2_stairs",floor:"f2",name:"Escalera en U (Llegada P+2)",short:"Escalera U",x:14.8,z:19.8,w:4.2,d:6.6,area:28,color:"#171c24",renderId:"r04",camId:"p0_stairs",summary:"Remate superior de la escalera blanca volada y de la línea LED vertical de 4 pisos."},{id:"p2_terrace",floor:"f2",isExt:!0,name:"Mega Terraza Este Continua (Cubierta + Solárium)",short:"Mega Terraza (85 m²)",x:15,z:11.8,w:11.2,d:7.6,area:85,color:"#3d2f24",renderId:"r18",camId:"p2_terrace",summary:"85 m² continuos sin cristal en medio: mitad cubierta (techo madera oscura + sofás chill-out + mesa fire-pit) y mitad solárium abierta (pérgola lamas blancas + 3 tumbonas)."}],cameras:[{id:"ext_front",group:"Exterior",label:"🏛️ Fachada Calle Sur",floor:"all",pos:[14.5,6.2,46.5],target:[14.5,4.4,22]},{id:"ext_west",group:"Exterior",label:"🪟 Fachada Izq. (Oeste)",floor:"all",pos:[-11.5,5.8,22],target:[8,4.2,18]},{id:"ext_pool",group:"Exterior",label:"🏊 Piscina Negra y Norte",floor:"all",pos:[14.5,9.6,-5.8],target:[14.5,3.2,11.4]},{id:"ext_porch",group:"Exterior",label:"🔥 Porche BBQ",floor:"all",pos:[8.4,2.15,8.9],target:[16.5,1.35,10.7]},{id:"p0_kitchen",group:"Planta 0",label:"🍳 Cocina e Isla",floor:"f0",pos:[7.1,2.05,15.9],target:[16.5,1.55,16]},{id:"p0_living",group:"Planta 0",label:"📺 Salón Cine 5.1",floor:"f0",pos:[16,2,16],target:[24.2,1.7,16]},{id:"p0_stairs",group:"Planta 0",label:"🪜 Escalera 4 Pisos",floor:"all",pos:[10.6,2.05,20.4],target:[16.8,2.6,25]},{id:"p0_garage",group:"Planta 0",label:"🏎️ Garaje 2 Cochazos",floor:"f0",pos:[6.2,2.05,26.15],target:[6.2,1.15,20.4]},{id:"p0_bath",group:"Planta 0",label:"🚿 Aseo + Ducha P0",floor:"f0",pos:[19.6,2.1,20.2],target:[21.6,1.35,23]},{id:"bm_games",group:"Sótano -1",label:"🎱 Club Juegos / DJ",floor:"f-1",pos:[12,-1.2,18.2],target:[5,-1.7,13.5]},{id:"bm_gym",group:"Sótano -1",label:"🏋️ Gimnasio + Patio",floor:"f-1",pos:[16.6,-1.15,16.4],target:[23.6,-1.5,13]},{id:"p1_av",group:"Planta +1",label:"🎬 Audiovisual Croma",floor:"f1",pos:[8.4,5.55,25.4],target:[4.2,5.05,22.8]},{id:"p1_music",group:"Planta +1",label:"🎸 Estudio Música",floor:"f1",pos:[8.8,5.5,16.8],target:[4.6,5,13.2]},{id:"p1_gaming",group:"Planta +1",label:"🎮 Gaming Teal & Orange",floor:"f1",pos:[12.9,5.45,17.15],target:[12.9,5.05,12.6]},{id:"p1_guest",group:"Planta +1",label:"🛏️ Hab. Invitados",floor:"f1",pos:[24.8,5.6,12.4],target:[21.2,4.9,17.2]},{id:"p1_sbath",group:"Planta +1",label:"🚿 Baño Estudios P+1",floor:"f1",pos:[13.2,5.5,23.7],target:[12.4,4.9,25.9]},{id:"p1_gbath",group:"Planta +1",label:"🚿 Baño Invitados P+1",floor:"f1",pos:[17.4,5.5,16.7],target:[17.4,4.9,12.4]},{id:"p2_master",group:"Planta +2",label:"👑 Mega Dormitorio",floor:"f2",pos:[14.65,8.85,18.95],target:[10.5,8.2,14.8]},{id:"p2_bath",group:"Planta +2",label:"🛁 Mega Baño Spa",floor:"f2",pos:[6.4,8.8,18.7],target:[4.6,8.2,14.8]},{id:"p2_dressing",group:"Planta +2",label:"👔 Mega Vestidor U",floor:"f2",pos:[10.4,8.8,22.2],target:[4.4,8.4,22.2]},{id:"p2_terrace",group:"Planta +2",label:"🌅 Mega Terraza P+2",floor:"all",pos:[25,9.2,18.5],target:[16.5,8.3,14.8]}]};window.VILLA_RENDER_PROMPTS={r01:"STRICT STRAIGHT-ON FRONTAL ARCHITECTURAL ELEVATION PHOTOGRAPH (16:9, 24mm tilt-shift lens, zero diagonal camera twist, crisp sunny Mediterranean morning in Sitges/Castelldefels, 8K ArchDaily cover quality): FRONT SOUTH STREET FACADE of Villa Sitges Voladizo, showing EXACTLY THREE DISTINCT STACKED STORIES ABOVE GROUND (Ground Floor 0 + Floor +1 + Floor +2). STRICT LEFT-TO-RIGHT LAYOUT: [1. FAR LEFT AXIS]: matte anthracite black slate perimeter wall with white concrete coping and manicured green hedge interrupted by a 7.2m double-leaf horizontal louvered graphite swing gate opened inward onto a straight paved driveway leading directly into a deeply recessed 6.1m double matte-graphite 5-panel sectional garage door (brushed silver horizontal seams, 4 top frosted windows, warm lintel LED) framed in a bold anthracite black slate portal; DIRECTLY ALIGNED ABOVE IT on Floor +1 is a balanced medium horizontal opaque dark window (3.0x1.15m) with closed matte-black venetian blind; DIRECTLY ALIGNED ABOVE THAT on Floor +2 is a matching-width upper horizontal window (3.0x0.85m). [2. CENTER-LEFT AXIS]: black pedestrian gate with olive trees and LED bollards leading to a solid monumental matte-black pivot front door recessed in warm dark-walnut cladding (STRICTLY NO glass sidelights beside the front door) under a crisp white cantilevered canopy with 3D walnut ceiling slats; DIRECTLY ALIGNED ABOVE IT on Floor +1 is a matching-height frosted privacy window (2.5x1.15m) linked to the left window by a continuous recessed matte anthracite black slate horizontal band; DIRECTLY ALIGNED ABOVE THAT on Floor +2 is a matching-width vertical window (2.5x1.75m) linked by a matching black slate horizontal band. [3. CENTER-RIGHT STAIRCASE TOWER]: tall 3-story continuous vertical window in deeply dark glossy opaque reflective smoked glass with slim black horizontal mullions (STRICTLY NO wood slats or louvers, zero interior transparency) framed by slim anthracite slate side strips and a crisp projecting white frame. [4. FAR RIGHT WING]: matte anthracite slate ground bath volume behind perimeter hedge, Floor +1 right Guest Suite panoramic window, and Floor +2 right cantilevered Mega Terrace with smoked-glass balustrade and white architectural pergola. Pure matte-white cantilevered floor slabs separating all 3 distinct levels. Clear Mediterranean blue sky.",r02:"STRICT STRAIGHT-ON ORTHOGONAL FRONTAL ELEVATION PHOTOGRAPH FROM DUE NORTH LOOKING STRAIGHT SOUTH (16:9, 24mm tilt-shift lens, STRICTLY PARALLEL TO THE HOUSE FACADE — DO NOT ROTATE OR ANGLE THE HOUSE DIAGONALLY! Magical Mediterranean BLUE HOUR TWILIGHT in Sitges, 8K ArchDaily cover quality): REAR NORTH GARDEN AND BLACK VOLCANIC STONE POOL of Villa Sitges Voladizo. MANDATORY EXACT 3-STORY VERTICAL STACKING (DO NOT MERGE FLOORS INTO 2 STORIES!): [GROUND FLOOR 0 (elevated +35cm plinth)]: 2 wide floating pale-stone steps lit underneath by warm 2700K LEDs rising to a straight rectangular 16x4m covered BBQ porch with 3D walnut ceiling slats and thick anthracite black slate pillars (left outdoor chill-out lounge, center 6-seat dining table, right Nero Marquina BBQ island); behind the porch, a 16.6m continuous straight floor-to-ceiling black sliding glass wall (framed by pleated charcoal curtains drawn to the sides) glows warmly revealing the open-plan living room on the left, dining table center, and black kitchen with island on the right. [FLOOR +1 (full-width middle story clearly separated by a crisp projecting white slab)]: full-width pure white and anthracite black slate elevation featuring a straight cantilevered North Balcony with frameless smoked-glass balustrade running across the full front, dark walnut accent panels and sliding glass doors to the Guest room (left) and Gaming room (center-right). [FLOOR +2 (recessed top 3rd story clearly rising ABOVE Floor +1 separated by a second projecting white slab)]: LEFT HALF (East) is the open 85m² Mega Terrace (far-left open solarium section with sun loungers & white louver pergola, center-left covered lounge with 3D walnut ceiling slats, sofas and glowing fire-pit behind smoked-glass balustrade); RIGHT HALF (West) is the enclosed pure white Master Suite cube (solid matte-white facade behind bedroom TV with ZERO bedroom window, plus a single sleek high horizontal clerestory privacy window above a dark-walnut vertical accent panel on the far right for the Spa shower). [FOREGROUND POOL — STRICTLY PARALLEL AND STRAIGHT]: 11x4.8m straight rectangular swimming pool lined inside with deep matte-black volcanic basalt stone tiles and dark obsidian water (NO white glare!) clearly showing 4 progressive submerged beach-entry steps lit along every submerged step edge and 360° waterline by intense glowing CRIMSON RED underwater LED strips, Nero Marquina coping, stainless ladder, elevated black overflow Jacuzzi with foaming red-lit water and matte-black outdoor shower on far LEFT, and reclined black-and-gray sun loungers with black umbrella on far RIGHT. Deep twilight blue sky.",r03:"STRAIGHT-ON ARCHITECTURAL PERSPECTIVE PHOTOGRAPH OF THE RECTANGULAR 16x4m COVERED BBQ PORCH LOOKING ALONG ITS LENGTH FROM WEST TO EAST (16:9, 24mm tilt-shift lens, golden Mediterranean afternoon light, 8K Architectural Digest quality): STRICT SPATIAL LAYOUT MATCHING FLOORPLAN: [CEILING]: straight horizontal cantilevered white fascia with recessed individual 3D dark walnut composite wood ceiling slats and glowing warm 2700K downlights, supported along the LEFT (North) edge by thick square matte anthracite black slate pillars with warm up/down sconces. [RIGHT WALL (South)]: continuous 16.6m floor-to-ceiling black hidden-frame sliding glass wall slid wide open with flowing pleated charcoal blackout curtains revealing the bright open-plan black kitchen, dining room and living room inside on the right. [FOREGOUND / CENTER / FAR END ALONG THE PORCH]: Foreground right against solid wall sits the matte Nero Marquina black granite outdoor BBQ kitchen with hooded stainless grill (glowing embers), matte-black sink/faucet and under-counter glass beverage fridge; center sits a 3.1m rectangular anthracite outdoor dining table with 6 dark-gray upholstered chairs dressed with placemats, plates and glasses; far East end features a plush pale pearl-gray L-shaped outdoor chill-out sofa with charcoal pillows, low black marble coffee table and potted Mediterranean olive trees. [LEFT EDGE]: 2 wide floating pale-stone steps lit underneath by warm 2700K LEDs step directly down onto the pale stone pool deck beside the straight rectangular dark obsidian volcanic black swimming pool glowing with crimson-red underwater perimeter LEDs.",r04:"STRICT ARCHITECTURAL INTERIOR PERSPECTIVE FROM NORTH-WEST CORNER OF MAIN FOYER LOOKING SOUTH-EAST (16:9, 24mm tilt-shift lens, 8K Architectural Digest cover quality): EXACT FLOORPLAN SPATIAL RELATIONSHIP (DO NOT PLACE STAIRCASE DIRECTLY OPPOSITE THE FRONT DOOR!): Continuous wide-plank XL light-medium gray matte laminate wood flooring, pure matte white walls, recessed ceiling perimeter cove with warm 2700K indirect LEDs and black downlights. [RIGHT / SOUTH WALL]: monumental solid matte-black pivot front entrance door with long brushed stainless pull bar recessed inside dark-walnut portal cladding (STRICTLY NO glass sidelights around the front door), flanked inside by a woven runner rug, upholstered charcoal entryway bench, potted olive tree, and along the foreground right wall a floating Nero Marquina marble console with white ceramic vase beneath a large circular backlit LED mirror and handleless matte-black coat wardrobe. [LEFT / EAST SIDE — DIRECTLY BESIDE THE FOYER, NOT OPPOSITE THE DOOR]: opens directly into the dramatic 4-story open U-shaped staircase (STRICTLY NO AQUARIUM!) with cantilevered floating pure-white quartz treads lit underneath by warm 2700K LED strips, frameless smoked-gray laminated glass balustrades, an uninterrupted towering 4-story matte anthracite black slate porcelain feature wall along the far East wall bisected vertically from basement to roof by a single razor-sharp vertical warm LED light line and flanked by a vertical gallery of framed gold-and-black abstract paintings with picture lights. At the South back end of the stairwell rises the tall vertical deeply dark glossy opaque smoked privacy glass window with thin black horizontal mullions.",r05:"STRICT ONE-POINT STRAIGHT ORTHOGONAL INTERIOR PERSPECTIVE LOOKING DUE EAST ALONG THE 18m x 7.6m SACRED LINEAR AXIS (16:9, 24mm tilt-shift lens — STRICTLY PARALLEL RECTANGULAR ALIGNMENT, DO NOT ANGLE THE KITCHEN OR ISLAND DIAGONALLY! Radiant Mediterranean daylight + 4000K kitchen LEDs + 2700K dining chandelier, 8K Architectural Digest quality): Continuous wide-plank XL light-medium gray matte laminate wood flooring running straight away from camera, crisp white recessed cove ceiling with black downlights. [FOREGROUND LEFT-TO-RIGHT]: on the immediate left/back sits the handleless matte Fenix black L-shaped kitchen with Nero Marquina black white-veined marble backsplash/countertops, glowing under-cabinet LED strips, integrated double wall ovens, matte-black gooseneck faucet, espresso machine, fruit bowl and flush dark-stainless French-door fridge on the right end of the L; directly centered parallel in front of it stands the sculptural 3.4m waterfall Nero Marquina marble central island oriented strictly perpendicular to the axis (flush induction cooktop with subtle red rings facing straight toward the distant TV, minimalist suspended black hood above, 4 sculpted black leather bar stools facing West on the far side, wine bottle and glasses). [MIDGROUND STRAIGHT AHEAD]: rectangular 4m anthracite sintered-stone dining table oriented strictly parallel to the island on crossed black steel legs with 8 upholstered charcoal chairs, set with black placemats, white plates, crystal wine glasses and candles under a suspended linear black-and-brass LED pendant. [FAR BACKGROUND DEAD STRAIGHT AHEAD]: modular pearl-gray L-sofa facing the solid East anthracite slate cinema wall with centered 98-inch OLED TV and glowing linear fireplace. [CONTINUOUS LEFT WALL (North)]: 16.6m straight floor-to-ceiling black hidden-frame sliding glass doors framed by pleated charcoal curtains opening straight onto the walnut-slatted BBQ porch and red-lit black volcanic pool.",r06:"STRICT ONE-POINT SYMMETRICAL INTERIOR PERSPECTIVE LOOKING DUE EAST AT THE CINEMA FEATURE WALL (16:9, 24mm tilt-shift lens, twilight Cinema Scene 2700K cove & fireplace glow, 8K Architectural Digest quality): GRAND LIVING ROOM & 5.1 HOME CINEMA of Villa Sitges Voladizo. Continuous wide-plank XL light-medium gray matte laminate wood flooring, recessed white ceiling perimeter cove with warm LEDs and black downlights. [FOREGROUND CENTER]: deep modular pearl-gray L-shaped designer sofa with segmented plush cushions, draped charcoal knit throw blanket and charcoal/teal pillows resting on a large charcoal woven rug, flanked behind on left and right by two floorstanding matte-black 5.1 surround tower speakers; ahead sit twin overlapping round Nero Marquina marble and smoked-glass coffee tables with architecture books and scented candle, arched over from the left by a sleek chrome arc floor lamp. [FAR CENTER WALL — 100% SOLID EAST WALL, ZERO WINDOWS]: clad floor-to-ceiling in large-format matte anthracite black slate porcelain with two protruding vertical architectural columns washed by warm vertical LED strips framing a perfectly centered recessed 98-inch ultra-thin OLED TV displaying a vivid coastal sunset; directly below sits a floating Nero Marquina console integrating a panoramic glowing linear water-vapor/bioethanol fireplace behind a low clear glass wind-guard, matte-black center-channel speaker, twin front 5.1 Hi-Fi towers, corner subwoofer and potted olive tree. [RIGHT WALL (South)]: crisp matte white wall with recessed illuminated architectural shelving niches holding ceramics/books and a large framed black-gold-white abstract painting. [LEFT WALL (North)]: floor-to-ceiling black sliding glass wall framed by pleated charcoal motorized blackout curtains overlooking the twilight garden and crimson-red lit black pool.",r07:"STRAIGHT-ON INTERIOR SHOWROOM PERSPECTIVE FROM SOUTH ENTRY LOOKING NORTH INTO THE 52m² 2-SUPERCAR GARAGE (16:9, 24mm tilt-shift lens, crisp 4000K recessed linear ceiling LED channels + natural daylight from high left clerestory strip, 8K luxury automotive architectural photography): Seamless glossy satin medium-gray industrial epoxy resin floor with crisp white parking lines, matte dark charcoal walls with anthracite slate pilasters. Parked strictly parallel side-by-side facing the camera: on the LEFT bay a low-slung metallic crimson-red Italian supercar, on the RIGHT bay a pearl matte-white German supercar (detailed multi-spoke alloy wheels, red brake calipers, carbon splitters, rear wing, glowing LED DRL headlights). [FAR NORTH WALL STRAIGHT AHEAD]: two sleek white-and-black EV Wallbox fast chargers centered behind each bay with coiled black charging cables and glowing cyan status bars, plus a flush matte-black door to the Storage room between them. [LEFT WEST WALL]: long high horizontal dark-tinted clerestory daylight window above a crimson-red and matte-black modular rolling mechanic tool chest with walnut workbench top and backlit tool pegboard. [RIGHT EAST WALL]: flush matte-black interior door leading directly to the Main Foyer.",r08:"STRICT INTERIOR ARCHITECTURAL PERSPECTIVE FROM NORTH-WEST DOORWAY LOOKING SOUTH-EAST INTO THE 19m² GROUND-FLOOR COURTESY BATHROOM (16:9, 24mm tilt-shift lens, crisp 4000K downlights + warm mirror & niche glow, 8K 5-star hotel spa photography): Continuous waterproof light-medium gray wide-plank wood-effect porcelain flooring, pure matte white walls with recessed ceiling LED cove. [LEFT / NORTH WALL]: floating 1.65m matte-black grooved drawer vanity topped with Calacatta white marble, sculpted matte-white oval ceramic vessel basin, wall-mounted matte-black spout/mixer, amber soap dispenser and folded white towel beneath a wide backlit LED mirror. [FAR CENTER-LEFT / SOUTH-EAST CORNER]: flush white Calacatta marble walk-in rain shower tray with brushed steel linear drain, floor-to-ceiling Calacatta black-veined marble walls, frameless clear glass partition with black top stabilizer bar, ceiling square matte-black rainfall showerhead, thermostatic mixer + handheld wand and warmly backlit recessed Nero Marquina shampoo niche stocked with amber spa bottles. [RIGHT / WEST WALL]: heated matte-black vertical ladder towel rail draped with plush folded white and gray towels beside a sculpted white rimless wall-hung toilet with matte-black dual-flush plate and toilet paper holder. [FAR SOUTH WALL]: sleek high horizontal frosted privacy window with matte-black venetian blind.",r09:"WIDE INTERIOR ARCHITECTURAL PERSPECTIVE FROM SOUTH-EAST ENTRY LOOKING NORTH-WEST ACROSS THE 99m² BASEMENT (-1) VIP GAMES, DJ & MINIBAR CLUB (16:9, 24mm tilt-shift lens, dramatic VIP club lighting with RGBW purple/amber ceiling LED coves and 3-shade billiard pendant, 8K editorial photography): Continuous wide-plank XL light-medium gray matte laminate flooring, white walls contrasted by a full textured matte anthracite black slate feature wall along the FAR WEST wall behind the DJ/Bar zone. [FOREGROUND RIGHT-TO-LEFT]: matte-black tournament ping-pong table with white court lines and net on center-right; designer matte-black 9-foot American pool table with emerald felt, 6 pockets, racked billiard balls, wall cue rack and 3-shade matte-black linear pendant on center-left; modern black-and-chrome foosball table, two glowing sloped arcade pinball machines, wall dartboard in dark-wood cabinet and sculptural marble-and-brass 3D chess table flanked by two black leather club armchairs neatly spaced in midground. [FAR WEST WALL]: elevated matte-black DJ booth with purple LED front strip, dual turntables, illuminated mixer, PA speakers and gleaming silver disco ball hanging from ceiling; adjacent L-shaped Nero Marquina marble minibar with chrome draft tap, cocktail shaker, ice bucket, glowing under-bar glass beverage fridge, 4 black leather bar stools, 3 backlit floating shelves full of colorful glass liquor bottles and glowing pink-purple neon VIP LOUNGE sign. [FOREGROUND LEFT]: plush charcoal lounge sofa and black marble coffee table.",r10:"WIDE INTERIOR ARCHITECTURAL PERSPECTIVE FROM SOUTH-WEST LOOKING NORTH-EAST ACROSS THE 71m² BASEMENT (-1) PRIVATE GYM & SUNKEN PATIO INGLÉS (16:9, 24mm tilt-shift lens, bright natural Mediterranean daylight flooding from right sunken glass courtyard + 3 black acoustic ceiling beams with glowing 4000K linear LED tubes, 8K luxury wellness photography): Professional matte-black speckled rubber athletic flooring, matte dark charcoal walls. [FAR RIGHT / EAST WALL]: floor-to-ceiling black hidden-frame glass sliding doors opening onto a bright white sunken patio inglés courtyard with pale porcelain tiles, potted Mediterranean olive tree and clear blue sky above. [LEFT / NORTH WALL]: uninterrupted floor-to-ceiling frameless gym mirror wall framed in black steel with perimeter backlight (stopping cleanly before the discreet technical door on far left). [EQUIPMENT SPACED CLEANLY]: facing the sunlit patio sit a sleek matte-black touchscreen treadmill and spin bike; center holds an Olympic bench press loaded with chrome barbell and red/black weight plates, 2-tier dumbbell rack with graduated chrome weights, rolled teal yoga mat and matte-black kettlebells; left holds a dual-pulley black steel cable crossover tower with pull-up bar and hanging black leather heavy punching bag on steel chain; foreground right features a chilled water cooler with blue jug and rolled white towel basket.",r11:"WIDE INTERIOR ARCHITECTURAL PERSPECTIVE FROM SOUTH-EAST CORNER LOOKING NORTH-WEST ACROSS THE 57m² AUDIOVISUAL & FILM PRODUCTION STUDIO (16:9, 24mm tilt-shift lens, dramatic controlled cinema studio lighting, 8K editorial photography): Deep matte dark charcoal-anthracite walls AND matching matte dark anthracite ceiling (zero unwanted light bounce), continuous light-medium gray wide-plank laminate flooring. [FAR LEFT / WEST WALL]: seamless curved lime-green chroma-key cyclorama sweeping smoothly from wall to floor beneath a matte-black overhead ceiling lighting truss rigged with 4 LED Fresnel spotlights with barn doors. [CENTER STUDIO FLOOR]: professional RED/ARRI matte-black cinema camera mounted on a splayed double-tube carbon-fiber hydraulic fluid tripod with side OLED monitor, cinema prime lens, tapered matte box and top French flag aimed squarely at the green cyclorama; flanked by two angled pyramidal black-fabric studio LED softboxes with glowing white diffusers on chrome C-stands, overhead boom-pole microphone on tall stand and folding black canvas director chair. [RIGHT / NORTH WALL]: warmly backlit black-framed glass gear showcase cabinet holding cinema lenses and a quadcopter drone beside stacked black Pelican hard flight cases. [FAR RIGHT / EAST WALL]: matte-black Mac Studio editing desk with aluminum Mac Studio cube, dual calibrated displays running DaVinci Resolve color grading/timeline, yellow-cone reference speakers, clapperboard and ergonomic chair. [FOREGROUND LEFT / SOUTH WALL]: medium horizontal dark-smoked window (3.0x1.15m) completely sealed by a closed matte-black blackout venetian blind above a dark-gray review sofa.",r12:"WIDE INTERIOR ARCHITECTURAL PERSPECTIVE FROM SOUTH-EAST LOOKING NORTH-WEST ACROSS THE 60m² PRIVATE MUSIC STUDIO & GLAZED BOOTH (16:9, 24mm tilt-shift lens, warm 2700K architectural studio lighting + soft West daylight, 8K Abbey-Road studio photography): Continuous wide-plank light-medium gray matte laminate wood flooring, crisp white walls clad along the North wall in dark walnut vertical wood acoustic slat panels over black felt, recessed ceiling LED cove. [FAR LEFT / NORTH-WEST CORNER]: soundproof black-framed double-glass acoustic recording booth housing a 5-piece matte-black acoustic drum kit with gleaming gold brass hi-hat, crash and ride cymbals on chrome stands, drummer throne and chrome/gold condenser microphone on boom stand with pop filter. [CENTER-RIGHT / NORTH WALL]: walnut-and-black producer desk with ultrawide DAW screen displaying colorful audio tracks, full 61-key MIDI keyboard with black/white keys, twin studio monitors with yellow Kevlar cones and ergonomic chair. [RIGHT / EAST WALL]: two sculpted pearl-white and crimson-red electric guitars mounted on wall hangers above a boutique black-and-gold tube guitar amplifier, beside a dark walnut vinyl turntable console with spinning LP and wooden crate of colorful vinyl sleeves. [FOREGROUND LEFT / SOUTH-WEST JAM LOUNGE]: triple-glazed panoramic acoustic West window with motorized black venetian blinds & acoustic curtains illuminating a charcoal jam sofa over a rug, black marble coffee table and 3 framed gold/platinum vinyl records on the South wall.",r13:"SYMMETRICAL WIDE INTERIOR PERSPECTIVE FROM SOUTH ENTRY LOOKING DUE NORTH ACROSS THE 35m² GAMING & STREAMING ROOM «TEAL & ORANGE» (16:9, 24mm tilt-shift lens, iconic cinematic El Rubius Teal & Orange lighting, 8K editorial photography): Cozy medium-dark matte charcoal-gray walls, continuous wide-plank light-medium gray matte laminate wood flooring, dark area rug, glowing warm orange recessed ceiling LED cove. [LEFT / WEST WALL]: XXL 3.4m matte-black straight desk glowing along its rear edge with warm orange LED strip, holding 3 ergonomically angled curved ultrawide gaming monitors displaying vibrant Teal & Orange sci-fi art, centered DSLR streaming camera, twin Elgato Key Lights, broadcast boom mic, backlit mechanical keyboard on XXL mat, tempered-glass RGB PC tower with visible orange/teal fans, glowing hexagonal Nanoleaf RGB tiles on wall above monitors, sculpted black-and-teal pro gaming chair, and matte-black glass-front glowing mini-fridge at left end. [ENTIRE RIGHT / EAST WALL — FLOOR TO CEILING]: modular 4x5 open-cubby IKEA Kallax shelving painted MATTE TURQUOISE / TEAL densely curated with white/black next-gen consoles, game boxes, collectibles, figurines, art books and miniature plants, dramatically backlit from behind by intense glowing WARM ORANGE / AMBER RGB LED strips creating unmistakable Teal & Orange contrast. [FAR STRAIGHT-AHEAD / NORTH WALL]: floor-to-ceiling black-frame sliding glass door opening to the North balcony framed by concealed motorized charcoal blackout curtains.",r14:"WIDE INTERIOR PERSPECTIVE FROM NORTH-EAST BALCONY CORNER LOOKING SOUTH-WEST ACROSS THE 60m² EXPANDED GUEST SUITE (16:9, 24mm tilt-shift lens, bright Mediterranean daylight + warm bedside accents, 8K boutique 5-star hotel photography): Monochromatic pure white, charcoal gray and black architecture on light-medium gray wide-plank laminate wood flooring with recessed warm ceiling LED cove and black downlights. [RIGHT / WEST WALL]: plush double bed upholstered in charcoal with vertically stitched headboard, crisp white hotel linens, folded dark-gray throw and 4 propped pillows, flanked by floating matte-black nightstands with warm lamps over a large pale woven rug and framed monochromatic wall art. [LEFT / EAST WALL]: wall-mounted 8K OLED TV continuing seamlessly into an expansive 3.8m flush handleless matte-white built-in wardrobe along the South-East wall. [FAR STRAIGHT-AHEAD / SOUTH WALL]: wide framed panoramic window equipped with motorized matte-black venetian blinds and pleated blackout curtains illuminating a full-size modern study/gaming desk with dual-monitor setup, desk lamp and ergonomic chair facing the street. Right foreground/behind opens to the North balcony via black hidden-frame glass sliders.",r15:"WIDE INTERIOR PERSPECTIVE FROM SOUTH-EAST TERRACE CORNER LOOKING NORTH-WEST ACROSS THE 55m² MASTER SUITE BEDROOM (16:9, 24mm tilt-shift lens, warm golden sunset + 2700K indirect cove & headboard backlight, 8K Architectural Digest cover quality): Continuous light-medium gray wide-plank XL matte laminate wood flooring, recessed ceiling LED cove with black downlights. [LEFT / SOUTH SOLID WALL — CLEANLY FLANKED BY UNOBSTRUCTED DOORS]: low-profile Italian Super-King (200x200cm) platform bed upholstered in charcoal-graphite fabric with crisp white hotel duvet, folded dark throw, plush bench at foot of bed and 4 puffy propped pillows set against a dramatic 4m fluted vertical-ribbed dark-gray architectural headboard panel glowing with warm 2700K perimeter backlight; floating matte-black nightstands beneath slender frosted-glass globe pendant lamps hanging on thin black ceiling cords, over a huge pale textured rug. [FAR RIGHT / NORTH WALL — 100% SOLID, STRICTLY ZERO WINDOWS!]: pure matte white wall articulated by two protruding matte anthracite black slate columns framing a perfectly centered 85-inch ultra-thin OLED TV above a sleek floating Nero Marquina console with soundbar, white ceramic vase and architecture books. [FOREGROUND RIGHT / EAST WALL]: uninterrupted floor-to-ceiling black hidden-frame sliding glass doors with flowing pleated sheer & charcoal blackout curtains opening onto the Mega Terrace, accented by a sculptural light-gray designer reading armchair, footstool and potted olive tree.",r16:"STRAIGHT INTERIOR PERSPECTIVE FROM SOUTH CENTER LOOKING NORTH ACROSS THE 32m² MASTER SPA BATHROOM EN SUITE (16:9, 24mm tilt-shift lens, soft coastal sunlight + 5-star hotel spa lighting, 8K editorial photography): Continuous waterproof light-medium gray wide-plank wood-effect porcelain flooring, recessed ceiling LED cove with black downlights, wet zone clad floor-to-ceiling in dramatic white Calacatta marble with bold dark-gray/black veins. [FOREGROUND LEFT / WEST WALL]: sculptural smooth oval matte-white Solid Surface freestanding bathtub styled with a walnut bath caddy (book, glowing candle, glass) served by a curved floor-standing matte-black gooseneck tub filler directly beside a tall West spa window shielded by motorized matte-black exterior privacy louvers. [FAR LEFT / NORTH-WEST CORNER]: spacious walk-in rainfall shower with flush Calacatta marble tray, frameless clear glass screen, ceiling square matte-black rainfall showerhead, wall mixer + handheld wand, Calacatta stone shower bench, backlit Nero Marquina shampoo niche with amber bottles, and a sleek high horizontal clerestory privacy window above head height on the North wall. [RIGHT / EAST WALL]: 2.75m floating matte-black double vanity topped with Calacatta marble, two sculpted matte-white oval vessel basins, concealed wall-mounted matte-black spouts, amber soap pumps and a giant backlit anti-fog LED mirror; far right displays a sculpted rimless wall-hung toilet with black flush plate beside a heated black ladder towel rail.",r17:"STRICT ONE-POINT SYMMETRICAL PERSPECTIVE FROM EAST ENTRY LOOKING DUE WEST DOWN THE 43m² U-SHAPED WALK-IN DRESSING ROOM (16:9, 24mm tilt-shift lens, warm 2700K boutique lighting + subtle upper South daylight, 8K fashion atelier photography): Continuous wide-plank light-medium gray matte laminate wood flooring, recessed white ceiling LED cove with black downlights. [BOTH RIGHT (North) AND LEFT (South) WALLS]: symmetrical floor-to-ceiling dark matte cabinetry fitted with smoked black-tinted glass doors in slim black aluminum frames (on the left South wall, tall 2.75m wardrobes flank a continuous built-in chest/hanging wardrobe beneath a balanced upper horizontal frosted privacy window 3.0x0.85m near the ceiling so zero storage is wasted); warm 2700K integrated LED strips illuminate every brass hanging rail and shelf displaying tailored white dress shirts, charcoal blazers, navy coats, beige sweaters and illuminated angled sneaker shelves. [DEAD CENTER FOREGROUND]: sculptural Calacatta white-marble island topped with a clear glass display vitrine revealing black velvet watch trays lined with gold and steel luxury watches, paired with a round charcoal velvet ottoman. [FAR STRAIGHT-AHEAD / WEST END WALL]: dramatic full-height floor-to-ceiling outfit mirror framed by dark illuminated columns and flanked by two narrow frosted vertical architectural light slits.",r18:"WIDE ARCHITECTURAL SUNSET PERSPECTIVE FROM SOUTH-EAST CORNER LOOKING NORTH-WEST ACROSS THE 85m² CONTINUOUS FLOOR +2 EAST MEGA TERRACE (16:9, 24mm tilt-shift lens, STRICTLY ZERO GLASS DIVIDER IN THE MIDDLE! Golden Mediterranean sunset in Sitges, 8K Sotheby's cover quality): Seamless pale-gray large-format outdoor porcelain deck enclosed along the perimeter by frameless smoked-gray laminated glass balustrades overlooking the obsidian black red-lit swimming pool far below and the Mediterranean coastal horizon. [FOREGROUND RIGHT — OPEN-AIR SOLARIUM HALF]: 3 curved ergonomic black-framed sun loungers with reclined light-gray cushions, minimalist black side tables, matte-black architectural stone planters holding sculptural Mediterranean olive trees, transitioning beneath a crisp white architectural louver pergola overhang. [FAR LEFT — COVERED LOUNGE HALF]: under a projecting crisp white cantilevered roof finished underneath with individual 3D dark walnut composite ceiling slats, warm 2700K recessed spotlights and thick matte anthracite black slate pillars sits a plush light-gray modular L-shaped outdoor lounge sofa with charcoal pillows over a textured dark outdoor rug facing a sleek Nero Marquina marble Fire-Pit table with clear glass wind-guard and glowing dancing flames, flanked by glowing black floor lanterns and opening directly into the Master Suite through floor-to-ceiling black sliding glass doors."};window.VILLA_IMG2IMG_PROMPTS=Object.fromEntries(Object.entries(window.VILLA_RENDER_PROMPTS).map(([a,e])=>[a,"EXACT 1:1 GEOMETRY-LOCKED PHOTOREALISTIC ARCHITECTURAL RE-RENDER OF THE ATTACHED 3D MODEL REFERENCE IMAGE. MANDATORY RULE: Preserve 100% of the exact camera angle, straight orthogonal perspective, exact number of floors, wall positions, window/door openings, proportions, and furniture placement from the attached 3D reference image — DO NOT rotate the building, DO NOT change floor count, DO NOT relocate doors/stairs/windows or alter the room layout. Transform ONLY the raw 3D geometry into ultra-photorealistic 8K ArchDaily / Architectural Digest real-world photography with physically accurate global illumination, realistic natural textures, crisp glass/marble/metal reflections, soft shadows, plush fabrics and real Mediterranean atmosphere. Material & styling details: "+e]));const Mi=window.VILLA_REAL_DATA,En=["f-1","f0","f1","f2"],qt={x:23.4,edge:26.75,end:29.05,z:11.2,south:15.8},Kn={x:6.15,width:6.4,top:26.58,toe:28.32,high:.35,low:.03},Tt={start:21.1,turn:24.5,finish:26.28,treads:10,west:14.94,east:18.8,left:16.31,right:17.47},xr=[-3,.35,3.85,7.1],Ia=a=>xr[En.indexOf(a)]??0,Mr=Mi.cameras,Nt=Mi.rooms,nt=Mi.renders,ct=a=>Nt.find(e=>e.id===a),It=a=>Mr.find(e=>e.id===a),pa=(a,e,t)=>Nt.find(n=>n.floor===t&&[n,n.extraRect].some(i=>i&&a>=i.x&&a<i.x+i.w&&e>=i.z&&e<i.z+i.d)),Gl=[],Bn=[],ai=a=>a.id==="ext_pool"?11*4.8+3.2*2.6:a.w*a.d+(a.extraRect?a.extraRect.w*a.extraRect.d:0),Ru=["Fachada sur","Piscina volcánica","Porche y barbacoa","Vestíbulo y escalera","Cocina y comedor","Salón de cine","Garaje","Baño de día","Club privado","Gimnasio","Estudio audiovisual","Estudio de música","Gaming · Teal & Orange","Suite de invitados","Suite principal","Baño spa","Vestidor","Terraza panorámica","Fachada nocturna","Piscina azul","Vista aérea","Aseo del club","Baño de los estudios","Baño de invitados"],Ad=["Dos ejes de ventanas ordenan la fachada sur. La torre de vidrio oscuro protege la escalera de las vistas desde la calle.","La piscina de 11 × 4,8 m tiene cuatro peldaños sumergidos. Una línea roja recorre la piedra volcánica y el borde del jacuzzi elevado.","Bajo el voladizo norte, un techo de listones de nogal une la cocina exterior, la mesa del porche y el estar junto al agua.","A la derecha del acceso, los peldaños de cuarzo blanco suben junto a un muro de pizarra que recorre las cuatro plantas.","Desde la isla de Nero Marquina se ve todo el eje de la planta baja, desde el comedor hasta la pantalla del salón.","La chimenea lineal y la pantalla OLED de 98 pulgadas comparten la pared este. El sofá en L se abre hacia el porche.","Dos plazas a nivel de calle con recarga eléctrica y suelo continuo de resina gris. Hay accesos interiores al vestíbulo y al trastero.","La zona de ducha se distingue por el mármol Calacatta. La ventana alta deja entrar luz y mantiene la privacidad de la estancia.","La cabina de DJ se sitúa frente a las mesas de juego. La barra, el botellero y los pinballs completan el club del sótano.","El patio inglés acristalado lleva luz natural hasta la zona de pesas. El suelo es de caucho negro y el espejo recorre la pared norte.","El ciclorama verde curvo y los focos comparten el estudio con el puesto de edición. Los acabados antracita limitan los reflejos.","Una cabina acristalada separa la batería de la mesa de producción. La zona de escucha y los discos ocupan el otro brazo de la sala.","Tres pantallas curvas, una pared de estanterías turquesa y luz naranja. La corredera comunica el estudio con el balcón norte.","El dormitorio de invitados se abre al balcón. El escritorio aprovecha la luz del sur y el baño privado lo separa del estudio de juegos.","El cabecero iluminado enmarca la cama de dos metros. La pared norte queda libre de ventanas y el dormitorio se abre al este.","La bañera exenta queda junto a las lamas de la fachada oeste. Al norte, una ventana alta ilumina la ducha de lluvia.","Los armarios de vidrio ahumado rodean la isla de Calacatta, con una vitrina para relojes bajo su tapa de cristal.","Del estar cubierto a las tumbonas hay un paso continuo. La chimenea central queda al abrigo del techo de nogal."],Z1=[["ext_front","ext_front","Exterior","Los dos ejes de ventanas, el vidrio opaco y los voladizos iluminados desde la calle."],["ext_pool","ext_pool","Exterior","Cuatro escalones de piedra volcánica. La iluminación sumergida dibuja el perímetro azul eléctrico."],["drone","ext_front","Exterior","Parcela completa con acceso sur, piscina al norte, última planta retranqueada y dos filas de paneles solares."],["bm_wc","bm_wc","Sótano -1","Aseo sin ducha con lavabo suspendido, espejo retroiluminado y sanitario de pared."],["p1_sbath","p1_sbath","Planta +1","Ducha a ras de suelo en Calacatta, ventana esmerilada y lavabo negro."],["p1_gbath","p1_gbath","Planta +1","Baño privado con ducha de lluvia, mampara transparente y tocador iluminado."]];for(const[a,e,t,n,i="all"]of[["sport","Jardín sur",[18,1.64,28],[25.3,1.08,30.5]],["drone","Vista aérea",[31,41,-17],[15,1.8,16]],["ext_east","Fachada este",[41,6.8,20],[19,4.2,19]],["bm_wc","Aseo del club",[19.45,-1.47,22.58],[21.5,-1.85,20.72],"f-1"],["bm_tech","Depuradora",[14.6,-2.74,7.05],[13.2,-3.3,4.1],"f-1"],["p0_laundry","Lavandería",[6.15,1.94,13.3],[3.3,1.5,15],"f0"],["p0_storage","Almacenaje",[5.85,2,19.1],[3.6,1.53,16.9],"f0"],["ext_dry","Tendedero",[1.42,1.62,18.3],[1.5,1.4,13]],["p1_balcony","Balcón norte",[8.9,5.48,10.45],[22,5,9.3]],["bm_dist","Distribuidor del club",[17.6,-1.3,18.5],[13.1,-1.55,18.3],"f-1"],["bm_corr","Paso técnico",[14.6,-1.76,9.78],[14.55,-3.63,7.32],"f-1"],["bm_patio","Patio inglés",[24.1,-1.48,11.9],[24.3,-1.65,14.4],"f-1"],["p1_dist","Distribuidor de estudios",[10.2,5.46,18.55],[17.2,5.2,18.6],"f1"],["p2_foyer","Vestíbulo privado",[12.15,8.8,20.1],[13.1,8.46,24.6],"f2"],...En.map((r,s)=>[["bm_stairs","p0_landing","p1_stairs","p2_stairs"][s],"Escalera "+(s-1),[16.85,xr[s]+1.6,20.27],[17,xr[s]+(s===3?0:2),25.7],r])])Mr.push({id:a,label:e,pos:t,target:n,floor:i,group:"Más espacios"});for(const[a,[e,t,n,i]]of Z1.entries()){const r="r"+(a+19),s=Ru[18+a];nt.push({id:r,title:s,camId:e,roomId:t,category:n,desc:i,file:"./renders/"+r+".png",floor:ct(t).floor,materials:[]}),window.VILLA_RENDER_PROMPTS[r]="Villa Sitges Voladizo, fotografía inmobiliaria 16:9. "+s+". "+i+" Materiales acromáticos y luz mediterránea. Sin personas ni texto.",window.VILLA_IMG2IMG_PROMPTS[r]="Usar la captura como referencia de arquitectura, perspectiva y proporciones. Conservar cada hueco y el mobiliario. "+window.VILLA_RENDER_PROMPTS[r]}Object.assign(It("ext_west"),{pos:[-4.15,5.64,19],target:[5.6,4.65,19],fov:86});Object.assign(It("ext_east"),{pos:[36.83,6.81,19.96],target:[20,4.4,18.5],fov:72});Object.assign(It("p0_garage"),{pos:[6.15,2.39,26.24],target:[6.15,1.11,22.18],fov:67});Object.assign(It("p0_kitchen"),{pos:[7.85,2.07,15.9],target:[15.25,1.63,16.02],fov:62});Object.assign(It("p1_sbath"),{pos:[14.22,5.47,23.58],target:[12.29,5.1,25.69]});Object.assign(It("p1_gbath"),{pos:[18.38,5.46,17.04],target:[16.78,5,13.75]});Object.assign(It("ext_front"),{pos:[12.4,4.36,51.25],target:[12.4,4.36,24],fov:33.8});Object.assign(It("ext_pool"),{pos:[14.5,11.2,-6.7],target:[14.5,2.4,11.4]});for(const[a,e]of nt.entries())a===18&&(e.file="./renders/fachada-noche.png"),a===1&&(e.file="./renders/piscina-roja.png"),a===8&&(e.file="./renders/r09.png"),e.name=Ru[a],e.ref="./refs/"+e.id+".jpg",Ad[a]&&(e.desc=Ad[a]),e.time=["day","blue","blue","sunset","day","blue","day","day","night","day","night","sunset","blue","day","sunset","day","sunset","sunset","night","blue","day","sunset","day","day"][a];for(const a of Nt)It(a.id)&&a.id!=="p0_living"&&(a.camId=a.id),a.renderId=nt.find(e=>e.roomId===a.id)?.id||(a.id==="p0_stairs"?"r04":null),a.short=a.short.replace(/\s*\([\d.,]+ m²\)/,""),a.area=ai(a),a.renderId&&!["p0_living","p0_foyer"].includes(a.id)&&(a.summary=nt.find(e=>e.id===a.renderId).desc),a.name=a.name.replace(/\s*\(\+0,35 m\)/,"");const bl=[["ovens","Cocina · Hornos y vitrina","p0_living",[9.91,1.965,16.678],[7.38,1.82,17.094]],["dinner","Comedor · Mesa para ocho","p0_living",[16.23,1.98,18.589],[14.67,1.28,15.77]],["cold","Cocina · Frente de columnas","p0_living",[10.16,1.98,16.56],[8.49,1.74,19.22]],["round","Recibidor · Espejo y consola","p0_foyer",[12.57,1.96,24.28],[10.23,1.8,24.53]],["cards","Club · Zona de estar","bm_games",[11.58,-1.47,16.18],[8.79,-1.88,18.55]],["gymcourt","Patio · Desde el jardín","bm_patio",[27.16,-1.48,14.61],[24.47,-1.74,13.21]],["guestwc","Invitados · Pared sur del baño","p1_gbath",[17.64,5.43,14.22],[17.31,4.87,17.1]],["art","Escalera · Descansillo","p0_stairs",[15.54,3.54,25.39],[18.83,3.44,25.28]],["doorway","Club · Entrada","bm_dist",[16.84,-1.39,18.86],[12.68,-1.72,18.84]]].map(([a,e,t,n,i])=>({id:a,label:e,roomId:t,pos:n,target:i,fov:66,group:"Detalles"}));Mr.push(...bl);const Ma=[["musicSeat","Estudio musical · Sofá de cuero","p1_music",[7.36,5.23,15.77],[5.49,4.87,18.75],63],["read","Suite · Butaca de lectura","p2_master",[11.449,8.27,15.142],[13.545,7.901,13.946],60],["diningDetail","Comedor · Sillas tapizadas","p0_living",[12.68,1.569,18.909],[14.881,1.098,16.211],69],["cosy","Invitados · Rincón de lectura","p1_guest",[22.143,5.069,14.265],[23.854,4.428,12.245],57],["loungeMaterial","Salón · Tapicería y nogal","p0_living",[22.274,1.83,17.543],[19.17,.975,15.17],75],["fruit","Cocina · Café y frutero","p0_living",[8.73,2.035,17.92],[8.225,1.466,19.12],54],["guestDesk","Invitados · Escritorio","p1_guest",[24.32,5.37,17.04],[22.33,4.87,18.913],70],["bar","Club · Barra y botellero","bm_games",[5.38,-1.333,15.371],[3.885,-1.58,16.963],61],["balconySet","Balcón · Sillones de madera","p1_balcony",[20.75,5.08,8.765],[20.82,4.501,9.808],102],["porch","Porche · Estar de verano","ext_porch",[17.52,1.83,11.98],[19.9,.947,9.953],62],["gymMaterial","Gimnasio · Suelo de caucho","bm_gym",[20.382,-1.426,15.714],[16.19,-2.14,12.543],74],["studioTable","Estudio de vídeo · Mesa y cámara","p1_av",[7.198,5.016,24.031],[6.26,4.457,24.886],59],["console","Gaming · Consola y monitores","p1_gaming",[12.036,5.283,16.243],[10.789,4.887,15.132],68],["terrace","Terraza · Zona de sol","p2_terrace",[21.035,8.263,17.92],[23.19,7.54,14.881],68],["lights","Recibidor · Espejo","p0_foyer",[12.374,1.839,24.18],[10.41,1.676,24.562],61],["laundry","Lavandería · Cestería","p0_laundry",[4.89,2.02,13.872],[4.54,1.488,15.63],65],["workshop","Garaje · Banco de trabajo","p0_garage",[3.417,1.988,22.58],[2.786,1.51,23.34],77],["stone","Fachada · Pizarra y nogal","ext_front",[10.48,2.38,30.095],[12.879,2.49,26.553],72]].map(([a,e,t,n,i,r])=>({id:"piece-"+a,key:a,label:e,roomId:t,pos:n,target:i,fov:r,group:"Mobiliario"}));Mr.push(...Ma);ct("ext_front").camId="sport";ct("ext_front").renderId=null;ct("p0_living").renderId="r06";ct("ext_front").summary="Jardín delantero de césped artificial con una portería junto al muro este.";ct("p0_stairs").summary="Escalera abierta con dos tramos por planta y descansillos de cuarzo blanco.";ct("p0_stairs").camId="p0_landing";ct("p0_stairs").renderId=null;ct("p0_living").summary="De oeste a este, la cocina negra en L y la isla de Nero Marquina dan paso al comedor para ocho. Frente al sofá modular, la pantalla OLED de 98 pulgadas, el sonido 5.1 y la chimenea se integran en la pared de pizarra.";ct("p0_living").name="Salón, comedor y cocina";ct("p2_terrace").name="Terraza este y solárium";ct("p1_guest").summary="Dormitorio con escritorio y balcón norte. El baño privado lo separa de la sala de juegos.";ct("p2_dressing").summary="El vestidor en U deja libre la ventana sur. Las vitrinas de vidrio ahumado rodean la isla de Calacatta con la colección de relojes.";ct("p2_terrace").summary="Desde el dormitorio se sale a una terraza continua. La zona de estar, con techo de nogal y chimenea, comparte espacio con las tumbonas de la pérgola.";Object.assign(ct("bm_wc"),{z:17,d:6.2,summary:"Un solo aseo con acceso desde el distribuidor, tocador continuo, banco, almacenaje y sanitario en el extremo sur."});Object.assign(ct("bm_patio"),{x:qt.x,z:qt.z,w:+(qt.end-qt.x).toFixed(2),d:+(qt.south-qt.z).toFixed(2),summary:"Una corredera une el gimnasio con un porche de madera. Más allá del voladizo, el patio se abre al cielo sobre un jardín de grava y olivo."});for(const a of Nt)a.area=ai(a);Object.assign(It("bm_wc"),{pos:[19.56,-1.47,19.02],target:[21.4,-1.79,22.58],fov:67});Object.assign(It("bm_patio"),{pos:[23.98,-1.48,11.86],target:[27.92,-1.53,13.89],fov:71});Object.assign(It("p1_gbath"),{pos:[18.38,5.48,16.63],target:[16.9,5.12,13.69],fov:70});Object.assign(It("bm_games"),{pos:[12.65,-1.42,18.55],target:[6.5,-1.72,15.2],fov:75});ct("p1_gbath").summary="Ducha de lluvia al norte y tocador en el oeste. El inodoro se centra en el paño sur, a la izquierda según se entra.";ct("bm_dist").summary="Desde el pie de la escalera se entra directamente al club, al gimnasio y al aseo.";ct("bm_tech").summary="Depuradora y aerotermia a −4,35 m bajo el vaso de la piscina. Se accede desde el gimnasio por una escalera de servicio.";Mi.meta.roomAreas=Object.fromEntries(En.map(a=>[a,+Nt.filter(e=>e.floor===a&&!e.isExt).reduce((e,t)=>e+ai(t),0).toFixed(2)]));Mi.meta.terraceArea=+["p1_balcony","p2_terrace"].reduce((a,e)=>a+ai(ct(e)),0).toFixed(2);const Q1={ext_front:[18,28],ext_pool:[9.22,5.25],ext_porch:[13,11.5],ext_dry:[1.65,13.6],bm_tech:[14.5,6.4],bm_corr:[14.55,8.6],bm_wc:[20.36,19.42],bm_patio:[26.05,13.62],p0_living:[17.35,16.3],p1_dist:[16,18.5],p1_music:[6.5,15.2],p1_gbath:[17.55,15.37],p1_balcony:[16,10],p2_dressing:[9.55,22.2],p2_terrace:[21.4,15.7],p2_master:[13,15.8],p0_garage:[6.1,23.2],p0_foyer:[12.3,24.8],bm_gym:[17.5,15.9],bm_games:[12.58,18.16]};for(const a of Nt)a.start=Q1[a.id]||(/stairs/.test(a.id)?[16.92,20.48]:[a.x+a.w/2,a.z+a.d/2]);for(const a of["r01","r19"]){const e="Villa Sitges Voladizo. Fotografía arquitectónica frontal sur, cámara nivelada, 16:9. "+(a==="r01"?"Pleno día.":"Noche azul con iluminación cálida rasante.")+" Pizarra antracita, vuelos blancos, acceso de nogal. Cuatro ventanas al oeste de la torre de escalera de vidrio opaco. Eje A sobre centro del garaje: ventana inferior de 3 × 1,15 m y superior de 3 × 0,85 m. Eje B sobre centro de la puerta: inferior esmerilada de 2,50 × 1,15 m y superior de 2,50 × 1,75 m. Nada de huecos entre ejes. A la derecha de la torre, volumen de invitados y terraza con pérgola. Sin textos ni personas.";window.VILLA_RENDER_PROMPTS[a]=e,window.VILLA_IMG2IMG_PROMPTS[a]="Partir de la fachada diurna de Gemini y cambiar únicamente la luz. Bloquear cámara, perspectiva, píxeles de los bordes de todos los huecos, alturas, valla, puertas y vegetación. "+e}for(const a of["r02","r20"])window.VILLA_IMG2IMG_PROMPTS[a]="Partir de la misma vista de la piscina en hora azul. Conservar geometría, cámara, fondo, mobiliario y vegetación. Cambiar solo el color de los LED del vaso y del jacuzzi y su reflejo a "+(a==="r02"?"rojo.":"azul eléctrico.");const Hl=[6.15,12.4],ha=(a,e,t,n,i,r,s)=>{const o=Hl[e];return{floor:a,column:e,center:o,w:t,h:i,name:r,a:+(o-t/2).toFixed(3),b:+(o+t/2).toFixed(3),y0:n,y1:+(n+i).toFixed(3),glass:s}},Ss=[ha("f0",0,6.1,.35,3.02,"Garaje"),ha("f0",1,1.7,.35,2.68,"Entrada"),ha("f1",0,3,5.2,1.15,"Audiovisual","opaque"),ha("f1",1,2.5,5.2,1.15,"Baño de estudios","frosted"),ha("f2",0,3,8.9,.85,"Vestidor","frosted"),ha("f2",1,2.5,8,1.75,"Vestíbulo","clear")],e_={a:15.7,b:18.2,y0:.35,y1:10.1};function mb(a,e){const{M:t,models:n}=a,i=a.groups[e],r=e==="f1",s=r?3.85:7.1,o=r?6.75:10.1,l=r?26.6:25,c=r?2.4:3.6,h=Ss.filter(x=>x.floor===e);a.wallX(i,c,14.8,s,o,l,.28,t.stuccoWhite,h);const d=l+.19,u=(x,g,p,w)=>a.box(i,x,p,l+.14,g,w,d,t.slateBlack);let f=c;for(const x of h)u(f,x.a,s,o),u(x.a,x.b,s,x.y0),u(x.a,x.b,x.y1,o),f=x.b,a.addWindowFrameX(i,x.a,x.b,x.y0,x.y1,l+.13,.103,t.blackMetal),a.box(i,x.a-.05,x.y0-.025,l+.21,x.b+.05,x.y0,l+.31,t.chrome),n.addMotorizedBlinds(i,x.center,x.y0,l+.221,x.w,x.h,"X");u(f,14.8,s,o);const m=r?27.69:25.85;a.box(i,9.82,s,l+.168,10.33,o,l+.395,t.slateBlack),a.box(i,c-.58,o-.08,l-.22,r?10.32:14.81,o+.35,m,t.stuccoWhite),a.box(i,c-.55,o-.097,m-.14,r?10.29:14.77,o-.072,m-.086,t.ledWarm),r||n.addPleatedCurtains(i,12.77,s,24.75,2.04,2.88,"X")}const rn=a=>Number(a).toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2});function yl(a=!0){const e=u=>36+34*u,t=u=>467-34*u;let n='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1010 550" role="img" aria-label="Alzado sur sin valla, cotas en metros"><rect width="1010" height="550" fill="#faf8f3"/>';const i=(u,f,m,x,g,p="#424640")=>n+='<rect x="'+e(u)+'" y="'+t(f+x)+'" width="'+(m-u)*34+'" height="'+34*x+'" fill="'+g+'" stroke="'+p+'" stroke-width=".95"/>',r=(u,f,m,x,g="#424640",p="")=>n+='<line x1="'+e(u)+'" y1="'+t(f)+'" x2="'+e(m)+'" y2="'+t(x)+'" stroke="'+g+'" stroke-width="1.25" stroke-dasharray="'+p+'"/>',s=(u,f,m,x="#333937",g=13)=>n+='<text x="'+e(u)+'" y="'+t(f)+'" text-anchor="middle" fill="'+x+'" font-family="Helvetica, sans-serif" font-size="'+g+'">'+m+"</text>",o="#fffefa",l="#3c4143",c="#acbfca",h="#202527";i(2.4,.35,10,3.2,l),i(10,.35,14.8,3.2,"#9b795a");for(let u=10.14;u<14.8;u+=.12)r(u,.35,u,3.55,"#735541");i(2.4,3.85,14.8,2.9,l),i(3.6,7.1,14.8,3,l),i(19,.35,23.2,3.2,l),i(20.1,2.2,22.5,.8,"#e1e6e5"),i(19,3.85,26.2,2.9,l),i(20.4,4.9,24.2,1.45,c),i(19.36,7.3,26.25,.99,"#c7d4da"),r(22.3,4.9,22.3,6.35),r(21.3,2.2,21.3,3);for(const[u,f,m,x]of[[1.63,3.4,10.43,.96],[10.43,3.34,14.95,.4],[2.04,6.53,10.45,.96],[10.45,6.75,14.8,.35],[3.12,9.97,14.82,.67],[19.15,3.45,26.7,.77],[19.17,6.62,26.7,.474],[19,10.1,22.6,.38],[22.35,7.1,22.6,3]])i(u,f,m,x,o);i(14.58,.22,19.33,10.76,o),i(15.13,.35,18.78,9.75,l);const d=e_;i(d.a,d.y0,d.b,d.y1-d.y0,"#1c2a35");for(let u of[2.05,3.65,5.3,6.95,8.51])r(d.a,u,d.b,u,"#10151a");for(const[u,f]of Ss.entries()){if(i(f.a,f.y0,f.b,f.h,["#333839",h,h,"#dcdedc","#8fa1af",c][u],h),u>=2&&r(f.center,f.y0,f.center,f.y1,"#34393b"),u===0)for(let m=1;m<5;m++)r(f.a,.35+.49*m,f.b,.35+.49*m,"#858d90");u===1&&r(f.b-.2,.88,f.b-.2,2.56,"#b4aba2")}if(r(.5,0,26.9,0),r(2,.35,26.2,.35),a){for(const[u,f]of Hl.entries())r(f,-.48,f,11.38,"#c78c42","8 4"),s(f,11.72,(u?"B":"A")+"   /   "+rn(f)+" m","#85572e",16);for(const u of[.35,3.85,7.1,10.45])r(.9,u,2.12,u,"#9b795a"),s(.69,u+.19,"+"+rn(u),"#885a31");for(const u of Ss)s(u.center,u.y0+(u.floor==="f0"?1.26:-.43),rn(u.w)+" × "+rn(u.h),"#fff7dd",12);s(16.95,11.72,"Vidrio opaco   /   2,50 m","#85572e",15)}return s(13.45,-1.47,"FACHADA SUR   /   VISTA SIN CERRAMIENTO DE PARCELA    ·    METROS    ·    ESQUEMA DE INTENCIÓN","#645c51",13),n+"</svg>"}const it=Math.PI,Pe=it/2,Xe=-Pe,nn={x:25.2,z:30.5,base:.002,w:4.6,h:2.1,d:1.64,yaw:Xe};function gb(a){const e=[];let t="f-1",n=-3;const i=(o,l,c,h,d,u,f=0,m=n,x="mid")=>e.push([o,t,l,m,c,f,[h,d,u],x]),r=(o,l,c,h,d,u,f,m=0)=>i(o,l,h,d,u,f,m,c,"prop");i("club_pool_table",6.7,12.3,2.78,.895,1.58,0,-3,"hero"),i("club_ping_pong_table",10.61,12.3,2.74,.94,1.56,0,-3,"hero"),i("club_foosball_table",7.1,15,1.52,.965,1.12),i("club_pinball_01",9.85,15,.72,1.82,1.33),i("club_pinball_02",11.05,15,.72,1.83,1.33),i("club_dj_controller",3.98,13.2,1.46,.148,.6,Xe,-1.96);for(const o of[12.065,14.335])i("club_pa_speaker",3.98,o,.41,1.06,.4,Pe),i("club_moving_head_light",3.98,o,.28,.38,.26,Pe,-1.94);i("club_disco_ball",4.5,13.2,.6,.84,.6,0,-.99);for(const o of[3.5,4.35,5.2])i("club_bar_stool",o,15.82,.49,.95,.48,0);i("club_bar_stool",6.22,17.9,.49,.95,.48,Xe),i("club_mini_fridge",3.35,17.63,.66,.82,.59,Pe);for(const o of[1.265,1.695,2.115])r("club_liquor_bottles_pack",2.74,o-3,18,1.97,.34,.166,Pe);r("club_beer_tap",5.4,-1.88,17.6,.18,.44,.17,Xe),r("club_cocktail_shaker",4.66,-1.88,16.75,.1,.245,.1),r("club_chess_set",12.2,-2.23,15,.66,.158,.66);for(const o of[4.71,4.87,5.03,5.19])r("club_billiard_cue",o,-2.425,10.799,.032,1.35,.032);i("club_linear_pendant",6.7,12.3,1.8,.91,.103,0,-1.066),i("club_neon_bar_sign",4.3,19.61,2.1,1.01,.07,it,-1.56),i("club_luxury_sofa_black",9.29,18.86,4.1,.88,1.22,it,-2.963,"hero"),i("club_marble_coffee_table",9.32,17.28,.79,.403,1.55,Pe,-2.963),i("gym_treadmill",21.4,11.73,2.16,1.59,1.04,it),i("gym_spin_bike",21.2,13.75,.57,1.25,1.22,Xe),i("gym_cable_machine",14.22,13.34,2.23,2.3,1.21,Pe),i("gym_squat_rack",16.64,11.53,1.39,2.22,1.38),i("gym_dumbbell_rack",18.88,10.61,2.32,1.11,.58),i("gym_weight_bench",17.51,13.36,1.57,.96,.93,Pe),i("gym_punching_bag",15.2,15.6,.5,2.02,.5,0,-2.17);for(let o=0;o<3;o++)r("gym_kettlebell",19.28+o*.322,-3,14.4,.207+o*.02,.233+o*.023,.16);i("gym_yoga_mat",19.6,15.32,1.82,.032,.72),i("gym_water_dispenser",22.53,16.2,.46,1.4,.51,it),i("gym_led_wall_clock",18.94,10.25,.86,.37,.056,0,-.92),i("patio_potted_tree",27.9,13.85,1.26,2.04,1.26,0,-2.76),i("hall_abstract_sculpture",13.84,17.42,.61,1.34,.4,0);for(const o of[11.4,14,16.6])i("tech_sand_filter_tank",o,5.2,.96,1.64,.96,0,-4.35);for(const o of[12.69,15.29])i("tech_water_pump",o,5.07,.58,.48,.69,0,-4.35);for(let o=0;o<4;o++)i("tech_tesla_powerwall",10.65+o*1.49,3.453,.88,1.36,.26,0,-4.17);i("tech_electrical_panel",16.73,3.554,.65,.78,.46,0,-3.82),i("tech_fire_extinguisher",17.65,6.49,.31,.63,.24,Xe,-4.35);for(const o of[11.55,16.73])i("tech_led_batten_lights",o,5.22,2.33,.048,.3,0,-2.1);i("patio_modular_bench",25.22,15.32,2.1,.9,.63,it,-2.974);for(const[o,l,c,h,d,u,f,m,x,g,p,w]of[["f-1",-3,22.65,19.28,2.38,Xe,21.04,22.91,it,19.154,20.23,Pe],["f0",.35,21.95,19.95,1.65,0,19.15,22.8,Pe,19.045,21.3,Pe],["f1",3.85,14.65,24.7,1.55,Xe,13.7,26.412,it,11.4,23.296,0],["f1",3.85,15.96,15.1,2.05,Pe,17.4,17.11,it,18.895,14.1,Xe],["f2",7.1,7.66,17.64,2.42,Xe,7.652,12.9,Xe,6.2,19.295,it]]){let _=function(M,v,b,A,P,E,S){i(M,c+v*Math.cos(u)+b*Math.sin(u),h-v*Math.sin(u)+b*Math.cos(u),P,E,S,u,l+A,"mid")};t=o,_("spa_bathroom_vanity",0,.285,.36,d-.02,.48,.55);for(const M of o==="f2"?[-.56,.56]:[0])_("bath_vessel_sink",M,.357,.897,.49,.128,.401),_("bath_modern_faucet",M,.127,.897,.067,.265,.22);_("bath_soap_dispenser",d*.405,.3,.897,.084,.173,.089),_("bath_folded_towels",-d*.405,.324,.897,.295,.138,.317),i("bath_wall_hung_toilet",f+.29*Math.sin(x),m+.29*Math.cos(x),.397,.729,.574,x+it,l+.158),i("bath_heated_towel_rail",g+.086*Math.sin(w),p+.086*Math.cos(w),.54,1.17,.155,w,l+.62),i("spa_hanging_towels_rail",g+.2*Math.sin(w),p+.2*Math.cos(w),.34,.64,.082,w,l+1.12)}for(const[o,l,c,h,d]of[["f0",.35,22.95,23.1,Xe],["f1",3.85,11.004,25.45,Pe],["f1",3.85,17.4,11.634,0],["f2",7.1,3.824,13.1,Pe]])t=o,i("spa_rain_shower",c+.365*Math.sin(d),h+.365*Math.cos(d),.37,.26,.73,d,l+2.1);t="f0",n=.36,i("living_sofa_l_berto",19.65,16.08,4.14,.91,2.52,Pe,.39,"hero");for(const[o,l,c]of[[17.72,14,Pe],[17.72,18.1,Pe],[23.97,13.63,Xe],[23.91,18.39,Xe]])i("living_tower_speaker_51",o,l,.3,1.26,.36,c);i("living_modern_fireplace",22.54,13.11,.81,2.77,.82,Xe,.78),i("living_smart_tv_oled",24.47,16,2.63,1.5,.057,Xe,1.41,"hero"),i("living_arc_floor_lamp",18.14,18.96,.79,1.99,.91,-.76),i("living_round_coffee_table",21.98,15.46,.78,.62,.78),i("living_modern_coffee_table",21.78,16.62,1.09,.395,1.09),r("living_tv_remote",22.08,.755,16.82,.065,.016,.224,-.22),i("living_abstract_wall_art",21.31,19.623,1.13,.48,.034,it,1.04),r("living_ceramic_vase_04",23.53,.893,19.43,.17,.35,.17,it),r("living_books_encyclopedia",23.6,.442,19.44,.63,.24,.192,it),i("dining_marble_table",14.85,16,4.01,.785,2.04,Pe,.36,"hero"),i("dining_linear_chandelier",14.85,16,2.68,1.016,.226,Pe,2.523);for(const o of[14.5,15.5,16.5,17.5])for(const l of[-1,1])i("dining_chair_modern",14.85+1.4*l,o,.538,.833,.539,-l*Pe),r("dining_tableware_set",14.85+.68*l,1.147,o,-.445,.151,.715,l<0?it:0);r("dining_candle_holders",14.85,1.151,16.18,.34,.33,.13),i("kitchen_french_door_fridge",9.38,19.13,1.046,2.15,.88,it),i("kitchen_induction_cooktop",11.06,16,1.04,.037,.66,Pe,1.31),i("kitchen_range_hood",11.06,16,1.12,1.09,.77,Xe,2.46),i("kitchen_sink_faucet",7.2,16,.838,.615,.612,Pe,1.112),i("kitchen_espresso_machine",7.93,19.12,.397,.426,.47,it,1.33);for(const o of[14.7,15.55,16.45,17.3])i("kitchen_counter_stool",12.12,o,.48,.965,.48,Xe);r("kitchen_toaster",7.26,1.33,17.406,.36,.19,.207,Pe),r("kitchen_electric_kettle",7.3,1.33,16.946,.18,.265,.182,Pe),r("kitchen_stand_mixer",7.24,1.33,14.42,.253,.376,.39,Pe),r("kitchen_knife_block",7.24,1.33,15.128,.193,.292,.203,Pe),r("kitchen_dutch_oven",11.07,1.347,15.83,.355,.258,.28),r("kitchen_fruit_bowl",8.48,1.33,19.053,.42,.23,.42),r("kitchen_cake_dessert",11.03,1.31,14.97,.3,.096,.3),i("foyer_modern_ceiling_lamp",12.4,23.2,.69,1.07,.69,0,2.474),i("foyer_console_table",10.4,24.6,1.69,.805,.431,Pe),i("foyer_entry_bench",14.2,24.4,1.42,.47,.46,Xe),i("foyer_round_mirror",10.18,24.6,1.23,1.23,.056,Pe,1.355),i("foyer_coat_stand",14.18,25.81,.46,1.76,.46);for(const o of[4.5,7.8])i("garage_ev_wallbox",o,20.017,.3,.46,.184,0,1.295);i("garage_tool_cabinet",2.854,23.2,1.79,.93,.55,Pe),i("garage_pressure_washer",2.94,25.64,.52,.79,.53,Pe),i("garage_alloy_wheel",2.84,24.63,.24,.64,.64),i("garage_road_bike",9.66,21.35,1.77,1.04,.44,Xe,1.86),i("garage_floor_jack",3.01,21.15,1.08,.53,.3,Pe),r("garage_racing_helmet",2.82,1.29,23.81,.275,.305,.36,Pe),r("garage_cordless_drill",2.86,1.29,22.66,.25,.245,.093,Pe),r("garage_ratchet_wrench",2.94,1.29,23.17,.052,.281,.05,Pe),i("garage_tire_pump",2.89,22.014,.24,.57,.17,Pe),r("garage_leather_care_can",2.83,1.29,23.48,.088,.211,.088);for(const o of[3.75,4.48])i("laundry_washing_machine",o,15.51,.64,.862,.621,it);i("laundry_ironing_board",4.31,12.85,1.38,.93,.48),i("laundry_cordless_vacuum",6.17,14.54,.257,1.16,.245,Xe),i("laundry_hamper",2.88,15.32,.447,.64,.46),r("bath_folded_towels",4.15,1.275,15.48,.363,.14,.319),i("storage_steel_shelves",6.17,17.86,2.51,2.33,.53,Xe),i("storage_suitcase",3.53,16.85,.48,.837,.32),i("storage_suitcase",4.12,16.85,.39,.662,.28),t="f1",n=3.86,i("music_electric_guitar_fender",9.81,14.6,.347,1.057,.084,Xe,4.889),i("music_electric_guitar_lespaul",9.81,15.5,.367,1.065,.084,Xe,4.888),i("music_electric_bass_fender",9.81,13.7,.349,1.22,.084,Xe,4.72),i("music_ukulele",9.812,16.4,.224,.646,.08,Xe,5.096),i("music_guitar_amp_marshall",9.48,15.05,.72,.69,.36,Xe),i("music_midi_keyboard",7.9,12.666,1.25,.126,.396,0,4.615);for(const[o,l]of[[7.04,.24],[8.76,-.24]])i("music_studio_monitor_yamaha",o,12.245,.23,.361,.244,l,4.615);r("music_audio_interface_motu",7.025,4.615,12.618,.334,.083,.194),i("music_studio_microphone",3.39,13.99,.39,1.746,.39,.635),i("music_ultrawide_monitor",7.9,12.188,1.17,.68,.283,0,4.615),r("music_studio_headphones",8.799,4.615,12.6,.251,.286,.187),i("music_turntable_technics",9.52,16.18,.49,.143,.39,Xe,4.57);for(const o of[12.13,12.86,13.59])i("music_acoustic_panel",2.635,o,.665,1.47,.08,Pe,4.66);i("music_drum_kit_tama",4.24,12.74,1.78,1.36,1.16,.42),i("music_sheet_stand",4.34,14.018,.515,1.256,.28,it),i("av_ergonomic_chair",7.9,13.395,.7,1.19,.68,it),i("av_cinema_camera_red8k",5.4,23.1,.292,.274,.512,Xe,5.198);for(const o of[21.3,24.9])i("av_studio_softbox",4.7,o,.704,2.21,.73,Xe+(o<23?.88:-.88));i("av_boom_microphone",3.61,23.1,.082,.48,.052,Xe,6.09),i("av_director_chair",6.73,23.24,.65,1.22,.496,Xe),r("av_mac_studio",10.028,4.615,22.8,.207,.1,.207,Xe),r("av_elgato_stream_deck",9.702,4.615,22.16,.208,.087,.164,Xe);for(const o of[22.08,22.238,22.39])r("av_camera_lens",9.96,4.615,o,.112,.166,.112);r("av_dji_mini_3_pro",9.768,4.615,23.486,.3,.1,.3),i("av_ring_light",7.46,21.32,.532,1.86,.497,Xe+.42);for(const o of[7.6,8.37])i("av_pelican_flight_case",o,20.55,.62,.285,.437);r("av_clapperboard",7.6,4.145,20.55,.334,.28,.049),i("av_ergonomic_chair",9.119,22.8,.685,1.175,.68,Pe),i("gaming_chair_pro",11.61,14.4,.769,1.31,.751,Xe);for(const o of[-1,0,1])i("gaming_curved_monitor",10.55+Math.abs(o)*.115,14.4+o*.765,.75,.479,.173,Pe+.305*o,4.618);i("gaming_pc_rgb_tower",10.72,13.068,.26,.552,.514,Pe,4.618),r("gaming_keyboard_rgb",10.93,4.626,14.46,.471,.034,.15,Pe),r("gaming_mouse_wireless",10.94,4.626,14.059,.101,.05,.136,Xe),i("gaming_ps5_console",10.71,15.796,.118,.398,.281,Pe,4.618),r("gaming_ps5_dualsense",10.972,4.618,15.758,.169,.069,.112,Pe),r("gaming_mic_quadcast",10.984,4.618,13.74,.117,.251,.135,Pe),r("gaming_headset",10.95,4.618,15.193,.218,.233,.162,Pe),r("gaming_webcam_insta360",10.525,5.097,14.4,.109,.099,.085,Pe),i("gaming_nanoleaf_panels",10.232,14.4,1.36,.62,.035,Pe,5.425);for(const o of[13.39,15.529])r("gaming_razer_speakers",11.05,4.618,o,.116,.172,.143,Pe);i("gaming_bean_bag_pouf",13.6,15.26,1.15,.621,1.15),[["kallax_books_magazines",.67,.29,.26],["gaming_nintendo_switch",.373,.065,.185],["gaming_xbox_series_x",.15,.314,.15],["gaming_vr_quest2",.4,.19,.247],["kallax_books_magazines",.66,.28,.266],["kallax_helmet_mandalorian",.325,.359,.326],["kallax_funko_deadpool",.185,.294,.168],["kallax_f1_mclaren",.486,.119,.201],["kallax_funko_harrypotter",.188,.31,.16],["kallax_helmet_stormtrooper",.318,.347,.326],["kallax_bearbrick_toy",.15,.332,.119],["kallax_books_magazines",.64,.253,.236],["kallax_playstation_light",.568,.146,.11],["kallax_retro_gameboy",.257,.185,.094],["kallax_dark_astronaut",.15,.38,.145],["kallax_books_magazines",.61,.255,.236],["gaming_vr_quest2",.42,.19,.244],["kallax_bearbrick_toy",.196,.413,.162],["gaming_nintendo_switch",.448,.081,.21],["kallax_books_magazines",.6,.24,.22]].forEach(([o,l,c,h],d)=>r(o,15.294,3.895+Math.floor(d/5)*.59375,12.478+d%5*.911,l,c,h,Xe)),i("guest_double_bed_berto",20.47,14,1.97,1.055,2.23,Pe,3.88,"hero"),i("guest_modern_desk",22.31,18.95,2.416,.755,.78,it),i("guest_pro_display_xdr",22.3,19.023,.758,.566,.246,it,4.615);for(const o of[12.3,15.39])i("bedroom_nightstand",19.5,o,.53,.53,.47,Pe);i("guest_modern_cabinet",25.64,16.58,1.66,.91,.585,Xe);for(let o=0;o<5;o++)r(o%2?"closet_hanging_shirt":"closet_hanging_jacket",25.733,4.889,18.165+o*.18,.458,.99,.14,0);r("closet_neutral_sneakers",25.733,4.37,18.29,.257,.185,.32,Xe),r("closet_folded_clothes",25.733,4.37,18.76,.321,.315,.359,Xe),i("hall_hanging_frame",9.45,17.523,.62,.884,.037,0,5.06),t="f2",n=7.11,i("master_king_bed",11.25,17.955,2.29,1.08,2.21,it,7.124,"hero");for(const o of[9.67,12.83])i("bedroom_nightstand",o,18.86,.576,.55,.44,it),r("bedroom_bedside_lamp",o-.113,7.66,18.905,.233,.405,.165,it);i("bedroom_tv_console",11.25,12.169,2.85,.7,.446),i("bedroom_reading_armchair",13.65,14.187,.836,.815,.864,-.86),r("bedroom_wireless_charger",9.81,7.66,18.77,.16,.098,.067,it),r("master_standing_frame",10.4,7.81,12.131,.177,.239,.062),i("spa_white_bathtub",4.78,17.15,2.14,.886,1.142,Pe),i("dressing_drawer_cabinet",4.08,21.98,1.07,1.78,.44,Pe),i("dressing_modern_ottoman",5.1,22.2,.78,.453,.561);for(const[o,l,c,h]of[[4.3,7.8,19.84,0],[9.3,10.95,19.84,0],[7.7,10.95,24.53,it]]){const d=Math.ceil((l-o)/1.1),u=(l-o)/d;for(let f=0;f<d;f++){const m=o+(f+.5)*u;for(const x of[-1,1])r(x===1?"closet_neutral_sneakers":"closet_chelsea_boots",m+x*u*.235,7.535,c,.248,.175,.312,h);for(let x=0;x<4;x++)r(x%2?"closet_hanging_shirt":"closet_hanging_jacket",m+(x-1.5)*u/4,8.239,c,.458,.99,.14,Pe)}}for(const[o,l]of[5.1,5.46,6.14,6.54,7.168].entries())r(o===4?"closet_modern_backpack":o===0?"closet_luxury_handbag":"closet_folded_clothes",l,7.915,24.53,.312,.362,.368,it);for(const o of[4.857,5.317,5.95,6.4,6.94,7.42])r("closet_neutral_sneakers",o,7.535,24.53,.28,.186,.31,it);r("closet_watch_box",8.23,8.154,22.22,.11,.182,.119),r("foyer_marble_sculpture",11.56,7.9,21.74,.224,.444,.271,Pe),i("stairs_saturno_chandelier",16.92,23.14,.71,2.12,.71,0,7.973,"hero");for(const o of[12.6,14.5,16.4])i("ext_sun_lounger",23.4,o,.812,.654,2.108,Pe,7.1);for(const o of[13.55,15.45])i("living_round_coffee_table",22.904,o,.584,.511,.584,0,7.1);i("ext_outdoor_sofa",18.95,15.55,3.43,.816,3.92,it,7.121,"hero"),i("ext_fire_pit_table",16.55,15.8,1.05,.51,1.55,0,7.1);for(const[o,l]of[[15.5,13],[15.5,18.2],[24.76,16.87]])i("ext_outdoor_lantern",o,l,.245,.532,.179,0,7.1);i("ext_agave_planter",24.66,18.43,.599,.851,.599,0,7.1),t="ext",n=.35,i("ext_bbq_grill",9.42,10.1,1.61,1.27,.766,it),i("kitchen_sink_faucet",10.85,10.1,.66,.49,.5,it,1.046),i("ext_outdoor_dining_table",14.6,10.1,3.13,.775,1.373),i("ext_patio_heater",17.12,10.91,.56,1.28,.558),i("ext_outdoor_sofa",20.05,10.041,3.42,.84,2.99,it,.35,"hero"),n=.05;for(const o of[3.3,5,6.7])i("ext_sun_lounger",4.3,o,.787,.64,2.06,Pe);i("ext_cantilever_parasol",6.6,5,3.09,2.79,3.47),i("ext_agave_planter",25.52,7.132,.616,.91,.616,0,.003),i("ext_outdoor_shower",25.216,4.865,1.16,2.36,1.05,Xe),i("ext_pool_ladder",18.381,7.347,.646,1.528,.564,it,-.896),i("ext_pool_float",14.79,4.7,1.22,.88,1.176,.58,-.157),i("ext_smart_intercom",14.15,34.091,.108,.203,.07,0,1.142),i("ext_security_camera",10.687,26.883,.211,.165,.312,0,3.015),i("ext_football_goal",nn.x,nn.z,nn.w,nn.h,nn.d,nn.yaw,nn.base,"hero"),i("ext_soccer_ball",21.29,30.38,.22,.22,.22,0,.002),i("ext_drying_rack",1.4,15.4,1.642,1.17,.648,Pe,.053),t="roof";for(const o of[14,17.2])for(let l=0;l<7;l++)i("roof_solar_panel_array",5.825+l*1.9,o,1.65,.124,2.005,0,10.542,"hero");for(const o of[5.4,7.65])i("roof_hvac_aircon_unit",o,23.41,1.267,1.183,.613,0,10.45);i("roof_solar_inverter",4.266,23.39,.476,.75,.197,Pe,10.45);for(const o of a.keys){t=o.floor;const[l,c,h]=o.at,d=o.angle;r("arch_light_switch",l,c-.054,h,.114,.108,.021,d),r("arch_wall_socket",l,c-.817,h,.088,.134,.021,d),["p0_foyer","p1_dist","bm_dist","p2_foyer","p0_living"].includes(o.id)&&r("arch_smart_thermostat",l,c+.327,h,.147,.147,.032,d)}for(const[o,l,c]of[["f-1",-.15,[[5.21,14.38],[9,16.57],[15.1,11.8],[19.1,14.4],[14.72,18.39],[20.76,19.82]]],["f-1",-.7,[[14.6,8.62]]],["f0",3.55,[[4.4,13.8],[4.4,18],[8.95,16.7],[19.2,15.4],[6.19,24],[12.35,21.87],[20.88,21.07]]],["f1",6.75,[[6.2,15.7],[12.44,14.93],[17.04,15.56],[23.36,15.19],[10.78,18.62],[13.17,18.62],[16.61,18.62],[12.73,21.7],[8.36,24],[13.26,24.29]]],["f2",10.1,[[5.75,15.47],[10.21,15.15],[6.65,21.07],[12.78,21.51]]]]){t=o;for(const[h,d]of c){r("arch_smoke_detector",h,l-.046,d,.164,.043,.164);for(const u of[-1,1])r("arch_recessed_spotlight",h+u*.784,l-.028,d,.134,.024,.134)}}return e}const Cu="http://www.w3.org/2000/svg";function Dt(a,e={},t=null){const n=document.createElementNS(Cu,a);for(const[i,r]of Object.entries(e))n.setAttribute(i,String(r));return t&&t.appendChild(n),n}function Pu(a,e,t,n,i={}){const r=Dt("text",{x:e,y:t,fill:i.fill||"#e2e8f0","font-size":i.size||11,"font-weight":i.weight||"600","font-family":"Inter, system-ui, sans-serif","text-anchor":i.anchor||"middle","dominant-baseline":"middle","pointer-events":"none"},a);return r.textContent=n,r}function t_(a,e,t,n,i){const r=v=>n+v*t,s=v=>i+v*t,o=(v,b,A,P,E,S="#94a3b8",L=2)=>Dt("rect",{x:r(v),y:s(b),width:A*t,height:P*t,fill:E,stroke:S,"stroke-width":1,rx:L},a),l=(v,b,A,P,E="#94a3b8")=>Dt("circle",{cx:r(v),cy:s(b),r:A*t,fill:P,stroke:E,"stroke-width":1},a),c=(v,b,A,P,E="#cbd5e1",S=1.2,L="")=>{const F={x1:r(v),y1:s(b),x2:r(A),y2:s(P),stroke:E,"stroke-width":S};return L&&(F["stroke-dasharray"]=L),Dt("line",F,a)};(()=>{c(18.95,19.9,18.95,26.3,"#0f172a",4),c(18.88,20.1,18.88,26.1,"#fbbf24",1.5);for(let v=0;v<Tt.treads;v++){const b=Tt.start+v*(Tt.turn-Tt.start)/Tt.treads;c(14.9,b,16.3,b,"#a29987",1),c(17.5,b,18.85,b,"#a29987",1)}o(Tt.left,Tt.start,Tt.right-Tt.left,Tt.turn-Tt.start,"rgba(15,23,42,0.55)","#64748b",1),c(18.2,21.6,17.95,21.96,"#6c7370",1.1),c(18.2,21.6,18.45,21.96,"#6c7370",1.1),c(15.6,21.6,15.6,25.4,"#38bdf8",1.2),c(15.6,25.4,18.2,25.4,"#38bdf8",1.2),c(18.2,25.4,18.2,21.6,"#38bdf8",1.2)})();const d="#fffdf8",u="#726c61",f="#e9e1d6",m="#b1c6c7",x=(v,b)=>{o(v-.256,b-.245,.512,.49,f,u,4),o(v-.2,b-.18,.4,.36,d,u,3)},g=(v,b,A=0)=>{o(v-(A?.3:.54),b-(A?.54:.3),A?.6:1.08,A?1.08:.6,d),l(v,b,.205,d),l(v,b,.032,u)},p=(v,b,A=0)=>{o(v-(A?.316:.213),b-(A?.213:.316),A?.632:.426,A?.426:.632,d,u,5),l(v,b,.138,f,u)},w=(v,b,A,P)=>{o(v,b,A,P,m,u,1),c(v,b,v+A,b+P,d,.85),c(v,b+P,v+A,b,d,.85),l(v+A/2,b+P/2,.117,d,u)},_=(v,b,A,P,E=!0)=>{o(v,b,A,P,u,u,4);for(let S=0;S<3;S++)o(v+.075+(E?S*A/3:0),b+.075+(E?0:S*P/3),(E?A/3:A)-.15,(E?P:P/3)-.15,f,u,3)},M=(v,b,A)=>{l(v,b,A,"#90a480",u),l(v,b,A*.3,"#c7d4be",u);for(let P=0;P<9;P++)c(v,b,v+Math.sin(P*.6981)*A,b+Math.cos(P*.6981)*A,"#e0e6d4",.9)};if(e==="f0"){o(8.5,2.6,11,4.8,"#0b2538","#38bdf8",3);for(let v=0;v<4;v++)c(9.75+v*.9,2.7,9.75+v*.9,7.3,"#1e5b80",1);o(20.5,3.8,3.2,2.6,"#0d314a","#38bdf8",3),[3.3,4.9,6.5].forEach(v=>o(3.2,v,2.1,.85,"#475569","#94a3b8",2)),l(6.4,5,1.2,"rgba(148,163,184,0.18)","#94a3b8"),o(7.8,9.65,3.6,.9,"#1e293b","#94a3b8",1),o(8.6,9.82,.65,.56,m,u,2),o(24.69,4.285,1.05,1.16,f,u,2),o(13.2,9.5,3,1.4,"#64748b","#cbd5e1",2),o(18.2,9.3,3.6,2.2,"#475569","#cbd5e1",2),c(7,8.2,23,8.2,"#fbbf24",1.5,"4,3"),c(7,7.8,23,7.8,"#94a3b8",1),o(nn.x-nn.d/2,nn.z-nn.w/2,nn.d,nn.w,"rgba(248,250,252,0.15)","#f8fafc",1),o(2.5,26.8,7.2,6.8,"rgba(148,163,184,0.12)","#475569",1),o(11.3,26.8,2.4,6.8,"rgba(226,232,240,0.14)","#64748b",1),o(3.3,21,2.2,4.6,"#7f1d1d","#ef4444",5),o(6.8,21,2.2,4.6,"#475569","#f8fafc",5),o(6.8,13.8,.9,5.7,"#111827","#cbd5e1",1),o(6.8,18.6,1.99,1.06,"#111827","#cbd5e1",1),o(8.79,18.65,1.176,1.01,"#334155","#e2e8f0",1),o(10.5,14.3,1.3,3.4,"#0f172a","#e2e8f0",2),o(13.8,14.1,2.2,3.8,"#334155","#cbd5e1",2),_(18.39,14.01,1.18,4.14,!1),o(19.57,14.01,1.34,1.49,f);for(const v of[14.5,15.5,16.5,17.5])for(const b of[13.45,16.25])x(b,v);for(const v of[14.7,15.55,16.45,17.3])l(12.12,v,.244,f);for(const v of[13.55,14.3,15.05,15.8])for(const b of[9.18,11.23])x(v,b);for(const v of[3.3,6.8]){o(v+.17,21.82,1.86,2.52,"#434849",u,6),o(v+.32,22.26,1.56,1.35,m,u,4);for(const b of[21.81,24.3])for(const A of[-.04,2.09])o(v+A,b,.15,.61,u);c(v+.22,24.94,v+1.98,24.94,d,1.4)}for(const v of[3.3,4.9,6.5])o(3.28,v+.08,.51,.69,f);for(const[v,b,A]of[[1.5,1.6,.89],[28,2.2,.92],[10.35,27.8,.72],[14.45,27.8,.72]])M(v,b,A);for(const v of[10.95,13.85])for(let b=27.6;b<33.2;b+=1.8)l(v,b,.125,u);o(20.74,4.04,2.72,2.12,"#27536a",d);for(let v=0;v<15;v++)l(21+.48*(v%5),4.4+.66*Math.floor(v/5),.05,"#b1c6c7");p(19.48,22.8,!0),g(21.95,20.23),o(21.235,16.075,1.09,1.09,u),l(21.98,15.46,.39,m);for(const v of[14.5,15.5,16.5,17.5])for(const b of[14.22,15.54])l(b,v,.183,d);for(const v of[10.81,11.38])for(const b of[15.76,16.24])l(v,b,.178,u);for(let v=0;v<12;v++)c(11.45,27.94+v*.48,13.37,27.94+v*.48,d);_(18.24,9.43,3.54,.9),_(20.8,10.33,.98,1.14,!1),l(19.51,10.98,.43,d),M(22.33,9.36,.41),c(24.45,12.6,24.45,19.4,"#0f172a",4),o(24.1,14.4,.35,3.2,"#1d4ed8","#38bdf8",1),c(7.2,12.2,24,12.2,"#38bdf8",3.5),c(2.4,14.6,2.4,15.7,"#38bdf8",2.6),c(2.4,16.8,2.4,19,"#7dd3fc",2.2),c(2.4,20.8,2.4,25.4,"#7dd3fc",2.5),c(3.1,26.6,9.2,26.6,"#f59e0b",3.2),c(2.5,33.9,9.7,33.9,"#f59e0b",3.4),c(19.8,24.4,22.4,24.4,"#7dd3fc",2.2),o(3.2,14.8,1.8,.8,"#cbd5e1","#64748b",1),o(2.6,16.4,.7,2.8,"#64748b","#94a3b8",1),o(5.7,16.4,.7,2.8,"#64748b","#94a3b8",1),w(21.4,22.05,1.65,2.13);for(const v of[3.64,4.52])l(v,15.2,.296,m);for(let v=16.78;v<19.22;v+=.42)for(const b of[2.6,5.7])c(b,v,b+.69,v,u,.86)}if(e==="f-1"){o(5.4,11.4,2.8,1.6,"#14532d","#4ade80",2),o(9,11.4,2.8,1.6,"#1e3a8a","#60a5fa",2),o(6.2,14.4,1.8,1.1,"#166534","#86efac",2),o(9.4,14.3,.8,1.4,"#831843","#f472b6",1),o(10.5,14.3,.8,1.4,"#4c1d95","#a78bfa",1),o(3.59,12.28,.78,1.84,"#3b0764","#c084fc",2);for(const v of[12.065,14.335])o(3.78,v-.205,.4,.41,u);o(6.1,18.89,.8,.7,u),o(2.85,16.15,3,.86,"#1e293b","#cbd5e1",2),o(4.97,17.01,.86,2.035,"#1e293b","#cbd5e1",2),o(6.99,16.91,4.76,2.52,"#e9e1d6"),_(7.03,18.43,4.53,1.11),o(7.04,17.32,.93,1.35,f,u,3),l(9.21,17.56,.55,u),l(10.21,17.45,.32,u),o(5.5,11.5,2.6,1.4,"#789588");for(const v of[5.53,6.8,8.07])for(const b of[11.53,12.87])l(v,b,.09,u);o(11.79,14.59,.82,.82,d),x(12.2,14.04),x(12.2,16);for(let v=0;v<3;v++)c(11.99+v*.205,14.59,11.99+v*.205,15.41,u,.5),c(11.79,14.8+v*.205,12.61,14.8+v*.205,u,.5);for(const v of[12.75,13.65])l(3.98,v,.22,u);for(const v of[3.5,4.35,5.2])l(v,15.82,.245,f);l(6.22,17.9,.245,f),c(10.4,11.4,10.4,13.04,d,2),c(9,12.2,11.8,12.2,d,.75);for(let v=0;v<6;v++)c(6.42+.27*v,14.24,6.42+.27*v,15.66,u,1.2);for(let v=0;v<8;v++)c(13.7,7.36+.35*v,15.5,7.36+.35*v,u,1.3);p(21.04,22.58),o(22.12,18.09,.54,2.38,u),g(22.36,19.28,!0),o(19.2,20.57,.54,1.44,f),o(19.21,22.08,.56,.93,u),M(22.08,22.32,.36),o(27.5,11.67,1.18,3.66,"#c7d4be"),M(28.02,13.47,.56),o(23.97,14.89,2.26,.68,f),c(qt.edge,qt.z,qt.edge,qt.south,u,1),o(20.6,11,1.6,.9,"#334155","#94a3b8",1),o(20.6,13,1.3,.8,"#334155","#94a3b8",1),o(16.8,11.4,1.8,1.6,"#1e293b","#94a3b8",1),o(15.6,10.2,2.8,.6,"#475569","#cbd5e1",1),o(13.6,12.6,1.4,2.2,"#1e293b","#94a3b8",1),c(23.4,11.2,23.4,15.8,"#38bdf8",3),o(8.5,2.6,11,4.8,"none","#38bdf8",2),a.lastChild.setAttribute("stroke-dasharray","5,4"),Pu(a,r(14),s(2.1),"Proyección del vaso de la piscina",{size:11,fill:"#3c7384"}),[11.4,14,16.6].forEach(v=>{l(v,5.2,.48,u),l(v,5.2,.21,d),c(v,4.81,v,3.5,u,1)});for(let v=0;v<5;v++)o(10.175+v*1.52,3.37,.85,.42,u)}if(e==="f1"){c(6.5,8.6,26.2,8.6,"#38bdf8",2.5),c(2.55,20.1,2.55,26.3,"#4ade80",5),l(5,23.2,.45,"#1e293b","#f59e0b"),l(4.2,21.4,.35,"#fef08a","#f59e0b"),l(4.2,25,.35,"#fef08a","#f59e0b"),o(9,21.6,1.3,3,"#334155","#cbd5e1",2),o(5,25.35,2.6,.95,f),o(2.6,11.6,3.2,2.8,"rgba(56,189,248,0.12)","#38bdf8",2);for(const[v,b,A]of[[4.2,12.85,.32],[4.49,12.64,.21],[4.4,13.35,.24],[3.86,13,.18],[3.54,12.8,.22],[4.68,13.12,.22]])l(v,b,A,f);l(12.6,10,.39,u),x(11.8,10),x(13.4,10),M(7.2,9.4,.51),M(25.4,9.4,.51),o(4.8,17,1.5,.7,u),o(9.14,15.8,.57,1.16,u),o(5.6,24.55,1.4,.55,u),o(6.8,11.8,2.4,1,"#334155","#cbd5e1",2),o(3.6,18.2,3.2,1.2,"#475569","#cbd5e1",2),o(10.3,12.4,1.2,3.6,"#0f172a","#38bdf8",2),o(14.9,12.2,.7,4,"#0d9488","#fb923c",1),o(19.6,12.6,2.4,2.4,"#475569","#e2e8f0",2),o(25.7,12.8,.3,2,"#1d4ed8","#38bdf8",1),o(25.35,15.75,.585,1.66,f,u,1),o(25.38,17.51,.67,2.03,"#64748b","#e2e8f0",1);for(let v=1;v<=3;v++)c(25.4,17.535+.495*v,26,17.535+.495*v,d,.9);o(21.102,18.56,2.416,.78,"#334155","#94a3b8",2),o(19.31,12.88,2.93,2.29,d),o(20.1,12.91,2.13,2.23,f);for(const v of[12.3,15.39])o(19.265,v-.265,.47,.53,d);for(let v=0;v<5;v++)c(14.98,12.97+v*.73,15.55,12.97+v*.73,u,.9);for(const v of[13.05,13.92])o(19.45,v,.45,.78,f,u,3);for(const v of[12.94,14.16,15.38])o(10.48,v-.55,.16,1.1,m);for(const[v,b]of[[11.86,14.2],[8,13.2],[22.08,18.19],[8.65,23.1]])x(v,b);_(3.6,18.2,3.2,1.2),_(5,25.35,2.6,.95),w(10.95,24.45,1.7,2),w(15.95,11.55,2.9,1.8),g(14.35,24.7,!0),g(16.26,15.1,!0),p(17.4,16.82),p(13.7,26.12),c(10.8,11.4,14.8,11.4,"#38bdf8",3),c(20.2,11.4,25,11.4,"#38bdf8",3),c(4.65,26.6,7.65,26.6,"#38bdf8",3),c(11.15,26.6,13.65,26.6,"#7dd3fc",2.8),c(20.4,19.8,24.2,19.8,"#38bdf8",3.2),c(2.4,15,2.4,18.4,"#38bdf8",3)}if(e==="f2"){o(3.8,12,2.4,2.4,"#e2e8f0","#94a3b8",2),c(4.4,11.8,6.4,11.8,"#38bdf8",3.5),c(3.6,16,3.6,18.4,"#38bdf8",3),o(3.9,16,1.4,2.6,"#f8fafc","#94a3b8",8),o(6.7,15.8,.9,2.8,"#1e293b","#cbd5e1",1),o(10.25,16.85,2,2.2,"#334155","#f8fafc",3),c(9.25,19.25,13.25,19.25,"#fbbf24",2),c(7.8,11.8,15,11.8,"#0f172a",3.5),o(10,11.95,2.5,.28,"#1d4ed8","#38bdf8",1),c(15,12.4,15,18.8,"#38bdf8",3.5),o(4.4,19.55,3.4,.7,"#1e293b","#fbbf24",1),o(9.3,19.55,1.65,.7,"#1e293b","#fbbf24",1),o(4.4,24.15,6.55,.7,"#1e293b","#fbbf24",1),c(4.65,25,7.65,25,"#7dd3fc",2.8),c(11.15,25,13.65,25,"#38bdf8",3.2),o(6,21.6,2.6,1.2,"#e2e8f0","#cbd5e1",2),c(3.75,20.6,3.75,23.8,"#7dd3fc",3),c(20.4,11.8,20.4,19.4,"#fbbf24",1.2,"6,4"),o(16.6,13.4,2.8,4.4,"#475569","#e2e8f0",3),o(15.6,14.8,.9,1.6,"#7c2d12","#fb923c",2),[12.8,15.2,17.6].forEach(v=>o(22.4,v,2.2,.9,"#64748b","#cbd5e1",2)),l(13.77,14.04,.46,f),l(13.52,13.3,.25,u),o(10.43,15.92,1.65,.46,u);for(const v of[10.34,11.3])o(v,18.38,.86,.55,d,u,3);o(10.3,16.89,1.9,1.4,f);for(const v of[9.73,12.76])o(v-.31,18.46,.62,.62,d);for(let v=4.4;v<10.8;v+=.6)c(v,24.19,v,24.83,u);_(17.23,13.4,2.17,4.4,!1);for(const v of[12.8,15.2,17.6])o(22.5,v+.1,.44,.7,f);w(3.81,12.01,2.39,2.38),p(7.33,12.9,!0);for(const v of[16.48,17.91])g(7.34,v,!0);Dt("ellipse",{cx:r(4.62),cy:s(17.15),rx:.52*t,ry:1.03*t,fill:d,stroke:u},a),c(15,11.8,26.2,11.8,"#38bdf8",2.5),c(26.2,11.8,26.2,19.4,"#38bdf8",2.5),c(19,19.4,26.2,19.4,"#38bdf8",2.5)}}const Ka=a=>a.toLocaleString("es-ES",{maximumFractionDigits:2}),$t={"f-1":"Sótano",f0:"Planta baja",f1:"Planta +1",f2:"Planta +2",roof:"Cubierta",plot:"Parcela",grid:"Conjunto"};function Wl(a="f0",e=!1,t,n=!1){const i=a==="roof",r=a==="plot",s=r?"f0":a,o=40,l=24,c=800,h=896,d=Dt("svg",{viewBox:"0 0 800 896",xmlns:Cu,"aria-label":$t[a],role:"img"}),u=(_,M,v,b,A="#4e4f48",P=1)=>Dt("line",{x1:_,y1:M,x2:v,y2:b,stroke:A,"stroke-width":P,"pointer-events":"none"},d),f=(_,M,v,b,A,P,E="none",S=1)=>Dt("rect",{x:o+l*M,y:o+l*v,width:b*l,height:A*l,fill:P,stroke:E,"stroke-width":S},_),m=(_,M,v,b=13,A="#393d3b",P="500")=>Pu(d,_,M,v,{size:b,fill:A,weight:P}),x=e?"#1e2d38":"#4c493f",g=e?"#fff":"#faf9f4";if(Dt("rect",{x:0,y:0,width:c,height:h,fill:g},d),f(d,0,0,30,34,e?g:s==="f0"?"#dce4d0":"#f3f1e9",x,1.3),e)for(let _=1;_<34;_++)u(40,40+24*_,760,40+24*_,"#edf1ef"),_<30&&u(40+24*_,40,40+24*_,856,"#edf1ef");m(400,20,$t[a].toUpperCase()+"     /     30,00 m",14,x,"700"),m(400,877,"SUR     ·     CALLE     /     VILLA SITGES VOLADIZO",12),m(22,450,"34,00 m",14).setAttribute("transform","rotate(-90 22 450)"),m(778,62,"N",15,x,"700"),Dt("path",{d:"M778 74 l-8 26 8 -6 8 6Z",fill:x},d);const p=()=>{if(!n){for(let _=0;_<5;_++)Dt("rect",{x:543+_*l,y:819,width:l,height:4,fill:_%2?g:x,stroke:x},d);m(543,812,"0",10),m(663,812,"5 m",10)}};if(i){f(d,3.1,11.2,17.7,8.7,"#ede7d7",x,4),f(d,3.1,19.9,16.3,5.6,"#ede7d7",x,4),f(d,14.6,25.5,4.8,1.5,"#ede7d7",x,4);for(let _=12.1;_<=19;_+=.72)f(d,20.8,_,1.55,.14,x);for(let _ of[13,16.2])for(let M=5;M<=16.5;M+=1.9)f(d,M,_,1.65,2,"#445764",x);return m(297,550,"14 módulos solares",17),m(297,577,"Cota +10,45 m"),p(),d}const w=Nt.filter(_=>_.floor===s);for(const _ of w){if(r&&!_.isExt)continue;const M=Dt("g",{"data-room":_.id,class:"hit "+(t===_.id?"chosen":""),tabindex:"0","aria-label":_.name},d);for(const v of _.id==="ext_pool"?[{x:8.5,z:2.6,w:11,d:4.8},{x:20.5,z:3.8,w:3.2,d:2.6}]:[_,_.extraRect].filter(Boolean)){const b=e?"#fff":_.isExt?_.id==="ext_front"?"#becdab":"#e0dbca":/bath|wc|gym/.test(_.id)?"#d5d9d7":_.id==="p0_garage"?"#cccac7":"#eadfcf";f(M,v.x,v.z,v.w,v.d,b,x,_.isExt?1:2.6)}}if(e){for(const[_,M]of[[14.9,21.2],[17.5,21.2]])for(let v=0;v<=10;v++)u(o+_*l,o+(M+v*.32)*l,o+(_+1.34)*l,o+(M+v*.32)*l,x,.82);s==="f0"&&(f(d,8.5,2.6,11,4.8,"none",x,2),f(d,20.5,3.8,3.2,2.6,"none",x,2))}if(!e||n){const _=Dt("g",{"pointer-events":"none",opacity:.94},d);t_(_,s,l,o,o);for(const M of _.querySelectorAll("rect,circle")){const v=M.getAttribute("fill");!["#0b2538","#0d314a","#7f1d1d","none","#fffdf8","#726c61","#e9e1d6","#b1c6c7","#90a480","#c7d4be","#27536a","#789588","#434849"].includes(v)&&!v?.startsWith("rgba")&&M.setAttribute("fill",["#111827","#0f172a","#1e293b"].includes(v)?"#57554c":"#c3b39d"),M.setAttribute("stroke","#736d63")}}for(const _ of Gl.filter(M=>M.floor===s&&M.t>.13)){const M=_.axis==="x",v=o+l*_.p,b=(A,P,E,S)=>M?u(o+A*l,v,o+P*l,v,E,S):u(v,o+A*l,v,o+P*l,E,S);b(_.a,_.b,x,_.t*l);for(const A of _.ops){b(A.a,A.b,g,_.t*l+2);const P=Bn.find(E=>E.floor===s&&E.axis===_.axis&&E.p===_.p&&E.a===A.a);if(A.glass){b(A.a,A.b,"#427d8c",2.1);const E=P?.n??(A.b-A.a>3.9?3:2);for(let S=0;S<=E;S++){const L=o+l*(A.a+(A.b-A.a)*S/E);M?u(L,v-3,L,v+3,x,1.25):u(v-3,L,v+3,L,x,1.25)}if(P){const S=o+l*A.a,L=o+l*A.b;M?u(S,v+2.7,L,v+2.7,"#6b8790",1):u(v+2.7,S,v+2.7,L,"#6b8790",1)}}else if(P&&!P.sliding){const E=o+(M?A.a:_.p)*l,S=o+(M?_.p:A.a)*l,L=(A.b-A.a)*l;Dt("path",{d:"M0 0 V"+L+" A"+L+" "+L+" 0 0 0 "+L+" 0",stroke:"#927754","stroke-width":1.4,fill:"none",transform:P.hingeEnd?"translate("+E+" "+(S+L)+") scale(1 -1)":"translate("+E+" "+S+") "+(M?_.p===26.6||P.reverse?"scale(1 -1)":"":_.p===8.4||P.reverse?"rotate(90) scale(1 -1)":"rotate(90)")},d)}}}if(s==="f0"){const _=(M,v)=>u(o+M*l,853,o+v*l,853,x,5);_(0,2.5),_(9.7,11.44),_(13.36,30),u(100,853,273,853,"#578491",2);for(const[M,v]of[[2.55,1],[9.65,-1],[11.44,1]]){const b=(M>10?1.92:3.52)*l;Dt("path",{d:"M0 0 V-"+b+" A"+b+" "+b+" 0 0 1 "+b+" 0",stroke:"#927754","stroke-width":1.4,fill:"none",transform:"translate("+(o+M*l)+" 853) scale("+v+" 1)"},d)}u(o+3.1*l,o+26.6*l,o+9.2*l,o+26.6*l,"#72929c",3),e&&m(o+22.1*l,o+5.25*l,"3,2 × 2,6",11)}if(!n&&r){Dt("path",{d:"M2.4 12.2 H24.6 V19.8 H23.2 V24.4 H19 V26.4 H14.8 V26.6 H2.4 Z",transform:"translate(40 40) scale(24)",fill:e?g:"#eae5d8",stroke:x,"stroke-width":.12,"pointer-events":"none"},d),m(352,458,"VILLA SITGES",20,x,"700"),m(352,486,"Huella de planta baja   /   +0,35 m",13),m(352,519,"Acceso desde el sur",12);for(const[M,v,b]of[[1.21,21.7,"2,40"],[27.27,17,"5,40"],[8.34,30.29,"7,40"]]){const A=o+M*l,P=o+v*l;M===8.34?(u(A,679,A,856,x),m(A-18,P,b,12)):(u(M<2?40:630,P,M<2?97:760,P,x),m(A,P-10,b,12))}for(const[M,v]of[[.15,10.5],[.15,12],[.15,26.8],[29,5],[29,8],[29,13],[29,22],[29,26.8]])f(d,M,v,.88,1.2,"#a6b69b")}if(!n&&e&&["f0","f1","f2"].includes(s)&&!r)for(const[_,M]of Hl.entries()){const v=o+M*l;u(v,622,v,720,"#966f43",1.1).setAttribute("stroke-dasharray","4 3"),m(v,733,"AB"[_]+" · "+M.toFixed(2).replace(".",",")+" m",11,"#805d34","700")}if(!n)for(const _ of w){if(r&&!_.isExt)continue;const M=o+(_.id==="ext_pool"?14:_.x+_.w/2)*l,v=o+(_.z+_.d/2)*l+(_.id==="p0_living"?69:_.id==="ext_porch"?-34:_.id.endsWith("stairs")?-56:_.id==="bm_games"?23:_.id==="p2_dressing"?15:_.id==="p1_guest"?22:_.id==="p2_master"?-19:_.id==="ext_front"?-12:0),b=_.w<3.6,A=b?10:12,P={p0_living:"Salón · Comedor · Cocina",p1_music:"Música",p1_gaming:"Gaming",p1_gbath:"Baño privado",p1_sbath:"Baño",p1_av:"Audiovisual",ext_dry:"Tendido",bm_corr:"Paso",bm_patio:"Patio",p2_foyer:"Recibidor",p2_dressing:"Vestidor",p2_bath:"Baño spa",p2_master:"Dormitorio",p2_terrace:"Terraza este",p0_stairs:"Escalera",bm_stairs:"Escalera",p1_stairs:"Escalera",p2_stairs:"Escalera",p0_foyer:"Recibidor",p0_bath:"Baño",bm_tech:"Depuradora",p0_garage:"Garaje",bm_wc:"Aseo",p1_guest:"Invitados",bm_games:"Club privado",ext_front:"Jardín sur"}[_.id]||_.short,E=Math.min(_.w*l-2,Math.max(42,P.length*A*.56+12,e?76:52));Dt("rect",{x:M-E/2,y:v-16,width:E,height:32,rx:2,fill:g,"fill-opacity":.91,"pointer-events":"none"},d),m(M,v-6,P,Math.min(A,(E-5)/P.length*1.72),x,"700"),m(M,v+7,e&&!_.extraRect?Ka(_.id==="ext_pool"?11:_.w)+" × "+Ka(_.d):Ka(_.id==="ext_pool"?61.12:ai(_))+" m²",Math.min(11,E/5.3),x)}if(p(),r&&m(373,e?233:65,"Parcela   1.020 m²",16,x,"700"),e)for(const _ of["x","z"]){const M=[...new Set(w.flatMap(b=>[b[_],+(b[_]+(_==="x"?b.w:b.d)).toFixed(2)]))].sort((b,A)=>b-A);let v=M[0];for(const b of M.slice(1)){if(b-v<1.38)continue;const A=o+v*l,P=o+b*l;_==="x"?(u(A,77,P,77),u(A-3,80,A+3,74),u(P-3,80,P+3,74),m((A+P)/2,66,Ka(b-v),11)):(u(741,A,741,P),u(738,A-3,744,A+3),u(738,P-3,744,P+3),m(724,(A+P)/2,Ka(b-v),10)),v=b}}return d}const Xl={P:["Pizarra antracita","Mate y de grano fino. Alinear las juntas con huecos y franjas de luz.","concrete_wall_004","#424244"],B:["Blanco mineral","Estuco blanco roto de textura fina en voladizos y paredes de fondo.","rough_plaster_03","#f4f0e5"],N:["Nogal oscuro","Veta larga continua y acabado al aceite. Lamas separadas por juntas de sombra.","dark_wood","#935d3f"],R:["Madera gris","Lama ancha de tono ceniza, sin brillo. Buscar continuidad entre habitaciones.","brown_planks_03","#ada599"],M:["Nero Marquina","Fondo negro y veta blanca fina en la isla y la barra. Casar la veta en cantos.",null,"#1b1b1e"],C:["Calacatta","Base cálida y vetas grises. Seleccionar el despiece de paños contiguos.","marble_01","#ece9df"],V:["Vidrio ahumado","Tinte gris neutro en vitrinas y barandillas. El paño de la escalera hacia la calle es opaco.",null,"#526169"],A:["Metal negro","Carpintería antracita y herrajes de brillo bajo. Vigilar reflejos en estudios y pantallas.",null,"#272927"],L:["Piedra volcánica","Textura oscura en el vaso y la coronación. Probar mojada con luz blanca y de color.","rock_wall_10","#414345"],T:["Textil natural","Lino crudo, gris cálido y tejidos con trama visible. Elegir fundas desenfundables.",null,"#c7b9a2"],G:["Caucho técnico","Negro denso y juntas discretas en la zona de pesas. Probar el ruido de impacto.",null,"#333536"],E:["Resina gris","Suelo continuo satinado en el garaje. Ensayar una muestra bajo las ruedas.",null,"#8a8c8a"],U:["Turquesa","Lacado satinado para los módulos de colección, en contraste con naranja cálido.",null,"#167074"]},or={ext_front:["Jardín sur","PBA","Separar el césped de juego del recorrido de coches y del acceso peatonal. Reservar un fondo libre junto a la portería.","Balizas bajas hacia el pavimento y luz rasante en la pizarra.","Comprobar el giro de los dos coches con el portón abierto y proteger los cristales frente a balonazos."],ext_pool:["Piscina y jacuzzi","LAV","Vaso oscuro de 11 × 4,80 m, entrada en cuatro escalones y spa elevado de 3,20 × 2,60 m. Dejar una vista despejada desde el sofá.","Dos escenas sumergidas, rojo y azul eléctrico. Iluminar también los peldaños.","Dibujar una sección real del vaso y su sala técnica. Reservar el rebosadero y los registros."],ext_porch:["Porche y barbacoa","NAPT","Llevar una bandeja desde la isla hasta la mesa exterior sin rodear el sofá. Separar la zona de cocción del estar.","Luz cálida entre las lamas y un circuito propio sobre la encimera.","Estudiar la dirección del humo con la corredera abierta y el balcón superior."],ext_dry:["Tendedero cubierto","NAB","Tendido protegido de la lluvia, oculto desde la entrada y con paso franco para el cesto desde la lavandería.","Luz difusa junto a la puerta y encendido independiente.","Probar la ventilación cruzada y prever recogida del agua de goteo."],p0_foyer:["Vestíbulo de entrada","NPR","Puerta maciza sin vidrio. Conservar la vista hacia el salón y hacia la escalera al entrar. Consola estrecha y vaciabolsillos.","Resaltar el tirador, la veta de la madera y la primera huella.","Coordinar la apertura con la consola, el acceso del garaje y el videoportero."],p0_living:["Cocina, comedor y cine","MNRPT","Frigorífico en el retorno de la L negra. Torre de horno y horno compacto, vitrina de nogal y rincón de café. Isla, mesa para ocho y sofá en L frente al muro este ciego con OLED y sonido 5.1.","Separar trabajo en la isla, luz sobre la mesa y ambiente de cine. Oscurecer toda la corredera norte.","Ensayar el paso con sillas ocupadas, la distancia al televisor y la extracción de la cocina en un único espacio."],p0_bath:["Baño de día","CAV","Mantener la ducha completa para el regreso de la piscina. Banco o repisa para ropa seca y toallas cerca de la salida.","Luz frontal de espejo y luz alta difusa desde el sur.","Conservar la ventana alta esmerilada en el alzado. Comprobar el paso al abrir la mampara."],p0_garage:["Garaje doble","EAN","Dos plazas a cota de acceso, dos cargadores y paso al trastero. Accionar por separado el portón de calle y el seccional.","Líneas paralelas a las plazas y refuerzo en los puntos de recarga.","Simular la rampa de entrada con un coche bajo y verificar puertas abiertas, cables y ancho libre de paso."],p0_laundry:["Lavandería","BAN","Columna de lavado y secado, pila, encimera de doblado y escobero. Conexión directa entre cocina y tendedero.","Luz uniforme en la pila y bajo los armarios.","Dejar registro de tomas y filtros. Aislar el centrifugado respecto al salón."],p0_storage:["Trastero","BAN","Estantes altos para maletas y cajas ligeras, baldas bajas para compra y equipo pesado. Carga desde el garaje.","Encendido al entrar y luz vertical sobre etiquetas.","Verificar el recorrido de una maleta grande y el fondo de los módulos."],p0_stairs:["Escalera principal","PVBA","Dos tramos de cuarzo por nivel. Pasamanos de nogal y vidrio ahumado. Obra gráfica en el muro este de los descansillos.","Luz bajo cada huella y línea vertical desde el sótano hasta la suite.","Estudiar apoyos del vuelo, pasamanos, protección del vacío y altura de paso en sección."],bm_games:["Club privado","PMNA","Billar, futbolín, pinballs, DJ y barra. Sofá de cinco plazas con chaise longue al sur. Puerta abatible hacia el distribuidor.","Suspensión sobre el paño y circuitos independientes de barra, DJ y bola de discoteca.","Dibujar a escala el perímetro de juego y estudiar el aislamiento vibratorio hacia la planta baja."],bm_gym:["Gimnasio","GVA","Orientar el entrenamiento hacia el patio. Ordenar pesos junto al espejo y dejar libre el paso al cuarto técnico.","Luz natural lateral y líneas de techo fuera de la mirada al entrenar.","Comprobar la altura de las máquinas, las cargas puntuales y el espacio de uso de las pesas."],bm_wc:["Aseo del club","CAV","Un acceso desde el distribuidor. Tocador suspendido al este, banco y textiles al oeste e inodoro al sur. Sin ducha.","Espejo retroiluminado y baliza de orientación.","Resolver la extracción y la evacuación de aguas bajo la rasante."],bm_tech:["Sala de instalaciones","BA","Agrupar filtrado, depósitos y aerotermia. Dejar espacio para retirar equipos completos y acceder a válvulas.","Luz de mantenimiento sin zonas de sombra junto a los filtros.","El modelo deja 2,30 m de altura interior y 1 cm entre techo y vaso. Redefinir el conjunto estructural y la impermeabilización."],bm_corr:["Escalera de servicio","BA","Salvar el desnivel de 1,35 m desde el gimnasio hasta la plataforma de instalaciones mediante ocho escalones.","Encendido desde ambos extremos y balizamiento de peldaños.","Verificar el gálibo de entrada y el recorrido de sustitución de los depósitos."],bm_patio:["Patio inglés","BVA","Porche de lamas con banco bajo el vuelo. Jardín de grava al cielo abierto, drenaje lineal y barandilla acristalada superior.","Iluminación indirecta de pared por la noche.","Estudiar el desagüe ante lluvias, las protecciones superiores y el mantenimiento del fondo."],bm_dist:["Distribuidor del club","PBA","Mantener la entrada a juegos, aseo y gimnasio despejada. Señalar el cambio entre el ambiente social y el deportivo.","Luz baja continua desde el pie de la escalera.","Comprobar interferencias entre hojas y transmisión de sonido por las puertas."],bm_stairs:["Arranque de escalera","PVBA","Iniciar en el sótano el mismo lenguaje de huellas blancas y vidrio ahumado de toda la casa.","Primer peldaño encendido al acceder desde el club.","Reservar acceso al cableado y a los controladores de cada tramo."],p1_av:["Estudio audiovisual","AP","Ciclorama verde curvo, cámara, focos, edición y fondos oscuros mates. Mantener el eje de cámara despejado de cables.","Oscurecimiento total del hueco sur. Iluminar por separado el croma y el sujeto.","Probar focal y distancia de grabación a cuerpo entero. Coordinar anclajes y climatización silenciosa."],p1_music:["Estudio de música","NAVT","Cabina de batería con contacto visual, mesa de mezcla simétrica y archivo de vinilos en el brazo lateral.","Iluminación regulable sin reflejos en el vidrio de la cabina.","Encargar estudio acústico, ventilación independiente y ajuste de graves según los monitores elegidos."],p1_gaming:["Gaming y colección","UAN","Estanterías modulares Kallax turquesa, figuras y tres monitores curvos. Reservar un paso continuo al balcón.","Interruptor dentro, junto a la puerta. Naranja indirecto en pantallas y luz para la colección.","Probar el ancho conjunto de los brazos articulados y prever disipación de calor y acceso al cableado."],p1_guest:["Suite de invitados","RTN","Cama doble, mesillas, escritorio y armario. Recorrido privado hasta su baño y salida propia al balcón norte.","Lectura por lado de cama, cortinas de oscurecimiento y luz de escritorio.","Revisar el grado de intimidad hacia el balcón compartido desde la cama."],p1_gbath:["Baño de invitados","CVA","Acceso exclusivo desde el dormitorio. Inodoro centrado a la izquierda según se entra, tocador enfrente y ducha de lluvia al norte.","Luz frontal en el tocador e iluminación tenue de madrugada.","Proteger la pared del cabecero del ruido de bajantes y grifería."],p1_sbath:["Baño de estudios","CAV","Ducha enrasada y lavabo negro. Puerta al distribuidor para compartir entre los tres estudios.","Luz difusa desde el sur y espejo de iluminación uniforme.","Alinear el hueco esmerilado con el eje de entrada y proteger las vistas desde la calle."],p1_balcony:["Balcón norte","VA","Una sola franja exterior hacia el jardín, sin prolongación por la fachada este. Acceso desde gaming e invitados.","Luz de paso protegida para evitar reflejos en los cristales.","Detallar el canto del voladizo, el drenaje y la privacidad entre las dos salidas."],p1_dist:["Distribuidor de estudios","RBA","Cinco accesos independientes desde un núcleo compacto. Evitar atravesar un estudio para llegar a otro.","Luz orientada al suelo para las sesiones nocturnas.","Coordinar puertas acústicas y el reparto de datos entre los tres puestos."],p1_stairs:["Escalera de los estudios","PVBA","Escoger una pieza de arte para el rellano que pueda verse desde los dos tramos. Mantener libre el vacío.","Bañar el cuadro desde arriba y regular las huellas por separado.","Verificar los reflejos en la barandilla y el acceso para cambiar las obras."],p2_master:["Dormitorio principal","RTN","Cama de dos metros, banco tapizado y rincón de lectura. Pared norte ciega y salida a la terraza por el este.","Cabecero cálido, lectura independiente y cortinas de oscurecimiento.","Comprobar el recorrido nocturno al baño sin rodear el banco y la incidencia del sol al amanecer."],p2_dressing:["Vestidor en U","NCV","Armarios iluminados para colgar, doblar y exponer calzado. Isla con vitrina para relojes. Dejar libre la ventana sur.","Luz vertical de buena reproducción cromática a ambos lados del espejo.","Inventariar prendas y probar cajones enfrentados abiertos junto a la isla."],p2_bath:["Baño spa","CAV","Bañera exenta ante las lamas del oeste, ducha de lluvia al norte y encimera amplia. Toallas a mano al salir.","Escena cálida de baño y escena frontal para el espejo.","Revisar la intimidad desde parcelas próximas y el acceso a la grifería de la bañera."],p2_terrace:["Terraza y solárium","NATV","Salón exterior con fuego central bajo cubierta y zona separada de tumbonas. Conservar la vista desde el dormitorio.","Perímetro de luz cálida y fuego con control independiente.","Estudiar viento, protección del fuego, pendientes y anclaje de la pérgola."],p2_foyer:["Vestíbulo privado","NRV","Consola poco profunda y espejo iluminado en la transición desde la escalera. Dar privacidad al acceso de la suite.","Luz graduable de recibimiento tras el vidrio de la planta alta.","Alinear la ventana con la puerta principal y comprobar las vistas desde la calle de noche."],p2_stairs:["Llegada a la suite","PVBA","Rematar el recorrido de cuatro niveles con la misma pizarra y el encuentro limpio del vidrio en el último rellano.","Terminar la línea vertical en el techo y graduarla junto al vestíbulo.","Acordar con estructura cómo se remata el borde del forjado y cómo mantener el vidrio alto."]};const Lu={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Iu=([a,e,t])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",a);return Object.keys(e).forEach(i=>{n.setAttribute(i,String(e[i]))}),t?.length&&t.forEach(i=>{const r=Iu(i);n.appendChild(r)}),n},n_=(a,e={})=>{const n={...Lu,...e};return Iu(["svg",n,a])};const i_=(...a)=>{const e=new Set;for(const t of a)if(typeof t=="string")for(const n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};const a_=a=>{if(a==null||typeof a!="object")return!1;for(const e in a)if(Object.prototype.hasOwnProperty.call(a,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&a[e]!=null)return!0;return!1};const r_=a=>{let e="",t=!1;for(const n of a){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};const s_=a=>{const e=r_(a);return e.charAt(0).toUpperCase()+e.slice(1)};const o_=a=>Array.from(a.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),Rd=a=>typeof a=="string"?a.split(" ").filter(Boolean):!a||!a.class?[]:a.class&&typeof a.class=="string"?a.class.split(" ").filter(Boolean):a.class&&Array.isArray(a.class)?a.class.filter(Boolean):[],Cd=(a,{nameAttr:e,icons:t,attrs:n})=>{const i=a.getAttribute(e);if(i==null)return;const r=s_(i),s=t[r];if(!s)return console.warn(`${a.outerHTML} icon name was not found in the provided icons object.`);const o=o_(a),l=a_(o)?{}:{"aria-hidden":"true"},c={...Lu,"data-lucide":i,...l,...n,...o},h=Rd(o),d=Rd(n),u=i_("lucide",`lucide-${i}`,...h,...d);u&&Object.assign(c,{class:u});const f=n_(s,c);return a.parentNode?.replaceChild(f,a)};const l_=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];const c_=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const d_=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const u_=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const h_=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const f_=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const p_=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];const m_=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const g_=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const x_=[["path",{d:"M20 6 9 17l-5-5"}]];const __=[["path",{d:"m6 9 6 6 6-6"}]];const v_=[["path",{d:"m15 18-6-6 6-6"}]];const b_=[["path",{d:"m9 18 6-6-6-6"}]];const y_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const M_=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];const S_=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];const E_=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];const T_=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const w_=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];const A_=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const R_=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const C_=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];const P_=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];const L_=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const I_=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];const D_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const N_=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const U_=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const O_=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const F_=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];const z_=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const k_=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const B_=[["path",{d:"M5 12h14"}]];const V_=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const G_=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const H_=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];const W_=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]];const X_=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const j_=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const q_=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const $_=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Y_=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const K_=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];const J_=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Z_=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Q_=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];const ev=[["path",{d:"M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"}],["path",{d:"M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m18 22-3-3 3-3"}],["path",{d:"m6 2 3 3-3 3"}]];const tv=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const nv=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const iv=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Du=({icons:a={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:i}={})=>{if(!Object.values(a).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(s=>Cd(s,{nameAttr:e,icons:a,attrs:t})),i&&Array.from(n.querySelectorAll("template")).forEach(o=>Du({icons:a,nameAttr:e,attrs:t,root:o.content,inTemplates:i})),e==="data-lucide"){const s=n.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(o=>Cd(o,{nameAttr:"icon-name",icons:a,attrs:t})))}},av={ArrowUp:f_,ArrowDown:c_,ArrowUpRight:h_,ArrowRight:u_,ArrowLeft:d_,ChevronLeft:v_,ChevronRight:b_,MapPin:O_,Play:j_,Box:m_,Maximize:z_,Minimize:k_,X:iv,Camera:g_,Footprints:C_,SlidersHorizontal:J_,Map:F_,Volume2:tv,VolumeX:nv,Pause:X_,Sun:Z_,Moon:V_,Sunset:Q_,CloudMoon:M_,Layers:N_,Focus:R_,Grid2x2:P_,Download:T_,Copy:S_,MoveHorizontal:G_,Image:I_,Plus:q_,Minus:B_,RotateCcw:$_,Lightbulb:U_,ChevronDown:__,PanelRight:W_,DoorOpen:E_,CircleHelp:y_,Scan:Y_,Eye:A_,Check:x_,Navigation:H_,Armchair:l_,Settings2:K_,Expand:w_,House:L_,Info:D_,SwitchCamera:ev,Blinds:p_},ue=a=>document.querySelector(a),rv=a=>[...document.querySelectorAll(a)],si=()=>Du({icons:av,nameAttr:"data-icon",attrs:{"stroke-width":1.55}}),He=a=>'<i data-icon="'+a+'"></i>',ji=(a,e,t)=>a.map(([n,i,r])=>`<button data-${e}="${n}" class="${n===t?"selected":""}">${r?He(r):""}${i}</button>`).join(""),Rn=a=>String(a).padStart(2,"0"),Ht=ue("#modal");function jl(a,e=""){Ht.className=e,Ht.innerHTML='<button data-close class="round close" aria-label="Cerrar">'+He("X")+"</button>"+a,Ht.open||Ht.showModal(),si()}let Pd;function Vn(a){ue("#toast").textContent=a,ue("#toast").hidden=!1,clearTimeout(Pd),Pd=setTimeout(()=>ue("#toast").hidden=!0,3400)}function ql(a,e){const t=document.createElement("a");t.href=a,t.download=e,t.click()}async function Nu(a){try{await navigator.clipboard.writeText(a),Vn("Texto copiado")}catch{jl("<textarea readonly></textarea>"),ue("textarea").value=a,ue("textarea").select()}}Ht.addEventListener("click",a=>{(a.target===Ht||a.target.closest("[data-close]"))&&Ht.close()});const sv=[["south","Fachada"],["pool","Piscina"],["rooms","34 estancias"],["palette","Materiales"],["program","Criterios y superficies"]],Uu=["f0","f-1","f1","f2"],zi=Uu.flatMap(a=>Object.keys(or).map(ct).filter(e=>e.floor===a));let Dn="p0_living",_i=!1,Oi=!0,ti="south";const ov="Los ejes A y B pasan por el centro del garaje y de la puerta. Las cuatro ventanas se apilan de dos en dos. La última planta se retranquea 1,60 m, por lo que la perspectiva puede desplazar su posición aparente.",lv="La imagen de día es la referencia original de Gemini. La nocturna se generó cambiando la iluminación. Para el replanteo conceptual prevalece el alzado. En 3D se aprecia la ventana alta del baño y el acceso peatonal cerrado.",Ou=[["Parcela y escala","El esquema parte de 30 × 34 m, con la calle al sur y el jardín al norte. Antes de fijar la planta, contrastar orientación, topografía, retranqueos, alturas y edificabilidad con la parcela que se elija. El mar y el vecindario son ilustrativos."],["Estructura y agua","Estudiar juntos el gran vano del salón, el balcón norte, la terraza este y la escalera en U. El fondo del vaso llega a −1,95 m y el techo técnico a −1,96 m. El centímetro intermedio es una separación gráfica. Resolver en sección estructura, impermeabilización y mantenimiento."],["Circulación","Probar a escala las maniobras de los dos coches, los pasos alrededor de las islas y el uso de las puertas. Estudiar una reserva de ascensor entre los cuatro niveles y el acceso sin escalones desde la calle."],["Confort y sonido","Coordinar la cabina de batería, el croma, el club y el cine con un especialista acústico. Estudiar ventilación silenciosa, control solar, oscurecimiento y climatización por zonas."],["Energía y control","La propuesta incorpora 14 paneles solares, baterías, aerotermia y dos puntos de recarga. Dimensionar los equipos según uso y espacio de mantenimiento. Definir los circuitos y mandos físicos de cada escena."],["Interiorismo","Antes de hacer pedidos, preparar muestras de madera, pizarra, textiles y piedra bajo luz de día y artificial. Dibujar los frentes de cocina y vestidor y verificar las medidas de cada mueble con las tomas de electricidad y agua."]],cv="Suma de los contornos interiores del modelo por nivel, con escaleras e instalaciones. El balcón y la terraza suman "+rn(Mi.meta.terraceArea)+" m² adicionales. El dosier inicial citaba 618 m² construidos y 168 m² de terrazas. Las cifras no son equivalentes. El arquitecto deberá calcular las superficies útiles y construidas.",dv="Propuesta conceptual para el encargo de arquitectura e interiorismo. Las dimensiones son orientativas. Los renders de IA sirven para ilustrar el ambiente. La posición de los huecos y las cotas se consultan en el modelo, los planos y el alzado.",uv="Como punto de partida, probar luz cálida regulable de 2.700 K en zonas de descanso y 3.000 K en cocina y baños. Reservar luz técnica ajustable para los estudios. Confirmar las temperaturas con muestras reales.",_r=a=>'<p class="projectNote">'+a+"</p>",Wi=(a,e)=>'<div class="kicker">'+a+"</div><h3>"+e+"</h3>",hv=a=>a.id==="ext_pool"?"11,00 × 4,80 + 3,20 × 2,60 m":[a,a.extraRect].filter(Boolean).map(e=>rn(e.w)+" × "+rn(e.d)).join(" + ")+" m",fv=a=>Rn(zi.indexOf(a)+1)+" / 34 &nbsp; · &nbsp; "+$t[a.floor]+(a.isExt?" &nbsp; · &nbsp; Exterior":""),Fu=a=>nt.find(e=>a.renderId===e.id),pv=a=>Fu(a)?.ref||"./refs/"+a.id+".jpg";function zu(a){const[e,,t,n]=Xl[a];return`<span class="sample sw${a}" title="${e}" style="background-color:${n};${t?"background-image:url(./assets/"+t+"_diff_2k.jpg)":""}"></span>`}function mv(a){const[,e,t,n,i]=or[a.id];return`<div class="dims"><strong>${rn(ai(a))} m²</strong> ${hv(a)}</div>
 <div class="prose"><h4>Distribución y mobiliario</h4><p>${t}</p><h4>Acabados propuestos</h4>
 <div class="samples">${[...e].map(r=>"<span>"+zu(r)+Xl[r][0]+"</span>").join("")}</div>
 <h4>Iluminación</h4><p>${n}</p><h4>Por resolver en proyecto</h4><p>${i}</p></div>`}const gv=()=>ti==="pool"?[1,19,"Rojo","Azul"]:[0,18,"Día","Noche"];function xv(){const a=ti==="pool",[e,t,n,i]=gv(),r=_i?"ref":"file";return`<div class="spread"><div class="lightPair">
 <img src="${nt[t][r]}" alt="${nt[t].name}"><img src="${nt[e][r]}" alt="${nt[e].name}">
 <span>${n}</span><span>${i}</span><div><b>${He("MoveHorizontal")}</b></div>
 <input id="pairSlider" type="range" min="0" max="100" value="50" aria-label="Comparar ${n} y ${i}">
 </div><aside>${Wi(a?"Jardín norte · 02":"Acceso sur · 01",a?"Una piscina, dos luces":"Dos ejes de fachada")}
 <div class="actions">${ji([["file","Render IA"],["ref","Modelo 3D"]],"source",r).replace('class="selected"','class="pill selected"').replace('class=""','class="pill"')}</div>
 <p>${a?"Arrastra para alternar el color del vaso y del jacuzzi. La piedra volcánica oscura, los cuatro peldaños y la conexión visual con el porche definen el conjunto.":ov}</p>
 ${_r(_i?"Las dos capturas salen de la misma cámara del visor. Desliza la línea para comprobar la geometría.":a?"Los dos renders parten de una misma vista. En el modelo puedes elegir el color en Domótica.":lv)}
 <div class="actions"><button class="ink" data-view="${e}">${He("Box")}Abrir en 3D</button><button class="under" data-view="${t}">${a?"Ver en azul":"Vista de noche"} ${He("ArrowUpRight")}</button></div></aside></div>
 ${a?'<div class="projectSection">'+Wi("Instalaciones · Sección de estudio","Bajo el agua")+"<p>"+Ou[1][1]+'</p><div class="actions"><button class="under" data-spec="ext_pool">Ficha de la piscina</button><button class="under" data-spec="bm_tech">Ficha de la depuradora</button></div></div>':_v()}`}function _v(){return`<div class="projectSection spread reverse"><div><div class="row">${Wi("Geometría del modelo","Alzado sur")}<button class="under" id="axes">${Oi?"Ocultar":"Mostrar"} ejes y cotas</button></div><div id="frontPlane">${yl(Oi)}</div></div><aside>
 ${Wi("Ancho × alto · metros","Huecos por eje")}
 <table><thead><tr><th>Eje</th><th>Ubicación</th><th>Dimensiones</th></tr></thead><tbody>${[0,1].flatMap(a=>Ss.filter(e=>e.column===a)).map(a=>"<tr><td>"+"AB"[a.column]+"</td><td>"+a.name+"</td><td>"+rn(a.w)+" × "+rn(a.h)+"</td></tr>").join("")}</tbody></table>
 ${_r("Las distancias horizontales parten del límite oeste de la parcela. El dibujo omite la valla para mostrar los accesos. La torre de vidrio opaco separa los dos ejes del ala este.")}
 <button class="under" id="saveFront">${He("Download")}Descargar alzado SVG</button></aside></div>`}function vv(){const a=ct(Dn),e=Fu(a);return`<div class="selectRoom"><button data-step="-1" aria-label="Estancia anterior">${He("ArrowLeft")}</button><select aria-label="Seleccionar estancia" id="roomChoice">${Uu.map(t=>'<optgroup label="'+$t[t]+'">'+zi.filter(n=>n.floor===t).map(n=>'<option value="'+n.id+'" '+(a===n?"selected":"")+">"+Rn(zi.indexOf(n)+1)+" · "+or[n.id][0]+"</option>").join("")+"</optgroup>").join("")}</select><button data-step="1" aria-label="Estancia siguiente">${He("ArrowRight")}</button></div>
 <div class="spread roomSpread"><div><img class="roomImage" src="${e&&!_i?e.file:pv(a)}" alt="${or[Dn][0]}">
 <div class="actions">${e?'<button class="under" data-source="'+(_i?"file":"ref")+'">'+He("SwitchCamera")+(_i?"Mostrar render IA":"Mostrar captura 3D")+'</button><button class="under" data-shot="'+nt.indexOf(e)+'">Comparar</button>':"Captura del modelo 3D"}${Dn==="p0_living"?'<button class="under" data-shot="4">Ver cocina</button>':""}</div>
 </div><aside>${Wi(fv(a),or[Dn][0])}${mv(a)}
 <div class="actions"><button class="ink" data-walk="${Dn}">${He("Footprints")}Pasear</button><button class="under" data-cam="${a.camId}">Vista 3D</button><button class="under" data-specplan="${Dn}">Ubicar en plano</button></div>
 </aside></div>`}function bv(){return'<div class="palette">'+Object.entries(Xl).map(([a,[e,t]])=>"<article>"+zu(a)+"<div><h4>"+e+"</h4><p>"+t+"</p></div></article>").join("")+"</div>"+_r("Muestrario de intención. Los tonos de pantalla y las texturas digitales son orientativos. "+uv)}const yv=()=>`<div class="spread reverse"><div>${Wi("Encargo inicial","Decisiones abiertas")}<div class="decisions">${Ou.map(([a,e])=>"<article><h4>"+a+"</h4><p>"+e+"</p></article>").join("")}</div></div><aside>
 ${Wi("30 × 34 m · Parcela de 1.020 m²","Superficies")}
 <table><thead><tr><th>Nivel</th><th>Cota</th><th>Interior</th></tr></thead><tbody>${En.map(a=>"<tr><td>"+$t[a]+"</td><td>"+rn(Ia(a))+" m</td><td>"+rn(Mi.meta.roomAreas[a])+" m²</td></tr>").join("")}<tr><th colspan="2">Suma geométrica</th><th>${rn(Object.values(Mi.meta.roomAreas).reduce((a,e)=>a+e))} m²</th></tr></tbody></table>
 ${_r(cv)}${_r(dv)}<div class="actions"><button class="under" data-go="plans">Consultar los planos ${He("ArrowUpRight")}</button><a class="under" href="./Cuadro-estancias.csv" download>${He("Download")}Cuadro de estancias CSV</a></div></aside></div>`;function ds(){ue("#briefContent").innerHTML=ti==="rooms"?vv():ti==="program"?yv():ti==="palette"?bv():xv(),ue("#pairSlider")&&(ue("#pairSlider").oninput=a=>ue(".lightPair").style.setProperty("--divide",a.target.value+"%")),ue("#roomChoice")&&(ue("#roomChoice").onchange=a=>{Dn=a.target.value,ds(),ue("#roomChoice").focus({preventScroll:!0})}),si()}function Mv(a){ti=ct(a)?"rooms":a==="pool"?"pool":"south",ti==="rooms"&&(Dn=a),_i=!1;const e=ue("#brief");e.innerHTML=`<div class="row"><div><div class="kicker">Arquitectura e interiorismo &nbsp; / &nbsp; Villa Sitges</div><h2>Cuaderno de <em>proyecto</em></h2></div><a href="./Dosier-Villa-Sitges.pdf" class="ink" download>${He("Download")}Descargar dosier PDF</a></div>
 <div class="tabs" id="projectTabs"></div><div id="briefContent"></div>`;const t=()=>{ue("#projectTabs").innerHTML=ji(sv,"chapterid",ti),ds()};t(),e.onclick=n=>{const i=n.target.closest("button");if(!i)return;const r=i.dataset;if(r.chapterid&&(ti=r.chapterid,_i=!1,t()),r.source&&(_i=r.source==="ref",ds()),r.step&&(Dn=zi[(zi.indexOf(ct(Dn))+ +r.step+zi.length)%zi.length].id,ds()),i.id==="axes"&&(Oi=!Oi,ue("#frontPlane").innerHTML=yl(Oi),i.textContent=(Oi?"Ocultar":"Mostrar")+" ejes y cotas"),i.id==="saveFront"){const s=URL.createObjectURL(new Blob([yl(Oi)],{type:"image/svg+xml;charset=utf-8"}));ql(s,"Villa Sitges - Alzado sur.svg"),setTimeout(()=>URL.revokeObjectURL(s),5e3)}}}const So=(a,e=0,t=1)=>Math.max(e,Math.min(a,t)),ku=(a,e,t)=>pa(a,t,e<0?"f-1":e<3.85?"f0":e<7.1?"f1":"f2"),Sv=[["dj","dj",[3.98,-1.45,13.2],.96,6],["music","music",[23.77,1.64,16],.57,5],["music","music",[16.46,8.48,15.56],.55,4],["fire","fire",[23.77,.82,16],.39,2.1],["fire","fire",[16.55,7.77,15.72],.41,2.5],["spa","spa",[22.27,.39,5.25],.54,2.8],["water",null,[14,.06,3.8],.21,4.2],["surf",null,[15,2,-5],.115,18],["leaves","day",[25,2,28],.11,14],["leaves","day",[27,-1,13],.09,3.4],["room",null,[14,2,18],.044,36],["room","studio",[6,5,13],.059,2.1],["room","studio",[10.7,5,14.4],.069,2.1],["room","studio",[5.3,5,23],.047,2.1],["room","games",[10,-1.65,15],.046,3.6]];function Ev(a,e){return a.y<0&&a.y>-1.31&&a.z<8?"agua":a.x>14.7&&a.x<19.1&&a.z>21&&a.z<26.49?"cuarzo":e==="bm_gym"?"goma":e==="ext_front"&&a.x>15||a.x>26.7&&a.y>=0&&a.z<33?"cesped":e==="bm_games"&&a.z>16&&a.x>6.8||e==="p0_living"&&a.x>18.6&&a.z>13.6||e==="p2_master"&&a.x<12.5&&a.z>13?"lana":!e||e.startsWith("ext_")||/bath|_wc|garage|patio|tech|balcony|terrace|corr/.test(e)?"piedra":"roble"}function Tv(a,e,t,[n,i,r]){const s=ku(n,i,r);if(s?.id===t?.id||!t&&!s)return 0;if(s&&t&&s.floor!==t.floor)return 2.8;let o=0;for(const l of Gl){if(l.floor!==(t?.floor||s?.floor))continue;const c=l.axis==="x",h=c?e.z:e.x,d=(l.p-h)/((c?r:n)-h);if(!(d>.002&&d<.997))continue;const u=c?e.x+(n-e.x)*d:e.z+(r-e.z)*d;if(u<l.a||u>l.b)continue;const f=l.ops.find(x=>x.a<u&&u<x.b);if(!f){o+=1;continue}const m=[...Bn,...a.windows].find(x=>x.ops===l.ops&&x.a===f.a);o+=m?.open?.08:f.glass?.63:.9}return Math.min(3,o)}class wv{enabled=!1;distance=0;foot=0;gain={volume:76,steps:79,effects:82,music:74,ambient:72};buffers=new Map;loops=[];memory=new Map;visible=!0;constructor(){this.worker=new Worker(new URL("/assets/foley.worker-B0uX_Gxd.js",import.meta.url),{type:"module"}),this.worker.onmessage=({data:e})=>{if(e.done){this.ready=!0,this.worker.terminate();return}const t=new AudioBuffer({numberOfChannels:e.tracks.length,length:e.tracks[0].length,sampleRate:e.rate});e.tracks.forEach((n,i)=>t.copyToChannel(n,i)),this.buffers.set(e.name,t),this.ctx&&this.addLoops(e.name)}}init(){const e=this.ctx=new AudioContext({latencyHint:"interactive"});this.master=e.createGain(),this.master.gain.value=0;const t=e.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=10,t.ratio.value=5,t.attack.value=.004,t.release.value=.19,t.connect(this.master),this.master.connect(e.destination),this.buses={};for(const r of["steps","effects","music","ambient"]){const s=this.buses[r]=e.createGain();s.connect(t),s.gain.value=this.gain[r]/100}const n=e.createBuffer(2,Math.floor(e.sampleRate*.86),e.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);for(let o=0;o<s.length;o++){const l=o/e.sampleRate;l>.016&&(s[o]=(Math.random()*2-1)*Math.exp(-8.2*l))}for(const o of[.014,.026,.037,.059,.074])s[Math.floor((o+.001*r)*e.sampleRate)]=3}const i=e.createConvolver();i.buffer=n,this.wet=e.createGain(),this.wet.gain.value=.18,i.connect(this.wet),this.wet.connect(t);for(const r of["steps","effects","music"])this.buses[r].connect(i);for(const r of this.buffers.keys())this.addLoops(r)}setVolume(e,t){this.gain[e]=So(t,0,100),this.ctx&&(e==="volume"?this.show(this.visible):this.buses[e].gain.setTargetAtTime(t/100,this.ctx.currentTime,.034))}show(e){this.visible=e,this.ctx&&this.master.gain.setTargetAtTime(this.enabled&&e?this.gain.volume/100:0,this.ctx.currentTime,.027)}async toggle(){this.ctx||this.init(),this.enabled=!this.enabled,clearTimeout(this.timer),this.memory.clear(),this.enabled?await this.ctx.resume():this.timer=setTimeout(()=>{this.enabled||this.ctx.suspend()},135),this.show(this.visible)}addLoops(e){const t=this.ctx;for(const[n,i,r,s,o]of Sv){if(n!==e)continue;const l=t.createBufferSource(),c=t.createGain(),h=t.createStereoPanner(),d=t.createBiquadFilter();l.buffer=this.buffers.get(e),l.loop=!0;const u=i==="dj"||i==="music";d.type="lowpass",d.Q.value=-.8,c.gain.value=0,l.connect(d).connect(c).connect(h).connect(this.buses[u?"music":"ambient"]),l.start(0,u?0:Math.random()*l.buffer.duration),this.loops.push({src:l,name:e,key:i,pos:r,level:s,radius:o,eq:d,gain:c,pan:h,music:u})}}play(e,t,n=null,i=0,r=1,s=0){if(!this.enabled||!this.visible||!this.buffers.has(e))return;const o=this.ctx,l=o.createBufferSource(),c=o.createGain();l.buffer=this.buffers.get(e),l.playbackRate.value=r*(.968+.064*Math.random());const h=Array.isArray(n),d=h?o.createPanner():o.createStereoPanner();h?(d.panningModel="HRTF",d.refDistance=1.6,d.rolloffFactor=1.36,d.positionX.value=n[0],d.positionY.value=n[1],d.positionZ.value=n[2]):d.pan.value=s,c.gain.value=t,l.connect(c).connect(d).connect(this.buses[e.match(/\d$/)?"steps":"effects"]),l.onended=()=>{l.disconnect(),c.disconnect(),d.disconnect()},l.start(o.currentTime+i)}stride(e,t,n,i){if(!this.enabled)return;this.distance+=e;const r=Ev(t,n);this.surface!=="agua"&&r==="agua"&&this.play("agua2",.52),this.surface=r;const s=r==="cuarzo"?.446:i?.98:.757;if(this.distance<s)return;this.distance%=s,this.foot++;const o=this.foot%2===0?1:-1,l=(1+(this.variant||0)+Math.floor(Math.random()*4))%5;this.variant=l;const c={agua:.47,lana:.43,goma:.49,cesped:.57}[r]||.61;this.play(r+l,c*(i?1:.86),null,0,(i?1.06:1)+.029*o,.125*o)}changes(e,t){const n=e.state,i=[],r=(s,o,l,c,h=.36,d)=>{if(this.memory.has(s)&&this.memory.get(s)!==o){const u=Math.hypot(t.x-l[0],t.z-l[2],t.y+1.6-l[1]);u<14&&Math.abs(t.y+1.6-l[1])<3&&i.push({d:u,name:c,level:h,at:l,tail:d})}this.memory.set(s,o)};for(const s of[...Bn,...e.windows])r(s,s.open,s.center,s.sliding||s.kind?"rail":"latch",.42,s.open?null:s.sliding||s.kind?"glass":"door");e.models.animatedShades.forEach((s,o)=>r(s,n.shades[o]??n.shade,[s.x,s.y0+s.height/2,s.z],s.kind==="blind"?"slat":"fabric",.49));for(const s of e.switches)r(s,s.open,s.at,"drawer",.38,s.open?null:"cabinet");for(const s of e.keys)r(s,e.roomLight(s.id),s.at,"switch",.48);r("gate",n.gate,[6.1,1.3,33.8],"motor",.76,"door"),r("garage",n.garage,[6.1,2.2,26.6],"motor",.74,"latch");for(const[s,o,l,c]of[["games",10.4,-1.65,15],["studio",10.7,5,14.4],["studio",5.38,5,23.1],["studio",7.9,5,12.4],["spa",22.4,.54,5.2],["fire",24,1,16],["fire",16.5,8,15.8],["pool",19,.74,4.1],["dj",3.98,-1.68,13.2],["music",23.8,1.65,16],["music",16.4,8.52,15.3]])r(s+o,n.power[s],[o,l,c],s==="games"&&n.power[s]?"arcade":s==="studio"?n.power[s]?"wake":"sleep":"switch",.27);for(const[s,o,l,c]of[["p0_living",24,2,16],["p2_master",11.25,8.7,12.25],["p1_guest",25.7,5.5,14]]){const h=n.tvs[s]??n.power.tv;r(s,h,[o,l,c],h?"wake":"sleep",.27)}for(const[s,o]of i.sort((l,c)=>l.d-c.d).slice(0,4).entries()){const l=o.level/(1+s*.7);this.play(o.name,l,o.at),o.tail&&this.play(o.tail,l,o.at,o.name==="motor"?1.04:o.name==="rail"?.74:o.name==="drawer"?.44:.42)}}tick(e,t,n){if(!this.enabled||!this.visible)return;const i=this.ctx,r=i.listener,s=i.currentTime;if(r.positionX.value=t.x,r.positionY.value=t.y+1.6,r.positionZ.value=t.z,r.forwardX.value=-Math.sin(n),r.forwardZ.value=-Math.cos(n),s-(this.last??-1)<.032)return;this.last=s;const o=ku(t.x,t.y+.54,t.z),l=o&&!o.isExt,c=(h,d)=>{h.setTargetAtTime(d,s,.074)};c(this.wet.gain,l?/bath|_wc|stairs|garage/.test(o.id)?.44:.24:.035);for(const h of this.loops){const[d,u,f]=h.pos,m=d-t.x,x=f-t.z,g=Math.hypot(m,u-t.y-1.6,x),p=h.key==="day"?["day","sunset"].includes(e.time):!h.key||e.state.power[h.key],w=h.key===null&&h.name==="room"?0:Tv(e,t,o,h.pos),_=So((m*Math.cos(n)-x*Math.sin(n))/Math.max(g,.8),-1,1),M=p?h.level/(1+(g/h.radius)**2)*.34**w:0;c(h.gain.gain,M),c(h.pan.pan,_*(h.music?.57:.77)),c(h.eq.frequency,So(15100/(1+w*7+g*.037),460,15e3))}this.changes(e,t)}}const fa=ls.clamp,Bu={music:"Audio de la casa",tv:"Televisores",fire:"Chimeneas",studio:"Estudios y ordenadores",games:"Recreativas",dj:"Música y DJ",spa:"Hidromasaje",pool:"Luz de piscina"},Av=["Bienvenida","Cine","Fiesta","Trabajo / Directo","Spa","Noche","Todo apagado"],Rv=[[19.02,.35,16.5,1.3,-Math.PI/2,"Sofá del salón"],[20.3,.35,14.68,1.1,-Math.PI/2,"Chaise longue"],...[7.49,8.394,9.298,10.202,11.106].map(a=>[a,-3,18.82,1.19,0,"Sofá del club"]),[25.18,-3,15.25,1.2,0,"Banco del patio"],[5.4,3.85,18.67,1.18,0,"Sofá de música"],[13.65,7.1,14.187,1.2,Math.PI-.86,"Butaca de lectura"],[18.84,7.1,17.13,1.1,0,"Sofá de terraza"],[19.36,.35,10.97,1.16,0,"Sofá del porche"],[22.09,.04,5.08,1.02,Math.PI,"Jacuzzi"],[11.61,3.85,14.4,1.23,Math.PI/2,"Silla gaming"],...[3.3,5,6.7].map(a=>[4.34,.05,a,.95,-Math.PI/2,"Tumbona"]),...[12.6,14.5,16.4].map(a=>[23.34,7.1,a,.95,-Math.PI/2,"Tumbona"]),...[14.5,15.5,16.5,17.5].flatMap(a=>[[13.45,.35,a,1.23,-Math.PI/2,"Silla"],[16.25,.35,a,1.23,Math.PI/2,"Silla"]])],Ld=[["tv",18.2,-3,16.6],["tv",24,.35,16],["tv",11.25,7.1,12.25],["tv",25.7,3.85,14],["fire",23.8,-.25,16],["fire",16.5,6.64,15.8],["games",9.85,-3,15.22],["games",11.05,-3,15.22],["dj",3.98,-3,13.2],["studio",10.7,3.85,14.4],["studio",7.9,3.85,12.4],["studio",5.4,3.85,23.1],["pool",19.43,-.6,3.65],["spa",23.6,-.4,4.84]];function Cv(a,e){const t=a.state;if(a.sky(["sunset","blue","night","day","blue","night","night"][e]),t.lamps={},t.tvs={},t.tones={},t.lights=e!==6,t.shade=e===5,t.shades={},t.blue=e===4,Object.assign(t.power,{music:[1,2,4].includes(e),fire:[1,4,5].includes(e),tv:e===1,dj:e===2,studio:e===3,games:e===2,spa:e===4,pool:e!==6}),e===1&&(t.lamps.p0_living=!1,a.models.animatedShades.forEach((n,i)=>{n.width>12&&(t.shades[i]=!0)})),e===2||e===5){t.lights=!1;for(const n of e===2?["bm_games","bm_dist","ext","ext_porch"]:["ext","ext_porch","p0_foyer","p2_foyer","p2_dressing","p2_terrace"])t.lamps[n]=!0}e===3&&a.models.animatedShades.forEach((n,i)=>{n.z>26.5&&n.x<8&&(t.shades[i]=!0)});for(const n of a.apertures)n.shades.some(i=>t.shades[i]??t.shade)&&a.setDoor(n,!1);e===0&&(t.gate=!0,t.garage=!1),a.invalidate()}class Pv{constructor(e){this.e=e,this.keys=new Set,this.audio=new wv,this.pitch=0,this.yaw=0,this.hint=null,this.grid=new Map;for(const i of e.solids)if(!(i.hi-i.lo<.08&&i.x2-i.x1>2&&i.z2-i.z1>2))for(let r=Math.floor(i.x1-.26);r<=i.x2+.26;r++)for(let s=Math.floor(i.z1-.26);s<=i.z2+.26;s++){const o=r*100+s;this.grid.has(o)||this.grid.set(o,[]),this.grid.get(o).push(i)}this.targets=[];const t=(i,r,s,o=2.15,l=!1)=>this.targets.push({at:i,label:r,action:s,r:o,door:l});for(const i of Bn){const r=()=>e.setDoor(i,!i.open);for(let s=0;s<i.n;s++){const o=i.a+(s+.5)*(i.b-i.a)/i.n;t(i.axis==="x"?[o,i.center[1],i.p]:[i.p,i.center[1],o],()=>(i.open?"Cerrar · ":"Abrir · ")+i.label,r,2.65,!0)}}const n=[...[14.7,15.55,16.45,17.3].map(i=>[12.12,.35,i,1.411,Math.PI/2,"Taburete de cocina"]),...[3.5,4.35,5.2].map(i=>[i,-3,15.82,1.435,Math.PI,"Bar del club"]),[6.22,-3,17.9,1.435,Math.PI/2,"Bar del club"],[19.72,3.85,9.62,1.186,-.42,"Sillón oeste del balcón"],[21.98,3.85,9.62,1.186,.42,"Sillón este del balcón"],...e.catalog?.assets.includes("bk_armchair_calin")?[[23.588,3.85,12.473,1.19,Math.PI-.84,"Butaca de invitados"]]:[],...e.catalog?.assets.includes("bk_armchair_soave")?[[12.2,-3,14,1.18,Math.PI,"Sillón club ajedrez"]]:[],...e.catalog?.assets.includes("bk_armchair_soave_arms")?[[22.9,7.1,18.65,1.15,0,"Sofá sur terraza"]]:[]];for(const[i,r,s,o,l,c]of[...Rv,...n])t([i,r+.6,s],()=>c==="Jacuzzi"?"Entrar en el jacuzzi":"Sentarse · "+c,()=>{this.seated={...this.p,yaw:this.yaw,pitch:this.pitch},c==="Jacuzzi"&&(e.state.power.spa=!0),this.p={x:i,y:r,z:s},this.yaw=l,this.pitch=-.1,this.eye=r+o,this.sync()},c==="Jacuzzi"?3.3:2.1);for(const i of e.keys)t(i.at,()=>(e.roomLight(i.id)?"Apagar luz · ":"Encender luz · ")+i.name,()=>e.state.lamps[i.id]=!e.roomLight(i.id),1.45);for(const i of e.switches)t(i.at,()=>(i.open?"Cerrar · ":"Abrir · ")+i.label,()=>i.open=!i.open);for(const[i,r,s,o]of Ld.filter(([l])=>l==="tv")){const l=pa(r,o,s<0?"f-1":s>6?"f2":s>3?"f1":"f0").id,c=()=>e.state.tvs[l]??e.state.power.tv;t([r,s+1.4,o],()=>(c()?"Apagar":"Encender")+" · TV de "+ct(l).short,()=>e.state.tvs[l]=!c(),5.8)}for(const[i,r,s,o]of[...Ld.filter(([l])=>l!=="tv"),["music",23.86,.35,14.4],["music",23.86,.35,17.6]])t([r,s+1.22,o],()=>(e.state.power[i]?"Apagar · ":"Encender · ")+Bu[i],()=>e.state.power[i]=!e.state.power[i],i==="tv"?5.8:2.35);for(const i of e.windows){const r=i.a+(i.b-i.a)*.65,s=i.y0+Math.min((i.y1-i.y0)/2,.55);t(i.axis==="x"?[r,s,i.p]:[i.p,s,r],()=>(i.open?"Cerrar":"Abrir")+" ventana · "+i.face,()=>e.setDoor(i,!i.open),3.48)}for(const[i,r]of e.models.animatedShades.entries()){const s=r.kind==="blind",o=s?0:-r.width*.4,l=[r.x+(r.axis==="X"?o:0),s?r.y0+r.height-.17:r.y0+1.6,r.z+(r.axis==="Z"?o:0)],c=()=>e.state.shades[i]??e.state.shade;t(l,()=>s?(c()?"Subir":"Bajar")+" persiana":(c()?"Recoger":"Extender")+" cortina",()=>e.setShade(i,!c()),3.65)}for(const[i,r,s]of[["gate",33.8,"Portón de calle"],["garage",26.6,"Puerta seccional"]])for(const o of[3.7,6.1,8.52])t([o,1.4,r],()=>s,()=>e.state[i]=!e.state[i],3.25,!0)}go(e){this.seated=null,this.keys.clear();const t=e==="p0_kitchen";let n=ct(t?"p0_living":e),[i,r]=t?[8.76,16]:n?.start||[12.4,35.8],s=n?Ia(n.floor):0;e==="bm_tech"&&(s=-4.35);const o=n&&It(t?"p0_kitchen":n.camId),l=n?.floor||"f0";let c=null;for(let h=0;h<36&&!c;h++)for(let d=0;d<=h*7;d++){const u=d*2*Math.PI/(h*7||1),f=i+h*.124*Math.cos(u),m=r+h*.124*Math.sin(u),x=this.height(f,m,s);if(!(!Number.isFinite(x)||this.hit(f,x,m))&&!(n&&pa(f,m,l)!==n)){c={x:f,y:x,z:m};break}}this.p=c||{x:12.4,y:.07,z:35.8},this.eye=this.p.y+1.63,this.yaw=o?Math.atan2(this.p.x-o.target[0],this.p.z-o.target[2]):0,n||(this.yaw=0),e==="ext_pool"&&(this.yaw=-1.98),this.pitch=-.04,this.sync()}get floor(){return this.p.y<-1.32?"f-1":this.p.y<2.1?"f0":this.p.y<5.48?"f1":"f2"}get room(){return pa(this.p.x,this.p.z,this.floor)}height(e,t,n){if(e<.2||e>29.8||t<.2||t>38.4)return NaN;if(e>14.79&&e<19.03&&t>=Tt.start&&t<Tt.finish+.21&&!(n<-.01&&e<14.9)){if(e<Tt.west+.13||e>Tt.east-.14||t>Tt.finish-.22||t<Tt.turn+.205&&e>Tt.left-.17&&e<Tt.right+.21)return NaN;const i=fa((t-Tt.start)/(Tt.turn-Tt.start),0,1)/2,r=e<16.9?i:1-i;for(let s=0;s<3;s++){const o=ls.lerp(xr[s],xr[s+1],r);if(Math.abs(o-n)<.37)return o}return NaN}if(n<-1.3)return e>13.65&&e<15.55&&t>=7.2&&t<10?-4.35+1.35*(t-7.2)/2.8:t<7.2&&e>10&&e<18&&t>3.2?-4.35:e>18.9&&e<22.79&&t>17.09&&t<20.1||pa(e,t,"f-1")?-3:NaN;if(n>2){const i=n>5.48?"f2":"f1";return i==="f2"&&t>=19.3&&t<21.12&&e>=14.7&&e<=19?7.1:pa(e,t,i)?Ia(i):NaN}return e>qt.edge&&e<qt.end&&t>qt.z&&t<qt.south?NaN:e>8.5&&e<19.5&&t>2.6&&t<7.4?e<9.75?-.32:e<10.65?-.68:e<11.55?-1.06:-1.24:Math.abs(e-Kn.x)<Kn.width/2&&t>=Kn.top&&t<=Kn.toe?ls.lerp(Kn.high,Kn.low,(t-Kn.top)/(Kn.toe-Kn.top)):e>11&&e<13.8&&t>26.55&&t<27.6?.04+.31*(27.6-t)/1.05:e>2.4&&e<24.65&&t>=12.18&&t<19.8||e>2.4&&e<19&&t>=19.8&&t<=26.6||e>=19&&e<23.2&&t>=19.8&&t<24.4?.35:e>.6&&e<2.4&&t>12.2&&t<17.2?e>1.91?.22:.08:e>6.8&&e<23.2&&t>=7.6&&t<12.2?t<8.2?.17:.35:t>=34?.07:.025}hit(e,t,n,i=!1){const r=e>8.23&&e<19.77&&n>2.3&&n<7.69&&t>-1.31,s=.205;if(t>-.5&&t<1&&e>2.44&&e<9.76){if(!i&&n>30&&n<34.24){const l=this.e.times[0]*1.54,c=Math.min(e-2.72,9.48-e),h=33.86-n,d=fa(c*Math.cos(l)+h*Math.sin(l),0,3.365);if(Math.hypot(c-d*Math.cos(l),h-d*Math.sin(l))<.25)return"gate"}if(!i&&this.e.times[1]<.84&&Math.abs(n-26.55)<.29)return"garage"}if(!i)for(const l of Bn){if(t+1.65<l.y0||t+.22>l.y1)continue;const c=l.axis==="x"?e:n,h=l.axis==="x"?n:e;if(Math.abs(h-l.p)<.26&&c>l.a-s&&c<l.b+s&&(l.amount<.89||l.n>1&&c<l.a+(l.b-l.a)/l.n+s))return l.id;if(!l.sliding&&l.amount>0){const d=l.nodes[0].rotation.y*(l.axis==="x"?-1:1),u=l.hingeEnd?l.b-c:c-l.a,f=(h-l.p)*(l.hingeEnd?-1:1),m=fa(u*Math.cos(d)+f*Math.sin(d),0,l.b-l.a);if(Math.hypot(u-m*Math.cos(d),f-m*Math.sin(d))<.229)return l.id}if(l.sliding&&l.amount>0&&Math.abs(h-l.p)<.37&&c>l.a-s&&c<l.b+s){const d=this.e.models.animatedShades.findIndex(u=>Math.abs(u.y0-l.y0)<.5&&Math.abs(u.x-l.center[0])<.52&&Math.abs(u.z-l.center[2])<.52);if(d>=0&&this.e.models.animatedShades[d].cur>.44)return l.id}}for(const l of this.e.windows){if(t+1.69<=l.y0||t+.21>=l.y1)continue;const c=l.axis==="x"?e:n,h=l.axis==="x"?n:e;if(Math.abs(h-l.p)<.26&&c>l.a-s&&c<l.b+s)return l.id}const o=this.grid.get(Math.floor(e)*100+Math.floor(n))||[];for(const l of o)if(!(l.lo>=t+1.69||l.hi<=t+.21||e<l.x1-s||e>l.x2+s||n<l.z1-s||n>l.z2+s)&&!(r&&["volcanicTile","slateBlack","neroMarquina","extTile","paveRoad","grass","chrome"].includes(l.name))&&!(e>13.67&&e<15.53&&n<=10&&n>=7.16&&l.name==="industrial")&&!(t<.36&&t>-.01&&l.hi<.38&&l.lo>=-.02)&&!(l.name==="glassSmoke"&&l.lo>t+1.59)&&Math.hypot(e-fa(e,l.x1,l.x2),n-fa(n,l.z1,l.z2))<s)return l}step(e){this.e;const t=this.p,n=this.keys;if(!this.seated){let i=+n.has("KeyW")-n.has("KeyS"),r=+n.has("KeyD")-n.has("KeyA"),s=Math.min(e,.07)*(n.has("ShiftLeft")||n.has("ShiftRight")?4.1:2.12);if(i||r){const o={...t};let l=Math.ceil(s/.055)||1,c=s/Math.hypot(i,r)/l;const h=c*(r*Math.cos(this.yaw)-i*Math.sin(this.yaw)),d=-c*(i*Math.cos(this.yaw)+r*Math.sin(this.yaw));for(let u=0;u<l;u++)for(const[f,m]of[[t.x+h,t.z],[null,t.z+d]]){const x=f??t.x,g=this.height(x,m,t.y),p=x>8&&x<20&&m>2&&m<8&&t.y>-1.3;!Number.isFinite(g)||Math.abs(g-t.y)>.39&&!p||this.hit(x,g,m)||Object.assign(t,{x,y:g,z:m})}this.audio.stride(Math.hypot(t.x-o.x,t.z-o.z),t,this.room?.id,n.has("ShiftLeft")||n.has("ShiftRight"))}this.eye=ls.lerp(this.eye,t.y+1.63,1-Math.exp(-e*15))}this.sync(),this.target=this.aim(),this.audio.tick(this.e,t,this.yaw)}look(e,t){this.yaw-=e*.002,this.pitch=fa(this.pitch-t*.002,-1.48,1.48)}sync(){const e=this.e.camera;e.position.set(this.p.x-15,this.eye,this.p.z-17),e.rotation.set(this.pitch,this.yaw,0,"YXZ")}blocked(e,t,n){const i=this.p;for(const r of Gl){if(r.floor!==this.floor)continue;const s=r.axis==="x",o=s?i.z:i.x,l=(r.p-o)/((s?n:e)-o);if(!(l>.01&&l<.96))continue;const c=s?i.x+(e-i.x)*l:i.z+(n-i.z)*l;if(c<r.a||c>r.b)continue;const h=this.eye+(t-this.eye)*l;if(!r.ops.some(d=>d.a<c&&d.b>c&&d.y0<h&&d.y1>h))return!0}return!1}aim(){if(this.seated)return{label:()=>"Levantarse",action:()=>{const{x:r,y:s,z:o,yaw:l,pitch:c}=this.seated;this.p={x:r,y:s,z:o},this.yaw=l,this.pitch=c,this.seated=null,this.eye=s+1.63,this.sync()}};const e=this.p,t=this.e.camera.getWorldDirection(new I);let n=1/0,i;for(const r of this.targets){const[s,o,l]=r.at,c=new I(s-e.x,o-this.eye,l-e.z),h=c.length();if(h>r.r||Math.abs(o-this.eye)>2.1)continue;const d=c.normalize().dot(t);if(d<(r.door?.28:.65))continue;const u=h*(1.026-d)+(r.door&&d>.97?-.005:0);u<n&&!this.blocked(s,o,l)&&(n=u,i=r)}return i}use(){const e=this.aim();if(e){const t=!!this.seated;e.action(),t!==!!this.seated&&this.audio.play(this.seated?.x===22.09?"agua1":"seat",.3),this.e.invalidate()}}}let fi="p0_living",en="p0_living";const Lv=[["home","La villa"],["explore","Explorar 3D"],["walk","Pasear"],["tour","Tour"],["plans","Planos"],["gallery","Galería"],["brief","Proyecto"]],Ja=[18,1,5,14,17],Vu=[["day","Día","Sun"],["sunset","Atardecer","Sunset"],["blue","Hora azul","CloudMoon"],["night","Noche","Moon"]],vr=ue("#canvas"),ki=ue("#panel"),Sa=ue("#map"),Gu=a=>a.replace(/^[^A-Za-zÁÉÍÓÚ0-9]+/u,"");let at="home",Fi=0,us="Todas",_n=0,$l=!1,Y,$e,Eo,yn=!1,Tn=!1,fn="",xa=!1,ma="",cn=0,er=0,On=!1,Da=-1,Id=0,Lt="f0",Ea=!1,_a="p0_living";const Un=[0,3,4,5,2,1,6,8,9,10,11,12,13,14,15,16,17,18],Yl=a=>{document.body.dataset.mode=at=a,ue("#nav").innerHTML=ji(Lv,"go",a);for(const e of["home","gallery","plans","viewer","brief"])ue("#"+e).hidden=e!==a&&!(e==="viewer"&&["explore","walk","tour"].includes(a))};function Es(a){Fi=(a+Ja.length)%Ja.length;const e=nt[Ja[Fi]];ue("#counter").textContent=Rn(Fi+1),ue("#lines").innerHTML=Ja.map((n,i)=>`<button title="${nt[n].name}" aria-label="${nt[n].name}" data-page="${i}" class="${i===Fi?"selected":""}"></button>`).join("");const t=new Image;t.alt=e.name,t.onload=()=>{e===nt[Ja[Fi]]&&(ue("#cover").firstChild||t.classList.add("on"),ue("#cover").append(t),requestAnimationFrame(()=>t.classList.add("on")),setTimeout(()=>{if(t.isConnected)for(;t.previousElementSibling;)t.previousElementSibling.remove()},900))},t.src=e.file}Es(0);Yl("home");ue("#homes").innerHTML=[["-1","Club y deporte",8],["00","Vida en común",4],["+1","Estudios",12],["+2","Suite privada",14]].map(([a,e,t])=>`<button data-shot="${t}"><figure><img src="${nt[t].file}" loading="lazy" alt="${e}"></figure><span class="kicker">Planta ${a}</span><b>${e}</b></button>`).join("");ue("#discover").onclick=()=>ue("#story").scrollIntoView({behavior:"smooth"});ue("#allprompts").onclick=()=>Nu(nt.map(a=>a.name+`
`+window.VILLA_RENDER_PROMPTS[a.id]+`
`+window.VILLA_IMG2IMG_PROMPTS[a.id]).join(`

`));function Hu(){const a=["Todas",...new Set(nt.map(e=>e.category))];ue("#filters").innerHTML=ji(a.map(e=>[e,e]),"cat",us),ue("#galleryGrid").innerHTML=nt.map((e,t)=>us==="Todas"||us===e.category?`<button data-shot="${t}"><figure><img loading="lazy" src="${e.file}" alt="${e.name}"></figure><span><small>${Rn(t+1)}</small>${e.name}${He("ArrowUpRight")}</span></button>`:"").join(""),si()}function Ts(a,e=!1){$l=e,_n=(a+nt.length)%nt.length;const t=nt[_n];jl(`<div class="comparison"><img src="${t.file}" alt="${t.name}">${e?`<img id="compimg" src="${t.ref}" alt="Referencia 3D"><input type="range" id="reveal" min="0" max="100" aria-label="Comparar 3D e imagen"><b>${He("MoveHorizontal")}</b><span class="tag">Visor 3D</span><span class="tag">Render IA</span>`:""}</div>
 <div class="lightbar"><div class="actions"><button data-next="-1" aria-label="Anterior">${He("ChevronLeft")}</button>${Rn(_n+1)} / 24<button data-next="1" aria-label="Siguiente">${He("ChevronRight")}</button><strong>${t.name}</strong></div>
 <div class="actions">${[0,18,1,19].includes(_n)?'<button class="ghost" data-pair="'+([0,18].includes(_n)?"south":"pool")+'">'+([0,18].includes(_n)?"Día y noche":"Rojo y azul")+"</button>":""}<button class="ghost" id="compare">${He("MoveHorizontal")}${e?"Ocultar 3D":"Comparar"}</button>
 <button class="cream" data-view="${_n}">${He("Box")}Ver en 3D</button><button class="ghost" data-walk="${t.roomId==="ext_front"?"entry":t.camId==="p0_kitchen"?"p0_kitchen":t.roomId}">${He("Footprints")}Pasear</button></div></div>
 <details><summary>${t.category} &nbsp; · &nbsp; Ficha, descargas y prompts</summary><div>${t.desc}
 <div class="actions"><a download href="${t.file}">${He("Download")}Imagen</a><a download href="${t.ref}">${He("Download")}Ref. 3D</a><button data-copy="text">Prompt de texto</button><button data-copy="img">Prompt con referencia</button></div></div></details>`,"view"),e&&(ue("#reveal").oninput=n=>ue(".comparison").style.setProperty("--reveal",n.target.value+"%")),ue("#compare").onclick=()=>Ts(_n,!e)}function Wu(a){const e=Ma.length,t=(a+e)%e,n=Ma[t];jl(`<div class="comparison"><img src="./looks/full-${n.key}.jpg" alt="Mobiliario actual"><img id="compimg" src="./looks/base-${n.key}.jpg" alt="Mobiliario anterior">
 <input type="range" id="reveal" min="0" max="100" aria-label="Comparar mobiliario anterior y actual"><b>${He("MoveHorizontal")}</b>
 <span class="tag">Antes</span><span class="tag">Ahora</span></div>
 <div class="lightbar"><div class="actions"><button data-look="${t-1}" aria-label="Anterior">${He("ChevronLeft")}</button>${Rn(t+1)} / ${e}<button data-look="${t+1}" aria-label="Siguiente">${He("ChevronRight")}</button><strong>${n.label}</strong></div>
 <button class="cream" data-cam="${n.id}">${He("Box")}Ver en 3D</button></div>`,"view furnishing"),Ht.dataset.current=String(t),ue("#reveal").oninput=i=>ue(".comparison").style.setProperty("--reveal",i.target.value+"%")}async function Xu(){if(!yn){ue("#loader").hidden=!1;try{Eo??=fs(()=>import("./stage-Bhjesi7g.js"),__vite__mapDeps([0,1])).then(async({Stage:a})=>{Y=new a(vr),await Y.init(),$e=new Pv(Y),yn=!0,new URLSearchParams(location.search).has("test")&&Object.assign(window,{stage:Y,walk:$e,doors:Bn,rooms:Nt,shots:nt})}),await Eo}catch(a){throw console.error(a),Eo=null,Yl("home"),Vn("No se pudo iniciar el visor. Comprueba WebGL 2 y la aceleración gráfica."),a}finally{ue("#loader").hidden=!0}}}function ju(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Vn("Pantalla completa no disponible"))}ue("#full").onclick=ju;document.onfullscreenchange=()=>{ue("#full").innerHTML=He(document.fullscreenElement?"Minimize":"Maximize"),si()};ue("#sound").innerHTML=He("VolumeX");ue("#sound").onclick=async()=>{await Xu(),await $e.audio.toggle(),xa=$e.audio.enabled,$e.audio.show(!ue("#viewer").hidden),ue("#sound").innerHTML=He(xa?"Volume2":"VolumeX"),ue("#sound").title=xa?"Silenciar":"Activar sonido",si(),Vn(xa?"Sonido espacial activado":"Sonido desactivado")};function tr(){document.pointerLockElement&&document.exitPointerLock(),document.body.classList.remove("locked"),$e?.keys.clear()}function Sr(){fn="",ki.hidden=!0,ki.innerHTML=""}async function Ln(a,e){if(!Tn&&(tr(),Sr(),Ht.open&&Ht.close(),On=!1,window.scrollTo(0,0),a==="gallery"&&Hu(),a==="brief"&&Mv(e),Yl(a),ue("#nav .selected")?.scrollIntoView({block:"nearest",inline:"nearest"}),yn&&$e.audio.show(!ue("#viewer").hidden),!["home","gallery","brief"].includes(a))){if(await Xu(),at!==a)return;if(a==="plans"){hs();return}if(Y.walking=a==="walk",Y.resize(),Y.controls.enabled=a==="explore",Y.section(100,100),Y.floor("all"),at==="explore"){const t=typeof e=="number"?nt[e]:null;if(t&&(Y.state.blue=t.id==="r20",await Y.sky(t.time,!1)),at!==a)return;Y.cameraTo(t?.camId||e||"ext_front")}else at==="walk"?(Y.camera.fov=65,Y.camera.updateProjectionMatrix(),$e.go(e),Sa.hidden=!0,$e.step(0)):(br(0),On=!0);wn(),Y.invalidate()}}function br(a){cn=(a+Un.length)%Un.length,er=0;const e=nt[Un[cn]];Y.cameraTo(e.camId),Y.sky(e.time,!1),Y.state.blue=e.id==="r20",at==="tour"&&wn()}function wn(){const a=ue("#vui"),e=at==="tour",t=at==="walk",n=(r,s,o)=>`<button title="${o}" aria-label="${o}" data-panel="${r}" class="${r===fn?"selected":""}">${He(s)}</button>`,i=(r,s)=>`<div class="caption"><div class="kicker">${r}</div><strong id="here">${s}</strong></div>`;if(a.className=e?"tour":"",e){const r=nt[Un[cn]];a.innerHTML=i(Rn(cn+1)+" &nbsp; / &nbsp; "+Rn(Un.length)+" &nbsp; — &nbsp; "+r.category,r.name)+`<div class="dock"><button data-chapter="-1" title="Anterior">${He("ChevronLeft")}</button>
   <button id="pause" title="Reproducir o pausar">${He(On?"Pause":"Play")}</button><button data-chapter="1" title="Siguiente">${He("ChevronRight")}</button>
   <span class="sep"></span>${n("chapters","Grid2x2","Capítulos")}<button data-walk="${r.roomId==="ext_front"?"entry":r.camId==="p0_kitchen"?"p0_kitchen":r.roomId}">${He("Footprints")}Pasear</button></div><div class="tourProgress"><div></div></div><div id="curtain"></div>`,ue("#pause").onclick=()=>{On=!On,wn()}}else{const r=It(Y.view);a.innerHTML=i(t?"Paseo libre":$t[Y.zone]||"Vista 3D",t?$e.room?.short||"Exterior":Gu(r?.label||"Vista libre"))+`<div class="float">${n("places","Navigation","Ir a una estancia")}${n("furniture","Armchair","Mobiliario y materiales (B)")}${n("smart","SlidersHorizontal","Domótica y ambientes")}${n("windows","Blinds","Ventanas, persianas y cortinas (V)")}${t?n("map","Map","Minimapa (M)"):n("levels","Layers","Plantas y secciones")}${n("camera","Camera","Fotografía 4K")}${n("help","CircleHelp","Ayuda")}</div>`+(t?`<div class="dock"><button data-here="1">${He("Info")}Ficha</button><span class="sep"></span><button id="lock">${He("Footprints")}Clic para caminar</button><span class="sep"></span><button data-panel="help">WASD · Moverse &nbsp; E · Usar &nbsp; Esc · Salir</button></div>`:`<div class="dock">${ji(Vu,"time",Y.time)}<span class="sep"></span><button data-walk="${["drone","ext_front","ext_east","ext_west"].includes(Y.view)?"entry":Y.view==="p0_kitchen"?"p0_kitchen":r?.roomId||Nt.find(s=>s.camId===Y.view)?.id||nt.find(s=>s.camId===Y.view)?.roomId||"entry"}">${He("Footprints")}Entrar</button></div>`),t&&(ue("#lock").onclick=qu)}si()}function qu(){if(!(at!=="walk"||Ht.open||Tn)){Sr();try{vr.requestPointerLock()?.catch(()=>Vn("Mantén pulsado el ratón para mirar y usa WASD."))}catch{Vn("Arrastra para mirar")}}}let To="";function $u(){Sa.hidden||((To!==$e.floor||!Sa.firstChild)&&(To=$e.floor,Sa.replaceChildren(Wl(To,!1,null,!0)),ue("#map svg").insertAdjacentHTML("beforeend",'<g id="pin"><circle r="19" fill="#222f36" stroke="white" stroke-width="4"/><path d="M-9 8 L0 -13 9 8 0 5Z" fill="#fff"/></g>')),ue("#pin").setAttribute("transform",`translate(${40+$e.p.x*24} ${40+Math.min(34.85,$e.p.z)*24}) rotate(${-$e.yaw*180/Math.PI})`))}function va(a){if(a==="map"){Sa.hidden=!Sa.hidden,$u();return}if(fn===a){Sr(),wn();return}if(a==="mood"){const e=at==="walk"?$e.room?.id:It(Y.view)?.roomId||Nt.find(t=>t.camId===Y.view)?.id;en=e||"ext",fi=vl.some(([t])=>t===e)?e:"p0_living"}a==="windows"&&(ma=at==="walk"?$e.room?.id:It(Y.view)?.roomId||Nt.find(e=>e.camId===Y.view)?.id),fn=a,ki.hidden=!1,ki.scrollTop=0,jt(),wn()}function jt(){const a=Y.state,e=fn;let t="",n="";const i=c=>"<h4>"+c+"</h4>",r=(c,h,d,u=!1)=>'<div class="options '+(u?"list":"")+'">'+ji(c,h,d)+"</div>",s=(c,h,d)=>`<button data-toggle="${h}" class="${d?"selected":""}">${c}<small>${d?"SÍ":"NO"}</small></button>`,o=(c,h)=>`<select id="${c}" aria-label="${c}">${h.map(([d,u])=>`<option value="${d}">${u}</option>`).join("")}</select>`,l=(c,h,d,u=0,f=100)=>`<label>${h}<output id="${c}Value">${d}</output></label><input id="${c}" type="range" min="${u}" max="${f}" value="${d}">`;if(e==="places"){n="Estancias",t=at==="walk"?'<button class="cream" data-walk="entry">Volver a la entrada</button>':r([["ext_front","Sur"],["ext_pool","Norte"],["ext_east","Este"],["ext_west","Oeste"],["drone","Vista aérea"]],"cam",Y.view),at==="explore"&&(t+='<button class="cream go-furniture" data-panel="furniture">Mobiliario y materiales</button>'),at==="explore"&&(t+=i("Detalles de la casa")+r(bl.map(c=>[c.id,c.label]),"cam",Y.view,!0));for(const c of En)t+=i($t[c])+r(Nt.filter(h=>h.floor===c).map(h=>[h.id,h.short]),"room",$e?.p&&at==="walk"?$e.room?.id:null,!0);at==="explore"&&(t+=i("Encuadres")+r(Mr.filter(c=>!bl.includes(c)&&!Ma.includes(c)).map(c=>[c.id,Gu(c.label)]),"cam",Y.view,!0))}else if(e==="furniture"){n="Mobiliario";const c=Ma.findIndex(h=>h.id===Y.view);t=`<button class="cream look-change" data-look="${Math.max(0,c)}">Comparar antes y ahora</button>
    <div class="look-grid">${Ma.map(h=>{const[d,u]=h.label.split(" · ");return`<button data-cam="${h.id}" aria-pressed="${h.id===Y.view}"><img width="260" height="169" loading="lazy" src="./looks/full-${h.key}.jpg" alt=""><span><small>${d}</small>${u}</span></button>`}).join("")}</div>
    <p>Catálogo local con más de 130 modelos 3D (BlenderKit CC0, Poly Haven, Khronos) y texturas PBR 2K (ambientCG). <a href="./collection/CREDITOS.txt" target="_blank" rel="noopener">Autores y licencias</a></p>`}else if(e==="windows"){n="Ventanas y cortinas";const c=Y.models.animatedShades,h=Nt.filter(m=>Y.apertures.some(x=>x.room===m.id));h.some(m=>m.id===ma)||(ma="p0_living");const d=ma,u=Y.apertures.filter(m=>m.room===d),f=(m,x,g,p,w)=>`<button data-toggle="${x}" aria-pressed="${g}" class="${g?"selected":""}">${m}<small>${g?p:w}</small></button>`;t=o("estancia",h.map(m=>[m.id,$t[m.floor]+" · "+m.short])),u.some(m=>m.shades.length)&&(t+=i("Toda la estancia")+'<div class="options list">'+f("Persianas y cortinas","zone/"+d,u.every(m=>m.shades.every(x=>a.shades[x]??a.shade)),"Cerradas","Cerrar")+"</div>");for(const m of u){const x=m.sliding?"door/"+Bn.indexOf(m):"window/"+Y.windows.indexOf(m),g=u.filter(p=>p.face===m.face);t+=i(m.face+(g.length>1?" "+(g.indexOf(m)+1):"")+" · "+(m.b-m.a).toFixed(2).replace(".",",")+" m")+'<div class="options list">'+f(m.sliding?"Corredera":"Ventana",x,m.open,"Abierta","Cerrada")+m.shades.map(p=>f(c[p].kind==="blind"?"Persiana":"Cortina","shade/"+p,a.shades[p]??a.shade,"Cerrada","Abierta")).join("")+"</div>"}t+="<p>Al abrir una hoja se recogen sus persianas y cortinas. Al bajarlas, la hoja se cierra.</p>"}else if(e==="mood"){n="Luz y pantallas";const c=a.tvs[fi]??a.power.tv,h=a.tones[en]||J1,d=a.screens[fi]??a.screen;t='<button class="under" data-panel="smart">Volver a domótica</button>'+i("Iluminación por zona")+o("luzZona",[["ext","Fachada y jardín"],...Nt.map(u=>[u.id,u.short])])+'<div class="options list">'+s("Luz de esta zona","room/"+en,Y.roomLight(en))+'</div><div class="options tints">'+Object.entries(Au).map(([u,[f,m]])=>`<button data-tone="${u}" aria-pressed="${h.key===u}" class="${h.key===u?"selected":""}"><i style="background:${m}"></i>${f}</button>`).join("")+"</div>"+l("dimmer","Intensidad (%)",h.level,5,120)+i("Pantalla OLED")+o("pantalla",vl)+'<div class="options list">'+s("Televisor","tv/"+fi,c)+"</div>"+i("Arte en movimiento")+r(Y1,"program",d)+i("Fotografía")+r([["coast","Mediterráneo"],["18","Fachada"],["19","Piscina"],["20","Aérea"]],"program",d)+o("fotoTv",[["","Elegir otra foto de la galería"],...nt.map((u,f)=>[f,f+1+" · "+u.title])])+"<p>Cada pantalla guarda su selección durante la visita. Las escenas recuperan el color y la intensidad originales.</p>"}else if(e==="smart"){n="Domótica";const c=Y.models.animatedShades,h=[...new Set(c.map(d=>d.room))];t='<button class="cream" data-panel="mood">Luz y pantallas · T</button>'+i("Escenas")+r(Av.map((d,u)=>[u,d]),"scene",Da)+i("Luz natural")+r(Vu,"time",Y.time)+i("Mezcla de sonido")+'<button class="under" data-audio="1">'+(xa?"Silenciar":"Activar sonido espacial")+"</button>"+Object.entries({volume:"General",steps:"Pasos",effects:"Mecanismos y equipos",music:"Música",ambient:"Ambiente"}).map(([d,u])=>l("mix-"+d,u,$e.audio.gain[d])).join("")+i("Vivienda")+'<div class="options list">'+s("Iluminación general","lights",a.lights)+s("Cerrar persianas y cortinas","shade",c.every((d,u)=>a.shades[u]??a.shade))+s("Portón exterior abierto","gate",a.gate)+s("Garaje abierto","garage",a.garage)+s("Piscina en azul","blue",a.blue)+Object.entries(Bu).map(([d,u])=>s(u,d,a.power[d])).join("")+"</div>"+i("Todas las pantallas OLED")+r([["coast","Mediterráneo"],["18","Fachada"],["19","Piscina"],["20","Aérea"]],"channel",Object.values(a.screens).some(d=>d!==a.screen)?"":a.screen)+'<div class="options list">'+vl.map(([d,u])=>s("TV · "+u,"tv/"+d,a.tvs[d]??a.power.tv)).join("")+"</div>"+i("Iluminación por zona")+'<div class="options list">'+s("Fachada y jardín","room/ext",Y.roomLight("ext"))+Nt.map(d=>s(d.short,"room/"+d.id,Y.roomLight(d.id))).join("")+"</div>"+i("Cerrar por estancia")+'<div class="options list">'+h.map(d=>s(ct(d).short,"zone/"+d,c.every((u,f)=>u.room!==d||(a.shades[f]??a.shade)))).join("")+"</div>"+i("Persianas y cortinas")+'<div class="options list">'+Y.models.animatedShades.map((d,u)=>s((d.kind==="blind"?"Persiana":"Cortina")+" "+(u+1)+" · "+ct(d.room).short,"shade/"+u,a.shades[u]??a.shade)).join("")+"</div>"+i("Abrir o cerrar")+'<div class="options list">'+Bn.map((d,u)=>s(($t[d.floor]||"Calle")+" · "+d.label+" "+(u+1),"door/"+u,d.open)).join("")+"</div>"}else if(e==="levels")n="Arquitectura",t=r([["all","Villa completa"],...["roof",...En].map(c=>[c,$t[c]])],"level",Y.zone)+i("Secciones")+l("clipX","Oeste a este",Y.clip[0],1)+l("clipZ","Norte a sur",Y.clip[1],1)+'<button class="under" data-level="all">Restablecer vista</button>';else if(e==="camera")n="Fotografía",t=l("lens","Campo de visión",Math.round(Y.camera.fov),28,86)+i("Captura instantánea")+r([["hd","HD"],["4k","4K PNG"]],"snap")+i("Trazado de rayos · 4K")+"<p>Rebotes físicos (6), conservación de madera real y filtro bilateral antirruido. Usa 8 para probar encuadre y 32–96 para fotografía final. Pulsa Esc para cancelar.</p>"+o("samples",[[8,"8 muestras · Prueba rápida"],[32,"32 muestras · Estándar + Denoiser"],[96,"96 muestras · Alta calidad"]])+'<div class="options list">'+s("Reducción de ruido (Denoiser)","denoise",Y.denoise!==!1)+'</div><progress id="photoProgress" max="1" value="0"></progress><p id="stat"></p><button class="cream" id="trace">Renderizar y descargar</button>';else if(e==="chapters")n="Capítulos",t=r(Un.map((c,h)=>[h,Rn(h+1)+" · "+nt[c].name]),"route",cn,!0);else{n="Controles";const c=[["performance","Rendimiento (PCs modestos)"],["high","Alto"],["ultra","Ultra (RTX 3090)"],["cinematic","Cinemático"],["photo","Fotografía 4K"]];t='<p>En Explorar, arrastra para girar, usa el botón derecho para desplazar y la rueda para acercarte.</p><div class="help">'+[["WASD","Caminar"],["Mayús","Andar rápido"],["Ratón","Mirar"],["E","Usar o levantarse"],["V","Ventanas y cortinas"],["T","Luz y pantallas"],["B","Mobiliario y materiales"],["M","Minimapa"],["R","Volver a la entrada"],["F","Pantalla completa"],["Esc","Liberar ratón"]].map(([h,d])=>"<p><kbd>"+h+"</kbd>"+d+"</p>").join("")+'</div><p>En Pasear, mira hacia una puerta, mueble o aparato y pulsa E cuando aparezca la acción. Sube por el tramo izquierdo de la escalera y gira en el rellano.</p><button class="cream" data-walk="entry">Volver a la calle</button>'+i("Perfil gráfico")+r(c,"profile",Y.profile,!0)+'<p><b>Rendimiento</b> asegura fluidez en PCs modestos; <b>Ultra</b> activa MSAA 2× y GTAO a >60 FPS en RTX 3090.</p><div class="options list">'+s("Oclusión y resplandor","post",Y.post)+"</div>"}if(ki.innerHTML=`<button class="round close" aria-label="Cerrar panel" data-panel="${fn}">${He("X")}</button><h3>${n}</h3>${t}`,e==="windows"&&(ue("#estancia").value=ma,ue("#estancia").onchange=c=>{ma=c.target.value,jt()}),e==="mood"){ue("#luzZona").value=en,ue("#pantalla").value=fi,ue("#luzZona").onchange=h=>{en=h.target.value,jt()},ue("#pantalla").onchange=h=>{fi=h.target.value,jt()};const c=a.screens[fi]??a.screen;nt[c]&&(ue("#fotoTv").value=c),ue("#fotoTv").onchange=h=>{h.target.value!==""&&Yu(h.target.value)}}e==="camera"&&(ue("#trace").onclick=c=>{c.stopPropagation(),Ju("trace")});for(const c of ki.querySelectorAll("input[type=range]"))c.oninput=()=>{if(ue("#"+c.id+"Value").textContent=c.value,c.id.startsWith("mix-"))$e.audio.setVolume(c.id.slice(4),+c.value);else if(c.id==="dimmer"){Y.tint(en,a.tones[en]?.key||"original",+c.value),a.lamps[en]=!0,Da=-1;const h=ki.querySelector('[data-toggle="room/'+en+'"]');h.classList.add("selected"),h.querySelector("small").textContent="SÍ"}else c.id==="lens"?(Y.camera.fov=+c.value,Y.camera.updateProjectionMatrix()):Y.section(ue("#clipX").value,ue("#clipZ").value)};si()}async function Yu(a){const e=fi;Y.state.tvs[e]=!0,Da=-1;try{await Y.setScreen(a,nt[a]?.file,e)}catch{Vn("No se pudo abrir la fotografía")}fn&&jt()}function Iv(a){const e=Y.state,[t,n]=a.split("/");if(t==="post")Y.post=!Y.post;else if(t==="denoise")Y.denoise=Y.denoise===!1;else if(t==="tv"&&n)e.tvs[n]=!(e.tvs[n]??e.power.tv);else if(t==="tv")e.tvs={},e.power.tv=!e.power.tv;else if(t==="room")e.lamps[n]=!Y.roomLight(n);else if(t==="zone"){const i=Y.models.animatedShades,r=i.every((s,o)=>s.room!==n||(e.shades[o]??e.shade));i.forEach((s,o)=>{s.room===n&&Y.setShade(o,!r)})}else if(t==="door")Y.setDoor(Bn[n],!Bn[n].open);else if(t==="window")Y.setDoor(Y.windows[n],!Y.windows[n].open);else if(t==="shade"&&n)Y.setShade(+n,!(e.shades[n]??e.shade));else if(t==="shade"){if(e.shade=!Y.models.animatedShades.every((i,r)=>e.shades[r]??e.shade),e.shades={},e.shade)for(const i of Y.apertures)i.shades.length&&Y.setDoor(i,!1)}else a in e.power?e.power[a]=!e.power[a]:(e[a]=!e[a],a==="lights"&&(e.lamps={}));Da=-1,Y.invalidate(),jt()}let vi=1,Bi=0,Vi=0;function hs(){const a=ue("#plans"),e=Lt==="grid",t=Lt==="roof",n=e?En:[Lt],i=Lt==="plot"?"f0":Lt,r=Nt.filter(f=>f.floor===i),s=ct(_a),o=s&&nt.findIndex(f=>f.id===s.renderId),l=Lt==="plot"?0:r.filter(f=>!f.isExt).reduce((f,m)=>f+ai(m),0),c=f=>f.toLocaleString("es-ES",{maximumFractionDigits:2}),h=ai;a.innerHTML=`<div class="row"><h2>Planos <em>de planta</em></h2><div class="actions">
 <button class="pill ${Ea?"":"selected"}" data-style="home">Amueblado</button><button class="pill ${Ea?"selected":""}" data-style="technical">Técnico</button>
 <button class="pill" data-export="svg">${He("Download")} SVG</button><button class="pill" data-export="pdf">${He("Download")} PDF</button></div></div>
 <div class="tabs">${ji(["plot",...En,"roof","grid"].map(f=>[f,$t[f]]),"floor",Lt)}</div>
 <div class="planArea"><div id="board" class="${e?"grid":""}"></div><div id="zoom"><button data-zoom="1.25" title="Ampliar">${He("Plus")}</button><button data-zoom=".8" title="Reducir">${He("Minus")}</button><button data-zoom="0" title="Centrar">${He("RotateCcw")}</button></div>
 <aside id="planInfo">${s?`
 <img src="${o>=0?nt[o].file:"./refs/"+s.id+".jpg"}" alt="">
 <div class="kicker">${$t[s.floor]} &nbsp; / &nbsp; ${c(h(s))} m²</div>
 <h3>${s.name}</h3>
 <p>${s.summary.replace(/^[\d,.]+ m²( ampliados)?[ :,]*/,"").replace(/^./,f=>f.toUpperCase())}</p>
 <div class="actions"><button class="ink" data-cam="${s.camId}">${He("Box")}Ver 3D</button><button class="under" data-walk="${s.id}">Pasear ${He("Footprints")}</button><button class="under" data-spec="${s.id}">Ficha</button>${o>=0?`<button data-shot="${o}" class="under">Ver render</button>`:""}</div>`:`<img src="${nt[20].file}" alt="Vista aérea"><div class="kicker">Villa Sitges Voladizo</div><h3>${$t[Lt]}</h3>
 <p>${t?"Cubierta blanca con dos filas de siete paneles fotovoltaicos. La pérgola de lamas se abre sobre el solárium este.":e?"Selecciona una estancia para abrir su planta y entrar en el visor.":"Jardín norte con piscina, porche y jacuzzi. La entrada peatonal y el acceso al garaje dan a la calle sur."}</p>
 <button class="ink" data-level="${t?"roof":"all"}">Explorar en 3D</button>`}
 <small>${l>0?"Suma de zonas interiores de la planta, incluida la escalera · "+c(l)+" m². ":""}Medidas de modelo orientativas. Plano conceptual.</small></aside></div>`;const d=ue("#board");for(const f of n)d.append(Wl(f,Ea,_a));let u;d.onwheel=f=>{f.preventDefault(),Ku(f.deltaY>0?.89:1.12)},d.onpointerdown=f=>{u={x:f.clientX-Bi,y:f.clientY-Vi,start:f.clientX,startY:f.clientY}},d.onpointermove=f=>{!u||!f.buttons||vi<=1||(Bi=f.clientX-u.x,Vi=f.clientY-u.y,Ml())},d.onpointerup=f=>{u&&Math.hypot(u.start-f.clientX,u.startY-f.clientY)>5&&(d.dataset.pin="yes"),u=null},d.onclick=f=>{d.dataset.pin&&(delete d.dataset.pin,f.stopPropagation())},d.onkeydown=f=>{f.key==="Enter"&&f.target.dispatchEvent(new MouseEvent("click",{bubbles:!0}))},Ml(),si()}function Ku(a){vi=a?Math.max(1,Math.min(5,vi*a)):1,vi===1&&(Bi=Vi=0),Ml()}function Ml(){for(const a of rv("#board>svg"))a.style.transform=`translate(${Bi}px,${Vi}px) scale(${vi})`}async function Dv(a){const e=Lt==="grid"&&a==="pdf"?["plot",...En,"roof"]:Lt==="grid"?En:[Lt],t=n=>{const i=Wl(n,Ea);return i.setAttribute("width",800),i.setAttribute("height",896),i};if(a==="svg"){let n=t(e[0]);e.length>1&&(n=document.createElementNS("http://www.w3.org/2000/svg","svg"),n.setAttribute("viewBox","0 0 1600 1792"),e.forEach((i,r)=>{const s=t(i);s.setAttribute("x",r%2*800),s.setAttribute("y",Math.floor(r/2)*896),n.append(s)})),ql("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(n)),"Villa-"+Lt+".svg")}else{const{jsPDF:n}=await fs(async()=>{const{jsPDF:r}=await import("./jspdf.es.min-B4z1mOnW.js").then(s=>s.j);return{jsPDF:r}},[]);await fs(()=>import("./svg2pdf.es.min-CxA532dZ.js"),__vite__mapDeps([2,3,4]));const i=new n({orientation:"portrait",unit:"mm",format:"a3"});for(const[r,s]of e.entries()){r&&i.addPage();const o="#785337",l="#242923",c=En.includes(s)?(Ia(s)>0?"+":"")+Ia(s).toFixed(2).replace(".",",")+" m":s==="roof"?"+10,45 m":"1.020 m²";i.setTextColor(o),i.setFont("helvetica","bold"),i.setFontSize(10),i.text("VILLA SITGES    /    VOLADIZO",15.17,14),i.text((Ea?"TÉCNICO":"AMUEBLADO")+"     /     "+Rn(r+1)+"   DE   "+Rn(e.length),281.83,14,{align:"right"}),i.setFont("times","normal"),i.setTextColor(l),i.setFontSize(27),i.text($t[s],15.17,26),i.setFont("helvetica","normal"),i.setFontSize(13),i.text(c,281.83,26,{align:"right"}),i.setLineWidth(.25),i.setDrawColor("#baa78d"),i.line(15.17,30,281.83,30);const h=t(s);i.saveGraphicsState(),await i.svg(h,{x:15.167,y:34,width:800/3,height:896/3}),i.restoreGraphicsState(),i.setLineWidth(.18),i.setLineDashPattern([],0);const d=Nt.filter(f=>f.floor===(s==="plot"?"f0":s)&&(s!=="plot"||f.isExt));i.setFont("helvetica","bold"),i.setFontSize(10),i.setTextColor(o),i.text(s==="roof"?"CUBIERTA SOLAR":s==="plot"?"ZONAS EXTERIORES":"SUPERFICIES DEL MODELO",15.17,342),i.setFont("helvetica","normal"),i.setTextColor(l),i.setFontSize(10),s==="roof"&&i.text("Dos filas de siete paneles fotovoltaicos. Pérgola de lamas sobre el solárium este.",15.17,352),d.forEach((f,m)=>{const x=15.17+m%3*91.5,g=352+Math.floor(m/3)*8.5;i.text(f.short,x,g),i.text(ai(f).toFixed(2).replace(".",",")+" m²",x+83.4,g,{align:"right"}),i.setDrawColor("#ded7c9"),i.line(x,g+2.55,x+83.4,g+2.55)});const u={"f-1":"Sala técnica a -4,35 m bajo el vaso. El acceso escalonado salva 1,35 m desde el gimnasio.",f0:"Cocina, comedor y salón forman un único ambiente. La piscina incluye el jacuzzi.",f1:"El balcón norte comunica con gaming e invitados. El baño privado queda entre ambas estancias.",f2:"El dormitorio se abre al este. El paño norte es ciego y las dos puertas del sur flanquean el cabecero.",plot:"La línea de fachada se refiere a la planta baja. Acceso peatonal y de vehículos desde la calle sur.",roof:"La geometría de cubierta es orientativa. Confirmar sombras y espacios de mantenimiento."}[s];i.text(u,15.17,390),i.setDrawColor("#baa78d"),i.line(15.17,396,281.83,396),i.setFontSize(9),i.setTextColor(o),i.text("Plano conceptual   /   Medidas orientativas en metros",15.17,404),i.text("Escala gráfica   /   A3 sin ajustar   /   1 : 125",281.83,404,{align:"right"})}i.save("Villa-"+Lt+".pdf")}}let nr=!1;async function Ju(a){if(Tn){nr=!0;return}Tn=!0,nr=!1,Y.controls.enabled=!1;const e=ue("#stat"),t=ue("#trace"),n=ue("#photoProgress");try{a==="trace"&&(t.textContent="Cancelar"),e.textContent="Preparando la captura…";const{capture:i}=await fs(async()=>{const{capture:s}=await import("./photo-CSiCXu6D.js");return{capture:s}},[]),r=await i(Y,a,+ue("#samples").value,(s,o)=>{e.textContent=o,n.value=s},()=>nr,{denoise:Y.denoise!==!1});if(r&&!nr){const s=URL.createObjectURL(r);ql(s,"Villa-Sitges-"+a+".png"),setTimeout(()=>URL.revokeObjectURL(s),4e4),e.textContent="Captura guardada",n.value=1}else e.textContent="Captura cancelada",n.value=0}catch(i){console.error(i),e.textContent="Render no disponible. Usa la captura instantánea 4K."}finally{Y.resize(),Y.controls.enabled=at==="explore",Y.invalidate(),t.textContent="Renderizar y descargar",Tn=!1}}document.addEventListener("click",async a=>{const e=a.target.closest("button,[data-room]");if(!e||Tn)return;const t=e.dataset;if(t.pair||t.spec)await Ln("brief",t.pair||t.spec);else if(t.specplan)_a=t.specplan,Lt=ct(_a).floor,vi=1,Bi=Vi=0,await Ln("plans");else if(t.here)await Ln("brief",$e.room?.id);else if(t.go)await Ln(t.go);else if(t.slide)Es(Fi+ +t.slide);else if(t.page)Es(+t.page);else if(t.look!==void 0)Wu(+t.look);else if(t.shot)Ts(+t.shot);else if(t.next)Ts(_n+ +t.next,$l);else if(t.cat)us=t.cat,Hu();else if(t.copy)await Nu((t.copy==="img"?window.VILLA_IMG2IMG_PROMPTS:window.VILLA_RENDER_PROMPTS)[nt[_n].id]),e.textContent="Copiado";else if(t.walk)await Ln("walk",t.walk);else if(t.view)await Ln("explore",+t.view);else if(t.cam)await Ln("explore",t.cam);else if(t.audio)await ue("#sound").onclick(),jt();else if(t.panel)va(t.panel);else if(t.scene)Cv(Y,+t.scene),Da=+t.scene,jt(),wn();else if(t.tone)Y.state.lamps[en]=!0,Da=-1,Y.tint(en,t.tone,Y.state.tones[en]?.level||100),jt();else if(t.program)await Yu(t.program);else if(t.channel)await Y.setScreen(t.channel,nt[t.channel]?.file),fn&&jt();else if(t.time)Y.sky(t.time),wn(),fn&&jt();else if(t.toggle)Iv(t.toggle);else if(t.level){at!=="explore"&&await Ln("explore");const n=t.level==="roof"?10.45:Ia(t.level);t.level==="all"?(Y.cameraTo("ext_front"),Y.section(100,100)):(Y.cameraTo({id:"drone",pos:[15,n+34,22],target:[15,n,17]}),Y.floor(t.level)),wn(),fn&&jt()}else if(t.room){const n=ct(t.room);at==="plans"?(Lt==="grid"&&(Lt=n.floor,vi=1,Bi=Vi=0),_a=t.room,hs()):at==="walk"?Ln("walk",t.room):Ln("explore",n.camId)}else t.floor?(Lt=t.floor,_a={"f-1":"bm_games",f0:"p0_living",f1:"p1_gaming",f2:"p2_master"}[Lt],vi=1,Bi=Vi=0,hs()):t.style?(Ea=t.style==="technical",hs()):t.export?Dv(t.export):t.zoom?Ku(+t.zoom):t.chapter?br(cn+ +t.chapter):t.route?(Sr(),br(+t.route)):t.snap?Ju(t.snap):t.profile&&(Y.setProfile(t.profile),t.profile==="photo"?(va("camera"),Vn("Perfil Fotografía 4K listo para trazar rayos")):(jt(),Vn("Perfil gráfico: "+t.profile.toUpperCase())))});vr.onclick=()=>{at==="walk"&&!document.pointerLockElement&&qu()};document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",!!document.pointerLockElement),$e?.keys.clear()});window.addEventListener("mousemove",a=>{at==="walk"&&yn&&!Tn&&(document.pointerLockElement===vr||a.target===vr&&a.buttons)&&$e.look(a.movementX,a.movementY)});window.addEventListener("keydown",a=>{const e=a.code;if(Ht.open){if(Ht.classList.contains("furnishing")){a.target.id!=="reveal"&&["ArrowLeft","ArrowRight"].includes(e)&&Wu(+Ht.dataset.current+(e==="ArrowRight"?1:-1));return}Ht.classList.contains("view")&&a.target.id!=="reveal"&&["ArrowLeft","ArrowRight"].includes(e)&&Ts(_n+(e==="ArrowRight"?1:-1),$l);return}if(a.key==="Escape"){Tn?nr=!0:fn?(Sr(),wn()):tr();return}if(!(Tn||a.target.matches("input,textarea,select")||a.ctrlKey||a.altKey||a.metaKey)){if(e==="KeyF"&&!a.repeat&&ju(),at==="home"&&["ArrowLeft","ArrowRight"].includes(e)&&Es(Fi+(e==="ArrowRight"?1:-1)),at==="tour"&&yn&&(e==="Space"&&(a.preventDefault(),On=!On,wn()),["ArrowLeft","ArrowRight"].includes(e)&&br(cn+(e==="ArrowRight"?1:-1))),e==="KeyB"&&!a.repeat&&yn&&["walk","explore"].includes(at)){tr(),va("furniture");return}if(e==="KeyT"&&!a.repeat&&yn&&["walk","explore"].includes(at)){tr(),va("mood");return}if(e==="KeyV"&&!a.repeat&&yn&&["walk","explore"].includes(at)){tr(),va("windows");return}at!=="walk"||!yn||!$e.p||($e.keys.add(e),!a.repeat&&(e==="KeyM"&&va("map"),e==="KeyE"&&($e.use(),fn&&jt()),e==="KeyR"&&($e.go("entry"),Vn("De vuelta en la entrada"))))}});window.addEventListener("keyup",a=>$e?.keys.delete(a.code));document.addEventListener("visibilitychange",()=>$e?.audio.show(!document.hidden&&!ue("#viewer").hidden));window.addEventListener("blur",()=>$e?.keys.clear());window.addEventListener("resize",()=>{yn&&!Tn&&Y.resize()});function Zu(a){requestAnimationFrame(Zu);const e=Math.min(.09,(a-Id)*.001);if(Id=a,!(!yn||Tn||ue("#viewer").hidden||document.hidden)){if(at==="walk"&&$e.p){$e.step(e);const t=ue("#here"),n=$e.room?.short||"Exterior";t&&t.textContent!==n&&(t.textContent=n),ue("#hint").hidden=!$e.target,$e.target&&ue("#hint").textContent!=="E"+$e.target.label()&&(ue("#hint").innerHTML="<kbd>E</kbd>"+$e.target.label()),$u()}else if(at==="tour"&&ue(".tourProgress")){On&&(er+=e),er>7.5&&(cn===Un.length-1?(On=!1,er=7.5,wn()):br(cn+1));const t=er/7.5,n=It(nt[Un[cn]].camId),i=t*t*(3-2*t);Y.camera.fov=(n.fov||56)-6*i,Y.camera.updateProjectionMatrix(),Y.camera.position.set(n.pos[0]-15+.16*i,n.pos[1]-.08*i,n.pos[2]-17),Y.camera.lookAt(n.target[0]-15,n.target[1],n.target[2]-17),ue(".tourProgress div").style.width=100*(cn+t)/Un.length+"%",ue("#curtain").style.opacity=On?Math.max(0,1-t*15,cn===Un.length-1?0:1-(1-t)*15):0}else at==="explore"&&Y.controls.update();!$e?.p&&at==="walk"||(at!=="walk"&&xa&&$e.audio.tick(Y,{x:Y.camera.position.x+15,y:Y.camera.position.y-1.6,z:Y.camera.position.z+17},Y.camera.rotation.y),Y.update(e,a*.001),Y.draw())}}requestAnimationFrame(Zu);si();export{Wf as $,jv as A,Ot as B,Ze as C,sb as D,An as E,jp as F,$v as G,eu as H,qv as I,Yv as J,Kv as K,za as L,Zv as M,wr as N,wt as O,rb as P,Ua as Q,Fo as R,tn as S,Fv as T,Hr as U,le as V,an as W,ls as X,yu as Y,Qd as Z,eb as _,hn as a,_u as a$,ps as a0,fl as a1,Zd as a2,Ut as a3,Ms as a4,ys as a5,Ls as a6,st as a7,bi as a8,Ps as a9,Ni as aA,gh as aB,bh as aC,Mh as aD,uh as aE,tu as aF,ur as aG,cr as aH,dn as aI,Fn as aJ,Jv as aK,mt as aL,Lh as aM,Ih as aN,Dh as aO,Nh as aP,Oh as aQ,Fh as aR,Uh as aS,lt as aT,ht as aU,qt as aV,En as aW,Tt as aX,xr as aY,Zf as aZ,Nt as a_,Si as aa,ri as ab,gb as ac,xu as ad,Bn as ae,Cs as af,pa as ag,zn as ah,yr as ai,au as aj,Rs as ak,rc as al,Uo as am,hb as an,Nv as ao,Uv as ap,db as aq,As as ar,Di as as,kn as at,Ff as au,yi as av,Na as aw,ni as ax,cb as ay,Qv as az,kv as b,ep as b0,gu as b1,mu as b2,Kn as b3,up as b4,pu as b5,nn as b6,Gl as b7,Wv as b8,Ss as b9,Fd as bA,Ll as bB,Pl as bC,Rl as bD,Cl as bE,Al as bF,je as bG,Nl as bH,Ul as bI,Bv as bJ,xi as bK,ba as bL,Ov as bM,mb as ba,e_ as bb,tb as bc,Sn as bd,Gv as be,Ia as bf,fb as bg,dh as bh,iu as bi,Gi as bj,ib as bk,It as bl,K1 as bm,Y1 as bn,pb as bo,J1 as bp,Ol as bq,sd as br,fs as bs,ub as bt,bn as bu,Yt as bv,Sl as bw,El as bx,lr as by,Od as bz,zv as c,ob as d,Ra as e,ab as f,Qe as g,I as h,zc as i,nb as j,lb as k,Xv as l,mi as m,Fs as n,kh as o,kt as p,sn as q,zo as r,Mn as s,Jf as t,Ei as u,Kf as v,Ip as w,Zn as x,jd as y,gt as z};
