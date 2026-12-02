(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sl="170",of=0,Ol=1,lf=2,rl=1,$h=2,Un=3,Hn=0,Ne=1,hn=2,Bn=0,Ai=1,Pi=2,Bl=3,kl=4,cf=5,Ti=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,fo=204,po=205,_f=206,vf=207,Mf=208,yf=209,bf=210,Sf=211,Tf=212,wf=213,Ef=214,mo=0,go=1,xo=2,ls=3,_o=4,vo=5,Mo=6,yo=7,aa=0,Af=1,Rf=2,hi=0,Zh=1,Jh=2,Qh=3,tu=4,Cf=5,eu=6,nu=7,zl="attached",Pf="detached",iu=300,cs=301,hs=302,bo=303,So=304,oa=306,us=1e3,oi=1001,Zr=1002,Fe=1003,su=1004,Gs=1005,Ge=1006,Gr=1007,Fn=1008,Vn=1009,ru=1010,au=1011,$s=1012,al=1013,Li=1014,dn=1015,vn=1016,ol=1017,ll=1018,fs=1020,ou=35902,lu=1021,cu=1022,Qe=1023,hu=1024,uu=1025,is=1026,ds=1027,cl=1028,hl=1029,fu=1030,ul=1031,fl=1033,Wr=33776,Xr=33777,qr=33778,jr=33779,To=35840,wo=35841,Eo=35842,Ao=35843,Ro=36196,Co=37492,Po=37496,Lo=37808,Io=37809,Do=37810,Uo=37811,No=37812,Fo=37813,Oo=37814,Bo=37815,ko=37816,zo=37817,Ho=37818,Vo=37819,Go=37820,Wo=37821,Yr=36492,Xo=36494,qo=36495,du=36283,jo=36284,Yo=36285,Ko=36286,Zs=2300,Js=2301,va=2302,Hl=2400,Vl=2401,Gl=2402,Lf=2500,If=0,pu=1,$o=2,Df=3200,Uf=3201,la=0,Nf=1,ai="",xe="srgb",Oe="srgb-linear",ca="linear",Jt="srgb",Ui=7680,Wl=519,Ff=512,Of=513,Bf=514,mu=515,kf=516,zf=517,Hf=518,Vf=519,Zo=35044,tn=35048,Xl="300 es",On=2e3,Jr=2001;class ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ql=1234567;const js=Math.PI/180,ps=180/Math.PI;function pn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[r&255]+Ae[r>>8&255]+Ae[r>>16&255]+Ae[r>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Ce(r,t,e){return Math.max(t,Math.min(e,r))}function dl(r,t){return(r%t+t)%t}function Gf(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Wf(r,t,e){return r!==t?(e-r)/(t-r):0}function Ys(r,t,e){return(1-e)*r+e*t}function Xf(r,t,e,n){return Ys(r,t,1-Math.exp(-e*n))}function qf(r,t=1){return t-Math.abs(dl(r,t*2)-t)}function jf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Yf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Kf(r,t){return r+Math.floor(Math.random()*(t-r+1))}function $f(r,t){return r+Math.random()*(t-r)}function Zf(r){return r*(.5-Math.random())}function Jf(r){r!==void 0&&(ql=r);let t=ql+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qf(r){return r*js}function td(r){return r*ps}function ed(r){return(r&r-1)===0&&r!==0}function nd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function id(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function sd(r,t,e,n,i){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),d=s((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function un(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Qt(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const rd={DEG2RAD:js,RAD2DEG:ps,generateUUID:pn,clamp:Ce,euclideanModulo:dl,mapLinear:Gf,inverseLerp:Wf,lerp:Ys,damp:Xf,pingpong:qf,smoothstep:jf,smootherstep:Yf,randInt:Kf,randFloat:$f,randFloatSpread:Zf,seededRandom:Jf,degToRad:Qf,radToDeg:td,isPowerOfTwo:ed,ceilPowerOfTwo:nd,floorPowerOfTwo:id,setQuaternionFromProperEuler:sd,normalize:Qt,denormalize:un};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dt{constructor(t,e,n,i,s,a,o,l,c){Dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],w=i[4],M=i[7],L=i[2],S=i[5],T=i[8];return s[0]=a*x+o*y+l*L,s[3]=a*m+o*w+l*S,s[6]=a*p+o*M+l*T,s[1]=c*x+h*y+u*L,s[4]=c*m+h*w+u*S,s[7]=c*p+h*M+u*T,s[2]=f*x+d*y+g*L,s[5]=f*m+d*w+g*S,s[8]=f*p+d*M+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new Dt;function gu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Qs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ad(){const r=Qs("canvas");return r.style.display="block",r}const jl={};function Ws(r){r in jl||(jl[r]=!0,console.warn(r))}function od(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ld(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cd(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const zt={enabled:!0,workingColorSpace:Oe,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Jt&&(r.r=kn(r.r),r.g=kn(r.g),r.b=kn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Jt&&(r.r=ss(r.r),r.g=ss(r.g),r.b=ss(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ai?ca:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ss(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Yl=[.64,.33,.3,.6,.15,.06],Kl=[.2126,.7152,.0722],$l=[.3127,.329],Zl=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);zt.define({[Oe]:{primaries:Yl,whitePoint:$l,transfer:ca,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:Kl,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:Yl,whitePoint:$l,transfer:Jt,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:Kl,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}});let Ni;class hd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=Qs("canvas")),Ni.width=t.width,Ni.height=t.height;const n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=kn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ud=0;class xu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=pn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ya(i[a].image)):s.push(ya(i[a]))}else s=ya(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ya(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?hd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fd=0;class _e extends ys{constructor(t=_e.DEFAULT_IMAGE,e=_e.DEFAULT_MAPPING,n=oi,i=oi,s=Ge,a=Fn,o=Qe,l=Vn,c=_e.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=pn(),this.name="",this.source=new xu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_e.DEFAULT_IMAGE=null;_e.DEFAULT_MAPPING=iu;_e.DEFAULT_ANISOTROPY=1;class jt{constructor(t=0,e=0,n=0,i=1){jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(d+1)/2,L=(p+1)/2,S=(h+f)/4,T=(u+x)/4,A=(g+m)/4;return w>M&&w>L?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=S/n,s=T/n):M>L?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=S/i,s=A/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=T/s,i=A/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dd extends ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new _e(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new xu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class en extends dd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _u extends _e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pd extends _e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class we{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[a+0],d=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const L=Math.sqrt(w),S=Math.atan2(L,p*y);m=Math.sin(m*S)/L,o=Math.sin(o*S)/L}const M=o*y;if(l=l*m+f*M,c=c*m+d*M,h=h*m+g*M,u=u*m+x*M,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ql.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new I,Ql=new we;class Wn{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(s,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),hr.subVectors(this.max,Cs),Fi.subVectors(t.a,Cs),Oi.subVectors(t.b,Cs),Bi.subVectors(t.c,Cs),jn.subVectors(Oi,Fi),Yn.subVectors(Bi,Oi),di.subVectors(Fi,Bi);let e=[0,-jn.z,jn.y,0,-Yn.z,Yn.y,0,-di.z,di.y,jn.z,0,-jn.x,Yn.z,0,-Yn.x,di.z,0,-di.x,-jn.y,jn.x,0,-Yn.y,Yn.x,0,-di.y,di.x,0];return!Sa(e,Fi,Oi,Bi,hr)||(e=[1,0,0,0,1,0,0,0,1],!Sa(e,Fi,Oi,Bi,hr))?!1:(ur.crossVectors(jn,Yn),e=[ur.x,ur.y,ur.z],Sa(e,Fi,Oi,Bi,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wn=[new I,new I,new I,new I,new I,new I,new I,new I],an=new I,cr=new Wn,Fi=new I,Oi=new I,Bi=new I,jn=new I,Yn=new I,di=new I,Cs=new I,hr=new I,ur=new I,pi=new I;function Sa(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){pi.fromArray(r,s);const o=i.x*Math.abs(pi.x)+i.y*Math.abs(pi.y)+i.z*Math.abs(pi.z),l=t.dot(pi),c=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const md=new Wn,Ps=new I,Ta=new I;class Mn{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Ta)),this.expandByPoint(Ps.copy(t.center).sub(Ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new I,wa=new I,fr=new I,Kn=new I,Ea=new I,dr=new I,Aa=new I;class ha{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wa.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(wa);const s=t.distanceTo(e)*.5,a=-this.direction.dot(fr),o=Kn.dot(this.direction),l=-Kn.dot(fr),c=Kn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=s*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(wa).addScaledVector(fr,f),d}intersectSphere(t,e){En.subVectors(t.center,this.origin);const n=En.dot(this.direction),i=En.dot(En)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,i,s){Ea.subVectors(e,t),dr.subVectors(n,t),Aa.crossVectors(Ea,dr);let a=this.direction.dot(Aa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,t);const l=o*this.direction.dot(dr.crossVectors(Kn,dr));if(l<0)return null;const c=o*this.direction.dot(Ea.cross(Kn));if(c<0||l+c>a)return null;const h=-o*Kn.dot(Aa);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(t,e,n,i,s,a,o,l,c,h,u,f,d,g,x,m){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,n,i,s,a,o,l,c,h,u,f,d,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ki.setFromMatrixColumn(t,0).length(),s=1/ki.setFromMatrixColumn(t,1).length(),a=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,xd)}lookAt(t,e,n){const i=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),$n.crossVectors(n,He),$n.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),$n.crossVectors(n,He)),$n.normalize(),pr.crossVectors(He,$n),i[0]=$n.x,i[4]=pr.x,i[8]=He.x,i[1]=$n.y,i[5]=pr.y,i[9]=He.y,i[2]=$n.z,i[6]=pr.z,i[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],w=n[7],M=n[11],L=n[15],S=i[0],T=i[4],A=i[8],v=i[12],_=i[1],R=i[5],D=i[9],P=i[13],U=i[2],H=i[6],z=i[10],X=i[14],k=i[3],J=i[7],Q=i[11],mt=i[15];return s[0]=a*S+o*_+l*U+c*k,s[4]=a*T+o*R+l*H+c*J,s[8]=a*A+o*D+l*z+c*Q,s[12]=a*v+o*P+l*X+c*mt,s[1]=h*S+u*_+f*U+d*k,s[5]=h*T+u*R+f*H+d*J,s[9]=h*A+u*D+f*z+d*Q,s[13]=h*v+u*P+f*X+d*mt,s[2]=g*S+x*_+m*U+p*k,s[6]=g*T+x*R+m*H+p*J,s[10]=g*A+x*D+m*z+p*Q,s[14]=g*v+x*P+m*X+p*mt,s[3]=y*S+w*_+M*U+L*k,s[7]=y*T+w*R+M*H+L*J,s[11]=y*A+w*D+M*z+L*Q,s[15]=y*v+w*P+M*X+L*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+x*(+e*l*d-e*c*f+s*a*f-i*a*d+i*c*h-s*l*h)+m*(+e*c*u-e*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,w=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,M=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,L=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,S=e*y+n*w+i*M+s*L;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=y*T,t[1]=(x*f*s-u*m*s-x*i*d+n*m*d+u*i*p-n*f*p)*T,t[2]=(o*m*s-x*l*s+x*i*c-n*m*c-o*i*p+n*l*p)*T,t[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*T,t[4]=w*T,t[5]=(h*m*s-g*f*s+g*i*d-e*m*d-h*i*p+e*f*p)*T,t[6]=(g*l*s-a*m*s-g*i*c+e*m*c+a*i*p-e*l*p)*T,t[7]=(a*f*s-h*l*s+h*i*c-e*f*c-a*i*d+e*l*d)*T,t[8]=M*T,t[9]=(g*u*s-h*x*s-g*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(a*x*s-g*o*s+g*n*c-e*x*c-a*n*p+e*o*p)*T,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=L*T,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*T,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*T,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,g=s*u,x=a*h,m=a*u,p=o*u,y=l*c,w=l*h,M=l*u,L=n.x,S=n.y,T=n.z;return i[0]=(1-(x+p))*L,i[1]=(d+M)*L,i[2]=(g-w)*L,i[3]=0,i[4]=(d-M)*S,i[5]=(1-(f+p))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(g+w)*T,i[9]=(m-y)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ki.set(i[0],i[1],i[2]).length();const a=ki.set(i[4],i[5],i[6]).length(),o=ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);const c=1/s,h=1/a,u=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=On){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(o===On)d=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Jr)d=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=On){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-s),f=(e+t)*c,d=(n+i)*h;let g,x;if(o===On)g=(a+s)*u,x=-2*u;else if(o===Jr)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new I,on=new xt,gd=new I(0,0,0),xd=new I(1,1,1),$n=new I,pr=new I,He=new I,tc=new xt,ec=new we;class ke{constructor(t=0,e=0,n=0,i=ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ec.setFromEuler(this),this.setFromQuaternion(ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ke.DEFAULT_ORDER="XYZ";class vu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const nc=new I,zi=new we,An=new xt,mr=new I,Ls=new I,vd=new I,Md=new we,ic=new I(1,0,0),sc=new I(0,1,0),rc=new I(0,0,1),ac={type:"added"},yd={type:"removed"},Hi={type:"childadded",child:null},Ra={type:"childremoved",child:null};class ue extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ue.DEFAULT_UP.clone();const t=new I,e=new ke,n=new we,i=new I(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xt},normalMatrix:{value:new Dt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(ic,t)}rotateY(t){return this.rotateOnAxis(sc,t)}rotateZ(t){return this.rotateOnAxis(rc,t)}translateOnAxis(t,e){return nc.copy(t).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ic,t)}translateY(t){return this.translateOnAxis(sc,t)}translateZ(t){return this.translateOnAxis(rc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(Ls,mr,this.up):An.lookAt(mr,Ls,this.up),this.quaternion.setFromRotationMatrix(An),i&&(An.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(An),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ac),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ac),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ue.DEFAULT_UP=new I(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new I,Rn=new I,Ca=new I,Cn=new I,Vi=new I,Gi=new I,oc=new I,Pa=new I,La=new I,Ia=new I,Da=new jt,Ua=new jt,Na=new jt;class fn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ln.subVectors(i,e),Rn.subVectors(n,e),Ca.subVectors(t,e);const a=ln.dot(ln),o=ln.dot(Rn),l=ln.dot(Ca),c=Rn.dot(Rn),h=Rn.dot(Ca),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Da.setScalar(0),Ua.setScalar(0),Na.setScalar(0),Da.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,n),Na.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Da,s.x),a.addScaledVector(Ua,s.y),a.addScaledVector(Na,s.z),a}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),Rn.subVectors(t,e),ln.cross(Rn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),ln.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return fn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Vi.subVectors(i,n),Gi.subVectors(s,n),Pa.subVectors(t,n);const l=Vi.dot(Pa),c=Gi.dot(Pa);if(l<=0&&c<=0)return e.copy(n);La.subVectors(t,i);const h=Vi.dot(La),u=Gi.dot(La);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Vi,a);Ia.subVectors(t,s);const d=Vi.dot(Ia),g=Gi.dot(Ia);if(g>=0&&d<=g)return e.copy(s);const x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gi,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return oc.subVectors(s,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(oc,o);const p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(Vi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Fa(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class st{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=zt.workingColorSpace){if(t=dl(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Fa(a,s,t+1/3),this.g=Fa(a,s,t),this.b=Fa(a,s,t-1/3)}return zt.toWorkingColorSpace(this,i),this}setStyle(t,e=xe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){const n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return zt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Ce(Re.r*255,0,255))*65536+Math.round(Ce(Re.g*255,0,255))*256+Math.round(Ce(Re.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=zt.workingColorSpace){zt.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,i=Re.g,s=Re.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=zt.workingColorSpace){return zt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=xe){zt.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,i=Re.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(gr);const n=Ys(Zn.h,gr.h,e),i=Ys(Zn.s,gr.s,e),s=Ys(Zn.l,gr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new st;st.NAMES=Mu;let bd=0;class nn extends ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=pn(),this.name="",this.blending=Ai,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fo&&(n.blendSrc=this.blendSrc),this.blendDst!==po&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Le extends nn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new I,xr=new St;class ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zo,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=un(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=un(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=un(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array),s=Qt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zo&&(t.usage=this.usage),t}}class yu extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bu extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Sd=0;const Ke=new xt,Oa=new ue,Wi=new I,Ve=new Wn,Is=new Wn,ye=new I;class Se extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gu(t)?bu:yu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Dt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return Oa.lookAt(t),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ve.setFromBufferAttribute(s),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(Ve.min,Is.min),Ve.expandByPoint(ye),ye.addVectors(Ve.max,Is.max),Ve.expandByPoint(ye)):(Ve.expandByPoint(Is.min),Ve.expandByPoint(Is.max))}Ve.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)ye.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ye.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(t,c),ye.add(Wi)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new I,l[A]=new I;const c=new I,h=new I,u=new I,f=new St,d=new St,g=new St,x=new I,m=new I;function p(A,v,_){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,_),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,v),g.fromBufferAttribute(s,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[A].add(x),o[v].add(x),o[_].add(x),l[A].add(m),l[v].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,v=y.length;A<v;++A){const _=y[A],R=_.start,D=_.count;for(let P=R,U=R+D;P<U;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const w=new I,M=new I,L=new I,S=new I;function T(A){L.fromBufferAttribute(i,A),S.copy(L);const v=o[A];w.copy(v),w.sub(L.multiplyScalar(L.dot(v))).normalize(),M.crossVectors(S,v);const R=M.dot(l[A])<0?-1:1;a.setXYZW(A,w.x,w.y,w.z,R)}for(let A=0,v=y.length;A<v;++A){const _=y[A],R=_.start,D=_.count;for(let P=R,U=R+D;P<U;P+=3)T(t.getX(P+0)),T(t.getX(P+1)),T(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ge(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lc=new xt,mi=new ha,_r=new Mn,cc=new I,vr=new I,Mr=new I,yr=new I,Ba=new I,br=new I,hc=new I,Sr=new I;class ie extends ue{constructor(t=new Se,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){br.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Ba.fromBufferAttribute(u,t),a?br.addScaledVector(Ba,h):br.addScaledVector(Ba.sub(e),h))}e.add(br)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),mi.copy(t.ray).recast(t.near),!(_r.containsPoint(mi.origin)===!1&&(mi.intersectSphere(_r,cc)===null||mi.origin.distanceToSquared(cc)>(t.far-t.near)**2))&&(lc.copy(s).invert(),mi.copy(t.ray).applyMatrix4(lc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,L=w;M<L;M+=3){const S=o.getX(M),T=o.getX(M+1),A=o.getX(M+2);i=Tr(this,p,t,n,c,h,u,S,T,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);i=Tr(this,a,t,n,c,h,u,y,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,L=w;M<L;M+=3){const S=M,T=M+1,A=M+2;i=Tr(this,p,t,n,c,h,u,S,T,A),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){const y=m,w=m+1,M=m+2;i=Tr(this,a,t,n,c,h,u,y,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Td(r,t,e,n,i,s,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Hn,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Sr);return c<e.near||c>e.far?null:{distance:c,point:Sr.clone(),object:r}}function Tr(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,vr),r.getVertexPosition(l,Mr),r.getVertexPosition(c,yr);const h=Td(r,t,e,n,vr,Mr,yr,hc);if(h){const u=new I;fn.getBarycoord(hc,vr,Mr,yr,u),i&&(h.uv=fn.getInterpolatedAttribute(i,o,l,c,u,new St)),s&&(h.uv1=fn.getInterpolatedAttribute(s,o,l,c,u,new St)),a&&(h.normal=fn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};fn.getNormal(vr,Mr,yr,f.normal),h.face=f,h.barycoord=u}return h}class mn extends Se{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(x,m,p,y,w,M,L,S,T,A,v){const _=M/T,R=L/A,D=M/2,P=L/2,U=S/2,H=T+1,z=A+1;let X=0,k=0;const J=new I;for(let Q=0;Q<z;Q++){const mt=Q*R-P;for(let Ut=0;Ut<H;Ut++){const Yt=Ut*_-D;J[x]=Yt*y,J[m]=mt*w,J[p]=U,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(Ut/T),u.push(1-Q/A),X+=1}}for(let Q=0;Q<A;Q++)for(let mt=0;mt<T;mt++){const Ut=f+mt+H*Q,Yt=f+mt+H*(Q+1),Y=f+(mt+1)+H*(Q+1),nt=f+(mt+1)+H*Q;l.push(Ut,Yt,nt),l.push(Yt,Y,nt),k+=6}o.addGroup(d,k,v),d+=k,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function De(r){const t={};for(let e=0;e<r.length;e++){const n=ms(r[e]);for(const i in n)t[i]=n[i]}return t}function wd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Su(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}const tr={clone:ms,merge:De};var Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Te extends nn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Tu extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new I,uc=new St,fc=new St;class Ue extends Tu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,uc,fc),e.subVectors(fc,uc)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,qi=1;class Rd extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ue(Xi,qi,t,e);i.layers=this.layers,this.add(i);const s=new Ue(Xi,qi,t,e);s.layers=this.layers,this.add(s);const a=new Ue(Xi,qi,t,e);a.layers=this.layers,this.add(a);const o=new Ue(Xi,qi,t,e);o.layers=this.layers,this.add(o);const l=new Ue(Xi,qi,t,e);l.layers=this.layers,this.add(l);const c=new Ue(Xi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class wu extends _e{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:cs,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cd extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new wu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mn(5,5,5),s=new Te({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Bn});s.uniforms.tEquirect.value=e;const a=new ie(i,s),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ge),new Rd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}const ka=new I,Pd=new I,Ld=new Dt;class bi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ka.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ka),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ld.getNormalMatrix(t),i=this.coplanarPoint(ka).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Mn,wr=new I;class pl{constructor(t=new bi,e=new bi,n=new bi,i=new bi,s=new bi,a=new bi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On){const n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],w=i[14],M=i[15];if(n[0].setComponents(l-s,f-c,m-d,M-p).normalize(),n[1].setComponents(l+s,f+c,m+d,M+p).normalize(),n[2].setComponents(l+a,f+h,m+g,M+y).normalize(),n[3].setComponents(l-a,f-h,m-g,M-y).normalize(),n[4].setComponents(l-o,f-u,m-x,M-w).normalize(),e===On)n[5].setComponents(l+o,f+u,m+x,M+w).normalize();else if(e===Jr)n[5].setComponents(o,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(wr.x=i.normal.x>0?t.max.x:t.min.x,wr.y=i.normal.y>0?t.max.y:t.min.y,wr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Eu(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Id(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}class ui extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*f-a;for(let w=0;w<c;w++){const M=w*u-s;g.push(M,-y,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const w=y+c*p,M=y+c*(p+1),L=y+1+c*(p+1),S=y+1+c*p;d.push(w,M,S),d.push(M,L,S)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.width,t.height,t.widthSegments,t.heightSegments)}}var Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kd=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,np=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sp=`vec3 transformedNormal = objectNormal;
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
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,wp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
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
#endif`,Lp=`struct PhysicalMaterial {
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,Ip=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,$m=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Dd,alphahash_pars_fragment:Ud,alphamap_fragment:Nd,alphamap_pars_fragment:Fd,alphatest_fragment:Od,alphatest_pars_fragment:Bd,aomap_fragment:kd,aomap_pars_fragment:zd,batching_pars_vertex:Hd,batching_vertex:Vd,begin_vertex:Gd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:jd,clipping_planes_fragment:Yd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Zd,color_fragment:Jd,color_pars_fragment:Qd,color_pars_vertex:tp,color_vertex:ep,common:np,cube_uv_reflection_fragment:ip,defaultnormal_vertex:sp,displacementmap_pars_vertex:rp,displacementmap_vertex:ap,emissivemap_fragment:op,emissivemap_pars_fragment:lp,colorspace_fragment:cp,colorspace_pars_fragment:hp,envmap_fragment:up,envmap_common_pars_fragment:fp,envmap_pars_fragment:dp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:wp,envmap_vertex:mp,fog_vertex:gp,fog_pars_vertex:xp,fog_fragment:_p,fog_pars_fragment:vp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:yp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:Sp,lights_pars_begin:Tp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Ap,lights_phong_fragment:Rp,lights_phong_pars_fragment:Cp,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Ip,lights_fragment_maps:Dp,lights_fragment_end:Up,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Bp,map_fragment:kp,map_pars_fragment:zp,map_particle_fragment:Hp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:jp,morphtarget_pars_vertex:Yp,morphtarget_vertex:Kp,normal_fragment_begin:$p,normal_fragment_maps:Zp,normal_pars_fragment:Jp,normal_pars_vertex:Qp,normal_vertex:tm,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:hm,dithering_pars_fragment:um,roughnessmap_fragment:fm,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:xm,skinbase_vertex:_m,skinning_pars_vertex:vm,skinning_vertex:Mm,skinnormal_vertex:ym,specularmap_fragment:bm,specularmap_pars_fragment:Sm,tonemapping_fragment:Tm,tonemapping_pars_fragment:wm,transmission_fragment:Em,transmission_pars_fragment:Am,uv_pars_fragment:Rm,uv_pars_vertex:Cm,uv_vertex:Pm,worldpos_vertex:Lm,background_vert:Im,background_frag:Dm,backgroundCube_vert:Um,backgroundCube_frag:Nm,cube_vert:Fm,cube_frag:Om,depth_vert:Bm,depth_frag:km,distanceRGBA_vert:zm,distanceRGBA_frag:Hm,equirect_vert:Vm,equirect_frag:Gm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:jm,meshlambert_vert:Ym,meshlambert_frag:Km,meshmatcap_vert:$m,meshmatcap_frag:Zm,meshnormal_vert:Jm,meshnormal_frag:Qm,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:h0,sprite_frag:u0},rt={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},xn={basic:{uniforms:De([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:De([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new st(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:De([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:De([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:De([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new st(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:De([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:De([rt.points,rt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:De([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:De([rt.common,rt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:De([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:De([rt.sprite,rt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:De([rt.common,rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:De([rt.lights,rt.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};xn.physical={uniforms:De([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Er={r:0,b:0,g:0},xi=new ke,f0=new xt;function d0(r,t,e,n,i,s,a){const o=new st(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?e:t).get(w)),w}function x(y){let w=!1;const M=g(y);M===null?p(o,l):M&&M.isColor&&(p(M,1),w=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,w){const M=g(w);M&&(M.isCubeTexture||M.mapping===oa)?(h===void 0&&(h=new ie(new mn(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:ms(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),xi.copy(w.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(xi)),h.material.toneMapped=zt.getTransfer(M.colorSpace)!==Jt,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ie(new ui(2,2),new Te({name:"BackgroundMaterial",uniforms:ms(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=zt.getTransfer(M.colorSpace)!==Jt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,w){y.getRGB(Er,Su(r)),n.buffers.color.setClear(Er.r,Er.g,Er.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m}}function p0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(_,R,D,P,U){let H=!1;const z=u(P,D,R);s!==z&&(s=z,c(s.object)),H=d(_,P,D,U),H&&g(_,P,D,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(_,R,D,P),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function c(_){return r.bindVertexArray(_)}function h(_){return r.deleteVertexArray(_)}function u(_,R,D){const P=D.wireframe===!0;let U=n[_.id];U===void 0&&(U={},n[_.id]=U);let H=U[R.id];H===void 0&&(H={},U[R.id]=H);let z=H[P];return z===void 0&&(z=f(l()),H[P]=z),z}function f(_){const R=[],D=[],P=[];for(let U=0;U<e;U++)R[U]=0,D[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:P,object:_,attributes:{},index:null}}function d(_,R,D,P){const U=s.attributes,H=R.attributes;let z=0;const X=D.getAttributes();for(const k in X)if(X[k].location>=0){const Q=U[k];let mt=H[k];if(mt===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor)),Q===void 0||Q.attribute!==mt||mt&&Q.data!==mt.data)return!0;z++}return s.attributesNum!==z||s.index!==P}function g(_,R,D,P){const U={},H=R.attributes;let z=0;const X=D.getAttributes();for(const k in X)if(X[k].location>=0){let Q=H[k];Q===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));const mt={};mt.attribute=Q,Q&&Q.data&&(mt.data=Q.data),U[k]=mt,z++}s.attributes=U,s.attributesNum=z,s.index=P}function x(){const _=s.newAttributes;for(let R=0,D=_.length;R<D;R++)_[R]=0}function m(_){p(_,0)}function p(_,R){const D=s.newAttributes,P=s.enabledAttributes,U=s.attributeDivisors;D[_]=1,P[_]===0&&(r.enableVertexAttribArray(_),P[_]=1),U[_]!==R&&(r.vertexAttribDivisor(_,R),U[_]=R)}function y(){const _=s.newAttributes,R=s.enabledAttributes;for(let D=0,P=R.length;D<P;D++)R[D]!==_[D]&&(r.disableVertexAttribArray(D),R[D]=0)}function w(_,R,D,P,U,H,z){z===!0?r.vertexAttribIPointer(_,R,D,U,H):r.vertexAttribPointer(_,R,D,P,U,H)}function M(_,R,D,P){x();const U=P.attributes,H=D.getAttributes(),z=R.defaultAttributeValues;for(const X in H){const k=H[X];if(k.location>=0){let J=U[X];if(J===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){const Q=J.normalized,mt=J.itemSize,Ut=t.get(J);if(Ut===void 0)continue;const Yt=Ut.buffer,Y=Ut.type,nt=Ut.bytesPerElement,gt=Y===r.INT||Y===r.UNSIGNED_INT||J.gpuType===al;if(J.isInterleavedBufferAttribute){const ot=J.data,At=ot.stride,Pt=J.offset;if(ot.isInstancedInterleavedBuffer){for(let Ot=0;Ot<k.locationSize;Ot++)p(k.location+Ot,ot.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ot=0;Ot<k.locationSize;Ot++)m(k.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,Yt);for(let Ot=0;Ot<k.locationSize;Ot++)w(k.location+Ot,mt/k.locationSize,Y,Q,At*nt,(Pt+mt/k.locationSize*Ot)*nt,gt)}else{if(J.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)p(k.location+ot,J.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ot=0;ot<k.locationSize;ot++)m(k.location+ot);r.bindBuffer(r.ARRAY_BUFFER,Yt);for(let ot=0;ot<k.locationSize;ot++)w(k.location+ot,mt/k.locationSize,Y,Q,mt*nt,mt/k.locationSize*ot*nt,gt)}}else if(z!==void 0){const Q=z[X];if(Q!==void 0)switch(Q.length){case 2:r.vertexAttrib2fv(k.location,Q);break;case 3:r.vertexAttrib3fv(k.location,Q);break;case 4:r.vertexAttrib4fv(k.location,Q);break;default:r.vertexAttrib1fv(k.location,Q)}}}}y()}function L(){A();for(const _ in n){const R=n[_];for(const D in R){const P=R[D];for(const U in P)h(P[U].object),delete P[U];delete R[D]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;const R=n[_.id];for(const D in R){const P=R[D];for(const U in P)h(P[U].object),delete P[U];delete R[D]}delete n[_.id]}function T(_){for(const R in n){const D=n[R];if(D[_.id]===void 0)continue;const P=D[_.id];for(const U in P)h(P[U].object),delete P[U];delete D[_.id]}}function A(){v(),a=!0,s!==i&&(s=i,c(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:v,dispose:L,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function m0(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function g0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==Qe&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const A=T===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Vn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==dn&&!A)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:L,maxSamples:S}}function x0(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new bi,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const y=s?0:n,w=y*4;let M=p.clippingState||null;l.value=M,M=h(g,f,w,d);for(let L=0;L!==w;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=d;w!==x;++w,M+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function _0(r){let t=new WeakMap;function e(a,o){return o===bo?a.mapping=cs:o===So&&(a.mapping=hs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===bo||o===So)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Cd(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ua extends Tu{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const es=4,dc=[.125,.215,.35,.446,.526,.582],wi=20,za=new ua,pc=new st;let Ha=null,Va=0,Ga=0,Wa=!1;const Si=(1+Math.sqrt(5))/2,ji=1/Si,mc=[new I(-Si,ji,0),new I(Si,ji,0),new I(-ji,0,Si),new I(ji,0,Si),new I(0,Si,-ji),new I(0,Si,ji),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class gc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Va,Ga),this._renderer.xr.enabled=Wa,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:vn,format:Qe,colorSpace:Oe,depthBuffer:!1},i=xc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v0(s)),this._blurMaterial=M0(s,t,e)}return i}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,za)}_sceneToCubeUV(t,e,n,i){const o=new Ue(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(pc),h.toneMapping=hi,h.autoClear=!1;const d=new Le({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new ie(new mn,d);let x=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(pc),x=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const w=this._cubeSize;Ar(i,y*w,p>2?w:0,w,w),h.setRenderTarget(i),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===cs||t.mapping===hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_c());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,za)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=mc[(i-s-1)%mc.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*wi-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):wi;m>wi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let y=0;for(let T=0;T<wi;++T){const A=T/x,v=Math.exp(-A*A/2);p.push(v),T===0?y+=v:T<m&&(y+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;const M=this._sizeLods[i],L=3*M*(i>w-es?i-w+es:0),S=4*(this._cubeSize-M);Ar(e,L,S,3*M,2*M),l.setRenderTarget(e),l.render(u,za)}}function v0(r){const t=[],e=[],n=[];let i=r;const s=r-es+1+dc.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-es?l=dc[a-r+es-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),w=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let S=0;S<d;S++){const T=S%3*2/3-1,A=S>2?0:-1,v=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(v,x*g*S),w.set(f,m*g*S);const _=[S,S,S,S,S,S];M.set(_,p*g*S)}const L=new Se;L.setAttribute("position",new ge(y,x)),L.setAttribute("uv",new ge(w,m)),L.setAttribute("faceIndex",new ge(M,p)),t.push(L),i>es&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xc(r,t,e){const n=new en(r,t,e);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function M0(r,t,e){const n=new Float32Array(wi),i=new I(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function _c(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function vc(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function y0(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===bo||l===So,h=l===cs||l===hs;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new gc(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new gc(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function b0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ws("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function S0(r,t,e,n){const i={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let w=0,M=y.length;w<M;w+=3){const L=y[w+0],S=y[w+1],T=y[w+2];f.push(L,S,S,T,T,L)}}else if(g!==void 0){const y=g.array;x=g.version;for(let w=0,M=y.length/3-1;w<M;w+=3){const L=w+0,S=w+1,T=w+2;f.push(L,S,S,T,T,L)}}else return;const m=new(gu(f)?bu:yu)(f,1);m.version=x;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function T0(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function E0(r,t,e){const n=new WeakMap,i=new jt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let _=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),x===!0&&(M=2),m===!0&&(M=3);let L=o.attributes.position.count*M,S=1;L>t.maxTextureSize&&(S=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const T=new Float32Array(L*S*4*u),A=new _u(T,L,S,u);A.type=dn,A.needsUpdate=!0;const v=M*4;for(let R=0;R<u;R++){const D=p[R],P=y[R],U=w[R],H=L*S*4*R;for(let z=0;z<D.count;z++){const X=z*v;g===!0&&(i.fromBufferAttribute(D,z),T[H+X+0]=i.x,T[H+X+1]=i.y,T[H+X+2]=i.z,T[H+X+3]=0),x===!0&&(i.fromBufferAttribute(P,z),T[H+X+4]=i.x,T[H+X+5]=i.y,T[H+X+6]=i.z,T[H+X+7]=0),m===!0&&(i.fromBufferAttribute(U,z),T[H+X+8]=i.x,T[H+X+9]=i.y,T[H+X+10]=i.z,T[H+X+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new St(L,S)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function A0(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class Au extends _e{constructor(t,e,n,i,s,a,o,l,c,h=is){if(h!==is&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===is&&(n=Li),n===void 0&&h===ds&&(n=fs),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=l!==void 0?l:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ru=new _e,Mc=new Au(1,1),Cu=new _u,Pu=new pd,Lu=new wu,yc=[],bc=[],Sc=new Float32Array(16),Tc=new Float32Array(9),wc=new Float32Array(4);function bs(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=yc[i];if(s===void 0&&(s=new Float32Array(i),yc[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ve(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Me(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function fa(r,t){let e=bc[t];e===void 0&&(e=new Int32Array(t),bc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function R0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function C0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;r.uniform2fv(this.addr,t),Me(e,t)}}function P0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;r.uniform3fv(this.addr,t),Me(e,t)}}function L0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;r.uniform4fv(this.addr,t),Me(e,t)}}function I0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;wc.set(n),r.uniformMatrix2fv(this.addr,!1,wc),Me(e,n)}}function D0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;Tc.set(n),r.uniformMatrix3fv(this.addr,!1,Tc),Me(e,n)}}function U0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;Sc.set(n),r.uniformMatrix4fv(this.addr,!1,Sc),Me(e,n)}}function N0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function F0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;r.uniform2iv(this.addr,t),Me(e,t)}}function O0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;r.uniform3iv(this.addr,t),Me(e,t)}}function B0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;r.uniform4iv(this.addr,t),Me(e,t)}}function k0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function z0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;r.uniform2uiv(this.addr,t),Me(e,t)}}function H0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;r.uniform3uiv(this.addr,t),Me(e,t)}}function V0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;r.uniform4uiv(this.addr,t),Me(e,t)}}function G0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Mc.compareFunction=mu,s=Mc):s=Ru,e.setTexture2D(t||s,i)}function W0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Pu,i)}function X0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Lu,i)}function q0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Cu,i)}function j0(r){switch(r){case 5126:return R0;case 35664:return C0;case 35665:return P0;case 35666:return L0;case 35674:return I0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return N0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return k0;case 36294:return z0;case 36295:return H0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}function Y0(r,t){r.uniform1fv(this.addr,t)}function K0(r,t){const e=bs(t,this.size,2);r.uniform2fv(this.addr,e)}function $0(r,t){const e=bs(t,this.size,3);r.uniform3fv(this.addr,e)}function Z0(r,t){const e=bs(t,this.size,4);r.uniform4fv(this.addr,e)}function J0(r,t){const e=bs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Q0(r,t){const e=bs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function tg(r,t){const e=bs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function eg(r,t){r.uniform1iv(this.addr,t)}function ng(r,t){r.uniform2iv(this.addr,t)}function ig(r,t){r.uniform3iv(this.addr,t)}function sg(r,t){r.uniform4iv(this.addr,t)}function rg(r,t){r.uniform1uiv(this.addr,t)}function ag(r,t){r.uniform2uiv(this.addr,t)}function og(r,t){r.uniform3uiv(this.addr,t)}function lg(r,t){r.uniform4uiv(this.addr,t)}function cg(r,t,e){const n=this.cache,i=t.length,s=fa(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Ru,s[a])}function hg(r,t,e){const n=this.cache,i=t.length,s=fa(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Pu,s[a])}function ug(r,t,e){const n=this.cache,i=t.length,s=fa(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Lu,s[a])}function fg(r,t,e){const n=this.cache,i=t.length,s=fa(e,i);ve(n,s)||(r.uniform1iv(this.addr,s),Me(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Cu,s[a])}function dg(r){switch(r){case 5126:return Y0;case 35664:return K0;case 35665:return $0;case 35666:return Z0;case 35674:return J0;case 35675:return Q0;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}class pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}}class mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}}class gg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function Ec(r,t){r.seq.push(t),r.map[t.id]=t}function xg(r,t,e){const n=r.name,i=n.length;for(Xa.lastIndex=0;;){const s=Xa.exec(n),a=Xa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ec(e,c===void 0?new pg(o,r,t):new mg(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new gg(o),Ec(e,u)),e=u}}}class Kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);xg(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Ac(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const _g=37297;let vg=0;function Mg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Rc=new Dt;function yg(r){zt._getMatrix(Rc,zt.workingColorSpace,r);const t=`mat3( ${Rc.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(r)){case ca:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Cc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Mg(r.getShaderSource(t),a)}else return i}function bg(r,t){const e=yg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sg(r,t){let e;switch(t){case Zh:e="Linear";break;case Jh:e="Reinhard";break;case Qh:e="Cineon";break;case tu:e="ACESFilmic";break;case eu:e="AgX";break;case nu:e="Neutral";break;case Cf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rr=new I;function Tg(){zt.getLuminanceCoefficients(Rr);const r=Rr.x.toFixed(4),t=Rr.y.toFixed(4),e=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function Eg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ag(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Xs(r){return r!==""}function Pc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jo(r){return r.replace(Rg,Pg)}const Cg=new Map;function Pg(r,t){let e=Ft[t];if(e===void 0){const n=Cg.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jo(e)}const Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(r){return r.replace(Lg,Ig)}function Ig(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Dc(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Dg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===rl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function Ug(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case cs:case hs:t="ENVMAP_TYPE_CUBE";break;case oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ng(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case hs:t="ENVMAP_MODE_REFRACTION";break}return t}function Fg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case aa:t="ENVMAP_BLENDING_MULTIPLY";break;case Af:t="ENVMAP_BLENDING_MIX";break;case Rf:t="ENVMAP_BLENDING_ADD";break}return t}function Og(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bg(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Dg(e),c=Ug(e),h=Ng(e),u=Fg(e),f=Og(e),d=wg(e),g=Eg(s),x=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(m=[Dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[Dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Ft.tonemapping_pars_fragment:"",e.toneMapping!==hi?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Jo(a),a=Pc(a,e),a=Lc(a,e),o=Jo(o),o=Pc(o,e),o=Lc(o,e),a=Ic(a),o=Ic(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=y+m+a,M=y+p+o,L=Ac(i,i.VERTEX_SHADER,w),S=Ac(i,i.FRAGMENT_SHADER,M);i.attachShader(x,L),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(R){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(x).trim(),P=i.getShaderInfoLog(L).trim(),U=i.getShaderInfoLog(S).trim();let H=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,L,S);else{const X=Cc(i,L,"vertex"),k=Cc(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+X+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(P===""||U==="")&&(z=!1);z&&(R.diagnostics={runnable:H,programLog:D,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:p}})}i.deleteShader(L),i.deleteShader(S),A=new Kr(i,x),v=Ag(i,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,_g)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=S,this}let kg=0;class zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hg(t),e.set(t,n)),n}}class Hg{constructor(t){this.id=kg++,this.code=t,this.usedTimes=0}}function Vg(r,t,e,n,i,s,a){const o=new vu,l=new zg,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,_,R,D,P){const U=D.fog,H=P.geometry,z=v.isMeshStandardMaterial?D.environment:null,X=(v.isMeshStandardMaterial?e:t).get(v.envMap||z),k=X&&X.mapping===oa?X.image.height:null,J=g[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,mt=Q!==void 0?Q.length:0;let Ut=0;H.morphAttributes.position!==void 0&&(Ut=1),H.morphAttributes.normal!==void 0&&(Ut=2),H.morphAttributes.color!==void 0&&(Ut=3);let Yt,Y,nt,gt;if(J){const Zt=xn[J];Yt=Zt.vertexShader,Y=Zt.fragmentShader}else Yt=v.vertexShader,Y=v.fragmentShader,l.update(v),nt=l.getVertexShaderID(v),gt=l.getFragmentShaderID(v);const ot=r.getRenderTarget(),At=r.state.buffers.depth.getReversed(),Pt=P.isInstancedMesh===!0,Ot=P.isBatchedMesh===!0,fe=!!v.map,Wt=!!v.matcap,pe=!!X,B=!!v.aoMap,je=!!v.lightMap,Ht=!!v.bumpMap,Vt=!!v.normalMap,wt=!!v.displacementMap,oe=!!v.emissiveMap,Tt=!!v.metalnessMap,C=!!v.roughnessMap,b=v.anisotropy>0,V=v.clearcoat>0,$=v.dispersion>0,tt=v.iridescence>0,K=v.sheen>0,yt=v.transmission>0,lt=b&&!!v.anisotropyMap,ft=V&&!!v.clearcoatMap,Xt=V&&!!v.clearcoatNormalMap,et=V&&!!v.clearcoatRoughnessMap,dt=tt&&!!v.iridescenceMap,Et=tt&&!!v.iridescenceThicknessMap,Rt=K&&!!v.sheenColorMap,pt=K&&!!v.sheenRoughnessMap,Gt=!!v.specularMap,Nt=!!v.specularColorMap,se=!!v.specularIntensityMap,N=yt&&!!v.transmissionMap,at=yt&&!!v.thicknessMap,q=!!v.gradientMap,Z=!!v.alphaMap,ut=v.alphaTest>0,ct=!!v.alphaHash,Lt=!!v.extensions;let de=hi;v.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(de=r.toneMapping);const Ee={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Yt,fragmentShader:Y,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:gt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&P._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&P.instanceColor!==null,instancingMorph:Pt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?r.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Oe,alphaToCoverage:!!v.alphaToCoverage,map:fe,matcap:Wt,envMap:pe,envMapMode:pe&&X.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:je,bumpMap:Ht,normalMap:Vt,displacementMap:f&&wt,emissiveMap:oe,normalMapObjectSpace:Vt&&v.normalMapType===Nf,normalMapTangentSpace:Vt&&v.normalMapType===la,metalnessMap:Tt,roughnessMap:C,anisotropy:b,anisotropyMap:lt,clearcoat:V,clearcoatMap:ft,clearcoatNormalMap:Xt,clearcoatRoughnessMap:et,dispersion:$,iridescence:tt,iridescenceMap:dt,iridescenceThicknessMap:Et,sheen:K,sheenColorMap:Rt,sheenRoughnessMap:pt,specularMap:Gt,specularColorMap:Nt,specularIntensityMap:se,transmission:yt,transmissionMap:N,thicknessMap:at,gradientMap:q,opaque:v.transparent===!1&&v.blending===Ai&&v.alphaToCoverage===!1,alphaMap:Z,alphaTest:ut,alphaHash:ct,combine:v.combine,mapUv:fe&&x(v.map.channel),aoMapUv:B&&x(v.aoMap.channel),lightMapUv:je&&x(v.lightMap.channel),bumpMapUv:Ht&&x(v.bumpMap.channel),normalMapUv:Vt&&x(v.normalMap.channel),displacementMapUv:wt&&x(v.displacementMap.channel),emissiveMapUv:oe&&x(v.emissiveMap.channel),metalnessMapUv:Tt&&x(v.metalnessMap.channel),roughnessMapUv:C&&x(v.roughnessMap.channel),anisotropyMapUv:lt&&x(v.anisotropyMap.channel),clearcoatMapUv:ft&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(v.sheenRoughnessMap.channel),specularMapUv:Gt&&x(v.specularMap.channel),specularColorMapUv:Nt&&x(v.specularColorMap.channel),specularIntensityMapUv:se&&x(v.specularIntensityMap.channel),transmissionMapUv:N&&x(v.transmissionMap.channel),thicknessMapUv:at&&x(v.thicknessMap.channel),alphaMapUv:Z&&x(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Vt||b),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(fe||Z),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:P.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ut,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:de,decodeVideoTexture:fe&&v.map.isVideoTexture===!0&&zt.getTransfer(v.map.colorSpace)===Jt,decodeVideoTextureEmissive:oe&&v.emissiveMap.isVideoTexture===!0&&zt.getTransfer(v.emissiveMap.colorSpace)===Jt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===hn,flipSided:v.side===Ne,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Lt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&v.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(y(_,v),w(_,v),_.push(r.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function y(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function w(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){const _=g[v.type];let R;if(_){const D=xn[_];R=tr.clone(D.uniforms)}else R=v.uniforms;return R}function L(v,_){let R;for(let D=0,P=h.length;D<P;D++){const U=h[D];if(U.cacheKey===_){R=U,++R.usedTimes;break}}return R===void 0&&(R=new Bg(r,_,v,s),h.push(R)),R}function S(v){if(--v.usedTimes===0){const _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function T(v){l.remove(v)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function Gg(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Wg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Uc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Nc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,x,m){const p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Wg),n.length>1&&n.sort(f||Uc),i.length>1&&i.sort(f||Uc)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Xg(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Nc,r.set(n,[a])):i>=s.length?(a=new Nc,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function qg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new st};break;case"SpotLight":e={position:new I,direction:new I,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new st,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new st,groundColor:new st};break;case"RectAreaLight":e={color:new st,position:new I,halfWidth:new I,halfHeight:new I};break}return r[t.id]=e,e}}}function jg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Yg=0;function Kg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function $g(r){const t=new qg,e=jg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,s=new xt,a=new xt;function o(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,w=0,M=0,L=0,S=0,T=0;c.sort(Kg);for(let v=0,_=c.length;v<_;v++){const R=c[v],D=R.color,P=R.intensity,U=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*P,u+=D.g*P,f+=D.b*P;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],P);T++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,k=e.get(R);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(P),z.distance=U,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[x]=z;const X=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,X.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[x]=X.matrix,R.castShadow){const k=e.get(R);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=H,M++}x++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(D).multiplyScalar(P),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const X=R.shadow,k=e.get(R);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=z,g++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(P),z.groundColor.copy(R.groundColor).multiplyScalar(P),n.hemi[p]=z,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==w||A.numSpotShadows!==M||A.numSpotMaps!==L||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+L-S,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=w,A.numSpotShadows=M,A.numSpotMaps=L,A.numLightProbes=T,n.version=Yg++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const w=c[p];if(w.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(w.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(w.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(w.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Fc(r){const t=new $g(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Zg(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Fc(r),t.set(i,[o])):s>=a.length?(o=new Fc(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Jg extends nn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qg extends nn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`;function nx(r,t,e){let n=new pl;const i=new St,s=new St,a=new jt,o=new Jg({depthPacking:Uf}),l=new Qg,c={},h=e.maxTextureSize,u={[Hn]:Ne,[Ne]:Hn,[hn]:hn},f=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let p=this.type;this.render=function(S,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const v=r.getRenderTarget(),_=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Bn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const P=p!==Un&&this.type===Un,U=p===Un&&this.type!==Un;for(let H=0,z=S.length;H<z;H++){const X=S[H],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const J=k.getFrameExtents();if(i.multiply(J),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/J.x),i.x=s.x*J.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/J.y),i.y=s.y*J.y,k.mapSize.y=s.y)),k.map===null||P===!0||U===!0){const mt=this.type!==Un?{minFilter:Fe,magFilter:Fe}:{};k.map!==null&&k.map.dispose(),k.map=new en(i.x,i.y,mt),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}r.setRenderTarget(k.map),r.clear();const Q=k.getViewportCount();for(let mt=0;mt<Q;mt++){const Ut=k.getViewport(mt);a.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),D.viewport(a),k.updateMatrices(X,mt),n=k.getFrustum(),M(T,A,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===Un&&y(k,A),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(v,_,R)};function y(S,T){const A=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new en(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(T,null,A,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(T,null,A,d,x,null)}function w(S,T,A,v){let _=null;const R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)_=R;else if(_=A.isPointLight===!0?l:o,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=_.uuid,P=T.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let H=U[P];H===void 0&&(H=_.clone(),U[P]=H,T.addEventListener("dispose",L)),_=H}if(_.visible=T.visible,_.wireframe=T.wireframe,v===Un?_.side=T.shadowSide!==null?T.shadowSide:T.side:_.side=T.shadowSide!==null?T.shadowSide:u[T.side],_.alphaMap=T.alphaMap,_.alphaTest=T.alphaTest,_.map=T.map,_.clipShadows=T.clipShadows,_.clippingPlanes=T.clippingPlanes,_.clipIntersection=T.clipIntersection,_.displacementMap=T.displacementMap,_.displacementScale=T.displacementScale,_.displacementBias=T.displacementBias,_.wireframeLinewidth=T.wireframeLinewidth,_.linewidth=T.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=r.properties.get(_);D.light=A}return _}function M(S,T,A,v,_){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Un)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const P=t.update(S),U=S.material;if(Array.isArray(U)){const H=P.groups;for(let z=0,X=H.length;z<X;z++){const k=H[z],J=U[k.materialIndex];if(J&&J.visible){const Q=w(S,J,v,_);S.onBeforeShadow(r,S,T,A,P,Q,k),r.renderBufferDirect(A,null,P,Q,S,k),S.onAfterShadow(r,S,T,A,P,Q,k)}}}else if(U.visible){const H=w(S,U,v,_);S.onBeforeShadow(r,S,T,A,P,H,null),r.renderBufferDirect(A,null,P,H,S,null),S.onAfterShadow(r,S,T,A,P,H,null)}}const D=S.children;for(let P=0,U=D.length;P<U;P++)M(D[P],T,A,v,_)}function L(S){S.target.removeEventListener("dispose",L);for(const A in c){const v=c[A],_=S.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}const ix={[mo]:go,[xo]:Mo,[_o]:yo,[ls]:vo,[go]:mo,[Mo]:xo,[yo]:_o,[vo]:ls};function sx(r,t){function e(){let N=!1;const at=new jt;let q=null;const Z=new jt(0,0,0,0);return{setMask:function(ut){q!==ut&&!N&&(r.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){N=ut},setClear:function(ut,ct,Lt,de,Ee){Ee===!0&&(ut*=de,ct*=de,Lt*=de),at.set(ut,ct,Lt,de),Z.equals(at)===!1&&(r.clearColor(ut,ct,Lt,de),Z.copy(at))},reset:function(){N=!1,q=null,Z.set(-1,0,0,0)}}}function n(){let N=!1,at=!1,q=null,Z=null,ut=null;return{setReversed:function(ct){if(at!==ct){const Lt=t.get("EXT_clip_control");at?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const de=ut;ut=null,this.setClear(de)}at=ct},getReversed:function(){return at},setTest:function(ct){ct?ot(r.DEPTH_TEST):At(r.DEPTH_TEST)},setMask:function(ct){q!==ct&&!N&&(r.depthMask(ct),q=ct)},setFunc:function(ct){if(at&&(ct=ix[ct]),Z!==ct){switch(ct){case mo:r.depthFunc(r.NEVER);break;case go:r.depthFunc(r.ALWAYS);break;case xo:r.depthFunc(r.LESS);break;case ls:r.depthFunc(r.LEQUAL);break;case _o:r.depthFunc(r.EQUAL);break;case vo:r.depthFunc(r.GEQUAL);break;case Mo:r.depthFunc(r.GREATER);break;case yo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Z=ct}},setLocked:function(ct){N=ct},setClear:function(ct){ut!==ct&&(at&&(ct=1-ct),r.clearDepth(ct),ut=ct)},reset:function(){N=!1,q=null,Z=null,ut=null,at=!1}}}function i(){let N=!1,at=null,q=null,Z=null,ut=null,ct=null,Lt=null,de=null,Ee=null;return{setTest:function(Zt){N||(Zt?ot(r.STENCIL_TEST):At(r.STENCIL_TEST))},setMask:function(Zt){at!==Zt&&!N&&(r.stencilMask(Zt),at=Zt)},setFunc:function(Zt,sn,Sn){(q!==Zt||Z!==sn||ut!==Sn)&&(r.stencilFunc(Zt,sn,Sn),q=Zt,Z=sn,ut=Sn)},setOp:function(Zt,sn,Sn){(ct!==Zt||Lt!==sn||de!==Sn)&&(r.stencilOp(Zt,sn,Sn),ct=Zt,Lt=sn,de=Sn)},setLocked:function(Zt){N=Zt},setClear:function(Zt){Ee!==Zt&&(r.clearStencil(Zt),Ee=Zt)},reset:function(){N=!1,at=null,q=null,Z=null,ut=null,ct=null,Lt=null,de=null,Ee=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,w=null,M=null,L=null,S=null,T=new st(0,0,0),A=0,v=!1,_=null,R=null,D=null,P=null,U=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=X>=2);let J=null,Q={};const mt=r.getParameter(r.SCISSOR_BOX),Ut=r.getParameter(r.VIEWPORT),Yt=new jt().fromArray(mt),Y=new jt().fromArray(Ut);function nt(N,at,q,Z){const ut=new Uint8Array(4),ct=r.createTexture();r.bindTexture(N,ct),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Lt=0;Lt<q;Lt++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(at,0,r.RGBA,1,1,Z,0,r.RGBA,r.UNSIGNED_BYTE,ut):r.texImage2D(at+Lt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ut);return ct}const gt={};gt[r.TEXTURE_2D]=nt(r.TEXTURE_2D,r.TEXTURE_2D,1),gt[r.TEXTURE_CUBE_MAP]=nt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[r.TEXTURE_2D_ARRAY]=nt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),gt[r.TEXTURE_3D]=nt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(r.DEPTH_TEST),a.setFunc(ls),Ht(!1),Vt(Ol),ot(r.CULL_FACE),B(Bn);function ot(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function At(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Pt(N,at){return u[N]!==at?(r.bindFramebuffer(N,at),u[N]=at,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=at),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=at),!0):!1}function Ot(N,at){let q=d,Z=!1;if(N){q=f.get(at),q===void 0&&(q=[],f.set(at,q));const ut=N.textures;if(q.length!==ut.length||q[0]!==r.COLOR_ATTACHMENT0){for(let ct=0,Lt=ut.length;ct<Lt;ct++)q[ct]=r.COLOR_ATTACHMENT0+ct;q.length=ut.length,Z=!0}}else q[0]!==r.BACK&&(q[0]=r.BACK,Z=!0);Z&&r.drawBuffers(q)}function fe(N){return g!==N?(r.useProgram(N),g=N,!0):!1}const Wt={[Ti]:r.FUNC_ADD,[hf]:r.FUNC_SUBTRACT,[uf]:r.FUNC_REVERSE_SUBTRACT};Wt[ff]=r.MIN,Wt[df]=r.MAX;const pe={[pf]:r.ZERO,[mf]:r.ONE,[gf]:r.SRC_COLOR,[fo]:r.SRC_ALPHA,[bf]:r.SRC_ALPHA_SATURATE,[Mf]:r.DST_COLOR,[_f]:r.DST_ALPHA,[xf]:r.ONE_MINUS_SRC_COLOR,[po]:r.ONE_MINUS_SRC_ALPHA,[yf]:r.ONE_MINUS_DST_COLOR,[vf]:r.ONE_MINUS_DST_ALPHA,[Sf]:r.CONSTANT_COLOR,[Tf]:r.ONE_MINUS_CONSTANT_COLOR,[wf]:r.CONSTANT_ALPHA,[Ef]:r.ONE_MINUS_CONSTANT_ALPHA};function B(N,at,q,Z,ut,ct,Lt,de,Ee,Zt){if(N===Bn){x===!0&&(At(r.BLEND),x=!1);return}if(x===!1&&(ot(r.BLEND),x=!0),N!==cf){if(N!==m||Zt!==v){if((p!==Ti||M!==Ti)&&(r.blendEquation(r.FUNC_ADD),p=Ti,M=Ti),Zt)switch(N){case Ai:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Pi:r.blendFunc(r.ONE,r.ONE);break;case Bl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case kl:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ai:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Pi:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Bl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case kl:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,w=null,L=null,S=null,T.set(0,0,0),A=0,m=N,v=Zt}return}ut=ut||at,ct=ct||q,Lt=Lt||Z,(at!==p||ut!==M)&&(r.blendEquationSeparate(Wt[at],Wt[ut]),p=at,M=ut),(q!==y||Z!==w||ct!==L||Lt!==S)&&(r.blendFuncSeparate(pe[q],pe[Z],pe[ct],pe[Lt]),y=q,w=Z,L=ct,S=Lt),(de.equals(T)===!1||Ee!==A)&&(r.blendColor(de.r,de.g,de.b,Ee),T.copy(de),A=Ee),m=N,v=!1}function je(N,at){N.side===hn?At(r.CULL_FACE):ot(r.CULL_FACE);let q=N.side===Ne;at&&(q=!q),Ht(q),N.blending===Ai&&N.transparent===!1?B(Bn):B(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const Z=N.stencilWrite;o.setTest(Z),Z&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):At(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(N){_!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),_=N)}function Vt(N){N!==of?(ot(r.CULL_FACE),N!==R&&(N===Ol?r.cullFace(r.BACK):N===lf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):At(r.CULL_FACE),R=N}function wt(N){N!==D&&(z&&r.lineWidth(N),D=N)}function oe(N,at,q){N?(ot(r.POLYGON_OFFSET_FILL),(P!==at||U!==q)&&(r.polygonOffset(at,q),P=at,U=q)):At(r.POLYGON_OFFSET_FILL)}function Tt(N){N?ot(r.SCISSOR_TEST):At(r.SCISSOR_TEST)}function C(N){N===void 0&&(N=r.TEXTURE0+H-1),J!==N&&(r.activeTexture(N),J=N)}function b(N,at,q){q===void 0&&(J===null?q=r.TEXTURE0+H-1:q=J);let Z=Q[q];Z===void 0&&(Z={type:void 0,texture:void 0},Q[q]=Z),(Z.type!==N||Z.texture!==at)&&(J!==q&&(r.activeTexture(q),J=q),r.bindTexture(N,at||gt[N]),Z.type=N,Z.texture=at)}function V(){const N=Q[J];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(N){Yt.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),Yt.copy(N))}function pt(N){Y.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function Gt(N,at){let q=c.get(at);q===void 0&&(q=new WeakMap,c.set(at,q));let Z=q.get(N);Z===void 0&&(Z=r.getUniformBlockIndex(at,N.name),q.set(N,Z))}function Nt(N,at){const Z=c.get(at).get(N);l.get(at)!==Z&&(r.uniformBlockBinding(at,Z,N.__bindingPointIndex),l.set(at,Z))}function se(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},J=null,Q={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,w=null,M=null,L=null,S=null,T=new st(0,0,0),A=0,v=!1,_=null,R=null,D=null,P=null,U=null,Yt.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ot,disable:At,bindFramebuffer:Pt,drawBuffers:Ot,useProgram:fe,setBlending:B,setMaterial:je,setFlipSided:Ht,setCullFace:Vt,setLineWidth:wt,setPolygonOffset:oe,setScissorTest:Tt,activeTexture:C,bindTexture:b,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:dt,texImage3D:Et,updateUBOMapping:Gt,uniformBlockBinding:Nt,texStorage2D:Xt,texStorage3D:et,texSubImage2D:K,texSubImage3D:yt,compressedTexSubImage2D:lt,compressedTexSubImage3D:ft,scissor:Rt,viewport:pt,reset:se}}function Oc(r,t,e,n){const i=rx(n);switch(e){case lu:return r*t;case hu:return r*t;case uu:return r*t*2;case cl:return r*t/i.components*i.byteLength;case hl:return r*t/i.components*i.byteLength;case fu:return r*t*2/i.components*i.byteLength;case ul:return r*t*2/i.components*i.byteLength;case cu:return r*t*3/i.components*i.byteLength;case Qe:return r*t*4/i.components*i.byteLength;case fl:return r*t*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case qr:case jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case wo:case Ao:return Math.max(r,16)*Math.max(t,8)/4;case To:case Eo:return Math.max(r,8)*Math.max(t,8)/2;case Ro:case Co:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Do:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ko:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Yr:case Xo:case qo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case du:case jo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Yo:case Ko:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rx(r){switch(r){case Vn:case ru:return{byteLength:1,components:1};case $s:case au:case vn:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case Li:case al:case dn:return{byteLength:4,components:1};case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function ax(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return d?new OffscreenCanvas(C,b):Qs("canvas")}function x(C,b,V){let $=1;const tt=Tt(C);if((tt.width>V||tt.height>V)&&($=V/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor($*tt.width),yt=Math.floor($*tt.height);u===void 0&&(u=g(K,yt));const lt=b?g(K,yt):u;return lt.width=K,lt.height=yt,lt.getContext("2d").drawImage(C,0,0,K,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+yt+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(C,b,V,$,tt=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=b;if(b===r.RED&&(V===r.FLOAT&&(K=r.R32F),V===r.HALF_FLOAT&&(K=r.R16F),V===r.UNSIGNED_BYTE&&(K=r.R8)),b===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.R8UI),V===r.UNSIGNED_SHORT&&(K=r.R16UI),V===r.UNSIGNED_INT&&(K=r.R32UI),V===r.BYTE&&(K=r.R8I),V===r.SHORT&&(K=r.R16I),V===r.INT&&(K=r.R32I)),b===r.RG&&(V===r.FLOAT&&(K=r.RG32F),V===r.HALF_FLOAT&&(K=r.RG16F),V===r.UNSIGNED_BYTE&&(K=r.RG8)),b===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RG8UI),V===r.UNSIGNED_SHORT&&(K=r.RG16UI),V===r.UNSIGNED_INT&&(K=r.RG32UI),V===r.BYTE&&(K=r.RG8I),V===r.SHORT&&(K=r.RG16I),V===r.INT&&(K=r.RG32I)),b===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGB8UI),V===r.UNSIGNED_SHORT&&(K=r.RGB16UI),V===r.UNSIGNED_INT&&(K=r.RGB32UI),V===r.BYTE&&(K=r.RGB8I),V===r.SHORT&&(K=r.RGB16I),V===r.INT&&(K=r.RGB32I)),b===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),V===r.UNSIGNED_INT&&(K=r.RGBA32UI),V===r.BYTE&&(K=r.RGBA8I),V===r.SHORT&&(K=r.RGBA16I),V===r.INT&&(K=r.RGBA32I)),b===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),b===r.RGBA){const yt=tt?ca:zt.getTransfer($);V===r.FLOAT&&(K=r.RGBA32F),V===r.HALF_FLOAT&&(K=r.RGBA16F),V===r.UNSIGNED_BYTE&&(K=yt===Jt?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(C,b){let V;return C?b===null||b===Li||b===fs?V=r.DEPTH24_STENCIL8:b===dn?V=r.DEPTH32F_STENCIL8:b===$s&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Li||b===fs?V=r.DEPTH_COMPONENT24:b===dn?V=r.DEPTH_COMPONENT32F:b===$s&&(V=r.DEPTH_COMPONENT16),V}function L(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fe&&C.minFilter!==Ge?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function S(C){const b=C.target;b.removeEventListener("dispose",S),A(b),b.isVideoTexture&&h.delete(b)}function T(C){const b=C.target;b.removeEventListener("dispose",T),_(b)}function A(C){const b=n.get(C);if(b.__webglInit===void 0)return;const V=C.source,$=f.get(V);if($){const tt=$[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&v(C),Object.keys($).length===0&&f.delete(V)}n.remove(C)}function v(C){const b=n.get(C);r.deleteTexture(b.__webglTexture);const V=C.source,$=f.get(V);delete $[b.__cacheKey],a.memory.textures--}function _(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let tt=0;tt<b.__webglFramebuffer[$].length;tt++)r.deleteFramebuffer(b.__webglFramebuffer[$][tt]);else r.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)r.deleteFramebuffer(b.__webglFramebuffer[$]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=C.textures;for(let $=0,tt=V.length;$<tt;$++){const K=n.get(V[$]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(V[$])}n.remove(C)}let R=0;function D(){R=0}function P(){const C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function U(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function H(C,b){const V=n.get(C);if(C.isVideoTexture&&wt(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,C,b);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+b)}function z(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+b)}function X(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,b);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+b)}function k(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){nt(V,C,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+b)}const J={[us]:r.REPEAT,[oi]:r.CLAMP_TO_EDGE,[Zr]:r.MIRRORED_REPEAT},Q={[Fe]:r.NEAREST,[su]:r.NEAREST_MIPMAP_NEAREST,[Gs]:r.NEAREST_MIPMAP_LINEAR,[Ge]:r.LINEAR,[Gr]:r.LINEAR_MIPMAP_NEAREST,[Fn]:r.LINEAR_MIPMAP_LINEAR},mt={[Ff]:r.NEVER,[Vf]:r.ALWAYS,[Of]:r.LESS,[mu]:r.LEQUAL,[Bf]:r.EQUAL,[Hf]:r.GEQUAL,[kf]:r.GREATER,[zf]:r.NOTEQUAL};function Ut(C,b){if(b.type===dn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ge||b.magFilter===Gr||b.magFilter===Gs||b.magFilter===Fn||b.minFilter===Ge||b.minFilter===Gr||b.minFilter===Gs||b.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,J[b.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,J[b.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,J[b.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,Q[b.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,Q[b.minFilter]),b.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fe||b.minFilter!==Gs&&b.minFilter!==Fn||b.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Yt(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",S));const $=b.source;let tt=f.get($);tt===void 0&&(tt={},f.set($,tt));const K=U(b);if(K!==C.__cacheKey){tt[K]===void 0&&(tt[K]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[K].usedTimes++;const yt=tt[C.__cacheKey];yt!==void 0&&(tt[C.__cacheKey].usedTimes--,yt.usedTimes===0&&v(b)),C.__cacheKey=K,C.__webglTexture=tt[K].texture}return V}function Y(C,b,V){let $=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=r.TEXTURE_3D);const tt=Yt(C,b),K=b.source;e.bindTexture($,C.__webglTexture,r.TEXTURE0+V);const yt=n.get(K);if(K.version!==yt.__version||tt===!0){e.activeTexture(r.TEXTURE0+V);const lt=zt.getPrimaries(zt.workingColorSpace),ft=b.colorSpace===ai?null:zt.getPrimaries(b.colorSpace),Xt=b.colorSpace===ai||lt===ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let et=x(b.image,!1,i.maxTextureSize);et=oe(b,et);const dt=s.convert(b.format,b.colorSpace),Et=s.convert(b.type);let Rt=w(b.internalFormat,dt,Et,b.colorSpace,b.isVideoTexture);Ut($,b);let pt;const Gt=b.mipmaps,Nt=b.isVideoTexture!==!0,se=yt.__version===void 0||tt===!0,N=K.dataReady,at=L(b,et);if(b.isDepthTexture)Rt=M(b.format===ds,b.type),se&&(Nt?e.texStorage2D(r.TEXTURE_2D,1,Rt,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,Rt,et.width,et.height,0,dt,Et,null));else if(b.isDataTexture)if(Gt.length>0){Nt&&se&&e.texStorage2D(r.TEXTURE_2D,at,Rt,Gt[0].width,Gt[0].height);for(let q=0,Z=Gt.length;q<Z;q++)pt=Gt[q],Nt?N&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,pt.width,pt.height,dt,Et,pt.data):e.texImage2D(r.TEXTURE_2D,q,Rt,pt.width,pt.height,0,dt,Et,pt.data);b.generateMipmaps=!1}else Nt?(se&&e.texStorage2D(r.TEXTURE_2D,at,Rt,et.width,et.height),N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,et.width,et.height,dt,Et,et.data)):e.texImage2D(r.TEXTURE_2D,0,Rt,et.width,et.height,0,dt,Et,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Nt&&se&&e.texStorage3D(r.TEXTURE_2D_ARRAY,at,Rt,Gt[0].width,Gt[0].height,et.depth);for(let q=0,Z=Gt.length;q<Z;q++)if(pt=Gt[q],b.format!==Qe)if(dt!==null)if(Nt){if(N)if(b.layerUpdates.size>0){const ut=Oc(pt.width,pt.height,b.format,b.type);for(const ct of b.layerUpdates){const Lt=pt.data.subarray(ct*ut/pt.data.BYTES_PER_ELEMENT,(ct+1)*ut/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,ct,pt.width,pt.height,1,dt,Lt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,pt.width,pt.height,et.depth,dt,pt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,q,Rt,pt.width,pt.height,et.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?N&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,q,0,0,0,pt.width,pt.height,et.depth,dt,Et,pt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,q,Rt,pt.width,pt.height,et.depth,0,dt,Et,pt.data)}else{Nt&&se&&e.texStorage2D(r.TEXTURE_2D,at,Rt,Gt[0].width,Gt[0].height);for(let q=0,Z=Gt.length;q<Z;q++)pt=Gt[q],b.format!==Qe?dt!==null?Nt?N&&e.compressedTexSubImage2D(r.TEXTURE_2D,q,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(r.TEXTURE_2D,q,Rt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?N&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,pt.width,pt.height,dt,Et,pt.data):e.texImage2D(r.TEXTURE_2D,q,Rt,pt.width,pt.height,0,dt,Et,pt.data)}else if(b.isDataArrayTexture)if(Nt){if(se&&e.texStorage3D(r.TEXTURE_2D_ARRAY,at,Rt,et.width,et.height,et.depth),N)if(b.layerUpdates.size>0){const q=Oc(et.width,et.height,b.format,b.type);for(const Z of b.layerUpdates){const ut=et.data.subarray(Z*q/et.data.BYTES_PER_ELEMENT,(Z+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Z,et.width,et.height,1,dt,Et,ut)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,dt,Et,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Rt,et.width,et.height,et.depth,0,dt,Et,et.data);else if(b.isData3DTexture)Nt?(se&&e.texStorage3D(r.TEXTURE_3D,at,Rt,et.width,et.height,et.depth),N&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,dt,Et,et.data)):e.texImage3D(r.TEXTURE_3D,0,Rt,et.width,et.height,et.depth,0,dt,Et,et.data);else if(b.isFramebufferTexture){if(se)if(Nt)e.texStorage2D(r.TEXTURE_2D,at,Rt,et.width,et.height);else{let q=et.width,Z=et.height;for(let ut=0;ut<at;ut++)e.texImage2D(r.TEXTURE_2D,ut,Rt,q,Z,0,dt,Et,null),q>>=1,Z>>=1}}else if(Gt.length>0){if(Nt&&se){const q=Tt(Gt[0]);e.texStorage2D(r.TEXTURE_2D,at,Rt,q.width,q.height)}for(let q=0,Z=Gt.length;q<Z;q++)pt=Gt[q],Nt?N&&e.texSubImage2D(r.TEXTURE_2D,q,0,0,dt,Et,pt):e.texImage2D(r.TEXTURE_2D,q,Rt,dt,Et,pt);b.generateMipmaps=!1}else if(Nt){if(se){const q=Tt(et);e.texStorage2D(r.TEXTURE_2D,at,Rt,q.width,q.height)}N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,Et,et)}else e.texImage2D(r.TEXTURE_2D,0,Rt,dt,Et,et);m(b)&&p($),yt.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function nt(C,b,V){if(b.image.length!==6)return;const $=Yt(C,b),tt=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+V);const K=n.get(tt);if(tt.version!==K.__version||$===!0){e.activeTexture(r.TEXTURE0+V);const yt=zt.getPrimaries(zt.workingColorSpace),lt=b.colorSpace===ai?null:zt.getPrimaries(b.colorSpace),ft=b.colorSpace===ai||yt===lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Xt=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,dt=[];for(let Z=0;Z<6;Z++)!Xt&&!et?dt[Z]=x(b.image[Z],!0,i.maxCubemapSize):dt[Z]=et?b.image[Z].image:b.image[Z],dt[Z]=oe(b,dt[Z]);const Et=dt[0],Rt=s.convert(b.format,b.colorSpace),pt=s.convert(b.type),Gt=w(b.internalFormat,Rt,pt,b.colorSpace),Nt=b.isVideoTexture!==!0,se=K.__version===void 0||$===!0,N=tt.dataReady;let at=L(b,Et);Ut(r.TEXTURE_CUBE_MAP,b);let q;if(Xt){Nt&&se&&e.texStorage2D(r.TEXTURE_CUBE_MAP,at,Gt,Et.width,Et.height);for(let Z=0;Z<6;Z++){q=dt[Z].mipmaps;for(let ut=0;ut<q.length;ut++){const ct=q[ut];b.format!==Qe?Rt!==null?Nt?N&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,0,0,ct.width,ct.height,Rt,ct.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,Gt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,0,0,ct.width,ct.height,Rt,pt,ct.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,Gt,ct.width,ct.height,0,Rt,pt,ct.data)}}}else{if(q=b.mipmaps,Nt&&se){q.length>0&&at++;const Z=Tt(dt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,at,Gt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(et){Nt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,dt[Z].width,dt[Z].height,Rt,pt,dt[Z].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,dt[Z].width,dt[Z].height,0,Rt,pt,dt[Z].data);for(let ut=0;ut<q.length;ut++){const Lt=q[ut].image[Z].image;Nt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,0,0,Lt.width,Lt.height,Rt,pt,Lt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,Gt,Lt.width,Lt.height,0,Rt,pt,Lt.data)}}else{Nt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Rt,pt,dt[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,Rt,pt,dt[Z]);for(let ut=0;ut<q.length;ut++){const ct=q[ut];Nt?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,0,0,Rt,pt,ct.image[Z]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,Gt,Rt,pt,ct.image[Z])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),K.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function gt(C,b,V,$,tt,K){const yt=s.convert(V.format,V.colorSpace),lt=s.convert(V.type),ft=w(V.internalFormat,yt,lt,V.colorSpace),Xt=n.get(b),et=n.get(V);if(et.__renderTarget=b,!Xt.__hasExternalTextures){const dt=Math.max(1,b.width>>K),Et=Math.max(1,b.height>>K);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,ft,dt,Et,b.depth,0,yt,lt,null):e.texImage2D(tt,K,ft,dt,Et,0,yt,lt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),Vt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,tt,et.__webglTexture,0,Ht(b)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,tt,et.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(C,b,V){if(r.bindRenderbuffer(r.RENDERBUFFER,C),b.depthBuffer){const $=b.depthTexture,tt=$&&$.isDepthTexture?$.type:null,K=M(b.stencilBuffer,tt),yt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=Ht(b);Vt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt,K,b.width,b.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,K,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,K,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,C)}else{const $=b.textures;for(let tt=0;tt<$.length;tt++){const K=$[tt],yt=s.convert(K.format,K.colorSpace),lt=s.convert(K.type),ft=w(K.internalFormat,yt,lt,K.colorSpace),Xt=Ht(b);V&&Vt(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xt,ft,b.width,b.height):Vt(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xt,ft,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ft,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function At(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);const tt=$.__webglTexture,K=Ht(b);if(b.depthTexture.format===is)Vt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(b.depthTexture.format===ds)Vt(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Pt(C){const b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=$}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");At(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=r.createRenderbuffer(),ot(b.__webglDepthbuffer[$],C,!1);else{const tt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),ot(b.__webglDepthbuffer,C,!1);else{const $=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(C,b,V){const $=n.get(C);b!==void 0&&gt($.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Pt(C)}function fe(C){const b=C.texture,V=n.get(C),$=n.get(b);C.addEventListener("dispose",T);const tt=C.textures,K=C.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=b.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let ft=0;ft<b.mipmaps.length;ft++)V.__webglFramebuffer[lt][ft]=r.createFramebuffer()}else V.__webglFramebuffer[lt]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)V.__webglFramebuffer[lt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(yt)for(let lt=0,ft=tt.length;lt<ft;lt++){const Xt=n.get(tt[lt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&Vt(C)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){const ft=tt[lt];V.__webglColorRenderbuffer[lt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);const Xt=s.convert(ft.format,ft.colorSpace),et=s.convert(ft.type),dt=w(ft.internalFormat,Xt,et,ft.colorSpace,C.isXRRenderTarget===!0),Et=Ht(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Et,dt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+lt,r.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Ut(r.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)gt(V.__webglFramebuffer[lt][ft],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else gt(V.__webglFramebuffer[lt],C,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let lt=0,ft=tt.length;lt<ft;lt++){const Xt=tt[lt],et=n.get(Xt);e.bindTexture(r.TEXTURE_2D,et.__webglTexture),Ut(r.TEXTURE_2D,Xt),gt(V.__webglFramebuffer,C,Xt,r.COLOR_ATTACHMENT0+lt,r.TEXTURE_2D,0),m(Xt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let lt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Ut(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)gt(V.__webglFramebuffer[ft],C,b,r.COLOR_ATTACHMENT0,lt,ft);else gt(V.__webglFramebuffer,C,b,r.COLOR_ATTACHMENT0,lt,0);m(b)&&p(lt),e.unbindTexture()}C.depthBuffer&&Pt(C)}function Wt(C){const b=C.textures;for(let V=0,$=b.length;V<$;V++){const tt=b[V];if(m(tt)){const K=y(C),yt=n.get(tt).__webglTexture;e.bindTexture(K,yt),p(K),e.unbindTexture()}}}const pe=[],B=[];function je(C){if(C.samples>0){if(Vt(C)===!1){const b=C.textures,V=C.width,$=C.height;let tt=r.COLOR_BUFFER_BIT;const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=n.get(C),lt=b.length>1;if(lt)for(let ft=0;ft<b.length;ft++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),lt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const Xt=n.get(b[ft]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Xt,0)}r.blitFramebuffer(0,0,V,$,0,0,V,$,tt,r.NEAREST),l===!0&&(pe.length=0,B.length=0,pe.push(r.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&(pe.push(K),B.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,B)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),lt)for(let ft=0;ft<b.length;ft++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const Xt=n.get(b[ft]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,Xt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ht(C){return Math.min(i.maxSamples,C.samples)}function Vt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function oe(C,b){const V=C.colorSpace,$=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Oe&&V!==ai&&(zt.getTransfer(V)===Jt?($!==Qe||tt!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=Ot,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Vt}function ox(r,t){function e(n,i=ai){let s;const a=zt.getTransfer(i);if(n===Vn)return r.UNSIGNED_BYTE;if(n===ol)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ru)return r.BYTE;if(n===au)return r.SHORT;if(n===$s)return r.UNSIGNED_SHORT;if(n===al)return r.INT;if(n===Li)return r.UNSIGNED_INT;if(n===dn)return r.FLOAT;if(n===vn)return r.HALF_FLOAT;if(n===lu)return r.ALPHA;if(n===cu)return r.RGB;if(n===Qe)return r.RGBA;if(n===hu)return r.LUMINANCE;if(n===uu)return r.LUMINANCE_ALPHA;if(n===is)return r.DEPTH_COMPONENT;if(n===ds)return r.DEPTH_STENCIL;if(n===cl)return r.RED;if(n===hl)return r.RED_INTEGER;if(n===fu)return r.RG;if(n===ul)return r.RG_INTEGER;if(n===fl)return r.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===jr)if(a===Jt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===wo||n===Eo||n===Ao)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===To)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Co||n===Po)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ro||n===Co)return a===Jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Po)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Io||n===Do||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Ho||n===Vo||n===Go||n===Wo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Lo)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return a===Jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===Xo||n===qo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Yr)return a===Jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===du||n===jo||n===Yo||n===Ko)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class lx extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class We extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cx={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`;class fx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new _e,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Te({vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dx extends ys{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const x=new fx,m=e.getContextAttributes();let p=null,y=null;const w=[],M=[],L=new St;let S=null;const T=new Ue;T.viewport=new jt;const A=new Ue;A.viewport=new jt;const v=[T,A],_=new lx;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=w[Y];return nt===void 0&&(nt=new qa,w[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=w[Y];return nt===void 0&&(nt=new qa,w[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=w[Y];return nt===void 0&&(nt=new qa,w[Y]=nt),nt.getHandSpace()};function P(Y){const nt=M.indexOf(Y.inputSource);if(nt===-1)return;const gt=w[nt];gt!==void 0&&(gt.update(Y.inputSource,Y.frame,c||a),gt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<w.length;Y++){const nt=M[Y];nt!==null&&(M[Y]=null,w[Y].disconnect(nt))}R=null,D=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,y=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new en(d.framebufferWidth,d.framebufferHeight,{format:Qe,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,gt=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?ds:is,gt=m.stencil?fs:Li);const At={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(At),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new en(f.textureWidth,f.textureHeight,{format:Qe,type:Vn,depthTexture:new Au(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(Y){for(let nt=0;nt<Y.removed.length;nt++){const gt=Y.removed[nt],ot=M.indexOf(gt);ot>=0&&(M[ot]=null,w[ot].disconnect(gt))}for(let nt=0;nt<Y.added.length;nt++){const gt=Y.added[nt];let ot=M.indexOf(gt);if(ot===-1){for(let Pt=0;Pt<w.length;Pt++)if(Pt>=M.length){M.push(gt),ot=Pt;break}else if(M[Pt]===null){M[Pt]=gt,ot=Pt;break}if(ot===-1)break}const At=w[ot];At&&At.connect(gt)}}const z=new I,X=new I;function k(Y,nt,gt){z.setFromMatrixPosition(nt.matrixWorld),X.setFromMatrixPosition(gt.matrixWorld);const ot=z.distanceTo(X),At=nt.projectionMatrix.elements,Pt=gt.projectionMatrix.elements,Ot=At[14]/(At[10]-1),fe=At[14]/(At[10]+1),Wt=(At[9]+1)/At[5],pe=(At[9]-1)/At[5],B=(At[8]-1)/At[0],je=(Pt[8]+1)/Pt[0],Ht=Ot*B,Vt=Ot*je,wt=ot/(-B+je),oe=wt*-B;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(oe),Y.translateZ(wt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Tt=Ot+wt,C=fe+wt,b=Ht-oe,V=Vt+(ot-oe),$=Wt*fe/C*Tt,tt=pe*fe/C*Tt;Y.projectionMatrix.makePerspective(b,V,$,tt,Tt,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let nt=Y.near,gt=Y.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),_.near=A.near=T.near=nt,_.far=A.far=T.far=gt,(R!==_.near||D!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,D=_.far),T.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,_.layers.mask=T.layers.mask|A.layers.mask;const ot=Y.parent,At=_.cameras;J(_,ot);for(let Pt=0;Pt<At.length;Pt++)J(At[Pt],ot);At.length===2?k(_,T,A):_.projectionMatrix.copy(T.projectionMatrix),Q(Y,_,ot)};function Q(Y,nt,gt){gt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(gt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ps*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let mt=null;function Ut(Y,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){const gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let ot=!1;gt.length!==_.cameras.length&&(_.cameras.length=0,ot=!0);for(let Pt=0;Pt<gt.length;Pt++){const Ot=gt[Pt];let fe=null;if(d!==null)fe=d.getViewport(Ot);else{const pe=u.getViewSubImage(f,Ot);fe=pe.viewport,Pt===0&&(t.setRenderTargetTextures(y,pe.colorTexture,f.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(y))}let Wt=v[Pt];Wt===void 0&&(Wt=new Ue,Wt.layers.enable(Pt),Wt.viewport=new jt,v[Pt]=Wt),Wt.matrix.fromArray(Ot.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ot.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(fe.x,fe.y,fe.width,fe.height),Pt===0&&(_.matrix.copy(Wt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ot===!0&&_.cameras.push(Wt)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")){const Pt=u.getDepthInformation(gt[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(t,Pt,i.renderState)}}for(let gt=0;gt<w.length;gt++){const ot=M[gt],At=w[gt];ot!==null&&At!==void 0&&At.update(ot,nt,c||a)}mt&&mt(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Yt=new Eu;Yt.setAnimationLoop(Ut),this.setAnimationLoop=function(Y){mt=Y},this.dispose=function(){}}}const _i=new ke,px=new xt;function mx(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Su(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,_i.copy(M),_i.x*=-1,_i.y*=-1,_i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(_i)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gx(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){const M=w.program;n.uniformBlockBinding(y,M)}function c(y,w){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));const L=w.program;n.updateUBOMapping(y,L);const S=t.render.frame;s[y.id]!==S&&(f(y),s[y.id]=S)}function h(y){const w=u();y.__bindingPointIndex=w;const M=r.createBuffer(),L=y.__size,S=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,L,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,M),M}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const w=i[y.id],M=y.uniforms,L=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let S=0,T=M.length;S<T;S++){const A=Array.isArray(M[S])?M[S]:[M[S]];for(let v=0,_=A.length;v<_;v++){const R=A[v];if(d(R,S,v,L)===!0){const D=R.__offset,P=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let H=0;H<P.length;H++){const z=P[H],X=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,D+U,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,w,M,L){const S=y.value,T=w+"_"+M;if(L[T]===void 0)return typeof S=="number"||typeof S=="boolean"?L[T]=S:L[T]=S.clone(),!0;{const A=L[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return L[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(y){const w=y.uniforms;let M=0;const L=16;for(let T=0,A=w.length;T<A;T++){const v=Array.isArray(w[T])?w[T]:[w[T]];for(let _=0,R=v.length;_<R;_++){const D=v[_],P=Array.isArray(D.value)?D.value:[D.value];for(let U=0,H=P.length;U<H;U++){const z=P[U],X=x(z),k=M%L,J=k%X.boundary,Q=k+J;M+=J,Q!==0&&L-Q<X.storage&&(M+=L-Q),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=X.storage}}}const S=M%L;return S>0&&(M+=L-S),y.__size=M,y.__cache={},this}function x(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function m(y){const w=y.target;w.removeEventListener("dispose",m);const M=a.indexOf(w.__bindingPointIndex);a.splice(M,1),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function p(){for(const y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class xx{constructor(t={}){const{canvas:e=ad(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=hi,this.toneMappingExposure=1;const M=this;let L=!1,S=0,T=0,A=null,v=-1,_=null;const R=new jt,D=new jt;let P=null;const U=new st(0);let H=0,z=e.width,X=e.height,k=1,J=null,Q=null;const mt=new jt(0,0,z,X),Ut=new jt(0,0,z,X);let Yt=!1;const Y=new pl;let nt=!1,gt=!1;const ot=new xt,At=new xt,Pt=new I,Ot=new jt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function pe(){return A===null?k:1}let B=n;function je(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sl}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ct,!1),B===null){const F="webgl2";if(B=je(F,E),B===null)throw je(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ht,Vt,wt,oe,Tt,C,b,V,$,tt,K,yt,lt,ft,Xt,et,dt,Et,Rt,pt,Gt,Nt,se,N;function at(){Ht=new b0(B),Ht.init(),Nt=new ox(B,Ht),Vt=new g0(B,Ht,t,Nt),wt=new sx(B,Ht),Vt.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),oe=new w0(B),Tt=new Gg,C=new ax(B,Ht,wt,Tt,Vt,Nt,oe),b=new _0(M),V=new y0(M),$=new Id(B),se=new p0(B,$),tt=new S0(B,$,oe,se),K=new A0(B,tt,$,oe),Rt=new E0(B,Vt,C),et=new x0(Tt),yt=new Vg(M,b,V,Ht,Vt,se,et),lt=new mx(M,Tt),ft=new Xg,Xt=new Zg(Ht),Et=new d0(M,b,V,wt,K,d,l),dt=new nx(M,K,Vt),N=new gx(B,oe,Vt,wt),pt=new m0(B,Ht,oe),Gt=new T0(B,Ht,oe),oe.programs=yt.programs,M.capabilities=Vt,M.extensions=Ht,M.properties=Tt,M.renderLists=ft,M.shadowMap=dt,M.state=wt,M.info=oe}at();const q=new dx(M,B);this.xr=q,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=Ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(z,X,!1))},this.getSize=function(E){return E.set(z,X)},this.setSize=function(E,F,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,X=F,e.width=Math.floor(E*k),e.height=Math.floor(F*k),G===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(z*k,X*k).floor()},this.setDrawingBufferSize=function(E,F,G){z=E,X=F,k=G,e.width=Math.floor(E*G),e.height=Math.floor(F*G),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(mt)},this.setViewport=function(E,F,G,W){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,F,G,W),wt.viewport(R.copy(mt).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(Ut)},this.setScissor=function(E,F,G,W){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,F,G,W),wt.scissor(D.copy(Ut).multiplyScalar(k).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(E){wt.setScissorTest(Yt=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(E=!0,F=!0,G=!0){let W=0;if(E){let O=!1;if(A!==null){const it=A.texture.format;O=it===fl||it===ul||it===hl}if(O){const it=A.texture.type,ht=it===Vn||it===Li||it===$s||it===fs||it===ol||it===ll,_t=Et.getClearColor(),vt=Et.getClearAlpha(),Ct=_t.r,It=_t.g,Mt=_t.b;ht?(g[0]=Ct,g[1]=It,g[2]=Mt,g[3]=vt,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=Ct,x[1]=It,x[2]=Mt,x[3]=vt,B.clearBufferiv(B.COLOR,0,x))}else W|=B.COLOR_BUFFER_BIT}F&&(W|=B.DEPTH_BUFFER_BIT),G&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),Xt.dispose(),Tt.dispose(),b.dispose(),V.dispose(),K.dispose(),se.dispose(),N.dispose(),yt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Cl),q.removeEventListener("sessionend",Pl),fi.stop()};function Z(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=oe.autoReset,F=dt.enabled,G=dt.autoUpdate,W=dt.needsUpdate,O=dt.type;at(),oe.autoReset=E,dt.enabled=F,dt.autoUpdate=G,dt.needsUpdate=W,dt.type=O}function ct(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Lt(E){const F=E.target;F.removeEventListener("dispose",Lt),de(F)}function de(E){Ee(E),Tt.remove(E)}function Ee(E){const F=Tt.get(E).programs;F!==void 0&&(F.forEach(function(G){yt.releaseProgram(G)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,G,W,O,it){F===null&&(F=fe);const ht=O.isMesh&&O.matrixWorld.determinant()<0,_t=sf(E,F,G,W,O);wt.setMaterial(W,ht);let vt=G.index,Ct=1;if(W.wireframe===!0){if(vt=tt.getWireframeAttribute(G),vt===void 0)return;Ct=2}const It=G.drawRange,Mt=G.attributes.position;let qt=It.start*Ct,re=(It.start+It.count)*Ct;it!==null&&(qt=Math.max(qt,it.start*Ct),re=Math.min(re,(it.start+it.count)*Ct)),vt!==null?(qt=Math.max(qt,0),re=Math.min(re,vt.count)):Mt!=null&&(qt=Math.max(qt,0),re=Math.min(re,Mt.count));const le=re-qt;if(le<0||le===1/0)return;se.setup(O,W,_t,G,vt);let Be,Kt=pt;if(vt!==null&&(Be=$.get(vt),Kt=Gt,Kt.setIndex(Be)),O.isMesh)W.wireframe===!0?(wt.setLineWidth(W.wireframeLinewidth*pe()),Kt.setMode(B.LINES)):Kt.setMode(B.TRIANGLES);else if(O.isLine){let bt=W.linewidth;bt===void 0&&(bt=1),wt.setLineWidth(bt*pe()),O.isLineSegments?Kt.setMode(B.LINES):O.isLineLoop?Kt.setMode(B.LINE_LOOP):Kt.setMode(B.LINE_STRIP)}else O.isPoints?Kt.setMode(B.POINTS):O.isSprite&&Kt.setMode(B.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Kt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Kt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const bt=O._multiDrawStarts,Tn=O._multiDrawCounts,$t=O._multiDrawCount,rn=vt?$.get(vt).bytesPerElement:1,Di=Tt.get(W).currentProgram.getUniforms();for(let ze=0;ze<$t;ze++)Di.setValue(B,"_gl_DrawID",ze),Kt.render(bt[ze]/rn,Tn[ze])}else if(O.isInstancedMesh)Kt.renderInstances(qt,le,O.count);else if(G.isInstancedBufferGeometry){const bt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Tn=Math.min(G.instanceCount,bt);Kt.renderInstances(qt,le,Tn)}else Kt.render(qt,le)};function Zt(E,F,G){E.transparent===!0&&E.side===hn&&E.forceSinglePass===!1?(E.side=Ne,E.needsUpdate=!0,lr(E,F,G),E.side=Hn,E.needsUpdate=!0,lr(E,F,G),E.side=hn):lr(E,F,G)}this.compile=function(E,F,G=null){G===null&&(G=E),p=Xt.get(G),p.init(F),w.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const W=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const it=O.material;if(it)if(Array.isArray(it))for(let ht=0;ht<it.length;ht++){const _t=it[ht];Zt(_t,G,O),W.add(_t)}else Zt(it,G,O),W.add(it)}),w.pop(),p=null,W},this.compileAsync=function(E,F,G=null){const W=this.compile(E,F,G);return new Promise(O=>{function it(){if(W.forEach(function(ht){Tt.get(ht).currentProgram.isReady()&&W.delete(ht)}),W.size===0){O(E);return}setTimeout(it,10)}Ht.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let sn=null;function Sn(E){sn&&sn(E)}function Cl(){fi.stop()}function Pl(){fi.start()}const fi=new Eu;fi.setAnimationLoop(Sn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(E){sn=E,q.setAnimationLoop(E),E===null?fi.stop():fi.start()},q.addEventListener("sessionstart",Cl),q.addEventListener("sessionend",Pl),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,F,A),p=Xt.get(E,w.length),p.init(F),w.push(p),At.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(At),gt=this.localClippingEnabled,nt=et.init(this.clippingPlanes,gt),m=ft.get(E,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){const it=M.xr.getDepthSensingMesh();it!==null&&_a(it,F,-1/0,M.sortObjects)}_a(E,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(J,Q),Wt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Wt&&Et.addToRenderList(m,E),this.info.render.frame++,nt===!0&&et.beginShadows();const G=p.state.shadowsArray;dt.render(G,E,F),nt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const it=F.cameras;if(O.length>0)for(let ht=0,_t=it.length;ht<_t;ht++){const vt=it[ht];Il(W,O,E,vt)}Wt&&Et.render(E);for(let ht=0,_t=it.length;ht<_t;ht++){const vt=it[ht];Ll(m,E,vt,vt.viewport)}}else O.length>0&&Il(W,O,E,F),Wt&&Et.render(E),Ll(m,E,F);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(M,E,F),se.resetDefaultState(),v=-1,_=null,w.pop(),w.length>0?(p=w[w.length-1],nt===!0&&et.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function _a(E,F,G,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){W&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);const ht=K.update(E),_t=E.material;_t.visible&&m.push(E,ht,_t,G,Ot.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const ht=K.update(E),_t=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ot.copy(ht.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(_t)){const vt=ht.groups;for(let Ct=0,It=vt.length;Ct<It;Ct++){const Mt=vt[Ct],qt=_t[Mt.materialIndex];qt&&qt.visible&&m.push(E,ht,qt,G,Ot.z,Mt)}}else _t.visible&&m.push(E,ht,_t,G,Ot.z,null)}}const it=E.children;for(let ht=0,_t=it.length;ht<_t;ht++)_a(it[ht],F,G,W)}function Ll(E,F,G,W){const O=E.opaque,it=E.transmissive,ht=E.transparent;p.setupLightsView(G),nt===!0&&et.setGlobalState(M.clippingPlanes,G),W&&wt.viewport(R.copy(W)),O.length>0&&or(O,F,G),it.length>0&&or(it,F,G),ht.length>0&&or(ht,F,G),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Il(E,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new en(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?vn:Vn,minFilter:Fn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));const it=p.state.transmissionRenderTarget[W.id],ht=W.viewport||R;it.setSize(ht.z,ht.w);const _t=M.getRenderTarget();M.setRenderTarget(it),M.getClearColor(U),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&Et.render(G);const vt=M.toneMapping;M.toneMapping=hi;const Ct=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),nt===!0&&et.setGlobalState(M.clippingPlanes,W),or(E,G,W),C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Mt=0,qt=F.length;Mt<qt;Mt++){const re=F[Mt],le=re.object,Be=re.geometry,Kt=re.material,bt=re.group;if(Kt.side===hn&&le.layers.test(W.layers)){const Tn=Kt.side;Kt.side=Ne,Kt.needsUpdate=!0,Dl(le,G,W,Be,Kt,bt),Kt.side=Tn,Kt.needsUpdate=!0,It=!0}}It===!0&&(C.updateMultisampleRenderTarget(it),C.updateRenderTargetMipmap(it))}M.setRenderTarget(_t),M.setClearColor(U,H),Ct!==void 0&&(W.viewport=Ct),M.toneMapping=vt}function or(E,F,G){const W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,it=E.length;O<it;O++){const ht=E[O],_t=ht.object,vt=ht.geometry,Ct=W===null?ht.material:W,It=ht.group;_t.layers.test(G.layers)&&Dl(_t,F,G,vt,Ct,It)}}function Dl(E,F,G,W,O,it){E.onBeforeRender(M,F,G,W,O,it),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(M,F,G,W,E,it),O.transparent===!0&&O.side===hn&&O.forceSinglePass===!1?(O.side=Ne,O.needsUpdate=!0,M.renderBufferDirect(G,F,W,O,E,it),O.side=Hn,O.needsUpdate=!0,M.renderBufferDirect(G,F,W,O,E,it),O.side=hn):M.renderBufferDirect(G,F,W,O,E,it),E.onAfterRender(M,F,G,W,O,it)}function lr(E,F,G){F.isScene!==!0&&(F=fe);const W=Tt.get(E),O=p.state.lights,it=p.state.shadowsArray,ht=O.state.version,_t=yt.getParameters(E,O.state,it,F,G),vt=yt.getProgramCacheKey(_t);let Ct=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?V:b).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",Lt),Ct=new Map,W.programs=Ct);let It=Ct.get(vt);if(It!==void 0){if(W.currentProgram===It&&W.lightsStateVersion===ht)return Nl(E,_t),It}else _t.uniforms=yt.getUniforms(E),E.onBeforeCompile(_t,M),It=yt.acquireProgram(_t,vt),Ct.set(vt,It),W.uniforms=_t.uniforms;const Mt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Mt.clippingPlanes=et.uniform),Nl(E,_t),W.needsLights=af(E),W.lightsStateVersion=ht,W.needsLights&&(Mt.ambientLightColor.value=O.state.ambient,Mt.lightProbe.value=O.state.probe,Mt.directionalLights.value=O.state.directional,Mt.directionalLightShadows.value=O.state.directionalShadow,Mt.spotLights.value=O.state.spot,Mt.spotLightShadows.value=O.state.spotShadow,Mt.rectAreaLights.value=O.state.rectArea,Mt.ltc_1.value=O.state.rectAreaLTC1,Mt.ltc_2.value=O.state.rectAreaLTC2,Mt.pointLights.value=O.state.point,Mt.pointLightShadows.value=O.state.pointShadow,Mt.hemisphereLights.value=O.state.hemi,Mt.directionalShadowMap.value=O.state.directionalShadowMap,Mt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Mt.spotShadowMap.value=O.state.spotShadowMap,Mt.spotLightMatrix.value=O.state.spotLightMatrix,Mt.spotLightMap.value=O.state.spotLightMap,Mt.pointShadowMap.value=O.state.pointShadowMap,Mt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=It,W.uniformsList=null,It}function Ul(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Kr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Nl(E,F){const G=Tt.get(E);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function sf(E,F,G,W,O){F.isScene!==!0&&(F=fe),C.resetTextureUnits();const it=F.fog,ht=W.isMeshStandardMaterial?F.environment:null,_t=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Oe,vt=(W.isMeshStandardMaterial?V:b).get(W.envMap||ht),Ct=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,It=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Mt=!!G.morphAttributes.position,qt=!!G.morphAttributes.normal,re=!!G.morphAttributes.color;let le=hi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(le=M.toneMapping);const Be=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Kt=Be!==void 0?Be.length:0,bt=Tt.get(W),Tn=p.state.lights;if(nt===!0&&(gt===!0||E!==_)){const Ye=E===_&&W.id===v;et.setState(W,E,Ye)}let $t=!1;W.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Tn.state.version||bt.outputColorSpace!==_t||O.isBatchedMesh&&bt.batching===!1||!O.isBatchedMesh&&bt.batching===!0||O.isBatchedMesh&&bt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&bt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&bt.instancing===!1||!O.isInstancedMesh&&bt.instancing===!0||O.isSkinnedMesh&&bt.skinning===!1||!O.isSkinnedMesh&&bt.skinning===!0||O.isInstancedMesh&&bt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&bt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&bt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&bt.instancingMorph===!1&&O.morphTexture!==null||bt.envMap!==vt||W.fog===!0&&bt.fog!==it||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==et.numPlanes||bt.numIntersection!==et.numIntersection)||bt.vertexAlphas!==Ct||bt.vertexTangents!==It||bt.morphTargets!==Mt||bt.morphNormals!==qt||bt.morphColors!==re||bt.toneMapping!==le||bt.morphTargetsCount!==Kt)&&($t=!0):($t=!0,bt.__version=W.version);let rn=bt.currentProgram;$t===!0&&(rn=lr(W,F,O));let Di=!1,ze=!1,As=!1;const ce=rn.getUniforms(),gn=bt.uniforms;if(wt.useProgram(rn.program)&&(Di=!0,ze=!0,As=!0),W.id!==v&&(v=W.id,ze=!0),Di||_!==E){wt.buffers.depth.getReversed()?(ot.copy(E.projectionMatrix),ld(ot),cd(ot),ce.setValue(B,"projectionMatrix",ot)):ce.setValue(B,"projectionMatrix",E.projectionMatrix),ce.setValue(B,"viewMatrix",E.matrixWorldInverse);const Xn=ce.map.cameraPosition;Xn!==void 0&&Xn.setValue(B,Pt.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&ce.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ce.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,ze=!0,As=!0)}if(O.isSkinnedMesh){ce.setOptional(B,O,"bindMatrix"),ce.setOptional(B,O,"bindMatrixInverse");const Ye=O.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),ce.setValue(B,"boneTexture",Ye.boneTexture,C))}O.isBatchedMesh&&(ce.setOptional(B,O,"batchingTexture"),ce.setValue(B,"batchingTexture",O._matricesTexture,C),ce.setOptional(B,O,"batchingIdTexture"),ce.setValue(B,"batchingIdTexture",O._indirectTexture,C),ce.setOptional(B,O,"batchingColorTexture"),O._colorsTexture!==null&&ce.setValue(B,"batchingColorTexture",O._colorsTexture,C));const Rs=G.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&Rt.update(O,G,rn),(ze||bt.receiveShadow!==O.receiveShadow)&&(bt.receiveShadow=O.receiveShadow,ce.setValue(B,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(gn.envMap.value=vt,gn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),ze&&(ce.setValue(B,"toneMappingExposure",M.toneMappingExposure),bt.needsLights&&rf(gn,As),it&&W.fog===!0&&lt.refreshFogUniforms(gn,it),lt.refreshMaterialUniforms(gn,W,k,X,p.state.transmissionRenderTarget[E.id]),Kr.upload(B,Ul(bt),gn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Kr.upload(B,Ul(bt),gn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ce.setValue(B,"center",O.center),ce.setValue(B,"modelViewMatrix",O.modelViewMatrix),ce.setValue(B,"normalMatrix",O.normalMatrix),ce.setValue(B,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ye=W.uniformsGroups;for(let Xn=0,qn=Ye.length;Xn<qn;Xn++){const Fl=Ye[Xn];N.update(Fl,rn),N.bind(Fl,rn)}}return rn}function rf(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function af(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,F,G){Tt.get(E.texture).__webglTexture=F,Tt.get(E.depthTexture).__webglTexture=G;const W=Tt.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const G=Tt.get(E);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,G=0){A=E,S=F,T=G;let W=!0,O=null,it=!1,ht=!1;if(E){const vt=Tt.get(E);if(vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(B.FRAMEBUFFER,null),W=!1;else if(vt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(vt.__hasExternalTextures)C.rebindTextures(E,Tt.get(E.texture).__webglTexture,Tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Mt=E.depthTexture;if(vt.__boundDepthTexture!==Mt){if(Mt!==null&&Tt.has(Mt)&&(E.width!==Mt.image.width||E.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ht=!0);const It=Tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(It[F])?O=It[F][G]:O=It[F],it=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?O=Tt.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?O=It[G]:O=It,R.copy(E.viewport),D.copy(E.scissor),P=E.scissorTest}else R.copy(mt).multiplyScalar(k).floor(),D.copy(Ut).multiplyScalar(k).floor(),P=Yt;if(wt.bindFramebuffer(B.FRAMEBUFFER,O)&&W&&wt.drawBuffers(E,O),wt.viewport(R),wt.scissor(D),wt.setScissorTest(P),it){const vt=Tt.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,G)}else if(ht){const vt=Tt.get(E.texture),Ct=F||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.__webglTexture,G||0,Ct)}v=-1},this.readRenderTargetPixels=function(E,F,G,W,O,it,ht){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){wt.bindFramebuffer(B.FRAMEBUFFER,_t);try{const vt=E.texture,Ct=vt.format,It=vt.type;if(!Vt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&G>=0&&G<=E.height-O&&B.readPixels(F,G,W,O,Nt.convert(Ct),Nt.convert(It),it)}finally{const vt=A!==null?Tt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(E,F,G,W,O,it,ht){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){const vt=E.texture,Ct=vt.format,It=vt.type;if(!Vt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-W&&G>=0&&G<=E.height-O){wt.bindFramebuffer(B.FRAMEBUFFER,_t);const Mt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Mt),B.bufferData(B.PIXEL_PACK_BUFFER,it.byteLength,B.STREAM_READ),B.readPixels(F,G,W,O,Nt.convert(Ct),Nt.convert(It),0);const qt=A!==null?Tt.get(A).__webglFramebuffer:null;wt.bindFramebuffer(B.FRAMEBUFFER,qt);const re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await od(B,re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Mt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,it),B.deleteBuffer(Mt),B.deleteSync(re),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,G=0){E.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-G),O=Math.floor(E.image.width*W),it=Math.floor(E.image.height*W),ht=F!==null?F.x:0,_t=F!==null?F.y:0;C.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,ht,_t,O,it),wt.unbindTexture()},this.copyTextureToTexture=function(E,F,G=null,W=null,O=0){E.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,G=null);let it,ht,_t,vt,Ct,It,Mt,qt,re;const le=E.isCompressedTexture?E.mipmaps[O]:E.image;G!==null?(it=G.max.x-G.min.x,ht=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,vt=G.min.x,Ct=G.min.y,It=G.isBox3?G.min.z:0):(it=le.width,ht=le.height,_t=le.depth||1,vt=0,Ct=0,It=0),W!==null?(Mt=W.x,qt=W.y,re=W.z):(Mt=0,qt=0,re=0);const Be=Nt.convert(F.format),Kt=Nt.convert(F.type);let bt;F.isData3DTexture?(C.setTexture3D(F,0),bt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),bt=B.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),bt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const Tn=B.getParameter(B.UNPACK_ROW_LENGTH),$t=B.getParameter(B.UNPACK_IMAGE_HEIGHT),rn=B.getParameter(B.UNPACK_SKIP_PIXELS),Di=B.getParameter(B.UNPACK_SKIP_ROWS),ze=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,le.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,vt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ct),B.pixelStorei(B.UNPACK_SKIP_IMAGES,It);const As=E.isDataArrayTexture||E.isData3DTexture,ce=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const gn=Tt.get(E),Rs=Tt.get(F),Ye=Tt.get(gn.__renderTarget),Xn=Tt.get(Rs.__renderTarget);wt.bindFramebuffer(B.READ_FRAMEBUFFER,Ye.__webglFramebuffer),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let qn=0;qn<_t;qn++)As&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(E).__webglTexture,O,It+qn),E.isDepthTexture?(ce&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,O,re+qn),B.blitFramebuffer(vt,Ct,it,ht,Mt,qt,it,ht,B.DEPTH_BUFFER_BIT,B.NEAREST)):ce?B.copyTexSubImage3D(bt,O,Mt,qt,re+qn,vt,Ct,it,ht):B.copyTexSubImage2D(bt,O,Mt,qt,re+qn,vt,Ct,it,ht);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ce?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(bt,O,Mt,qt,re,it,ht,_t,Be,Kt,le.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(bt,O,Mt,qt,re,it,ht,_t,Be,le.data):B.texSubImage3D(bt,O,Mt,qt,re,it,ht,_t,Be,Kt,le):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,O,Mt,qt,it,ht,Be,Kt,le.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,O,Mt,qt,le.width,le.height,Be,le.data):B.texSubImage2D(B.TEXTURE_2D,O,Mt,qt,it,ht,Be,Kt,le);B.pixelStorei(B.UNPACK_ROW_LENGTH,Tn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,$t),B.pixelStorei(B.UNPACK_SKIP_PIXELS,rn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Di),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ze),O===0&&F.generateMipmaps&&B.generateMipmap(bt),wt.unbindTexture()},this.copyTextureToTexture3D=function(E,F,G=null,W=null,O=0){return E.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,G,W,O)},this.initRenderTarget=function(E){Tt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,wt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=zt._getUnpackColorSpace()}}class gl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new st(t),this.near=e,this.far=n}clone(){return new gl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _x extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zo,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ie=new I;class xl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array),s=Qt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Bc=new I,kc=new jt,zc=new jt,Mx=new I,Hc=new xt,Cr=new I,ja=new Mn,Vc=new xt,Ya=new ha;class yx extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zl,this.bindMatrix=new xt,this.bindMatrixInverse=new xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Cr),this.boundingBox.expandByPoint(Cr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Cr),this.boundingSphere.expandByPoint(Cr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),t.ray.intersectsSphere(ja)!==!1&&(Vc.copy(i).invert(),Ya.copy(t.ray).applyMatrix4(Vc),!(this.boundingBox!==null&&Ya.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ya)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;kc.fromBufferAttribute(i.attributes.skinIndex,t),zc.fromBufferAttribute(i.attributes.skinWeight,t),Bc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const a=zc.getComponent(s);if(a!==0){const o=kc.getComponent(s);Hc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Mx.copy(Bc).applyMatrix4(Hc),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Iu extends ue{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Du extends _e{constructor(t=null,e=1,n=1,i,s,a,o,l,c=Fe,h=Fe,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gc=new xt,bx=new xt;class _l{constructor(t=[],e=[]){this.uuid=pn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new xt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=t.length;s<a;s++){const o=t[s]?t[s].matrixWorld:bx;Gc.multiplyMatrices(o,e[s]),Gc.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new _l(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Du(e,t,t,Qe,dn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Iu),this.bones.push(a),this.boneInverses.push(new xt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Xe extends ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yi=new xt,Wc=new xt,Pr=[],Xc=new Wn,Sx=new xt,Ds=new ie,Us=new Mn;class Gn extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sx)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Xc.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(Xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Us.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Yi),Wc.multiplyMatrices(n,Yi),Ds.matrixWorld=Wc,Ds.raycast(t,Pr);for(let a=0,o=Pr.length;a<o;a++){const l=Pr[a];l.instanceId=s,l.object=this,e.push(l)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Du(new Float32Array(i*this.count),i,this.count,cl,dn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Uu extends nn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qr=new I,ta=new I,qc=new xt,Ns=new ha,Lr=new Mn,Ka=new I,jc=new I;class vl extends ue{constructor(t=new Se,e=new Uu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Qr.fromBufferAttribute(e,i-1),ta.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Qr.distanceTo(ta);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(i),Lr.radius+=s,t.ray.intersectsSphere(Lr)===!1)return;qc.copy(i).invert(),Ns.copy(t.ray).applyMatrix4(qc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){const p=h.getX(x),y=h.getX(x+1),w=Ir(this,t,Ns,l,p,y);w&&e.push(w)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(d),p=Ir(this,t,Ns,l,x,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){const p=Ir(this,t,Ns,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=Ir(this,t,Ns,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ir(r,t,e,n,i,s){const a=r.geometry.attributes.position;if(Qr.fromBufferAttribute(a,i),ta.fromBufferAttribute(a,s),e.distanceSqToSegment(Qr,ta,Ka,jc)>n)return;Ka.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Ka);if(!(l<t.near||l>t.far))return{distance:l,point:jc.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Yc=new I,Kc=new I;class Tx extends vl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Yc.fromBufferAttribute(e,i),Kc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yc.distanceTo(Kc);t.setAttribute("lineDistance",new ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wx extends vl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Nu extends nn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $c=new xt,Qo=new ha,Dr=new Mn,Ur=new I;class Ex extends ue{constructor(t=new Se,e=new Nu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(i),Dr.radius+=s,t.ray.intersectsSphere(Dr)===!1)return;$c.copy(i).invert(),Qo.copy(t.ray).applyMatrix4($c);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){const m=c.getX(g);Ur.fromBufferAttribute(u,m),Zc(Ur,m,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)Ur.fromBufferAttribute(u,g),Zc(Ur,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Zc(r,t,e,n,i,s,a){const o=Qo.distanceSqToPoint(r);if(o<e){const l=new I;Qo.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Fu extends _e{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ea extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new I,h=new St;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ea(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class da extends Se{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const x=[],m=n/2;let p=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function y(){const M=new I,L=new I;let S=0;const T=(e-t)/n;for(let A=0;A<=s;A++){const v=[],_=A/s,R=_*(e-t)+t;for(let D=0;D<=i;D++){const P=D/i,U=P*l+o,H=Math.sin(U),z=Math.cos(U);L.x=R*H,L.y=-_*n+m,L.z=R*z,u.push(L.x,L.y,L.z),M.set(H,T,z).normalize(),f.push(M.x,M.y,M.z),d.push(P,1-_),v.push(g++)}x.push(v)}for(let A=0;A<i;A++)for(let v=0;v<s;v++){const _=x[v][A],R=x[v+1][A],D=x[v+1][A+1],P=x[v][A+1];(t>0||v!==0)&&(h.push(_,R,P),S+=3),(e>0||v!==s-1)&&(h.push(R,D,P),S+=3)}c.addGroup(p,S,0),p+=S}function w(M){const L=g,S=new St,T=new I;let A=0;const v=M===!0?t:e,_=M===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;const R=g;for(let D=0;D<=i;D++){const U=D/i*l+o,H=Math.cos(U),z=Math.sin(U);T.x=v*z,T.y=m*_,T.z=v*H,u.push(T.x,T.y,T.z),f.push(0,_,0),S.x=H*.5+.5,S.y=z*.5*_+.5,d.push(S.x,S.y),g++}for(let D=0;D<i;D++){const P=L+D,U=R+D;M===!0?h.push(U,U+1,P):h.push(U+1,U,P),A+=3}c.addGroup(p,A,M===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pa extends da{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new pa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ma extends Se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(s.slice(),3)),this.setAttribute("uv",new ae(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const w=new I,M=new I,L=new I;for(let S=0;S<e.length;S+=3)d(e[S+0],w),d(e[S+1],M),d(e[S+2],L),l(w,M,L,y)}function l(y,w,M,L){const S=L+1,T=[];for(let A=0;A<=S;A++){T[A]=[];const v=y.clone().lerp(M,A/S),_=w.clone().lerp(M,A/S),R=S-A;for(let D=0;D<=R;D++)D===0&&A===S?T[A][D]=v:T[A][D]=v.clone().lerp(_,D/R)}for(let A=0;A<S;A++)for(let v=0;v<2*(S-A)-1;v++){const _=Math.floor(v/2);v%2===0?(f(T[A][_+1]),f(T[A+1][_]),f(T[A][_])):(f(T[A][_+1]),f(T[A+1][_+1]),f(T[A+1][_]))}}function c(y){const w=new I;for(let M=0;M<s.length;M+=3)w.x=s[M+0],w.y=s[M+1],w.z=s[M+2],w.normalize().multiplyScalar(y),s[M+0]=w.x,s[M+1]=w.y,s[M+2]=w.z}function h(){const y=new I;for(let w=0;w<s.length;w+=3){y.x=s[w+0],y.y=s[w+1],y.z=s[w+2];const M=m(y)/2/Math.PI+.5,L=p(y)/Math.PI+.5;a.push(M,1-L)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const w=a[y+0],M=a[y+2],L=a[y+4],S=Math.max(w,M,L),T=Math.min(w,M,L);S>.9&&T<.1&&(w<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,w){const M=y*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){const y=new I,w=new I,M=new I,L=new I,S=new St,T=new St,A=new St;for(let v=0,_=0;v<s.length;v+=9,_+=6){y.set(s[v+0],s[v+1],s[v+2]),w.set(s[v+3],s[v+4],s[v+5]),M.set(s[v+6],s[v+7],s[v+8]),S.set(a[_+0],a[_+1]),T.set(a[_+2],a[_+3]),A.set(a[_+4],a[_+5]),L.copy(y).add(w).add(M).divideScalar(3);const R=m(L);x(S,_+0,y,R),x(T,_+2,w,R),x(A,_+4,M,R)}}function x(y,w,M,L){L<0&&y.x===1&&(a[w]=y.x-1),M.x===0&&M.z===0&&(a[w]=L/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.vertices,t.indices,t.radius,t.details)}}class sr extends ma{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sr(t.radius,t.detail)}}class Ml extends ma{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ml(t.radius,t.detail)}}class ga extends Se{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new I,g=new St;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=s+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,w=y,M=y+n+1,L=y+n+2,S=y+1;o.push(w,M,S),o.push(M,L,S)}}this.setIndex(o),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yl extends Se{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new I,f=new I,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],w=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const S=L/e;u.x=-t*Math.cos(i+S*s)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(i+S*s)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+M,1-w),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const w=h[p][y+1],M=h[p][y],L=h[p+1][y],S=h[p+1][y+1];(p!==0||a>0)&&d.push(w,M,S),(p!==n-1||l<Math.PI)&&d.push(M,L,S)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ax extends Te{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class er extends nn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yn extends er{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Rx extends nn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new st(16777215),this.specular=new st(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ii extends nn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Nr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Cx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Px(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Jc(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){const o=e[s]*t;for(let l=0;l!==t;++l)i[a++]=r[o+l]}return i}function Ou(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(t.push(s.time),e.push.apply(e,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(t.push(s.time),a.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(t.push(s.time),e.push(a)),s=r[i++];while(s!==void 0)}class rr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){const o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Lx extends rr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:s=t,o=2*e-n;break;case Gl:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vl:a=t,l=2*n-e;break;case Gl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,M=d*m-d*x;for(let L=0;L!==o;++L)s[L]=p*a[h+L]+y*a[c+L]+w*a[l+L]+M*a[u+L];return s}}class Ix extends rr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}}class Dx extends rr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class bn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ix(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lx(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case Js:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);const o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Cx(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===va,s=t.length-1;let a=1;for(let o=1;o<s;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Js;class Ss extends bn{constructor(t,e,n){super(t,e,n)}}Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Zs;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Bu extends bn{}Bu.prototype.ValueTypeName="color";class gs extends bn{}gs.prototype.ValueTypeName="number";class Ux extends rr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)we.slerpFlat(s,0,a,c-o,a,c,l);return s}}class xs extends bn{InterpolantFactoryMethodLinear(t){return new Ux(this.times,this.values,this.getValueSize(),t)}}xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ts extends bn{constructor(t,e,n){super(t,e,n)}}Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Zs;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;class _s extends bn{}_s.prototype.ValueTypeName="vector";class Nx{constructor(t="",e=-1,n=[],i=Lf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=pn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Ox(n[a]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,a=n.length;s!==a;++s)e.push(bn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);const h=Px(l);l=Jc(l,1,h),c=Jc(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new gs(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,x){if(d.length!==0){const m=[],p=[];Ou(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],s=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(const x in d){const m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){const w=f[g];m.push(w.time),p.push(w.morphTarget===x?1:0)}i.push(new gs(".morphTargetInfluence["+x+"]",m,p))}l=d.length*a}else{const d=".bones["+e[u].name+"]";n(_s,d+".position",f,"pos",i),n(xs,d+".quaternion",f,"rot",i),n(_s,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Fx(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gs;case"vector":case"vector2":case"vector3":case"vector4":return _s;case"color":return Bu;case"quaternion":return xs;case"bool":case"boolean":return Ss;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Ox(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Fx(r.type);if(r.times===void 0){const e=[],n=[];Ou(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const li={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Bx{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const kx=new Bx;class ws{constructor(t){this.manager=t!==void 0?t:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ws.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pn={};class zx extends Error{constructor(t,e){super(t),this.response=e}}class ku extends ws{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=li.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Pn[t]!==void 0){Pn[t].push({onLoad:e,onProgress:n,onError:i});return}Pn[t]=[],Pn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Pn[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let x=0;const m=new ReadableStream({start(p){y();function y(){u.read().then(({done:w,value:M})=>{if(w)p.close();else{x+=M.byteLength;const L=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let S=0,T=h.length;S<T;S++){const A=h[S];A.onProgress&&A.onProgress(L)}p.enqueue(M),y()}},w=>{p.error(w)})}}});return new Response(m)}else throw new zx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{li.add(t,c);const h=Pn[t];delete Pn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Pn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Pn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Hx extends ws{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=li.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const o=Qs("img");function l(){h(),li.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}}class Vx extends ws{constructor(t){super(t)}load(t,e,n,i){const s=new _e,a=new Hx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class xa extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new st(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Gx extends xa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $a=new xt,Qc=new I,th=new I;class bl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qc),th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(th),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Wx extends bl{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ps*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Xx extends xa{constructor(t,e,n=0,i=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Wx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const eh=new xt,Fs=new I,Za=new I;class qx extends bl{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new St(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fs),Za.copy(n.position),Za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Za),n.updateMatrixWorld(),i.makeTranslation(-Fs.x,-Fs.y,-Fs.z),eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh)}}class zu extends xa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class jx extends bl{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hu extends xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new jx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ks{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Yx extends ws{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=li.get(t);if(a!==void 0){if(s.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return li.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),li.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});li.add(t,l),s.manager.itemStart(t)}}class Kx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=nh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function nh(){return performance.now()}const Sl="\\[\\]\\.:\\/",$x=new RegExp("["+Sl+"]","g"),Tl="[^"+Sl+"]",Zx="[^"+Sl.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Qx=/(WCOD+)?/.source.replace("WCOD",Zx),t_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),e_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),n_=new RegExp("^"+Jx+Qx+t_+e_+"$"),i_=["material","materials","bones","map"];class s_{constructor(t,e,n){const i=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class te{constructor(t,e,n){this.path=e,this.parsedPath=n||te.parseTrackName(e),this.node=te.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new te.Composite(t,e,n):new te(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($x,"")}static parseTrackName(t){const e=n_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);i_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let a=0;a<s.length;a++){const o=s[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=te.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[i];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}te.Composite=s_;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);const Fr=1/120,ee={blocks:7,block:26,road:9,walk:1.6};ee.cell=ee.block+ee.road;ee.half=ee.blocks*ee.cell/2;ee.bound=ee.half+ee.road*.5-1;const qe={baseRadius:.8,radiusGrowth:1.085,basePower:8,powerGrowth:1.22,xpBase:30,xpGrowth:1.45,accel:40,baseSpeed:12,dashSpeed:34,dashTime:.35,dashCooldown:1.6,dashMult:2.5},Ei={baseTime:60,comboWindow:1.6,cashRate:1,bossHp:6e3},_n={stars:[35,200,700,1900,4800],cops:[0,2,3,5,6,8],vans:[0,0,1,1,2,3],tanks:[0,0,0,1,2,3],helis:[0,0,1,1,2,3],cop:{hp:14,dmg:8,speed:15.5,accel:30,r:1.05,value:25},van:{hp:45,dmg:14,speed:13,accel:22,r:1.25,value:60},tank:{hp:220,dmg:0,speed:5.5,accel:8,r:2.2,value:300,fireEvery:3.4,range:48},shell:{warn:1.15,radius:4.6,dmg:24},heli:{hp:70,dmg:10,speed:17,accel:16,r:1.9,value:150,fireEvery:3.2,range:44}},Ri={base:100,perLevel:25,regen:2,regenDelay:4.5,iframes:.6},cn={max:100,time:7,idleDecay:9,power:4,speed:1.35,size:1.3},Ja=r=>qe.baseRadius*Math.pow(qe.radiusGrowth,r-1),ih=r=>qe.basePower*Math.pow(qe.powerGrowth,r-1),sh=r=>qe.xpBase*Math.pow(qe.xpGrowth,r-1),r_=[{id:"start",icon:"🦖",name:"Bigger Start",base:320,growth:1.5,max:30,eff:r=>`Start LV ${1+r}`},{id:"speed",icon:"💨",name:"Speed",base:280,growth:1.6,max:20,eff:r=>`+${r*7}% speed`},{id:"time",icon:"⏱️",name:"More Time",base:400,growth:1.75,max:12,eff:r=>`${Ei.baseTime+r*5}s rounds`},{id:"cash",icon:"💰",name:"Cash Bonus",base:560,growth:1.8,max:20,eff:r=>`+${r*15}% cash`},{id:"dash",icon:"💥",name:"Ram Power",base:480,growth:1.7,max:20,eff:r=>`x${(qe.dashMult*(1+.15*r)).toFixed(1)} dash dmg`},{id:"armor",icon:"🛡️",name:"Armor",base:300,growth:1.6,max:20,eff:r=>`${Ri.base+Ri.perLevel*r} armor`}],Vu=(r,t)=>Math.round(r.base*4*Math.pow(r.growth,t));function rh(r){return{startLevel:1+r.start,speedMult:1+.07*r.speed,roundTime:Ei.baseTime+5*r.time,cashMult:1+.15*r.cash,dashMult:qe.dashMult*(1+.15*r.dash),dashCooldown:qe.dashCooldown*Math.pow(.94,r.dash),maxHp:Ri.base+Ri.perLevel*(r.armor||0)}}function wl(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const ne=(r,t,e)=>r<t?t:r>e?e:r,Ci=(r,t)=>1-Math.exp(-r*t),j=(r,t)=>r+Math.random()*(t-r),Ln=(r,t=Math.random)=>r[Math.floor(t()*r.length)];function ri(r){return r=Math.floor(r),r<1e4?r.toLocaleString("en-US"):r<1e6?(r/1e3).toFixed(r<1e5?1:0)+"K":r<1e9?(r/1e6).toFixed(2)+"M":(r/1e9).toFixed(2)+"B"}const Pe={uTime:{value:0},uNight:{value:0},uLitFrac:{value:.12},uGlassDim:{value:1},uGlow:{value:1},uReflLow:{value:new st(15004415)},uReflTop:{value:new st(4034534)}},he=r=>new st(r),ah={dusk:{top:he(2043235),mid:he(11756414),horizon:he(16754268),sunGlow:he(16761466),sun:{color:he(16757611),intensity:2.7,dir:new I(.75,.3,.45)},hemi:{sky:he(11780334),ground:he(10123866),intensity:1.25},fog:{color:he(14256746),near:130,far:420},lit:.4,night:.8,glassDim:.85,glow:1.6,bloom:{strength:.55,radius:.55,threshold:.86},grade:{sat:1.12,contrast:1.07,tint:[1.05,.98,.93],vignette:.38},smoke:[.86,.76,.72]},night:{top:he(461599),mid:he(1318986),horizon:he(3424378),sunGlow:he(10466559),sun:{color:he(9348863),intensity:.9,dir:new I(-.5,.6,.35)},hemi:{sky:he(5926064),ground:he(3485266),intensity:1.15},fog:{color:he(1844560),near:100,far:340},lit:.55,night:1,glassDim:.45,glow:2.2,bloom:{strength:.7,radius:.55,threshold:.7},grade:{sat:1.15,contrast:1.1,tint:[.96,.98,1.06],vignette:.45},smoke:[.55,.56,.66]},day:{top:he(4034534),mid:he(9357823),horizon:he(15004415),sunGlow:he(16774102),sun:{color:he(16773334),intensity:2.5,dir:new I(.45,.82,.32)},hemi:{sky:he(14873343),ground:he(11904386),intensity:1.35},fog:{color:he(13625855),near:170,far:430},lit:.12,night:0,glassDim:1,glow:1,bloom:{strength:.35,radius:.4,threshold:.95},grade:{sat:1.08,contrast:1.04,tint:[1,1,1],vignette:.25},smoke:[.92,.9,.88]}};function a_(r){const t=new Te({side:Ne,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new st},uMid:{value:new st},uHorizon:{value:new st},uSunGlow:{value:new st},uSunDir:{value:new I(0,1,0)}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      uniform vec3 uTop, uMid, uHorizon, uSunGlow, uSunDir;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y, 0.0, 1.0);
        vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.18, h));
        c = mix(c, uTop, smoothstep(0.15, 0.7, h));
        float s = max(dot(vDir, normalize(uSunDir)), 0.0);
        c += uSunGlow * (pow(s, 24.0) * 0.9 + pow(s, 4.0) * 0.25);
        gl_FragColor = vec4(c, 1.0);
      }`}),e=new ie(new yl(1e3,32,16),t);return e.frustumCulled=!1,e.renderOrder=-10,r.add(e),e}function o_(r,t){const e=ah[t]||ah.dusk;r.skyName=t,r.skyPreset=e;const n=r.sky.material.uniforms;return n.uTop.value.copy(e.top),n.uMid.value.copy(e.mid),n.uHorizon.value.copy(e.horizon),n.uSunGlow.value.copy(e.sunGlow),n.uSunDir.value.copy(e.sun.dir).normalize(),r.scene.background=e.horizon.clone(),r.scene.fog.color.copy(e.fog.color),r.scene.fog.near=e.fog.near,r.scene.fog.far=e.fog.far,r.sun.color.copy(e.sun.color),r.sun.intensity=e.sun.intensity,r.hemi.color.copy(e.hemi.sky),r.hemi.groundColor.copy(e.hemi.ground),r.hemi.intensity=e.hemi.intensity,Pe.uNight.value=e.night,Pe.uLitFrac.value=e.lit,Pe.uGlassDim.value=e.glassDim,Pe.uGlow.value=e.glow,Pe.uReflLow.value.copy(e.horizon),Pe.uReflTop.value.copy(e.mid).lerp(e.top,.5),e}function l_(){const r=new Ii({vertexColors:!0,flatShading:!0}),t={uGlowM:{value:1},uFlash:{value:new st(0,0,0)},uRim:{value:new st(0,0,0)}};return r.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow;
varying float vGlow;`).replace("#include <color_vertex>",`#include <color_vertex>
vGlow = aGlow;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;
uniform float uGlowM;
uniform vec3 uFlash;
uniform vec3 uRim;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * min(vGlow, 1.0) * uGlowM + uFlash;
float rimK = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
totalEmissiveRadiance += uRim * pow(rimK, 2.2);`)},r.userData.u=t,r}const c_=new I;let Os=null;function h_(){if(Os)return Os;const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0.06)"),e.addColorStop(.62,"rgba(255,255,255,0.1)"),e.addColorStop(.8,"rgba(255,255,255,0.95)"),e.addColorStop(.9,"rgba(255,255,255,0.3)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Os=new Fu(r),Os.colorSpace=xe,Os}const zn=1.35,oh=r=>r*r*(3-2*r);class u_{constructor(t,e,n="mon_",i={}){const s={};for(const[l,c]of Object.entries(e.__pivots))l.startsWith(n)&&(s[l.slice(n.length)]=c);this.armK=i.armSwing??.35,this.color=new st(i.color||"#ffffff"),this.rimColor=this.color.clone().lerp(new st(1,1,1),.35),this.mat=l_(),this.u=this.mat.userData.u;const a=(l,c,h)=>{const u=new We;s[l]&&(u.position.copy(s[l]),h&&s[h]&&u.position.sub(s[h]));const f=e[n+l];if(f){const d=new ie(f,this.mat);d.castShadow=!0,d.receiveShadow=!0,u.add(d)}return c.add(u),u};this.root=new We,this.rig=new We,this.root.add(this.rig),this.hips=a("body",this.rig,null),this.head=a("head",this.hips,"body"),this.jaw=a("jaw",this.head,"head"),this.armL=a("arm_l",this.hips,"body"),this.armR=a("arm_r",this.hips,"body"),this.tail1=a("tail1",this.hips,"body"),this.tail2=a("tail2",this.tail1,"tail1"),this.tail3=a("tail3",this.tail2,"tail2"),this.legL=a("leg_l",this.rig,null),this.legR=a("leg_r",this.rig,null),this.hipY=s.body.y,this.legY=this.legL.position.y,this.legLen=s.leg_l.y,this.ring=new ie(new ui(1,1).rotateX(-Math.PI/2),new Le({map:h_(),color:this.color,transparent:!0,depthWrite:!1,blending:Pi}));const o=2*1.25*1.5/zn;this.ring.scale.set(o,1,o),this.ring.position.y=.05,this.ring.renderOrder=2,this.root.add(this.ring),t.add(this.root),this.reset()}reset(){this.t=0,this.phase=0,this.lastHalf=0,this.yaw=Math.PI/2,this.runK=0,this.lean=0,this.biteT=0,this.roarT=0,this.roarDur=1,this.flashT=0,this.flashDur=1,this.flashC=[1,.1,.05],this.dead=0,this.breathT=0,this.breathDur=1,this.spinT=0,this.spinDur=1,this.stompT=0,this.stompDur=1,this.pulseT=0,this.rig.rotation.set(0,0,0),this.rig.position.set(0,0,0)}bite(){this.roarT<=0&&this.biteT<=.05&&(this.biteT=.24)}roar(t=1){this.roarT=this.roarDur=t}flash(t,e,n,i=.35){this.flashC=[t,e,n],this.flashT=this.flashDur=i}breath(t){this.breathT=this.breathDur=t}spin(t){this.spinT=this.spinDur=t}stomp(t){this.stompT=this.stompDur=t}pulse(t){this.pulseT=t}fall(){this.dead||(this.dead=.001)}foot(t,e=c_){return this.root.updateMatrixWorld(!0),(t==="l"?this.legL:this.legR).localToWorld(e.set(.25,-this.legLen+.05,0))}update(t,e,n,i,s,a,o,l,c){this.t+=t;const h=this.root;h.position.set(e,0,n),a*=zn,h.scale.setScalar(a);const u=this.u;this.flashT>0&&(this.flashT=Math.max(0,this.flashT-t));const f=this.flashT/this.flashDur;u.uFlash.value.setRGB(this.flashC[0]*f,this.flashC[1]*f,this.flashC[2]*f),this.pulseT>0&&(this.pulseT=Math.max(0,this.pulseT-t));const d=(l?2.4+Math.sin(this.t*14)*.7:o?1.9:1)+this.pulseT*4;u.uGlowM.value=Pe.uGlow.value*.9*d;const g=Pe.uNight.value;if(u.uRim.value.copy(this.rimColor).multiplyScalar((.24+g*.5)*(o?1.5:1)),this.ring.material.opacity=(.55+g*.45)*(o?1.4:1)*(.9+Math.sin(this.t*4)*.1),this.ring.visible=!this.dead,this.dead){this.dead=Math.min(1,this.dead+t/.7);const Q=this.dead*this.dead;this.rig.rotation.x=Q*1.45,this.rig.position.y=-Q*.15,this.jaw.rotation.z=-.6*oh(this.dead);return}const x=Math.hypot(i,s);if(x>.6){const Q=Math.atan2(-s,i),mt=Math.atan2(Math.sin(Q-this.yaw),Math.cos(Q-this.yaw));this.yaw+=mt*Ci(o?18:9,t)}let m=0,p=0;if(this.spinT>0){this.spinT=Math.max(0,this.spinT-t);const Q=1-this.spinT/this.spinDur;p=oh(Q)*Math.PI*2,m=Math.sin(Math.PI*Q)}h.rotation.y=this.yaw+p;let y=0,w=0;if(this.stompT>0){this.stompT=Math.max(0,this.stompT-t);const Q=1-this.stompT/this.stompDur;Q<.68?y=Math.sin(Q/.68*Math.PI):w=Math.sin((Q-.68)/.32*Math.PI)}let M=0;if(this.breathT>0){this.breathT=Math.max(0,this.breathT-t);const Q=1-this.breathT/this.breathDur;M=Math.min(1,Q/.12,this.breathT/.12)}const L=x/Math.max(a,.01);this.runK+=(Math.min(1,L/4)-this.runK)*Ci(8,t);const S=this.runK,T=2.6+L*.25;this.phase+=L/T*Math.PI*2*t;const A=Math.floor(this.phase/Math.PI);A!==this.lastHalf&&(this.lastHalf=A,S>.25&&c&&c(A%2===0?"r":"l",S));const v=Math.sin(this.phase),_=Math.cos(this.phase),R=.5*S+(o?.18:0),D=v*R;this.legL.rotation.z=D+y*.45,this.legR.rotation.z=-D+y*.3,this.rig.position.y=-this.legLen*(1-Math.cos(D))+y*.55-w*.06,this.legL.position.y=this.legY+Math.max(0,_)*.16*S,this.legR.position.y=this.legY+Math.max(0,-_)*.16*S;let P=0,U=0;if(this.biteT>0&&(this.biteT=Math.max(0,this.biteT-t),P=Math.sin(Math.PI*(1-this.biteT/.24))*.5),this.roarT>0){this.roarT=Math.max(0,this.roarT-t);const Q=1-this.roarT/this.roarDur;U=Math.min(1,Q/.15,this.roarT/.25),P=Math.max(P,U*(.8+Math.sin(this.t*40)*.05))}P=Math.max(P,M*(.72+Math.sin(this.t*50)*.04)),this.jaw.rotation.z=-P;const H=.1*S+(o?.42:0)-U*.22+M*.14+w*.2;this.lean+=(H-this.lean)*Ci(o?14:7,t);const z=1-S;this.hips.rotation.z=-this.lean,this.hips.rotation.x=v*.07*S,this.hips.position.y=this.hipY+Math.sin(this.t*2.2)*.012*z+Math.abs(_)*.03*S,this.head.rotation.z=this.lean*.45+U*.38+Math.sin(this.phase*2)*.03*S-M*.3,this.head.rotation.y=Math.sin(this.t*.7)*.18*z*(1-M)+Math.sin(this.t*18)*.05*M,this.head.rotation.x=Math.sin(this.t*31)*.04*U;const X=v*this.armK*S,k=U*.9-(o?.5:0)+y*.7-w*.4+m*.5;this.armL.rotation.z=-X+k,this.armR.rotation.z=X+k;const J=this.t;this.tail1.rotation.y=Math.sin(this.phase)*.14*S+Math.sin(J*1.4)*.08*z,this.tail2.rotation.y=Math.sin(this.phase-.7)*.2*S+Math.sin(J*1.4-.6)*.12*z,this.tail3.rotation.y=Math.sin(this.phase-1.4)*.26*S+Math.sin(J*1.4-1.2)*.16*z,this.tail1.rotation.z=-(.1*S+(o?.12:0))+this.lean*.35,this.tail2.rotation.z=-.05*S,this.tail1.rotation.y+=m*.5,this.tail2.rotation.y+=m*.45,this.tail3.rotation.y+=m*.4,this.tail1.rotation.z-=m*.25}}const Ki=new xt,$i=new we,Or=new I,Br=new I,f_=new I(0,1,0),lh=new xt().makeScale(0,0,0),ch=["cop","van","tank","heli"],hh=new ke;class Bs{constructor(t,e,n,i,s){if(this.mesh=new Gn(e,n,i),this.mesh.instanceMatrix.setUsage(tn),this.mesh.instanceColor=new Xe(new Float32Array(i*3).fill(1),3),s){const a=new st(s);for(let o=0;o<i;o++)this.mesh.instanceColor.setXYZ(o,a.r,a.g,a.b)}this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=i;for(let a=0;a<i;a++)this.mesh.setMatrixAt(a,lh);t.add(this.mesh),this.free=Array.from({length:i},(a,o)=>i-1-o)}take(){return this.free.length?this.free.pop():-1}give(t){this.mesh.setMatrixAt(t,lh),this.free.push(t),this.mesh.instanceMatrix.needsUpdate=!0}}class d_{constructor(t,e,n){this.pools={cop:new Bs(t,e.car_police,n,10),van:new Bs(t,e.car_van,n,4,2372715),tank:new Bs(t,e.enemy_tank,n,4),heli:new Bs(t,e.enemy_heli,n,4)},this.rotors=new Bs(t,e.enemy_heli_rotor,n,4),this.shots=[];const i=new pa(1,1,18,1,!0).translate(0,-.5,0).rotateX(-Math.PI/2),s=new Le({color:16774095,transparent:!0,opacity:.13,blending:Pi,depthWrite:!1,side:hn}),a=new Le({color:16774095,transparent:!0,opacity:.3,blending:Pi,depthWrite:!1}),o=new ea(1,24).rotateX(-Math.PI/2);this.beams=[];for(let h=0;h<4;h++){const u=new ie(i,s),f=new ie(o,a);u.visible=f.visible=!1,u.renderOrder=f.renderOrder=4,u.frustumCulled=f.frustumCulled=!1,t.add(u,f),this.beams.push({beam:u,spot:f})}this.list=[],this.warns=[];const l=new ga(.86,1,40).rotateX(-Math.PI/2),c=new ea(1,40).rotateX(-Math.PI/2);for(let h=0;h<10;h++){const u=new ie(l,new Le({color:16722458,transparent:!0,opacity:.9,depthWrite:!1})),f=new ie(c,new Le({color:16722458,transparent:!0,opacity:.32,depthWrite:!1}));u.visible=f.visible=!1,u.renderOrder=f.renderOrder=3,t.add(u,f),this.warns.push({ring:u,disc:f,on:!1,t:0,T:1,x:0,z:0,r:1})}this.spawnT=0}reset(){for(const t of this.list)this.pools[t.type].give(t.i),t.type==="heli"&&this.rotors.give(t.i);this.shots.length=0,this.list=[];for(const t of this.warns)t.on=!1,t.ring.visible=t.disc.visible=!1;this.spawnT=2}count(t){let e=0;for(const n of this.list)n.type===t&&!n.dead&&e++;return e}spawn(t,e,n=1){const i=this.pools[t].take();if(i<0)return;const{cell:s,half:a,bound:o}=ee;let l=0,c=0;for(let f=0;f<16;f++){const d=Math.random()*Math.PI*2,g=j(45,65);if(l=e.x+Math.cos(d)*g,c=e.z+Math.sin(d)*g,Math.random()<.5?l=Math.round((l+a)/s)*s-a:c=Math.round((c+a)/s)*s-a,Math.abs(l)<o-2&&Math.abs(c)<o-2)break}l=ne(l,-o+2,o-2),c=ne(c,-o+2,o-2);const h=_n[t],u=h.hp*n;this.list.push({type:t,i,x:l,z:c,vx:0,vz:0,yaw:0,hp:u,max:u,r:h.r,cool:.5,fireT:j(1.5,3),stuck:0,dead:!1,alt:14,orb:Math.random()*Math.PI*2,odir:Math.random()<.5?-1:1,rot:0,tilt:0})}kill(t){t.dead||(t.dead=!0,this.pools[t.type].give(t.i),t.type==="heli"&&this.rotors.give(t.i))}update(t,e){const n=e.ball;if(e.state==="play"&&(this.spawnT-=t,this.spawnT<=0)){this.spawnT=1.1;for(const i of ch)if(!(i==="heli"&&!e.world.cityDef.heli)&&this.count(i)<_n[i+"s"][e.stars]){this.spawn(i,n,e.chaos.threatHp());break}}for(const i of this.list){if(i.dead)continue;if(i.type==="heli"){this.updateHeli(i,t,e);continue}const s=_n[i.type],a=n.x+n.vx*.45,o=n.z+n.vz*.45,l=a-i.x,c=o-i.z,h=Math.hypot(l,c)||1,u=l/h,f=c/h;let d=e.state==="play"?s.speed:0;i.stun>0&&(i.stun-=t,d=0),i.type==="tank"&&h<20&&(d=0);const g=u*d-i.vx,x=f*d-i.vz,m=Math.hypot(g,x),p=s.accel*t;m>p?(i.vx+=g/m*p,i.vz+=x/m*p):(i.vx+=g,i.vz+=x),i.x+=i.vx*t,i.z+=i.vz*t,this.collideBuildings(i,e.world),i.x=ne(i.x,-ee.bound,ee.bound),i.z=ne(i.z,-ee.bound,ee.bound);const y=Math.hypot(i.vx,i.vz);if(i.stun>0?i.yaw+=t*9:i.type==="tank"&&y<1?i.yaw=Math.atan2(-f,u):y>.5&&(i.yaw=Math.atan2(-i.vz,i.vx)),i.cool-=t,i.type!=="tank"&&!(i.stun>0)&&y<2.5&&h>14&&e.state==="play"){if(i.stuck+=t,i.stuck>2.5){this.kill(i);continue}}else i.stuck=0;i.type==="tank"&&e.state==="play"&&!(i.stun>0)&&(i.fireT-=t,i.fireT<=0&&h<s.range&&(i.fireT=s.fireEvery,this.fire(n,e)))}for(let i=0;i<this.list.length;i++){const s=this.list[i];if(!s.dead)for(let a=i+1;a<this.list.length;a++){const o=this.list[a];if(o.dead)continue;const l=o.x-s.x,c=o.z-s.z,h=s.r+o.r,u=l*l+c*c;if(u<h*h&&u>1e-6){const f=Math.sqrt(u),d=(h-f)/2;s.x-=l/f*d,s.z-=c/f*d,o.x+=l/f*d,o.z+=c/f*d}}}for(const i of this.list)i.dead||this.write(i);this.updateBeams(t,e),this.list=this.list.filter(i=>!i.dead);for(const i of ch)this.pools[i].mesh.instanceMatrix.needsUpdate=!0;this.rotors.mesh.instanceMatrix.needsUpdate=!0;for(let i=this.shots.length-1;i>=0;i--){const s=this.shots[i];s.t+=t;const a=Math.min(1,s.t/s.T),o=s.x0+(s.x1-s.x0)*a,l=s.z0+(s.z1-s.z0)*a,c=s.y0*(1-a)+.5*a+Math.sin(Math.PI*a)*3;e.world.fire.spawn(o,c,l,.45,j(-.5,.5),j(0,1),j(-.5,.5),1,.3,[1.6,.7,.2]),a>=1&&this.shots.splice(i,1)}for(const i of this.warns){if(!i.on)continue;i.t+=t;const s=Math.min(1,i.t/i.T);i.disc.scale.setScalar(Math.max(.01,i.r*s)),i.ring.material.opacity=.55+.45*Math.abs(Math.sin(i.t*14)),s>=1&&(i.on=!1,i.ring.visible=i.disc.visible=!1,e.chaos.shellHit(i.x,i.z,i.r))}}fire(t,e,n=!1){const i=this.warns.find(a=>!a.on);if(!i)return null;const s=_n.shell.warn;return i.on=!0,i.t=0,i.T=s,i.r=_n.shell.radius,i.x=t.x+t.vx*s*.7,i.z=t.z+t.vz*s*.7,i.ring.position.set(i.x,.14,i.z),i.disc.position.set(i.x,.12,i.z),i.ring.scale.setScalar(i.r),i.disc.scale.setScalar(.01),i.ring.visible=i.disc.visible=!0,n||e.sound.cannon(),i}updateHeli(t,e,n){const i=n.ball,s=_n.heli,a=n.state==="play";let o=a?s.speed:0;t.stun>0&&(t.stun-=e,o=0),t.orb+=e*.45*t.odir;const l=16+i.r*2,c=i.x+Math.cos(t.orb)*l,h=i.z+Math.sin(t.orb)*l,u=c-t.x,f=h-t.z,d=Math.hypot(u,f)||1,g=u/d*o*Math.min(1,d/6)-t.vx,x=f/d*o*Math.min(1,d/6)-t.vz,m=Math.hypot(g,x),p=s.accel*e,y=m>p?p/m:1;t.vx+=g*y,t.vz+=x*y,t.x=ne(t.x+t.vx*e,-ee.bound-20,ee.bound+20),t.z=ne(t.z+t.vz*e,-ee.bound-20,ee.bound+20);const w=(i.rVis||i.r)*zn,M=t.stun>0?Math.max(3,w*1.2):Math.max(7,w*2.3);t.alt+=(M-t.alt)*Ci(1.5,e);const L=Math.hypot(i.x-t.x,i.z-t.z);t.yaw=t.stun>0?t.yaw+e*7:Math.atan2(-(i.z-t.z),i.x-t.x);const S=Math.hypot(t.vx,t.vz);if(t.tilt+=(Math.min(.35,S*.02)-t.tilt)*Ci(3,e),t.rot+=e*32,t.cool-=e,a&&!(t.stun>0)&&(t.fireT-=e,t.fireT<=0&&L<s.range)){t.fireT=s.fireEvery;const T=this.fire(i,n,!0);T&&(this.shots.push({x0:t.x,y0:t.alt-.8,z0:t.z,x1:T.x,z1:T.z,t:0,T:T.T}),n.sound.missile())}}collideBuildings(t,e){const n=e.query(t.x,t.z,t.r+.5);for(const i of n){if(i.t!=="b")continue;const s=i.w/2,a=i.d/2,o=ne(t.x,i.x-s,i.x+s),l=ne(t.z,i.z-a,i.z+a);let c=t.x-o,h=t.z-l;const u=c*c+h*h;if(u>=t.r*t.r)continue;let f;if(u>1e-8){const g=Math.sqrt(u);c/=g,h/=g,f=t.r-g}else{const g=s-Math.abs(t.x-i.x),x=a-Math.abs(t.z-i.z);g<x?(c=Math.sign(t.x-i.x)||1,h=0,f=g+t.r):(c=0,h=Math.sign(t.z-i.z)||1,f=x+t.r)}t.x+=c*f,t.z+=h*f;const d=t.vx*c+t.vz*h;d<0&&(t.vx-=c*d,t.vz-=h*d)}}updateBeams(t,e){const n=e.ball;let i=0;this.beamT=(this.beamT||0)+t;const s=this.beamT;for(const a of this.list){if(a.dead||a.type!=="heli"||i>=this.beams.length)continue;const{beam:o,spot:l}=this.beams[i++],c=a.x+Math.cos(-a.yaw)*1.2,h=a.z+Math.sin(-a.yaw)*1.2,u=a.alt-.8,f=n.x+Math.sin(s*1.7+a.i)*n.r*.6,d=n.z+Math.cos(s*1.3+a.i)*n.r*.6,g=Math.hypot(f-c,u,d-h),x=Math.max(1.6,n.r*.9);o.position.set(c,u,h),o.scale.set(x,x,g),o.lookAt(f,0,d),o.visible=!(a.stun>0),l.position.set(f,.07,d),l.scale.setScalar(x*1.1),l.visible=o.visible}for(;i<this.beams.length;i++)this.beams[i].beam.visible=this.beams[i].spot.visible=!1}write(t){if(t.type==="heli"){$i.setFromEuler(hh.set(0,t.yaw,-t.tilt,"YXZ")),Ki.compose(Or.set(t.x,t.alt,t.z),$i,Br.set(1,1,1)),this.pools.heli.mesh.setMatrixAt(t.i,Ki),$i.setFromEuler(hh.set(0,t.rot,0)),Ki.compose(Or.set(t.x,t.alt+1.05,t.z),$i,Br.set(1,1,1)),this.rotors.mesh.setMatrixAt(t.i,Ki);return}Or.set(t.x,0,t.z),$i.setFromAxisAngle(f_,t.yaw),Br.setScalar(1),Ki.compose(Or,$i,Br),this.pools[t.type].mesh.setMatrixAt(t.i,Ki)}}const p_=["","POLICE ARE COMING","MORE COPS!","SWAT INCOMING","TANKS DEPLOYED!","THE ARMY IS HERE!"];class m_{constructor(t){this.g=t,this.enemies=new d_(t.scene,t.world.geos,t.world.kitMat),t.world.onFallImpact=(e,n,i)=>this.fallImpact(e,n,i),this.booms=[],this.hp=100,this.maxHp=100,this.rage=0,this.rampageT=0,this.rampageDur=cn.time}reset(){const t=this.g;this.enemies.reset(),this.maxHp=t.stats.maxHp,this.hp=this.maxHp,this.heat=0,this.stars=0,this.rage=0,this.iframes=0,this.calm=99,this.booms.length=0,this.cops=0,this.wrecked=!1,this.sirenT=0,this.fastStats={...t.stats,speedMult:t.stats.speedMult*cn.speed},this.rampages=0,this.rageCool=0,t.stars=0,t.ui.stars(0),this.endRampage(),this.rageCool=0}threatHp(){return Math.max(1,Math.pow(this.g.ball.power/8,.8))}threatDmg(){const t=this.g.save.rounds,e=t<2?.6:t<3?.8:1;return(1+.035*(this.g.ball.level-1)+.1*this.stars)*e}get rampaging(){return this.rampageT>0}stepStats(){return this.rampaging?this.fastStats:this.g.stats}step(t){const e=this.g,n=e.ball;this.rampageT>0?(this.rampageT-=t,this.rage=cn.max*Math.max(0,Math.min(1,this.rampageT/this.rampageDur)),Math.random()<.7&&e.world.fire.spawn(n.x-n.vx*.03,n.r*.6,n.z-n.vz*.03,n.r*.42,0,.6,0,1,.35,[2.4,1,.3]),this.rampageT<=0&&this.endRampage()):this.rage>0&&e.time-e.lastSmash>1.5&&(this.rage=Math.max(0,this.rage-cn.idleDecay*t)),this.iframes-=t,this.rageCool>0&&(this.rageCool-=t),this.calm+=t,e.state==="play"&&this.calm>Ri.regenDelay&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+Ri.regen*e.skills.regenMult*t)),this.enemies.update(t,e),(e.state==="play"||e.state==="end")&&this.collideEnemies();for(let i=this.booms.length-1;i>=0;i--){const s=this.booms[i];s.t-=t,s.t<=0&&(this.booms.splice(i,1),this.explode(s.x,s.z,s.r,s.p,s.ballDmg))}this.stars>0&&e.state==="play"&&(this.sirenT-=t,this.sirenT<=0&&(this.sirenT=2.8,e.sound.siren()))}onReward(t){const e=this.g;this.heat+=t;let n=0;for(;n<5&&this.heat>=_n.stars[n];)n++;if(n>this.stars&&(this.stars=n,e.stars=n,e.ui.stars(n,!0),e.ui.banner("★".repeat(n),p_[n],!0),e.sound.siren()),!this.rampaging&&this.rageCool<=0){const i=Math.pow(.45,this.rampages);this.rage=Math.min(cn.max,this.rage+(1.5+Math.sqrt(t)*.65)*e.skills.rageMult*i),this.rage>=cn.max&&this.startRampage()}}startRampage(){const t=this.g,e=t.ball;this.rampageDur=cn.time+t.skills.rampageBonus,this.rampages++,this.rampageT=this.rampageDur,e.rampage=!0,e.setRMul(cn.size),t.ui.rampage(!0),t.ui.banner("RAMPAGE!","Unstoppable for 7 seconds",!0),t.sound.rampageStart(),e.monster&&(e.monster.roar(1.2),t.sound.roar(1.3)),t.sound.setTempo(165),t.slowmo=Math.max(t.slowmo,.25),t.rig.kick(1),t.rig.shake(.4),t.world.rings.spawn(e.x,e.z,e.r,e.r*7,16752704,.6)}endRampage(){const t=this.g;this.rampageT>0&&(this.rageCool=10),this.rampageT=0,this.rage=0,t.ball.rampage&&t.ball.setRMul(1),t.ball.rampage=!1,t.ui.rampage(!1),t.sound.setTempo(128)}hurt(t){const e=this.g;t<=0||this.rampaging||this.iframes>0||e.state!=="play"||(this.hp-=t,this.iframes=Ri.iframes,this.calm=0,e.ui.hurt(),e.sound.hurt(),e.ball.monster&&e.ball.monster.flash(1,.12,.05,.35),e.rig.shake(.35),this.hp<=0&&(this.hp=0,this.wreck()))}wreck(){const t=this.g,e=t.ball;this.wrecked=!0,e.monster&&e.monster.fall(),t.world.explosion(e.x,e.z,9),t.sound.explode(1),t.rig.shake(1),t.slowmo=1.2,t.ui.banner("WRECKED!","Buy ARMOR to survive longer"),t.endRound("wrecked")}queueBoom(t,e,n,i,s=.12,a=8){this.booms.push({x:t,z:e,r:n,p:i,t:s,ballDmg:a})}explode(t,e,n,i,s=8,a=!0){const o=this.g,l=o.world;l.explosion(t,e,n),o.sound.explode(Math.min(1,n/10)),o.rig.shake(Math.min(.8,.2+n*.04));for(const u of[...l.query(t,e,n+1)])if(u.alive)if(u.t==="b"){const f=ne(t,u.x-u.w/2,u.x+u.w/2),d=ne(e,u.z-u.d/2,u.z+u.d/2),g=Math.hypot(t-f,e-d);g<=n&&o.applyBuildingDamage(u,i*(1-.5*g/n),f,d,u.x-t,u.z-e)}else Math.hypot(u.x-t,u.z-e)<n+u.r&&o.destroyStatic(u,u.x-t,u.z-e);for(const u of l.cars.list)u.alive&&Math.hypot(u.x-t,u.z-e)<n+u.hw&&o.destroyCar(u,u.x-t,u.z-e,12);for(const u of this.enemies.list)u.dead||Math.hypot(u.x-t,u.z-e)>n+u.r||(u.hp-=i*.6,u.hp<=0&&this.killEnemy(u,u.x-t,u.z-e));const c=o.ball,h=Math.hypot(c.x-t,c.z-e);if(a&&h<n+c.r){this.hurt(s);const u=(1-h/(n+c.r))*16+4;c.vx+=(c.x-t)/(h||1)*u,c.vz+=(c.z-e)/(h||1)*u}}shellHit(t,e,n){this.explode(t,e,n,70,_n.shell.dmg*this.threatDmg())}fallImpact(t,e,n){const i=this.g,s=i.world,a=s.fallenBox(t,e,n),o=t.kind==="boss";i.sound.explode(o?1:.8),i.rig.shake(o?1:.6),(o||t.h>24)&&(i.slowmo=Math.max(i.slowmo,o?1.4:.4)),i.popText(a.x,3,a.z,o?"MEGA CRUSH!":"TIMBER!",!0);const l=Math.max(60,(o?3e3:t.hp)*.7),c=a.x-a.w/2,h=a.x+a.w/2,u=a.z-a.d/2,f=a.z+a.d/2;for(const d of[...s.query(a.x,a.z,Math.max(a.w,a.d)/2+1)])if(d.alive)if(d.t==="b"){if(d.x+d.w/2<c||d.x-d.w/2>h||d.z+d.d/2<u||d.z-d.d/2>f)continue;i.applyBuildingDamage(d,l,ne(d.x,c,h),ne(d.z,u,f),e,n)}else{if(d.x<c-d.r||d.x>h+d.r||d.z<u-d.r||d.z>f+d.r)continue;i.destroyStatic(d,e,n)}for(const d of s.cars.list)d.alive&&d.x>c-1&&d.x<h+1&&d.z>u-1&&d.z<f+1&&i.destroyCar(d,e,n,10);for(const d of this.enemies.list)!d.dead&&d.x>c-d.r&&d.x<h+d.r&&d.z>u-d.r&&d.z<f+d.r&&this.killEnemy(d,e,n)}collideEnemies(){const t=this.g,e=t.ball;for(const n of this.enemies.list){if(n.dead)continue;const i=e.x-n.x,s=e.z-n.z,a=e.r+n.r,o=i*i+s*s;if(o>=a*a)continue;const l=Math.sqrt(o)||1,c=i/l,h=s/l;if(this.rampaging){this.killEnemy(n,-c,-h);continue}if(n.cool<=0){const f=-((e.vx-n.vx)*c+(e.vz-n.vz)*h),d=t.damage(Math.max(f,4));if(d>=n.hp){this.killEnemy(n,-c,-h);continue}n.hp-=d,n.cool=.9,this.hurt(_n[n.type].dmg*this.threatDmg()),t.sound.clank(),t.world.spark(n.x+c*n.r,.8,n.z+h*n.r,6,.7),e.vx+=c*11,e.vz+=h*11,n.vx-=c*9,n.vz-=h*9}const u=a-l;e.x+=c*u*.6,e.z+=h*u*.6,n.x-=c*u*.4,n.z-=h*u*.4}}killEnemy(t,e,n){if(t.dead)return;const i=this.g,s=_n[t.type];if(this.enemies.kill(t),this.cops++,t.type==="heli"){const a=i.world;a.explosion(t.x,t.z,5,t.alt-1.5);for(let o=0;o<10;o++)a.debris.spawn(t.x,t.alt,t.z,(e||0)*6+(Math.random()-.5)*10,Math.random()*6,(n||0)*6+(Math.random()-.5)*10,.6+Math.random()*.8,.3+Math.random()*.4,.5+Math.random()*.6,.12,.17,.3,12);this.queueBoom(t.x,t.z,6,160,.45,0),i.popText(t.x,4,t.z,"CHOPPER DOWN!",!0),i.addTime(1.5)}else if(t.type==="tank")this.queueBoom(t.x,t.z,8,220,.02,0),i.popText(t.x,3,t.z,"TANK DESTROYED!",!0),i.addTime(2);else{const a=t.type==="cop"?"car_police":"car_van";i.world.launchCar({type:a,x:t.x,z:t.z,color:t.type==="van"?2372715:16777215},e||1,n||0,16),i.popText(t.x,2,t.z,t.type==="cop"?"COP DOWN!":"SWAT DOWN!",!0),i.sound.boom(.45),i.addTime(.7)}i.rig.shake(.25),i.reward(s.value,t.x,2,t.z,.5)}}const In=(r,t,e)=>r-t*(e-1),Dn={breath:{kind:"active",icon:"🔥",name:"FIRE BREATH",max:5,cd:r=>In(6,.6,r),desc:r=>r===1?"Torch everything in front of you":`Longer, hotter flames · every ${In(6,.6,r).toFixed(1)}s`},spin:{kind:"active",icon:"🌀",name:"TAIL SPIN",max:5,cd:r=>In(7,.7,r),desc:r=>r===1?"Whirl your tail, smash all around you":`Wider, harder spin · every ${In(7,.7,r).toFixed(1)}s`},quake:{kind:"active",icon:"💥",name:"QUAKE STOMP",max:5,cd:r=>In(9,.9,r),desc:r=>r===1?"Leap and slam: the shockwave flips cars":`Bigger quake · every ${In(9,.9,r).toFixed(1)}s`},missiles:{kind:"active",icon:"☄️",name:"SPINE MISSILES",max:5,cd:r=>In(6.5,.6,r),desc:r=>r===1?"Your back spines fire homing missiles":`${1+r} missiles · bigger blasts`},roar:{kind:"active",icon:"⚡",name:"THUNDER ROAR",max:5,cd:r=>In(11,1,r),desc:r=>r===1?"Roar blasts cops away and stuns tanks":`Wider, deadlier roar · every ${In(11,1,r)}s`},hide:{kind:"passive",icon:"🛡️",name:"THICK HIDE",max:5,desc:()=>"+25% armor, armor regrows faster"},stride:{kind:"passive",icon:"👣",name:"BIG STRIDES",max:5,desc:()=>"+10% move speed"},horns:{kind:"passive",icon:"🦏",name:"RAM HORNS",max:5,desc:()=>"Dash recharges faster, +20% dash damage"},claws:{kind:"passive",icon:"💪",name:"MIGHTY CLAWS",max:5,desc:()=>"+18% smash damage (powers too)"},hunger:{kind:"passive",icon:"🍖",name:"HUNGER",max:5,desc:()=>"Grow 20% faster"},rage:{kind:"passive",icon:"😡",name:"RAGE GLAND",max:3,desc:()=>"Rampage fills 35% faster, lasts +1.5s"},gold:{kind:"passive",icon:"💰",name:"GOLDEN CLAWS",max:5,desc:()=>"+15% cash"}},uh={snack:{kind:"extra",icon:"⏱️",name:"SNACK BREAK",desc:()=>"+6 seconds on the clock"},loot:{kind:"extra",icon:"💎",name:"LOOT PILE",desc:()=>"Instant cash bonus"}},kr=16,fh=new xt,dh=new we,g_=new I,x_=new I,__=new ke,ph=new xt().makeScale(0,0,0),v_=[1.25,.42,.08],mh=[1.5,.85,.22];class M_{constructor(t){this.g=t;const e=new Le({color:new st(3.2,1.5,.4)});this.mesh=new Gn(new Ml(1,0),e,kr),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(tn),t.scene.add(this.mesh),this.missiles=[],this.reset()}reset(){this.lv={},this.cd={},this.flash={},this.queue=0,this.fx=[],this.breath=null,this.missiles.length=0;for(let t=0;t<kr;t++)this.mesh.setMatrixAt(t,ph);this.mesh.instanceMatrix.needsUpdate=!0}level(t){return this.lv[t]||0}get xpMult(){return 1+.2*this.level("hunger")}get powerMult(){return 1+.18*this.level("claws")}get rageMult(){return 1+.35*this.level("rage")}get rampageBonus(){return 1.5*this.level("rage")}get regenMult(){return 1+.4*this.level("hide")}apply(t){return{...t,speedMult:t.speedMult*(1+.1*this.level("stride")),dashMult:t.dashMult*(1+.2*this.level("horns")),dashCooldown:t.dashCooldown*Math.pow(.86,this.level("horns")),cashMult:t.cashMult*(1+.15*this.level("gold")),maxHp:t.maxHp*(1+.25*this.level("hide"))}}offer(){const t=Object.keys(Dn).filter(a=>this.level(a)<Dn[a].max),e=Object.keys(this.lv).filter(a=>Dn[a].kind==="active").length,n=a=>{let o=this.level(a)?1.5:1;return Dn[a].kind==="active"&&(o*=e<2?2.2:e>=3&&!this.level(a)?.5:1),o},i=[],s=t.slice();if(e===0){const a=s.filter(o=>Dn[o].kind==="active");for(let o=0;o<2&&a.length;o++){const l=a.splice(Math.floor(Math.random()*a.length),1)[0];i.push(l),s.splice(s.indexOf(l),1)}}for(;i.length<3&&s.length;){const a=s.reduce((c,h)=>c+n(h),0);let o=Math.random()*a,l=0;for(;l<s.length-1&&(o-=n(s[l]),!(o<=0));l++);i.push(s.splice(l,1)[0])}for(const a of["snack","loot"])i.length<3&&i.push(a);return i.sort(()=>Math.random()-.5).map(a=>this.card(a))}card(t){const e=Dn[t]||uh[t],n=this.level(t);return{id:t,icon:e.icon,name:e.name,kind:e.kind,lv:n,max:e.max||0,desc:e.desc(n+1)}}take(t){const e=this.g;if(uh[t]){if(t==="snack")e.addTime(6,!0);else{const n=Math.max(50,Math.round(e.cash*.25));e.cash+=n,e.popText(e.ball.x,e.ball.r*3,e.ball.z,`+$${n}`,!0)}return}this.lv[t]=this.level(t)+1,Dn[t].kind==="active"&&(this.cd[t]=Math.min(this.cd[t]??.5,.5))}hud(){const t=[];for(const e of Object.keys(this.lv)){const n=Dn[e],i=n.kind==="active"?ne((this.cd[e]||0)/n.cd(this.lv[e]),0,1):0;t.push({id:e,icon:n.icon,lv:this.lv[e],kind:n.kind,cd:i,flash:this.flash[e]||0})}return t}update(t){const e=this.g;for(const n of Object.keys(this.flash))this.flash[n]=Math.max(0,this.flash[n]-t);for(let n=this.fx.length-1;n>=0;n--){const i=this.fx[n];i.t-=t,i.t<=0&&(this.fx.splice(n,1),(e.state==="play"||e.state==="end")&&i.fn())}if(this.updateBreath(t),this.updateMissiles(t),e.state==="play")for(const n of Object.keys(this.lv)){const i=Dn[n];i.kind==="active"&&(this.cd[n]=(this.cd[n]??0)-t,!(this.cd[n]>0||!this.ready(n))&&(this.cd[n]=i.cd(this.lv[n]),this.flash[n]=.35,this.cast(n,this.lv[n])))}}after(t,e){this.fx.push({t,fn:e})}facing(){const t=this.g.ball,e=t.monster;if(e)return[Math.cos(e.yaw),-Math.sin(e.yaw)];const n=t.speed;return n>.5?[t.vx/n,t.vz/n]:[0,-1]}range(t,e){const n=this.g.ball.r;switch(t){case"breath":return n*(4.5+.7*e)+2;case"spin":return n*(2.4+.35*e)+1;case"quake":return n*(3.2+.6*e)+2;case"missiles":return n*9+14;default:return n*(5+.8*e)+5}}ready(t){const e=this.g,n=e.ball,i=this.lv[t],s=this.range(t,i);if(t==="missiles")return this.targets(1,s).length>0;if(t==="roar"){for(const a of e.chaos.enemies.list)if(!a.dead&&Math.hypot(a.x-n.x,a.z-n.z)<s)return!0;return this.anyIn(n.x,n.z,s*.55)}if(t==="breath"){const[a,o]=this.facing();return this.anyIn(n.x+a*n.r*.5,n.z+o*n.r*.5,s,[a,o,.82])}return this.anyIn(n.x,n.z,t==="quake"?s*.8:s)}anyIn(t,e,n,i=null){const s=this.g,a=(o,l,c)=>!i||c<1||(o*i[0]+l*i[1])/c>=i[2];for(const o of s.world.query(t,e,n)){const l=o.t==="b"?ne(t,o.x-o.w/2,o.x+o.w/2):o.x,c=o.t==="b"?ne(e,o.z-o.d/2,o.z+o.d/2):o.z,h=Math.hypot(l-t,c-e);if(h<n&&a(l-t,c-e,h))return!0}for(const o of s.world.cars.list){if(!o.alive)continue;const l=Math.hypot(o.x-t,o.z-e);if(l<n&&a(o.x-t,o.z-e,l))return!0}for(const o of s.chaos.enemies.list){if(o.dead)continue;const l=Math.hypot(o.x-t,o.z-e);if(l<n&&a(o.x-t,o.z-e,l))return!0}return!1}hitArea(t,e,n,i,s={}){const a=this.g,o=a.world,l=s.edge??.3,c=s.cone,h=(u,f,d)=>!c||d<1||(u*c[0]+f*c[1])/d>=c[2];for(const u of[...o.query(t,e,n+1)])if(u.alive)if(u.t==="b"){const f=ne(t,u.x-u.w/2,u.x+u.w/2),d=ne(e,u.z-u.d/2,u.z+u.d/2),g=Math.hypot(f-t,d-e);if(g>n||!h(f-t,d-e,g))continue;const x=u.kind==="boss"?.25:1;a.applyBuildingDamage(u,i*x*(1-l*g/n),f,d,u.x-t,u.z-e)}else{const f=Math.hypot(u.x-t,u.z-e);if(f>n+u.r||!h(u.x-t,u.z-e,f))continue;a.destroyStatic(u,u.x-t,u.z-e)}for(const u of o.cars.list){if(!u.alive)continue;const f=Math.hypot(u.x-t,u.z-e);f>n+u.hw||!h(u.x-t,u.z-e,f)||a.destroyCar(u,u.x-t||1,u.z-e,s.carSpeed??12)}if(s.enemyMul!==0)for(const u of a.chaos.enemies.list){if(u.dead)continue;const f=u.x-t,d=u.z-e,g=Math.hypot(f,d)||1;if(!(g>n+u.r||!h(f,d,g))){if(u.hp-=i*(s.enemyMul??1)*(1-l*Math.min(1,g/n)),u.hp<=0){a.chaos.killEnemy(u,f/g,d/g);continue}s.knock&&(u.vx+=f/g*s.knock,u.vz+=d/g*s.knock),s.stun&&(u.stun=Math.max(u.stun||0,s.stun))}}}cast(t,e){const n=this.g,i=n.ball,s=n.world,a=i.monster,o=i.power*this.powerMult*(n.stats.powerMult||1),l=this.range(t,e);if(t==="breath")this.breath={t:0,T:.75,R:l,dmg:o*(.55+.2*e),next:.1},a&&a.breath(.75),n.sound.breath();else if(t==="spin")a&&a.spin(.5),n.sound.whoosh(),this.after(.22,()=>{s.rings.spawn(i.x,i.z,i.r,l*1.15,16773832,.4);for(let c=0;c<12;c++){const h=c/12*Math.PI*2;s.puffs.spawn(i.x+Math.cos(h)*l*.7,.4,i.z+Math.sin(h)*l*.7,i.r*.5,Math.cos(h)*4,.8,Math.sin(h)*4,.9,.6)}this.hitArea(i.x,i.z,l,o*(1.3+.45*e),{edge:.2,carSpeed:16,enemyMul:1.2,knock:10}),n.rig.shake(.3),n.sound.boom(.5)});else if(t==="quake")a&&a.stomp(.5),this.after(.34,()=>{s.rings.spawn(i.x,i.z,i.r*.6,l*1.2,16765834,.6),s.rings.spawn(i.x,i.z,i.r*.3,l*.75,16777215,.35);for(let c=0;c<18;c++){const h=c/18*Math.PI*2,u=j(.6,1);s.puffs.spawn(i.x+Math.cos(h)*i.r*1.2,.3,i.z+Math.sin(h)*i.r*1.2,i.r*.7*u,Math.cos(h)*l*.9,1.2,Math.sin(h)*l*.9,.88,.8)}this.hitArea(i.x,i.z,l,o*(1.2+.4*e),{edge:.5,carSpeed:20,enemyMul:1,knock:14}),n.rig.shake(.75),n.rig.kick(.4),n.hitstop=Math.max(n.hitstop,.05),n.sound.boom(1),n.sound.stomp(1)});else if(t==="missiles"){const c=1+e,h=this.targets(c,l);a&&a.pulse(.6);for(let u=0;u<c&&h.length;u++){const f=h[u%h.length];this.after(u*.09,()=>this.launch(f,e,o))}}else t==="roar"&&(a&&a.roar(.95),n.sound.roar(.9+Math.min(i.r,8)*.06),this.after(.18,()=>{s.rings.spawn(i.x,i.z,i.r,l,10479871,.55),s.rings.spawn(i.x,i.z,i.r*.5,l*.65,16777215,.35),s.spark(i.x,i.r*2,i.z,18,1.4),n.rig.shake(.5);for(const c of n.chaos.enemies.list){if(c.dead)continue;const h=c.x-i.x,u=c.z-i.z,f=Math.hypot(h,u)||1;f>l+c.r||(c.hp-=o*(1.6+.6*e),c.hp<=0?n.chaos.killEnemy(c,h/f,u/f):(c.stun=Math.max(c.stun||0,1.5+.3*e),c.vx+=h/f*16,c.vz+=u/f*16))}this.hitArea(i.x,i.z,l*.6,o*(.4+.15*e),{edge:.6,carSpeed:14,enemyMul:0})}))}updateBreath(t){const e=this.breath;if(!e)return;const n=this.g,i=n.ball;if(e.t+=t,e.t>=e.T||n.state==="results"){this.breath=null;return}const[s,a]=this.facing(),o=i.rVis*zn,l=i.x+s*1.25*o,c=i.z+a*1.25*o,h=2.25*o,u=.42,f=e.R/u;for(let d=0;d<7;d++){const g=j(-.38,.38),x=Math.cos(g),m=Math.sin(g),p=s*x-a*m,y=a*x+s*m,w=j(.75,1.05);n.world.fire.spawn(l,h,c,o*j(.13,.24),p*f*w,-h/u*j(.55,.9),y*f*w,1,u*j(.8,1.1),d%4?v_:mh)}Math.random()<.5&&n.world.puffs.spawn(l+s*e.R*.6,1,c+a*e.R*.6,o*.5,s*2,2.5,a*2,.4,1.1,[.3,.27,.26]),e.t>=e.next&&(e.next+=.18,this.hitArea(i.x+s*i.r*.5,i.z+a*i.r*.5,e.R,e.dmg,{cone:[s,a,.82],edge:.3,carSpeed:10,enemyMul:.8}))}targets(t,e){const n=this.g,i=n.ball,s=i.r*2.2+2,a=[],o=(c,h)=>{const u=Math.hypot(c-i.x,h-i.z);return u>s&&u<e?u:-1},l=[];for(const c of n.chaos.enemies.list){if(c.dead)continue;const h=o(c.x,c.z);h>0&&l.push([h,{obj:c,enemy:!0}])}l.sort((c,h)=>c[0]-h[0]);for(const[,c]of l)a.length<t&&a.push(c);if(a.length<t){const c=[];for(const h of n.world.query(i.x,i.z,e)){if(h.t!=="b"||h.kind==="boss")continue;const u=o(h.x,h.z);u>0&&c.push([u,{obj:h}])}c.sort((h,u)=>h[0]-u[0]);for(const[,h]of c)a.length<t&&a.push(h)}if(a.length<t)for(const c of n.world.cars.list){if(a.length>=t)break;c.alive&&o(c.x,c.z)>0&&a.push({obj:c})}return a}launch(t,e,n){const i=this.g,s=i.ball;if(this.missiles.length>=kr)return;const[a,o]=this.facing(),l=s.rVis*zn,c=s.x-a*.4*l+j(-.3,.3)*l,h=s.z-o*.4*l+j(-.3,.3)*l,u=Math.hypot(t.obj.x-c,t.obj.z-h);this.missiles.push({t:0,T:.55+u/50,sx:c,sy:2.4*l,sz:h,tx:t.obj.x,tz:t.obj.z,obj:t.obj,enemy:!!t.enemy,h:2+u*.22+l*.5,blast:s.r*(1.1+.1*e)+1.5,dmg:n*(1.4+.3*e),size:.16*l+.18,spin:j(0,6)}),i.sound.missile()}updateMissiles(t){const e=this.g,n=this.missiles;for(let i=n.length-1;i>=0;i--){const s=n[i];s.t+=t,s.enemy&&!s.obj.dead&&(s.tx=s.obj.x,s.tz=s.obj.z);const a=Math.min(1,s.t/s.T),o=(s.sx+s.tx)/2,l=(s.sz+s.tz)/2,c=Math.max(s.sy,1)+s.h,h=(1-a)*(1-a),u=2*(1-a)*a,f=a*a,d=h*s.sx+u*o+f*s.tx,g=h*s.sy+u*c+f*1,x=h*s.sz+u*l+f*s.tz;s.x=d,s.y=g,s.z=x,e.world.fire.spawn(d,g,x,s.size*.8,j(-1,1),j(0,1.5),j(-1,1),1,.25,mh),a>=1&&(n.splice(i,1),e.chaos.explode(s.tx,s.tz,s.blast,s.dmg,0,!1))}for(let i=0;i<kr;i++){const s=n[i];if(!s){this.mesh.setMatrixAt(i,ph);continue}s.spin+=t*12,dh.setFromEuler(__.set(s.spin,s.spin*.7,0)),fh.compose(g_.set(s.x,s.y,s.z),dh,x_.setScalar(s.size)),this.mesh.setMatrixAt(i,fh)}this.mesh.instanceMatrix.needsUpdate=!0}}const na=[{id:"rex",prefix:"mon_",name:"REX",color:"#3aa357",tag:"Balanced · grows 20% faster",stats:{speed:1,armor:1,power:1,size:1,xp:1.2},start:null,anim:{armSwing:.35},unlock:null},{id:"magma",prefix:"mg_",name:"MAGMA",color:"#ff5a1a",tag:"Starts with FIRE BREATH · burning footprints · tough but slow",stats:{speed:.9,armor:1.4,power:1,size:1.05,xp:1},start:"breath",anim:{armSwing:.3},unlock:{cash:15e3}},{id:"volt",prefix:"vt_",name:"VOLT",color:"#4ff2ff",tag:"Starts with THUNDER ROAR · dashes end in a lightning blast · fast but fragile",stats:{speed:1.2,armor:.8,power:1,size:.95,xp:1,dashCd:.75},start:"roar",anim:{armSwing:.25},unlock:{cash:4e4}},{id:"titan",prefix:"tt_",name:"TITAN",color:"#9aa3ad",tag:"Starts with QUAKE STOMP · huge and hits 30% harder · slow",stats:{speed:.85,armor:1.2,power:1.3,size:1.15,xp:1},start:"quake",anim:{armSwing:.65},unlock:{boss:1}}],gh=r=>na.find(t=>t.id===r)||na[0];function Gu(r,t){return!t.unlock||(r.owned||[]).includes(t.id)?{owned:!0}:t.unlock.cash?{owned:!1,cost:t.unlock.cash,canBuy:r.cash>=t.unlock.cash}:{owned:!1,boss:t.unlock.boss,free:(r.bossKills||0)>=t.unlock.boss}}const vs=[{id:"sunny",name:"SUNNY CITY",seed:7,theme:"classic",icon:"🏙️",tag:"Suburbs, parks and a downtown tower",skies:["dusk","night","day"],boss:{model:"boss_tower",hp:6e3,bonus:5e3,h:74},mul:1,heli:!1,unlock:null},{id:"neon",name:"NEON BAY",seed:23,theme:"neon",icon:"🌃",tag:"Neon skyline, harbor & fuel depot · attack choppers · 1.8x cash",skies:["night","dusk","night"],boss:{model:"neon_spire",hp:16e3,bonus:15e3,h:104},mul:1.8,heli:!0,unlock:{bossKills:1}}],xh=r=>vs.find(t=>t.id===r)||vs[0];function tl(r,t){return!t.unlock||(r.bossKills||0)>=t.unlock.bossKills}const ks={suburb:[16171659,16244891,12575648,16033446,11917559,14996213,16117731],roof:[14243643,12600879,4878245,7032639,4161386,14711359],mid:[14250587,14927772,8176824,14853707,13209451,15784373,11060870],down:[10467536,13621472,9085371,12174537,14735048,8366025,14205861],car:[15087942,15858414,4553629,16758531,2792847,8599788,16483584,2829634]},y_={mid:[7031690,4156298,9063275,4950650,6118010,8018507,4872842],down:[2833259,4009835,2051947,4928880,2381418,4869994,3620971,5978731]},b_=[14240314,3112883,3121003,15245882,9064376,14707242,3820138,13156528],S_=[["car_sedan",.32],["car_compact",.54],["car_taxi",.66],["car_police",.71],["car_van",.81],["car_tanker",.9],["car_bus",1]],T_=(r,t,e)=>Math.max(5,Math.round(.06*Math.pow(r*t*e,1.1)));function w_(r=7,t="classic"){const e=wl(r),n=t==="neon",i=n?{...ks,...y_}:ks,{blocks:s,cell:a,half:o,road:l,walk:c,block:h}=ee,u=(s-1)/2,f=[],d=[],g=[],x=(M,L,S,T,A,v,_,R=null)=>{const D=_==="boss"?Ei.bossHp:_==="house"?Math.min(8.5,4+S*T*A*.03):T_(S,T,A);f.push({x:M,z:L,w:S,d:T,h:A,color:v,kind:_,roof:R,hp:D,neon:n})},m=(M,L,S=1,T="tree_round")=>d.push({type:T,x:M,z:L,s:S*(.85+e()*.4),rot:e()*Math.PI*2}),p=(M,L)=>Math.atan2(-L,M),y=(M,L,S,T=0)=>d.push({type:M,x:L,z:S,s:1,rot:T});for(let M=0;M<s;M++)for(let L=0;L<s;L++){const S=-o+M*a+l/2,T=-o+L*a+l/2,A=Math.max(Math.abs(M-u),Math.abs(L-u));let v;n?(v=A===0?"plaza":L===s-1?"harbor":A<=2?"down":"mid",v==="mid"&&e()<.06&&(v="park")):(v=A===0?"plaza":A===1?"down":A===2?"mid":"suburb",v!=="plaza"&&e()<.1&&(v="park")),g.push({x0:S,z0:T,x1:S+h,z1:T+h,type:v});const _=S+c+.6,R=T+c+.6,D=h-(c+.6)*2;if(v==="plaza"){const P=S+h/2,U=T+h/2;x(P,U,13,13,64,5211865,"boss");for(let H=0;H<12;H++){const z=H/12*Math.PI*2+Math.PI/12;m(P+Math.cos(z)*9.6,U+Math.sin(z)*9.6,.9,H%2?"tree_pine":"tree_round")}for(let H=0;H<4;H++){const z=H/4*Math.PI*2;y("prop_bench",P+Math.cos(z)*8.6,U+Math.sin(z)*8.6,Math.atan2(Math.cos(z),Math.sin(z)))}}else if(v==="suburb"){const U=D/3;for(let H=0;H<3;H++)for(let z=0;z<3;z++){const X=_+H*U,k=R+z*U;if(e()<.8){const J=3.8+e()*2,Q=3.8+e()*2,mt=2.6+e()*1.8,Ut=X+U/2+(e()-.5)*(U-J-.6),Yt=k+U/2+(e()-.5)*(U-Q-.6),Y={color:Ln(ks.roof,e),h:1.3+e()*.9,alongX:J>=Q};if(x(Ut,Yt,J,Q,mt,Ln(ks.suburb,e),"house",Y),e()<.55){const nt=Ut<X+U/2?X+U-1.1:X+1.1,gt=Yt<k+U/2?k+U-1.1:k+1.1;m(nt,gt,.8,e()<.5?"tree_bush":"tree_round")}}else m(X+U*.35,k+U*.4,1,e()<.35?"tree_pine":"tree_round"),e()<.6&&m(X+U*.7,k+U*.65,.9,"tree_bush")}}else if(v==="mid"){const U=D/2;for(let H=0;H<2;H++)for(let z=0;z<2;z++){const X=_+H*U,k=R+z*U;if(e()<(n?.35:.2)){const J=(U-1.6)/2;for(let Q=0;Q<2;Q++)x(X+.6+J/2+Q*(J+.4),k+U/2,J,U-2.4,4+e()*3,Ln(i.mid,e),"shop")}else{const J=7.2+e()*2.8,Q=7.2+e()*2.8;x(X+U/2,k+U/2,J,Q,(n?9:6)+e()*9,Ln(i.mid,e),"apartment")}}}else if(v==="down")if(e()<(n?.45:.25)){const P=15+e()*3;x(S+h/2,T+h/2,P,P,(n?40:32)+e()*(n?20:14),Ln(i.down,e),"tower")}else{const U=D/2;for(let H=0;H<2;H++)for(let z=0;z<2;z++){const X=7.8+e()*2.6,k=7.8+e()*2.6;x(_+H*U+U/2,R+z*U+U/2,X,k,(n?18:14)+e()*(n?22:18),Ln(i.down,e),"office")}}else if(v==="harbor")if(M%3===1)for(let P=0;P<2;P++)for(let U=0;U<2;U++)y("prop_fueltank",_+D*(.26+P*.48),R+D*(.26+U*.48),e()*6.28);else for(let P=0;P<3;P++)for(let U=0;U<4;U++){if(e()<.15)continue;const H=_+3.6+P*7.2,z=R+2.2+U*5.6,X=1+Math.floor(e()*3);for(let k=0;k<X;k++)d.push({type:"prop_container",x:H,z,y:k*2.6,s:1,rot:0,color:Ln(b_,e)})}else{const P=10+Math.floor(e()*8);for(let z=0;z<P;z++){const X=_+1+e()*(D-2),k=R+1+e()*(D-2),J=X-(S+h/2),Q=k-(T+h/2);J*J+Q*Q<36||m(X,k,1.1,e()<.4?"tree_pine":"tree_round")}x(_+2,R+2,2.4,2.4,2.4,Ln(i.mid,e),"kiosk");const U=S+h/2,H=T+h/2;for(let z=0;z<4;z++){const X=z/4*Math.PI*2+Math.PI/4;y("prop_bench",U+Math.cos(X)*5.2,H+Math.sin(X)*5.2,Math.atan2(-Math.cos(X),-Math.sin(X)))}}if(v!=="plaza"){const P=c*.5;y("prop_lamp",S+1.2,T+P,p(0,-1)),y("prop_lamp",S+h-1.2,T+h-P,p(0,1)),y("prop_lamp",S+P,T+h-1.2,p(-1,0)),y("prop_lamp",S+h-P,T+1.2,p(1,0)),(v==="mid"||v==="down")&&(y("prop_lamp",S+h/2,T+P,p(0,-1)),y("prop_lamp",S+h/2,T+h-P,p(0,1)));const U=Math.floor(e()*4),H=(e()<.5?.3:.7)*h,z=[[S+H,T+P],[S+H,T+h-P],[S+P,T+H],[S+h-P,T+H]][U];if(e()<.75&&y("prop_hydrant",z[0],z[1],e()*6.28),e()<.7){const X=(U+1+Math.floor(e()*3))%4,k=(v==="mid"||v==="down"?.62:.5)*h,J=[[S+k,T+P],[S+k,T+h-P],[S+P,T+k],[S+h-P,T+k]][X];y("prop_bin",J[0],J[1],0)}if((v==="mid"||v==="down")&&e()<.45){const X=Math.floor(e()*4);for(let k=0;k<3;k++){const J=.42*h-k*.78,Q=[[S+J,T+P],[S+J,T+h-P],[S+P,T+J],[S+h-P,T+J]][X];y("prop_barrel",Q[0],Q[1],e()*6.28)}}}if(v==="suburb"||v==="park")for(let P=1;P<5;P++){const U=S+h/5*P;e()<.45&&m(U,T+c*.5,.75),e()<.45&&m(U,T+h-c*.5,.75);const H=T+h/5*P;e()<.45&&m(S+c*.5,H,.75),e()<.45&&m(S+h-c*.5,H,.75)}}if(!n){const M={x:ee.cell*.5+9,z:o-3-12.5,w:4.2,d:4.2},L=(S,T)=>Math.abs(S.x-M.x)<M.w/2+(S.w||0)/2+T&&Math.abs(S.z-M.z)<M.d/2+(S.d||0)/2+T;for(let S=f.length-1;S>=0;S--)L(f[S],1.2)&&f.splice(S,1);for(let S=d.length-1;S>=0;S--)L(d[S],1.4)&&d.splice(S,1);f.push({x:M.x,z:M.z,w:M.w,d:M.d,h:14,color:10504758,kind:"landmark",roof:null,hp:15,neon:!1})}const w=[];for(let M=0;M<=s;M++){const L=-o+M*a;for(const S of["x","z"])for(const T of[1,-1]){const A=e()<.5?2:1;for(let v=0;v<A;v++){const _=e();let R="car_sedan";for(const[D,P]of S_)if(_<P){R=D;break}w.push({type:R,axis:S,dir:T,line:L+T*2.1*(S==="x"?1:-1),t:-o+e()*o*2,speed:R==="car_bus"?4+e()*2:5+e()*4,color:Ln(ks.car,e)})}}}return{buildings:f,trees:d,cars:w,lots:g}}const $r={uBall:{value:new I(0,0,-1e3)},uHole:{value:0},uBack:{value:1}},E_=`
uniform vec3 uBall;
uniform float uHole;
uniform float uBack;
`,A_=`
#include <clipping_planes_fragment>
if (uHole > 0.0) {
  vec3 P = -vViewPosition;
  float bl = length(uBall);
  vec3 dir = uBall / bl;
  float t = dot(P, dir);
  if (t < bl - uBack && t > 0.0) {
    float R = uHole * (t / bl);
    float dist = length(P - dir * t);
    if (dist < R) {
      float edge = smoothstep(R * 0.7, R, dist);
      float n = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453);
      if (n > edge) discard;
    }
  }
}
`;function Wu(r){Object.assign(r.uniforms,$r),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+E_).replace("#include <clipping_planes_fragment>",A_)}function Xu(r,t){const e=(Math.sin(t*91.7+13.1)*43758.5453%1+1)%1;switch(r.kind){case"house":return{style:0,store:!1};case"shop":return{style:0,store:!0};case"kiosk":return{style:0,store:!0};case"apartment":return{style:3,store:e<(r.neon?.8:.5)};case"office":return{style:e<(r.neon?.5:.3)?2:1,store:r.neon?e>.25:e>.6};case"landmark":return{style:4,store:!1};default:return{style:2,store:!1}}}const rs=1.7,El=r=>r>9?2.2:1.9,R_=r=>Math.max(1,Math.floor((r-1.35)/El(r))),qs=r=>Math.max(1,Math.floor((r-.5)/rs)),Qa=(r,t)=>(r-qs(r)*rs)/2+(t+.5)*rs,C_=r=>Math.min(.9+El(r),r-.15),_h=`
varying vec3 vBLocal;
varying vec3 vBSize;
varying vec3 vBNormal;
flat varying vec2 vBSeed;
varying float vDmg;
flat varying float vStyle;
`,P_=`
#include <begin_vertex>
vec3 bSize = vec3(1.0);
#ifdef USE_INSTANCING
  bSize = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
#endif
vBSize = bSize;
vBSeed = vec2(float(gl_InstanceID) * 7.31, float(gl_InstanceID) * 3.17);
vBLocal = vec3(position.x + 0.5, position.y, position.z + 0.5) * bSize;
vBNormal = normal;
vDmg = aDmg;
vStyle = aStyle;
`,L_=`
float bBand(float x, float a, float b, float d) {
  return clamp(smoothstep(a - d, a + d, x) - smoothstep(b - d, b + d, x), 0.0, 1.0);
}
// 贴近整数位置的细线（窗棂、竖梃、楼层线），w 为半宽
float bLine(float x, float w, float d) {
  float e = abs(fract(x + 0.5) - 0.5);
  return 1.0 - smoothstep(w - d, w + d, e);
}
float bHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
`,I_=`
#include <color_fragment>
vec3 bEm = vec3(0.0);
vec3 bRefl = vec3(0.0);
{
  vec3 base = diffuseColor.rgb;
  if (vBNormal.y > 0.5) {
    float edge = min(min(vBLocal.x, vBSize.x - vBLocal.x), min(vBLocal.z, vBSize.z - vBLocal.z));
    float sp = bHash(floor(vBLocal.xz * 2.5) + vBSeed);
    diffuseColor.rgb = base * mix(0.56 + 0.08 * sp, 0.97, step(edge, 0.38));
  } else if (vBNormal.y > -0.5) {
    bool xFace = abs(vBNormal.x) > 0.5;
    float u = xFace ? vBLocal.z : vBLocal.x;
    float fw = xFace ? vBSize.z : vBSize.x;
    float v = vBLocal.y;
    float H = vBSize.y;
    float style = floor(vStyle + 0.01);
    float store = step(0.25, fract(vStyle + 0.01));
    float ws = 1.7;
    float fh = H > 9.0 ? 2.2 : 1.9;
    float nCols = max(1.0, floor((fw - 0.5) / ws));
    float cu = (u - (fw - nCols * ws) * 0.5) / ws;
    float nF = max(1.0, floor((H - 1.35) / fh));
    float cv = (v - 0.9) / fh;
    vec2 gq = vec2(cu, cv);
    vec2 f = fract(gq);
    // 抗锯齿：用屏幕导数做柔边，远处窗格小于几个像素时整体过渡成平均颜色，避免闪烁
    vec2 dq = max(fwidth(gq), vec2(1e-4));
    float du = max(fwidth(u), 1e-4);
    float dv = max(fwidth(v), 1e-4);
    float far = smoothstep(0.3, 0.7, max(dq.x, dq.y));
    float inX = step(0.0, cu) * step(cu, nCols);
    float inY = step(store, cv) * step(cv, nF);
    float area = inX * inY;
    vec2 fid = vec2(vBNormal.x * 13.0, vBNormal.z * 7.0);
    float h = bHash(floor(gq) + vBSeed + fid);
    // 黄昏/夜里一部分窗户亮灯（亮灯比例和自发光强度由光照预设控制）
    float lit = step(1.0 - uLitFrac, h);
    // 白天“亮灯”的窗只是窗帘颜色略暖（整块米色会像补丁），黄昏和夜里才完全显示灯光
    float litK = 0.3 + 0.7 * min(uNight * 2.0, 1.0);
    vec3 warm = mix(vec3(1.0, 0.6, 0.28), vec3(1.0, 0.82, 0.52), fract(h * 7.0));
    // 玻璃带一点天空反射色（黄昏偏橙紫、夜里深蓝），颜色来自光照预设
    vec3 glass = mix(mix(vec3(0.28, 0.43, 0.6), vec3(0.72, 0.87, 0.98), f.y), mix(uReflLow, uReflTop, f.y) * 0.7, 0.35) * uGlassDim;
    float emK = 1.0;
    vec3 trim = mix(base, vec3(0.96, 0.95, 0.92), 0.78);
    vec3 col = base;
    float win = 0.0;
    float cov = 0.3;
    if (style < 0.5) {
      // 普通窗：白窗框 + 窗台和窗台下的阴影 + 十字窗棂
      win = bBand(f.x, 0.25, 0.75, dq.x) * bBand(f.y, 0.27, 0.78, dq.y) * area;
      float frame = clamp(bBand(f.x, 0.21, 0.79, dq.x) * bBand(f.y, 0.23, 0.82, dq.y) * area - win, 0.0, 1.0);
      float sx = bBand(f.x, 0.17, 0.83, dq.x) * area;
      float sill = sx * bBand(f.y, 0.17, 0.23, dq.y);
      float shd = sx * bBand(f.y, 0.11, 0.17, dq.y);
      float mull = clamp(bLine(f.x - 0.5, 0.022, dq.x) + bBand(f.y, 0.555, 0.585, dq.y), 0.0, 1.0) * win;
      col = mix(base, base * 0.68, shd);
      col = mix(col, trim, frame);
      col = mix(col, trim * 0.9, sill);
      col = mix(col, mix(glass, warm, lit * litK), win);
      col = mix(col, trim * mix(1.0, 0.5, lit), mull);
      win *= 1.0 - mull;
    } else if (style < 1.5) {
      // 办公楼：每层一条通长玻璃带 + 深色竖向窗棂 + 窗下浅色檐线
      float g = bBand(u, 0.45, fw - 0.45, du) * inY;
      float band = bBand(f.y, 0.3, 0.86, dq.y) * g;
      float mull = bLine(cu * 2.0, 0.035, dq.x * 2.0);
      float ledge = bBand(f.y, 0.86, 0.92, dq.y) * g;
      // 亮灯按“每层一段连续的几格”成片出现，不是一格一格的棋盘
      float h2 = bHash(vec2(floor(cu * 2.0 / 3.0), floor(cv)) + vBSeed + fid);
      lit = step(1.0 - uLitFrac * 0.8, h2);
      warm = mix(vec3(0.95, 0.94, 0.88), vec3(1.0, 0.8, 0.5), step(0.5, fract(h2 * 5.0)));
      float ry = smoothstep(0.3, 0.86, f.y);
      vec3 rv = mix(uReflLow, uReflTop, ry);
      vec3 rib = mix(mix(vec3(0.18, 0.27, 0.38), vec3(0.6, 0.74, 0.88), ry) * uGlassDim, rv * 0.55, 0.45);
      bRefl += rv * band * (1.0 - lit) * 0.12;
      emK = 0.55;
      col = mix(base, base * 1.1 + 0.05, ledge);
      col = mix(col, mix(rib, warm, lit * litK), band);
      col = mix(col, base * 0.45, band * mull);
      win = band * (1.0 - mull);
      area = g;
      cov = 0.5;
    } else if (style < 2.5) {
      // 玻璃幕墙：整面玻璃 + 竖梃 + 楼层线，玻璃按高度反射天空渐变，每块玻璃深浅略有不同
      float g = bBand(u, 0.2, fw - 0.2, du) * bBand(v, store > 0.5 ? 0.9 + fh : 0.7, H - 0.55, dv);
      float slab = bLine(cv, 0.06, dq.y);
      float mull = bLine(cu, 0.03, dq.x);
      float sub = bLine(cu * 2.0, 0.015, dq.x * 2.0) * (1.0 - mull);
      // 亮灯成片：每层连续 3 格一组；整面玻璃反射天空（自发光的一小部分，不受朝向明暗影响，才像玻璃）
      float hl = bHash(vec2(floor(cu / 3.0), floor(cv)) + vBSeed + fid);
      lit = step(1.0 - uLitFrac * 0.7, hl);
      warm = mix(vec3(0.95, 0.94, 0.88), vec3(1.0, 0.82, 0.55), step(0.6, fract(hl * 5.0)));
      vec3 rv = mix(uReflLow, uReflTop, clamp(v / H * 0.75 + f.y * 0.3, 0.0, 1.0));
      vec3 sky = max(rv * 0.62, vec3(0.04, 0.06, 0.1));
      vec3 cw = mix(sky, base * 0.6, 0.25) * (0.85 + 0.3 * h);
      emK = 0.5;
      win = g * (1.0 - slab) * (1.0 - mull);
      bRefl += rv * win * (1.0 - lit) * (0.16 + 0.08 * h);
      col = mix(base, base * 0.75, g * slab);
      col = mix(col, mix(base, vec3(0.86, 0.9, 0.95), 0.6), g * mull);
      col = mix(col, mix(cw, warm, lit * litK), win);
      col = mix(col, cw * 0.7, win * sub * (1.0 - lit));
      area = g;
      cov = 0.82;
    } else if (style < 3.5) {
      // 砖墙公寓：错缝砖纹（远处淡出）+ 白窗框 + 每层浅色腰线和腰线下的阴影
      vec2 bq = vec2(u / 0.48, v / 0.21);
      bq.x += 0.5 * mod(floor(bq.y), 2.0);
      vec2 bf = fract(bq);
      vec2 bd = max(fwidth(bq), vec2(1e-4));
      float bfade = 1.0 - smoothstep(0.2, 0.55, max(bd.x, bd.y));
      float mortar = 1.0 - bBand(bf.x, 0.07, 0.93, bd.x) * bBand(bf.y, 0.12, 0.88, bd.y);
      float bn = bHash(floor(bq) + vBSeed);
      vec3 wall = base * (0.9 + 0.18 * bn * bfade);
      wall = mix(wall, mix(base, vec3(0.9, 0.88, 0.84), 0.5), mortar * bfade * 0.7);
      win = bBand(f.x, 0.28, 0.72, dq.x) * bBand(f.y, 0.27, 0.8, dq.y) * area;
      float frame = clamp(bBand(f.x, 0.23, 0.77, dq.x) * bBand(f.y, 0.22, 0.85, dq.y) * area - win, 0.0, 1.0);
      float mull = bLine(f.x - 0.5, 0.02, dq.x) * win;
      float gl = bBand(u, 0.15, fw - 0.15, du) * step(store - 0.1, cv) * step(cv, nF + 0.1);
      float ledge = bBand(f.y, 0.0, 0.07, dq.y) * gl;
      float lsh = bBand(f.y, 0.93, 1.0, dq.y) * gl;
      vec3 wt = vec3(0.95, 0.94, 0.9);
      col = mix(wall, wall * 0.6, lsh);
      col = mix(col, wt * 0.92, ledge);
      col = mix(col, wt, frame);
      col = mix(col, mix(glass, warm, lit * litK), win);
      col = mix(col, wt * mix(1.0, 0.5, lit), mull);
      win *= 1.0 - mull;
      cov = 0.26;
    } else {
      // 烟囱：错缝砖纹、没有窗，顶部两道白色警示环和熏黑的烟囱口
      vec2 bq = vec2(u / 0.48, v / 0.21);
      bq.x += 0.5 * mod(floor(bq.y), 2.0);
      vec2 bf = fract(bq);
      vec2 bd = max(fwidth(bq), vec2(1e-4));
      float bfade = 1.0 - smoothstep(0.2, 0.55, max(bd.x, bd.y));
      float mortar = 1.0 - bBand(bf.x, 0.07, 0.93, bd.x) * bBand(bf.y, 0.12, 0.88, bd.y);
      float bn = bHash(floor(bq) + vBSeed);
      col = base * (0.88 + 0.2 * bn * bfade);
      col = mix(col, mix(base, vec3(0.85, 0.8, 0.75), 0.5), mortar * bfade * 0.6);
      float band = bBand(v, H * 0.76, H * 0.76 + 0.7, dv) + bBand(v, H * 0.87, H * 0.87 + 0.7, dv);
      col = mix(col, vec3(0.95, 0.95, 0.92), clamp(band, 0.0, 1.0));
      col = mix(col, base * 0.3, smoothstep(H - 1.6, H - 0.6, v));
      area = 0.0;
      cov = 0.0;
    }
    bEm += warm * win * lit * emK;
    if (store > 0.5) {
      // 底层店面：深色框 + 大橱窗（黄昏和夜里大多亮着）+ 彩色招牌带（夜里发光）
      float top = min(0.9 + fh, H - 0.15);
      float gTop = top - 0.78;
      float zone = 1.0 - smoothstep(top - dv, top + dv, v);
      float sx = bBand(u, 0.3, fw - 0.3, du);
      float sg = sx * bBand(v, 0.34, gTop, dv);
      float smull = bLine(cu, 0.035, dq.x) * sg;
      float sgn = sx * bBand(v, gTop + 0.12, top - 0.08, dv);
      float sh = bHash(vBSeed + vec2(3.1, 1.7));
      vec3 sc = sh < 0.2 ? vec3(0.95, 0.25, 0.3) : sh < 0.4 ? vec3(0.12, 0.78, 0.82) : sh < 0.6 ? vec3(1.0, 0.76, 0.2) : sh < 0.8 ? vec3(0.35, 0.52, 1.0) : vec3(0.98, 0.42, 0.78);
      float slit = step(0.3, bHash(floor(gq) + vBSeed + fid + 5.3)) * step(0.01, uNight);
      float sy = clamp((v - 0.34) / max(gTop - 0.34, 0.1), 0.0, 1.0);
      vec3 sgl = mix(vec3(0.22, 0.3, 0.38), vec3(0.6, 0.72, 0.82), sy) * uGlassDim;
      vec3 shop = mix(vec3(1.0, 0.78, 0.5), vec3(1.0, 0.92, 0.78), sy);
      vec3 sf = mix(col, vec3(0.2, 0.21, 0.24), sx * step(0.3, v));
      sf = mix(sf, mix(sgl, shop, slit), sg);
      sf = mix(sf, vec3(0.12, 0.12, 0.14), smull);
      sf = mix(sf, sc, sgn);
      col = mix(col, sf, zone);
      bEm += zone * (shop * sg * (1.0 - smull) * slit * 0.5 + sc * sgn * 0.7);
    }
    vec3 gAvg = mix(vec3(0.5, 0.65, 0.79) * uGlassDim, vec3(1.0, 0.71, 0.4), uLitFrac);
    col = mix(col, mix(base, gAvg, cov * area), far);
    bEm = mix(bEm, vec3(1.0, 0.71, 0.4) * cov * area * uLitFrac, far);
    bRefl *= 1.0 - far * 0.4;
    col *= mix(0.72, 1.0, step(0.55, v));
    col *= mix(1.0, 0.82, step(H - 0.3, v));
    diffuseColor.rgb = col;
  }
  if (vDmg > 0.001) {
    // 沿法线往里收一点，避免面上坐标恰好落在整数边界时 floor 抖动出条纹
    vec3 cp = floor((vBLocal - vBNormal * 0.05) * 1.25);
    float n = fract(sin(dot(cp + vec3(vBSeed, 0.0), vec3(12.9898, 78.233, 45.164))) * 43758.5453);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.3, step(n, vDmg * 0.6));
    bEm *= 1.0 - vDmg * 0.7;
    bRefl *= 1.0 - vDmg * 0.7;
  }
}
`;function D_(){const r=[-.5,0,-.5],t=[.5,0,-.5],e=[-.5,0,.5],n=[.5,0,.5],i=[-.5,1,0],s=[.5,1,0],a=[r,s,t,r,i,s,e,n,s,e,s,i,r,e,i,t,s,n],o=new Float32Array(a.flat()),l=new Se;return l.setAttribute("position",new ge(o,3)),l.computeVertexNormals(),l}const Qn=new st,Zi=new xt,to=new we,eo=new I,zr=new I,U_=new I(0,1,0),no=new xt,vh=new xt,N_=new xt,Mh=new I;class F_{constructor(t,e=600){this.max=e;const n=new mn(1,1,1);n.translate(0,.5,0),this.dmg=new Xe(new Float32Array(e),1),this.dmg.setUsage(tn),n.setAttribute("aDmg",this.dmg),this.style=new Xe(new Float32Array(e),1),n.setAttribute("aStyle",this.style),this.uBall=$r.uBall,this.uHole=$r.uHole,this.uBack=$r.uBack;const i=new Ii({color:16777215});i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aDmg;
attribute float aStyle;
`+_h).replace("#include <begin_vertex>",P_),Object.assign(s.uniforms,{uNight:Pe.uNight,uLitFrac:Pe.uLitFrac,uGlassDim:Pe.uGlassDim,uReflLow:Pe.uReflLow,uReflTop:Pe.uReflTop}),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;
uniform float uLitFrac;
uniform float uGlassDim;
uniform vec3 uReflLow;
uniform vec3 uReflTop;
`+_h+L_).replace("#include <color_fragment>",I_).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += bEm * uNight * 1.25 + bRefl;`),Wu(s)},this.mesh=new Gn(n,i,e),this.mesh.instanceMatrix.setUsage(tn),this.mesh.instanceColor=new Xe(new Float32Array(e*3),3),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh),this.roofs=new Gn(D_(),new Ii({color:16777215}),e),this.roofs.instanceMatrix.setUsage(tn),this.roofs.instanceColor=new Xe(new Float32Array(e*3),3),this.roofs.castShadow=this.roofs.receiveShadow=!0,this.roofs.frustumCulled=!1,this.roofs.count=0,t.add(this.roofs),this.list=[],this.fx=new Set,this.falling=new Set,this.onImpact=null,this.onHide=null,this.onFall=null,this.onShake=null}build(t){this.list=t,this.fx.clear(),this.falling.clear();let e=0;t.forEach((n,i)=>{n.idx=i,n.alive=!0,n.fall=null,n.hpLeft=n.hp,n.shake=0,n.flash=0;const s=Xu(n,i);n.style=s.style,n.store=s.store,this.style.array[i]=s.style+(s.store?.5:0),Qn.setHex(n.color),n.lin=[Qn.r,Qn.g,Qn.b],this.dmg.array[i]=0,this.writeMatrix(n),this.writeColor(n),n.roof?(n.roofIdx=e++,Qn.setHex(n.roof.color),this.roofs.instanceColor.setXYZ(n.roofIdx,Qn.r,Qn.g,Qn.b),this.writeRoof(n)):n.roofIdx=-1}),this.style.needsUpdate=!0,this.mesh.count=t.length,this.roofs.count=e,this.flush()}writeMatrix(t,e=0,n=0){const i=this.mesh.instanceMatrix.array,s=t.idx*16,a=t.alive&&!t.proxy?1:0;i.fill(0,s,s+16),i[s]=t.w*a,i[s+5]=t.h*a,i[s+10]=t.d*a,i[s+12]=t.x+e,i[s+13]=t.alive?0:-50,i[s+14]=t.z+n,i[s+15]=1}writeRoof(t,e=0,n=0){if(!(t.roofIdx<0)){if(!t.alive)Zi.makeScale(0,0,0);else{const i=t.roof;eo.set(t.x+e,t.h,t.z+n),to.setFromAxisAngle(U_,i.alongX?0:Math.PI/2),i.alongX?zr.set(t.w+.5,i.h,t.d+.5):zr.set(t.d+.5,i.h,t.w+.5),Zi.compose(eo,to,zr)}this.roofs.setMatrixAt(t.roofIdx,Zi)}}writeColor(t){const e=t.flash,n=t.lin;this.mesh.instanceColor.setXYZ(t.idx,n[0]+(1-n[0])*e,n[1]+(1-n[1])*e,n[2]+(1-n[2])*e)}hit(t,e){t.hpLeft-=e,t.shake=1,t.flash=.85,this.dmg.array[t.idx]=Math.min(1,1-t.hpLeft/t.hp),this.dmg.needsUpdate=!0,this.fx.add(t)}destroy(t){t.alive=!1,t.shake=0,t.flash=0,this.fx.delete(t),this.writeMatrix(t),this.writeRoof(t),this.onHide&&this.onHide(t),this.flush()}startFall(t,e,n){t.alive=!1,t.shake=0,t.flash=.6,this.fx.delete(t),t.fall={t:0,T:.75+t.h*.012,dx:e,dz:n},this.falling.add(t),this.writeFall(t,0),this.flush()}writeFall(t,e){if(t.proxy)return;const n=t.fall,i=t.x+n.dx*(t.w/2),s=t.z+n.dz*(t.d/2);Mh.set(n.dz,0,-n.dx),vh.makeRotationAxis(Mh,e),no.makeTranslation(i,0,s).multiply(vh).multiply(N_.makeTranslation(-i,0,-s)),this.onFall&&this.onFall(t,no),Zi.compose(eo.set(t.x,0,t.z),to.identity(),zr.set(t.w,t.h,t.d)),Zi.premultiply(no),this.mesh.setMatrixAt(t.idx,Zi);const a=t.lin,o=t.flash;this.mesh.instanceColor.setXYZ(t.idx,a[0]+(1-a[0])*o,a[1]+(1-a[1])*o,a[2]+(1-a[2])*o)}update(t){if(this.falling.size){for(const e of this.falling){const n=e.fall;n.t+=t,e.flash=Math.max(0,e.flash-t*3);const i=Math.min(1,n.t/n.T);this.writeFall(e,Math.PI/2*i*i),i>=1&&(this.falling.delete(e),e.fall=null,this.writeMatrix(e),this.onHide&&this.onHide(e),this.onImpact&&this.onImpact(e,n.dx,n.dz))}this.flush()}if(this.fx.size){for(const e of this.fx){e.shake=Math.max(0,e.shake-t*4),e.flash=Math.max(0,e.flash-t*6);const n=e.shake*e.shake*Math.min(.5,.12+e.w*.02),i=(Math.random()-.5)*n,s=(Math.random()-.5)*n;this.writeMatrix(e,i,s),this.writeRoof(e,i,s),this.writeColor(e),this.onShake&&this.onShake(e,i,s),e.shake<=0&&e.flash<=0&&(this.writeMatrix(e),this.writeRoof(e),this.onShake&&this.onShake(e,0,0),this.fx.delete(e))}this.flush()}}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.roofs.instanceMatrix.needsUpdate=!0,this.roofs.instanceColor.needsUpdate=!0}}function ar(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Se;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=yh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const g=yh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function yh(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new ge(a,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const x=h.getComponent(f,g);o.setComponent(f+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function bh(r,t){if(t===If)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===$o||t===pu){let e=r.getIndex();if(e===null){const a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===$o)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class Sh extends ws{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new H_(e)}),this.register(function(e){return new V_(e)}),this.register(function(e){return new Z_(e)}),this.register(function(e){return new J_(e)}),this.register(function(e){return new Q_(e)}),this.register(function(e){return new W_(e)}),this.register(function(e){return new X_(e)}),this.register(function(e){return new q_(e)}),this.register(function(e){return new j_(e)}),this.register(function(e){return new z_(e)}),this.register(function(e){return new Y_(e)}),this.register(function(e){return new G_(e)}),this.register(function(e){return new $_(e)}),this.register(function(e){return new K_(e)}),this.register(function(e){return new B_(e)}),this.register(function(e){return new tv(e)}),this.register(function(e){return new ev(e)})}load(t,e,n,i){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ks.extractUrlBase(t);a=Ks.resolveURL(c,this.path)}else a=Ks.extractUrlBase(t);this.manager.itemStart(t);const o=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new ku(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,a,function(h){e(h),s.manager.itemEnd(t)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const a={},o={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===qu){try{a[kt.KHR_BINARY_GLTF]=new nv(t)}catch(u){i&&i(u);return}s=JSON.parse(a[kt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new mv(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case kt.KHR_MATERIALS_UNLIT:a[u]=new k_;break;case kt.KHR_DRACO_MESH_COMPRESSION:a[u]=new iv(s,this.dracoLoader);break;case kt.KHR_TEXTURE_TRANSFORM:a[u]=new sv;break;case kt.KHR_MESH_QUANTIZATION:a[u]=new rv;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function O_(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const kt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class B_{constructor(t){this.parser=t,this.name=kt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new st(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Oe);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zu(h),c.distance=u;break;case"spot":c=new Xx(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Nn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(e.cache,o,l)})}}class k_{constructor(){this.name=kt.KHR_MATERIALS_UNLIT}getMaterialType(){return Le}extendParams(t,e,n){const i=[];t.color=new st(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Oe),t.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,xe))}return Promise.all(i)}}class z_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class H_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new St(o,o)}return Promise.all(s)}}class V_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class G_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class W_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new st(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],Oe)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,xe)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class X_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class q_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new st().setRGB(o[0],o[1],o[2],Oe),Promise.all(s)}}class j_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Y_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new st().setRGB(o[0],o[1],o[2],Oe),a.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,xe)),Promise.all(s)}}class K_{constructor(t){this.parser=t,this.name=kt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(s)}}class $_{constructor(t){this.parser=t,this.name=kt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:yn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class Z_{constructor(t){this.parser=t,this.name=kt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,a)}}class J_{constructor(t){this.parser=t,this.name=kt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Q_{constructor(t){this.parser=t,this.name=kt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const a=s.extensions[e],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class tv{constructor(t){this.name=kt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class ev{constructor(t){this.name=kt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Ze.TRIANGLES&&c.mode!==Ze.TRIANGLE_STRIP&&c.mode!==Ze.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const g of u){const x=new xt,m=new I,p=new we,y=new I(1,1,1),w=new Gn(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),w.setMatrixAt(M,x.compose(m,p,y));for(const M in l)if(M==="_COLOR_0"){const L=l[M];w.instanceColor=new Xe(L.array,L.itemSize,L.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);ue.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),d.push(w)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const qu="glTF",zs=12,Th={JSON:1313821514,BIN:5130562};class nv{constructor(t){this.name=kt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,zs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==qu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-zs,s=new DataView(t,zs);let a=0;for(;a<i;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===Th.JSON){const c=new Uint8Array(t,zs+a,o);this.content=n.decode(c)}else if(l===Th.BIN){const c=zs+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class iv{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=kt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=el[h]||h.toLowerCase();o[u]=a[h]}for(const h in t.attributes){const u=el[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[t.attributes[h]],d=as[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const g in d.attributes){const x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(d)},o,c,Oe,f)})})}}class sv{constructor(){this.name=kt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class rv{constructor(){this.name=kt.KHR_MESH_QUANTIZATION}}class ju extends rr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[s+a];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,x=g-c,m=-2*d+3*f,p=d-f,y=1-m,w=p-f+u;for(let M=0;M!==o;M++){const L=a[x+M+o],S=a[x+M+l]*h,T=a[g+M+o],A=a[g+M]*h;s[M]=y*L+w*S+m*T+p*A}return s}}const av=new we;class ov extends ju{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return av.fromArray(s).normalize().toArray(s),s}}const Ze={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},as={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wh={9728:Fe,9729:Ge,9984:su,9985:Gr,9986:Gs,9987:Fn},Eh={33071:oi,33648:Zr,10497:us},io={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},el={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lv={CUBICSPLINE:void 0,LINEAR:Js,STEP:Zs},so={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new er({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),r.DefaultMaterial}function vi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Nn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function hv(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;a.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(f)}if(s){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function uv(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fv(r){let t;const e=r.extensions&&r.extensions[kt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ro(e.attributes):t=r.indices+":"+ro(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+ro(r.targets[n]);return t}function ro(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function nl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const pv=new xt;class mv{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new O_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Vx(this.options.manager):this.textureLoader=new Yx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ku(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return vi(s,o,i),Nn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const a=e[i].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[kt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,a){n.load(Ks.resolveURL(e.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=io[i.type],o=as[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new ge(c,a,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=io[i.type],c=as[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,m;if(d&&d!==u){const p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let w=e.cache.get(y);w||(x=new c(o,p*d,i.count*d/h),w=new vx(x,d/h),e.cache.add(y,w)),m=new xl(w,l,f%d/h,g)}else o===null?x=new c(i.count*l):x=new c(o,f,i.count*l),m=new ge(x,l,g);if(i.sparse!==void 0){const p=io.SCALAR,y=as[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,L=new y(a[1],w,i.sparse.count*p),S=new c(a[2],M,i.sparse.count*l);o!==null&&(m=new ge(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=L.length;T<A;T++){const v=L[T];if(m.setX(v,S[T*l]),l>=2&&m.setY(v,S[T*l+1]),l>=3&&m.setZ(v,S[T*l+2]),l>=4&&m.setW(v,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,a=e.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,s,o)}loadTextureImage(t,e,n){const i=this,s=this.json,a=s.textures[t],o=s.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(s.samplers||{})[a.sampler]||{};return h.magFilter=wh[f.magFilter]||Ge,h.minFilter=wh[f.minFilter]||Fn,h.wrapS=Eh[f.wrapS]||us,h.wrapT=Eh[f.wrapT]||us,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Fe&&h.minFilter!==Ge,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const a=i.images[t],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(x){const m=new _e(x);m.needsUpdate=!0,f(m)}),e.load(Ks.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Nn(u,a),u.userData.mimeType=a.mimeType||dv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[kt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[kt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[kt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Nu,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Uu,nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return er}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let a;const o={},l=s.extensions||{},c=[];if(l[kt.KHR_MATERIALS_UNLIT]){const u=i[kt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,e))}else{const u=s.pbrMetallicRoughness||{};if(o.color=new st(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Oe),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,xe)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}s.doubleSided===!0&&(o.side=hn);const h=s.alphaMode||so.OPAQUE;if(h===so.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===so.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Le&&(c.push(e.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new St(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Le&&(c.push(e.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Le){const u=s.emissiveFactor;o.emissive=new st().setRGB(u[0],u[1],u[2],Oe)}return s.emissiveTexture!==void 0&&a!==Le&&c.push(e.assignTexture(o,"emissiveMap",s.emissiveTexture,xe)),Promise.all(c).then(function(){const u=new a(o);return s.name&&(u.name=s.name),Nn(u,s),e.associations.set(u,{materials:t}),s.extensions&&vi(i,u,s),u})}createUniqueName(t){const e=te.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[kt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return Ah(l,o,e)})}const a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o],h=fv(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[kt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=Ah(new Se,c,e),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?cv(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const x=h[d],m=a[d];let p;const y=c[d];if(m.mode===Ze.TRIANGLES||m.mode===Ze.TRIANGLE_STRIP||m.mode===Ze.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new yx(x,y):new ie(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ze.TRIANGLE_STRIP?p.geometry=bh(p.geometry,pu):m.mode===Ze.TRIANGLE_FAN&&(p.geometry=bh(p.geometry,$o));else if(m.mode===Ze.LINES)p=new Tx(x,y);else if(m.mode===Ze.LINE_STRIP)p=new vl(x,y);else if(m.mode===Ze.LINE_LOOP)p=new wx(x,y);else if(m.mode===Ze.POINTS)p=new Ex(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&uv(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Nn(p,s),m.extensions&&vi(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&vi(i,u[0],s),u[0];const f=new We;s.extensions&&vi(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ue(rd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new ua(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Nn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new xt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new _l(o,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,w=f.length;y<w;y++){const M=f[y],L=d[y],S=g[y],T=x[y],A=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const v=n._createAnimationTracks(M,L,S,T,A);if(v)for(let _=0;_<v.length;_++)p.push(v[_])}return new Nx(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,pv)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Iu:c.length>1?h=new We:c.length===1?h=c[0]:h=new ue,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Nn(h,s),s.extensions&&vi(n,h,s),s.matrix!==void 0){const u=new xt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new We;n.name&&(s.name=i.createUniqueName(n.name)),Nn(s,n),n.extensions&&vi(e,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof nn||f instanceof _e)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const a=[],o=t.name?t.name:t.uuid,l=[];ti[s.path]===ti.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(ti[s.path]){case ti.weights:c=gs;break;case ti.rotation:c=xs;break;case ti.position:case ti.scale:c=_s;break;default:switch(n.itemSize){case 1:c=gs;break;case 2:case 3:default:c=_s;break}break}const h=i.interpolation!==void 0?lv[i.interpolation]:Js,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const g=new c(l[f]+"."+ti[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=nl(e.constructor),i=new Float32Array(e.length);for(let s=0,a=e.length;s<a;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof xs?ov:ju;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function gv(r,t,e){const n=t.attributes,i=new Wn;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=nl(as[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const x=nl(as[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;const a=new Mn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Ah(r,t,e){const n=t.attributes,i=[];function s(a,o){return e.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(const a in n){const o=el[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(t.indices!==void 0&&!r.index){const a=e.getDependency("accessor",t.indices).then(function(o){r.setIndex(o)});i.push(a)}return zt.workingColorSpace!==Oe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${zt.workingColorSpace}" not supported.`),Nn(r,t),gv(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?hv(r,t.targets,e):r})}const xv=["car_sedan","car_compact","car_taxi","car_police","car_van","car_bus","car_tanker","tree_round","tree_pine","tree_bush","prop_lamp","prop_hydrant","prop_bench","prop_bin","prop_barrel","enemy_tank","dec_balcony","dec_awning","dec_sign","dec_ac","dec_tank","dec_antenna","dec_hut","dec_billboard","dec_dish","dec_solar","dec_chimney","dec_porch","boss_tower","neon_spire","prop_container","prop_fueltank","enemy_heli","enemy_heli_rotor",...["mon_","mg_","vt_","tt_"].flatMap(r=>["body","head","jaw","arm_l","arm_r","leg_l","leg_r","tail1","tail2","tail3"].map(t=>r+t))];async function _v(r){let t;if(/\.b64\.json(\?|$)/.test(r)){const n=await fetch(r);if(!n.ok)throw new Error("kit "+n.status);const i=(await n.json()).glb,s=Uint8Array.from(atob(i),a=>a.charCodeAt(0));t=await new Sh().parseAsync(s.buffer,"")}else t=await new Sh().loadAsync(r);const e={__pivots:{}};t.scene.updateMatrixWorld(!0);for(const n of xv){const i=t.scene.getObjectByName(n);i&&(e[n]=Mv(i),/^(mon|mg|vt|tt)_/.test(n)&&(e.__pivots[n]=new I().setFromMatrixPosition(i.matrixWorld)))}return e}const vv=new xt;function Mv(r){r.updateMatrixWorld(!0);const t=new xt().copy(r.matrixWorld).invert(),e=[];r.traverse(i=>{if(!i.isMesh)return;const s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(const u of Object.keys(s.attributes))u!=="position"&&u!=="normal"&&s.deleteAttribute(u);s.applyMatrix4(vv.multiplyMatrices(t,i.matrixWorld));const a=i.material,o=a.color||new st(1,1,1),l=(a.name||"").startsWith("tint")?1:0,c=a.emissive?a.emissive.r+a.emissive.g+a.emissive.b:0;let h=(a.name||"").startsWith("siren")?2:c>.01?1:0;h===1&&l&&(h=Math.min(1,c/3*(a.emissiveIntensity||1))),Al(s,o.r,o.g,o.b,l,h),e.push(s)});const n=ar(e);return n.computeBoundingBox(),n.computeBoundingSphere(),n}function Al(r,t,e,n,i=0,s=0){const a=r.attributes.position.count,o=new Float32Array(a*3),l=new Float32Array(a).fill(i),c=new Float32Array(a).fill(s);for(let h=0;h<a;h++)o[h*3]=t,o[h*3+1]=e,o[h*3+2]=n;return r.setAttribute("color",new ge(o,3)),r.setAttribute("aTint",new ge(l,1)),r.setAttribute("aGlow",new ge(c,1)),r}function Rh(){const r=new Ii({vertexColors:!0,flatShading:!0});return r.onBeforeCompile=t=>{Object.assign(t.uniforms,{uTime:Pe.uTime,uGlow:Pe.uGlow}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aTint;
attribute float aGlow;
varying float vGlow;
varying float vPhase;`).replace("#include <color_vertex>",`#if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
  vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
  vColor *= color.rgb;
#endif
#ifdef USE_INSTANCING_COLOR
  vColor *= mix( vec3( 1.0 ), instanceColor.rgb, aTint );
#endif
vGlow = aGlow;
vPhase = color.r > color.b ? 0.0 : 3.14159;
#ifdef USE_INSTANCING
  vPhase += instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
#endif`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;
varying float vPhase;
uniform float uTime;
uniform float uGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float glowK = vGlow > 1.5 ? (0.15 + 2.4 * step(0.0, sin(uTime * 14.0 + vPhase))) : 1.0;
totalEmissiveRadiance += diffuseColor.rgb * min(vGlow, 1.0) * glowK * uGlow * 0.9;`),Wu(t)},r}const yv={tree_round:{r:.6,hp:3,value:3},tree_pine:{r:.55,hp:3,value:3},tree_bush:{r:.55,hp:2,value:2},prop_lamp:{r:.22,hp:2,value:3},prop_hydrant:{r:.28,hp:2,value:4},prop_bench:{r:.7,hp:2,value:2},prop_bin:{r:.32,hp:2,value:2},prop_barrel:{r:.42,hp:2,value:6,boom:{r:6.5,power:140}},prop_container:{r:2.1,hp:8,value:14},prop_fueltank:{r:2.4,hp:14,value:40,boom:{r:12,power:420}}},Yu={car_sedan:{hl:.62,hw:.62,hp:4,value:6},car_compact:{hl:.45,hw:.58,hp:4,value:5},car_taxi:{hl:.62,hw:.62,hp:4,value:8},car_police:{hl:.62,hw:.62,hp:5,value:12},car_van:{hl:.72,hw:.66,hp:6,value:9},car_bus:{hl:1.97,hw:.76,hp:10,value:18},car_tanker:{hl:1.95,hw:.8,hp:8,value:30,boom:{r:11,power:380}}};function nr(r,t,e=0,n=0){const i=r.index?r.toNonIndexed():r;for(const a of Object.keys(i.attributes))a!=="position"&&a!=="normal"&&i.deleteAttribute(a);const s=new st(t);return Al(i,s.r,s.g,s.b,e,n)}function bv(){const r=new da(.16,.24,1.2,6).translate(0,.6,0),t=new sr(1,0).translate(0,1.8,0);return ar([nr(r,9067067),nr(t,7127626,1)])}function Hs(r=2.2){const t=new mn(r,.62,1.12).translate(0,.5,0),e=new mn(r*.55,.5,.98).translate(-.15,1.05,0);return ar([nr(t,16777215,1),nr(e,3820124)])}function ei(r,t,e=.3){return nr(new mn(e,r,e).translate(0,r/2,0),t)}function Sv(r){const t=r||{},e=t.tree_round||bv(),n=t.car_sedan||Hs();return{tree_round:e,tree_pine:t.tree_pine||e,tree_bush:t.tree_bush||e,prop_lamp:t.prop_lamp||ei(3.4,4014928,.15),prop_hydrant:t.prop_hydrant||ei(.75,14891822),prop_bench:t.prop_bench||ei(.6,13208139,.8),prop_bin:t.prop_bin||ei(.8,3116891,.5),car_sedan:n,car_compact:t.car_compact||n,car_taxi:t.car_taxi||n,car_police:t.car_police||n,car_van:t.car_van||n,car_bus:t.car_bus||Hs(5.2),car_tanker:t.car_tanker||Hs(5.2),prop_barrel:t.prop_barrel||ei(.9,14034984,.7),prop_container:t.prop_container||ei(2.6,14240314,2.4),prop_fueltank:t.prop_fueltank||ei(3.4,15330801,4.4),neon_spire:t.neon_spire||null,enemy_heli:t.enemy_heli||Hs(4.4),enemy_heli_rotor:t.enemy_heli_rotor||ei(.1,2303532,8),enemy_tank:t.enemy_tank||Hs(4.4),boss_tower:t.boss_tower||null,...Object.fromEntries(Object.entries(t).filter(([i])=>i.startsWith("dec_")))}}const os=new xt,ia=new we,sa=new I,ra=new I,ci=new st,Ku=new I(0,1,0),$u=new xt().makeScale(0,0,0),ao=[[1,1,1],[.8,1.05,.75],[1.15,1.05,.6],[.9,.95,1],[1.25,.85,.5]];class Zu{constructor(t,e,n,i){this.scene=t,this.material=e,this.geos=n,this.dynamic=i,this.meshes={}}prepare(t){const e={};for(const i of t)e[i.type]=(e[i.type]||0)+1;for(const i of Object.keys(this.meshes))e[i]||(this.meshes[i].count=0);for(const[i,s]of Object.entries(e)){let a=this.meshes[i];(!a||a.userData.cap<s)&&(a&&(this.scene.remove(a),a.dispose()),a=new Gn(this.geos[i],this.material,s),this.dynamic&&a.instanceMatrix.setUsage(tn),a.instanceColor=new Xe(new Float32Array(s*3).fill(1),3),a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a.userData.cap=s,this.scene.add(a),this.meshes[i]=a),a.count=s}const n={};for(const i of t)i.li=n[i.type]=(n[i.type]??-1)+1}color(t,e,n,i){this.meshes[t.type].instanceColor.setXYZ(t.li,e,n,i)}flush(t=!1){for(const e of Object.values(this.meshes))e.instanceMatrix.needsUpdate=!0,t&&(e.instanceColor.needsUpdate=!0)}}class Ch extends Zu{constructor(t,e,n){super(t,e,n,!1),this.list=[]}build(t){this.list=t,this.prepare(t),t.forEach((e,n)=>{if(e.alive=!0,e.color!=null)ci.setHex(e.color),this.color(e,ci.r,ci.g,ci.b);else{const i=e.type.startsWith("tree")?ao[n%ao.length]:ao[0];this.color(e,i[0],i[1],i[2])}this.write(e)}),this.flush(!0)}write(t){t.alive?(sa.set(t.x,t.y||0,t.z),ia.setFromAxisAngle(Ku,t.rot||0),ra.setScalar(t.s||1),os.compose(sa,ia,ra)):os.copy($u),this.meshes[t.type].setMatrixAt(t.li,os)}destroy(t){t.alive=!1,this.write(t),this.meshes[t.type].instanceMatrix.needsUpdate=!0}}class Tv extends Zu{constructor(t,e,n){super(t,e,n,!0),this.list=[]}build(t){this.list=t.map((e,n)=>({...e,...Yu[e.type],idx:n,alive:!0,cool:0,x:0,z:0})),this.prepare(this.list);for(const e of this.list)ci.setHex(e.color),this.color(e,ci.r,ci.g,ci.b),this.place(e);this.flush(!0)}place(t){t.axis==="x"?(t.x=t.t,t.z=t.line):(t.x=t.line,t.z=t.t),t.yaw=t.axis==="x"?t.dir>0?0:Math.PI:t.dir>0?-Math.PI/2:Math.PI/2,t.alive?(sa.set(t.x,0,t.z),ia.setFromAxisAngle(Ku,t.yaw),ra.setScalar(1),os.compose(sa,ia,ra)):os.copy($u),this.meshes[t.type].setMatrixAt(t.li,os)}update(t){const e=ee.half+6;for(const n of this.list)n.alive&&(n.t+=n.dir*n.speed*t,n.t>e&&(n.t=-e),n.t<-e&&(n.t=e),this.place(n));this.flush()}destroy(t){t.alive=!1,this.place(t),this.meshes[t.type].instanceMatrix.needsUpdate=!0}}const Ju=["dec_balcony","dec_awning","dec_sign","dec_ac","dec_tank","dec_antenna","dec_hut","dec_billboard","dec_dish","dec_solar","dec_chimney","dec_porch"],wv=[...Ju,"dec_acw"];function Ph(r,t,e,n,i,s,a){const o=new mn(r,t,e).translate(n,i,s).toNonIndexed();o.deleteAttribute("uv");const l=new st(a);return Al(o,l.r,l.g,l.b)}function Ev(){return ar([Ph(.56,.38,.4,0,.19,0,13225686),Ph(.3,.26,.02,.09,.19,.205,4870236)])}const ns=[{nx:0,nz:1,yaw:0},{nx:1,nz:0,yaw:Math.PI/2},{nx:0,nz:-1,yaw:Math.PI},{nx:-1,nz:0,yaw:-Math.PI/2}],Lh=[14240314,3116907,3108787,15245882,9064376,15789284,14707338],Ih=[16732013,4182217,16761405,7310591,16747069,11824127,6283402],Dh=[15222906,3983592,15253568,7266400,15239736,11565800,15751740],Av={dec_balcony:[14209736,4014928],dec_awning:[null],dec_sign:[2829619,null],dec_ac:[13225686,4870236],dec_tank:[9067067,4864554],dec_antenna:[4014928],dec_hut:[12433067],dec_billboard:[2829619,null],dec_dish:[15265008],dec_solar:[2373212],dec_chimney:[10177082],dec_porch:[15921128,3882824],dec_acw:[13225686]},Rv=new Set(["dec_dish","dec_sign","dec_acw"]),Cv=new xt().makeScale(0,0,0),Pv=new I(0,1,0),Vs=new xt,Lv=new we,Iv=new I,Dv=new I,ni=new st,Ji=(r,t)=>t.nx?r.d:r.w;function Uh(r,t,e,n){return t.nz?[r.x-r.w/2+e,r.z+t.nz*(r.d/2+n)]:[r.x+t.nx*(r.w/2+n),r.z-r.d/2+e]}function Uv(r){const{half:t,cell:e}=ee,n=-t+Math.floor((r.x+t)/e)*e+e/2,i=-t+Math.floor((r.z+t)/e)*e+e/2,s=r.x-n,a=r.z-i,o=s>=0?ns[1]:ns[3],l=a>=0?ns[0]:ns[2];return Math.abs(s)>Math.abs(a)?[o,l]:[l,o]}function Nv(r,t){const e=[],n=(i,s,a)=>e.every(o=>(o[0]-i)**2+(o[1]-s)**2>(o[2]+a)**2);return{reserve(i,s,a){e.push([i,s,a])},take(i,s=16){const a=r.w/2-.5-i,o=r.d/2-.5-i;if(a<0||o<0)return null;for(let l=0;l<s;l++){const c=r.x+(t()*2-1)*a,h=r.z+(t()*2-1)*o;if(n(c,h,i))return e.push([c,h,i]),[c,h]}return null}}}class Fv{constructor(t,e,n,i,s=!1){var l,c;if(this.meshes={},this.byB=[],this.count=0,!Ju.every(h=>n[h]))return;n={...n,dec_acw:Ev()},this.acwGeo=n.dec_acw,this.scene=t;const a=[];i.forEach((h,u)=>{if(h.kind==="boss")return;const f=[];this.plan(h,u,wl(5e3+u*7919),f,s);for(const d of f)d.b=u;a.push(...f)});const o={};for(const h of a)o[h.type]=(o[h.type]||0)+1;for(const h of wv){const u=o[h]||0;if(!u)continue;const f=new Gn(n[h],e,u);f.instanceMatrix.setUsage(tn),f.instanceColor=new Xe(new Float32Array(u*3).fill(1),3),f.castShadow=!Rv.has(h)&&!(s&&h==="dec_balcony"),f.receiveShadow=!0,f.frustumCulled=!1,f.userData.next=0,t.add(f),this.meshes[h]=f}for(const h of a){const u=this.meshes[h.type],f=u.userData.next++,d=new xt().compose(Iv.set(h.x,h.y,h.z),Lv.setFromAxisAngle(Pv,h.yaw),Dv.set(h.sx,h.sy,h.sz));h.color!=null&&(ni.setHex(h.color),u.instanceColor.setXYZ(f,ni.r,ni.g,ni.b)),((l=this.byB)[c=h.b]||(l[c]=[])).push({m:u,li:f,M:d,type:h.type,color:h.color,s:h.sx*h.sy*h.sz})}this.count=a.length;for(const h of Object.values(this.meshes))h.instanceColor.needsUpdate=!0}plan(t,e,n,i,s){const a=(T,A,v,_,R=0,D=1,P=D,U=D,H=null)=>i.push({type:T,x:A,y:v,z:_,yaw:R,sx:D,sy:P,sz:U,color:H}),o=(T,A,v,_,R=0,D=1,P=D,U=D,H=null)=>{const[z,X]=Uh(t,A,v,R);a(T,z,_,X,A.yaw,D,P,U,H)},l=()=>Math.floor(n()*4)*(Math.PI/2),{style:c,store:h}=Xu(t,e),[u,f]=Uv(t),d=t.h,g=El(d),x=R_(d),m=Nv(t,n),p=Lh[Math.floor(n()*Lh.length)],y=T=>{const A=C_(d),v=A-.78;for(const R of[u,f]){const D=Ji(t,R);if(!(D<2))if(T){const P=qs(D);for(let U=0;U<P;U++)o("dec_awning",R,Qa(D,U),v+.02,0,rs*.82,.9,.9,p)}else o("dec_awning",R,D/2,v+.02,0,Math.min(D-.7,7),1,1,p)}const _=Ji(t,u);o("dec_sign",u,_/2,(v+.12+A-.08)/2,0,Math.min(_*.5,3.6),.95,1,Dh[Math.floor(n()*Dh.length)])},w=(T,A)=>{if(s)return;const v=Ji(t,T),_=qs(v);for(let R=1;R<x;R++)for(let D=0;D<_;D++){if(n()>A)continue;const P=.9+R*g+(c===3?.09:.02)*g;o("dec_acw",T,Qa(v,D)+(n()<.5?-.32:.32),P,.2)}},M=T=>{const A=Ji(t,T),v=qs(A),_=v<=2||n()<.3,R=n()<.5?0:1;for(let D=0;D<v;D++)if(!(!_&&D%2!==R))for(let P=1;P<x;P++)o("dec_balcony",T,Qa(A,D),.9+P*g+.12*g,0)},L=(T,A)=>{const v=Ji(t,T);if(v<4.6*A)return;const[_,R]=Uh(t,T,v/2,-1);m.reserve(_,R,2.3*A),a("dec_billboard",_,d,R,T.yaw,A,A,A,Ih[Math.floor(n()*Ih.length)])},S=(T,A,v=1,_=l())=>{const R=m.take(A*v);R&&a(T,R[0],d,R[1],_,v)};switch(t.kind){case"house":{const T=Ji(t,u),A=qs(T),v=A>=2?(T-A*rs)/2+Math.floor(A/2)*rs:T/2;if(o("dec_porch",u,v,0,0),t.roof&&n()<.75){const _=t.roof,R=(n()<.5?-1:1)*.28,D=(n()<.5?-1:1)*.45,P=d+_.h*(1-Math.abs(D))-.35;_.alongX?a("dec_chimney",t.x+R*t.w,P,t.z+D*(t.d+.5)/2):a("dec_chimney",t.x+D*(t.w+.5)/2,P,t.z+R*t.d)}break}case"kiosk":y(!1);break;case"shop":y(!1),n()<.4&&L(u,.8);for(let T=0,A=1+Math.floor(n()*2);T<A;T++)S("dec_ac",.8,.9+n()*.2);n()<.35&&S("dec_dish",.6),w(u,.3);break;case"apartment":{h&&y(!0);const T=ns.filter(v=>v!==u&&v!==f),A=new Set;if(n()<.85&&A.add(u),n()<.6&&A.add(f),!s)for(const v of T)n()<.3&&A.add(v);for(const v of ns)A.has(v)?M(v):w(v,.2);n()<.55&&S("dec_tank",1,.9+n()*.3),n()<.35&&S("dec_hut",1.3);for(let v=0,_=1+Math.floor(n()*3);v<_;v++)S("dec_ac",.8,.9+n()*.25);!s&&n()<.35&&S("dec_dish",.6,1,Math.atan2(u.nx,u.nz)+(n()-.5)),!s&&n()<.25&&S("dec_solar",1.25),n()<.15&&S("dec_antenna",.5);break}case"office":{h&&y(n()<.5),(t.neon?n()<.7:d<24&&n()<.3)&&L(u,1),n()<.75&&S("dec_hut",1.3,1+n()*.3);for(let T=0,A=2+Math.floor(n()*3);T<A;T++)S("dec_ac",.8,1+n()*.3);c===1&&n()<.3&&S("dec_tank",1,1+n()*.2),n()<.35&&S("dec_antenna",.5,1+n()*.4),!s&&n()<.2&&S("dec_solar",1.25);break}case"tower":{S("dec_hut",1.3,1.5);const T=n()<.5?2:1;for(let A=0;A<T;A++)S("dec_antenna",.5,1.8+n()*.6);for(let A=0,v=3+Math.floor(n()*3);A<v;A++)S("dec_ac",.8,1.1+n()*.3);!s&&n()<.5&&S("dec_dish",.6,1.4),t.neon&&(L(u,1.7),n()<.7&&L(f,1.5));break}}}dispose(){for(const t of Object.values(this.meshes))t.parent&&t.parent.remove(t),t.dispose();this.acwGeo&&this.acwGeo.dispose(),this.meshes={},this.byB=[]}build(){for(const t of this.byB)if(t)for(const e of t)e.m.setMatrixAt(e.li,e.M);this.flush()}hide(t,e){const n=this.byB[t.idx];if(!n)return;let i=24;for(const s of n){if(e&&i>0&&(s.type!=="dec_balcony"||Math.random()<.35)){i--;const a=s.m.instanceMatrix.array,o=s.li*16,l=Av[s.type],c=l[Math.floor(Math.random()*l.length)]??s.color??16777215;ni.setHex(c);const h=Math.min(1.1,.3+Math.cbrt(s.s)*.25);e.debris.spawn(a[o+12],a[o+13]+.5,a[o+14],(Math.random()-.5)*10,3+Math.random()*6,(Math.random()-.5)*10,h*(.8+Math.random()*.6),h*(.5+Math.random()*.5),h*(.8+Math.random()*.6),ni.r,ni.g,ni.b,9)}s.m.setMatrixAt(s.li,Cv)}this.flush()}fall(t,e){const n=this.byB[t.idx];if(n){for(const i of n)i.m.setMatrixAt(i.li,Vs.multiplyMatrices(e,i.M));this.flush()}}shake(t,e,n){const i=this.byB[t.idx];if(i){for(const s of i)Vs.copy(s.M),Vs.elements[12]+=e,Vs.elements[14]+=n,s.m.setMatrixAt(s.li,Vs);this.flush()}}flush(){for(const t of Object.values(this.meshes))t.instanceMatrix.needsUpdate=!0}}function Ov(r,t,e,n="classic"){const i=n==="neon",s=i?{out:"#0f2140",road:"#3a3f49",curb:"#7d848f",walk:"#9aa2ad",mid:"#767986",down:"#6a6f7b",plaza:"#5a5e6e",ring:"#6ee7ff",dock:"#868b93"}:{out:"#8fcf6f",road:"#51565f",curb:"#b9b2a6",walk:"#ddd7cb",mid:"#cfc7b9",down:"#c4c8cc",plaza:"#eadfc9",ring:"#d6c7aa",dock:"#bdb6ab"},{half:a,road:o,cell:l,blocks:c,walk:h}=ee,u=a+o/2+10,f=u*2,d=2048,g=d/f,x=document.createElement("canvas");x.width=x.height=d;const m=x.getContext("2d"),p=A=>(A+u)*g,y=(A,v,_,R,D)=>{m.fillStyle=D,m.fillRect(p(A),p(v),(_-A)*g,(R-v)*g)};y(-u,-u,u,u,s.out),y(-a-o/2,-a-o/2,a+o/2,a+o/2,s.road);for(const A of t){y(A.x0-.25,A.z0-.25,A.x1+.25,A.z1+.25,s.curb),y(A.x0,A.z0,A.x1,A.z1,s.walk);const v=A.x0+h,_=A.z0+h,R=A.x1-h,D=A.z1-h;if(A.type==="suburb"){y(v,_,R,D,"#98d478");for(let P=0;P<6;P++)P%2&&y(v,_+(D-_)/6*P,R,_+(D-_)/6*(P+1),"#a1da82")}else if(A.type==="mid")y(v,_,R,D,s.mid);else if(A.type==="down")y(v,_,R,D,s.down);else if(A.type==="harbor"){y(A.x0,A.z0,A.x1,A.z1,s.dock),m.strokeStyle="#e8c23a",m.lineWidth=.25*g;for(let P=1;P<4;P++){const U=A.z0+(A.z1-A.z0)/4*P;m.beginPath(),m.moveTo(p(A.x0+1),p(U)),m.lineTo(p(A.x1-1),p(U)),m.stroke()}}else if(A.type==="plaza"){y(v,_,R,D,s.plaza);const P=p((A.x0+A.x1)/2),U=p((A.z0+A.z1)/2);m.strokeStyle=s.ring,m.lineWidth=.5*g;for(let H=2;H<12;H+=2)m.beginPath(),m.arc(P,U,H*g,0,Math.PI*2),m.stroke()}else{y(v,_,R,D,"#8ed36a");const P=p((A.x0+A.x1)/2),U=p((A.z0+A.z1)/2);m.fillStyle="#e8dcc0",m.fillRect(P-.8*g,p(_),1.6*g,(D-_)*g),m.beginPath(),m.arc(P,U,4.2*g,0,Math.PI*2),m.fillStyle="#e8dcc0",m.fill(),m.beginPath(),m.arc(P,U,3.5*g,0,Math.PI*2),m.fillStyle="#5fb4e8",m.fill()}}m.strokeStyle="#f4f1e6",m.lineWidth=.28*g,m.setLineDash([2.2*g,2.2*g]);for(let A=0;A<=c;A++){const v=-a+A*l;for(let _=0;_<c;_++){const R=-a+_*l+o/2+1.5,D=-a+(_+1)*l-o/2-1.5;m.beginPath(),m.moveTo(p(R),p(v)),m.lineTo(p(D),p(v)),m.moveTo(p(v),p(R)),m.lineTo(p(v),p(D)),m.stroke()}}m.setLineDash([]),m.fillStyle="rgba(244,241,230,0.9)";for(let A=0;A<=c;A++)for(let v=0;v<=c;v++){const _=-a+A*l,R=-a+v*l;for(let D=-3;D<=3;D++){const P=D*1.1;y(_+P-.35,R-o/2-1.4,_+P+.35,R-o/2-.2,m.fillStyle),y(_+P-.35,R+o/2+.2,_+P+.35,R+o/2+1.4,m.fillStyle),y(_-o/2-1.4,R+P-.35,_-o/2-.2,R+P+.35,m.fillStyle),y(_+o/2+.2,R+P-.35,_+o/2+1.4,R+P+.35,m.fillStyle)}}const w=new Fu(x);w.colorSpace=xe,w.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy());const M=new We,L=new ie(new ui(f,f),new Ii({map:w}));L.rotation.x=-Math.PI/2,L.receiveShadow=!0,M.add(L);const S=i?new Rx({color:991552,specular:4876954,shininess:70}):new Ii({color:9424751}),T=new ie(new ui(3e3,3e3),S);return T.rotation.x=-Math.PI/2,T.position.y=-.05,M.add(T),r.add(M),M}const Nh=new xt,oo=new I,Mi=new we,Fh=new I,Bv=new xt().makeScale(0,0,0);class lo{constructor(t,e,n,i,s={}){this.max=i,this.mesh=new Gn(e,n,i),this.mesh.instanceMatrix.setUsage(tn),this.mesh.instanceColor=new Xe(new Float32Array(i*3),3),this.mesh.instanceColor.setUsage(tn),this.mesh.castShadow=s.shadow??!0,this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh),this.P=new Float32Array(i*3),this.V=new Float32Array(i*3),this.Q=new Float32Array(i*4),this.W=new Float32Array(i*3),this.S=new Float32Array(i*3),this.H=new Float32Array(i),this.life=new Float32Array(i),this.rest=new Float32Array(i),this.alive=new Uint8Array(i),this.n=0,this.next=0,this.gravity=s.gravity??34,this.bounce=s.bounce??.32,this.restTime=s.restTime??5,this.maxLife=s.maxLife??14,this.shrink=s.shrink??!1,this.kick=s.kick??!0}spawn(t,e,n,i,s,a,o,l,c,h,u,f,d=7){const g=this.next;this.next=(this.next+1)%this.max,g>=this.n&&(this.n=g+1,this.mesh.count=this.n);const x=g*3,m=g*4;return this.P[x]=t,this.P[x+1]=e,this.P[x+2]=n,this.V[x]=i,this.V[x+1]=s,this.V[x+2]=a,this.S[x]=o,this.S[x+1]=l,this.S[x+2]=c,this.W[x]=(Math.random()-.5)*d*2,this.W[x+1]=(Math.random()-.5)*d*2,this.W[x+2]=(Math.random()-.5)*d*2,Mi.setFromAxisAngle(oo.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),Math.random()*6.28),this.Q[m]=Mi.x,this.Q[m+1]=Mi.y,this.Q[m+2]=Mi.z,this.Q[m+3]=Mi.w,this.H[g]=(o+l+c)/6,this.life[g]=0,this.rest[g]=0,this.alive[g]=1,this.mesh.instanceColor.setXYZ(g,h,u,f),this.mesh.instanceColor.needsUpdate=!0,g}update(t,e){const{P:n,V:i,Q:s,W:a,H:o}=this;for(let l=0;l<this.n;l++){if(!this.alive[l])continue;const c=l*3,h=l*4;if(this.life[l]+=t,this.life[l]>this.maxLife){this.alive[l]=0;continue}if(this.rest[l]>0){if(this.rest[l]+=t,this.rest[l]>this.restTime){n[c+1]-=t*.7,n[c+1]<-o[l]*2&&(this.alive[l]=0);continue}if(this.kick&&e){const A=n[c]-e.x,v=n[c+2]-e.z,_=e.r+o[l],R=A*A+v*v;if(R<_*_&&e.speed>2){const D=Math.sqrt(R)||1,P=e.speed*.7;i[c]=A/D*P+e.vx*.4,i[c+1]=3+e.speed*.25,i[c+2]=v/D*P+e.vz*.4,a[c]=(Math.random()-.5)*12,a[c+2]=(Math.random()-.5)*12,this.rest[l]=0,this.life[l]=Math.min(this.life[l],this.maxLife-4)}}continue}i[c+1]-=this.gravity*t,n[c]+=i[c]*t,n[c+1]+=i[c+1]*t,n[c+2]+=i[c+2]*t;const u=s[h],f=s[h+1],d=s[h+2],g=s[h+3],x=a[c],m=a[c+1],p=a[c+2],y=.5*t;let w=u+y*(x*g+m*d-p*f),M=f+y*(-x*d+m*g+p*u),L=d+y*(x*f-m*u+p*g),S=g+y*(-x*u-m*f-p*d);const T=1/Math.hypot(w,M,L,S);s[h]=w*T,s[h+1]=M*T,s[h+2]=L*T,s[h+3]=S*T,n[c+1]<o[l]&&(n[c+1]=o[l],i[c+1]<0&&(i[c+1]=-i[c+1]*this.bounce),i[c]*=.62,i[c+2]*=.62,a[c]*=.6,a[c+1]*=.6,a[c+2]*=.6,i[c]*i[c]+i[c+1]*i[c+1]+i[c+2]*i[c+2]<1.2&&(i[c]=i[c+1]=i[c+2]=0,a[c]=a[c+1]=a[c+2]=0,this.rest[l]=1e-4))}}render(){const{P:t,Q:e,S:n}=this;for(let i=0;i<this.n;i++){if(!this.alive[i]){this.mesh.setMatrixAt(i,Bv);continue}const s=i*3,a=i*4;let o=1;this.shrink&&(o=Math.max(0,1-this.life[i]/this.maxLife)),oo.set(t[s],t[s+1],t[s+2]),Mi.set(e[a],e[a+1],e[a+2],e[a+3]),Fh.set(n[s]*o,n[s+1]*o,n[s+2]*o),Nh.compose(oo,Mi,Fh),this.mesh.setMatrixAt(i,Nh)}this.mesh.instanceMatrix.needsUpdate=!0}clear(){this.alive.fill(0),this.render()}}class kv{constructor(t,e=8){this.items=[];const n=new ga(.82,1,48);n.rotateX(-Math.PI/2);for(let i=0;i<e;i++){const s=new Le({color:16777215,transparent:!0,opacity:0,depthWrite:!1}),a=new ie(n,s);a.visible=!1,a.renderOrder=2,t.add(a),this.items.push({m:a,t:0,T:.5,r0:1,r1:10})}this.next=0}spawn(t,e,n,i,s=16777215,a=.5){const o=this.items[this.next];this.next=(this.next+1)%this.items.length,Object.assign(o,{t:0,T:a,r0:n,r1:i}),o.m.position.set(t,.08,e),o.m.material.color.setHex(s),o.m.visible=!0}update(t){for(const e of this.items){if(!e.m.visible)continue;e.t+=t;const n=Math.min(1,e.t/e.T),i=1-Math.pow(1-n,3);e.m.scale.setScalar(e.r0+(e.r1-e.r0)*i),e.m.material.opacity=.85*(1-n),n>=1&&(e.m.visible=!1)}}}const zv=`
attribute vec4 aP; // x 透明度, y 旋转, z 随机种子
varying vec2 vUv;
varying float vA;
varying float vSeed;
varying vec3 vCol;
void main() {
  vUv = uv;
  vA = aP.x;
  vSeed = aP.z;
  vCol = vec3(1.0);
  #ifdef USE_INSTANCING_COLOR
    vCol = instanceColor;
  #endif
  vec3 c = vec3(instanceMatrix[3]);
  float s = length(instanceMatrix[0].xyz);
  vec4 mv = modelViewMatrix * vec4(c, 1.0);
  float cr = cos(aP.y);
  float sr = sin(aP.y);
  vec2 p = position.xy * s;
  mv.xy += vec2(p.x * cr - p.y * sr, p.x * sr + p.y * cr);
  gl_Position = projectionMatrix * mv;
}`,Hv=`
varying vec2 vUv;
varying float vA;
varying float vSeed;
varying vec3 vCol;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 q = vUv - 0.5;
  float d = length(q) * 2.0;
  float n = noise(q * 3.2 + vSeed * 7.3) * 0.6 + noise(q * 7.0 - vSeed * 3.1) * 0.4;
  float a = smoothstep(1.0, 0.2, d + (n - 0.5) * 0.55) * vA;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vCol * (0.85 + n * 0.3), a);
}`;class Oh{constructor(t,e,n=!1){this.max=e,this.additive=n,this.tint=[1,1,1];const i=new ui(1,1);this.aP=new Xe(new Float32Array(e*4),4),this.aP.setUsage(tn),i.setAttribute("aP",this.aP);const s=new Te({vertexShader:zv,fragmentShader:Hv,transparent:!0,depthWrite:!1,blending:n?Pi:Ai});this.mesh=new Gn(i,s,e),this.mesh.instanceMatrix.setUsage(tn),this.mesh.instanceColor=new Xe(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(tn),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?6:5,this.mesh.count=e,t.add(this.mesh),this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.S0=new Float32Array(e),this.S1=new Float32Array(e),this.t=new Float32Array(e),this.T=new Float32Array(e),this.rot=new Float32Array(e),this.rotV=new Float32Array(e),this.on=new Uint8Array(e),this.next=0,this.mesh.instanceMatrix.array.fill(0)}spawn(t,e,n,i,s=0,a=1.5,o=0,l=.92,c=.9,h=null){const u=this.next;this.next=(this.next+1)%this.max;const f=u*3;this.P[f]=t,this.P[f+1]=e,this.P[f+2]=n,this.V[f]=s,this.V[f+1]=a,this.V[f+2]=o,this.additive?(this.S0[u]=i*1.7,this.S1[u]=i*2.4):(this.S0[u]=i*1.3,this.S1[u]=i*3.1),this.t[u]=0,this.T[u]=c*(.8+Math.random()*.4),this.rot[u]=Math.random()*6.28,this.rotV[u]=(Math.random()-.5)*1.6,this.aP.array[u*4+2]=Math.random()*10;const d=this.additive?[1,1,1]:this.tint,g=h||[l,l*.97,l*.93];this.mesh.instanceColor.setXYZ(u,g[0]*d[0],g[1]*d[1],g[2]*d[2]),this.mesh.instanceColor.needsUpdate=!0,this.on[u]=1}update(t){const e=this.mesh.instanceMatrix.array,n=this.aP.array,i=Math.exp(-t*2.4),s=this.additive?2.2:.7,a=this.additive?1:.82;for(let o=0;o<this.max;o++){if(!this.on[o])continue;const l=o*16;this.t[o]+=t;const c=this.t[o]/this.T[o];if(c>=1){this.on[o]=0,e.fill(0,l,l+16),n[o*4]=0;continue}const h=o*3;this.V[h]*=i,this.V[h+2]*=i,this.V[h+1]=this.V[h+1]*i+s*t,this.P[h]+=this.V[h]*t,this.P[h+1]+=this.V[h+1]*t,this.P[h+2]+=this.V[h+2]*t,this.rot[o]+=this.rotV[o]*t;const u=this.S0[o]+(this.S1[o]-this.S0[o])*(1-(1-c)*(1-c));e[l]=u,e[l+1]=0,e[l+2]=0,e[l+5]=u,e[l+10]=u,e[l+12]=this.P[h],e[l+13]=this.P[h+1],e[l+14]=this.P[h+2],e[l+15]=1,n[o*4]=a*(c<.12?c/.12:Math.pow(1-(c-.12)/.88,1.5)),n[o*4+1]=this.rot[o]}this.mesh.instanceMatrix.needsUpdate=!0,this.aP.needsUpdate=!0}}const ii=8,$e=new st,co=new we,Hr=new I,Vv=new I,be=r=>new st(r),ho=be(7314632),Gv=be(16763210),Wv=be(15660024),Xv=be(9067067),qv=[be(6142799),be(8179548),be(4890691)],jv=[be(4169050),be(3508813)],Vr=be(4870236),Yv=be(13208139),Bh=be(14891822),Kv=be(3116891),kh=[be(16777215),be(16765503),be(10251071),be(16739179)],$v=[.62,.84,1],Zv=be(15330801),Jv=new xt().makeScale(0,0,0);class Qv{constructor(t,e=!1,n=null){const i=this.scene=new _x;i.background=new st(12575999),i.fog=new gl(13625855,170,430),this.hemi=new Gx(14873343,11904386,1.35),i.add(this.hemi);const s=this.sun=new Hu(16773334,2.5);s.castShadow=!0,s.shadow.mapSize.set(e?1024:2048,e?1024:2048);const a=s.shadow.camera;a.left=-55,a.right=55,a.top=55,a.bottom=-55,a.near=1,a.far=220,s.shadow.bias=-4e-4,s.shadow.normalBias=.04,i.add(s,s.target),this.sky=a_(i),this.flashes=[0,1].map(()=>{const l=new zu(16751168,0,45,2);return i.add(l),l}),this.flashNext=0,this.renderer=t,this.lowEnd=e,this.buildings=new F_(i,900),this.onFallImpact=null,this.buildings.onImpact=(l,c,h)=>{this.fallDebris(l,c,h),this.onFallImpact&&this.onFallImpact(l,c,h)},this.geos=Sv(n),this.kitMat=Rh(),this.statics=new Ch(i,this.kitMat,this.geos),this.cars=new Tv(i,this.kitMat,this.geos),this.buildDecor(i),this.bdecor=null,this.buildings.onHide=l=>this.bdecor.hide(l,this),this.buildings.onFall=(l,c)=>this.bdecor.fall(l,c),this.buildings.onShake=(l,c,h)=>this.bdecor.shake(l,c,h),this.flyCars={};for(const l of Object.keys(Yu)){const c=this.geos[l].clone();c.computeBoundingBox();const h=c.boundingBox;c.translate(0,-(h.min.y+h.max.y)/2,0);const u=new lo(i,c,this.kitMat,l==="car_bus"?6:12,{restTime:7,maxLife:18,bounce:.38});u.halfH=Math.min(h.max.y-h.min.y,h.max.z-h.min.z)/2,this.flyCars[l]=u}this.geos.boss_tower&&(this.bossMat=Rh(),this.bossMesh=new ie(this.geos.boss_tower,this.bossMat),this.bossMesh.castShadow=this.bossMesh.receiveShadow=!0,i.add(this.bossMesh));const o=new mn(1,1,1);this.debris=new lo(i,o,new Ii({color:16777215}),e?900:1600),this.sparks=new lo(i,o,new Le({color:16777215}),320,{shadow:!1,gravity:22,maxLife:.55,shrink:!0,kick:!1}),this.puffs=new Oh(i,e?260:420,!1),this.fire=new Oh(i,e?160:260,!0),this.rings=new kv(i,10),this.stamp=0,this.found=[],this.setSky("dusk"),this.setCity(vs[0])}setCity(t){this.cityDef=t,this.city=w_(t.seed,t.theme),this.ground&&(this.scene.remove(this.ground),this.ground.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map&&e.material.map.dispose(),e.material.dispose())})),this.ground=Ov(this.scene,this.city.lots,this.renderer,t.theme),this.bdecor&&this.bdecor.dispose(),this.bdecor=new Fv(this.scene,this.kitMat,this.geos,this.city.buildings,this.lowEnd),this.bossMesh&&(this.bossMesh.geometry=this.geos[t.boss.model]||this.geos.boss_tower);for(const e of Object.values(this.decor.meshes))e.visible=t.theme==="classic";this.reset()}setSky(t){const e=o_(this,t);return this.puffs.tint=e.smoke,this.sunDir=e.sun.dir.clone().normalize(),e}reset(){const t=!!this.bossMesh,e=this.cityDef;this.blist=this.city.buildings.map(n=>({...n,hp:n.kind==="boss"?e.boss.hp:n.hp*e.mul,t:"b",cool:0,proxy:t&&n.kind==="boss"})),this.slist=this.city.trees.map(n=>{const i=yv[n.type];return{...n,t:"s",cool:0,hp:i.hp,value:i.value*e.mul,r:i.r*(n.s||1),boom:i.boom}}),this.buildings.build(this.blist),this.bdecor.build(),this.statics.build(this.slist),this.cars.build(this.city.cars);for(const n of this.cars.list)n.value*=e.mul;this.debris.clear(),this.sparks.clear();for(const n of Object.values(this.flyCars))n.clear();this.boss=this.blist.find(n=>n.kind==="boss"),this.landmark=this.blist.find(n=>n.kind==="landmark")||null,this.bossMesh&&this.boss&&(this.bossMesh.position.set(this.boss.x,0,this.boss.z),this.bossMesh.quaternion.identity(),this.bossMesh.visible=!0,this.bossMat.emissive.setScalar(0),this.bossMat.color.setScalar(1)),this.grid=new Map;for(const n of this.blist)this.insert(n,n.x-n.w/2,n.z-n.d/2,n.x+n.w/2,n.z+n.d/2);for(const n of this.slist)this.insert(n,n.x-n.r,n.z-n.r,n.x+n.r,n.z+n.r);this.total=this.blist.reduce((n,i)=>n+(i.kind==="boss"?1500:i.hp),0)+this.slist.reduce((n,i)=>n+i.value,0),this.destroyed=0}buildDecor(t){const e=wl(99),n=ee.half+ee.road/2+6,i=[];for(let s=0;s<560;s++){const a=Math.floor(e()*4),o=(e()*2-1)*(n+40),l=n+1.5+Math.pow(e(),1.6)*48,c=a===0||a===1?o:a===2?-l:l,h=a===0?-l:a===1?l:o,u=e();i.push({type:u<.6?"tree_pine":u<.9?"tree_round":"tree_bush",x:c,z:h,s:1.1+e()*1.4,rot:e()*6.28})}this.decor=new Ch(t,this.kitMat,this.geos),this.decor.build(i);for(const s of Object.values(this.decor.meshes))s.castShadow=!1,s.receiveShadow=!1}hideCarsNear(t,e,n){const i=this.cars;for(const s of i.list){if(!s.alive)continue;const a=s.x-t,o=s.z-e;a*a+o*o<n*n&&i.meshes[s.type].setMatrixAt(s.li,Jv)}i.flush()}insert(t,e,n,i,s){for(let a=Math.floor(e/ii);a<=Math.floor(i/ii);a++)for(let o=Math.floor(n/ii);o<=Math.floor(s/ii);o++){const l=a*4096+o;let c=this.grid.get(l);c||this.grid.set(l,c=[]),c.push(t)}}query(t,e,n){const i=this.found;i.length=0;const s=++this.stamp;for(let a=Math.floor((t-n)/ii);a<=Math.floor((t+n)/ii);a++)for(let o=Math.floor((e-n)/ii);o<=Math.floor((e+n)/ii);o++){const l=this.grid.get(a*4096+o);if(l)for(const c of l)c.alive&&c._s!==s&&(c._s=s,i.push(c))}return i}follow(t,e){const n=this.sunDir;this.sun.position.set(t+n.x*95,n.y*95,e+n.z*95),this.sun.target.position.set(t,0,e)}shadowWide(t){const e=t?135:55,n=this.sun.shadow.camera;n.right!==e&&(n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.far=t?320:220,n.updateProjectionMatrix())}update(t,e){this.buildings.update(t),this.cars.update(t),this.debris.update(t,e);for(const i of Object.values(this.flyCars))i.update(t,e);this.sparks.update(t,null),this.puffs.update(t),this.fire.update(t),this.rings.update(t);for(const i of this.flashes)i.intensity>.5?i.intensity*=Math.exp(-t*7):i.intensity=0;const n=this.boss;if(this.bossMesh&&n&&n.alive){const i=n.shake*n.shake*.6;this.bossMesh.position.set(n.x+(Math.random()-.5)*i,0,n.z+(Math.random()-.5)*i),this.bossMat.emissive.setScalar(n.flash*.45),this.bossMat.color.setScalar(1-.4*(1-n.hpLeft/n.hp))}else if(this.bossMesh&&n&&n.fall){const i=n.fall,s=Math.min(1,i.t/i.T),a=n.x+i.dx*(n.w/2),o=n.z+i.dz*(n.d/2);co.setFromAxisAngle(Vv.set(i.dz,0,-i.dx),Math.PI/2*s*s),Hr.set(n.x-a,0,n.z-o).applyQuaternion(co),this.bossMesh.position.set(a+Hr.x,Hr.y,o+Hr.z),this.bossMesh.quaternion.copy(co)}}fallenBox(t,e,n){const i=t.x+e*(t.w/2),s=t.z+n*(t.d/2),a=t.kind==="boss"?this.cityDef.boss.h:t.h;return e?{x:i+e*(a/2),z:t.z,w:a,d:t.d,h:t.w,lin:t.lin,roof:null,kind:t.kind}:{x:t.x,z:s+n*(a/2),w:t.w,d:a,h:t.d,lin:t.lin,roof:null,kind:t.kind}}fallDebris(t,e,n){const i=this.fallenBox(t,e,n),s=t.kind==="boss";this.shatterBuilding(i,i.x-e*i.w*.3,i.z-n*i.d*.3,e*5,n*5,s);const a=e?i.w:i.d;for(let o=0;o<Math.min(30,4+a/2);o++){const l=o/Math.max(1,a/2)*a-a/2,c=i.x+(e?l:j(-i.w/2,i.w/2)),h=i.z+(n?l:j(-i.d/2,i.d/2));this.puffs.spawn(c,j(.5,1.8),h,j(1.2,2.2),j(-3,3),j(1,2.5),j(-3,3),j(.82,.95),1.2)}}explosion(t,e,n,i=0){const s=[[2.6,1.15,.28],[2.4,1.7,.5],[2.8,.75,.18]],a=Math.min(24,7+Math.round(n*1.3));for(let l=0;l<a;l++){const c=Math.random()*Math.PI*2,h=j(0,n*.35);this.fire.spawn(t+Math.cos(c)*h,i+j(.6,2.4),e+Math.sin(c)*h,j(.8,1.5)*(n/7),Math.cos(c)*j(2,7),j(2,6),Math.sin(c)*j(2,7),1,j(.35,.7),s[l%3])}for(let l=0;l<Math.round(a*.7);l++){const c=Math.random()*Math.PI*2,h=j(0,n*.5);this.puffs.spawn(t+Math.cos(c)*h,i+j(1,3),e+Math.sin(c)*h,j(1,1.7)*(n/7),Math.cos(c)*j(1,4),j(2,4.5),Math.sin(c)*j(1,4),1,j(1.3,2.2),[.24,.22,.22])}this.rings.spawn(t,e,.5,n*1.3,16752704,.45),this.spark(t,1.2,e,Math.min(30,10+Math.round(n*2)),1.6);const o=this.flashes[this.flashNext];this.flashNext=(this.flashNext+1)%this.flashes.length,o.position.set(t,i+3+n*.3,e),o.distance=n*5,o.intensity=90*n}render(){this.debris.render();for(const t of Object.values(this.flyCars))t.render();this.sparks.render()}spark(t,e,n,i=8,s=1){for(let a=0;a<i;a++){const o=Math.random()*Math.PI*2,l=j(5,13)*s,c=j(.12,.26),h=Math.random()<.5;this.sparks.spawn(t,e,n,Math.cos(o)*l,j(3,10)*s,Math.sin(o)*l,c,c,c,h?1.6:1.4,h?.9:1.25,h?.2:.4,14)}}chips(t,e,n,i,s,a,o=3){$e.setHex(a);for(let l=0;l<o;l++){const c=j(.25,.55);this.debris.spawn(t,e,n,i*j(3,8)+j(-3,3),j(3,8),s*j(3,8)+j(-3,3),c,c,c,$e.r,$e.g,$e.b)}}chunk(t,e,n,i,s,a,o,l,c,h=[3,8],u=4){this.debris.spawn(t,e,n,i+j(-u,u),j(h[0],h[1]),s+j(-u,u),a,o,l,c.r,c.g,c.b,9)}shatterBuilding(t,e,n,i,s,a=!1){a&&this.bossMesh&&(this.bossMesh.visible=!1);const o=t.w*t.h*t.d,l=a?200:Math.min(120,Math.max(8,Math.round(6+Math.sqrt(o)*1.1))),c=Math.max(Math.min(3.4,Math.cbrt(o/l)),Math.cbrt(o/200)),h=Math.max(1,Math.round(t.w/c)),u=Math.max(1,Math.round(t.h/c)),f=Math.max(1,Math.round(t.d/c)),d=t.w/h,g=t.h/u,x=t.d/f,m=t.lin,p=t.roof?new st(t.roof.color):null;for(let L=0;L<h;L++)for(let S=0;S<u;S++)for(let T=0;T<f;T++){const A=t.x-t.w/2+(L+.5)*d,v=(S+.5)*g,_=t.z-t.d/2+(T+.5)*x;let R=A-e,D=_-n;const P=Math.hypot(R,D)||1;R/=P,D/=P;const U=S/u,H=j(3,10)*(1-U*.65)*(a?.7:1),z=Math.random();let X=m[0],k=m[1],J=m[2];if(a){const mt=z<.12?Gv:z<.4?Wv:null;mt&&(X=mt.r,k=mt.g,J=mt.b)}else z<.22?(X=ho.r,k=ho.g,J=ho.b):z<.4&&(X*=.75,k*=.75,J*=.75);const Q=j(.55,.92);this.debris.spawn(A,v,_,R*H+i*.45*(1-U*.5),j(1,7)*(1-U*.6),D*H+s*.45*(1-U*.5),d*Q,g*Q,x*Q,X,k,J,a?3:6)}if(p)for(let L=0;L<5;L++){const S=j(.6,1.2);this.debris.spawn(t.x+j(-t.w,t.w)*.4,t.h+.5,t.z+j(-t.d,t.d)*.4,i*.4+j(-5,5),j(4,9),s*.4+j(-5,5),S*1.4,S*.4,S,p.r,p.g,p.b)}const y=Math.max(t.w,t.d),w=Math.min(y,a?12:7),M=Math.min(a?40:16,3+Math.round(l/5));for(let L=0;L<M;L++){const S=j(-.5,.5)*t.w,T=j(-.5,.5)*t.d;this.puffs.spawn(t.x+S,j(.3,Math.min(t.h,4)),t.z+T,w*j(.28,.5),Math.sign(S)*j(1,4),j(.8,2.2),Math.sign(T)*j(1,4),j(.82,.95),a?2.2:1.1)}this.rings.spawn(t.x,t.z,Math.min(y,14)*.5,Math.min(y,20)*(a?3:1.7),16774102,a?1.2:.55),this.spark(e,1,n,a?30:8,a?1.8:1)}shatterStatic(t,e,n){const i=t.s||1,s=t.type;if(s.startsWith("tree")){const a=s==="tree_pine"?jv:qv,o=s==="tree_bush"?5:7,l=s==="tree_bush"?.5:1.8;for(let c=0;c<o;c++){const h=j(.45,.85)*i;this.chunk(t.x+j(-.6,.6),l*i,t.z+j(-.6,.6),e*.5,n*.5,h,h,h,a[c%a.length],[4,9])}s!=="tree_bush"&&this.chunk(t.x,.6*i,t.z,e*.6,n*.6,.35*i,1.2*i,.35*i,Xv,[3,6],1),this.puffs.spawn(t.x,1.2,t.z,.9*i,0,1.2,0,.9,.6)}else if(s==="prop_lamp")this.chunk(t.x,1,t.z,e*.6,n*.6,.16,1.7,.16,Vr,[3,7],2),this.chunk(t.x,2.7,t.z,e*.6,n*.6,.16,1.5,.16,Vr,[3,7],2),this.debris.spawn(t.x,3.4,t.z,e*.7,j(5,9),n*.7,.36,.1,.22,1.7,1.55,.9,10),this.spark(t.x,3.2,t.z,8,.8);else if(s==="prop_hydrant"){for(let a=0;a<4;a++)this.chunk(t.x,.4,t.z,e*.5,n*.5,.22,.22,.22,Bh,[3,7]);for(let a=0;a<14;a++)this.puffs.spawn(t.x+j(-.2,.2),.6,t.z+j(-.2,.2),j(.35,.7),j(-1.5,1.5),j(7,13),j(-1.5,1.5),1,j(.7,1.1),$v)}else if(s==="prop_container"){$e.setHex(t.color||14240314);for(let a=0;a<6;a++)this.debris.spawn(t.x+j(-2,2),(t.y||0)+j(.5,2.2),t.z+j(-1,1),e*.5+j(-5,5),j(4,9),n*.5+j(-5,5),j(1.2,2.2),j(.8,1.6),.12,$e.r,$e.g,$e.b,8);for(let a=0;a<2;a++)this.chunk(t.x,(t.y||0)+1.3,t.z,e*.4,n*.4,.2,2.4,.2,Vr,[3,7]);this.puffs.spawn(t.x,(t.y||0)+1.2,t.z,1.6,0,1.2,0,.85,.7)}else if(s==="prop_fueltank")for(let a=0;a<8;a++){const o=a%3?Zv:Bh;this.chunk(t.x,j(.5,3),t.z,e*.3,n*.3,j(.8,1.6),j(.6,1.4),.15,o,[6,12],8)}else if(s==="prop_bench"){for(let a=0;a<4;a++)this.chunk(t.x,.5,t.z,e*.5,n*.5,1,.1,.14,Yv,[3,7]);for(let a=0;a<2;a++)this.chunk(t.x,.3,t.z,e*.4,n*.4,.1,.45,.1,Vr,[2,5])}else{for(let a=0;a<3;a++)this.chunk(t.x,.4,t.z,e*.5,n*.5,.3,.3,.3,Kv,[3,7]);for(let a=0;a<6;a++){const o=j(.12,.25);this.chunk(t.x,.8,t.z,e*.4,n*.4,o,o,o,kh[a%kh.length],[5,10],5)}}}launchCar(t,e,n,i){const s=this.flyCars[t.type];$e.setHex(t.color);const a=Math.hypot(e,n)||1,o=(i*.9+7)*(t.type==="car_bus"?.6:1),l=s.spawn(t.x,s.halfH+.2,t.z,e/a*o+j(-3,3),j(9,14),n/a*o+j(-3,3),1,1,1,$e.r,$e.g,$e.b,t.type==="car_bus"?5:10);s.H[l]=s.halfH,this.spark(t.x,.8,t.z,6,.8),this.puffs.spawn(t.x,.6,t.z,1.1,0,1.5,0,.8,.6)}}const zh=new we,Hh=new I;function tM(){const t=new sr(1,0).attributes.position,e=new Set,n=[];for(let i=0;i<t.count;i++){const s=new I().fromBufferAttribute(t,i).normalize(),a=s.toArray().map(l=>l.toFixed(3)).join(",");if(e.has(a))continue;e.add(a);const o=new pa(.2,.55,5);o.translate(0,1.05,0),o.applyQuaternion(new we().setFromUnitVectors(new I(0,1,0),s)),n.push(o.index?o.toNonIndexed():o)}return n.forEach(i=>i.deleteAttribute("uv")),ar(n)}class eM{constructor(t,e=null){if(this.center=new I,this.onStep=null,this.sizeMul=1,e&&e.__pivots&&e.mon_body){this.monsters={};for(const s of na){if(!e[s.prefix+"body"])continue;const a=new u_(t,e,s.prefix,{...s.anim,color:s.color});a.root.visible=!1,this.monsters[s.id]=a}this.monster=this.monsters.rex,this.group=this.monster.root,this.reset(0,0,1);return}this.group=new We,this.spin=new We,this.group.add(this.spin);const n=new ie(new sr(1,1),new er({color:4015188,roughness:.45,metalness:.35,flatShading:!0}));n.castShadow=!0;const i=new ie(tM(),new er({color:16747069,emissive:16730640,emissiveIntensity:.55,roughness:.4,flatShading:!0}));i.castShadow=!0,this.spikeMat=i.material,this.spin.add(n,i),t.add(this.group),this.reset(0,0,1)}setMonster(t,e=1){if(this.sizeMul=e,!this.monsters||!this.monsters[t])return;const n=this.group.visible;for(const i of Object.values(this.monsters))i.root.visible=!1;this.monster=this.monsters[t],this.group=this.monster.root,this.group.visible=n,this.monster.reset()}reset(t,e,n){this.x=this.px=t,this.z=this.pz=e,this.vx=0,this.vz=0,this.level=n,this.xp=0,this.r=Ja(n)*this.sizeMul,this.power=ih(n),this.need=sh(n),this.rVis=this.r,this.rVel=0,this.dashT=0,this.dashCd=0,this.rMul=1,this.rampage=!1,this.monster&&this.monster.reset(),this.render(1,0)}setRMul(t){this.rMul=t,this.r=Ja(this.level)*t*this.sizeMul,this.rVel+=5}get speed(){return Math.hypot(this.vx,this.vz)}get dashing(){return this.dashT>0}addXp(t){this.xp+=t;let e=0;for(;this.xp>=this.need;)this.xp-=this.need,this.level++,this.need=sh(this.level),e++;return e&&(this.r=Ja(this.level)*this.rMul*this.sizeMul,this.power=ih(this.level),this.rVel+=6),e}step(t,e,n,i){const s=qe.accel*i.speedMult,a=(qe.baseSpeed+this.r*2.2)*i.speedMult;if(e!==0||n!==0){const c=this.speed;if(c>.1&&(this.vx*e+this.vz*n)/c<.3){const u=Math.exp(-t*3.5);this.vx*=u,this.vz*=u}this.vx+=e*s*t,this.vz+=n*s*t}else{const c=Math.exp(-t*1.8);this.vx*=c,this.vz*=c}if(this.dashT>0)this.dashT-=t;else{const c=this.speed;if(c>a){const h=Math.max(a/c,1-t*5);this.vx*=h,this.vz*=h}}this.dashCd>0&&(this.dashCd-=t),this.px=this.x,this.pz=this.z,this.x+=this.vx*t,this.z+=this.vz*t;const l=ee.bound-this.r;this.x>l&&(this.x=l,this.vx=-Math.abs(this.vx)*.5),this.x<-l&&(this.x=-l,this.vx=Math.abs(this.vx)*.5),this.z>l&&(this.z=l,this.vz=-Math.abs(this.vz)*.5),this.z<-l&&(this.z=-l,this.vz=Math.abs(this.vz)*.5)}tryDash(t,e,n){if(this.dashCd>0)return!1;let i=t,s=e;if(!i&&!s){const l=this.speed;l<.5?(i=0,s=-1):(i=this.vx/l,s=this.vz/l)}const a=Math.hypot(i,s)||1,o=(qe.dashSpeed+this.r*4)*n.speedMult;return this.vx=i/a*o,this.vz=s/a*o,this.dashT=qe.dashTime,this.dashCd=n.dashCooldown,!0}render(t,e){e>0&&(this.rVel+=((this.r-this.rVis)*160-this.rVel*11)*e,this.rVis+=this.rVel*e);const n=this.px+(this.x-this.px)*t,i=this.pz+(this.z-this.pz)*t;if(this.monster){this.center.set(n,this.rVis*1.5*zn,i),this.monster.update(e,n,i,this.vx,this.vz,this.rVis,this.dashing,this.rampage,this.onStep);return}this.center.set(n,this.rVis,i),this.group.position.set(n,this.rVis,i),this.group.scale.setScalar(this.rVis);const s=this.speed;s>.01&&e>0&&(Hh.set(this.vz/s,0,-this.vx/s),zh.setFromAxisAngle(Hh,s*e/this.rVis),this.spin.quaternion.premultiply(zh)),this.spikeMat.emissiveIntensity=this.rampage?3.6:this.dashing?2.2:.55}}const Vh=new I,si=new I,Qi=new I,Gh=new I,Wh=.12;class nM{constructor(t){this.cam=t,this.t=new I,this.dist=30,this.trauma=0,this.time=0,this.fovKick=0,this.baseFov=50,this.orbitA=0,this.cineMix=0}snap(t,e,n,i){this.aspect=i,this.t.set(t,n*.5,e),this.dist=this.wantDist(n,i)}wantDist(t,e){let n=21+t*7.5;return e<1.25&&(n*=1+(1.25-e)*.95),n}shake(t){this.trauma=Math.min(1,this.trauma+t)}kick(t){this.fovKick=Math.min(1,this.fovKick+t)}zoomOut(t){this.extra=Math.max(this.extra||0,t)}cinematic(t,e,n,i,s,a,o,l){this.cine={t:0,T:a,px:t,pz:e,dx:n,dz:i,h:s,half:o,side:1,spin:1,dk:1,hk:1,blocked:l,picked:!1}}pickCine(t){if(t.picked=!0,!t.blocked)return;Gh.set(t.px-t.dx*2,t.h*.7,t.pz-t.dz*2);let e=1/0;const n={};for(const i of[1,-1])for(const s of[1,-1])for(const a of[1,.75])for(const o of[1,1.8]){Object.assign(t,{side:i,spin:s,dk:a,hk:o});let l=(i<0?.1:0)+(s<0?.05:0)+(a<1?.2:0)+(o>1?.3:0);for(const c of[.2,.5,.85])this.cinePose(t,c*t.T,si,Qi),l+=t.blocked(si,Qi)+this.cineCrowd(t,si),c<.3&&(l+=t.blocked(si,Gh));l<e&&(e=l,Object.assign(n,{side:i,spin:s,dk:a,hk:o}))}Object.assign(t,n)}cineCrowd(t,e){const n=e.x-t.px,i=e.z-t.pz,s=n*t.dx+i*t.dz,a=Math.abs(i*t.dx-n*t.dz);return Math.hypot(Math.max(0,t.h*.4-s,s-t.h),Math.max(0,a-t.half-2))<Math.max(18,t.h*.6)?3:0}cinePose(t,e,n,i){const s=t.px+t.dx*t.h*.25,a=t.pz+t.dz*t.h*.25;i.set(s,t.h*.35,a);const o=(.35+e*.15)*t.spin,l=-t.dz*t.side,c=t.dx*t.side,h=this.aspect||1.6,u=(Math.max(28,t.h*1.2)+t.half)*t.dk*(h<1.25?1+(1.25-h)*.95:1),f=l*Math.cos(o)-t.dx*Math.sin(o)*.6,d=c*Math.cos(o)-t.dz*Math.sin(o)*.6,g=Math.max(0,e-(t.T-.9))*(4+t.h*.15);n.set(s+f*u,(5+t.h*.17)*t.hk+g,a+d*u)}update(t,e,n,i,s,a,o){if(this.time+=t,this.aspect=o,this.cineMix=0,this.cine){const l=this.cine;if(l.t+=t,l.t>=l.T)this.cine=null;else if(l.t>=Wh){l.picked||this.pickCine(l),this.followPose(t,e,n,i,s,a,o);const c=this.cam.position.x,h=this.cam.position.y,u=this.cam.position.z;this.cinePose(l,l.t,si,Qi);const f=Math.min(1,(l.t-Wh)/.3,(l.T-l.t)/.45),d=f*f*(3-2*f);this.cineMix=d,this.cam.position.set(c+(si.x-c)*d,h+(si.y-h)*d,u+(si.z-u)*d),Vh.set(this.t.x+(Qi.x-this.t.x)*d,this.t.y+(Qi.y-this.t.y)*d,this.t.z+(Qi.z-this.t.z)*d),this.cam.lookAt(Vh);const g=this.baseFov+8*d;Math.abs(this.cam.fov-g)>.01&&(this.cam.fov=g,this.cam.updateProjectionMatrix());return}}this.followPose(t,e,n,i,s,a,o)}followPose(t,e,n,i,s,a,o){const c=Ci(5.5,t);this.t.x+=(e+i*.32-this.t.x)*c,this.t.z+=(n+s*.32-this.t.z)*c,this.t.y=a*1.5;const h=this.extra||0;this.dist+=(this.wantDist(a,o)*(1+h)-this.dist)*Ci(h>.05?3.5:2.2,t),this.extra=Math.max(0,h-t*.4);const u=.9,f=this.trauma*this.trauma,d=this.time,g=f*1.6*(Math.sin(d*47.3)*.6+Math.sin(d*91.7)*.4),x=f*1.2*(Math.sin(d*53.1)*.6+Math.sin(d*77.9)*.4),m=f*1.6*(Math.sin(d*61.7)*.6+Math.sin(d*83.3)*.4);this.cam.position.set(this.t.x+g,this.t.y+Math.sin(u)*this.dist+x,this.t.z+Math.cos(u)*this.dist+m),this.cam.lookAt(this.t.x+g*.3,this.t.y,this.t.z+m*.3),this.trauma=Math.max(0,this.trauma-t*1.7),this.fovKick=Math.max(0,this.fovKick-t*2.5);const p=this.baseFov+this.fovKick*9;Math.abs(this.cam.fov-p)>.01&&(this.cam.fov=p,this.cam.updateProjectionMatrix())}hero(t,e,n,i){this.time+=t;const s=this.time,a=Math.sin(s*.15)*.07,o=i*(8.8+Math.sin(s*.11)*1),l=this.trauma*this.trauma,c=l*.9*Math.sin(s*47.3),h=l*.7*Math.sin(s*53.1);this.cam.position.set(e+Math.sin(a)*o+c,i*1.45+h,n+Math.cos(a)*o),this.cam.lookAt(e,i*2.05,n),this.trauma=Math.max(0,this.trauma-t*1.7),this.cam.fov!==this.baseFov&&(this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix())}orbit(t){this.time+=t,this.orbitA+=t*.07;const e=150;this.cam.position.set(Math.sin(this.orbitA)*e,95,Math.cos(this.orbitA)*e),this.cam.lookAt(0,12,0),this.cam.fov!==this.baseFov&&(this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix())}}class iM{constructor(t){this.keys=new Set,this.dashQueued=!1,this.joy={id:-1,sx:0,sy:0,x:0,y:0},this.joyEl=document.getElementById("joy"),this.knob=this.joyEl.querySelector(".knob"),this.R=56,this.lastKind="mouse",this.ballScreen=null;const e=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];window.addEventListener("keydown",s=>{e.includes(s.code)&&s.preventDefault(),this.keys.add(s.code),!s.repeat&&["Space","ShiftLeft","ShiftRight","KeyJ"].includes(s.code)&&(this.dashQueued=!0)}),window.addEventListener("keyup",s=>this.keys.delete(s.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.endJoy()}),t.addEventListener("pointerdown",s=>{if(this.lastKind=s.pointerType,s.button===2){this.dashQueued=!0;return}if(this.joy.id!==-1){this.dashQueued=!0;return}this.joy.id=s.pointerId,this.joy.mouse=s.pointerType==="mouse",this.joy.sx=this.joy.x=s.clientX,this.joy.sy=this.joy.y=s.clientY,this.joy.mouse||(this.joyEl.style.left=s.clientX+"px",this.joyEl.style.top=s.clientY+"px",this.knob.style.transform="translate(0px,0px)",this.joyEl.classList.add("on"));try{t.setPointerCapture(s.pointerId)}catch{}}),t.addEventListener("pointermove",s=>{if(s.pointerId!==this.joy.id||(this.joy.x=s.clientX,this.joy.y=s.clientY,this.joy.mouse))return;let a=this.joy.x-this.joy.sx,o=this.joy.y-this.joy.sy;const l=Math.hypot(a,o);if(l>this.R){const c=(l-this.R)/l;this.joy.sx+=a*c,this.joy.sy+=o*c,this.joyEl.style.left=this.joy.sx+"px",this.joyEl.style.top=this.joy.sy+"px",a=this.joy.x-this.joy.sx,o=this.joy.y-this.joy.sy}this.knob.style.transform=`translate(${a}px,${o}px)`});const n=s=>{s.pointerId===this.joy.id&&this.endJoy()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("contextmenu",s=>s.preventDefault()),document.getElementById("dashBtn").addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),this.dashQueued=!0})}endJoy(){this.joy.id=-1,this.joyEl.classList.remove("on")}move(){const t=this.keys;let e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyS")||t.has("ArrowDown")?1:0)-(t.has("KeyW")||t.has("ArrowUp")?1:0);if(e||n){const i=Math.hypot(e,n);return{x:e/i,y:n/i}}if(this.joy.id!==-1&&this.joy.mouse&&this.ballScreen){const i=this.ballScreen,s=this.joy.x-i.x,a=this.joy.y-i.y,o=Math.hypot(s,a);if(o<16)return{x:0,y:0};const l=Math.min(1,(o-16)/110);return{x:s/o*l,y:a/o*l}}if(this.joy.id!==-1){const i=this.joy.x-this.joy.sx,s=this.joy.y-this.joy.sy,a=Math.hypot(i,s);if(a<8)return{x:0,y:0};const o=Math.min(1,(a-8)/(this.R-20));return{x:i/a*o,y:s/a*o}}return{x:0,y:0}}consumeDash(){const t=this.dashQueued;return this.dashQueued=!1,t}reset(){this.dashQueued=!1,this.endJoy()}}class sM{constructor(){this.ctx=null,this.muted=!1,this.lastBoom=0,this.music={on:!1,step:0,next:0,timer:null}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(e.destination);const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,n.connect(this.master),this.sfx=e.createGain(),this.sfx.gain.value=.9,this.sfx.connect(n),this.mus=e.createGain(),this.mus.gain.value=.3,this.mus.connect(n);const i=e.sampleRate;this.noiseBuf=e.createBuffer(1,i,e.sampleRate);const s=this.noiseBuf.getChannelData(0);for(let a=0;a<i;a++)s[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.ctx&&this.master.gain.setTargetAtTime(t?0:.85,this.ctx.currentTime,.03)}get ok(){return this.ctx&&this.ctx.state==="running"&&!this.muted}noise(t,e,n,i,s,a=this.ctx.currentTime,o=this.sfx,l=1){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuf,c.loop=!0;const h=this.ctx.createBiquadFilter();h.type=e,h.Q.value=l,h.frequency.setValueAtTime(n,a),h.frequency.exponentialRampToValueAtTime(Math.max(20,i),a+t);const u=this.ctx.createGain();u.gain.setValueAtTime(s,a),u.gain.exponentialRampToValueAtTime(.001,a+t),c.connect(h).connect(u).connect(o),c.start(a,Math.random()*.5),c.stop(a+t+.05)}tone(t,e,n,i,s,a=this.ctx.currentTime,o=this.sfx){const l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),a+i);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(s,a+.005),c.gain.exponentialRampToValueAtTime(.001,a+i),l.connect(c).connect(o),l.start(a),l.stop(a+i+.05)}boom(t=.5){if(!this.ok)return;const e=this.ctx.currentTime;if(e-this.lastBoom<.035)return;this.lastBoom=e;const n=Math.min(1,t);this.noise(.22+n*.6,"lowpass",1400+n*900,90,.45+n*.5),this.tone("sine",120-n*30,34,.18+n*.45,.35+n*.55),n>.3&&this.noise(.08,"highpass",3e3,1500,.2*n)}crunch(){this.ok&&(this.noise(.09,"bandpass",2600,700,.4,void 0,void 0,2),this.tone("square",240,90,.06,.08))}splash(){this.ok&&(this.noise(.6,"bandpass",2200,700,.32,void 0,void 0,.7),this.crunch())}clank(){this.ok&&(this.tone("triangle",520,470,.14,.32),this.tone("square",1310,1220,.08,.05),this.noise(.05,"highpass",4e3,2500,.18))}coin(t=0){if(!this.ok)return;const e=880*Math.pow(2,Math.min(t,18)/12);this.tone("square",e,e,.07,.05)}levelUp(){if(!this.ok)return;const t=this.ctx.currentTime;[523,659,784,1047].forEach((e,n)=>this.tone("triangle",e,e,.16,.22,t+n*.07))}roar(t=1){if(!this.ok)return;const e=this.ctx,n=e.currentTime;if(n-(this.lastRoar||0)<.4)return;this.lastRoar=n;const i=Math.min(t,2),s=.75+i*.45,a=105-i*22,o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(a,n),o.frequency.linearRampToValueAtTime(a*1.45,n+.16),o.frequency.exponentialRampToValueAtTime(a*.55,n+s);const l=e.createOscillator();l.frequency.value=26;const c=e.createGain();if(c.gain.value=a*.12,l.connect(c).connect(o.frequency),!this.dist){const d=new Float32Array(256);for(let g=0;g<256;g++)d[g]=Math.tanh((g/255*2-1)*4);this.dist=d}const h=e.createWaveShaper();h.curve=this.dist;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(1100,n),u.frequency.exponentialRampToValueAtTime(260,n+s);const f=e.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(.42,n+.07),f.gain.setValueAtTime(.42,n+s*.55),f.gain.exponentialRampToValueAtTime(.001,n+s),o.connect(h).connect(u).connect(f).connect(this.sfx),o.start(n),o.stop(n+s+.05),l.start(n),l.stop(n+s+.05),this.noise(s*.9,"bandpass",900,260,.3,n,this.sfx,2.5)}stomp(t=.5){if(!this.ok||t<.05)return;const e=this.ctx.currentTime;e-(this.lastStomp||0)<.12||(this.lastStomp=e,this.tone("sine",70-t*25,28,.16+t*.14,.18+t*.32),this.noise(.12+t*.1,"lowpass",380,60,.08+t*.18))}pickOpen(){if(!this.ok)return;const t=this.ctx.currentTime;[523,784,1047,1568].forEach((e,n)=>this.tone("triangle",e,e*1.01,.24,.12,t+n*.05)),this.noise(.35,"highpass",4e3,9e3,.06,t)}pick(){if(!this.ok)return;const t=this.ctx.currentTime;[392,523,659,784].forEach(e=>this.tone("triangle",e,e,.45,.1,t)),this.tone("sawtooth",220,880,.3,.05,t),this.noise(.3,"bandpass",600,3e3,.12,t,this.sfx,1.2)}breath(){if(!this.ok)return;const t=this.ctx.currentTime;this.noise(.85,"bandpass",500,1500,.45,t,this.sfx,.8),this.noise(.8,"lowpass",400,120,.3,t)}zap(){if(!this.ok)return;const t=this.ctx.currentTime;for(let e=0;e<4;e++)this.noise(.05,"highpass",3e3,6e3,.22,t+e*.035);this.tone("square",1800,120,.22,.05,t),this.tone("sawtooth",90,40,.3,.12,t)}whoosh(){this.ok&&this.noise(.38,"bandpass",280,2400,.4,void 0,void 0,2)}missile(){if(!this.ok)return;const t=this.ctx.currentTime;t-(this.lastMissile||0)<.05||(this.lastMissile=t,this.noise(.22,"highpass",1800,5200,.12,t),this.tone("sawtooth",320,950,.18,.04,t))}dash(){this.ok&&this.noise(.28,"bandpass",500,2600,.35,void 0,void 0,1.5)}collapse(){this.ok&&(this.noise(2.4,"lowpass",500,50,.95),this.tone("sine",70,28,1.6,.8))}tick(t=!1){this.ok&&this.tone("square",t?1500:1100,t?1500:1100,.04,.06)}buzzer(){this.ok&&(this.tone("sawtooth",330,160,.7,.18),this.tone("sawtooth",336,164,.7,.14))}siren(){if(!this.ok)return;const t=this.ctx.currentTime;for(let e=0;e<2;e++)this.tone("square",960,640,.3,.045,t+e*.32),this.tone("square",640,960,.3,.03,t+e*.32+.16)}cannon(){this.ok&&(this.noise(.3,"lowpass",900,120,.4),this.tone("sine",95,40,.3,.45))}hurt(){this.ok&&(this.tone("sawtooth",170,55,.28,.22),this.noise(.18,"lowpass",1400,200,.35))}explode(t=1){this.ok&&(this.lastBoom=0,this.boom(t),this.noise(.5+t*.4,"highpass",2500,800,.18*t))}timber(){this.ok&&(this.noise(1.1,"lowpass",700,70,.45),this.tone("triangle",150,48,1,.3))}rampageStart(){if(!this.ok)return;const t=this.ctx.currentTime;[262,330,392,523,659,784].forEach((e,n)=>this.tone("sawtooth",e,e*1.02,.2,.1,t+n*.05)),this.noise(.7,"bandpass",300,3200,.35,t,void 0,1.2)}setTempo(t){this.music.bpm=t}buy(){if(!this.ok)return;const t=this.ctx.currentTime;this.tone("square",988,988,.06,.07,t),this.tone("square",1319,1319,.12,.07,t+.06)}startMusic(){!this.ctx||this.music.on||(this.music.on=!0,this.music.step=0,this.music.next=this.ctx.currentTime+.1,this.music.timer=setInterval(()=>this.schedule(),40))}stopMusic(){this.music.on=!1,clearInterval(this.music.timer)}schedule(){if(!this.ctx||!this.music.on)return;const t=60/(this.music.bpm||128)/4,e=[110,87.31,130.81,98];for(;this.music.next<this.ctx.currentTime+.15;){const n=this.music.step%16,i=Math.floor(this.music.step/16)%4,s=this.music.next,a=this.mus;if(n%4===0&&this.tone("sine",150,42,.16,.9,s,a),(n===4||n===12)&&this.noise(.13,"bandpass",1900,1200,.38,s,a,.8),n%4===2&&this.noise(.04,"highpass",8e3,6e3,.14,s,a),[0,3,6,8,11,14].includes(n)){const o=e[i]*(n===6||n===14?2:1);this.tone("sawtooth",o,o,.11,.16,s,a)}if(i%2===1&&(n===2||n===10)){const o=e[i]*4;this.tone("square",o,o,.08,.035,s,a)}this.music.next+=t,this.music.step++}}}const Bt=r=>document.getElementById(r);class rM{constructor(){this.el={hud:Bt("hud"),cash:Bt("cashVal"),cashPill:document.querySelector(".cash"),timer:Bt("timer"),cityFill:Bt("cityFill"),cityPct:Bt("cityPct"),lvl:Bt("lvl"),levelBox:Bt("levelBox"),xpFill:Bt("xpFill"),combo:Bt("combo"),dash:Bt("dashBtn"),banner:Bt("banner"),floaters:Bt("floaters"),title:Bt("title"),results:Bt("results"),resTitle:Bt("resTitle"),resEarned:Bt("resEarned"),resStats:Bt("resStats"),bank:Bt("bankVal"),shop:Bt("shop"),again:Bt("againBtn"),mute:Bt("muteBtn"),hint:Bt("hint"),hintText:Bt("hintText"),bossBar:Bt("bossBar"),bossFill:Bt("bossFill"),wanted:Bt("wanted"),tbonus:Bt("tbonus"),hpFill:Bt("hpFill"),rageFill:Bt("rageFill"),rageBar:document.querySelector(".bar.rage"),rageLbl:Bt("rageLbl"),fx:Bt("fx"),monsters:Bt("monsters"),cities:Bt("cities"),pick:Bt("pick"),pickTitle:Bt("pickTitle"),pickCards:Bt("pickCards"),skillBar:Bt("skillBar")},this.fl=[];for(let t=0;t<30;t++){const e=document.createElement("div");e.className="fl",e.style.opacity="0",this.el.floaters.appendChild(e),this.fl.push({d:e,on:!1,x:0,y:0,t:0,T:.9})}this.flNext=0,this.cache={},this.comboShown=0}put(t,e,n,i="textContent"){this.cache[t]!==n&&(this.cache[t]=n,i==="width"?e.style.width=n:e[i]=n)}show(t,e){this.el[t].classList.toggle("hidden",!e)}hud(t){this.put("cash",this.el.cash,ri(t.cash));const e=Math.ceil(Math.max(0,t.time));this.put("time",this.el.timer,String(e)),this.put("low",this.el.timer,e<=10?"low txt":"txt","className");const n=Math.floor(t.city*100);this.put("cityW",this.el.cityFill,Math.min(100,t.city*100).toFixed(1)+"%","width"),this.put("cityP",this.el.cityPct,`CITY ${n}%`),this.put("lvl",this.el.lvl,`LV ${t.level}`),this.put("xp",this.el.xpFill,(t.xp*100).toFixed(1)+"%","width"),this.el.dash.style.setProperty("--cd",t.dashCd.toFixed(3))}stars(t,e=!1){const n=this.el.wanted.children;for(let i=0;i<n.length;i++)n[i].classList.toggle("on",i<t);e&&this.restart(this.el.wanted,"flash")}bars(t,e,n){this.put("hpW",this.el.hpFill,(Math.max(0,t)*100).toFixed(1)+"%","width"),this.put("rageW",this.el.rageFill,(Math.max(0,e)*100).toFixed(1)+"%","width");const i=n||e>=1;this.put("rageFull",this.el.rageBar,i?"bar rage full":"bar rage","className"),this.put("rageLbl",this.el.rageLbl,n?"RAMPAGE!":"RAMPAGE")}showPick(t,e,n){const i=this.el.pickCards;i.innerHTML="",this.el.pickTitle.textContent=`LEVEL ${t}!`,e.forEach((s,a)=>{const o=document.createElement("button");o.className=`pcard ${s.kind}${s.lv===0?" new":""}`,o.style.animationDelay=(a*.08).toFixed(2)+"s";const l=s.kind==="extra"?"BONUS":s.lv===0?"NEW!":`LV ${s.lv} → ${s.lv+1}`,c=s.max?"●".repeat(s.lv+1)+"○".repeat(Math.max(0,s.max-s.lv-1)):"",h=s.kind==="active"?"AUTO POWER":s.kind==="passive"?"PASSIVE":"";o.innerHTML=`<span class="pk-key">${a+1}</span><span class="pk-ic">${s.icon}</span><span class="pk-tx"><span class="pk-nm">${s.name}</span><span class="pk-lv">${l}</span><span class="pk-ds">${s.desc}</span><span class="pk-pips">${c}</span><span class="pk-tag">${h}</span></span>`,o.addEventListener("click",u=>{u.stopPropagation(),n(a)}),i.appendChild(o)}),this.show("pick",!0)}hidePick(){this.show("pick",!1)}skillBar(t){const e=t.map(i=>i.id+i.lv).join(","),n=this.el.skillBar;this.cache.skills!==e&&(this.cache.skills=e,n.innerHTML=t.map(i=>`<div class="sk ${i.kind}">${i.icon}<b>${i.lv}</b></div>`).join(""));for(let i=0;i<t.length;i++){const s=n.children[i];if(!s)continue;const a=t[i],o=a.cd.toFixed(2);s.dataset.cd!==o&&(s.dataset.cd=o,s.style.setProperty("--cd",o)),s.classList.toggle("fire",a.flash>0)}}hurt(){this.restart(this.el.fx,"hurt")}rampage(t){this.el.fx.classList.toggle("rampage",t)}timeBonus(t){this.el.tbonus.textContent="+"+t.toFixed(1)+"s",this.restart(this.el.tbonus,"show")}restart(t,e){t.classList.remove(e),t.offsetWidth,t.classList.add(e)}hint(t){t?(this.put("hintT",this.el.hintText,t),this.el.hint.classList.add("show")):this.el.hint.classList.remove("show")}boss(t){const e=t===null;this.put("bossHidden",this.el.bossBar,e?"hidden":"","className"),e||this.put("bossW",this.el.bossFill,(t*100).toFixed(1)+"%","width")}countUp(t,e,n=900){const i=performance.now(),s=a=>{const o=Math.min(1,(a-i)/n);t.textContent=ri(e*(1-Math.pow(1-o,3))),o<1&&requestAnimationFrame(s)};t.textContent="0",requestAnimationFrame(s)}bumpCash(){const t=this.el.cashPill;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}levelUp(){const t=this.el.levelBox;t.classList.remove("up"),t.offsetWidth,t.classList.add("up")}combo(t){const e=this.el.combo;if(t<3){this.comboShown&&e.classList.remove("show"),this.comboShown=0;return}if(t===this.comboShown)return;this.comboShown=t;const n=(1+Math.min(t,40)*.05).toFixed(2).replace(/0$/,"");e.innerHTML=`x${t}<small>COMBO &middot; CASH x${n}</small>`,e.style.color=t>=30?"#ff4a3d":t>=15?"#ff9a3c":"#ffcf3a",e.classList.add("show"),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}banner(t,e="",n=!1){const i=this.el.banner;i.innerHTML=t+(e?`<small>${e}</small>`:""),i.className="banner txt"+(n?" gold":""),i.offsetWidth,i.classList.add("show")}floater(t,e,n,i=!1){const s=this.fl[this.flNext];this.flNext=(this.flNext+1)%this.fl.length,s.on=!0,s.x=t+(Math.random()-.5)*30,s.y=e-10,s.t=0,s.T=i?1.3:.85,s.d.textContent=n,s.d.className=i?"fl big":"fl"}updateFloaters(t){for(const e of this.fl){if(!e.on)continue;e.t+=t;const n=e.t/e.T;if(n>=1){e.on=!1,e.d.style.opacity="0";continue}const i=e.y-70*(1-Math.pow(1-n,2)),s=n<.15?.6+n/.15*.6:1.2-Math.min(.2,(n-.15)*.6);e.d.style.transform=`translate(${e.x}px, ${i}px) translate(-50%, -50%) scale(${s})`,e.d.style.opacity=String(n>.7?(1-n)/.3:1)}}results(t,e){this.el.banner.className="banner txt",this.el.resTitle.textContent=t.wrecked?"WRECKED!":t.boss?"CITY CRUSHED!":"TIME'S UP!",this.countUp(this.el.resEarned,t.earned),this.el.resStats.innerHTML=`<span>Destroyed <b>${Math.floor(t.city*100)}%</b></span><span>Best combo <b>x${t.bestCombo}</b></span><span>Reached <b>LV ${t.level}</b></span><span>Smashed <b>${t.smashed}</b></span><span>Cops &amp; tanks <b>${t.cops||0}</b></span>`+(t.powers&&t.powers.length?`<span class="res-pw">Powers ${t.powers.map(n=>`${n.icon}<b>${n.lv}</b>`).join(" ")}</span>`:"")+(t.newCity?`<span class="res-new">${t.newCity.icon} ${t.newCity.name} UNLOCKED! Pick it below</span>`:""),this.el.bank.textContent=ri(e)}shop(t,e){const n=this.el.shop;n.innerHTML="",r_.forEach((i,s)=>{const a=t.upg[i.id],o=a>=i.max,l=Vu(i,a),c=document.createElement("div");c.className="card",c.innerHTML=`<div class="ic">${i.icon}</div><div class="nm">${i.name}</div><div class="lv">LV ${a}${o?" (MAX)":""}</div><div class="ef">${o?i.eff(a):"&rarr; "+i.eff(a+1)}</div>`;const h=document.createElement("button");h.className="buy",h.textContent=o?"MAX":`$${ri(l)}`,h.disabled=o||t.cash<l,h.addEventListener("click",()=>e(i,s)),c.appendChild(h),n.appendChild(c)}),this.el.bank.textContent=ri(t.cash)}cities(t,e){const n=this.el.cities;n.innerHTML="";for(const i of vs){const s=tl(t,i),a=(t.city||"sunny")===i.id&&s,o=document.createElement("div");o.className=`ccard ${i.theme}${a?" sel":""}${s?"":" locked"}`,o.innerHTML=`<div class="cic">${s?i.icon:"🔒"}</div><div class="ctx"><div class="cnm">${i.name}</div><div class="ctg">${i.tag}</div></div>`;const l=document.createElement("button");l.className="mbtn",l.textContent=a?"HERE":s?"GO":"🔒 TOPPLE THE TOWER",l.disabled=a||!s,l.addEventListener("click",()=>e(i.id)),o.appendChild(l),n.appendChild(o)}}monsters(t,e){const n=this.el.monsters;n.innerHTML="";for(const i of na){const s=Gu(t,i),a=t.monster===i.id,o=document.createElement("div");o.className="mcard"+(a?" sel":"")+(s.owned?"":" locked"),o.style.setProperty("--mc",i.color),o.innerHTML=`<img class="mimg" src="./portraits/${i.id}.png" alt="${i.name}" draggable="false"><div class="mnm">${i.name}</div><div class="mtg">${i.tag}</div>`;const l=document.createElement("button");l.className="mbtn",l.textContent=a?"PLAYING":s.owned?"PLAY":s.cost?`UNLOCK ${ri(s.cost)}`:s.free?"UNLOCK!":"🔒 TOPPLE THE TOWER",l.disabled=a||!s.owned&&!(s.canBuy||s.free),l.addEventListener("click",()=>e(i.id)),o.appendChild(l),n.appendChild(o)}}flashCard(t){const e=this.el.shop.children[t];e&&(e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash"))}}const Xh="wreckball_city_v1",qh=()=>({cash:0,upg:{start:0,speed:0,time:0,cash:0,dash:0,armor:0},best:0,rounds:0,bossKills:0,muted:!1,monster:"rex",city:"sunny",owned:["rex"]}),ts={data:qh(),load(){try{const r=localStorage.getItem(Xh);if(r){const t=JSON.parse(r),e=qh();this.data={...e,...t,upg:{...e.upg,...t.upg||{}}}}}catch{}return this.data},write(){try{localStorage.setItem(Xh,JSON.stringify(this.data))}catch{}}},aM={x:17.5,z:22,r:2.4},yi=new I;function oM(r,t,e,n,i,s,a){let o=0,l=1;const c=[[r.x,t.x-r.x,e,n],[r.y,t.y-r.y,0,i],[r.z,t.z-r.z,s,a]];for(const[h,u,f,d]of c){if(Math.abs(u)<1e-9){if(h<f||h>d)return!1;continue}let g=(f-h)/u,x=(d-h)/u;if(g>x&&([g,x]=[x,g]),g>o&&(o=g),x<l&&(l=x),o>l)return!1}return!0}const lM=new Set([1,2,4,6,9,12,16,20,25,30,36,42,49,56]),cM=6;class hM{constructor(t,e,n){this.renderer=t,this.world=new Qv(t,e,n),this.scene=this.world.scene,this.camera=new Ue(50,1,.5,700),this.rig=new nM(this.camera),this.ball=new eM(this.scene,n),this.ball.onStep=(i,s)=>this.footstep(i,s),this.ball.group.visible=!1,this.input=new iM(t.domElement),this.sound=new sM,this.ui=new rM,this.save=ts.load(),this.sound.muted=!!this.save.muted,this.ui.el.mute.classList.toggle("off",this.sound.muted),this.stats=rh(this.save.upg),this.state="title",this.acc=0,this.time=0,this.hitstop=0,this.slowmo=0,this.w=1,this.h=1,this.ballScr={x:0,y:0},this.cash=0,this.timeLeft=0,this.stars=0,this.lastSmash=-99,this.cineT=0,this.cineCd=0,this.cineOn=!1,this.titleT=0,this.titleRoar=1.6,this.post=null,this.chaos=new m_(this),this.skills=new M_(this),this.applyMonster(this.save.monster),this.applyCity(this.save.city),this.baseStats=this.stats,this.picking=!1,this.pickDelay=0,this.offers=[],this.bindUI(),this.ui.show("title",!0)}bindUI(){const t=s=>{s&&s.preventDefault(),this.sound.unlock(),this.startRound()};this.ui.el.title.addEventListener("pointerdown",t),window.addEventListener("keydown",s=>{if((this.state==="title"||this.state==="results")&&(s.code==="Space"||s.code==="Enter")&&!s.repeat&&t(s),this.picking&&!s.repeat){const a={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2}[s.code];a!==void 0&&this.choosePick(a)}}),this.ui.el.again.addEventListener("click",()=>t());const e=document.getElementById("statsBtn"),n=document.getElementById("statsText");e.addEventListener("click",()=>{if(!this.playtest||!this.playtest.on)return;const s=this.playtest.text(),a=()=>{e.textContent="✅ 已复制，去群里粘贴吧",e.classList.add("done")},o=()=>{n.value=s,n.classList.remove("hidden"),n.focus(),n.select(),e.textContent="自动复制失败：请长按或用 Ctrl+C 复制下面的文字"};try{navigator.clipboard.writeText(s).then(a,o)}catch{o()}}),this.ui.el.mute.addEventListener("pointerdown",s=>{s.stopPropagation(),this.sound.unlock();const a=!this.sound.muted;this.sound.setMuted(a),this.save.muted=a,ts.write(),this.ui.el.mute.classList.toggle("off",a)});const i=()=>{this.sound.ctx&&this.sound.unlock()};for(const s of["touchend","click","keydown"])window.addEventListener(s,i,{passive:!0});document.addEventListener("visibilitychange",()=>{this.sound.ctx&&(document.hidden?this.sound.ctx.suspend():this.sound.ctx.resume())})}resize(t,e){this.w=t,this.h=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}startRound(){this.world.reset(),this.world.shadowWide(!1);const t=this.world.cityDef.skies,e=this.world.setSky(t[this.save.rounds%t.length]);this.post&&this.post.apply(e),this.cineT=0,this.cineCd=0,this.rig.cine=null,this.baseStats=rh(this.save.upg),this.skills.reset(),this.stats=this.combinedStats(),this.wasDashing=!1,this.picking=!1,this.pickDelay=0,this.pickCool=0,this.roundUps=0,this.landmarkTip=1.2,this.ui.hidePick();const n=ee.cell*.5,i=ee.half-3;this.ball.reset(n,i,this.stats.startLevel),this.chaos.reset();const s=this.monsterDef.start;s&&(this.skills.take(s),this.skills.cd[s]=2),this.endReason=null,this.ball.group.visible=!0,this.rig.snap(n,i,this.ball.r,this.w/this.h),this.timeLeft=this.stats.roundTime,this.cash=0,this.combo=0,this.bestCombo=0,this.lastSmash=-99,this.smashed=0,this.bossDown=!1,this.bossHinted=!1,this.bossEndT=0,this.hitstop=0,this.slowmo=0,this.lastTick=99,this.roundT=0,this.bonusTime=0,this.movedT=0,this.tooBigCd=0,this.hintOn=this.save.rounds<2,this.ui.hint(this.hintOn?this.touchUI()?"DRAG ANYWHERE TO STOMP":"HOLD MOUSE OR WASD TO STOMP  ·  SPACE = CHARGE":null),this.state="play",this.input.reset(),this.ui.show("title",!1),this.ui.show("results",!1),this.ui.show("hud",!0),this.ui.combo(0),this.ui.banner("SMASH!","Grow big &middot; Topple the tower",!0),this.sound.startMusic()}draw(){this.post?this.post.render():this.renderer.render(this.scene,this.camera)}sightBlocked(t,e,n){const i=(a,o,l,c,h)=>{const u=Math.hypot(Math.max(0,a-t.x,t.x-o),Math.max(0,c-t.z,t.z-h));return t.y<l+1.5&&u<2?3:(t.y<l+1.5&&u<9?1:0)+(oM(t,e,a,o,l,c,h)?1:0)};let s=0;for(const a of this.world.blist){if(a===n)continue;const o=a.w/2,l=a.d/2;if(a.alive)s+=i(a.x-o,a.x+o,a.h,a.z-l,a.z+l);else if(a.fall){const c=a.x+a.fall.dx*(o+a.h),h=a.z+a.fall.dz*(l+a.h);s+=i(Math.min(a.x-o,c),Math.max(a.x+o,c),a.h,Math.min(a.z-l,h),Math.max(a.z+l,h))}}return s}setCine(t){this.cineOn!==t&&(this.cineOn=t,document.getElementById("ui").classList.toggle("cine",t),document.getElementById("letterbox").classList.toggle("on",t))}frame(t){if(Pe.uTime.value+=t,this.state==="title"&&this.ball.monster){const o=this.ball.monster,l=aM;this.titleT+=t,this.world.buildings.uHole.value=0,this.world.shadowWide(!1),this.world.follow(l.x,l.z+8),this.world.update(t,null),this.world.hideCarsNear(l.x,l.z,9),this.world.render(),this.ball.group.visible=!0,this.titleT>this.titleRoar&&(this.titleRoar=this.titleT+6.5,o.roar(1.4),this.rig.shake(.35),this.sound.roar(1.2)),o.yaw=-Math.PI/2,o.update(t,l.x,l.z,0,0,l.r,!1,!1,null),this.rig.hero(t,l.x,l.z,l.r*zn),this.draw();return}if(this.state==="title"){this.world.buildings.uHole.value=0,this.world.shadowWide(!0),this.world.follow(0,0),this.world.update(t,null),this.world.render(),this.rig.orbit(t),this.draw();return}if(this.picking){this.draw();return}if(this.state==="play"&&this.skills.queue>0&&this.pickCool<=0&&this.cineT<=0&&this.hitstop<=0&&!this.bossDown&&(this.pickDelay-=t,this.pickDelay<=0)){this.openPick(),this.draw();return}let e=1;this.cineT>0&&(this.cineT-=t),this.cineCd-=t,this.setCine(this.cineT>0),this.hitstop>0?(this.hitstop-=t,e=.04):this.slowmo>0?(this.slowmo-=t,e=.3):this.cineT>0&&(e=.5),this.acc+=t*e;let n=0;for(;this.acc>=Fr&&n<16;)this.step(Fr),this.acc-=Fr,n++;n===16&&(this.acc=0);const i=this.ball;i.render(this.acc/Fr,t*e),this.rig.update(t,i.group.position.x,i.group.position.z,i.vx,i.vz,i.rVis,this.w/this.h),this.camera.updateMatrixWorld(),yi.copy(i.group.position).project(this.camera),this.ballScr.x=(yi.x*.5+.5)*this.w,this.ballScr.y=(-yi.y*.5+.5)*this.h,this.input.ballScreen=this.ballScr;const s=this.world.boss;this.ui.boss(s&&s.alive&&s.hpLeft<s.hp&&this.state!=="results"?s.hpLeft/s.hp:null);const a=this.world.buildings;if(a.uBall.value.copy(i.center).applyMatrix4(this.camera.matrixWorldInverse),a.uHole.value=(i.rVis*2.4+2.2)*(1-this.rig.cineMix),a.uBack.value=i.rVis*1.5,this.world.follow(i.x,i.z),this.world.render(),this.ui.updateFloaters(t),this.state!=="results"){this.ui.hud({cash:this.cash,time:this.timeLeft,city:this.cityFrac(),level:i.level,xp:i.xp/i.need,dashCd:ne(i.dashCd/this.stats.dashCooldown,0,1)});const o=this.chaos;this.ui.bars(o.hp/o.maxHp,o.rage/cn.max,o.rampaging),this.ui.skillBar(this.skills.hud())}this.draw()}step(t){this.time+=t;const e=this.ball;if(this.state==="play"){const s=this.input.move(),a=this.chaos.stepStats();if(this.input.consumeDash()&&e.tryDash(s.x,s.y,a)&&(this.sound.dash(),this.rig.kick(.6),this.rig.shake(.08)),e.step(t,s.x,s.y,a),this.roundT+=t,this.tooBigCd>0&&(this.tooBigCd-=t),this.hintOn&&(e.speed>3&&(this.movedT+=t),(this.movedT>1.5||this.roundT>12)&&(this.hintOn=!1,this.ui.hint(null))),this.bossDown)this.bossEndT-=t,this.bossEndT<=0&&this.endRound("boss");else{this.timeLeft-=t;const o=Math.ceil(this.timeLeft);o<=5&&o>0&&o!==this.lastTick&&(this.lastTick=o,this.sound.tick(o<=3)),this.timeLeft<=0&&(this.timeLeft=0,this.endRound("time"))}}else e.step(t,0,0,this.stats),this.state==="end"&&(this.endT-=t,this.endT<=0&&this.showResults());(this.state==="play"||this.state==="end")&&this.collide(),this.chaos.step(t),this.skills.update(t),this.pickCool>0&&this.state==="play"&&(this.pickCool-=t);const n=this.world.landmark;n&&n.alive&&(Math.random()<t*5&&this.world.puffs.spawn(n.x+j(-.6,.6),n.h+.5,n.z+j(-.6,.6),j(1.2,2),j(-.4,.4),j(2.2,3.2),j(-.4,.4),.55,2.6,[.42,.4,.4]),this.state==="play"&&this.save.rounds<3&&this.roundT<25&&(this.landmarkTip=(this.landmarkTip||0)-t,this.landmarkTip<=0&&(this.landmarkTip=3.5,this.popText(n.x,3,n.z,"TOPPLE IT!",!0))));const i=this.monsterDef.id;if(i==="volt")this.wasDashing&&!e.dashing&&this.state==="play"&&this.voltBurst(),e.dashing&&Math.random()<.8&&this.world.fire.spawn(e.x+j(-.5,.5)*e.r,j(.5,2)*e.r,e.z+j(-.5,.5)*e.r,e.r*.35,0,.5,0,1,.25,[.35,1.3,1.8]);else if(i==="magma"&&e.monster&&Math.random()<t*5){const s=e.monster,a=e.rVis*zn,o=Math.cos(s.yaw),l=-Math.sin(s.yaw);this.world.puffs.spawn(e.x-o*.55*a,2.6*a,e.z-l*.55*a,a*.45,j(-.5,.5),2.2,j(-.5,.5),.35,1.6,[.22,.2,.2])}this.wasDashing=e.dashing,e.dashing&&Math.random()<.6&&this.world.puffs.spawn(e.x-e.vx*.03,e.r*.7,e.z-e.vz*.03,e.r*.55,0,.4,0,1,.35),this.world.update(t,{x:e.x,z:e.z,r:e.r,vx:e.vx,vz:e.vz,speed:e.speed}),this.combo&&this.time-this.lastSmash>Ei.comboWindow&&(this.combo=0,this.ui.combo(0))}collide(){const t=this.ball,e=this.world.query(t.x,t.z,t.r+.6);for(let n=0;n<e.length;n++){const i=e[n];i.alive&&(i.t==="b"?this.hitBuilding(i):this.hitSmall(i,i.x,i.z,i.r,"static"))}for(const n of this.world.cars.list){if(!n.alive)continue;let i=n.x,s=n.z;n.axis==="x"?i=ne(t.x,n.x-n.hl,n.x+n.hl):s=ne(t.z,n.z-n.hl,n.z+n.hl);const a=t.x-i,o=t.z-s,l=t.r+n.hw;a*a+o*o<l*l&&this.hitSmall(n,i,s,n.hw,"car")}}damage(t){const e=this.ball;let n=t<3?.3:ne(t/11,.55,1.5);return e.dashing&&(n=Math.max(n,1)*this.stats.dashMult),this.chaos.rampaging&&(n=Math.max(n,1)*cn.power),e.power*n*this.skills.powerMult*this.stats.powerMult}applyBuildingDamage(t,e,n,i,s,a){t.alive&&(e>=t.hpLeft?this.smashBuilding(t,n,i,e,s,a,!1):(this.world.buildings.hit(t,e),this.world.chips(n,Math.min(t.h*.5,3),i,Math.sign(s)||0,Math.sign(a)||0,t.color,2)))}destroyStatic(t,e,n){t.alive&&(this.world.statics.destroy(t),this.world.shatterStatic(t,e,n),t.type==="prop_hydrant"?this.sound.splash():t.type==="prop_lamp"?this.sound.clank():this.sound.crunch(),this.world.destroyed+=t.value,this.reward(t.value,t.x,1.5,t.z,.1),t.boom&&this.chaos.queueBoom(t.x,t.z,t.boom.r,t.boom.power,.08+Math.random()*.12))}destroyCar(t,e,n,i){if(!t.alive)return;this.world.cars.destroy(t),this.world.launchCar(t,e,n,i);const s=t.type==="car_bus"||t.type==="car_tanker";this.sound.boom(s?.45:.25),this.rig.shake(s?.22:.12),this.reward(t.value,t.x,1.5,t.z,s?.5:.1),t.boom&&this.chaos.queueBoom(t.x,t.z,t.boom.r,t.boom.power,.15)}addTime(t,e=!1){if(this.state!=="play"||this.bossDown)return;const n=e?t:t*Math.max(0,1-this.bonusTime/35);n<.05||(e||(this.bonusTime+=n),this.timeLeft+=n,this.ui.timeBonus(n))}hitBuilding(t){const e=this.ball,n=e.r,i=t.w/2,s=t.d/2,a=ne(e.x,t.x-i,t.x+i),o=ne(e.z,t.z-s,t.z+s),l=e.x-a,c=e.z-o,h=l*l+c*c;if(h>=n*n)return;let u,f,d;if(h>1e-8){const x=Math.sqrt(h);u=l/x,f=c/x,d=n-x}else{const x=i-Math.abs(e.x-t.x),m=s-Math.abs(e.z-t.z);x<m?(u=Math.sign(e.x-t.x)||1,f=0,d=x+n):(u=0,f=Math.sign(e.z-t.z)||1,d=m+n)}const g=-(e.vx*u+e.vz*f);if(t.cool<=this.time){t.cool=this.time+.3;const x=this.damage(g);if(x>=t.hpLeft){this.smashBuilding(t,a,o,x);return}this.world.buildings.hit(t,x),e.monster&&e.monster.bite();const m=Math.max(1,Math.round(x*Ei.cashRate*.35*this.stats.cashMult));this.cash+=m;const p=Math.min(n,t.h*.5);this.world.spark(a,p,o,6,.8),this.world.chips(a,p,o,u,f,t.color,e.dashing?5:2),this.sound.clank(),this.rig.shake(.12+(e.dashing?.2:0));const y=Math.max(1,Math.ceil(t.hpLeft/t.hp*100));if(this.popText(a,t.h*.6,o,`${y}%`,!1),t.kind!=="boss"&&this.tooBigCd<=0){this.tooBigCd=2.5;const w=e.power*Math.max(1,ne(g/11,.55,1.5))*this.stats.dashMult,M=!e.dashing&&w>=t.hpLeft?"DASH IT!":"TOO BIG! GROW FIRST";this.popText(e.x,e.r*2.6,e.z,M,!0)}t.kind==="boss"&&!this.bossHinted&&(this.bossHinted=!0,this.ui.banner("RAM THE TOWER!","DASH into it again and again",!0))}e.x+=u*d,e.z+=f*d,g>0&&(e.vx+=u*g*1.5,e.vz+=f*g*1.5),e.dashT=0}smashBuilding(t,e,n,i,s=null,a=null,o=!0){const l=this.ball;o&&l.monster&&l.monster.bite();const c=t.kind==="boss";if(c||t.h>=11&&!t.roof){let f=s??l.vx,d=a??l.vz;Math.hypot(f,d)<.5&&(f=t.x-l.x,d=t.z-l.z),Math.abs(f)>Math.abs(d)?(f=Math.sign(f)||1,d=0):(d=Math.sign(d)||1,f=0),this.world.buildings.startFall(t,f,d);const g=c?this.world.cityDef.boss.h:t.h;if((c||t.h>=26)&&this.cineCd<=0&&this.state==="play"){const x=(.75+t.h*.012)/.5+.9;this.cineT=x,this.cineCd=6;const m=f?t.d/2:t.w/2;this.rig.cinematic(t.x+f*(t.w/2),t.z+d*(t.d/2),f,d,g,x,m,(p,y)=>this.sightBlocked(p,y,t))}else this.rig.zoomOut(Math.min(.8,.15+t.h/70));this.world.spark(e,Math.min(t.h*.3,4),n,12,1.2),this.world.chips(e,Math.min(t.h*.3,4),n,f,d,t.color,6),this.sound.timber()}else this.world.buildings.destroy(t),this.world.shatterBuilding(t,e,n,l.vx,l.vz,!1);if(o){const f=1-.4*ne(t.hpLeft/i,0,1);l.vx*=f,l.vz*=f}this.world.destroyed+=c?1500:t.hp,c||this.addTime(Math.min(1,.1+t.hp/250));const u=ne(Math.log10(t.hp)/3.4,0,1);this.reward(c?1500*this.world.cityDef.mul:t.hp,t.x,Math.min(t.h,8),t.z,u),this.rig.shake(.12+u*.5),u>.45&&(this.hitstop=Math.max(this.hitstop,.03+(u-.45)*.14)),u>.6&&this.rig.kick(.35),this.sound.boom(u),c&&this.bossKilled()}hitSmall(t,e,n,i,s){const a=this.ball,o=a.x-e,l=a.z-n,c=Math.hypot(o,l)||1,h=o/c,u=l/c,f=a.r+i-c;if(f<=0)return;const d=-(a.vx*h+a.vz*u);if(this.damage(s==="car"?Math.max(d,6):d)>=t.hp){if(s==="static")this.destroyStatic(t,a.vx,a.vz);else{const x=a.speed>2;this.destroyCar(t,x?a.vx:-h*8,x?a.vz:-u*8,a.speed)}return}t.cool<=this.time&&(t.cool=this.time+.3,this.sound.clank()),a.x+=h*f,a.z+=u*f,d>0&&(a.vx+=h*d*1.4,a.vz+=u*d*1.4)}reward(t,e,n,i,s){this.combo=this.time-this.lastSmash<=Ei.comboWindow?this.combo+1:1,this.lastSmash=this.time,this.combo>this.bestCombo&&(this.bestCombo=this.combo),this.smashed++;const a=(1+Math.min(this.combo,40)*.05)*this.stats.cashMult,o=Math.max(1,Math.round(t*Ei.cashRate*a));this.cash+=o;const l=this.ball.addXp(t*this.skills.xpMult*this.stats.xpMult);l&&this.onLevelUp(l),this.ui.combo(this.combo),this.ui.bumpCash(),this.sound.coin(this.combo),this.popText(e,n,i,`+$${ri(o)}`,s>.6),this.chaos.onReward(t)}onLevelUp(t=1){const e=this.ball;if(this.state==="play"&&!this.bossDown){let n=!1;for(let i=0;i<t;i++)lM.has(++this.roundUps)&&(n=!0);n&&!this.skills.queue&&(this.skills.queue=1,this.pickDelay=.35)}this.ui.levelUp(),this.sound.levelUp(),e.monster&&(e.monster.roar(.9),this.sound.roar(.6+Math.min(e.r,10)*.06)),this.world.rings.spawn(e.x,e.z,e.r,e.r*5,6217983,.6),this.rig.shake(.12),e.level%5===0?this.ui.banner(`LEVEL ${e.level}!`,"Bigger monster &middot; harder hits",!0):this.popText(e.x,e.r*(e.monster?4.6:2.5),e.z,"LEVEL UP!",!0)}bossKilled(){this.bossDown=!0,this.ball.monster&&(this.ball.monster.roar(1.8),this.sound.roar(1.6)),this.bossEndT=3.8,this.slowmo=1.8,this.hitstop=.12,this.rig.shake(1),this.rig.kick(1),this.sound.collapse();const t=Math.round(this.world.cityDef.boss.bonus*this.stats.cashMult);this.cash+=t,this.save.bossKills++,this.newCity=vs.find(e=>e.unlock&&e.unlock.bossKills===this.save.bossKills)||null,this.ui.banner("CITY CRUSHED!",`+$${ri(t)} TOWER BONUS`,!0)}openPick(){this.picking=!0,this.pickOpenT=performance.now(),this.offers=this.skills.offer(),this.input.reset(),this.ui.el.banner.className="banner txt",this.ui.showPick(this.ball.level,this.offers,t=>this.choosePick(t)),this.sound.pickOpen()}choosePick(t){if(!this.picking||performance.now()-this.pickOpenT<350)return;const e=this.offers[t];if(!e)return;this.picking=!1,this.skills.queue=Math.max(0,this.skills.queue-1),this.skills.take(e.id),this.refreshStats(),this.ui.hidePick(t),this.input.reset(),this.sound.pick(),this.pickDelay=.3,this.pickCool=cM;const n=this.skills.level(e.id);this.ui.banner(`${e.icon} ${e.name}`,e.kind==="extra"?e.desc:n>1?`LEVEL ${n}`:"NEW POWER!",!0)}applyCity(t){let e=xh(t);if(tl(this.save,e)||(e=vs[0]),this.world.cityDef!==e){this.world.setCity(e);const n=this.world.setSky(e.skies[0]);this.post&&this.post.apply(n)}}onCity(t){const e=xh(t);tl(this.save,e)&&(this.save.city=t,ts.write(),this.applyCity(t),this.ui.cities(this.save,n=>this.onCity(n)))}applyMonster(t){const e=gh(t);this.monsterDef=e,this.ball.setMonster(e.id,e.stats.size)}combinedStats(){const t=this.monsterDef.stats,e=this.skills.apply(this.baseStats);return e.speedMult*=t.speed,e.maxHp*=t.armor,e.dashCooldown*=t.dashCd||1,e.powerMult=t.power,e.xpMult=t.xp,e}onMonster(t){const e=gh(t),n=Gu(this.save,e);if(!n.owned){if(n.cost&&n.canBuy)this.save.cash-=n.cost;else if(!n.free)return;this.save.owned=[...new Set([...this.save.owned||["rex"],t])],this.sound.buy(),this.ui.banner(e.name+" UNLOCKED!",e.tag,!0)}this.save.monster=t,ts.write(),this.applyMonster(t),this.ui.monsters(this.save,i=>this.onMonster(i)),this.ui.shop(this.save,(i,s)=>this.buy(i,s))}magmaStep(t){const e=this.ball,n=e.power*this.skills.powerMult*this.stats.powerMult,i=e.rVis*zn;for(let s=0;s<4;s++)this.world.fire.spawn(t.x+j(-.4,.4)*i,.3,t.z+j(-.4,.4)*i,i*j(.18,.3),j(-1,1),j(1.5,3),j(-1,1),1,j(.35,.6),[1.6,.6,.12]);this.state==="play"&&this.skills.hitArea(t.x,t.z,e.r*1.15+.5,n*.3,{edge:.5,carSpeed:8,enemyMul:.5})}voltBurst(){const t=this.ball,e=this.world,n=t.power*this.skills.powerMult*this.stats.powerMult,i=t.r*2.6+1.5;e.rings.spawn(t.x,t.z,t.r,i*1.1,8386303,.4),e.rings.spawn(t.x,t.z,t.r*.5,i*.7,16777215,.25),e.spark(t.x,t.r*1.2,t.z,16,1.3);for(let s=0;s<10;s++){const a=Math.random()*Math.PI*2,o=j(.3,1)*i;e.fire.spawn(t.x+Math.cos(a)*o,j(.4,2)*t.r,t.z+Math.sin(a)*o,t.r*j(.25,.45),0,j(.5,2),0,1,j(.2,.35),[.35,1.3,1.8])}this.skills.hitArea(t.x,t.z,i,n*1.2,{edge:.4,carSpeed:14,enemyMul:1.2,knock:10,stun:1}),this.rig.shake(.3),this.sound.zap()}refreshStats(){const t=this.chaos,e=t.maxHp;this.stats=this.combinedStats(),t.maxHp=this.stats.maxHp,t.hp=Math.min(t.maxHp,t.hp+Math.max(0,t.maxHp-e)),t.fastStats={...this.stats,speedMult:this.stats.speedMult*cn.speed}}footstep(t,e){const n=this.ball;if(!n.monster||this.state==="title")return;const i=n.monster.foot(t),s=n.rVis;for(let a=0;a<2;a++)this.world.puffs.spawn(i.x+j(-.3,.3)*s,.15*s,i.z+j(-.3,.3)*s,s*j(.35,.55),j(-1,1)*s*.6,.5+s*.15,j(-1,1)*s*.6,j(.86,.95),.55);this.rig.shake(Math.min(.32,.04+s*.03)*e),this.sound.stomp(Math.min(1,.25+s*.08)*e),this.monsterDef.id==="magma"&&this.magmaStep(i)}popText(t,e,n,i,s){yi.set(t,e,n).project(this.camera),!(yi.z>1)&&this.ui.floater((yi.x*.5+.5)*this.w,(-yi.y*.5+.5)*this.h,i,s)}cityFrac(){return ne(this.world.destroyed/this.world.total,0,1)}endRound(t){this.state==="play"&&(this.state="end",this.endReason=t,this.endT=t==="boss"?.4:t==="wrecked"?1.8:1.4,this.skills.queue=0,t==="time"&&(this.ui.banner("TIME'S UP!"),this.sound.buzzer()),this.input.reset())}touchUI(){return this.input.lastKind==="touch"||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches}showResults(){this.state="results",this.ui.hint(null),this.sound.stopMusic();const t=this.cash;if(this.save.cash+=t,this.save.rounds++,this.save.best=Math.max(this.save.best,t),ts.write(),this.ui.show("hud",!1),this.ui.combo(0),this.chaos.endRampage(),this.ui.results({earned:t,city:this.cityFrac(),bestCombo:this.bestCombo,level:this.ball.level,smashed:this.smashed,boss:this.bossDown,wrecked:this.endReason==="wrecked",cops:this.chaos.cops,powers:this.skills.hud(),newCity:this.newCity},this.save.cash),this.ui.cities(this.save,e=>this.onCity(e)),this.ui.monsters(this.save,e=>this.onMonster(e)),this.ui.shop(this.save,(e,n)=>this.buy(e,n)),this.ui.show("results",!0),this.newCity=null,this.playtest&&this.playtest.on){this.playtest.round({secs:this.roundT,lvl:this.ball.level,cash:t,city:this.cityFrac(),boss:this.bossDown,upg:{...this.save.upg},mon:this.monsterDef.id,city:this.world.cityDef.id});const e=document.getElementById("statsBtn");e.textContent="📋 复制试玩数据，发到群里",e.classList.remove("hidden","done"),document.getElementById("statsText").classList.add("hidden")}}buy(t,e){const n=this.save.upg[t.id];if(n>=t.max)return;const i=Vu(t,n);this.save.cash<i||(this.save.cash-=i,this.save.upg[t.id]++,ts.write(),this.sound.unlock(),this.sound.buy(),this.ui.shop(this.save,(s,a)=>this.buy(s,a)),this.ui.flashCard(e))}}const Qu="wreckball_playtest_v1";function uM(){try{return JSON.parse(localStorage.getItem(Qu))}catch{return null}}function uo(r){try{localStorage.setItem(Qu,JSON.stringify(r))}catch{}}function fM(){const r=new Date;return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function jh(){const r=navigator.userAgent,t=/iPhone|iPad|iPod/.test(r)?"iOS":/Android/.test(r)?"Android":/CrOS/.test(r)?"ChromeOS":/Windows/.test(r)?"Windows":/Mac/.test(r)?navigator.maxTouchPoints>1?"iPadOS":"Mac":"Other",e=/MicroMessenger/.test(r)?"WeChat":/Edg\//.test(r)?"Edge":/Chrome\//.test(r)?"Chrome":/Firefox\//.test(r)?"Firefox":/Safari\//.test(r)?"Safari":"Other";return`${t}/${e} ${window.innerWidth}x${window.innerHeight}@${(window.devicePixelRatio||1).toFixed(2)}`}const Yh=r=>{const t=Math.round(r/1e3);return t>=60?`${Math.floor(t/60)}分${String(t%60).padStart(2,"0")}秒`:`${t}秒`},dM=r=>r>=1e6?(r/1e6).toFixed(1)+"M":r>=1e4?Math.round(r/1e3)+"K":String(Math.round(r));class pM{constructor(t){if(this.on=!!t,this.version=String(t||""),this.quality=()=>null,!this.on)return;const e=uM()||{first:Date.now(),sessions:0,days:[],playMs:0,pageMs:0,rounds:0,bestLv:0,boss:0,log:[]};e.sessions++;const n=fM();e.days.includes(n)||e.days.push(n),this.s=e,this.fpsAcc=0,this.fpsN=0,this.since=document.visibilityState==="visible"?performance.now():null,document.addEventListener("visibilitychange",()=>this.flushPage()),window.addEventListener("pagehide",()=>this.flushPage()),uo(e)}flushPage(){if(!this.on)return;const t=performance.now();this.since!==null&&(this.s.pageMs+=t-this.since),this.since=document.visibilityState==="visible"?t:null,uo(this.s)}frame(t,e){!this.on||!e||t<=0||t>.25||(this.fpsAcc+=t,this.fpsN++)}round(t){if(!this.on)return;const e=this.s;e.rounds++,e.playMs+=t.secs*1e3,e.bestLv=Math.max(e.bestLv,t.lvl),t.boss&&e.boss++,e.log.push({t:Math.round(t.secs),lv:t.lvl,c:Math.round(t.cash),p:Math.round(t.city*100),b:t.boss?1:0,m:t.mon,cy:t.city}),e.log.length>40&&e.log.shift(),this.fpsN>30&&(e.fps=Math.round(this.fpsN/this.fpsAcc)),e.upg=t.upg,e.device=jh();const n=this.quality();n&&(e.q=n),uo(e)}text(){this.flushPage();const t=this.s,e=t.q?`画质 ${t.q.dpr.toFixed(2)}${t.q.shadows?"":" 无阴影"}`:"画质 -",n=t.log.slice(-8).map(i=>`${i.t}s/LV${i.lv}/$${dM(i.c)}/${i.p}%${i.b?"/Boss":""}`).join(" · ");return[`【Kaiju 试玩数据 ${this.version}】`,`设备 ${t.device||jh()} · ${e} · 平均 ${t.fps||"-"}fps`,`打开 ${t.sessions} 次 · 玩了 ${t.days.length} 天 · 对局时长 ${Yh(t.playMs)} · 页面停留 ${Yh(t.pageMs)}`,`共 ${t.rounds} 局 · 最高 LV${t.bestLv} · 推倒 Boss ${t.boss} 次 · 升级 ${t.upg?Object.values(t.upg).join("/"):"-"}`,`最近: ${n||"-"}`].join(`
`)}}const tf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mM=new ua(-1,1,1,-1,0,1);class gM extends Se{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}}const xM=new gM;class Rl{constructor(t){this._mesh=new ie(xM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ef extends Es{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=tr.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Rl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Kh extends Es{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class _M extends Es{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class vM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new St);this._width=n.width,this._height=n.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ef(tf),this.copyPass.material.blending=Bn,this.clock=new Kx}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kh!==void 0&&(a instanceof Kh?n=!0:a instanceof _M&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class MM extends Es{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new st}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const yM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new st(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ms extends Es{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new st(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new en(s,a,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new en(s,a,{type:vn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new en(s,a,{type:vn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=yM;this.highPassUniforms=tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new St(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=tf;this.copyUniforms=tr.clone(h.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Pi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new st,this.oldClearAlpha=1,this.basic=new Le,this.fsQuad=new Rl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new St(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ms.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ms.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Te({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ms.BlurDirectionX=new St(1,0);Ms.BlurDirectionY=new St(0,1);const bM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class SM extends Es{constructor(){super();const t=bM;this.uniforms=tr.clone(t.uniforms),this.material=new Ax({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Rl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},zt.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===eu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const TM={uniforms:{tDiffuse:{value:null},uSat:{value:1.1},uContrast:{value:1.05},uTint:{value:new I(1,1,1)},uVignette:{value:.35}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uSat, uContrast, uVignette;
    uniform vec3 uTint;
    varying vec2 vUv;
    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb * uTint;
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, uSat);
      col = (col - 0.5) * uContrast + 0.5;
      vec2 q = vUv - 0.5;
      col *= clamp(1.0 - dot(q, q) * uVignette * 2.2, 0.0, 1.0);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`};class wM{constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n,this.enabled=!0;const i=t.getDrawingBufferSize(new St),s=new en(Math.max(1,i.x),Math.max(1,i.y),{type:vn,samples:4});this.composer=new vM(t,s),this.composer.addPass(new MM(e,n)),this.bloom=new Ms(new St(i.x,i.y),.6,.5,.8),this.composer.addPass(this.bloom),this.composer.addPass(new SM),this.grade=new ef(TM),this.composer.addPass(this.grade)}setSize(t,e,n){this.composer.setPixelRatio(n),this.composer.setSize(t,e)}apply(t){const e=t.bloom;this.bloom.strength=e.strength,this.bloom.radius=e.radius,this.bloom.threshold=e.threshold;const n=t.grade,i=this.grade.uniforms;i.uSat.value=n.sat,i.uContrast.value=n.contrast,i.uTint.value.set(n.tint[0],n.tint[1],n.tint[2]),i.uVignette.value=n.vignette}render(){this.enabled?this.composer.render():this.renderer.render(this.scene,this.camera)}}const EM=document.getElementById("game"),il=navigator.userAgent,nf=/Android|iPhone|iPad|iPod|Mobile/i.test(il)||navigator.maxTouchPoints>1&&/Macintosh/.test(il),ir=/CrOS/.test(il)||nf&&(navigator.hardwareConcurrency||4)<=4,Je=new xx({canvas:EM,antialias:!ir,powerPreference:"high-performance"});Je.setPixelRatio(Math.min(window.devicePixelRatio||1,ir?1.25:nf?1.75:2));Je.shadowMap.enabled=!0;Je.shadowMap.type=ir?rl:$h;async function AM(){const r=document.querySelector("#title .tap");r&&(r.textContent="LOADING...");let t=null;try{const h=(window.WRECKBALL_KIT_URL||"./models/city_kit.glb")+"?v=72b78b6b12";t=await _v(new URL(h,document.baseURI).href)}catch(h){console.warn("素材包加载失败，改用程序化备用模型",h)}r&&(r.textContent="TAP TO SMASH");const e=new hM(Je,ir,t),n=new wM(Je,e.scene,e.camera);n.enabled=!ir,n.apply(e.world.skyPreset),e.post=n;function i(){const h=Math.max(1,window.innerWidth),u=Math.max(1,window.innerHeight);Je.setSize(h,u,!1),n.setSize(h,u,Je.getPixelRatio()),e.resize(h,u)}window.addEventListener("resize",i),i();const s={dpr:Je.getPixelRatio(),min:.7,acc:0,n:0,t:0};function a(h){if(window.__noAdapt||document.visibilityState!=="visible"||h>.25||e.state!=="play"||(s.acc+=h,s.n++,s.t+=h,s.t<3))return;const u=s.acc/s.n;s.acc=s.n=s.t=0,!(u<1/45)&&(n.enabled?n.enabled=!1:s.dpr>s.min+.01?(s.dpr=Math.max(s.min,s.dpr*.8),Je.setPixelRatio(s.dpr),i()):Je.shadowMap.enabled&&(Je.shadowMap.enabled=!1,e.scene.traverse(f=>{f.material&&(f.material.needsUpdate=!0)})))}const o=new pM(window.WRECKBALL_PLAYTEST);o.quality=()=>({dpr:s.dpr,shadows:Je.shadowMap.enabled}),e.playtest=o;let l=performance.now();function c(h){requestAnimationFrame(c);const u=Math.max(0,(h-l)/1e3),f=Math.min(.1,u);l=h;try{a(u),o.frame(u,e.state==="play"),e.frame(f)}catch(d){console.error(d)}}requestAnimationFrame(c)}AM();
