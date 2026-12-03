(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bl="170",pd=0,Tc=1,md=2,Hl=1,Vu=2,Wn=3,Jn=0,He=1,on=2,$n=0,Oi=1,Qn=2,Ec=3,Ac=4,gd=5,Di=100,xd=101,vd=102,_d=103,yd=104,Md=200,bd=201,Sd=202,wd=203,Wa=204,Xa=205,Td=206,Ed=207,Ad=208,Rd=209,Cd=210,Pd=211,Ld=212,Id=213,Dd=214,qa=0,Ya=1,ja=2,vs=3,$a=4,Ka=5,Za=6,Ja=7,Vl=0,Nd=1,Ud=2,yi=0,Gu=1,Wu=2,Xu=3,qu=4,Od=5,Yu=6,ju=7,Rc="attached",Fd="detached",$u=300,_s=301,ys=302,Qa=303,tl=304,Uo=306,Ms=1e3,xi=1001,To=1002,Ve=1003,Ku=1004,nr=1005,tn=1006,go=1007,Yn=1008,ti=1009,Zu=1010,Ju=1011,dr=1012,Gl=1013,ki=1014,yn=1015,An=1016,Wl=1017,Xl=1018,bs=1020,Qu=35902,tf=1021,ef=1022,an=1023,nf=1024,sf=1025,fs=1026,Ss=1027,ql=1028,Yl=1029,rf=1030,jl=1031,$l=1033,xo=33776,vo=33777,_o=33778,yo=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,vl=37818,_l=37819,yl=37820,Ml=37821,Mo=36492,bl=36494,Sl=36495,of=36283,wl=36284,Tl=36285,El=36286,pr=2300,mr=2301,Yo=2302,Cc=2400,Pc=2401,Lc=2402,kd=2500,zd=0,af=1,Al=2,Bd=3200,Hd=3201,Kl=0,Vd=1,gi="",Se="srgb",Ge="srgb-linear",Oo="linear",oe="srgb",Hi=7680,Ic=519,Gd=512,Wd=513,Xd=514,lf=515,qd=516,Yd=517,jd=518,$d=519,Rl=35044,ln=35048,Dc="300 es",jn=2e3,Eo=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nc=1234567;const or=Math.PI/180,ws=180/Math.PI;function cn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[r&255]+Ne[r>>8&255]+Ne[r>>16&255]+Ne[r>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Ce(r,t,e){return Math.max(t,Math.min(e,r))}function Zl(r,t){return(r%t+t)%t}function Kd(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Zd(r,t,e){return r!==t?(e-r)/(t-r):0}function ar(r,t,e){return(1-e)*r+e*t}function Jd(r,t,e,n){return ar(r,t,1-Math.exp(-e*n))}function Qd(r,t=1){return t-Math.abs(Zl(r,t*2)-t)}function tp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function ep(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function np(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ip(r,t){return r+Math.random()*(t-r)}function sp(r){return r*(.5-Math.random())}function rp(r){r!==void 0&&(Nc=r);let t=Nc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function op(r){return r*or}function ap(r){return r*ws}function lp(r){return(r&r-1)===0&&r!==0}function cp(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function hp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function up(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ae(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const fp={DEG2RAD:or,RAD2DEG:ws,generateUUID:cn,clamp:Ce,euclideanModulo:Zl,mapLinear:Kd,inverseLerp:Zd,lerp:ar,damp:Jd,pingpong:Qd,smoothstep:tp,smootherstep:ep,randInt:np,randFloat:ip,randFloatSpread:sp,seededRandom:rp,degToRad:op,radToDeg:ap,isPowerOfTwo:lp,ceilPowerOfTwo:cp,floorPowerOfTwo:hp,setQuaternionFromProperEuler:up,normalize:ae,denormalize:vn};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,i,s,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],b=i[1],S=i[4],v=i[7],L=i[2],T=i[5],M=i[8];return s[0]=o*x+a*b+l*L,s[3]=o*g+a*S+l*T,s[6]=o*p+a*v+l*M,s[1]=c*x+h*b+u*L,s[4]=c*g+h*S+u*T,s[7]=c*p+h*v+u*M,s[2]=f*x+d*b+m*L,s[5]=f*g+d*S+m*T,s[8]=f*p+d*v+m*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jo.makeScale(t,e)),this}rotate(t){return this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const jo=new Wt;function cf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function gr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function dp(){const r=gr("canvas");return r.style.display="block",r}const Uc={};function ir(r){r in Uc||(Uc[r]=!0,console.warn(r))}function pp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function mp(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gp(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Ge,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(r.r=Kn(r.r),r.g=Kn(r.g),r.b=Kn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gi?Oo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Kn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ds(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Oc=[.64,.33,.3,.6,.15,.06],Fc=[.2126,.7152,.0722],kc=[.3127,.329],zc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Ge]:{primaries:Oc,whitePoint:kc,transfer:Oo,toXYZ:zc,fromXYZ:Bc,luminanceCoefficients:Fc,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:Oc,whitePoint:kc,transfer:oe,toXYZ:zc,fromXYZ:Bc,luminanceCoefficients:Fc,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});let Vi;class xp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=gr("canvas")),Vi.width=t.width,Vi.height=t.height;const n=Vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Kn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vp=0;class hf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=cn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push($o(i[o].image)):s.push($o(i[o]))}else s=$o(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function $o(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?xp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _p=0;class Te extends Ds{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=xi,i=xi,s=tn,o=Yn,a=an,l=ti,c=Te.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=cn(),this.name="",this.source=new hf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=$u;Te.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,i=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(d+1)/2,L=(p+1)/2,T=(h+f)/4,M=(u+x)/4,A=(m+g)/4;return S>v&&S>L?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=T/n,s=M/n):v>L?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=A/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=M/s,i=A/s),this.set(n,i,s,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yp extends Ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Te(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new hf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends yp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class uf extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mp extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ie{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a;const p=l*f+c*d+h*m+u*x,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const L=Math.sqrt(S),T=Math.atan2(L,p*b);g=Math.sin(g*T)/L,a=Math.sin(a*T)/L}const v=a*b;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ko=new P,Hc=new Ie;class ei{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(s,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Cr.subVectors(this.max,Hs),Gi.subVectors(t.a,Hs),Wi.subVectors(t.b,Hs),Xi.subVectors(t.c,Hs),si.subVectors(Wi,Gi),ri.subVectors(Xi,Wi),bi.subVectors(Gi,Xi);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-bi.z,bi.y,si.z,0,-si.x,ri.z,0,-ri.x,bi.z,0,-bi.x,-si.y,si.x,0,-ri.y,ri.x,0,-bi.y,bi.x,0];return!Zo(e,Gi,Wi,Xi,Cr)||(e=[1,0,0,0,1,0,0,0,1],!Zo(e,Gi,Wi,Xi,Cr))?!1:(Pr.crossVectors(si,ri),e=[Pr.x,Pr.y,Pr.z],Zo(e,Gi,Wi,Xi,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,Rr=new ei,Gi=new P,Wi=new P,Xi=new P,si=new P,ri=new P,bi=new P,Hs=new P,Cr=new P,Pr=new P,Si=new P;function Zo(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Si.fromArray(r,s);const a=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const bp=new ei,Vs=new P,Jo=new P;class Cn{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Jo)),this.expandByPoint(Vs.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new P,Qo=new P,Lr=new P,oi=new P,ta=new P,Ir=new P,ea=new P;class Fo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qo.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(Qo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Lr),a=oi.dot(this.direction),l=-oi.dot(Lr),c=oi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Qo).addScaledVector(Lr,f),d}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,i,s){ta.subVectors(e,t),Ir.subVectors(n,t),ea.crossVectors(ta,Ir);let o=this.direction.dot(ea),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,t);const l=a*this.direction.dot(Ir.crossVectors(oi,Ir));if(l<0)return null;const c=a*this.direction.dot(ta.cross(oi));if(c<0||l+c>o)return null;const h=-a*oi.dot(ea);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,m,x,g){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/qi.setFromMatrixColumn(t,0).length(),s=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,wp)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ai.crossVectors(n,Je),ai.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ai.crossVectors(n,Je)),ai.normalize(),Dr.crossVectors(Je,ai),i[0]=ai.x,i[4]=Dr.x,i[8]=Je.x,i[1]=ai.y,i[5]=Dr.y,i[9]=Je.y,i[2]=ai.z,i[6]=Dr.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],S=n[7],v=n[11],L=n[15],T=i[0],M=i[4],A=i[8],y=i[12],_=i[1],R=i[5],N=i[9],D=i[13],U=i[2],H=i[6],z=i[10],X=i[14],B=i[3],Q=i[7],ot=i[11],mt=i[15];return s[0]=o*T+a*_+l*U+c*B,s[4]=o*M+a*R+l*H+c*Q,s[8]=o*A+a*N+l*z+c*ot,s[12]=o*y+a*D+l*X+c*mt,s[1]=h*T+u*_+f*U+d*B,s[5]=h*M+u*R+f*H+d*Q,s[9]=h*A+u*N+f*z+d*ot,s[13]=h*y+u*D+f*X+d*mt,s[2]=m*T+x*_+g*U+p*B,s[6]=m*M+x*R+g*H+p*Q,s[10]=m*A+x*N+g*z+p*ot,s[14]=m*y+x*D+g*X+p*mt,s[3]=b*T+S*_+v*U+L*B,s[7]=b*M+S*R+v*H+L*Q,s[11]=b*A+S*N+v*z+L*ot,s[15]=b*y+S*D+v*X+L*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,S=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,L=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,T=e*b+n*S+i*v+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/T;return t[0]=b*M,t[1]=(x*f*s-u*g*s-x*i*d+n*g*d+u*i*p-n*f*p)*M,t[2]=(a*g*s-x*l*s+x*i*c-n*g*c-a*i*p+n*l*p)*M,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*M,t[4]=S*M,t[5]=(h*g*s-m*f*s+m*i*d-e*g*d-h*i*p+e*f*p)*M,t[6]=(m*l*s-o*g*s-m*i*c+e*g*c+o*i*p-e*l*p)*M,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*M,t[8]=v*M,t[9]=(m*u*s-h*x*s-m*n*d+e*x*d+h*n*p-e*u*p)*M,t[10]=(o*x*s-m*a*s+m*n*c-e*x*c-o*n*p+e*a*p)*M,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*M,t[12]=L*M,t[13]=(h*x*i-m*u*i+m*n*f-e*x*f-h*n*g+e*u*g)*M,t[14]=(m*a*i-o*x*i-m*n*l+e*x*l+o*n*g-e*a*g)*M,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*M,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,x=o*h,g=o*u,p=a*u,b=l*c,S=l*h,v=l*u,L=n.x,T=n.y,M=n.z;return i[0]=(1-(x+p))*L,i[1]=(d+v)*L,i[2]=(m-S)*L,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(f+p))*T,i[6]=(g+b)*T,i[7]=0,i[8]=(m+S)*M,i[9]=(g-b)*M,i[10]=(1-(f+x))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=qi.set(i[0],i[1],i[2]).length();const o=qi.set(i[4],i[5],i[6]).length(),a=qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],mn.copy(this);const c=1/s,h=1/o,u=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=jn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(a===jn)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Eo)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=jn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let m,x;if(a===jn)m=(o+s)*u,x=-2*u;else if(a===Eo)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qi=new P,mn=new Et,Sp=new P(0,0,0),wp=new P(1,1,1),ai=new P,Dr=new P,Je=new P,Vc=new Et,Gc=new Ie;class Ke{constructor(t=0,e=0,n=0,i=Ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ke.DEFAULT_ORDER="XYZ";class ff{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tp=0;const Wc=new P,Yi=new Ie,Fn=new Et,Nr=new P,Gs=new P,Ep=new P,Ap=new Ie,Xc=new P(1,0,0),qc=new P(0,1,0),Yc=new P(0,0,1),jc={type:"added"},Rp={type:"removed"},ji={type:"childadded",child:null},na={type:"childremoved",child:null};class ge extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new P,e=new Ke,n=new Ie,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Et},normalMatrix:{value:new Wt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ff,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(Xc,t)}rotateY(t){return this.rotateOnAxis(qc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return Wc.copy(t).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xc,t)}translateY(t){return this.translateOnAxis(qc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Gs,Nr,this.up):Fn.lookAt(Nr,Gs,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),na.child=t,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,Ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ge.DEFAULT_UP=new P(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new P,kn=new P,ia=new P,zn=new P,$i=new P,Ki=new P,$c=new P,sa=new P,ra=new P,oa=new P,aa=new te,la=new te,ca=new te;class _n{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){gn.subVectors(i,e),kn.subVectors(n,e),ia.subVectors(t,e);const o=gn.dot(gn),a=gn.dot(kn),l=gn.dot(ia),c=kn.dot(kn),h=kn.dot(ia),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zn.x),l.addScaledVector(o,zn.y),l.addScaledVector(a,zn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return aa.setScalar(0),la.setScalar(0),ca.setScalar(0),aa.fromBufferAttribute(t,e),la.fromBufferAttribute(t,n),ca.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(aa,s.x),o.addScaledVector(la,s.y),o.addScaledVector(ca,s.z),o}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),kn.subVectors(t,e),gn.cross(kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),gn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;$i.subVectors(i,n),Ki.subVectors(s,n),sa.subVectors(t,n);const l=$i.dot(sa),c=Ki.dot(sa);if(l<=0&&c<=0)return e.copy(n);ra.subVectors(t,i);const h=$i.dot(ra),u=Ki.dot(ra);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector($i,o);oa.subVectors(t,s);const d=$i.dot(oa),m=Ki.dot(oa);if(m>=0&&d<=m)return e.copy(s);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ki,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return $c.subVectors(s,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector($c,a);const p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector($i,o).addScaledVector(Ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function ha(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Zl(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ha(o,s,t+1/3),this.g=ha(o,s,t),this.b=ha(o,s,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=Se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Zt.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Ce(Ue.r*255,0,255))*65536+Math.round(Ce(Ue.g*255,0,255))*256+Math.round(Ce(Ue.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,i=Ue.g,s=Ue.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Se){Zt.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,i=Ue.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Ur);const n=ar(li.h,Ur.h,e),i=ar(li.s,Ur.s,e),s=ar(li.l,Ur.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new ht;ht.NAMES=df;let Cp=0;class Mn extends Ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=cn(),this.name="",this.blending=Oi,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class be extends Mn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new P,Or=new it;class pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}}class pf extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class mf extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pp=0;const nn=new Et,ua=new ge,Zi=new P,Qe=new ei,Ws=new ei,Re=new P;class _e extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cf(t)?mf:pf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return ua.lookAt(t),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Qe.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(Qe.min,Ws.min),Qe.expandByPoint(Re),Re.addVectors(Qe.max,Ws.max),Qe.expandByPoint(Re)):(Qe.expandByPoint(Ws.min),Qe.expandByPoint(Ws.max))}Qe.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Re.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Re.fromBufferAttribute(a,c),l&&(Zi.fromBufferAttribute(t,c),Re.add(Zi)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new P,l[A]=new P;const c=new P,h=new P,u=new P,f=new it,d=new it,m=new it,x=new P,g=new P;function p(A,y,_){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,_),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,y),m.fromBufferAttribute(s,_),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[A].add(x),a[y].add(x),a[_].add(x),l[A].add(g),l[y].add(g),l[_].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,y=b.length;A<y;++A){const _=b[A],R=_.start,N=_.count;for(let D=R,U=R+N;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const S=new P,v=new P,L=new P,T=new P;function M(A){L.fromBufferAttribute(i,A),T.copy(L);const y=a[A];S.copy(y),S.sub(L.multiplyScalar(L.dot(y))).normalize(),v.crossVectors(T,y);const R=v.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,R)}for(let A=0,y=b.length;A<y;++A){const _=b[A],R=_.start,N=_.count;for(let D=R,U=R+N;D<U;D+=3)M(t.getX(D+0)),M(t.getX(D+1)),M(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new pe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kc=new Et,wi=new Fo,Fr=new Cn,Zc=new P,kr=new P,zr=new P,Br=new P,fa=new P,Hr=new P,Jc=new P,Vr=new P;class ie extends ge{constructor(t=new _e,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){Hr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(fa.fromBufferAttribute(u,t),o?Hr.addScaledVector(fa,h):Hr.addScaledVector(fa.sub(e),h))}e.add(Hr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(s),wi.copy(t.ray).recast(t.near),!(Fr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Fr,Zc)===null||wi.origin.distanceToSquared(Zc)>(t.far-t.near)**2))&&(Kc.copy(s).invert(),wi.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,L=S;v<L;v+=3){const T=a.getX(v),M=a.getX(v+1),A=a.getX(v+2);i=Gr(this,p,t,n,c,h,u,T,M,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const b=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);i=Gr(this,o,t,n,c,h,u,b,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,L=S;v<L;v+=3){const T=v,M=v+1,A=v+2;i=Gr(this,p,t,n,c,h,u,T,M,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const b=g,S=g+1,v=g+2;i=Gr(this,o,t,n,c,h,u,b,S,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Lp(r,t,e,n,i,s,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Jn,a),l===null)return null;Vr.copy(a),Vr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Vr);return c<e.near||c>e.far?null:{distance:c,point:Vr.clone(),object:r}}function Gr(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,kr),r.getVertexPosition(l,zr),r.getVertexPosition(c,Br);const h=Lp(r,t,e,n,kr,zr,Br,Jc);if(h){const u=new P;_n.getBarycoord(Jc,kr,zr,Br,u),i&&(h.uv=_n.getInterpolatedAttribute(i,a,l,c,u,new it)),s&&(h.uv1=_n.getInterpolatedAttribute(s,a,l,c,u,new it)),o&&(h.normal=_n.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};_n.getNormal(kr,zr,Br,f.normal),h.face=f,h.barycoord=u}return h}class We extends _e{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(x,g,p,b,S,v,L,T,M,A,y){const _=v/M,R=L/A,N=v/2,D=L/2,U=T/2,H=M+1,z=A+1;let X=0,B=0;const Q=new P;for(let ot=0;ot<z;ot++){const mt=ot*R-D;for(let Ot=0;Ot<H;Ot++){const jt=Ot*_-N;Q[x]=jt*b,Q[g]=mt*S,Q[p]=U,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Ot/M),u.push(1-ot/A),X+=1}}for(let ot=0;ot<A;ot++)for(let mt=0;mt<M;mt++){const Ot=f+mt+H*ot,jt=f+mt+H*(ot+1),Z=f+(mt+1)+H*(ot+1),at=f+(mt+1)+H*ot;l.push(Ot,jt,at),l.push(jt,Z,at),B+=6}a.addGroup(d,B,y),d+=B,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ts(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ze(r){const t={};for(let e=0;e<r.length;e++){const n=Ts(r[e]);for(const i in n)t[i]=n[i]}return t}function Ip(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function gf(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Es={clone:Ts,merge:ze};var Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pe extends Mn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xf extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new P,Qc=new it,th=new it;class Be extends xf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,th),e.subVectors(th,Qc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ji=-90,Qi=1;class Up extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Be(Ji,Qi,t,e);i.layers=this.layers,this.add(i);const s=new Be(Ji,Qi,t,e);s.layers=this.layers,this.add(s);const o=new Be(Ji,Qi,t,e);o.layers=this.layers,this.add(o);const a=new Be(Ji,Qi,t,e);a.layers=this.layers,this.add(a);const l=new Be(Ji,Qi,t,e);l.layers=this.layers,this.add(l);const c=new Be(Ji,Qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class vf extends Te{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Op extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vf(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new We(5,5,5),s=new Pe({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:$n});s.uniforms.tEquirect.value=e;const o=new ie(i,s),a=e.minFilter;return e.minFilter===Yn&&(e.minFilter=tn),new Up(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const da=new P,Fp=new P,kp=new Wt;class Li{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=da.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kp.getNormalMatrix(t),i=this.coplanarPoint(da).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Cn,Wr=new P;class Jl{constructor(t=new Li,e=new Li,n=new Li,i=new Li,s=new Li,o=new Li){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],x=i[10],g=i[11],p=i[12],b=i[13],S=i[14],v=i[15];if(n[0].setComponents(l-s,f-c,g-d,v-p).normalize(),n[1].setComponents(l+s,f+c,g+d,v+p).normalize(),n[2].setComponents(l+o,f+h,g+m,v+b).normalize(),n[3].setComponents(l-o,f-h,g-m,v-b).normalize(),n[4].setComponents(l-a,f-u,g-x,v-S).normalize(),e===jn)n[5].setComponents(l+a,f+u,g+x,v+S).normalize();else if(e===Eo)n[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Wr.x=i.normal.x>0?t.max.x:t.min.x,Wr.y=i.normal.y>0?t.max.y:t.min.y,Wr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function _f(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function zp(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class Rn extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const b=p*f-o;for(let S=0;S<c;S++){const v=S*u-s;m.push(v,-b,0),x.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const S=b+c*p,v=b+c*(p+1),L=b+1+c*(p+1),T=b+1+c*p;d.push(S,v,T),d.push(v,L,T)}this.setIndex(d),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cm=`#define PI 3.141592653589793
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Am=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fm=`PhysicalMaterial material;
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
#endif`,km=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,Y0=`#define DISTANCE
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
}`,j0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Bp,alphahash_pars_fragment:Hp,alphamap_fragment:Vp,alphamap_pars_fragment:Gp,alphatest_fragment:Wp,alphatest_pars_fragment:Xp,aomap_fragment:qp,aomap_pars_fragment:Yp,batching_pars_vertex:jp,batching_vertex:$p,begin_vertex:Kp,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:Qp,bumpmap_pars_fragment:tm,clipping_planes_fragment:em,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:im,clipping_planes_vertex:sm,color_fragment:rm,color_pars_fragment:om,color_pars_vertex:am,color_vertex:lm,common:cm,cube_uv_reflection_fragment:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:fm,displacementmap_vertex:dm,emissivemap_fragment:pm,emissivemap_pars_fragment:mm,colorspace_fragment:gm,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:_m,envmap_pars_fragment:ym,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Im,envmap_vertex:bm,fog_vertex:Sm,fog_pars_vertex:wm,fog_fragment:Tm,fog_pars_fragment:Em,gradientmap_pars_fragment:Am,lightmap_pars_fragment:Rm,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Om,lights_physical_fragment:Fm,lights_physical_pars_fragment:km,lights_fragment_begin:zm,lights_fragment_maps:Bm,lights_fragment_end:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Wm,logdepthbuf_vertex:Xm,map_fragment:qm,map_pars_fragment:Ym,map_particle_fragment:jm,map_particle_pars_fragment:$m,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Jm,morphcolor_vertex:Qm,morphnormal_vertex:t0,morphtarget_pars_vertex:e0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:o0,normal_vertex:a0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:f0,opaque_fragment:d0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:x0,dithering_pars_fragment:v0,roughnessmap_fragment:_0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:b0,shadowmap_vertex:S0,shadowmask_pars_fragment:w0,skinbase_vertex:T0,skinning_pars_vertex:E0,skinning_vertex:A0,skinnormal_vertex:R0,specularmap_fragment:C0,specularmap_pars_fragment:P0,tonemapping_fragment:L0,tonemapping_pars_fragment:I0,transmission_fragment:D0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:O0,uv_vertex:F0,worldpos_vertex:k0,background_vert:z0,background_frag:B0,backgroundCube_vert:H0,backgroundCube_frag:V0,cube_vert:G0,cube_frag:W0,depth_vert:X0,depth_frag:q0,distanceRGBA_vert:Y0,distanceRGBA_frag:j0,equirect_vert:$0,equirect_frag:K0,linedashed_vert:Z0,linedashed_frag:J0,meshbasic_vert:Q0,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:vg},ft={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Tn={basic:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ht(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:ze([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:ze([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ht(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:ze([ft.points,ft.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:ze([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:ze([ft.common,ft.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:ze([ft.sprite,ft.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:ze([ft.common,ft.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:ze([ft.lights,ft.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Tn.physical={uniforms:ze([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Xr={r:0,b:0,g:0},Ei=new Ke,_g=new Et;function yg(r,t,e,n,i,s,o){const a=new ht(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function x(b){let S=!1;const v=m(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),S=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(b,S){const v=m(S);v&&(v.isCubeTexture||v.mapping===Uo)?(h===void 0&&(h=new ie(new We(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Ts(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(S.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(Ei)),h.material.toneMapped=Zt.getTransfer(v.colorSpace)!==oe,(u!==v||f!==v.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ie(new Rn(2,2),new Pe({name:"BackgroundMaterial",uniforms:Ts(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(v.colorSpace)!==oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,S){b.getRGB(Xr,gf(r)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:g}}function Mg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(_,R,N,D,U){let H=!1;const z=u(D,N,R);s!==z&&(s=z,c(s.object)),H=d(_,D,N,U),H&&m(_,D,N,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(_,R,N,D),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function c(_){return r.bindVertexArray(_)}function h(_){return r.deleteVertexArray(_)}function u(_,R,N){const D=N.wireframe===!0;let U=n[_.id];U===void 0&&(U={},n[_.id]=U);let H=U[R.id];H===void 0&&(H={},U[R.id]=H);let z=H[D];return z===void 0&&(z=f(l()),H[D]=z),z}function f(_){const R=[],N=[],D=[];for(let U=0;U<e;U++)R[U]=0,N[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:D,object:_,attributes:{},index:null}}function d(_,R,N,D){const U=s.attributes,H=R.attributes;let z=0;const X=N.getAttributes();for(const B in X)if(X[B].location>=0){const ot=U[B];let mt=H[B];if(mt===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor)),ot===void 0||ot.attribute!==mt||mt&&ot.data!==mt.data)return!0;z++}return s.attributesNum!==z||s.index!==D}function m(_,R,N,D){const U={},H=R.attributes;let z=0;const X=N.getAttributes();for(const B in X)if(X[B].location>=0){let ot=H[B];ot===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ot=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ot=_.instanceColor));const mt={};mt.attribute=ot,ot&&ot.data&&(mt.data=ot.data),U[B]=mt,z++}s.attributes=U,s.attributesNum=z,s.index=D}function x(){const _=s.newAttributes;for(let R=0,N=_.length;R<N;R++)_[R]=0}function g(_){p(_,0)}function p(_,R){const N=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;N[_]=1,D[_]===0&&(r.enableVertexAttribArray(_),D[_]=1),U[_]!==R&&(r.vertexAttribDivisor(_,R),U[_]=R)}function b(){const _=s.newAttributes,R=s.enabledAttributes;for(let N=0,D=R.length;N<D;N++)R[N]!==_[N]&&(r.disableVertexAttribArray(N),R[N]=0)}function S(_,R,N,D,U,H,z){z===!0?r.vertexAttribIPointer(_,R,N,U,H):r.vertexAttribPointer(_,R,N,D,U,H)}function v(_,R,N,D){x();const U=D.attributes,H=N.getAttributes(),z=R.defaultAttributeValues;for(const X in H){const B=H[X];if(B.location>=0){let Q=U[X];if(Q===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){const ot=Q.normalized,mt=Q.itemSize,Ot=t.get(Q);if(Ot===void 0)continue;const jt=Ot.buffer,Z=Ot.type,at=Ot.bytesPerElement,St=Z===r.INT||Z===r.UNSIGNED_INT||Q.gpuType===Gl;if(Q.isInterleavedBufferAttribute){const st=Q.data,It=st.stride,Ft=Q.offset;if(st.isInstancedInterleavedBuffer){for(let dt=0;dt<B.locationSize;dt++)p(B.location+dt,st.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let dt=0;dt<B.locationSize;dt++)g(B.location+dt);r.bindBuffer(r.ARRAY_BUFFER,jt);for(let dt=0;dt<B.locationSize;dt++)S(B.location+dt,mt/B.locationSize,Z,ot,It*at,(Ft+mt/B.locationSize*dt)*at,St)}else{if(Q.isInstancedBufferAttribute){for(let st=0;st<B.locationSize;st++)p(B.location+st,Q.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let st=0;st<B.locationSize;st++)g(B.location+st);r.bindBuffer(r.ARRAY_BUFFER,jt);for(let st=0;st<B.locationSize;st++)S(B.location+st,mt/B.locationSize,Z,ot,mt*at,mt/B.locationSize*st*at,St)}}else if(z!==void 0){const ot=z[X];if(ot!==void 0)switch(ot.length){case 2:r.vertexAttrib2fv(B.location,ot);break;case 3:r.vertexAttrib3fv(B.location,ot);break;case 4:r.vertexAttrib4fv(B.location,ot);break;default:r.vertexAttrib1fv(B.location,ot)}}}}b()}function L(){A();for(const _ in n){const R=n[_];for(const N in R){const D=R[N];for(const U in D)h(D[U].object),delete D[U];delete R[N]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;const R=n[_.id];for(const N in R){const D=R[N];for(const U in D)h(D[U].object),delete D[U];delete R[N]}delete n[_.id]}function M(_){for(const R in n){const N=n[R];if(N[_.id]===void 0)continue;const D=N[_.id];for(const U in D)h(D[U].object),delete D[U];delete N[_.id]}}function A(){y(),o=!0,s!==i&&(s=i,c(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function bg(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==an&&n.convert(M)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const A=M===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==ti&&n.convert(M)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==yn&&!A)}function l(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:L,maxSamples:T}}function wg(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Li,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const b=s?0:n,S=b*4;let v=p.clippingState||null;l.value=v,v=h(m,f,S,d);for(let L=0;L!==S;++L)v[L]=e[L];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Tg(r){let t=new WeakMap;function e(o,a){return a===Qa?o.mapping=_s:a===tl&&(o.mapping=ys),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Qa||a===tl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Op(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ko extends xf{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ls=4,eh=[.125,.215,.35,.446,.526,.582],Ni=20,pa=new ko,nh=new ht;let ma=null,ga=0,xa=0,va=!1;const Ii=(1+Math.sqrt(5))/2,ts=1/Ii,ih=[new P(-Ii,ts,0),new P(Ii,ts,0),new P(-ts,0,Ii),new P(ts,0,Ii),new P(0,Ii,-ts),new P(0,Ii,ts),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class sh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ma,ga,xa),this._renderer.xr.enabled=va,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),xa=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:An,format:an,colorSpace:Ge,depthBuffer:!1},i=rh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(s)),this._blurMaterial=Ag(s,t,e)}return i}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,pa)}_sceneToCubeUV(t,e,n,i){const a=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(nh),h.toneMapping=yi,h.autoClear=!1;const d=new be({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new ie(new We,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(nh),x=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;qr(i,b*S,p>2?S:0,S,S),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===_s||t.mapping===ys;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oh());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;qr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,pa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ih[(i-s-1)%ih.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Ni;g>Ni&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ni}`);const p=[];let b=0;for(let M=0;M<Ni;++M){const A=M/x,y=Math.exp(-A*A/2);p.push(y),M===0?b+=y:M<g&&(b+=2*y)}for(let M=0;M<p.length;M++)p[M]=p[M]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;const v=this._sizeLods[i],L=3*v*(i>S-ls?i-S+ls:0),T=4*(this._cubeSize-v);qr(e,L,T,3*v,2*v),l.setRenderTarget(e),l.render(u,pa)}}function Eg(r){const t=[],e=[],n=[];let i=r;const s=r-ls+1+eh.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-ls?l=eh[o-r+ls-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),S=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let T=0;T<d;T++){const M=T%3*2/3-1,A=T>2?0:-1,y=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];b.set(y,x*m*T),S.set(f,g*m*T);const _=[T,T,T,T,T,T];v.set(_,p*m*T)}const L=new _e;L.setAttribute("position",new pe(b,x)),L.setAttribute("uv",new pe(S,g)),L.setAttribute("faceIndex",new pe(v,p)),t.push(L),i>ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rh(r,t,e){const n=new hn(r,t,e);return n.texture.mapping=Uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Ag(r,t,e){const n=new Float32Array(Ni),i=new P(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function oh(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ah(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function Rg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Qa||l===tl,h=l===_s||l===ys;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new sh(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new sh(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Pg(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const b=d.array;x=d.version;for(let S=0,v=b.length;S<v;S+=3){const L=b[S+0],T=b[S+1],M=b[S+2];f.push(L,T,T,M,M,L)}}else if(m!==void 0){const b=m.array;x=m.version;for(let S=0,v=b.length/3-1;S<v;S+=3){const L=S+0,T=S+1,M=S+2;f.push(L,T,T,M,M,L)}}else return;const g=new(cf(f)?mf:pf)(f,1);g.version=x;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Lg(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ig(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Dg(r,t,e){const n=new WeakMap,i=new te;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var d=_;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let L=a.attributes.position.count*v,T=1;L>t.maxTextureSize&&(T=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const M=new Float32Array(L*T*4*u),A=new uf(M,L,T,u);A.type=yn,A.needsUpdate=!0;const y=v*4;for(let R=0;R<u;R++){const N=p[R],D=b[R],U=S[R],H=L*T*4*R;for(let z=0;z<N.count;z++){const X=z*y;m===!0&&(i.fromBufferAttribute(N,z),M[H+X+0]=i.x,M[H+X+1]=i.y,M[H+X+2]=i.z,M[H+X+3]=0),x===!0&&(i.fromBufferAttribute(D,z),M[H+X+4]=i.x,M[H+X+5]=i.y,M[H+X+6]=i.z,M[H+X+7]=0),g===!0&&(i.fromBufferAttribute(U,z),M[H+X+8]=i.x,M[H+X+9]=i.y,M[H+X+10]=i.z,M[H+X+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new it(L,T)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Ng(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class yf extends Te{constructor(t,e,n,i,s,o,a,l,c,h=fs){if(h!==fs&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=ki),n===void 0&&h===Ss&&(n=bs),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Mf=new Te,lh=new yf(1,1),bf=new uf,Sf=new Mp,wf=new vf,ch=[],hh=[],uh=new Float32Array(16),fh=new Float32Array(9),dh=new Float32Array(4);function Ns(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=ch[i];if(s===void 0&&(s=new Float32Array(i),ch[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ee(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ae(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function zo(r,t){let e=hh[t];e===void 0&&(e=new Int32Array(t),hh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Ug(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Og(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;r.uniform2fv(this.addr,t),Ae(e,t)}}function Fg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;r.uniform3fv(this.addr,t),Ae(e,t)}}function kg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;r.uniform4fv(this.addr,t),Ae(e,t)}}function zg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;dh.set(n),r.uniformMatrix2fv(this.addr,!1,dh),Ae(e,n)}}function Bg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;fh.set(n),r.uniformMatrix3fv(this.addr,!1,fh),Ae(e,n)}}function Hg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;uh.set(n),r.uniformMatrix4fv(this.addr,!1,uh),Ae(e,n)}}function Vg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Gg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;r.uniform2iv(this.addr,t),Ae(e,t)}}function Wg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;r.uniform3iv(this.addr,t),Ae(e,t)}}function Xg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;r.uniform4iv(this.addr,t),Ae(e,t)}}function qg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Yg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;r.uniform2uiv(this.addr,t),Ae(e,t)}}function jg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;r.uniform3uiv(this.addr,t),Ae(e,t)}}function $g(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;r.uniform4uiv(this.addr,t),Ae(e,t)}}function Kg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(lh.compareFunction=lf,s=lh):s=Mf,e.setTexture2D(t||s,i)}function Zg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Sf,i)}function Jg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wf,i)}function Qg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||bf,i)}function tx(r){switch(r){case 5126:return Ug;case 35664:return Og;case 35665:return Fg;case 35666:return kg;case 35674:return zg;case 35675:return Bg;case 35676:return Hg;case 5124:case 35670:return Vg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function ex(r,t){r.uniform1fv(this.addr,t)}function nx(r,t){const e=Ns(t,this.size,2);r.uniform2fv(this.addr,e)}function ix(r,t){const e=Ns(t,this.size,3);r.uniform3fv(this.addr,e)}function sx(r,t){const e=Ns(t,this.size,4);r.uniform4fv(this.addr,e)}function rx(r,t){const e=Ns(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function ox(r,t){const e=Ns(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function ax(r,t){const e=Ns(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function lx(r,t){r.uniform1iv(this.addr,t)}function cx(r,t){r.uniform2iv(this.addr,t)}function hx(r,t){r.uniform3iv(this.addr,t)}function ux(r,t){r.uniform4iv(this.addr,t)}function fx(r,t){r.uniform1uiv(this.addr,t)}function dx(r,t){r.uniform2uiv(this.addr,t)}function px(r,t){r.uniform3uiv(this.addr,t)}function mx(r,t){r.uniform4uiv(this.addr,t)}function gx(r,t,e){const n=this.cache,i=t.length,s=zo(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Mf,s[o])}function xx(r,t,e){const n=this.cache,i=t.length,s=zo(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Sf,s[o])}function vx(r,t,e){const n=this.cache,i=t.length,s=zo(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||wf,s[o])}function _x(r,t,e){const n=this.cache,i=t.length,s=zo(e,i);Ee(n,s)||(r.uniform1iv(this.addr,s),Ae(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||bf,s[o])}function yx(r){switch(r){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ox;case 35676:return ax;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return _x}}class Mx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tx(e.type)}}class bx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yx(e.type)}}class Sx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const _a=/(\w+)(\])?(\[|\.)?/g;function ph(r,t){r.seq.push(t),r.map[t.id]=t}function wx(r,t,e){const n=r.name,i=n.length;for(_a.lastIndex=0;;){const s=_a.exec(n),o=_a.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ph(e,c===void 0?new Mx(a,r,t):new bx(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Sx(a),ph(e,u)),e=u}}}class bo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);wx(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function mh(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Tx=37297;let Ex=0;function Ax(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const gh=new Wt;function Rx(r){Zt._getMatrix(gh,Zt.workingColorSpace,r);const t=`mat3( ${gh.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(r)){case Oo:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function xh(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Ax(r.getShaderSource(t),o)}else return i}function Cx(r,t){const e=Rx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Px(r,t){let e;switch(t){case Gu:e="Linear";break;case Wu:e="Reinhard";break;case Xu:e="Cineon";break;case qu:e="ACESFilmic";break;case Yu:e="AgX";break;case ju:e="Neutral";break;case Od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new P;function Lx(){Zt.getLuminanceCoefficients(Yr);const r=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function Dx(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nx(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function sr(r){return r!==""}function vh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _h(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(r){return r.replace(Ux,Fx)}const Ox=new Map;function Fx(r,t){let e=qt[t];if(e===void 0){const n=Ox.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Cl(e)}const kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(r){return r.replace(kx,zx)}function zx(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Mh(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Bx(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Vu?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hx(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case _s:case ys:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vx(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ys:t="ENVMAP_MODE_REFRACTION";break}return t}function Gx(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Vl:t="ENVMAP_BLENDING_MULTIPLY";break;case Nd:t="ENVMAP_BLENDING_MIX";break;case Ud:t="ENVMAP_BLENDING_ADD";break}return t}function Wx(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xx(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Bx(e),c=Hx(e),h=Vx(e),u=Gx(e),f=Wx(e),d=Ix(e),m=Dx(s),x=i.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sr).join(`
`),p.length>0&&(p+=`
`)):(g=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),p=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?qt.tonemapping_pars_fragment:"",e.toneMapping!==yi?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Cx("linearToOutputTexel",e.outputColorSpace),Lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=Cl(o),o=vh(o,e),o=_h(o,e),a=Cl(a),a=vh(a,e),a=_h(a,e),o=yh(o),a=yh(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=b+g+o,v=b+p+a,L=mh(i,i.VERTEX_SHADER,S),T=mh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,L),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function M(R){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(L).trim(),U=i.getShaderInfoLog(T).trim();let H=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,L,T);else{const X=xh(i,L,"vertex"),B=xh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+X+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||U==="")&&(z=!1);z&&(R.diagnostics={runnable:H,programLog:N,vertexShader:{log:D,prefix:g},fragmentShader:{log:U,prefix:p}})}i.deleteShader(L),i.deleteShader(T),A=new bo(i,x),y=Nx(i,x)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,Tx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=T,this}let qx=0;class Yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jx(t),e.set(t,n)),n}}class jx{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}}function $x(r,t,e,n,i,s,o){const a=new ff,l=new Yx,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,_,R,N,D){const U=N.fog,H=D.geometry,z=y.isMeshStandardMaterial?N.environment:null,X=(y.isMeshStandardMaterial?e:t).get(y.envMap||z),B=X&&X.mapping===Uo?X.image.height:null,Q=m[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const ot=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,mt=ot!==void 0?ot.length:0;let Ot=0;H.morphAttributes.position!==void 0&&(Ot=1),H.morphAttributes.normal!==void 0&&(Ot=2),H.morphAttributes.color!==void 0&&(Ot=3);let jt,Z,at,St;if(Q){const re=Tn[Q];jt=re.vertexShader,Z=re.fragmentShader}else jt=y.vertexShader,Z=y.fragmentShader,l.update(y),at=l.getVertexShaderID(y),St=l.getFragmentShaderID(y);const st=r.getRenderTarget(),It=r.state.buffers.depth.getReversed(),Ft=D.isInstancedMesh===!0,dt=D.isBatchedMesh===!0,zt=!!y.map,J=!!y.matcap,rt=!!X,I=!!y.aoMap,At=!!y.lightMap,nt=!!y.bumpMap,xt=!!y.normalMap,ut=!!y.displacementMap,Ut=!!y.emissiveMap,Mt=!!y.metalnessMap,C=!!y.roughnessMap,w=y.anisotropy>0,V=y.clearcoat>0,K=y.dispersion>0,tt=y.iridescence>0,$=y.sheen>0,Rt=y.transmission>0,pt=w&&!!y.anisotropyMap,bt=V&&!!y.clearcoatMap,Kt=V&&!!y.clearcoatNormalMap,lt=V&&!!y.clearcoatRoughnessMap,wt=tt&&!!y.iridescenceMap,kt=tt&&!!y.iridescenceThicknessMap,Bt=$&&!!y.sheenColorMap,Tt=$&&!!y.sheenRoughnessMap,Jt=!!y.specularMap,Xt=!!y.specularColorMap,he=!!y.specularIntensityMap,O=Rt&&!!y.transmissionMap,gt=Rt&&!!y.thicknessMap,j=!!y.gradientMap,et=!!y.alphaMap,yt=y.alphaTest>0,vt=!!y.alphaHash,Vt=!!y.extensions;let ve=yi;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ve=r.toneMapping);const De={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:jt,fragmentShader:Z,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:dt,batchingColor:dt&&D._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&D.instanceColor!==null,instancingMorph:Ft&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?r.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ge,alphaToCoverage:!!y.alphaToCoverage,map:zt,matcap:J,envMap:rt,envMapMode:rt&&X.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:At,bumpMap:nt,normalMap:xt,displacementMap:f&&ut,emissiveMap:Ut,normalMapObjectSpace:xt&&y.normalMapType===Vd,normalMapTangentSpace:xt&&y.normalMapType===Kl,metalnessMap:Mt,roughnessMap:C,anisotropy:w,anisotropyMap:pt,clearcoat:V,clearcoatMap:bt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:lt,dispersion:K,iridescence:tt,iridescenceMap:wt,iridescenceThicknessMap:kt,sheen:$,sheenColorMap:Bt,sheenRoughnessMap:Tt,specularMap:Jt,specularColorMap:Xt,specularIntensityMap:he,transmission:Rt,transmissionMap:O,thicknessMap:gt,gradientMap:j,opaque:y.transparent===!1&&y.blending===Oi&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:yt,alphaHash:vt,combine:y.combine,mapUv:zt&&x(y.map.channel),aoMapUv:I&&x(y.aoMap.channel),lightMapUv:At&&x(y.lightMap.channel),bumpMapUv:nt&&x(y.bumpMap.channel),normalMapUv:xt&&x(y.normalMap.channel),displacementMapUv:ut&&x(y.displacementMap.channel),emissiveMapUv:Ut&&x(y.emissiveMap.channel),metalnessMapUv:Mt&&x(y.metalnessMap.channel),roughnessMapUv:C&&x(y.roughnessMap.channel),anisotropyMapUv:pt&&x(y.anisotropyMap.channel),clearcoatMapUv:bt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(y.sheenRoughnessMap.channel),specularMapUv:Jt&&x(y.specularMap.channel),specularColorMapUv:Xt&&x(y.specularColorMap.channel),specularIntensityMapUv:he&&x(y.specularIntensityMap.channel),transmissionMapUv:O&&x(y.transmissionMap.channel),thicknessMapUv:gt&&x(y.thicknessMap.channel),alphaMapUv:et&&x(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(xt||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(zt||et),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:It,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ot,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:ve,decodeVideoTexture:zt&&y.map.isVideoTexture===!0&&Zt.getTransfer(y.map.colorSpace)===oe,decodeVideoTextureEmissive:Ut&&y.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(y.emissiveMap.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===on,flipSided:y.side===He,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Vt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&y.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(y){const _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)_.push(R),_.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(b(_,y),S(_,y),_.push(r.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function b(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function S(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const _=m[y.type];let R;if(_){const N=Tn[_];R=Es.clone(N.uniforms)}else R=y.uniforms;return R}function L(y,_){let R;for(let N=0,D=h.length;N<D;N++){const U=h[N];if(U.cacheKey===_){R=U,++R.usedTimes;break}}return R===void 0&&(R=new Xx(r,_,y,s),h.push(R)),R}function T(y){if(--y.usedTimes===0){const _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function M(y){l.remove(y)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:T,releaseShaderCache:M,programs:h,dispose:A}}function Kx(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Zx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function bh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Sh(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Zx),n.length>1&&n.sort(f||bh),i.length>1&&i.sort(f||bh)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Jx(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new Sh,r.set(n,[o])):i>=s.length?(o=new Sh,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Qx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ht};break;case"SpotLight":e={position:new P,direction:new P,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function tv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let ev=0;function nv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function iv(r){const t=new Qx,e=tv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,s=new Et,o=new Et;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,S=0,v=0,L=0,T=0,M=0;c.sort(nv);for(let y=0,_=c.length;y<_;y++){const R=c[y],N=R.color,D=R.intensity,U=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*D,u+=N.g*D,f+=N.b*D;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],D);M++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,b++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(N).multiplyScalar(D),z.distance=U,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[x]=z;const X=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,X.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=X.matrix,R.castShadow){const B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=H,v++}x++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(N).multiplyScalar(D),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=z,g++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const X=R.shadow,B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=z,m++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(D),z.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=z,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==v||A.numSpotMaps!==L||A.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=M,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=v,A.numSpotMaps=L,A.numLightProbes=M,n.version=ev++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const S=c[p];if(S.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(S.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function wh(r){const t=new iv(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function sv(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new wh(r),t.set(i,[a])):s>=o.length?(a=new wh(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class rv extends Mn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ov extends Mn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`;function cv(r,t,e){let n=new Jl;const i=new it,s=new it,o=new te,a=new rv({depthPacking:Hd}),l=new ov,c={},h=e.maxTextureSize,u={[Jn]:He,[He]:Jn,[on]:on},f=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:av,fragmentShader:lv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ie(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let p=this.type;this.render=function(T,M,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const y=r.getRenderTarget(),_=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),N=r.state;N.setBlending($n),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=p!==Wn&&this.type===Wn,U=p===Wn&&this.type!==Wn;for(let H=0,z=T.length;H<z;H++){const X=T[H],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const Q=B.getFrameExtents();if(i.multiply(Q),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,B.mapSize.y=s.y)),B.map===null||D===!0||U===!0){const mt=this.type!==Wn?{minFilter:Ve,magFilter:Ve}:{};B.map!==null&&B.map.dispose(),B.map=new hn(i.x,i.y,mt),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();const ot=B.getViewportCount();for(let mt=0;mt<ot;mt++){const Ot=B.getViewport(mt);o.set(s.x*Ot.x,s.y*Ot.y,s.x*Ot.z,s.y*Ot.w),N.viewport(o),B.updateMatrices(X,mt),n=B.getFrustum(),v(M,A,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Wn&&b(B,A),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(y,_,R)};function b(T,M){const A=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new hn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(M,null,A,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(M,null,A,d,x,null)}function S(T,M,A,y){let _=null;const R=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)_=R;else if(_=A.isPointLight===!0?l:a,r.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const N=_.uuid,D=M.uuid;let U=c[N];U===void 0&&(U={},c[N]=U);let H=U[D];H===void 0&&(H=_.clone(),U[D]=H,M.addEventListener("dispose",L)),_=H}if(_.visible=M.visible,_.wireframe=M.wireframe,y===Wn?_.side=M.shadowSide!==null?M.shadowSide:M.side:_.side=M.shadowSide!==null?M.shadowSide:u[M.side],_.alphaMap=M.alphaMap,_.alphaTest=M.alphaTest,_.map=M.map,_.clipShadows=M.clipShadows,_.clippingPlanes=M.clippingPlanes,_.clipIntersection=M.clipIntersection,_.displacementMap=M.displacementMap,_.displacementScale=M.displacementScale,_.displacementBias=M.displacementBias,_.wireframeLinewidth=M.wireframeLinewidth,_.linewidth=M.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const N=r.properties.get(_);N.light=A}return _}function v(T,M,A,y,_){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const D=t.update(T),U=T.material;if(Array.isArray(U)){const H=D.groups;for(let z=0,X=H.length;z<X;z++){const B=H[z],Q=U[B.materialIndex];if(Q&&Q.visible){const ot=S(T,Q,y,_);T.onBeforeShadow(r,T,M,A,D,ot,B),r.renderBufferDirect(A,null,D,ot,T,B),T.onAfterShadow(r,T,M,A,D,ot,B)}}}else if(U.visible){const H=S(T,U,y,_);T.onBeforeShadow(r,T,M,A,D,H,null),r.renderBufferDirect(A,null,D,H,T,null),T.onAfterShadow(r,T,M,A,D,H,null)}}const N=T.children;for(let D=0,U=N.length;D<U;D++)v(N[D],M,A,y,_)}function L(T){T.target.removeEventListener("dispose",L);for(const A in c){const y=c[A],_=T.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}const hv={[qa]:Ya,[ja]:Za,[$a]:Ja,[vs]:Ka,[Ya]:qa,[Za]:ja,[Ja]:$a,[Ka]:vs};function uv(r,t){function e(){let O=!1;const gt=new te;let j=null;const et=new te(0,0,0,0);return{setMask:function(yt){j!==yt&&!O&&(r.colorMask(yt,yt,yt,yt),j=yt)},setLocked:function(yt){O=yt},setClear:function(yt,vt,Vt,ve,De){De===!0&&(yt*=ve,vt*=ve,Vt*=ve),gt.set(yt,vt,Vt,ve),et.equals(gt)===!1&&(r.clearColor(yt,vt,Vt,ve),et.copy(gt))},reset:function(){O=!1,j=null,et.set(-1,0,0,0)}}}function n(){let O=!1,gt=!1,j=null,et=null,yt=null;return{setReversed:function(vt){if(gt!==vt){const Vt=t.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const ve=yt;yt=null,this.setClear(ve)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?st(r.DEPTH_TEST):It(r.DEPTH_TEST)},setMask:function(vt){j!==vt&&!O&&(r.depthMask(vt),j=vt)},setFunc:function(vt){if(gt&&(vt=hv[vt]),et!==vt){switch(vt){case qa:r.depthFunc(r.NEVER);break;case Ya:r.depthFunc(r.ALWAYS);break;case ja:r.depthFunc(r.LESS);break;case vs:r.depthFunc(r.LEQUAL);break;case $a:r.depthFunc(r.EQUAL);break;case Ka:r.depthFunc(r.GEQUAL);break;case Za:r.depthFunc(r.GREATER);break;case Ja:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=vt}},setLocked:function(vt){O=vt},setClear:function(vt){yt!==vt&&(gt&&(vt=1-vt),r.clearDepth(vt),yt=vt)},reset:function(){O=!1,j=null,et=null,yt=null,gt=!1}}}function i(){let O=!1,gt=null,j=null,et=null,yt=null,vt=null,Vt=null,ve=null,De=null;return{setTest:function(re){O||(re?st(r.STENCIL_TEST):It(r.STENCIL_TEST))},setMask:function(re){gt!==re&&!O&&(r.stencilMask(re),gt=re)},setFunc:function(re,fn,Dn){(j!==re||et!==fn||yt!==Dn)&&(r.stencilFunc(re,fn,Dn),j=re,et=fn,yt=Dn)},setOp:function(re,fn,Dn){(vt!==re||Vt!==fn||ve!==Dn)&&(r.stencilOp(re,fn,Dn),vt=re,Vt=fn,ve=Dn)},setLocked:function(re){O=re},setClear:function(re){De!==re&&(r.clearStencil(re),De=re)},reset:function(){O=!1,gt=null,j=null,et=null,yt=null,vt=null,Vt=null,ve=null,De=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,S=null,v=null,L=null,T=null,M=new ht(0,0,0),A=0,y=!1,_=null,R=null,N=null,D=null,U=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=X>=2);let Q=null,ot={};const mt=r.getParameter(r.SCISSOR_BOX),Ot=r.getParameter(r.VIEWPORT),jt=new te().fromArray(mt),Z=new te().fromArray(Ot);function at(O,gt,j,et){const yt=new Uint8Array(4),vt=r.createTexture();r.bindTexture(O,vt),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<j;Vt++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(gt,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,yt):r.texImage2D(gt+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,yt);return vt}const St={};St[r.TEXTURE_2D]=at(r.TEXTURE_2D,r.TEXTURE_2D,1),St[r.TEXTURE_CUBE_MAP]=at(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[r.TEXTURE_2D_ARRAY]=at(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),St[r.TEXTURE_3D]=at(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(r.DEPTH_TEST),o.setFunc(vs),nt(!1),xt(Tc),st(r.CULL_FACE),I($n);function st(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function It(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function Ft(O,gt){return u[O]!==gt?(r.bindFramebuffer(O,gt),u[O]=gt,O===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=gt),O===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=gt),!0):!1}function dt(O,gt){let j=d,et=!1;if(O){j=f.get(gt),j===void 0&&(j=[],f.set(gt,j));const yt=O.textures;if(j.length!==yt.length||j[0]!==r.COLOR_ATTACHMENT0){for(let vt=0,Vt=yt.length;vt<Vt;vt++)j[vt]=r.COLOR_ATTACHMENT0+vt;j.length=yt.length,et=!0}}else j[0]!==r.BACK&&(j[0]=r.BACK,et=!0);et&&r.drawBuffers(j)}function zt(O){return m!==O?(r.useProgram(O),m=O,!0):!1}const J={[Di]:r.FUNC_ADD,[xd]:r.FUNC_SUBTRACT,[vd]:r.FUNC_REVERSE_SUBTRACT};J[_d]=r.MIN,J[yd]=r.MAX;const rt={[Md]:r.ZERO,[bd]:r.ONE,[Sd]:r.SRC_COLOR,[Wa]:r.SRC_ALPHA,[Cd]:r.SRC_ALPHA_SATURATE,[Ad]:r.DST_COLOR,[Td]:r.DST_ALPHA,[wd]:r.ONE_MINUS_SRC_COLOR,[Xa]:r.ONE_MINUS_SRC_ALPHA,[Rd]:r.ONE_MINUS_DST_COLOR,[Ed]:r.ONE_MINUS_DST_ALPHA,[Pd]:r.CONSTANT_COLOR,[Ld]:r.ONE_MINUS_CONSTANT_COLOR,[Id]:r.CONSTANT_ALPHA,[Dd]:r.ONE_MINUS_CONSTANT_ALPHA};function I(O,gt,j,et,yt,vt,Vt,ve,De,re){if(O===$n){x===!0&&(It(r.BLEND),x=!1);return}if(x===!1&&(st(r.BLEND),x=!0),O!==gd){if(O!==g||re!==y){if((p!==Di||v!==Di)&&(r.blendEquation(r.FUNC_ADD),p=Di,v=Di),re)switch(O){case Oi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qn:r.blendFunc(r.ONE,r.ONE);break;case Ec:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ac:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Oi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Ec:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ac:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,S=null,L=null,T=null,M.set(0,0,0),A=0,g=O,y=re}return}yt=yt||gt,vt=vt||j,Vt=Vt||et,(gt!==p||yt!==v)&&(r.blendEquationSeparate(J[gt],J[yt]),p=gt,v=yt),(j!==b||et!==S||vt!==L||Vt!==T)&&(r.blendFuncSeparate(rt[j],rt[et],rt[vt],rt[Vt]),b=j,S=et,L=vt,T=Vt),(ve.equals(M)===!1||De!==A)&&(r.blendColor(ve.r,ve.g,ve.b,De),M.copy(ve),A=De),g=O,y=!1}function At(O,gt){O.side===on?It(r.CULL_FACE):st(r.CULL_FACE);let j=O.side===He;gt&&(j=!j),nt(j),O.blending===Oi&&O.transparent===!1?I($n):I(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const et=O.stencilWrite;a.setTest(et),et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):It(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(O){_!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),_=O)}function xt(O){O!==pd?(st(r.CULL_FACE),O!==R&&(O===Tc?r.cullFace(r.BACK):O===md?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):It(r.CULL_FACE),R=O}function ut(O){O!==N&&(z&&r.lineWidth(O),N=O)}function Ut(O,gt,j){O?(st(r.POLYGON_OFFSET_FILL),(D!==gt||U!==j)&&(r.polygonOffset(gt,j),D=gt,U=j)):It(r.POLYGON_OFFSET_FILL)}function Mt(O){O?st(r.SCISSOR_TEST):It(r.SCISSOR_TEST)}function C(O){O===void 0&&(O=r.TEXTURE0+H-1),Q!==O&&(r.activeTexture(O),Q=O)}function w(O,gt,j){j===void 0&&(Q===null?j=r.TEXTURE0+H-1:j=Q);let et=ot[j];et===void 0&&(et={type:void 0,texture:void 0},ot[j]=et),(et.type!==O||et.texture!==gt)&&(Q!==j&&(r.activeTexture(j),Q=j),r.bindTexture(O,gt||St[O]),et.type=O,et.texture=gt)}function V(){const O=ot[Q];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function K(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(O){jt.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),jt.copy(O))}function Tt(O){Z.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function Jt(O,gt){let j=c.get(gt);j===void 0&&(j=new WeakMap,c.set(gt,j));let et=j.get(O);et===void 0&&(et=r.getUniformBlockIndex(gt,O.name),j.set(O,et))}function Xt(O,gt){const et=c.get(gt).get(O);l.get(gt)!==et&&(r.uniformBlockBinding(gt,et,O.__bindingPointIndex),l.set(gt,et))}function he(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Q=null,ot={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,S=null,v=null,L=null,T=null,M=new ht(0,0,0),A=0,y=!1,_=null,R=null,N=null,D=null,U=null,jt.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:st,disable:It,bindFramebuffer:Ft,drawBuffers:dt,useProgram:zt,setBlending:I,setMaterial:At,setFlipSided:nt,setCullFace:xt,setLineWidth:ut,setPolygonOffset:Ut,setScissorTest:Mt,activeTexture:C,bindTexture:w,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:wt,texImage3D:kt,updateUBOMapping:Jt,uniformBlockBinding:Xt,texStorage2D:Kt,texStorage3D:lt,texSubImage2D:$,texSubImage3D:Rt,compressedTexSubImage2D:pt,compressedTexSubImage3D:bt,scissor:Bt,viewport:Tt,reset:he}}function Th(r,t,e,n){const i=fv(n);switch(e){case tf:return r*t;case nf:return r*t;case sf:return r*t*2;case ql:return r*t/i.components*i.byteLength;case Yl:return r*t/i.components*i.byteLength;case rf:return r*t*2/i.components*i.byteLength;case jl:return r*t*2/i.components*i.byteLength;case ef:return r*t*3/i.components*i.byteLength;case an:return r*t*4/i.components*i.byteLength;case $l:return r*t*4/i.components*i.byteLength;case xo:case vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case _o:case yo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(r,16)*Math.max(t,8)/4;case el:case il:return Math.max(r,8)*Math.max(t,8)/2;case rl:case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Mo:case bl:case Sl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case of:case wl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Tl:case El:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fv(r){switch(r){case ti:case Zu:return{byteLength:1,components:1};case dr:case Ju:case An:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case ki:case Gl:case yn:return{byteLength:4,components:1};case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function dv(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return d?new OffscreenCanvas(C,w):gr("canvas")}function x(C,w,V){let K=1;const tt=Mt(C);if((tt.width>V||tt.height>V)&&(K=V/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(K*tt.width),Rt=Math.floor(K*tt.height);u===void 0&&(u=m($,Rt));const pt=w?m($,Rt):u;return pt.width=$,pt.height=Rt,pt.getContext("2d").drawImage(C,0,0,$,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Rt+")."),pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(C,w,V,K,tt=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=w;if(w===r.RED&&(V===r.FLOAT&&($=r.R32F),V===r.HALF_FLOAT&&($=r.R16F),V===r.UNSIGNED_BYTE&&($=r.R8)),w===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.R8UI),V===r.UNSIGNED_SHORT&&($=r.R16UI),V===r.UNSIGNED_INT&&($=r.R32UI),V===r.BYTE&&($=r.R8I),V===r.SHORT&&($=r.R16I),V===r.INT&&($=r.R32I)),w===r.RG&&(V===r.FLOAT&&($=r.RG32F),V===r.HALF_FLOAT&&($=r.RG16F),V===r.UNSIGNED_BYTE&&($=r.RG8)),w===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RG8UI),V===r.UNSIGNED_SHORT&&($=r.RG16UI),V===r.UNSIGNED_INT&&($=r.RG32UI),V===r.BYTE&&($=r.RG8I),V===r.SHORT&&($=r.RG16I),V===r.INT&&($=r.RG32I)),w===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGB8UI),V===r.UNSIGNED_SHORT&&($=r.RGB16UI),V===r.UNSIGNED_INT&&($=r.RGB32UI),V===r.BYTE&&($=r.RGB8I),V===r.SHORT&&($=r.RGB16I),V===r.INT&&($=r.RGB32I)),w===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&($=r.RGBA8UI),V===r.UNSIGNED_SHORT&&($=r.RGBA16UI),V===r.UNSIGNED_INT&&($=r.RGBA32UI),V===r.BYTE&&($=r.RGBA8I),V===r.SHORT&&($=r.RGBA16I),V===r.INT&&($=r.RGBA32I)),w===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),w===r.RGBA){const Rt=tt?Oo:Zt.getTransfer(K);V===r.FLOAT&&($=r.RGBA32F),V===r.HALF_FLOAT&&($=r.RGBA16F),V===r.UNSIGNED_BYTE&&($=Rt===oe?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(C,w){let V;return C?w===null||w===ki||w===bs?V=r.DEPTH24_STENCIL8:w===yn?V=r.DEPTH32F_STENCIL8:w===dr&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===bs?V=r.DEPTH_COMPONENT24:w===yn?V=r.DEPTH_COMPONENT32F:w===dr&&(V=r.DEPTH_COMPONENT16),V}function L(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==tn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){const w=C.target;w.removeEventListener("dispose",T),A(w),w.isVideoTexture&&h.delete(w)}function M(C){const w=C.target;w.removeEventListener("dispose",M),_(w)}function A(C){const w=n.get(C);if(w.__webglInit===void 0)return;const V=C.source,K=f.get(V);if(K){const tt=K[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(C),Object.keys(K).length===0&&f.delete(V)}n.remove(C)}function y(C){const w=n.get(C);r.deleteTexture(w.__webglTexture);const V=C.source,K=f.get(V);delete K[w.__cacheKey],o.memory.textures--}function _(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let tt=0;tt<w.__webglFramebuffer[K].length;tt++)r.deleteFramebuffer(w.__webglFramebuffer[K][tt]);else r.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)r.deleteFramebuffer(w.__webglFramebuffer[K]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=C.textures;for(let K=0,tt=V.length;K<tt;K++){const $=n.get(V[K]);$.__webglTexture&&(r.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(C)}let R=0;function N(){R=0}function D(){const C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function U(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function H(C,w){const V=n.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,C,w);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+w)}function z(C,w){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Z(V,C,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+w)}function X(C,w){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Z(V,C,w);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+w)}function B(C,w){const V=n.get(C);if(C.version>0&&V.__version!==C.version){at(V,C,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+w)}const Q={[Ms]:r.REPEAT,[xi]:r.CLAMP_TO_EDGE,[To]:r.MIRRORED_REPEAT},ot={[Ve]:r.NEAREST,[Ku]:r.NEAREST_MIPMAP_NEAREST,[nr]:r.NEAREST_MIPMAP_LINEAR,[tn]:r.LINEAR,[go]:r.LINEAR_MIPMAP_NEAREST,[Yn]:r.LINEAR_MIPMAP_LINEAR},mt={[Gd]:r.NEVER,[$d]:r.ALWAYS,[Wd]:r.LESS,[lf]:r.LEQUAL,[Xd]:r.EQUAL,[jd]:r.GEQUAL,[qd]:r.GREATER,[Yd]:r.NOTEQUAL};function Ot(C,w){if(w.type===yn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===tn||w.magFilter===go||w.magFilter===nr||w.magFilter===Yn||w.minFilter===tn||w.minFilter===go||w.minFilter===nr||w.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Q[w.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Q[w.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Q[w.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,ot[w.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,ot[w.minFilter]),w.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ve||w.minFilter!==nr&&w.minFilter!==Yn||w.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function jt(C,w){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));const K=w.source;let tt=f.get(K);tt===void 0&&(tt={},f.set(K,tt));const $=U(w);if($!==C.__cacheKey){tt[$]===void 0&&(tt[$]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[$].usedTimes++;const Rt=tt[C.__cacheKey];Rt!==void 0&&(tt[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(w)),C.__cacheKey=$,C.__webglTexture=tt[$].texture}return V}function Z(C,w,V){let K=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=r.TEXTURE_3D);const tt=jt(C,w),$=w.source;e.bindTexture(K,C.__webglTexture,r.TEXTURE0+V);const Rt=n.get($);if($.version!==Rt.__version||tt===!0){e.activeTexture(r.TEXTURE0+V);const pt=Zt.getPrimaries(Zt.workingColorSpace),bt=w.colorSpace===gi?null:Zt.getPrimaries(w.colorSpace),Kt=w.colorSpace===gi||pt===bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let lt=x(w.image,!1,i.maxTextureSize);lt=Ut(w,lt);const wt=s.convert(w.format,w.colorSpace),kt=s.convert(w.type);let Bt=S(w.internalFormat,wt,kt,w.colorSpace,w.isVideoTexture);Ot(K,w);let Tt;const Jt=w.mipmaps,Xt=w.isVideoTexture!==!0,he=Rt.__version===void 0||tt===!0,O=$.dataReady,gt=L(w,lt);if(w.isDepthTexture)Bt=v(w.format===Ss,w.type),he&&(Xt?e.texStorage2D(r.TEXTURE_2D,1,Bt,lt.width,lt.height):e.texImage2D(r.TEXTURE_2D,0,Bt,lt.width,lt.height,0,wt,kt,null));else if(w.isDataTexture)if(Jt.length>0){Xt&&he&&e.texStorage2D(r.TEXTURE_2D,gt,Bt,Jt[0].width,Jt[0].height);for(let j=0,et=Jt.length;j<et;j++)Tt=Jt[j],Xt?O&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,Tt.width,Tt.height,wt,kt,Tt.data):e.texImage2D(r.TEXTURE_2D,j,Bt,Tt.width,Tt.height,0,wt,kt,Tt.data);w.generateMipmaps=!1}else Xt?(he&&e.texStorage2D(r.TEXTURE_2D,gt,Bt,lt.width,lt.height),O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,lt.width,lt.height,wt,kt,lt.data)):e.texImage2D(r.TEXTURE_2D,0,Bt,lt.width,lt.height,0,wt,kt,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xt&&he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,Bt,Jt[0].width,Jt[0].height,lt.depth);for(let j=0,et=Jt.length;j<et;j++)if(Tt=Jt[j],w.format!==an)if(wt!==null)if(Xt){if(O)if(w.layerUpdates.size>0){const yt=Th(Tt.width,Tt.height,w.format,w.type);for(const vt of w.layerUpdates){const Vt=Tt.data.subarray(vt*yt/Tt.data.BYTES_PER_ELEMENT,(vt+1)*yt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,vt,Tt.width,Tt.height,1,wt,Vt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,Tt.width,Tt.height,lt.depth,wt,Tt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,j,Bt,Tt.width,Tt.height,lt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,j,0,0,0,Tt.width,Tt.height,lt.depth,wt,kt,Tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,j,Bt,Tt.width,Tt.height,lt.depth,0,wt,kt,Tt.data)}else{Xt&&he&&e.texStorage2D(r.TEXTURE_2D,gt,Bt,Jt[0].width,Jt[0].height);for(let j=0,et=Jt.length;j<et;j++)Tt=Jt[j],w.format!==an?wt!==null?Xt?O&&e.compressedTexSubImage2D(r.TEXTURE_2D,j,0,0,Tt.width,Tt.height,wt,Tt.data):e.compressedTexImage2D(r.TEXTURE_2D,j,Bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?O&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,Tt.width,Tt.height,wt,kt,Tt.data):e.texImage2D(r.TEXTURE_2D,j,Bt,Tt.width,Tt.height,0,wt,kt,Tt.data)}else if(w.isDataArrayTexture)if(Xt){if(he&&e.texStorage3D(r.TEXTURE_2D_ARRAY,gt,Bt,lt.width,lt.height,lt.depth),O)if(w.layerUpdates.size>0){const j=Th(lt.width,lt.height,w.format,w.type);for(const et of w.layerUpdates){const yt=lt.data.subarray(et*j/lt.data.BYTES_PER_ELEMENT,(et+1)*j/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,wt,kt,yt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,wt,kt,lt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Bt,lt.width,lt.height,lt.depth,0,wt,kt,lt.data);else if(w.isData3DTexture)Xt?(he&&e.texStorage3D(r.TEXTURE_3D,gt,Bt,lt.width,lt.height,lt.depth),O&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,wt,kt,lt.data)):e.texImage3D(r.TEXTURE_3D,0,Bt,lt.width,lt.height,lt.depth,0,wt,kt,lt.data);else if(w.isFramebufferTexture){if(he)if(Xt)e.texStorage2D(r.TEXTURE_2D,gt,Bt,lt.width,lt.height);else{let j=lt.width,et=lt.height;for(let yt=0;yt<gt;yt++)e.texImage2D(r.TEXTURE_2D,yt,Bt,j,et,0,wt,kt,null),j>>=1,et>>=1}}else if(Jt.length>0){if(Xt&&he){const j=Mt(Jt[0]);e.texStorage2D(r.TEXTURE_2D,gt,Bt,j.width,j.height)}for(let j=0,et=Jt.length;j<et;j++)Tt=Jt[j],Xt?O&&e.texSubImage2D(r.TEXTURE_2D,j,0,0,wt,kt,Tt):e.texImage2D(r.TEXTURE_2D,j,Bt,wt,kt,Tt);w.generateMipmaps=!1}else if(Xt){if(he){const j=Mt(lt);e.texStorage2D(r.TEXTURE_2D,gt,Bt,j.width,j.height)}O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,wt,kt,lt)}else e.texImage2D(r.TEXTURE_2D,0,Bt,wt,kt,lt);g(w)&&p(K),Rt.__version=$.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function at(C,w,V){if(w.image.length!==6)return;const K=jt(C,w),tt=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+V);const $=n.get(tt);if(tt.version!==$.__version||K===!0){e.activeTexture(r.TEXTURE0+V);const Rt=Zt.getPrimaries(Zt.workingColorSpace),pt=w.colorSpace===gi?null:Zt.getPrimaries(w.colorSpace),bt=w.colorSpace===gi||Rt===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Kt=w.isCompressedTexture||w.image[0].isCompressedTexture,lt=w.image[0]&&w.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!Kt&&!lt?wt[et]=x(w.image[et],!0,i.maxCubemapSize):wt[et]=lt?w.image[et].image:w.image[et],wt[et]=Ut(w,wt[et]);const kt=wt[0],Bt=s.convert(w.format,w.colorSpace),Tt=s.convert(w.type),Jt=S(w.internalFormat,Bt,Tt,w.colorSpace),Xt=w.isVideoTexture!==!0,he=$.__version===void 0||K===!0,O=tt.dataReady;let gt=L(w,kt);Ot(r.TEXTURE_CUBE_MAP,w);let j;if(Kt){Xt&&he&&e.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Jt,kt.width,kt.height);for(let et=0;et<6;et++){j=wt[et].mipmaps;for(let yt=0;yt<j.length;yt++){const vt=j[yt];w.format!==an?Bt!==null?Xt?O&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,vt.width,vt.height,Bt,vt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,Jt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,vt.width,vt.height,Bt,Tt,vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,Jt,vt.width,vt.height,0,Bt,Tt,vt.data)}}}else{if(j=w.mipmaps,Xt&&he){j.length>0&&gt++;const et=Mt(wt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,gt,Jt,et.width,et.height)}for(let et=0;et<6;et++)if(lt){Xt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,Bt,Tt,wt[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,wt[et].width,wt[et].height,0,Bt,Tt,wt[et].data);for(let yt=0;yt<j.length;yt++){const Vt=j[yt].image[et].image;Xt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,Vt.width,Vt.height,Bt,Tt,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,Jt,Vt.width,Vt.height,0,Bt,Tt,Vt.data)}}else{Xt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,Tt,wt[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,Bt,Tt,wt[et]);for(let yt=0;yt<j.length;yt++){const vt=j[yt];Xt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,Bt,Tt,vt.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,Jt,Bt,Tt,vt.image[et])}}}g(w)&&p(r.TEXTURE_CUBE_MAP),$.__version=tt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function St(C,w,V,K,tt,$){const Rt=s.convert(V.format,V.colorSpace),pt=s.convert(V.type),bt=S(V.internalFormat,Rt,pt,V.colorSpace),Kt=n.get(w),lt=n.get(V);if(lt.__renderTarget=w,!Kt.__hasExternalTextures){const wt=Math.max(1,w.width>>$),kt=Math.max(1,w.height>>$);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,bt,wt,kt,w.depth,0,Rt,pt,null):e.texImage2D(tt,$,bt,wt,kt,0,Rt,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),xt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,tt,lt.__webglTexture,0,nt(w)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,tt,lt.__webglTexture,$),e.bindFramebuffer(r.FRAMEBUFFER,null)}function st(C,w,V){if(r.bindRenderbuffer(r.RENDERBUFFER,C),w.depthBuffer){const K=w.depthTexture,tt=K&&K.isDepthTexture?K.type:null,$=v(w.stencilBuffer,tt),Rt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=nt(w);xt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,$,w.width,w.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,$,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,$,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Rt,r.RENDERBUFFER,C)}else{const K=w.textures;for(let tt=0;tt<K.length;tt++){const $=K[tt],Rt=s.convert($.format,$.colorSpace),pt=s.convert($.type),bt=S($.internalFormat,Rt,pt,$.colorSpace),Kt=nt(w);V&&xt(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Kt,bt,w.width,w.height):xt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Kt,bt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,bt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function It(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);const tt=K.__webglTexture,$=nt(w);if(w.depthTexture.format===fs)xt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(w.depthTexture.format===Ss)xt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ft(C){const w=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=K}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");It(w.__webglFramebuffer,C)}else if(V){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=r.createRenderbuffer(),st(w.__webglDepthbuffer[K],C,!1);else{const tt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,$)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),st(w.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(C,w,V){const K=n.get(C);w!==void 0&&St(K.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Ft(C)}function zt(C){const w=C.texture,V=n.get(C),K=n.get(w);C.addEventListener("dispose",M);const tt=C.textures,$=C.isWebGLCubeRenderTarget===!0,Rt=tt.length>1;if(Rt||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=w.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let bt=0;bt<w.mipmaps.length;bt++)V.__webglFramebuffer[pt][bt]=r.createFramebuffer()}else V.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)V.__webglFramebuffer[pt]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Rt)for(let pt=0,bt=tt.length;pt<bt;pt++){const Kt=n.get(tt[pt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&xt(C)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<tt.length;pt++){const bt=tt[pt];V.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);const Kt=s.convert(bt.format,bt.colorSpace),lt=s.convert(bt.type),wt=S(bt.internalFormat,Kt,lt,bt.colorSpace,C.isXRRenderTarget===!0),kt=nt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,kt,wt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),st(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Ot(r.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)St(V.__webglFramebuffer[pt][bt],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt);else St(V.__webglFramebuffer[pt],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(w)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let pt=0,bt=tt.length;pt<bt;pt++){const Kt=tt[pt],lt=n.get(Kt);e.bindTexture(r.TEXTURE_2D,lt.__webglTexture),Ot(r.TEXTURE_2D,Kt),St(V.__webglFramebuffer,C,Kt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),g(Kt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,K.__webglTexture),Ot(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)St(V.__webglFramebuffer[bt],C,w,r.COLOR_ATTACHMENT0,pt,bt);else St(V.__webglFramebuffer,C,w,r.COLOR_ATTACHMENT0,pt,0);g(w)&&p(pt),e.unbindTexture()}C.depthBuffer&&Ft(C)}function J(C){const w=C.textures;for(let V=0,K=w.length;V<K;V++){const tt=w[V];if(g(tt)){const $=b(C),Rt=n.get(tt).__webglTexture;e.bindTexture($,Rt),p($),e.unbindTexture()}}}const rt=[],I=[];function At(C){if(C.samples>0){if(xt(C)===!1){const w=C.textures,V=C.width,K=C.height;let tt=r.COLOR_BUFFER_BIT;const $=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=n.get(C),pt=w.length>1;if(pt)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const Kt=n.get(w[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Kt,0)}r.blitFramebuffer(0,0,V,K,0,0,V,K,tt,r.NEAREST),l===!0&&(rt.length=0,I.length=0,rt.push(r.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(rt.push($),I.push($),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);const Kt=n.get(w[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Rt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,Kt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function nt(C){return Math.min(i.maxSamples,C.samples)}function xt(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(C){const w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Ut(C,w){const V=C.colorSpace,K=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ge&&V!==gi&&(Zt.getTransfer(V)===oe?(K!==an||tt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=dt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=St,this.useMultisampledRTT=xt}function pv(r,t){function e(n,i=gi){let s;const o=Zt.getTransfer(i);if(n===ti)return r.UNSIGNED_BYTE;if(n===Wl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Zu)return r.BYTE;if(n===Ju)return r.SHORT;if(n===dr)return r.UNSIGNED_SHORT;if(n===Gl)return r.INT;if(n===ki)return r.UNSIGNED_INT;if(n===yn)return r.FLOAT;if(n===An)return r.HALF_FLOAT;if(n===tf)return r.ALPHA;if(n===ef)return r.RGB;if(n===an)return r.RGBA;if(n===nf)return r.LUMINANCE;if(n===sf)return r.LUMINANCE_ALPHA;if(n===fs)return r.DEPTH_COMPONENT;if(n===Ss)return r.DEPTH_STENCIL;if(n===ql)return r.RED;if(n===Yl)return r.RED_INTEGER;if(n===rf)return r.RG;if(n===jl)return r.RG_INTEGER;if(n===$l)return r.RGBA_INTEGER;if(n===xo||n===vo||n===_o||n===yo)if(o===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===rl||n===ol)return o===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===al)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ll)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===bl||n===Sl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Mo)return o===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===of||n===wl||n===Tl||n===El)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Mo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class mv extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Oe extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gv={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`;class _v{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Te,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Pe({vertexShader:xv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yv extends Ds{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const x=new _v,g=e.getContextAttributes();let p=null,b=null;const S=[],v=[],L=new it;let T=null;const M=new Be;M.viewport=new te;const A=new Be;A.viewport=new te;const y=[M,A],_=new mv;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=S[Z];return at===void 0&&(at=new ya,S[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=S[Z];return at===void 0&&(at=new ya,S[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=S[Z];return at===void 0&&(at=new ya,S[Z]=at),at.getHandSpace()};function D(Z){const at=v.indexOf(Z.inputSource);if(at===-1)return;const St=S[at];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||o),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let Z=0;Z<S.length;Z++){const at=v[Z];at!==null&&(v[Z]=null,S[Z].disconnect(at))}R=null,N=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,b=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new hn(d.framebufferWidth,d.framebufferHeight,{format:an,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,St=null,st=null;g.depth&&(st=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?Ss:fs,St=g.stencil?bs:ki);const It={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(It),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new hn(f.textureWidth,f.textureHeight,{format:an,type:ti,depthTexture:new yf(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(Z){for(let at=0;at<Z.removed.length;at++){const St=Z.removed[at],st=v.indexOf(St);st>=0&&(v[st]=null,S[st].disconnect(St))}for(let at=0;at<Z.added.length;at++){const St=Z.added[at];let st=v.indexOf(St);if(st===-1){for(let Ft=0;Ft<S.length;Ft++)if(Ft>=v.length){v.push(St),st=Ft;break}else if(v[Ft]===null){v[Ft]=St,st=Ft;break}if(st===-1)break}const It=S[st];It&&It.connect(St)}}const z=new P,X=new P;function B(Z,at,St){z.setFromMatrixPosition(at.matrixWorld),X.setFromMatrixPosition(St.matrixWorld);const st=z.distanceTo(X),It=at.projectionMatrix.elements,Ft=St.projectionMatrix.elements,dt=It[14]/(It[10]-1),zt=It[14]/(It[10]+1),J=(It[9]+1)/It[5],rt=(It[9]-1)/It[5],I=(It[8]-1)/It[0],At=(Ft[8]+1)/Ft[0],nt=dt*I,xt=dt*At,ut=st/(-I+At),Ut=ut*-I;if(at.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ut),Z.translateZ(ut),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),It[10]===-1)Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Mt=dt+ut,C=zt+ut,w=nt-Ut,V=xt+(st-Ut),K=J*zt/C*Mt,tt=rt*zt/C*Mt;Z.projectionMatrix.makePerspective(w,V,K,tt,Mt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Q(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let at=Z.near,St=Z.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(St=x.depthFar)),_.near=A.near=M.near=at,_.far=A.far=M.far=St,(R!==_.near||N!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,N=_.far),M.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,_.layers.mask=M.layers.mask|A.layers.mask;const st=Z.parent,It=_.cameras;Q(_,st);for(let Ft=0;Ft<It.length;Ft++)Q(It[Ft],st);It.length===2?B(_,M,A):_.projectionMatrix.copy(M.projectionMatrix),ot(Z,_,st)};function ot(Z,at,St){St===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ws*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let mt=null;function Ot(Z,at){if(h=at.getViewerPose(c||o),m=at,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let st=!1;St.length!==_.cameras.length&&(_.cameras.length=0,st=!0);for(let Ft=0;Ft<St.length;Ft++){const dt=St[Ft];let zt=null;if(d!==null)zt=d.getViewport(dt);else{const rt=u.getViewSubImage(f,dt);zt=rt.viewport,Ft===0&&(t.setRenderTargetTextures(b,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(b))}let J=y[Ft];J===void 0&&(J=new Be,J.layers.enable(Ft),J.viewport=new te,y[Ft]=J),J.matrix.fromArray(dt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(dt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(zt.x,zt.y,zt.width,zt.height),Ft===0&&(_.matrix.copy(J.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),st===!0&&_.cameras.push(J)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){const Ft=u.getDepthInformation(St[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,i.renderState)}}for(let St=0;St<S.length;St++){const st=v[St],It=S[St];st!==null&&It!==void 0&&It.update(st,at,c||o)}mt&&mt(Z,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}const jt=new _f;jt.setAnimationLoop(Ot),this.setAnimationLoop=function(Z){mt=Z},this.dispose=function(){}}}const Ai=new Ke,Mv=new Et;function bv(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,gf(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,b,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),S=b.envMap,v=b.envMapRotation;S&&(g.envMap.value=S,Ai.copy(v),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),g.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(Ai)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sv(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){const v=S.program;n.uniformBlockBinding(b,v)}function c(b,S){let v=i[b.id];v===void 0&&(m(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",g));const L=S.program;n.updateUBOMapping(b,L);const T=t.render.frame;s[b.id]!==T&&(f(b),s[b.id]=T)}function h(b){const S=u();b.__bindingPointIndex=S;const v=r.createBuffer(),L=b.__size,T=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,L,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const S=i[b.id],v=b.uniforms,L=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let T=0,M=v.length;T<M;T++){const A=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,_=A.length;y<_;y++){const R=A[y];if(d(R,T,y,L)===!0){const N=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let H=0;H<D.length;H++){const z=D[H],X=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,N+U,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(b,S,v,L){const T=b.value,M=S+"_"+v;if(L[M]===void 0)return typeof T=="number"||typeof T=="boolean"?L[M]=T:L[M]=T.clone(),!0;{const A=L[M];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return L[M]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(b){const S=b.uniforms;let v=0;const L=16;for(let M=0,A=S.length;M<A;M++){const y=Array.isArray(S[M])?S[M]:[S[M]];for(let _=0,R=y.length;_<R;_++){const N=y[_],D=Array.isArray(N.value)?N.value:[N.value];for(let U=0,H=D.length;U<H;U++){const z=D[U],X=x(z),B=v%L,Q=B%X.boundary,ot=B+Q;v+=Q,ot!==0&&L-ot<X.storage&&(v+=L-ot),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=X.storage}}}const T=v%L;return T>0&&(v+=L-T),b.__size=v,b.__cache={},this}function x(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){const S=b.target;S.removeEventListener("dispose",g);const v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class wv{constructor(t={}){const{canvas:e=dp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=yi,this.toneMappingExposure=1;const v=this;let L=!1,T=0,M=0,A=null,y=-1,_=null;const R=new te,N=new te;let D=null;const U=new ht(0);let H=0,z=e.width,X=e.height,B=1,Q=null,ot=null;const mt=new te(0,0,z,X),Ot=new te(0,0,z,X);let jt=!1;const Z=new Jl;let at=!1,St=!1;const st=new Et,It=new Et,Ft=new P,dt=new te,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function rt(){return A===null?B:1}let I=n;function At(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),I===null){const F="webgl2";if(I=At(F,E),I===null)throw At(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let nt,xt,ut,Ut,Mt,C,w,V,K,tt,$,Rt,pt,bt,Kt,lt,wt,kt,Bt,Tt,Jt,Xt,he,O;function gt(){nt=new Cg(I),nt.init(),Xt=new pv(I,nt),xt=new Sg(I,nt,t,Xt),ut=new uv(I,nt),xt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Ut=new Ig(I),Mt=new Kx,C=new dv(I,nt,ut,Mt,xt,Xt,Ut),w=new Tg(v),V=new Rg(v),K=new zp(I),he=new Mg(I,K),tt=new Pg(I,K,Ut,he),$=new Ng(I,tt,K,Ut),Bt=new Dg(I,xt,C),lt=new wg(Mt),Rt=new $x(v,w,V,nt,xt,he,lt),pt=new bv(v,Mt),bt=new Jx,Kt=new sv(nt),kt=new yg(v,w,V,ut,$,d,l),wt=new cv(v,$,xt),O=new Sv(I,Ut,xt,ut),Tt=new bg(I,nt,Ut),Jt=new Lg(I,nt,Ut),Ut.programs=Rt.programs,v.capabilities=xt,v.extensions=nt,v.properties=Mt,v.renderLists=bt,v.shadowMap=wt,v.state=ut,v.info=Ut}gt();const j=new yv(v,I);this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(z,X,!1))},this.getSize=function(E){return E.set(z,X)},this.setSize=function(E,F,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,X=F,e.width=Math.floor(E*B),e.height=Math.floor(F*B),G===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(z*B,X*B).floor()},this.setDrawingBufferSize=function(E,F,G){z=E,X=F,B=G,e.width=Math.floor(E*G),e.height=Math.floor(F*G),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(mt)},this.setViewport=function(E,F,G,W){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,F,G,W),ut.viewport(R.copy(mt).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,F,G,W){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,F,G,W),ut.scissor(N.copy(Ot).multiplyScalar(B).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){ut.setScissorTest(jt=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,F=!0,G=!0){let W=0;if(E){let k=!1;if(A!==null){const ct=A.texture.format;k=ct===$l||ct===jl||ct===Yl}if(k){const ct=A.texture.type,_t=ct===ti||ct===ki||ct===dr||ct===bs||ct===Wl||ct===Xl,Ct=kt.getClearColor(),Pt=kt.getClearAlpha(),Ht=Ct.r,Gt=Ct.g,Lt=Ct.b;_t?(m[0]=Ht,m[1]=Gt,m[2]=Lt,m[3]=Pt,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Ht,x[1]=Gt,x[2]=Lt,x[3]=Pt,I.clearBufferiv(I.COLOR,0,x))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),bt.dispose(),Kt.dispose(),Mt.dispose(),w.dispose(),V.dispose(),$.dispose(),he.dispose(),O.dispose(),Rt.dispose(),j.dispose(),j.removeEventListener("sessionstart",xc),j.removeEventListener("sessionend",vc),Mi.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=Ut.autoReset,F=wt.enabled,G=wt.autoUpdate,W=wt.needsUpdate,k=wt.type;gt(),Ut.autoReset=E,wt.enabled=F,wt.autoUpdate=G,wt.needsUpdate=W,wt.type=k}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){const F=E.target;F.removeEventListener("dispose",Vt),ve(F)}function ve(E){De(E),Mt.remove(E)}function De(E){const F=Mt.get(E).programs;F!==void 0&&(F.forEach(function(G){Rt.releaseProgram(G)}),E.isShaderMaterial&&Rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,G,W,k,ct){F===null&&(F=zt);const _t=k.isMesh&&k.matrixWorld.determinant()<0,Ct=ud(E,F,G,W,k);ut.setMaterial(W,_t);let Pt=G.index,Ht=1;if(W.wireframe===!0){if(Pt=tt.getWireframeAttribute(G),Pt===void 0)return;Ht=2}const Gt=G.drawRange,Lt=G.attributes.position;let Qt=Gt.start*Ht,ue=(Gt.start+Gt.count)*Ht;ct!==null&&(Qt=Math.max(Qt,ct.start*Ht),ue=Math.min(ue,(ct.start+ct.count)*Ht)),Pt!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,Pt.count)):Lt!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,Lt.count));const fe=ue-Qt;if(fe<0||fe===1/0)return;he.setup(k,W,Ct,G,Pt);let Xe,ee=Tt;if(Pt!==null&&(Xe=K.get(Pt),ee=Jt,ee.setIndex(Xe)),k.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*rt()),ee.setMode(I.LINES)):ee.setMode(I.TRIANGLES);else if(k.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),ut.setLineWidth(Dt*rt()),k.isLineSegments?ee.setMode(I.LINES):k.isLineLoop?ee.setMode(I.LINE_LOOP):ee.setMode(I.LINE_STRIP)}else k.isPoints?ee.setMode(I.POINTS):k.isSprite&&ee.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ee.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ee.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Dt=k._multiDrawStarts,Nn=k._multiDrawCounts,ne=k._multiDrawCount,dn=Pt?K.get(Pt).bytesPerElement:1,Bi=Mt.get(W).currentProgram.getUniforms();for(let Ze=0;Ze<ne;Ze++)Bi.setValue(I,"_gl_DrawID",Ze),ee.render(Dt[Ze]/dn,Nn[Ze])}else if(k.isInstancedMesh)ee.renderInstances(Qt,fe,k.count);else if(G.isInstancedBufferGeometry){const Dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Nn=Math.min(G.instanceCount,Dt);ee.renderInstances(Qt,fe,Nn)}else ee.render(Qt,fe)};function re(E,F,G){E.transparent===!0&&E.side===on&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,Ar(E,F,G),E.side=Jn,E.needsUpdate=!0,Ar(E,F,G),E.side=on):Ar(E,F,G)}this.compile=function(E,F,G=null){G===null&&(G=E),p=Kt.get(G),p.init(F),S.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==G&&E.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const W=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ct=k.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){const Ct=ct[_t];re(Ct,G,k),W.add(Ct)}else re(ct,G,k),W.add(ct)}),S.pop(),p=null,W},this.compileAsync=function(E,F,G=null){const W=this.compile(E,F,G);return new Promise(k=>{function ct(){if(W.forEach(function(_t){Mt.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){k(E);return}setTimeout(ct,10)}nt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let fn=null;function Dn(E){fn&&fn(E)}function xc(){Mi.stop()}function vc(){Mi.start()}const Mi=new _f;Mi.setAnimationLoop(Dn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(E){fn=E,j.setAnimationLoop(E),E===null?Mi.stop():Mi.start()},j.addEventListener("sessionstart",xc),j.addEventListener("sessionend",vc),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,A),p=Kt.get(E,S.length),p.init(F),S.push(p),It.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(It),St=this.localClippingEnabled,at=lt.init(this.clippingPlanes,St),g=bt.get(E,b.length),g.init(),b.push(g),j.enabled===!0&&j.isPresenting===!0){const ct=v.xr.getDepthSensingMesh();ct!==null&&qo(ct,F,-1/0,v.sortObjects)}qo(E,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Q,ot),J=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,J&&kt.addToRenderList(g,E),this.info.render.frame++,at===!0&&lt.beginShadows();const G=p.state.shadowsArray;wt.render(G,E,F),at===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,k=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ct=F.cameras;if(k.length>0)for(let _t=0,Ct=ct.length;_t<Ct;_t++){const Pt=ct[_t];yc(W,k,E,Pt)}J&&kt.render(E);for(let _t=0,Ct=ct.length;_t<Ct;_t++){const Pt=ct[_t];_c(g,E,Pt,Pt.viewport)}}else k.length>0&&yc(W,k,E,F),J&&kt.render(E),_c(g,E,F);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(v,E,F),he.resetDefaultState(),y=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],at===!0&&lt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function qo(E,F,G,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){W&&dt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(It);const _t=$.update(E),Ct=E.material;Ct.visible&&g.push(E,_t,Ct,G,dt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const _t=$.update(E),Ct=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),dt.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),dt.copy(_t.boundingSphere.center)),dt.applyMatrix4(E.matrixWorld).applyMatrix4(It)),Array.isArray(Ct)){const Pt=_t.groups;for(let Ht=0,Gt=Pt.length;Ht<Gt;Ht++){const Lt=Pt[Ht],Qt=Ct[Lt.materialIndex];Qt&&Qt.visible&&g.push(E,_t,Qt,G,dt.z,Lt)}}else Ct.visible&&g.push(E,_t,Ct,G,dt.z,null)}}const ct=E.children;for(let _t=0,Ct=ct.length;_t<Ct;_t++)qo(ct[_t],F,G,W)}function _c(E,F,G,W){const k=E.opaque,ct=E.transmissive,_t=E.transparent;p.setupLightsView(G),at===!0&&lt.setGlobalState(v.clippingPlanes,G),W&&ut.viewport(R.copy(W)),k.length>0&&Er(k,F,G),ct.length>0&&Er(ct,F,G),_t.length>0&&Er(_t,F,G),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function yc(E,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new hn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?An:ti,minFilter:Yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const ct=p.state.transmissionRenderTarget[W.id],_t=W.viewport||R;ct.setSize(_t.z,_t.w);const Ct=v.getRenderTarget();v.setRenderTarget(ct),v.getClearColor(U),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),J&&kt.render(G);const Pt=v.toneMapping;v.toneMapping=yi;const Ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),at===!0&&lt.setGlobalState(v.clippingPlanes,W),Er(E,G,W),C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Lt=0,Qt=F.length;Lt<Qt;Lt++){const ue=F[Lt],fe=ue.object,Xe=ue.geometry,ee=ue.material,Dt=ue.group;if(ee.side===on&&fe.layers.test(W.layers)){const Nn=ee.side;ee.side=He,ee.needsUpdate=!0,Mc(fe,G,W,Xe,ee,Dt),ee.side=Nn,ee.needsUpdate=!0,Gt=!0}}Gt===!0&&(C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct))}v.setRenderTarget(Ct),v.setClearColor(U,H),Ht!==void 0&&(W.viewport=Ht),v.toneMapping=Pt}function Er(E,F,G){const W=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ct=E.length;k<ct;k++){const _t=E[k],Ct=_t.object,Pt=_t.geometry,Ht=W===null?_t.material:W,Gt=_t.group;Ct.layers.test(G.layers)&&Mc(Ct,F,G,Pt,Ht,Gt)}}function Mc(E,F,G,W,k,ct){E.onBeforeRender(v,F,G,W,k,ct),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(v,F,G,W,E,ct),k.transparent===!0&&k.side===on&&k.forceSinglePass===!1?(k.side=He,k.needsUpdate=!0,v.renderBufferDirect(G,F,W,k,E,ct),k.side=Jn,k.needsUpdate=!0,v.renderBufferDirect(G,F,W,k,E,ct),k.side=on):v.renderBufferDirect(G,F,W,k,E,ct),E.onAfterRender(v,F,G,W,k,ct)}function Ar(E,F,G){F.isScene!==!0&&(F=zt);const W=Mt.get(E),k=p.state.lights,ct=p.state.shadowsArray,_t=k.state.version,Ct=Rt.getParameters(E,k.state,ct,F,G),Pt=Rt.getProgramCacheKey(Ct);let Ht=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?V:w).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",Vt),Ht=new Map,W.programs=Ht);let Gt=Ht.get(Pt);if(Gt!==void 0){if(W.currentProgram===Gt&&W.lightsStateVersion===_t)return Sc(E,Ct),Gt}else Ct.uniforms=Rt.getUniforms(E),E.onBeforeCompile(Ct,v),Gt=Rt.acquireProgram(Ct,Pt),Ht.set(Pt,Gt),W.uniforms=Ct.uniforms;const Lt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=lt.uniform),Sc(E,Ct),W.needsLights=dd(E),W.lightsStateVersion=_t,W.needsLights&&(Lt.ambientLightColor.value=k.state.ambient,Lt.lightProbe.value=k.state.probe,Lt.directionalLights.value=k.state.directional,Lt.directionalLightShadows.value=k.state.directionalShadow,Lt.spotLights.value=k.state.spot,Lt.spotLightShadows.value=k.state.spotShadow,Lt.rectAreaLights.value=k.state.rectArea,Lt.ltc_1.value=k.state.rectAreaLTC1,Lt.ltc_2.value=k.state.rectAreaLTC2,Lt.pointLights.value=k.state.point,Lt.pointLightShadows.value=k.state.pointShadow,Lt.hemisphereLights.value=k.state.hemi,Lt.directionalShadowMap.value=k.state.directionalShadowMap,Lt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Lt.spotShadowMap.value=k.state.spotShadowMap,Lt.spotLightMatrix.value=k.state.spotLightMatrix,Lt.spotLightMap.value=k.state.spotLightMap,Lt.pointShadowMap.value=k.state.pointShadowMap,Lt.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Gt,W.uniformsList=null,Gt}function bc(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=bo.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Sc(E,F){const G=Mt.get(E);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function ud(E,F,G,W,k){F.isScene!==!0&&(F=zt),C.resetTextureUnits();const ct=F.fog,_t=W.isMeshStandardMaterial?F.environment:null,Ct=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ge,Pt=(W.isMeshStandardMaterial?V:w).get(W.envMap||_t),Ht=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Gt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!G.morphAttributes.position,Qt=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color;let fe=yi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(fe=v.toneMapping);const Xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ee=Xe!==void 0?Xe.length:0,Dt=Mt.get(W),Nn=p.state.lights;if(at===!0&&(St===!0||E!==_)){const en=E===_&&W.id===y;lt.setState(W,E,en)}let ne=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Nn.state.version||Dt.outputColorSpace!==Ct||k.isBatchedMesh&&Dt.batching===!1||!k.isBatchedMesh&&Dt.batching===!0||k.isBatchedMesh&&Dt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Dt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Dt.instancing===!1||!k.isInstancedMesh&&Dt.instancing===!0||k.isSkinnedMesh&&Dt.skinning===!1||!k.isSkinnedMesh&&Dt.skinning===!0||k.isInstancedMesh&&Dt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Dt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Dt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Dt.instancingMorph===!1&&k.morphTexture!==null||Dt.envMap!==Pt||W.fog===!0&&Dt.fog!==ct||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==Ht||Dt.vertexTangents!==Gt||Dt.morphTargets!==Lt||Dt.morphNormals!==Qt||Dt.morphColors!==ue||Dt.toneMapping!==fe||Dt.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Dt.__version=W.version);let dn=Dt.currentProgram;ne===!0&&(dn=Ar(W,F,k));let Bi=!1,Ze=!1,zs=!1;const de=dn.getUniforms(),Sn=Dt.uniforms;if(ut.useProgram(dn.program)&&(Bi=!0,Ze=!0,zs=!0),W.id!==y&&(y=W.id,Ze=!0),Bi||_!==E){ut.buffers.depth.getReversed()?(st.copy(E.projectionMatrix),mp(st),gp(st),de.setValue(I,"projectionMatrix",st)):de.setValue(I,"projectionMatrix",E.projectionMatrix),de.setValue(I,"viewMatrix",E.matrixWorldInverse);const ni=de.map.cameraPosition;ni!==void 0&&ni.setValue(I,Ft.setFromMatrixPosition(E.matrixWorld)),xt.logarithmicDepthBuffer&&de.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&de.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Ze=!0,zs=!0)}if(k.isSkinnedMesh){de.setOptional(I,k,"bindMatrix"),de.setOptional(I,k,"bindMatrixInverse");const en=k.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),de.setValue(I,"boneTexture",en.boneTexture,C))}k.isBatchedMesh&&(de.setOptional(I,k,"batchingTexture"),de.setValue(I,"batchingTexture",k._matricesTexture,C),de.setOptional(I,k,"batchingIdTexture"),de.setValue(I,"batchingIdTexture",k._indirectTexture,C),de.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&de.setValue(I,"batchingColorTexture",k._colorsTexture,C));const Bs=G.morphAttributes;if((Bs.position!==void 0||Bs.normal!==void 0||Bs.color!==void 0)&&Bt.update(k,G,dn),(Ze||Dt.receiveShadow!==k.receiveShadow)&&(Dt.receiveShadow=k.receiveShadow,de.setValue(I,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Sn.envMap.value=Pt,Sn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Sn.envMapIntensity.value=F.environmentIntensity),Ze&&(de.setValue(I,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&fd(Sn,zs),ct&&W.fog===!0&&pt.refreshFogUniforms(Sn,ct),pt.refreshMaterialUniforms(Sn,W,B,X,p.state.transmissionRenderTarget[E.id]),bo.upload(I,bc(Dt),Sn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(bo.upload(I,bc(Dt),Sn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&de.setValue(I,"center",k.center),de.setValue(I,"modelViewMatrix",k.modelViewMatrix),de.setValue(I,"normalMatrix",k.normalMatrix),de.setValue(I,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const en=W.uniformsGroups;for(let ni=0,ii=en.length;ni<ii;ni++){const wc=en[ni];O.update(wc,dn),O.bind(wc,dn)}}return dn}function fd(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function dd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,F,G){Mt.get(E.texture).__webglTexture=F,Mt.get(E.depthTexture).__webglTexture=G;const W=Mt.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const G=Mt.get(E);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,G=0){A=E,T=F,M=G;let W=!0,k=null,ct=!1,_t=!1;if(E){const Pt=Mt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(Pt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Pt.__hasExternalTextures)C.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(_t=!0);const Gt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?k=Gt[F][G]:k=Gt[F],ct=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?k=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?k=Gt[G]:k=Gt,R.copy(E.viewport),N.copy(E.scissor),D=E.scissorTest}else R.copy(mt).multiplyScalar(B).floor(),N.copy(Ot).multiplyScalar(B).floor(),D=jt;if(ut.bindFramebuffer(I.FRAMEBUFFER,k)&&W&&ut.drawBuffers(E,k),ut.viewport(R),ut.scissor(N),ut.setScissorTest(D),ct){const Pt=Mt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pt.__webglTexture,G)}else if(_t){const Pt=Mt.get(E.texture),Ht=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.__webglTexture,G||0,Ht)}y=-1},this.readRenderTargetPixels=function(E,F,G,W,k,ct,_t){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Ct=Ct[_t]),Ct){ut.bindFramebuffer(I.FRAMEBUFFER,Ct);try{const Pt=E.texture,Ht=Pt.format,Gt=Pt.type;if(!xt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&G>=0&&G<=E.height-k&&I.readPixels(F,G,W,k,Xt.convert(Ht),Xt.convert(Gt),ct)}finally{const Pt=A!==null?Mt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,F,G,W,k,ct,_t){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Ct=Ct[_t]),Ct){const Pt=E.texture,Ht=Pt.format,Gt=Pt.type;if(!xt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-W&&G>=0&&G<=E.height-k){ut.bindFramebuffer(I.FRAMEBUFFER,Ct);const Lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.bufferData(I.PIXEL_PACK_BUFFER,ct.byteLength,I.STREAM_READ),I.readPixels(F,G,W,k,Xt.convert(Ht),Xt.convert(Gt),0);const Qt=A!==null?Mt.get(A).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Qt);const ue=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pp(I,ue,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ct),I.deleteBuffer(Lt),I.deleteSync(ue),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,G=0){E.isTexture!==!0&&(ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-G),k=Math.floor(E.image.width*W),ct=Math.floor(E.image.height*W),_t=F!==null?F.x:0,Ct=F!==null?F.y:0;C.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,_t,Ct,k,ct),ut.unbindTexture()},this.copyTextureToTexture=function(E,F,G=null,W=null,k=0){E.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],F=arguments[2],k=arguments[3]||0,G=null);let ct,_t,Ct,Pt,Ht,Gt,Lt,Qt,ue;const fe=E.isCompressedTexture?E.mipmaps[k]:E.image;G!==null?(ct=G.max.x-G.min.x,_t=G.max.y-G.min.y,Ct=G.isBox3?G.max.z-G.min.z:1,Pt=G.min.x,Ht=G.min.y,Gt=G.isBox3?G.min.z:0):(ct=fe.width,_t=fe.height,Ct=fe.depth||1,Pt=0,Ht=0,Gt=0),W!==null?(Lt=W.x,Qt=W.y,ue=W.z):(Lt=0,Qt=0,ue=0);const Xe=Xt.convert(F.format),ee=Xt.convert(F.type);let Dt;F.isData3DTexture?(C.setTexture3D(F,0),Dt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Dt=I.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Dt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const Nn=I.getParameter(I.UNPACK_ROW_LENGTH),ne=I.getParameter(I.UNPACK_IMAGE_HEIGHT),dn=I.getParameter(I.UNPACK_SKIP_PIXELS),Bi=I.getParameter(I.UNPACK_SKIP_ROWS),Ze=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,fe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gt);const zs=E.isDataArrayTexture||E.isData3DTexture,de=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Sn=Mt.get(E),Bs=Mt.get(F),en=Mt.get(Sn.__renderTarget),ni=Mt.get(Bs.__renderTarget);ut.bindFramebuffer(I.READ_FRAMEBUFFER,en.__webglFramebuffer),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<Ct;ii++)zs&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,k,Gt+ii),E.isDepthTexture?(de&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,k,ue+ii),I.blitFramebuffer(Pt,Ht,ct,_t,Lt,Qt,ct,_t,I.DEPTH_BUFFER_BIT,I.NEAREST)):de?I.copyTexSubImage3D(Dt,k,Lt,Qt,ue+ii,Pt,Ht,ct,_t):I.copyTexSubImage2D(Dt,k,Lt,Qt,ue+ii,Pt,Ht,ct,_t);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else de?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Dt,k,Lt,Qt,ue,ct,_t,Ct,Xe,ee,fe.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Dt,k,Lt,Qt,ue,ct,_t,Ct,Xe,fe.data):I.texSubImage3D(Dt,k,Lt,Qt,ue,ct,_t,Ct,Xe,ee,fe):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,Lt,Qt,ct,_t,Xe,ee,fe.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,Lt,Qt,fe.width,fe.height,Xe,fe.data):I.texSubImage2D(I.TEXTURE_2D,k,Lt,Qt,ct,_t,Xe,ee,fe);I.pixelStorei(I.UNPACK_ROW_LENGTH,Nn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ne),I.pixelStorei(I.UNPACK_SKIP_PIXELS,dn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ze),k===0&&F.generateMipmaps&&I.generateMipmap(Dt),ut.unbindTexture()},this.copyTextureToTexture3D=function(E,F,G=null,W=null,k=0){return E.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],F=arguments[3],k=arguments[4]||0),ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,G,W,k)},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){T=0,M=0,A=null,ut.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class tc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ht(t),this.near=e,this.far=n}clone(){return new tc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Tv extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ev{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fe=new P;class ec{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ec(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Eh=new P,Ah=new te,Rh=new te,Av=new P,Ch=new Et,jr=new P,Ma=new Cn,Ph=new Et,ba=new Fo;class Rv extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rc,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,jr),this.boundingBox.expandByPoint(jr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,jr),this.boundingSphere.expandByPoint(jr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),t.ray.intersectsSphere(Ma)!==!1&&(Ph.copy(i).invert(),ba.copy(t.ray).applyMatrix4(Ph),!(this.boundingBox!==null&&ba.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ba)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new te,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Fd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Ah.fromBufferAttribute(i.attributes.skinIndex,t),Rh.fromBufferAttribute(i.attributes.skinWeight,t),Eh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Rh.getComponent(s);if(o!==0){const a=Ah.getComponent(s);Ch.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Av.copy(Eh).applyMatrix4(Ch),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Tf extends ge{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ef extends Te{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Ve,h=Ve,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lh=new Et,Cv=new Et;class nc{constructor(t=[],e=[]){this.uuid=cn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Et;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:Cv;Lh.multiplyMatrices(a,e[s]),Lh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new nc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ef(e,t,t,an,yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Tf),this.bones.push(o),this.boneInverses.push(new Et().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class je extends pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const es=new Et,Ih=new Et,$r=[],Dh=new ei,Pv=new Et,Xs=new ie,qs=new Cn;class $e extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new je(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Pv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),Dh.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(Dh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,es),qs.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,es),Ih.multiplyMatrices(n,es),Xs.matrixWorld=Ih,Xs.raycast(t,$r);for(let o=0,a=$r.length;o<a;o++){const l=$r[o];l.instanceId=s,l.object=this,e.push(l)}$r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new je(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ef(new Float32Array(i*this.count),i,this.count,ql,yn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Af extends Mn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ao=new P,Ro=new P,Nh=new Et,Ys=new Fo,Kr=new Cn,Sa=new P,Uh=new P;class ic extends ge{constructor(t=new _e,e=new Af){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Ao.fromBufferAttribute(e,i-1),Ro.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ao.distanceTo(Ro);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=s,t.ray.intersectsSphere(Kr)===!1)return;Nh.copy(i).invert(),Ys.copy(t.ray).applyMatrix4(Nh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){const p=h.getX(x),b=h.getX(x+1),S=Zr(this,t,Ys,l,p,b);S&&e.push(S)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(d),p=Zr(this,t,Ys,l,x,g);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){const p=Zr(this,t,Ys,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=Zr(this,t,Ys,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zr(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(Ao.fromBufferAttribute(o,i),Ro.fromBufferAttribute(o,s),e.distanceSqToSegment(Ao,Ro,Sa,Uh)>n)return;Sa.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Sa);if(!(l<t.near||l>t.far))return{distance:l,point:Uh.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Oh=new P,Fh=new P;class Lv extends ic{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Oh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Oh.distanceTo(Fh);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Iv extends ic{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Rf extends Mn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const kh=new Et,Pl=new Fo,Jr=new Cn,Qr=new P;class Dv extends ge{constructor(t=new _e,e=new Rf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=s,t.ray.intersectsSphere(Jr)===!1)return;kh.copy(i).invert(),Pl.copy(t.ray).applyMatrix4(kh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){const g=c.getX(m);Qr.fromBufferAttribute(u,g),zh(Qr,g,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Qr.fromBufferAttribute(u,m),zh(Qr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zh(r,t,e,n,i,s,o){const a=Pl.distanceSqToPoint(r);if(a<e){const l=new P;Pl.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class sc extends Te{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new it:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],s=[],o=[],a=new P,l=new Et;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ce(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Ce(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class rc extends Pn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nv extends rc{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function oc(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const to=new P,wa=new oc,Ta=new oc,Ea=new oc;class Uv extends Pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(to.subVectors(i[0],i[1]).add(i[0]),c=to);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(to.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=to),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),wa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Ta.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Ea.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ta.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ea.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(wa.calc(l),Ta.calc(l),Ea.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bh(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Ov(r,t){const e=1-r;return e*e*t}function Fv(r,t){return 2*(1-r)*r*t}function kv(r,t){return r*r*t}function lr(r,t,e,n){return Ov(r,t)+Fv(r,e)+kv(r,n)}function zv(r,t){const e=1-r;return e*e*e*t}function Bv(r,t){const e=1-r;return 3*e*e*r*t}function Hv(r,t){return 3*(1-r)*r*r*t}function Vv(r,t){return r*r*r*t}function cr(r,t,e,n,i){return zv(r,t)+Bv(r,e)+Hv(r,n)+Vv(r,i)}class Cf extends Pn{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(cr(t,i.x,s.x,o.x,a.x),cr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gv extends Pn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(cr(t,i.x,s.x,o.x,a.x),cr(t,i.y,s.y,o.y,a.y),cr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pf extends Pn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wv extends Pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lf extends Pn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(lr(t,i.x,s.x,o.x),lr(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xv extends Pn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(lr(t,i.x,s.x,o.x),lr(t,i.y,s.y,o.y),lr(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class If extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Bh(a,l.x,c.x,h.x,u.x),Bh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new it().fromArray(i))}return this}}var Ll=Object.freeze({__proto__:null,ArcCurve:Nv,CatmullRomCurve3:Uv,CubicBezierCurve:Cf,CubicBezierCurve3:Gv,EllipseCurve:rc,LineCurve:Pf,LineCurve3:Wv,QuadraticBezierCurve:Lf,QuadraticBezierCurve3:Xv,SplineCurve:If});class qv extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ll[i.type]().fromJSON(i))}return this}}class Hh extends qv{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Pf(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new Lf(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new Cf(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new If(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new rc(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Co extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new P,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class br extends _e{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function b(){const v=new P,L=new P;let T=0;const M=(e-t)/n;for(let A=0;A<=s;A++){const y=[],_=A/s,R=_*(e-t)+t;for(let N=0;N<=i;N++){const D=N/i,U=D*l+a,H=Math.sin(U),z=Math.cos(U);L.x=R*H,L.y=-_*n+g,L.z=R*z,u.push(L.x,L.y,L.z),v.set(H,M,z).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-_),y.push(m++)}x.push(y)}for(let A=0;A<i;A++)for(let y=0;y<s;y++){const _=x[y][A],R=x[y+1][A],N=x[y+1][A+1],D=x[y][A+1];(t>0||y!==0)&&(h.push(_,R,D),T+=3),(e>0||y!==s-1)&&(h.push(R,N,D),T+=3)}c.addGroup(p,T,0),p+=T}function S(v){const L=m,T=new it,M=new P;let A=0;const y=v===!0?t:e,_=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;const R=m;for(let N=0;N<=i;N++){const U=N/i*l+a,H=Math.cos(U),z=Math.sin(U);M.x=y*z,M.y=g*_,M.z=y*H,u.push(M.x,M.y,M.z),f.push(0,_,0),T.x=H*.5+.5,T.y=z*.5*_+.5,d.push(T.x,T.y),m++}for(let N=0;N<i;N++){const D=L+N,U=R+N;v===!0?h.push(U,U+1,D):h.push(U+1,U,D),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bo extends br{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Bo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ho extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(s.slice(),3)),this.setAttribute("uv",new se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const S=new P,v=new P,L=new P;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],v),d(e[T+2],L),l(S,v,L,b)}function l(b,S,v,L){const T=L+1,M=[];for(let A=0;A<=T;A++){M[A]=[];const y=b.clone().lerp(v,A/T),_=S.clone().lerp(v,A/T),R=T-A;for(let N=0;N<=R;N++)N===0&&A===T?M[A][N]=y:M[A][N]=y.clone().lerp(_,N/R)}for(let A=0;A<T;A++)for(let y=0;y<2*(T-A)-1;y++){const _=Math.floor(y/2);y%2===0?(f(M[A][_+1]),f(M[A+1][_]),f(M[A][_])):(f(M[A][_+1]),f(M[A+1][_+1]),f(M[A+1][_]))}}function c(b){const S=new P;for(let v=0;v<s.length;v+=3)S.x=s[v+0],S.y=s[v+1],S.z=s[v+2],S.normalize().multiplyScalar(b),s[v+0]=S.x,s[v+1]=S.y,s[v+2]=S.z}function h(){const b=new P;for(let S=0;S<s.length;S+=3){b.x=s[S+0],b.y=s[S+1],b.z=s[S+2];const v=g(b)/2/Math.PI+.5,L=p(b)/Math.PI+.5;o.push(v,1-L)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){const S=o[b+0],v=o[b+2],L=o[b+4],T=Math.max(S,v,L),M=Math.min(S,v,L);T>.9&&M<.1&&(S<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),L<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,S){const v=b*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function m(){const b=new P,S=new P,v=new P,L=new P,T=new it,M=new it,A=new it;for(let y=0,_=0;y<s.length;y+=9,_+=6){b.set(s[y+0],s[y+1],s[y+2]),S.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),T.set(o[_+0],o[_+1]),M.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),L.copy(b).add(S).add(v).divideScalar(3);const R=g(L);x(T,_+0,b,R),x(M,_+2,S,R),x(A,_+4,v,R)}}function x(b,S,v,L){L<0&&b.x===1&&(o[S]=b.x-1),v.x===0&&v.z===0&&(o[S]=L/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.vertices,t.indices,t.radius,t.details)}}class Df extends Hh{constructor(t){super(t),this.uuid=cn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Hh().fromJSON(i))}return this}}const Yv={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Nf(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,f,d;if(n&&(s=Jv(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let m=e;m<i;m+=e)u=r[m],f=r[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return xr(s,o,e,a,l,d,0),o}};function Nf(r,t,e,n,i){let s,o;if(i===c_(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Vh(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Vh(s,r[s],r[s+1],o);return o&&Vo(o,o.next)&&(_r(o),o=o.next),o}function zi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Vo(e,e.next)||xe(e.prev,e,e.next)===0)){if(_r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xr(r,t,e,n,i,s,o){if(!r)return;!o&&s&&i_(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?$v(r,n,i,s):jv(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),_r(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Kv(zi(r),t,e),xr(r,t,e,n,i,s,2)):o===2&&Zv(r,t,e,n,i,s):xr(zi(r),t,e,n,i,s,1);break}}}function jv(r){const t=r.prev,e=r,n=r.next;if(xe(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&cs(i,a,s,l,o,c,m.x,m.y)&&xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $v(r,t,e,n){const i=r.prev,s=r,o=r.next;if(xe(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=Il(d,m,t,e,n),b=Il(x,g,t,e,n);let S=r.prevZ,v=r.nextZ;for(;S&&S.z>=p&&v&&v.z<=b;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==i&&S!==o&&cs(a,h,l,u,c,f,S.x,S.y)&&xe(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&cs(a,h,l,u,c,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==i&&S!==o&&cs(a,h,l,u,c,f,S.x,S.y)&&xe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&cs(a,h,l,u,c,f,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Kv(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!Vo(i,s)&&Uf(i,n,n.next,s)&&vr(i,s)&&vr(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),_r(n),_r(n.next),n=r=s),n=n.next}while(n!==r);return zi(n)}function Zv(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o_(o,a)){let l=Of(o,a);o=zi(o,o.next),l=zi(l,l.next),xr(o,t,e,n,i,s,0),xr(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Jv(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Nf(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(r_(c));for(i.sort(Qv),s=0;s<i.length;s++)e=t_(i[s],e);return e}function Qv(r,t){return r.x-t.x}function t_(r,t){const e=e_(r,t);if(!e)return t;const n=Of(e,r);return zi(n,n.next),zi(e,e.next)}function e_(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&cs(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),vr(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&n_(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function n_(r,t){return xe(r.prev,r,t.prev)<0&&xe(t.next,r,r.next)<0}function i_(r,t,e,n){let i=r;do i.z===0&&(i.z=Il(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,s_(i)}function s_(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function Il(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function r_(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function cs(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function o_(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!a_(r,t)&&(vr(r,t)&&vr(t,r)&&l_(r,t)&&(xe(r.prev,r,t.prev)||xe(r,t.prev,t))||Vo(r,t)&&xe(r.prev,r,r.next)>0&&xe(t.prev,t,t.next)>0)}function xe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Vo(r,t){return r.x===t.x&&r.y===t.y}function Uf(r,t,e,n){const i=no(xe(r,t,e)),s=no(xe(r,t,n)),o=no(xe(e,n,r)),a=no(xe(e,n,t));return!!(i!==s&&o!==a||i===0&&eo(r,e,t)||s===0&&eo(r,n,t)||o===0&&eo(e,r,n)||a===0&&eo(e,t,n))}function eo(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function no(r){return r>0?1:r<0?-1:0}function a_(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Uf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function vr(r,t){return xe(r.prev,r,r.next)<0?xe(r,t,r.next)>=0&&xe(r,r.prev,t)>=0:xe(r,t,r.prev)<0||xe(r,r.next,t)<0}function l_(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Of(r,t){const e=new Dl(r.i,r.x,r.y),n=new Dl(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Vh(r,t,e,n){const i=new Dl(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function _r(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Dl(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c_(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class hr{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return hr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Gh(t),Wh(n,t);let o=t.length;e.forEach(Gh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Wh(n,e[l]);const a=Yv.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Gh(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Wh(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class ac extends _e{constructor(t=new Df([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:h_;let S,v=!1,L,T,M,A;p&&(S=p.getSpacedPoints(h),v=!0,f=!1,L=p.computeFrenetFrames(h,!1),T=new P,M=new P,A=new P),f||(g=0,d=0,m=0,x=0);const y=a.extractPoints(c);let _=y.shape;const R=y.holes;if(!hr.isClockWise(_)){_=_.reverse();for(let J=0,rt=R.length;J<rt;J++){const I=R[J];hr.isClockWise(I)&&(R[J]=I.reverse())}}const D=hr.triangulateShape(_,R),U=_;for(let J=0,rt=R.length;J<rt;J++){const I=R[J];_=_.concat(I)}function H(J,rt,I){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(rt,I)}const z=_.length,X=D.length;function B(J,rt,I){let At,nt,xt;const ut=J.x-rt.x,Ut=J.y-rt.y,Mt=I.x-J.x,C=I.y-J.y,w=ut*ut+Ut*Ut,V=ut*C-Ut*Mt;if(Math.abs(V)>Number.EPSILON){const K=Math.sqrt(w),tt=Math.sqrt(Mt*Mt+C*C),$=rt.x-Ut/K,Rt=rt.y+ut/K,pt=I.x-C/tt,bt=I.y+Mt/tt,Kt=((pt-$)*C-(bt-Rt)*Mt)/(ut*C-Ut*Mt);At=$+ut*Kt-J.x,nt=Rt+Ut*Kt-J.y;const lt=At*At+nt*nt;if(lt<=2)return new it(At,nt);xt=Math.sqrt(lt/2)}else{let K=!1;ut>Number.EPSILON?Mt>Number.EPSILON&&(K=!0):ut<-Number.EPSILON?Mt<-Number.EPSILON&&(K=!0):Math.sign(Ut)===Math.sign(C)&&(K=!0),K?(At=-Ut,nt=ut,xt=Math.sqrt(w)):(At=ut,nt=Ut,xt=Math.sqrt(w/2))}return new it(At/xt,nt/xt)}const Q=[];for(let J=0,rt=U.length,I=rt-1,At=J+1;J<rt;J++,I++,At++)I===rt&&(I=0),At===rt&&(At=0),Q[J]=B(U[J],U[I],U[At]);const ot=[];let mt,Ot=Q.concat();for(let J=0,rt=R.length;J<rt;J++){const I=R[J];mt=[];for(let At=0,nt=I.length,xt=nt-1,ut=At+1;At<nt;At++,xt++,ut++)xt===nt&&(xt=0),ut===nt&&(ut=0),mt[At]=B(I[At],I[xt],I[ut]);ot.push(mt),Ot=Ot.concat(mt)}for(let J=0;J<g;J++){const rt=J/g,I=d*Math.cos(rt*Math.PI/2),At=m*Math.sin(rt*Math.PI/2)+x;for(let nt=0,xt=U.length;nt<xt;nt++){const ut=H(U[nt],Q[nt],At);st(ut.x,ut.y,-I)}for(let nt=0,xt=R.length;nt<xt;nt++){const ut=R[nt];mt=ot[nt];for(let Ut=0,Mt=ut.length;Ut<Mt;Ut++){const C=H(ut[Ut],mt[Ut],At);st(C.x,C.y,-I)}}}const jt=m+x;for(let J=0;J<z;J++){const rt=f?H(_[J],Ot[J],jt):_[J];v?(M.copy(L.normals[0]).multiplyScalar(rt.x),T.copy(L.binormals[0]).multiplyScalar(rt.y),A.copy(S[0]).add(M).add(T),st(A.x,A.y,A.z)):st(rt.x,rt.y,0)}for(let J=1;J<=h;J++)for(let rt=0;rt<z;rt++){const I=f?H(_[rt],Ot[rt],jt):_[rt];v?(M.copy(L.normals[J]).multiplyScalar(I.x),T.copy(L.binormals[J]).multiplyScalar(I.y),A.copy(S[J]).add(M).add(T),st(A.x,A.y,A.z)):st(I.x,I.y,u/h*J)}for(let J=g-1;J>=0;J--){const rt=J/g,I=d*Math.cos(rt*Math.PI/2),At=m*Math.sin(rt*Math.PI/2)+x;for(let nt=0,xt=U.length;nt<xt;nt++){const ut=H(U[nt],Q[nt],At);st(ut.x,ut.y,u+I)}for(let nt=0,xt=R.length;nt<xt;nt++){const ut=R[nt];mt=ot[nt];for(let Ut=0,Mt=ut.length;Ut<Mt;Ut++){const C=H(ut[Ut],mt[Ut],At);v?st(C.x,C.y+S[h-1].y,S[h-1].x+I):st(C.x,C.y,u+I)}}}Z(),at();function Z(){const J=i.length/3;if(f){let rt=0,I=z*rt;for(let At=0;At<X;At++){const nt=D[At];It(nt[2]+I,nt[1]+I,nt[0]+I)}rt=h+g*2,I=z*rt;for(let At=0;At<X;At++){const nt=D[At];It(nt[0]+I,nt[1]+I,nt[2]+I)}}else{for(let rt=0;rt<X;rt++){const I=D[rt];It(I[2],I[1],I[0])}for(let rt=0;rt<X;rt++){const I=D[rt];It(I[0]+z*h,I[1]+z*h,I[2]+z*h)}}n.addGroup(J,i.length/3-J,0)}function at(){const J=i.length/3;let rt=0;St(U,rt),rt+=U.length;for(let I=0,At=R.length;I<At;I++){const nt=R[I];St(nt,rt),rt+=nt.length}n.addGroup(J,i.length/3-J,1)}function St(J,rt){let I=J.length;for(;--I>=0;){const At=I;let nt=I-1;nt<0&&(nt=J.length-1);for(let xt=0,ut=h+g*2;xt<ut;xt++){const Ut=z*xt,Mt=z*(xt+1),C=rt+At+Ut,w=rt+nt+Ut,V=rt+nt+Mt,K=rt+At+Mt;Ft(C,w,V,K)}}}function st(J,rt,I){l.push(J),l.push(rt),l.push(I)}function It(J,rt,I){dt(J),dt(rt),dt(I);const At=i.length/3,nt=b.generateTopUV(n,i,At-3,At-2,At-1);zt(nt[0]),zt(nt[1]),zt(nt[2])}function Ft(J,rt,I,At){dt(J),dt(rt),dt(At),dt(rt),dt(I),dt(At);const nt=i.length/3,xt=b.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);zt(xt[0]),zt(xt[1]),zt(xt[3]),zt(xt[1]),zt(xt[2]),zt(xt[3])}function dt(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function zt(J){s.push(J.x),s.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return u_(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ll[i.type]().fromJSON(i)),new ac(n,t.options)}}const h_={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new it(s,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],x=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(f,1-m),new it(x,1-p)]:[new it(a,1-l),new it(h,1-u),new it(d,1-m),new it(g,1-p)]}};function u_(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Sr extends Ho{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sr(t.radius,t.detail)}}class lc extends Ho{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lc(t.radius,t.detail)}}class Go extends _e{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new P,m=new it;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){const g=x*(n+1);for(let p=0;p<n;p++){const b=p+g,S=b,v=b+n+1,L=b+n+2,T=b+1;a.push(S,v,T),a.push(v,L,T)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wo extends _e{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const b=[],S=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){const T=L/e;u.x=-t*Math.cos(i+T*s)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(i+T*s)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+v,1-S),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const S=h[p][b+1],v=h[p][b],L=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&d.push(S,v,T),(p!==n-1||l<Math.PI)&&d.push(v,L,T)}this.setIndex(d),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class f_ extends Pe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class yr extends Mn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ln extends yr{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class bn extends Mn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function io(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function d_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function p_(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Xh(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Ff(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class wr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class m_ extends wr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:s=t,a=2*e-n;break;case Lc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:o=t,l=2*n-e;break;case Lc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let L=0;L!==a;++L)s[L]=p*o[h+L]+b*o[c+L]+S*o[l+L]+v*o[u+L];return s}}class g_ extends wr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}}class x_ extends wr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class In{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new x_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new g_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new m_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case mr:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&d_(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yo,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=mr;class Us extends In{constructor(t,e,n){super(t,e,n)}}Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=pr;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;class kf extends In{}kf.prototype.ValueTypeName="color";class As extends In{}As.prototype.ValueTypeName="number";class v_ extends wr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Ie.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Rs extends In{InterpolantFactoryMethodLinear(t){return new v_(this.times,this.values,this.getValueSize(),t)}}Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends In{constructor(t,e,n){super(t,e,n)}}Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=pr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;class Cs extends In{}Cs.prototype.ValueTypeName="vector";class __{constructor(t="",e=-1,n=[],i=kd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=cn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(M_(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(In.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=p_(l);l=Xh(l,1,h),c=Xh(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new As(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,x){if(d.length!==0){const g=[],p=[];Ff(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(const x in d){const g=[],p=[];for(let b=0;b!==f[m].morphTargets.length;++b){const S=f[m];g.push(S.time),p.push(S.morphTarget===x?1:0)}i.push(new As(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(Cs,d+".position",f,"pos",i),n(Rs,d+".quaternion",f,"rot",i),n(Cs,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function y_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return As;case"vector":case"vector2":case"vector3":case"vector4":return Cs;case"color":return kf;case"quaternion":return Rs;case"bool":case"boolean":return Us;case"string":return Os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function M_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=y_(r.type);if(r.times===void 0){const e=[],n=[];Ff(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const vi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class b_{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const S_=new b_;class Fs{constructor(t){this.manager=t!==void 0?t:S_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bn={};class w_ extends Error{constructor(t,e){super(t),this.response=e}}class zf extends Fs{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=vi.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Bn[t]!==void 0){Bn[t].push({onLoad:e,onProgress:n,onError:i});return}Bn[t]=[],Bn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Bn[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let x=0;const g=new ReadableStream({start(p){b();function b(){u.read().then(({done:S,value:v})=>{if(S)p.close();else{x+=v.byteLength;const L=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,M=h.length;T<M;T++){const A=h[T];A.onProgress&&A.onProgress(L)}p.enqueue(v),b()}},S=>{p.error(S)})}}});return new Response(g)}else throw new w_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{vi.add(t,c);const h=Bn[t];delete Bn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Bn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Bn[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class T_ extends Fs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=vi.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=gr("img");function l(){h(),vi.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class E_ extends Fs{constructor(t){super(t)}load(t,e,n,i){const s=new Te,o=new T_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Xo extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class A_ extends Xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Aa=new Et,qh=new P,Yh=new P;class cc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jl,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class R_ extends cc{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ws*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class C_ extends Xo{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new R_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const jh=new Et,js=new P,Ra=new P;class P_ extends cc{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),js.setFromMatrixPosition(t.matrixWorld),n.position.copy(js),Ra.copy(n.position),Ra.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ra),n.updateMatrixWorld(),i.makeTranslation(-js.x,-js.y,-js.z),jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh)}}class Bf extends Xo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new P_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class L_ extends cc{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hf extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new L_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ur{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class I_ extends Fs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=vi.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),vi.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});vi.add(t,l),s.manager.itemStart(t)}}class D_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$h(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=$h();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function $h(){return performance.now()}const hc="\\[\\]\\.:\\/",N_=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",U_="[^"+hc.replace("\\.","")+"]",O_=/((?:WC+[\/:])*)/.source.replace("WC",uc),F_=/(WCOD+)?/.source.replace("WCOD",U_),k_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),B_=new RegExp("^"+O_+F_+k_+z_+"$"),H_=["material","materials","bones","map"];class V_{constructor(t,e,n){const i=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class le{constructor(t,e,n){this.path=e,this.parsedPath=n||le.parseTrackName(e),this.node=le.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new le.Composite(t,e,n):new le(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N_,"")}static parseTrackName(t){const e=B_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);H_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=le.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}le.Composite=V_;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);const Kh={"LOADING...":"加载中…","TAP TO SMASH":"点击开砸","Stomp the city. Grow huge. Topple the tower.":"踩平城市，越长越大，推倒巨塔！","Drag to stomp · Tap to charge":"拖动移动 · 点一下冲刺","Hold mouse or WASD to stomp · Click / SPACE to charge":"按住鼠标或 WASD 移动 · 点击 / 空格 冲刺","DAILY BONUS · DAY {0}":"每日奖励 · 第 {0} 天","CLAIM +${0}":"领取 +${0}","✓ +${0} IN BANK":"✓ +${0} 已存入","CITY {0}%":"拆除 {0}%",ARMOR:"护甲",RAMPAGE:"狂暴","RAMPAGE!":"狂暴！",TOWER:"巨塔",DASH:"冲刺","AUTO POWERS":"技能自动释放","COMBO · CASH x{0}":"连击 · 金钱 x{0}","+{0}s":"+{0}秒","DRAG TO STOMP  ·  TAP = CHARGE":"拖动移动 · 点一下冲刺","HOLD MOUSE OR WASD TO STOMP  ·  CLICK / SPACE = CHARGE":"按住鼠标或 WASD 移动 · 点击 / 空格 冲刺","LEVEL UP!":"升级！","LEVEL {0}!":"{0} 级！","CHOOSE A POWER":"选择一个能力","NEW POWER!":"新能力！","LEVEL {0}":"{0} 级",BONUS:"奖励","NEW!":"新！","AUTO POWER":"自动释放",PASSIVE:"被动",PAUSED:"已暂停",MUSIC:"音乐",SOUND:"音效",GRAPHICS:"画质",AUTO:"自动",HIGH:"高",LOW:"低","AUTO DASH":"自动冲刺","POWER CARDS":"技能卡",CHOOSE:"自己选",ON:"开",OFF:"关",LANGUAGE:"语言",RESUME:"继续","END ROUND":"结束本局","ESC to resume":"按 ESC 继续","TIME'S UP!":"时间到！","WRECKED!":"被打爆了！","CITY CRUSHED!":"城市被踏平！","ROUND OVER":"本局结束",Destroyed:"拆除","Best combo":"最高连击",Reached:"达到",Smashed:"砸毁","Cops & tanks":"警车和坦克",Missions:"任务",Powers:"能力","{0} UNLOCKED! Pick it below":"{0} 已解锁！在下面选择","Come back tomorrow for DAY {0} bonus: +${1}":"明天再来领第 {0} 天奖励：+${1}",BANK:"存款",UPGRADES:"升级",MONSTERS:"怪兽",CITY:"城市","SMASH AGAIN":"再砸一局",MAX:"满级","(MAX)":"(满级)",HERE:"在这里",GO:"出发","TOPPLE THE TOWER":"推倒巨塔解锁",PLAYING:"使用中",PLAY:"使用","UNLOCK {0}":"解锁 {0}","UNLOCK!":"解锁！","Copy playtest stats for the group chat":"复制试玩数据，发到群里","✓ Copied! Paste it in the group chat":"✓ 已复制，去群里粘贴吧","Copy failed: long-press or Ctrl+C the text below":"自动复制失败：请长按或用 Ctrl+C 复制下面的文字","QUICK FEEDBACK":"快速反馈","How fun is it?":"好玩吗？",Boring:"无聊",OK:"还行",Fun:"好玩","Awesome!":"超好玩！","Best part?":"最爽的是？","Smashing buildings":"拆楼","Fighting police & tanks":"打警察和坦克","Growing huge":"越长越大",Powers:"技能","Toppling the tower":"推倒巨塔","New monsters":"解锁新怪兽","Most annoying?":"最烦的是？",Controls:"操作","Rounds too short":"一局太短","Gets repetitive":"玩久了重复",Laggy:"卡顿","Too hard":"太难",Nothing:"没有","Thanks! Now copy it to the group chat 👇":"谢谢！点下面复制，发到群里 👇",Change:"改答案","Bigger Start":"更大开局",Speed:"速度","More Time":"更多时间","Cash Bonus":"金钱加成","Ram Power":"冲撞力",Armor:"护甲","Start LV {0}":"开局 LV {0}","+{0}% speed":"速度 +{0}%","{0}s rounds":"每局 {0} 秒","+{0}% cash":"金钱 +{0}%","x{0} dash dmg":"冲刺伤害 x{0}","{0} armor":"护甲 {0}","SUNNY CITY":"阳光城","NEON BAY":"霓虹港湾","Suburbs, parks and a downtown tower":"郊区、公园和市中心的巨塔","Neon skyline, harbor & fuel depot · attack choppers · 2x cash":"霓虹天际线、港口和油库 · 武装直升机 · 2 倍收入",REX:"暴龙",MAGMA:"熔岩巨兽",VOLT:"雷电蜥",TITAN:"石像泰坦","Balanced · grows 20% faster":"均衡 · 成长快 20%","Starts with FIRE BREATH · burning footprints · tough but slow":"开局自带火焰吐息 · 脚印会燃烧 · 皮厚但慢","Starts with THUNDER ROAR · dashes end in a lightning blast · fast but fragile":"开局自带雷霆咆哮 · 冲刺结束时放出闪电 · 快但脆","Starts with QUAKE STOMP · huge and hits 30% harder · slow":"开局自带震地重踏 · 体型巨大，伤害 +30% · 慢","FIRE BREATH":"火焰吐息","TAIL SPIN":"甩尾旋风","QUAKE STOMP":"震地重踏","SPINE MISSILES":"背刺导弹","THUNDER ROAR":"雷霆咆哮","THICK HIDE":"厚皮","BIG STRIDES":"大步流星","RAM HORNS":"冲撞犄角","MIGHTY CLAWS":"巨力爪",HUNGER:"饥饿","RAGE GLAND":"狂怒腺","GOLDEN CLAWS":"黄金爪","SNACK BREAK":"加餐时间","LOOT PILE":"战利品堆","Torch everything in front of you":"烧光面前的一切","Longer, hotter flames · every {0}s":"火焰更长更猛 · 每 {0} 秒","Whirl your tail, smash all around you":"甩尾转圈，砸烂身边一圈","Wider, harder spin · every {0}s":"范围更大、伤害更高 · 每 {0} 秒","Leap and slam: the shockwave flips cars":"跳起重踏：冲击波掀翻汽车","Bigger quake · every {0}s":"震波更大 · 每 {0} 秒","Your back spines fire homing missiles":"背刺发射追踪导弹","{0} missiles · bigger blasts":"{0} 枚导弹 · 爆炸更大","Roar blasts cops away and stuns tanks":"咆哮震飞警察、震晕坦克","Wider, deadlier roar · every {0}s":"咆哮范围更大、更致命 · 每 {0} 秒","+25% armor, armor regrows faster":"护甲 +25%，回复更快","+10% move speed":"移动速度 +10%","Dash recharges faster, +20% dash damage":"冲刺冷却更快，冲刺伤害 +20%","+18% smash damage (powers too)":"破坏伤害 +18%（技能也算）","Grow 20% faster":"成长快 20%","Rampage fills 35% faster, lasts +1.5s":"狂暴充能快 35%，持续 +1.5 秒","+15% cash":"金钱 +15%","+6 seconds on the clock":"时间 +6 秒","Instant cash bonus":"立即获得一笔钱","SMASH!":"开砸！","Grow big · Topple the tower":"长大 · 推倒巨塔","DAILY BONUS +${0}":"每日奖励 +${0}","Added to your bank":"已存入","MISSION COMPLETE!":"任务完成！","TOPPLE IT!":"推倒它！","DASH IT!":"冲刺撞它！","TOO BIG! GROW FIRST":"太硬了！先长大","RAM THE TOWER!":"撞巨塔！","DASH into it again and again":"一次又一次冲刺撞它","Bigger monster · harder hits":"体型更大 · 伤害更高","+${0} TOWER BONUS":"巨塔奖励 +${0}","{0} UNLOCKED!":"{0} 已解锁！","REBUILT!":"重建了！","THE CITY REBUILDS!":"城市在重建！","Smash it again for more cash":"再砸一次，再赚一笔","POLICE ARE COMING":"警察来了","MORE COPS!":"更多警察！","SWAT INCOMING":"特警出动","TANKS DEPLOYED!":"坦克出动！","THE ARMY IS HERE!":"军队来了！","Unstoppable for 7 seconds":"7 秒内无人能挡","Buy ARMOR to survive longer":"买护甲能撑更久","MEGA CRUSH!":"超级压碎！","TIMBER!":"倒啦！","CHOPPER DOWN!":"直升机击落！","TANK DESTROYED!":"坦克摧毁！","COP DOWN!":"警车撞翻！","SWAT DOWN!":"特警车撞翻！","Topple {0} buildings":"推倒 {0} 栋楼","Topple {0} skyscrapers":"推倒 {0} 栋摩天楼","Smash {0} cars":"砸毁 {0} 辆车","Wreck {0} police":"击溃 {0} 个警察","Hit a x{0} combo":"打出 x{0} 连击","Destroy {0}% of the city":"拆除城市 {0}%","Blow up {0} explosives":"引爆 {0} 个爆炸物","Reach {0} wanted stars":"通缉达到 {0} 星","Reach LV {0}":"达到 LV {0}","Topple 3 skyscrapers in 20s":"20 秒内推倒 3 栋摩天楼"};let hs="en";function G_(){const r=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""];return/^zh\b/i.test(r[0]||"")?"zh":"en"}function Vf(r){hs=r==="zh"||r==="en"?r:G_();const t=document.documentElement;return t.lang=hs==="zh"?"zh-CN":"en",t.classList.toggle("zh",hs==="zh"),W_(),hs}function Y(r,...t){let e=r;return hs==="zh"&&Kh[r]!==void 0&&(e=Kh[r]),t.length&&(e=e.replace(/\{(\d)\}/g,(n,i)=>String(t[+i]))),e}function W_(r=document){for(const t of r.querySelectorAll("[data-i18n]"))t.textContent=Y(t.dataset.i18n);for(const t of r.querySelectorAll("[data-i18n-label]"))t.dataset.label=Y(t.dataset.i18nLabel);for(const t of r.querySelectorAll("[data-lang]"))t.classList.toggle("on",t.dataset.lang===hs)}const so=1/120,ce={blocks:7,block:26,road:9,walk:1.6};ce.cell=ce.block+ce.road;ce.half=ce.blocks*ce.cell/2;ce.bound=ce.half+ce.road*.5-1;const un={baseRadius:.8,radiusGrowth:1.085,basePower:8,powerGrowth:1.22,xpBase:30,xpGrowth:1.45,baseSpeed:12,dashSpeed:34,dashTime:.35,dashCooldown:1.6,dashMult:2.5},X_={turnStill:14,turnRun:6.5,turnEase:14,targetUp:12,targetDown:18,accel:6.5,decel:8,stop:14,carry:.9,overDecel:4,dashSteer:2.5},Ca={delay:24,jitter:8,rise:1.6},Ui={baseTime:75,comboWindow:1.6,cashRate:.8,bossHp:6e3},En={stars:[35,200,700,1900,4800],cops:[0,2,3,5,6,8],vans:[0,0,1,1,2,3],tanks:[0,0,0,1,2,3],helis:[0,0,1,1,2,3],cop:{hp:14,dmg:8,speed:15.5,accel:30,r:1.05,value:25},van:{hp:45,dmg:14,speed:13,accel:22,r:1.25,value:60},tank:{hp:220,dmg:0,speed:5.5,accel:8,r:2.2,value:300,fireEvery:3.4,range:48},shell:{warn:1.15,radius:4.6,dmg:24},heli:{hp:70,dmg:10,speed:17,accel:16,r:1.9,value:150,fireEvery:3.2,range:44}},Fi={base:100,perLevel:25,regen:2,regenDelay:4.5,iframes:.6},xn={max:100,time:7,idleDecay:9,power:4,speed:1.35,size:1.3},Pa=r=>un.baseRadius*Math.pow(un.radiusGrowth,r-1),Zh=r=>un.basePower*Math.pow(un.powerGrowth,r-1),Jh=r=>un.xpBase*Math.pow(un.xpGrowth,r-1),q_=[{id:"start",icon:"start",name:"Bigger Start",base:320,growth:1.62,max:30,eff:r=>Y("Start LV {0}",1+r)},{id:"speed",icon:"speed",name:"Speed",base:280,growth:1.7,max:20,eff:r=>Y("+{0}% speed",r*7)},{id:"time",icon:"time",name:"More Time",base:400,growth:1.85,max:12,eff:r=>Y("{0}s rounds",Ui.baseTime+r*5)},{id:"cash",icon:"cash",name:"Cash Bonus",base:560,growth:1.9,max:20,eff:r=>Y("+{0}% cash",r*15)},{id:"dash",icon:"dash",name:"Ram Power",base:480,growth:1.8,max:20,eff:r=>Y("x{0} dash dmg",(un.dashMult*(1+.15*r)).toFixed(1))},{id:"armor",icon:"armor",name:"Armor",base:300,growth:1.7,max:20,eff:r=>Y("{0} armor",Fi.base+Fi.perLevel*r)}],Gf=(r,t)=>Math.round(r.base*6*Math.pow(r.growth,t));function Qh(r){return{startLevel:1+r.start,speedMult:1+.07*r.speed,roundTime:Ui.baseTime+5*r.time,cashMult:1+.15*r.cash,dashMult:un.dashMult*(1+.15*r.dash),dashCooldown:un.dashCooldown*Math.pow(.94,r.dash),maxHp:Fi.base+Fi.perLevel*(r.armor||0)}}function fc(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Yt=(r,t,e)=>r<t?t:r>e?e:r,Y_=(r,t,e)=>r+(t-r)*e,Me=(r,t)=>1-Math.exp(-r*t),q=(r,t)=>r+Math.random()*(t-r),Hn=(r,t=Math.random)=>r[Math.floor(t()*r.length)];function Ye(r){return r=Math.floor(r),r<1e4?r.toLocaleString("en-US"):r<1e6?(r/1e3).toFixed(r<1e5?1:0)+"K":r<1e9?(r/1e6).toFixed(2)+"M":(r/1e9).toFixed(2)+"B"}const we={uTime:{value:0},uNight:{value:0},uLitFrac:{value:.12},uGlassDim:{value:1},uGlow:{value:1},uReflLow:{value:new ht(15004415)},uReflTop:{value:new ht(4034534)}},me=r=>new ht(r),tu={dusk:{top:me(2043235),mid:me(11756414),horizon:me(16754268),sunGlow:me(16761466),sun:{color:me(16757611),intensity:2.7,dir:new P(.75,.3,.45)},hemi:{sky:me(11780334),ground:me(10123866),intensity:1.25},fog:{color:me(14256746),near:130,far:420},lit:.4,night:.8,glassDim:.85,glow:1.6,bloom:{strength:.55,radius:.55,threshold:.86},grade:{sat:1.12,contrast:1.07,tint:[1.05,.98,.93],vignette:.38},smoke:[.86,.76,.72]},night:{top:me(461599),mid:me(1318986),horizon:me(3424378),sunGlow:me(10466559),sun:{color:me(9348863),intensity:.9,dir:new P(-.5,.6,.35)},hemi:{sky:me(5926064),ground:me(3485266),intensity:1.15},fog:{color:me(1844560),near:100,far:340},lit:.55,night:1,glassDim:.45,glow:2.2,bloom:{strength:.7,radius:.55,threshold:.7},grade:{sat:1.15,contrast:1.1,tint:[.96,.98,1.06],vignette:.45},smoke:[.55,.56,.66]},day:{top:me(4034534),mid:me(9357823),horizon:me(15004415),sunGlow:me(16774102),sun:{color:me(16773334),intensity:2.5,dir:new P(.45,.82,.32)},hemi:{sky:me(14873343),ground:me(11904386),intensity:1.35},fog:{color:me(13625855),near:170,far:430},lit:.12,night:0,glassDim:1,glow:1,bloom:{strength:.35,radius:.4,threshold:.95},grade:{sat:1.08,contrast:1.04,tint:[1,1,1],vignette:.25},smoke:[.92,.9,.88]}};function j_(r){const t=new Pe({side:He,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new ht},uMid:{value:new ht},uHorizon:{value:new ht},uSunGlow:{value:new ht},uSunDir:{value:new P(0,1,0)}},vertexShader:`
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
      }`}),e=new ie(new Wo(1e3,32,16),t);return e.frustumCulled=!1,e.renderOrder=-10,r.add(e),e}function $_(r,t){const e=tu[t]||tu.dusk;r.skyName=t,r.skyPreset=e;const n=r.sky.material.uniforms;return n.uTop.value.copy(e.top),n.uMid.value.copy(e.mid),n.uHorizon.value.copy(e.horizon),n.uSunGlow.value.copy(e.sunGlow),n.uSunDir.value.copy(e.sun.dir).normalize(),r.scene.background=e.horizon.clone(),r.scene.fog.color.copy(e.fog.color),r.scene.fog.near=e.fog.near,r.scene.fog.far=e.fog.far,r.sun.color.copy(e.sun.color),r.sun.intensity=e.sun.intensity,r.hemi.color.copy(e.hemi.sky),r.hemi.groundColor.copy(e.hemi.ground),r.hemi.intensity=e.hemi.intensity,we.uNight.value=e.night,we.uLitFrac.value=e.lit,we.uGlassDim.value=e.glassDim,we.uGlow.value=e.glow,we.uReflLow.value.copy(e.horizon),we.uReflTop.value.copy(e.mid).lerp(e.top,.5),e}function K_(){const r=new bn({vertexColors:!0,flatShading:!0}),t={uGlowM:{value:1},uFlash:{value:new ht(0,0,0)},uRim:{value:new ht(0,0,0)}};return r.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow;
varying float vGlow;`).replace("#include <color_vertex>",`#include <color_vertex>
vGlow = aGlow;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;
uniform float uGlowM;
uniform vec3 uFlash;
uniform vec3 uRim;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * min(vGlow, 1.0) * uGlowM + uFlash;
float rimK = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
totalEmissiveRadiance += uRim * pow(rimK, 2.2);`)},r.userData.u=t,r}const Z_=new P;let $s=null;function J_(){if($s)return $s;const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0.06)"),e.addColorStop(.62,"rgba(255,255,255,0.1)"),e.addColorStop(.8,"rgba(255,255,255,0.95)"),e.addColorStop(.9,"rgba(255,255,255,0.3)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),$s=new sc(r),$s.colorSpace=Se,$s}const Zn=1.35,La=r=>r*r*(3-2*r);class Q_{constructor(t,e,n="mon_",i={}){const s={};for(const[u,f]of Object.entries(e.__pivots))u.startsWith(n)&&(s[u.slice(n.length)]=f);this.armK=i.armSwing??.35,this.color=new ht(i.color||"#ffffff"),this.rimColor=this.color.clone().lerp(new ht(1,1,1),.35),this.mat=K_(),this.u=this.mat.userData.u;const o=(u,f,d)=>{const m=new Oe;s[u]&&(m.position.copy(s[u]),d&&s[d]&&m.position.sub(s[d]));const x=e[n+u];if(x){const g=new ie(x,this.mat);g.castShadow=!0,g.receiveShadow=!0,m.add(g)}return f.add(m),m};this.root=new Oe,this.rig=new Oe,this.root.add(this.rig),this.hips=o("body",this.rig,null),this.head=o("head",this.hips,"body"),this.jaw=o("jaw",this.head,"head"),this.armL=o("arm_l",this.hips,"body"),this.armR=o("arm_r",this.hips,"body"),this.tail1=o("tail1",this.hips,"body"),this.tail2=o("tail2",this.tail1,"tail1"),this.tail3=o("tail3",this.tail2,"tail2"),this.legL=o("leg_l",this.rig,null),this.legR=o("leg_r",this.rig,null),this.shinL=o("shin_l",this.legL,"leg_l"),this.shinR=o("shin_r",this.legR,"leg_r"),this.footL=o("foot_l",this.shinL,"shin_l"),this.footR=o("foot_r",this.shinR,"shin_r"),this.hipY=s.body.y,this.legY=this.legL.position.y,this.legLen=s.leg_l.y;const a=s.leg_l,l=s.shin_l,c=s.foot_l;this.ik=a&&l&&c?{L1:Math.hypot(l.x-a.x,l.y-a.y),L2:Math.hypot(c.x-l.x,c.y-l.y),a1:Math.atan2(l.y-a.y,l.x-a.x),a2:Math.atan2(c.y-l.y,c.x-l.x),hx:a.x,hy:a.y,fx:c.x,fy:c.y}:null,this.ik&&(this.ik.len=this.ik.L1+this.ik.L2),this.gait={x:0,y:0,p:0},this.ring=new ie(new Rn(1,1).rotateX(-Math.PI/2),new be({map:J_(),color:this.color,transparent:!0,depthWrite:!1,blending:Qn}));const h=2*1.25*1.5/Zn;this.ring.scale.set(h,1,h),this.ring.position.y=.05,this.ring.renderOrder=2,this.root.add(this.ring),t.add(this.root),this.reset()}reset(){this.t=0,this.phase=0,this.lastHalf=0,this.yaw=Math.PI/2,this.runK=0,this.lean=0,this.roll=0,this.accS=0,this.prevSp=0,this.biteT=0,this.roarT=0,this.roarDur=1,this.flashT=0,this.flashDur=1,this.flashC=[1,.1,.05],this.dead=0,this.breathT=0,this.breathDur=1,this.spinT=0,this.spinDur=1,this.stompT=0,this.stompDur=1,this.pulseT=0,this.stride=0,this.freq=.9,this.prevYaw=this.yaw,this.tailTurn=[0,0,0],this.rig.rotation.set(0,0,0),this.rig.position.set(0,0,0)}bite(){this.roarT<=0&&this.biteT<=.05&&(this.biteT=.24)}roar(t=1){this.roarT=this.roarDur=t}flash(t,e,n,i=.35){this.flashC=[t,e,n],this.flashT=this.flashDur=i}breath(t){this.breathT=this.breathDur=t}spin(t){this.spinT=this.spinDur=t}stomp(t){this.stompT=this.stompDur=t}pulse(t){this.pulseT=t}fall(){this.dead||(this.dead=.001)}foot(t,e=Z_){return this.root.updateMatrixWorld(!0),this.ik?(t==="l"?this.footL:this.footR).localToWorld(e.set(.18,-this.ik.fy+.05,0)):(t==="l"?this.legL:this.legR).localToWorld(e.set(.25,-this.legLen+.05,0))}gaitAt(t,e,n,i,s){const o=this.gait,a=Math.min(1,e/.35);if(t<i){const l=t/i;o.x=e*(.5-l),o.p=l>.7?-((l-.7)/.3)*.5*a:0,o.y=s*Math.sin(-o.p)}else{const l=(t-i)/(1-i);o.x=e*(La(l)-.5),o.y=n*Math.sin(Math.PI*Math.min(1,l*1.12))+s*Math.sin(.5*a)*Math.max(0,1-l*3),o.p=(l<.75?-.5+l/.75*.75:.25*(1-(l-.75)/.25))*a}return o}solveLeg(t,e,n,i,s,o){const a=this.ik,l=i-a.hx,c=s-a.hy,h=Yt(Math.hypot(l,c),Math.abs(a.L1-a.L2)+.01,a.len*.999),u=Math.atan2(c,l),f=u+Math.acos(Yt((a.L1*a.L1+h*h-a.L2*a.L2)/(2*a.L1*h),-1,1)),d=a.hx+Math.cos(f)*a.L1,m=a.hy+Math.sin(f)*a.L1,x=Math.atan2(a.hy+Math.sin(u)*h-m,a.hx+Math.cos(u)*h-d);t.rotation.z=f-a.a1,e.rotation.z=x-a.a2-(f-a.a1),n.rotation.z=o-(x-a.a2)}update(t,e,n,i,s,o,a,l,c,h=null,u=0){this.t+=t;const f=this.root;f.position.set(e,0,n),o*=Zn,f.scale.setScalar(o);const d=this.u;this.flashT>0&&(this.flashT=Math.max(0,this.flashT-t));const m=this.flashT/this.flashDur;d.uFlash.value.setRGB(this.flashC[0]*m,this.flashC[1]*m,this.flashC[2]*m),this.pulseT>0&&(this.pulseT=Math.max(0,this.pulseT-t));const x=(l?2.4+Math.sin(this.t*14)*.7:a?1.9:1)+this.pulseT*4;d.uGlowM.value=we.uGlow.value*.9*x;const g=we.uNight.value;if(d.uRim.value.copy(this.rimColor).multiplyScalar((.24+g*.5)*(a?1.5:1)),this.ring.material.opacity=(.55+g*.45)*(a?1.4:1)*(.9+Math.sin(this.t*4)*.1),this.ring.visible=!this.dead,this.dead){this.dead=Math.min(1,this.dead+t/.7);const dt=this.dead*this.dead;this.rig.rotation.x=dt*1.45,this.rig.position.y=-dt*.15,this.jaw.rotation.z=-.6*La(this.dead);return}const p=Math.hypot(i,s);if(h!==null){const dt=Math.atan2(Math.sin(h-this.yaw),Math.cos(h-this.yaw));this.yaw+=dt*Me(a?24:16,t)}else if(p>.6){const dt=Math.atan2(-s,i),zt=Math.atan2(Math.sin(dt-this.yaw),Math.cos(dt-this.yaw));this.yaw+=zt*Me(a?18:9,t)}const b=Math.min(1,p/Math.max(o*5,.01)),S=Yt(u*b*.035,-.24,.24);this.roll+=(S-this.roll)*Me(7,t),t>0&&(this.accS+=((p-this.prevSp)/t-this.accS)*Me(10,t)),this.prevSp=p;let v=0,L=0;if(this.spinT>0){this.spinT=Math.max(0,this.spinT-t);const dt=1-this.spinT/this.spinDur;L=La(dt)*Math.PI*2,v=Math.sin(Math.PI*dt)}f.rotation.y=this.yaw+L,this.rig.rotation.x=this.roll;let T=0,M=0;if(this.stompT>0){this.stompT=Math.max(0,this.stompT-t);const dt=1-this.stompT/this.stompDur;dt<.68?T=Math.sin(dt/.68*Math.PI):M=Math.sin((dt-.68)/.32*Math.PI)}let A=0;if(this.breathT>0){this.breathT=Math.max(0,this.breathT-t);const dt=1-this.breathT/this.breathDur;A=Math.min(1,dt/.12,this.breathT/.12)}const y=p/Math.max(o,.01);this.runK+=(Math.min(1,y/4)-this.runK)*Me(8,t);const _=this.runK;let R,N;if(this.ik){const dt=this.ik,zt=dt.len,J=Math.min(1,y/12),rt=.62-.27*J-(a?.05:0),I=(.9+.4*J)*zt,At=Yt(y*rt/I,.9,a?3.2:2.5);this.freq+=(At-this.freq)*Me(6,t),this.stride+=(Math.min(y*rt/this.freq,1.45*zt)-this.stride)*Me(10,t);const nt=this.stride;this.phase+=this.freq*Math.PI*2*t,this.phase>Math.PI*128&&(this.phase-=Math.PI*128,this.lastHalf-=128);const xt=Math.floor(this.phase/Math.PI);xt!==this.lastHalf&&(this.lastHalf=xt,_>.25&&c&&T<.3&&c(xt%2===0?"l":"r",_)),R=Math.min(1,nt/(.6*zt));const ut=this.phase/Math.PI-xt,Ut=.1+(rt-.1)*J;N=.5+.5*Math.cos(Math.PI*2*(ut-Ut));const Mt=(.04+.1*_+(a?.08:0))*zt;this.rig.position.y=-Mt-(.045+.04*J)*zt*R*N+T*.55-M*.14;const C=(.1+.16*_)*zt*Math.min(1,nt/(.3*zt)),w=1-Math.min(1,T*1.5),V=(.02+.08*J)*nt,K=dt.fy-this.rig.position.y,tt=this.phase/(Math.PI*2);let $=this.gaitAt(tt-Math.floor(tt),nt,C,rt,.4);this.solveLeg(this.legL,this.shinL,this.footL,dt.fx+($.x-V)*w+T*.3,K+$.y*w+T*.8,$.p*w-T*.3),$=this.gaitAt(tt+.5-Math.floor(tt+.5),nt,C,rt,.4),this.solveLeg(this.legR,this.shinR,this.footR,dt.fx+($.x-V)*w+T*.15,K+$.y*w+T*.75,$.p*w-T*.2)}else{this.phase+=y/(2.6+y*.25)*Math.PI*2*t;const dt=Math.floor(this.phase/Math.PI);dt!==this.lastHalf&&(this.lastHalf=dt,_>.25&&c&&c(dt%2===0?"r":"l",_));const zt=Math.sin(this.phase)*(.5*_+(a?.18:0)),J=Math.cos(this.phase);this.legL.rotation.z=zt+T*.45,this.legR.rotation.z=-zt+T*.3,this.rig.position.y=-this.legLen*(1-Math.cos(zt))+T*.55-M*.06,this.legL.position.y=this.legY+Math.max(0,J)*.16*_,this.legR.position.y=this.legY+Math.max(0,-J)*.16*_,R=_,N=Math.abs(J)}const D=Math.sin(this.phase),U=Math.cos(this.phase);let H=0,z=0;if(this.biteT>0&&(this.biteT=Math.max(0,this.biteT-t),H=Math.sin(Math.PI*(1-this.biteT/.24))*.5),this.roarT>0){this.roarT=Math.max(0,this.roarT-t);const dt=1-this.roarT/this.roarDur;z=Math.min(1,dt/.15,this.roarT/.25),H=Math.max(H,z*(.8+Math.sin(this.t*40)*.05))}H=Math.max(H,A*(.72+Math.sin(this.t*50)*.04)),this.jaw.rotation.z=-H;const X=a?0:Yt(this.accS*.006,-.14,.1),B=.14*_+(a?.42:0)-z*.22+A*.14+M*.2+X;this.lean+=(B-this.lean)*Me(a?14:7,t);const Q=1-_,ot=R*(1-.5*_),mt=-D*.07*ot,Ot=U*.08*R,jt=N*.035*R;this.hips.rotation.z=-this.lean-jt,this.hips.rotation.x=mt,this.hips.rotation.y=Ot,this.hips.position.z=-D*.05*ot,this.hips.position.y=this.hipY+Math.sin(this.t*2.2)*.012*Q,this.head.rotation.z=this.lean*.45+jt*.8+z*.38-A*.3,this.head.rotation.y=-Ot*.7+Math.sin(this.t*.7)*.18*Q*(1-A)+Math.sin(this.t*18)*.05*A,this.head.rotation.x=-mt*.7+Math.sin(this.t*31)*.04*z;const Z=U*this.armK*(.35+.65*_)*R,at=z*.9-(a?.5:0)+T*.7-M*.4+v*.5-N*.05*R;this.armL.rotation.z=-Z+at,this.armR.rotation.z=Z+at;const St=Math.atan2(Math.sin(this.yaw-this.prevYaw),Math.cos(this.yaw-this.prevYaw));this.prevYaw=this.yaw;const st=this.tailTurn;st[0]+=(Yt(t>0?-St/t*.06:0,-.35,.35)-st[0])*Me(5,t),st[1]+=(st[0]-st[1])*Me(3.5,t),st[2]+=(st[1]-st[2])*Me(2.5,t);const It=this.t,Ft=R*(.5+.5*_);this.tail1.rotation.y=st[0]+Math.sin(this.phase)*.14*Ft+Math.sin(It*1.4)*.08*Q,this.tail2.rotation.y=st[1]*.9+Math.sin(this.phase-.7)*.2*Ft+Math.sin(It*1.4-.6)*.12*Q,this.tail3.rotation.y=st[2]*.8+Math.sin(this.phase-1.4)*.26*Ft+Math.sin(It*1.4-1.2)*.16*Q,this.tail1.rotation.z=-(.1*_+(a?.12:0))+this.lean*.35+jt*.6,this.tail2.rotation.z=-.05*_,this.tail1.rotation.y+=v*.5,this.tail2.rotation.y+=v*.45,this.tail3.rotation.y+=v*.4,this.tail1.rotation.z-=v*.25}}const ns=new Et,is=new Ie,ro=new P,oo=new P,ty=new P(0,1,0),eu=new Et().makeScale(0,0,0),nu=["cop","van","tank","heli"],iu=new Ke;class Ks{constructor(t,e,n,i,s){if(this.mesh=new $e(e,n,i),this.mesh.instanceMatrix.setUsage(ln),this.mesh.instanceColor=new je(new Float32Array(i*3).fill(1),3),s){const o=new ht(s);for(let a=0;a<i;a++)this.mesh.instanceColor.setXYZ(a,o.r,o.g,o.b)}this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=i;for(let o=0;o<i;o++)this.mesh.setMatrixAt(o,eu);t.add(this.mesh),this.free=Array.from({length:i},(o,a)=>i-1-a)}take(){return this.free.length?this.free.pop():-1}give(t){this.mesh.setMatrixAt(t,eu),this.free.push(t),this.mesh.instanceMatrix.needsUpdate=!0}}class ey{constructor(t,e,n){this.pools={cop:new Ks(t,e.car_police,n,10),van:new Ks(t,e.car_van,n,4,2372715),tank:new Ks(t,e.enemy_tank,n,4),heli:new Ks(t,e.enemy_heli,n,4)},this.rotors=new Ks(t,e.enemy_heli_rotor,n,4),this.shots=[];const i=new Bo(1,1,18,1,!0).translate(0,-.5,0).rotateX(-Math.PI/2),s=new be({color:16774095,transparent:!0,opacity:.13,blending:Qn,depthWrite:!1,side:on}),o=new be({color:16774095,transparent:!0,opacity:.3,blending:Qn,depthWrite:!1}),a=new Co(1,24).rotateX(-Math.PI/2);this.beams=[];for(let h=0;h<4;h++){const u=new ie(i,s),f=new ie(a,o);u.visible=f.visible=!1,u.renderOrder=f.renderOrder=4,u.frustumCulled=f.frustumCulled=!1,t.add(u,f),this.beams.push({beam:u,spot:f})}this.list=[],this.warns=[];const l=new Go(.86,1,40).rotateX(-Math.PI/2),c=new Co(1,40).rotateX(-Math.PI/2);for(let h=0;h<10;h++){const u=new ie(l,new be({color:16722458,transparent:!0,opacity:.9,depthWrite:!1})),f=new ie(c,new be({color:16722458,transparent:!0,opacity:.32,depthWrite:!1}));u.visible=f.visible=!1,u.renderOrder=f.renderOrder=3,t.add(u,f),this.warns.push({ring:u,disc:f,on:!1,t:0,T:1,x:0,z:0,r:1})}this.spawnT=0}reset(){for(const t of this.list)this.pools[t.type].give(t.i),t.type==="heli"&&this.rotors.give(t.i);this.shots.length=0,this.list=[];for(const t of this.warns)t.on=!1,t.ring.visible=t.disc.visible=!1;this.spawnT=2}count(t){let e=0;for(const n of this.list)n.type===t&&!n.dead&&e++;return e}spawn(t,e,n=1){const i=this.pools[t].take();if(i<0)return;const{cell:s,half:o,bound:a}=ce;let l=0,c=0;for(let f=0;f<16;f++){const d=Math.random()*Math.PI*2,m=q(45,65);if(l=e.x+Math.cos(d)*m,c=e.z+Math.sin(d)*m,Math.random()<.5?l=Math.round((l+o)/s)*s-o:c=Math.round((c+o)/s)*s-o,Math.abs(l)<a-2&&Math.abs(c)<a-2)break}l=Yt(l,-a+2,a-2),c=Yt(c,-a+2,a-2);const h=En[t],u=h.hp*n;this.list.push({type:t,i,x:l,z:c,vx:0,vz:0,yaw:0,hp:u,max:u,r:h.r,cool:.5,fireT:q(1.5,3),stuck:0,dead:!1,alt:14,orb:Math.random()*Math.PI*2,odir:Math.random()<.5?-1:1,rot:0,tilt:0})}kill(t){t.dead||(t.dead=!0,this.pools[t.type].give(t.i),t.type==="heli"&&this.rotors.give(t.i))}update(t,e){const n=e.ball;if(e.state==="play"&&(this.spawnT-=t,this.spawnT<=0)){this.spawnT=1.1;for(const i of nu)if(!(i==="heli"&&!e.world.cityDef.heli)&&this.count(i)<En[i+"s"][e.stars]){this.spawn(i,n,e.chaos.threatHp());break}}for(const i of this.list){if(i.dead)continue;if(i.type==="heli"){this.updateHeli(i,t,e);continue}const s=En[i.type],o=n.x+n.vx*.45,a=n.z+n.vz*.45,l=o-i.x,c=a-i.z,h=Math.hypot(l,c)||1,u=l/h,f=c/h;let d=e.state==="play"?s.speed:0;i.stun>0&&(i.stun-=t,d=0),i.type==="tank"&&h<20&&(d=0);const m=u*d-i.vx,x=f*d-i.vz,g=Math.hypot(m,x),p=s.accel*t;g>p?(i.vx+=m/g*p,i.vz+=x/g*p):(i.vx+=m,i.vz+=x),i.x+=i.vx*t,i.z+=i.vz*t,this.collideBuildings(i,e.world),i.x=Yt(i.x,-ce.bound,ce.bound),i.z=Yt(i.z,-ce.bound,ce.bound);const b=Math.hypot(i.vx,i.vz);if(i.stun>0?i.yaw+=t*9:i.type==="tank"&&b<1?i.yaw=Math.atan2(-f,u):b>.5&&(i.yaw=Math.atan2(-i.vz,i.vx)),i.cool-=t,i.type!=="tank"&&!(i.stun>0)&&b<2.5&&h>14&&e.state==="play"){if(i.stuck+=t,i.stuck>2.5){this.kill(i);continue}}else i.stuck=0;i.type==="tank"&&e.state==="play"&&!(i.stun>0)&&(i.fireT-=t,i.fireT<=0&&h<s.range&&(i.fireT=s.fireEvery,this.fire(n,e)))}for(let i=0;i<this.list.length;i++){const s=this.list[i];if(!s.dead)for(let o=i+1;o<this.list.length;o++){const a=this.list[o];if(a.dead)continue;const l=a.x-s.x,c=a.z-s.z,h=s.r+a.r,u=l*l+c*c;if(u<h*h&&u>1e-6){const f=Math.sqrt(u),d=(h-f)/2;s.x-=l/f*d,s.z-=c/f*d,a.x+=l/f*d,a.z+=c/f*d}}}for(const i of this.list)i.dead||this.write(i);this.updateBeams(t,e),this.list=this.list.filter(i=>!i.dead);for(const i of nu)this.pools[i].mesh.instanceMatrix.needsUpdate=!0;this.rotors.mesh.instanceMatrix.needsUpdate=!0;for(let i=this.shots.length-1;i>=0;i--){const s=this.shots[i];s.t+=t;const o=Math.min(1,s.t/s.T),a=s.x0+(s.x1-s.x0)*o,l=s.z0+(s.z1-s.z0)*o,c=s.y0*(1-o)+.5*o+Math.sin(Math.PI*o)*3;e.world.fire.spawn(a,c,l,.45,q(-.5,.5),q(0,1),q(-.5,.5),1,.3,[1.6,.7,.2]),o>=1&&this.shots.splice(i,1)}for(const i of this.warns){if(!i.on)continue;i.t+=t;const s=Math.min(1,i.t/i.T);i.disc.scale.setScalar(Math.max(.01,i.r*s)),i.ring.material.opacity=.55+.45*Math.abs(Math.sin(i.t*14)),s>=1&&(i.on=!1,i.ring.visible=i.disc.visible=!1,e.chaos.shellHit(i.x,i.z,i.r))}}fire(t,e,n=!1){const i=this.warns.find(o=>!o.on);if(!i)return null;const s=En.shell.warn;return i.on=!0,i.t=0,i.T=s,i.r=En.shell.radius,i.x=t.x+t.vx*s*.7,i.z=t.z+t.vz*s*.7,i.ring.position.set(i.x,.14,i.z),i.disc.position.set(i.x,.12,i.z),i.ring.scale.setScalar(i.r),i.disc.scale.setScalar(.01),i.ring.visible=i.disc.visible=!0,n||e.sound.cannon(),i}updateHeli(t,e,n){const i=n.ball,s=En.heli,o=n.state==="play";let a=o?s.speed:0;t.stun>0&&(t.stun-=e,a=0),t.orb+=e*.45*t.odir;const l=16+i.r*2,c=i.x+Math.cos(t.orb)*l,h=i.z+Math.sin(t.orb)*l,u=c-t.x,f=h-t.z,d=Math.hypot(u,f)||1,m=u/d*a*Math.min(1,d/6)-t.vx,x=f/d*a*Math.min(1,d/6)-t.vz,g=Math.hypot(m,x),p=s.accel*e,b=g>p?p/g:1;t.vx+=m*b,t.vz+=x*b,t.x=Yt(t.x+t.vx*e,-ce.bound-20,ce.bound+20),t.z=Yt(t.z+t.vz*e,-ce.bound-20,ce.bound+20);const S=(i.rVis||i.r)*Zn,v=t.stun>0?Math.max(3,S*1.2):Math.max(7,S*2.3);t.alt+=(v-t.alt)*Me(1.5,e);const L=Math.hypot(i.x-t.x,i.z-t.z);t.yaw=t.stun>0?t.yaw+e*7:Math.atan2(-(i.z-t.z),i.x-t.x);const T=Math.hypot(t.vx,t.vz);if(t.tilt+=(Math.min(.35,T*.02)-t.tilt)*Me(3,e),t.rot+=e*32,t.cool-=e,o&&!(t.stun>0)&&(t.fireT-=e,t.fireT<=0&&L<s.range)){t.fireT=s.fireEvery;const M=this.fire(i,n,!0);M&&(this.shots.push({x0:t.x,y0:t.alt-.8,z0:t.z,x1:M.x,z1:M.z,t:0,T:M.T}),n.sound.missile())}}collideBuildings(t,e){const n=e.query(t.x,t.z,t.r+.5);for(const i of n){if(i.t!=="b")continue;const s=i.w/2,o=i.d/2,a=Yt(t.x,i.x-s,i.x+s),l=Yt(t.z,i.z-o,i.z+o);let c=t.x-a,h=t.z-l;const u=c*c+h*h;if(u>=t.r*t.r)continue;let f;if(u>1e-8){const m=Math.sqrt(u);c/=m,h/=m,f=t.r-m}else{const m=s-Math.abs(t.x-i.x),x=o-Math.abs(t.z-i.z);m<x?(c=Math.sign(t.x-i.x)||1,h=0,f=m+t.r):(c=0,h=Math.sign(t.z-i.z)||1,f=x+t.r)}t.x+=c*f,t.z+=h*f;const d=t.vx*c+t.vz*h;d<0&&(t.vx-=c*d,t.vz-=h*d)}}updateBeams(t,e){const n=e.ball;let i=0;this.beamT=(this.beamT||0)+t;const s=this.beamT;for(const o of this.list){if(o.dead||o.type!=="heli"||i>=this.beams.length)continue;const{beam:a,spot:l}=this.beams[i++],c=o.x+Math.cos(-o.yaw)*1.2,h=o.z+Math.sin(-o.yaw)*1.2,u=o.alt-.8,f=n.x+Math.sin(s*1.7+o.i)*n.r*.6,d=n.z+Math.cos(s*1.3+o.i)*n.r*.6,m=Math.hypot(f-c,u,d-h),x=Math.max(1.6,n.r*.9);a.position.set(c,u,h),a.scale.set(x,x,m),a.lookAt(f,0,d),a.visible=!(o.stun>0),l.position.set(f,.07,d),l.scale.setScalar(x*1.1),l.visible=a.visible}for(;i<this.beams.length;i++)this.beams[i].beam.visible=this.beams[i].spot.visible=!1}write(t){if(t.type==="heli"){is.setFromEuler(iu.set(0,t.yaw,-t.tilt,"YXZ")),ns.compose(ro.set(t.x,t.alt,t.z),is,oo.set(1,1,1)),this.pools.heli.mesh.setMatrixAt(t.i,ns),is.setFromEuler(iu.set(0,t.rot,0)),ns.compose(ro.set(t.x,t.alt+1.05,t.z),is,oo.set(1,1,1)),this.rotors.mesh.setMatrixAt(t.i,ns);return}ro.set(t.x,0,t.z),is.setFromAxisAngle(ty,t.yaw),oo.setScalar(1),ns.compose(ro,is,oo),this.pools[t.type].mesh.setMatrixAt(t.i,ns)}}const ny=["","POLICE ARE COMING","MORE COPS!","SWAT INCOMING","TANKS DEPLOYED!","THE ARMY IS HERE!"];class iy{constructor(t){this.g=t,this.enemies=new ey(t.scene,t.world.geos,t.world.kitMat),t.world.onFallImpact=(e,n,i)=>this.fallImpact(e,n,i),this.booms=[],this.hp=100,this.maxHp=100,this.rage=0,this.rampageT=0,this.rampageDur=xn.time}reset(){const t=this.g;this.enemies.reset(),this.maxHp=t.stats.maxHp,this.hp=this.maxHp,this.heat=0,this.stars=0,this.rage=0,this.iframes=0,this.calm=99,this.booms.length=0,this.cops=0,this.wrecked=!1,this.sirenT=0,this.fastStats={...t.stats,speedMult:t.stats.speedMult*xn.speed},this.rampages=0,this.rageCool=0,t.stars=0,t.ui.stars(0),this.endRampage(),this.rageCool=0}threatHp(){return Math.max(1,Math.pow(this.g.ball.power/8,.8))}threatDmg(){const t=this.g.save.rounds,e=t<2?.6:t<3?.8:1;return(1+.035*(this.g.ball.level-1)+.1*this.stars)*e}get rampaging(){return this.rampageT>0}stepStats(){return this.rampaging?this.fastStats:this.g.stats}step(t){const e=this.g,n=e.ball;this.rampageT>0?(this.rampageT-=t,this.rage=xn.max*Math.max(0,Math.min(1,this.rampageT/this.rampageDur)),Math.random()<.7&&e.world.fire.spawn(n.x-n.vx*.03,n.r*.6,n.z-n.vz*.03,n.r*.42,0,.6,0,1,.35,[2.4,1,.3]),this.rampageT<=0&&this.endRampage()):this.rage>0&&e.time-e.lastSmash>1.5&&(this.rage=Math.max(0,this.rage-xn.idleDecay*t)),this.iframes-=t,this.rageCool>0&&(this.rageCool-=t),this.calm+=t,e.state==="play"&&this.calm>Fi.regenDelay&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+Fi.regen*e.skills.regenMult*t)),this.enemies.update(t,e),(e.state==="play"||e.state==="end")&&this.collideEnemies();for(let i=this.booms.length-1;i>=0;i--){const s=this.booms[i];s.t-=t,s.t<=0&&(this.booms.splice(i,1),this.explode(s.x,s.z,s.r,s.p,s.ballDmg))}this.stars>0&&e.state==="play"&&(this.sirenT-=t,this.sirenT<=0&&(this.sirenT=2.8,e.sound.siren()))}onReward(t){const e=this.g;this.heat+=t;let n=0;for(;n<5&&this.heat>=En.stars[n];)n++;if(n>this.stars&&(this.stars=n,e.stars=n,e.ui.stars(n,!0),e.ui.banner("★".repeat(n),Y(ny[n]),!0),e.sound.siren()),!this.rampaging&&this.rageCool<=0){const i=Math.pow(.45,this.rampages);this.rage=Math.min(xn.max,this.rage+(1.5+Math.sqrt(t)*.65)*e.skills.rageMult*i),this.rage>=xn.max&&this.startRampage()}}startRampage(){const t=this.g,e=t.ball;this.rampageDur=xn.time+t.skills.rampageBonus,this.rampages++,this.rampageT=this.rampageDur,e.rampage=!0,e.setRMul(xn.size),t.ui.rampage(!0),t.ui.banner(Y("RAMPAGE!"),Y("Unstoppable for 7 seconds"),!0),t.sound.rampageStart(),e.monster&&(e.monster.roar(1.2),t.sound.roar(1.3)),t.sound.setTempo(165),t.slowmo=Math.max(t.slowmo,.25),t.rig.kick(1),t.rig.shake(.4),t.world.rings.spawn(e.x,e.z,e.r,e.r*7,16752704,.6)}endRampage(){const t=this.g;this.rampageT>0&&(this.rageCool=10),this.rampageT=0,this.rage=0,t.ball.rampage&&t.ball.setRMul(1),t.ball.rampage=!1,t.ui.rampage(!1),t.sound.setTempo(128)}hurt(t){const e=this.g;t<=0||this.rampaging||this.iframes>0||e.state!=="play"||(this.hp-=t,this.iframes=Fi.iframes,this.calm=0,e.ui.hurt(),e.sound.hurt(),e.ball.monster&&e.ball.monster.flash(1,.12,.05,.35),e.rig.shake(.35),this.hp<=0&&(this.hp=0,this.wreck()))}wreck(){const t=this.g,e=t.ball;this.wrecked=!0,e.monster&&e.monster.fall(),t.world.explosion(e.x,e.z,9),t.sound.explode(1),t.rig.shake(1),t.slowmo=1.2,t.ui.banner(Y("WRECKED!"),Y("Buy ARMOR to survive longer")),t.endRound("wrecked")}queueBoom(t,e,n,i,s=.12,o=8){this.booms.push({x:t,z:e,r:n,p:i,t:s,ballDmg:o})}explode(t,e,n,i,s=8,o=!0){const a=this.g,l=a.world;l.explosion(t,e,n),a.sound.explode(Math.min(1,n/10)),a.rig.shake(Math.min(.8,.2+n*.04));for(const u of[...l.query(t,e,n+1)])if(u.alive)if(u.t==="b"){const f=Yt(t,u.x-u.w/2,u.x+u.w/2),d=Yt(e,u.z-u.d/2,u.z+u.d/2),m=Math.hypot(t-f,e-d);m<=n&&a.applyBuildingDamage(u,i*(1-.5*m/n),f,d,u.x-t,u.z-e)}else Math.hypot(u.x-t,u.z-e)<n+u.r&&a.destroyStatic(u,u.x-t,u.z-e);for(const u of l.cars.list)u.alive&&Math.hypot(u.x-t,u.z-e)<n+u.hw&&a.destroyCar(u,u.x-t,u.z-e,12);for(const u of this.enemies.list)u.dead||Math.hypot(u.x-t,u.z-e)>n+u.r||(u.hp-=i*.6,u.hp<=0&&this.killEnemy(u,u.x-t,u.z-e));const c=a.ball,h=Math.hypot(c.x-t,c.z-e);if(o&&h<n+c.r){this.hurt(s);const u=(1-h/(n+c.r))*16+4;c.vx+=(c.x-t)/(h||1)*u,c.vz+=(c.z-e)/(h||1)*u}}shellHit(t,e,n){this.explode(t,e,n,70,En.shell.dmg*this.threatDmg())}fallImpact(t,e,n){const i=this.g,s=i.world,o=s.fallenBox(t,e,n),a=t.kind==="boss";i.sound.explode(a?1:.8),i.rig.shake(a?1:.6),(a||t.h>24)&&(i.slowmo=Math.max(i.slowmo,a?1.4:.4)),i.popText(o.x,3,o.z,Y(a?"MEGA CRUSH!":"TIMBER!"),!0);const l=Math.max(60,(a?3e3:t.hp)*.7),c=o.x-o.w/2,h=o.x+o.w/2,u=o.z-o.d/2,f=o.z+o.d/2;for(const d of[...s.query(o.x,o.z,Math.max(o.w,o.d)/2+1)])if(d.alive)if(d.t==="b"){if(d.x+d.w/2<c||d.x-d.w/2>h||d.z+d.d/2<u||d.z-d.d/2>f)continue;i.applyBuildingDamage(d,l,Yt(d.x,c,h),Yt(d.z,u,f),e,n)}else{if(d.x<c-d.r||d.x>h+d.r||d.z<u-d.r||d.z>f+d.r)continue;i.destroyStatic(d,e,n)}for(const d of s.cars.list)d.alive&&d.x>c-1&&d.x<h+1&&d.z>u-1&&d.z<f+1&&i.destroyCar(d,e,n,10);for(const d of this.enemies.list)!d.dead&&d.x>c-d.r&&d.x<h+d.r&&d.z>u-d.r&&d.z<f+d.r&&this.killEnemy(d,e,n)}collideEnemies(){const t=this.g,e=t.ball;for(const n of this.enemies.list){if(n.dead)continue;const i=e.x-n.x,s=e.z-n.z,o=e.r+n.r,a=i*i+s*s;if(a>=o*o)continue;const l=Math.sqrt(a)||1,c=i/l,h=s/l;if(this.rampaging){this.killEnemy(n,-c,-h);continue}if(n.cool<=0){const f=-((e.vx-n.vx)*c+(e.vz-n.vz)*h),d=t.damage(Math.max(f,4));if(d>=n.hp){this.killEnemy(n,-c,-h);continue}n.hp-=d,n.cool=.9,this.hurt(En[n.type].dmg*this.threatDmg()),t.sound.clank(),t.world.spark(n.x+c*n.r,.8,n.z+h*n.r,6,.7),e.vx+=c*11,e.vz+=h*11,n.vx-=c*9,n.vz-=h*9}const u=o-l;e.x+=c*u*.6,e.z+=h*u*.6,n.x-=c*u*.4,n.z-=h*u*.4}}killEnemy(t,e,n){if(t.dead)return;const i=this.g,s=En[t.type];if(this.enemies.kill(t),this.cops++,i.missions.add("cops"),t.type==="heli"){const o=i.world;o.explosion(t.x,t.z,5,t.alt-1.5);for(let a=0;a<10;a++)o.debris.spawn(t.x,t.alt,t.z,(e||0)*6+(Math.random()-.5)*10,Math.random()*6,(n||0)*6+(Math.random()-.5)*10,.6+Math.random()*.8,.3+Math.random()*.4,.5+Math.random()*.6,.12,.17,.3,12);this.queueBoom(t.x,t.z,6,160,.45,0),i.popText(t.x,4,t.z,Y("CHOPPER DOWN!"),!0),i.addTime(1.5)}else if(t.type==="tank")this.queueBoom(t.x,t.z,8,220,.02,0),i.popText(t.x,3,t.z,Y("TANK DESTROYED!"),!0),i.addTime(2);else{const o=t.type==="cop"?"car_police":"car_van";i.world.launchCar({type:o,x:t.x,z:t.z,color:t.type==="van"?2372715:16777215},e||1,n||0,16),i.popText(t.x,2,t.z,t.type==="cop"?Y("COP DOWN!"):Y("SWAT DOWN!"),!0),i.sound.boom(.45),i.addTime(.7)}i.rig.shake(.25),i.reward(s.value,t.x,2,t.z,.5)}}const Vn=(r,t,e)=>r-t*(e-1),Gn={breath:{kind:"active",icon:"fire",name:"FIRE BREATH",max:5,cd:r=>Vn(6,.6,r),desc:r=>r===1?Y("Torch everything in front of you"):Y("Longer, hotter flames · every {0}s",Vn(6,.6,r).toFixed(1))},spin:{kind:"active",icon:"tail",name:"TAIL SPIN",max:5,cd:r=>Vn(7,.7,r),desc:r=>r===1?Y("Whirl your tail, smash all around you"):Y("Wider, harder spin · every {0}s",Vn(7,.7,r).toFixed(1))},quake:{kind:"active",icon:"stomp",name:"QUAKE STOMP",max:5,cd:r=>Vn(9,.9,r),desc:r=>r===1?Y("Leap and slam: the shockwave flips cars"):Y("Bigger quake · every {0}s",Vn(9,.9,r).toFixed(1))},missiles:{kind:"active",icon:"missile",name:"SPINE MISSILES",max:5,cd:r=>Vn(6.5,.6,r),desc:r=>r===1?Y("Your back spines fire homing missiles"):Y("{0} missiles · bigger blasts",1+r)},roar:{kind:"active",icon:"roar",name:"THUNDER ROAR",max:5,cd:r=>Vn(11,1,r),desc:r=>r===1?Y("Roar blasts cops away and stuns tanks"):Y("Wider, deadlier roar · every {0}s",Vn(11,1,r))},hide:{kind:"passive",icon:"hide",name:"THICK HIDE",max:5,desc:()=>Y("+25% armor, armor regrows faster")},stride:{kind:"passive",icon:"stride",name:"BIG STRIDES",max:5,desc:()=>Y("+10% move speed")},horns:{kind:"passive",icon:"horns",name:"RAM HORNS",max:5,desc:()=>Y("Dash recharges faster, +20% dash damage")},claws:{kind:"passive",icon:"claws",name:"MIGHTY CLAWS",max:5,desc:()=>Y("+18% smash damage (powers too)")},hunger:{kind:"passive",icon:"hunger",name:"HUNGER",max:5,desc:()=>Y("Grow 20% faster")},rage:{kind:"passive",icon:"rage",name:"RAGE GLAND",max:3,desc:()=>Y("Rampage fills 35% faster, lasts +1.5s")},gold:{kind:"passive",icon:"gold",name:"GOLDEN CLAWS",max:5,desc:()=>Y("+15% cash")}},su={snack:{kind:"extra",icon:"snack",name:"SNACK BREAK",desc:()=>Y("+6 seconds on the clock")},loot:{kind:"extra",icon:"loot",name:"LOOT PILE",desc:()=>Y("Instant cash bonus")}},ao=16,ru=new Et,ou=new Ie,sy=new P,ry=new P,oy=new Ke,au=new Et().makeScale(0,0,0),ay=[1.25,.42,.08],lu=[1.5,.85,.22];class ly{constructor(t){this.g=t;const e=new be({color:new ht(3.2,1.5,.4)});this.mesh=new $e(new lc(1,0),e,ao),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ln),t.scene.add(this.mesh),this.missiles=[],this.reset()}reset(){this.lv={},this.cd={},this.flash={},this.queue=0,this.fx=[],this.breath=null,this.missiles.length=0;for(let t=0;t<ao;t++)this.mesh.setMatrixAt(t,au);this.mesh.instanceMatrix.needsUpdate=!0}level(t){return this.lv[t]||0}get xpMult(){return 1+.2*this.level("hunger")}get powerMult(){return 1+.18*this.level("claws")}get rageMult(){return 1+.35*this.level("rage")}get rampageBonus(){return 1.5*this.level("rage")}get regenMult(){return 1+.4*this.level("hide")}apply(t){return{...t,speedMult:t.speedMult*(1+.1*this.level("stride")),dashMult:t.dashMult*(1+.2*this.level("horns")),dashCooldown:t.dashCooldown*Math.pow(.86,this.level("horns")),cashMult:t.cashMult*(1+.15*this.level("gold")),maxHp:t.maxHp*(1+.25*this.level("hide"))}}offer(){const t=Object.keys(Gn).filter(o=>this.level(o)<Gn[o].max),e=Object.keys(this.lv).filter(o=>Gn[o].kind==="active").length,n=o=>{let a=this.level(o)?1.5:1;return Gn[o].kind==="active"&&(a*=e<2?2.2:e>=3&&!this.level(o)?.5:1),a},i=[],s=t.slice();if(e===0){const o=s.filter(a=>Gn[a].kind==="active");for(let a=0;a<2&&o.length;a++){const l=o.splice(Math.floor(Math.random()*o.length),1)[0];i.push(l),s.splice(s.indexOf(l),1)}}for(;i.length<3&&s.length;){const o=s.reduce((c,h)=>c+n(h),0);let a=Math.random()*o,l=0;for(;l<s.length-1&&(a-=n(s[l]),!(a<=0));l++);i.push(s.splice(l,1)[0])}for(const o of["snack","loot"])i.length<3&&i.push(o);return i.sort(()=>Math.random()-.5).map(o=>this.card(o))}card(t){const e=Gn[t]||su[t],n=this.level(t);return{id:t,icon:e.icon,name:Y(e.name),kind:e.kind,lv:n,max:e.max||0,desc:e.desc(n+1)}}take(t){const e=this.g;if(su[t]){if(t==="snack")e.addTime(6,!0);else{const n=Math.max(50,Math.round(e.cash*.25));e.cash+=n,e.popText(e.ball.x,e.ball.r*3,e.ball.z,`+$${n}`,!0)}return}this.lv[t]=this.level(t)+1,Gn[t].kind==="active"&&(this.cd[t]=Math.min(this.cd[t]??.5,.5))}hud(){const t=[];for(const e of Object.keys(this.lv)){const n=Gn[e],i=n.kind==="active"?Yt((this.cd[e]||0)/n.cd(this.lv[e]),0,1):0;t.push({id:e,icon:n.icon,lv:this.lv[e],kind:n.kind,cd:i,flash:this.flash[e]||0})}return t}update(t){const e=this.g;for(const n of Object.keys(this.flash))this.flash[n]=Math.max(0,this.flash[n]-t);for(let n=this.fx.length-1;n>=0;n--){const i=this.fx[n];i.t-=t,i.t<=0&&(this.fx.splice(n,1),(e.state==="play"||e.state==="end")&&i.fn())}if(this.updateBreath(t),this.updateMissiles(t),e.state==="play")for(const n of Object.keys(this.lv)){const i=Gn[n];i.kind==="active"&&(this.cd[n]=(this.cd[n]??0)-t,!(this.cd[n]>0||!this.ready(n))&&(this.cd[n]=i.cd(this.lv[n]),this.flash[n]=.35,this.cast(n,this.lv[n])))}}after(t,e){this.fx.push({t,fn:e})}facing(){const t=this.g.ball,e=t.monster;if(e)return[Math.cos(e.yaw),-Math.sin(e.yaw)];const n=t.speed;return n>.5?[t.vx/n,t.vz/n]:[0,-1]}range(t,e){const n=this.g.ball.r;switch(t){case"breath":return n*(4.5+.7*e)+2;case"spin":return n*(2.4+.35*e)+1;case"quake":return n*(3.2+.6*e)+2;case"missiles":return n*9+14;default:return n*(5+.8*e)+5}}ready(t){const e=this.g,n=e.ball,i=this.lv[t],s=this.range(t,i);if(t==="missiles")return this.targets(1,s).length>0;if(t==="roar"){for(const o of e.chaos.enemies.list)if(!o.dead&&Math.hypot(o.x-n.x,o.z-n.z)<s)return!0;return this.anyIn(n.x,n.z,s*.55)}if(t==="breath"){const[o,a]=this.facing();return this.anyIn(n.x+o*n.r*.5,n.z+a*n.r*.5,s,[o,a,.82])}return this.anyIn(n.x,n.z,t==="quake"?s*.8:s)}anyIn(t,e,n,i=null){const s=this.g,o=(a,l,c)=>!i||c<1||(a*i[0]+l*i[1])/c>=i[2];for(const a of s.world.query(t,e,n)){const l=a.t==="b"?Yt(t,a.x-a.w/2,a.x+a.w/2):a.x,c=a.t==="b"?Yt(e,a.z-a.d/2,a.z+a.d/2):a.z,h=Math.hypot(l-t,c-e);if(h<n&&o(l-t,c-e,h))return!0}for(const a of s.world.cars.list){if(!a.alive)continue;const l=Math.hypot(a.x-t,a.z-e);if(l<n&&o(a.x-t,a.z-e,l))return!0}for(const a of s.chaos.enemies.list){if(a.dead)continue;const l=Math.hypot(a.x-t,a.z-e);if(l<n&&o(a.x-t,a.z-e,l))return!0}return!1}hitArea(t,e,n,i,s={}){const o=this.g,a=o.world,l=s.edge??.3,c=s.cone,h=(u,f,d)=>!c||d<1||(u*c[0]+f*c[1])/d>=c[2];for(const u of[...a.query(t,e,n+1)])if(u.alive)if(u.t==="b"){const f=Yt(t,u.x-u.w/2,u.x+u.w/2),d=Yt(e,u.z-u.d/2,u.z+u.d/2),m=Math.hypot(f-t,d-e);if(m>n||!h(f-t,d-e,m))continue;const x=u.kind==="boss"?.25:1;o.applyBuildingDamage(u,i*x*(1-l*m/n),f,d,u.x-t,u.z-e)}else{const f=Math.hypot(u.x-t,u.z-e);if(f>n+u.r||!h(u.x-t,u.z-e,f))continue;o.destroyStatic(u,u.x-t,u.z-e)}for(const u of a.cars.list){if(!u.alive)continue;const f=Math.hypot(u.x-t,u.z-e);f>n+u.hw||!h(u.x-t,u.z-e,f)||o.destroyCar(u,u.x-t||1,u.z-e,s.carSpeed??12)}if(s.enemyMul!==0)for(const u of o.chaos.enemies.list){if(u.dead)continue;const f=u.x-t,d=u.z-e,m=Math.hypot(f,d)||1;if(!(m>n+u.r||!h(f,d,m))){if(u.hp-=i*(s.enemyMul??1)*(1-l*Math.min(1,m/n)),u.hp<=0){o.chaos.killEnemy(u,f/m,d/m);continue}s.knock&&(u.vx+=f/m*s.knock,u.vz+=d/m*s.knock),s.stun&&(u.stun=Math.max(u.stun||0,s.stun))}}}cast(t,e){const n=this.g,i=n.ball,s=n.world,o=i.monster,a=i.power*this.powerMult*(n.stats.powerMult||1),l=this.range(t,e);if(t==="breath")this.breath={t:0,T:.75,R:l,dmg:a*(.55+.2*e),next:.1},o&&o.breath(.75),n.sound.breath();else if(t==="spin")o&&o.spin(.5),n.sound.whoosh(),this.after(.22,()=>{s.rings.spawn(i.x,i.z,i.r,l*1.15,16773832,.4);for(let c=0;c<12;c++){const h=c/12*Math.PI*2;s.puffs.spawn(i.x+Math.cos(h)*l*.7,.4,i.z+Math.sin(h)*l*.7,i.r*.5,Math.cos(h)*4,.8,Math.sin(h)*4,.9,.6)}this.hitArea(i.x,i.z,l,a*(1.3+.45*e),{edge:.2,carSpeed:16,enemyMul:1.2,knock:10}),n.rig.shake(.3),n.sound.boom(.5)});else if(t==="quake")o&&o.stomp(.5),this.after(.34,()=>{s.rings.spawn(i.x,i.z,i.r*.6,l*1.2,16765834,.6),s.rings.spawn(i.x,i.z,i.r*.3,l*.75,16777215,.35);for(let c=0;c<18;c++){const h=c/18*Math.PI*2,u=q(.6,1);s.puffs.spawn(i.x+Math.cos(h)*i.r*1.2,.3,i.z+Math.sin(h)*i.r*1.2,i.r*.7*u,Math.cos(h)*l*.9,1.2,Math.sin(h)*l*.9,.88,.8)}this.hitArea(i.x,i.z,l,a*(1.2+.4*e),{edge:.5,carSpeed:20,enemyMul:1,knock:14}),n.rig.shake(.75),n.rig.kick(.4),n.hitstop=Math.max(n.hitstop,.05),n.sound.boom(1),n.sound.stomp(1)});else if(t==="missiles"){const c=1+e,h=this.targets(c,l);o&&o.pulse(.6);for(let u=0;u<c&&h.length;u++){const f=h[u%h.length];this.after(u*.09,()=>this.launch(f,e,a))}}else t==="roar"&&(o&&o.roar(.95),n.sound.roar(.9+Math.min(i.r,8)*.06),this.after(.18,()=>{s.rings.spawn(i.x,i.z,i.r,l,10479871,.55),s.rings.spawn(i.x,i.z,i.r*.5,l*.65,16777215,.35),s.spark(i.x,i.r*2,i.z,18,1.4),n.rig.shake(.5);for(const c of n.chaos.enemies.list){if(c.dead)continue;const h=c.x-i.x,u=c.z-i.z,f=Math.hypot(h,u)||1;f>l+c.r||(c.hp-=a*(1.6+.6*e),c.hp<=0?n.chaos.killEnemy(c,h/f,u/f):(c.stun=Math.max(c.stun||0,1.5+.3*e),c.vx+=h/f*16,c.vz+=u/f*16))}this.hitArea(i.x,i.z,l*.6,a*(.4+.15*e),{edge:.6,carSpeed:14,enemyMul:0})}))}updateBreath(t){const e=this.breath;if(!e)return;const n=this.g,i=n.ball;if(e.t+=t,e.t>=e.T||n.state==="results"){this.breath=null;return}const[s,o]=this.facing(),a=i.rVis*Zn,l=i.x+s*1.25*a,c=i.z+o*1.25*a,h=2.25*a,u=.42,f=e.R/u;for(let d=0;d<7;d++){const m=q(-.38,.38),x=Math.cos(m),g=Math.sin(m),p=s*x-o*g,b=o*x+s*g,S=q(.75,1.05);n.world.fire.spawn(l,h,c,a*q(.13,.24),p*f*S,-h/u*q(.55,.9),b*f*S,1,u*q(.8,1.1),d%4?ay:lu)}Math.random()<.5&&n.world.puffs.spawn(l+s*e.R*.6,1,c+o*e.R*.6,a*.5,s*2,2.5,o*2,.4,1.1,[.3,.27,.26]),e.t>=e.next&&(e.next+=.18,this.hitArea(i.x+s*i.r*.5,i.z+o*i.r*.5,e.R,e.dmg,{cone:[s,o,.82],edge:.3,carSpeed:10,enemyMul:.8}))}targets(t,e){const n=this.g,i=n.ball,s=i.r*2.2+2,o=[],a=(c,h)=>{const u=Math.hypot(c-i.x,h-i.z);return u>s&&u<e?u:-1},l=[];for(const c of n.chaos.enemies.list){if(c.dead)continue;const h=a(c.x,c.z);h>0&&l.push([h,{obj:c,enemy:!0}])}l.sort((c,h)=>c[0]-h[0]);for(const[,c]of l)o.length<t&&o.push(c);if(o.length<t){const c=[];for(const h of n.world.query(i.x,i.z,e)){if(h.t!=="b"||h.kind==="boss")continue;const u=a(h.x,h.z);u>0&&c.push([u,{obj:h}])}c.sort((h,u)=>h[0]-u[0]);for(const[,h]of c)o.length<t&&o.push(h)}if(o.length<t)for(const c of n.world.cars.list){if(o.length>=t)break;c.alive&&a(c.x,c.z)>0&&o.push({obj:c})}return o}launch(t,e,n){const i=this.g,s=i.ball;if(this.missiles.length>=ao)return;const[o,a]=this.facing(),l=s.rVis*Zn,c=s.x-o*.4*l+q(-.3,.3)*l,h=s.z-a*.4*l+q(-.3,.3)*l,u=Math.hypot(t.obj.x-c,t.obj.z-h);this.missiles.push({t:0,T:.55+u/50,sx:c,sy:2.4*l,sz:h,tx:t.obj.x,tz:t.obj.z,obj:t.obj,enemy:!!t.enemy,h:2+u*.22+l*.5,blast:s.r*(1.1+.1*e)+1.5,dmg:n*(1.4+.3*e),size:.16*l+.18,spin:q(0,6)}),i.sound.missile()}updateMissiles(t){const e=this.g,n=this.missiles;for(let i=n.length-1;i>=0;i--){const s=n[i];s.t+=t,s.enemy&&!s.obj.dead&&(s.tx=s.obj.x,s.tz=s.obj.z);const o=Math.min(1,s.t/s.T),a=(s.sx+s.tx)/2,l=(s.sz+s.tz)/2,c=Math.max(s.sy,1)+s.h,h=(1-o)*(1-o),u=2*(1-o)*o,f=o*o,d=h*s.sx+u*a+f*s.tx,m=h*s.sy+u*c+f*1,x=h*s.sz+u*l+f*s.tz;s.x=d,s.y=m,s.z=x,e.world.fire.spawn(d,m,x,s.size*.8,q(-1,1),q(0,1.5),q(-1,1),1,.25,lu),o>=1&&(n.splice(i,1),e.chaos.explode(s.tx,s.tz,s.blast,s.dmg,0,!1))}for(let i=0;i<ao;i++){const s=n[i];if(!s){this.mesh.setMatrixAt(i,au);continue}s.spin+=t*12,ou.setFromEuler(oy.set(s.spin,s.spin*.7,0)),ru.compose(sy.set(s.x,s.y,s.z),ou,ry.setScalar(s.size)),this.mesh.setMatrixAt(i,ru)}this.mesh.instanceMatrix.needsUpdate=!0}}const Po=[{id:"rex",prefix:"mon_",name:"REX",color:"#3aa357",tag:"Balanced · grows 20% faster",stats:{speed:1,armor:1,power:1,size:1,xp:1.2},start:null,anim:{armSwing:.35},unlock:null},{id:"magma",prefix:"mg_",name:"MAGMA",color:"#ff5a1a",tag:"Starts with FIRE BREATH · burning footprints · tough but slow",stats:{speed:.9,armor:1.4,power:1,size:1.05,xp:1},start:"breath",anim:{armSwing:.3},unlock:{cash:6e4}},{id:"volt",prefix:"vt_",name:"VOLT",color:"#4ff2ff",tag:"Starts with THUNDER ROAR · dashes end in a lightning blast · fast but fragile",stats:{speed:1.2,armor:.8,power:1,size:.95,xp:1,dashCd:.75},start:"roar",anim:{armSwing:.25},unlock:{cash:15e4}},{id:"titan",prefix:"tt_",name:"TITAN",color:"#9aa3ad",tag:"Starts with QUAKE STOMP · huge and hits 30% harder · slow",stats:{speed:.85,armor:1.2,power:1.3,size:1.15,xp:1},start:"quake",anim:{armSwing:.65},unlock:{boss:1}}],cu=r=>Po.find(t=>t.id===r)||Po[0];function Wf(r,t){return!t.unlock||(r.owned||[]).includes(t.id)?{owned:!0}:t.unlock.cash?{owned:!1,cost:t.unlock.cash,canBuy:r.cash>=t.unlock.cash}:{owned:!1,boss:t.unlock.boss,free:(r.bossKills||0)>=t.unlock.boss}}const Ps=[{id:"sunny",name:"SUNNY CITY",seed:7,theme:"classic",icon:"sunny",tag:"Suburbs, parks and a downtown tower",skies:["dusk","night","day"],boss:{model:"boss_tower",hp:6e3,bonus:5e3,h:74},mul:1,pay:1,heli:!1,unlock:null},{id:"neon",name:"NEON BAY",seed:23,theme:"neon",icon:"neon",tag:"Neon skyline, harbor & fuel depot · attack choppers · 2x cash",skies:["night","dusk","night"],boss:{model:"neon_spire",hp:16e3,bonus:15e3,h:104},mul:1.8,pay:.45,heli:!0,unlock:{bossKills:1}}],hu=r=>Ps.find(t=>t.id===r)||Ps[0];function Nl(r,t){return!t.unlock||(r.bossKills||0)>=t.unlock.bossKills}const Zs={suburb:[16171659,16244891,12575648,16033446,11917559,14996213,16117731],roof:[14243643,12600879,4878245,7032639,4161386,14711359],mid:[14250587,14927772,8176824,14853707,13209451,15784373,11060870],down:[10467536,13621472,9085371,12174537,14735048,8366025,14205861],car:[15087942,15858414,4553629,16758531,2792847,8599788,16483584,2829634]},cy={mid:[7031690,4156298,9063275,4950650,6118010,8018507,4872842],down:[2833259,4009835,2051947,4928880,2381418,4869994,3620971,5978731]},hy=[14240314,3112883,3121003,15245882,9064376,14707242,3820138,13156528],uy=[["car_sedan",.32],["car_compact",.54],["car_taxi",.66],["car_police",.71],["car_van",.81],["car_tanker",.9],["car_bus",1]],fy=(r,t,e)=>Math.max(5,Math.round(.06*Math.pow(r*t*e,1.1)));function dy(r=7,t="classic"){const e=fc(r),n=t==="neon",i=n?{...Zs,...cy}:Zs,{blocks:s,cell:o,half:a,road:l,walk:c,block:h}=ce,u=(s-1)/2,f=[],d=[],m=[],x=(v,L,T,M,A,y,_,R=null)=>{const N=_==="boss"?Ui.bossHp:_==="house"?Math.min(8.5,4+T*M*A*.03):fy(T,M,A);f.push({x:v,z:L,w:T,d:M,h:A,color:y,kind:_,roof:R,hp:N,neon:n})},g=(v,L,T=1,M="tree_round")=>d.push({type:M,x:v,z:L,s:T*(.85+e()*.4),rot:e()*Math.PI*2}),p=(v,L)=>Math.atan2(-L,v),b=(v,L,T,M=0)=>d.push({type:v,x:L,z:T,s:1,rot:M});for(let v=0;v<s;v++)for(let L=0;L<s;L++){const T=-a+v*o+l/2,M=-a+L*o+l/2,A=Math.max(Math.abs(v-u),Math.abs(L-u));let y;n?(y=A===0?"plaza":L===s-1?"harbor":A<=2?"down":"mid",y==="mid"&&e()<.06&&(y="park")):(y=A===0?"plaza":A===1?"down":A===2?"mid":"suburb",y!=="plaza"&&e()<.1&&(y="park")),m.push({x0:T,z0:M,x1:T+h,z1:M+h,type:y});const _=T+c+.6,R=M+c+.6,N=h-(c+.6)*2;if(y==="plaza"){const D=T+h/2,U=M+h/2;x(D,U,13,13,64,5211865,"boss");for(let H=0;H<12;H++){const z=H/12*Math.PI*2+Math.PI/12;g(D+Math.cos(z)*9.6,U+Math.sin(z)*9.6,.9,H%2?"tree_pine":"tree_round")}for(let H=0;H<4;H++){const z=H/4*Math.PI*2;b("prop_bench",D+Math.cos(z)*8.6,U+Math.sin(z)*8.6,Math.atan2(Math.cos(z),Math.sin(z)))}}else if(y==="suburb"){const U=N/3;for(let H=0;H<3;H++)for(let z=0;z<3;z++){const X=_+H*U,B=R+z*U;if(e()<.8){const Q=3.8+e()*2,ot=3.8+e()*2,mt=2.6+e()*1.8,Ot=X+U/2+(e()-.5)*(U-Q-.6),jt=B+U/2+(e()-.5)*(U-ot-.6),Z={color:Hn(Zs.roof,e),h:1.3+e()*.9,alongX:Q>=ot};if(x(Ot,jt,Q,ot,mt,Hn(Zs.suburb,e),"house",Z),e()<.55){const at=Ot<X+U/2?X+U-1.1:X+1.1,St=jt<B+U/2?B+U-1.1:B+1.1;g(at,St,.8,e()<.5?"tree_bush":"tree_round")}}else g(X+U*.35,B+U*.4,1,e()<.35?"tree_pine":"tree_round"),e()<.6&&g(X+U*.7,B+U*.65,.9,"tree_bush")}}else if(y==="mid"){const U=N/2;for(let H=0;H<2;H++)for(let z=0;z<2;z++){const X=_+H*U,B=R+z*U;if(e()<(n?.35:.2)){const Q=(U-1.6)/2;for(let ot=0;ot<2;ot++)x(X+.6+Q/2+ot*(Q+.4),B+U/2,Q,U-2.4,4+e()*3,Hn(i.mid,e),"shop")}else{const Q=7.2+e()*2.8,ot=7.2+e()*2.8;x(X+U/2,B+U/2,Q,ot,(n?9:6)+e()*9,Hn(i.mid,e),"apartment")}}}else if(y==="down")if(e()<(n?.45:.25)){const D=15+e()*3;x(T+h/2,M+h/2,D,D,(n?40:32)+e()*(n?20:14),Hn(i.down,e),"tower")}else{const U=N/2;for(let H=0;H<2;H++)for(let z=0;z<2;z++){const X=7.8+e()*2.6,B=7.8+e()*2.6;x(_+H*U+U/2,R+z*U+U/2,X,B,(n?18:14)+e()*(n?22:18),Hn(i.down,e),"office")}}else if(y==="harbor")if(v%3===1)for(let D=0;D<2;D++)for(let U=0;U<2;U++)b("prop_fueltank",_+N*(.26+D*.48),R+N*(.26+U*.48),e()*6.28);else for(let D=0;D<3;D++)for(let U=0;U<4;U++){if(e()<.15)continue;const H=_+3.6+D*7.2,z=R+2.2+U*5.6,X=1+Math.floor(e()*3);for(let B=0;B<X;B++)d.push({type:"prop_container",x:H,z,y:B*2.6,s:1,rot:0,color:Hn(hy,e)})}else{const D=10+Math.floor(e()*8);for(let z=0;z<D;z++){const X=_+1+e()*(N-2),B=R+1+e()*(N-2),Q=X-(T+h/2),ot=B-(M+h/2);Q*Q+ot*ot<36||g(X,B,1.1,e()<.4?"tree_pine":"tree_round")}x(_+2,R+2,2.4,2.4,2.4,Hn(i.mid,e),"kiosk");const U=T+h/2,H=M+h/2;for(let z=0;z<4;z++){const X=z/4*Math.PI*2+Math.PI/4;b("prop_bench",U+Math.cos(X)*5.2,H+Math.sin(X)*5.2,Math.atan2(-Math.cos(X),-Math.sin(X)))}}if(y!=="plaza"){const D=c*.5;b("prop_lamp",T+1.2,M+D,p(0,-1)),b("prop_lamp",T+h-1.2,M+h-D,p(0,1)),b("prop_lamp",T+D,M+h-1.2,p(-1,0)),b("prop_lamp",T+h-D,M+1.2,p(1,0)),(y==="mid"||y==="down")&&(b("prop_lamp",T+h/2,M+D,p(0,-1)),b("prop_lamp",T+h/2,M+h-D,p(0,1)));const U=Math.floor(e()*4),H=(e()<.5?.3:.7)*h,z=[[T+H,M+D],[T+H,M+h-D],[T+D,M+H],[T+h-D,M+H]][U];if(e()<.75&&b("prop_hydrant",z[0],z[1],e()*6.28),e()<.7){const X=(U+1+Math.floor(e()*3))%4,B=(y==="mid"||y==="down"?.62:.5)*h,Q=[[T+B,M+D],[T+B,M+h-D],[T+D,M+B],[T+h-D,M+B]][X];b("prop_bin",Q[0],Q[1],0)}if((y==="mid"||y==="down")&&e()<.45){const X=Math.floor(e()*4);for(let B=0;B<3;B++){const Q=.42*h-B*.78,ot=[[T+Q,M+D],[T+Q,M+h-D],[T+D,M+Q],[T+h-D,M+Q]][X];b("prop_barrel",ot[0],ot[1],e()*6.28)}}}if(y==="suburb"||y==="park")for(let D=1;D<5;D++){const U=T+h/5*D;e()<.45&&g(U,M+c*.5,.75),e()<.45&&g(U,M+h-c*.5,.75);const H=M+h/5*D;e()<.45&&g(T+c*.5,H,.75),e()<.45&&g(T+h-c*.5,H,.75)}}if(!n){const v={x:ce.cell*.5+9,z:a-3-12.5,w:4.2,d:4.2},L=(T,M)=>Math.abs(T.x-v.x)<v.w/2+(T.w||0)/2+M&&Math.abs(T.z-v.z)<v.d/2+(T.d||0)/2+M;for(let T=f.length-1;T>=0;T--)L(f[T],1.2)&&f.splice(T,1);for(let T=d.length-1;T>=0;T--)L(d[T],1.4)&&d.splice(T,1);f.push({x:v.x,z:v.z,w:v.w,d:v.d,h:14,color:10504758,kind:"landmark",roof:null,hp:15,neon:!1})}const S=[];for(let v=0;v<=s;v++){const L=-a+v*o;for(const T of["x","z"])for(const M of[1,-1]){const A=e()<.5?2:1;for(let y=0;y<A;y++){const _=e();let R="car_sedan";for(const[N,D]of uy)if(_<D){R=N;break}S.push({type:R,axis:T,dir:M,line:L+M*2.1*(T==="x"?1:-1),t:-a+e()*a*2,speed:R==="car_bus"?4+e()*2:5+e()*4,color:Hn(Zs.car,e)})}}}return{buildings:f,trees:d,cars:S,lots:m}}const So={uBall:{value:new P(0,0,-1e3)},uHole:{value:0},uBack:{value:1}},py=`
uniform vec3 uBall;
uniform float uHole;
uniform float uBack;
`,my=`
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
`;function Xf(r){Object.assign(r.uniforms,So),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+py).replace("#include <clipping_planes_fragment>",my)}function qf(r,t){const e=(Math.sin(t*91.7+13.1)*43758.5453%1+1)%1;switch(r.kind){case"house":return{style:0,store:!1};case"shop":return{style:0,store:!0};case"kiosk":return{style:0,store:!0};case"apartment":return{style:3,store:e<(r.neon?.8:.5)};case"office":return{style:e<(r.neon?.5:.3)?2:1,store:r.neon?e>.25:e>.6};case"landmark":return{style:4,store:!1};default:return{style:2,store:!1}}}const ps=1.7,dc=r=>r>9?2.2:1.9,gy=r=>Math.max(1,Math.floor((r-1.35)/dc(r))),rr=r=>Math.max(1,Math.floor((r-.5)/ps)),Ia=(r,t)=>(r-rr(r)*ps)/2+(t+.5)*ps,xy=r=>Math.min(.9+dc(r),r-.15),uu=`
varying vec3 vBLocal;
varying vec3 vBSize;
varying vec3 vBNormal;
flat varying vec2 vBSeed;
varying float vDmg;
flat varying float vStyle;
`,vy=`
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
`,_y=`
float bBand(float x, float a, float b, float d) {
  return clamp(smoothstep(a - d, a + d, x) - smoothstep(b - d, b + d, x), 0.0, 1.0);
}
// 贴近整数位置的细线（窗棂、竖梃、楼层线），w 为半宽
float bLine(float x, float w, float d) {
  float e = abs(fract(x + 0.5) - 0.5);
  return 1.0 - smoothstep(w - d, w + d, e);
}
float bHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
`,yy=`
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
`;function My(){const r=[-.5,0,-.5],t=[.5,0,-.5],e=[-.5,0,.5],n=[.5,0,.5],i=[-.5,1,0],s=[.5,1,0],o=[r,s,t,r,i,s,e,n,s,e,s,i,r,e,i,t,s,n],a=new Float32Array(o.flat()),l=new _e;return l.setAttribute("position",new pe(a,3)),l.computeVertexNormals(),l}const hi=new ht,ss=new Et,Da=new Ie,Na=new P,lo=new P,by=new P(0,1,0),Ua=new Et,fu=new Et,Sy=new Et,du=new P;class wy{constructor(t,e=600){this.max=e;const n=new We(1,1,1);n.translate(0,.5,0),this.dmg=new je(new Float32Array(e),1),this.dmg.setUsage(ln),n.setAttribute("aDmg",this.dmg),this.style=new je(new Float32Array(e),1),n.setAttribute("aStyle",this.style),this.uBall=So.uBall,this.uHole=So.uHole,this.uBack=So.uBack;const i=new bn({color:16777215});i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aDmg;
attribute float aStyle;
`+uu).replace("#include <begin_vertex>",vy),Object.assign(s.uniforms,{uNight:we.uNight,uLitFrac:we.uLitFrac,uGlassDim:we.uGlassDim,uReflLow:we.uReflLow,uReflTop:we.uReflTop}),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;
uniform float uLitFrac;
uniform float uGlassDim;
uniform vec3 uReflLow;
uniform vec3 uReflTop;
`+uu+_y).replace("#include <color_fragment>",yy).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += bEm * uNight * 1.25 + bRefl;`),Xf(s)},this.mesh=new $e(n,i,e),this.mesh.instanceMatrix.setUsage(ln),this.mesh.instanceColor=new je(new Float32Array(e*3),3),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh),this.roofs=new $e(My(),new bn({color:16777215}),e),this.roofs.instanceMatrix.setUsage(ln),this.roofs.instanceColor=new je(new Float32Array(e*3),3),this.roofs.castShadow=this.roofs.receiveShadow=!0,this.roofs.frustumCulled=!1,this.roofs.count=0,t.add(this.roofs),this.list=[],this.fx=new Set,this.falling=new Set,this.rising=new Set,this.onRise=null,this.onImpact=null,this.onHide=null,this.onFall=null,this.onShake=null}build(t){this.list=t,this.fx.clear(),this.falling.clear(),this.rising.clear();let e=0;t.forEach((n,i)=>{n.idx=i,n.alive=!0,n.fall=null,n.rise=null,n.hpLeft=n.hp,n.shake=0,n.flash=0;const s=qf(n,i);n.style=s.style,n.store=s.store,this.style.array[i]=s.style+(s.store?.5:0),hi.setHex(n.color),n.lin=[hi.r,hi.g,hi.b],this.dmg.array[i]=0,this.writeMatrix(n),this.writeColor(n),n.roof?(n.roofIdx=e++,hi.setHex(n.roof.color),this.roofs.instanceColor.setXYZ(n.roofIdx,hi.r,hi.g,hi.b),this.writeRoof(n)):n.roofIdx=-1}),this.style.needsUpdate=!0,this.mesh.count=t.length,this.roofs.count=e,this.flush()}writeMatrix(t,e=0,n=0,i=0){const s=this.mesh.instanceMatrix.array,o=t.idx*16,a=t.alive&&!t.proxy?1:0;s.fill(0,o,o+16),s[o]=t.w*a,s[o+5]=t.h*a,s[o+10]=t.d*a,s[o+12]=t.x+e,s[o+13]=t.alive?i:-50,s[o+14]=t.z+n,s[o+15]=1}writeRoof(t,e=0,n=0,i=0){if(!(t.roofIdx<0)){if(!t.alive)ss.makeScale(0,0,0);else{const s=t.roof;Na.set(t.x+e,t.h+i,t.z+n),Da.setFromAxisAngle(by,s.alongX?0:Math.PI/2),s.alongX?lo.set(t.w+.5,s.h,t.d+.5):lo.set(t.d+.5,s.h,t.w+.5),ss.compose(Na,Da,lo)}this.roofs.setMatrixAt(t.roofIdx,ss)}}writeColor(t){const e=t.flash,n=t.lin;this.mesh.instanceColor.setXYZ(t.idx,n[0]+(1-n[0])*e,n[1]+(1-n[1])*e,n[2]+(1-n[2])*e)}hit(t,e){t.hpLeft-=e,t.shake=1,t.flash=.85,this.dmg.array[t.idx]=Math.min(1,1-t.hpLeft/t.hp),this.dmg.needsUpdate=!0,this.fx.add(t)}destroy(t){t.alive=!1,t.shake=0,t.flash=0,this.fx.delete(t),this.rising.delete(t),t.rise=null,this.writeMatrix(t),this.writeRoof(t),this.onHide&&this.onHide(t),this.flush()}startFall(t,e,n){t.alive=!1,t.shake=0,t.flash=.6,this.fx.delete(t),this.rising.delete(t),t.rise=null,t.fall={t:0,T:.75+t.h*.012,dx:e,dz:n},this.falling.add(t),this.writeFall(t,0),this.flush()}rebuild(t,e=1.6){t.alive=!0,t.fall=null,t.hpLeft=t.hp,t.cool=0,t.shake=0,t.flash=0,this.fx.delete(t),this.dmg.array[t.idx]=0,this.dmg.needsUpdate=!0,t.rise={t:0,T:e,oy:0},this.rising.add(t),this.writeRise(t,0),this.flush()}writeRise(t,e){const i=-(1-(1-Math.pow(1-e,3)))*(t.h+.6);t.rise.oy=i,this.writeMatrix(t,0,0,i),this.writeRoof(t,0,0,i),this.onRise&&this.onRise(t,i)}writeFall(t,e){if(t.proxy)return;const n=t.fall,i=t.x+n.dx*(t.w/2),s=t.z+n.dz*(t.d/2);du.set(n.dz,0,-n.dx),fu.makeRotationAxis(du,e),Ua.makeTranslation(i,0,s).multiply(fu).multiply(Sy.makeTranslation(-i,0,-s)),this.onFall&&this.onFall(t,Ua),ss.compose(Na.set(t.x,0,t.z),Da.identity(),lo.set(t.w,t.h,t.d)),ss.premultiply(Ua),this.mesh.setMatrixAt(t.idx,ss);const o=t.lin,a=t.flash;this.mesh.instanceColor.setXYZ(t.idx,o[0]+(1-o[0])*a,o[1]+(1-o[1])*a,o[2]+(1-o[2])*a)}update(t){if(this.falling.size){for(const e of this.falling){const n=e.fall;n.t+=t,e.flash=Math.max(0,e.flash-t*3);const i=Math.min(1,n.t/n.T);this.writeFall(e,Math.PI/2*i*i),i>=1&&(this.falling.delete(e),e.fall=null,this.writeMatrix(e),this.onHide&&this.onHide(e),this.onImpact&&this.onImpact(e,n.dx,n.dz))}this.flush()}if(this.rising.size){for(const e of this.rising){const n=e.rise;n.t+=t;const i=Math.min(1,n.t/n.T);this.writeRise(e,i),i>=1&&(this.rising.delete(e),e.rise=null,this.writeMatrix(e),this.writeRoof(e),this.onShake&&this.onShake(e,0,0),e.flash=Math.max(e.flash,.55),e.shake=Math.max(e.shake,.7),this.fx.add(e))}this.flush()}if(this.fx.size){for(const e of this.fx){e.shake=Math.max(0,e.shake-t*4),e.flash=Math.max(0,e.flash-t*6);const n=e.shake*e.shake*Math.min(.5,.12+e.w*.02),i=(Math.random()-.5)*n,s=(Math.random()-.5)*n,o=e.rise?e.rise.oy:0;this.writeMatrix(e,i,s,o),this.writeRoof(e,i,s,o),this.writeColor(e),this.onShake&&!e.rise&&this.onShake(e,i,s),e.shake<=0&&e.flash<=0&&(this.writeMatrix(e,0,0,o),this.writeRoof(e,0,0,o),this.onShake&&!e.rise&&this.onShake(e,0,0),this.fx.delete(e))}this.flush()}}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.roofs.instanceMatrix.needsUpdate=!0,this.roofs.instanceColor.needsUpdate=!0}}function Tr(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new _e;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=pu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const m=pu(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function pu(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new pe(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function mu(r,t){if(t===zd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Al||t===af){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Al)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class gu extends Fs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Cy(e)}),this.register(function(e){return new Py(e)}),this.register(function(e){return new zy(e)}),this.register(function(e){return new By(e)}),this.register(function(e){return new Hy(e)}),this.register(function(e){return new Iy(e)}),this.register(function(e){return new Dy(e)}),this.register(function(e){return new Ny(e)}),this.register(function(e){return new Uy(e)}),this.register(function(e){return new Ry(e)}),this.register(function(e){return new Oy(e)}),this.register(function(e){return new Ly(e)}),this.register(function(e){return new ky(e)}),this.register(function(e){return new Fy(e)}),this.register(function(e){return new Ey(e)}),this.register(function(e){return new Vy(e)}),this.register(function(e){return new Gy(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=ur.extractUrlBase(t);o=ur.resolveURL(c,this.path)}else o=ur.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new zf(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Yf){try{o[$t.KHR_BINARY_GLTF]=new Wy(t)}catch(u){i&&i(u);return}s=JSON.parse(o[$t.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new iM(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case $t.KHR_MATERIALS_UNLIT:o[u]=new Ay;break;case $t.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xy(s,this.dracoLoader);break;case $t.KHR_TEXTURE_TRANSFORM:o[u]=new qy;break;case $t.KHR_MESH_QUANTIZATION:o[u]=new Yy;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function Ty(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const $t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ey{constructor(t){this.parser=t,this.name=$t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new ht(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ge);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bf(h),c.distance=u;break;case"spot":c=new C_(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,qn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class Ay{constructor(){this.name=$t.KHR_MATERIALS_UNLIT}getMaterialType(){return be}extendParams(t,e,n){const i=[];t.color=new ht(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ge),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Se))}return Promise.all(i)}}class Ry{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class Cy{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new it(a,a)}return Promise.all(s)}}class Py{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class Ly{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class Iy{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new ht(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ge)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Se)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class Dy{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class Ny{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new ht().setRGB(a[0],a[1],a[2],Ge),Promise.all(s)}}class Uy{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class Oy{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new ht().setRGB(a[0],a[1],a[2],Ge),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Se)),Promise.all(s)}}class Fy{constructor(t){this.parser=t,this.name=$t.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class ky{constructor(t){this.parser=t,this.name=$t.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class zy{constructor(t){this.parser=t,this.name=$t.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class By{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Hy{constructor(t){this.parser=t,this.name=$t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Vy{constructor(t){this.name=$t.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class Gy{constructor(t){this.name=$t.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==rn.TRIANGLES&&c.mode!==rn.TRIANGLE_STRIP&&c.mode!==rn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const x=new Et,g=new P,p=new Ie,b=new P(1,1,1),S=new $e(m.geometry,m.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&b.fromBufferAttribute(l.SCALE,v),S.setMatrixAt(v,x.compose(g,p,b));for(const v in l)if(v==="_COLOR_0"){const L=l[v];S.instanceColor=new je(L.array,L.itemSize,L.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);ge.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const Yf="glTF",Js=12,xu={JSON:1313821514,BIN:5130562};class Wy{constructor(t){this.name=$t.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Js),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Yf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Js,s=new DataView(t,Js);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===xu.JSON){const c=new Uint8Array(t,Js+o,a);this.content=n.decode(c)}else if(l===xu.BIN){const c=Js+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Xy{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$t.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Ul[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Ul[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=ms[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},a,c,Ge,f)})})}}class qy{constructor(){this.name=$t.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Yy{constructor(){this.name=$t.KHR_MESH_QUANTIZATION}}class jf extends wr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,m=t*c,x=m-c,g=-2*d+3*f,p=d-f,b=1-g,S=p-f+u;for(let v=0;v!==a;v++){const L=o[x+v+a],T=o[x+v+l]*h,M=o[m+v+a],A=o[m+v]*h;s[v]=b*L+S*T+g*M+p*A}return s}}const jy=new Ie;class $y extends jf{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return jy.fromArray(s).normalize().toArray(s),s}}const rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vu={9728:Ve,9729:tn,9984:Ku,9985:go,9986:nr,9987:Yn},_u={33071:xi,33648:To,10497:Ms},Oa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ul={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ky={CUBICSPLINE:void 0,LINEAR:mr,STEP:pr},Fa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new yr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),r.DefaultMaterial}function Ri(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function qn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Jy(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Qy(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tM(r){let t;const e=r.extensions&&r.extensions[$t.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ka(e.attributes):t=r.indices+":"+ka(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+ka(r.targets[n]);return t}function ka(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Ol(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function eM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const nM=new Et;class iM{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Ty,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new E_(this.options.manager):this.textureLoader=new I_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ri(s,a,i),qn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[$t.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(ur.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Oa[i.type],a=ms[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new pe(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Oa[i.type],c=ms[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(d&&d!==u){const p=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let S=e.cache.get(b);S||(x=new c(a,p*d,i.count*d/h),S=new Ev(x,d/h),e.cache.add(b,S)),g=new ec(S,l,f%d/h,m)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),g=new pe(x,l,m);if(i.sparse!==void 0){const p=Oa.SCALAR,b=ms[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,L=new b(o[1],S,i.sparse.count*p),T=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new pe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let M=0,A=L.length;M<A;M++){const y=L[M];if(g.setX(y,T[M*l]),l>=2&&g.setY(y,T[M*l+1]),l>=3&&g.setZ(y,T[M*l+2]),l>=4&&g.setW(y,T[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=vu[f.magFilter]||tn,h.minFilter=vu[f.minFilter]||Yn,h.wrapS=_u[f.wrapS]||Ms,h.wrapT=_u[f.wrapT]||Ms,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ve&&h.minFilter!==tn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(x){const g=new Te(x);g.needsUpdate=!0,f(g)}),e.load(ur.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),qn(u,o),u.userData.mimeType=o.mimeType||eM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[$t.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[$t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[$t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Rf,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Af,Mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return yr}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[$t.KHR_MATERIALS_UNLIT]){const u=i[$t.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new ht(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ge),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Se)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=on);const h=s.alphaMode||Fa.OPAQUE;if(h===Fa.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Fa.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==be&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new it(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==be&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==be){const u=s.emissiveFactor;a.emissive=new ht().setRGB(u[0],u[1],u[2],Ge)}return s.emissiveTexture!==void 0&&o!==be&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Se)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),qn(u,s),e.associations.set(u,{materials:t}),s.extensions&&Ri(i,u,s),u})}createUniqueName(t){const e=le.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[$t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return yu(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=tM(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[$t.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=yu(new _e,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Zy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const x=h[d],g=o[d];let p;const b=c[d];if(g.mode===rn.TRIANGLES||g.mode===rn.TRIANGLE_STRIP||g.mode===rn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Rv(x,b):new ie(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===rn.TRIANGLE_STRIP?p.geometry=mu(p.geometry,af):g.mode===rn.TRIANGLE_FAN&&(p.geometry=mu(p.geometry,Al));else if(g.mode===rn.LINES)p=new Lv(x,b);else if(g.mode===rn.LINE_STRIP)p=new ic(x,b);else if(g.mode===rn.LINE_LOOP)p=new Iv(x,b);else if(g.mode===rn.POINTS)p=new Dv(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Qy(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),qn(p,s),g.extensions&&Ri(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&Ri(i,u[0],s),u[0];const f=new Oe;s.extensions&&Ri(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Be(fp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new ko(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),qn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Et;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new nc(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,b=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let b=0,S=f.length;b<S;b++){const v=f[b],L=d[b],T=m[b],M=x[b],A=g[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const y=n._createAnimationTracks(v,L,T,M,A);if(y)for(let _=0;_<y.length;_++)p.push(y[_])}return new __(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,nM)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Tf:c.length>1?h=new Oe:c.length===1?h=c[0]:h=new ge,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),qn(h,s),s.extensions&&Ri(n,h,s),s.matrix!==void 0){const u=new Et;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Oe;n.name&&(s.name=i.createUniqueName(n.name)),qn(s,n),n.extensions&&Ri(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Mn||f instanceof Te)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];ui[s.path]===ui.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ui[s.path]){case ui.weights:c=As;break;case ui.rotation:c=Rs;break;case ui.position:case ui.scale:c=Cs;break;default:switch(n.itemSize){case 1:c=As;break;case 2:case 3:default:c=Cs;break}break}const h=i.interpolation!==void 0?Ky[i.interpolation]:mr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+ui[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Ol(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Rs?$y:jf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function sM(r,t,e){const n=t.attributes,i=new ei;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const h=Ol(ms[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new P,l=new P;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const x=Ol(ms[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new Cn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function yu(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=Ul[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Zt.workingColorSpace!==Ge&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Zt.workingColorSpace}" not supported.`),qn(r,t),sM(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Jy(r,t.targets,e):r})}const rM=["car_sedan","car_compact","car_taxi","car_police","car_van","car_bus","car_tanker","tree_round","tree_pine","tree_bush","prop_lamp","prop_hydrant","prop_bench","prop_bin","prop_barrel","enemy_tank","dec_balcony","dec_awning","dec_sign","dec_ac","dec_tank","dec_antenna","dec_hut","dec_billboard","dec_dish","dec_solar","dec_chimney","dec_porch","boss_tower","neon_spire","prop_container","prop_fueltank","enemy_heli","enemy_heli_rotor",...["mon_","mg_","vt_","tt_"].flatMap(r=>["body","head","jaw","arm_l","arm_r","leg_l","leg_r","shin_l","shin_r","foot_l","foot_r","tail1","tail2","tail3"].map(t=>r+t))];async function oM(r){let t;if(/\.b64\.json(\?|$)/.test(r)){const n=await fetch(r);if(!n.ok)throw new Error("kit "+n.status);const i=(await n.json()).glb,s=Uint8Array.from(atob(i),o=>o.charCodeAt(0));t=await new gu().parseAsync(s.buffer,"")}else t=await new gu().loadAsync(r);const e={__pivots:{}};t.scene.updateMatrixWorld(!0);for(const n of rM){const i=t.scene.getObjectByName(n);i&&(e[n]=lM(i),/^(mon|mg|vt|tt)_/.test(n)&&(e.__pivots[n]=new P().setFromMatrixPosition(i.matrixWorld)))}return e}const aM=new Et;function lM(r){r.updateMatrixWorld(!0);const t=new Et().copy(r.matrixWorld).invert(),e=[];r.traverse(i=>{if(!i.isMesh)return;const s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(const u of Object.keys(s.attributes))u!=="position"&&u!=="normal"&&s.deleteAttribute(u);s.applyMatrix4(aM.multiplyMatrices(t,i.matrixWorld));const o=i.material,a=o.color||new ht(1,1,1),l=(o.name||"").startsWith("tint")?1:0,c=o.emissive?o.emissive.r+o.emissive.g+o.emissive.b:0;let h=(o.name||"").startsWith("siren")?2:c>.01?1:0;h===1&&l&&(h=Math.min(1,c/3*(o.emissiveIntensity||1))),pc(s,a.r,a.g,a.b,l,h),e.push(s)});const n=Tr(e);return n.computeBoundingBox(),n.computeBoundingSphere(),n}function pc(r,t,e,n,i=0,s=0){const o=r.attributes.position.count,a=new Float32Array(o*3),l=new Float32Array(o).fill(i),c=new Float32Array(o).fill(s);for(let h=0;h<o;h++)a[h*3]=t,a[h*3+1]=e,a[h*3+2]=n;return r.setAttribute("color",new pe(a,3)),r.setAttribute("aTint",new pe(l,1)),r.setAttribute("aGlow",new pe(c,1)),r}function Mu(){const r=new bn({vertexColors:!0,flatShading:!0});return r.onBeforeCompile=t=>{Object.assign(t.uniforms,{uTime:we.uTime,uGlow:we.uGlow}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += diffuseColor.rgb * min(vGlow, 1.0) * glowK * uGlow * 0.9;`),Xf(t)},r}const fr=new Set;class $f extends $e{constructor(t,e,n){super(t,e,n),this.frustumCulled=!1,this.slot=new Int32Array(n);for(let i=0;i<n;i++)this.slot[i]=i;this.tmpM=new Float32Array(n*16),this.tmpC=new Float32Array(n*3),this.tmpS=new Int32Array(n),this.cullDirty=!0,fr.add(this)}get count(){return this._drawn}set count(t){if(this._total=t,this._drawn=t,this.slot)for(let e=0;e<this.slot.length;e++)this.slot[e]=e;this.cullDirty=!0}get total(){return this._total}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,(this.slot?this.slot[t]:t)*16),this.cullDirty=!0}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,this.slot[t]*16)}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new je(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,this.slot[t]*3)}getColorAt(t,e){return e.fromArray(this.instanceColor.array,this.slot[t]*3)}cull(t,e,n,i){const s=this._total,o=this.instanceMatrix.array,a=this.instanceColor?this.instanceColor.array:null,l=this.tmpM,c=this.tmpC,h=this.slot;let u=0,f=s-1;for(let d=0;d<s;d++){const m=h[d],x=m*16,g=o[x+12],p=o[x+14],S=(o[x]!==0||o[x+1]!==0||o[x+2]!==0)&&g>=t&&g<=e&&p>=n&&p<=i?u++:f--;this.tmpS[d]=S,l.set(o.subarray(x,x+16),S*16),a&&c.set(a.subarray(m*3,m*3+3),S*3)}o.set(l.subarray(0,s*16)),a&&a.set(c.subarray(0,s*3)),h.set(this.tmpS.subarray(0,s)),this._drawn=u,this.instanceMatrix.needsUpdate=!0,a&&(this.instanceColor.needsUpdate=!0),this.cullDirty=!1}dispose(){return fr.delete(this),super.dispose()}}const Qs=new P,cM=[[-1,-1],[1,-1],[-1,1],[1,1]];function hM(r,t,e){r.updateMatrixWorld();const n=r.position;let i=n.x,s=n.x,o=n.z,a=n.z;for(const[l,c]of cM){Qs.set(l,c,.5).unproject(r).sub(n).normalize();const h=Qs.y<-1e-4?Math.min(t,-n.y/Qs.y):t,u=n.x+Qs.x*h,f=n.z+Qs.z*h;u<i&&(i=u),u>s&&(s=u),f<o&&(o=f),f>a&&(a=f)}return e[0]=i,e[1]=s,e[2]=o,e[3]=a,e}const co=8,ho=15,rs=6,uM=[0,0,0,0];class fM{constructor(){this.used=null,this.on=!0}update(t,e,n){const i=hM(t,e,uM),s=Math.hypot(n.x,n.z)||1,o=n.x/s,a=n.z/s;i[0]-=co+Math.max(0,-o)*ho,i[1]+=co+Math.max(0,o)*ho,i[2]-=co+Math.max(0,-a)*ho,i[3]+=co+Math.max(0,a)*ho,this.on||(i[0]=i[2]=-1e9,i[1]=i[3]=1e9);let l=this.used;const c=!l||i[0]<l[0]||i[1]>l[1]||i[2]<l[2]||i[3]>l[3],h=l&&(l[1]-l[0])*(l[3]-l[2])>1.6*(i[1]-i[0]+2*rs)*(i[3]-i[2]+2*rs),u=c||h;u&&(l=this.used=[i[0]-rs,i[1]+rs,i[2]-rs,i[3]+rs]);for(const f of fr)!f.parent||!u&&!f.cullDirty||f.cull(l[0],l[1],l[2],l[3])}stats(){let t=0,e=0,n=0,i=0;for(const s of fr){if(!s.parent||!s.visible)continue;const o=s.geometry,a=(o.index?o.index.count:o.attributes.position.count)/3;t+=s.count,e+=s.total,n+=a*s.count,i+=a*s.total}return{inst:t,instAll:e,tri:Math.round(n),triAll:Math.round(i),meshes:fr.size}}}const dM={tree_round:{r:.6,hp:3,value:3},tree_pine:{r:.55,hp:3,value:3},tree_bush:{r:.55,hp:2,value:2},prop_lamp:{r:.22,hp:2,value:3},prop_hydrant:{r:.28,hp:2,value:4},prop_bench:{r:.7,hp:2,value:2},prop_bin:{r:.32,hp:2,value:2},prop_barrel:{r:.42,hp:2,value:6,boom:{r:6.5,power:140}},prop_container:{r:2.1,hp:8,value:14},prop_fueltank:{r:2.4,hp:14,value:40,boom:{r:12,power:420}}},Kf={car_sedan:{hl:.62,hw:.62,hp:4,value:6},car_compact:{hl:.45,hw:.58,hp:4,value:5},car_taxi:{hl:.62,hw:.62,hp:4,value:8},car_police:{hl:.62,hw:.62,hp:5,value:12},car_van:{hl:.72,hw:.66,hp:6,value:9},car_bus:{hl:1.97,hw:.76,hp:10,value:18},car_tanker:{hl:1.95,hw:.8,hp:8,value:30,boom:{r:11,power:380}}};function Mr(r,t,e=0,n=0){const i=r.index?r.toNonIndexed():r;for(const o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&i.deleteAttribute(o);const s=new ht(t);return pc(i,s.r,s.g,s.b,e,n)}function pM(){const r=new br(.16,.24,1.2,6).translate(0,.6,0),t=new Sr(1,0).translate(0,1.8,0);return Tr([Mr(r,9067067),Mr(t,7127626,1)])}function tr(r=2.2){const t=new We(r,.62,1.12).translate(0,.5,0),e=new We(r*.55,.5,.98).translate(-.15,1.05,0);return Tr([Mr(t,16777215,1),Mr(e,3820124)])}function fi(r,t,e=.3){return Mr(new We(e,r,e).translate(0,r/2,0),t)}function mM(r){const t=r||{},e=t.tree_round||pM(),n=t.car_sedan||tr();return{tree_round:e,tree_pine:t.tree_pine||e,tree_bush:t.tree_bush||e,prop_lamp:t.prop_lamp||fi(3.4,4014928,.15),prop_hydrant:t.prop_hydrant||fi(.75,14891822),prop_bench:t.prop_bench||fi(.6,13208139,.8),prop_bin:t.prop_bin||fi(.8,3116891,.5),car_sedan:n,car_compact:t.car_compact||n,car_taxi:t.car_taxi||n,car_police:t.car_police||n,car_van:t.car_van||n,car_bus:t.car_bus||tr(5.2),car_tanker:t.car_tanker||tr(5.2),prop_barrel:t.prop_barrel||fi(.9,14034984,.7),prop_container:t.prop_container||fi(2.6,14240314,2.4),prop_fueltank:t.prop_fueltank||fi(3.4,15330801,4.4),neon_spire:t.neon_spire||null,enemy_heli:t.enemy_heli||tr(4.4),enemy_heli_rotor:t.enemy_heli_rotor||fi(.1,2303532,8),enemy_tank:t.enemy_tank||tr(4.4),boss_tower:t.boss_tower||null,...Object.fromEntries(Object.entries(t).filter(([i])=>i.startsWith("dec_")))}}const gs=new Et,Lo=new Ie,Io=new P,Do=new P,_i=new ht,gM=new ht,Zf=new P(0,1,0),Jf=new Et().makeScale(0,0,0),za=[[1,1,1],[.8,1.05,.75],[1.15,1.05,.6],[.9,.95,1],[1.25,.85,.5]];class Qf{constructor(t,e,n,i){this.scene=t,this.material=e,this.geos=n,this.dynamic=i,this.meshes={}}prepare(t){const e={};for(const i of t)e[i.type]=(e[i.type]||0)+1;for(const i of Object.keys(this.meshes))e[i]||(this.meshes[i].count=0);for(const[i,s]of Object.entries(e)){let o=this.meshes[i];(!o||o.userData.cap<s)&&(o&&(this.scene.remove(o),o.dispose()),o=new $f(this.geos[i],this.material,s),this.dynamic&&o.instanceMatrix.setUsage(ln),o.instanceColor=new je(new Float32Array(s*3).fill(1),3),o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1,o.userData.cap=s,this.scene.add(o),this.meshes[i]=o),o.count=s}const n={};for(const i of t)i.li=n[i.type]=(n[i.type]??-1)+1}color(t,e,n,i){this.meshes[t.type].setColorAt(t.li,gM.setRGB(e,n,i))}flush(t=!1){for(const e of Object.values(this.meshes))e.instanceMatrix.needsUpdate=!0,t&&(e.instanceColor.needsUpdate=!0)}}class bu extends Qf{constructor(t,e,n){super(t,e,n,!1),this.list=[]}build(t){this.list=t,this.prepare(t),t.forEach((e,n)=>{if(e.alive=!0,e.color!=null)_i.setHex(e.color),this.color(e,_i.r,_i.g,_i.b);else{const i=e.type.startsWith("tree")?za[n%za.length]:za[0];this.color(e,i[0],i[1],i[2])}this.write(e)}),this.flush(!0)}write(t){t.alive?(Io.set(t.x,t.y||0,t.z),Lo.setFromAxisAngle(Zf,t.rot||0),Do.setScalar(t.s||1),gs.compose(Io,Lo,Do)):gs.copy(Jf),this.meshes[t.type].setMatrixAt(t.li,gs)}destroy(t){t.alive=!1,this.write(t),this.meshes[t.type].instanceMatrix.needsUpdate=!0}}class xM extends Qf{constructor(t,e,n){super(t,e,n,!0),this.list=[]}build(t){this.list=t.map((e,n)=>({...e,...Kf[e.type],idx:n,alive:!0,cool:0,x:0,z:0})),this.prepare(this.list);for(const e of this.list)_i.setHex(e.color),this.color(e,_i.r,_i.g,_i.b),this.place(e);this.flush(!0)}place(t){t.axis==="x"?(t.x=t.t,t.z=t.line):(t.x=t.line,t.z=t.t),t.yaw=t.axis==="x"?t.dir>0?0:Math.PI:t.dir>0?-Math.PI/2:Math.PI/2,t.alive?(Io.set(t.x,0,t.z),Lo.setFromAxisAngle(Zf,t.yaw),Do.setScalar(1),gs.compose(Io,Lo,Do)):gs.copy(Jf),this.meshes[t.type].setMatrixAt(t.li,gs)}update(t){const e=ce.half+6;for(const n of this.list)n.alive&&(n.t+=n.dir*n.speed*t,n.t>e&&(n.t=-e),n.t<-e&&(n.t=e),this.place(n));this.flush()}destroy(t){t.alive=!1,this.place(t),this.meshes[t.type].instanceMatrix.needsUpdate=!0}}const td=["dec_balcony","dec_awning","dec_sign","dec_ac","dec_tank","dec_antenna","dec_hut","dec_billboard","dec_dish","dec_solar","dec_chimney","dec_porch"],vM=[...td,"dec_acw"];function Su(r,t,e,n,i,s,o){const a=new We(r,t,e).translate(n,i,s).toNonIndexed();a.deleteAttribute("uv");const l=new ht(o);return pc(a,l.r,l.g,l.b)}function _M(){return Tr([Su(.56,.38,.4,0,.19,0,13225686),Su(.3,.26,.02,.09,.19,.205,4870236)])}const us=[{nx:0,nz:1,yaw:0},{nx:1,nz:0,yaw:Math.PI/2},{nx:0,nz:-1,yaw:Math.PI},{nx:-1,nz:0,yaw:-Math.PI/2}],wu=[14240314,3116907,3108787,15245882,9064376,15789284,14707338],Tu=[16732013,4182217,16761405,7310591,16747069,11824127,6283402],Eu=[15222906,3983592,15253568,7266400,15239736,11565800,15751740],yM={dec_balcony:[14209736,4014928],dec_awning:[null],dec_sign:[2829619,null],dec_ac:[13225686,4870236],dec_tank:[9067067,4864554],dec_antenna:[4014928],dec_hut:[12433067],dec_billboard:[2829619,null],dec_dish:[15265008],dec_solar:[2373212],dec_chimney:[10177082],dec_porch:[15921128,3882824],dec_acw:[13225686]},MM=new Set(["dec_dish","dec_sign","dec_acw"]),bM=new Et().makeScale(0,0,0),SM=new P(0,1,0),di=new Et,wM=new Et,TM=new Ie,EM=new P,AM=new P,er=new ht,os=(r,t)=>t.nx?r.d:r.w;function Au(r,t,e,n){return t.nz?[r.x-r.w/2+e,r.z+t.nz*(r.d/2+n)]:[r.x+t.nx*(r.w/2+n),r.z-r.d/2+e]}function RM(r){const{half:t,cell:e}=ce,n=-t+Math.floor((r.x+t)/e)*e+e/2,i=-t+Math.floor((r.z+t)/e)*e+e/2,s=r.x-n,o=r.z-i,a=s>=0?us[1]:us[3],l=o>=0?us[0]:us[2];return Math.abs(s)>Math.abs(o)?[a,l]:[l,a]}function CM(r,t){const e=[],n=(i,s,o)=>e.every(a=>(a[0]-i)**2+(a[1]-s)**2>(a[2]+o)**2);return{reserve(i,s,o){e.push([i,s,o])},take(i,s=16){const o=r.w/2-.5-i,a=r.d/2-.5-i;if(o<0||a<0)return null;for(let l=0;l<s;l++){const c=r.x+(t()*2-1)*o,h=r.z+(t()*2-1)*a;if(n(c,h,i))return e.push([c,h,i]),[c,h]}return null}}}class PM{constructor(t,e,n,i,s=!1){var l,c;if(this.meshes={},this.byB=[],this.count=0,!td.every(h=>n[h]))return;n={...n,dec_acw:_M()},this.acwGeo=n.dec_acw,this.scene=t;const o=[];i.forEach((h,u)=>{if(h.kind==="boss")return;const f=[];this.plan(h,u,fc(5e3+u*7919),f,s);for(const d of f)d.b=u;o.push(...f)});const a={};for(const h of o)a[h.type]=(a[h.type]||0)+1;for(const h of vM){const u=a[h]||0;if(!u)continue;const f=new $f(n[h],e,u);f.instanceMatrix.setUsage(ln),f.instanceColor=new je(new Float32Array(u*3).fill(1),3),f.castShadow=!MM.has(h)&&!(s&&h==="dec_balcony"),f.receiveShadow=!0,f.frustumCulled=!1,f.userData.next=0,t.add(f),this.meshes[h]=f}for(const h of o){const u=this.meshes[h.type],f=u.userData.next++,d=new Et().compose(EM.set(h.x,h.y,h.z),TM.setFromAxisAngle(SM,h.yaw),AM.set(h.sx,h.sy,h.sz));h.color!=null&&u.setColorAt(f,er.setHex(h.color)),((l=this.byB)[c=h.b]||(l[c]=[])).push({m:u,li:f,M:d,type:h.type,color:h.color,s:h.sx*h.sy*h.sz})}this.count=o.length;for(const h of Object.values(this.meshes))h.instanceColor.needsUpdate=!0}plan(t,e,n,i,s){const o=(M,A,y,_,R=0,N=1,D=N,U=N,H=null)=>i.push({type:M,x:A,y,z:_,yaw:R,sx:N,sy:D,sz:U,color:H}),a=(M,A,y,_,R=0,N=1,D=N,U=N,H=null)=>{const[z,X]=Au(t,A,y,R);o(M,z,_,X,A.yaw,N,D,U,H)},l=()=>Math.floor(n()*4)*(Math.PI/2),{style:c,store:h}=qf(t,e),[u,f]=RM(t),d=t.h,m=dc(d),x=gy(d),g=CM(t,n),p=wu[Math.floor(n()*wu.length)],b=M=>{const A=xy(d),y=A-.78;for(const R of[u,f]){const N=os(t,R);if(!(N<2))if(M){const D=rr(N);for(let U=0;U<D;U++)a("dec_awning",R,Ia(N,U),y+.02,0,ps*.82,.9,.9,p)}else a("dec_awning",R,N/2,y+.02,0,Math.min(N-.7,7),1,1,p)}const _=os(t,u);a("dec_sign",u,_/2,(y+.12+A-.08)/2,0,Math.min(_*.5,3.6),.95,1,Eu[Math.floor(n()*Eu.length)])},S=(M,A)=>{if(s)return;const y=os(t,M),_=rr(y);for(let R=1;R<x;R++)for(let N=0;N<_;N++){if(n()>A)continue;const D=.9+R*m+(c===3?.09:.02)*m;a("dec_acw",M,Ia(y,N)+(n()<.5?-.32:.32),D,.2)}},v=M=>{const A=os(t,M),y=rr(A),_=y<=2||n()<.3,R=n()<.5?0:1;for(let N=0;N<y;N++)if(!(!_&&N%2!==R))for(let D=1;D<x;D++)a("dec_balcony",M,Ia(A,N),.9+D*m+.12*m,0)},L=(M,A)=>{const y=os(t,M);if(y<4.6*A)return;const[_,R]=Au(t,M,y/2,-1);g.reserve(_,R,2.3*A),o("dec_billboard",_,d,R,M.yaw,A,A,A,Tu[Math.floor(n()*Tu.length)])},T=(M,A,y=1,_=l())=>{const R=g.take(A*y);R&&o(M,R[0],d,R[1],_,y)};switch(t.kind){case"house":{const M=os(t,u),A=rr(M),y=A>=2?(M-A*ps)/2+Math.floor(A/2)*ps:M/2;if(a("dec_porch",u,y,0,0),t.roof&&n()<.75){const _=t.roof,R=(n()<.5?-1:1)*.28,N=(n()<.5?-1:1)*.45,D=d+_.h*(1-Math.abs(N))-.35;_.alongX?o("dec_chimney",t.x+R*t.w,D,t.z+N*(t.d+.5)/2):o("dec_chimney",t.x+N*(t.w+.5)/2,D,t.z+R*t.d)}break}case"kiosk":b(!1);break;case"shop":b(!1),n()<.4&&L(u,.8);for(let M=0,A=1+Math.floor(n()*2);M<A;M++)T("dec_ac",.8,.9+n()*.2);n()<.35&&T("dec_dish",.6),S(u,.3);break;case"apartment":{h&&b(!0);const M=us.filter(y=>y!==u&&y!==f),A=new Set;if(n()<.85&&A.add(u),n()<.6&&A.add(f),!s)for(const y of M)n()<.3&&A.add(y);for(const y of us)A.has(y)?v(y):S(y,.2);n()<.55&&T("dec_tank",1,.9+n()*.3),n()<.35&&T("dec_hut",1.3);for(let y=0,_=1+Math.floor(n()*3);y<_;y++)T("dec_ac",.8,.9+n()*.25);!s&&n()<.35&&T("dec_dish",.6,1,Math.atan2(u.nx,u.nz)+(n()-.5)),!s&&n()<.25&&T("dec_solar",1.25),n()<.15&&T("dec_antenna",.5);break}case"office":{h&&b(n()<.5),(t.neon?n()<.7:d<24&&n()<.3)&&L(u,1),n()<.75&&T("dec_hut",1.3,1+n()*.3);for(let M=0,A=2+Math.floor(n()*3);M<A;M++)T("dec_ac",.8,1+n()*.3);c===1&&n()<.3&&T("dec_tank",1,1+n()*.2),n()<.35&&T("dec_antenna",.5,1+n()*.4),!s&&n()<.2&&T("dec_solar",1.25);break}case"tower":{T("dec_hut",1.3,1.5);const M=n()<.5?2:1;for(let A=0;A<M;A++)T("dec_antenna",.5,1.8+n()*.6);for(let A=0,y=3+Math.floor(n()*3);A<y;A++)T("dec_ac",.8,1.1+n()*.3);!s&&n()<.5&&T("dec_dish",.6,1.4),t.neon&&(L(u,1.7),n()<.7&&L(f,1.5));break}}}dispose(){for(const t of Object.values(this.meshes))t.parent&&t.parent.remove(t),t.dispose();this.acwGeo&&this.acwGeo.dispose(),this.meshes={},this.byB=[]}build(){for(const t of this.byB)if(t)for(const e of t)e.m.setMatrixAt(e.li,e.M);this.flush()}hide(t,e){const n=this.byB[t.idx];if(!n)return;let i=24;for(const s of n){if(e&&i>0&&(s.type!=="dec_balcony"||Math.random()<.35)){i--;const o=s.m.getMatrixAt(s.li,wM).elements,a=yM[s.type],l=a[Math.floor(Math.random()*a.length)]??s.color??16777215;er.setHex(l);const c=Math.min(1.1,.3+Math.cbrt(s.s)*.25);e.debris.spawn(o[12],o[13]+.5,o[14],(Math.random()-.5)*10,3+Math.random()*6,(Math.random()-.5)*10,c*(.8+Math.random()*.6),c*(.5+Math.random()*.5),c*(.8+Math.random()*.6),er.r,er.g,er.b,9)}s.m.setMatrixAt(s.li,bM)}this.flush()}fall(t,e){const n=this.byB[t.idx];if(n){for(const i of n)i.m.setMatrixAt(i.li,di.multiplyMatrices(e,i.M));this.flush()}}rise(t,e){const n=this.byB[t.idx];if(n){for(const i of n)di.copy(i.M),di.elements[13]+=e,i.m.setMatrixAt(i.li,di);this.flush()}}shake(t,e,n){const i=this.byB[t.idx];if(i){for(const s of i)di.copy(s.M),di.elements[12]+=e,di.elements[14]+=n,s.m.setMatrixAt(s.li,di);this.flush()}}flush(){for(const t of Object.values(this.meshes))t.instanceMatrix.needsUpdate=!0}}const Fl=12,Ls=-1.1,ed=new ht(16732080),nd=new ht(4578559),LM=new ht(1924506),IM=new ht(4034500),id=new ht(729936),sd=new ht(1591942),DM=`
  #include <fog_pars_vertex>
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vec4 mvPosition = viewMatrix * w;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,NM=`
  #include <fog_pars_fragment>
  uniform float uTime;
  uniform float uExt;
  uniform float uSpacing;
  uniform float uNight;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uLow;
  uniform vec3 uTop;
  uniform vec3 uSunDir;
  uniform vec3 uSunCol;
  uniform vec3 uPink;
  uniform vec3 uCyan;
  varying vec3 vW;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  void main() {
    vec2 p = vW.xz;
    float t = uTime;
    // 四组方向波叠加：解析求高度和梯度（法线），比噪声省
    float h = 0.0;
    vec2 g = vec2(0.0);
    #define WAVE(dx, dz, k, s, a) { vec2 d = normalize(vec2(dx, dz)); float ph = dot(d, p) * k + t * s; h += a * sin(ph); g += a * k * cos(ph) * d; }
    WAVE(1.0, 0.3, 0.42, 1.2, 0.30)
    WAVE(-0.4, 1.0, 0.71, 1.6, 0.20)
    WAVE(0.7, -0.8, 1.27, 2.2, 0.11)
    WAVE(-1.0, -0.25, 2.13, 2.9, 0.06)
    vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
    vec3 V = normalize(cameraPosition - vW);
    float fres = 0.05 + 0.95 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
    vec3 R = reflect(-V, N);
    vec3 sky = mix(uLow, uTop, clamp(R.y * 1.4, 0.0, 1.0));
    float n = vnoise(p * 0.09 + vec2(t * 0.03, -t * 0.02)) * 0.65 + vnoise(p * 0.31 - vec2(t * 0.05, t * 0.04)) * 0.35;
    vec3 col = mix(uDeep, uShallow, smoothstep(0.25, 0.85, n));
    col = mix(col, sky, clamp(fres, 0.0, 0.55));
    // 波峰上的细碎亮纹
    col += uShallow * 0.35 * smoothstep(0.32, 0.6, h);
    // 月光 / 阳光闪点
    col += uSunCol * pow(max(dot(R, uSunDir), 0.0), 90.0);

    // 离岸距离（城市是正方形）和沿岸坐标
    float shore = max(abs(p.x), abs(p.y)) - uExt;
    float along = abs(p.x) > abs(p.y) ? p.y : p.x;
    // 岸灯倒影：每盏灯一条往外延伸的彩色光带，被波纹打碎成一段一段
    float c = along / uSpacing;
    float id = floor(c + 0.5);
    float dx = (c - id) * uSpacing + g.x * 0.9 + g.y * 0.9;
    float streak = exp(-dx * dx * 0.9) * exp(-shore / 15.0);
    float broken = smoothstep(0.42, 0.78, vnoise(vec2(shore * 0.5 - t * 0.7, id * 7.31 + h)) * 0.65 + (sin(shore * 1.9 - t * 1.6 + h * 5.0) * 0.5 + 0.5) * 0.35);
    vec3 lamp = mix(uPink, uCyan, step(0.5, fract(id * 0.5)));
    col += lamp * streak * broken * uNight * 1.25;
    // 城市灯光洒在近岸水面上的一层彩色辉光
    vec3 spill = mix(uPink, uCyan, 0.5 + 0.5 * sin(along * 0.045 + 1.3));
    col += spill * exp(-shore / 10.0) * 0.13 * uNight;
    // 岸墙脚下的一圈浪花
    col += vec3(0.75, 0.9, 1.0) * smoothstep(1.6, 0.0, shore) * (0.3 + 0.2 * sin(along * 0.9 + t * 2.4));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function UM(r){const t=Es.merge([ft.fog,{uTime:{value:0},uExt:{value:r},uSpacing:{value:Fl},uDeep:{value:id.clone()},uShallow:{value:sd.clone()},uSunDir:{value:new P(0,1,0)},uSunCol:{value:new ht(0,0,0)},uPink:{value:ed.clone()},uCyan:{value:nd.clone()}}]);t.uNight=we.uNight,t.uLow=we.uReflLow,t.uTop=we.uReflTop;const e=new Pe({uniforms:t,vertexShader:DM,fragmentShader:NM,fog:!0}),n=new ie(new Rn(3e3,3e3),e);return n.rotation.x=-Math.PI/2,n.position.y=Ls,n}function OM(r){const t=new Oe,e=new bn({color:4870498}),n=new bn({color:10134453}),i=-Ls+.05;for(let s=0;s<4;s++){const o=s<2,a=s%2?1:-1,l=new ie(new We(o?r*2+1.2:1.2,i,o?1.2:r*2+1.2),e);l.position.set(o?0:a*(r+.6),Ls+i/2-.05,o?a*(r+.6):0);const c=new ie(new We(o?r*2+1.6:1.6,.3,o?1.6:r*2+1.6),n);c.position.set(l.position.x,.1,l.position.z),t.add(l,c)}return t}function FM(r){const t=[],e=Math.floor((r-3)/Fl);for(let m=-e;m<=e;m++){const x=m*Fl,g=(m%2+2)%2===0?ed:nd;t.push([r-1.2,x,g],[-(r-1.2),x,g],[x,r-1.2,g],[x,-(r-1.2),g])}const n=new Oe,i=new $e(new br(.09,.12,4.2,6),new bn({color:2764604}),t.length),s=new $e(new Wo(.38,10,8),new be({color:16777215}),t.length),o=document.createElement("canvas");o.width=o.height=64;const a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.4,"rgba(255,255,255,0.35)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,64,64);const c=new sc(o),h=new Rn(7,7);h.rotateX(-Math.PI/2);const u=new $e(h,new be({map:c,color:16777215,transparent:!0,opacity:.5,blending:Qn,depthWrite:!1}),t.length),f=new Et,d=new ht;return t.forEach(([m,x,g],p)=>{f.makeTranslation(m,2.1,x),i.setMatrixAt(p,f),f.makeTranslation(m,4.3,x),s.setMatrixAt(p,f),s.setColorAt(p,d.copy(g).multiplyScalar(1.6)),f.makeTranslation(m,.06,x),u.setMatrixAt(p,f),u.setColorAt(p,g)}),u.renderOrder=2,n.add(i,s,u),n.userData.pool=u,n}function kM(){const r=new Df;r.moveTo(-3.2,-1.2),r.lineTo(1.6,-1.2),r.lineTo(3.4,0),r.lineTo(1.6,1.2),r.lineTo(-3.2,1.2),r.closePath();const t=new ac(r,{depth:1.1,bevelEnabled:!1});t.rotateX(-Math.PI/2),t.translate(0,-.3,0);const e=new We(2.2,1.1,1.7);e.translate(-.9,1.3,0);const n=(i,s)=>{const o=new ht(s),a=i.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return i.setAttribute("color",new pe(l,3)),i.toNonIndexed&&i.index?i.toNonIndexed():i};return rd([n(t,15330805),n(e,3358810)])}function zM(){const r=[],t=(e,n,i,s,o,a,l)=>{const c=new We(s,o,a).toNonIndexed();c.translate(e,n,i);const h=new ht(l),u=c.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<u;d++)h.toArray(f,d*3);c.setAttribute("color",new pe(f,3)),r.push(c)};return t(-.9,1.35,.86,1.6,.35,.05,16769162),t(-.9,1.35,-.86,1.6,.35,.05,16769162),t(-.9,2.3,0,.3,.3,.3,16777215),t(1.4,.9,1,.25,.25,.25,3407735),t(1.4,.9,-1,.25,.25,.25,16724821),rd(r)}function BM(){const r=new _e,t=[-3,0,0,-16,0,4.5,-16,0,-4.5,-3,0,.9,-3,0,-.9,-12,0,0],e=[.32,.36,.4,0,0,0,0,0,0,.24,.28,.32,.24,.28,.32,.02,.02,.03];return r.setAttribute("position",new se(t,3)),r.setAttribute("color",new se(e,3)),r.setIndex([0,1,3,0,4,2,3,1,5,4,5,2]),r}function rd(r){let t=0;for(const a of r)t+=a.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t*3);let s=0;for(const a of r){const l=a.index?a.toNonIndexed():a;l.attributes.normal||l.computeVertexNormals(),e.set(l.attributes.position.array,s*3),n.set(l.attributes.normal.array,s*3),i.set(l.attributes.color.array,s*3),s+=l.attributes.position.count}const o=new _e;return o.setAttribute("position",new pe(e,3)),o.setAttribute("normal",new pe(n,3)),o.setAttribute("color",new pe(i,3)),o}function HM(r,t,e,n){const i=2*(r-t),s=Math.PI/2*t,o=4*(i+s);let a=(e%o+o)%o;const l=[[r-t,r-t,0],[-(r-t),r-t,Math.PI/2],[-(r-t),-(r-t),Math.PI],[r-t,-(r-t),3*Math.PI/2]],c=[[r,-(r-t),0,1],[r-t,r,-1,0],[-r,r-t,0,-1],[-(r-t),-r,1,0]];for(let h=0;h<4;h++){if(a<i){const[u,f,d,m]=c[h];return n.x=u+d*a,n.z=f+m*a,n.yaw=Math.atan2(-m,d),n}if(a-=i,a<s){const[u,f,d]=l[h],m=d+a/t;return n.x=u+Math.cos(m)*t,n.z=f+Math.sin(m)*t,n.yaw=Math.atan2(-Math.cos(m),-Math.sin(m)),n}a-=s}return n}class VM{constructor(t,e){this.group=new Oe;const n=new bn({vertexColors:!0}),i=new be({vertexColors:!0}),s=new be({vertexColors:!0,transparent:!0,blending:Qn,depthWrite:!1,side:on});this.body=new $e(kM(),n,e),this.lights=new $e(zM(),i,e),this.wake=new $e(BM(),s,e);for(const o of[this.body,this.lights,this.wake])o.frustumCulled=!1,this.group.add(o);this.list=[];for(let o=0;o<e;o++){const a=16+o*37%70,l=t+a,c=14+a*.4,h=8*(l-c)+2*Math.PI*c;this.list.push({L:l,r:c,s:h*o/e+o*31,v:(o%2?1:-1)*(3.5+o%3*1.2),bob:o*1.7})}this.t=0,this.p={x:0,z:0,yaw:0},this.m=new Et,this.q=new Ie,this.e=new Ke,this.v=new P,this.one=new P(1,1,1),this.update(0)}update(t){this.t+=t;const{p:e,m:n,q:i,e:s,v:o,one:a}=this;this.list.forEach((l,c)=>{l.s+=l.v*t,HM(l.L,l.r,l.s,e);const h=e.yaw+(l.v<0?Math.PI:0),u=Math.sin(this.t*1.3+l.bob);s.set(u*.04,h,Math.sin(this.t*.9+l.bob)*.05),i.setFromEuler(s),o.set(e.x,Ls+.25+u*.12,e.z),n.compose(o,i,a),this.body.setMatrixAt(c,n),this.lights.setMatrixAt(c,n),s.set(0,h,0),i.setFromEuler(s),o.y=Ls+.05,n.compose(o,i,a),this.wake.setMatrixAt(c,n)}),this.body.instanceMatrix.needsUpdate=!0,this.lights.instanceMatrix.needsUpdate=!0,this.wake.instanceMatrix.needsUpdate=!0}}function GM(r,t,e){const n=UM(t+1.2),i=FM(t),s=new VM(t,e?4:7);r.add(n,OM(t),i,s.group);const o=n.material.uniforms;return{shore:t+1.2,seaY:Ls,update(a){o.uTime.value+=a,s.update(a)},setSky(a){o.uDeep.value.copy(LM).lerp(id,a.night),o.uShallow.value.copy(IM).lerp(sd,a.night),o.uSunDir.value.copy(a.sun.dir).normalize(),o.uSunCol.value.copy(a.sun.color).multiplyScalar(a.sun.intensity*.55),i.userData.pool.material.opacity=.15+.45*a.night}}}function WM(r,t,e,n="classic",i=!1){const s=n==="neon",o=s?{out:"#4c5466",road:"#3a3f49",curb:"#7d848f",walk:"#9aa2ad",mid:"#767986",down:"#6a6f7b",plaza:"#5a5e6e",ring:"#6ee7ff",dock:"#868b93"}:{out:"#8fcf6f",road:"#51565f",curb:"#b9b2a6",walk:"#ddd7cb",mid:"#cfc7b9",down:"#c4c8cc",plaza:"#eadfc9",ring:"#d6c7aa",dock:"#bdb6ab"},{half:a,road:l,cell:c,blocks:h,walk:u}=ce,f=a+l/2+(s?4.5:10),d=f*2,m=2048,x=m/d,g=document.createElement("canvas");g.width=g.height=m;const p=g.getContext("2d"),b=M=>(M+f)*x,S=(M,A,y,_,R)=>{p.fillStyle=R,p.fillRect(b(M),b(A),(y-M)*x,(_-A)*x)};if(S(-f,-f,f,f,o.out),s){p.strokeStyle="rgba(255,255,255,0.07)",p.lineWidth=.12*x;for(let M=-f;M<=f;M+=3)p.beginPath(),p.moveTo(b(M),b(-f)),p.lineTo(b(M),b(f)),p.moveTo(b(-f),b(M)),p.lineTo(b(f),b(M)),p.stroke();S(-f,-f,f,-f+.5,"#8a93a6"),S(-f,f-.5,f,f,"#8a93a6"),S(-f,-f,-f+.5,f,"#8a93a6"),S(f-.5,-f,f,f,"#8a93a6")}S(-a-l/2,-a-l/2,a+l/2,a+l/2,o.road);for(const M of t){S(M.x0-.25,M.z0-.25,M.x1+.25,M.z1+.25,o.curb),S(M.x0,M.z0,M.x1,M.z1,o.walk);const A=M.x0+u,y=M.z0+u,_=M.x1-u,R=M.z1-u;if(M.type==="suburb"){S(A,y,_,R,"#98d478");for(let N=0;N<6;N++)N%2&&S(A,y+(R-y)/6*N,_,y+(R-y)/6*(N+1),"#a1da82")}else if(M.type==="mid")S(A,y,_,R,o.mid);else if(M.type==="down")S(A,y,_,R,o.down);else if(M.type==="harbor"){S(M.x0,M.z0,M.x1,M.z1,o.dock),p.strokeStyle="#e8c23a",p.lineWidth=.25*x;for(let N=1;N<4;N++){const D=M.z0+(M.z1-M.z0)/4*N;p.beginPath(),p.moveTo(b(M.x0+1),b(D)),p.lineTo(b(M.x1-1),b(D)),p.stroke()}}else if(M.type==="plaza"){S(A,y,_,R,o.plaza);const N=b((M.x0+M.x1)/2),D=b((M.z0+M.z1)/2);p.strokeStyle=o.ring,p.lineWidth=.5*x;for(let U=2;U<12;U+=2)p.beginPath(),p.arc(N,D,U*x,0,Math.PI*2),p.stroke()}else{S(A,y,_,R,"#8ed36a");const N=b((M.x0+M.x1)/2),D=b((M.z0+M.z1)/2);p.fillStyle="#e8dcc0",p.fillRect(N-.8*x,b(y),1.6*x,(R-y)*x),p.beginPath(),p.arc(N,D,4.2*x,0,Math.PI*2),p.fillStyle="#e8dcc0",p.fill(),p.beginPath(),p.arc(N,D,3.5*x,0,Math.PI*2),p.fillStyle="#5fb4e8",p.fill()}}p.strokeStyle="#f4f1e6",p.lineWidth=.28*x,p.setLineDash([2.2*x,2.2*x]);for(let M=0;M<=h;M++){const A=-a+M*c;for(let y=0;y<h;y++){const _=-a+y*c+l/2+1.5,R=-a+(y+1)*c-l/2-1.5;p.beginPath(),p.moveTo(b(_),b(A)),p.lineTo(b(R),b(A)),p.moveTo(b(A),b(_)),p.lineTo(b(A),b(R)),p.stroke()}}p.setLineDash([]),p.fillStyle="rgba(244,241,230,0.9)";for(let M=0;M<=h;M++)for(let A=0;A<=h;A++){const y=-a+M*c,_=-a+A*c;for(let R=-3;R<=3;R++){const N=R*1.1;S(y+N-.35,_-l/2-1.4,y+N+.35,_-l/2-.2,p.fillStyle),S(y+N-.35,_+l/2+.2,y+N+.35,_+l/2+1.4,p.fillStyle),S(y-l/2-1.4,_+N-.35,y-l/2-.2,_+N+.35,p.fillStyle),S(y+l/2+.2,_+N-.35,y+l/2+1.4,_+N+.35,p.fillStyle)}}const v=new sc(g);v.colorSpace=Se,v.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy());const L=new Oe,T=new ie(new Rn(d,d),new bn({map:v}));if(T.rotation.x=-Math.PI/2,T.receiveShadow=!0,L.add(T),s)L.userData.harbor=GM(L,f,i);else{const M=new ie(new Rn(3e3,3e3),new bn({color:9424751}));M.rotation.x=-Math.PI/2,M.position.y=-.05,L.add(M)}return r.add(L),L}const XM=new Et,Ba=new P,Ci=new Ie,Ru=new P;new Et().makeScale(0,0,0);class Ha{constructor(t,e,n,i,s={}){this.max=i,this.mesh=new $e(e,n,i),this.mesh.instanceMatrix.setUsage(ln),this.mesh.instanceColor=new je(new Float32Array(i*3),3),this.mesh.instanceColor.setUsage(ln),this.mesh.castShadow=s.shadow??!0,this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh),this.P=new Float32Array(i*3),this.V=new Float32Array(i*3),this.Q=new Float32Array(i*4),this.W=new Float32Array(i*3),this.S=new Float32Array(i*3),this.H=new Float32Array(i),this.life=new Float32Array(i),this.rest=new Float32Array(i),this.alive=new Uint8Array(i),this.C=new Float32Array(i*3),this.n=0,this.next=0,this.gravity=s.gravity??34,this.bounce=s.bounce??.32,this.restTime=s.restTime??5,this.maxLife=s.maxLife??14,this.shrink=s.shrink??!1,this.kick=s.kick??!0,this.sea=null}spawn(t,e,n,i,s,o,a,l,c,h,u,f,d=7){const m=this.next;this.next=(this.next+1)%this.max,m>=this.n&&(this.n=m+1);const x=m*3,g=m*4;return this.P[x]=t,this.P[x+1]=e,this.P[x+2]=n,this.V[x]=i,this.V[x+1]=s,this.V[x+2]=o,this.S[x]=a,this.S[x+1]=l,this.S[x+2]=c,this.W[x]=(Math.random()-.5)*d*2,this.W[x+1]=(Math.random()-.5)*d*2,this.W[x+2]=(Math.random()-.5)*d*2,Ci.setFromAxisAngle(Ba.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),Math.random()*6.28),this.Q[g]=Ci.x,this.Q[g+1]=Ci.y,this.Q[g+2]=Ci.z,this.Q[g+3]=Ci.w,this.H[m]=(a+l+c)/6,this.life[m]=0,this.rest[m]=0,this.alive[m]=1,this.C[x]=h,this.C[x+1]=u,this.C[x+2]=f,m}update(t,e){const{P:n,V:i,Q:s,W:o,H:a}=this;for(let l=0;l<this.n;l++){if(!this.alive[l])continue;const c=l*3,h=l*4;if(this.life[l]+=t,this.life[l]>this.maxLife){this.alive[l]=0;continue}if(this.rest[l]>0){if(this.rest[l]+=t,this.rest[l]>this.restTime){n[c+1]-=t*.7,n[c+1]<-a[l]*2&&(this.alive[l]=0);continue}if(this.kick&&e){const y=n[c]-e.x,_=n[c+2]-e.z,R=e.r+a[l],N=y*y+_*_;if(N<R*R&&e.speed>2){const D=Math.sqrt(N)||1,U=e.speed*.7;i[c]=y/D*U+e.vx*.4,i[c+1]=3+e.speed*.25,i[c+2]=_/D*U+e.vz*.4,o[c]=(Math.random()-.5)*12,o[c+2]=(Math.random()-.5)*12,this.rest[l]=0,this.life[l]=Math.min(this.life[l],this.maxLife-4)}}continue}i[c+1]-=this.gravity*t,n[c]+=i[c]*t,n[c+1]+=i[c+1]*t,n[c+2]+=i[c+2]*t;const u=s[h],f=s[h+1],d=s[h+2],m=s[h+3],x=o[c],g=o[c+1],p=o[c+2],b=.5*t;let S=u+b*(x*m+g*d-p*f),v=f+b*(-x*d+g*m+p*u),L=d+b*(x*f-g*u+p*m),T=m+b*(-x*u-g*f-p*d);const M=1/Math.hypot(S,v,L,T);s[h]=S*M,s[h+1]=v*M,s[h+2]=L*M,s[h+3]=T*M;const A=this.sea;if(A&&(n[c]>A.ext||n[c]<-A.ext||n[c+2]>A.ext||n[c+2]<-A.ext)){n[c+1]<A.y&&n[c+1]-i[c+1]*t>=A.y&&A.splash(n[c],n[c+2],a[l]),n[c+1]<A.y&&(i[c]*=.92,i[c+2]*=.92,i[c+1]=Math.max(i[c+1],-2.5),n[c+1]<A.y-a[l]*2-1.5&&(this.alive[l]=0));continue}n[c+1]<a[l]&&(n[c+1]=a[l],i[c+1]<0&&(i[c+1]=-i[c+1]*this.bounce),i[c]*=.62,i[c+2]*=.62,o[c]*=.6,o[c+1]*=.6,o[c+2]*=.6,i[c]*i[c]+i[c+1]*i[c+1]+i[c+2]*i[c+2]<1.2&&(i[c]=i[c+1]=i[c+2]=0,o[c]=o[c+1]=o[c+2]=0,this.rest[l]=1e-4))}}render(){const{P:t,Q:e,S:n,C:i}=this,s=this.mesh.instanceMatrix.array,o=this.mesh.instanceColor.array;let a=0;for(let l=0;l<this.n;l++){if(!this.alive[l])continue;const c=l*3,h=l*4;let u=1;this.shrink&&(u=Math.max(0,1-this.life[l]/this.maxLife)),Ba.set(t[c],t[c+1],t[c+2]),Ci.set(e[h],e[h+1],e[h+2],e[h+3]),Ru.set(n[c]*u,n[c+1]*u,n[c+2]*u),XM.compose(Ba,Ci,Ru).toArray(s,a*16),o[a*3]=i[c],o[a*3+1]=i[c+1],o[a*3+2]=i[c+2],a++}this.mesh.count=a,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.alive.fill(0),this.render()}}class qM{constructor(t,e=8){this.items=[];const n=new Go(.82,1,48);n.rotateX(-Math.PI/2);for(let i=0;i<e;i++){const s=new be({color:16777215,transparent:!0,opacity:0,depthWrite:!1}),o=new ie(n,s);o.visible=!1,o.renderOrder=2,t.add(o),this.items.push({m:o,t:0,T:.5,r0:1,r1:10})}this.next=0}spawn(t,e,n,i,s=16777215,o=.5){const a=this.items[this.next];this.next=(this.next+1)%this.items.length,Object.assign(a,{t:0,T:o,r0:n,r1:i}),a.m.position.set(t,.08,e),a.m.material.color.setHex(s),a.m.visible=!0}update(t){for(const e of this.items){if(!e.m.visible)continue;e.t+=t;const n=Math.min(1,e.t/e.T),i=1-Math.pow(1-n,3);e.m.scale.setScalar(e.r0+(e.r1-e.r0)*i),e.m.material.opacity=.85*(1-n),n>=1&&(e.m.visible=!1)}}}const YM=`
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
}`,jM=`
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
}`;class Cu{constructor(t,e,n=!1){this.max=e,this.additive=n,this.tint=[1,1,1];const i=new Rn(1,1);this.aP=new je(new Float32Array(e*4),4),this.aP.setUsage(ln),i.setAttribute("aP",this.aP);const s=new Pe({vertexShader:YM,fragmentShader:jM,transparent:!0,depthWrite:!1,blending:n?Qn:Oi});this.mesh=new $e(i,s,e),this.mesh.instanceMatrix.setUsage(ln),this.mesh.instanceColor=new je(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(ln),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?6:5,this.mesh.count=e,t.add(this.mesh),this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.S0=new Float32Array(e),this.S1=new Float32Array(e),this.t=new Float32Array(e),this.T=new Float32Array(e),this.rot=new Float32Array(e),this.rotV=new Float32Array(e),this.on=new Uint8Array(e),this.next=0,this.mesh.instanceMatrix.array.fill(0)}spawn(t,e,n,i,s=0,o=1.5,a=0,l=.92,c=.9,h=null){const u=this.next;this.next=(this.next+1)%this.max;const f=u*3;this.P[f]=t,this.P[f+1]=e,this.P[f+2]=n,this.V[f]=s,this.V[f+1]=o,this.V[f+2]=a,this.additive?(this.S0[u]=i*1.7,this.S1[u]=i*2.4):(this.S0[u]=i*1.3,this.S1[u]=i*3.1),this.t[u]=0,this.T[u]=c*(.8+Math.random()*.4),this.rot[u]=Math.random()*6.28,this.rotV[u]=(Math.random()-.5)*1.6,this.aP.array[u*4+2]=Math.random()*10;const d=this.additive?[1,1,1]:this.tint,m=h||[l,l*.97,l*.93];this.mesh.instanceColor.setXYZ(u,m[0]*d[0],m[1]*d[1],m[2]*d[2]),this.mesh.instanceColor.needsUpdate=!0,this.on[u]=1}update(t){const e=this.mesh.instanceMatrix.array,n=this.aP.array,i=Math.exp(-t*2.4),s=this.additive?2.2:.7,o=this.additive?1:.82;for(let a=0;a<this.max;a++){if(!this.on[a])continue;const l=a*16;this.t[a]+=t;const c=this.t[a]/this.T[a];if(c>=1){this.on[a]=0,e.fill(0,l,l+16),n[a*4]=0;continue}const h=a*3;this.V[h]*=i,this.V[h+2]*=i,this.V[h+1]=this.V[h+1]*i+s*t,this.P[h]+=this.V[h]*t,this.P[h+1]+=this.V[h+1]*t,this.P[h+2]+=this.V[h+2]*t,this.rot[a]+=this.rotV[a]*t;const u=this.S0[a]+(this.S1[a]-this.S0[a])*(1-(1-c)*(1-c));e[l]=u,e[l+1]=0,e[l+2]=0,e[l+5]=u,e[l+10]=u,e[l+12]=this.P[h],e[l+13]=this.P[h+1],e[l+14]=this.P[h+2],e[l+15]=1,n[a*4]=o*(c<.12?c/.12:Math.pow(1-(c-.12)/.88,1.5)),n[a*4+1]=this.rot[a]}this.mesh.instanceMatrix.needsUpdate=!0,this.aP.needsUpdate=!0}}const pi=8,sn=new ht,Va=new Ie,uo=new P,$M=new P,Le=r=>new ht(r),Ga=Le(7314632),KM=Le(16763210),ZM=Le(15660024),JM=Le(9067067),QM=[Le(6142799),Le(8179548),Le(4890691)],tb=[Le(4169050),Le(3508813)],fo=Le(4870236),eb=Le(13208139),Pu=Le(14891822),nb=Le(3116891),Lu=[Le(16777215),Le(16765503),Le(10251071),Le(16739179)],ib=[.62,.84,1],sb=Le(15330801),rb=new Et().makeScale(0,0,0);class ob{constructor(t,e=!1,n=null){const i=this.scene=new Tv;i.background=new ht(12575999),i.fog=new tc(13625855,170,430),this.hemi=new A_(14873343,11904386,1.35),i.add(this.hemi);const s=this.sun=new Hf(16773334,2.5);s.castShadow=!0,s.shadow.mapSize.set(e?1024:2048,e?1024:2048);const o=s.shadow.camera;o.left=-55,o.right=55,o.top=55,o.bottom=-55,o.near=1,o.far=220,s.shadow.bias=-4e-4,s.shadow.normalBias=.04,i.add(s,s.target),this.sky=j_(i),this.flashes=[0,1].map(()=>{const l=new Bf(16751168,0,45,2);return i.add(l),l}),this.flashNext=0,this.renderer=t,this.lowEnd=e,this.culler=new fM,this.buildings=new wy(i,900),this.onFallImpact=null,this.buildings.onImpact=(l,c,h)=>{this.fallDebris(l,c,h),this.onFallImpact&&this.onFallImpact(l,c,h)},this.geos=mM(n),this.kitMat=Mu(),this.statics=new bu(i,this.kitMat,this.geos),this.cars=new xM(i,this.kitMat,this.geos),this.buildDecor(i),this.bdecor=null,this.buildings.onHide=l=>{this.bdecor.hide(l,this),this.queueRebuild(l)},this.buildings.onFall=(l,c)=>this.bdecor.fall(l,c),this.buildings.onShake=(l,c,h)=>this.bdecor.shake(l,c,h),this.buildings.onRise=(l,c)=>this.bdecor.rise(l,c),this.rebuildQ=[],this.clock=0,this.rebuildOn=!0,this.onRebuild=null,this.flyCars={};for(const l of Object.keys(Kf)){const c=this.geos[l].clone();c.computeBoundingBox();const h=c.boundingBox;c.translate(0,-(h.min.y+h.max.y)/2,0);const u=new Ha(i,c,this.kitMat,l==="car_bus"?6:12,{restTime:7,maxLife:18,bounce:.38});u.halfH=Math.min(h.max.y-h.min.y,h.max.z-h.min.z)/2,this.flyCars[l]=u}this.geos.boss_tower&&(this.bossMat=Mu(),this.bossMesh=new ie(this.geos.boss_tower,this.bossMat),this.bossMesh.castShadow=this.bossMesh.receiveShadow=!0,i.add(this.bossMesh));const a=new We(1,1,1);this.debris=new Ha(i,a,new bn({color:16777215}),e?900:1600),this.sparks=new Ha(i,a,new be({color:16777215}),320,{shadow:!1,gravity:22,maxLife:.55,shrink:!0,kick:!1}),this.puffs=new Cu(i,e?260:420,!1),this.fire=new Cu(i,e?160:260,!0),this.rings=new qM(i,10),this.stamp=0,this.found=[],this.setSky("dusk"),this.setCity(Ps[0])}setCity(t){this.cityDef=t,this.city=dy(t.seed,t.theme),this.ground&&(this.scene.remove(this.ground),this.ground.traverse(i=>{i.isMesh&&(i.geometry.dispose(),i.material.map&&i.material.map.dispose(),i.material.dispose())})),this.ground=WM(this.scene,this.city.lots,this.renderer,t.theme,this.lowEnd);const e=this.ground.userData.harbor;e&&this.skyPreset&&e.setSky(this.skyPreset);const n=e?{ext:e.shore,y:e.seaY,splash:(i,s,o)=>this.splash(i,e.seaY,s,o)}:null;this.debris.sea=n;for(const i of Object.values(this.flyCars))i.sea=n;this.bdecor&&this.bdecor.dispose(),this.bdecor=new PM(this.scene,this.kitMat,this.geos,this.city.buildings,this.lowEnd),this.bossMesh&&(this.bossMesh.geometry=this.geos[t.boss.model]||this.geos.boss_tower);for(const i of Object.values(this.decor.meshes))i.visible=t.theme==="classic";this.reset()}setSky(t){const e=$_(this,t);return this.ground&&this.ground.userData.harbor&&this.ground.userData.harbor.setSky(e),this.puffs.tint=e.smoke,this.sunDir=e.sun.dir.clone().normalize(),e}reset(){const t=!!this.bossMesh,e=this.cityDef;this.blist=this.city.buildings.map(n=>({...n,hp:n.kind==="boss"?e.boss.hp:n.hp*e.mul,t:"b",cool:0,proxy:t&&n.kind==="boss"})),this.slist=this.city.trees.map(n=>{const i=dM[n.type];return{...n,t:"s",cool:0,hp:i.hp,value:i.value*e.mul,r:i.r*(n.s||1),boom:i.boom}}),this.buildings.build(this.blist),this.bdecor.build(),this.statics.build(this.slist),this.cars.build(this.city.cars);for(const n of this.cars.list)n.value*=e.mul;this.debris.clear(),this.sparks.clear();for(const n of Object.values(this.flyCars))n.clear();this.boss=this.blist.find(n=>n.kind==="boss"),this.landmark=this.blist.find(n=>n.kind==="landmark")||null,this.bossMesh&&this.boss&&(this.bossMesh.position.set(this.boss.x,0,this.boss.z),this.bossMesh.quaternion.identity(),this.bossMesh.visible=!0,this.bossMat.emissive.setScalar(0),this.bossMat.color.setScalar(1)),this.grid=new Map;for(const n of this.blist)this.insert(n,n.x-n.w/2,n.z-n.d/2,n.x+n.w/2,n.z+n.d/2);for(const n of this.slist)this.insert(n,n.x-n.r,n.z-n.r,n.x+n.r,n.z+n.r);this.total=this.blist.reduce((n,i)=>n+(i.kind==="boss"?1500:i.hp),0)+this.slist.reduce((n,i)=>n+i.value,0),this.destroyed=0,this.rebuildQ.length=0}queueRebuild(t){!this.rebuildOn||t.kind==="boss"||this.rebuildQ.push({b:t,at:this.clock+Ca.delay+q(-8,Ca.jitter)})}updateRebuild(t){const e=this.rebuildQ;for(let n=e.length-1;n>=0;n--){const i=e[n];if(this.clock<i.at)continue;const s=i.b,o=Math.max(Math.abs(t.x-s.x)-s.w/2,0),a=Math.max(Math.abs(t.z-s.z)-s.d/2,0);if(Math.hypot(o,a)<t.r*2+6){i.at=this.clock+1.5;continue}e.splice(n,1),this.buildings.rebuild(s,Ca.rise);const l=Math.min(12,4+Math.round((s.w+s.d)/4));for(let c=0;c<l;c++){const h=c/l*Math.PI*2,u=Math.cos(h)*(s.w/2+.4),f=Math.sin(h)*(s.d/2+.4);this.puffs.spawn(s.x+u,.4,s.z+f,q(1.2,2.2),Math.cos(h)*q(1,3),q(.6,1.6),Math.sin(h)*q(1,3),q(.82,.92),1.3)}this.onRebuild&&this.onRebuild(s)}}buildDecor(t){const e=fc(99),n=ce.half+ce.road/2+6,i=[];for(let s=0;s<560;s++){const o=Math.floor(e()*4),a=(e()*2-1)*(n+40),l=n+1.5+Math.pow(e(),1.6)*48,c=o===0||o===1?a:o===2?-l:l,h=o===0?-l:o===1?l:a,u=e();i.push({type:u<.6?"tree_pine":u<.9?"tree_round":"tree_bush",x:c,z:h,s:1.1+e()*1.4,rot:e()*6.28})}this.decor=new bu(t,this.kitMat,this.geos),this.decor.build(i);for(const s of Object.values(this.decor.meshes))s.castShadow=!1,s.receiveShadow=!1}hideCarsNear(t,e,n){const i=this.cars;for(const s of i.list){if(!s.alive)continue;const o=s.x-t,a=s.z-e;o*o+a*a<n*n&&i.meshes[s.type].setMatrixAt(s.li,rb)}i.flush()}insert(t,e,n,i,s){for(let o=Math.floor(e/pi);o<=Math.floor(i/pi);o++)for(let a=Math.floor(n/pi);a<=Math.floor(s/pi);a++){const l=o*4096+a;let c=this.grid.get(l);c||this.grid.set(l,c=[]),c.push(t)}}query(t,e,n){const i=this.found;i.length=0;const s=++this.stamp;for(let o=Math.floor((t-n)/pi);o<=Math.floor((t+n)/pi);o++)for(let a=Math.floor((e-n)/pi);a<=Math.floor((e+n)/pi);a++){const l=this.grid.get(o*4096+a);if(l)for(const c of l)c.alive&&c._s!==s&&(c._s=s,i.push(c))}return i}cull(t){this.culler.update(t,this.scene.fog?this.scene.fog.far:t.far,this.sunDir)}follow(t,e){const n=this.sunDir;this.sun.position.set(t+n.x*95,n.y*95,e+n.z*95),this.sun.target.position.set(t,0,e)}shadowWide(t){const e=t?135:55,n=this.sun.shadow.camera;n.right!==e&&(n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.far=t?320:220,n.updateProjectionMatrix())}update(t,e){this.ground.userData.harbor&&this.ground.userData.harbor.update(t),e&&(this.clock+=t,this.updateRebuild(e)),this.buildings.update(t),this.cars.update(t),this.debris.update(t,e);for(const i of Object.values(this.flyCars))i.update(t,e);this.sparks.update(t,null),this.puffs.update(t),this.fire.update(t),this.rings.update(t);for(const i of this.flashes)i.intensity>.5?i.intensity*=Math.exp(-t*7):i.intensity=0;const n=this.boss;if(this.bossMesh&&n&&n.alive){const i=n.shake*n.shake*.6;this.bossMesh.position.set(n.x+(Math.random()-.5)*i,0,n.z+(Math.random()-.5)*i),this.bossMat.emissive.setScalar(n.flash*.45),this.bossMat.color.setScalar(1-.4*(1-n.hpLeft/n.hp))}else if(this.bossMesh&&n&&n.fall){const i=n.fall,s=Math.min(1,i.t/i.T),o=n.x+i.dx*(n.w/2),a=n.z+i.dz*(n.d/2);Va.setFromAxisAngle($M.set(i.dz,0,-i.dx),Math.PI/2*s*s),uo.set(n.x-o,0,n.z-a).applyQuaternion(Va),this.bossMesh.position.set(o+uo.x,uo.y,a+uo.z),this.bossMesh.quaternion.copy(Va)}}fallenBox(t,e,n){const i=t.x+e*(t.w/2),s=t.z+n*(t.d/2),o=t.kind==="boss"?this.cityDef.boss.h:t.h;return e?{x:i+e*(o/2),z:t.z,w:o,d:t.d,h:t.w,lin:t.lin,roof:null,kind:t.kind}:{x:t.x,z:s+n*(o/2),w:t.w,d:o,h:t.d,lin:t.lin,roof:null,kind:t.kind}}fallDebris(t,e,n){const i=this.fallenBox(t,e,n),s=t.kind==="boss";this.shatterBuilding(i,i.x-e*i.w*.3,i.z-n*i.d*.3,e*5,n*5,s);const o=e?i.w:i.d;for(let a=0;a<Math.min(30,4+o/2);a++){const l=a/Math.max(1,o/2)*o-o/2,c=i.x+(e?l:q(-i.w/2,i.w/2)),h=i.z+(n?l:q(-i.d/2,i.d/2));this.puffs.spawn(c,q(.5,1.8),h,q(1.2,2.2),q(-3,3),q(1,2.5),q(-3,3),q(.82,.95),1.2)}}explosion(t,e,n,i=0){const s=[[2.6,1.15,.28],[2.4,1.7,.5],[2.8,.75,.18]],o=Math.min(24,7+Math.round(n*1.3));for(let l=0;l<o;l++){const c=Math.random()*Math.PI*2,h=q(0,n*.35);this.fire.spawn(t+Math.cos(c)*h,i+q(.6,2.4),e+Math.sin(c)*h,q(.8,1.5)*(n/7),Math.cos(c)*q(2,7),q(2,6),Math.sin(c)*q(2,7),1,q(.35,.7),s[l%3])}for(let l=0;l<Math.round(o*.7);l++){const c=Math.random()*Math.PI*2,h=q(0,n*.5);this.puffs.spawn(t+Math.cos(c)*h,i+q(1,3),e+Math.sin(c)*h,q(1,1.7)*(n/7),Math.cos(c)*q(1,4),q(2,4.5),Math.sin(c)*q(1,4),1,q(1.3,2.2),[.24,.22,.22])}this.rings.spawn(t,e,.5,n*1.3,16752704,.45),this.spark(t,1.2,e,Math.min(30,10+Math.round(n*2)),1.6);const a=this.flashes[this.flashNext];this.flashNext=(this.flashNext+1)%this.flashes.length,a.position.set(t,i+3+n*.3,e),a.distance=n*5,a.intensity=90*n}render(){this.debris.render();for(const t of Object.values(this.flyCars))t.render();this.sparks.render()}spark(t,e,n,i=8,s=1){for(let o=0;o<i;o++){const a=Math.random()*Math.PI*2,l=q(5,13)*s,c=q(.12,.26),h=Math.random()<.5;this.sparks.spawn(t,e,n,Math.cos(a)*l,q(3,10)*s,Math.sin(a)*l,c,c,c,h?1.6:1.4,h?.9:1.25,h?.2:.4,14)}}chips(t,e,n,i,s,o,a=3){sn.setHex(o);for(let l=0;l<a;l++){const c=q(.25,.55);this.debris.spawn(t,e,n,i*q(3,8)+q(-3,3),q(3,8),s*q(3,8)+q(-3,3),c,c,c,sn.r,sn.g,sn.b)}}chunk(t,e,n,i,s,o,a,l,c,h=[3,8],u=4){this.debris.spawn(t,e,n,i+q(-u,u),q(h[0],h[1]),s+q(-u,u),o,a,l,c.r,c.g,c.b,9)}shatterBuilding(t,e,n,i,s,o=!1){o&&this.bossMesh&&(this.bossMesh.visible=!1);const a=t.w*t.h*t.d,l=o?200:Math.min(120,Math.max(8,Math.round(6+Math.sqrt(a)*1.1))),c=Math.max(Math.min(3.4,Math.cbrt(a/l)),Math.cbrt(a/200)),h=Math.max(1,Math.round(t.w/c)),u=Math.max(1,Math.round(t.h/c)),f=Math.max(1,Math.round(t.d/c)),d=t.w/h,m=t.h/u,x=t.d/f,g=t.lin,p=t.roof?new ht(t.roof.color):null;for(let L=0;L<h;L++)for(let T=0;T<u;T++)for(let M=0;M<f;M++){const A=t.x-t.w/2+(L+.5)*d,y=(T+.5)*m,_=t.z-t.d/2+(M+.5)*x;let R=A-e,N=_-n;const D=Math.hypot(R,N)||1;R/=D,N/=D;const U=T/u,H=q(3,10)*(1-U*.65)*(o?.7:1),z=Math.random();let X=g[0],B=g[1],Q=g[2];if(o){const mt=z<.12?KM:z<.4?ZM:null;mt&&(X=mt.r,B=mt.g,Q=mt.b)}else z<.22?(X=Ga.r,B=Ga.g,Q=Ga.b):z<.4&&(X*=.75,B*=.75,Q*=.75);const ot=q(.55,.92);this.debris.spawn(A,y,_,R*H+i*.45*(1-U*.5),q(1,7)*(1-U*.6),N*H+s*.45*(1-U*.5),d*ot,m*ot,x*ot,X,B,Q,o?3:6)}if(p)for(let L=0;L<5;L++){const T=q(.6,1.2);this.debris.spawn(t.x+q(-t.w,t.w)*.4,t.h+.5,t.z+q(-t.d,t.d)*.4,i*.4+q(-5,5),q(4,9),s*.4+q(-5,5),T*1.4,T*.4,T,p.r,p.g,p.b)}const b=Math.max(t.w,t.d),S=Math.min(b,o?12:7),v=Math.min(o?40:16,3+Math.round(l/5));for(let L=0;L<v;L++){const T=q(-.5,.5)*t.w,M=q(-.5,.5)*t.d;this.puffs.spawn(t.x+T,q(.3,Math.min(t.h,4)),t.z+M,S*q(.28,.5),Math.sign(T)*q(1,4),q(.8,2.2),Math.sign(M)*q(1,4),q(.82,.95),o?2.2:1.1)}this.rings.spawn(t.x,t.z,Math.min(b,14)*.5,Math.min(b,20)*(o?3:1.7),16774102,o?1.2:.55),this.spark(e,1,n,o?30:8,o?1.8:1)}shatterStatic(t,e,n){const i=t.s||1,s=t.type;if(s.startsWith("tree")){const o=s==="tree_pine"?tb:QM,a=s==="tree_bush"?5:7,l=s==="tree_bush"?.5:1.8;for(let c=0;c<a;c++){const h=q(.45,.85)*i;this.chunk(t.x+q(-.6,.6),l*i,t.z+q(-.6,.6),e*.5,n*.5,h,h,h,o[c%o.length],[4,9])}s!=="tree_bush"&&this.chunk(t.x,.6*i,t.z,e*.6,n*.6,.35*i,1.2*i,.35*i,JM,[3,6],1),this.puffs.spawn(t.x,1.2,t.z,.9*i,0,1.2,0,.9,.6)}else if(s==="prop_lamp")this.chunk(t.x,1,t.z,e*.6,n*.6,.16,1.7,.16,fo,[3,7],2),this.chunk(t.x,2.7,t.z,e*.6,n*.6,.16,1.5,.16,fo,[3,7],2),this.debris.spawn(t.x,3.4,t.z,e*.7,q(5,9),n*.7,.36,.1,.22,1.7,1.55,.9,10),this.spark(t.x,3.2,t.z,8,.8);else if(s==="prop_hydrant"){for(let o=0;o<4;o++)this.chunk(t.x,.4,t.z,e*.5,n*.5,.22,.22,.22,Pu,[3,7]);for(let o=0;o<14;o++)this.puffs.spawn(t.x+q(-.2,.2),.6,t.z+q(-.2,.2),q(.35,.7),q(-1.5,1.5),q(7,13),q(-1.5,1.5),1,q(.7,1.1),ib)}else if(s==="prop_container"){sn.setHex(t.color||14240314);for(let o=0;o<6;o++)this.debris.spawn(t.x+q(-2,2),(t.y||0)+q(.5,2.2),t.z+q(-1,1),e*.5+q(-5,5),q(4,9),n*.5+q(-5,5),q(1.2,2.2),q(.8,1.6),.12,sn.r,sn.g,sn.b,8);for(let o=0;o<2;o++)this.chunk(t.x,(t.y||0)+1.3,t.z,e*.4,n*.4,.2,2.4,.2,fo,[3,7]);this.puffs.spawn(t.x,(t.y||0)+1.2,t.z,1.6,0,1.2,0,.85,.7)}else if(s==="prop_fueltank")for(let o=0;o<8;o++){const a=o%3?sb:Pu;this.chunk(t.x,q(.5,3),t.z,e*.3,n*.3,q(.8,1.6),q(.6,1.4),.15,a,[6,12],8)}else if(s==="prop_bench"){for(let o=0;o<4;o++)this.chunk(t.x,.5,t.z,e*.5,n*.5,1,.1,.14,eb,[3,7]);for(let o=0;o<2;o++)this.chunk(t.x,.3,t.z,e*.4,n*.4,.1,.45,.1,fo,[2,5])}else{for(let o=0;o<3;o++)this.chunk(t.x,.4,t.z,e*.5,n*.5,.3,.3,.3,nb,[3,7]);for(let o=0;o<6;o++){const a=q(.12,.25);this.chunk(t.x,.8,t.z,e*.4,n*.4,a,a,a,Lu[o%Lu.length],[5,10],5)}}}splash(t,e,n,i){const s=i>.8?4:i>.3?2:1;for(let o=0;o<s;o++)this.puffs.spawn(t+q(-.6,.6)*i,e+.2,n+q(-.6,.6)*i,.5+i*.8,q(-1,1),2.5+i*2,q(-1,1),1,.7,[.8,.9,1])}launchCar(t,e,n,i){const s=this.flyCars[t.type];sn.setHex(t.color);const o=Math.hypot(e,n)||1,a=(i*.9+7)*(t.type==="car_bus"?.6:1),l=s.spawn(t.x,s.halfH+.2,t.z,e/o*a+q(-3,3),q(9,14),n/o*a+q(-3,3),1,1,1,sn.r,sn.g,sn.b,t.type==="car_bus"?5:10);s.H[l]=s.halfH,this.spark(t.x,.8,t.z,6,.8),this.puffs.spawn(t.x,.6,t.z,1.1,0,1.5,0,.8,.6)}}const Iu=new Ie,Du=new P,po=(r,t)=>Math.atan2(Math.sin(r-t),Math.cos(r-t)),ab=r=>{const t=Yt(r,0,1);return t*t*(3-2*t)};function lb(){const t=new Sr(1,0).attributes.position,e=new Set,n=[];for(let i=0;i<t.count;i++){const s=new P().fromBufferAttribute(t,i).normalize(),o=s.toArray().map(l=>l.toFixed(3)).join(",");if(e.has(o))continue;e.add(o);const a=new Bo(.2,.55,5);a.translate(0,1.05,0),a.applyQuaternion(new Ie().setFromUnitVectors(new P(0,1,0),s)),n.push(a.index?a.toNonIndexed():a)}return n.forEach(i=>i.deleteAttribute("uv")),Tr(n)}class cb{constructor(t,e=null){if(this.center=new P,this.onStep=null,this.sizeMul=1,e&&e.__pivots&&e.mon_body){this.monsters={};for(const s of Po){if(!e[s.prefix+"body"])continue;const o=new Q_(t,e,s.prefix,{...s.anim,color:s.color});o.root.visible=!1,this.monsters[s.id]=o}this.monster=this.monsters.rex,this.group=this.monster.root,this.reset(0,0,1);return}this.group=new Oe,this.spin=new Oe,this.group.add(this.spin);const n=new ie(new Sr(1,1),new yr({color:4015188,roughness:.45,metalness:.35,flatShading:!0}));n.castShadow=!0;const i=new ie(lb(),new yr({color:16747069,emissive:16730640,emissiveIntensity:.55,roughness:.4,flatShading:!0}));i.castShadow=!0,this.spikeMat=i.material,this.spin.add(n,i),t.add(this.group),this.reset(0,0,1)}setMonster(t,e=1){if(this.sizeMul=e,!this.monsters||!this.monsters[t])return;const n=this.group.visible;for(const i of Object.values(this.monsters))i.root.visible=!1;this.monster=this.monsters[t],this.group=this.monster.root,this.group.visible=n,this.monster.reset()}reset(t,e,n){this.x=this.px=t,this.z=this.pz=e,this.vx=0,this.vz=0,this.heading=-Math.PI/2,this.turnRate=0,this.stS=0,this.level=n,this.xp=0,this.r=Pa(n)*this.sizeMul,this.power=Zh(n),this.need=Jh(n),this.rVis=this.r,this.rVel=0,this.dashT=0,this.dashCd=0,this.rMul=1,this.rampage=!1,this.monster&&this.monster.reset(),this.render(1,0)}setRMul(t){this.rMul=t,this.r=Pa(this.level)*t*this.sizeMul,this.rVel+=5}get speed(){return Math.hypot(this.vx,this.vz)}get dashing(){return this.dashT>0}addXp(t){this.xp+=t;let e=0;for(;this.xp>=this.need;)this.xp-=this.need,this.level++,this.need=Jh(this.level),e++;return e&&(this.r=Pa(this.level)*this.rMul*this.sizeMul,this.power=Zh(this.level),this.rVel+=6),e}step(t,e,n,i){const s=X_,o=(un.baseSpeed+this.r*2.2)*i.speedMult,a=Math.min(1,Math.hypot(e,n)),l=this.heading;let c=l;const h=a>.02?Math.atan2(n,e):c;if(this.dashT>0){if(this.dashT-=t,a>.2){const f=Yt(po(h,c),-2.5*t,s.dashSteer*t);c+=f;const d=Math.cos(f),m=Math.sin(f),x=this.vx*d-this.vz*m;this.vz=this.vx*m+this.vz*d,this.vx=x}}else{let f=this.vx*Math.cos(c)+this.vz*Math.sin(c),d=0;if(a>.02){const S=Y_(s.turnStill,s.turnRun,Yt(f/o,0,1)),v=Yt(po(h,c)*Me(s.turnEase,t),-S*t,S*t);c+=v;const L=v*s.carry,T=Math.cos(L),M=Math.sin(L),A=this.vx*T-this.vz*M;this.vz=this.vx*M+this.vz*T,this.vx=A;const y=Math.cos(po(h,c));d=a*o*(.35+.65*ab((y+1)/1.6))}this.stS+=(d-this.stS)*Me(d>this.stS?s.targetUp:s.targetDown,t);const m=Math.cos(c),x=Math.sin(c);f=this.vx*m+this.vz*x;const g=this.vz*m-this.vx*x;let p;f>o?p=f+(o-f)*Me(s.overDecel,t):f<0?p=f*Math.exp(-10*t)+this.stS*Me(s.accel,t):p=f+(this.stS-f)*Me(this.stS>f?s.accel:a>.02?s.decel:s.stop,t);const b=g*Math.exp(-10*t);this.vx=m*p-x*b,this.vz=x*p+m*b}this.heading=Math.atan2(Math.sin(c),Math.cos(c)),this.turnRate=po(this.heading,l)/t,this.dashCd>0&&(this.dashCd-=t),this.px=this.x,this.pz=this.z,this.x+=this.vx*t,this.z+=this.vz*t;const u=ce.bound-this.r;this.x>u&&(this.x=u,this.vx=-Math.abs(this.vx)*.5),this.x<-u&&(this.x=-u,this.vx=Math.abs(this.vx)*.5),this.z>u&&(this.z=u,this.vz=-Math.abs(this.vz)*.5),this.z<-u&&(this.z=-u,this.vz=Math.abs(this.vz)*.5)}tryDash(t,e,n,i=null){if(this.dashCd>0)return!1;let s=t,o=e;i?(s=i.x,o=i.y):!s&&!o&&(s=Math.cos(this.heading),o=Math.sin(this.heading));const a=Math.hypot(s,o)||1,l=(un.dashSpeed+this.r*4)*n.speedMult;return this.vx=s/a*l,this.vz=o/a*l,this.heading=Math.atan2(o,s),this.dashT=un.dashTime,this.dashCd=n.dashCooldown,!0}render(t,e){e>0&&(this.rVel+=((this.r-this.rVis)*160-this.rVel*11)*e,this.rVis+=this.rVel*e);const n=this.px+(this.x-this.px)*t,i=this.pz+(this.z-this.pz)*t;if(this.monster){this.center.set(n,this.rVis*1.5*Zn,i),this.monster.update(e,n,i,this.vx,this.vz,this.rVis,this.dashing,this.rampage,this.onStep,-this.heading,this.turnRate);return}this.center.set(n,this.rVis,i),this.group.position.set(n,this.rVis,i),this.group.scale.setScalar(this.rVis);const s=this.speed;s>.01&&e>0&&(Du.set(this.vz/s,0,-this.vx/s),Iu.setFromAxisAngle(Du,s*e/this.rVis),this.spin.quaternion.premultiply(Iu)),this.spikeMat.emissiveIntensity=this.rampage?3.6:this.dashing?2.2:.55}}const Nu=new P,mi=new P,as=new P,Uu=new P,Ou=.12;class hb{constructor(t){this.cam=t,this.t=new P,this.dist=30,this.trauma=0,this.time=0,this.fovKick=0,this.baseFov=50,this.orbitA=0,this.cineMix=0}snap(t,e,n,i){this.aspect=i,this.t.set(t,n*.5,e),this.dist=this.wantDist(n,i)}wantDist(t,e){let n=21+t*7.5;return e<1.25&&(n*=1+(1.25-e)*.95),n}shake(t){this.trauma=Math.min(1,this.trauma+t)}kick(t){this.fovKick=Math.min(1,this.fovKick+t)}zoomOut(t){this.extra=Math.max(this.extra||0,t)}cinematic(t,e,n,i,s,o,a,l){this.cine={t:0,T:o,px:t,pz:e,dx:n,dz:i,h:s,half:a,side:1,spin:1,dk:1,hk:1,blocked:l,picked:!1}}pickCine(t){if(t.picked=!0,!t.blocked)return;Uu.set(t.px-t.dx*2,t.h*.7,t.pz-t.dz*2);let e=1/0;const n={};for(const i of[1,-1])for(const s of[1,-1])for(const o of[1,.75])for(const a of[1,1.8]){Object.assign(t,{side:i,spin:s,dk:o,hk:a});let l=(i<0?.1:0)+(s<0?.05:0)+(o<1?.2:0)+(a>1?.3:0);for(const c of[.2,.5,.85])this.cinePose(t,c*t.T,mi,as),l+=t.blocked(mi,as)+this.cineCrowd(t,mi),c<.3&&(l+=t.blocked(mi,Uu));l<e&&(e=l,Object.assign(n,{side:i,spin:s,dk:o,hk:a}))}Object.assign(t,n)}cineCrowd(t,e){const n=e.x-t.px,i=e.z-t.pz,s=n*t.dx+i*t.dz,o=Math.abs(i*t.dx-n*t.dz);return Math.hypot(Math.max(0,t.h*.4-s,s-t.h),Math.max(0,o-t.half-2))<Math.max(18,t.h*.6)?3:0}cinePose(t,e,n,i){const s=t.px+t.dx*t.h*.25,o=t.pz+t.dz*t.h*.25;i.set(s,t.h*.35,o);const a=(.35+e*.15)*t.spin,l=-t.dz*t.side,c=t.dx*t.side,h=this.aspect||1.6,u=(Math.max(28,t.h*1.2)+t.half)*t.dk*(h<1.25?1+(1.25-h)*.95:1),f=l*Math.cos(a)-t.dx*Math.sin(a)*.6,d=c*Math.cos(a)-t.dz*Math.sin(a)*.6,m=Math.max(0,e-(t.T-.9))*(4+t.h*.15);n.set(s+f*u,(5+t.h*.17)*t.hk+m,o+d*u)}update(t,e,n,i,s,o,a){if(this.time+=t,this.aspect=a,this.cineMix=0,this.cine){const l=this.cine;if(l.t+=t,l.t>=l.T)this.cine=null;else if(l.t>=Ou){l.picked||this.pickCine(l),this.followPose(t,e,n,i,s,o,a);const c=this.cam.position.x,h=this.cam.position.y,u=this.cam.position.z;this.cinePose(l,l.t,mi,as);const f=Math.min(1,(l.t-Ou)/.3,(l.T-l.t)/.45),d=f*f*(3-2*f);this.cineMix=d,this.cam.position.set(c+(mi.x-c)*d,h+(mi.y-h)*d,u+(mi.z-u)*d),Nu.set(this.t.x+(as.x-this.t.x)*d,this.t.y+(as.y-this.t.y)*d,this.t.z+(as.z-this.t.z)*d),this.cam.lookAt(Nu);const m=this.baseFov+8*d;Math.abs(this.cam.fov-m)>.01&&(this.cam.fov=m,this.cam.updateProjectionMatrix());return}}this.followPose(t,e,n,i,s,o,a)}followPose(t,e,n,i,s,o,a){const c=Me(5.5,t);this.t.x+=(e+i*.32-this.t.x)*c,this.t.z+=(n+s*.32-this.t.z)*c,this.t.y=o*1.5;const h=this.extra||0;this.dist+=(this.wantDist(o,a)*(1+h)-this.dist)*Me(h>.05?3.5:2.2,t),this.extra=Math.max(0,h-t*.4);const u=.9,f=this.trauma*this.trauma,d=this.time,m=f*1.6*(Math.sin(d*47.3)*.6+Math.sin(d*91.7)*.4),x=f*1.2*(Math.sin(d*53.1)*.6+Math.sin(d*77.9)*.4),g=f*1.6*(Math.sin(d*61.7)*.6+Math.sin(d*83.3)*.4);this.cam.position.set(this.t.x+m,this.t.y+Math.sin(u)*this.dist+x,this.t.z+Math.cos(u)*this.dist+g),this.cam.lookAt(this.t.x+m*.3,this.t.y,this.t.z+g*.3),this.trauma=Math.max(0,this.trauma-t*1.7),this.fovKick=Math.max(0,this.fovKick-t*2.5);const p=this.baseFov+this.fovKick*9;Math.abs(this.cam.fov-p)>.01&&(this.cam.fov=p,this.cam.updateProjectionMatrix())}hero(t,e,n,i){this.time+=t;const s=this.time,o=Math.sin(s*.15)*.07,a=i*(8.8+Math.sin(s*.11)*1),l=this.trauma*this.trauma,c=l*.9*Math.sin(s*47.3),h=l*.7*Math.sin(s*53.1);this.cam.position.set(e+Math.sin(o)*a+c,i*1.45+h,n+Math.cos(o)*a),this.cam.lookAt(e,i*2.05,n),this.trauma=Math.max(0,this.trauma-t*1.7),this.cam.fov!==this.baseFov&&(this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix())}orbit(t){this.time+=t,this.orbitA+=t*.07;const e=150;this.cam.position.set(Math.sin(this.orbitA)*e,95,Math.cos(this.orbitA)*e),this.cam.lookAt(0,12,0),this.cam.fov!==this.baseFov&&(this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix())}}const ub=230,fb=14;class db{constructor(t){this.keys=new Set,this.dashQueued=!1,this.dashDir=null,this.joy={id:-1,sx:0,sy:0,x:0,y:0,ox:0,oy:0,t0:0,far:0},this.joyEl=document.getElementById("joy"),this.knob=this.joyEl.querySelector(".knob"),this.R=56,this.lastKind="mouse",this.ballScreen=null;const e=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];window.addEventListener("keydown",s=>{e.includes(s.code)&&s.preventDefault(),this.keys.add(s.code),!s.repeat&&["Space","ShiftLeft","ShiftRight","KeyJ"].includes(s.code)&&(this.dashQueued=!0)}),window.addEventListener("keyup",s=>this.keys.delete(s.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.endJoy()}),t.addEventListener("pointerdown",s=>{if(this.lastKind=s.pointerType,s.button===2){this.dashQueued=!0;return}if(this.joy.id!==-1){this.dashQueued=!0;return}this.joy.id=s.pointerId,this.joy.mouse=s.pointerType==="mouse",this.joy.sx=this.joy.x=this.joy.ox=s.clientX,this.joy.sy=this.joy.y=this.joy.oy=s.clientY,this.joy.t0=performance.now(),this.joy.far=0,this.joy.mouse||(this.joyEl.style.left=s.clientX+"px",this.joyEl.style.top=s.clientY+"px",this.knob.style.transform="translate(0px,0px)",this.joyEl.classList.add("on"));try{t.setPointerCapture(s.pointerId)}catch{}}),t.addEventListener("pointermove",s=>{if(s.pointerId!==this.joy.id||(this.joy.x=s.clientX,this.joy.y=s.clientY,this.joy.far=Math.max(this.joy.far,Math.hypot(s.clientX-this.joy.ox,s.clientY-this.joy.oy)),this.joy.mouse))return;let o=this.joy.x-this.joy.sx,a=this.joy.y-this.joy.sy;const l=Math.hypot(o,a);if(l>this.R){const c=(l-this.R)/l;this.joy.sx+=o*c,this.joy.sy+=a*c,this.joyEl.style.left=this.joy.sx+"px",this.joyEl.style.top=this.joy.sy+"px",o=this.joy.x-this.joy.sx,a=this.joy.y-this.joy.sy}this.knob.style.transform=`translate(${o}px,${a}px)`});const n=s=>{if(s.pointerId===this.joy.id){if(s.type==="pointerup"&&performance.now()-this.joy.t0<ub&&this.joy.far<fb){this.dashQueued=!0,this.dashDir=null;const o=this.ballScreen;if(this.joy.mouse&&o){const a=s.clientX-o.x,l=s.clientY-o.y,c=Math.hypot(a,l);c>16&&(this.dashDir={x:a/c,y:l/c})}}this.endJoy()}};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("contextmenu",s=>s.preventDefault()),document.getElementById("dashBtn").addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),this.dashQueued=!0})}endJoy(){this.joy.id=-1,this.joyEl.classList.remove("on")}move(){const t=this.keys;let e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyS")||t.has("ArrowDown")?1:0)-(t.has("KeyW")||t.has("ArrowUp")?1:0);if(e||n){const i=Math.hypot(e,n);return{x:e/i,y:n/i}}if(this.joy.id!==-1&&this.joy.mouse&&this.ballScreen){const i=this.ballScreen,s=this.joy.x-i.x,o=this.joy.y-i.y,a=Math.hypot(s,o);if(a<16)return{x:0,y:0};const l=Math.min(1,(a-16)/110);return{x:s/a*l,y:o/a*l}}if(this.joy.id!==-1){const i=this.joy.x-this.joy.sx,s=this.joy.y-this.joy.sy,o=Math.hypot(i,s);if(o<8)return{x:0,y:0};const a=Math.min(1,(o-8)/(this.R-28));return{x:i/o*a,y:s/o*a}}return{x:0,y:0}}consumeDash(){const t=this.dashQueued;return this.dashQueued=!1,t}takeDashDir(){const t=this.dashDir;return this.dashDir=null,t}reset(){this.dashQueued=!1,this.dashDir=null,this.endJoy()}}class pb{constructor(){this.ctx=null,this.muted=!1,this.vol={music:1,sfx:1},this.lastBoom=0,this.music={on:!1,step:0,next:0,timer:null}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(e.destination);const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,n.connect(this.master),this.sfx=e.createGain(),this.sfx.gain.value=.9*this.vol.sfx,this.sfx.connect(n),this.mus=e.createGain(),this.mus.gain.value=.3*this.vol.music,this.mus.connect(n);const i=e.sampleRate;this.noiseBuf=e.createBuffer(1,i,e.sampleRate);const s=this.noiseBuf.getChannelData(0);for(let o=0;o<i;o++)s[o]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.ctx&&this.master.gain.setTargetAtTime(t?0:.85,this.ctx.currentTime,.03)}setVolumes(t,e){if(this.vol={music:t,sfx:e},!this.ctx)return;const n=this.ctx.currentTime;this.mus.gain.setTargetAtTime(.3*t,n,.03),this.sfx.gain.setTargetAtTime(.9*e,n,.03)}get ok(){return this.ctx&&this.ctx.state==="running"&&!this.muted}noise(t,e,n,i,s,o=this.ctx.currentTime,a=this.sfx,l=1){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuf,c.loop=!0;const h=this.ctx.createBiquadFilter();h.type=e,h.Q.value=l,h.frequency.setValueAtTime(n,o),h.frequency.exponentialRampToValueAtTime(Math.max(20,i),o+t);const u=this.ctx.createGain();u.gain.setValueAtTime(s,o),u.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(h).connect(u).connect(a),c.start(o,Math.random()*.5),c.stop(o+t+.05)}tone(t,e,n,i,s,o=this.ctx.currentTime,a=this.sfx){const l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o+i);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.005),c.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c).connect(a),l.start(o),l.stop(o+i+.05)}boom(t=.5){if(!this.ok)return;const e=this.ctx.currentTime;if(e-this.lastBoom<.035)return;this.lastBoom=e;const n=Math.min(1,t);this.noise(.22+n*.6,"lowpass",1400+n*900,90,.45+n*.5),this.tone("sine",120-n*30,34,.18+n*.45,.35+n*.55),n>.3&&this.noise(.08,"highpass",3e3,1500,.2*n)}crunch(){this.ok&&(this.noise(.09,"bandpass",2600,700,.4,void 0,void 0,2),this.tone("square",240,90,.06,.08))}splash(){this.ok&&(this.noise(.6,"bandpass",2200,700,.32,void 0,void 0,.7),this.crunch())}clank(){this.ok&&(this.tone("triangle",520,470,.14,.32),this.tone("square",1310,1220,.08,.05),this.noise(.05,"highpass",4e3,2500,.18))}coin(t=0){if(!this.ok)return;const e=880*Math.pow(2,Math.min(t,18)/12);this.tone("square",e,e,.07,.05)}levelUp(){if(!this.ok)return;const t=this.ctx.currentTime;[523,659,784,1047].forEach((e,n)=>this.tone("triangle",e,e,.16,.22,t+n*.07))}roar(t=1){if(!this.ok)return;const e=this.ctx,n=e.currentTime;if(n-(this.lastRoar||0)<.4)return;this.lastRoar=n;const i=Math.min(t,2),s=.75+i*.45,o=105-i*22,a=e.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(o,n),a.frequency.linearRampToValueAtTime(o*1.45,n+.16),a.frequency.exponentialRampToValueAtTime(o*.55,n+s);const l=e.createOscillator();l.frequency.value=26;const c=e.createGain();if(c.gain.value=o*.12,l.connect(c).connect(a.frequency),!this.dist){const d=new Float32Array(256);for(let m=0;m<256;m++)d[m]=Math.tanh((m/255*2-1)*4);this.dist=d}const h=e.createWaveShaper();h.curve=this.dist;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(1100,n),u.frequency.exponentialRampToValueAtTime(260,n+s);const f=e.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(.42,n+.07),f.gain.setValueAtTime(.42,n+s*.55),f.gain.exponentialRampToValueAtTime(.001,n+s),a.connect(h).connect(u).connect(f).connect(this.sfx),a.start(n),a.stop(n+s+.05),l.start(n),l.stop(n+s+.05),this.noise(s*.9,"bandpass",900,260,.3,n,this.sfx,2.5)}stomp(t=.5){if(!this.ok||t<.05)return;const e=this.ctx.currentTime;e-(this.lastStomp||0)<.12||(this.lastStomp=e,this.tone("sine",70-t*25,28,.16+t*.14,.18+t*.32),this.noise(.12+t*.1,"lowpass",380,60,.08+t*.18))}pickOpen(){if(!this.ok)return;const t=this.ctx.currentTime;[523,784,1047,1568].forEach((e,n)=>this.tone("triangle",e,e*1.01,.24,.12,t+n*.05)),this.noise(.35,"highpass",4e3,9e3,.06,t)}pick(){if(!this.ok)return;const t=this.ctx.currentTime;[392,523,659,784].forEach(e=>this.tone("triangle",e,e,.45,.1,t)),this.tone("sawtooth",220,880,.3,.05,t),this.noise(.3,"bandpass",600,3e3,.12,t,this.sfx,1.2)}breath(){if(!this.ok)return;const t=this.ctx.currentTime;this.noise(.85,"bandpass",500,1500,.45,t,this.sfx,.8),this.noise(.8,"lowpass",400,120,.3,t)}zap(){if(!this.ok)return;const t=this.ctx.currentTime;for(let e=0;e<4;e++)this.noise(.05,"highpass",3e3,6e3,.22,t+e*.035);this.tone("square",1800,120,.22,.05,t),this.tone("sawtooth",90,40,.3,.12,t)}whoosh(){this.ok&&this.noise(.38,"bandpass",280,2400,.4,void 0,void 0,2)}missile(){if(!this.ok)return;const t=this.ctx.currentTime;t-(this.lastMissile||0)<.05||(this.lastMissile=t,this.noise(.22,"highpass",1800,5200,.12,t),this.tone("sawtooth",320,950,.18,.04,t))}dash(){this.ok&&this.noise(.28,"bandpass",500,2600,.35,void 0,void 0,1.5)}collapse(){this.ok&&(this.noise(2.4,"lowpass",500,50,.95),this.tone("sine",70,28,1.6,.8))}tick(t=!1){this.ok&&this.tone("square",t?1500:1100,t?1500:1100,.04,.06)}buzzer(){this.ok&&(this.tone("sawtooth",330,160,.7,.18),this.tone("sawtooth",336,164,.7,.14))}siren(){if(!this.ok)return;const t=this.ctx.currentTime;for(let e=0;e<2;e++)this.tone("square",960,640,.3,.045,t+e*.32),this.tone("square",640,960,.3,.03,t+e*.32+.16)}cannon(){this.ok&&(this.noise(.3,"lowpass",900,120,.4),this.tone("sine",95,40,.3,.45))}hurt(){this.ok&&(this.tone("sawtooth",170,55,.28,.22),this.noise(.18,"lowpass",1400,200,.35))}explode(t=1){this.ok&&(this.lastBoom=0,this.boom(t),this.noise(.5+t*.4,"highpass",2500,800,.18*t))}timber(){this.ok&&(this.noise(1.1,"lowpass",700,70,.45),this.tone("triangle",150,48,1,.3))}rampageStart(){if(!this.ok)return;const t=this.ctx.currentTime;[262,330,392,523,659,784].forEach((e,n)=>this.tone("sawtooth",e,e*1.02,.2,.1,t+n*.05)),this.noise(.7,"bandpass",300,3200,.35,t,void 0,1.2)}setTempo(t){this.music.bpm=t}buy(){if(!this.ok)return;const t=this.ctx.currentTime;this.tone("square",988,988,.06,.07,t),this.tone("square",1319,1319,.12,.07,t+.06)}startMusic(){!this.ctx||this.music.on||(this.music.on=!0,this.music.step=0,this.music.next=this.ctx.currentTime+.1,this.music.timer=setInterval(()=>this.schedule(),40))}stopMusic(){this.music.on=!1,clearInterval(this.music.timer)}schedule(){if(!this.ctx||!this.music.on)return;const t=60/(this.music.bpm||128)/4,e=[110,87.31,130.81,98];for(;this.music.next<this.ctx.currentTime+.15;){const n=this.music.step%16,i=Math.floor(this.music.step/16)%4,s=this.music.next,o=this.mus;if(n%4===0&&this.tone("sine",150,42,.16,.9,s,o),(n===4||n===12)&&this.noise(.13,"bandpass",1900,1200,.38,s,o,.8),n%4===2&&this.noise(.04,"highpass",8e3,6e3,.14,s,o),[0,3,6,8,11,14].includes(n)){const a=e[i]*(n===6||n===14?2:1);this.tone("sawtooth",a,a,.11,.16,s,o)}if(i%2===1&&(n===2||n===10)){const a=e[i]*4;this.tone("square",a,a,.08,.035,s,o)}this.music.next+=t,this.music.step++}}}const od=["start","speed","time","cash","dash","armor","fire","tail","stomp","missile","roar","hide","stride","horns","claws","hunger","rage","gold","snack","loot","sunny","neon","lock"],wo=6,mb=Math.ceil(od.length/wo);function Xn(r){const t=od.indexOf(r);if(t<0)return"";const e=t%wo/(wo-1)*100,n=Math.floor(t/wo)/(mb-1)*100;return`<i class="ico" style="background-position:${+e.toFixed(3)}% ${+n.toFixed(3)}%" aria-hidden="true"></i>`}const Nt=r=>document.getElementById(r),gb=r=>r<0?0:r>1?1:r;class xb{constructor(){this.el={hud:Nt("hud"),cash:Nt("cashVal"),cashPill:document.querySelector(".cash"),timer:Nt("timer"),cityFill:Nt("cityFill"),cityPct:Nt("cityPct"),lvl:Nt("lvl"),levelBox:Nt("levelBox"),xpFill:Nt("xpFill"),combo:Nt("combo"),dash:Nt("dashBtn"),banner:Nt("banner"),floaters:Nt("floaters"),title:Nt("title"),results:Nt("results"),resTitle:Nt("resTitle"),resEarned:Nt("resEarned"),resStats:Nt("resStats"),bank:Nt("bankVal"),shop:Nt("shop"),again:Nt("againBtn"),mute:Nt("muteBtn"),hint:Nt("hint"),hintText:Nt("hintText"),bossBar:Nt("bossBar"),bossFill:Nt("bossFill"),wanted:Nt("wanted"),tbonus:Nt("tbonus"),hpFill:Nt("hpFill"),rageFill:Nt("rageFill"),rageBar:document.querySelector(".bar.rage"),rageLbl:Nt("rageLbl"),fx:Nt("fx"),monsters:Nt("monsters"),cities:Nt("cities"),pick:Nt("pick"),pickTitle:Nt("pickTitle"),pickCards:Nt("pickCards"),skillBar:Nt("skillBar"),pause:Nt("pause"),pauseBtn:Nt("pauseBtn"),resume:Nt("resumeBtn"),quit:Nt("quitBtn"),volMusic:Nt("volMusic"),volSfx:Nt("volSfx"),qualSeg:Nt("qualSeg"),autoSeg:Nt("autoSeg"),pickSeg:Nt("pickSeg"),pauseHint:Nt("pauseHint"),titleHint:Nt("titleHint"),missions:Nt("missions"),daily:Nt("daily"),dailyTitle:Nt("dailyTitle"),dailyPips:Nt("dailyPips"),dailyBtn:Nt("dailyBtn"),dailyNext:Nt("dailyNext")},this.fl=[];for(let t=0;t<30;t++){const e=document.createElement("div");e.className="fl",e.style.opacity="0",this.el.floaters.appendChild(e),this.fl.push({d:e,on:!1,x:0,y:0,t:0,T:.9})}this.flNext=0,this.cache={},this.comboShown=0}put(t,e,n,i="textContent"){this.cache[t]!==n&&(this.cache[t]=n,i==="width"?e.style.width=n:e[i]=n)}show(t,e){this.el[t].classList.toggle("hidden",!e)}showPause(t,e){this.show("pause",t),t&&(this.el.volMusic.value=String(Math.round(e.music*100)),this.el.volSfx.value=String(Math.round(e.sfx*100)),this.quality(e.quality),this.autoDash(e.autoDash),this.autoPick(e.autoPick),this.el.pauseHint.classList.toggle("hidden",!!e.touch))}quality(t){for(const e of this.el.qualSeg.children)e.classList.toggle("on",e.dataset.q===t)}autoDash(t){for(const e of this.el.autoSeg.children)e.classList.toggle("on",e.dataset.a===(t?"on":"off"))}autoPick(t){for(const e of this.el.pickSeg.children)e.classList.toggle("on",e.dataset.p===(t?"auto":"pick"))}titleHint(t){this.el.titleHint.textContent=Y(t?"Drag to stomp · Tap to charge":"Hold mouse or WASD to stomp · Click / SPACE to charge")}missions(t){const e=this.el.missions;if(e.children.length!==t.list.length){e.innerHTML=t.list.map(()=>'<div class="ms"><span class="t"></span><b></b></div>').join("");for(const n of Object.keys(this.cache))n.startsWith("ms")&&delete this.cache[n]}t.list.forEach((n,i)=>{const s=e.children[i],o=t.progress(n);this.put("ms"+i+"t",s.firstChild,n.text),this.put("ms"+i+"p",s.lastChild,n.done?"✓":n.stat==="city"?`${o}%`:`${o}/${n.goal}`),this.put("ms"+i+"c",s,n.done?"ms done":"ms","className")})}showDaily(t){this.el.dailyTitle.textContent=Y("DAILY BONUS · DAY {0}",t.streak),this.el.dailyBtn.textContent=Y("CLAIM +${0}",Ye(t.cash)),[...this.el.dailyPips.children].forEach((e,n)=>e.classList.toggle("on",n<Math.min(t.streak,7))),this.el.daily.classList.remove("claimed"),this.show("daily",!0)}dailyClaimed(t){this.el.daily.classList.add("claimed"),this.el.dailyBtn.textContent=Y("✓ +${0} IN BANK",Ye(t)),setTimeout(()=>this.hideDaily(),1600)}hideDaily(){this.show("daily",!1)}hud(t){this.put("cash",this.el.cash,Ye(t.cash));const e=Math.ceil(Math.max(0,t.time));this.put("time",this.el.timer,String(e)),this.put("low",this.el.timer,e<=10?"low txt":"txt","className");const n=Math.floor(t.city*100);this.put("cityW",this.el.cityFill,Math.min(100,t.city*100).toFixed(1)+"%","width"),this.put("cityP",this.el.cityPct,Y("CITY {0}%",n)),this.put("lvl",this.el.lvl,`LV ${t.level}`),this.put("xp",this.el.xpFill,(t.xp*100).toFixed(1)+"%","width"),this.el.dash.style.setProperty("--cd",t.dashCd.toFixed(3))}stars(t,e=!1){const n=this.el.wanted.children;for(let i=0;i<n.length;i++)n[i].classList.toggle("on",i<t);e&&this.restart(this.el.wanted,"flash")}bars(t,e,n){this.put("hpW",this.el.hpFill,(Math.max(0,t)*100).toFixed(1)+"%","width"),this.put("rageW",this.el.rageFill,(Math.max(0,e)*100).toFixed(1)+"%","width");const i=n||e>=1;this.put("rageFull",this.el.rageBar,i?"bar rage full":"bar rage","className"),this.put("rageLbl",this.el.rageLbl,Y(n?"RAMPAGE!":"RAMPAGE"))}showPick(t,e,n,i=-1){const s=this.el.pickCards;s.innerHTML="",this.el.pickTitle.textContent=Y("LEVEL {0}!",t),e.forEach((o,a)=>{const l=document.createElement("button");l.className=`pcard ${o.kind}${o.lv===0?" new":""}${a===i?" rec":""}`,l.style.animationDelay=(a*.08).toFixed(2)+"s";const c=o.kind==="extra"?Y("BONUS"):o.lv===0?Y("NEW!"):`LV ${o.lv} → ${o.lv+1}`,h=o.max?"●".repeat(o.lv+1)+"○".repeat(Math.max(0,o.max-o.lv-1)):"",u=o.kind==="active"?Y("AUTO POWER"):o.kind==="passive"?Y("PASSIVE"):"";l.innerHTML=`<span class="pk-key">${a+1}</span><span class="pk-ic">${Xn(o.icon)}</span><span class="pk-tx"><span class="pk-nm">${o.name}</span><span class="pk-lv">${c}</span><span class="pk-ds">${o.desc}</span><span class="pk-pips">${h}</span><span class="pk-tag">${u}</span></span>`+(a===i?`<span class="pk-auto">${Y("AUTO")}</span><span class="pk-timer"><i></i></span>`:""),l.addEventListener("click",f=>{f.stopPropagation(),n(a)}),s.appendChild(l)}),this.pickBar=s.querySelector(".pk-timer i"),this.show("pick",!0),document.getElementById("ui").classList.add("picking")}pickTimer(t){this.pickBar&&(this.pickBar.style.transform=`scaleX(${gb(t).toFixed(3)})`)}hidePick(){this.show("pick",!1),this.pickBar=null,document.getElementById("ui").classList.remove("picking")}skillBar(t){const e=t.map(i=>i.id+i.lv).join(","),n=this.el.skillBar;this.cache.skills!==e&&(this.cache.skills=e,n.innerHTML=t.map(i=>`<div class="sk ${i.kind}">${Xn(i.icon)}<b>${i.lv}</b></div>`).join(""));for(let i=0;i<t.length;i++){const s=n.children[i];if(!s)continue;const o=t[i],a=o.cd.toFixed(2);s.dataset.cd!==a&&(s.dataset.cd=a,s.style.setProperty("--cd",a)),s.classList.toggle("fire",o.flash>0)}}hurt(){this.restart(this.el.fx,"hurt")}rampage(t){this.el.fx.classList.toggle("rampage",t)}timeBonus(t){this.el.tbonus.textContent=Y("+{0}s",t.toFixed(1)),this.restart(this.el.tbonus,"show")}restart(t,e){t.classList.remove(e),t.offsetWidth,t.classList.add(e)}hint(t){t?(this.put("hintT",this.el.hintText,t),this.el.hint.classList.add("show")):this.el.hint.classList.remove("show")}boss(t){const e=t===null;this.put("bossHidden",this.el.bossBar,e?"hidden":"","className"),e||this.put("bossW",this.el.bossFill,(t*100).toFixed(1)+"%","width")}countUp(t,e,n=900){const i=performance.now(),s=o=>{const a=Math.min(1,(o-i)/n);t.textContent=Ye(e*(1-Math.pow(1-a,3))),a<1&&requestAnimationFrame(s)};t.textContent="0",requestAnimationFrame(s)}bumpCash(){const t=this.el.cashPill;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}levelUp(){const t=this.el.levelBox;t.classList.remove("up"),t.offsetWidth,t.classList.add("up")}combo(t){const e=this.el.combo;if(t<3){this.comboShown&&e.classList.remove("show"),this.comboShown=0;return}if(t===this.comboShown)return;this.comboShown=t;const n=(1+Math.min(t,40)*.05).toFixed(2).replace(/0$/,"");e.innerHTML=`x${t}<small>${Y("COMBO · CASH x{0}",n)}</small>`,e.style.color=t>=30?"#ff4a3d":t>=15?"#ff9a3c":"#ffcf3a",e.classList.add("show"),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}banner(t,e="",n=!1){const i=this.el.banner;i.innerHTML=t+(e?`<small>${e}</small>`:""),i.className="banner txt"+(n?" gold":""),i.offsetWidth,i.classList.add("show")}floater(t,e,n,i=!1){const s=this.fl[this.flNext];this.flNext=(this.flNext+1)%this.fl.length,s.on=!0,s.x=t+(Math.random()-.5)*30,s.y=e-10,s.t=0,s.T=i?1.3:.85,s.d.textContent=n,s.d.className=i?"fl big":"fl"}updateFloaters(t){for(const e of this.fl){if(!e.on)continue;e.t+=t;const n=e.t/e.T;if(n>=1){e.on=!1,e.d.style.opacity="0";continue}const i=e.y-70*(1-Math.pow(1-n,2)),s=n<.15?.6+n/.15*.6:1.2-Math.min(.2,(n-.15)*.6);e.d.style.transform=`translate(${e.x}px, ${i}px) translate(-50%, -50%) scale(${s})`,e.d.style.opacity=String(n>.7?(1-n)/.3:1)}}results(t,e){this.el.banner.className="banner txt",this.el.resTitle.textContent=Y(t.wrecked?"WRECKED!":t.boss?"CITY CRUSHED!":t.quit?"ROUND OVER":"TIME'S UP!"),this.countUp(this.el.resEarned,t.earned),this.el.resStats.innerHTML=`<span>${Y("Destroyed")} <b>${Math.floor(t.city*100)}%</b></span><span>${Y("Best combo")} <b>x${t.bestCombo}</b></span><span>${Y("Reached")} <b>LV ${t.level}</b></span><span>${Y("Smashed")} <b>${t.smashed}</b></span><span>${Y("Cops & tanks")} <b>${t.cops||0}</b></span>`+(t.missions?`<span>${Y("Missions")} <b>${t.missions.done}/${t.missions.total}</b>${t.missions.cash?` <b class="res-ms">+$${Ye(t.missions.cash)}</b>`:""}</span>`:"")+(t.powers&&t.powers.length?`<span class="res-pw">${Y("Powers")} ${t.powers.map(n=>`${Xn(n.icon)}<b>${n.lv}</b>`).join(" ")}</span>`:"")+(t.newCity?`<span class="res-new">${Xn(t.newCity.icon)} ${Y("{0} UNLOCKED! Pick it below",Y(t.newCity.name))}</span>`:""),this.el.bank.textContent=Ye(e),this.el.dailyNext.textContent=t.dailyNext?Y("Come back tomorrow for DAY {0} bonus: +${1}",t.dailyNext.streak,Ye(t.dailyNext.cash)):""}shop(t,e){const n=this.el.shop;n.innerHTML="",q_.forEach((i,s)=>{const o=t.upg[i.id],a=o>=i.max,l=Gf(i,o),c=document.createElement("div");c.className="card",c.innerHTML=`<div class="ic">${Xn(i.icon)}</div><div class="nm">${Y(i.name)}</div><div class="lv">LV ${o}${a?" "+Y("(MAX)"):""}</div><div class="ef">${a?i.eff(o):"&rarr; "+i.eff(o+1)}</div>`;const h=document.createElement("button");h.className="buy",h.textContent=a?Y("MAX"):`$${Ye(l)}`,h.disabled=a||t.cash<l,h.addEventListener("click",()=>e(i,s)),c.appendChild(h),n.appendChild(c)}),this.el.bank.textContent=Ye(t.cash)}cities(t,e){const n=this.el.cities;n.innerHTML="";for(const i of Ps){const s=Nl(t,i),o=(t.city||"sunny")===i.id&&s,a=document.createElement("div");a.className=`ccard ${i.theme}${o?" sel":""}${s?"":" locked"}`,a.innerHTML=`<div class="cic">${Xn(s?i.icon:"lock")}</div><div class="ctx"><div class="cnm">${Y(i.name)}</div><div class="ctg">${Y(i.tag)}</div></div>`;const l=document.createElement("button");l.className="mbtn",l.innerHTML=o?Y("HERE"):s?Y("GO"):`${Xn("lock")} ${Y("TOPPLE THE TOWER")}`,l.disabled=o||!s,l.addEventListener("click",()=>e(i.id)),a.appendChild(l),n.appendChild(a)}}monsters(t,e){const n=this.el.monsters;n.innerHTML="";for(const i of Po){const s=Wf(t,i),o=t.monster===i.id,a=document.createElement("div");a.className="mcard"+(o?" sel":"")+(s.owned?"":" locked"),a.style.setProperty("--mc",i.color),a.innerHTML=`<img class="mimg" src="./portraits/${i.id}.png" alt="${Y(i.name)}" draggable="false"><div class="mnm">${Y(i.name)}</div><div class="mtg">${Y(i.tag)}</div>`;const l=document.createElement("button");l.className="mbtn",l.innerHTML=o?Y("PLAYING"):s.owned?Y("PLAY"):s.cost?Y("UNLOCK {0}",Ye(s.cost)):s.free?Y("UNLOCK!"):`${Xn("lock")} ${Y("TOPPLE THE TOWER")}`,l.disabled=o||!s.owned&&!(s.canBuy||s.free),l.addEventListener("click",()=>e(i.id)),a.appendChild(l),n.appendChild(a)}}flashCard(t){const e=this.el.shop.children[t];e&&(e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash"))}}const Fu="wreckball_city_v1",ku=()=>({cash:0,upg:{start:0,speed:0,time:0,cash:0,dash:0,armor:0},best:0,rounds:0,bossKills:0,muted:!1,vol:{music:1,sfx:1},quality:"auto",daily:null,monster:"rex",city:"sunny",owned:["rex"],lang:"auto",autoPick:!1}),ke={data:ku(),load(){try{const r=localStorage.getItem(Fu);if(r){const t=JSON.parse(r),e=ku();this.data={...e,...t,upg:{...e.upg,...t.upg||{}},vol:{...e.vol,...t.vol||{}}}}}catch{}return this.data},write(){try{localStorage.setItem(Fu,JSON.stringify(this.data))}catch{}}},vb=[{id:"topple",stat:"topples",t:[8,15,25],w:1,text:r=>Y("Topple {0} buildings",r)},{id:"tall",stat:"tall",t:[2,4,6],w:1.2,text:r=>Y("Topple {0} skyscrapers",r)},{id:"cars",stat:"cars",t:[8,14,20],w:1,text:r=>Y("Smash {0} cars",r)},{id:"cops",stat:"cops",t:[10,20,35],w:1.1,text:r=>Y("Wreck {0} police",r)},{id:"combo",stat:"combo",t:[30,60,120],w:1,text:r=>Y("Hit a x{0} combo",r)},{id:"city",stat:"city",t:[20,35,50],w:1.2,text:r=>Y("Destroy {0}% of the city",r)},{id:"booms",stat:"booms",t:[4,8,12],w:1,text:r=>Y("Blow up {0} explosives",r)},{id:"stars",stat:"stars",t:[3,4,5],w:1.2,text:r=>Y("Reach {0} wanted stars",r)},{id:"level",stat:"level",t:[7,10,13],w:1,rel:!0,text:r=>Y("Reach LV {0}",r)},{id:"rush",stat:"rush",t:[1,1,1],w:1.5,min:1,text:()=>Y("Topple 3 skyscrapers in 20s")}],_b=20;class yb{constructor(){this.list=[],this.c={}}start(t,e){const n=t.rounds<3?0:t.rounds<10?1:2,i=Math.max(1e3,Math.round(t.best*.08/100)*100),s=vb.filter(a=>(a.min||0)<=n),o=[];for(;o.length<3&&s.length;)o.push(s.splice(Math.floor(Math.random()*s.length),1)[0]);this.list=o.map(a=>{const l=a.t[n]+(a.rel?e:0);return{id:a.id,stat:a.stat,goal:l,get text(){return a.text(l)},cash:Math.round(i*a.w*(1+.25*n)/100)*100,done:!1}}),this.c={topples:0,tall:0,cars:0,cops:0,combo:0,city:0,booms:0,stars:0,level:e,rush:0},this.tallT=[],this.changed=!0}add(t,e=1){this.c[t]+=e,this.changed=!0}max(t,e){e<=this.c[t]||(this.c[t]=e,this.changed=!0)}topple(t,e){if(this.add("topples"),!(t<_b)){for(this.add("tall"),this.tallT.push(e);this.tallT.length&&this.tallT[0]<e-20;)this.tallT.shift();this.tallT.length>=3&&this.max("rush",1)}}check(){if(!this.changed)return[];this.changed=!1;const t=[];for(const e of this.list)e.done||this.c[e.stat]<e.goal||(e.done=!0,t.push(e));return t}progress(t){return Math.min(t.goal,Math.floor(this.c[t.stat]))}get doneCount(){return this.list.filter(t=>t.done).length}}const Mb=[1,1.5,2,2.5,3,3.5,5],No=r=>`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`;function ad(r,t){const e=Math.max(3e3,r.best*.2);return Math.round(e*Mb[Math.min(t,7)-1]/100)*100}function bb(r,t=new Date){const e=No(t),n=r.daily||{day:"",streak:0};if(n.day===e)return null;const i=No(new Date(t.getFullYear(),t.getMonth(),t.getDate()-1)),s=n.day===i?n.streak+1:1;return{streak:s,cash:ad(r,s)}}function Sb(r,t,e=new Date){r.daily={day:No(e),streak:t.streak},r.cash+=t.cash}function wb(r,t=new Date){r.daily={day:No(t),streak:1}}function Tb(r){const e=((r.daily||{streak:0}).streak||0)+1;return{streak:e,cash:ad(r,e)}}const wn=[{key:"fun",q:"How fun is it?",big:!0,opts:[{id:1,ic:"😴",label:"Boring",zh:"无聊"},{id:2,ic:"🙂",label:"OK",zh:"还行"},{id:3,ic:"😀",label:"Fun",zh:"好玩"},{id:4,ic:"🤩",label:"Awesome!",zh:"超好玩"}]},{key:"best",q:"Best part?",opts:[{id:"smash",ic:"💥",label:"Smashing buildings",zh:"拆楼"},{id:"chase",ic:"🚓",label:"Fighting police & tanks",zh:"打警察坦克"},{id:"grow",ic:"📈",label:"Growing huge",zh:"越长越大"},{id:"powers",ic:"⚡",label:"Powers",zh:"技能"},{id:"tower",ic:"🗼",label:"Toppling the tower",zh:"推倒巨塔"},{id:"monsters",ic:"🦖",label:"New monsters",zh:"解锁怪兽"}]},{key:"worst",q:"Most annoying?",opts:[{id:"controls",ic:"🎮",label:"Controls",zh:"操作"},{id:"short",ic:"⏱️",label:"Rounds too short",zh:"一局太短"},{id:"samey",ic:"🔁",label:"Gets repetitive",zh:"玩久了重复"},{id:"lag",ic:"🐢",label:"Laggy",zh:"卡顿"},{id:"hard",ic:"😵",label:"Too hard",zh:"太难"},{id:"none",ic:"👍",label:"Nothing",zh:"没有"}]}],kl=(r,t)=>{const e=wn.find(n=>n.key===r);return e&&e.opts.find(n=>n.id===t)};function Eb(r){if(!r||!wn.some(n=>r[n.key]!==void 0))return"反馈: 还没填";const t=n=>(kl(n,r[n])||{zh:"-"}).zh,e=kl("fun",r.fun);return`反馈: 好玩度 ${e?`${e.id}/4(${e.zh})`:"-"} · 最爽: ${t("best")} · 最烦: ${t("worst")}`}class Ab{constructor(t,e,n){this.pt=t,this.el=e,this.body=e.querySelector(".fb-body"),this.onDone=n,this.cur=-1,this.editing=!1,this.body.addEventListener("click",i=>this.click(i))}answers(){return this.pt.feedback()||{}}firstOpen(t=-1){const e=this.answers();for(let n=t+1;n<wn.length;n++)if(e[wn[n].key]===void 0)return n;for(let n=0;n<=t;n++)if(e[wn[n].key]===void 0)return n;return-1}show(){!this.pt||!this.pt.on||(this.el.classList.remove("hidden"),this.editing=!1,this.cur=this.firstOpen(),this.render())}click(t){const e=t.target.closest("button");if(!e)return;if(e.dataset.edit!==void 0){this.editing=!0,this.cur=0,this.render();return}if(e.dataset.i===void 0||this.cur<0)return;const n=wn[this.cur];this.pt.setFeedback(n.key,n.opts[+e.dataset.i].id);const i=this.cur;this.cur=this.editing?i+1<wn.length?i+1:-1:this.firstOpen(i),this.cur<0&&(this.editing=!1,this.onDone&&this.onDone()),this.render(this.cur<0)}render(t=!1){const e=this.answers();if(this.cur<0){const s=wn.map(o=>{const a=kl(o.key,e[o.key]);return a?`${a.ic} ${Y(a.label)}`:""}).filter(Boolean);this.body.innerHTML=(t?`<div class="fb-thanks">${Y("Thanks! Now copy it to the group chat 👇")}</div>`:"")+`<div class="fb-done">${s.join(" · ")} <button class="fb-edit" data-edit>${Y("Change")}</button></div>`;return}const n=wn[this.cur],i=n.opts.map((s,o)=>`<button class="fb-opt${e[n.key]===s.id?" on":""}" data-i="${o}"><span class="e">${s.ic}</span><span>${Y(s.label)}</span></button>`).join("");this.body.innerHTML=`<div class="fb-head">${Y("QUICK FEEDBACK")} <span class="fb-step">${this.cur+1}/${wn.length}</span></div><div class="fb-q">${Y(n.q)}</div><div class="fb-opts${n.big?" big":""}">${i}</div>`}}const Rb={x:17.5,z:22,r:2.4},Pi=new P;function Cb(r,t,e,n,i,s,o){let a=0,l=1;const c=[[r.x,t.x-r.x,e,n],[r.y,t.y-r.y,0,i],[r.z,t.z-r.z,s,o]];for(const[h,u,f,d]of c){if(Math.abs(u)<1e-9){if(h<f||h>d)return!1;continue}let m=(f-h)/u,x=(d-h)/u;if(m>x&&([m,x]=[x,m]),m>a&&(a=m),x<l&&(l=x),a>l)return!1}return!0}const Pb=new Set([1,3,5,8,12,17,23,30,38,47,57]),Lb=r=>12+4*r,Ib=[4.5,3.5],Db=.35;class Nb{constructor(t,e,n){this.renderer=t,this.world=new ob(t,e,n),this.scene=this.world.scene,this.camera=new Be(50,1,.5,700),this.rig=new hb(this.camera),this.ball=new cb(this.scene,n),this.ball.onStep=(i,s)=>this.footstep(i,s),this.world.onRebuild=i=>this.onRebuild(i),this.ball.group.visible=!1,this.input=new db(t.domElement),this.sound=new pb,this.ui=new xb,this.save=ke.load(),this.sound.muted=!!this.save.muted,this.sound.setVolumes(this.save.vol.music,this.save.vol.sfx),this.ui.el.mute.classList.toggle("off",this.sound.muted),this.paused=!1,this.setQuality=null,this.stats=Qh(this.save.upg),this.state="title",this.acc=0,this.time=0,this.hitstop=0,this.slowmo=0,this.w=1,this.h=1,this.ballScr={x:0,y:0},this.cash=0,this.timeLeft=0,this.stars=0,this.lastSmash=-99,this.cineT=0,this.cineCd=0,this.cineOn=!1,this.titleT=0,this.titleRoar=1.6,this.post=null,this.chaos=new iy(this),this.skills=new ly(this),this.applyMonster(this.save.monster),this.applyCity(this.save.city),this.baseStats=this.stats,this.picking=!1,this.pickDelay=0,this.offers=[],this.roundPicks=0,this.pickRec=0,this.pickT=0,this.pickDur=1,this.missions=new yb,this.bindUI(),this.ui.titleHint(this.touchUI()),this.ui.show("title",!0),this.initDaily()}initDaily(){if(this.daily=null,!this.save.daily&&this.save.rounds===0){wb(this.save),ke.write();return}this.daily=bb(this.save),this.daily&&this.ui.showDaily(this.daily)}claimDaily(){if(!this.daily)return 0;const t=this.daily;return this.daily=null,Sb(this.save,t),ke.write(),this.sound.coin(20),t.cash}bindUI(){const t=a=>{a&&a.preventDefault(),this.sound.unlock(),this.startRound()};this.ui.el.title.addEventListener("pointerdown",t),window.addEventListener("keydown",a=>{if((a.code==="Escape"||a.code==="KeyP")&&!a.repeat){this.paused?this.resume():this.pause();return}if(!this.paused&&((this.state==="title"||this.state==="results")&&(a.code==="Space"||a.code==="Enter")&&!a.repeat&&t(a),this.picking&&!a.repeat)){const l={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2}[a.code];l!==void 0&&this.choosePick(l)}}),this.ui.el.again.addEventListener("click",()=>t());const e=document.getElementById("statsBtn"),n=document.getElementById("statsText");e.addEventListener("click",()=>{if(!this.playtest||!this.playtest.on)return;const a=this.playtest.text();e.classList.remove("pulse");const l=()=>{e.textContent=Y("✓ Copied! Paste it in the group chat"),e.classList.add("done")},c=()=>{n.value=a,n.classList.remove("hidden"),n.focus(),n.select(),e.textContent=Y("Copy failed: long-press or Ctrl+C the text below")};try{navigator.clipboard.writeText(a).then(l,c)}catch{c()}}),this.ui.el.mute.addEventListener("pointerdown",a=>{a.stopPropagation(),this.sound.unlock();const l=!this.sound.muted;this.sound.setMuted(l),this.save.muted=l,ke.write(),this.ui.el.mute.classList.toggle("off",l)});const i=()=>{this.sound.ctx&&this.sound.unlock()};for(const a of["touchend","click","keydown"])window.addEventListener(a,i,{passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(),this.sound.ctx&&(document.hidden?this.sound.ctx.suspend():this.sound.ctx.resume())});const s=this.ui.el;s.pauseBtn.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.pause()}),s.resume.addEventListener("click",()=>this.resume()),s.quit.addEventListener("click",()=>{this.resume(),this.endRound("quit")});const o=()=>{this.save.vol={music:s.volMusic.value/100,sfx:s.volSfx.value/100},this.sound.unlock(),this.sound.setVolumes(this.save.vol.music,this.save.vol.sfx)};for(const a of[s.volMusic,s.volSfx])a.addEventListener("input",o),a.addEventListener("change",()=>ke.write());s.dailyBtn.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.sound.unlock();const l=this.claimDaily();l&&this.ui.dailyClaimed(l)}),s.daily.addEventListener("pointerdown",a=>a.stopPropagation()),s.qualSeg.addEventListener("click",a=>{const l=a.target.dataset&&a.target.dataset.q;l&&(this.save.quality=l,ke.write(),this.ui.quality(l),this.setQuality&&this.setQuality(l))}),s.autoSeg.addEventListener("click",a=>{const l=a.target.dataset&&a.target.dataset.a;l&&(this.save.autoDash=l==="on",ke.write(),this.ui.autoDash(this.save.autoDash))}),s.pickSeg.addEventListener("click",a=>{const l=a.target.dataset&&a.target.dataset.p;l&&(this.save.autoPick=l==="auto",ke.write(),this.ui.autoPick(this.save.autoPick))});for(const a of document.querySelectorAll(".lang-seg"))a.addEventListener("pointerdown",l=>l.stopPropagation()),a.addEventListener("click",l=>{const c=l.target.dataset&&l.target.dataset.lang;c&&this.setLang(c)})}setLang(t){this.save.lang=t,ke.write(),Vf(t),this.ui.cache={},this.ui.titleHint(this.touchUI()),this.daily&&!this.ui.el.daily.classList.contains("hidden")&&this.ui.showDaily(this.daily),(this.state==="play"||this.state==="end")&&(this.refreshHud(),this.hintOn&&this.ui.hint(this.moveHint())),this.fb&&this.fb.render()}moveHint(){return this.touchUI()?Y("DRAG TO STOMP  ·  TAP = CHARGE"):Y("HOLD MOUSE OR WASD TO STOMP  ·  CLICK / SPACE = CHARGE")}pause(){this.paused||this.state!=="play"||(this.paused=!0,this.input.reset(),this.ui.showPause(!0,{...this.save.vol,quality:this.save.quality,touch:this.touchUI(),autoDash:this.autoDash,autoPick:!!this.save.autoPick}))}resume(){this.paused&&(this.paused=!1,this.input.reset(),this.ui.showPause(!1))}resize(t,e){this.w=t,this.h=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}startRound(){this.world.reset(),this.world.shadowWide(!1);const t=this.world.cityDef.skies,e=this.world.setSky(t[this.save.rounds%t.length]);this.post&&this.post.apply(e),this.cineT=0,this.cineCd=0,this.rig.cine=null,this.baseStats=Qh(this.save.upg),this.skills.reset(),this.stats=this.combinedStats(),this.wasDashing=!1,this.picking=!1,this.paused=!1,this.ui.showPause(!1),this.pickDelay=0,this.pickCool=0,this.roundUps=0,this.roundPicks=0,this.landmarkTip=1.2,this.ui.hidePick();const n=ce.cell*.5,i=ce.half-3;this.ball.reset(n,i,this.stats.startLevel),this.chaos.reset(),this.missions.start(this.save,this.ball.level),this.ui.missions(this.missions);const s=this.monsterDef.start;s&&(this.skills.take(s),this.skills.cd[s]=2),this.endReason=null,this.ball.group.visible=!0,this.rig.snap(n,i,this.ball.r,this.w/this.h),this.timeLeft=this.stats.roundTime,this.cash=0,this.combo=0,this.bestCombo=0,this.lastSmash=-99,this.smashed=0,this.bossDown=!1,this.bossHinted=!1,this.bossEndT=0,this.hitstop=0,this.slowmo=0,this.lastTick=99,this.roundT=0,this.bonusTime=0,this.movedT=0,this.tooBigCd=0,this.rebuildHinted=!1,this.hintOn=this.save.rounds<2,this.ui.hint(this.hintOn?this.moveHint():null),this.state="play",this.input.reset(),this.ui.show("title",!1),this.ui.show("results",!1),this.ui.show("hud",!0),this.ui.combo(0),this.ui.banner(Y("SMASH!"),Y("Grow big · Topple the tower"),!0);const o=this.claimDaily();o&&(this.ui.hideDaily(),this.ui.banner(Y("DAILY BONUS +${0}",Ye(o)),Y("Added to your bank"),!0)),this.sound.startMusic()}missionDone(t){this.cash+=t.cash,this.ui.bumpCash(),this.ui.banner(Y("MISSION COMPLETE!"),`${t.text} &middot; +$${Ye(t.cash)}`,!0),this.sound.coin(30)}draw(){this.world.cull(this.camera),this.post?this.post.render():this.renderer.render(this.scene,this.camera)}sightBlocked(t,e,n){const i=(o,a,l,c,h)=>{const u=Math.hypot(Math.max(0,o-t.x,t.x-a),Math.max(0,c-t.z,t.z-h));return t.y<l+1.5&&u<2?3:(t.y<l+1.5&&u<9?1:0)+(Cb(t,e,o,a,l,c,h)?1:0)};let s=0;for(const o of this.world.blist){if(o===n)continue;const a=o.w/2,l=o.d/2;if(o.alive)s+=i(o.x-a,o.x+a,o.h,o.z-l,o.z+l);else if(o.fall){const c=o.x+o.fall.dx*(a+o.h),h=o.z+o.fall.dz*(l+o.h);s+=i(Math.min(o.x-a,c),Math.max(o.x+a,c),o.h,Math.min(o.z-l,h),Math.max(o.z+l,h))}}return s}setCine(t){this.cineOn!==t&&(this.cineOn=t,document.getElementById("ui").classList.toggle("cine",t),document.getElementById("letterbox").classList.toggle("on",t))}frame(t){if(we.uTime.value+=t,this.state==="title"&&this.ball.monster){const a=this.ball.monster,l=Rb;this.titleT+=t,this.world.buildings.uHole.value=0,this.world.shadowWide(!1),this.world.follow(l.x,l.z+8),this.world.update(t,null),this.world.hideCarsNear(l.x,l.z,9),this.world.render(),this.ball.group.visible=!0,this.titleT>this.titleRoar&&(this.titleRoar=this.titleT+6.5,a.roar(1.4),this.rig.shake(.35),this.sound.roar(1.2)),a.yaw=-Math.PI/2,a.update(t,l.x,l.z,0,0,l.r,!1,!1,null),this.rig.hero(t,l.x,l.z,l.r*Zn),this.draw();return}if(this.state==="title"){this.world.buildings.uHole.value=0,this.world.shadowWide(!0),this.world.follow(0,0),this.world.update(t,null),this.world.render(),this.rig.orbit(t),this.draw();return}if(this.paused){this.draw();return}this.state==="play"&&!this.picking&&this.skills.queue>0&&this.pickCool<=0&&this.cineT<=0&&this.hitstop<=0&&!this.bossDown&&(this.pickDelay-=t,this.pickDelay<=0&&this.openPick()),this.picking&&(this.pickT-=t,this.ui.pickTimer(this.pickT/this.pickDur),this.pickT<=0&&this.choosePick(this.pickRec,!0));let e=1;this.cineT>0&&(this.cineT-=t),this.cineCd-=t,this.setCine(this.cineT>0),this.hitstop>0?(this.hitstop-=t,e=.04):this.slowmo>0?(this.slowmo-=t,e=.3):this.cineT>0&&(e=.5),this.picking&&(e=Math.min(e,Db)),this.acc+=t*e;let n=0;for(;this.acc>=so&&n<16;)this.step(so),this.acc-=so,n++;n===16&&(this.acc=0);const i=this.ball;i.render(this.acc/so,t*e),this.rig.update(t,i.group.position.x,i.group.position.z,i.vx,i.vz,i.rVis,this.w/this.h),this.camera.updateMatrixWorld(),Pi.copy(i.group.position).project(this.camera),this.ballScr.x=(Pi.x*.5+.5)*this.w,this.ballScr.y=(-Pi.y*.5+.5)*this.h,this.input.ballScreen=this.ballScr;const s=this.world.boss;this.ui.boss(s&&s.alive&&s.hpLeft<s.hp&&this.state!=="results"?s.hpLeft/s.hp:null);const o=this.world.buildings;if(o.uBall.value.copy(i.center).applyMatrix4(this.camera.matrixWorldInverse),o.uHole.value=(i.rVis*2.4+2.2)*(1-this.rig.cineMix),o.uBack.value=i.rVis*1.5,this.world.follow(i.x,i.z),this.world.render(),this.ui.updateFloaters(t),this.state!=="results"){const a=this.missions;if(a.max("city",Math.floor(this.cityFrac()*100)),a.max("stars",this.chaos.stars),this.state==="play")for(const l of a.check())this.missionDone(l);this.refreshHud()}this.draw()}refreshHud(){const t=this.ball,e=this.chaos;this.ui.hud({cash:this.cash,time:this.timeLeft,city:this.cityFrac(),level:t.level,xp:t.xp/t.need,dashCd:Yt(t.dashCd/this.stats.dashCooldown,0,1)}),this.ui.bars(e.hp/e.maxHp,e.rage/xn.max,e.rampaging),this.ui.skillBar(this.skills.hud()),this.ui.missions(this.missions)}step(t){this.time+=t;const e=this.ball;if(this.state==="play"){const s=this.input.move(),o=this.chaos.stepStats();let a=this.input.consumeDash();const l=this.input.takeDashDir();if(!a&&this.autoDash&&this.wantAutoDash(s)&&(a=!0),a&&e.tryDash(s.x,s.y,o,l)&&(this.sound.dash(),this.rig.kick(.6),this.rig.shake(.08)),e.step(t,s.x,s.y,o),this.roundT+=t,this.tooBigCd>0&&(this.tooBigCd-=t),this.hintOn&&(e.speed>3&&(this.movedT+=t),(this.movedT>1.5||this.roundT>12)&&(this.hintOn=!1,this.ui.hint(null))),this.bossDown)this.bossEndT-=t,this.bossEndT<=0&&this.endRound("boss");else{this.timeLeft-=t;const c=Math.ceil(this.timeLeft);c<=5&&c>0&&c!==this.lastTick&&(this.lastTick=c,this.sound.tick(c<=3)),this.timeLeft<=0&&(this.timeLeft=0,this.endRound("time"))}}else e.step(t,0,0,this.stats),this.state==="end"&&(this.endT-=t,this.endT<=0&&this.showResults());(this.state==="play"||this.state==="end")&&this.collide(),this.chaos.step(t),this.skills.update(t),this.pickCool>0&&this.state==="play"&&(this.pickCool-=t);const n=this.world.landmark;n&&n.alive&&(Math.random()<t*5&&this.world.puffs.spawn(n.x+q(-.6,.6),n.h+.5,n.z+q(-.6,.6),q(1.2,2),q(-.4,.4),q(2.2,3.2),q(-.4,.4),.55,2.6,[.42,.4,.4]),this.state==="play"&&this.save.rounds<3&&this.roundT<25&&(this.landmarkTip=(this.landmarkTip||0)-t,this.landmarkTip<=0&&(this.landmarkTip=3.5,this.popText(n.x,3,n.z,Y("TOPPLE IT!"),!0))));const i=this.monsterDef.id;if(i==="volt")this.wasDashing&&!e.dashing&&this.state==="play"&&this.voltBurst(),e.dashing&&Math.random()<.8&&this.world.fire.spawn(e.x+q(-.5,.5)*e.r,q(.5,2)*e.r,e.z+q(-.5,.5)*e.r,e.r*.35,0,.5,0,1,.25,[.35,1.3,1.8]);else if(i==="magma"&&e.monster&&Math.random()<t*5){const s=e.monster,o=e.rVis*Zn,a=Math.cos(s.yaw),l=-Math.sin(s.yaw);this.world.puffs.spawn(e.x-a*.55*o,2.6*o,e.z-l*.55*o,o*.45,q(-.5,.5),2.2,q(-.5,.5),.35,1.6,[.22,.2,.2])}this.wasDashing=e.dashing,e.dashing&&Math.random()<.6&&this.world.puffs.spawn(e.x-e.vx*.03,e.r*.7,e.z-e.vz*.03,e.r*.55,0,.4,0,1,.35),this.world.update(t,{x:e.x,z:e.z,r:e.r,vx:e.vx,vz:e.vz,speed:e.speed}),this.combo&&this.time-this.lastSmash>Ui.comboWindow&&(this.combo=0,this.ui.combo(0))}collide(){const t=this.ball,e=this.world.query(t.x,t.z,t.r+.6);for(let n=0;n<e.length;n++){const i=e[n];i.alive&&(i.t==="b"?this.hitBuilding(i):this.hitSmall(i,i.x,i.z,i.r,"static"))}for(const n of this.world.cars.list){if(!n.alive)continue;let i=n.x,s=n.z;n.axis==="x"?i=Yt(t.x,n.x-n.hl,n.x+n.hl):s=Yt(t.z,n.z-n.hl,n.z+n.hl);const o=t.x-i,a=t.z-s,l=t.r+n.hw;o*o+a*a<l*l&&this.hitSmall(n,i,s,n.hw,"car")}}damage(t){const e=this.ball;let n=t<3?.3:Yt(t/11,.55,1.5);return e.dashing&&(n=Math.max(n,1)*this.stats.dashMult),this.chaos.rampaging&&(n=Math.max(n,1)*xn.power),e.power*n*this.skills.powerMult*this.stats.powerMult}applyBuildingDamage(t,e,n,i,s,o){t.alive&&(e>=t.hpLeft?this.smashBuilding(t,n,i,e,s,o,!1):(this.world.buildings.hit(t,e),this.world.chips(n,Math.min(t.h*.5,3),i,Math.sign(s)||0,Math.sign(o)||0,t.color,2)))}destroyStatic(t,e,n){t.alive&&(this.world.statics.destroy(t),this.world.shatterStatic(t,e,n),t.type==="prop_hydrant"?this.sound.splash():t.type==="prop_lamp"?this.sound.clank():this.sound.crunch(),this.world.destroyed+=t.value,this.reward(t.value,t.x,1.5,t.z,.1,this.world.cityDef.pay),t.boom&&(this.missions.add("booms"),this.chaos.queueBoom(t.x,t.z,t.boom.r,t.boom.power,.08+Math.random()*.12)))}destroyCar(t,e,n,i){if(!t.alive)return;this.world.cars.destroy(t),this.world.launchCar(t,e,n,i);const s=t.type==="car_bus"||t.type==="car_tanker";this.sound.boom(s?.45:.25),this.rig.shake(s?.22:.12),this.reward(t.value,t.x,1.5,t.z,s?.5:.1,this.world.cityDef.pay),this.missions.add("cars"),t.boom&&(this.missions.add("booms"),this.chaos.queueBoom(t.x,t.z,t.boom.r,t.boom.power,.15))}addTime(t,e=!1){if(this.state!=="play"||this.bossDown)return;const n=e?t:t*Math.max(0,1-this.bonusTime/35);n<.05||(e||(this.bonusTime+=n),this.timeLeft+=n,this.ui.timeBonus(n))}hitBuilding(t){const e=this.ball,n=e.r,i=t.w/2,s=t.d/2,o=Yt(e.x,t.x-i,t.x+i),a=Yt(e.z,t.z-s,t.z+s),l=e.x-o,c=e.z-a,h=l*l+c*c;if(h>=n*n)return;let u,f,d;if(h>1e-8){const x=Math.sqrt(h);u=l/x,f=c/x,d=n-x}else{const x=i-Math.abs(e.x-t.x),g=s-Math.abs(e.z-t.z);x<g?(u=Math.sign(e.x-t.x)||1,f=0,d=x+n):(u=0,f=Math.sign(e.z-t.z)||1,d=g+n)}const m=-(e.vx*u+e.vz*f);if(t.cool<=this.time){t.cool=this.time+.3;const x=this.damage(m);if(x>=t.hpLeft){this.smashBuilding(t,o,a,x);return}this.world.buildings.hit(t,x),e.monster&&e.monster.bite();const g=Math.max(1,Math.round(x*Ui.cashRate*.35*this.stats.cashMult));this.cash+=g;const p=Math.min(n,t.h*.5);this.world.spark(o,p,a,6,.8),this.world.chips(o,p,a,u,f,t.color,e.dashing?5:2),this.sound.clank(),this.rig.shake(.12+(e.dashing?.2:0));const b=Math.max(1,Math.ceil(t.hpLeft/t.hp*100));if(this.popText(o,t.h*.6,a,`${b}%`,!1),t.kind!=="boss"&&this.tooBigCd<=0){this.tooBigCd=2.5;const S=e.power*Math.max(1,Yt(m/11,.55,1.5))*this.stats.dashMult,v=!e.dashing&&S>=t.hpLeft?Y("DASH IT!"):Y("TOO BIG! GROW FIRST");this.popText(e.x,e.r*2.6,e.z,v,!0)}t.kind==="boss"&&!this.bossHinted&&(this.bossHinted=!0,this.ui.banner(Y("RAM THE TOWER!"),Y("DASH into it again and again"),!0))}e.x+=u*d,e.z+=f*d,m>0&&(e.vx+=u*m*1.5,e.vz+=f*m*1.5),e.dashT=0}smashBuilding(t,e,n,i,s=null,o=null,a=!0){const l=this.ball;a&&l.monster&&l.monster.bite();const c=t.kind==="boss";if(c||t.h>=11&&!t.roof){let f=s??l.vx,d=o??l.vz;Math.hypot(f,d)<.5&&(f=t.x-l.x,d=t.z-l.z),Math.abs(f)>Math.abs(d)?(f=Math.sign(f)||1,d=0):(d=Math.sign(d)||1,f=0),this.world.buildings.startFall(t,f,d),this.missions.topple(c?100:t.h,this.roundT);const m=c?this.world.cityDef.boss.h:t.h;if((c||t.h>=26)&&this.cineCd<=0&&this.state==="play"){const x=(.75+t.h*.012)/.5+.9;this.cineT=x,this.cineCd=6;const g=f?t.d/2:t.w/2;this.rig.cinematic(t.x+f*(t.w/2),t.z+d*(t.d/2),f,d,m,x,g,(p,b)=>this.sightBlocked(p,b,t))}else this.rig.zoomOut(Math.min(.8,.15+t.h/70));this.world.spark(e,Math.min(t.h*.3,4),n,12,1.2),this.world.chips(e,Math.min(t.h*.3,4),n,f,d,t.color,6),this.sound.timber()}else this.world.buildings.destroy(t),this.world.shatterBuilding(t,e,n,l.vx,l.vz,!1);if(a){const f=1-.4*Yt(t.hpLeft/i,0,1);l.vx*=f,l.vz*=f}t.counted||(t.counted=!0,this.world.destroyed+=c?1500:t.hp),c||this.addTime(Math.min(1,.1+t.hp/250));const u=Yt(Math.log10(t.hp)/3.4,0,1);this.reward(c?1500*this.world.cityDef.mul:t.hp,t.x,Math.min(t.h,8),t.z,u,this.world.cityDef.pay),this.rig.shake(.12+u*.5),u>.45&&(this.hitstop=Math.max(this.hitstop,.03+(u-.45)*.14)),u>.6&&this.rig.kick(.35),this.sound.boom(u),c&&this.bossKilled()}hitSmall(t,e,n,i,s){const o=this.ball,a=o.x-e,l=o.z-n,c=Math.hypot(a,l)||1,h=a/c,u=l/c,f=o.r+i-c;if(f<=0)return;const d=-(o.vx*h+o.vz*u);if(this.damage(s==="car"?Math.max(d,6):d)>=t.hp){if(s==="static")this.destroyStatic(t,o.vx,o.vz);else{const x=o.speed>2;this.destroyCar(t,x?o.vx:-h*8,x?o.vz:-u*8,o.speed)}return}t.cool<=this.time&&(t.cool=this.time+.3,this.sound.clank()),o.x+=h*f,o.z+=u*f,d>0&&(o.vx+=h*d*1.4,o.vz+=u*d*1.4)}reward(t,e,n,i,s,o=1){this.combo=this.time-this.lastSmash<=Ui.comboWindow?this.combo+1:1,this.lastSmash=this.time,this.combo>this.bestCombo&&(this.bestCombo=this.combo),this.missions.max("combo",this.combo),this.smashed++;const a=(1+Math.min(this.combo,40)*.05)*this.stats.cashMult,l=Math.max(1,Math.round(t*Ui.cashRate*a*o));this.cash+=l;const c=this.ball.addXp(t*this.skills.xpMult*this.stats.xpMult);c&&this.onLevelUp(c),this.ui.combo(this.combo),this.ui.bumpCash(),this.sound.coin(this.combo),this.popText(e,n,i,`+$${Ye(l)}`,s>.6),this.chaos.onReward(t)}onLevelUp(t=1){const e=this.ball;if(this.missions.max("level",e.level),this.state==="play"&&!this.bossDown){let n=!1;for(let i=0;i<t;i++)Pb.has(++this.roundUps)&&(n=!0);n&&!this.skills.queue&&(this.skills.queue=1,this.pickDelay=.35)}this.ui.levelUp(),this.sound.levelUp(),e.monster&&(e.monster.roar(.9),this.sound.roar(.6+Math.min(e.r,10)*.06)),this.world.rings.spawn(e.x,e.z,e.r,e.r*5,6217983,.6),this.rig.shake(.12),e.level%5===0?this.ui.banner(Y("LEVEL {0}!",e.level),Y("Bigger monster · harder hits"),!0):this.popText(e.x,e.r*(e.monster?4.6:2.5),e.z,Y("LEVEL UP!"),!0)}bossKilled(){this.bossDown=!0,this.ball.monster&&(this.ball.monster.roar(1.8),this.sound.roar(1.6)),this.bossEndT=3.8,this.slowmo=1.8,this.hitstop=.12,this.rig.shake(1),this.rig.kick(1),this.sound.collapse();const t=Math.round(this.world.cityDef.boss.bonus*this.stats.cashMult);this.cash+=t,this.save.bossKills++,this.newCity=Ps.find(e=>e.unlock&&e.unlock.bossKills===this.save.bossKills)||null,this.ui.banner(Y("CITY CRUSHED!"),Y("+${0} TOWER BONUS",Ye(t)),!0)}openPick(){if(this.offers=this.skills.offer(),this.pickRec=this.recommend(this.offers),this.picking=!0,this.save.autoPick){this.choosePick(this.pickRec,!0);return}this.pickOpenT=performance.now(),this.pickDur=this.pickT=Ib[this.roundPicks?1:0],this.ui.showPick(this.ball.level,this.offers,t=>this.choosePick(t),this.pickRec),this.sound.pickOpen()}recommend(t){const e=this.skills.hud().filter(s=>s.kind==="active").length;let n=0,i=-1;return t.forEach((s,o)=>{let a=0;s.kind==="active"?a=s.lv>0?4:e<2?5:e<3?3:1.5:s.kind==="passive"&&(a=s.lv>0?2.2:2),a+=Math.random()*.1,a>i&&(i=a,n=o)}),n}choosePick(t,e=!1){if(!this.picking||!e&&performance.now()-this.pickOpenT<350)return;const n=this.offers[t];if(!n)return;this.picking=!1,this.roundPicks++,this.skills.queue=Math.max(0,this.skills.queue-1),this.skills.take(n.id),this.refreshStats(),this.ui.hidePick(t),this.sound.pick(),this.pickDelay=.3,this.pickCool=Lb(this.roundPicks);const i=this.skills.level(n.id);this.ui.banner(`${Xn(n.icon)} ${n.name}`,n.kind==="extra"?n.desc:i>1?Y("LEVEL {0}",i):Y("NEW POWER!"),!0)}applyCity(t){let e=hu(t);if(Nl(this.save,e)||(e=Ps[0]),this.world.cityDef!==e){this.world.setCity(e);const n=this.world.setSky(e.skies[0]);this.post&&this.post.apply(n)}}onCity(t){const e=hu(t);Nl(this.save,e)&&(this.save.city=t,ke.write(),this.applyCity(t),this.ui.cities(this.save,n=>this.onCity(n)))}applyMonster(t){const e=cu(t);this.monsterDef=e,this.ball.setMonster(e.id,e.stats.size)}combinedStats(){const t=this.monsterDef.stats,e=this.skills.apply(this.baseStats);return e.speedMult*=t.speed,e.maxHp*=t.armor,e.dashCooldown*=t.dashCd||1,e.powerMult=t.power,e.xpMult=t.xp,e}onMonster(t){const e=cu(t),n=Wf(this.save,e);if(!n.owned){if(n.cost&&n.canBuy)this.save.cash-=n.cost;else if(!n.free)return;this.save.owned=[...new Set([...this.save.owned||["rex"],t])],this.sound.buy(),this.ui.banner(Y("{0} UNLOCKED!",Y(e.name)),Y(e.tag),!0)}this.save.monster=t,ke.write(),this.applyMonster(t),this.ui.monsters(this.save,i=>this.onMonster(i)),this.ui.shop(this.save,(i,s)=>this.buy(i,s))}magmaStep(t){const e=this.ball,n=e.power*this.skills.powerMult*this.stats.powerMult,i=e.rVis*Zn;for(let s=0;s<4;s++)this.world.fire.spawn(t.x+q(-.4,.4)*i,.3,t.z+q(-.4,.4)*i,i*q(.18,.3),q(-1,1),q(1.5,3),q(-1,1),1,q(.35,.6),[1.6,.6,.12]);this.state==="play"&&this.skills.hitArea(t.x,t.z,e.r*1.15+.5,n*.3,{edge:.5,carSpeed:8,enemyMul:.5})}voltBurst(){const t=this.ball,e=this.world,n=t.power*this.skills.powerMult*this.stats.powerMult,i=t.r*2.6+1.5;e.rings.spawn(t.x,t.z,t.r,i*1.1,8386303,.4),e.rings.spawn(t.x,t.z,t.r*.5,i*.7,16777215,.25),e.spark(t.x,t.r*1.2,t.z,16,1.3);for(let s=0;s<10;s++){const o=Math.random()*Math.PI*2,a=q(.3,1)*i;e.fire.spawn(t.x+Math.cos(o)*a,q(.4,2)*t.r,t.z+Math.sin(o)*a,t.r*q(.25,.45),0,q(.5,2),0,1,q(.2,.35),[.35,1.3,1.8])}this.skills.hitArea(t.x,t.z,i,n*1.2,{edge:.4,carSpeed:14,enemyMul:1.2,knock:10,stun:1}),this.rig.shake(.3),this.sound.zap()}refreshStats(){const t=this.chaos,e=t.maxHp;this.stats=this.combinedStats(),t.maxHp=this.stats.maxHp,t.hp=Math.min(t.maxHp,t.hp+Math.max(0,t.maxHp-e)),t.fastStats={...this.stats,speedMult:this.stats.speedMult*xn.speed}}footstep(t,e){const n=this.ball;if(!n.monster||this.state==="title")return;const i=n.monster.foot(t),s=n.rVis;for(let o=0;o<2;o++)this.world.puffs.spawn(i.x+q(-.3,.3)*s,.15*s,i.z+q(-.3,.3)*s,s*q(.35,.55),q(-1,1)*s*.6,.5+s*.15,q(-1,1)*s*.6,q(.86,.95),.55);this.rig.shake(Math.min(.32,.04+s*.03)*e),this.sound.stomp(Math.min(1,.25+s*.08)*e),this.monsterDef.id==="magma"&&this.magmaStep(i)}popText(t,e,n,i,s){Pi.set(t,e,n).project(this.camera),!(Pi.z>1)&&this.ui.floater((Pi.x*.5+.5)*this.w,(-Pi.y*.5+.5)*this.h,i,s)}cityFrac(){return Yt(this.world.destroyed/this.world.total,0,1)}endRound(t){this.state==="play"&&(this.state="end",this.endReason=t,this.endT=t==="boss"?.4:t==="wrecked"?1.8:t==="quit"?.2:1.4,this.skills.queue=0,this.picking&&(this.picking=!1,this.ui.hidePick()),t==="time"&&(this.ui.banner(Y("TIME'S UP!")),this.sound.buzzer()),this.input.reset())}onRebuild(t){this.state!=="play"||this.rebuildHinted||(this.rebuildHinted=!0,this.popText(t.x,t.h+1.5,t.z,Y("REBUILT!"),!0),this.save.seenRebuild||(this.save.seenRebuild=!0,ke.write(),this.ui.banner(Y("THE CITY REBUILDS!"),Y("Smash it again for more cash"),!0)))}get autoDash(){return this.save.autoDash??this.touchUI()}wantAutoDash(t){const e=this.ball;if(e.dashCd>0||e.dashing)return!1;const n=Math.hypot(t.x,t.y);if(n<.35)return!1;const i=Math.cos(e.heading),s=Math.sin(e.heading);if((t.x*i+t.y*s)/n<.8)return!1;const o=1.5+e.speed*.12,a=e.r+o,l=this.world.query(e.x+i*a*.5,e.z+s*a*.5,a),c=this.damage(e.speed);for(let h=0;h<l.length;h++){const u=l[h];if(!u.alive||u.t!=="b"||u.hpLeft<=c)continue;const f=Yt(e.x,u.x-u.w/2,u.x+u.w/2),d=Yt(e.z,u.z-u.d/2,u.z+u.d/2),m=f-e.x,x=d-e.z,g=Math.hypot(m,x);if(!(g-e.r>o)&&!(g>.01&&(m*i+x*s)/g<.6))return!0}return!1}touchUI(){return this.input.lastKind==="touch"||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches}showResults(){this.state="results",this.ui.hint(null),this.sound.stopMusic();const t=this.cash;if(this.save.cash+=t,this.save.rounds++,this.save.best=Math.max(this.save.best,t),ke.write(),this.ui.show("hud",!1),this.ui.combo(0),this.chaos.endRampage(),this.ui.results({earned:t,city:this.cityFrac(),bestCombo:this.bestCombo,level:this.ball.level,smashed:this.smashed,boss:this.bossDown,wrecked:this.endReason==="wrecked",quit:this.endReason==="quit",cops:this.chaos.cops,powers:this.skills.hud(),missions:{done:this.missions.doneCount,total:this.missions.list.length,cash:this.missions.list.reduce((e,n)=>e+(n.done?n.cash:0),0)},dailyNext:Tb(this.save),newCity:this.newCity},this.save.cash),this.ui.cities(this.save,e=>this.onCity(e)),this.ui.monsters(this.save,e=>this.onMonster(e)),this.ui.shop(this.save,(e,n)=>this.buy(e,n)),this.ui.show("results",!0),this.newCity=null,this.playtest&&this.playtest.on){this.playtest.round({secs:this.roundT,lvl:this.ball.level,cash:t,city:this.cityFrac(),boss:this.bossDown,upg:{...this.save.upg},mon:this.monsterDef.id,cityId:this.world.cityDef.id});const e=document.getElementById("statsBtn");e.textContent=Y("Copy playtest stats for the group chat"),e.classList.remove("hidden","done","pulse"),document.getElementById("statsText").classList.add("hidden"),this.fb||(this.fb=new Ab(this.playtest,document.getElementById("fbCard"),()=>e.classList.add("pulse"))),this.fb.show()}}buy(t,e){const n=this.save.upg[t.id];if(n>=t.max)return;const i=Gf(t,n);this.save.cash<i||(this.save.cash-=i,this.save.upg[t.id]++,ke.write(),this.sound.unlock(),this.sound.buy(),this.ui.shop(this.save,(s,o)=>this.buy(s,o)),this.ui.flashCard(e))}}const ld="wreckball_playtest_v1";function Ub(){try{return JSON.parse(localStorage.getItem(ld))}catch{return null}}function mo(r){try{localStorage.setItem(ld,JSON.stringify(r))}catch{}}function Ob(){const r=new Date;return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function zu(){const r=navigator.userAgent,t=/iPhone|iPad|iPod/.test(r)?"iOS":/Android/.test(r)?"Android":/CrOS/.test(r)?"ChromeOS":/Windows/.test(r)?"Windows":/Mac/.test(r)?navigator.maxTouchPoints>1?"iPadOS":"Mac":"Other",e=/MicroMessenger/.test(r)?"WeChat":/Edg\//.test(r)?"Edge":/Chrome\//.test(r)?"Chrome":/Firefox\//.test(r)?"Firefox":/Safari\//.test(r)?"Safari":"Other";return`${t}/${e} ${window.innerWidth}x${window.innerHeight}@${(window.devicePixelRatio||1).toFixed(2)}`}const Bu=r=>{const t=Math.round(r/1e3);return t>=60?`${Math.floor(t/60)}分${String(t%60).padStart(2,"0")}秒`:`${t}秒`},Fb=r=>r>=1e6?(r/1e6).toFixed(1)+"M":r>=1e4?Math.round(r/1e3)+"K":String(Math.round(r));class kb{constructor(t){if(this.on=!!t,this.version=String(t||""),this.quality=()=>null,!this.on)return;const e=Ub()||{first:Date.now(),sessions:0,days:[],playMs:0,pageMs:0,rounds:0,bestLv:0,boss:0,log:[]};e.sessions++;const n=Ob();e.days.includes(n)||e.days.push(n),this.s=e,this.fpsAcc=0,this.fpsN=0,this.since=document.visibilityState==="visible"?performance.now():null,document.addEventListener("visibilitychange",()=>this.flushPage()),window.addEventListener("pagehide",()=>this.flushPage()),mo(e)}flushPage(){if(!this.on)return;const t=performance.now();this.since!==null&&(this.s.pageMs+=t-this.since),this.since=document.visibilityState==="visible"?t:null,mo(this.s)}frame(t,e){!this.on||!e||t<=0||t>.25||(this.fpsAcc+=t,this.fpsN++)}round(t){if(!this.on)return;const e=this.s;e.rounds++,e.playMs+=t.secs*1e3,e.bestLv=Math.max(e.bestLv,t.lvl),t.boss&&e.boss++,e.log.push({t:Math.round(t.secs),lv:t.lvl,c:Math.round(t.cash),p:Math.round(t.city*100),b:t.boss?1:0,m:t.mon,cy:t.cityId}),e.log.length>40&&e.log.shift(),this.fpsN>30&&(e.fps=Math.round(this.fpsN/this.fpsAcc)),e.upg=t.upg,e.device=zu();const n=this.quality();n&&(e.q=n),mo(e)}feedback(){const t=this.on&&this.s.fb;return t&&t.v===this.version?t:null}setFeedback(t,e){this.on&&(this.s.fb={...this.feedback()||{v:this.version},[t]:e},mo(this.s))}text(){this.flushPage();const t=this.s,e=t.q?`画质 ${t.q.dpr.toFixed(2)}${t.q.shadows?"":" 无阴影"}`:"画质 -",n=t.log.slice(-8).map(i=>`${i.t}s/LV${i.lv}/$${Fb(i.c)}${Number.isFinite(i.p)?`/${i.p}%`:""}${i.cy==="neon"?"/霓虹":""}${i.b?"/Boss":""}`).join(" · ");return[`【Kaiju 试玩数据 ${this.version}】`,`设备 ${t.device||zu()} · ${e} · 平均 ${t.fps||"-"}fps`,`打开 ${t.sessions} 次 · 玩了 ${t.days.length} 天 · 对局时长 ${Bu(t.playMs)} · 页面停留 ${Bu(t.pageMs)}`,`共 ${t.rounds} 局 · 最高 LV${t.bestLv} · 推倒 Boss ${t.boss} 次 · 升级 ${t.upg?Object.values(t.upg).join("/"):"-"}`,`最近: ${n||"-"}`,Eb(this.feedback())].join(`
`)}}const cd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ks{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const zb=new ko(-1,1,1,-1,0,1);class Bb extends _e{constructor(){super(),this.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new se([0,2,0,0,2,0],2))}}const Hb=new Bb;class mc{constructor(t){this._mesh=new ie(Hb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,zb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class hd extends ks{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Es.clone(t.uniforms),this.material=new Pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new mc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Hu extends ks{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Vb extends ks{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Gb{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hd(cd),this.copyPass.material.blending=$n,this.clock=new D_}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hu!==void 0&&(o instanceof Hu?n=!0:o instanceof Vb&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Wb extends ks{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ht}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Xb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Is extends ks{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new ht(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(s,o,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new hn(s,o,{type:An});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new hn(s,o,{type:An});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=Xb;this.highPassUniforms=Es.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new it(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=cd;this.copyUniforms=Es.clone(h.uniforms),this.blendMaterial=new Pe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Qn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ht,this.oldClearAlpha=1,this.basic=new be,this.fsQuad=new mc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new it(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Pe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Is.BlurDirectionX=new it(1,0);Is.BlurDirectionY=new it(0,1);const qb={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Yb extends ks{constructor(){super();const t=qb;this.uniforms=Es.clone(t.uniforms),this.material=new f_({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new mc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ju&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const jb={uniforms:{tDiffuse:{value:null},uSat:{value:1.1},uContrast:{value:1.05},uTint:{value:new P(1,1,1)},uVignette:{value:.35}},vertexShader:`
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
    }`};class $b{constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n,this.enabled=!0;const i=t.getDrawingBufferSize(new it),s=new hn(Math.max(1,i.x),Math.max(1,i.y),{type:An,samples:4});this.composer=new Gb(t,s),this.composer.addPass(new Wb(e,n)),this.bloom=new Is(new it(i.x,i.y),.6,.5,.8),this.composer.addPass(this.bloom),this.composer.addPass(new Yb),this.grade=new hd(jb),this.composer.addPass(this.grade)}setSize(t,e,n){this.composer.setPixelRatio(n),this.composer.setSize(t,e)}apply(t){const e=t.bloom;this.bloom.strength=e.strength,this.bloom.radius=e.radius,this.bloom.threshold=e.threshold;const n=t.grade,i=this.grade.uniforms;i.uSat.value=n.sat,i.uContrast.value=n.contrast,i.uTint.value.set(n.tint[0],n.tint[1],n.tint[2]),i.uVignette.value=n.vignette}render(){this.enabled?this.composer.render():this.renderer.render(this.scene,this.camera)}}Vf(ke.load().lang);const Kb=document.getElementById("game"),zl=navigator.userAgent,gc=/Android|iPhone|iPad|iPod|Mobile/i.test(zl)||navigator.maxTouchPoints>1&&/Macintosh/.test(zl),xs=/CrOS/.test(zl)||gc&&(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||8)<=4,qe=new wv({canvas:Kb,antialias:!xs,powerPreference:"high-performance"});qe.setPixelRatio(Math.min(window.devicePixelRatio||1,xs?1.25:gc?1.75:2));qe.shadowMap.enabled=!0;qe.shadowMap.type=xs?Hl:Vu;async function Zb(){const r=document.querySelector("#title .tap");r&&(r.textContent=Y("LOADING..."));let t=null;try{const d=(window.WRECKBALL_KIT_URL||"./models/city_kit.glb")+"?v=5aa9b67d60";t=await oM(new URL(d,document.baseURI).href)}catch(d){console.warn("素材包加载失败，改用程序化备用模型",d)}r&&(r.textContent=Y("TAP TO SMASH"));const e=new Nb(qe,xs,t),n=new $b(qe,e.scene,e.camera);n.enabled=!xs,n.apply(e.world.skyPreset),e.post=n;function i(){const d=Math.max(1,window.innerWidth),m=Math.max(1,window.innerHeight);qe.setSize(d,m,!1),n.setSize(d,m,qe.getPixelRatio()),e.resize(d,m)}window.addEventListener("resize",i),i();const s={mode:"auto",dpr:qe.getPixelRatio(),min:.7,acc:0,n:0,t:0},o=qe.getPixelRatio();function a(d){qe.shadowMap.enabled!==d&&(qe.shadowMap.enabled=d,e.scene.traverse(m=>{m.material&&(m.material.needsUpdate=!0)}))}function l(d){s.mode=d,s.acc=s.n=s.t=0;const m=window.devicePixelRatio||1;n.enabled=d==="high"||d==="auto"&&!xs,s.dpr=d==="high"?Math.min(m,gc?1.75:2):d==="low"?Math.min(m,1):o,qe.setPixelRatio(s.dpr),a(d!=="low"),i()}e.setQuality=l,l(e.save.quality||"auto");function c(d){if(s.mode!=="auto"||window.__noAdapt||document.visibilityState!=="visible"||d>.25||e.state!=="play"||e.paused||(s.acc+=d,s.n++,s.t+=d,s.t<3))return;const m=s.acc/s.n;s.acc=s.n=s.t=0,!(m<1/45)&&(n.enabled?n.enabled=!1:s.dpr>s.min+.01?(s.dpr=Math.max(s.min,s.dpr*.8),qe.setPixelRatio(s.dpr),i()):a(!1))}const h=new kb(window.WRECKBALL_PLAYTEST);h.quality=()=>({mode:s.mode,dpr:s.dpr,shadows:qe.shadowMap.enabled}),e.playtest=h;let u=performance.now();function f(d){requestAnimationFrame(f);const m=Math.max(0,(d-u)/1e3),x=Math.min(.1,m);u=d;try{c(m),h.frame(m,e.state==="play"),e.frame(x)}catch(g){console.error(g)}}requestAnimationFrame(f)}Zb();
