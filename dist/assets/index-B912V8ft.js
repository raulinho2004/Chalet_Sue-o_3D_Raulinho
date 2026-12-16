const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/stage-CenBGGoN.js","assets/Pass-D5a0WwO6.js","assets/svg2pdf.es.min-p-wjXMA-.js","assets/_commonjsHelpers-Cpj98o6Y.js","assets/jspdf.es.min-B-tBUbdD.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();const ah="modulepreload",rh=function(i){return"/"+i},Ql={},os=function(e,t,n){let a=Promise.resolve();if(t&&t.length>0){let l=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),o=s?.nonce||s?.getAttribute("nonce");a=l(t.map(c=>{if(c=rh(c),c in Ql)return;Ql[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":ah,h||(u.as="script"),u.crossOrigin="",u.href=c,o&&u.setAttribute("nonce",o),document.head.appendChild(u),h)return new Promise((f,m)=>{u.addEventListener("load",f),u.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};const vl="181",Iv={ROTATE:0,DOLLY:1,PAN:2},Dv={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sh=0,ec=1,oh=2,Cd=1,lh=2,jn=3,mi=0,jt=1,qn=2,Jn=0,ma=1,tc=2,nc=3,ic=4,ch=5,Ci=100,dh=101,uh=102,hh=103,fh=104,ph=200,mh=201,gh=202,xh=203,yo=204,Mo=205,_h=206,vh=207,bh=208,yh=209,Mh=210,Sh=211,Eh=212,Th=213,wh=214,So=0,Eo=1,To=2,ba=3,wo=4,Ao=5,Ro=6,Co=7,Pd=0,Ah=1,Rh=2,hi=0,Ch=1,Ph=2,Lh=3,Ih=4,Dh=5,Nh=6,Uh=7,ac="attached",Oh="detached",Ld=300,ya=301,Ma=302,Po=303,Lo=304,bs=306,Io=1e3,_n=1001,Do=1002,tn=1003,Fh=1004,yr=1005,Ot=1006,Is=1007,di=1008,Nv=1008,Dn=1009,Id=1010,Dd=1011,ir=1012,bl=1013,Fi=1014,vn=1015,Ca=1016,yl=1017,Ml=1018,ar=1020,Nd=35902,Ud=35899,Od=1021,Fd=1022,sn=1023,rr=1026,sr=1027,Sl=1028,El=1029,Tl=1030,wl=1031,Al=1033,Qr=33776,es=33777,ts=33778,ns=33779,No=35840,Uo=35841,Oo=35842,Fo=35843,zo=36196,Bo=37492,ko=37496,Vo=37808,Go=37809,Ho=37810,Wo=37811,Xo=37812,jo=37813,qo=37814,$o=37815,Yo=37816,Ko=37817,Jo=37818,Zo=37819,Qo=37820,el=37821,tl=36492,nl=36494,il=36495,al=36283,rl=36284,sl=36285,ol=36286,ls=2300,ll=2301,Ds=2302,rc=2400,sc=2401,oc=2402,zh=2500,Uv=0,Ov=1,Fv=2,Bh=3200,kh=3201,Rl=0,Vh=1,ci="",Zt="srgb",Sa="srgb-linear",cs="linear",ht="srgb",Hi=7680,lc=519,Gh=512,Hh=513,Wh=514,zd=515,Xh=516,jh=517,qh=518,$h=519,cl=35044,cc="300 es",Pn=2e3,ds=2001;function Bd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){const i=or("canvas");return i.style.display="block",i}const dc={};function us(...i){const e="THREE."+i.shift();console.log(e,...i)}function Pe(...i){const e="THREE."+i.shift();console.warn(e,...i)}function Ye(...i){const e="THREE."+i.shift();console.error(e,...i)}function lr(...i){const e=i.join(" ");e in dc||(dc[e]=!0,Pe(...i))}function Kh(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}class ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const a=n[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uc=1234567;const Za=Math.PI/180,Ea=180/Math.PI;function on(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Fe(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e){return(i%e+e)%e}function Jh(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function Zh(i,e,t){return i!==e?(t-i)/(e-i):0}function Qa(i,e,t){return(1-t)*i+t*e}function Qh(i,e,t,n){return Qa(i,e,1-Math.exp(-t*n))}function ef(i,e=1){return e-Math.abs(Cl(i,e*2)-e)}function tf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function nf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function af(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rf(i,e){return i+Math.random()*(e-i)}function sf(i){return i*(.5-Math.random())}function of(i){i!==void 0&&(uc=i);let e=uc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lf(i){return i*Za}function cf(i){return i*Ea}function df(i){return(i&i-1)===0&&i!==0}function uf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ff(i,e,t,n,a){const r=Math.cos,s=Math.sin,o=r(t/2),l=s(t/2),c=r((e+n)/2),h=s((e+n)/2),d=r((e-n)/2),u=s((e-n)/2),f=r((n-e)/2),m=s((n-e)/2);switch(a){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const dl={DEG2RAD:Za,RAD2DEG:Ea,generateUUID:on,clamp:Fe,euclideanModulo:Cl,mapLinear:Jh,inverseLerp:Zh,lerp:Qa,damp:Qh,pingpong:ef,smoothstep:tf,smootherstep:nf,randInt:af,randFloat:rf,randFloatSpread:sf,seededRandom:of,degToRad:lf,radToDeg:cf,isPowerOfTwo:df,ceilPowerOfTwo:uf,floorPowerOfTwo:hf,setQuaternionFromProperEuler:ff,normalize:ct,denormalize:mn};class se{constructor(e=0,t=0){se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*a+e.x,this.y=r*a+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pa{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,s,o){let l=n[a+0],c=n[a+1],h=n[a+2],d=n[a+3],u=r[s+0],f=r[s+1],m=r[s+2],x=r[s+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o>=1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*x;g<0&&(u=-u,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){const E=Math.acos(g),_=Math.sin(E);p=Math.sin(p*E)/_,o=Math.sin(o*E)/_,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+x*o;const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,a,r,s){const o=n[a],l=n[a+1],c=n[a+2],h=n[a+3],d=r[s],u=r[s+1],f=r[s+2],m=r[s+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(a/2),d=o(r/2),u=l(n/2),f=l(a/2),m=l(r/2);switch(s){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(s-a)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(a+s)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(a+s)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(s-a)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+a*c-r*l,this._y=a*h+s*l+r*o-n*c,this._z=r*h+s*c+n*l-a*o,this._w=s*h-n*o-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,a=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,r=-r,s=-s,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*n),h=2*(o*t-r*a),d=2*(r*n-s*t);return this.x=t+l*c+s*d-o*h,this.y=n+l*h+o*c-r*d,this.z=a+l*d+r*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-n*l,this.z=n*o-a*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ns.copy(this).projectOnVector(e),this.sub(Ns)}reflect(e){return this.sub(Ns.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ns=new I,hc=new Pa;class We{constructor(e,t,n,a,r,s,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,l,c)}set(e,t,n,a,r,s,o,l,c){const h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=a[0],g=a[3],p=a[6],E=a[1],_=a[4],y=a[7],v=a[2],b=a[5],A=a[8];return r[0]=s*x+o*E+l*v,r[3]=s*g+o*_+l*b,r[6]=s*p+o*y+l*A,r[1]=c*x+h*E+d*v,r[4]=c*g+h*_+d*b,r[7]=c*p+h*y+d*A,r[2]=u*x+f*E+m*v,r[5]=u*g+f*_+m*b,r[8]=u*p+f*y+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*r*h+n*o*l+a*r*c-a*s*l}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*s-o*c,u=o*l-h*r,f=c*r-s*l,m=t*d+n*u+a*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(a*c-h*n)*x,e[2]=(o*n-a*s)*x,e[3]=u*x,e[4]=(h*t-a*l)*x,e[5]=(a*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(s*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,s,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Us.makeScale(e,t)),this}rotate(e){return this.premultiply(Us.makeRotation(-e)),this}translate(e,t){return this.premultiply(Us.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Us=new We,fc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pf(){const i={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===ht&&(a.r=Zn(a.r),a.g=Zn(a.g),a.b=Zn(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ht&&(a.r=ga(a.r),a.g=ga(a.g),a.b=ga(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ci?cs:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return lr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return lr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sa]:{primaries:e,whitePoint:n,transfer:cs,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:fc,fromXYZ:pc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}const it=pf();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ga(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wi;class mf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wi===void 0&&(Wi=or("canvas")),Wi.width=e.width,Wi.height=e.height;const a=Wi.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=Wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=Zn(r[s]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gf=0;class Pl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(Os(a[s].image)):r.push(Os(a[s]))}else r=Os(a);n.url=r}return t||(e.images[this.uuid]=n),n}}function Os(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let xf=0;const Fs=new I;class Dt extends ki{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=_n,a=_n,r=Ot,s=di,o=sn,l=Dn,c=Dt.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=on(),this.name="",this.source=new Pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fs).x}get height(){return this.source.getSize(Fs).y}get depth(){return this.source.getSize(Fs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Io:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Io:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Ld;Dt.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,a=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(f+1)/2,v=(p+1)/2,b=(h+u)/4,A=(d+x)/4,P=(m+g)/4;return _>y&&_>v?_<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(_),a=b/n,r=A/n):y>v?y<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(y),n=b/a,r=P/a):v<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(v),n=A/r,a=P/r),this.set(n,a,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(d-x)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this.w=Fe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this.w=Fe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _f extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const a={width:e,height:t,depth:n.depth},r=new Dt(a);this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Pl(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends _f{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ll extends Dt{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=tn,this.minFilter=tn,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zv extends gi{constructor(e=1,t=1,n=1,a={}){super(e,t,a),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ll(null,e,t,n),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}}class vf extends Dt{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=tn,this.minFilter=tn,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,un):un.fromBufferAttribute(r,s),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}const a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),Sr.subVectors(this.max,Oa),Xi.subVectors(e.a,Oa),ji.subVectors(e.b,Oa),qi.subVectors(e.c,Oa),ni.subVectors(ji,Xi),ii.subVectors(qi,ji),Mi.subVectors(Xi,qi);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Mi.z,Mi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Mi.z,0,-Mi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Mi.y,Mi.x,0];return!zs(t,Xi,ji,qi,Sr)||(t=[1,0,0,0,1,0,0,0,1],!zs(t,Xi,ji,qi,Sr))?!1:(Er.crossVectors(ni,ii),t=[Er.x,Er.y,Er.z],zs(t,Xi,ji,qi,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bn=[new I,new I,new I,new I,new I,new I,new I,new I],un=new I,Mr=new _i,Xi=new I,ji=new I,qi=new I,ni=new I,ii=new I,Mi=new I,Oa=new I,Sr=new I,Er=new I,Si=new I;function zs(i,e,t,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){Si.fromArray(i,r);const o=a.x*Math.abs(Si.x)+a.y*Math.abs(Si.y)+a.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const bf=new _i,Fa=new I,Bs=new I;class ei{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bf.setFromPoints(e).getCenter(n);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);const t=Fa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(Fa,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(Bs)),this.expandByPoint(Fa.copy(e.center).sub(Bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const kn=new I,ks=new I,Tr=new I,ai=new I,Vs=new I,wr=new I,Gs=new I;class ys{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){ks.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(ks);const r=e.distanceTo(t)*.5,s=-this.direction.dot(Tr),o=ai.dot(this.direction),l=-ai.dot(Tr),c=ai.lengthSq(),h=Math.abs(1-s*s);let d,u,f,m;if(h>0)if(d=s*l-o,u=s*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+s*u+2*o)+u*(s*d+u+2*l)+c}else u=r,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-s*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(s*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=s>0?-r:r,d=Math.max(0,-(s*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(ks).addScaledVector(Tr,u),f}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),a=kn.dot(kn)-n*n,r=e.radius*e.radius;if(a>r)return null;const s=Math.sqrt(r-a),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,s,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,a,r){Vs.subVectors(t,e),wr.subVectors(n,e),Gs.crossVectors(Vs,wr);let s=this.direction.dot(Gs),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;ai.subVectors(this.origin,e);const l=o*this.direction.dot(wr.crossVectors(ai,wr));if(l<0)return null;const c=o*this.direction.dot(Vs.cross(ai));if(c<0||l+c>s)return null;const h=-o*ai.dot(Gs);return h<0?null:this.at(h/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,n,a,r,s,o,l,c,h,d,u,f,m,x,g){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,l,c,h,d,u,f,m,x,g)}set(e,t,n,a,r,s,o,l,c,h,d,u,f,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=a,p[1]=r,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,a=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),s=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=s*h,f=s*d,m=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=s*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*o,t[4]=m*o-f,t[8]=s*c,t[1]=s*d,t[5]=s*h,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=s*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*o,t[4]=-s*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=s*h,t[9]=x-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const u=s*h,f=s*d,m=o*h,x=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const u=s*l,f=s*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){const u=s*l,f=s*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=s*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,Mf)}lookAt(e,t,n){const a=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),ri.crossVectors(n,Yt),ri.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),ri.crossVectors(n,Yt)),ri.normalize(),Ar.crossVectors(Yt,ri),a[0]=ri.x,a[4]=Ar.x,a[8]=Yt.x,a[1]=ri.y,a[5]=Ar.y,a[9]=Yt.y,a[2]=ri.z,a[6]=Ar.z,a[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],E=n[3],_=n[7],y=n[11],v=n[15],b=a[0],A=a[4],P=a[8],T=a[12],S=a[1],L=a[5],F=a[9],k=a[13],G=a[2],W=a[6],j=a[10],ae=a[14],X=a[3],re=a[7],ce=a[11],we=a[15];return r[0]=s*b+o*S+l*G+c*X,r[4]=s*A+o*L+l*W+c*re,r[8]=s*P+o*F+l*j+c*ce,r[12]=s*T+o*k+l*ae+c*we,r[1]=h*b+d*S+u*G+f*X,r[5]=h*A+d*L+u*W+f*re,r[9]=h*P+d*F+u*j+f*ce,r[13]=h*T+d*k+u*ae+f*we,r[2]=m*b+x*S+g*G+p*X,r[6]=m*A+x*L+g*W+p*re,r[10]=m*P+x*F+g*j+p*ce,r[14]=m*T+x*k+g*ae+p*we,r[3]=E*b+_*S+y*G+v*X,r[7]=E*A+_*L+y*W+v*re,r[11]=E*P+_*F+y*j+v*ce,r[15]=E*T+_*k+y*ae+v*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*d-a*c*d-r*o*u+n*c*u+a*o*f-n*l*f)+x*(+t*l*f-t*c*u+r*s*u-a*s*f+a*c*h-r*l*h)+g*(+t*c*d-t*o*f-r*s*d+n*s*f+r*o*h-n*c*h)+p*(-a*o*h-t*l*d+t*o*u+a*s*d-n*s*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],E=d*g*c-x*u*c+x*l*f-o*g*f-d*l*p+o*u*p,_=m*u*c-h*g*c-m*l*f+s*g*f+h*l*p-s*u*p,y=h*x*c-m*d*c+m*o*f-s*x*f-h*o*p+s*d*p,v=m*d*l-h*x*l-m*o*u+s*x*u+h*o*g-s*d*g,b=t*E+n*_+a*y+r*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return e[0]=E*A,e[1]=(x*u*r-d*g*r-x*a*f+n*g*f+d*a*p-n*u*p)*A,e[2]=(o*g*r-x*l*r+x*a*c-n*g*c-o*a*p+n*l*p)*A,e[3]=(d*l*r-o*u*r-d*a*c+n*u*c+o*a*f-n*l*f)*A,e[4]=_*A,e[5]=(h*g*r-m*u*r+m*a*f-t*g*f-h*a*p+t*u*p)*A,e[6]=(m*l*r-s*g*r-m*a*c+t*g*c+s*a*p-t*l*p)*A,e[7]=(s*u*r-h*l*r+h*a*c-t*u*c-s*a*f+t*l*f)*A,e[8]=y*A,e[9]=(m*d*r-h*x*r-m*n*f+t*x*f+h*n*p-t*d*p)*A,e[10]=(s*x*r-m*o*r+m*n*c-t*x*c-s*n*p+t*o*p)*A,e[11]=(h*o*r-s*d*r-h*n*c+t*d*c+s*n*f-t*o*f)*A,e[12]=v*A,e[13]=(h*x*a-m*d*a+m*n*u-t*x*u-h*n*g+t*d*g)*A,e[14]=(m*o*a-s*x*a-m*n*l+t*x*l+s*n*g-t*o*g)*A,e[15]=(s*d*a-h*o*a+h*n*l-t*d*l-s*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),r=1-n,s=e.x,o=e.y,l=e.z,c=r*s,h=r*o;return this.set(c*s+n,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+n,h*l-a*s,0,c*l-a*o,h*l+a*s,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,s){return this.set(1,n,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,h=s+s,d=o+o,u=r*c,f=r*h,m=r*d,x=s*h,g=s*d,p=o*d,E=l*c,_=l*h,y=l*d,v=n.x,b=n.y,A=n.z;return a[0]=(1-(x+p))*v,a[1]=(f+y)*v,a[2]=(m-_)*v,a[3]=0,a[4]=(f-y)*b,a[5]=(1-(u+p))*b,a[6]=(g+E)*b,a[7]=0,a[8]=(m+_)*A,a[9]=(g-E)*A,a[10]=(1-(u+x))*A,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;let r=$i.set(a[0],a[1],a[2]).length();const s=$i.set(a[4],a[5],a[6]).length(),o=$i.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],hn.copy(this);const c=1/r,h=1/s,d=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,t.setFromRotationMatrix(hn),n.x=r,n.y=s,n.z=o,this}makePerspective(e,t,n,a,r,s,o=Pn,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-a),u=(t+e)/(t-e),f=(n+a)/(n-a);let m,x;if(l)m=r/(s-r),x=s*r/(s-r);else if(o===Pn)m=-(s+r)/(s-r),x=-2*s*r/(s-r);else if(o===ds)m=-s/(s-r),x=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,a,r,s,o=Pn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-a),u=-(t+e)/(t-e),f=-(n+a)/(n-a);let m,x;if(l)m=1/(s-r),x=s/(s-r);else if(o===Pn)m=-2/(s-r),x=-(s+r)/(s-r);else if(o===ds)m=-1/(s-r),x=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const $i=new I,hn=new Je,yf=new I(0,0,0),Mf=new I(1,1,1),ri=new I,Ar=new I,Yt=new I,mc=new Je,gc=new Pa;class Nn{constructor(e=0,t=0,n=0,a=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Fe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gc.setFromEuler(this),this.setFromQuaternion(gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";let kd=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sf=0;const xc=new I,Yi=new Pa,Vn=new Je,Rr=new I,za=new I,Ef=new I,Tf=new Pa,_c=new I(1,0,0),vc=new I(0,1,0),bc=new I(0,0,1),yc={type:"added"},wf={type:"removed"},Ki={type:"childadded",child:null},Hs={type:"childremoved",child:null};class St extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=on(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new I,t=new Nn,n=new Pa,a=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Je},normalMatrix:{value:new We}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(e,t){return Yi.setFromAxisAngle(e,t),this.quaternion.premultiply(Yi),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(vc,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(vc,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(za,Rr,this.up):Vn.lookAt(Rr,za,this.up),this.quaternion.setFromRotationMatrix(Vn),a&&(Vn.extractRotation(a.matrixWorld),Yi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,Tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),f=s(e.animations),m=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=a,n;function s(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}}St.DEFAULT_UP=new I(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new I,Gn=new I,Ws=new I,Hn=new I,Ji=new I,Zi=new I,Mc=new I,Xs=new I,js=new I,qs=new I,$s=new st,Ys=new st,Ks=new st;class gn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),fn.subVectors(e,t),a.cross(fn);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){fn.subVectors(a,t),Gn.subVectors(n,t),Ws.subVectors(e,t);const s=fn.dot(fn),o=fn.dot(Gn),l=fn.dot(Ws),c=Gn.dot(Gn),h=Gn.dot(Ws),d=s*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,m=(s*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,a,r,s,o,l){return this.getBarycoord(e,t,n,a,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(s,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(e,t,n,a,r,s){return $s.setScalar(0),Ys.setScalar(0),Ks.setScalar(0),$s.fromBufferAttribute(e,t),Ys.fromBufferAttribute(e,n),Ks.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector($s,r.x),s.addScaledVector(Ys,r.y),s.addScaledVector(Ks,r.z),s}static isFrontFacing(e,t,n,a){return fn.subVectors(n,t),Gn.subVectors(e,t),fn.cross(Gn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),fn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,r=this.c;let s,o;Ji.subVectors(a,n),Zi.subVectors(r,n),Xs.subVectors(e,n);const l=Ji.dot(Xs),c=Zi.dot(Xs);if(l<=0&&c<=0)return t.copy(n);js.subVectors(e,a);const h=Ji.dot(js),d=Zi.dot(js);if(h>=0&&d<=h)return t.copy(a);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(Ji,s);qs.subVectors(e,r);const f=Ji.dot(qs),m=Zi.dot(qs);if(m>=0&&f<=m)return t.copy(r);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Zi,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Mc.subVectors(r,a),o=(d-h)/(d-h+(f-m)),t.copy(a).addScaledVector(Mc,o);const p=1/(g+x+u);return s=x*p,o=u*p,t.copy(n).addScaledVector(Ji,s).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Js(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ke{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=it.workingColorSpace){if(e=Cl(e,1),t=Fe(t,0,1),n=Fe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Js(s,r,e+1/3),this.g=Js(s,r,e),this.b=Js(s,r,e-1/3)}return it.colorSpaceToWorking(this,a),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=Vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return it.workingToColorSpace(Ut.copy(this),e),Math.round(Fe(Ut.r*255,0,255))*65536+Math.round(Fe(Ut.g*255,0,255))*256+Math.round(Fe(Ut.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Ut.copy(this),t);const n=Ut.r,a=Ut.g,r=Ut.b,s=Math.max(n,a,r),o=Math.min(n,a,r);let l,c;const h=(o+s)/2;if(o===s)l=0,c=0;else{const d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case n:l=(a-r)/d+(a<r?6:0);break;case a:l=(r-n)/d+2;break;case r:l=(n-a)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Zt){it.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,a=Ut.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Cr);const n=Qa(si.h,Cr.h,t),a=Qa(si.s,Cr.s,t),r=Qa(si.l,Cr.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Ke;Ke.NAMES=Vd;let Af=0;class vi extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=on(),this.name="",this.type="Material",this.blending=ma,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ma&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ba&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){const s=[];for(const o in r){const l=r[o];delete l.metadata,s.push(l)}return s}if(t){const r=a(e.textures),s=a(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gd extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $n=Rf();function Rf(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,a[l]=24,a[l|256]=24):(n[l]=31744,n[l|256]=64512,a[l]=13,a[l|256]=13)}const r=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:a,mantissaTable:r,exponentTable:s,offsetTable:o}}function Cf(i){Math.abs(i)>65504&&Pe("DataUtils.toHalfFloat(): Value out of range."),i=Fe(i,-65504,65504),$n.floatView[0]=i;const e=$n.uint32View[0],t=e>>23&511;return $n.baseTable[t]+((e&8388607)>>$n.shiftTable[t])}function Pf(i){const e=i>>10;return $n.uint32View[0]=$n.mantissaTable[$n.offsetTable[e]+(i&1023)]+$n.exponentTable[e],$n.floatView[0]}class kv{static toHalfFloat(e){return Cf(e)}static fromHalfFloat(e){return Pf(e)}}const Et=new I,Pr=new se;let Lf=0;class ln{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),a=ct(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),a=ct(a,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}}class Hd extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wd extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}let If=0;const an=new Je,Zs=new St,Qi=new I,Kt=new _i,Ba=new _i,At=new I;class Pt extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=on(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bd(e)?Wd:Hd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Zs.lookAt(e),Zs.updateMatrix(),this.applyMatrix4(Zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,r=e.length;a<r;a++){const s=e[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let a=0;a<n;a++){const r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const o=t[r];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Kt.min,Ba.min),Kt.expandByPoint(At),At.addVectors(Kt.max,Ba.max),Kt.expandByPoint(At)):(Kt.expandByPoint(Ba.min),Kt.expandByPoint(Ba.max))}Kt.getCenter(n);let a=0;for(let r=0,s=e.count;r<s;r++)At.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(At));if(t)for(let r=0,s=t.length;r<s;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)At.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(e,c),At.add(Qi)),a=Math.max(a,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;const c=new I,h=new I,d=new I,u=new se,f=new se,m=new se,x=new I,g=new I;function p(P,T,S){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,S),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),o[P].add(x),o[T].add(x),o[S].add(x),l[P].add(g),l[T].add(g),l[S].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,T=E.length;P<T;++P){const S=E[P],L=S.start,F=S.count;for(let k=L,G=L+F;k<G;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const _=new I,y=new I,v=new I,b=new I;function A(P){v.fromBufferAttribute(a,P),b.copy(v);const T=o[P];_.copy(T),_.sub(v.multiplyScalar(v.dot(T))).normalize(),y.crossVectors(b,T);const L=y.dot(l[P])<0?-1:1;s.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,T=E.length;P<T;++P){const S=E[P],L=S.start,F=S.count;for(let k=L,G=L+F;k<G;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const a=new I,r=new I,s=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);a.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)a.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,r),d.subVectors(a,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new ln(u,h,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(a[l]=h,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const a=e.attributes;for(const c in a){const h=a[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,h=s.length;c<h;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sc=new Je,Ei=new ys,Lr=new ei,Ec=new I,Ir=new I,Dr=new I,Nr=new I,Qs=new I,Ur=new I,Tc=new I,Or=new I;class Sn extends St{constructor(e=new Pt,t=new Gd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(r&&o){Ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Qs.fromBufferAttribute(d,e),s?Ur.addScaledVector(Qs,h):Ur.addScaledVector(Qs.sub(t),h))}t.add(Ur)}return t}raycast(e,t){const n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(Lr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Lr,Ec)===null||Ei.origin.distanceToSquared(Ec)>(e.far-e.near)**2))&&(Sc.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let a;const r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=s[g.materialIndex],E=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=E,v=_;y<v;y+=3){const b=o.getX(y),A=o.getX(y+1),P=o.getX(y+2);a=Fr(this,p,e,n,c,h,d,b,A,P),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const E=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);a=Fr(this,s,e,n,c,h,d,E,_,y),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=s[g.materialIndex],E=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=E,v=_;y<v;y+=3){const b=y,A=y+1,P=y+2;a=Fr(this,p,e,n,c,h,d,b,A,P),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const E=g,_=g+1,y=g+2;a=Fr(this,s,e,n,c,h,d,E,_,y),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}}function Df(i,e,t,n,a,r,s,o){let l;if(e.side===jt?l=n.intersectTriangle(s,r,a,!0,o):l=n.intersectTriangle(a,r,s,e.side===mi,o),l===null)return null;Or.copy(o),Or.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Or);return c<t.near||c>t.far?null:{distance:c,point:Or.clone(),object:i}}function Fr(i,e,t,n,a,r,s,o,l,c){i.getVertexPosition(o,Ir),i.getVertexPosition(l,Dr),i.getVertexPosition(c,Nr);const h=Df(i,e,t,n,Ir,Dr,Nr,Tc);if(h){const d=new I;gn.getBarycoord(Tc,Ir,Dr,Nr,d),a&&(h.uv=gn.getInterpolatedAttribute(a,o,l,c,d,new se)),r&&(h.uv1=gn.getInterpolatedAttribute(r,o,l,c,d,new se)),s&&(h.normal=gn.getInterpolatedAttribute(s,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new I,materialIndex:0};gn.getNormal(Ir,Dr,Nr,u.normal),h.face=u,h.barycoord=d}return h}class gr extends Pt{constructor(e=1,t=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};const o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,s,r,0),m("z","y","x",1,-1,n,t,-e,s,r,1),m("x","z","y",1,1,e,n,t,a,s,2),m("x","z","y",1,-1,e,n,-t,a,s,3),m("x","y","z",1,-1,e,t,n,a,r,4),m("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function m(x,g,p,E,_,y,v,b,A,P,T){const S=y/A,L=v/P,F=y/2,k=v/2,G=b/2,W=A+1,j=P+1;let ae=0,X=0;const re=new I;for(let ce=0;ce<j;ce++){const we=ce*L-k;for(let qe=0;qe<W;qe++){const Ze=qe*S-F;re[x]=Ze*E,re[g]=we*_,re[p]=G,c.push(re.x,re.y,re.z),re[x]=0,re[g]=0,re[p]=b>0?1:-1,h.push(re.x,re.y,re.z),d.push(qe/A),d.push(1-ce/P),ae+=1}}for(let ce=0;ce<P;ce++)for(let we=0;we<A;we++){const qe=u+we+W*ce,Ze=u+we+W*(ce+1),rt=u+(we+1)+W*(ce+1),lt=u+(we+1)+W*ce;l.push(qe,Ze,lt),l.push(Ze,rt,lt),X+=6}o.addGroup(f,X,T),f+=X,u+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ta(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function Bt(i){const e={};for(let t=0;t<i.length;t++){const n=Ta(i[t]);for(const a in n)e[a]=n[a]}return e}function Nf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Uf={clone:Ta,merge:Bt};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ta(e.uniforms),this.uniformsGroups=Nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}let jd=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const oi=new I,wc=new se,Ac=new se;class Qt extends jd{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,wc,Ac),t.subVectors(Ac,wc)}setViewOffset(e,t,n,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*n/c,a*=s.width/l,n*=s.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ea=-90,ta=1;class zf extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Qt(ea,ta,e,t);a.layers=this.layers,this.add(a);const r=new Qt(ea,ta,e,t);r.layers=this.layers,this.add(r);const s=new Qt(ea,ta,e,t);s.layers=this.layers,this.add(s);const o=new Qt(ea,ta,e,t);o.layers=this.layers,this.add(o);const l=new Qt(ea,ta,e,t);l.layers=this.layers,this.add(l);const c=new Qt(ea,ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,r,s,o,l]=t;for(const c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,r),e.setRenderTarget(n,1,a),e.render(t,s),e.setRenderTarget(n,2,a),e.render(t,o),e.setRenderTarget(n,3,a),e.render(t,l),e.setRenderTarget(n,4,a),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,a),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class qd extends Dt{constructor(e=[],t=ya,n,a,r,s,o,l,c,h){super(e,t,n,a,r,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bf extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new qd(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new gr(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Jn});r.uniforms.tEquirect.value=t;const s=new Sn(a,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=Ot),new zf(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,a);e.setRenderTarget(r)}}class zr extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kf={type:"move"};class eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kf)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new zr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Gv extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Hv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,r=this.stride;a<r;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const zt=new I;class $d{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),a=ct(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),a=ct(a,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=r,this}clone(e){if(e===void 0){us("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $d(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){us("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Rc=new I,Cc=new st,Pc=new st,Vf=new I,Lc=new Je,Br=new I,to=new ei,Ic=new Je,no=new ys;class Wv extends Sn{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ac,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _i),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Br),this.boundingBox.expandByPoint(Br)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Br),this.boundingSphere.expandByPoint(Br)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,a=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(a),e.ray.intersectsSphere(to)!==!1&&(Ic.copy(a).invert(),no.copy(e.ray).applyMatrix4(Ic),!(this.boundingBox!==null&&no.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,no)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,a=t.count;n<a;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ac?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Oh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,a=this.geometry;Cc.fromBufferAttribute(a.attributes.skinIndex,e),Pc.fromBufferAttribute(a.attributes.skinWeight,e),Rc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const s=Pc.getComponent(r);if(s!==0){const o=Cc.getComponent(r);Lc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Vf.copy(Rc).applyMatrix4(Lc),s)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Gf extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ms extends Dt{constructor(e=null,t=1,n=1,a,r,s,o,l,c=tn,h=tn,d,u){super(null,s,o,l,c,h,a,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Dc=new Je,Hf=new Je;class Yd{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,a=this.bones.length;n<a;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,a=this.boneTexture;for(let r=0,s=e.length;r<s;r++){const o=e[r]?e[r].matrixWorld:Hf;Dc.multiplyMatrices(o,t[r]),Dc.toArray(n,r*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new Yd(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ms(t,e,e,sn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const a=this.bones[t];if(a.name===e)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,a=e.bones.length;n<a;n++){const r=e.bones[n];let s=t[r];s===void 0&&(Pe("Skeleton: No bone found with UUID:",r),s=new Gf),this.bones.push(s),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let a=0,r=t.length;a<r;a++){const s=t[a];e.bones.push(s.uuid);const o=n[a];e.boneInverses.push(o.toArray())}return e}}class Nc extends ln{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const na=new Je,Uc=new Je,kr=[],Oc=new _i,Wf=new Je,ka=new Sn,Va=new ei;class Xv extends Sn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,Wf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,na),Oc.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(Oc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,na),Va.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(Va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let o=0;o<n.length;o++)n[o]=a[s+o]}raycast(e,t){const n=this.matrixWorld,a=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(n),e.ray.intersectsSphere(Va)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,na),Uc.multiplyMatrices(n,na),ka.matrixWorld=Uc,ka.raycast(e,kr);for(let s=0,o=kr.length;s<o;s++){const l=kr[s];l.instanceId=r,l.object=this,t.push(l)}kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(a*this.count),a,this.count,Sl,vn));const r=this.morphTexture.source.data.data;let s=0;for(let c=0;c<n.length;c++)s+=n[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=a*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const io=new I,Xf=new I,jf=new We;class Ri{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=io.subVectors(n,t).cross(Xf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(io),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||jf.getNormalMatrix(e),a=this.coplanarPoint(io).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new ei,qf=new se(.5,.5),Vr=new I;class Il{constructor(e=new Ri,t=new Ri,n=new Ri,a=new Ri,r=new Ri,s=new Ri){this.planes=[e,t,n,a,r,s]}set(e,t,n,a,r,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){const a=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],E=r[12],_=r[13],y=r[14],v=r[15];if(a[0].setComponents(c-s,f-h,p-m,v-E).normalize(),a[1].setComponents(c+s,f+h,p+m,v+E).normalize(),a[2].setComponents(c+o,f+d,p+x,v+_).normalize(),a[3].setComponents(c-o,f-d,p-x,v-_).normalize(),n)a[4].setComponents(l,u,g,y).normalize(),a[5].setComponents(c-l,f-u,p-g,v-y).normalize();else if(a[4].setComponents(c-l,f-u,p-g,v-y).normalize(),t===Pn)a[5].setComponents(c+l,f+u,p+g,v+y).normalize();else if(t===ds)a[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){Ti.center.set(0,0,0);const t=qf.distanceTo(e.center);return Ti.radius=.7071067811865476+t,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(Vr.x=a.normal.x>0?e.max.x:e.min.x,Vr.y=a.normal.y>0?e.max.y:e.min.y,Vr.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $f extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hs=new I,fs=new I,Fc=new Je,Ga=new ys,Gr=new ei,ao=new I,zc=new I;class Kd extends St{constructor(e=new Pt,t=new $f){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let a=1,r=t.count;a<r;a++)hs.fromBufferAttribute(t,a-1),fs.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=hs.distanceTo(fs);e.setAttribute("lineDistance",new at(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,a=this.matrixWorld,r=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(a),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;Fc.copy(a).invert(),Ga.copy(e.ray).applyMatrix4(Fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,s.start),m=Math.min(h.count,s.start+s.count);for(let x=f,g=m-1;x<g;x+=c){const p=h.getX(x),E=h.getX(x+1),_=Hr(this,e,Ga,l,p,E,x);_&&t.push(_)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=Hr(this,e,Ga,l,x,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,s.start),m=Math.min(u.count,s.start+s.count);for(let x=f,g=m-1;x<g;x+=c){const p=Hr(this,e,Ga,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=Hr(this,e,Ga,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hr(i,e,t,n,a,r,s){const o=i.geometry.attributes.position;if(hs.fromBufferAttribute(o,a),fs.fromBufferAttribute(o,r),t.distanceSqToSegment(hs,fs,ao,zc)>n)return;ao.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ao);if(!(c<e.near||c>e.far))return{distance:c,point:zc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Bc=new I,kc=new I;class jv extends Kd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let a=0,r=t.count;a<r;a+=2)Bc.fromBufferAttribute(t,a),kc.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+Bc.distanceTo(kc);e.setAttribute("lineDistance",new at(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qv extends Kd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Yf extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vc=new Je,ul=new ys,Wr=new ei,Xr=new I;class $v extends St{constructor(e=new Pt,t=new Yf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,a=this.matrixWorld,r=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(a),Wr.radius+=r,e.ray.intersectsSphere(Wr)===!1)return;Vc.copy(a).invert(),ul.copy(e.ray).applyMatrix4(Vc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,s.start),f=Math.min(c.count,s.start+s.count);for(let m=u,x=f;m<x;m++){const g=c.getX(m);Xr.fromBufferAttribute(d,g),Gc(Xr,g,l,a,e,t,this)}}else{const u=Math.max(0,s.start),f=Math.min(d.count,s.start+s.count);for(let m=u,x=f;m<x;m++)Xr.fromBufferAttribute(d,m),Gc(Xr,m,l,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gc(i,e,t,n,a,r,s){const o=ul.distanceSqToPoint(i);if(o<t){const l=new I;ul.closestPointToPoint(i,l),l.applyMatrix4(n);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class Kf extends Dt{constructor(e,t,n,a,r,s,o,l,c){super(e,t,n,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jd extends Dt{constructor(e,t,n=Fi,a,r,s,o=tn,l=tn,c,h=rr,d=1){if(h!==rr&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,a,r,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zd extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qd extends Pt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);const r=[],s=[],o=[],l=[],c=new I,h=new se;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*a;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qd(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class eu extends Pt{constructor(e=1,t=1,n=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=n/2;let p=0;E(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function E(){const y=new I,v=new I;let b=0;const A=(t-e)/n;for(let P=0;P<=r;P++){const T=[],S=P/r,L=S*(t-e)+e;for(let F=0;F<=a;F++){const k=F/a,G=k*l+o,W=Math.sin(G),j=Math.cos(G);v.x=L*W,v.y=-S*n+g,v.z=L*j,d.push(v.x,v.y,v.z),y.set(W,A,j).normalize(),u.push(y.x,y.y,y.z),f.push(k,1-S),T.push(m++)}x.push(T)}for(let P=0;P<a;P++)for(let T=0;T<r;T++){const S=x[T][P],L=x[T+1][P],F=x[T+1][P+1],k=x[T][P+1];(e>0||T!==0)&&(h.push(S,L,k),b+=3),(t>0||T!==r-1)&&(h.push(L,F,k),b+=3)}c.addGroup(p,b,0),p+=b}function _(y){const v=m,b=new se,A=new I;let P=0;const T=y===!0?e:t,S=y===!0?1:-1;for(let F=1;F<=a;F++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;const L=m;for(let F=0;F<=a;F++){const G=F/a*l+o,W=Math.cos(G),j=Math.sin(G);A.x=T*j,A.y=g*S,A.z=T*W,d.push(A.x,A.y,A.z),u.push(0,S,0),b.x=W*.5+.5,b.y=j*.5*S+.5,f.push(b.x,b.y),m++}for(let F=0;F<a;F++){const k=v+F,G=L+F;y===!0?h.push(G,G+1,k):h.push(G+1,G,k),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ss extends Pt{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};const r=[],s=[];o(a),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const _=new I,y=new I,v=new I;for(let b=0;b<t.length;b+=3)f(t[b+0],_),f(t[b+1],y),f(t[b+2],v),l(_,y,v,E)}function l(E,_,y,v){const b=v+1,A=[];for(let P=0;P<=b;P++){A[P]=[];const T=E.clone().lerp(y,P/b),S=_.clone().lerp(y,P/b),L=b-P;for(let F=0;F<=L;F++)F===0&&P===b?A[P][F]=T:A[P][F]=T.clone().lerp(S,F/L)}for(let P=0;P<b;P++)for(let T=0;T<2*(b-P)-1;T++){const S=Math.floor(T/2);T%2===0?(u(A[P][S+1]),u(A[P+1][S]),u(A[P][S])):(u(A[P][S+1]),u(A[P+1][S+1]),u(A[P+1][S]))}}function c(E){const _=new I;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(E),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){const E=new I;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];const y=g(E)/2/Math.PI+.5,v=p(E)/Math.PI+.5;s.push(y,1-v)}m(),d()}function d(){for(let E=0;E<s.length;E+=6){const _=s[E+0],y=s[E+2],v=s[E+4],b=Math.max(_,y,v),A=Math.min(_,y,v);b>.9&&A<.1&&(_<.2&&(s[E+0]+=1),y<.2&&(s[E+2]+=1),v<.2&&(s[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function f(E,_){const y=E*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){const E=new I,_=new I,y=new I,v=new I,b=new se,A=new se,P=new se;for(let T=0,S=0;T<r.length;T+=9,S+=6){E.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),b.set(s[S+0],s[S+1]),A.set(s[S+2],s[S+3]),P.set(s[S+4],s[S+5]),v.copy(E).add(_).add(y).divideScalar(3);const L=g(v);x(b,S+0,E,L),x(A,S+2,_,L),x(P,S+4,y,L)}}function x(E,_,y,v){v<0&&E.x===1&&(s[_]=E.x-1),y.x===0&&y.z===0&&(s[_]=v/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.vertices,e.indices,e.radius,e.details)}}class tu extends Ss{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,a=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-n,0,-a,n,0,a,-n,0,a,n,-a,-n,0,-a,n,0,a,-n,0,a,n,0,-n,0,-a,n,0,-a,-n,0,a,n,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tu(e.radius,e.detail)}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,a=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(a),t.push(r),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let a=0;const r=n.length;let s;t?s=t:s=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=n[a]-s,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,n[a]===s)return a/(r-1);const h=n[a],u=n[a+1]-h,f=(s-h)/u;return(a+f)/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);const s=this.getPoint(a),o=this.getPoint(r),l=t||(s.isVector2?new se:new I);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,a=[],r=[],s=[],o=new I,l=new Je;for(let f=0;f<=e;f++){const m=f/e;a[f]=this.getTangentAt(m,new I)}r[0]=new I,s[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(a[0].x),d=Math.abs(a[0].y),u=Math.abs(a[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),r[0].crossVectors(a[0],o),s[0].crossVectors(a[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(a[f-1],a[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Fe(a[f-1].dot(a[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}s[f].crossVectors(a[f],r[f])}if(t===!0){let f=Math.acos(Fe(r[0].dot(r[e]),-1,1));f/=e,a[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(a[m],f*m)),s[m].crossVectors(a[m],r[m])}return{tangents:a,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Dl extends zn{constructor(e=0,t=0,n=1,a=1,r=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){const n=t,a=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(s?r=0:r=a),this.aClockwise===!0&&!s&&(r===a?r=-a:r=r-a);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jf extends Dl{constructor(e,t,n,a,r,s){super(e,t,n,n,a,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Nl(){let i=0,e=0,t=0,n=0;function a(r,s,o,l){i=r,e=o,t=-3*r+3*s-2*o-l,n=2*r-2*s+o+l}return{initCatmullRom:function(r,s,o,l,c){a(s,o,c*(o-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,o,l,c,h,d){let u=(s-r)/c-(o-r)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,f*=h,a(s,o,u,f)},calc:function(r){const s=r*r,o=s*r;return i+e*r+t*s+n*o}}}const jr=new I,ro=new Nl,so=new Nl,oo=new Nl;class Zf extends zn{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new I){const n=t,a=this.points,r=a.length,s=(r-(this.closed?0:1))*e;let o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=a[(o-1)%r]:(jr.subVectors(a[0],a[1]).add(a[0]),c=jr);const d=a[o%r],u=a[(o+1)%r];if(this.closed||o+2<r?h=a[(o+2)%r]:(jr.subVectors(a[r-1],a[r-2]).add(a[r-1]),h=jr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ro.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),so.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),oo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ro.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),so.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),oo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ro.calc(l),so.calc(l),oo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new I().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hc(i,e,t,n,a){const r=(n-e)*.5,s=(a-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+s)*l+(-3*t+3*n-2*r-s)*o+r*i+t}function Qf(i,e){const t=1-i;return t*t*e}function ep(i,e){return 2*(1-i)*i*e}function tp(i,e){return i*i*e}function er(i,e,t,n){return Qf(i,e)+ep(i,t)+tp(i,n)}function np(i,e){const t=1-i;return t*t*t*e}function ip(i,e){const t=1-i;return 3*t*t*i*e}function ap(i,e){return 3*(1-i)*i*i*e}function rp(i,e){return i*i*i*e}function tr(i,e,t,n,a){return np(i,e)+ip(i,t)+ap(i,n)+rp(i,a)}class nu extends zn{constructor(e=new se,t=new se,n=new se,a=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new se){const n=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(tr(e,a.x,r.x,s.x,o.x),tr(e,a.y,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sp extends zn{constructor(e=new I,t=new I,n=new I,a=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new I){const n=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(tr(e,a.x,r.x,s.x,o.x),tr(e,a.y,r.y,s.y,o.y),tr(e,a.z,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class iu extends zn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class op extends zn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends zn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){const n=t,a=this.v0,r=this.v1,s=this.v2;return n.set(er(e,a.x,r.x,s.x),er(e,a.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ru extends zn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,a=this.v0,r=this.v1,s=this.v2;return n.set(er(e,a.x,r.x,s.x),er(e,a.y,r.y,s.y),er(e,a.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class su extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){const n=t,a=this.points,r=(a.length-1)*e,s=Math.floor(r),o=r-s,l=a[s===0?s:s-1],c=a[s],h=a[s>a.length-2?a.length-1:s+1],d=a[s>a.length-3?a.length-1:s+2];return n.set(Hc(o,l.x,c.x,h.x,d.x),Hc(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new se().fromArray(a))}return this}}var ps=Object.freeze({__proto__:null,ArcCurve:Jf,CatmullRomCurve3:Zf,CubicBezierCurve:nu,CubicBezierCurve3:sp,EllipseCurve:Dl,LineCurve:iu,LineCurve3:op,QuadraticBezierCurve:au,QuadraticBezierCurve3:ru,SplineCurve:su});class lp extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ps[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),a=this.getCurveLengths();let r=0;for(;r<a.length;){if(a[r]>=n){const s=a[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,a=this.curves.length;n<a;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let a=0,r=this.curves;a<r.length;a++){const s=r[a],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const a=e.curves[t];this.curves.push(new ps[a.type]().fromJSON(a))}return this}}class Wc extends lp{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new iu(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,a){const r=new au(this.currentPoint.clone(),new se(e,t),new se(n,a));return this.curves.push(r),this.currentPoint.set(n,a),this}bezierCurveTo(e,t,n,a,r,s){const o=new nu(this.currentPoint.clone(),new se(e,t),new se(n,a),new se(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new su(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,a,r,s){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,a,r,s),this}absarc(e,t,n,a,r,s){return this.absellipse(e,t,n,n,a,r,s),this}ellipse(e,t,n,a,r,s,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,a,r,s,o,l),this}absellipse(e,t,n,a,r,s,o,l){const c=new Dl(e,t,n,a,r,s,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cp extends Wc{constructor(e){super(e),this.uuid=on(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,a=this.holes.length;n<a;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const a=e.holes[t];this.holes.push(new Wc().fromJSON(a))}return this}}function dp(i,e,t=2){const n=e&&e.length,a=n?e[0]*t:i.length;let r=ou(i,0,a,t,!0);const s=[];if(!r||r.next===r.prev)return s;let o,l,c;if(n&&(r=mp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<a;u+=t){const f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return cr(r,s,t,o,l,c,0),s}function ou(i,e,t,n,a){let r;if(a===wp(i,e,t,n)>0)for(let s=e;s<t;s+=n)r=Xc(s/n|0,i[s],i[s+1],r);else for(let s=t-n;s>=e;s-=n)r=Xc(s/n|0,i[s],i[s+1],r);return r&&wa(r,r.next)&&(ur(r),r=r.next),r}function zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wa(t,t.next)||vt(t.prev,t,t.next)===0)){if(ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function cr(i,e,t,n,a,r,s){if(!i)return;!s&&r&&bp(i,n,a,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?hp(i,n,a,r):up(i)){e.push(l.i,i.i,c.i),ur(i),i=c.next,o=c.next;continue}if(i=c,i===o){s?s===1?(i=fp(zi(i),e),cr(i,e,t,n,a,r,2)):s===2&&pp(i,e,t,n,a,r):cr(zi(i),e,t,n,a,r,1);break}}}function up(i){const e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;const a=e.x,r=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(a,r,s),d=Math.min(o,l,c),u=Math.max(a,r,s),f=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&qa(a,o,r,l,s,c,m.x,m.y)&&vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hp(i,e,t,n){const a=i.prev,r=i,s=i.next;if(vt(a,r,s)>=0)return!1;const o=a.x,l=r.x,c=s.x,h=a.y,d=r.y,u=s.y,f=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),g=Math.max(h,d,u),p=hl(f,m,e,t,n),E=hl(x,g,e,t,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=E;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==a&&_!==s&&qa(o,h,l,d,c,u,_.x,_.y)&&vt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==a&&y!==s&&qa(o,h,l,d,c,u,y.x,y.y)&&vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==a&&_!==s&&qa(o,h,l,d,c,u,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=E;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==a&&y!==s&&qa(o,h,l,d,c,u,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fp(i,e){let t=i;do{const n=t.prev,a=t.next.next;!wa(n,a)&&cu(n,t,t.next,a)&&dr(n,a)&&dr(a,n)&&(e.push(n.i,t.i,a.i),ur(t),ur(t.next),t=i=a),t=t.next}while(t!==i);return zi(t)}function pp(i,e,t,n,a,r){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Sp(s,o)){let l=du(s,o);s=zi(s,s.next),l=zi(l,l.next),cr(s,e,t,n,a,r,0),cr(l,e,t,n,a,r,0);return}o=o.next}s=s.next}while(s!==i)}function mp(i,e,t,n){const a=[];for(let r=0,s=e.length;r<s;r++){const o=e[r]*n,l=r<s-1?e[r+1]*n:i.length,c=ou(i,o,l,n,!1);c===c.next&&(c.steiner=!0),a.push(Mp(c))}a.sort(gp);for(let r=0;r<a.length;r++)t=xp(a[r],t);return t}function gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=n-a}return t}function xp(i,e){const t=_p(i,e);if(!t)return e;const n=du(t,i);return zi(n,n.next),zi(t,t.next)}function _p(i,e){let t=e;const n=i.x,a=i.y;let r=-1/0,s;if(wa(i,t))return t;do{if(wa(i,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,s=t.x<t.next.x?t:t.next,d===n))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0;t=s;do{if(n>=t.x&&t.x>=l&&n!==t.x&&lu(a<c?n:r,a,l,c,a<c?r:n,a,t.x,t.y)){const d=Math.abs(a-t.y)/(n-t.x);dr(t,i)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&vp(s,t)))&&(s=t,h=d)}t=t.next}while(t!==o);return s}function vp(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function bp(i,e,t,n){let a=i;do a.z===0&&(a.z=hl(a.x,a.y,e,t,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,yp(a)}function yp(i){let e,t=1;do{let n=i,a;i=null;let r=null;for(e=0;n;){e++;let s=n,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(a=n,n=n.nextZ,o--):(a=s,s=s.nextZ,l--),r?r.nextZ=a:i=a,a.prevZ=r,r=a;n=s}r.nextZ=null,t*=2}while(e>1);return i}function hl(i,e,t,n,a){return i=(i-t)*a|0,e=(e-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lu(i,e,t,n,a,r,s,o){return(a-s)*(e-o)>=(i-s)*(r-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(a-s)*(n-o)}function qa(i,e,t,n,a,r,s,o){return!(i===s&&e===o)&&lu(i,e,t,n,a,r,s,o)}function Sp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ep(i,e)&&(dr(i,e)&&dr(e,i)&&Tp(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||wa(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wa(i,e){return i.x===e.x&&i.y===e.y}function cu(i,e,t,n){const a=$r(vt(i,e,t)),r=$r(vt(i,e,n)),s=$r(vt(t,n,i)),o=$r(vt(t,n,e));return!!(a!==r&&s!==o||a===0&&qr(i,t,e)||r===0&&qr(i,n,e)||s===0&&qr(t,i,n)||o===0&&qr(t,e,n))}function qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function Ep(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function dr(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function Tp(i,e){let t=i,n=!1;const a=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&a<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function du(i,e){const t=fl(i.i,i.x,i.y),n=fl(e.i,e.x,e.y),a=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=a,a.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xc(i,e,t,n){const a=fl(i,e,t);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wp(i,e,t,n){let a=0;for(let r=e,s=t-n;r<t;r+=n)a+=(i[s]-i[r])*(i[r+1]+i[s+1]),s=r;return a}class Ap{static triangulate(e,t,n=2){return dp(e,t,n)}}class ua{static area(e){const t=e.length;let n=0;for(let a=t-1,r=0;r<t;a=r++)n+=e[a].x*e[r].y-e[r].x*e[a].y;return n*.5}static isClockWise(e){return ua.area(e)<0}static triangulateShape(e,t){const n=[],a=[],r=[];jc(e),qc(n,e);let s=e.length;t.forEach(jc);for(let l=0;l<t.length;l++)a.push(s),s+=t[l].length,qc(n,t[l]);const o=Ap.triangulate(n,a);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function jc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class uu extends Pt{constructor(e=new cp([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,a=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s(c)}this.setAttribute("position",new at(a,3)),this.setAttribute("uv",new at(r,2)),this.computeVertexNormals();function s(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Rp;let _,y=!1,v,b,A,P;p&&(_=p.getSpacedPoints(h),y=!0,u=!1,v=p.computeFrenetFrames(h,!1),b=new I,A=new I,P=new I),u||(g=0,f=0,m=0,x=0);const T=o.extractPoints(c);let S=T.shape;const L=T.holes;if(!ua.isClockWise(S)){S=S.reverse();for(let Q=0,C=L.length;Q<C;Q++){const Z=L[Q];ua.isClockWise(Z)&&(L[Q]=Z.reverse())}}function k(Q){const Z=10000000000000001e-36;let ie=Q[0];for(let le=1;le<=Q.length;le++){const te=le%Q.length,Se=Q[te],pe=Se.x-ie.x,be=Se.y-ie.y,R=pe*pe+be*be,M=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(ie.x),Math.abs(ie.y)),O=Z*M*M;if(R<=O){Q.splice(te,1),le--;continue}ie=Se}}k(S),L.forEach(k);const G=L.length,W=S;for(let Q=0;Q<G;Q++){const C=L[Q];S=S.concat(C)}function j(Q,C,Z){return C||Ye("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(C,Z)}const ae=S.length;function X(Q,C,Z){let ie,le,te;const Se=Q.x-C.x,pe=Q.y-C.y,be=Z.x-Q.x,R=Z.y-Q.y,M=Se*Se+pe*pe,O=Se*R-pe*be;if(Math.abs(O)>Number.EPSILON){const H=Math.sqrt(M),K=Math.sqrt(be*be+R*R),V=C.x-pe/H,Ce=C.y+Se/H,me=Z.x-R/K,Le=Z.y+be/K,Ae=((me-V)*R-(Le-Ce)*be)/(Se*R-pe*be);ie=V+Se*Ae-Q.x,le=Ce+pe*Ae-Q.y;const ee=ie*ie+le*le;if(ee<=2)return new se(ie,le);te=Math.sqrt(ee/2)}else{let H=!1;Se>Number.EPSILON?be>Number.EPSILON&&(H=!0):Se<-Number.EPSILON?be<-Number.EPSILON&&(H=!0):Math.sign(pe)===Math.sign(R)&&(H=!0),H?(ie=-pe,le=Se,te=Math.sqrt(M)):(ie=Se,le=pe,te=Math.sqrt(M/2))}return new se(ie/te,le/te)}const re=[];for(let Q=0,C=W.length,Z=C-1,ie=Q+1;Q<C;Q++,Z++,ie++)Z===C&&(Z=0),ie===C&&(ie=0),re[Q]=X(W[Q],W[Z],W[ie]);const ce=[];let we,qe=re.concat();for(let Q=0,C=G;Q<C;Q++){const Z=L[Q];we=[];for(let ie=0,le=Z.length,te=le-1,Se=ie+1;ie<le;ie++,te++,Se++)te===le&&(te=0),Se===le&&(Se=0),we[ie]=X(Z[ie],Z[te],Z[Se]);ce.push(we),qe=qe.concat(we)}let Ze;if(g===0)Ze=ua.triangulateShape(W,L);else{const Q=[],C=[];for(let Z=0;Z<g;Z++){const ie=Z/g,le=f*Math.cos(ie*Math.PI/2),te=m*Math.sin(ie*Math.PI/2)+x;for(let Se=0,pe=W.length;Se<pe;Se++){const be=j(W[Se],re[Se],te);De(be.x,be.y,-le),ie===0&&Q.push(be)}for(let Se=0,pe=G;Se<pe;Se++){const be=L[Se];we=ce[Se];const R=[];for(let M=0,O=be.length;M<O;M++){const H=j(be[M],we[M],te);De(H.x,H.y,-le),ie===0&&R.push(H)}ie===0&&C.push(R)}}Ze=ua.triangulateShape(Q,C)}const rt=Ze.length,lt=m+x;for(let Q=0;Q<ae;Q++){const C=u?j(S[Q],qe[Q],lt):S[Q];y?(A.copy(v.normals[0]).multiplyScalar(C.x),b.copy(v.binormals[0]).multiplyScalar(C.y),P.copy(_[0]).add(A).add(b),De(P.x,P.y,P.z)):De(C.x,C.y,0)}for(let Q=1;Q<=h;Q++)for(let C=0;C<ae;C++){const Z=u?j(S[C],qe[C],lt):S[C];y?(A.copy(v.normals[Q]).multiplyScalar(Z.x),b.copy(v.binormals[Q]).multiplyScalar(Z.y),P.copy(_[Q]).add(A).add(b),De(P.x,P.y,P.z)):De(Z.x,Z.y,d/h*Q)}for(let Q=g-1;Q>=0;Q--){const C=Q/g,Z=f*Math.cos(C*Math.PI/2),ie=m*Math.sin(C*Math.PI/2)+x;for(let le=0,te=W.length;le<te;le++){const Se=j(W[le],re[le],ie);De(Se.x,Se.y,d+Z)}for(let le=0,te=L.length;le<te;le++){const Se=L[le];we=ce[le];for(let pe=0,be=Se.length;pe<be;pe++){const R=j(Se[pe],we[pe],ie);y?De(R.x,R.y+_[h-1].y,_[h-1].x+Z):De(R.x,R.y,d+Z)}}}q(),J();function q(){const Q=a.length/3;if(u){let C=0,Z=ae*C;for(let ie=0;ie<rt;ie++){const le=Ze[ie];Re(le[2]+Z,le[1]+Z,le[0]+Z)}C=h+g*2,Z=ae*C;for(let ie=0;ie<rt;ie++){const le=Ze[ie];Re(le[0]+Z,le[1]+Z,le[2]+Z)}}else{for(let C=0;C<rt;C++){const Z=Ze[C];Re(Z[2],Z[1],Z[0])}for(let C=0;C<rt;C++){const Z=Ze[C];Re(Z[0]+ae*h,Z[1]+ae*h,Z[2]+ae*h)}}n.addGroup(Q,a.length/3-Q,0)}function J(){const Q=a.length/3;let C=0;ye(W,C),C+=W.length;for(let Z=0,ie=L.length;Z<ie;Z++){const le=L[Z];ye(le,C),C+=le.length}n.addGroup(Q,a.length/3-Q,1)}function ye(Q,C){let Z=Q.length;for(;--Z>=0;){const ie=Z;let le=Z-1;le<0&&(le=Q.length-1);for(let te=0,Se=h+g*2;te<Se;te++){const pe=ae*te,be=ae*(te+1),R=C+ie+pe,M=C+le+pe,O=C+le+be,H=C+ie+be;$e(R,M,O,H)}}}function De(Q,C,Z){l.push(Q),l.push(C),l.push(Z)}function Re(Q,C,Z){pt(Q),pt(C),pt(Z);const ie=a.length/3,le=E.generateTopUV(n,a,ie-3,ie-2,ie-1);Be(le[0]),Be(le[1]),Be(le[2])}function $e(Q,C,Z,ie){pt(Q),pt(C),pt(ie),pt(C),pt(Z),pt(ie);const le=a.length/3,te=E.generateSideWallUV(n,a,le-6,le-3,le-2,le-1);Be(te[0]),Be(te[1]),Be(te[3]),Be(te[1]),Be(te[2]),Be(te[3])}function pt(Q){a.push(l[Q*3+0]),a.push(l[Q*3+1]),a.push(l[Q*3+2])}function Be(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cp(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}const a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new ps[a.type]().fromJSON(a)),new uu(n,e.options)}}const Rp={generateTopUV:function(i,e,t,n,a){const r=e[t*3],s=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[a*3],h=e[a*3+1];return[new se(r,s),new se(o,l),new se(c,h)]},generateSideWallUV:function(i,e,t,n,a,r){const s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[a*3],f=e[a*3+1],m=e[a*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new se(s,1-l),new se(c,1-d),new se(u,1-m),new se(x,1-p)]:[new se(o,1-l),new se(h,1-d),new se(f,1-m),new se(g,1-p)]}};function Cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,a=i.length;n<a;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class hu extends Ss{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new hu(e.radius,e.detail)}}class fu extends Pt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:a},t=Math.floor(t),a=Fe(a,0,Math.PI*2);const r=[],s=[],o=[],l=[],c=[],h=1/t,d=new I,u=new se,f=new I,m=new I,x=new I;let g=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:g=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let E=0;E<=t;E++){const _=n+E*h*a,y=Math.sin(_),v=Math.cos(_);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*y,d.y=e[b].y,d.z=e[b].x*v,s.push(d.x,d.y,d.z),u.x=E/t,u.y=b/(e.length-1),o.push(u.x,u.y);const A=l[3*b+0]*y,P=l[3*b+1],T=l[3*b+0]*v;c.push(A,P,T)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){const y=_+E*e.length,v=y,b=y+e.length,A=y+e.length+1,P=y+1;r.push(v,b,P),r.push(A,P,b)}this.setIndex(r),this.setAttribute("position",new at(s,3)),this.setAttribute("uv",new at(o,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fu(e.points,e.segments,e.phiStart,e.phiLength)}}class Es extends Pt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const r=e/2,s=t/2,o=Math.floor(n),l=Math.floor(a),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const E=p*u-s;for(let _=0;_<c;_++){const y=_*d-r;m.push(y,-E,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){const _=E+c*p,y=E+c*(p+1),v=E+1+c*(p+1),b=E+1+c*p;f.push(_,y,b),f.push(y,v,b)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.width,e.height,e.widthSegments,e.heightSegments)}}class pu extends Pt{constructor(e=1,t=32,n=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(s+o,Math.PI);let c=0;const h=[],d=new I,u=new I,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const E=[],_=p/n;let y=0;p===0&&s===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){const b=v/t;d.x=-e*Math.cos(a+b*r)*Math.sin(s+_*o),d.y=e*Math.cos(s+_*o),d.z=e*Math.sin(a+b*r)*Math.sin(s+_*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(b+y,1-_),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){const _=h[p][E+1],y=h[p][E],v=h[p+1][E],b=h[p+1][E+1];(p!==0||s>0)&&f.push(_,y,b),(p!==n-1||l<Math.PI)&&f.push(y,v,b)}this.setIndex(f),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mu extends Pt{constructor(e=1,t=.4,n=12,a=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:r},n=Math.floor(n),a=Math.floor(a);const s=[],o=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let m=0;m<=a;m++){const x=m/a*r,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/a),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=a;m++){const x=(a+1)*f+m-1,g=(a+1)*(f-1)+m-1,p=(a+1)*(f-1)+m,E=(a+1)*f+m;s.push(x,g,E),s.push(g,p,E)}this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class gu extends Pt{constructor(e=new ru(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,a=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:a,closed:r};const s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new I,l=new I,c=new se;let h=new I;const d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),E(),p()}function g(_){h=e.getPointAt(_/t,h);const y=s.normals[_],v=s.binormals[_];for(let b=0;b<=a;b++){const A=b/a*Math.PI*2,P=Math.sin(A),T=-Math.cos(A);l.x=T*y.x+P*v.x,l.y=T*y.y+P*v.y,l.z=T*y.z+P*v.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=a;y++){const v=(a+1)*(_-1)+(y-1),b=(a+1)*_+(y-1),A=(a+1)*_+y,P=(a+1)*(_-1)+y;m.push(v,b,P),m.push(b,A,P)}}function E(){for(let _=0;_<=t;_++)for(let y=0;y<=a;y++)c.x=_/t,c.y=y/a,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new gu(new ps[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Yv extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pp extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kv extends Pp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Jv extends vi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Lp extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ip extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Yr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Np(i){function e(a,r){return i[a]-i[r]}const t=i.length,n=new Array(t);for(let a=0;a!==t;++a)n[a]=a;return n.sort(e),n}function $c(i,e,t){const n=i.length,a=new i.constructor(n);for(let r=0,s=0;s!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)a[s++]=i[o+l]}return a}function xu(i,e,t,n){let a=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[a++];if(r===void 0)return;let s=r[n];if(s!==void 0)if(Array.isArray(s))do s=r[n],s!==void 0&&(e.push(r.time),t.push(...s)),r=i[a++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[n],s!==void 0&&(e.push(r.time),s.toArray(t,t.length)),r=i[a++];while(r!==void 0);else do s=r[n],s!==void 0&&(e.push(r.time),t.push(s)),r=i[a++];while(r!==void 0)}class Ts{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,a=t[n],r=t[n-1];n:{e:{let s;t:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=a,a=t[++n],e<a)break e}s=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(a=r,r=t[--n-1],e>=r)break e}s=n,n=0;break t}break n}for(;n<s;){const o=n+s>>>1;e<t[o]?s=o:n=o+1}if(a=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,a)}return this.interpolate_(n,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Up extends Ts{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(e,t,n){const a=this.parameterPositions;let r=e-2,s=e+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case sc:r=e,o=2*t-n;break;case oc:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sc:s=e,l=2*n-t;break;case oc:s=1,l=n+a[1]-a[0];break;default:s=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(e,t,n,a){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(a-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,E=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let v=0;v!==o;++v)r[v]=p*s[h+v]+E*s[c+v]+_*s[l+v]+y*s[d+v];return r}}class Op extends Ts{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(a-t),d=1-h;for(let u=0;u!==o;++u)r[u]=s[c+u]*d+s[l+u]*h;return r}}class Fp extends Ts{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}}class Tn{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yr(t,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yr(e.times,Array),values:Yr(e.values,Array)};const a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Up(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case Ds:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return Ds}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e}return this}trim(e,t){const n=this.times,a=n.length;let r=0,s=a-1;for(;r!==a&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);const o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,a=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(a!==void 0&&Dp(a))for(let o=0,l=a.length;o!==l;++o){const c=a[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===Ds,r=e.length-1;let s=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(a)l=!0;else{const d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const x=t[d+m];if(x!==t[u+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];const d=o*n,u=s*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ll;class La extends Tn{constructor(e,t,n){super(e,t,n)}}La.prototype.ValueTypeName="bool";La.prototype.ValueBufferType=Array;La.prototype.DefaultInterpolation=ls;La.prototype.InterpolantFactoryMethodLinear=void 0;La.prototype.InterpolantFactoryMethodSmooth=void 0;class _u extends Tn{constructor(e,t,n,a){super(e,t,n,a)}}_u.prototype.ValueTypeName="color";class ms extends Tn{constructor(e,t,n,a){super(e,t,n,a)}}ms.prototype.ValueTypeName="number";class zp extends Ts{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){const r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(a-t);let c=e*o;for(let h=c+o;c!==h;c+=4)Pa.slerpFlat(r,0,s,c-o,s,c,l);return r}}class ws extends Tn{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new zp(this.times,this.values,this.getValueSize(),e)}}ws.prototype.ValueTypeName="quaternion";ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Ia extends Tn{constructor(e,t,n){super(e,t,n)}}Ia.prototype.ValueTypeName="string";Ia.prototype.ValueBufferType=Array;Ia.prototype.DefaultInterpolation=ls;Ia.prototype.InterpolantFactoryMethodLinear=void 0;Ia.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends Tn{constructor(e,t,n,a){super(e,t,n,a)}}gs.prototype.ValueTypeName="vector";class Zv{constructor(e="",t=-1,n=[],a=zh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=a,this.uuid=on(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,a=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(kp(n[s]).scale(a));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,a={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,s=n.length;r!==s;++r)t.push(Tn.toJSON(n[r]));return a}static CreateFromMorphTargetSequence(e,t,n,a){const r=t.length,s=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Np(l);l=$c(l,1,h),c=$c(c,1,h),!a&&l[0]===0&&(l.push(r),c.push(c[0])),s.push(new ms(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const a=e;n=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<n.length;a++)if(n[a].name===t)return n[a];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const a={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let u=a[d];u||(a[d]=u=[]),u.push(c)}}const s=[];for(const o in a)s.push(this.CreateFromMorphTargetSequence(o,a[o],t,n));return s}static parseAnimation(e,t){if(Pe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ye("AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,x){if(f.length!==0){const g=[],p=[];xu(f,g,p,m),g.length!==0&&x.push(new d(u,g,p))}},a=[],r=e.name||"default",s=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)f[u[m].morphTargets[x]]=-1;for(const x in f){const g=[],p=[];for(let E=0;E!==u[m].morphTargets.length;++E){const _=u[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}a.push(new ms(".morphTargetInfluence["+x+"]",g,p))}l=f.length*s}else{const f=".bones["+t[d].name+"]";n(gs,f+".position",u,"pos",a),n(ws,f+".quaternion",u,"rot",a),n(gs,f+".scale",u,"scl",a)}}return a.length===0?null:new this(r,l,a,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,a=e.length;n!==a;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Bp(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return _u;case"quaternion":return ws;case"bool":case"boolean":return La;case"string":return Ia}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function kp(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Bp(i.type);if(i.times===void 0){const t=[],n=[];xu(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Yn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Vp{constructor(e,t,n){const a=this;let r=!1,s=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&a.onStart!==void 0&&a.onStart(h,s,o),r=!0},this.itemEnd=function(h){s++,a.onProgress!==void 0&&a.onProgress(h,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Gp=new Vp;class Da{constructor(e){this.manager=e!==void 0?e:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(a,r){n.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Da.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wn={};class Hp extends Error{constructor(e,t){super(e),this.response=t}}class Wp extends Da{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Yn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:n,onError:a});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:n,onError:a});const s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Wn[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let x=0;const g=new ReadableStream({start(p){E();function E(){d.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;const v=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let b=0,A=h.length;b<A;b++){const P=h[b];P.onProgress&&P.onProgress(v)}p.enqueue(y),E()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Hp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Yn.add(`file:${e}`,c);const h=Wn[e];delete Wn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Wn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Wn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ia=new WeakMap;class Xp extends Da{constructor(e){super(e)}load(e,t,n,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,s=Yn.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let d=ia.get(s);d===void 0&&(d=[],ia.set(s,d)),d.push({onLoad:t,onError:a})}return s}const o=or("img");function l(){h(),t&&t(this);const d=ia.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}ia.delete(this),r.manager.itemEnd(e)}function c(d){h(),a&&a(d),Yn.remove(`image:${e}`);const u=ia.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}ia.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Yn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Qv extends Da{constructor(e){super(e)}load(e,t,n,a){const r=this,s=new Ms,o=new Wp(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(a!==void 0)a(h);else{h(h);return}}c.image!==void 0?s.image=c.image:c.data!==void 0&&(s.image.width=c.width,s.image.height=c.height,s.image.data=c.data),s.wrapS=c.wrapS!==void 0?c.wrapS:_n,s.wrapT=c.wrapT!==void 0?c.wrapT:_n,s.magFilter=c.magFilter!==void 0?c.magFilter:Ot,s.minFilter=c.minFilter!==void 0?c.minFilter:Ot,s.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(s.colorSpace=c.colorSpace),c.flipY!==void 0&&(s.flipY=c.flipY),c.format!==void 0&&(s.format=c.format),c.type!==void 0&&(s.type=c.type),c.mipmaps!==void 0&&(s.mipmaps=c.mipmaps,s.minFilter=di),c.mipmapCount===1&&(s.minFilter=Ot),c.generateMipmaps!==void 0&&(s.generateMipmaps=c.generateMipmaps),s.needsUpdate=!0,t&&t(s,c)},n,a),s}}class eb extends Da{constructor(e){super(e)}load(e,t,n,a){const r=new Dt,s=new Xp(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,a),r}}class As extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class tb extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const lo=new Je,Yc=new I,Kc=new I;class Ul{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Yc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yc),Kc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kc),t.updateMatrixWorld(),lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jp extends Ul{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ea*2*e.angle*this.focus,a=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||a!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=a,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class nb extends As{constructor(e,t,n=0,a=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=a,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new jp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Jc=new Je,Ha=new I,co=new I;class qp extends Ul{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,a=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ha.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ha),co.copy(n.position),co.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(co),n.updateMatrixWorld(),a.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Jc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc,n.coordinateSystem,n.reversedDepth)}}class ib extends As{constructor(e,t,n=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new qp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class vu extends jd{constructor(e=-1,t=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=n-e,s=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $p extends Ul{constructor(){super(new vu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ab extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new $p}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rb{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const uo=new WeakMap;class sb extends Da{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,s=Yn.get(`image-bitmap:${e}`);if(s!==void 0){if(r.manager.itemStart(e),s.then){s.then(c=>{if(uo.has(s)===!0)a&&a(uo.get(s)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0),s}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Yn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){a&&a(c),uo.set(l,c),Yn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Yn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Yp extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ob{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const Ol="\\[\\]\\.:\\/",Kp=new RegExp("["+Ol+"]","g"),Fl="[^"+Ol+"]",Jp="[^"+Ol.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",Fl),Qp=/(WCOD+)?/.source.replace("WCOD",Jp),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),nm=new RegExp("^"+Zp+Qp+em+tm+"$"),im=["material","materials","bones","map"];class am{constructor(e,t,n){const a=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=n.length;a!==r;++a)n[a].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ft{constructor(e,t,n){this.path=t,this.parsedPath=n||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,n):new ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){const t=nm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){const r=n.nodeName.substring(a+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let s=0;s<r.length;s++){const o=r[s];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,a=t.propertyName;let r=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const s=e[a];if(s===void 0){const c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=am;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class lb{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Fe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Zc=new I,Kr=new I,aa=new I,ra=new I,ho=new I,rm=new I,sm=new I;class cb{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Zc.subVectors(e,this.start),Kr.subVectors(this.end,this.start);const n=Kr.dot(Kr);let r=Kr.dot(Zc)/n;return t&&(r=Fe(r,0,1)),r}closestPointToPoint(e,t,n){const a=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(a).add(this.start)}distanceSqToLine3(e,t=rm,n=sm){const a=10000000000000001e-32;let r,s;const o=this.start,l=e.start,c=this.end,h=e.end;aa.subVectors(c,o),ra.subVectors(h,l),ho.subVectors(o,l);const d=aa.dot(aa),u=ra.dot(ra),f=ra.dot(ho);if(d<=a&&u<=a)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(d<=a)r=0,s=f/u,s=Fe(s,0,1);else{const m=aa.dot(ho);if(u<=a)s=0,r=Fe(-m/d,0,1);else{const x=aa.dot(ra),g=d*u-x*x;g!==0?r=Fe((x*f-m*u)/g,0,1):r=0,s=(x*r+f)/u,s<0?(s=0,r=Fe(-m/d,0,1)):s>1&&(s=1,r=Fe((x-m)/d,0,1))}}return t.copy(o).add(aa.multiplyScalar(r)),n.copy(l).add(ra.multiplyScalar(s)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class db extends ki{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Pe("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Qc(i,e,t,n){const a=om(n);switch(t){case Od:return i*e;case Sl:return i*e/a.components*a.byteLength;case El:return i*e/a.components*a.byteLength;case Tl:return i*e*2/a.components*a.byteLength;case wl:return i*e*2/a.components*a.byteLength;case Fd:return i*e*3/a.components*a.byteLength;case sn:return i*e*4/a.components*a.byteLength;case Al:return i*e*4/a.components*a.byteLength;case Qr:case es:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ts:case ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uo:case Fo:return Math.max(i,16)*Math.max(e,8)/4;case No:case Oo:return Math.max(i,8)*Math.max(e,8)/2;case zo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case al:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sl:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function om(i){switch(i){case Dn:case Id:return{byteLength:1,components:1};case ir:case Dd:case Ca:return{byteLength:2,components:1};case yl:case Ml:return{byteLength:2,components:4};case Fi:case bl:case vn:return{byteLength:4,components:1};case Nd:case Ud:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vl}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vl);function bu(){let i=null,e=!1,t=null,n=null;function a(r,s){t(r,s),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lm(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:a,remove:r,update:s}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Im=`#define PI 3.141592653589793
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
} // validated`,Dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,o0=`uniform sampler2D dfgLUT;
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:cm,alphahash_pars_fragment:dm,alphamap_fragment:um,alphamap_pars_fragment:hm,alphatest_fragment:fm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:xm,batching_vertex:_m,begin_vertex:vm,beginnormal_vertex:bm,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Pm,color_vertex:Lm,common:Im,cube_uv_reflection_fragment:Dm,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Um,displacementmap_vertex:Om,emissivemap_fragment:Fm,emissivemap_pars_fragment:zm,colorspace_fragment:Bm,colorspace_pars_fragment:km,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Hm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:t0,envmap_vertex:Xm,fog_vertex:jm,fog_pars_vertex:qm,fog_fragment:$m,fog_pars_fragment:Ym,gradientmap_pars_fragment:Km,lightmap_pars_fragment:Jm,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Qm,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:a0,lights_phong_pars_fragment:r0,lights_physical_fragment:s0,lights_physical_pars_fragment:o0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:d0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:x0,map_particle_pars_fragment:_0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:b0,morphinstance_vertex:y0,morphcolor_vertex:M0,morphnormal_vertex:S0,morphtarget_pars_vertex:E0,morphtarget_vertex:T0,normal_fragment_begin:w0,normal_fragment_maps:A0,normal_pars_fragment:R0,normal_pars_vertex:C0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:U0,opaque_fragment:O0,packing:F0,premultiplied_alpha_fragment:z0,project_vertex:B0,dithering_fragment:k0,dithering_pars_fragment:V0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:X0,shadowmap_vertex:j0,shadowmask_pars_fragment:q0,skinbase_vertex:$0,skinning_pars_vertex:Y0,skinning_vertex:K0,skinnormal_vertex:J0,specularmap_fragment:Z0,specularmap_pars_fragment:Q0,tonemapping_fragment:eg,tonemapping_pars_fragment:tg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:ag,uv_pars_vertex:rg,uv_vertex:sg,worldpos_vertex:og,background_vert:lg,background_frag:cg,backgroundCube_vert:dg,backgroundCube_frag:ug,cube_vert:hg,cube_frag:fg,depth_vert:pg,depth_frag:mg,distanceRGBA_vert:gg,distanceRGBA_frag:xg,equirect_vert:_g,equirect_frag:vg,linedashed_vert:bg,linedashed_frag:yg,meshbasic_vert:Mg,meshbasic_frag:Sg,meshlambert_vert:Eg,meshlambert_frag:Tg,meshmatcap_vert:wg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Ig,meshphysical_frag:Dg,meshtoon_vert:Ng,meshtoon_frag:Ug,points_vert:Og,points_frag:Fg,shadow_vert:zg,shadow_frag:Bg,sprite_vert:kg,sprite_frag:Vg},ge={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Rn={basic:{uniforms:Bt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Bt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Bt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Bt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Bt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Bt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Bt([ge.points,ge.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Bt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Bt([ge.common,ge.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Bt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Bt([ge.sprite,ge.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Bt([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Bt([ge.lights,ge.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Rn.physical={uniforms:Bt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Jr={r:0,b:0,g:0},wi=new Nn,Gg=new Je;function Hg(i,e,t,n,a,r,s){const o=new Ke(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1;const v=m(_);v===null?p(o,l):v&&v.isColor&&(p(v,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){const v=m(y);v&&(v.isCubeTexture||v.mapping===bs)?(h===void 0&&(h=new Sn(new gr(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Ta(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),wi.copy(y.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(wi)),h.material.toneMapped=it.getTransfer(v.colorSpace)!==ht,(d!==v||u!==v.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Sn(new Es(2,2),new Un({name:"BackgroundMaterial",uniforms:Ta(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=it.getTransfer(v.colorSpace)!==ht,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(Jr,Xd(i)),n.buffers.color.setClear(Jr.r,Jr.g,Jr.b,y,s)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:x,addToRenderList:g,dispose:E}}function Wg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null);let r=a,s=!1;function o(S,L,F,k,G){let W=!1;const j=d(k,F,L);r!==j&&(r=j,c(r.object)),W=f(S,k,F,G),W&&m(S,k,F,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,y(S,L,F,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,L,F){const k=F.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let W=G[L.id];W===void 0&&(W={},G[L.id]=W);let j=W[k];return j===void 0&&(j=u(l()),W[k]=j),j}function u(S){const L=[],F=[],k=[];for(let G=0;G<t;G++)L[G]=0,F[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,L,F,k){const G=r.attributes,W=L.attributes;let j=0;const ae=F.getAttributes();for(const X in ae)if(ae[X].location>=0){const ce=G[X];let we=W[X];if(we===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(we=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(we=S.instanceColor)),ce===void 0||ce.attribute!==we||we&&ce.data!==we.data)return!0;j++}return r.attributesNum!==j||r.index!==k}function m(S,L,F,k){const G={},W=L.attributes;let j=0;const ae=F.getAttributes();for(const X in ae)if(ae[X].location>=0){let ce=W[X];ce===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));const we={};we.attribute=ce,ce&&ce.data&&(we.data=ce.data),G[X]=we,j++}r.attributes=G,r.attributesNum=j,r.index=k}function x(){const S=r.newAttributes;for(let L=0,F=S.length;L<F;L++)S[L]=0}function g(S){p(S,0)}function p(S,L){const F=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;F[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),G[S]!==L&&(i.vertexAttribDivisor(S,L),G[S]=L)}function E(){const S=r.newAttributes,L=r.enabledAttributes;for(let F=0,k=L.length;F<k;F++)L[F]!==S[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function _(S,L,F,k,G,W,j){j===!0?i.vertexAttribIPointer(S,L,F,G,W):i.vertexAttribPointer(S,L,F,k,G,W)}function y(S,L,F,k){x();const G=k.attributes,W=F.getAttributes(),j=L.defaultAttributeValues;for(const ae in W){const X=W[ae];if(X.location>=0){let re=G[ae];if(re===void 0&&(ae==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),ae==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){const ce=re.normalized,we=re.itemSize,qe=e.get(re);if(qe===void 0)continue;const Ze=qe.buffer,rt=qe.type,lt=qe.bytesPerElement,q=rt===i.INT||rt===i.UNSIGNED_INT||re.gpuType===bl;if(re.isInterleavedBufferAttribute){const J=re.data,ye=J.stride,De=re.offset;if(J.isInstancedInterleavedBuffer){for(let Re=0;Re<X.locationSize;Re++)p(X.location+Re,J.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Re=0;Re<X.locationSize;Re++)g(X.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Re=0;Re<X.locationSize;Re++)_(X.location+Re,we/X.locationSize,rt,ce,ye*lt,(De+we/X.locationSize*Re)*lt,q)}else{if(re.isInstancedBufferAttribute){for(let J=0;J<X.locationSize;J++)p(X.location+J,re.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let J=0;J<X.locationSize;J++)g(X.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let J=0;J<X.locationSize;J++)_(X.location+J,we/X.locationSize,rt,ce,we*lt,we/X.locationSize*J*lt,q)}}else if(j!==void 0){const ce=j[ae];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(X.location,ce);break;case 3:i.vertexAttrib3fv(X.location,ce);break;case 4:i.vertexAttrib4fv(X.location,ce);break;default:i.vertexAttrib1fv(X.location,ce)}}}}E()}function v(){P();for(const S in n){const L=n[S];for(const F in L){const k=L[F];for(const G in k)h(k[G].object),delete k[G];delete L[F]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const F in L){const k=L[F];for(const G in k)h(k[G].object),delete k[G];delete L[F]}delete n[S.id]}function A(S){for(const L in n){const F=n[L];if(F[S.id]===void 0)continue;const k=F[S.id];for(const G in k)h(k[G].object),delete k[G];delete F[S.id]}}function P(){T(),s=!0,r!==a&&(r=a,c(r.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function Xg(i,e,t){let n;function a(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function s(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)s(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];t.update(m,n,1)}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jg(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(A){return!(A!==sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===Ca&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:v,maxSamples:b}}function qg(i){const e=this;let t=null,n=0,a=!1,r=!1;const s=new Ri,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||a;return a=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!a||m===null||m.length===0||r&&!g)r?h(null):c();else{const E=r?0:n,_=E*4;let y=p.clippingState||null;l.value=y,y=h(m,u,_,f);for(let v=0;v!==_;++v)y[v]=t[v];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)s.copy(d[_]).applyMatrix4(E,o),s.normal.toArray(g,y),g[y+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function $g(i){let e=new WeakMap;function t(s,o){return o===Po?s.mapping=ya:o===Lo&&(s.mapping=Ma),s}function n(s){if(s&&s.isTexture){const o=s.mapping;if(o===Po||o===Lo)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new Bf(l.height);return c.fromEquirectangularTexture(i,s),e.set(s,c),s.addEventListener("dispose",a),t(c.texture,s.mapping)}else return null}}return s}function a(s){const o=s.target;o.removeEventListener("dispose",a);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ui=4,ed=[.125,.215,.35,.446,.526,.582],Pi=20,Yg=256,Wa=new vu,td=new Ke;let fo=null,po=0,mo=0,go=!1;const Kg=new I;class nd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,a=100,r={}){const{size:s=256,position:o=Kg}=r;fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,a,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(fo,po,mo),this._renderer.xr.enabled=go,e.scissorTest=!1,sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ya||e.mapping===Ma?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:Ca,format:sn,colorSpace:Sa,depthBuffer:!1},a=id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Jg(r)),this._blurMaterial=Qg(r,e,t)}return a}_compileMaterial(e){const t=new Sn(new Pt,e);this._renderer.compile(t,Wa)}_sceneToCubeUV(e,t,n,a,r){const l=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(td),d.toneMapping=hi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(a),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Sn(new gr,new Gd({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,g=x.material;let p=!1;const E=e.background;E?E.isColor&&(g.color.copy(E),e.background=null,p=!0):(g.color.copy(td),p=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));const v=this._cubeSize;sa(a,y*v,_>2?v:0,v,v),d.setRenderTarget(a),p&&d.render(x,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=E}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===ya||e.mapping===Ma;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());const r=a?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;sa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,Wa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let r=1;r<a;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const a=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){const E=3*Math.max(this._cubeSize,16),_=4*this._cubeSize;this._ggxMaterial=Zg(this._lodMax,E,_)}const s=this._ggxMaterial,o=this._lodMeshes[n];o.material=s;const l=s.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=.05+c*.95,f=d*u,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-ui?n-m+ui:0),p=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,sa(r,g,p,3*x,2*x),a.setRenderTarget(r),a.render(o,Wa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,sa(e,g,p,3*x,2*x),a.setRenderTarget(e),a.render(o,Wa)}_blur(e,t,n,a,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,a,"latitudinal",r),this._halfBlur(s,e,n,n,a,"longitudinal",r)}_halfBlur(e,t,n,a,r,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&Ye("blur direction must be either latitudinal or longitudinal!");const h=3,d=this._lodMeshes[a];d.material=c;const u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Pi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Pi;g>Pi&&Pe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Pi}`);const p=[];let E=0;for(let A=0;A<Pi;++A){const P=A/x,T=Math.exp(-P*P/2);p.push(T),A===0?E+=T:A<g&&(E+=2*T)}for(let A=0;A<p.length;A++)p[A]=p[A]/E;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;const y=this._sizeLods[a],v=3*y*(a>_-ui?a-_+ui:0),b=4*(this._cubeSize-y);sa(t,v,b,3*y,2*y),l.setRenderTarget(t),l.render(d,Wa)}}function Jg(i){const e=[],t=[],n=[];let a=i;const r=i-ui+1+ed.length;for(let s=0;s<r;s++){const o=Math.pow(2,a);e.push(o);let l=1/o;s>i-ui?l=ed[s-i+ui-1]:s===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*f),_=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let b=0;b<f;b++){const A=b%3*2/3-1,P=b>2?0:-1,T=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];E.set(T,x*m*b),_.set(u,g*m*b);const S=[b,b,b,b,b,b];y.set(S,p*m*b)}const v=new Pt;v.setAttribute("position",new ln(E,x)),v.setAttribute("uv",new ln(_,g)),v.setAttribute("faceIndex",new ln(y,p)),n.push(new Sn(v,null)),a>ui&&a--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function id(i,e,t){const n=new gi(i,e,t);return n.texture.mapping=bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function Zg(i,e,t){return new Un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Yg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rs(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Qg(i,e,t){const n=new Float32Array(Pi),a=new I(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Rs(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function ad(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rs(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function rd(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Rs(){return`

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
	`}function ex(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Po||l===Lo,h=l===ya||l===Ma;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new nd(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&a(f)?(t===null&&(t=new nd(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function a(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function tx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&lr("WebGLRenderer: "+n+" extension not supported."),a}}}function nx(i,e,t,n){const a={},r=new WeakMap;function s(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",s),delete a[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",s),a[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const E=f.array;x=f.version;for(let _=0,y=E.length;_<y;_+=3){const v=E[_+0],b=E[_+1],A=E[_+2];u.push(v,b,b,A,A,v)}}else if(m!==void 0){const E=m.array;x=m.version;for(let _=0,y=E.length/3-1;_<y;_+=3){const v=_+0,b=_+1,A=_+2;u.push(v,b,b,A,A,v)}}else return;const g=new(Bd(u)?Wd:Hd)(u,1);g.version=x;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function ix(i,e,t){let n;function a(u){n=u}let r,s;function o(u){r=u.type,s=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*s),t.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*s,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/s,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*x[E];t.update(p,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ax(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function rx(i,e,t){const n=new WeakMap,a=new st;function r(s,o,l){const c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let _=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,v=1;y>e.maxTextureSize&&(v=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const b=new Float32Array(y*v*4*d),A=new Ll(b,y,v,d);A.type=vn,A.needsUpdate=!0;const P=_*4;for(let S=0;S<d;S++){const L=g[S],F=p[S],k=E[S],G=y*v*4*S;for(let W=0;W<L.count;W++){const j=W*P;f===!0&&(a.fromBufferAttribute(L,W),b[G+j+0]=a.x,b[G+j+1]=a.y,b[G+j+2]=a.z,b[G+j+3]=0),m===!0&&(a.fromBufferAttribute(F,W),b[G+j+4]=a.x,b[G+j+5]=a.y,b[G+j+6]=a.z,b[G+j+7]=0),x===!0&&(a.fromBufferAttribute(k,W),b[G+j+8]=a.x,b[G+j+9]=a.y,b[G+j+10]=a.z,b[G+j+11]=k.itemSize===4?a.w:1)}}u={count:d,texture:A,size:new se(y,v)},n.set(o,u),o.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sx(i,e,t,n){let a=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(a.get(d)!==c&&(e.update(d),a.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;a.get(u)!==c&&(u.update(),a.set(u,c))}return d}function s(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:s}}const yu=new Dt,sd=new Jd(1,1),Mu=new Ll,Su=new vf,Eu=new qd,od=[],ld=[],cd=new Float32Array(16),dd=new Float32Array(9),ud=new Float32Array(4);function Na(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let r=od[a];if(r===void 0&&(r=new Float32Array(a),od[a]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cs(i,e){let t=ld[e];t===void 0&&(t=new Int32Array(e),ld[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ox(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function cx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function ux(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),wt(t,n)}}function hx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;dd.set(n),i.uniformMatrix3fv(this.addr,!1,dd),wt(t,n)}}function fx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;cd.set(n),i.uniformMatrix4fv(this.addr,!1,cd),wt(t,n)}}function px(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function gx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function xx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function _x(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function yx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function Mx(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(sd.compareFunction=zd,r=sd):r=yu,t.setTexture2D(e||r,a)}function Sx(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Su,a)}function Ex(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||Eu,a)}function Tx(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Mu,a)}function wx(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return dx;case 35674:return ux;case 35675:return hx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return vx;case 36295:return bx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Tx}}function Ax(i,e){i.uniform1fv(this.addr,e)}function Rx(i,e){const t=Na(e,this.size,2);i.uniform2fv(this.addr,t)}function Cx(i,e){const t=Na(e,this.size,3);i.uniform3fv(this.addr,t)}function Px(i,e){const t=Na(e,this.size,4);i.uniform4fv(this.addr,t)}function Lx(i,e){const t=Na(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ix(i,e){const t=Na(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dx(i,e){const t=Na(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Nx(i,e){i.uniform1iv(this.addr,e)}function Ux(i,e){i.uniform2iv(this.addr,e)}function Ox(i,e){i.uniform3iv(this.addr,e)}function Fx(i,e){i.uniform4iv(this.addr,e)}function zx(i,e){i.uniform1uiv(this.addr,e)}function Bx(i,e){i.uniform2uiv(this.addr,e)}function kx(i,e){i.uniform3uiv(this.addr,e)}function Vx(i,e){i.uniform4uiv(this.addr,e)}function Gx(i,e,t){const n=this.cache,a=e.length,r=Cs(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTexture2D(e[s]||yu,r[s])}function Hx(i,e,t){const n=this.cache,a=e.length,r=Cs(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||Su,r[s])}function Wx(i,e,t){const n=this.cache,a=e.length,r=Cs(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||Eu,r[s])}function Xx(i,e,t){const n=this.cache,a=e.length,r=Cs(t,a);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||Mu,r[s])}function jx(i){switch(i){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Lx;case 35675:return Ix;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ux;case 35668:case 35672:return Ox;case 35669:case 35673:return Fx;case 5125:return zx;case 36294:return Bx;case 36295:return kx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}class qx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wx(t.type)}}class $x{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}}class Yx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let r=0,s=a.length;r!==s;++r){const o=a[r];o.setValue(e,t[o.id],n)}}}const xo=/(\w+)(\])?(\[|\.)?/g;function hd(i,e){i.seq.push(e),i.map[e.id]=e}function Kx(i,e,t){const n=i.name,a=n.length;for(xo.lastIndex=0;;){const r=xo.exec(n),s=xo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){hd(t,c===void 0?new qx(o,i,e):new $x(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Yx(o),hd(t,d)),t=d}}}class is{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const r=e.getActiveUniform(t,a),s=e.getUniformLocation(t,r.name);Kx(r,s,this)}}setValue(e,t,n,a){const r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,s=t.length;r!==s;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,r=e.length;a!==r;++a){const s=e[a];s.id in t&&n.push(s)}return n}}function fd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Jx=37297;let Zx=0;function Qx(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const pd=new We;function e1(i){it._getMatrix(pd,it.workingColorSpace,i);const e=`mat3( ${pd.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case cs:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function md(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Qx(i.getShaderSource(e),o)}else return r}function t1(i,e){const t=e1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function n1(i,e){let t;switch(e){case Ch:t="Linear";break;case Ph:t="Reinhard";break;case Lh:t="Cineon";break;case Ih:t="ACESFilmic";break;case Nh:t="AgX";break;case Uh:t="Neutral";break;case Dh:t="Custom";break;default:Pe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Zr=new I;function i1(){it.getLuminanceCoefficients(Zr);const i=Zr.x.toFixed(4),e=Zr.y.toFixed(4),t=Zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function r1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const r=i.getActiveAttrib(e,a),s=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function $a(i){return i!==""}function gd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(o1,c1)}const l1=new Map;function c1(i,e){let t=Xe[e];if(t===void 0){const n=l1.get(e);if(n!==void 0)t=Xe[n],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pl(t)}const d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(i){return i.replace(d1,u1)}function u1(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function vd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function h1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function f1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ya:case Ma:e="ENVMAP_TYPE_CUBE";break;case bs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ma&&(e="ENVMAP_MODE_REFRACTION"),e}function m1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pd:e="ENVMAP_BLENDING_MULTIPLY";break;case Ah:e="ENVMAP_BLENDING_MIX";break;case Rh:e="ENVMAP_BLENDING_ADD";break}return e}function g1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x1(i,e,t,n){const a=i.getContext(),r=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=h1(t),c=f1(t),h=p1(t),d=m1(t),u=g1(t),f=a1(t),m=r1(r),x=a.createProgram();let g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($a).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($a).join(`
`),p.length>0&&(p+=`
`)):(g=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==hi?n1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,t1("linearToOutputTexel",t.outputColorSpace),i1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),s=pl(s),s=gd(s,t),s=xd(s,t),o=pl(o),o=gd(o,t),o=xd(o,t),s=_d(s),o=_d(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=E+g+s,y=E+p+o,v=fd(a,a.VERTEX_SHADER,_),b=fd(a,a.FRAGMENT_SHADER,y);a.attachShader(x,v),a.attachShader(x,b),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function A(L){if(i.debug.checkShaderErrors){const F=a.getProgramInfoLog(x)||"",k=a.getShaderInfoLog(v)||"",G=a.getShaderInfoLog(b)||"",W=F.trim(),j=k.trim(),ae=G.trim();let X=!0,re=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,x,v,b);else{const ce=md(a,v,"vertex"),we=md(a,b,"fragment");Ye("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+ce+`
`+we)}else W!==""?Pe("WebGLProgram: Program Info Log:",W):(j===""||ae==="")&&(re=!1);re&&(L.diagnostics={runnable:X,programLog:W,vertexShader:{log:j,prefix:g},fragmentShader:{log:ae,prefix:p}})}a.deleteShader(v),a.deleteShader(b),P=new is(a,x),T=s1(a,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(x,Jx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=b,this}let _1=0;class v1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new b1(e),t.set(e,n)),n}}class b1{constructor(e){this.id=_1++,this.code=e,this.usedTimes=0}}function y1(i,e,t,n,a,r,s){const o=new kd,l=new v1,c=new Set,h=[],d=a.logarithmicDepthBuffer,u=a.vertexTextures;let f=a.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,S,L,F,k){const G=F.fog,W=k.geometry,j=T.isMeshStandardMaterial?F.environment:null,ae=(T.isMeshStandardMaterial?t:e).get(T.envMap||j),X=ae&&ae.mapping===bs?ae.image.height:null,re=m[T.type];T.precision!==null&&(f=a.getMaxPrecision(T.precision),f!==T.precision&&Pe("WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,we=ce!==void 0?ce.length:0;let qe=0;W.morphAttributes.position!==void 0&&(qe=1),W.morphAttributes.normal!==void 0&&(qe=2),W.morphAttributes.color!==void 0&&(qe=3);let Ze,rt,lt,q;if(re){const dt=Rn[re];Ze=dt.vertexShader,rt=dt.fragmentShader}else Ze=T.vertexShader,rt=T.fragmentShader,l.update(T),lt=l.getVertexShaderID(T),q=l.getFragmentShaderID(T);const J=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),De=k.isInstancedMesh===!0,Re=k.isBatchedMesh===!0,$e=!!T.map,pt=!!T.matcap,Be=!!ae,Q=!!T.aoMap,C=!!T.lightMap,Z=!!T.bumpMap,ie=!!T.normalMap,le=!!T.displacementMap,te=!!T.emissiveMap,Se=!!T.metalnessMap,pe=!!T.roughnessMap,be=T.anisotropy>0,R=T.clearcoat>0,M=T.dispersion>0,O=T.iridescence>0,H=T.sheen>0,K=T.transmission>0,V=be&&!!T.anisotropyMap,Ce=R&&!!T.clearcoatMap,me=R&&!!T.clearcoatNormalMap,Le=R&&!!T.clearcoatRoughnessMap,Ae=O&&!!T.iridescenceMap,ee=O&&!!T.iridescenceThicknessMap,de=H&&!!T.sheenColorMap,ze=H&&!!T.sheenRoughnessMap,Ue=!!T.specularMap,ve=!!T.specularColorMap,Ve=!!T.specularIntensityMap,D=K&&!!T.transmissionMap,xe=K&&!!T.thicknessMap,he=!!T.gradientMap,fe=!!T.alphaMap,ne=T.alphaTest>0,$=!!T.alphaHash,Ee=!!T.extensions;let He=hi;T.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(He=i.toneMapping);const gt={shaderID:re,shaderType:T.type,shaderName:T.name,vertexShader:Ze,fragmentShader:rt,defines:T.defines,customVertexShaderID:lt,customFragmentShaderID:q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Re,batchingColor:Re&&k._colorsTexture!==null,instancing:De,instancingColor:De&&k.instanceColor!==null,instancingMorph:De&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Sa,alphaToCoverage:!!T.alphaToCoverage,map:$e,matcap:pt,envMap:Be,envMapMode:Be&&ae.mapping,envMapCubeUVHeight:X,aoMap:Q,lightMap:C,bumpMap:Z,normalMap:ie,displacementMap:u&&le,emissiveMap:te,normalMapObjectSpace:ie&&T.normalMapType===Vh,normalMapTangentSpace:ie&&T.normalMapType===Rl,metalnessMap:Se,roughnessMap:pe,anisotropy:be,anisotropyMap:V,clearcoat:R,clearcoatMap:Ce,clearcoatNormalMap:me,clearcoatRoughnessMap:Le,dispersion:M,iridescence:O,iridescenceMap:Ae,iridescenceThicknessMap:ee,sheen:H,sheenColorMap:de,sheenRoughnessMap:ze,specularMap:Ue,specularColorMap:ve,specularIntensityMap:Ve,transmission:K,transmissionMap:D,thicknessMap:xe,gradientMap:he,opaque:T.transparent===!1&&T.blending===ma&&T.alphaToCoverage===!1,alphaMap:fe,alphaTest:ne,alphaHash:$,combine:T.combine,mapUv:$e&&x(T.map.channel),aoMapUv:Q&&x(T.aoMap.channel),lightMapUv:C&&x(T.lightMap.channel),bumpMapUv:Z&&x(T.bumpMap.channel),normalMapUv:ie&&x(T.normalMap.channel),displacementMapUv:le&&x(T.displacementMap.channel),emissiveMapUv:te&&x(T.emissiveMap.channel),metalnessMapUv:Se&&x(T.metalnessMap.channel),roughnessMapUv:pe&&x(T.roughnessMap.channel),anisotropyMapUv:V&&x(T.anisotropyMap.channel),clearcoatMapUv:Ce&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(T.sheenRoughnessMap.channel),specularMapUv:Ue&&x(T.specularMap.channel),specularColorMapUv:ve&&x(T.specularColorMap.channel),specularIntensityMapUv:Ve&&x(T.specularIntensityMap.channel),transmissionMapUv:D&&x(T.transmissionMap.channel),thicknessMapUv:xe&&x(T.thicknessMap.channel),alphaMapUv:fe&&x(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ie||be),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!W.attributes.uv&&($e||fe),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:k.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:qe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:$e&&T.map.isVideoTexture===!0&&it.getTransfer(T.map.colorSpace)===ht,decodeVideoTextureEmissive:te&&T.emissiveMap.isVideoTexture===!0&&it.getTransfer(T.emissiveMap.colorSpace)===ht,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===qn,flipSided:T.side===jt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ee&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&T.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function p(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const L in T.defines)S.push(L),S.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(E(S,T),_(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function E(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function _(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){const S=m[T.type];let L;if(S){const F=Rn[S];L=Uf.clone(F.uniforms)}else L=T.uniforms;return L}function v(T,S){let L;for(let F=0,k=h.length;F<k;F++){const G=h[F];if(G.cacheKey===S){L=G,++L.usedTimes;break}}return L===void 0&&(L=new x1(i,S,T,r),h.push(L)),L}function b(T){if(--T.usedTimes===0){const S=h.indexOf(T);h[S]=h[h.length-1],h.pop(),T.destroy()}}function A(T){l.remove(T)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:v,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:P}}function M1(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,l){i.get(s)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function S1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yd(){const i=[];let e=0;const t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function s(d,u,f,m,x,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function o(d,u,f,m,x,g){const p=s(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?a.push(p):t.push(p)}function l(d,u,f,m,x,g){const p=s(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?a.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||S1),n.length>1&&n.sort(u||bd),a.length>1&&a.sort(u||bd)}function h(){for(let d=e,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:o,unshift:l,finish:h,sort:c}}function E1(){let i=new WeakMap;function e(n,a){const r=i.get(n);let s;return r===void 0?(s=new yd,i.set(n,[s])):a>=r.length?(s=new yd,r.push(s)):s=r[a],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function T1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ke};break;case"SpotLight":t={position:new I,direction:new I,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function w1(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let A1=0;function R1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function C1(i){const e=new T1,t=w1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const a=new I,r=new Je,s=new Je;function o(c){let h=0,d=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,E=0,_=0,y=0,v=0,b=0,A=0;c.sort(R1);for(let T=0,S=c.length;T<S;T++){const L=c[T],F=L.color,k=L.intensity,G=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*k,d+=F.g*k,u+=F.b*k;else if(L.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(L.sh.coefficients[j],k);A++}else if(L.isDirectionalLight){const j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ae=L.shadow,X=t.get(L);X.shadowIntensity=ae.intensity,X.shadowBias=ae.bias,X.shadowNormalBias=ae.normalBias,X.shadowRadius=ae.radius,X.shadowMapSize=ae.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,E++}n.directional[f]=j,f++}else if(L.isSpotLight){const j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(F).multiplyScalar(k),j.distance=G,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[x]=j;const ae=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,ae.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[x]=ae.matrix,L.castShadow){const X=t.get(L);X.shadowIntensity=ae.intensity,X.shadowBias=ae.bias,X.shadowNormalBias=ae.normalBias,X.shadowRadius=ae.radius,X.shadowMapSize=ae.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=W,y++}x++}else if(L.isRectAreaLight){const j=e.get(L);j.color.copy(F).multiplyScalar(k),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=j,g++}else if(L.isPointLight){const j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){const ae=L.shadow,X=t.get(L);X.shadowIntensity=ae.intensity,X.shadowBias=ae.bias,X.shadowNormalBias=ae.normalBias,X.shadowRadius=ae.radius,X.shadowMapSize=ae.mapSize,X.shadowCameraNear=ae.camera.near,X.shadowCameraFar=ae.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=j,m++}else if(L.isHemisphereLight){const j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(k),j.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=j,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==E||P.numPointShadows!==_||P.numSpotShadows!==y||P.numSpotMaps!==v||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+v-b,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=E,P.numPointShadows=_,P.numSpotShadows=y,P.numSpotMaps=v,P.numLightProbes=A,n.version=A1++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,E=c.length;p<E;p++){const _=c[p];if(_.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(g),d++}else if(_.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(g),f++}else if(_.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),s.identity(),r.copy(_.matrixWorld),r.premultiply(g),s.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),m++}else if(_.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Md(i){const e=new C1(i),t=[],n=[];function a(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function s(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function P1(i){let e=new WeakMap;function t(a,r=0){const s=e.get(a);let o;return s===void 0?(o=new Md(i),e.set(a,[o])):r>=s.length?(o=new Md(i),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`;function D1(i,e,t){let n=new Il;const a=new se,r=new se,s=new st,o=new Lp({depthPacking:kh}),l=new Ip,c={},h=t.maxTextureSize,d={[mi]:jt,[jt]:mi,[qn]:qn},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:L1,fragmentShader:I1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Pt;m.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Sn(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cd;let p=this.type;this.render=function(b,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const T=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Jn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const k=p!==jn&&this.type===jn,G=p===jn&&this.type!==jn;for(let W=0,j=b.length;W<j;W++){const ae=b[W],X=ae.shadow;if(X===void 0){Pe("WebGLShadowMap:",ae,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);const re=X.getFrameExtents();if(a.multiply(re),r.copy(X.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/re.x),a.x=r.x*re.x,X.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/re.y),a.y=r.y*re.y,X.mapSize.y=r.y)),X.map===null||k===!0||G===!0){const we=this.type!==jn?{minFilter:tn,magFilter:tn}:{};X.map!==null&&X.map.dispose(),X.map=new gi(a.x,a.y,we),X.map.texture.name=ae.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const ce=X.getViewportCount();for(let we=0;we<ce;we++){const qe=X.getViewport(we);s.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),F.viewport(s),X.updateMatrices(ae,we),n=X.getFrustum(),y(A,P,X.camera,ae,this.type)}X.isPointLightShadow!==!0&&this.type===jn&&E(X,P),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,S,L)};function E(b,A){const P=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gi(a.x,a.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,P,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,P,f,x,null)}function _(b,A,P,T){let S=null;const L=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)S=L;else if(S=P.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=S.uuid,k=A.uuid;let G=c[F];G===void 0&&(G={},c[F]=G);let W=G[k];W===void 0&&(W=S.clone(),G[k]=W,A.addEventListener("dispose",v)),S=W}if(S.visible=A.visible,S.wireframe=A.wireframe,T===jn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=i.properties.get(S);F.light=P}return S}function y(b,A,P,T,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const k=e.update(b),G=b.material;if(Array.isArray(G)){const W=k.groups;for(let j=0,ae=W.length;j<ae;j++){const X=W[j],re=G[X.materialIndex];if(re&&re.visible){const ce=_(b,re,T,S);b.onBeforeShadow(i,b,A,P,k,ce,X),i.renderBufferDirect(P,null,k,ce,b,X),b.onAfterShadow(i,b,A,P,k,ce,X)}}}else if(G.visible){const W=_(b,G,T,S);b.onBeforeShadow(i,b,A,P,k,W,null),i.renderBufferDirect(P,null,k,W,b,null),b.onAfterShadow(i,b,A,P,k,W,null)}}const F=b.children;for(let k=0,G=F.length;k<G;k++)y(F[k],A,P,T,S)}function v(b){b.target.removeEventListener("dispose",v);for(const P in c){const T=c[P],S=b.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const N1={[So]:Eo,[To]:Ro,[wo]:Co,[ba]:Ao,[Eo]:So,[Ro]:To,[Co]:wo,[Ao]:ba};function U1(i,e){function t(){let D=!1;const xe=new st;let he=null;const fe=new st(0,0,0,0);return{setMask:function(ne){he!==ne&&!D&&(i.colorMask(ne,ne,ne,ne),he=ne)},setLocked:function(ne){D=ne},setClear:function(ne,$,Ee,He,gt){gt===!0&&(ne*=He,$*=He,Ee*=He),xe.set(ne,$,Ee,He),fe.equals(xe)===!1&&(i.clearColor(ne,$,Ee,He),fe.copy(xe))},reset:function(){D=!1,he=null,fe.set(-1,0,0,0)}}}function n(){let D=!1,xe=!1,he=null,fe=null,ne=null;return{setReversed:function($){if(xe!==$){const Ee=e.get("EXT_clip_control");$?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),xe=$;const He=ne;ne=null,this.setClear(He)}},getReversed:function(){return xe},setTest:function($){$?J(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function($){he!==$&&!D&&(i.depthMask($),he=$)},setFunc:function($){if(xe&&($=N1[$]),fe!==$){switch($){case So:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case ba:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=$}},setLocked:function($){D=$},setClear:function($){ne!==$&&(xe&&($=1-$),i.clearDepth($),ne=$)},reset:function(){D=!1,he=null,fe=null,ne=null,xe=!1}}}function a(){let D=!1,xe=null,he=null,fe=null,ne=null,$=null,Ee=null,He=null,gt=null;return{setTest:function(dt){D||(dt?J(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(dt){xe!==dt&&!D&&(i.stencilMask(dt),xe=dt)},setFunc:function(dt,wn,dn){(he!==dt||fe!==wn||ne!==dn)&&(i.stencilFunc(dt,wn,dn),he=dt,fe=wn,ne=dn)},setOp:function(dt,wn,dn){($!==dt||Ee!==wn||He!==dn)&&(i.stencilOp(dt,wn,dn),$=dt,Ee=wn,He=dn)},setLocked:function(dt){D=dt},setClear:function(dt){gt!==dt&&(i.clearStencil(dt),gt=dt)},reset:function(){D=!1,xe=null,he=null,fe=null,ne=null,$=null,Ee=null,He=null,gt=null}}}const r=new t,s=new n,o=new a,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,_=null,y=null,v=null,b=null,A=new Ke(0,0,0),P=0,T=!1,S=null,L=null,F=null,k=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ae=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=ae>=1):X.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=ae>=2);let re=null,ce={};const we=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),Ze=new st().fromArray(we),rt=new st().fromArray(qe);function lt(D,xe,he,fe){const ne=new Uint8Array(4),$=i.createTexture();i.bindTexture(D,$),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<he;Ee++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(xe+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return $}const q={};q[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),J(i.DEPTH_TEST),s.setFunc(ba),Z(!1),ie(ec),J(i.CULL_FACE),Q(Jn);function J(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ye(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function De(D,xe){return d[D]!==xe?(i.bindFramebuffer(D,xe),d[D]=xe,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Re(D,xe){let he=f,fe=!1;if(D){he=u.get(xe),he===void 0&&(he=[],u.set(xe,he));const ne=D.textures;if(he.length!==ne.length||he[0]!==i.COLOR_ATTACHMENT0){for(let $=0,Ee=ne.length;$<Ee;$++)he[$]=i.COLOR_ATTACHMENT0+$;he.length=ne.length,fe=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,fe=!0);fe&&i.drawBuffers(he)}function $e(D){return m!==D?(i.useProgram(D),m=D,!0):!1}const pt={[Ci]:i.FUNC_ADD,[dh]:i.FUNC_SUBTRACT,[uh]:i.FUNC_REVERSE_SUBTRACT};pt[hh]=i.MIN,pt[fh]=i.MAX;const Be={[ph]:i.ZERO,[mh]:i.ONE,[gh]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[Mh]:i.SRC_ALPHA_SATURATE,[bh]:i.DST_COLOR,[_h]:i.DST_ALPHA,[xh]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[yh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[Sh]:i.CONSTANT_COLOR,[Eh]:i.ONE_MINUS_CONSTANT_COLOR,[Th]:i.CONSTANT_ALPHA,[wh]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(D,xe,he,fe,ne,$,Ee,He,gt,dt){if(D===Jn){x===!0&&(ye(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),D!==ch){if(D!==g||dt!==T){if((p!==Ci||y!==Ci)&&(i.blendEquation(i.FUNC_ADD),p=Ci,y=Ci),dt)switch(D){case ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",D);break}else switch(D){case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",D);break}E=null,_=null,v=null,b=null,A.set(0,0,0),P=0,g=D,T=dt}return}ne=ne||xe,$=$||he,Ee=Ee||fe,(xe!==p||ne!==y)&&(i.blendEquationSeparate(pt[xe],pt[ne]),p=xe,y=ne),(he!==E||fe!==_||$!==v||Ee!==b)&&(i.blendFuncSeparate(Be[he],Be[fe],Be[$],Be[Ee]),E=he,_=fe,v=$,b=Ee),(He.equals(A)===!1||gt!==P)&&(i.blendColor(He.r,He.g,He.b,gt),A.copy(He),P=gt),g=D,T=!1}function C(D,xe){D.side===qn?ye(i.CULL_FACE):J(i.CULL_FACE);let he=D.side===jt;xe&&(he=!he),Z(he),D.blending===ma&&D.transparent===!1?Q(Jn):Q(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),r.setMask(D.colorWrite);const fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),te(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function ie(D){D!==sh?(J(i.CULL_FACE),D!==L&&(D===ec?i.cullFace(i.BACK):D===oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),L=D}function le(D){D!==F&&(j&&i.lineWidth(D),F=D)}function te(D,xe,he){D?(J(i.POLYGON_OFFSET_FILL),(k!==xe||G!==he)&&(i.polygonOffset(xe,he),k=xe,G=he)):ye(i.POLYGON_OFFSET_FILL)}function Se(D){D?J(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function pe(D){D===void 0&&(D=i.TEXTURE0+W-1),re!==D&&(i.activeTexture(D),re=D)}function be(D,xe,he){he===void 0&&(re===null?he=i.TEXTURE0+W-1:he=re);let fe=ce[he];fe===void 0&&(fe={type:void 0,texture:void 0},ce[he]=fe),(fe.type!==D||fe.texture!==xe)&&(re!==he&&(i.activeTexture(he),re=he),i.bindTexture(D,xe||q[D]),fe.type=D,fe.texture=xe)}function R(){const D=ce[re];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function H(){try{i.texSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function K(){try{i.texSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function me(){try{i.texStorage2D(...arguments)}catch(D){D("WebGLState:",D)}}function Le(){try{i.texStorage3D(...arguments)}catch(D){D("WebGLState:",D)}}function Ae(){try{i.texImage2D(...arguments)}catch(D){D("WebGLState:",D)}}function ee(){try{i.texImage3D(...arguments)}catch(D){D("WebGLState:",D)}}function de(D){Ze.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ze.copy(D))}function ze(D){rt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),rt.copy(D))}function Ue(D,xe){let he=c.get(xe);he===void 0&&(he=new WeakMap,c.set(xe,he));let fe=he.get(D);fe===void 0&&(fe=i.getUniformBlockIndex(xe,D.name),he.set(D,fe))}function ve(D,xe){const fe=c.get(xe).get(D);l.get(xe)!==fe&&(i.uniformBlockBinding(xe,fe,D.__bindingPointIndex),l.set(xe,fe))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,ce={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,_=null,y=null,v=null,b=null,A=new Ke(0,0,0),P=0,T=!1,S=null,L=null,F=null,k=null,G=null,Ze.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:J,disable:ye,bindFramebuffer:De,drawBuffers:Re,useProgram:$e,setBlending:Q,setMaterial:C,setFlipSided:Z,setCullFace:ie,setLineWidth:le,setPolygonOffset:te,setScissorTest:Se,activeTexture:pe,bindTexture:be,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:Ae,texImage3D:ee,updateUBOMapping:Ue,uniformBlockBinding:ve,texStorage2D:me,texStorage3D:Le,texSubImage2D:H,texSubImage3D:K,compressedTexSubImage2D:V,compressedTexSubImage3D:Ce,scissor:de,viewport:ze,reset:Ve}}function O1(i,e,t,n,a,r,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return f?new OffscreenCanvas(R,M):or("canvas")}function x(R,M,O){let H=1;const K=be(R);if((K.width>O||K.height>O)&&(H=O/Math.max(K.width,K.height)),H<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const V=Math.floor(H*K.width),Ce=Math.floor(H*K.height);d===void 0&&(d=m(V,Ce));const me=M?m(V,Ce):d;return me.width=V,me.height=Ce,me.getContext("2d").drawImage(R,0,0,V,Ce),Pe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+V+"x"+Ce+")."),me}else return"data"in R&&Pe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,M,O,H,K=!1){if(R!==null){if(i[R]!==void 0)return i[R];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let V=M;if(M===i.RED&&(O===i.FLOAT&&(V=i.R32F),O===i.HALF_FLOAT&&(V=i.R16F),O===i.UNSIGNED_BYTE&&(V=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(V=i.R8UI),O===i.UNSIGNED_SHORT&&(V=i.R16UI),O===i.UNSIGNED_INT&&(V=i.R32UI),O===i.BYTE&&(V=i.R8I),O===i.SHORT&&(V=i.R16I),O===i.INT&&(V=i.R32I)),M===i.RG&&(O===i.FLOAT&&(V=i.RG32F),O===i.HALF_FLOAT&&(V=i.RG16F),O===i.UNSIGNED_BYTE&&(V=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(V=i.RG8UI),O===i.UNSIGNED_SHORT&&(V=i.RG16UI),O===i.UNSIGNED_INT&&(V=i.RG32UI),O===i.BYTE&&(V=i.RG8I),O===i.SHORT&&(V=i.RG16I),O===i.INT&&(V=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(V=i.RGB8UI),O===i.UNSIGNED_SHORT&&(V=i.RGB16UI),O===i.UNSIGNED_INT&&(V=i.RGB32UI),O===i.BYTE&&(V=i.RGB8I),O===i.SHORT&&(V=i.RGB16I),O===i.INT&&(V=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),O===i.UNSIGNED_INT&&(V=i.RGBA32UI),O===i.BYTE&&(V=i.RGBA8I),O===i.SHORT&&(V=i.RGBA16I),O===i.INT&&(V=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),M===i.RGBA){const Ce=K?cs:it.getTransfer(H);O===i.FLOAT&&(V=i.RGBA32F),O===i.HALF_FLOAT&&(V=i.RGBA16F),O===i.UNSIGNED_BYTE&&(V=Ce===ht?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function y(R,M){let O;return R?M===null||M===Fi||M===ar?O=i.DEPTH24_STENCIL8:M===vn?O=i.DEPTH32F_STENCIL8:M===ir&&(O=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fi||M===ar?O=i.DEPTH_COMPONENT24:M===vn?O=i.DEPTH_COMPONENT32F:M===ir&&(O=i.DEPTH_COMPONENT16),O}function v(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==Ot?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function b(R){const M=R.target;M.removeEventListener("dispose",b),P(M),M.isVideoTexture&&h.delete(M)}function A(R){const M=R.target;M.removeEventListener("dispose",A),S(M)}function P(R){const M=n.get(R);if(M.__webglInit===void 0)return;const O=R.source,H=u.get(O);if(H){const K=H[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&T(R),Object.keys(H).length===0&&u.delete(O)}n.remove(R)}function T(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const O=R.source,H=u.get(O);delete H[M.__cacheKey],s.memory.textures--}function S(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(M.__webglFramebuffer[H]))for(let K=0;K<M.__webglFramebuffer[H].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[H][K]);else i.deleteFramebuffer(M.__webglFramebuffer[H]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[H])}else{if(Array.isArray(M.__webglFramebuffer))for(let H=0;H<M.__webglFramebuffer.length;H++)i.deleteFramebuffer(M.__webglFramebuffer[H]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let H=0;H<M.__webglColorRenderbuffer.length;H++)M.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[H]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=R.textures;for(let H=0,K=O.length;H<K;H++){const V=n.get(O[H]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),s.memory.textures--),n.remove(O[H])}n.remove(R)}let L=0;function F(){L=0}function k(){const R=L;return R>=a.maxTextures&&Pe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures),L+=1,R}function G(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function W(R,M){const O=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const H=R.image;if(H===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,R,M);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function j(R,M){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){q(O,R,M);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function ae(R,M){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){q(O,R,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function X(R,M){const O=n.get(R);if(R.version>0&&O.__version!==R.version){J(O,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const re={[Io]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},ce={[tn]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[Is]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},we={[Gh]:i.NEVER,[$h]:i.ALWAYS,[Hh]:i.LESS,[zd]:i.LEQUAL,[Wh]:i.EQUAL,[qh]:i.GEQUAL,[Xh]:i.GREATER,[jh]:i.NOTEQUAL};function qe(R,M){if(M.type===vn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ot||M.magFilter===Is||M.magFilter===yr||M.magFilter===di||M.minFilter===Ot||M.minFilter===Is||M.minFilter===yr||M.minFilter===di)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,re[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,re[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,re[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ce[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ce[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,we[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===tn||M.minFilter!==yr&&M.minFilter!==di||M.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ze(R,M){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",b));const H=M.source;let K=u.get(H);K===void 0&&(K={},u.set(H,K));const V=G(M);if(V!==R.__cacheKey){K[V]===void 0&&(K[V]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,O=!0),K[V].usedTimes++;const Ce=K[R.__cacheKey];Ce!==void 0&&(K[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&T(M)),R.__cacheKey=V,R.__webglTexture=K[V].texture}return O}function rt(R,M,O){return Math.floor(Math.floor(R/O)/M)}function lt(R,M,O,H){const V=R.updateRanges;if(V.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,H,M.data);else{V.sort((ee,de)=>ee.start-de.start);let Ce=0;for(let ee=1;ee<V.length;ee++){const de=V[Ce],ze=V[ee],Ue=de.start+de.count,ve=rt(ze.start,M.width,4),Ve=rt(de.start,M.width,4);ze.start<=Ue+1&&ve===Ve&&rt(ze.start+ze.count-1,M.width,4)===ve?de.count=Math.max(de.count,ze.start+ze.count-de.start):(++Ce,V[Ce]=ze)}V.length=Ce+1;const me=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ee=0,de=V.length;ee<de;ee++){const ze=V[ee],Ue=Math.floor(ze.start/4),ve=Math.ceil(ze.count/4),Ve=Ue%M.width,D=Math.floor(Ue/M.width),xe=ve,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Ve,D,xe,he,O,H,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function q(R,M,O){let H=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(H=i.TEXTURE_3D);const K=Ze(R,M),V=M.source;t.bindTexture(H,R.__webglTexture,i.TEXTURE0+O);const Ce=n.get(V);if(V.version!==Ce.__version||K===!0){t.activeTexture(i.TEXTURE0+O);const me=it.getPrimaries(it.workingColorSpace),Le=M.colorSpace===ci?null:it.getPrimaries(M.colorSpace),Ae=M.colorSpace===ci||me===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ee=x(M.image,!1,a.maxTextureSize);ee=pe(M,ee);const de=r.convert(M.format,M.colorSpace),ze=r.convert(M.type);let Ue=_(M.internalFormat,de,ze,M.colorSpace,M.isVideoTexture);qe(H,M);let ve;const Ve=M.mipmaps,D=M.isVideoTexture!==!0,xe=Ce.__version===void 0||K===!0,he=V.dataReady,fe=v(M,ee);if(M.isDepthTexture)Ue=y(M.format===sr,M.type),xe&&(D?t.texStorage2D(i.TEXTURE_2D,1,Ue,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ee.width,ee.height,0,de,ze,null));else if(M.isDataTexture)if(Ve.length>0){D&&xe&&t.texStorage2D(i.TEXTURE_2D,fe,Ue,Ve[0].width,Ve[0].height);for(let ne=0,$=Ve.length;ne<$;ne++)ve=Ve[ne],D?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ve.width,ve.height,de,ze,ve.data):t.texImage2D(i.TEXTURE_2D,ne,Ue,ve.width,ve.height,0,de,ze,ve.data);M.generateMipmaps=!1}else D?(xe&&t.texStorage2D(i.TEXTURE_2D,fe,Ue,ee.width,ee.height),he&&lt(M,ee,de,ze)):t.texImage2D(i.TEXTURE_2D,0,Ue,ee.width,ee.height,0,de,ze,ee.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Ue,Ve[0].width,Ve[0].height,ee.depth);for(let ne=0,$=Ve.length;ne<$;ne++)if(ve=Ve[ne],M.format!==sn)if(de!==null)if(D){if(he)if(M.layerUpdates.size>0){const Ee=Qc(ve.width,ve.height,M.format,M.type);for(const He of M.layerUpdates){const gt=ve.data.subarray(He*Ee/ve.data.BYTES_PER_ELEMENT,(He+1)*Ee/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,He,ve.width,ve.height,1,de,gt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ve.width,ve.height,ee.depth,de,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ue,ve.width,ve.height,ee.depth,0,ve.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,ve.width,ve.height,ee.depth,de,ze,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ue,ve.width,ve.height,ee.depth,0,de,ze,ve.data)}else{D&&xe&&t.texStorage2D(i.TEXTURE_2D,fe,Ue,Ve[0].width,Ve[0].height);for(let ne=0,$=Ve.length;ne<$;ne++)ve=Ve[ne],M.format!==sn?de!==null?D?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,ve.width,ve.height,de,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ue,ve.width,ve.height,0,ve.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ve.width,ve.height,de,ze,ve.data):t.texImage2D(i.TEXTURE_2D,ne,Ue,ve.width,ve.height,0,de,ze,ve.data)}else if(M.isDataArrayTexture)if(D){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Ue,ee.width,ee.height,ee.depth),he)if(M.layerUpdates.size>0){const ne=Qc(ee.width,ee.height,M.format,M.type);for(const $ of M.layerUpdates){const Ee=ee.data.subarray($*ne/ee.data.BYTES_PER_ELEMENT,($+1)*ne/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,de,ze,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,ze,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ee.width,ee.height,ee.depth,0,de,ze,ee.data);else if(M.isData3DTexture)D?(xe&&t.texStorage3D(i.TEXTURE_3D,fe,Ue,ee.width,ee.height,ee.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,ze,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ee.width,ee.height,ee.depth,0,de,ze,ee.data);else if(M.isFramebufferTexture){if(xe)if(D)t.texStorage2D(i.TEXTURE_2D,fe,Ue,ee.width,ee.height);else{let ne=ee.width,$=ee.height;for(let Ee=0;Ee<fe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ue,ne,$,0,de,ze,null),ne>>=1,$>>=1}}else if(Ve.length>0){if(D&&xe){const ne=be(Ve[0]);t.texStorage2D(i.TEXTURE_2D,fe,Ue,ne.width,ne.height)}for(let ne=0,$=Ve.length;ne<$;ne++)ve=Ve[ne],D?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,de,ze,ve):t.texImage2D(i.TEXTURE_2D,ne,Ue,de,ze,ve);M.generateMipmaps=!1}else if(D){if(xe){const ne=be(ee);t.texStorage2D(i.TEXTURE_2D,fe,Ue,ne.width,ne.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,ze,ee)}else t.texImage2D(i.TEXTURE_2D,0,Ue,de,ze,ee);g(M)&&p(H),Ce.__version=V.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function J(R,M,O){if(M.image.length!==6)return;const H=Ze(R,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);const V=n.get(K);if(K.version!==V.__version||H===!0){t.activeTexture(i.TEXTURE0+O);const Ce=it.getPrimaries(it.workingColorSpace),me=M.colorSpace===ci?null:it.getPrimaries(M.colorSpace),Le=M.colorSpace===ci||Ce===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Ae=M.isCompressedTexture||M.image[0].isCompressedTexture,ee=M.image[0]&&M.image[0].isDataTexture,de=[];for(let $=0;$<6;$++)!Ae&&!ee?de[$]=x(M.image[$],!0,a.maxCubemapSize):de[$]=ee?M.image[$].image:M.image[$],de[$]=pe(M,de[$]);const ze=de[0],Ue=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),Ve=_(M.internalFormat,Ue,ve,M.colorSpace),D=M.isVideoTexture!==!0,xe=V.__version===void 0||H===!0,he=K.dataReady;let fe=v(M,ze);qe(i.TEXTURE_CUBE_MAP,M);let ne;if(Ae){D&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ve,ze.width,ze.height);for(let $=0;$<6;$++){ne=de[$].mipmaps;for(let Ee=0;Ee<ne.length;Ee++){const He=ne[Ee];M.format!==sn?Ue!==null?D?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,0,0,He.width,He.height,Ue,He.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,Ve,He.width,He.height,0,He.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,0,0,He.width,He.height,Ue,ve,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,Ve,He.width,He.height,0,Ue,ve,He.data)}}}else{if(ne=M.mipmaps,D&&xe){ne.length>0&&fe++;const $=be(de[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ve,$.width,$.height)}for(let $=0;$<6;$++)if(ee){D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,de[$].width,de[$].height,Ue,ve,de[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ve,de[$].width,de[$].height,0,Ue,ve,de[$].data);for(let Ee=0;Ee<ne.length;Ee++){const gt=ne[Ee].image[$].image;D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,0,0,gt.width,gt.height,Ue,ve,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,Ve,gt.width,gt.height,0,Ue,ve,gt.data)}}else{D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ue,ve,de[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ve,Ue,ve,de[$]);for(let Ee=0;Ee<ne.length;Ee++){const He=ne[Ee];D?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,0,0,Ue,ve,He.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,Ve,Ue,ve,He.image[$])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),V.__version=K.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ye(R,M,O,H,K,V){const Ce=r.convert(O.format,O.colorSpace),me=r.convert(O.type),Le=_(O.internalFormat,Ce,me,O.colorSpace),Ae=n.get(M),ee=n.get(O);if(ee.__renderTarget=M,!Ae.__hasExternalTextures){const de=Math.max(1,M.width>>V),ze=Math.max(1,M.height>>V);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,V,Le,de,ze,M.depth,0,Ce,me,null):t.texImage2D(K,V,Le,de,ze,0,Ce,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),te(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,K,ee.__webglTexture,0,le(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,K,ee.__webglTexture,V),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(R,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const H=M.depthTexture,K=H&&H.isDepthTexture?H.type:null,V=y(M.stencilBuffer,K),Ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=le(M);te(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,V,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,V,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,V,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,R)}else{const H=M.textures;for(let K=0;K<H.length;K++){const V=H[K],Ce=r.convert(V.format,V.colorSpace),me=r.convert(V.type),Le=_(V.internalFormat,Ce,me,V.colorSpace),Ae=le(M);O&&te(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Le,M.width,M.height):te(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Le,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=n.get(M.depthTexture);H.__renderTarget=M,(!H.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const K=H.__webglTexture,V=le(M);if(M.depthTexture.format===rr)te(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===sr)te(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function $e(R){const M=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const H=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),H){const K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,H.removeEventListener("dispose",K)};H.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=H}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const H=R.texture.mipmaps;H&&H.length>0?Re(M.__webglFramebuffer[0],R):Re(M.__webglFramebuffer,R)}else if(O){M.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[H]),M.__webglDepthbuffer[H]===void 0)M.__webglDepthbuffer[H]=i.createRenderbuffer(),De(M.__webglDepthbuffer[H],R,!1);else{const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,V)}}else{const H=R.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),De(M.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,V)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(R,M,O){const H=n.get(R);M!==void 0&&ye(H.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&$e(R)}function Be(R){const M=R.texture,O=n.get(R),H=n.get(M);R.addEventListener("dispose",A);const K=R.textures,V=R.isWebGLCubeRenderTarget===!0,Ce=K.length>1;if(Ce||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=M.version,s.memory.textures++),V){O.__webglFramebuffer=[];for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[me]=[];for(let Le=0;Le<M.mipmaps.length;Le++)O.__webglFramebuffer[me][Le]=i.createFramebuffer()}else O.__webglFramebuffer[me]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let me=0;me<M.mipmaps.length;me++)O.__webglFramebuffer[me]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let me=0,Le=K.length;me<Le;me++){const Ae=n.get(K[me]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),s.memory.textures++)}if(R.samples>0&&te(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let me=0;me<K.length;me++){const Le=K[me];O.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[me]);const Ae=r.convert(Le.format,Le.colorSpace),ee=r.convert(Le.type),de=_(Le.internalFormat,Ae,ee,Le.colorSpace,R.isXRRenderTarget===!0),ze=le(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,de,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,O.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),De(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),qe(i.TEXTURE_CUBE_MAP,M);for(let me=0;me<6;me++)if(M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)ye(O.__webglFramebuffer[me][Le],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Le);else ye(O.__webglFramebuffer[me],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let me=0,Le=K.length;me<Le;me++){const Ae=K[me],ee=n.get(Ae);let de=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),qe(de,Ae),ye(O.__webglFramebuffer,R,Ae,i.COLOR_ATTACHMENT0+me,de,0),g(Ae)&&p(de)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,H.__webglTexture),qe(me,M),M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)ye(O.__webglFramebuffer[Le],R,M,i.COLOR_ATTACHMENT0,me,Le);else ye(O.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,me,0);g(M)&&p(me),t.unbindTexture()}R.depthBuffer&&$e(R)}function Q(R){const M=R.textures;for(let O=0,H=M.length;O<H;O++){const K=M[O];if(g(K)){const V=E(R),Ce=n.get(K).__webglTexture;t.bindTexture(V,Ce),p(V),t.unbindTexture()}}}const C=[],Z=[];function ie(R){if(R.samples>0){if(te(R)===!1){const M=R.textures,O=R.width,H=R.height;let K=i.COLOR_BUFFER_BIT;const V=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),me=M.length>1;if(me)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const Le=R.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const ee=n.get(M[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,O,H,0,0,O,H,K,i.NEAREST),l===!0&&(C.length=0,Z.length=0,C.push(i.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.resolveDepthBuffer===!1&&(C.push(V),Z.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,C))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);const ee=n.get(M[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function le(R){return Math.min(a.maxSamples,R.samples)}function te(R){const M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(R){const M=s.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function pe(R,M){const O=R.colorSpace,H=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Sa&&O!==ci&&(it.getTransfer(O)===ht?(H!==sn||K!==Dn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",O)),M}function be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=j,this.setTexture3D=ae,this.setTextureCube=X,this.rebindTextures=pt,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=te}function F1(i,e){function t(n,a=ci){let r;const s=it.getTransfer(a);if(n===Dn)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ud)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Id)return i.BYTE;if(n===Dd)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Ca)return i.HALF_FLOAT;if(n===Od)return i.ALPHA;if(n===Fd)return i.RGB;if(n===sn)return i.RGBA;if(n===rr)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Tl)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Qr||n===es||n===ts||n===ns)if(s===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===es)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Uo||n===Oo||n===Fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===Bo||n===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zo||n===Bo)return s===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ko)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===jo||n===qo||n===$o||n===Yo||n===Ko||n===Jo||n===Zo||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return s===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return s===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===rl||n===sl||n===ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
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

}`;class k1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Un({vertexShader:z1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sn(new Es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V1 extends ki{constructor(e,t){super();const n=this;let a=null,r=1,s=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new k1,p={},E=t.getContextAttributes();let _=null,y=null;const v=[],b=[],A=new se;let P=null;const T=new Qt;T.viewport=new st;const S=new Qt;S.viewport=new st;const L=[T,S],F=new Yp;let k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=v[q];return J===void 0&&(J=new eo,v[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=v[q];return J===void 0&&(J=new eo,v[q]=J),J.getGripSpace()},this.getHand=function(q){let J=v[q];return J===void 0&&(J=new eo,v[q]=J),J.getHandSpace()};function W(q){const J=b.indexOf(q.inputSource);if(J===-1)return;const ye=v[J];ye!==void 0&&(ye.update(q.inputSource,q.frame,c||s),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function j(){a.removeEventListener("select",W),a.removeEventListener("selectstart",W),a.removeEventListener("selectend",W),a.removeEventListener("squeeze",W),a.removeEventListener("squeezestart",W),a.removeEventListener("squeezeend",W),a.removeEventListener("end",j),a.removeEventListener("inputsourceschange",ae);for(let q=0;q<v.length;q++){const J=b[q];J!==null&&(b[q]=null,v[q].disconnect(J))}k=null,G=null,g.reset();for(const q in p)delete p[q];e.setRenderTarget(_),f=null,u=null,d=null,a=null,y=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(a,t)),d},this.getFrame=function(){return m},this.getSession=function(){return a},this.setSession=async function(q){if(a=q,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",W),a.addEventListener("selectstart",W),a.addEventListener("selectend",W),a.addEventListener("squeeze",W),a.addEventListener("squeezestart",W),a.addEventListener("squeezeend",W),a.addEventListener("end",j),a.addEventListener("inputsourceschange",ae),E.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,De=null,Re=null;E.depth&&(Re=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=E.stencil?sr:rr,De=E.stencil?ar:Fi);const $e={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($e),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new gi(u.textureWidth,u.textureHeight,{format:sn,type:Dn,depthTexture:new Jd(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(a,t,ye),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gi(f.framebufferWidth,f.framebufferHeight,{format:sn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),lt.setContext(a),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(q){for(let J=0;J<q.removed.length;J++){const ye=q.removed[J],De=b.indexOf(ye);De>=0&&(b[De]=null,v[De].disconnect(ye))}for(let J=0;J<q.added.length;J++){const ye=q.added[J];let De=b.indexOf(ye);if(De===-1){for(let $e=0;$e<v.length;$e++)if($e>=b.length){b.push(ye),De=$e;break}else if(b[$e]===null){b[$e]=ye,De=$e;break}if(De===-1)break}const Re=v[De];Re&&Re.connect(ye)}}const X=new I,re=new I;function ce(q,J,ye){X.setFromMatrixPosition(J.matrixWorld),re.setFromMatrixPosition(ye.matrixWorld);const De=X.distanceTo(re),Re=J.projectionMatrix.elements,$e=ye.projectionMatrix.elements,pt=Re[14]/(Re[10]-1),Be=Re[14]/(Re[10]+1),Q=(Re[9]+1)/Re[5],C=(Re[9]-1)/Re[5],Z=(Re[8]-1)/Re[0],ie=($e[8]+1)/$e[0],le=pt*Z,te=pt*ie,Se=De/(-Z+ie),pe=Se*-Z;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(pe),q.translateZ(Se),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Re[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const be=pt+Se,R=Be+Se,M=le-pe,O=te+(De-pe),H=Q*Be/R*be,K=C*Be/R*be;q.projectionMatrix.makePerspective(M,O,H,K,be,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function we(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(a===null)return;let J=q.near,ye=q.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),F.near=S.near=T.near=J,F.far=S.far=T.far=ye,(k!==F.near||G!==F.far)&&(a.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,G=F.far),F.layers.mask=q.layers.mask|6,T.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;const De=q.parent,Re=F.cameras;we(F,De);for(let $e=0;$e<Re.length;$e++)we(Re[$e],De);Re.length===2?ce(F,T,S):F.projectionMatrix.copy(T.projectionMatrix),qe(q,F,De)};function qe(q,J,ye){ye===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ea*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(q){return p[q]};let Ze=null;function rt(q,J){if(h=J.getViewerPose(c||s),m=J,h!==null){const ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let De=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,De=!0);for(let Be=0;Be<ye.length;Be++){const Q=ye[Be];let C=null;if(f!==null)C=f.getViewport(Q);else{const ie=d.getViewSubImage(u,Q);C=ie.viewport,Be===0&&(e.setRenderTargetTextures(y,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(y))}let Z=L[Be];Z===void 0&&(Z=new Qt,Z.layers.enable(Be),Z.viewport=new st,L[Be]=Z),Z.matrix.fromArray(Q.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(C.x,C.y,C.width,C.height),Be===0&&(F.matrix.copy(Z.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),De===!0&&F.cameras.push(Z)}const Re=a.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Be=d.getDepthInformation(ye[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,a.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Be=0;Be<ye.length;Be++){const Q=ye[Be].camera;if(Q){let C=p[Q];C||(C=new Zd,p[Q]=C);const Z=d.getCameraImage(Q);C.sourceTexture=Z}}}}for(let ye=0;ye<v.length;ye++){const De=b[ye],Re=v[ye];De!==null&&Re!==void 0&&Re.update(De,J,c||s)}Ze&&Ze(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const lt=new bu;lt.setAnimationLoop(rt),this.setAnimationLoop=function(q){Ze=q},this.dispose=function(){}}}const Ai=new Nn,G1=new Je;function H1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Xd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function a(g,p,E,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,E,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===jt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===jt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=e.get(p),_=E.envMap,y=E.envMapRotation;_&&(g.envMap.value=_,Ai.copy(y),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),g.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Ai)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,E,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function W1(i,e,t,n){let a={},r={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,_){const y=_.program;n.uniformBlockBinding(E,y)}function c(E,_){let y=a[E.id];y===void 0&&(m(E),y=h(E),a[E.id]=y,E.addEventListener("dispose",g));const v=_.program;n.updateUBOMapping(E,v);const b=e.render.frame;r[E.id]!==b&&(u(E),r[E.id]=b)}function h(E){const _=d();E.__bindingPointIndex=_;const y=i.createBuffer(),v=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function d(){for(let E=0;E<o;E++)if(s.indexOf(E)===-1)return s.push(E),E;return Ye("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const _=a[E.id],y=E.uniforms,v=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,A=y.length;b<A;b++){const P=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,S=P.length;T<S;T++){const L=P[T];if(f(L,b,T,v)===!0){const F=L.__offset,k=Array.isArray(L.value)?L.value:[L.value];let G=0;for(let W=0;W<k.length;W++){const j=k[W],ae=x(j);typeof j=="number"||typeof j=="boolean"?(L.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,F+G,L.__data)):j.isMatrix3?(L.__data[0]=j.elements[0],L.__data[1]=j.elements[1],L.__data[2]=j.elements[2],L.__data[3]=0,L.__data[4]=j.elements[3],L.__data[5]=j.elements[4],L.__data[6]=j.elements[5],L.__data[7]=0,L.__data[8]=j.elements[6],L.__data[9]=j.elements[7],L.__data[10]=j.elements[8],L.__data[11]=0):(j.toArray(L.__data,G),G+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,_,y,v){const b=E.value,A=_+"_"+y;if(v[A]===void 0)return typeof b=="number"||typeof b=="boolean"?v[A]=b:v[A]=b.clone(),!0;{const P=v[A];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return v[A]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function m(E){const _=E.uniforms;let y=0;const v=16;for(let A=0,P=_.length;A<P;A++){const T=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,L=T.length;S<L;S++){const F=T[S],k=Array.isArray(F.value)?F.value:[F.value];for(let G=0,W=k.length;G<W;G++){const j=k[G],ae=x(j),X=y%v,re=X%ae.boundary,ce=X+re;y+=re,ce!==0&&v-ce<ae.storage&&(y+=v-ce),F.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=ae.storage}}}const b=y%v;return b>0&&(y+=v-b),E.__size=y,E.__cache={},this}function x(E){const _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Pe("WebGLRenderer: Unsupported uniform value type.",E),_}function g(E){const _=E.target;_.removeEventListener("dispose",g);const y=s.indexOf(_.__bindingPointIndex);s.splice(y,1),i.deleteBuffer(a[_.id]),delete a[_.id],delete r[_.id]}function p(){for(const E in a)i.deleteBuffer(a[E]);s=[],a={},r={}}return{bind:l,update:c,dispose:p}}const X1=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Xn=null;function j1(){return Xn===null&&(Xn=new Ms(X1,32,32,Tl,Ca),Xn.minFilter=Ot,Xn.magFilter=Ot,Xn.wrapS=_n,Xn.wrapT=_n,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}class ub{constructor(e={}){const{canvas:t=Yh(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=s;const m=new Set([Al,wl,El]),x=new Set([Dn,Fi,ir,ar,yl,Ml]),g=new Uint32Array(4),p=new Int32Array(4);let E=null,_=null;const y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let A=!1;this._outputColorSpace=Zt;let P=0,T=0,S=null,L=-1,F=null;const k=new st,G=new st;let W=null;const j=new Ke(0);let ae=0,X=t.width,re=t.height,ce=1,we=null,qe=null;const Ze=new st(0,0,X,re),rt=new st(0,0,X,re);let lt=!1;const q=new Il;let J=!1,ye=!1;const De=new Je,Re=new I,$e=new st,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Q(){return S===null?ce:1}let C=n;function Z(w,N){return t.getContext(w,N)}try{const w={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vl}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),C===null){const N="webgl2";if(C=Z(N,w),C===null)throw Z(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw w("WebGLRenderer: "+w.message),w}let ie,le,te,Se,pe,be,R,M,O,H,K,V,Ce,me,Le,Ae,ee,de,ze,Ue,ve,Ve,D,xe;function he(){ie=new tx(C),ie.init(),Ve=new F1(C,ie),le=new jg(C,ie,e,Ve),te=new U1(C,ie),le.reversedDepthBuffer&&u&&te.buffers.depth.setReversed(!0),Se=new ax(C),pe=new M1,be=new O1(C,ie,te,pe,le,Ve,Se),R=new $g(b),M=new ex(b),O=new lm(C),D=new Wg(C,O),H=new nx(C,O,Se,D),K=new sx(C,H,O,Se),ze=new rx(C,le,be),Ae=new qg(pe),V=new y1(b,R,M,ie,le,D,Ae),Ce=new H1(b,pe),me=new E1,Le=new P1(ie),de=new Hg(b,R,M,te,K,f,l),ee=new D1(b,K,le),xe=new W1(C,Se,le,te),Ue=new Xg(C,ie,Se),ve=new ix(C,ie,Se),Se.programs=V.programs,b.capabilities=le,b.extensions=ie,b.properties=pe,b.renderLists=me,b.shadowMap=ee,b.state=te,b.info=Se}he();const fe=new V1(b,C);this.xr=fe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(w){w!==void 0&&(ce=w,this.setSize(X,re,!1))},this.getSize=function(w){return w.set(X,re)},this.setSize=function(w,N,z=!0){if(fe.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,re=N,t.width=Math.floor(w*ce),t.height=Math.floor(N*ce),z===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(X*ce,re*ce).floor()},this.setDrawingBufferSize=function(w,N,z){X=w,re=N,ce=z,t.width=Math.floor(w*z),t.height=Math.floor(N*z),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(k)},this.getViewport=function(w){return w.copy(Ze)},this.setViewport=function(w,N,z,B){w.isVector4?Ze.set(w.x,w.y,w.z,w.w):Ze.set(w,N,z,B),te.viewport(k.copy(Ze).multiplyScalar(ce).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,N,z,B){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,N,z,B),te.scissor(G.copy(rt).multiplyScalar(ce).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(w){te.setScissorTest(lt=w)},this.setOpaqueSort=function(w){we=w},this.setTransparentSort=function(w){qe=w},this.getClearColor=function(w){return w.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,z=!0){let B=0;if(w){let U=!1;if(S!==null){const oe=S.texture.format;U=m.has(oe)}if(U){const oe=S.texture.type,_e=x.has(oe),Te=de.getClearColor(),Me=de.getClearAlpha(),Oe=Te.r,ke=Te.g,Ie=Te.b;_e?(g[0]=Oe,g[1]=ke,g[2]=Ie,g[3]=Me,C.clearBufferuiv(C.COLOR,0,g)):(p[0]=Oe,p[1]=ke,p[2]=Ie,p[3]=Me,C.clearBufferiv(C.COLOR,0,p))}else B|=C.COLOR_BUFFER_BIT}N&&(B|=C.DEPTH_BUFFER_BIT),z&&(B|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),de.dispose(),me.dispose(),Le.dispose(),pe.dispose(),R.dispose(),M.dispose(),K.dispose(),D.dispose(),xe.dispose(),V.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",jl),fe.removeEventListener("sessionend",ql),bi.stop()};function ne(w){w.preventDefault(),us("WebGLRenderer: Context Lost."),A=!0}function $(){us("WebGLRenderer: Context Restored."),A=!1;const w=Se.autoReset,N=ee.enabled,z=ee.autoUpdate,B=ee.needsUpdate,U=ee.type;he(),Se.autoReset=w,ee.enabled=N,ee.autoUpdate=z,ee.needsUpdate=B,ee.type=U}function Ee(w){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function He(w){const N=w.target;N.removeEventListener("dispose",He),gt(N)}function gt(w){dt(w),pe.remove(w)}function dt(w){const N=pe.get(w).programs;N!==void 0&&(N.forEach(function(z){V.releaseProgram(z)}),w.isShaderMaterial&&V.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,z,B,U,oe){N===null&&(N=pt);const _e=U.isMesh&&U.matrixWorld.determinant()<0,Te=Zu(w,N,z,B,U);te.setMaterial(B,_e);let Me=z.index,Oe=1;if(B.wireframe===!0){if(Me=H.getWireframeAttribute(z),Me===void 0)return;Oe=2}const ke=z.drawRange,Ie=z.attributes.position;let Qe=ke.start*Oe,ut=(ke.start+ke.count)*Oe;oe!==null&&(Qe=Math.max(Qe,oe.start*Oe),ut=Math.min(ut,(oe.start+oe.count)*Oe)),Me!==null?(Qe=Math.max(Qe,0),ut=Math.min(ut,Me.count)):Ie!=null&&(Qe=Math.max(Qe,0),ut=Math.min(ut,Ie.count));const bt=ut-Qe;if(bt<0||bt===1/0)return;D.setup(U,B,Te,z,Me);let yt,mt=Ue;if(Me!==null&&(yt=O.get(Me),mt=ve,mt.setIndex(yt)),U.isMesh)B.wireframe===!0?(te.setLineWidth(B.wireframeLinewidth*Q()),mt.setMode(C.LINES)):mt.setMode(C.TRIANGLES);else if(U.isLine){let Ne=B.linewidth;Ne===void 0&&(Ne=1),te.setLineWidth(Ne*Q()),U.isLineSegments?mt.setMode(C.LINES):U.isLineLoop?mt.setMode(C.LINE_LOOP):mt.setMode(C.LINE_STRIP)}else U.isPoints?mt.setMode(C.POINTS):U.isSprite&&mt.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)lr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))mt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Ne=U._multiDrawStarts,xt=U._multiDrawCounts,nt=U._multiDrawCount,qt=Me?O.get(Me).bytesPerElement:1,Gi=pe.get(B).currentProgram.getUniforms();for(let $t=0;$t<nt;$t++)Gi.setValue(C,"_gl_DrawID",$t),mt.render(Ne[$t]/qt,xt[$t])}else if(U.isInstancedMesh)mt.renderInstances(Qe,bt,U.count);else if(z.isInstancedBufferGeometry){const Ne=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,xt=Math.min(z.instanceCount,Ne);mt.renderInstances(Qe,bt,xt)}else mt.render(Qe,bt)};function wn(w,N,z){w.transparent===!0&&w.side===qn&&w.forceSinglePass===!1?(w.side=jt,w.needsUpdate=!0,br(w,N,z),w.side=mi,w.needsUpdate=!0,br(w,N,z),w.side=qn):br(w,N,z)}this.compile=function(w,N,z=null){z===null&&(z=w),_=Le.get(z),_.init(N),v.push(_),z.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(_.pushLight(U),U.castShadow&&_.pushShadow(U))}),w!==z&&w.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(_.pushLight(U),U.castShadow&&_.pushShadow(U))}),_.setupLights();const B=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const oe=U.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const Te=oe[_e];wn(Te,z,U),B.add(Te)}else wn(oe,z,U),B.add(oe)}),_=v.pop(),B},this.compileAsync=function(w,N,z=null){const B=this.compile(w,N,z);return new Promise(U=>{function oe(){if(B.forEach(function(_e){pe.get(_e).currentProgram.isReady()&&B.delete(_e)}),B.size===0){U(w);return}setTimeout(oe,10)}ie.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let dn=null;function Ju(w){dn&&dn(w)}function jl(){bi.stop()}function ql(){bi.start()}const bi=new bu;bi.setAnimationLoop(Ju),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(w){dn=w,fe.setAnimationLoop(w),w===null?bi.stop():bi.start()},fe.addEventListener("sessionstart",jl),fe.addEventListener("sessionend",ql),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(N),N=fe.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,N,S),_=Le.get(w,v.length),_.init(N),v.push(_),De.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(De,Pn,N.reversedDepth),ye=this.localClippingEnabled,J=Ae.init(this.clippingPlanes,ye),E=me.get(w,y.length),E.init(),y.push(E),fe.enabled===!0&&fe.isPresenting===!0){const oe=b.xr.getDepthSensingMesh();oe!==null&&Ps(oe,N,-1/0,b.sortObjects)}Ps(w,N,0,b.sortObjects),E.finish(),b.sortObjects===!0&&E.sort(we,qe),Be=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Be&&de.addToRenderList(E,w),this.info.render.frame++,J===!0&&Ae.beginShadows();const z=_.state.shadowsArray;ee.render(z,w,N),J===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=E.opaque,U=E.transmissive;if(_.setupLights(),N.isArrayCamera){const oe=N.cameras;if(U.length>0)for(let _e=0,Te=oe.length;_e<Te;_e++){const Me=oe[_e];Yl(B,U,w,Me)}Be&&de.render(w);for(let _e=0,Te=oe.length;_e<Te;_e++){const Me=oe[_e];$l(E,w,Me,Me.viewport)}}else U.length>0&&Yl(B,U,w,N),Be&&de.render(w),$l(E,w,N);S!==null&&T===0&&(be.updateMultisampleRenderTarget(S),be.updateRenderTargetMipmap(S)),w.isScene===!0&&w.onAfterRender(b,w,N),D.resetDefaultState(),L=-1,F=null,v.pop(),v.length>0?(_=v[v.length-1],J===!0&&Ae.setGlobalState(b.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?E=y[y.length-1]:E=null};function Ps(w,N,z,B){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){B&&$e.setFromMatrixPosition(w.matrixWorld).applyMatrix4(De);const _e=K.update(w),Te=w.material;Te.visible&&E.push(w,_e,Te,z,$e.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){const _e=K.update(w),Te=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$e.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),$e.copy(_e.boundingSphere.center)),$e.applyMatrix4(w.matrixWorld).applyMatrix4(De)),Array.isArray(Te)){const Me=_e.groups;for(let Oe=0,ke=Me.length;Oe<ke;Oe++){const Ie=Me[Oe],Qe=Te[Ie.materialIndex];Qe&&Qe.visible&&E.push(w,_e,Qe,z,$e.z,Ie)}}else Te.visible&&E.push(w,_e,Te,z,$e.z,null)}}const oe=w.children;for(let _e=0,Te=oe.length;_e<Te;_e++)Ps(oe[_e],N,z,B)}function $l(w,N,z,B){const{opaque:U,transmissive:oe,transparent:_e}=w;_.setupLightsView(z),J===!0&&Ae.setGlobalState(b.clippingPlanes,z),B&&te.viewport(k.copy(B)),U.length>0&&vr(U,N,z),oe.length>0&&vr(oe,N,z),_e.length>0&&vr(_e,N,z),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Yl(w,N,z,B){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[B.id]===void 0&&(_.state.transmissionRenderTarget[B.id]=new gi(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Ca:Dn,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const oe=_.state.transmissionRenderTarget[B.id],_e=B.viewport||k;oe.setSize(_e.z*b.transmissionResolutionScale,_e.w*b.transmissionResolutionScale);const Te=b.getRenderTarget(),Me=b.getActiveCubeFace(),Oe=b.getActiveMipmapLevel();b.setRenderTarget(oe),b.getClearColor(j),ae=b.getClearAlpha(),ae<1&&b.setClearColor(16777215,.5),b.clear(),Be&&de.render(z);const ke=b.toneMapping;b.toneMapping=hi;const Ie=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),_.setupLightsView(B),J===!0&&Ae.setGlobalState(b.clippingPlanes,B),vr(w,z,B),be.updateMultisampleRenderTarget(oe),be.updateRenderTargetMipmap(oe),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ut=0,bt=N.length;ut<bt;ut++){const yt=N[ut],{object:mt,geometry:Ne,material:xt,group:nt}=yt;if(xt.side===qn&&mt.layers.test(B.layers)){const qt=xt.side;xt.side=jt,xt.needsUpdate=!0,Kl(mt,z,B,Ne,xt,nt),xt.side=qt,xt.needsUpdate=!0,Qe=!0}}Qe===!0&&(be.updateMultisampleRenderTarget(oe),be.updateRenderTargetMipmap(oe))}b.setRenderTarget(Te,Me,Oe),b.setClearColor(j,ae),Ie!==void 0&&(B.viewport=Ie),b.toneMapping=ke}function vr(w,N,z){const B=N.isScene===!0?N.overrideMaterial:null;for(let U=0,oe=w.length;U<oe;U++){const _e=w[U],{object:Te,geometry:Me,group:Oe}=_e;let ke=_e.material;ke.allowOverride===!0&&B!==null&&(ke=B),Te.layers.test(z.layers)&&Kl(Te,N,z,Me,ke,Oe)}}function Kl(w,N,z,B,U,oe){w.onBeforeRender(b,N,z,B,U,oe),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(b,N,z,B,w,oe),U.transparent===!0&&U.side===qn&&U.forceSinglePass===!1?(U.side=jt,U.needsUpdate=!0,b.renderBufferDirect(z,N,B,U,w,oe),U.side=mi,U.needsUpdate=!0,b.renderBufferDirect(z,N,B,U,w,oe),U.side=qn):b.renderBufferDirect(z,N,B,U,w,oe),w.onAfterRender(b,N,z,B,U,oe)}function br(w,N,z){N.isScene!==!0&&(N=pt);const B=pe.get(w),U=_.state.lights,oe=_.state.shadowsArray,_e=U.state.version,Te=V.getParameters(w,U.state,oe,N,z),Me=V.getProgramCacheKey(Te);let Oe=B.programs;B.environment=w.isMeshStandardMaterial?N.environment:null,B.fog=N.fog,B.envMap=(w.isMeshStandardMaterial?M:R).get(w.envMap||B.environment),B.envMapRotation=B.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",He),Oe=new Map,B.programs=Oe);let ke=Oe.get(Me);if(ke!==void 0){if(B.currentProgram===ke&&B.lightsStateVersion===_e)return Zl(w,Te),ke}else Te.uniforms=V.getUniforms(w),w.onBeforeCompile(Te,b),ke=V.acquireProgram(Te,Me),Oe.set(Me,ke),B.uniforms=Te.uniforms;const Ie=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=Ae.uniform),Zl(w,Te),B.needsLights=eh(w),B.lightsStateVersion=_e,B.needsLights&&(Ie.ambientLightColor.value=U.state.ambient,Ie.lightProbe.value=U.state.probe,Ie.directionalLights.value=U.state.directional,Ie.directionalLightShadows.value=U.state.directionalShadow,Ie.spotLights.value=U.state.spot,Ie.spotLightShadows.value=U.state.spotShadow,Ie.rectAreaLights.value=U.state.rectArea,Ie.ltc_1.value=U.state.rectAreaLTC1,Ie.ltc_2.value=U.state.rectAreaLTC2,Ie.pointLights.value=U.state.point,Ie.pointLightShadows.value=U.state.pointShadow,Ie.hemisphereLights.value=U.state.hemi,Ie.directionalShadowMap.value=U.state.directionalShadowMap,Ie.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ie.spotShadowMap.value=U.state.spotShadowMap,Ie.spotLightMatrix.value=U.state.spotLightMatrix,Ie.spotLightMap.value=U.state.spotLightMap,Ie.pointShadowMap.value=U.state.pointShadowMap,Ie.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=ke,B.uniformsList=null,ke}function Jl(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=is.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Zl(w,N){const z=pe.get(w);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Zu(w,N,z,B,U){N.isScene!==!0&&(N=pt),be.resetTextureUnits();const oe=N.fog,_e=B.isMeshStandardMaterial?N.environment:null,Te=S===null?b.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Sa,Me=(B.isMeshStandardMaterial?M:R).get(B.envMap||_e),Oe=B.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,ke=!!z.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ie=!!z.morphAttributes.position,Qe=!!z.morphAttributes.normal,ut=!!z.morphAttributes.color;let bt=hi;B.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(bt=b.toneMapping);const yt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,mt=yt!==void 0?yt.length:0,Ne=pe.get(B),xt=_.state.lights;if(J===!0&&(ye===!0||w!==F)){const Ft=w===F&&B.id===L;Ae.setState(B,w,Ft)}let nt=!1;B.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==xt.state.version||Ne.outputColorSpace!==Te||U.isBatchedMesh&&Ne.batching===!1||!U.isBatchedMesh&&Ne.batching===!0||U.isBatchedMesh&&Ne.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ne.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ne.instancing===!1||!U.isInstancedMesh&&Ne.instancing===!0||U.isSkinnedMesh&&Ne.skinning===!1||!U.isSkinnedMesh&&Ne.skinning===!0||U.isInstancedMesh&&Ne.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ne.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ne.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ne.instancingMorph===!1&&U.morphTexture!==null||Ne.envMap!==Me||B.fog===!0&&Ne.fog!==oe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Ae.numPlanes||Ne.numIntersection!==Ae.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==ke||Ne.morphTargets!==Ie||Ne.morphNormals!==Qe||Ne.morphColors!==ut||Ne.toneMapping!==bt||Ne.morphTargetsCount!==mt)&&(nt=!0):(nt=!0,Ne.__version=B.version);let qt=Ne.currentProgram;nt===!0&&(qt=br(B,N,U));let Gi=!1,$t=!1,Ua=!1;const _t=qt.getUniforms(),Vt=Ne.uniforms;if(te.useProgram(qt.program)&&(Gi=!0,$t=!0,Ua=!0),B.id!==L&&(L=B.id,$t=!0),Gi||F!==w){te.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_t.setValue(C,"projectionMatrix",w.projectionMatrix),_t.setValue(C,"viewMatrix",w.matrixWorldInverse);const Gt=_t.map.cameraPosition;Gt!==void 0&&Gt.setValue(C,Re.setFromMatrixPosition(w.matrixWorld)),le.logarithmicDepthBuffer&&_t.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&_t.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),F!==w&&(F=w,$t=!0,Ua=!0)}if(U.isSkinnedMesh){_t.setOptional(C,U,"bindMatrix"),_t.setOptional(C,U,"bindMatrixInverse");const Ft=U.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),_t.setValue(C,"boneTexture",Ft.boneTexture,be))}U.isBatchedMesh&&(_t.setOptional(C,U,"batchingTexture"),_t.setValue(C,"batchingTexture",U._matricesTexture,be),_t.setOptional(C,U,"batchingIdTexture"),_t.setValue(C,"batchingIdTexture",U._indirectTexture,be),_t.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&_t.setValue(C,"batchingColorTexture",U._colorsTexture,be));const nn=z.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&ze.update(U,z,qt),($t||Ne.receiveShadow!==U.receiveShadow)&&(Ne.receiveShadow=U.receiveShadow,_t.setValue(C,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Vt.envMap.value=Me,Vt.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&N.environment!==null&&(Vt.envMapIntensity.value=N.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=j1()),$t&&(_t.setValue(C,"toneMappingExposure",b.toneMappingExposure),Ne.needsLights&&Qu(Vt,Ua),oe&&B.fog===!0&&Ce.refreshFogUniforms(Vt,oe),Ce.refreshMaterialUniforms(Vt,B,ce,re,_.state.transmissionRenderTarget[w.id]),is.upload(C,Jl(Ne),Vt,be)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(is.upload(C,Jl(Ne),Vt,be),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&_t.setValue(C,"center",U.center),_t.setValue(C,"modelViewMatrix",U.modelViewMatrix),_t.setValue(C,"normalMatrix",U.normalMatrix),_t.setValue(C,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Ft=B.uniformsGroups;for(let Gt=0,Ls=Ft.length;Gt<Ls;Gt++){const yi=Ft[Gt];xe.update(yi,qt),xe.bind(yi,qt)}}return qt}function Qu(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function eh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(w,N,z){const B=pe.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),pe.get(w.texture).__webglTexture=N,pe.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:z,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const z=pe.get(w);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const th=C.createFramebuffer();this.setRenderTarget=function(w,N=0,z=0){S=w,P=N,T=z;let B=!0,U=null,oe=!1,_e=!1;if(w){const Me=pe.get(w);if(Me.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(C.FRAMEBUFFER,null),B=!1;else if(Me.__webglFramebuffer===void 0)be.setupRenderTarget(w);else if(Me.__hasExternalTextures)be.rebindTextures(w,pe.get(w.texture).__webglTexture,pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ie=w.depthTexture;if(Me.__boundDepthTexture!==Ie){if(Ie!==null&&pe.has(Ie)&&(w.width!==Ie.image.width||w.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(w)}}const Oe=w.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(_e=!0);const ke=pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?U=ke[N][z]:U=ke[N],oe=!0):w.samples>0&&be.useMultisampledRTT(w)===!1?U=pe.get(w).__webglMultisampledFramebuffer:Array.isArray(ke)?U=ke[z]:U=ke,k.copy(w.viewport),G.copy(w.scissor),W=w.scissorTest}else k.copy(Ze).multiplyScalar(ce).floor(),G.copy(rt).multiplyScalar(ce).floor(),W=lt;if(z!==0&&(U=th),te.bindFramebuffer(C.FRAMEBUFFER,U)&&B&&te.drawBuffers(w,U),te.viewport(k),te.scissor(G),te.setScissorTest(W),oe){const Me=pe.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,z)}else if(_e){const Me=N;for(let Oe=0;Oe<w.textures.length;Oe++){const ke=pe.get(w.textures[Oe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Oe,ke.__webglTexture,z,Me)}}else if(w!==null&&z!==0){const Me=pe.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Me.__webglTexture,z)}L=-1},this.readRenderTargetPixels=function(w,N,z,B,U,oe,_e,Te=0){if(!(w&&w.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me){te.bindFramebuffer(C.FRAMEBUFFER,Me);try{const Oe=w.textures[Te],ke=Oe.format,Ie=Oe.type;if(!le.textureFormatReadable(ke)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Ie)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-B&&z>=0&&z<=w.height-U&&(w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te),C.readPixels(N,z,B,U,Ve.convert(ke),Ve.convert(Ie),oe))}finally{const Oe=S!==null?pe.get(S).__webglFramebuffer:null;te.bindFramebuffer(C.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,N,z,B,U,oe,_e,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Me=Me[_e]),Me)if(N>=0&&N<=w.width-B&&z>=0&&z<=w.height-U){te.bindFramebuffer(C.FRAMEBUFFER,Me);const Oe=w.textures[Te],ke=Oe.format,Ie=Oe.type;if(!le.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Te),C.readPixels(N,z,B,U,Ve.convert(ke),Ve.convert(Ie),0);const ut=S!==null?pe.get(S).__webglFramebuffer:null;te.bindFramebuffer(C.FRAMEBUFFER,ut);const bt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Kh(C,bt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.deleteBuffer(Qe),C.deleteSync(bt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,z=0){const B=Math.pow(2,-z),U=Math.floor(w.image.width*B),oe=Math.floor(w.image.height*B),_e=N!==null?N.x:0,Te=N!==null?N.y:0;be.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,_e,Te,U,oe),te.unbindTexture()};const nh=C.createFramebuffer(),ih=C.createFramebuffer();this.copyTextureToTexture=function(w,N,z=null,B=null,U=0,oe=null){oe===null&&(U!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=U,U=0):oe=0);let _e,Te,Me,Oe,ke,Ie,Qe,ut,bt;const yt=w.isCompressedTexture?w.mipmaps[oe]:w.image;if(z!==null)_e=z.max.x-z.min.x,Te=z.max.y-z.min.y,Me=z.isBox3?z.max.z-z.min.z:1,Oe=z.min.x,ke=z.min.y,Ie=z.isBox3?z.min.z:0;else{const nn=Math.pow(2,-U);_e=Math.floor(yt.width*nn),Te=Math.floor(yt.height*nn),w.isDataArrayTexture?Me=yt.depth:w.isData3DTexture?Me=Math.floor(yt.depth*nn):Me=1,Oe=0,ke=0,Ie=0}B!==null?(Qe=B.x,ut=B.y,bt=B.z):(Qe=0,ut=0,bt=0);const mt=Ve.convert(N.format),Ne=Ve.convert(N.type);let xt;N.isData3DTexture?(be.setTexture3D(N,0),xt=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(be.setTexture2DArray(N,0),xt=C.TEXTURE_2D_ARRAY):(be.setTexture2D(N,0),xt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);const nt=C.getParameter(C.UNPACK_ROW_LENGTH),qt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Gi=C.getParameter(C.UNPACK_SKIP_PIXELS),$t=C.getParameter(C.UNPACK_SKIP_ROWS),Ua=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,yt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,yt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Oe),C.pixelStorei(C.UNPACK_SKIP_ROWS,ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ie);const _t=w.isDataArrayTexture||w.isData3DTexture,Vt=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const nn=pe.get(w),Ft=pe.get(N),Gt=pe.get(nn.__renderTarget),Ls=pe.get(Ft.__renderTarget);te.bindFramebuffer(C.READ_FRAMEBUFFER,Gt.__webglFramebuffer),te.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ls.__webglFramebuffer);for(let yi=0;yi<Me;yi++)_t&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(w).__webglTexture,U,Ie+yi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pe.get(N).__webglTexture,oe,bt+yi)),C.blitFramebuffer(Oe,ke,_e,Te,Qe,ut,_e,Te,C.DEPTH_BUFFER_BIT,C.NEAREST);te.bindFramebuffer(C.READ_FRAMEBUFFER,null),te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||w.isRenderTargetTexture||pe.has(w)){const nn=pe.get(w),Ft=pe.get(N);te.bindFramebuffer(C.READ_FRAMEBUFFER,nh),te.bindFramebuffer(C.DRAW_FRAMEBUFFER,ih);for(let Gt=0;Gt<Me;Gt++)_t?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,nn.__webglTexture,U,Ie+Gt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,nn.__webglTexture,U),Vt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ft.__webglTexture,oe,bt+Gt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ft.__webglTexture,oe),U!==0?C.blitFramebuffer(Oe,ke,_e,Te,Qe,ut,_e,Te,C.COLOR_BUFFER_BIT,C.NEAREST):Vt?C.copyTexSubImage3D(xt,oe,Qe,ut,bt+Gt,Oe,ke,_e,Te):C.copyTexSubImage2D(xt,oe,Qe,ut,Oe,ke,_e,Te);te.bindFramebuffer(C.READ_FRAMEBUFFER,null),te.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Vt?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(xt,oe,Qe,ut,bt,_e,Te,Me,mt,Ne,yt.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(xt,oe,Qe,ut,bt,_e,Te,Me,mt,yt.data):C.texSubImage3D(xt,oe,Qe,ut,bt,_e,Te,Me,mt,Ne,yt):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,Qe,ut,_e,Te,mt,Ne,yt.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,Qe,ut,yt.width,yt.height,mt,yt.data):C.texSubImage2D(C.TEXTURE_2D,oe,Qe,ut,_e,Te,mt,Ne,yt);C.pixelStorei(C.UNPACK_ROW_LENGTH,nt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,qt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Gi),C.pixelStorei(C.UNPACK_SKIP_ROWS,$t),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ua),oe===0&&N.generateMipmaps&&C.generateMipmap(xt),te.unbindTexture()},this.initRenderTarget=function(w){pe.get(w).__webglFramebuffer===void 0&&be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?be.setTextureCube(w,0):w.isData3DTexture?be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?be.setTexture2DArray(w,0):be.setTexture2D(w,0),te.unbindTexture()},this.resetState=function(){P=0,T=0,S=null,te.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const ml=[["p0_living","Salón"],["p1_guest","Invitados"],["p2_master","Suite"],["bm_gym","Gimnasio"]],q1=[["silk","Seda ámbar"],["tidal","Marea"],["dusk","Horizonte"],["pulse","Pulso"]],Tu={original:["Original","#ffdeba"],honey:["Miel","#ffad60"],copper:["Cobre","#ff754a"],marine:["Océano","#43c6ff"],lilac:["Lavanda","#b491ff"],jade:["Jade","#51ebc1"],moon:["Luna","#b0d1ff"],linen:["Lino","#fff2dd"]};function $1(i="original",e=100){const t=i==="original"?null:new Ke(Tu[i][1]),n=e/100;return{key:i,level:e,k:n,shade:t,rgb:t?t.toArray().map(a=>n*(.08+1.18*a)):[n,n,n]}}const Y1=$1();function hb(i){const e=document.createElement("canvas"),t=e.width=960,n=e.height=540,a=e.getContext("2d",{alpha:!1}),r=new Kf(e);r.colorSpace=Zt,r.generateMipmaps=!1,r.minFilter=Ot;const{sin:s,cos:o,PI:l}=Math,c=(...x)=>{const g=a.createLinearGradient(0,0,0,n);x.forEach((p,E)=>g.addColorStop(E/(x.length-1),p)),a.fillStyle=g,a.fillRect(0,0,t,n)};function h(x,g,p,E){a.fillStyle=E,a.beginPath(),a.arc(x,g,p,0,l*2),a.fill()}function d(x){c("#1e244f","#a54c64","#ffbf71","#532652");const g=a.createRadialGradient(610,250,27,610,250,243);g.addColorStop(0,"#ffec93ee"),g.addColorStop(1,"#ff945500"),h(610,250,243,g),h(610,250,68,"#fff8c4");for(let p=0;p<90;p++)h((p*91.672+2*x)%t,18+152*(.5+.5*s(p*77)),.63+.56*s(x+p),"#fcf9eb");for(let p=0;p<8;p++){a.fillStyle=["#bd6469","#984967","#743967","#532c5b","#342059","#251a48","#141536","#0a1028"][p],a.beginPath(),a.moveTo(0,n);for(let E=0;E<=241;E++){const _=4*E,y=_+5*x*(1+p);a.lineTo(_,245+36*p+36*s(.007*y+p*2.9)+14*o(.024*y+p)+5*s(y*.05))}a.lineTo(t,n),a.fill()}}function u(x,g){c(...g?["#060e22","#062444","#071220"]:["#1b0c1a","#331819","#100714"]);const p=a.createLinearGradient(0,0,t,0);(g?["#2643ab","#4fc6ee","#c4fbe0","#278bd4","#615bef"]:["#ad3d35","#ff9943","#ffe8a2","#df6230","#fdabab"]).forEach((E,_)=>p.addColorStop(_*.25,E)),a.strokeStyle=p,a.lineWidth=1.5,a.globalCompositeOperation="lighter";for(let E=-48;E<49;E++){const _=E*.016;a.beginPath(),a.globalAlpha=.12+.48*(.5+.5*s(E*.19+x))**4;for(let y=0;y<=t;y+=6){const v=y*.007,b=v+x*.39,A=275+91*s(b+_)+75*o(.71*b-1.6*_)+30*o(1.82*v+x*.82+3*_)+_*67;a.lineTo(y,A)}a.stroke()}a.globalAlpha=1,a.globalCompositeOperation="source-over";for(let E=0;E<114;E++)h((E*97.21+6*x)%t,(E*183.931+6*s(3*E+x))%n,.92+.42*o(E),g?"#c9fffa71":"#ffeebd70")}function f(x){c("#131323","#170c18","#090c1f");for(let g=0;g<166;g++){const p=g*.038,E=66+61*(.5+.5*s(6*p+x*3))*o(x*3-2*p);a.lineWidth=4,a.strokeStyle="hsl("+(172+68*s(p+1.3*x))+",80%,60%)",a.beginPath(),a.moveTo(480+119*o(p),270+119*s(p)),a.lineTo(480+(118+E)*o(p),270+(118+E)*s(p)),a.stroke()}a.textAlign="center",a.fillStyle="#edfff9",a.font="600 28px sans-serif",a.fillText("P U L S O",480,272),a.font="13px sans-serif",a.fillStyle="#91ddd9",a.fillText("S I T G E S    /    0 4",480,303)}let m=-1;return r.userData.update=x=>{m!==Math.floor(x*15)&&(m=Math.floor(15*x),i==="dusk"?d(x):i==="pulse"?f(x):u(x,i==="tidal"),r.needsUpdate=!0)},r.userData.update(0),r}window.VILLA_REAL_DATA={meta:{name:"Villa Sitges Voladizo",subtitle:"Residencia Unifamiliar Contemporánea de Obra Nueva · Costa de Barcelona",location:"Urbanización Costera Residencial (Sitges / Castelldefels)",plotW:30,plotD:34,plotArea:1020,originalDossier:{builtArea:618,terraceArea:168},floorsCount:4,bedrooms:"2 Suites (Mega Suite P+2 + Suite Invitados P+1)",bathrooms:"4 Baños completos con ducha + 1 Aseo Sótano",creativeStudios:"3 Estudios (Audiovisual Croma + Música + Gaming Teal & Orange)"},levels:[{id:"all",label:"🏠 Villa Completa",short:"Todo",y:0,h:13.5,desc:"Vista completa de la parcela de 1.020 m² y las 4 plantas arquitectónicas."},{id:"f-1",label:"🎱 Planta -1 (Sótano)",short:"P-1 (-3.0m)",y:-3,h:2.85,desc:"Sótano de lujo: Club VIP/Juegos/DJ/Bar (99 m²), Gimnasio con patio inglés acristalado (71 m²), Aseo cortesía y Cuarto Depuradora 100% bajo la piscina."},{id:"f0",label:"🛋️ Planta 0 (Día)",short:"P0 (+0.35m)",y:.35,h:3.2,desc:"Zócalo elevado +35 cm: Eje lineal sagrado Cocina-Isla-Comedor-Salón Cine 5.1 (137 m²), Garaje 2 superdeportivos (izq.), Recibidor, Escalera blanca volada, Lavandería ↔ Tendedero, Almacenaje y Aseo + Ducha (der.)."},{id:"f1",label:"🎮 Planta +1 (Estudios)",short:"P+1 (+3.85m)",y:3.85,h:2.9,desc:"3 estudios agrupados sin pasillos muertos: Audiovisual con ciclorama croma curvo (57 m²), Música ampliado + cabina (60 m²), Gaming Teal & Orange (35 m²), Habitación Invitados ampliada con baño barrera acústica y Gran Balcón Norte."},{id:"f2",label:"👑 Planta +2 (Suite)",short:"P+2 (+7.10m)",y:7.1,h:3,desc:'Planta exclusiva propietario: Mega Dormitorio (55 m², pared Norte sólida para OLED 85"), Mega Baño Spa (ducha Calacatta con ventanita alta privada + bañera exenta), Mega Vestidor en U cristal ahumado y Mega Terraza Este continua (85 m²).'},{id:"roof",label:"☀️ Cubierta Solar",short:"Azotea",y:10.45,h:1.2,desc:"Cubierta plana minimalista blanca con peto perimetral y 2 filas de placas solares monocristalinas negras de perfil bajo."}],renders:[{id:"r01",file:"./renders/01_exterior_calle_dia.jpg",title:"Fachada Principal Calle Sur — Día Mediterráneo",floor:"f0",roomId:"ext_front",camId:"ext_front",category:"Exterior",lighting:"Día soleado mediterráneo",desc:"Fachada principal Sur 100% simétrica por ejes verticales y con mayor contraste en porcelánico pizarra negra antracita: a la izquierda, portón doble batiente motorizado en valla y puerta seccional doble real en pórtico negro de garaje alineada exactamente bajo las ventanas medianas de Audiovisual (3,0×1,15 m) y Mega Vestidor (3,0×0,85 m sobre armarios); en el centro, puerta pivotante maciza sin cristales alineada bajo Baño P+1 (2,5×1,15 m) y Recibidor P+2 (2,5×1,75 m) unidos por bandas horizontales negras; torre escalera con laterales negros finos y gran vidrio oscuro opaco (sin madera).",materials:["SATE Blanco Mate","Bandas Pizarra Negra Antracita","Doble Portón + Seccional Garaje","Escalera Vidrio Oscuro Opaco","Simetría Vertical 3 Plantas"]},{id:"r02",file:"./renders/02_exterior_piscina_atardecer.jpg",title:"Fachada Norte, Piscina Negra LED y Jacuzzi — Hora Azul",floor:"f0",roomId:"ext_pool",camId:"ext_pool",category:"Exterior",lighting:"Hora azul al atardecer + LEDs",desc:"Piscina de 11×4,8 m revestida en piedra volcánica negra mate con agua oscura profunda de efecto espejo, 4 escalones progresivos sumergidos visibles y tira LED roja sumergida recorriendo el perímetro y peldaños (alternable a azul), jacuzzi desbordante anexo, zócalo de +35 cm con 2 peldaños flotantes LED, Porche BBQ con listones 3D de nogal y fachada Norte escalonada.",materials:["Piedra Volcánica Negra Profunda","Tira LED Sumergida Roja / Azul","Zócalo +35 cm LED 2700K","Vidrio Laminado Gris Ahumado","Techo Listones 3D Nogal"]},{id:"r03",file:"./renders/03_porche_bbq_jardin.jpg",title:"Porche BBQ Cubierto y Chill-Out Exterior",floor:"f0",roomId:"ext_porch",camId:"ext_porch",category:"Exterior",lighting:"Luz dorada de tarde",desc:"Porche de 16×4 m integrado bajo el voladizo de Planta +1: techo en listones de madera tecnológica oscura con vigas y focos 2700K, cocina exterior completa en granito negro con barbacoa de obra, mesa comedor exterior para 6–8 personas, zona chill-out y conexión directa al salón mediante ventanal de hoja oculta.",materials:["Listones Nogal Tecnológico","Granito Negro Mate Exterior","Porcelánico Antideslizante Claro","Pilares Pizarra Antracita"]},{id:"r04",file:"./renders/04_recibidor_escalera_4pisos.jpg",title:"Recibidor Principal y Escalera Volada de 4 Plantas",floor:"f0",roomId:"p0_foyer",camId:"p0_stairs",category:"Planta 0",lighting:"Luz natural + LED vertical 2700K",desc:"Escalera escultórica en U (sin acuario para cero mantenimiento): peldaños volados en piedra blanca/cuarzo con tira LED bajo cada huella, barandillas de vidrio laminado gris ahumado y pared continua de 4 alturas en porcelánico pizarra negra atravesada por una línea LED vertical de 4 pisos y galería de arte gran formato.",materials:["Parquet Laminado Gris Claro-Medio XL","Peldaños Volados Cuarzo Blanco","Pared 4 Pisos Pizarra Negra","Vidrio Laminado Gris Ahumado","Línea LED Vertical 4 Alturas"]},{id:"r05",file:"./renders/05_cocina_isla_comedor.jpg",title:"Cocina en L Negro Mate, Isla Nero Marquina y Comedor",floor:"f0",roomId:"p0_living",camId:"p0_kitchen",category:"Planta 0",lighting:"Luz mediterránea + 4000K cocina",desc:"Inicio del eje lineal sagrado de 18×7,6 m: mobiliario sin tiradores negro mate antihuellas, encimera e isla escultórica en cascada de mármol negro Nero Marquina con vetas blancas, inducción orientada hacia la TV, campana negra minimalista, nevera americana integrada, comedor para 8–10 personas y vista directa al salón cine y a la piscina.",materials:["Laca Fenix Negro Mate sin Tiradores","Mármol Nero Marquina Vetas Blancas","Parquet Gris Claro-Medio XL","Campana Minimalista Negra"]},{id:"r06",file:"./renders/06_salon_cine_51.jpg",title:"Gran Salón Cine 5.1 y Chimenea Lineal Panorámica",floor:"f0",roomId:"p0_living",camId:"p0_living",category:"Planta 0",lighting:"Escena Cine 2700K atardecer",desc:'Mega sofá modular en L gris perla/marengo con 2 altavoces traseros 5.1, mesa de centro Nero Marquina y pared protagonista Este 100% sólida en porcelánico pizarra negra con 2 columnas salientes iluminadas, OLED 98", mueble flotante con chimenea lineal panorámica de vapor/bioetanol, 3 altavoces frontales 5.1 y cortinas blackout motorizadas ocultas.',materials:["Porcelánico Pizarra Negra con Relieve","Chimenea Lineal Vapor/Bioetanol","Sofá Modular Gris Perla","Sistema Hi-Fi 5.1 Integrado","Foseado LED 2700K KNX"]},{id:"r07",file:"./renders/07_garaje_superdeportivos.jpg",title:"Garaje de Lujo para 2 Superdeportivos + Wallbox EV",floor:"f0",roomId:"p0_garage",camId:"p0_garage",category:"Planta 0",lighting:"Iluminación lineal técnica 4000K",desc:"Garaje a nivel de calle de 51,7 m² con suelo industrial continuo de resina epoxi gris satinada, paredes gris oscuro, iluminación lineal LED en techo, 2 cargadores EV Wallbox, banco de herramientas modular y accesos interiores directos al Trastero y al Recibidor.",materials:["Resina Epoxi Gris Satinada sin Juntas","Paredes Gris Antracita Mate","2 Cargadores EV Wallbox","Portón Seccional Negro Mate"]},{id:"r08",file:"./renders/08_aseo_ducha_p0.jpg",title:"Aseo de Cortesía con Ducha Walk-in (Planta 0)",floor:"f0",roomId:"p0_bath",camId:"p0_bath",category:"Planta 0",lighting:"Luz limpia neutra 4000K",desc:"Baño completo de cortesía en planta baja: continuidad del suelo en porcelánico efecto madera gris claro-medio, zona húmeda y plato walk-in a ras en mármol blanco Calacatta con vetas negras, grifería empotrada negro mate, mueble suspendido negro y espejo retroiluminado.",materials:["Porcelánico Efecto Parquet Gris","Mármol Blanco Calacatta Vetas Negras","Grifería Empotrada Negro Mate","Mampara Extraclara Sin Perfil"]},{id:"r09",file:"./renders/09_sotano_club_juegos_dj.jpg",title:"Sótano -1 · Club VIP, Billar, Ping-Pong, DJ y Minibar",floor:"f-1",roomId:"bm_games",camId:"bm_games",category:"Sótano -1",lighting:"Escena Fiesta Club VIP RGBW",desc:"99 m² insonorizados de ocio nocturno de lujo: billar americano 9 pies negro, ping-pong negro de diseño, futbolín profesional, 2 pinballs, diana, ajedrez 3D mármol y latón, cabina DJ elevada con bola disco motorizada, barra de bar en L Nero Marquina con taburetes y sofá lounge.",materials:["Parquet Gris Claro-Medio XL","Mármol Nero Marquina en Barra","Pizarra Negra con Hornacinas RGBW","Insonorización Acústica Pro"]},{id:"r10",file:"./renders/10_sotano_gimnasio_patio.jpg",title:"Sótano -1 · Gimnasio Privado con Patio Inglés Acristalado",floor:"f-1",roomId:"bm_gym",camId:"bm_gym",category:"Sótano -1",lighting:"Luz natural patio inglés + LED 4000K",desc:"71 m² con pavimento profesional de caucho técnico negro moteado, paredes gris oscuro, espejo suelo-techo íntegro, patio inglés acristalado lateral que aporta luz natural y ventilación real al entrenar, 2 máquinas cardio, 3 estaciones de fuerza, rack de mancuernas, saco y TV deportiva en pared sólida.",materials:["Caucho Técnico Profesional Negro","Patio Inglés Acristalado Blanco","Espejo Suelo-Techo Enmarcado","Vigas Negras con LED Lineal"]},{id:"r11",file:"./renders/11_estudio_audiovisual_croma.jpg",title:"Planta +1 · Estudio Audiovisual y Ciclorama Croma Curvo",floor:"f1",roomId:"p1_av",camId:"p1_av",category:"Planta +1",lighting:"Estudio cinematográfico + Softboxes",desc:"La sala más grande de Planta +1 (57 m², sin balcón): paredes y techo en gris antracita muy oscuro mate anti-reflejos, ciclorama verde lima profesional curvo de pared a suelo, carriles técnicos en techo, cámara de cine en trípode, softboxes, vitrinas de lentes y zona de edición profesional Mac.",materials:["Pintura Gris Antracita Mate Anti-Reflejos","Ciclorama Curvo Verde Croma","Carriles Iluminación Techo","Parquet Gris Claro-Medio XL"]},{id:"r12",file:"./renders/12_estudio_musica_cabina.jpg",title:"Planta +1 · Estudio de Música + Cabina Acristalada",floor:"f1",roomId:"p1_music",camId:"p1_music",category:"Planta +1",lighting:"Estudio cálido arquitectónico",desc:"60 m² ampliados sin pasillos muertos ni balcón para máxima acústica: paneles profesionales de listones de madera oscura sobre fieltro acústico negro, cabina acristalada insonorizada con batería negra y micrófono condensador, escritorio de producción Mac + teclado 61 teclas, guitarras, amplificador y sofá jam.",materials:["Paneles Acústicos Nogal + Fieltro Negro","Doble Vidrio Acústico Cabina","Difusores Acústicos","Parquet Gris Claro-Medio XL"]},{id:"r13",file:"./renders/13_sala_gaming_teal_orange.jpg",title:"Planta +1 · Sala Gaming «Teal & Orange» (3 Monitores)",floor:"f1",roomId:"p1_gaming",camId:"p1_gaming",category:"Planta +1",lighting:"Escena Directo Teal & Orange",desc:"35 m² con salida al Balcón Norte: paredes gris medio-oscuro mate acogedor, escritorio recto XXL negro mate con 3 monitores curvos, cámara streaming centrada y PC RGB, y toda la pared trasera revestida de estanterías modulares IKEA Kallax en azul turquesa/teal con LEDs RGB en naranja cálido (contraste cinematográfico Teal & Orange estilo El Rubius).",materials:["Paredes Gris Medio-Oscuro Mate","Estanterías Kallax Azul Turquesa (Teal)","Tiras LED RGB Naranja Cálido","Escritorio XXL Negro Mate","Parquet Gris Claro-Medio XL"]},{id:"r14",file:"./renders/14_habitacion_invitados.jpg",title:"Planta +1 · Habitación Invitados Ampliada (Hotel Boutique)",floor:"f1",roomId:"p1_guest",camId:"p1_guest",category:"Planta +1",lighting:"Luz mediterránea natural",desc:"60,5 m² en solitario al Este (separada acústicamente por su baño en suite, salida solo al Balcón Norte): estética neutra de hotel boutique blanco/gris/negro, cama de matrimonio, TV 8K, escritorio completo para setup de invitado/compañero y gran armario empotrado sin tiradores en la pared Sur ampliada.",materials:["Parquet Gris Claro-Medio XL","Armario Empotrado Laca Mate sin Tiradores","Carpintería Negra Perfil Oculto","Textiles Hotel Blanco/Gris"]},{id:"r15",file:"./renders/15_mega_dormitorio_p2.jpg",title:"Planta +2 · Mega Dormitorio Principal (Suite Exclusiva)",floor:"f2",roomId:"p2_master",camId:"p2_master",category:"Planta +2",lighting:"Atardecer cálido 2700K",desc:'55 m² de pura serenidad: cama Super-King 200×200 baja italiana tapizada en gris antracita apoyada contra cabecero arquitectónico panelado pared a pared con LED cálido perimetral, mesitas flotantes con colgantes, pared Norte 100% sólida (0 ventanas) con OLED 85" entre columnas oscuras, rincón de lectura y mega ventanal corredero Este hacia la Mega Terraza.',materials:["Cabecero Panelado Gris/Negro LED 2700K","Cama Super-King Gris Antracita","Parquet Gris Claro-Medio XL",'Pared Norte Sólida OLED 85"',"Blackout Motorizado Oculto"]},{id:"r16",file:"./renders/16_mega_bano_spa_p2.jpg",title:"Planta +2 · Mega Baño Spa En Suite (Ventanita Alta Ducha)",floor:"f2",roomId:"p2_bath",camId:"p2_bath",category:"Planta +2",lighting:"Luz spa natural + retroiluminación",desc:"32 m² estilo spa de hotel 5 estrellas: continuidad en porcelánico gris madera, zona húmeda en mármol blanco Calacatta con vetas negras, gran ducha walk-in lluvia con plato a ras Calacatta y ventanita horizontal alta de privacidad por encima de la cabeza, bañera exenta ovalada Solid Surface blanco mate, doble lavabo suspendido negro mate, grifería empotrada negra y espejo XXL antivaho.",materials:["Mármol Blanco Calacatta Vetas Negras","Bañera Exenta Solid Surface Blanco Mate","Grifería Empotrada Negro Mate","Ventanita Alta Privacidad Ducha","Espejo XXL LED Antivaho"]},{id:"r17",file:"./renders/17_mega_vestidor_u_p2.jpg",title:"Planta +2 · Mega Vestidor en U con Vitrinas Cristal Ahumado",floor:"f2",roomId:"p2_dressing",camId:"p2_dressing",category:"Planta +2",lighting:"Boutique cálida 2700K integrada",desc:"42,6 m² en distribución simétrica en U: armarios suelo-techo con puertas de vidrio ahumado negro, perfiles aluminio negro, tiras LED cálidas en cada balda y barra, isla central de mármol Calacatta con vitrina superior de cristal para relojes/gafas y gran espejo suelo-techo frontal para ver el outfit completo.",materials:["Vitrinas Vidrio Ahumado Negro","Tiras LED 2700K Integradas","Isla Mármol Calacatta + Vitrina","Gran Espejo Suelo-Techo Frontal"]},{id:"r18",file:"./renders/18_mega_terraza_p2.jpg",title:"Planta +2 · Mega Terraza Este Continua (Cubierta + Solárium)",floor:"f2",roomId:"p2_terrace",camId:"p2_terrace",category:"Planta +2",lighting:"Hora dorada atardecer mediterráneo",desc:"85 m² continuos sin barreras intermedias: mitad cubierta con techo de listones madera oscura, sofás chill-out gris claro y mesa chimenea fire-pit; mitad abierta solárium con tumbonas y pérgola de lamas blancas en la transición; barandilla perimetral de vidrio ahumado mirando al jardín, la piscina negra y la costa.",materials:["Techo Listones Madera Oscura","Pérgola Lamas Blancas","Mesa Chimenea Fire-Pit","Vidrio Laminado Gris Ahumado","Porcelánico Claro Exterior"]}],rooms:[{id:"ext_pool",floor:"f0",isExt:!0,name:"Piscina Negra LED + Jacuzzi",short:"Piscina Negra",x:8.5,z:2.6,w:15.2,d:4.8,area:61,color:"#0c2d42",renderId:"r02",camId:"ext_pool",summary:"Piscina de 11×4,8 m en piedra volcánica negra con playa de entrada progresiva y LED azul/rojo sumergido + Jacuzzi desbordante anexo (3,2×2,6 m) + ducha exterior negra."},{id:"ext_porch",floor:"f0",isExt:!0,name:"Porche BBQ Cubierto (+0,35 m)",short:"Porche BBQ",x:7,z:8.2,w:16,d:4,area:64,color:"#3d2c20",renderId:"r03",camId:"ext_porch",summary:"Porche cubierto de 16×4 m con techo de listones de madera oscura, cocina exterior granito negro, mesa 6-8p, chill-out y 2 peldaños flotantes LED hacia el jardín."},{id:"ext_dry",floor:"f0",isExt:!0,name:"Tendedero Cubierto",short:"Tendedero",x:.6,z:12.2,w:1.8,d:5,area:9,color:"#334155",renderId:"r01",camId:"ext_front",summary:"Porche técnico cubierto en madera oscura conectado por puerta directa a la Lavandería."},{id:"ext_front",floor:"f0",isExt:!0,name:"Zona Deportiva Portería (Césped Artificial)",short:"Zona Portería",x:15.5,z:27,w:13.5,d:6.5,area:88,color:"#1d4d2b",renderId:"r01",camId:"ext_front",summary:"Césped artificial premium delantero derecho con portería compacta tipo Decathlon + calzada izquierda y camino peatonal central con balizas LED."},{id:"bm_games",floor:"f-1",name:"Sala Juegos / Club VIP / DJ / Bar",short:"Club Juegos / DJ",x:2.4,z:10.6,w:10.8,d:9.2,area:99,color:"#2b2140",renderId:"r09",camId:"bm_games",summary:"99 m² cerrados e insonorizados: billar 9 pies, ping-pong negro, futbolín, 2 pinballs, diana, ajedrez 3D, cabina DJ + bola disco, barra L Nero Marquina y sofá lounge."},{id:"bm_gym",floor:"f-1",name:"Gimnasio Privado",short:"Gimnasio",x:13.2,z:10,w:10.2,d:7,area:71,color:"#1e293b",renderId:"r10",camId:"bm_gym",summary:"71 m² con caucho técnico negro moteado, espejo suelo-techo, 2 cardio + 3 multiestaciones fuerza + mancuernas + TV en pared sólida + luz natural del patio inglés."},{id:"bm_patio",floor:"f-1",isExt:!0,name:"Patio Inglés Acristalado",short:"Patio Inglés",x:23.4,z:11.2,w:2.4,d:4.6,area:11,color:"#3b526b",renderId:"r10",camId:"bm_gym",summary:"Patio inglés hundido abierto al cielo con muros blancos reflectantes y corredera acristalada para dar luz natural y ventilación real al Gimnasio."},{id:"bm_dist",floor:"f-1",name:"Distribuidor Sótano",short:"Distribuidor -1",x:13.2,z:17,w:5.8,d:2.8,area:16,color:"#272e3a",renderId:"r04",camId:"bm_games",summary:"Conexión limpia desde la escalera en U hacia Sala de Juegos, Gimnasio y Aseo de cortesía."},{id:"bm_stairs",floor:"f-1",name:"Escalera en U (Arranque -1)",short:"Escalera U",x:14.8,z:19.8,w:4.2,d:6.6,area:28,color:"#171c24",renderId:"r04",camId:"p0_stairs",summary:"Peldaños volados blancos LED, cristal gris ahumado y pared continua de pizarra negra con línea LED vertical de 4 pisos."},{id:"bm_wc",floor:"f-1",name:"Aseo Cortesía Sótano",short:"Aseo -1",x:19,z:19.8,w:3.8,d:3.4,area:13,color:"#334155",renderId:"r08",camId:"bm_games",summary:"Aseo de cortesía sin ducha (inodoro suspendido + lavabo mármol Calacatta) para la planta sótano."},{id:"bm_tech",floor:"f-1",name:"Cuarto Depuradora + Aerotermia",short:"Depuradora",x:10,z:3.2,w:8,d:4,area:32,color:"#1f2937",renderId:"r02",camId:"bm_gym",summary:"100% directamente debajo del vaso de la Piscina Negra: bombas silenciosas, filtración salina, aerotermia y baterías solares."},{id:"bm_corr",floor:"f-1",name:"Paso Técnico",short:"Paso Téc.",x:13.6,z:7.2,w:2,d:2.8,area:6,color:"#1f2937",renderId:"r10",camId:"bm_gym",summary:"Acceso técnico discreto desde el Gimnasio al cuarto de depuradora bajo la piscina."},{id:"p0_laundry",floor:"f0",name:"Lavandería",short:"Lavandería",x:2.4,z:12.2,w:4.2,d:3.8,area:16,color:"#2d3748",renderId:"r05",camId:"p0_kitchen",summary:"Lavadora, secadora, pila y almacenaje de limpieza con puerta discreta a la esquina de la cocina y salida directa al tendedero exterior cubierto."},{id:"p0_storage",floor:"f0",name:"Almacenaje / Trastero",short:"Trastero",x:2.4,z:16,w:4.2,d:3.8,area:16,color:"#2d3748",renderId:"r07",camId:"p0_garage",summary:"Cuarto de almacenaje con estanterías suelo-techo y acceso directo desde el Garaje para descargar la compra y equipaje."},{id:"p0_living",floor:"f0",name:"Mega Salón · Comedor · Cocina 5.1",short:"Salón · Comedor · Cocina",x:6.6,z:12.2,w:18,d:7.6,area:137,color:"#252b36",renderId:"r06",camId:"p0_living",summary:'Eje lineal sagrado de 18×7,6 m: Cocina en L negro mate → Isla cascada Nero Marquina → Comedor 8-10p → Sofá L gris → Pared Cine Este pizarra negra + OLED 98" + chimenea lineal + 5.1.'},{id:"p0_garage",floor:"f0",name:"Garaje 2 Superdeportivos",short:"Garaje (2 Coches)",x:2.4,z:19.8,w:7.6,d:6.8,area:52,color:"#1f242d",renderId:"r07",camId:"p0_garage",summary:"A nivel de calle a la izquierda: suelo epoxi gris satinado, 2 plazas amplias, 2 cargadores Wallbox EV, banco de herramientas y puertas directas a Trastero y Recibidor."},{id:"p0_foyer",floor:"f0",name:"Recibidor Principal",short:"Recibidor",x:10,z:19.8,w:4.8,d:6.8,area:33,color:"#2c3442",renderId:"r04",camId:"p0_stairs",summary:"Puerta pivotante negra bajo visera de madera, armario gabanero sin tiradores, banco descalzador y consola con espejo circular LED."},{id:"p0_stairs",floor:"f0",name:"Escalera Protagonista 4 Pisos",short:"Escalera U",x:14.8,z:19.8,w:4.2,d:6.6,area:28,color:"#171c24",renderId:"r04",camId:"p0_stairs",summary:"Peldaños blancos volados LED, barandilla cristal ahumado, pared negra 4 alturas con línea LED vertical continua y galería de arte."},{id:"p0_bath",floor:"f0",name:"Aseo Cortesía + Ducha P0",short:"Aseo + Ducha",x:19,z:19.8,w:4.2,d:4.6,area:19,color:"#334155",renderId:"r08",camId:"p0_bath",summary:"Aseo de cortesía con ducha walk-in en mármol blanco Calacatta, grifería negra mate y suelo continuo porcelánico madera gris."},{id:"p1_balcony",floor:"f1",isExt:!0,name:"Gran Balcón Norte",short:"Gran Balcón Norte",x:6.5,z:8.6,w:19.7,d:2.8,area:55,color:"#2b394a",renderId:"r02",camId:"ext_pool",summary:"Balcón panorámico mirando al jardín y piscina (sin balcón lateral Este), accesible desde Sala Gaming e Invitados, con barandilla vidrio gris ahumado."},{id:"p1_music",floor:"f1",name:"Estudio de Música + Cabina",short:"Estudio Música",x:2.4,z:11.4,w:7.6,d:6,area:60,color:"#382c26",renderId:"r12",camId:"p1_music",extraRect:{x:2.4,z:17.4,w:6,d:2.4},summary:"60 m² ampliados (absorbiendo el antiguo pasillo Oeste): paneles acústicos nogal/fieltro negro, cabina acristalada (batería+micro), mesa Mac + teclado, guitarras, amp y zona jam."},{id:"p1_gaming",floor:"f1",name:"Sala Gaming Teal & Orange",short:"Gaming Teal&Orange",x:10,z:11.4,w:5.8,d:6,area:35,color:"#153d47",renderId:"r13",camId:"p1_gaming",summary:"Paredes gris medio-oscuro, escritorio XXL negro con 3 monitores curvos + cámara streaming + PC RGB, y pared opuesta entera de Kallax azul turquesa (teal) con LEDs naranja cálido."},{id:"p1_gbath",floor:"f1",name:"Baño En Suite Invitados",short:"Baño Invitados",x:15.8,z:11.4,w:3.2,d:6,area:19,color:"#334155",renderId:"r08",camId:"p1_gbath",summary:"Baño privado completo de la Habitación de Invitados (ducha walk-in Calacatta, lavabo negro mate, espejo LED e inodoro suspendido) actuando además de barrera acústica con la Sala Gaming."},{id:"p1_guest",floor:"f1",name:"Habitación Invitados Ampliada",short:"Hab. Invitados",x:19,z:11.4,w:7.2,d:8.4,area:60,color:"#2c3442",renderId:"r14",camId:"p1_guest",summary:"60,5 m² en solitario al Este (absorbiendo antiguo pasillo Este): hotel boutique blanco/gris/negro, cama matrimonio, TV, escritorio completo, gran armario Sur (4 m) y salida a Balcón Norte."},{id:"p1_dist",floor:"f1",name:"Distribuidor Compacto P+1",short:"Distribuidor P+1",x:8.4,z:17.4,w:10.6,d:2.4,area:39,color:"#272e3a",renderId:"r04",camId:"p0_stairs",extraRect:{x:10.8,z:19.8,w:4,d:3.4},summary:"Distribuidor compacto sin pasillos muertos conectando de forma independiente Música, Audiovisual, Gaming, Baño Compartido, Escalera e Invitados."},{id:"p1_av",floor:"f1",name:"Estudio Audiovisual (Croma)",short:"Estudio Audiovisual",x:2.4,z:19.8,w:8.4,d:6.8,area:57,color:"#1d2229",renderId:"r11",camId:"p1_av",summary:"57 m² sin balcón: paredes y techo gris antracita mate anti-reflejos, ciclorama verde croma curvo profesional, carriles techo, cámara cine, softboxes, vitrinas y edición Mac."},{id:"p1_sbath",floor:"f1",name:"Baño Compartido + Ducha",short:"Baño Estudios",x:10.8,z:23.2,w:4,d:3.4,area:14,color:"#334155",renderId:"r08",camId:"p1_sbath",summary:"Baño completo con ducha walk-in Calacatta, mueble lavabo negro mate, espejo LED, toallero e inodoro suspendido al servicio de los 3 estudios de Planta +1."},{id:"p1_stairs",floor:"f1",name:"Escalera en U (Planta +1)",short:"Escalera U",x:14.8,z:19.8,w:4.2,d:6.6,area:28,color:"#171c24",renderId:"r04",camId:"p0_stairs",summary:"Línea arquitectónica LED vertical continua sobre pizarra negra y cuadros de gran formato."},{id:"p2_bath",floor:"f2",name:"Mega Baño Spa En Suite",short:"Mega Baño Spa",x:3.6,z:11.8,w:4.2,d:7.6,area:32,color:"#334155",renderId:"r16",camId:"p2_bath",summary:"32 m²: ducha walk-in Calacatta con ventanita horizontal alta privada, bañera exenta Solid Surface blanca mate, doble lavabo negro mate, grifería empotrada negra y espejo XXL LED."},{id:"p2_master",floor:"f2",name:"Mega Dormitorio Principal",short:"Mega Dormitorio",x:7.8,z:11.8,w:7.2,d:7.6,area:55,color:"#28303e",renderId:"r15",camId:"p2_master",summary:'55 m²: Super-King 200×200 gris antracita con cabecero panelado retroiluminado pared a pared, pared Norte 100% sólida con OLED 85", rincón lectura y mega ventanal Este a Terraza.'},{id:"p2_dressing",floor:"f2",name:"Mega Vestidor en U",short:"Mega Vestidor U",x:3.6,z:19.4,w:7.6,d:5.6,area:43,color:"#2e2926",renderId:"r17",camId:"p2_dressing",summary:"43 m² en U: armarios suelo-techo de vidrio ahumado negro con tiras LED cálidas en cada balda, isla central Calacatta vitrina de relojes y gran espejo suelo-techo frontal."},{id:"p2_foyer",floor:"f2",name:"Recibidor Privado P+2",short:"Recibidor P+2",x:11.2,z:19.4,w:3.6,d:5.6,area:20,color:"#272e3a",renderId:"r04",camId:"p2_master",summary:"Acceso privado desde la escalera en U hacia la Mega Suite con consola y espejo LED."},{id:"p2_stairs",floor:"f2",name:"Escalera en U (Llegada P+2)",short:"Escalera U",x:14.8,z:19.8,w:4.2,d:6.6,area:28,color:"#171c24",renderId:"r04",camId:"p0_stairs",summary:"Remate superior de la escalera blanca volada y de la línea LED vertical de 4 pisos."},{id:"p2_terrace",floor:"f2",isExt:!0,name:"Mega Terraza Este Continua (Cubierta + Solárium)",short:"Mega Terraza (85 m²)",x:15,z:11.8,w:11.2,d:7.6,area:85,color:"#3d2f24",renderId:"r18",camId:"p2_terrace",summary:"85 m² continuos sin cristal en medio: mitad cubierta (techo madera oscura + sofás chill-out + mesa fire-pit) y mitad solárium abierta (pérgola lamas blancas + 3 tumbonas)."}],cameras:[{id:"ext_front",group:"Exterior",label:"🏛️ Fachada Calle Sur",floor:"all",pos:[14.5,6.2,46.5],target:[14.5,4.4,22]},{id:"ext_west",group:"Exterior",label:"🪟 Fachada Izq. (Oeste)",floor:"all",pos:[-11.5,5.8,22],target:[8,4.2,18]},{id:"ext_pool",group:"Exterior",label:"🏊 Piscina Negra y Norte",floor:"all",pos:[14.5,9.6,-5.8],target:[14.5,3.2,11.4]},{id:"ext_porch",group:"Exterior",label:"🔥 Porche BBQ",floor:"all",pos:[8.4,2.15,8.9],target:[16.5,1.35,10.7]},{id:"p0_kitchen",group:"Planta 0",label:"🍳 Cocina e Isla",floor:"f0",pos:[7.1,2.05,15.9],target:[16.5,1.55,16]},{id:"p0_living",group:"Planta 0",label:"📺 Salón Cine 5.1",floor:"f0",pos:[16,2,16],target:[24.2,1.7,16]},{id:"p0_stairs",group:"Planta 0",label:"🪜 Escalera 4 Pisos",floor:"all",pos:[10.6,2.05,20.4],target:[16.8,2.6,25]},{id:"p0_garage",group:"Planta 0",label:"🏎️ Garaje 2 Cochazos",floor:"f0",pos:[6.2,2.05,26.15],target:[6.2,1.15,20.4]},{id:"p0_bath",group:"Planta 0",label:"🚿 Aseo + Ducha P0",floor:"f0",pos:[19.6,2.1,20.2],target:[21.6,1.35,23]},{id:"bm_games",group:"Sótano -1",label:"🎱 Club Juegos / DJ",floor:"f-1",pos:[12,-1.2,18.2],target:[5,-1.7,13.5]},{id:"bm_gym",group:"Sótano -1",label:"🏋️ Gimnasio + Patio",floor:"f-1",pos:[16.6,-1.15,16.4],target:[23.6,-1.5,13]},{id:"p1_av",group:"Planta +1",label:"🎬 Audiovisual Croma",floor:"f1",pos:[8.4,5.55,25.4],target:[4.2,5.05,22.8]},{id:"p1_music",group:"Planta +1",label:"🎸 Estudio Música",floor:"f1",pos:[8.8,5.5,16.8],target:[4.6,5,13.2]},{id:"p1_gaming",group:"Planta +1",label:"🎮 Gaming Teal & Orange",floor:"f1",pos:[12.9,5.45,17.15],target:[12.9,5.05,12.6]},{id:"p1_guest",group:"Planta +1",label:"🛏️ Hab. Invitados",floor:"f1",pos:[24.8,5.6,12.4],target:[21.2,4.9,17.2]},{id:"p1_sbath",group:"Planta +1",label:"🚿 Baño Estudios P+1",floor:"f1",pos:[13.2,5.5,23.7],target:[12.4,4.9,25.9]},{id:"p1_gbath",group:"Planta +1",label:"🚿 Baño Invitados P+1",floor:"f1",pos:[17.4,5.5,16.7],target:[17.4,4.9,12.4]},{id:"p2_master",group:"Planta +2",label:"👑 Mega Dormitorio",floor:"f2",pos:[14.65,8.85,18.95],target:[10.5,8.2,14.8]},{id:"p2_bath",group:"Planta +2",label:"🛁 Mega Baño Spa",floor:"f2",pos:[6.4,8.8,18.7],target:[4.6,8.2,14.8]},{id:"p2_dressing",group:"Planta +2",label:"👔 Mega Vestidor U",floor:"f2",pos:[10.4,8.8,22.2],target:[4.4,8.4,22.2]},{id:"p2_terrace",group:"Planta +2",label:"🌅 Mega Terraza P+2",floor:"all",pos:[25,9.2,18.5],target:[16.5,8.3,14.8]}]};window.VILLA_RENDER_PROMPTS={r01:"STRICT STRAIGHT-ON FRONTAL ARCHITECTURAL ELEVATION PHOTOGRAPH (16:9, 24mm tilt-shift lens, zero diagonal camera twist, crisp sunny Mediterranean morning in Sitges/Castelldefels, 8K ArchDaily cover quality): FRONT SOUTH STREET FACADE of Villa Sitges Voladizo, showing EXACTLY THREE DISTINCT STACKED STORIES ABOVE GROUND (Ground Floor 0 + Floor +1 + Floor +2). STRICT LEFT-TO-RIGHT LAYOUT: [1. FAR LEFT AXIS]: matte anthracite black slate perimeter wall with white concrete coping and manicured green hedge interrupted by a 7.2m double-leaf horizontal louvered graphite swing gate opened inward onto a straight paved driveway leading directly into a deeply recessed 6.1m double matte-graphite 5-panel sectional garage door (brushed silver horizontal seams, 4 top frosted windows, warm lintel LED) framed in a bold anthracite black slate portal; DIRECTLY ALIGNED ABOVE IT on Floor +1 is a balanced medium horizontal opaque dark window (3.0x1.15m) with closed matte-black venetian blind; DIRECTLY ALIGNED ABOVE THAT on Floor +2 is a matching-width upper horizontal window (3.0x0.85m). [2. CENTER-LEFT AXIS]: black pedestrian gate with olive trees and LED bollards leading to a solid monumental matte-black pivot front door recessed in warm dark-walnut cladding (STRICTLY NO glass sidelights beside the front door) under a crisp white cantilevered canopy with 3D walnut ceiling slats; DIRECTLY ALIGNED ABOVE IT on Floor +1 is a matching-height frosted privacy window (2.5x1.15m) linked to the left window by a continuous recessed matte anthracite black slate horizontal band; DIRECTLY ALIGNED ABOVE THAT on Floor +2 is a matching-width vertical window (2.5x1.75m) linked by a matching black slate horizontal band. [3. CENTER-RIGHT STAIRCASE TOWER]: tall 3-story continuous vertical window in deeply dark glossy opaque reflective smoked glass with slim black horizontal mullions (STRICTLY NO wood slats or louvers, zero interior transparency) framed by slim anthracite slate side strips and a crisp projecting white frame. [4. FAR RIGHT WING]: matte anthracite slate ground bath volume behind perimeter hedge, Floor +1 right Guest Suite panoramic window, and Floor +2 right cantilevered Mega Terrace with smoked-glass balustrade and white architectural pergola. Pure matte-white cantilevered floor slabs separating all 3 distinct levels. Clear Mediterranean blue sky.",r02:"STRICT STRAIGHT-ON ORTHOGONAL FRONTAL ELEVATION PHOTOGRAPH FROM DUE NORTH LOOKING STRAIGHT SOUTH (16:9, 24mm tilt-shift lens, STRICTLY PARALLEL TO THE HOUSE FACADE — DO NOT ROTATE OR ANGLE THE HOUSE DIAGONALLY! Magical Mediterranean BLUE HOUR TWILIGHT in Sitges, 8K ArchDaily cover quality): REAR NORTH GARDEN AND BLACK VOLCANIC STONE POOL of Villa Sitges Voladizo. MANDATORY EXACT 3-STORY VERTICAL STACKING (DO NOT MERGE FLOORS INTO 2 STORIES!): [GROUND FLOOR 0 (elevated +35cm plinth)]: 2 wide floating pale-stone steps lit underneath by warm 2700K LEDs rising to a straight rectangular 16x4m covered BBQ porch with 3D walnut ceiling slats and thick anthracite black slate pillars (left outdoor chill-out lounge, center 6-seat dining table, right Nero Marquina BBQ island); behind the porch, a 16.6m continuous straight floor-to-ceiling black sliding glass wall (framed by pleated charcoal curtains drawn to the sides) glows warmly revealing the open-plan living room on the left, dining table center, and black kitchen with island on the right. [FLOOR +1 (full-width middle story clearly separated by a crisp projecting white slab)]: full-width pure white and anthracite black slate elevation featuring a straight cantilevered North Balcony with frameless smoked-glass balustrade running across the full front, dark walnut accent panels and sliding glass doors to the Guest room (left) and Gaming room (center-right). [FLOOR +2 (recessed top 3rd story clearly rising ABOVE Floor +1 separated by a second projecting white slab)]: LEFT HALF (East) is the open 85m² Mega Terrace (far-left open solarium section with sun loungers & white louver pergola, center-left covered lounge with 3D walnut ceiling slats, sofas and glowing fire-pit behind smoked-glass balustrade); RIGHT HALF (West) is the enclosed pure white Master Suite cube (solid matte-white facade behind bedroom TV with ZERO bedroom window, plus a single sleek high horizontal clerestory privacy window above a dark-walnut vertical accent panel on the far right for the Spa shower). [FOREGROUND POOL — STRICTLY PARALLEL AND STRAIGHT]: 11x4.8m straight rectangular swimming pool lined inside with deep matte-black volcanic basalt stone tiles and dark obsidian water (NO white glare!) clearly showing 4 progressive submerged beach-entry steps lit along every submerged step edge and 360° waterline by intense glowing CRIMSON RED underwater LED strips, Nero Marquina coping, stainless ladder, elevated black overflow Jacuzzi with foaming red-lit water and matte-black outdoor shower on far LEFT, and reclined black-and-gray sun loungers with black umbrella on far RIGHT. Deep twilight blue sky.",r03:"STRAIGHT-ON ARCHITECTURAL PERSPECTIVE PHOTOGRAPH OF THE RECTANGULAR 16x4m COVERED BBQ PORCH LOOKING ALONG ITS LENGTH FROM WEST TO EAST (16:9, 24mm tilt-shift lens, golden Mediterranean afternoon light, 8K Architectural Digest quality): STRICT SPATIAL LAYOUT MATCHING FLOORPLAN: [CEILING]: straight horizontal cantilevered white fascia with recessed individual 3D dark walnut composite wood ceiling slats and glowing warm 2700K downlights, supported along the LEFT (North) edge by thick square matte anthracite black slate pillars with warm up/down sconces. [RIGHT WALL (South)]: continuous 16.6m floor-to-ceiling black hidden-frame sliding glass wall slid wide open with flowing pleated charcoal blackout curtains revealing the bright open-plan black kitchen, dining room and living room inside on the right. [FOREGOUND / CENTER / FAR END ALONG THE PORCH]: Foreground right against solid wall sits the matte Nero Marquina black granite outdoor BBQ kitchen with hooded stainless grill (glowing embers), matte-black sink/faucet and under-counter glass beverage fridge; center sits a 3.1m rectangular anthracite outdoor dining table with 6 dark-gray upholstered chairs dressed with placemats, plates and glasses; far East end features a plush pale pearl-gray L-shaped outdoor chill-out sofa with charcoal pillows, low black marble coffee table and potted Mediterranean olive trees. [LEFT EDGE]: 2 wide floating pale-stone steps lit underneath by warm 2700K LEDs step directly down onto the pale stone pool deck beside the straight rectangular dark obsidian volcanic black swimming pool glowing with crimson-red underwater perimeter LEDs.",r04:"STRICT ARCHITECTURAL INTERIOR PERSPECTIVE FROM NORTH-WEST CORNER OF MAIN FOYER LOOKING SOUTH-EAST (16:9, 24mm tilt-shift lens, 8K Architectural Digest cover quality): EXACT FLOORPLAN SPATIAL RELATIONSHIP (DO NOT PLACE STAIRCASE DIRECTLY OPPOSITE THE FRONT DOOR!): Continuous wide-plank XL light-medium gray matte laminate wood flooring, pure matte white walls, recessed ceiling perimeter cove with warm 2700K indirect LEDs and black downlights. [RIGHT / SOUTH WALL]: monumental solid matte-black pivot front entrance door with long brushed stainless pull bar recessed inside dark-walnut portal cladding (STRICTLY NO glass sidelights around the front door), flanked inside by a woven runner rug, upholstered charcoal entryway bench, potted olive tree, and along the foreground right wall a floating Nero Marquina marble console with white ceramic vase beneath a large circular backlit LED mirror and handleless matte-black coat wardrobe. [LEFT / EAST SIDE — DIRECTLY BESIDE THE FOYER, NOT OPPOSITE THE DOOR]: opens directly into the dramatic 4-story open U-shaped staircase (STRICTLY NO AQUARIUM!) with cantilevered floating pure-white quartz treads lit underneath by warm 2700K LED strips, frameless smoked-gray laminated glass balustrades, an uninterrupted towering 4-story matte anthracite black slate porcelain feature wall along the far East wall bisected vertically from basement to roof by a single razor-sharp vertical warm LED light line and flanked by a vertical gallery of framed gold-and-black abstract paintings with picture lights. At the South back end of the stairwell rises the tall vertical deeply dark glossy opaque smoked privacy glass window with thin black horizontal mullions.",r05:"STRICT ONE-POINT STRAIGHT ORTHOGONAL INTERIOR PERSPECTIVE LOOKING DUE EAST ALONG THE 18m x 7.6m SACRED LINEAR AXIS (16:9, 24mm tilt-shift lens — STRICTLY PARALLEL RECTANGULAR ALIGNMENT, DO NOT ANGLE THE KITCHEN OR ISLAND DIAGONALLY! Radiant Mediterranean daylight + 4000K kitchen LEDs + 2700K dining chandelier, 8K Architectural Digest quality): Continuous wide-plank XL light-medium gray matte laminate wood flooring running straight away from camera, crisp white recessed cove ceiling with black downlights. [FOREGROUND LEFT-TO-RIGHT]: on the immediate left/back sits the handleless matte Fenix black L-shaped kitchen with Nero Marquina black white-veined marble backsplash/countertops, glowing under-cabinet LED strips, integrated double wall ovens, matte-black gooseneck faucet, espresso machine, fruit bowl and flush dark-stainless French-door fridge on the right end of the L; directly centered parallel in front of it stands the sculptural 3.4m waterfall Nero Marquina marble central island oriented strictly perpendicular to the axis (flush induction cooktop with subtle red rings facing straight toward the distant TV, minimalist suspended black hood above, 4 sculpted black leather bar stools facing West on the far side, wine bottle and glasses). [MIDGROUND STRAIGHT AHEAD]: rectangular 4m anthracite sintered-stone dining table oriented strictly parallel to the island on crossed black steel legs with 8 upholstered charcoal chairs, set with black placemats, white plates, crystal wine glasses and candles under a suspended linear black-and-brass LED pendant. [FAR BACKGROUND DEAD STRAIGHT AHEAD]: modular pearl-gray L-sofa facing the solid East anthracite slate cinema wall with centered 98-inch OLED TV and glowing linear fireplace. [CONTINUOUS LEFT WALL (North)]: 16.6m straight floor-to-ceiling black hidden-frame sliding glass doors framed by pleated charcoal curtains opening straight onto the walnut-slatted BBQ porch and red-lit black volcanic pool.",r06:"STRICT ONE-POINT SYMMETRICAL INTERIOR PERSPECTIVE LOOKING DUE EAST AT THE CINEMA FEATURE WALL (16:9, 24mm tilt-shift lens, twilight Cinema Scene 2700K cove & fireplace glow, 8K Architectural Digest quality): GRAND LIVING ROOM & 5.1 HOME CINEMA of Villa Sitges Voladizo. Continuous wide-plank XL light-medium gray matte laminate wood flooring, recessed white ceiling perimeter cove with warm LEDs and black downlights. [FOREGROUND CENTER]: deep modular pearl-gray L-shaped designer sofa with segmented plush cushions, draped charcoal knit throw blanket and charcoal/teal pillows resting on a large charcoal woven rug, flanked behind on left and right by two floorstanding matte-black 5.1 surround tower speakers; ahead sit twin overlapping round Nero Marquina marble and smoked-glass coffee tables with architecture books and scented candle, arched over from the left by a sleek chrome arc floor lamp. [FAR CENTER WALL — 100% SOLID EAST WALL, ZERO WINDOWS]: clad floor-to-ceiling in large-format matte anthracite black slate porcelain with two protruding vertical architectural columns washed by warm vertical LED strips framing a perfectly centered recessed 98-inch ultra-thin OLED TV displaying a vivid coastal sunset; directly below sits a floating Nero Marquina console integrating a panoramic glowing linear water-vapor/bioethanol fireplace behind a low clear glass wind-guard, matte-black center-channel speaker, twin front 5.1 Hi-Fi towers, corner subwoofer and potted olive tree. [RIGHT WALL (South)]: crisp matte white wall with recessed illuminated architectural shelving niches holding ceramics/books and a large framed black-gold-white abstract painting. [LEFT WALL (North)]: floor-to-ceiling black sliding glass wall framed by pleated charcoal motorized blackout curtains overlooking the twilight garden and crimson-red lit black pool.",r07:"STRAIGHT-ON INTERIOR SHOWROOM PERSPECTIVE FROM SOUTH ENTRY LOOKING NORTH INTO THE 52m² 2-SUPERCAR GARAGE (16:9, 24mm tilt-shift lens, crisp 4000K recessed linear ceiling LED channels + natural daylight from high left clerestory strip, 8K luxury automotive architectural photography): Seamless glossy satin medium-gray industrial epoxy resin floor with crisp white parking lines, matte dark charcoal walls with anthracite slate pilasters. Parked strictly parallel side-by-side facing the camera: on the LEFT bay a low-slung metallic crimson-red Italian supercar, on the RIGHT bay a pearl matte-white German supercar (detailed multi-spoke alloy wheels, red brake calipers, carbon splitters, rear wing, glowing LED DRL headlights). [FAR NORTH WALL STRAIGHT AHEAD]: two sleek white-and-black EV Wallbox fast chargers centered behind each bay with coiled black charging cables and glowing cyan status bars, plus a flush matte-black door to the Storage room between them. [LEFT WEST WALL]: long high horizontal dark-tinted clerestory daylight window above a crimson-red and matte-black modular rolling mechanic tool chest with walnut workbench top and backlit tool pegboard. [RIGHT EAST WALL]: flush matte-black interior door leading directly to the Main Foyer.",r08:"STRICT INTERIOR ARCHITECTURAL PERSPECTIVE FROM NORTH-WEST DOORWAY LOOKING SOUTH-EAST INTO THE 19m² GROUND-FLOOR COURTESY BATHROOM (16:9, 24mm tilt-shift lens, crisp 4000K downlights + warm mirror & niche glow, 8K 5-star hotel spa photography): Continuous waterproof light-medium gray wide-plank wood-effect porcelain flooring, pure matte white walls with recessed ceiling LED cove. [LEFT / NORTH WALL]: floating 1.65m matte-black grooved drawer vanity topped with Calacatta white marble, sculpted matte-white oval ceramic vessel basin, wall-mounted matte-black spout/mixer, amber soap dispenser and folded white towel beneath a wide backlit LED mirror. [FAR CENTER-LEFT / SOUTH-EAST CORNER]: flush white Calacatta marble walk-in rain shower tray with brushed steel linear drain, floor-to-ceiling Calacatta black-veined marble walls, frameless clear glass partition with black top stabilizer bar, ceiling square matte-black rainfall showerhead, thermostatic mixer + handheld wand and warmly backlit recessed Nero Marquina shampoo niche stocked with amber spa bottles. [RIGHT / WEST WALL]: heated matte-black vertical ladder towel rail draped with plush folded white and gray towels beside a sculpted white rimless wall-hung toilet with matte-black dual-flush plate and toilet paper holder. [FAR SOUTH WALL]: sleek high horizontal frosted privacy window with matte-black venetian blind.",r09:"WIDE INTERIOR ARCHITECTURAL PERSPECTIVE FROM SOUTH-EAST ENTRY LOOKING NORTH-WEST ACROSS THE 99m² BASEMENT (-1) VIP GAMES, DJ & MINIBAR CLUB (16:9, 24mm tilt-shift lens, dramatic VIP club lighting with RGBW purple/amber ceiling LED coves and 3-shade billiard pendant, 8K editorial photography): Continuous wide-plank XL light-medium gray matte laminate flooring, white walls contrasted by a full textured matte anthracite black slate feature wall along the FAR WEST wall behind the DJ/Bar zone. [FOREGROUND RIGHT-TO-LEFT]: matte-black tournament ping-pong table with white court lines and net on center-right; designer matte-black 9-foot American pool table with emerald felt, 6 pockets, racked billiard balls, wall cue rack and 3-shade matte-black linear pendant on center-left; modern black-and-chrome foosball table, two glowing sloped arcade pinball machines, wall dartboard in dark-wood cabinet and sculptural marble-and-brass 3D chess table flanked by two black leather club armchairs neatly spaced in midground. [FAR WEST WALL]: elevated matte-black DJ booth with purple LED front strip, dual turntables, illuminated mixer, PA speakers and gleaming silver disco ball hanging from ceiling; adjacent L-shaped Nero Marquina marble minibar with chrome draft tap, cocktail shaker, ice bucket, glowing under-bar glass beverage fridge, 4 black leather bar stools, 3 backlit floating shelves full of colorful glass liquor bottles and glowing pink-purple neon VIP LOUNGE sign. [FOREGROUND LEFT]: plush charcoal lounge sofa and black marble coffee table.",r10:"WIDE INTERIOR ARCHITECTURAL PERSPECTIVE FROM SOUTH-WEST LOOKING NORTH-EAST ACROSS THE 71m² BASEMENT (-1) PRIVATE GYM & SUNKEN PATIO INGLÉS (16:9, 24mm tilt-shift lens, bright natural Mediterranean daylight flooding from right sunken glass courtyard + 3 black acoustic ceiling beams with glowing 4000K linear LED tubes, 8K luxury wellness photography): Professional matte-black speckled rubber athletic flooring, matte dark charcoal walls. [FAR RIGHT / EAST WALL]: floor-to-ceiling black hidden-frame glass sliding doors opening onto a bright white sunken patio inglés courtyard with pale porcelain tiles, potted Mediterranean olive tree and clear blue sky above. [LEFT / NORTH WALL]: uninterrupted floor-to-ceiling frameless gym mirror wall framed in black steel with perimeter backlight (stopping cleanly before the discreet technical door on far left). [EQUIPMENT SPACED CLEANLY]: facing the sunlit patio sit a sleek matte-black touchscreen treadmill and spin bike; center holds an Olympic bench press loaded with chrome barbell and red/black weight plates, 2-tier dumbbell rack with graduated chrome weights, rolled teal yoga mat and matte-black kettlebells; left holds a dual-pulley black steel cable crossover tower with pull-up bar and hanging black leather heavy punching bag on steel chain; foreground right features a chilled water cooler with blue jug and rolled white towel basket.",r11:"WIDE INTERIOR ARCHITECTURAL PERSPECTIVE FROM SOUTH-EAST CORNER LOOKING NORTH-WEST ACROSS THE 57m² AUDIOVISUAL & FILM PRODUCTION STUDIO (16:9, 24mm tilt-shift lens, dramatic controlled cinema studio lighting, 8K editorial photography): Deep matte dark charcoal-anthracite walls AND matching matte dark anthracite ceiling (zero unwanted light bounce), continuous light-medium gray wide-plank laminate flooring. [FAR LEFT / WEST WALL]: seamless curved lime-green chroma-key cyclorama sweeping smoothly from wall to floor beneath a matte-black overhead ceiling lighting truss rigged with 4 LED Fresnel spotlights with barn doors. [CENTER STUDIO FLOOR]: professional RED/ARRI matte-black cinema camera mounted on a splayed double-tube carbon-fiber hydraulic fluid tripod with side OLED monitor, cinema prime lens, tapered matte box and top French flag aimed squarely at the green cyclorama; flanked by two angled pyramidal black-fabric studio LED softboxes with glowing white diffusers on chrome C-stands, overhead boom-pole microphone on tall stand and folding black canvas director chair. [RIGHT / NORTH WALL]: warmly backlit black-framed glass gear showcase cabinet holding cinema lenses and a quadcopter drone beside stacked black Pelican hard flight cases. [FAR RIGHT / EAST WALL]: matte-black Mac Studio editing desk with aluminum Mac Studio cube, dual calibrated displays running DaVinci Resolve color grading/timeline, yellow-cone reference speakers, clapperboard and ergonomic chair. [FOREGROUND LEFT / SOUTH WALL]: medium horizontal dark-smoked window (3.0x1.15m) completely sealed by a closed matte-black blackout venetian blind above a dark-gray review sofa.",r12:"WIDE INTERIOR ARCHITECTURAL PERSPECTIVE FROM SOUTH-EAST LOOKING NORTH-WEST ACROSS THE 60m² PRIVATE MUSIC STUDIO & GLAZED BOOTH (16:9, 24mm tilt-shift lens, warm 2700K architectural studio lighting + soft West daylight, 8K Abbey-Road studio photography): Continuous wide-plank light-medium gray matte laminate wood flooring, crisp white walls clad along the North wall in dark walnut vertical wood acoustic slat panels over black felt, recessed ceiling LED cove. [FAR LEFT / NORTH-WEST CORNER]: soundproof black-framed double-glass acoustic recording booth housing a 5-piece matte-black acoustic drum kit with gleaming gold brass hi-hat, crash and ride cymbals on chrome stands, drummer throne and chrome/gold condenser microphone on boom stand with pop filter. [CENTER-RIGHT / NORTH WALL]: walnut-and-black producer desk with ultrawide DAW screen displaying colorful audio tracks, full 61-key MIDI keyboard with black/white keys, twin studio monitors with yellow Kevlar cones and ergonomic chair. [RIGHT / EAST WALL]: two sculpted pearl-white and crimson-red electric guitars mounted on wall hangers above a boutique black-and-gold tube guitar amplifier, beside a dark walnut vinyl turntable console with spinning LP and wooden crate of colorful vinyl sleeves. [FOREGROUND LEFT / SOUTH-WEST JAM LOUNGE]: triple-glazed panoramic acoustic West window with motorized black venetian blinds & acoustic curtains illuminating a charcoal jam sofa over a rug, black marble coffee table and 3 framed gold/platinum vinyl records on the South wall.",r13:"SYMMETRICAL WIDE INTERIOR PERSPECTIVE FROM SOUTH ENTRY LOOKING DUE NORTH ACROSS THE 35m² GAMING & STREAMING ROOM «TEAL & ORANGE» (16:9, 24mm tilt-shift lens, iconic cinematic El Rubius Teal & Orange lighting, 8K editorial photography): Cozy medium-dark matte charcoal-gray walls, continuous wide-plank light-medium gray matte laminate wood flooring, dark area rug, glowing warm orange recessed ceiling LED cove. [LEFT / WEST WALL]: XXL 3.4m matte-black straight desk glowing along its rear edge with warm orange LED strip, holding 3 ergonomically angled curved ultrawide gaming monitors displaying vibrant Teal & Orange sci-fi art, centered DSLR streaming camera, twin Elgato Key Lights, broadcast boom mic, backlit mechanical keyboard on XXL mat, tempered-glass RGB PC tower with visible orange/teal fans, glowing hexagonal Nanoleaf RGB tiles on wall above monitors, sculpted black-and-teal pro gaming chair, and matte-black glass-front glowing mini-fridge at left end. [ENTIRE RIGHT / EAST WALL — FLOOR TO CEILING]: modular 4x5 open-cubby IKEA Kallax shelving painted MATTE TURQUOISE / TEAL densely curated with white/black next-gen consoles, game boxes, collectibles, figurines, art books and miniature plants, dramatically backlit from behind by intense glowing WARM ORANGE / AMBER RGB LED strips creating unmistakable Teal & Orange contrast. [FAR STRAIGHT-AHEAD / NORTH WALL]: floor-to-ceiling black-frame sliding glass door opening to the North balcony framed by concealed motorized charcoal blackout curtains.",r14:"WIDE INTERIOR PERSPECTIVE FROM NORTH-EAST BALCONY CORNER LOOKING SOUTH-WEST ACROSS THE 60m² EXPANDED GUEST SUITE (16:9, 24mm tilt-shift lens, bright Mediterranean daylight + warm bedside accents, 8K boutique 5-star hotel photography): Monochromatic pure white, charcoal gray and black architecture on light-medium gray wide-plank laminate wood flooring with recessed warm ceiling LED cove and black downlights. [RIGHT / WEST WALL]: plush double bed upholstered in charcoal with vertically stitched headboard, crisp white hotel linens, folded dark-gray throw and 4 propped pillows, flanked by floating matte-black nightstands with warm lamps over a large pale woven rug and framed monochromatic wall art. [LEFT / EAST WALL]: wall-mounted 8K OLED TV continuing seamlessly into an expansive 3.8m flush handleless matte-white built-in wardrobe along the South-East wall. [FAR STRAIGHT-AHEAD / SOUTH WALL]: wide framed panoramic window equipped with motorized matte-black venetian blinds and pleated blackout curtains illuminating a full-size modern study/gaming desk with dual-monitor setup, desk lamp and ergonomic chair facing the street. Right foreground/behind opens to the North balcony via black hidden-frame glass sliders.",r15:"WIDE INTERIOR PERSPECTIVE FROM SOUTH-EAST TERRACE CORNER LOOKING NORTH-WEST ACROSS THE 55m² MASTER SUITE BEDROOM (16:9, 24mm tilt-shift lens, warm golden sunset + 2700K indirect cove & headboard backlight, 8K Architectural Digest cover quality): Continuous light-medium gray wide-plank XL matte laminate wood flooring, recessed ceiling LED cove with black downlights. [LEFT / SOUTH SOLID WALL — CLEANLY FLANKED BY UNOBSTRUCTED DOORS]: low-profile Italian Super-King (200x200cm) platform bed upholstered in charcoal-graphite fabric with crisp white hotel duvet, folded dark throw, plush bench at foot of bed and 4 puffy propped pillows set against a dramatic 4m fluted vertical-ribbed dark-gray architectural headboard panel glowing with warm 2700K perimeter backlight; floating matte-black nightstands beneath slender frosted-glass globe pendant lamps hanging on thin black ceiling cords, over a huge pale textured rug. [FAR RIGHT / NORTH WALL — 100% SOLID, STRICTLY ZERO WINDOWS!]: pure matte white wall articulated by two protruding matte anthracite black slate columns framing a perfectly centered 85-inch ultra-thin OLED TV above a sleek floating Nero Marquina console with soundbar, white ceramic vase and architecture books. [FOREGROUND RIGHT / EAST WALL]: uninterrupted floor-to-ceiling black hidden-frame sliding glass doors with flowing pleated sheer & charcoal blackout curtains opening onto the Mega Terrace, accented by a sculptural light-gray designer reading armchair, footstool and potted olive tree.",r16:"STRAIGHT INTERIOR PERSPECTIVE FROM SOUTH CENTER LOOKING NORTH ACROSS THE 32m² MASTER SPA BATHROOM EN SUITE (16:9, 24mm tilt-shift lens, soft coastal sunlight + 5-star hotel spa lighting, 8K editorial photography): Continuous waterproof light-medium gray wide-plank wood-effect porcelain flooring, recessed ceiling LED cove with black downlights, wet zone clad floor-to-ceiling in dramatic white Calacatta marble with bold dark-gray/black veins. [FOREGROUND LEFT / WEST WALL]: sculptural smooth oval matte-white Solid Surface freestanding bathtub styled with a walnut bath caddy (book, glowing candle, glass) served by a curved floor-standing matte-black gooseneck tub filler directly beside a tall West spa window shielded by motorized matte-black exterior privacy louvers. [FAR LEFT / NORTH-WEST CORNER]: spacious walk-in rainfall shower with flush Calacatta marble tray, frameless clear glass screen, ceiling square matte-black rainfall showerhead, wall mixer + handheld wand, Calacatta stone shower bench, backlit Nero Marquina shampoo niche with amber bottles, and a sleek high horizontal clerestory privacy window above head height on the North wall. [RIGHT / EAST WALL]: 2.75m floating matte-black double vanity topped with Calacatta marble, two sculpted matte-white oval vessel basins, concealed wall-mounted matte-black spouts, amber soap pumps and a giant backlit anti-fog LED mirror; far right displays a sculpted rimless wall-hung toilet with black flush plate beside a heated black ladder towel rail.",r17:"STRICT ONE-POINT SYMMETRICAL PERSPECTIVE FROM EAST ENTRY LOOKING DUE WEST DOWN THE 43m² U-SHAPED WALK-IN DRESSING ROOM (16:9, 24mm tilt-shift lens, warm 2700K boutique lighting + subtle upper South daylight, 8K fashion atelier photography): Continuous wide-plank light-medium gray matte laminate wood flooring, recessed white ceiling LED cove with black downlights. [BOTH RIGHT (North) AND LEFT (South) WALLS]: symmetrical floor-to-ceiling dark matte cabinetry fitted with smoked black-tinted glass doors in slim black aluminum frames (on the left South wall, tall 2.75m wardrobes flank a continuous built-in chest/hanging wardrobe beneath a balanced upper horizontal frosted privacy window 3.0x0.85m near the ceiling so zero storage is wasted); warm 2700K integrated LED strips illuminate every brass hanging rail and shelf displaying tailored white dress shirts, charcoal blazers, navy coats, beige sweaters and illuminated angled sneaker shelves. [DEAD CENTER FOREGROUND]: sculptural Calacatta white-marble island topped with a clear glass display vitrine revealing black velvet watch trays lined with gold and steel luxury watches, paired with a round charcoal velvet ottoman. [FAR STRAIGHT-AHEAD / WEST END WALL]: dramatic full-height floor-to-ceiling outfit mirror framed by dark illuminated columns and flanked by two narrow frosted vertical architectural light slits.",r18:"WIDE ARCHITECTURAL SUNSET PERSPECTIVE FROM SOUTH-EAST CORNER LOOKING NORTH-WEST ACROSS THE 85m² CONTINUOUS FLOOR +2 EAST MEGA TERRACE (16:9, 24mm tilt-shift lens, STRICTLY ZERO GLASS DIVIDER IN THE MIDDLE! Golden Mediterranean sunset in Sitges, 8K Sotheby's cover quality): Seamless pale-gray large-format outdoor porcelain deck enclosed along the perimeter by frameless smoked-gray laminated glass balustrades overlooking the obsidian black red-lit swimming pool far below and the Mediterranean coastal horizon. [FOREGROUND RIGHT — OPEN-AIR SOLARIUM HALF]: 3 curved ergonomic black-framed sun loungers with reclined light-gray cushions, minimalist black side tables, matte-black architectural stone planters holding sculptural Mediterranean olive trees, transitioning beneath a crisp white architectural louver pergola overhang. [FAR LEFT — COVERED LOUNGE HALF]: under a projecting crisp white cantilevered roof finished underneath with individual 3D dark walnut composite ceiling slats, warm 2700K recessed spotlights and thick matte anthracite black slate pillars sits a plush light-gray modular L-shaped outdoor lounge sofa with charcoal pillows over a textured dark outdoor rug facing a sleek Nero Marquina marble Fire-Pit table with clear glass wind-guard and glowing dancing flames, flanked by glowing black floor lanterns and opening directly into the Master Suite through floor-to-ceiling black sliding glass doors."};window.VILLA_IMG2IMG_PROMPTS=Object.fromEntries(Object.entries(window.VILLA_RENDER_PROMPTS).map(([i,e])=>[i,"EXACT 1:1 GEOMETRY-LOCKED PHOTOREALISTIC ARCHITECTURAL RE-RENDER OF THE ATTACHED 3D MODEL REFERENCE IMAGE. MANDATORY RULE: Preserve 100% of the exact camera angle, straight orthogonal perspective, exact number of floors, wall positions, window/door openings, proportions, and furniture placement from the attached 3D reference image — DO NOT rotate the building, DO NOT change floor count, DO NOT relocate doors/stairs/windows or alter the room layout. Transform ONLY the raw 3D geometry into ultra-photorealistic 8K ArchDaily / Architectural Digest real-world photography with physically accurate global illumination, realistic natural textures, crisp glass/marble/metal reflections, soft shadows, plush fabrics and real Mediterranean atmosphere. Material & styling details: "+e]));const xi=window.VILLA_REAL_DATA,bn=["f-1","f0","f1","f2"],Wt={x:23.4,edge:26.75,end:29.05,z:11.2,south:15.8},Mt={start:21.1,turn:24.5,finish:26.28,treads:10,west:14.94,east:18.8,left:16.31,right:17.47},hr=[-3,.35,3.85,7.1],Aa=i=>hr[bn.indexOf(i)]??0,xr=xi.cameras,It=xi.rooms,et=xi.renders,ot=i=>It.find(e=>e.id===i),Ct=i=>xr.find(e=>e.id===i),ca=(i,e,t)=>It.find(n=>n.floor===t&&[n,n.extraRect].some(a=>a&&i>=a.x&&i<a.x+a.w&&e>=a.z&&e<a.z+a.d)),zl=[],On=[],Qn=i=>i.id==="ext_pool"?11*4.8+3.2*2.6:i.w*i.d+(i.extraRect?i.extraRect.w*i.extraRect.d:0),wu=["Fachada sur","Piscina volcánica","Porche y barbacoa","Vestíbulo y escalera","Cocina y comedor","Salón de cine","Garaje","Baño de día","Club privado","Gimnasio","Estudio audiovisual","Estudio de música","Gaming · Teal & Orange","Suite de invitados","Suite principal","Baño spa","Vestidor","Terraza panorámica","Fachada nocturna","Piscina azul","Vista aérea","Aseo del club","Baño de los estudios","Baño de invitados"],Sd=["Dos ejes de ventanas ordenan la fachada sur. La torre de vidrio oscuro protege la escalera de las vistas desde la calle.","La piscina de 11 × 4,8 m tiene cuatro peldaños sumergidos. Una línea roja recorre la piedra volcánica y el borde del jacuzzi elevado.","Bajo el voladizo norte, un techo de listones de nogal une la cocina exterior, la mesa del porche y el estar junto al agua.","A la derecha del acceso, los peldaños de cuarzo blanco suben junto a un muro de pizarra que recorre las cuatro plantas.","Desde la isla de Nero Marquina se ve todo el eje de la planta baja, desde el comedor hasta la pantalla del salón.","La chimenea lineal y la pantalla OLED de 98 pulgadas comparten la pared este. El sofá en L se abre hacia el porche.","Dos plazas a nivel de calle con recarga eléctrica y suelo continuo de resina gris. Hay accesos interiores al vestíbulo y al trastero.","La zona de ducha se distingue por el mármol Calacatta. La ventana alta deja entrar luz y mantiene la privacidad de la estancia.","La cabina de DJ se sitúa frente a las mesas de juego. La barra, el botellero y los pinballs completan el club del sótano.","El patio inglés acristalado lleva luz natural hasta la zona de pesas. El suelo es de caucho negro y el espejo recorre la pared norte.","El ciclorama verde curvo y los focos comparten el estudio con el puesto de edición. Los acabados antracita limitan los reflejos.","Una cabina acristalada separa la batería de la mesa de producción. La zona de escucha y los discos ocupan el otro brazo de la sala.","Tres pantallas curvas, una pared de estanterías turquesa y luz naranja. La corredera comunica el estudio con el balcón norte.","El dormitorio de invitados se abre al balcón. El escritorio aprovecha la luz del sur y el baño privado lo separa del estudio de juegos.","El cabecero iluminado enmarca la cama de dos metros. La pared norte queda libre de ventanas y el dormitorio se abre al este.","La bañera exenta queda junto a las lamas de la fachada oeste. Al norte, una ventana alta ilumina la ducha de lluvia.","Los armarios de vidrio ahumado rodean la isla de Calacatta, con una vitrina para relojes bajo su tapa de cristal.","Del estar cubierto a las tumbonas hay un paso continuo. La chimenea central queda al abrigo del techo de nogal."],K1=[["ext_front","ext_front","Exterior","Los dos ejes de ventanas, el vidrio opaco y los voladizos iluminados desde la calle."],["ext_pool","ext_pool","Exterior","Cuatro escalones de piedra volcánica. La iluminación sumergida dibuja el perímetro azul eléctrico."],["drone","ext_front","Exterior","Parcela completa con acceso sur, piscina al norte, última planta retranqueada y dos filas de paneles solares."],["bm_wc","bm_wc","Sótano -1","Aseo sin ducha con lavabo suspendido, espejo retroiluminado y sanitario de pared."],["p1_sbath","p1_sbath","Planta +1","Ducha a ras de suelo en Calacatta, ventana esmerilada y lavabo negro."],["p1_gbath","p1_gbath","Planta +1","Baño privado con ducha de lluvia, mampara transparente y tocador iluminado."]];for(const[i,e,t,n,a="all"]of[["sport","Jardín sur",[18,1.64,28],[25.3,1.08,30.5]],["drone","Vista aérea",[31,41,-17],[15,1.8,16]],["ext_east","Fachada este",[41,6.8,20],[19,4.2,19]],["bm_wc","Aseo del club",[19.45,-1.47,22.58],[21.5,-1.85,20.72],"f-1"],["bm_tech","Depuradora",[14.6,-2.74,7.05],[13.2,-3.3,4.1],"f-1"],["p0_laundry","Lavandería",[6.15,1.94,13.3],[3.3,1.5,15],"f0"],["p0_storage","Almacenaje",[5.85,2,19.1],[3.6,1.53,16.9],"f0"],["ext_dry","Tendedero",[1.42,1.62,18.3],[1.5,1.4,13]],["p1_balcony","Balcón norte",[8.9,5.48,10.45],[22,5,9.3]],["bm_dist","Distribuidor del club",[17.6,-1.3,18.5],[13.1,-1.55,18.3],"f-1"],["bm_corr","Paso técnico",[14.6,-1.76,9.78],[14.55,-3.63,7.32],"f-1"],["bm_patio","Patio inglés",[24.1,-1.48,11.9],[24.3,-1.65,14.4],"f-1"],["p1_dist","Distribuidor de estudios",[10.2,5.46,18.55],[17.2,5.2,18.6],"f1"],["p2_foyer","Vestíbulo privado",[12.15,8.8,20.1],[13.1,8.46,24.6],"f2"],...bn.map((r,s)=>[["bm_stairs","p0_landing","p1_stairs","p2_stairs"][s],"Escalera "+(s-1),[16.85,hr[s]+1.6,20.27],[17,hr[s]+(s===3?0:2),25.7],r])])xr.push({id:i,label:e,pos:t,target:n,floor:a,group:"Más espacios"});for(const[i,[e,t,n,a]]of K1.entries()){const r="r"+(i+19),s=wu[18+i];et.push({id:r,title:s,camId:e,roomId:t,category:n,desc:a,file:"./renders/"+r+".png",floor:ot(t).floor,materials:[]}),window.VILLA_RENDER_PROMPTS[r]="Villa Sitges Voladizo, fotografía inmobiliaria 16:9. "+s+". "+a+" Materiales acromáticos y luz mediterránea. Sin personas ni texto.",window.VILLA_IMG2IMG_PROMPTS[r]="Usar la captura como referencia de arquitectura, perspectiva y proporciones. Conservar cada hueco y el mobiliario. "+window.VILLA_RENDER_PROMPTS[r]}Object.assign(Ct("ext_west"),{pos:[-4.15,5.64,19],target:[5.6,4.65,19],fov:86});Object.assign(Ct("ext_east"),{pos:[36.83,6.81,19.96],target:[20,4.4,18.5],fov:72});Object.assign(Ct("p0_garage"),{pos:[6.15,2.39,26.24],target:[6.15,1.11,22.18],fov:67});Object.assign(Ct("p0_kitchen"),{pos:[7.85,2.07,15.9],target:[15.25,1.63,16.02],fov:62});Object.assign(Ct("p1_sbath"),{pos:[14.22,5.47,23.58],target:[12.29,5.1,25.69]});Object.assign(Ct("p1_gbath"),{pos:[18.38,5.46,17.04],target:[16.78,5,13.75]});Object.assign(Ct("ext_front"),{pos:[12.4,4.36,51.25],target:[12.4,4.36,24],fov:33.8});Object.assign(Ct("ext_pool"),{pos:[14.5,11.2,-6.7],target:[14.5,2.4,11.4]});for(const[i,e]of et.entries())i===18&&(e.file="./renders/fachada-noche.png"),i===1&&(e.file="./renders/piscina-roja.png"),i===8&&(e.file="./renders/r09.png"),e.name=wu[i],e.ref="./refs/"+e.id+".jpg",Sd[i]&&(e.desc=Sd[i]),e.time=["day","blue","blue","sunset","day","blue","day","day","night","day","night","sunset","blue","day","sunset","day","sunset","sunset","night","blue","day","sunset","day","day"][i];for(const i of It)Ct(i.id)&&i.id!=="p0_living"&&(i.camId=i.id),i.renderId=et.find(e=>e.roomId===i.id)?.id||(i.id==="p0_stairs"?"r04":null),i.short=i.short.replace(/\s*\([\d.,]+ m²\)/,""),i.area=Qn(i),i.renderId&&!["p0_living","p0_foyer"].includes(i.id)&&(i.summary=et.find(e=>e.id===i.renderId).desc),i.name=i.name.replace(/\s*\(\+0,35 m\)/,"");const gl=[["ovens","Cocina · Hornos y vitrina","p0_living",[9.91,1.965,16.678],[7.38,1.82,17.094]],["dinner","Comedor · Mesa para ocho","p0_living",[16.23,1.98,18.589],[14.67,1.28,15.77]],["cold","Cocina · Frente de columnas","p0_living",[10.16,1.98,16.56],[8.49,1.74,19.22]],["round","Recibidor · Espejo y consola","p0_foyer",[12.57,1.96,24.28],[10.23,1.8,24.53]],["cards","Club · Zona de estar","bm_games",[11.58,-1.47,16.18],[8.79,-1.88,18.55]],["gymcourt","Patio · Desde el jardín","bm_patio",[27.16,-1.48,14.61],[24.47,-1.74,13.21]],["guestwc","Invitados · Pared sur del baño","p1_gbath",[17.64,5.43,14.22],[17.31,4.87,17.1]],["art","Escalera · Descansillo","p0_stairs",[15.54,3.54,25.39],[18.83,3.44,25.28]],["doorway","Club · Entrada","bm_dist",[16.84,-1.39,18.86],[12.68,-1.72,18.84]]].map(([i,e,t,n,a])=>({id:i,label:e,roomId:t,pos:n,target:a,fov:66,group:"Detalles"}));xr.push(...gl);const xa=[["musicSeat","Estudio musical · Sofá de cuero","p1_music",[7.36,5.23,15.77],[5.49,4.87,18.75],63],["read","Suite · Butaca de lectura","p2_master",[11.449,8.27,15.142],[13.545,7.901,13.946],60],["diningDetail","Comedor · Sillas tapizadas","p0_living",[12.68,1.569,18.909],[14.881,1.098,16.211],69],["cosy","Invitados · Rincón de lectura","p1_guest",[22.143,5.069,14.265],[23.854,4.428,12.245],57],["loungeMaterial","Salón · Tapicería y nogal","p0_living",[22.274,1.83,17.543],[19.17,.975,15.17],75],["fruit","Cocina · Café y frutero","p0_living",[8.73,2.035,17.92],[8.225,1.466,19.12],54],["guestDesk","Invitados · Escritorio","p1_guest",[24.32,5.37,17.04],[22.33,4.87,18.913],70],["bar","Club · Barra y botellero","bm_games",[5.38,-1.333,15.371],[3.885,-1.58,16.963],61],["balconySet","Balcón · Sillones de madera","p1_balcony",[20.75,5.08,8.765],[20.82,4.501,9.808],102],["porch","Porche · Estar de verano","ext_porch",[17.52,1.83,11.98],[19.9,.947,9.953],62],["gymMaterial","Gimnasio · Suelo de caucho","bm_gym",[20.382,-1.426,15.714],[16.19,-2.14,12.543],74],["studioTable","Estudio de vídeo · Mesa y cámara","p1_av",[7.198,5.016,24.031],[6.26,4.457,24.886],59],["console","Gaming · Consola y monitores","p1_gaming",[12.036,5.283,16.243],[10.789,4.887,15.132],68],["terrace","Terraza · Zona de sol","p2_terrace",[21.035,8.263,17.92],[23.19,7.54,14.881],68],["lights","Recibidor · Espejo","p0_foyer",[12.374,1.839,24.18],[10.41,1.676,24.562],61],["laundry","Lavandería · Cestería","p0_laundry",[4.89,2.02,13.872],[4.54,1.488,15.63],65],["workshop","Garaje · Banco de trabajo","p0_garage",[3.417,1.988,22.58],[2.786,1.51,23.34],77],["stone","Fachada · Pizarra y nogal","ext_front",[10.48,2.38,30.095],[12.879,2.49,26.553],72]].map(([i,e,t,n,a,r])=>({id:"piece-"+i,key:i,label:e,roomId:t,pos:n,target:a,fov:r,group:"Mobiliario"}));xr.push(...xa);ot("ext_front").camId="sport";ot("ext_front").renderId=null;ot("p0_living").renderId="r06";ot("ext_front").summary="Jardín delantero de césped artificial con una portería junto al muro este.";ot("p0_stairs").summary="Escalera abierta con dos tramos por planta y descansillos de cuarzo blanco.";ot("p0_stairs").camId="p0_landing";ot("p0_stairs").renderId=null;ot("p0_living").summary="De oeste a este, la cocina negra en L y la isla de Nero Marquina dan paso al comedor para ocho. Frente al sofá modular, la pantalla OLED de 98 pulgadas, el sonido 5.1 y la chimenea se integran en la pared de pizarra.";ot("p0_living").name="Salón, comedor y cocina";ot("p2_terrace").name="Terraza este y solárium";ot("p1_guest").summary="Dormitorio con escritorio y balcón norte. El baño privado lo separa de la sala de juegos.";ot("p2_dressing").summary="El vestidor en U deja libre la ventana sur. Las vitrinas de vidrio ahumado rodean la isla de Calacatta con la colección de relojes.";ot("p2_terrace").summary="Desde el dormitorio se sale a una terraza continua. La zona de estar, con techo de nogal y chimenea, comparte espacio con las tumbonas de la pérgola.";Object.assign(ot("bm_wc"),{z:17,d:6.2,summary:"Un solo aseo con acceso desde el distribuidor, tocador continuo, banco, almacenaje y sanitario en el extremo sur."});Object.assign(ot("bm_patio"),{x:Wt.x,z:Wt.z,w:+(Wt.end-Wt.x).toFixed(2),d:+(Wt.south-Wt.z).toFixed(2),summary:"Una corredera une el gimnasio con un porche de madera. Más allá del voladizo, el patio se abre al cielo sobre un jardín de grava y olivo."});for(const i of It)i.area=Qn(i);Object.assign(Ct("bm_wc"),{pos:[19.56,-1.47,19.02],target:[21.4,-1.79,22.58],fov:67});Object.assign(Ct("bm_patio"),{pos:[23.98,-1.48,11.86],target:[27.92,-1.53,13.89],fov:71});Object.assign(Ct("p1_gbath"),{pos:[18.38,5.48,16.63],target:[16.9,5.12,13.69],fov:70});Object.assign(Ct("bm_games"),{pos:[12.65,-1.42,18.55],target:[6.5,-1.72,15.2],fov:75});ot("p1_gbath").summary="Ducha de lluvia al norte y tocador en el oeste. El inodoro se centra en el paño sur, a la izquierda según se entra.";ot("bm_dist").summary="Desde el pie de la escalera se entra directamente al club, al gimnasio y al aseo.";ot("bm_tech").summary="Depuradora y aerotermia a −4,35 m bajo el vaso de la piscina. Se accede desde el gimnasio por una escalera de servicio.";xi.meta.roomAreas=Object.fromEntries(bn.map(i=>[i,+It.filter(e=>e.floor===i&&!e.isExt).reduce((e,t)=>e+Qn(t),0).toFixed(2)]));xi.meta.terraceArea=+["p1_balcony","p2_terrace"].reduce((i,e)=>i+Qn(ot(e)),0).toFixed(2);const J1={ext_front:[18,28],ext_pool:[9.22,5.25],ext_porch:[13,11.5],ext_dry:[1.65,13.6],bm_tech:[14.5,6.4],bm_corr:[14.55,8.6],bm_wc:[20.36,19.42],bm_patio:[26.05,13.62],p0_living:[17.35,16.3],p1_dist:[16,18.5],p1_music:[6.5,15.2],p1_gbath:[17.55,15.37],p1_balcony:[16,10],p2_dressing:[9.55,22.2],p2_terrace:[21.4,15.7],p2_master:[13,15.8],p0_garage:[6.1,23.2],p0_foyer:[12.3,24.8],bm_gym:[17.5,15.9],bm_games:[12.58,18.16]};for(const i of It)i.start=J1[i.id]||(/stairs/.test(i.id)?[16.92,20.48]:[i.x+i.w/2,i.z+i.d/2]);for(const i of["r01","r19"]){const e="Villa Sitges Voladizo. Fotografía arquitectónica frontal sur, cámara nivelada, 16:9. "+(i==="r01"?"Pleno día.":"Noche azul con iluminación cálida rasante.")+" Pizarra antracita, vuelos blancos, acceso de nogal. Cuatro ventanas al oeste de la torre de escalera de vidrio opaco. Eje A sobre centro del garaje: ventana inferior de 3 × 1,15 m y superior de 3 × 0,85 m. Eje B sobre centro de la puerta: inferior esmerilada de 2,50 × 1,15 m y superior de 2,50 × 1,75 m. Nada de huecos entre ejes. A la derecha de la torre, volumen de invitados y terraza con pérgola. Sin textos ni personas.";window.VILLA_RENDER_PROMPTS[i]=e,window.VILLA_IMG2IMG_PROMPTS[i]="Partir de la fachada diurna de Gemini y cambiar únicamente la luz. Bloquear cámara, perspectiva, píxeles de los bordes de todos los huecos, alturas, valla, puertas y vegetación. "+e}for(const i of["r02","r20"])window.VILLA_IMG2IMG_PROMPTS[i]="Partir de la misma vista de la piscina en hora azul. Conservar geometría, cámara, fondo, mobiliario y vegetación. Cambiar solo el color de los LED del vaso y del jacuzzi y su reflejo a "+(i==="r02"?"rojo.":"azul eléctrico.");const Bl=[6.15,12.4],oa=(i,e,t,n,a,r,s)=>{const o=Bl[e];return{floor:i,column:e,center:o,w:t,h:a,name:r,a:+(o-t/2).toFixed(3),b:+(o+t/2).toFixed(3),y0:n,y1:+(n+a).toFixed(3),glass:s}},xs=[oa("f0",0,6.1,.35,3.02,"Garaje"),oa("f0",1,1.7,.35,2.68,"Entrada"),oa("f1",0,3,5.2,1.15,"Audiovisual","opaque"),oa("f1",1,2.5,5.2,1.15,"Baño de estudios","frosted"),oa("f2",0,3,8.9,.85,"Vestidor","frosted"),oa("f2",1,2.5,8,1.75,"Vestíbulo","clear")],Z1={a:15.7,b:18.2,y0:.35,y1:10.1};function fb(i,e){const{M:t,models:n}=i,a=i.groups[e],r=e==="f1",s=r?3.85:7.1,o=r?6.75:10.1,l=r?26.6:25,c=r?2.4:3.6,h=xs.filter(x=>x.floor===e);i.wallX(a,c,14.8,s,o,l,.28,t.stuccoWhite,h);const d=l+.19,u=(x,g,p,E)=>i.box(a,x,p,l+.14,g,E,d,t.slateBlack);let f=c;for(const x of h)u(f,x.a,s,o),u(x.a,x.b,s,x.y0),u(x.a,x.b,x.y1,o),f=x.b,i.addWindowFrameX(a,x.a,x.b,x.y0,x.y1,l+.13,.103,t.blackMetal),i.box(a,x.a-.05,x.y0-.025,l+.21,x.b+.05,x.y0,l+.31,t.chrome),n.addMotorizedBlinds(a,x.center,x.y0,l+.221,x.w,x.h,"X");u(f,14.8,s,o);const m=r?27.69:25.85;i.box(a,9.82,s,l+.168,10.33,o,l+.395,t.slateBlack),i.box(a,c-.58,o-.08,l-.22,r?10.32:14.81,o+.35,m,t.stuccoWhite),i.box(a,c-.55,o-.097,m-.14,r?10.29:14.77,o-.072,m-.086,t.ledWarm),r||n.addPleatedCurtains(a,12.4,s,24.75,2.5,2.88,"X")}const en=i=>Number(i).toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2});function xl(i=!0){const e=u=>36+34*u,t=u=>467-34*u;let n='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1010 550" role="img" aria-label="Alzado sur sin valla, cotas en metros"><rect width="1010" height="550" fill="#faf8f3"/>';const a=(u,f,m,x,g,p="#424640")=>n+='<rect x="'+e(u)+'" y="'+t(f+x)+'" width="'+(m-u)*34+'" height="'+34*x+'" fill="'+g+'" stroke="'+p+'" stroke-width=".95"/>',r=(u,f,m,x,g="#424640",p="")=>n+='<line x1="'+e(u)+'" y1="'+t(f)+'" x2="'+e(m)+'" y2="'+t(x)+'" stroke="'+g+'" stroke-width="1.25" stroke-dasharray="'+p+'"/>',s=(u,f,m,x="#333937",g=13)=>n+='<text x="'+e(u)+'" y="'+t(f)+'" text-anchor="middle" fill="'+x+'" font-family="Helvetica, sans-serif" font-size="'+g+'">'+m+"</text>",o="#fffefa",l="#3c4143",c="#acbfca",h="#202527";a(2.4,.35,10,3.2,l),a(10,.35,14.8,3.2,"#9b795a");for(let u=10.14;u<14.8;u+=.12)r(u,.35,u,3.55,"#735541");a(2.4,3.85,14.8,2.9,l),a(3.6,7.1,14.8,3,l),a(19,.35,23.2,3.2,l),a(20.1,2.2,22.5,.8,"#e1e6e5"),a(19,3.85,26.2,2.9,l),a(20.4,4.9,24.2,1.45,c),a(19.36,7.3,26.25,.99,"#c7d4da"),r(22.3,4.9,22.3,6.35),r(21.3,2.2,21.3,3);for(const[u,f,m,x]of[[1.63,3.4,10.43,.96],[10.43,3.34,14.95,.4],[2.04,6.53,10.45,.96],[10.45,6.75,14.8,.35],[3.12,9.97,14.82,.67],[19.15,3.45,26.7,.77],[19.17,6.62,26.7,.474],[19,10.1,22.6,.38],[22.35,7.1,22.6,3]])a(u,f,m,x,o);a(14.58,.22,19.33,10.76,o),a(15.13,.35,18.78,9.75,l);const d=Z1;a(d.a,d.y0,d.b,d.y1-d.y0,"#1c2a35");for(let u of[2.05,3.65,5.3,6.95,8.51])r(d.a,u,d.b,u,"#10151a");for(const[u,f]of xs.entries()){if(a(f.a,f.y0,f.b,f.h,["#333839",h,h,"#dcdedc","#8fa1af",c][u],h),u>=2&&r(f.center,f.y0,f.center,f.y1,"#34393b"),u===0)for(let m=1;m<5;m++)r(f.a,.35+.49*m,f.b,.35+.49*m,"#858d90");u===1&&r(f.b-.2,.88,f.b-.2,2.56,"#b4aba2")}if(r(.5,0,26.9,0),r(2,.35,26.2,.35),i){for(const[u,f]of Bl.entries())r(f,-.48,f,11.38,"#c78c42","8 4"),s(f,11.72,(u?"B":"A")+"   /   "+en(f)+" m","#85572e",16);for(const u of[.35,3.85,7.1,10.45])r(.9,u,2.12,u,"#9b795a"),s(.69,u+.19,"+"+en(u),"#885a31");for(const u of xs)s(u.center,u.y0+(u.floor==="f0"?1.26:-.43),en(u.w)+" × "+en(u.h),"#fff7dd",12);s(16.95,11.72,"Vidrio opaco   /   2,50 m","#85572e",15)}return s(13.45,-1.47,"FACHADA SUR   /   VISTA SIN CERRAMIENTO DE PARCELA    ·    METROS    ·    ESQUEMA DE INTENCIÓN","#645c51",13),n+"</svg>"}const Au="http://www.w3.org/2000/svg";function Lt(i,e={},t=null){const n=document.createElementNS(Au,i);for(const[a,r]of Object.entries(e))n.setAttribute(a,String(r));return t&&t.appendChild(n),n}function Ru(i,e,t,n,a={}){const r=Lt("text",{x:e,y:t,fill:a.fill||"#e2e8f0","font-size":a.size||11,"font-weight":a.weight||"600","font-family":"Inter, system-ui, sans-serif","text-anchor":a.anchor||"middle","dominant-baseline":"middle","pointer-events":"none"},i);return r.textContent=n,r}function Q1(i,e,t,n,a){const r=v=>n+v*t,s=v=>a+v*t,o=(v,b,A,P,T,S="#94a3b8",L=2)=>Lt("rect",{x:r(v),y:s(b),width:A*t,height:P*t,fill:T,stroke:S,"stroke-width":1,rx:L},i),l=(v,b,A,P,T="#94a3b8")=>Lt("circle",{cx:r(v),cy:s(b),r:A*t,fill:P,stroke:T,"stroke-width":1},i),c=(v,b,A,P,T="#cbd5e1",S=1.2,L="")=>{const F={x1:r(v),y1:s(b),x2:r(A),y2:s(P),stroke:T,"stroke-width":S};return L&&(F["stroke-dasharray"]=L),Lt("line",F,i)};(()=>{c(18.95,19.9,18.95,26.3,"#0f172a",4),c(18.88,20.1,18.88,26.1,"#fbbf24",1.5);for(let v=0;v<Mt.treads;v++){const b=Mt.start+v*(Mt.turn-Mt.start)/Mt.treads;c(14.9,b,16.3,b,"#a29987",1),c(17.5,b,18.85,b,"#a29987",1)}o(Mt.left,Mt.start,Mt.right-Mt.left,Mt.turn-Mt.start,"rgba(15,23,42,0.55)","#64748b",1),c(18.2,21.6,17.95,21.96,"#6c7370",1.1),c(18.2,21.6,18.45,21.96,"#6c7370",1.1),c(15.6,21.6,15.6,25.4,"#38bdf8",1.2),c(15.6,25.4,18.2,25.4,"#38bdf8",1.2),c(18.2,25.4,18.2,21.6,"#38bdf8",1.2)})();const d="#fffdf8",u="#726c61",f="#e9e1d6",m="#b1c6c7",x=(v,b)=>{o(v-.256,b-.245,.512,.49,f,u,4),o(v-.2,b-.18,.4,.36,d,u,3)},g=(v,b,A=0)=>{o(v-(A?.3:.54),b-(A?.54:.3),A?.6:1.08,A?1.08:.6,d),l(v,b,.205,d),l(v,b,.032,u)},p=(v,b,A=0)=>{o(v-(A?.316:.213),b-(A?.213:.316),A?.632:.426,A?.426:.632,d,u,5),l(v,b,.138,f,u)},E=(v,b,A,P)=>{o(v,b,A,P,m,u,1),c(v,b,v+A,b+P,d,.85),c(v,b+P,v+A,b,d,.85),l(v+A/2,b+P/2,.117,d,u)},_=(v,b,A,P,T=!0)=>{o(v,b,A,P,u,u,4);for(let S=0;S<3;S++)o(v+.075+(T?S*A/3:0),b+.075+(T?0:S*P/3),(T?A/3:A)-.15,(T?P:P/3)-.15,f,u,3)},y=(v,b,A)=>{l(v,b,A,"#90a480",u),l(v,b,A*.3,"#c7d4be",u);for(let P=0;P<9;P++)c(v,b,v+Math.sin(P*.6981)*A,b+Math.cos(P*.6981)*A,"#e0e6d4",.9)};if(e==="f0"){o(8.5,2.6,11,4.8,"#0b2538","#38bdf8",3);for(let v=0;v<4;v++)c(9.75+v*.9,2.7,9.75+v*.9,7.3,"#1e5b80",1);o(20.5,3.8,3.2,2.6,"#0d314a","#38bdf8",3),[3.3,4.9,6.5].forEach(v=>o(3.2,v,2.1,.85,"#475569","#94a3b8",2)),l(6.4,5,1.2,"rgba(148,163,184,0.18)","#94a3b8"),o(8,10.7,3.4,.9,"#1e293b","#94a3b8",1),o(13.2,9.5,3,1.4,"#64748b","#cbd5e1",2),o(18.2,9.3,3.6,2.2,"#475569","#cbd5e1",2),c(7,8.2,23,8.2,"#fbbf24",1.5,"4,3"),c(7,7.8,23,7.8,"#94a3b8",1),o(24.8,29,1.4,3,"rgba(248,250,252,0.15)","#f8fafc",1),o(2.5,26.8,7.2,6.8,"rgba(148,163,184,0.12)","#475569",1),o(11.3,26.8,2.4,6.8,"rgba(226,232,240,0.14)","#64748b",1),o(3.3,21,2.2,4.6,"#7f1d1d","#ef4444",5),o(6.8,21,2.2,4.6,"#475569","#f8fafc",5),o(6.8,13.8,.9,5.7,"#111827","#cbd5e1",1),o(6.8,18.6,1.99,1.06,"#111827","#cbd5e1",1),o(8.79,18.65,1.176,1.01,"#334155","#e2e8f0",1),o(10.5,14.3,1.3,3.4,"#0f172a","#e2e8f0",2),o(13.8,14.1,2.2,3.8,"#334155","#cbd5e1",2),_(18.1,14.04,1.66,4.14,!1),o(19.76,14.04,1.61,1.19,f);for(const v of[14.5,15.5,16.5,17.5])for(const b of[13.43,16.32])x(b,v);for(const v of[14.9,16,17.1])l(12.14,v,.244,f);for(const v of[13.55,14.3,15.05,15.8])for(const b of[9.18,11.23])x(v,b);for(const v of[3.3,6.8]){o(v+.17,21.82,1.86,2.52,"#434849",u,6),o(v+.32,22.26,1.56,1.35,m,u,4);for(const b of[21.81,24.3])for(const A of[-.04,2.09])o(v+A,b,.15,.61,u);c(v+.22,24.94,v+1.98,24.94,d,1.4)}for(const v of[3.3,4.9,6.5])o(3.28,v+.08,.51,.69,f);for(const[v,b,A]of[[1.5,1.6,.89],[28,2.2,.92],[10.35,27.8,.72],[14.45,27.8,.72]])y(v,b,A);for(const v of[10.95,13.85])for(let b=27.6;b<33.2;b+=1.8)l(v,b,.125,u);o(20.74,4.04,2.72,2.12,"#27536a",d);for(let v=0;v<15;v++)l(21+.48*(v%5),4.4+.66*Math.floor(v/5),.05,"#b1c6c7");p(19.48,22.8,!0),g(21.95,20.23),l(21.2,16.5,.58,u),l(21.75,15.75,.42,m);for(const v of[14.5,15.5,16.5,17.5])for(const b of[14.22,15.54])l(b,v,.183,d);for(const v of[10.81,11.38])for(const b of[15.76,16.24])l(v,b,.178,u);for(let v=0;v<12;v++)c(11.45,27.94+v*.48,13.37,27.94+v*.48,d);_(18.24,9.43,3.54,.9),_(20.8,10.33,.98,1.14,!1),l(19.51,10.98,.43,d),y(22.33,9.36,.41),c(24.45,12.6,24.45,19.4,"#0f172a",4),o(24.1,14.4,.35,3.2,"#1d4ed8","#38bdf8",1),c(7.2,12.2,24,12.2,"#38bdf8",3.5),c(2.4,14.6,2.4,15.7,"#38bdf8",2.6),c(2.4,16.8,2.4,19,"#7dd3fc",2.2),c(2.4,20.8,2.4,25.4,"#7dd3fc",2.5),c(3.1,26.6,9.2,26.6,"#f59e0b",3.2),c(2.5,33.9,9.7,33.9,"#f59e0b",3.4),c(19.8,24.4,22.4,24.4,"#7dd3fc",2.2),o(3.2,14.8,1.8,.8,"#cbd5e1","#64748b",1),o(2.6,16.4,.7,2.8,"#64748b","#94a3b8",1),o(5.7,16.4,.7,2.8,"#64748b","#94a3b8",1),E(21.4,22.05,1.65,2.13);for(const v of[3.64,4.52])l(v,15.2,.296,m);for(let v=16.78;v<19.22;v+=.42)for(const b of[2.6,5.7])c(b,v,b+.69,v,u,.86)}if(e==="f-1"){o(5.4,11.4,2.8,1.6,"#14532d","#4ade80",2),o(9,11.4,2.8,1.6,"#1e3a8a","#60a5fa",2),o(6.2,14.4,1.8,1.1,"#166534","#86efac",2),o(9.4,14.3,.8,1.4,"#831843","#f472b6",1),o(10.5,14.3,.8,1.4,"#4c1d95","#a78bfa",1),o(2.8,12,1.4,2.8,"#3b0764","#c084fc",2),o(2.8,16.2,3.2,2.8,"#1e293b","#cbd5e1",2),o(6.99,16.91,4.76,2.52,"#e9e1d6"),_(7.03,18.43,4.53,1.11),o(7.04,17.32,.93,1.35,f,u,3),l(9.21,17.56,.55,u),l(10.21,17.45,.32,u),o(5.5,11.5,2.6,1.4,"#789588");for(const v of[5.53,6.8,8.07])for(const b of[11.53,12.87])l(v,b,.09,u);o(11.79,14.59,.82,.82,d),x(12.2,14.04),x(12.2,16);for(let v=0;v<3;v++)c(11.99+v*.205,14.59,11.99+v*.205,15.41,u,.5),c(11.79,14.8+v*.205,12.61,14.8+v*.205,u,.5);for(const v of[12.7,13.6])l(3.47,v,.29,u);for(const v of[16.58,17.38,18.18])l(6.39,v,.246,f);c(10.4,11.4,10.4,13.04,d,2),c(9,12.2,11.8,12.2,d,.75);for(let v=0;v<6;v++)c(6.42+.27*v,14.24,6.42+.27*v,15.66,u,1.2);for(let v=0;v<8;v++)c(13.7,7.36+.35*v,15.5,7.36+.35*v,u,1.3);p(21.04,22.58),o(22.12,18.09,.54,2.38,u),g(22.36,19.28,!0),o(19.2,20.57,.54,1.44,f),o(19.21,22.08,.56,.93,u),y(22.08,22.32,.36),o(27.5,11.67,1.18,3.66,"#c7d4be"),y(28.02,13.47,.56),o(23.97,14.89,2.26,.68,f),c(Wt.edge,Wt.z,Wt.edge,Wt.south,u,1),o(20.6,11,1.6,.9,"#334155","#94a3b8",1),o(20.6,13,1.3,.8,"#334155","#94a3b8",1),o(16.8,11.4,1.8,1.6,"#1e293b","#94a3b8",1),o(15.6,10.2,2.8,.6,"#475569","#cbd5e1",1),o(13.6,12.6,1.4,2.2,"#1e293b","#94a3b8",1),c(23.4,11.2,23.4,15.8,"#38bdf8",3),o(8.5,2.6,11,4.8,"none","#38bdf8",2),i.lastChild.setAttribute("stroke-dasharray","5,4"),Ru(i,r(14),s(2.1),"Proyección del vaso de la piscina",{size:11,fill:"#3c7384"}),[11.4,14,16.6].forEach(v=>{l(v,5.2,.48,u),l(v,5.2,.21,d),c(v,4.81,v,3.5,u,1)});for(let v=0;v<5;v++)o(10.175+v*1.52,3.37,.85,.42,u)}if(e==="f1"){c(6.5,8.6,26.2,8.6,"#38bdf8",2.5),c(2.55,20.1,2.55,26.3,"#4ade80",5),l(5,23.2,.45,"#1e293b","#f59e0b"),l(4.2,21.4,.35,"#fef08a","#f59e0b"),l(4.2,25,.35,"#fef08a","#f59e0b"),o(9,21.6,1.3,3,"#334155","#cbd5e1",2),o(5,25.35,2.6,.95,f),o(2.6,11.6,3.2,2.8,"rgba(56,189,248,0.12)","#38bdf8",2);for(const[v,b,A]of[[4.2,12.85,.32],[4.49,12.64,.21],[4.4,13.35,.24],[3.86,13,.18],[3.54,12.8,.22],[4.68,13.12,.22]])l(v,b,A,f);l(12.6,10,.39,u),x(11.8,10),x(13.4,10),y(7.2,9.4,.51),y(25.4,9.4,.51),o(4.8,17,1.5,.7,u),o(9.14,15.8,.57,1.16,u),o(5.6,24.55,1.4,.55,u),o(6.8,11.8,2.4,1,"#334155","#cbd5e1",2),o(3.6,18.2,3.2,1.2,"#475569","#cbd5e1",2),o(10.3,12.4,1.2,3.6,"#0f172a","#38bdf8",2),o(14.9,12.2,.7,4,"#0d9488","#fb923c",1),o(19.6,12.6,2.4,2.4,"#475569","#e2e8f0",2),o(25.7,12.8,.3,2,"#1d4ed8","#38bdf8",1),o(25.2,15.6,.8,3.8,"#64748b","#e2e8f0",1),o(20.6,18.6,3,.9,"#334155","#94a3b8",2),o(19.31,12.88,2.93,2.29,d),o(20.1,12.91,2.13,2.23,f);for(const v of[12.4,15.64])o(19.37,v-.26,.5,.5,d);for(let v=0;v<5;v++)c(14.98,12.97+v*.73,15.55,12.97+v*.73,u,.9);for(const v of[13.05,13.92])o(19.45,v,.45,.78,f,u,3);for(const v of[12.94,14.16,15.38])o(10.48,v-.55,.16,1.1,m);for(const[v,b]of[[11.86,14.2],[8,13.2],[22.08,18.19],[8.65,23.1]])x(v,b);_(3.6,18.2,3.2,1.2),_(5,25.35,2.6,.95),E(10.95,24.45,1.7,2),E(15.95,11.55,2.9,1.8),g(14.35,24.7,!0),g(16.26,15.1,!0),p(17.4,16.82),p(13.7,26.12),c(10.8,11.4,14.8,11.4,"#38bdf8",3),c(20.2,11.4,25,11.4,"#38bdf8",3),c(4.65,26.6,7.65,26.6,"#38bdf8",3),c(11.15,26.6,13.65,26.6,"#7dd3fc",2.8),c(20.4,19.8,24.2,19.8,"#38bdf8",3.2),c(2.4,15,2.4,18.4,"#38bdf8",3)}if(e==="f2"){o(3.8,12,2.4,2.4,"#e2e8f0","#94a3b8",2),c(4.4,11.8,6.4,11.8,"#38bdf8",3.5),c(3.6,16,3.6,18.4,"#38bdf8",3),o(3.9,16,1.4,2.6,"#f8fafc","#94a3b8",8),o(6.7,15.8,.9,2.8,"#1e293b","#cbd5e1",1),o(10.25,16.85,2,2.2,"#334155","#f8fafc",3),c(9.25,19.25,13.25,19.25,"#fbbf24",2),c(7.8,11.8,15,11.8,"#0f172a",3.5),o(10,11.95,2.5,.28,"#1d4ed8","#38bdf8",1),c(15,12.4,15,18.8,"#38bdf8",3.5),o(4.4,19.55,3.4,.7,"#1e293b","#fbbf24",1),o(9.3,19.55,1.65,.7,"#1e293b","#fbbf24",1),o(4.4,24.15,6.55,.7,"#1e293b","#fbbf24",1),c(4.65,25,7.65,25,"#7dd3fc",2.8),c(11.15,25,13.65,25,"#38bdf8",3.2),o(6,21.6,2.6,1.2,"#e2e8f0","#cbd5e1",2),c(3.75,20.6,3.75,23.8,"#7dd3fc",3),c(20.4,11.8,20.4,19.4,"#fbbf24",1.2,"6,4"),o(16.6,13.4,2.8,4.4,"#475569","#e2e8f0",3),o(15.6,14.8,.9,1.6,"#7c2d12","#fb923c",2),[12.8,15.2,17.6].forEach(v=>o(22.4,v,2.2,.9,"#64748b","#cbd5e1",2)),l(13.77,14.04,.46,f),l(13.52,13.3,.25,u),o(10.43,15.92,1.65,.46,u);for(const v of[10.34,11.3])o(v,18.38,.86,.55,d,u,3);o(10.3,16.89,1.9,1.4,f);for(const v of[9.73,12.76])o(v-.31,18.46,.62,.62,d);for(let v=4.4;v<10.8;v+=.6)c(v,24.19,v,24.83,u);_(17.23,13.4,2.17,4.4,!1);for(const v of[12.8,15.2,17.6])o(22.5,v+.1,.44,.7,f);E(3.81,12.01,2.39,2.38),p(7.33,12.9,!0);for(const v of[16.48,17.91])g(7.34,v,!0);Lt("ellipse",{cx:r(4.62),cy:s(17.15),rx:.52*t,ry:1.03*t,fill:d,stroke:u},i),c(15,11.8,26.2,11.8,"#38bdf8",2.5),c(26.2,11.8,26.2,19.4,"#38bdf8",2.5),c(19,19.4,26.2,19.4,"#38bdf8",2.5)}}const Xa=i=>i.toLocaleString("es-ES",{maximumFractionDigits:2}),Xt={"f-1":"Sótano",f0:"Planta baja",f1:"Planta +1",f2:"Planta +2",roof:"Cubierta",plot:"Parcela",grid:"Conjunto"};function kl(i="f0",e=!1,t,n=!1){const a=i==="roof",r=i==="plot",s=r?"f0":i,o=40,l=24,c=800,h=896,d=Lt("svg",{viewBox:"0 0 800 896",xmlns:Au,"aria-label":Xt[i],role:"img"}),u=(_,y,v,b,A="#4e4f48",P=1)=>Lt("line",{x1:_,y1:y,x2:v,y2:b,stroke:A,"stroke-width":P,"pointer-events":"none"},d),f=(_,y,v,b,A,P,T="none",S=1)=>Lt("rect",{x:o+l*y,y:o+l*v,width:b*l,height:A*l,fill:P,stroke:T,"stroke-width":S},_),m=(_,y,v,b=13,A="#393d3b",P="500")=>Ru(d,_,y,v,{size:b,fill:A,weight:P}),x=e?"#1e2d38":"#4c493f",g=e?"#fff":"#faf9f4";if(Lt("rect",{x:0,y:0,width:c,height:h,fill:g},d),f(d,0,0,30,34,e?g:s==="f0"?"#dce4d0":"#f3f1e9",x,1.3),e)for(let _=1;_<34;_++)u(40,40+24*_,760,40+24*_,"#edf1ef"),_<30&&u(40+24*_,40,40+24*_,856,"#edf1ef");m(400,20,Xt[i].toUpperCase()+"     /     30,00 m",14,x,"700"),m(400,877,"SUR     ·     CALLE     /     VILLA SITGES VOLADIZO",12),m(22,450,"34,00 m",14).setAttribute("transform","rotate(-90 22 450)"),m(778,62,"N",15,x,"700"),Lt("path",{d:"M778 74 l-8 26 8 -6 8 6Z",fill:x},d);const p=()=>{if(!n){for(let _=0;_<5;_++)Lt("rect",{x:543+_*l,y:819,width:l,height:4,fill:_%2?g:x,stroke:x},d);m(543,812,"0",10),m(663,812,"5 m",10)}};if(a){f(d,3.1,11.2,17.7,8.7,"#ede7d7",x,4),f(d,3.1,19.9,16.3,5.6,"#ede7d7",x,4),f(d,14.6,25.5,4.8,1.5,"#ede7d7",x,4);for(let _=12.1;_<=19;_+=.72)f(d,20.8,_,1.55,.14,x);for(let _ of[13,16.2])for(let y=5;y<=16.5;y+=1.9)f(d,y,_,1.65,2,"#445764",x);return m(297,550,"14 módulos solares",17),m(297,577,"Cota +10,45 m"),p(),d}const E=It.filter(_=>_.floor===s);for(const _ of E){if(r&&!_.isExt)continue;const y=Lt("g",{"data-room":_.id,class:"hit "+(t===_.id?"chosen":""),tabindex:"0","aria-label":_.name},d);for(const v of _.id==="ext_pool"?[{x:8.5,z:2.6,w:11,d:4.8},{x:20.5,z:3.8,w:3.2,d:2.6}]:[_,_.extraRect].filter(Boolean)){const b=e?"#fff":_.isExt?_.id==="ext_front"?"#becdab":"#e0dbca":/bath|wc|gym/.test(_.id)?"#d5d9d7":_.id==="p0_garage"?"#cccac7":"#eadfcf";f(y,v.x,v.z,v.w,v.d,b,x,_.isExt?1:2.6)}}if(e){for(const[_,y]of[[14.9,21.2],[17.5,21.2]])for(let v=0;v<=10;v++)u(o+_*l,o+(y+v*.32)*l,o+(_+1.34)*l,o+(y+v*.32)*l,x,.82);s==="f0"&&(f(d,8.5,2.6,11,4.8,"none",x,2),f(d,20.5,3.8,3.2,2.6,"none",x,2))}if(!e||n){const _=Lt("g",{"pointer-events":"none",opacity:.94},d);Q1(_,s,l,o,o);for(const y of _.querySelectorAll("rect,circle")){const v=y.getAttribute("fill");!["#0b2538","#0d314a","#7f1d1d","none","#fffdf8","#726c61","#e9e1d6","#b1c6c7","#90a480","#c7d4be","#27536a","#789588","#434849"].includes(v)&&!v?.startsWith("rgba")&&y.setAttribute("fill",["#111827","#0f172a","#1e293b"].includes(v)?"#57554c":"#c3b39d"),y.setAttribute("stroke","#736d63")}}for(const _ of zl.filter(y=>y.floor===s&&y.t>.13)){const y=_.axis==="x",v=o+l*_.p,b=(A,P,T,S)=>y?u(o+A*l,v,o+P*l,v,T,S):u(v,o+A*l,v,o+P*l,T,S);b(_.a,_.b,x,_.t*l);for(const A of _.ops){b(A.a,A.b,g,_.t*l+2);const P=On.find(T=>T.floor===s&&T.axis===_.axis&&T.p===_.p&&T.a===A.a);if(A.glass){b(A.a,A.b,"#427d8c",2.1);const T=P?.n??(A.b-A.a>3.9?3:2);for(let S=0;S<=T;S++){const L=o+l*(A.a+(A.b-A.a)*S/T);y?u(L,v-3,L,v+3,x,1.25):u(v-3,L,v+3,L,x,1.25)}if(P){const S=o+l*A.a,L=o+l*A.b;y?u(S,v+2.7,L,v+2.7,"#6b8790",1):u(v+2.7,S,v+2.7,L,"#6b8790",1)}}else if(P&&!P.sliding){const T=o+(y?A.a:_.p)*l,S=o+(y?_.p:A.a)*l,L=(A.b-A.a)*l;Lt("path",{d:"M0 0 V"+L+" A"+L+" "+L+" 0 0 0 "+L+" 0",stroke:"#927754","stroke-width":1.4,fill:"none",transform:P.hingeEnd?"translate("+T+" "+(S+L)+") scale(1 -1)":"translate("+T+" "+S+") "+(y?_.p===26.6||P.reverse?"scale(1 -1)":"":_.p===8.4||P.reverse?"rotate(90) scale(1 -1)":"rotate(90)")},d)}}}if(s==="f0"){const _=(y,v)=>u(o+y*l,853,o+v*l,853,x,5);_(0,2.5),_(9.7,11.44),_(13.36,30),u(100,853,273,853,"#578491",2);for(const[y,v]of[[2.55,1],[9.65,-1],[11.44,1]]){const b=(y>10?1.92:3.52)*l;Lt("path",{d:"M0 0 V-"+b+" A"+b+" "+b+" 0 0 1 "+b+" 0",stroke:"#927754","stroke-width":1.4,fill:"none",transform:"translate("+(o+y*l)+" 853) scale("+v+" 1)"},d)}u(o+3.1*l,o+26.6*l,o+9.2*l,o+26.6*l,"#72929c",3),e&&m(o+22.1*l,o+5.25*l,"3,2 × 2,6",11)}if(!n&&r){Lt("path",{d:"M2.4 12.2 H24.6 V19.8 H23.2 V24.4 H19 V26.4 H14.8 V26.6 H2.4 Z",transform:"translate(40 40) scale(24)",fill:e?g:"#eae5d8",stroke:x,"stroke-width":.12,"pointer-events":"none"},d),m(352,458,"VILLA SITGES",20,x,"700"),m(352,486,"Huella de planta baja   /   +0,35 m",13),m(352,519,"Acceso desde el sur",12);for(const[y,v,b]of[[1.21,21.7,"2,40"],[27.27,17,"5,40"],[8.34,30.29,"7,40"]]){const A=o+y*l,P=o+v*l;y===8.34?(u(A,679,A,856,x),m(A-18,P,b,12)):(u(y<2?40:630,P,y<2?97:760,P,x),m(A,P-10,b,12))}for(const[y,v]of[[.15,10.5],[.15,12],[.15,26.8],[29,5],[29,8],[29,13],[29,22],[29,26.8]])f(d,y,v,.88,1.2,"#a6b69b")}if(!n&&e&&["f0","f1","f2"].includes(s)&&!r)for(const[_,y]of Bl.entries()){const v=o+y*l;u(v,622,v,720,"#966f43",1.1).setAttribute("stroke-dasharray","4 3"),m(v,733,"AB"[_]+" · "+y.toFixed(2).replace(".",",")+" m",11,"#805d34","700")}if(!n)for(const _ of E){if(r&&!_.isExt)continue;const y=o+(_.id==="ext_pool"?14:_.x+_.w/2)*l,v=o+(_.z+_.d/2)*l+(_.id==="p0_living"?69:_.id==="ext_porch"?-34:_.id.endsWith("stairs")?-56:_.id==="bm_games"?23:_.id==="p2_dressing"?15:_.id==="p1_guest"?22:_.id==="p2_master"?-19:_.id==="ext_front"?-12:0),b=_.w<3.6,A=b?10:12,P={p0_living:"Salón · Comedor · Cocina",p1_music:"Música",p1_gaming:"Gaming",p1_gbath:"Baño privado",p1_sbath:"Baño",p1_av:"Audiovisual",ext_dry:"Tendido",bm_corr:"Paso",bm_patio:"Patio",p2_foyer:"Recibidor",p2_dressing:"Vestidor",p2_bath:"Baño spa",p2_master:"Dormitorio",p2_terrace:"Terraza este",p0_stairs:"Escalera",bm_stairs:"Escalera",p1_stairs:"Escalera",p2_stairs:"Escalera",p0_foyer:"Recibidor",p0_bath:"Baño",bm_tech:"Depuradora",p0_garage:"Garaje",bm_wc:"Aseo",p1_guest:"Invitados",bm_games:"Club privado",ext_front:"Jardín sur"}[_.id]||_.short,T=Math.min(_.w*l-2,Math.max(42,P.length*A*.56+12,e?76:52));Lt("rect",{x:y-T/2,y:v-16,width:T,height:32,rx:2,fill:g,"fill-opacity":.91,"pointer-events":"none"},d),m(y,v-6,P,Math.min(A,(T-5)/P.length*1.72),x,"700"),m(y,v+7,e&&!_.extraRect?Xa(_.id==="ext_pool"?11:_.w)+" × "+Xa(_.d):Xa(_.id==="ext_pool"?61.12:Qn(_))+" m²",Math.min(11,T/5.3),x)}if(p(),r&&m(373,e?233:65,"Parcela   1.020 m²",16,x,"700"),e)for(const _ of["x","z"]){const y=[...new Set(E.flatMap(b=>[b[_],+(b[_]+(_==="x"?b.w:b.d)).toFixed(2)]))].sort((b,A)=>b-A);let v=y[0];for(const b of y.slice(1)){if(b-v<1.38)continue;const A=o+v*l,P=o+b*l;_==="x"?(u(A,77,P,77),u(A-3,80,A+3,74),u(P-3,80,P+3,74),m((A+P)/2,66,Xa(b-v),11)):(u(741,A,741,P),u(738,A-3,744,A+3),u(738,P-3,744,P+3),m(724,(A+P)/2,Xa(b-v),10)),v=b}}return d}const Vl={P:["Pizarra antracita","Mate y de grano fino. Alinear las juntas con huecos y franjas de luz.","concrete_wall_004","#424244"],B:["Blanco mineral","Estuco blanco roto de textura fina en voladizos y paredes de fondo.","rough_plaster_03","#f4f0e5"],N:["Nogal oscuro","Veta larga continua y acabado al aceite. Lamas separadas por juntas de sombra.","dark_wood","#935d3f"],R:["Madera gris","Lama ancha de tono ceniza, sin brillo. Buscar continuidad entre habitaciones.","brown_planks_03","#ada599"],M:["Nero Marquina","Fondo negro y veta blanca fina en la isla y la barra. Casar la veta en cantos.",null,"#1b1b1e"],C:["Calacatta","Base cálida y vetas grises. Seleccionar el despiece de paños contiguos.","marble_01","#ece9df"],V:["Vidrio ahumado","Tinte gris neutro en vitrinas y barandillas. El paño de la escalera hacia la calle es opaco.",null,"#526169"],A:["Metal negro","Carpintería antracita y herrajes de brillo bajo. Vigilar reflejos en estudios y pantallas.",null,"#272927"],L:["Piedra volcánica","Textura oscura en el vaso y la coronación. Probar mojada con luz blanca y de color.","rock_wall_10","#414345"],T:["Textil natural","Lino crudo, gris cálido y tejidos con trama visible. Elegir fundas desenfundables.",null,"#c7b9a2"],G:["Caucho técnico","Negro denso y juntas discretas en la zona de pesas. Probar el ruido de impacto.",null,"#333536"],E:["Resina gris","Suelo continuo satinado en el garaje. Ensayar una muestra bajo las ruedas.",null,"#8a8c8a"],U:["Turquesa","Lacado satinado para los módulos de colección, en contraste con naranja cálido.",null,"#167074"]},nr={ext_front:["Jardín sur","PBA","Separar el césped de juego del recorrido de coches y del acceso peatonal. Reservar un fondo libre junto a la portería.","Balizas bajas hacia el pavimento y luz rasante en la pizarra.","Comprobar el giro de los dos coches con el portón abierto y proteger los cristales frente a balonazos."],ext_pool:["Piscina y jacuzzi","LAV","Vaso oscuro de 11 × 4,80 m, entrada en cuatro escalones y spa elevado de 3,20 × 2,60 m. Dejar una vista despejada desde el sofá.","Dos escenas sumergidas, rojo y azul eléctrico. Iluminar también los peldaños.","Dibujar una sección real del vaso y su sala técnica. Reservar el rebosadero y los registros."],ext_porch:["Porche y barbacoa","NAPT","Llevar una bandeja desde la isla hasta la mesa exterior sin rodear el sofá. Separar la zona de cocción del estar.","Luz cálida entre las lamas y un circuito propio sobre la encimera.","Estudiar la dirección del humo con la corredera abierta y el balcón superior."],ext_dry:["Tendedero cubierto","NAB","Tendido protegido de la lluvia, oculto desde la entrada y con paso franco para el cesto desde la lavandería.","Luz difusa junto a la puerta y encendido independiente.","Probar la ventilación cruzada y prever recogida del agua de goteo."],p0_foyer:["Vestíbulo de entrada","NPR","Puerta maciza sin vidrio. Conservar la vista hacia el salón y hacia la escalera al entrar. Consola estrecha y vaciabolsillos.","Resaltar el tirador, la veta de la madera y la primera huella.","Coordinar la apertura con la consola, el acceso del garaje y el videoportero."],p0_living:["Cocina, comedor y cine","MNRPT","Frigorífico en el retorno de la L negra. Torre de horno y horno compacto, vitrina de nogal y rincón de café. Isla, mesa para ocho y sofá en L frente al muro este ciego con OLED y sonido 5.1.","Separar trabajo en la isla, luz sobre la mesa y ambiente de cine. Oscurecer toda la corredera norte.","Ensayar el paso con sillas ocupadas, la distancia al televisor y la extracción de la cocina en un único espacio."],p0_bath:["Baño de día","CAV","Mantener la ducha completa para el regreso de la piscina. Banco o repisa para ropa seca y toallas cerca de la salida.","Luz frontal de espejo y luz alta difusa desde el sur.","Conservar la ventana alta esmerilada en el alzado. Comprobar el paso al abrir la mampara."],p0_garage:["Garaje doble","EAN","Dos plazas a cota de acceso, dos cargadores y paso al trastero. Accionar por separado el portón de calle y el seccional.","Líneas paralelas a las plazas y refuerzo en los puntos de recarga.","Simular la rampa de entrada con un coche bajo y verificar puertas abiertas, cables y ancho libre de paso."],p0_laundry:["Lavandería","BAN","Columna de lavado y secado, pila, encimera de doblado y escobero. Conexión directa entre cocina y tendedero.","Luz uniforme en la pila y bajo los armarios.","Dejar registro de tomas y filtros. Aislar el centrifugado respecto al salón."],p0_storage:["Trastero","BAN","Estantes altos para maletas y cajas ligeras, baldas bajas para compra y equipo pesado. Carga desde el garaje.","Encendido al entrar y luz vertical sobre etiquetas.","Verificar el recorrido de una maleta grande y el fondo de los módulos."],p0_stairs:["Escalera principal","PVBA","Dos tramos de cuarzo por nivel. Pasamanos de nogal y vidrio ahumado. Obra gráfica en el muro este de los descansillos.","Luz bajo cada huella y línea vertical desde el sótano hasta la suite.","Estudiar apoyos del vuelo, pasamanos, protección del vacío y altura de paso en sección."],bm_games:["Club privado","PMNA","Billar, futbolín, pinballs, DJ y barra. Sofá de cinco plazas con chaise longue al sur. Puerta abatible hacia el distribuidor.","Suspensión sobre el paño y circuitos independientes de barra, DJ y bola de discoteca.","Dibujar a escala el perímetro de juego y estudiar el aislamiento vibratorio hacia la planta baja."],bm_gym:["Gimnasio","GVA","Orientar el entrenamiento hacia el patio. Ordenar pesos junto al espejo y dejar libre el paso al cuarto técnico.","Luz natural lateral y líneas de techo fuera de la mirada al entrenar.","Comprobar la altura de las máquinas, las cargas puntuales y el espacio de uso de las pesas."],bm_wc:["Aseo del club","CAV","Un acceso desde el distribuidor. Tocador suspendido al este, banco y textiles al oeste e inodoro al sur. Sin ducha.","Espejo retroiluminado y baliza de orientación.","Resolver la extracción y la evacuación de aguas bajo la rasante."],bm_tech:["Sala de instalaciones","BA","Agrupar filtrado, depósitos y aerotermia. Dejar espacio para retirar equipos completos y acceder a válvulas.","Luz de mantenimiento sin zonas de sombra junto a los filtros.","El modelo deja 2,30 m de altura interior y 1 cm entre techo y vaso. Redefinir el conjunto estructural y la impermeabilización."],bm_corr:["Escalera de servicio","BA","Salvar el desnivel de 1,35 m desde el gimnasio hasta la plataforma de instalaciones mediante ocho escalones.","Encendido desde ambos extremos y balizamiento de peldaños.","Verificar el gálibo de entrada y el recorrido de sustitución de los depósitos."],bm_patio:["Patio inglés","BVA","Porche de lamas con banco bajo el vuelo. Jardín de grava al cielo abierto, drenaje lineal y barandilla acristalada superior.","Iluminación indirecta de pared por la noche.","Estudiar el desagüe ante lluvias, las protecciones superiores y el mantenimiento del fondo."],bm_dist:["Distribuidor del club","PBA","Mantener la entrada a juegos, aseo y gimnasio despejada. Señalar el cambio entre el ambiente social y el deportivo.","Luz baja continua desde el pie de la escalera.","Comprobar interferencias entre hojas y transmisión de sonido por las puertas."],bm_stairs:["Arranque de escalera","PVBA","Iniciar en el sótano el mismo lenguaje de huellas blancas y vidrio ahumado de toda la casa.","Primer peldaño encendido al acceder desde el club.","Reservar acceso al cableado y a los controladores de cada tramo."],p1_av:["Estudio audiovisual","AP","Ciclorama verde curvo, cámara, focos, edición y fondos oscuros mates. Mantener el eje de cámara despejado de cables.","Oscurecimiento total del hueco sur. Iluminar por separado el croma y el sujeto.","Probar focal y distancia de grabación a cuerpo entero. Coordinar anclajes y climatización silenciosa."],p1_music:["Estudio de música","NAVT","Cabina de batería con contacto visual, mesa de mezcla simétrica y archivo de vinilos en el brazo lateral.","Iluminación regulable sin reflejos en el vidrio de la cabina.","Encargar estudio acústico, ventilación independiente y ajuste de graves según los monitores elegidos."],p1_gaming:["Gaming y colección","UAN","Estanterías modulares Kallax turquesa, figuras y tres monitores curvos. Reservar un paso continuo al balcón.","Interruptor dentro, junto a la puerta. Naranja indirecto en pantallas y luz para la colección.","Probar el ancho conjunto de los brazos articulados y prever disipación de calor y acceso al cableado."],p1_guest:["Suite de invitados","RTN","Cama doble, mesillas, escritorio y armario. Recorrido privado hasta su baño y salida propia al balcón norte.","Lectura por lado de cama, cortinas de oscurecimiento y luz de escritorio.","Revisar el grado de intimidad hacia el balcón compartido desde la cama."],p1_gbath:["Baño de invitados","CVA","Acceso exclusivo desde el dormitorio. Inodoro centrado a la izquierda según se entra, tocador enfrente y ducha de lluvia al norte.","Luz frontal en el tocador e iluminación tenue de madrugada.","Proteger la pared del cabecero del ruido de bajantes y grifería."],p1_sbath:["Baño de estudios","CAV","Ducha enrasada y lavabo negro. Puerta al distribuidor para compartir entre los tres estudios.","Luz difusa desde el sur y espejo de iluminación uniforme.","Alinear el hueco esmerilado con el eje de entrada y proteger las vistas desde la calle."],p1_balcony:["Balcón norte","VA","Una sola franja exterior hacia el jardín, sin prolongación por la fachada este. Acceso desde gaming e invitados.","Luz de paso protegida para evitar reflejos en los cristales.","Detallar el canto del voladizo, el drenaje y la privacidad entre las dos salidas."],p1_dist:["Distribuidor de estudios","RBA","Cinco accesos independientes desde un núcleo compacto. Evitar atravesar un estudio para llegar a otro.","Luz orientada al suelo para las sesiones nocturnas.","Coordinar puertas acústicas y el reparto de datos entre los tres puestos."],p1_stairs:["Escalera de los estudios","PVBA","Escoger una pieza de arte para el rellano que pueda verse desde los dos tramos. Mantener libre el vacío.","Bañar el cuadro desde arriba y regular las huellas por separado.","Verificar los reflejos en la barandilla y el acceso para cambiar las obras."],p2_master:["Dormitorio principal","RTN","Cama de dos metros, banco tapizado y rincón de lectura. Pared norte ciega y salida a la terraza por el este.","Cabecero cálido, lectura independiente y cortinas de oscurecimiento.","Comprobar el recorrido nocturno al baño sin rodear el banco y la incidencia del sol al amanecer."],p2_dressing:["Vestidor en U","NCV","Armarios iluminados para colgar, doblar y exponer calzado. Isla con vitrina para relojes. Dejar libre la ventana sur.","Luz vertical de buena reproducción cromática a ambos lados del espejo.","Inventariar prendas y probar cajones enfrentados abiertos junto a la isla."],p2_bath:["Baño spa","CAV","Bañera exenta ante las lamas del oeste, ducha de lluvia al norte y encimera amplia. Toallas a mano al salir.","Escena cálida de baño y escena frontal para el espejo.","Revisar la intimidad desde parcelas próximas y el acceso a la grifería de la bañera."],p2_terrace:["Terraza y solárium","NATV","Salón exterior con fuego central bajo cubierta y zona separada de tumbonas. Conservar la vista desde el dormitorio.","Perímetro de luz cálida y fuego con control independiente.","Estudiar viento, protección del fuego, pendientes y anclaje de la pérgola."],p2_foyer:["Vestíbulo privado","NRV","Consola poco profunda y espejo iluminado en la transición desde la escalera. Dar privacidad al acceso de la suite.","Luz graduable de recibimiento tras el vidrio de la planta alta.","Alinear la ventana con la puerta principal y comprobar las vistas desde la calle de noche."],p2_stairs:["Llegada a la suite","PVBA","Rematar el recorrido de cuatro niveles con la misma pizarra y el encuentro limpio del vidrio en el último rellano.","Terminar la línea vertical en el techo y graduarla junto al vestíbulo.","Acordar con estructura cómo se remata el borde del forjado y cómo mantener el vidrio alto."]};const Cu={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Pu=([i,e,t])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(a=>{n.setAttribute(a,String(e[a]))}),t?.length&&t.forEach(a=>{const r=Pu(a);n.appendChild(r)}),n},e_=(i,e={})=>{const n={...Cu,...e};return Pu(["svg",n,i])};const t_=(...i)=>{const e=new Set;for(const t of i)if(typeof t=="string")for(const n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};const n_=i=>{if(i==null||typeof i!="object")return!1;for(const e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1};const i_=i=>{let e="",t=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};const a_=i=>{const e=i_(i);return e.charAt(0).toUpperCase()+e.slice(1)};const r_=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),Ed=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],Td=(i,{nameAttr:e,icons:t,attrs:n})=>{const a=i.getAttribute(e);if(a==null)return;const r=a_(a),s=t[r];if(!s)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const o=r_(i),l=n_(o)?{}:{"aria-hidden":"true"},c={...Cu,"data-lucide":a,...l,...n,...o},h=Ed(o),d=Ed(n),u=t_("lucide",`lucide-${a}`,...h,...d);u&&Object.assign(c,{class:u});const f=e_(s,c);return i.parentNode?.replaceChild(f,i)};const s_=[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];const o_=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const l_=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const c_=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const d_=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const u_=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const h_=[["path",{d:"M3 3h18"}],["path",{d:"M20 7H8"}],["path",{d:"M20 11H8"}],["path",{d:"M10 19h10"}],["path",{d:"M8 15h12"}],["path",{d:"M4 3v14"}],["circle",{cx:"4",cy:"19",r:"2"}]];const f_=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const p_=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const m_=[["path",{d:"M20 6 9 17l-5-5"}]];const g_=[["path",{d:"m6 9 6 6 6-6"}]];const x_=[["path",{d:"m15 18-6-6 6-6"}]];const __=[["path",{d:"m9 18 6-6-6-6"}]];const v_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const b_=[["path",{d:"M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6z"}],["path",{d:"M18.376 14.512a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"}]];const y_=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];const M_=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];const S_=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const E_=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];const T_=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const w_=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const A_=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];const R_=[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]];const C_=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const P_=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2"}],["circle",{cx:"9",cy:"9",r:"2"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]];const L_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const I_=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const D_=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const N_=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const U_=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];const O_=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const F_=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const z_=[["path",{d:"M5 12h14"}]];const B_=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const k_=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const V_=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];const G_=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}]];const H_=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const W_=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const X_=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const j_=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const q_=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const $_=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];const Y_=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const K_=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const J_=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];const Z_=[["path",{d:"M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"}],["path",{d:"M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m18 22-3-3 3-3"}],["path",{d:"m6 2 3 3-3 3"}]];const Q_=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const ev=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const tv=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const Lu=({icons:i={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:a}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(s=>Td(s,{nameAttr:e,icons:i,attrs:t})),a&&Array.from(n.querySelectorAll("template")).forEach(o=>Lu({icons:i,nameAttr:e,attrs:t,root:o.content,inTemplates:a})),e==="data-lucide"){const s=n.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(o=>Td(o,{nameAttr:"icon-name",icons:i,attrs:t})))}},nv={ArrowUp:u_,ArrowDown:o_,ArrowUpRight:d_,ArrowRight:c_,ArrowLeft:l_,ChevronLeft:x_,ChevronRight:__,MapPin:N_,Play:W_,Box:f_,Maximize:O_,Minimize:F_,X:tv,Camera:p_,Footprints:A_,SlidersHorizontal:Y_,Map:U_,Volume2:Q_,VolumeX:ev,Pause:H_,Sun:K_,Moon:B_,Sunset:J_,CloudMoon:b_,Layers:I_,Focus:w_,Grid2x2:R_,Download:S_,Copy:y_,MoveHorizontal:k_,Image:P_,Plus:X_,Minus:z_,RotateCcw:j_,Lightbulb:D_,ChevronDown:g_,PanelRight:G_,DoorOpen:M_,CircleHelp:v_,Scan:q_,Eye:T_,Check:m_,Navigation:V_,Armchair:s_,Settings2:$_,Expand:E_,House:C_,Info:L_,SwitchCamera:Z_,Blinds:h_},ue=i=>document.querySelector(i),iv=i=>[...document.querySelectorAll(i)],ti=()=>Lu({icons:nv,nameAttr:"data-icon",attrs:{"stroke-width":1.55}}),Ge=i=>'<i data-icon="'+i+'"></i>',Vi=(i,e,t)=>i.map(([n,a,r])=>`<button data-${e}="${n}" class="${n===t?"selected":""}">${r?Ge(r):""}${a}</button>`).join(""),En=i=>String(i).padStart(2,"0"),kt=ue("#modal");function Gl(i,e=""){kt.className=e,kt.innerHTML='<button data-close class="round close" aria-label="Cerrar">'+Ge("X")+"</button>"+i,kt.open||kt.showModal(),ti()}let wd;function Fn(i){ue("#toast").textContent=i,ue("#toast").hidden=!1,clearTimeout(wd),wd=setTimeout(()=>ue("#toast").hidden=!0,3400)}function Hl(i,e){const t=document.createElement("a");t.href=i,t.download=e,t.click()}async function Iu(i){try{await navigator.clipboard.writeText(i),Fn("Texto copiado")}catch{Gl("<textarea readonly></textarea>"),ue("textarea").value=i,ue("textarea").select()}}kt.addEventListener("click",i=>{(i.target===kt||i.target.closest("[data-close]"))&&kt.close()});const av=[["south","Fachada"],["pool","Piscina"],["rooms","34 estancias"],["palette","Materiales"],["program","Criterios y superficies"]],Du=["f0","f-1","f1","f2"],Di=Du.flatMap(i=>Object.keys(nr).map(ot).filter(e=>e.floor===i));let Cn="p0_living",fi=!1,Li=!0,Kn="south";const rv="Los ejes A y B pasan por el centro del garaje y de la puerta. Las cuatro ventanas se apilan de dos en dos. La última planta se retranquea 1,60 m, por lo que la perspectiva puede desplazar su posición aparente.",sv="La imagen de día es la referencia original de Gemini. La nocturna se generó cambiando la iluminación. Para el replanteo conceptual prevalece el alzado. En 3D se aprecia la ventana alta del baño y el acceso peatonal cerrado.",Nu=[["Parcela y escala","El esquema parte de 30 × 34 m, con la calle al sur y el jardín al norte. Antes de fijar la planta, contrastar orientación, topografía, retranqueos, alturas y edificabilidad con la parcela que se elija. El mar y el vecindario son ilustrativos."],["Estructura y agua","Estudiar juntos el gran vano del salón, el balcón norte, la terraza este y la escalera en U. El fondo del vaso llega a −1,95 m y el techo técnico a −1,96 m. El centímetro intermedio es una separación gráfica. Resolver en sección estructura, impermeabilización y mantenimiento."],["Circulación","Probar a escala las maniobras de los dos coches, los pasos alrededor de las islas y el uso de las puertas. Estudiar una reserva de ascensor entre los cuatro niveles y el acceso sin escalones desde la calle."],["Confort y sonido","Coordinar la cabina de batería, el croma, el club y el cine con un especialista acústico. Estudiar ventilación silenciosa, control solar, oscurecimiento y climatización por zonas."],["Energía y control","La propuesta incorpora 14 paneles solares, baterías, aerotermia y dos puntos de recarga. Dimensionar los equipos según uso y espacio de mantenimiento. Definir los circuitos y mandos físicos de cada escena."],["Interiorismo","Antes de hacer pedidos, preparar muestras de madera, pizarra, textiles y piedra bajo luz de día y artificial. Dibujar los frentes de cocina y vestidor y verificar las medidas de cada mueble con las tomas de electricidad y agua."]],ov="Suma de los contornos interiores del modelo por nivel, con escaleras e instalaciones. El balcón y la terraza suman "+en(xi.meta.terraceArea)+" m² adicionales. El dosier inicial citaba 618 m² construidos y 168 m² de terrazas. Las cifras no son equivalentes. El arquitecto deberá calcular las superficies útiles y construidas.",lv="Propuesta conceptual para el encargo de arquitectura e interiorismo. Las dimensiones son orientativas. Los renders de IA sirven para ilustrar el ambiente. La posición de los huecos y las cotas se consultan en el modelo, los planos y el alzado.",cv="Como punto de partida, probar luz cálida regulable de 2.700 K en zonas de descanso y 3.000 K en cocina y baños. Reservar luz técnica ajustable para los estudios. Confirmar las temperaturas con muestras reales.",fr=i=>'<p class="projectNote">'+i+"</p>",Bi=(i,e)=>'<div class="kicker">'+i+"</div><h3>"+e+"</h3>",dv=i=>i.id==="ext_pool"?"11,00 × 4,80 + 3,20 × 2,60 m":[i,i.extraRect].filter(Boolean).map(e=>en(e.w)+" × "+en(e.d)).join(" + ")+" m",uv=i=>En(Di.indexOf(i)+1)+" / 34 &nbsp; · &nbsp; "+Xt[i.floor]+(i.isExt?" &nbsp; · &nbsp; Exterior":""),Uu=i=>et.find(e=>i.renderId===e.id),hv=i=>Uu(i)?.ref||"./refs/"+i.id+".jpg";function Ou(i){const[e,,t,n]=Vl[i];return`<span class="sample sw${i}" title="${e}" style="background-color:${n};${t?"background-image:url(./assets/"+t+"_diff_2k.jpg)":""}"></span>`}function fv(i){const[,e,t,n,a]=nr[i.id];return`<div class="dims"><strong>${en(Qn(i))} m²</strong> ${dv(i)}</div>
 <div class="prose"><h4>Distribución y mobiliario</h4><p>${t}</p><h4>Acabados propuestos</h4>
 <div class="samples">${[...e].map(r=>"<span>"+Ou(r)+Vl[r][0]+"</span>").join("")}</div>
 <h4>Iluminación</h4><p>${n}</p><h4>Por resolver en proyecto</h4><p>${a}</p></div>`}const pv=()=>Kn==="pool"?[1,19,"Rojo","Azul"]:[0,18,"Día","Noche"];function mv(){const i=Kn==="pool",[e,t,n,a]=pv(),r=fi?"ref":"file";return`<div class="spread"><div class="lightPair">
 <img src="${et[t][r]}" alt="${et[t].name}"><img src="${et[e][r]}" alt="${et[e].name}">
 <span>${n}</span><span>${a}</span><div><b>${Ge("MoveHorizontal")}</b></div>
 <input id="pairSlider" type="range" min="0" max="100" value="50" aria-label="Comparar ${n} y ${a}">
 </div><aside>${Bi(i?"Jardín norte · 02":"Acceso sur · 01",i?"Una piscina, dos luces":"Dos ejes de fachada")}
 <div class="actions">${Vi([["file","Render IA"],["ref","Modelo 3D"]],"source",r).replace('class="selected"','class="pill selected"').replace('class=""','class="pill"')}</div>
 <p>${i?"Arrastra para alternar el color del vaso y del jacuzzi. La piedra volcánica oscura, los cuatro peldaños y la conexión visual con el porche definen el conjunto.":rv}</p>
 ${fr(fi?"Las dos capturas salen de la misma cámara del visor. Desliza la línea para comprobar la geometría.":i?"Los dos renders parten de una misma vista. En el modelo puedes elegir el color en Domótica.":sv)}
 <div class="actions"><button class="ink" data-view="${e}">${Ge("Box")}Abrir en 3D</button><button class="under" data-view="${t}">${i?"Ver en azul":"Vista de noche"} ${Ge("ArrowUpRight")}</button></div></aside></div>
 ${i?'<div class="projectSection">'+Bi("Instalaciones · Sección de estudio","Bajo el agua")+"<p>"+Nu[1][1]+'</p><div class="actions"><button class="under" data-spec="ext_pool">Ficha de la piscina</button><button class="under" data-spec="bm_tech">Ficha de la depuradora</button></div></div>':gv()}`}function gv(){return`<div class="projectSection spread reverse"><div><div class="row">${Bi("Geometría del modelo","Alzado sur")}<button class="under" id="axes">${Li?"Ocultar":"Mostrar"} ejes y cotas</button></div><div id="frontPlane">${xl(Li)}</div></div><aside>
 ${Bi("Ancho × alto · metros","Huecos por eje")}
 <table><thead><tr><th>Eje</th><th>Ubicación</th><th>Dimensiones</th></tr></thead><tbody>${[0,1].flatMap(i=>xs.filter(e=>e.column===i)).map(i=>"<tr><td>"+"AB"[i.column]+"</td><td>"+i.name+"</td><td>"+en(i.w)+" × "+en(i.h)+"</td></tr>").join("")}</tbody></table>
 ${fr("Las distancias horizontales parten del límite oeste de la parcela. El dibujo omite la valla para mostrar los accesos. La torre de vidrio opaco separa los dos ejes del ala este.")}
 <button class="under" id="saveFront">${Ge("Download")}Descargar alzado SVG</button></aside></div>`}function xv(){const i=ot(Cn),e=Uu(i);return`<div class="selectRoom"><button data-step="-1" aria-label="Estancia anterior">${Ge("ArrowLeft")}</button><select aria-label="Seleccionar estancia" id="roomChoice">${Du.map(t=>'<optgroup label="'+Xt[t]+'">'+Di.filter(n=>n.floor===t).map(n=>'<option value="'+n.id+'" '+(i===n?"selected":"")+">"+En(Di.indexOf(n)+1)+" · "+nr[n.id][0]+"</option>").join("")+"</optgroup>").join("")}</select><button data-step="1" aria-label="Estancia siguiente">${Ge("ArrowRight")}</button></div>
 <div class="spread roomSpread"><div><img class="roomImage" src="${e&&!fi?e.file:hv(i)}" alt="${nr[Cn][0]}">
 <div class="actions">${e?'<button class="under" data-source="'+(fi?"file":"ref")+'">'+Ge("SwitchCamera")+(fi?"Mostrar render IA":"Mostrar captura 3D")+'</button><button class="under" data-shot="'+et.indexOf(e)+'">Comparar</button>':"Captura del modelo 3D"}${Cn==="p0_living"?'<button class="under" data-shot="4">Ver cocina</button>':""}</div>
 </div><aside>${Bi(uv(i),nr[Cn][0])}${fv(i)}
 <div class="actions"><button class="ink" data-walk="${Cn}">${Ge("Footprints")}Pasear</button><button class="under" data-cam="${i.camId}">Vista 3D</button><button class="under" data-specplan="${Cn}">Ubicar en plano</button></div>
 </aside></div>`}function _v(){return'<div class="palette">'+Object.entries(Vl).map(([i,[e,t]])=>"<article>"+Ou(i)+"<div><h4>"+e+"</h4><p>"+t+"</p></div></article>").join("")+"</div>"+fr("Muestrario de intención. Los tonos de pantalla y las texturas digitales son orientativos. "+cv)}const vv=()=>`<div class="spread reverse"><div>${Bi("Encargo inicial","Decisiones abiertas")}<div class="decisions">${Nu.map(([i,e])=>"<article><h4>"+i+"</h4><p>"+e+"</p></article>").join("")}</div></div><aside>
 ${Bi("30 × 34 m · Parcela de 1.020 m²","Superficies")}
 <table><thead><tr><th>Nivel</th><th>Cota</th><th>Interior</th></tr></thead><tbody>${bn.map(i=>"<tr><td>"+Xt[i]+"</td><td>"+en(Aa(i))+" m</td><td>"+en(xi.meta.roomAreas[i])+" m²</td></tr>").join("")}<tr><th colspan="2">Suma geométrica</th><th>${en(Object.values(xi.meta.roomAreas).reduce((i,e)=>i+e))} m²</th></tr></tbody></table>
 ${fr(ov)}${fr(lv)}<div class="actions"><button class="under" data-go="plans">Consultar los planos ${Ge("ArrowUpRight")}</button><a class="under" href="./Cuadro-estancias.csv" download>${Ge("Download")}Cuadro de estancias CSV</a></div></aside></div>`;function as(){ue("#briefContent").innerHTML=Kn==="rooms"?xv():Kn==="program"?vv():Kn==="palette"?_v():mv(),ue("#pairSlider")&&(ue("#pairSlider").oninput=i=>ue(".lightPair").style.setProperty("--divide",i.target.value+"%")),ue("#roomChoice")&&(ue("#roomChoice").onchange=i=>{Cn=i.target.value,as(),ue("#roomChoice").focus({preventScroll:!0})}),ti()}function bv(i){Kn=ot(i)?"rooms":i==="pool"?"pool":"south",Kn==="rooms"&&(Cn=i),fi=!1;const e=ue("#brief");e.innerHTML=`<div class="row"><div><div class="kicker">Arquitectura e interiorismo &nbsp; / &nbsp; Villa Sitges</div><h2>Cuaderno de <em>proyecto</em></h2></div><a href="./Dosier-Villa-Sitges.pdf" class="ink" download>${Ge("Download")}Descargar dosier PDF</a></div>
 <div class="tabs" id="projectTabs"></div><div id="briefContent"></div>`;const t=()=>{ue("#projectTabs").innerHTML=Vi(av,"chapterid",Kn),as()};t(),e.onclick=n=>{const a=n.target.closest("button");if(!a)return;const r=a.dataset;if(r.chapterid&&(Kn=r.chapterid,fi=!1,t()),r.source&&(fi=r.source==="ref",as()),r.step&&(Cn=Di[(Di.indexOf(ot(Cn))+ +r.step+Di.length)%Di.length].id,as()),a.id==="axes"&&(Li=!Li,ue("#frontPlane").innerHTML=xl(Li),a.textContent=(Li?"Ocultar":"Mostrar")+" ejes y cotas"),a.id==="saveFront"){const s=URL.createObjectURL(new Blob([xl(Li)],{type:"image/svg+xml;charset=utf-8"}));Hl(s,"Villa Sitges - Alzado sur.svg"),setTimeout(()=>URL.revokeObjectURL(s),5e3)}}}const _o=(i,e=0,t=1)=>Math.max(e,Math.min(i,t)),Fu=(i,e,t)=>ca(i,t,e<0?"f-1":e<3.85?"f0":e<7.1?"f1":"f2"),yv=[["dj","dj",[3.83,-1.45,13.2],.96,6],["music","music",[23.77,1.64,16],.57,5],["music","music",[16.46,8.48,15.56],.55,4],["fire","fire",[23.77,.82,16],.39,2.1],["fire","fire",[16.55,7.77,15.72],.41,2.5],["spa","spa",[22.27,.39,5.25],.54,2.8],["water",null,[14,.06,3.8],.21,4.2],["surf",null,[15,2,-5],.115,18],["leaves","day",[25,2,28],.11,14],["leaves","day",[27,-1,13],.09,3.4],["room",null,[14,2,18],.044,36],["room","studio",[6,5,13],.059,2.1],["room","studio",[10.7,5,14.4],.069,2.1],["room","studio",[5.3,5,23],.047,2.1],["room","games",[10,-1.65,15],.046,3.6]];function Mv(i,e){return i.y<0&&i.y>-1.31&&i.z<8?"agua":i.x>14.7&&i.x<19.1&&i.z>21&&i.z<26.49?"cuarzo":e==="bm_gym"?"goma":e==="ext_front"&&i.x>15||i.x>26.7&&i.y>=0&&i.z<33?"cesped":e==="bm_games"&&i.z>16&&i.x>6.8||e==="p0_living"&&i.x>18.6&&i.z>13.6||e==="p2_master"&&i.x<12.5&&i.z>13?"lana":!e||e.startsWith("ext_")||/bath|_wc|garage|patio|tech|balcony|terrace|corr/.test(e)?"piedra":"roble"}function Sv(i,e,t,[n,a,r]){const s=Fu(n,a,r);if(s?.id===t?.id||!t&&!s)return 0;if(s&&t&&s.floor!==t.floor)return 2.8;let o=0;for(const l of zl){if(l.floor!==(t?.floor||s?.floor))continue;const c=l.axis==="x",h=c?e.z:e.x,d=(l.p-h)/((c?r:n)-h);if(!(d>.002&&d<.997))continue;const u=c?e.x+(n-e.x)*d:e.z+(r-e.z)*d;if(u<l.a||u>l.b)continue;const f=l.ops.find(x=>x.a<u&&u<x.b);if(!f){o+=1;continue}const m=[...On,...i.windows].find(x=>x.ops===l.ops&&x.a===f.a);o+=m?.open?.08:f.glass?.63:.9}return Math.min(3,o)}class Ev{enabled=!1;distance=0;foot=0;gain={volume:76,steps:79,effects:82,music:74,ambient:72};buffers=new Map;loops=[];memory=new Map;visible=!0;constructor(){this.worker=new Worker(new URL("/assets/foley.worker-B0uX_Gxd.js",import.meta.url),{type:"module"}),this.worker.onmessage=({data:e})=>{if(e.done){this.ready=!0,this.worker.terminate();return}const t=new AudioBuffer({numberOfChannels:e.tracks.length,length:e.tracks[0].length,sampleRate:e.rate});e.tracks.forEach((n,a)=>t.copyToChannel(n,a)),this.buffers.set(e.name,t),this.ctx&&this.addLoops(e.name)}}init(){const e=this.ctx=new AudioContext({latencyHint:"interactive"});this.master=e.createGain(),this.master.gain.value=0;const t=e.createDynamicsCompressor();t.threshold.value=-12,t.knee.value=10,t.ratio.value=5,t.attack.value=.004,t.release.value=.19,t.connect(this.master),this.master.connect(e.destination),this.buses={};for(const r of["steps","effects","music","ambient"]){const s=this.buses[r]=e.createGain();s.connect(t),s.gain.value=this.gain[r]/100}const n=e.createBuffer(2,Math.floor(e.sampleRate*.86),e.sampleRate);for(let r=0;r<2;r++){const s=n.getChannelData(r);for(let o=0;o<s.length;o++){const l=o/e.sampleRate;l>.016&&(s[o]=(Math.random()*2-1)*Math.exp(-8.2*l))}for(const o of[.014,.026,.037,.059,.074])s[Math.floor((o+.001*r)*e.sampleRate)]=3}const a=e.createConvolver();a.buffer=n,this.wet=e.createGain(),this.wet.gain.value=.18,a.connect(this.wet),this.wet.connect(t);for(const r of["steps","effects","music"])this.buses[r].connect(a);for(const r of this.buffers.keys())this.addLoops(r)}setVolume(e,t){this.gain[e]=_o(t,0,100),this.ctx&&(e==="volume"?this.show(this.visible):this.buses[e].gain.setTargetAtTime(t/100,this.ctx.currentTime,.034))}show(e){this.visible=e,this.ctx&&this.master.gain.setTargetAtTime(this.enabled&&e?this.gain.volume/100:0,this.ctx.currentTime,.027)}async toggle(){this.ctx||this.init(),this.enabled=!this.enabled,clearTimeout(this.timer),this.memory.clear(),this.enabled?await this.ctx.resume():this.timer=setTimeout(()=>{this.enabled||this.ctx.suspend()},135),this.show(this.visible)}addLoops(e){const t=this.ctx;for(const[n,a,r,s,o]of yv){if(n!==e)continue;const l=t.createBufferSource(),c=t.createGain(),h=t.createStereoPanner(),d=t.createBiquadFilter();l.buffer=this.buffers.get(e),l.loop=!0;const u=a==="dj"||a==="music";d.type="lowpass",d.Q.value=-.8,c.gain.value=0,l.connect(d).connect(c).connect(h).connect(this.buses[u?"music":"ambient"]),l.start(0,u?0:Math.random()*l.buffer.duration),this.loops.push({src:l,name:e,key:a,pos:r,level:s,radius:o,eq:d,gain:c,pan:h,music:u})}}play(e,t,n=null,a=0,r=1,s=0){if(!this.enabled||!this.visible||!this.buffers.has(e))return;const o=this.ctx,l=o.createBufferSource(),c=o.createGain();l.buffer=this.buffers.get(e),l.playbackRate.value=r*(.968+.064*Math.random());const h=Array.isArray(n),d=h?o.createPanner():o.createStereoPanner();h?(d.panningModel="HRTF",d.refDistance=1.6,d.rolloffFactor=1.36,d.positionX.value=n[0],d.positionY.value=n[1],d.positionZ.value=n[2]):d.pan.value=s,c.gain.value=t,l.connect(c).connect(d).connect(this.buses[e.match(/\d$/)?"steps":"effects"]),l.onended=()=>{l.disconnect(),c.disconnect(),d.disconnect()},l.start(o.currentTime+a)}stride(e,t,n,a){if(!this.enabled)return;this.distance+=e;const r=Mv(t,n);this.surface!=="agua"&&r==="agua"&&this.play("agua2",.52),this.surface=r;const s=r==="cuarzo"?.446:a?.98:.757;if(this.distance<s)return;this.distance%=s,this.foot++;const o=this.foot%2===0?1:-1,l=(1+(this.variant||0)+Math.floor(Math.random()*4))%5;this.variant=l;const c={agua:.47,lana:.43,goma:.49,cesped:.57}[r]||.61;this.play(r+l,c*(a?1:.86),null,0,(a?1.06:1)+.029*o,.125*o)}changes(e,t){const n=e.state,a=[],r=(s,o,l,c,h=.36,d)=>{if(this.memory.has(s)&&this.memory.get(s)!==o){const u=Math.hypot(t.x-l[0],t.z-l[2],t.y+1.6-l[1]);u<14&&Math.abs(t.y+1.6-l[1])<3&&a.push({d:u,name:c,level:h,at:l,tail:d})}this.memory.set(s,o)};for(const s of[...On,...e.windows])r(s,s.open,s.center,s.sliding||s.kind?"rail":"latch",.42,s.open?null:s.sliding||s.kind?"glass":"door");e.models.animatedShades.forEach((s,o)=>r(s,n.shades[o]??n.shade,[s.x,s.y0+s.height/2,s.z],s.kind==="blind"?"slat":"fabric",.49));for(const s of e.switches)r(s,s.open,s.at,"drawer",.38,s.open?null:"cabinet");for(const s of e.keys)r(s,e.roomLight(s.id),s.at,"switch",.48);r("gate",n.gate,[6.1,1.3,33.8],"motor",.76,"door"),r("garage",n.garage,[6.1,2.2,26.6],"motor",.74,"latch");for(const[s,o,l,c]of[["games",10.4,-1.65,15],["studio",10.7,5,14.4],["studio",5.38,5,23.1],["studio",7.9,5,12.4],["spa",22.4,.54,5.2],["fire",24,1,16],["fire",16.5,8,15.8],["pool",19,.74,4.1],["dj",3.76,-1.68,13.2],["music",23.8,1.65,16],["music",16.4,8.52,15.3]])r(s+o,n.power[s],[o,l,c],s==="games"&&n.power[s]?"arcade":s==="studio"?n.power[s]?"wake":"sleep":"switch",.27);for(const[s,o,l,c]of[["p0_living",24,2,16],["p2_master",11.25,8.7,12.25],["p1_guest",25.7,5.5,14]]){const h=n.tvs[s]??n.power.tv;r(s,h,[o,l,c],h?"wake":"sleep",.27)}for(const[s,o]of a.sort((l,c)=>l.d-c.d).slice(0,4).entries()){const l=o.level/(1+s*.7);this.play(o.name,l,o.at),o.tail&&this.play(o.tail,l,o.at,o.name==="motor"?1.04:o.name==="rail"?.74:o.name==="drawer"?.44:.42)}}tick(e,t,n){if(!this.enabled||!this.visible)return;const a=this.ctx,r=a.listener,s=a.currentTime;if(r.positionX.value=t.x,r.positionY.value=t.y+1.6,r.positionZ.value=t.z,r.forwardX.value=-Math.sin(n),r.forwardZ.value=-Math.cos(n),s-(this.last??-1)<.032)return;this.last=s;const o=Fu(t.x,t.y+.54,t.z),l=o&&!o.isExt,c=(h,d)=>{h.setTargetAtTime(d,s,.074)};c(this.wet.gain,l?/bath|_wc|stairs|garage/.test(o.id)?.44:.24:.035);for(const h of this.loops){const[d,u,f]=h.pos,m=d-t.x,x=f-t.z,g=Math.hypot(m,u-t.y-1.6,x),p=h.key==="day"?["day","sunset"].includes(e.time):!h.key||e.state.power[h.key],E=h.key===null&&h.name==="room"?0:Sv(e,t,o,h.pos),_=_o((m*Math.cos(n)-x*Math.sin(n))/Math.max(g,.8),-1,1),y=p?h.level/(1+(g/h.radius)**2)*.34**E:0;c(h.gain.gain,y),c(h.pan.pan,_*(h.music?.57:.77)),c(h.eq.frequency,_o(15100/(1+E*7+g*.037),460,15e3))}this.changes(e,t)}}const la=dl.clamp,zu={music:"Audio de la casa",tv:"Televisores",fire:"Chimeneas",studio:"Estudios y ordenadores",games:"Recreativas",dj:"Música y DJ",spa:"Hidromasaje",pool:"Luz de piscina"},Tv=["Bienvenida","Cine","Fiesta","Trabajo / Directo","Spa","Noche","Todo apagado"],wv=[[19.08,.35,16.5,1.3,-Math.PI/2,"Sofá del salón"],[20.3,.35,14.61,1.1,-Math.PI/2,"Chaise longue"],...[7.49,8.394,9.298,10.202,11.106].map(i=>[i,-3,18.82,1.19,0,"Sofá del club"]),[25.18,-3,15.25,1.2,0,"Banco del patio"],[5.4,3.85,18.67,1.18,0,"Sofá de música"],[13.65,7.1,14.187,1.2,Math.PI-.86,"Butaca de lectura"],[18.84,7.1,15.85,1.1,Math.PI/2,"Sofá de terraza"],[19.6,.35,10.48,1.16,0,"Sofá del porche"],[22.09,.04,5.08,1.02,Math.PI,"Jacuzzi"],[11.1,3.85,14.35,1.23,Math.PI/2,"Silla gaming"],...[3.3,5,6.7].map(i=>[4.34,.05,i,.95,-Math.PI/2,"Tumbona"]),...[12.6,14.5,16.4].map(i=>[23.34,7.1,i,.95,-Math.PI/2,"Tumbona"]),...[14.5,15.5,16.5,17.5].flatMap(i=>[[13.45,.35,i,1.23,-Math.PI/2,"Silla"],[16.25,.35,i,1.23,Math.PI/2,"Silla"]])],Ad=[["tv",18.2,-3,16.6],["tv",24,.35,16],["tv",11.25,7.1,12.25],["tv",25.7,3.85,14],["fire",23.8,-.25,16],["fire",16.5,6.64,15.8],["games",9.85,-3,15.22],["games",11.05,-3,15.22],["dj",3.76,-3,13.2],["studio",10.7,3.85,14.4],["studio",7.9,3.85,12.4],["studio",5.4,3.85,23.1],["pool",19.43,-.6,3.65],["spa",23.6,-.4,4.84]];function Av(i,e){const t=i.state;if(i.sky(["sunset","blue","night","day","blue","night","night"][e]),t.lamps={},t.tvs={},t.tones={},t.lights=e!==6,t.shade=e===5,t.shades={},t.blue=e===4,Object.assign(t.power,{music:[1,2,4].includes(e),fire:[1,4,5].includes(e),tv:e===1,dj:e===2,studio:e===3,games:e===2,spa:e===4,pool:e!==6}),e===1&&(t.lamps.p0_living=!1,i.models.animatedShades.forEach((n,a)=>{n.width>12&&(t.shades[a]=!0)})),e===2||e===5){t.lights=!1;for(const n of e===2?["bm_games","bm_dist","ext","ext_porch"]:["ext","ext_porch","p0_foyer","p2_foyer","p2_dressing","p2_terrace"])t.lamps[n]=!0}e===3&&i.models.animatedShades.forEach((n,a)=>{n.z>26.5&&n.x<8&&(t.shades[a]=!0)});for(const n of i.apertures)n.shades.some(a=>t.shades[a]??t.shade)&&i.setDoor(n,!1);e===0&&(t.gate=!0,t.garage=!1),i.invalidate()}class Rv{constructor(e){this.e=e,this.keys=new Set,this.audio=new Ev,this.pitch=0,this.yaw=0,this.hint=null,this.grid=new Map;for(const a of e.solids)if(!(a.hi-a.lo<.08&&a.x2-a.x1>2&&a.z2-a.z1>2))for(let r=Math.floor(a.x1-.26);r<=a.x2+.26;r++)for(let s=Math.floor(a.z1-.26);s<=a.z2+.26;s++){const o=r*100+s;this.grid.has(o)||this.grid.set(o,[]),this.grid.get(o).push(a)}this.targets=[];const t=(a,r,s,o=2.15,l=!1)=>this.targets.push({at:a,label:r,action:s,r:o,door:l});for(const a of On){const r=()=>e.setDoor(a,!a.open);for(let s=0;s<a.n;s++){const o=a.a+(s+.5)*(a.b-a.a)/a.n;t(a.axis==="x"?[o,a.center[1],a.p]:[a.p,a.center[1],o],()=>(a.open?"Cerrar · ":"Abrir · ")+a.label,r,2.65,!0)}}const n=[[19.72,3.85,9.62,1.186,-.42,"Sillón oeste del balcón"],[21.98,3.85,9.62,1.186,.42,"Sillón este del balcón"],...e.catalog?.assets.includes("bk_armchair_calin")?[[23.588,3.85,12.473,1.19,Math.PI-.84,"Butaca de invitados"]]:[],...e.catalog?.assets.includes("bk_armchair_soave")?[[12.2,-3,14,1.18,Math.PI,"Sillón club ajedrez"]]:[],...e.catalog?.assets.includes("bk_sofa_leather_cream")?[[22.9,7.1,18.65,1.15,0,"Sofá sur terraza"]]:[]];for(const[a,r,s,o,l,c]of[...wv,...n])t([a,r+.6,s],()=>c==="Jacuzzi"?"Entrar en el jacuzzi":"Sentarse · "+c,()=>{this.seated={...this.p,yaw:this.yaw,pitch:this.pitch},c==="Jacuzzi"&&(e.state.power.spa=!0),this.p={x:a,y:r,z:s},this.yaw=l,this.pitch=-.1,this.eye=r+o,this.sync()},c==="Jacuzzi"?3.3:2.1);for(const a of e.keys)t(a.at,()=>(e.roomLight(a.id)?"Apagar luz · ":"Encender luz · ")+a.name,()=>e.state.lamps[a.id]=!e.roomLight(a.id),1.45);for(const a of e.switches)t(a.at,()=>(a.open?"Cerrar · ":"Abrir · ")+a.label,()=>a.open=!a.open);for(const[a,r,s,o]of Ad.filter(([l])=>l==="tv")){const l=ca(r,o,s<0?"f-1":s>6?"f2":s>3?"f1":"f0").id,c=()=>e.state.tvs[l]??e.state.power.tv;t([r,s+1.4,o],()=>(c()?"Apagar":"Encender")+" · TV de "+ot(l).short,()=>e.state.tvs[l]=!c(),5.8)}for(const[a,r,s,o]of[...Ad.filter(([l])=>l!=="tv"),["music",23.86,.35,14.4],["music",23.86,.35,17.6]])t([r,s+1.22,o],()=>(e.state.power[a]?"Apagar · ":"Encender · ")+zu[a],()=>e.state.power[a]=!e.state.power[a],a==="tv"?5.8:2.35);for(const a of e.windows){const r=a.a+(a.b-a.a)*.65,s=a.y0+Math.min((a.y1-a.y0)/2,.55);t(a.axis==="x"?[r,s,a.p]:[a.p,s,r],()=>(a.open?"Cerrar":"Abrir")+" ventana · "+a.face,()=>e.setDoor(a,!a.open),3.48)}for(const[a,r]of e.models.animatedShades.entries()){const s=r.kind==="blind",o=s?0:-r.width*.4,l=[r.x+(r.axis==="X"?o:0),s?r.y0+r.height-.17:r.y0+1.6,r.z+(r.axis==="Z"?o:0)],c=()=>e.state.shades[a]??e.state.shade;t(l,()=>s?(c()?"Subir":"Bajar")+" persiana":(c()?"Recoger":"Extender")+" cortina",()=>e.setShade(a,!c()),3.65)}for(const[a,r,s]of[["gate",33.8,"Portón de calle"],["garage",26.6,"Puerta seccional"]])for(const o of[3.7,6.1,8.52])t([o,1.4,r],()=>s,()=>e.state[a]=!e.state[a],3.25,!0)}go(e){this.seated=null,this.keys.clear();const t=e==="p0_kitchen";let n=ot(t?"p0_living":e),[a,r]=t?[8.76,16]:n?.start||[12.4,35.8],s=n?Aa(n.floor):0;e==="bm_tech"&&(s=-4.35);const o=n&&Ct(t?"p0_kitchen":n.camId),l=n?.floor||"f0";let c=null;for(let h=0;h<36&&!c;h++)for(let d=0;d<=h*7;d++){const u=d*2*Math.PI/(h*7||1),f=a+h*.124*Math.cos(u),m=r+h*.124*Math.sin(u),x=this.height(f,m,s);if(!(!Number.isFinite(x)||this.hit(f,x,m))&&!(n&&ca(f,m,l)!==n)){c={x:f,y:x,z:m};break}}this.p=c||{x:12.4,y:.07,z:35.8},this.eye=this.p.y+1.63,this.yaw=o?Math.atan2(this.p.x-o.target[0],this.p.z-o.target[2]):0,n||(this.yaw=0),e==="ext_pool"&&(this.yaw=-1.98),this.pitch=-.04,this.sync()}get floor(){return this.p.y<-1.32?"f-1":this.p.y<2.1?"f0":this.p.y<5.48?"f1":"f2"}get room(){return ca(this.p.x,this.p.z,this.floor)}height(e,t,n){if(e<.2||e>29.8||t<.2||t>38.4)return NaN;if(e>14.79&&e<19.03&&t>=Mt.start&&t<Mt.finish+.21&&!(n<-.01&&e<14.9)){if(e<Mt.west+.13||e>Mt.east-.14||t>Mt.finish-.22||t<Mt.turn+.205&&e>Mt.left-.17&&e<Mt.right+.21)return NaN;const a=la((t-Mt.start)/(Mt.turn-Mt.start),0,1)/2,r=e<16.9?a:1-a;for(let s=0;s<3;s++){const o=dl.lerp(hr[s],hr[s+1],r);if(Math.abs(o-n)<.37)return o}return NaN}if(n<-1.3)return e>13.65&&e<15.55&&t>=7.2&&t<10?-4.35+1.35*(t-7.2)/2.8:t<7.2&&e>10&&e<18&&t>3.2?-4.35:e>18.9&&e<22.79&&t>17.09&&t<20.1||ca(e,t,"f-1")?-3:NaN;if(n>2){const a=n>5.48?"f2":"f1";return a==="f2"&&t>=19.3&&t<21.12&&e>=14.7&&e<=19?7.1:ca(e,t,a)?Aa(a):NaN}return e>Wt.edge&&e<Wt.end&&t>Wt.z&&t<Wt.south?NaN:e>8.5&&e<19.5&&t>2.6&&t<7.4?e<9.75?-.32:e<10.65?-.68:e<11.55?-1.06:-1.24:e>2.86&&e<9.44&&t>26.58&&t<28.32?.03+.32*(28.32-t)/1.74:e>11&&e<13.8&&t>26.55&&t<27.6?.04+.31*(27.6-t)/1.05:e>2.4&&e<24.65&&t>=12.18&&t<19.8||e>2.4&&e<19&&t>=19.8&&t<=26.6||e>=19&&e<23.2&&t>=19.8&&t<24.4?.35:e>.6&&e<2.4&&t>12.2&&t<17.2?e>1.91?.22:.08:e>6.8&&e<23.2&&t>=7.6&&t<12.2?t<8.2?.17:.35:t>=34?.07:.025}hit(e,t,n,a=!1){const r=e>8.23&&e<19.77&&n>2.3&&n<7.69&&t>-1.31,s=.205;if(t>-.5&&t<1&&e>2.44&&e<9.76){if(!a&&n>30&&n<34.24){const l=this.e.times[0]*1.54,c=Math.min(e-2.55,9.65-e),h=33.86-n,d=la(c*Math.cos(l)+h*Math.sin(l),0,3.52);if(Math.hypot(c-d*Math.cos(l),h-d*Math.sin(l))<.25)return"gate"}if(!a&&this.e.times[1]<.84&&Math.abs(n-26.55)<.29)return"garage"}if(!a)for(const l of On){if(t+1.65<l.y0||t+.22>l.y1)continue;const c=l.axis==="x"?e:n,h=l.axis==="x"?n:e;if(Math.abs(h-l.p)<.26&&c>l.a-s&&c<l.b+s&&(l.amount<.89||l.n>1&&c<l.a+(l.b-l.a)/l.n+s))return l.id;if(!l.sliding&&l.amount>0){const d=l.nodes[0].rotation.y*(l.axis==="x"?-1:1),u=l.hingeEnd?l.b-c:c-l.a,f=(h-l.p)*(l.hingeEnd?-1:1),m=la(u*Math.cos(d)+f*Math.sin(d),0,l.b-l.a);if(Math.hypot(u-m*Math.cos(d),f-m*Math.sin(d))<.229)return l.id}if(l.sliding&&l.amount>0&&Math.abs(h-l.p)<.37&&c>l.a-s&&c<l.b+s){const d=this.e.models.animatedShades.findIndex(u=>Math.abs(u.y0-l.y0)<.5&&Math.abs(u.x-l.center[0])<.52&&Math.abs(u.z-l.center[2])<.52);if(d>=0&&this.e.models.animatedShades[d].cur>.44)return l.id}}for(const l of this.e.windows){if(t+1.69<=l.y0||t+.21>=l.y1)continue;const c=l.axis==="x"?e:n,h=l.axis==="x"?n:e;if(Math.abs(h-l.p)<.26&&c>l.a-s&&c<l.b+s)return l.id}const o=this.grid.get(Math.floor(e)*100+Math.floor(n))||[];for(const l of o)if(!(l.lo>=t+1.69||l.hi<=t+.21||e<l.x1-s||e>l.x2+s||n<l.z1-s||n>l.z2+s)&&!(r&&["volcanicTile","slateBlack","neroMarquina","extTile","paveRoad","grass","chrome"].includes(l.name))&&!(e>13.67&&e<15.53&&n<=10&&n>=7.16&&l.name==="industrial")&&!(t<.36&&t>-.01&&l.hi<.38&&l.lo>=-.02)&&!(l.name==="glassSmoke"&&l.lo>t+1.59)&&Math.hypot(e-la(e,l.x1,l.x2),n-la(n,l.z1,l.z2))<s)return l}step(e){this.e;const t=this.p,n=this.keys;if(!this.seated){let a=+n.has("KeyW")-n.has("KeyS"),r=+n.has("KeyD")-n.has("KeyA"),s=Math.min(e,.07)*(n.has("ShiftLeft")||n.has("ShiftRight")?4.1:2.12);if(a||r){const o={...t};let l=Math.ceil(s/.055)||1,c=s/Math.hypot(a,r)/l;const h=c*(r*Math.cos(this.yaw)-a*Math.sin(this.yaw)),d=-c*(a*Math.cos(this.yaw)+r*Math.sin(this.yaw));for(let u=0;u<l;u++)for(const[f,m]of[[t.x+h,t.z],[null,t.z+d]]){const x=f??t.x,g=this.height(x,m,t.y),p=x>8&&x<20&&m>2&&m<8&&t.y>-1.3;!Number.isFinite(g)||Math.abs(g-t.y)>.39&&!p||this.hit(x,g,m)||Object.assign(t,{x,y:g,z:m})}this.audio.stride(Math.hypot(t.x-o.x,t.z-o.z),t,this.room?.id,n.has("ShiftLeft")||n.has("ShiftRight"))}this.eye=dl.lerp(this.eye,t.y+1.63,1-Math.exp(-e*15))}this.sync(),this.target=this.aim(),this.audio.tick(this.e,t,this.yaw)}look(e,t){this.yaw-=e*.002,this.pitch=la(this.pitch-t*.002,-1.48,1.48)}sync(){const e=this.e.camera;e.position.set(this.p.x-15,this.eye,this.p.z-17),e.rotation.set(this.pitch,this.yaw,0,"YXZ")}blocked(e,t,n){const a=this.p;for(const r of zl){if(r.floor!==this.floor)continue;const s=r.axis==="x",o=s?a.z:a.x,l=(r.p-o)/((s?n:e)-o);if(!(l>.01&&l<.96))continue;const c=s?a.x+(e-a.x)*l:a.z+(n-a.z)*l;if(c<r.a||c>r.b)continue;const h=this.eye+(t-this.eye)*l;if(!r.ops.some(d=>d.a<c&&d.b>c&&d.y0<h&&d.y1>h))return!0}return!1}aim(){if(this.seated)return{label:()=>"Levantarse",action:()=>{const{x:r,y:s,z:o,yaw:l,pitch:c}=this.seated;this.p={x:r,y:s,z:o},this.yaw=l,this.pitch=c,this.seated=null,this.eye=s+1.63,this.sync()}};const e=this.p,t=this.e.camera.getWorldDirection(new I);let n=1/0,a;for(const r of this.targets){const[s,o,l]=r.at,c=new I(s-e.x,o-this.eye,l-e.z),h=c.length();if(h>r.r||Math.abs(o-this.eye)>2.1)continue;const d=c.normalize().dot(t);if(d<(r.door?.28:.65))continue;const u=h*(1.026-d)+(r.door&&d>.97?-.005:0);u<n&&!this.blocked(s,o,l)&&(n=u,a=r)}return a}use(){const e=this.aim();if(e){const t=!!this.seated;e.action(),t!==!!this.seated&&this.audio.play(this.seated?.x===22.09?"agua1":"seat",.3),this.e.invalidate()}}}let li="p0_living",Jt="p0_living";const Cv=[["home","La villa"],["explore","Explorar 3D"],["walk","Pasear"],["tour","Tour"],["plans","Planos"],["gallery","Galería"],["brief","Proyecto"]],ja=[18,1,5,14,17],Bu=[["day","Día","Sun"],["sunset","Atardecer","Sunset"],["blue","Hora azul","CloudMoon"],["night","Noche","Moon"]],pr=ue("#canvas"),Ni=ue("#panel"),_a=ue("#map"),ku=i=>i.replace(/^[^A-Za-zÁÉÍÓÚ0-9]+/u,"");let tt="home",Ii=0,rs="Todas",pn=0,Wl=!1,Y,je,vo,xn=!1,yn=!1,cn="",ha=!1,da="",rn=0,Ya=0,In=!1,Ra=-1,Rd=0,Rt="f0",va=!1,fa="p0_living";const Ln=[0,3,4,5,2,1,6,8,9,10,11,12,13,14,15,16,17,18],Xl=i=>{document.body.dataset.mode=tt=i,ue("#nav").innerHTML=Vi(Cv,"go",i);for(const e of["home","gallery","plans","viewer","brief"])ue("#"+e).hidden=e!==i&&!(e==="viewer"&&["explore","walk","tour"].includes(i))};function _s(i){Ii=(i+ja.length)%ja.length;const e=et[ja[Ii]];ue("#counter").textContent=En(Ii+1),ue("#lines").innerHTML=ja.map((n,a)=>`<button title="${et[n].name}" aria-label="${et[n].name}" data-page="${a}" class="${a===Ii?"selected":""}"></button>`).join("");const t=new Image;t.alt=e.name,t.onload=()=>{e===et[ja[Ii]]&&(ue("#cover").firstChild||t.classList.add("on"),ue("#cover").append(t),requestAnimationFrame(()=>t.classList.add("on")),setTimeout(()=>{if(t.isConnected)for(;t.previousElementSibling;)t.previousElementSibling.remove()},900))},t.src=e.file}_s(0);Xl("home");ue("#homes").innerHTML=[["-1","Club y deporte",8],["00","Vida en común",4],["+1","Estudios",12],["+2","Suite privada",14]].map(([i,e,t])=>`<button data-shot="${t}"><figure><img src="${et[t].file}" loading="lazy" alt="${e}"></figure><span class="kicker">Planta ${i}</span><b>${e}</b></button>`).join("");ue("#discover").onclick=()=>ue("#story").scrollIntoView({behavior:"smooth"});ue("#allprompts").onclick=()=>Iu(et.map(i=>i.name+`
`+window.VILLA_RENDER_PROMPTS[i.id]+`
`+window.VILLA_IMG2IMG_PROMPTS[i.id]).join(`

`));function Vu(){const i=["Todas",...new Set(et.map(e=>e.category))];ue("#filters").innerHTML=Vi(i.map(e=>[e,e]),"cat",rs),ue("#galleryGrid").innerHTML=et.map((e,t)=>rs==="Todas"||rs===e.category?`<button data-shot="${t}"><figure><img loading="lazy" src="${e.file}" alt="${e.name}"></figure><span><small>${En(t+1)}</small>${e.name}${Ge("ArrowUpRight")}</span></button>`:"").join(""),ti()}function vs(i,e=!1){Wl=e,pn=(i+et.length)%et.length;const t=et[pn];Gl(`<div class="comparison"><img src="${t.file}" alt="${t.name}">${e?`<img id="compimg" src="${t.ref}" alt="Referencia 3D"><input type="range" id="reveal" min="0" max="100" aria-label="Comparar 3D e imagen"><b>${Ge("MoveHorizontal")}</b><span class="tag">Visor 3D</span><span class="tag">Render IA</span>`:""}</div>
 <div class="lightbar"><div class="actions"><button data-next="-1" aria-label="Anterior">${Ge("ChevronLeft")}</button>${En(pn+1)} / 24<button data-next="1" aria-label="Siguiente">${Ge("ChevronRight")}</button><strong>${t.name}</strong></div>
 <div class="actions">${[0,18,1,19].includes(pn)?'<button class="ghost" data-pair="'+([0,18].includes(pn)?"south":"pool")+'">'+([0,18].includes(pn)?"Día y noche":"Rojo y azul")+"</button>":""}<button class="ghost" id="compare">${Ge("MoveHorizontal")}${e?"Ocultar 3D":"Comparar"}</button>
 <button class="cream" data-view="${pn}">${Ge("Box")}Ver en 3D</button><button class="ghost" data-walk="${t.roomId==="ext_front"?"entry":t.camId==="p0_kitchen"?"p0_kitchen":t.roomId}">${Ge("Footprints")}Pasear</button></div></div>
 <details><summary>${t.category} &nbsp; · &nbsp; Ficha, descargas y prompts</summary><div>${t.desc}
 <div class="actions"><a download href="${t.file}">${Ge("Download")}Imagen</a><a download href="${t.ref}">${Ge("Download")}Ref. 3D</a><button data-copy="text">Prompt de texto</button><button data-copy="img">Prompt con referencia</button></div></div></details>`,"view"),e&&(ue("#reveal").oninput=n=>ue(".comparison").style.setProperty("--reveal",n.target.value+"%")),ue("#compare").onclick=()=>vs(pn,!e)}function Gu(i){const e=xa.length,t=(i+e)%e,n=xa[t];Gl(`<div class="comparison"><img src="./looks/full-${n.key}.jpg" alt="Mobiliario actual"><img id="compimg" src="./looks/base-${n.key}.jpg" alt="Mobiliario anterior">
 <input type="range" id="reveal" min="0" max="100" aria-label="Comparar mobiliario anterior y actual"><b>${Ge("MoveHorizontal")}</b>
 <span class="tag">Antes</span><span class="tag">Ahora</span></div>
 <div class="lightbar"><div class="actions"><button data-look="${t-1}" aria-label="Anterior">${Ge("ChevronLeft")}</button>${En(t+1)} / ${e}<button data-look="${t+1}" aria-label="Siguiente">${Ge("ChevronRight")}</button><strong>${n.label}</strong></div>
 <button class="cream" data-cam="${n.id}">${Ge("Box")}Ver en 3D</button></div>`,"view furnishing"),kt.dataset.current=String(t),ue("#reveal").oninput=a=>ue(".comparison").style.setProperty("--reveal",a.target.value+"%")}async function Hu(){if(!xn){ue("#loader").hidden=!1;try{vo??=os(()=>import("./stage-CenBGGoN.js"),__vite__mapDeps([0,1])).then(async({Stage:i})=>{Y=new i(pr),await Y.init(),je=new Rv(Y),xn=!0,new URLSearchParams(location.search).has("test")&&Object.assign(window,{stage:Y,walk:je,doors:On,rooms:It,shots:et})}),await vo}catch(i){throw console.error(i),vo=null,Xl("home"),Fn("No se pudo iniciar el visor. Comprueba WebGL 2 y la aceleración gráfica."),i}finally{ue("#loader").hidden=!0}}}function Wu(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Fn("Pantalla completa no disponible"))}ue("#full").onclick=Wu;document.onfullscreenchange=()=>{ue("#full").innerHTML=Ge(document.fullscreenElement?"Minimize":"Maximize"),ti()};ue("#sound").innerHTML=Ge("VolumeX");ue("#sound").onclick=async()=>{await Hu(),await je.audio.toggle(),ha=je.audio.enabled,je.audio.show(!ue("#viewer").hidden),ue("#sound").innerHTML=Ge(ha?"Volume2":"VolumeX"),ue("#sound").title=ha?"Silenciar":"Activar sonido",ti(),Fn(ha?"Sonido espacial activado":"Sonido desactivado")};function Ka(){document.pointerLockElement&&document.exitPointerLock(),document.body.classList.remove("locked"),je?.keys.clear()}function _r(){cn="",Ni.hidden=!0,Ni.innerHTML=""}async function An(i,e){if(!yn&&(Ka(),_r(),kt.open&&kt.close(),In=!1,window.scrollTo(0,0),i==="gallery"&&Vu(),i==="brief"&&bv(e),Xl(i),ue("#nav .selected")?.scrollIntoView({block:"nearest",inline:"nearest"}),xn&&je.audio.show(!ue("#viewer").hidden),!["home","gallery","brief"].includes(i))){if(await Hu(),tt!==i)return;if(i==="plans"){ss();return}if(Y.resize(),Y.walking=i==="walk",Y.controls.enabled=i==="explore",Y.section(100,100),Y.floor("all"),tt==="explore"){const t=typeof e=="number"?et[e]:null;if(t&&(Y.state.blue=t.id==="r20",await Y.sky(t.time,!1)),tt!==i)return;Y.cameraTo(t?.camId||e||"ext_front")}else tt==="walk"?(Y.camera.fov=65,Y.camera.updateProjectionMatrix(),je.go(e),_a.hidden=!0,je.step(0)):(mr(0),In=!0);Mn(),Y.invalidate()}}function mr(i){rn=(i+Ln.length)%Ln.length,Ya=0;const e=et[Ln[rn]];Y.cameraTo(e.camId),Y.sky(e.time,!1),Y.state.blue=e.id==="r20",tt==="tour"&&Mn()}function Mn(){const i=ue("#vui"),e=tt==="tour",t=tt==="walk",n=(r,s,o)=>`<button title="${o}" aria-label="${o}" data-panel="${r}" class="${r===cn?"selected":""}">${Ge(s)}</button>`,a=(r,s)=>`<div class="caption"><div class="kicker">${r}</div><strong id="here">${s}</strong></div>`;if(i.className=e?"tour":"",e){const r=et[Ln[rn]];i.innerHTML=a(En(rn+1)+" &nbsp; / &nbsp; "+En(Ln.length)+" &nbsp; — &nbsp; "+r.category,r.name)+`<div class="dock"><button data-chapter="-1" title="Anterior">${Ge("ChevronLeft")}</button>
   <button id="pause" title="Reproducir o pausar">${Ge(In?"Pause":"Play")}</button><button data-chapter="1" title="Siguiente">${Ge("ChevronRight")}</button>
   <span class="sep"></span>${n("chapters","Grid2x2","Capítulos")}<button data-walk="${r.roomId==="ext_front"?"entry":r.camId==="p0_kitchen"?"p0_kitchen":r.roomId}">${Ge("Footprints")}Pasear</button></div><div class="tourProgress"><div></div></div><div id="curtain"></div>`,ue("#pause").onclick=()=>{In=!In,Mn()}}else{const r=Ct(Y.view);i.innerHTML=a(t?"Paseo libre":Xt[Y.zone]||"Vista 3D",t?je.room?.short||"Exterior":ku(r?.label||"Vista libre"))+`<div class="float">${n("places","Navigation","Ir a una estancia")}${n("furniture","Armchair","Mobiliario y materiales (B)")}${n("smart","SlidersHorizontal","Domótica y ambientes")}${n("windows","Blinds","Ventanas, persianas y cortinas (V)")}${t?n("map","Map","Minimapa (M)"):n("levels","Layers","Plantas y secciones")}${n("camera","Camera","Fotografía 4K")}${n("help","CircleHelp","Ayuda")}</div>`+(t?`<div class="dock"><button data-here="1">${Ge("Info")}Ficha</button><span class="sep"></span><button id="lock">${Ge("Footprints")}Clic para caminar</button><span class="sep"></span><button data-panel="help">WASD · Moverse &nbsp; E · Usar &nbsp; Esc · Salir</button></div>`:`<div class="dock">${Vi(Bu,"time",Y.time)}<span class="sep"></span><button data-walk="${["drone","ext_front","ext_east","ext_west"].includes(Y.view)?"entry":Y.view==="p0_kitchen"?"p0_kitchen":r?.roomId||It.find(s=>s.camId===Y.view)?.id||et.find(s=>s.camId===Y.view)?.roomId||"entry"}">${Ge("Footprints")}Entrar</button></div>`),t&&(ue("#lock").onclick=Xu)}ti()}function Xu(){if(!(tt!=="walk"||kt.open||yn)){_r();try{pr.requestPointerLock()?.catch(()=>Fn("Mantén pulsado el ratón para mirar y usa WASD."))}catch{Fn("Arrastra para mirar")}}}let bo="";function ju(){_a.hidden||((bo!==je.floor||!_a.firstChild)&&(bo=je.floor,_a.replaceChildren(kl(bo,!1,null,!0)),ue("#map svg").insertAdjacentHTML("beforeend",'<g id="pin"><circle r="19" fill="#222f36" stroke="white" stroke-width="4"/><path d="M-9 8 L0 -13 9 8 0 5Z" fill="#fff"/></g>')),ue("#pin").setAttribute("transform",`translate(${40+je.p.x*24} ${40+Math.min(34.85,je.p.z)*24}) rotate(${-je.yaw*180/Math.PI})`))}function pa(i){if(i==="map"){_a.hidden=!_a.hidden,ju();return}if(cn===i){_r(),Mn();return}if(i==="mood"){const e=tt==="walk"?je.room?.id:Ct(Y.view)?.roomId||It.find(t=>t.camId===Y.view)?.id;Jt=e||"ext",li=ml.some(([t])=>t===e)?e:"p0_living"}i==="windows"&&(da=tt==="walk"?je.room?.id:Ct(Y.view)?.roomId||It.find(e=>e.camId===Y.view)?.id),cn=i,Ni.hidden=!1,Ni.scrollTop=0,Ht(),Mn()}function Ht(){const i=Y.state,e=cn;let t="",n="";const a=c=>"<h4>"+c+"</h4>",r=(c,h,d,u=!1)=>'<div class="options '+(u?"list":"")+'">'+Vi(c,h,d)+"</div>",s=(c,h,d)=>`<button data-toggle="${h}" class="${d?"selected":""}">${c}<small>${d?"SÍ":"NO"}</small></button>`,o=(c,h)=>`<select id="${c}" aria-label="${c}">${h.map(([d,u])=>`<option value="${d}">${u}</option>`).join("")}</select>`,l=(c,h,d,u=0,f=100)=>`<label>${h}<output id="${c}Value">${d}</output></label><input id="${c}" type="range" min="${u}" max="${f}" value="${d}">`;if(e==="places"){n="Estancias",t=tt==="walk"?'<button class="cream" data-walk="entry">Volver a la entrada</button>':r([["ext_front","Sur"],["ext_pool","Norte"],["ext_east","Este"],["ext_west","Oeste"],["drone","Vista aérea"]],"cam",Y.view),tt==="explore"&&(t+='<button class="cream go-furniture" data-panel="furniture">Mobiliario y materiales</button>'),tt==="explore"&&(t+=a("Detalles de la casa")+r(gl.map(c=>[c.id,c.label]),"cam",Y.view,!0));for(const c of bn)t+=a(Xt[c])+r(It.filter(h=>h.floor===c).map(h=>[h.id,h.short]),"room",je?.p&&tt==="walk"?je.room?.id:null,!0);tt==="explore"&&(t+=a("Encuadres")+r(xr.filter(c=>!gl.includes(c)&&!xa.includes(c)).map(c=>[c.id,ku(c.label)]),"cam",Y.view,!0))}else if(e==="furniture"){n="Mobiliario";const c=xa.findIndex(h=>h.id===Y.view);t=`<button class="cream look-change" data-look="${Math.max(0,c)}">Comparar antes y ahora</button>
    <div class="look-grid">${xa.map(h=>{const[d,u]=h.label.split(" · ");return`<button data-cam="${h.id}" aria-pressed="${h.id===Y.view}"><img width="260" height="169" loading="lazy" src="./looks/full-${h.key}.jpg" alt=""><span><small>${d}</small>${u}</span></button>`}).join("")}</div>
    <p>Catálogo local con más de 130 modelos 3D (BlenderKit CC0, Poly Haven, Khronos) y texturas PBR 2K (ambientCG). <a href="./collection/CREDITOS.txt" target="_blank" rel="noopener">Autores y licencias</a></p>`}else if(e==="windows"){n="Ventanas y cortinas";const c=Y.models.animatedShades,h=It.filter(m=>Y.apertures.some(x=>x.room===m.id));h.some(m=>m.id===da)||(da="p0_living");const d=da,u=Y.apertures.filter(m=>m.room===d),f=(m,x,g,p,E)=>`<button data-toggle="${x}" aria-pressed="${g}" class="${g?"selected":""}">${m}<small>${g?p:E}</small></button>`;t=o("estancia",h.map(m=>[m.id,Xt[m.floor]+" · "+m.short])),u.some(m=>m.shades.length)&&(t+=a("Toda la estancia")+'<div class="options list">'+f("Persianas y cortinas","zone/"+d,u.every(m=>m.shades.every(x=>i.shades[x]??i.shade)),"Cerradas","Cerrar")+"</div>");for(const m of u){const x=m.sliding?"door/"+On.indexOf(m):"window/"+Y.windows.indexOf(m),g=u.filter(p=>p.face===m.face);t+=a(m.face+(g.length>1?" "+(g.indexOf(m)+1):"")+" · "+(m.b-m.a).toFixed(2).replace(".",",")+" m")+'<div class="options list">'+f(m.sliding?"Corredera":"Ventana",x,m.open,"Abierta","Cerrada")+m.shades.map(p=>f(c[p].kind==="blind"?"Persiana":"Cortina","shade/"+p,i.shades[p]??i.shade,"Cerrada","Abierta")).join("")+"</div>"}t+="<p>Al abrir una hoja se recogen sus persianas y cortinas. Al bajarlas, la hoja se cierra.</p>"}else if(e==="mood"){n="Luz y pantallas";const c=i.tvs[li]??i.power.tv,h=i.tones[Jt]||Y1,d=i.screens[li]??i.screen;t='<button class="under" data-panel="smart">Volver a domótica</button>'+a("Iluminación por zona")+o("luzZona",[["ext","Fachada y jardín"],...It.map(u=>[u.id,u.short])])+'<div class="options list">'+s("Luz de esta zona","room/"+Jt,Y.roomLight(Jt))+'</div><div class="options tints">'+Object.entries(Tu).map(([u,[f,m]])=>`<button data-tone="${u}" aria-pressed="${h.key===u}" class="${h.key===u?"selected":""}"><i style="background:${m}"></i>${f}</button>`).join("")+"</div>"+l("dimmer","Intensidad (%)",h.level,5,120)+a("Pantalla OLED")+o("pantalla",ml)+'<div class="options list">'+s("Televisor","tv/"+li,c)+"</div>"+a("Arte en movimiento")+r(q1,"program",d)+a("Fotografía")+r([["coast","Mediterráneo"],["18","Fachada"],["19","Piscina"],["20","Aérea"]],"program",d)+o("fotoTv",[["","Elegir otra foto de la galería"],...et.map((u,f)=>[f,f+1+" · "+u.title])])+"<p>Cada pantalla guarda su selección durante la visita. Las escenas recuperan el color y la intensidad originales.</p>"}else if(e==="smart"){n="Domótica";const c=Y.models.animatedShades,h=[...new Set(c.map(d=>d.room))];t='<button class="cream" data-panel="mood">Luz y pantallas · T</button>'+a("Escenas")+r(Tv.map((d,u)=>[u,d]),"scene",Ra)+a("Luz natural")+r(Bu,"time",Y.time)+a("Mezcla de sonido")+'<button class="under" data-audio="1">'+(ha?"Silenciar":"Activar sonido espacial")+"</button>"+Object.entries({volume:"General",steps:"Pasos",effects:"Mecanismos y equipos",music:"Música",ambient:"Ambiente"}).map(([d,u])=>l("mix-"+d,u,je.audio.gain[d])).join("")+a("Vivienda")+'<div class="options list">'+s("Iluminación general","lights",i.lights)+s("Cerrar persianas y cortinas","shade",c.every((d,u)=>i.shades[u]??i.shade))+s("Portón exterior abierto","gate",i.gate)+s("Garaje abierto","garage",i.garage)+s("Piscina en azul","blue",i.blue)+Object.entries(zu).map(([d,u])=>s(u,d,i.power[d])).join("")+"</div>"+a("Todas las pantallas OLED")+r([["coast","Mediterráneo"],["18","Fachada"],["19","Piscina"],["20","Aérea"]],"channel",Object.values(i.screens).some(d=>d!==i.screen)?"":i.screen)+'<div class="options list">'+ml.map(([d,u])=>s("TV · "+u,"tv/"+d,i.tvs[d]??i.power.tv)).join("")+"</div>"+a("Iluminación por zona")+'<div class="options list">'+s("Fachada y jardín","room/ext",Y.roomLight("ext"))+It.map(d=>s(d.short,"room/"+d.id,Y.roomLight(d.id))).join("")+"</div>"+a("Cerrar por estancia")+'<div class="options list">'+h.map(d=>s(ot(d).short,"zone/"+d,c.every((u,f)=>u.room!==d||(i.shades[f]??i.shade)))).join("")+"</div>"+a("Persianas y cortinas")+'<div class="options list">'+Y.models.animatedShades.map((d,u)=>s((d.kind==="blind"?"Persiana":"Cortina")+" "+(u+1)+" · "+ot(d.room).short,"shade/"+u,i.shades[u]??i.shade)).join("")+"</div>"+a("Abrir o cerrar")+'<div class="options list">'+On.map((d,u)=>s((Xt[d.floor]||"Calle")+" · "+d.label+" "+(u+1),"door/"+u,d.open)).join("")+"</div>"}else if(e==="levels")n="Arquitectura",t=r([["all","Villa completa"],...["roof",...bn].map(c=>[c,Xt[c]])],"level",Y.zone)+a("Secciones")+l("clipX","Oeste a este",Y.clip[0],1)+l("clipZ","Norte a sur",Y.clip[1],1)+'<button class="under" data-level="all">Restablecer vista</button>';else if(e==="camera")n="Fotografía",t=l("lens","Campo de visión",Math.round(Y.camera.fov),28,86)+a("Captura instantánea")+r([["hd","HD"],["4k","4K PNG"]],"snap")+a("Trazado de rayos · 4K")+"<p>Rebotes físicos (6), conservación de madera real y filtro bilateral antirruido. Usa 8 para probar encuadre y 32–96 para fotografía final. Pulsa Esc para cancelar.</p>"+o("samples",[[8,"8 muestras · Prueba rápida"],[32,"32 muestras · Estándar + Denoiser"],[96,"96 muestras · Alta calidad"]])+'<div class="options list">'+s("Reducción de ruido (Denoiser)","denoise",Y.denoise!==!1)+'</div><progress id="photoProgress" max="1" value="0"></progress><p id="stat"></p><button class="cream" id="trace">Renderizar y descargar</button>';else if(e==="chapters")n="Capítulos",t=r(Ln.map((c,h)=>[h,En(h+1)+" · "+et[c].name]),"route",rn,!0);else{n="Controles";const c=[["performance","Rendimiento (PCs modestos)"],["high","Alto"],["ultra","Ultra (RTX 3090)"],["cinematic","Cinemático"],["photo","Fotografía 4K"]];t='<p>En Explorar, arrastra para girar, usa el botón derecho para desplazar y la rueda para acercarte.</p><div class="help">'+[["WASD","Caminar"],["Mayús","Andar rápido"],["Ratón","Mirar"],["E","Usar o levantarse"],["V","Ventanas y cortinas"],["T","Luz y pantallas"],["B","Mobiliario y materiales"],["M","Minimapa"],["R","Volver a la entrada"],["F","Pantalla completa"],["Esc","Liberar ratón"]].map(([h,d])=>"<p><kbd>"+h+"</kbd>"+d+"</p>").join("")+'</div><p>En Pasear, mira hacia una puerta, mueble o aparato y pulsa E cuando aparezca la acción. Sube por el tramo izquierdo de la escalera y gira en el rellano.</p><button class="cream" data-walk="entry">Volver a la calle</button>'+a("Perfil gráfico")+r(c,"profile",Y.profile,!0)+'<p><b>Rendimiento</b> asegura fluidez en PCs modestos; <b>Ultra</b> activa MSAA 2× y GTAO a >60 FPS en RTX 3090.</p><div class="options list">'+s("Oclusión y resplandor","post",Y.post)+"</div>"}if(Ni.innerHTML=`<button class="round close" aria-label="Cerrar panel" data-panel="${cn}">${Ge("X")}</button><h3>${n}</h3>${t}`,e==="windows"&&(ue("#estancia").value=da,ue("#estancia").onchange=c=>{da=c.target.value,Ht()}),e==="mood"){ue("#luzZona").value=Jt,ue("#pantalla").value=li,ue("#luzZona").onchange=h=>{Jt=h.target.value,Ht()},ue("#pantalla").onchange=h=>{li=h.target.value,Ht()};const c=i.screens[li]??i.screen;et[c]&&(ue("#fotoTv").value=c),ue("#fotoTv").onchange=h=>{h.target.value!==""&&qu(h.target.value)}}e==="camera"&&(ue("#trace").onclick=c=>{c.stopPropagation(),Yu("trace")});for(const c of Ni.querySelectorAll("input[type=range]"))c.oninput=()=>{if(ue("#"+c.id+"Value").textContent=c.value,c.id.startsWith("mix-"))je.audio.setVolume(c.id.slice(4),+c.value);else if(c.id==="dimmer"){Y.tint(Jt,i.tones[Jt]?.key||"original",+c.value),i.lamps[Jt]=!0,Ra=-1;const h=Ni.querySelector('[data-toggle="room/'+Jt+'"]');h.classList.add("selected"),h.querySelector("small").textContent="SÍ"}else c.id==="lens"?(Y.camera.fov=+c.value,Y.camera.updateProjectionMatrix()):Y.section(ue("#clipX").value,ue("#clipZ").value)};ti()}async function qu(i){const e=li;Y.state.tvs[e]=!0,Ra=-1;try{await Y.setScreen(i,et[i]?.file,e)}catch{Fn("No se pudo abrir la fotografía")}cn&&Ht()}function Pv(i){const e=Y.state,[t,n]=i.split("/");if(t==="post")Y.post=!Y.post;else if(t==="denoise")Y.denoise=Y.denoise===!1;else if(t==="tv"&&n)e.tvs[n]=!(e.tvs[n]??e.power.tv);else if(t==="tv")e.tvs={},e.power.tv=!e.power.tv;else if(t==="room")e.lamps[n]=!Y.roomLight(n);else if(t==="zone"){const a=Y.models.animatedShades,r=a.every((s,o)=>s.room!==n||(e.shades[o]??e.shade));a.forEach((s,o)=>{s.room===n&&Y.setShade(o,!r)})}else if(t==="door")Y.setDoor(On[n],!On[n].open);else if(t==="window")Y.setDoor(Y.windows[n],!Y.windows[n].open);else if(t==="shade"&&n)Y.setShade(+n,!(e.shades[n]??e.shade));else if(t==="shade"){if(e.shade=!Y.models.animatedShades.every((a,r)=>e.shades[r]??e.shade),e.shades={},e.shade)for(const a of Y.apertures)a.shades.length&&Y.setDoor(a,!1)}else i in e.power?e.power[i]=!e.power[i]:(e[i]=!e[i],i==="lights"&&(e.lamps={}));Ra=-1,Y.invalidate(),Ht()}let pi=1,Ui=0,Oi=0;function ss(){const i=ue("#plans"),e=Rt==="grid",t=Rt==="roof",n=e?bn:[Rt],a=Rt==="plot"?"f0":Rt,r=It.filter(f=>f.floor===a),s=ot(fa),o=s&&et.findIndex(f=>f.id===s.renderId),l=Rt==="plot"?0:r.filter(f=>!f.isExt).reduce((f,m)=>f+Qn(m),0),c=f=>f.toLocaleString("es-ES",{maximumFractionDigits:2}),h=Qn;i.innerHTML=`<div class="row"><h2>Planos <em>de planta</em></h2><div class="actions">
 <button class="pill ${va?"":"selected"}" data-style="home">Amueblado</button><button class="pill ${va?"selected":""}" data-style="technical">Técnico</button>
 <button class="pill" data-export="svg">${Ge("Download")} SVG</button><button class="pill" data-export="pdf">${Ge("Download")} PDF</button></div></div>
 <div class="tabs">${Vi(["plot",...bn,"roof","grid"].map(f=>[f,Xt[f]]),"floor",Rt)}</div>
 <div class="planArea"><div id="board" class="${e?"grid":""}"></div><div id="zoom"><button data-zoom="1.25" title="Ampliar">${Ge("Plus")}</button><button data-zoom=".8" title="Reducir">${Ge("Minus")}</button><button data-zoom="0" title="Centrar">${Ge("RotateCcw")}</button></div>
 <aside id="planInfo">${s?`
 <img src="${o>=0?et[o].file:"./refs/"+s.id+".jpg"}" alt="">
 <div class="kicker">${Xt[s.floor]} &nbsp; / &nbsp; ${c(h(s))} m²</div>
 <h3>${s.name}</h3>
 <p>${s.summary.replace(/^[\d,.]+ m²( ampliados)?[ :,]*/,"").replace(/^./,f=>f.toUpperCase())}</p>
 <div class="actions"><button class="ink" data-cam="${s.camId}">${Ge("Box")}Ver 3D</button><button class="under" data-walk="${s.id}">Pasear ${Ge("Footprints")}</button><button class="under" data-spec="${s.id}">Ficha</button>${o>=0?`<button data-shot="${o}" class="under">Ver render</button>`:""}</div>`:`<img src="${et[20].file}" alt="Vista aérea"><div class="kicker">Villa Sitges Voladizo</div><h3>${Xt[Rt]}</h3>
 <p>${t?"Cubierta blanca con dos filas de siete paneles fotovoltaicos. La pérgola de lamas se abre sobre el solárium este.":e?"Selecciona una estancia para abrir su planta y entrar en el visor.":"Jardín norte con piscina, porche y jacuzzi. La entrada peatonal y el acceso al garaje dan a la calle sur."}</p>
 <button class="ink" data-level="${t?"roof":"all"}">Explorar en 3D</button>`}
 <small>${l>0?"Suma de zonas interiores de la planta, incluida la escalera · "+c(l)+" m². ":""}Medidas de modelo orientativas. Plano conceptual.</small></aside></div>`;const d=ue("#board");for(const f of n)d.append(kl(f,va,fa));let u;d.onwheel=f=>{f.preventDefault(),$u(f.deltaY>0?.89:1.12)},d.onpointerdown=f=>{u={x:f.clientX-Ui,y:f.clientY-Oi,start:f.clientX,startY:f.clientY}},d.onpointermove=f=>{!u||!f.buttons||pi<=1||(Ui=f.clientX-u.x,Oi=f.clientY-u.y,_l())},d.onpointerup=f=>{u&&Math.hypot(u.start-f.clientX,u.startY-f.clientY)>5&&(d.dataset.pin="yes"),u=null},d.onclick=f=>{d.dataset.pin&&(delete d.dataset.pin,f.stopPropagation())},d.onkeydown=f=>{f.key==="Enter"&&f.target.dispatchEvent(new MouseEvent("click",{bubbles:!0}))},_l(),ti()}function $u(i){pi=i?Math.max(1,Math.min(5,pi*i)):1,pi===1&&(Ui=Oi=0),_l()}function _l(){for(const i of iv("#board>svg"))i.style.transform=`translate(${Ui}px,${Oi}px) scale(${pi})`}async function Lv(i){const e=Rt==="grid"&&i==="pdf"?["plot",...bn,"roof"]:Rt==="grid"?bn:[Rt],t=n=>{const a=kl(n,va);return a.setAttribute("width",800),a.setAttribute("height",896),a};if(i==="svg"){let n=t(e[0]);e.length>1&&(n=document.createElementNS("http://www.w3.org/2000/svg","svg"),n.setAttribute("viewBox","0 0 1600 1792"),e.forEach((a,r)=>{const s=t(a);s.setAttribute("x",r%2*800),s.setAttribute("y",Math.floor(r/2)*896),n.append(s)})),Hl("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(n)),"Villa-"+Rt+".svg")}else{const{jsPDF:n}=await os(async()=>{const{jsPDF:r}=await import("./jspdf.es.min-B-tBUbdD.js").then(s=>s.j);return{jsPDF:r}},[]);await os(()=>import("./svg2pdf.es.min-p-wjXMA-.js"),__vite__mapDeps([2,3,4]));const a=new n({orientation:"portrait",unit:"mm",format:"a3"});for(const[r,s]of e.entries()){r&&a.addPage();const o="#785337",l="#242923",c=bn.includes(s)?(Aa(s)>0?"+":"")+Aa(s).toFixed(2).replace(".",",")+" m":s==="roof"?"+10,45 m":"1.020 m²";a.setTextColor(o),a.setFont("helvetica","bold"),a.setFontSize(10),a.text("VILLA SITGES    /    VOLADIZO",15.17,14),a.text((va?"TÉCNICO":"AMUEBLADO")+"     /     "+En(r+1)+"   DE   "+En(e.length),281.83,14,{align:"right"}),a.setFont("times","normal"),a.setTextColor(l),a.setFontSize(27),a.text(Xt[s],15.17,26),a.setFont("helvetica","normal"),a.setFontSize(13),a.text(c,281.83,26,{align:"right"}),a.setLineWidth(.25),a.setDrawColor("#baa78d"),a.line(15.17,30,281.83,30);const h=t(s);a.saveGraphicsState(),await a.svg(h,{x:15.167,y:34,width:800/3,height:896/3}),a.restoreGraphicsState(),a.setLineWidth(.18),a.setLineDashPattern([],0);const d=It.filter(f=>f.floor===(s==="plot"?"f0":s)&&(s!=="plot"||f.isExt));a.setFont("helvetica","bold"),a.setFontSize(10),a.setTextColor(o),a.text(s==="roof"?"CUBIERTA SOLAR":s==="plot"?"ZONAS EXTERIORES":"SUPERFICIES DEL MODELO",15.17,342),a.setFont("helvetica","normal"),a.setTextColor(l),a.setFontSize(10),s==="roof"&&a.text("Dos filas de siete paneles fotovoltaicos. Pérgola de lamas sobre el solárium este.",15.17,352),d.forEach((f,m)=>{const x=15.17+m%3*91.5,g=352+Math.floor(m/3)*8.5;a.text(f.short,x,g),a.text(Qn(f).toFixed(2).replace(".",",")+" m²",x+83.4,g,{align:"right"}),a.setDrawColor("#ded7c9"),a.line(x,g+2.55,x+83.4,g+2.55)});const u={"f-1":"Sala técnica a -4,35 m bajo el vaso. El acceso escalonado salva 1,35 m desde el gimnasio.",f0:"Cocina, comedor y salón forman un único ambiente. La piscina incluye el jacuzzi.",f1:"El balcón norte comunica con gaming e invitados. El baño privado queda entre ambas estancias.",f2:"El dormitorio se abre al este. El paño norte es ciego y las dos puertas del sur flanquean el cabecero.",plot:"La línea de fachada se refiere a la planta baja. Acceso peatonal y de vehículos desde la calle sur.",roof:"La geometría de cubierta es orientativa. Confirmar sombras y espacios de mantenimiento."}[s];a.text(u,15.17,390),a.setDrawColor("#baa78d"),a.line(15.17,396,281.83,396),a.setFontSize(9),a.setTextColor(o),a.text("Plano conceptual   /   Medidas orientativas en metros",15.17,404),a.text("Escala gráfica   /   A3 sin ajustar   /   1 : 125",281.83,404,{align:"right"})}a.save("Villa-"+Rt+".pdf")}}let Ja=!1;async function Yu(i){if(yn){Ja=!0;return}yn=!0,Ja=!1,Y.controls.enabled=!1;const e=ue("#stat"),t=ue("#trace"),n=ue("#photoProgress");try{i==="trace"&&(t.textContent="Cancelar"),e.textContent="Preparando la captura…";const{capture:a}=await os(async()=>{const{capture:s}=await import("./photo-eOoh7qYW.js");return{capture:s}},[]),r=await a(Y,i,+ue("#samples").value,(s,o)=>{e.textContent=o,n.value=s},()=>Ja,{denoise:Y.denoise!==!1});if(r&&!Ja){const s=URL.createObjectURL(r);Hl(s,"Villa-Sitges-"+i+".png"),setTimeout(()=>URL.revokeObjectURL(s),4e4),e.textContent="Captura guardada",n.value=1}else e.textContent="Captura cancelada",n.value=0}catch(a){console.error(a),e.textContent="Render no disponible. Usa la captura instantánea 4K."}finally{Y.resize(),Y.controls.enabled=tt==="explore",Y.invalidate(),t.textContent="Renderizar y descargar",yn=!1}}document.addEventListener("click",async i=>{const e=i.target.closest("button,[data-room]");if(!e||yn)return;const t=e.dataset;if(t.pair||t.spec)await An("brief",t.pair||t.spec);else if(t.specplan)fa=t.specplan,Rt=ot(fa).floor,pi=1,Ui=Oi=0,await An("plans");else if(t.here)await An("brief",je.room?.id);else if(t.go)await An(t.go);else if(t.slide)_s(Ii+ +t.slide);else if(t.page)_s(+t.page);else if(t.look!==void 0)Gu(+t.look);else if(t.shot)vs(+t.shot);else if(t.next)vs(pn+ +t.next,Wl);else if(t.cat)rs=t.cat,Vu();else if(t.copy)await Iu((t.copy==="img"?window.VILLA_IMG2IMG_PROMPTS:window.VILLA_RENDER_PROMPTS)[et[pn].id]),e.textContent="Copiado";else if(t.walk)await An("walk",t.walk);else if(t.view)await An("explore",+t.view);else if(t.cam)await An("explore",t.cam);else if(t.audio)await ue("#sound").onclick(),Ht();else if(t.panel)pa(t.panel);else if(t.scene)Av(Y,+t.scene),Ra=+t.scene,Ht(),Mn();else if(t.tone)Y.state.lamps[Jt]=!0,Ra=-1,Y.tint(Jt,t.tone,Y.state.tones[Jt]?.level||100),Ht();else if(t.program)await qu(t.program);else if(t.channel)await Y.setScreen(t.channel,et[t.channel]?.file),cn&&Ht();else if(t.time)Y.sky(t.time),Mn(),cn&&Ht();else if(t.toggle)Pv(t.toggle);else if(t.level){tt!=="explore"&&await An("explore");const n=t.level==="roof"?10.45:Aa(t.level);t.level==="all"?(Y.cameraTo("ext_front"),Y.section(100,100)):(Y.cameraTo({id:"drone",pos:[15,n+34,22],target:[15,n,17]}),Y.floor(t.level)),Mn(),cn&&Ht()}else if(t.room){const n=ot(t.room);tt==="plans"?(Rt==="grid"&&(Rt=n.floor,pi=1,Ui=Oi=0),fa=t.room,ss()):tt==="walk"?An("walk",t.room):An("explore",n.camId)}else t.floor?(Rt=t.floor,fa={"f-1":"bm_games",f0:"p0_living",f1:"p1_gaming",f2:"p2_master"}[Rt],pi=1,Ui=Oi=0,ss()):t.style?(va=t.style==="technical",ss()):t.export?Lv(t.export):t.zoom?$u(+t.zoom):t.chapter?mr(rn+ +t.chapter):t.route?(_r(),mr(+t.route)):t.snap?Yu(t.snap):t.profile&&(Y.setProfile(t.profile),t.profile==="photo"?(pa("camera"),Fn("Perfil Fotografía 4K listo para trazar rayos")):(Ht(),Fn("Perfil gráfico: "+t.profile.toUpperCase())))});pr.onclick=()=>{tt==="walk"&&!document.pointerLockElement&&Xu()};document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",!!document.pointerLockElement),je?.keys.clear()});window.addEventListener("mousemove",i=>{tt==="walk"&&xn&&!yn&&(document.pointerLockElement===pr||i.target===pr&&i.buttons)&&je.look(i.movementX,i.movementY)});window.addEventListener("keydown",i=>{const e=i.code;if(kt.open){if(kt.classList.contains("furnishing")){i.target.id!=="reveal"&&["ArrowLeft","ArrowRight"].includes(e)&&Gu(+kt.dataset.current+(e==="ArrowRight"?1:-1));return}kt.classList.contains("view")&&i.target.id!=="reveal"&&["ArrowLeft","ArrowRight"].includes(e)&&vs(pn+(e==="ArrowRight"?1:-1),Wl);return}if(i.key==="Escape"){yn?Ja=!0:cn?(_r(),Mn()):Ka();return}if(!(yn||i.target.matches("input,textarea,select")||i.ctrlKey||i.altKey||i.metaKey)){if(e==="KeyF"&&!i.repeat&&Wu(),tt==="home"&&["ArrowLeft","ArrowRight"].includes(e)&&_s(Ii+(e==="ArrowRight"?1:-1)),tt==="tour"&&xn&&(e==="Space"&&(i.preventDefault(),In=!In,Mn()),["ArrowLeft","ArrowRight"].includes(e)&&mr(rn+(e==="ArrowRight"?1:-1))),e==="KeyB"&&!i.repeat&&xn&&["walk","explore"].includes(tt)){Ka(),pa("furniture");return}if(e==="KeyT"&&!i.repeat&&xn&&["walk","explore"].includes(tt)){Ka(),pa("mood");return}if(e==="KeyV"&&!i.repeat&&xn&&["walk","explore"].includes(tt)){Ka(),pa("windows");return}tt!=="walk"||!xn||!je.p||(je.keys.add(e),!i.repeat&&(e==="KeyM"&&pa("map"),e==="KeyE"&&(je.use(),cn&&Ht()),e==="KeyR"&&(je.go("entry"),Fn("De vuelta en la entrada"))))}});window.addEventListener("keyup",i=>je?.keys.delete(i.code));document.addEventListener("visibilitychange",()=>je?.audio.show(!document.hidden&&!ue("#viewer").hidden));window.addEventListener("blur",()=>je?.keys.clear());window.addEventListener("resize",()=>{xn&&!yn&&Y.resize()});function Ku(i){requestAnimationFrame(Ku);const e=Math.min(.09,(i-Rd)*.001);if(Rd=i,!(!xn||yn||ue("#viewer").hidden||document.hidden)){if(tt==="walk"&&je.p){je.step(e);const t=ue("#here"),n=je.room?.short||"Exterior";t&&t.textContent!==n&&(t.textContent=n),ue("#hint").hidden=!je.target,je.target&&ue("#hint").textContent!=="E"+je.target.label()&&(ue("#hint").innerHTML="<kbd>E</kbd>"+je.target.label()),ju()}else if(tt==="tour"&&ue(".tourProgress")){In&&(Ya+=e),Ya>7.5&&(rn===Ln.length-1?(In=!1,Ya=7.5,Mn()):mr(rn+1));const t=Ya/7.5,n=Ct(et[Ln[rn]].camId),a=t*t*(3-2*t);Y.camera.fov=(n.fov||56)-6*a,Y.camera.updateProjectionMatrix(),Y.camera.position.set(n.pos[0]-15+.16*a,n.pos[1]-.08*a,n.pos[2]-17),Y.camera.lookAt(n.target[0]-15,n.target[1],n.target[2]-17),ue(".tourProgress div").style.width=100*(rn+t)/Ln.length+"%",ue("#curtain").style.opacity=In?Math.max(0,1-t*15,rn===Ln.length-1?0:1-(1-t)*15):0}else tt==="explore"&&Y.controls.update();!je?.p&&tt==="walk"||(tt!=="walk"&&ha&&je.audio.tick(Y,{x:Y.camera.position.x+15,y:Y.camera.position.y-1.6,z:Y.camera.position.z+17},Y.camera.rotation.y),Y.update(e,i*.001),Y.draw())}}requestAnimationFrame(Ku);ti();export{Gf as $,Wv as A,Pt as B,Ke as C,ab as D,Sn as E,Wp as F,jv as G,Kd as H,Xv as I,qv as J,$v as K,Da as L,Kv as M,yr as N,St as O,ib as P,Pa as Q,Io as R,Zt as S,Uv as T,zr as U,se as V,Qt as W,dl as X,vu as Y,Yd as Z,Zv as _,ln as a,fu as a$,ls as a0,ll as a1,$d as a2,Dt as a3,gs as a4,ms as a5,ws as a6,it as a7,mi as a8,Ts as a9,sr as aA,ar as aB,sn as aC,Dn as aD,Yv as aE,ht as aF,Ch as aG,Ph as aH,Lh as aI,Ih as aJ,Nh as aK,Uh as aL,Dh as aM,st as aN,at as aO,Wt as aP,bn as aQ,Mt as aR,hr as aS,Kf as aT,eu as aU,On as aV,It as aW,gr as aX,ca as aY,gu as aZ,Zf as a_,_i as aa,ei as ab,mu as ac,Ms as ad,tc as ae,Es as af,Po as ag,db as ah,Iv as ai,Dv as aj,lb as ak,ys as al,Ri as am,Un as an,Uf as ao,gi as ap,Ca as aq,Jn as ar,ob as as,Jv as at,Ci as au,ph as av,_h as aw,bh as ax,ch as ay,Jd as az,Fv as b,pu as b0,cp as b1,uu as b2,hu as b3,tu as b4,Qd as b5,zl as b6,Gv as b7,xs as b8,fb as b9,El as bA,Tl as bB,Sl as bC,We as bD,Pl as bE,Ll as bF,zv as bG,hi as bH,ma as bI,Nv as bJ,Z1 as ba,Qv as bb,vn as bc,kv as bd,Aa as be,ub as bf,lh as bg,tb as bh,Ct as bi,$1 as bj,q1 as bk,hb as bl,Y1 as bm,nd as bn,os as bo,cb as bp,gn as bq,jt as br,vl as bs,Fi as bt,bl as bu,ir as bv,Id as bw,Dd as bx,Al as by,wl as bz,Ov as c,rb as d,Sa as e,nb as f,Je as g,I as h,Nc as i,eb as j,sb as k,Hv as l,di as m,Is as n,Fh as o,Ot as p,tn as q,Do as r,_n as s,Yf as t,vi as u,$f as v,Pp as w,qn as x,Gd as y,ft as z};
