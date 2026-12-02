(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dl="170",od=0,_c=1,ad=2,Nl=1,Uu=2,Hn=3,$n=0,ke=1,sn=2,qn=0,Ii=1,Kn=2,vc=3,yc=4,ld=5,Ci=100,cd=101,hd=102,ud=103,fd=104,dd=200,pd=201,md=202,gd=203,ka=204,za=205,xd=206,_d=207,vd=208,yd=209,Md=210,bd=211,Sd=212,wd=213,Td=214,Ba=0,Ha=1,Va=2,ps=3,Ga=4,Wa=5,Xa=6,qa=7,Ul=0,Ed=1,Ad=2,gi=0,Fu=1,Ou=2,ku=3,zu=4,Rd=5,Bu=6,Hu=7,Mc="attached",Cd="detached",Vu=300,ms=301,gs=302,Ya=303,ja=304,Po=306,xs=1e3,di=1001,yo=1002,ze=1003,Gu=1004,Qs=1005,Ze=1006,ho=1007,Wn=1008,Zn=1009,Wu=1010,Xu=1011,hr=1012,Fl=1013,Ui=1014,xn=1015,wn=1016,Ol=1017,kl=1018,_s=1020,qu=35902,Yu=1021,ju=1022,rn=1023,$u=1024,Ku=1025,ls=1026,vs=1027,zl=1028,Bl=1029,Zu=1030,Hl=1031,Vl=1033,uo=33776,fo=33777,po=33778,mo=33779,$a=35840,Ka=35841,Za=35842,Ja=35843,Qa=36196,tl=37492,el=37496,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,ll=37814,cl=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,go=36492,gl=36494,xl=36495,Ju=36283,_l=36284,vl=36285,yl=36286,ur=2300,fr=2301,Vo=2302,bc=2400,Sc=2401,wc=2402,Pd=2500,Ld=0,Qu=1,Ml=2,Id=3200,Dd=3201,Gl=0,Nd=1,fi="",Me="srgb",Be="srgb-linear",Lo="linear",se="srgb",ki=7680,Tc=519,Ud=512,Fd=513,Od=514,tf=515,kd=516,zd=517,Bd=518,Hd=519,bl=35044,on=35048,Ec="300 es",Xn=2e3,Mo=2001;class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ac=1234567;const ir=Math.PI/180,ys=180/Math.PI;function an(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[r&255]+Ie[r>>8&255]+Ie[r>>16&255]+Ie[r>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Ae(r,t,e){return Math.max(t,Math.min(e,r))}function Wl(r,t){return(r%t+t)%t}function Vd(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Gd(r,t,e){return r!==t?(e-r)/(t-r):0}function sr(r,t,e){return(1-e)*r+e*t}function Wd(r,t,e,n){return sr(r,t,1-Math.exp(-e*n))}function Xd(r,t=1){return t-Math.abs(Wl(r,t*2)-t)}function qd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Yd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function jd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function $d(r,t){return r+Math.random()*(t-r)}function Kd(r){return r*(.5-Math.random())}function Zd(r){r!==void 0&&(Ac=r);let t=Ac+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jd(r){return r*ir}function Qd(r){return r*ys}function tp(r){return(r&r-1)===0&&r!==0}function ep(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function np(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function ip(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function re(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const sp={DEG2RAD:ir,RAD2DEG:ys,generateUUID:an,clamp:Ae,euclideanModulo:Wl,mapLinear:Vd,inverseLerp:Gd,lerp:sr,damp:Wd,pingpong:Xd,smoothstep:qd,smootherstep:Yd,randInt:jd,randFloat:$d,randFloatSpread:Kd,seededRandom:Zd,degToRad:Jd,radToDeg:Qd,isPowerOfTwo:tp,ceilPowerOfTwo:ep,floorPowerOfTwo:np,setQuaternionFromProperEuler:ip,normalize:re,denormalize:mn};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,i,s,o,a,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],b=i[1],S=i[4],_=i[7],L=i[2],T=i[5],M=i[8];return s[0]=o*x+a*b+l*L,s[3]=o*g+a*S+l*T,s[6]=o*p+a*_+l*M,s[1]=c*x+h*b+u*L,s[4]=c*g+h*S+u*T,s[7]=c*p+h*_+u*M,s[2]=f*x+d*b+m*L,s[5]=f*g+d*S+m*T,s[8]=f*p+d*_+m*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Go.makeScale(t,e)),this}rotate(t){return this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Go=new Vt;function ef(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function dr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function rp(){const r=dr("canvas");return r.style.display="block",r}const Rc={};function tr(r){r in Rc||(Rc[r]=!0,console.warn(r))}function op(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ap(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lp(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(r.r=Yn(r.r),r.g=Yn(r.g),r.b=Yn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(r.r=cs(r.r),r.g=cs(r.g),r.b=cs(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===fi?Lo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Yn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function cs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Cc=[.64,.33,.3,.6,.15,.06],Pc=[.2126,.7152,.0722],Lc=[.3127,.329],Ic=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Be]:{primaries:Cc,whitePoint:Lc,transfer:Lo,toXYZ:Ic,fromXYZ:Dc,luminanceCoefficients:Pc,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:Cc,whitePoint:Lc,transfer:se,toXYZ:Ic,fromXYZ:Dc,luminanceCoefficients:Pc,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});let zi;class cp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zi===void 0&&(zi=dr("canvas")),zi.width=t.width,zi.height=t.height;const n=zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=dr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Yn(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hp=0;class nf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=an(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Wo(i[o].image)):s.push(Wo(i[o]))}else s=Wo(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Wo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?cp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let up=0;class Se extends Cs{constructor(t=Se.DEFAULT_IMAGE,e=Se.DEFAULT_MAPPING,n=di,i=di,s=Ze,o=Wn,a=rn,l=Zn,c=Se.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=an(),this.name="",this.source=new nf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Se.DEFAULT_IMAGE=null;Se.DEFAULT_MAPPING=Vu;Se.DEFAULT_ANISOTROPY=1;class Jt{constructor(t=0,e=0,n=0,i=1){Jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(d+1)/2,L=(p+1)/2,T=(h+f)/4,M=(u+x)/4,A=(m+g)/4;return S>_&&S>L?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=T/n,s=M/n):_>L?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=T/i,s=A/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=M/s,i=A/s),this.set(n,i,s,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fp extends Cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Se(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new nf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends fp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class sf extends Se{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends Se{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ze,this.minFilter=ze,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a;const p=l*f+c*d+h*m+u*x,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const L=Math.sqrt(S),T=Math.atan2(L,p*b);g=Math.sin(g*T)/L,a=Math.sin(a*T)/L}const _=a*b;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xo.copy(this).projectOnVector(t),this.sub(Xo)}reflect(t){return this.sub(Xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xo=new P,Nc=new Pe;class Jn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(s,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),Er.subVectors(this.max,Os),Bi.subVectors(t.a,Os),Hi.subVectors(t.b,Os),Vi.subVectors(t.c,Os),ei.subVectors(Hi,Bi),ni.subVectors(Vi,Hi),_i.subVectors(Bi,Vi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-_i.z,_i.y,ei.z,0,-ei.x,ni.z,0,-ni.x,_i.z,0,-_i.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-_i.y,_i.x,0];return!qo(e,Bi,Hi,Vi,Er)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,Bi,Hi,Vi,Er))?!1:(Ar.crossVectors(ei,ni),e=[Ar.x,Ar.y,Ar.z],qo(e,Bi,Hi,Vi,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const In=[new P,new P,new P,new P,new P,new P,new P,new P],un=new P,Tr=new Jn,Bi=new P,Hi=new P,Vi=new P,ei=new P,ni=new P,_i=new P,Os=new P,Er=new P,Ar=new P,vi=new P;function qo(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){vi.fromArray(r,s);const a=i.x*Math.abs(vi.x)+i.y*Math.abs(vi.y)+i.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const pp=new Jn,ks=new P,Yo=new P;class En{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):pp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);const e=ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Yo)),this.expandByPoint(ks.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new P,jo=new P,Rr=new P,ii=new P,$o=new P,Cr=new P,Ko=new P;class Io{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){jo.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(jo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Rr),a=ii.dot(this.direction),l=-ii.dot(Rr),c=ii.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(jo).addScaledVector(Rr,f),d}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,s){$o.subVectors(e,t),Cr.subVectors(n,t),Ko.crossVectors($o,Cr);let o=this.direction.dot(Ko),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);const l=a*this.direction.dot(Cr.crossVectors(ii,Cr));if(l<0)return null;const c=a*this.direction.dot($o.cross(ii));if(c<0||l+c>o)return null;const h=-a*ii.dot(Ko);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,m,x,g){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Gi.setFromMatrixColumn(t,0).length(),s=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mp,t,gp)}lookAt(t,e,n){const i=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),si.crossVectors(n,$e),si.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),si.crossVectors(n,$e)),si.normalize(),Pr.crossVectors($e,si),i[0]=si.x,i[4]=Pr.x,i[8]=$e.x,i[1]=si.y,i[5]=Pr.y,i[9]=$e.y,i[2]=si.z,i[6]=Pr.z,i[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],S=n[7],_=n[11],L=n[15],T=i[0],M=i[4],A=i[8],v=i[12],y=i[1],R=i[5],N=i[9],D=i[13],U=i[2],H=i[6],z=i[10],X=i[14],B=i[3],Z=i[7],Q=i[11],pt=i[15];return s[0]=o*T+a*y+l*U+c*B,s[4]=o*M+a*R+l*H+c*Z,s[8]=o*A+a*N+l*z+c*Q,s[12]=o*v+a*D+l*X+c*pt,s[1]=h*T+u*y+f*U+d*B,s[5]=h*M+u*R+f*H+d*Z,s[9]=h*A+u*N+f*z+d*Q,s[13]=h*v+u*D+f*X+d*pt,s[2]=m*T+x*y+g*U+p*B,s[6]=m*M+x*R+g*H+p*Z,s[10]=m*A+x*N+g*z+p*Q,s[14]=m*v+x*D+g*X+p*pt,s[3]=b*T+S*y+_*U+L*B,s[7]=b*M+S*R+_*H+L*Z,s[11]=b*A+S*N+_*z+L*Q,s[15]=b*v+S*D+_*X+L*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,S=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,L=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,T=e*b+n*S+i*_+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/T;return t[0]=b*M,t[1]=(x*f*s-u*g*s-x*i*d+n*g*d+u*i*p-n*f*p)*M,t[2]=(a*g*s-x*l*s+x*i*c-n*g*c-a*i*p+n*l*p)*M,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*M,t[4]=S*M,t[5]=(h*g*s-m*f*s+m*i*d-e*g*d-h*i*p+e*f*p)*M,t[6]=(m*l*s-o*g*s-m*i*c+e*g*c+o*i*p-e*l*p)*M,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*M,t[8]=_*M,t[9]=(m*u*s-h*x*s-m*n*d+e*x*d+h*n*p-e*u*p)*M,t[10]=(o*x*s-m*a*s+m*n*c-e*x*c-o*n*p+e*a*p)*M,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*M,t[12]=L*M,t[13]=(h*x*i-m*u*i+m*n*f-e*x*f-h*n*g+e*u*g)*M,t[14]=(m*a*i-o*x*i-m*n*l+e*x*l+o*n*g-e*a*g)*M,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*M,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,x=o*h,g=o*u,p=a*u,b=l*c,S=l*h,_=l*u,L=n.x,T=n.y,M=n.z;return i[0]=(1-(x+p))*L,i[1]=(d+_)*L,i[2]=(m-S)*L,i[3]=0,i[4]=(d-_)*T,i[5]=(1-(f+p))*T,i[6]=(g+b)*T,i[7]=0,i[8]=(m+S)*M,i[9]=(g-b)*M,i[10]=(1-(f+x))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Gi.set(i[0],i[1],i[2]).length();const o=Gi.set(i[4],i[5],i[6]).length(),a=Gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);const c=1/s,h=1/o,u=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Xn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(a===Xn)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Mo)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Xn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let m,x;if(a===Xn)m=(o+s)*u,x=-2*u;else if(a===Mo)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new P,fn=new St,mp=new P(0,0,0),gp=new P(1,1,1),si=new P,Pr=new P,$e=new P,Uc=new St,Fc=new Pe;class Ye{constructor(t=0,e=0,n=0,i=Ye.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ye.DEFAULT_ORDER="XYZ";class rf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xp=0;const Oc=new P,Wi=new Pe,Nn=new St,Lr=new P,zs=new P,_p=new P,vp=new Pe,kc=new P(1,0,0),zc=new P(0,1,0),Bc=new P(0,0,1),Hc={type:"added"},yp={type:"removed"},Xi={type:"childadded",child:null},Zo={type:"childremoved",child:null};class me extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new P,e=new Ye,n=new Pe,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new St},normalMatrix:{value:new Vt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(kc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(Bc,t)}translateOnAxis(t,e){return Oc.copy(t).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(Bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(zs,Lr,this.up):Nn.lookAt(Lr,zs,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),Wi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,_p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}me.DEFAULT_UP=new P(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new P,Un=new P,Jo=new P,Fn=new P,qi=new P,Yi=new P,Vc=new P,Qo=new P,ta=new P,ea=new P,na=new Jt,ia=new Jt,sa=new Jt;class gn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){dn.subVectors(i,e),Un.subVectors(n,e),Jo.subVectors(t,e);const o=dn.dot(dn),a=dn.dot(Un),l=dn.dot(Jo),c=Un.dot(Un),h=Un.dot(Jo),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return na.setScalar(0),ia.setScalar(0),sa.setScalar(0),na.fromBufferAttribute(t,e),ia.fromBufferAttribute(t,n),sa.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(na,s.x),o.addScaledVector(ia,s.y),o.addScaledVector(sa,s.z),o}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Un.subVectors(t,e),dn.cross(Un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),dn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;qi.subVectors(i,n),Yi.subVectors(s,n),Qo.subVectors(t,n);const l=qi.dot(Qo),c=Yi.dot(Qo);if(l<=0&&c<=0)return e.copy(n);ta.subVectors(t,i);const h=qi.dot(ta),u=Yi.dot(ta);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(qi,o);ea.subVectors(t,s);const d=qi.dot(ea),m=Yi.dot(ea);if(m>=0&&d<=m)return e.copy(s);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Yi,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Vc.subVectors(s,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(Vc,a);const p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(qi,o).addScaledVector(Yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function ra(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=Wl(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ra(o,s,t+1/3),this.g=ra(o,s,t),this.b=ra(o,s,t-1/3)}return Yt.toWorkingColorSpace(this,i),this}setStyle(t,e=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Yt.fromWorkingColorSpace(De.copy(this),t),Math.round(Ae(De.r*255,0,255))*65536+Math.round(Ae(De.g*255,0,255))*256+Math.round(Ae(De.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(De.copy(this),e);const n=De.r,i=De.g,s=De.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Me){Yt.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,i=De.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Ir);const n=sr(ri.h,Ir.h,e),i=sr(ri.s,Ir.s,e),s=sr(ri.l,Ir.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new lt;lt.NAMES=of;let Mp=0;class _n extends Cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=an(),this.name="",this.blending=Ii,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=za,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ye extends _n{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new P,Dr=new nt;class de{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bl,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bl&&(t.usage=this.usage),t}}class af extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lf extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bp=0;const tn=new St,oa=new me,ji=new P,Ke=new Jn,Bs=new Jn,Ee=new P;class _e extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ef(t)?lf:af)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return oa.lookAt(t),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ke.setFromBufferAttribute(s),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(Ke.min,Bs.min),Ke.expandByPoint(Ee),Ee.addVectors(Ke.max,Bs.max),Ke.expandByPoint(Ee)):(Ke.expandByPoint(Bs.min),Ke.expandByPoint(Bs.max))}Ke.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ee.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ee));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ee.fromBufferAttribute(a,c),l&&(ji.fromBufferAttribute(t,c),Ee.add(ji)),i=Math.max(i,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new P,l[A]=new P;const c=new P,h=new P,u=new P,f=new nt,d=new nt,m=new nt,x=new P,g=new P;function p(A,v,y){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,v),m.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[A].add(x),a[v].add(x),a[y].add(x),l[A].add(g),l[v].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,v=b.length;A<v;++A){const y=b[A],R=y.start,N=y.count;for(let D=R,U=R+N;D<U;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const S=new P,_=new P,L=new P,T=new P;function M(A){L.fromBufferAttribute(i,A),T.copy(L);const v=a[A];S.copy(v),S.sub(L.multiplyScalar(L.dot(v))).normalize(),_.crossVectors(T,v);const R=_.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,R)}for(let A=0,v=b.length;A<v;++A){const y=b[A],R=y.start,N=y.count;for(let D=R,U=R+N;D<U;D+=3)M(t.getX(D+0)),M(t.getX(D+1)),M(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new de(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gc=new St,yi=new Io,Nr=new En,Wc=new P,Ur=new P,Fr=new P,Or=new P,aa=new P,kr=new P,Xc=new P,zr=new P;class ee extends me{constructor(t=new _e,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){kr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(aa.fromBufferAttribute(u,t),o?kr.addScaledVector(aa,h):kr.addScaledVector(aa.sub(e),h))}e.add(kr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(s),yi.copy(t.ray).recast(t.near),!(Nr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Nr,Wc)===null||yi.origin.distanceToSquared(Wc)>(t.far-t.near)**2))&&(Gc.copy(s).invert(),yi.copy(t.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,L=S;_<L;_+=3){const T=a.getX(_),M=a.getX(_+1),A=a.getX(_+2);i=Br(this,p,t,n,c,h,u,T,M,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const b=a.getX(g),S=a.getX(g+1),_=a.getX(g+2);i=Br(this,o,t,n,c,h,u,b,S,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,L=S;_<L;_+=3){const T=_,M=_+1,A=_+2;i=Br(this,p,t,n,c,h,u,T,M,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const b=g,S=g+1,_=g+2;i=Br(this,o,t,n,c,h,u,b,S,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Sp(r,t,e,n,i,s,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===$n,a),l===null)return null;zr.copy(a),zr.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:r}}function Br(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Ur),r.getVertexPosition(l,Fr),r.getVertexPosition(c,Or);const h=Sp(r,t,e,n,Ur,Fr,Or,Xc);if(h){const u=new P;gn.getBarycoord(Xc,Ur,Fr,Or,u),i&&(h.uv=gn.getInterpolatedAttribute(i,a,l,c,u,new nt)),s&&(h.uv1=gn.getInterpolatedAttribute(s,a,l,c,u,new nt)),o&&(h.normal=gn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new P,materialIndex:0};gn.getNormal(Ur,Fr,Or,f.normal),h.face=f,h.barycoord=u}return h}class He extends _e{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function m(x,g,p,b,S,_,L,T,M,A,v){const y=_/M,R=L/A,N=_/2,D=L/2,U=T/2,H=M+1,z=A+1;let X=0,B=0;const Z=new P;for(let Q=0;Q<z;Q++){const pt=Q*R-D;for(let Ft=0;Ft<H;Ft++){const $t=Ft*y-N;Z[x]=$t*b,Z[g]=pt*S,Z[p]=U,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[p]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Ft/M),u.push(1-Q/A),X+=1}}for(let Q=0;Q<A;Q++)for(let pt=0;pt<M;pt++){const Ft=f+pt+H*Q,$t=f+pt+H*(Q+1),$=f+(pt+1)+H*(Q+1),rt=f+(pt+1)+H*Q;l.push(Ft,$t,rt),l.push($t,$,rt),B+=6}a.addGroup(d,B,v),d+=B,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Fe(r){const t={};for(let e=0;e<r.length;e++){const n=Ms(r[e]);for(const i in n)t[i]=n[i]}return t}function wp(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function cf(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const bs={clone:Ms,merge:Fe};var Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Re extends _n{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hf extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new P,qc=new nt,Yc=new nt;class Oe extends hf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,qc,Yc),e.subVectors(Yc,qc)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ir*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $i=-90,Ki=1;class Ap extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Oe($i,Ki,t,e);i.layers=this.layers,this.add(i);const s=new Oe($i,Ki,t,e);s.layers=this.layers,this.add(s);const o=new Oe($i,Ki,t,e);o.layers=this.layers,this.add(o);const a=new Oe($i,Ki,t,e);a.layers=this.layers,this.add(a);const l=new Oe($i,Ki,t,e);l.layers=this.layers,this.add(l);const c=new Oe($i,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class uf extends Se{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ms,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rp extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new uf(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new He(5,5,5),s=new Re({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:qn});s.uniforms.tEquirect.value=e;const o=new ee(i,s),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=Ze),new Ap(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const la=new P,Cp=new P,Pp=new Vt;class Ai{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=la.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(la),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pp.getNormalMatrix(t),i=this.coplanarPoint(la).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new En,Hr=new P;class Xl{constructor(t=new Ai,e=new Ai,n=new Ai,i=new Ai,s=new Ai,o=new Ai){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],x=i[10],g=i[11],p=i[12],b=i[13],S=i[14],_=i[15];if(n[0].setComponents(l-s,f-c,g-d,_-p).normalize(),n[1].setComponents(l+s,f+c,g+d,_+p).normalize(),n[2].setComponents(l+o,f+h,g+m,_+b).normalize(),n[3].setComponents(l-o,f-h,g-m,_-b).normalize(),n[4].setComponents(l-a,f-u,g-x,_-S).normalize(),e===Xn)n[5].setComponents(l+a,f+u,g+x,_+S).normalize();else if(e===Mo)n[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Hr.x=i.normal.x>0?t.max.x:t.min.x,Hr.y=i.normal.y>0?t.max.y:t.min.y,Hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ff(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Lp(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class Tn extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const b=p*f-o;for(let S=0;S<c;S++){const _=S*u-s;m.push(_,-b,0),x.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const S=b+c*p,_=b+c*(p+1),L=b+1+c*(p+1),T=b+1+c*p;d.push(S,_,T),d.push(_,L,T)}this.setIndex(d),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Pm=`struct PhysicalMaterial {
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
}`,Lm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Ip,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:kp,aomap_pars_fragment:zp,batching_pars_vertex:Bp,batching_vertex:Hp,begin_vertex:Vp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Kp,color_fragment:Zp,color_pars_fragment:Jp,color_pars_vertex:Qp,color_vertex:tm,common:em,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:om,emissivemap_pars_fragment:am,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:dm,envmap_physical_pars_fragment:wm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:xm,fog_pars_fragment:_m,gradientmap_pars_fragment:vm,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:bm,lights_pars_begin:Sm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Em,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Im,lights_fragment_end:Dm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:km,map_pars_fragment:zm,map_particle_fragment:Bm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Qm,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:o0,premultiplied_alpha_fragment:a0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:x0,skinning_pars_vertex:_0,skinning_vertex:v0,skinnormal_vertex:y0,specularmap_fragment:M0,specularmap_pars_fragment:b0,tonemapping_fragment:S0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:E0,uv_pars_fragment:A0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:P0,background_vert:L0,background_frag:I0,backgroundCube_vert:D0,backgroundCube_frag:N0,cube_vert:U0,cube_frag:F0,depth_vert:O0,depth_frag:k0,distanceRGBA_vert:z0,distanceRGBA_frag:B0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:j0,meshmatcap_vert:$0,meshmatcap_frag:K0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:Q0,meshphong_frag:tg,meshphysical_vert:eg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:og,shadow_vert:ag,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},ut={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},bn={basic:{uniforms:Fe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Fe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new lt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Fe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Fe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Fe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new lt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Fe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Fe([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Fe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Fe([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Fe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Fe([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Fe([ut.common,ut.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Fe([ut.lights,ut.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};bn.physical={uniforms:Fe([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Vr={r:0,b:0,g:0},bi=new Ye,ug=new St;function fg(r,t,e,n,i,s,o){const a=new lt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function x(b){let S=!1;const _=m(b);_===null?p(a,l):_&&_.isColor&&(p(_,1),S=!0);const L=r.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(b,S){const _=m(S);_&&(_.isCubeTexture||_.mapping===Po)?(h===void 0&&(h=new ee(new He(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Ms(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),bi.copy(S.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(bi)),h.material.toneMapped=Yt.getTransfer(_.colorSpace)!==se,(u!==_||f!==_.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=r.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ee(new Tn(2,2),new Re({name:"BackgroundMaterial",uniforms:Ms(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(_.colorSpace)!==se,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=r.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,S){b.getRGB(Vr,cf(r)),n.buffers.color.setClear(Vr.r,Vr.g,Vr.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:x,addToRenderList:g}}function dg(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(y,R,N,D,U){let H=!1;const z=u(D,N,R);s!==z&&(s=z,c(s.object)),H=d(y,D,N,U),H&&m(y,D,N,U),U!==null&&t.update(U,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(y,R,N,D),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,R,N){const D=N.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let H=U[R.id];H===void 0&&(H={},U[R.id]=H);let z=H[D];return z===void 0&&(z=f(l()),H[D]=z),z}function f(y){const R=[],N=[],D=[];for(let U=0;U<e;U++)R[U]=0,N[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:D,object:y,attributes:{},index:null}}function d(y,R,N,D){const U=s.attributes,H=R.attributes;let z=0;const X=N.getAttributes();for(const B in X)if(X[B].location>=0){const Q=U[B];let pt=H[B];if(pt===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),Q===void 0||Q.attribute!==pt||pt&&Q.data!==pt.data)return!0;z++}return s.attributesNum!==z||s.index!==D}function m(y,R,N,D){const U={},H=R.attributes;let z=0;const X=N.getAttributes();for(const B in X)if(X[B].location>=0){let Q=H[B];Q===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));const pt={};pt.attribute=Q,Q&&Q.data&&(pt.data=Q.data),U[B]=pt,z++}s.attributes=U,s.attributesNum=z,s.index=D}function x(){const y=s.newAttributes;for(let R=0,N=y.length;R<N;R++)y[R]=0}function g(y){p(y,0)}function p(y,R){const N=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;N[y]=1,D[y]===0&&(r.enableVertexAttribArray(y),D[y]=1),U[y]!==R&&(r.vertexAttribDivisor(y,R),U[y]=R)}function b(){const y=s.newAttributes,R=s.enabledAttributes;for(let N=0,D=R.length;N<D;N++)R[N]!==y[N]&&(r.disableVertexAttribArray(N),R[N]=0)}function S(y,R,N,D,U,H,z){z===!0?r.vertexAttribIPointer(y,R,N,U,H):r.vertexAttribPointer(y,R,N,D,U,H)}function _(y,R,N,D){x();const U=D.attributes,H=N.getAttributes(),z=R.defaultAttributeValues;for(const X in H){const B=H[X];if(B.location>=0){let Z=U[X];if(Z===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),Z!==void 0){const Q=Z.normalized,pt=Z.itemSize,Ft=t.get(Z);if(Ft===void 0)continue;const $t=Ft.buffer,$=Ft.type,rt=Ft.bytesPerElement,wt=$===r.INT||$===r.UNSIGNED_INT||Z.gpuType===Fl;if(Z.isInterleavedBufferAttribute){const ct=Z.data,Lt=ct.stride,kt=Z.offset;if(ct.isInstancedInterleavedBuffer){for(let Ut=0;Ut<B.locationSize;Ut++)p(B.location+Ut,ct.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ut=0;Ut<B.locationSize;Ut++)g(B.location+Ut);r.bindBuffer(r.ARRAY_BUFFER,$t);for(let Ut=0;Ut<B.locationSize;Ut++)S(B.location+Ut,pt/B.locationSize,$,Q,Lt*rt,(kt+pt/B.locationSize*Ut)*rt,wt)}else{if(Z.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)p(B.location+ct,Z.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ct=0;ct<B.locationSize;ct++)g(B.location+ct);r.bindBuffer(r.ARRAY_BUFFER,$t);for(let ct=0;ct<B.locationSize;ct++)S(B.location+ct,pt/B.locationSize,$,Q,pt*rt,pt/B.locationSize*ct*rt,wt)}}else if(z!==void 0){const Q=z[X];if(Q!==void 0)switch(Q.length){case 2:r.vertexAttrib2fv(B.location,Q);break;case 3:r.vertexAttrib3fv(B.location,Q);break;case 4:r.vertexAttrib4fv(B.location,Q);break;default:r.vertexAttrib1fv(B.location,Q)}}}}b()}function L(){A();for(const y in n){const R=n[y];for(const N in R){const D=R[N];for(const U in D)h(D[U].object),delete D[U];delete R[N]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const N in R){const D=R[N];for(const U in D)h(D[U].object),delete D[U];delete R[N]}delete n[y.id]}function M(y){for(const R in n){const N=n[R];if(N[y.id]===void 0)continue;const D=N[y.id];for(const U in D)h(D[U].object),delete D[U];delete N[y.id]}}function A(){v(),o=!0,s!==i&&(s=i,c(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function pg(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mg(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==rn&&n.convert(M)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const A=M===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Zn&&n.convert(M)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==xn&&!A)}function l(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),b=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:L,maxSamples:T}}function gg(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new Ai,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const b=s?0:n,S=b*4;let _=p.clippingState||null;l.value=_,_=h(m,f,S,d);for(let L=0;L!==S;++L)_[L]=e[L];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,_=d;S!==x;++S,_+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function xg(r){let t=new WeakMap;function e(o,a){return a===Ya?o.mapping=ms:a===ja&&(o.mapping=gs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ya||a===ja)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Rp(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class Do extends hf{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const rs=4,jc=[.125,.215,.35,.446,.526,.582],Pi=20,ca=new Do,$c=new lt;let ha=null,ua=0,fa=0,da=!1;const Ri=(1+Math.sqrt(5))/2,Zi=1/Ri,Kc=[new P(-Ri,Zi,0),new P(Ri,Zi,0),new P(-Zi,0,Ri),new P(Zi,0,Ri),new P(0,Ri,-Zi),new P(0,Ri,Zi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Zc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ha,ua,fa),this._renderer.xr.enabled=da,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ms||t.mapping===gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ha=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:wn,format:rn,colorSpace:Be,depthBuffer:!1},i=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_g(s)),this._blurMaterial=vg(s,t,e)}return i}_compileMaterial(t){const e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,ca)}_sceneToCubeUV(t,e,n,i){const a=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor($c),h.toneMapping=gi,h.autoClear=!1;const d=new ye({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new ee(new He,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy($c),x=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;Gr(i,b*S,p>2?S:0,S,S),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ms||t.mapping===gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kc[(i-s-1)%Kc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ee(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Pi;g>Pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Pi}`);const p=[];let b=0;for(let M=0;M<Pi;++M){const A=M/x,v=Math.exp(-A*A/2);p.push(v),M===0?b+=v:M<g&&(b+=2*v)}for(let M=0;M<p.length;M++)p[M]=p[M]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;const _=this._sizeLods[i],L=3*_*(i>S-rs?i-S+rs:0),T=4*(this._cubeSize-_);Gr(e,L,T,3*_,2*_),l.setRenderTarget(e),l.render(u,ca)}}function _g(r){const t=[],e=[],n=[];let i=r;const s=r-rs+1+jc.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-rs?l=jc[o-r+rs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),S=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let T=0;T<d;T++){const M=T%3*2/3-1,A=T>2?0:-1,v=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];b.set(v,x*m*T),S.set(f,g*m*T);const y=[T,T,T,T,T,T];_.set(y,p*m*T)}const L=new _e;L.setAttribute("position",new de(b,x)),L.setAttribute("uv",new de(S,g)),L.setAttribute("faceIndex",new de(_,p)),t.push(L),i>rs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(r,t,e){const n=new ln(r,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function vg(r,t,e){const n=new Float32Array(Pi),i=new P(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ql(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Qc(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function th(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function yg(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ya||l===ja,h=l===ms||l===gs;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Zc(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Zc(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Mg(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bg(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const b=d.array;x=d.version;for(let S=0,_=b.length;S<_;S+=3){const L=b[S+0],T=b[S+1],M=b[S+2];f.push(L,T,T,M,M,L)}}else if(m!==void 0){const b=m.array;x=m.version;for(let S=0,_=b.length/3-1;S<_;S+=3){const L=S+0,T=S+1,M=S+2;f.push(L,T,T,M,M,L)}}else return;const g=new(ef(f)?lf:af)(f,1);g.version=x;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Sg(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wg(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Tg(r,t,e){const n=new WeakMap,i=new Jt;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let L=a.attributes.position.count*_,T=1;L>t.maxTextureSize&&(T=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const M=new Float32Array(L*T*4*u),A=new sf(M,L,T,u);A.type=xn,A.needsUpdate=!0;const v=_*4;for(let R=0;R<u;R++){const N=p[R],D=b[R],U=S[R],H=L*T*4*R;for(let z=0;z<N.count;z++){const X=z*v;m===!0&&(i.fromBufferAttribute(N,z),M[H+X+0]=i.x,M[H+X+1]=i.y,M[H+X+2]=i.z,M[H+X+3]=0),x===!0&&(i.fromBufferAttribute(D,z),M[H+X+4]=i.x,M[H+X+5]=i.y,M[H+X+6]=i.z,M[H+X+7]=0),g===!0&&(i.fromBufferAttribute(U,z),M[H+X+8]=i.x,M[H+X+9]=i.y,M[H+X+10]=i.z,M[H+X+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new nt(L,T)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Eg(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class df extends Se{constructor(t,e,n,i,s,o,a,l,c,h=ls){if(h!==ls&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ls&&(n=Ui),n===void 0&&h===vs&&(n=_s),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ze,this.minFilter=l!==void 0?l:ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const pf=new Se,eh=new df(1,1),mf=new sf,gf=new dp,xf=new uf,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),oh=new Float32Array(4);function Ps(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=nh[i];if(s===void 0&&(s=new Float32Array(i),nh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function we(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Te(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function No(r,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Ag(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Rg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2fv(this.addr,t),Te(e,t)}}function Cg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;r.uniform3fv(this.addr,t),Te(e,t)}}function Pg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4fv(this.addr,t),Te(e,t)}}function Lg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;oh.set(n),r.uniformMatrix2fv(this.addr,!1,oh),Te(e,n)}}function Ig(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;rh.set(n),r.uniformMatrix3fv(this.addr,!1,rh),Te(e,n)}}function Dg(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;sh.set(n),r.uniformMatrix4fv(this.addr,!1,sh),Te(e,n)}}function Ng(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ug(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2iv(this.addr,t),Te(e,t)}}function Fg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3iv(this.addr,t),Te(e,t)}}function Og(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4iv(this.addr,t),Te(e,t)}}function kg(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function zg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2uiv(this.addr,t),Te(e,t)}}function Bg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3uiv(this.addr,t),Te(e,t)}}function Hg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4uiv(this.addr,t),Te(e,t)}}function Vg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(eh.compareFunction=tf,s=eh):s=pf,e.setTexture2D(t||s,i)}function Gg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gf,i)}function Wg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xf,i)}function Xg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mf,i)}function qg(r){switch(r){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Lg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return kg;case 36294:return zg;case 36295:return Bg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Yg(r,t){r.uniform1fv(this.addr,t)}function jg(r,t){const e=Ps(t,this.size,2);r.uniform2fv(this.addr,e)}function $g(r,t){const e=Ps(t,this.size,3);r.uniform3fv(this.addr,e)}function Kg(r,t){const e=Ps(t,this.size,4);r.uniform4fv(this.addr,e)}function Zg(r,t){const e=Ps(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Jg(r,t){const e=Ps(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Qg(r,t){const e=Ps(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function tx(r,t){r.uniform1iv(this.addr,t)}function ex(r,t){r.uniform2iv(this.addr,t)}function nx(r,t){r.uniform3iv(this.addr,t)}function ix(r,t){r.uniform4iv(this.addr,t)}function sx(r,t){r.uniform1uiv(this.addr,t)}function rx(r,t){r.uniform2uiv(this.addr,t)}function ox(r,t){r.uniform3uiv(this.addr,t)}function ax(r,t){r.uniform4uiv(this.addr,t)}function lx(r,t,e){const n=this.cache,i=t.length,s=No(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Te(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||pf,s[o])}function cx(r,t,e){const n=this.cache,i=t.length,s=No(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Te(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||gf,s[o])}function hx(r,t,e){const n=this.cache,i=t.length,s=No(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Te(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||xf,s[o])}function ux(r,t,e){const n=this.cache,i=t.length,s=No(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Te(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||mf,s[o])}function fx(r){switch(r){case 5126:return Yg;case 35664:return jg;case 35665:return $g;case 35666:return Kg;case 35674:return Zg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ox;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}class dx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qg(e.type)}}class px{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fx(e.type)}}class mx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function ah(r,t){r.seq.push(t),r.map[t.id]=t}function gx(r,t,e){const n=r.name,i=n.length;for(pa.lastIndex=0;;){const s=pa.exec(n),o=pa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ah(e,c===void 0?new dx(a,r,t):new px(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new mx(a),ah(e,u)),e=u}}}class xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);gx(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function lh(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const xx=37297;let _x=0;function vx(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ch=new Vt;function yx(r){Yt._getMatrix(ch,Yt.workingColorSpace,r);const t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(r)){case Lo:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function hh(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+vx(r.getShaderSource(t),o)}else return i}function Mx(r,t){const e=yx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bx(r,t){let e;switch(t){case Fu:e="Linear";break;case Ou:e="Reinhard";break;case ku:e="Cineon";break;case zu:e="ACESFilmic";break;case Bu:e="AgX";break;case Hu:e="Neutral";break;case Rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new P;function Sx(){Yt.getLuminanceCoefficients(Wr);const r=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Tx(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ex(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function er(r){return r!==""}function uh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(r){return r.replace(Ax,Cx)}const Rx=new Map;function Cx(r,t){let e=Wt[t];if(e===void 0){const n=Rx.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sl(e)}const Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(r){return r.replace(Px,Lx)}function Lx(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ph(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Ix(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Uu?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Dx(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ms:case gs:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nx(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case gs:t="ENVMAP_MODE_REFRACTION";break}return t}function Ux(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ul:t="ENVMAP_BLENDING_MULTIPLY";break;case Ed:t="ENVMAP_BLENDING_MIX";break;case Ad:t="ENVMAP_BLENDING_ADD";break}return t}function Fx(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ox(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Ix(e),c=Dx(e),h=Nx(e),u=Ux(e),f=Fx(e),d=wx(e),m=Tx(s),x=i.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(er).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(er).join(`
`),p.length>0&&(p+=`
`)):(g=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==gi?bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Mx("linearToOutputTexel",e.outputColorSpace),Sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),o=Sl(o),o=uh(o,e),o=fh(o,e),a=Sl(a),a=uh(a,e),a=fh(a,e),o=dh(o),a=dh(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=b+g+o,_=b+p+a,L=lh(i,i.VERTEX_SHADER,S),T=lh(i,i.FRAGMENT_SHADER,_);i.attachShader(x,L),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function M(R){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(L).trim(),U=i.getShaderInfoLog(T).trim();let H=!0,z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,L,T);else{const X=hh(i,L,"vertex"),B=hh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+X+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||U==="")&&(z=!1);z&&(R.diagnostics={runnable:H,programLog:N,vertexShader:{log:D,prefix:g},fragmentShader:{log:U,prefix:p}})}i.deleteShader(L),i.deleteShader(T),A=new xo(i,x),v=Ex(i,x)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,xx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_x++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=T,this}let kx=0;class zx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Bx(t),e.set(t,n)),n}}class Bx{constructor(t){this.id=kx++,this.code=t,this.usedTimes=0}}function Hx(r,t,e,n,i,s,o){const a=new rf,l=new zx,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,y,R,N,D){const U=N.fog,H=D.geometry,z=v.isMeshStandardMaterial?N.environment:null,X=(v.isMeshStandardMaterial?e:t).get(v.envMap||z),B=X&&X.mapping===Po?X.image.height:null,Z=m[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=Q!==void 0?Q.length:0;let Ft=0;H.morphAttributes.position!==void 0&&(Ft=1),H.morphAttributes.normal!==void 0&&(Ft=2),H.morphAttributes.color!==void 0&&(Ft=3);let $t,$,rt,wt;if(Z){const ie=bn[Z];$t=ie.vertexShader,$=ie.fragmentShader}else $t=v.vertexShader,$=v.fragmentShader,l.update(v),rt=l.getVertexShaderID(v),wt=l.getFragmentShaderID(v);const ct=r.getRenderTarget(),Lt=r.state.buffers.depth.getReversed(),kt=D.isInstancedMesh===!0,Ut=D.isBatchedMesh===!0,Kt=!!v.map,tt=!!v.matcap,ot=!!X,I=!!v.aoMap,Ct=!!v.lightMap,it=!!v.bumpMap,yt=!!v.normalMap,ht=!!v.displacementMap,Dt=!!v.emissiveMap,_t=!!v.metalnessMap,C=!!v.roughnessMap,w=v.anisotropy>0,V=v.clearcoat>0,j=v.dispersion>0,et=v.iridescence>0,K=v.sheen>0,Tt=v.transmission>0,ft=w&&!!v.anisotropyMap,vt=V&&!!v.clearcoatMap,qt=V&&!!v.clearcoatNormalMap,st=V&&!!v.clearcoatRoughnessMap,Mt=et&&!!v.iridescenceMap,Nt=et&&!!v.iridescenceThicknessMap,Ot=K&&!!v.sheenColorMap,bt=K&&!!v.sheenRoughnessMap,jt=!!v.specularMap,Gt=!!v.specularColorMap,ce=!!v.specularIntensityMap,F=Tt&&!!v.transmissionMap,dt=Tt&&!!v.thicknessMap,Y=!!v.gradientMap,J=!!v.alphaMap,xt=v.alphaTest>0,mt=!!v.alphaHash,Bt=!!v.extensions;let xe=gi;v.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(xe=r.toneMapping);const Le={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:$t,fragmentShader:$,defines:v.defines,customVertexShaderID:rt,customFragmentShaderID:wt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&D._colorsTexture!==null,instancing:kt,instancingColor:kt&&D.instanceColor!==null,instancingMorph:kt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Be,alphaToCoverage:!!v.alphaToCoverage,map:Kt,matcap:tt,envMap:ot,envMapMode:ot&&X.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:Ct,bumpMap:it,normalMap:yt,displacementMap:f&&ht,emissiveMap:Dt,normalMapObjectSpace:yt&&v.normalMapType===Nd,normalMapTangentSpace:yt&&v.normalMapType===Gl,metalnessMap:_t,roughnessMap:C,anisotropy:w,anisotropyMap:ft,clearcoat:V,clearcoatMap:vt,clearcoatNormalMap:qt,clearcoatRoughnessMap:st,dispersion:j,iridescence:et,iridescenceMap:Mt,iridescenceThicknessMap:Nt,sheen:K,sheenColorMap:Ot,sheenRoughnessMap:bt,specularMap:jt,specularColorMap:Gt,specularIntensityMap:ce,transmission:Tt,transmissionMap:F,thicknessMap:dt,gradientMap:Y,opaque:v.transparent===!1&&v.blending===Ii&&v.alphaToCoverage===!1,alphaMap:J,alphaTest:xt,alphaHash:mt,combine:v.combine,mapUv:Kt&&x(v.map.channel),aoMapUv:I&&x(v.aoMap.channel),lightMapUv:Ct&&x(v.lightMap.channel),bumpMapUv:it&&x(v.bumpMap.channel),normalMapUv:yt&&x(v.normalMap.channel),displacementMapUv:ht&&x(v.displacementMap.channel),emissiveMapUv:Dt&&x(v.emissiveMap.channel),metalnessMapUv:_t&&x(v.metalnessMap.channel),roughnessMapUv:C&&x(v.roughnessMap.channel),anisotropyMapUv:ft&&x(v.anisotropyMap.channel),clearcoatMapUv:vt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(v.sheenRoughnessMap.channel),specularMapUv:jt&&x(v.specularMap.channel),specularColorMapUv:Gt&&x(v.specularColorMap.channel),specularIntensityMapUv:ce&&x(v.specularIntensityMap.channel),transmissionMapUv:F&&x(v.transmissionMap.channel),thicknessMapUv:dt&&x(v.thicknessMap.channel),alphaMapUv:J&&x(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(yt||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Kt||J),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:D.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:xe,decodeVideoTexture:Kt&&v.map.isVideoTexture===!0&&Yt.getTransfer(v.map.colorSpace)===se,decodeVideoTextureEmissive:Dt&&v.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(v.emissiveMap.colorSpace)===se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===sn,flipSided:v.side===ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Bt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&v.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function p(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)y.push(R),y.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(b(y,v),S(y,v),y.push(r.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function b(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function S(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){const y=m[v.type];let R;if(y){const N=bn[y];R=bs.clone(N.uniforms)}else R=v.uniforms;return R}function L(v,y){let R;for(let N=0,D=h.length;N<D;N++){const U=h[N];if(U.cacheKey===y){R=U,++R.usedTimes;break}}return R===void 0&&(R=new Ox(r,y,v,s),h.push(R)),R}function T(v){if(--v.usedTimes===0){const y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function M(v){l.remove(v)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:L,releaseProgram:T,releaseShaderCache:M,programs:h,dispose:A}}function Vx(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Gx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function mh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function gh(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Gx),n.length>1&&n.sort(f||mh),i.length>1&&i.sort(f||mh)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Wx(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new gh,r.set(n,[o])):i>=s.length?(o=new gh,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Xx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new lt};break;case"SpotLight":e={position:new P,direction:new P,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new P,halfWidth:new P,halfHeight:new P};break}return r[t.id]=e,e}}}function qx(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Yx=0;function jx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function $x(r){const t=new Xx,e=qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,s=new St,o=new St;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,S=0,_=0,L=0,T=0,M=0;c.sort(jx);for(let v=0,y=c.length;v<y;v++){const R=c[v],N=R.color,D=R.intensity,U=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*D,u+=N.g*D,f+=N.b*D;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],D);M++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=R.shadow.matrix,b++}n.directional[d]=z,d++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(N).multiplyScalar(D),z.distance=U,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[x]=z;const X=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,X.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=X.matrix,R.castShadow){const B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=H,_++}x++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(N).multiplyScalar(D),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=z,g++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const X=R.shadow,B=e.get(R);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=z,m++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(D),z.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=z,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==_||A.numSpotMaps!==L||A.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=M,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=_,A.numSpotMaps=L,A.numLightProbes=M,n.version=Yx++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const S=c[p];if(S.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(S.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(S.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function xh(r){const t=new $x(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Kx(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new xh(r),t.set(i,[a])):s>=o.length?(a=new xh(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Zx extends _n{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jx extends _n{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`;function e_(r,t,e){let n=new Xl;const i=new nt,s=new nt,o=new Jt,a=new Zx({depthPacking:Dd}),l=new Jx,c={},h=e.maxTextureSize,u={[$n]:ke,[ke]:$n,[sn]:sn},f=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Qx,fragmentShader:t_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new _e;m.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ee(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let p=this.type;this.render=function(T,M,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const v=r.getRenderTarget(),y=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),N=r.state;N.setBlending(qn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=p!==Hn&&this.type===Hn,U=p===Hn&&this.type!==Hn;for(let H=0,z=T.length;H<z;H++){const X=T[H],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const Z=B.getFrameExtents();if(i.multiply(Z),s.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,B.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,B.mapSize.y=s.y)),B.map===null||D===!0||U===!0){const pt=this.type!==Hn?{minFilter:ze,magFilter:ze}:{};B.map!==null&&B.map.dispose(),B.map=new ln(i.x,i.y,pt),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();const Q=B.getViewportCount();for(let pt=0;pt<Q;pt++){const Ft=B.getViewport(pt);o.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),N.viewport(o),B.updateMatrices(X,pt),n=B.getFrustum(),_(M,A,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Hn&&b(B,A),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(v,y,R)};function b(T,M){const A=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ln(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(M,null,A,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(M,null,A,d,x,null)}function S(T,M,A,v){let y=null;const R=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=A.isPointLight===!0?l:a,r.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const N=y.uuid,D=M.uuid;let U=c[N];U===void 0&&(U={},c[N]=U);let H=U[D];H===void 0&&(H=y.clone(),U[D]=H,M.addEventListener("dispose",L)),y=H}if(y.visible=M.visible,y.wireframe=M.wireframe,v===Hn?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:u[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=r.properties.get(y);N.light=A}return y}function _(T,M,A,v,y){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Hn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const D=t.update(T),U=T.material;if(Array.isArray(U)){const H=D.groups;for(let z=0,X=H.length;z<X;z++){const B=H[z],Z=U[B.materialIndex];if(Z&&Z.visible){const Q=S(T,Z,v,y);T.onBeforeShadow(r,T,M,A,D,Q,B),r.renderBufferDirect(A,null,D,Q,T,B),T.onAfterShadow(r,T,M,A,D,Q,B)}}}else if(U.visible){const H=S(T,U,v,y);T.onBeforeShadow(r,T,M,A,D,H,null),r.renderBufferDirect(A,null,D,H,T,null),T.onAfterShadow(r,T,M,A,D,H,null)}}const N=T.children;for(let D=0,U=N.length;D<U;D++)_(N[D],M,A,v,y)}function L(T){T.target.removeEventListener("dispose",L);for(const A in c){const v=c[A],y=T.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}const n_={[Ba]:Ha,[Va]:Xa,[Ga]:qa,[ps]:Wa,[Ha]:Ba,[Xa]:Va,[qa]:Ga,[Wa]:ps};function i_(r,t){function e(){let F=!1;const dt=new Jt;let Y=null;const J=new Jt(0,0,0,0);return{setMask:function(xt){Y!==xt&&!F&&(r.colorMask(xt,xt,xt,xt),Y=xt)},setLocked:function(xt){F=xt},setClear:function(xt,mt,Bt,xe,Le){Le===!0&&(xt*=xe,mt*=xe,Bt*=xe),dt.set(xt,mt,Bt,xe),J.equals(dt)===!1&&(r.clearColor(xt,mt,Bt,xe),J.copy(dt))},reset:function(){F=!1,Y=null,J.set(-1,0,0,0)}}}function n(){let F=!1,dt=!1,Y=null,J=null,xt=null;return{setReversed:function(mt){if(dt!==mt){const Bt=t.get("EXT_clip_control");dt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const xe=xt;xt=null,this.setClear(xe)}dt=mt},getReversed:function(){return dt},setTest:function(mt){mt?ct(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(mt){Y!==mt&&!F&&(r.depthMask(mt),Y=mt)},setFunc:function(mt){if(dt&&(mt=n_[mt]),J!==mt){switch(mt){case Ba:r.depthFunc(r.NEVER);break;case Ha:r.depthFunc(r.ALWAYS);break;case Va:r.depthFunc(r.LESS);break;case ps:r.depthFunc(r.LEQUAL);break;case Ga:r.depthFunc(r.EQUAL);break;case Wa:r.depthFunc(r.GEQUAL);break;case Xa:r.depthFunc(r.GREATER);break;case qa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}J=mt}},setLocked:function(mt){F=mt},setClear:function(mt){xt!==mt&&(dt&&(mt=1-mt),r.clearDepth(mt),xt=mt)},reset:function(){F=!1,Y=null,J=null,xt=null,dt=!1}}}function i(){let F=!1,dt=null,Y=null,J=null,xt=null,mt=null,Bt=null,xe=null,Le=null;return{setTest:function(ie){F||(ie?ct(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(ie){dt!==ie&&!F&&(r.stencilMask(ie),dt=ie)},setFunc:function(ie,cn,Pn){(Y!==ie||J!==cn||xt!==Pn)&&(r.stencilFunc(ie,cn,Pn),Y=ie,J=cn,xt=Pn)},setOp:function(ie,cn,Pn){(mt!==ie||Bt!==cn||xe!==Pn)&&(r.stencilOp(ie,cn,Pn),mt=ie,Bt=cn,xe=Pn)},setLocked:function(ie){F=ie},setClear:function(ie){Le!==ie&&(r.clearStencil(ie),Le=ie)},reset:function(){F=!1,dt=null,Y=null,J=null,xt=null,mt=null,Bt=null,xe=null,Le=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,S=null,_=null,L=null,T=null,M=new lt(0,0,0),A=0,v=!1,y=null,R=null,N=null,D=null,U=null;const H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=X>=2);let Z=null,Q={};const pt=r.getParameter(r.SCISSOR_BOX),Ft=r.getParameter(r.VIEWPORT),$t=new Jt().fromArray(pt),$=new Jt().fromArray(Ft);function rt(F,dt,Y,J){const xt=new Uint8Array(4),mt=r.createTexture();r.bindTexture(F,mt),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Bt=0;Bt<Y;Bt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(dt,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(dt+Bt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return mt}const wt={};wt[r.TEXTURE_2D]=rt(r.TEXTURE_2D,r.TEXTURE_2D,1),wt[r.TEXTURE_CUBE_MAP]=rt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[r.TEXTURE_2D_ARRAY]=rt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),wt[r.TEXTURE_3D]=rt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(ps),it(!1),yt(_c),ct(r.CULL_FACE),I(qn);function ct(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Lt(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function kt(F,dt){return u[F]!==dt?(r.bindFramebuffer(F,dt),u[F]=dt,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=dt),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=dt),!0):!1}function Ut(F,dt){let Y=d,J=!1;if(F){Y=f.get(dt),Y===void 0&&(Y=[],f.set(dt,Y));const xt=F.textures;if(Y.length!==xt.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,Bt=xt.length;mt<Bt;mt++)Y[mt]=r.COLOR_ATTACHMENT0+mt;Y.length=xt.length,J=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,J=!0);J&&r.drawBuffers(Y)}function Kt(F){return m!==F?(r.useProgram(F),m=F,!0):!1}const tt={[Ci]:r.FUNC_ADD,[cd]:r.FUNC_SUBTRACT,[hd]:r.FUNC_REVERSE_SUBTRACT};tt[ud]=r.MIN,tt[fd]=r.MAX;const ot={[dd]:r.ZERO,[pd]:r.ONE,[md]:r.SRC_COLOR,[ka]:r.SRC_ALPHA,[Md]:r.SRC_ALPHA_SATURATE,[vd]:r.DST_COLOR,[xd]:r.DST_ALPHA,[gd]:r.ONE_MINUS_SRC_COLOR,[za]:r.ONE_MINUS_SRC_ALPHA,[yd]:r.ONE_MINUS_DST_COLOR,[_d]:r.ONE_MINUS_DST_ALPHA,[bd]:r.CONSTANT_COLOR,[Sd]:r.ONE_MINUS_CONSTANT_COLOR,[wd]:r.CONSTANT_ALPHA,[Td]:r.ONE_MINUS_CONSTANT_ALPHA};function I(F,dt,Y,J,xt,mt,Bt,xe,Le,ie){if(F===qn){x===!0&&(Lt(r.BLEND),x=!1);return}if(x===!1&&(ct(r.BLEND),x=!0),F!==ld){if(F!==g||ie!==v){if((p!==Ci||_!==Ci)&&(r.blendEquation(r.FUNC_ADD),p=Ci,_=Ci),ie)switch(F){case Ii:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kn:r.blendFunc(r.ONE,r.ONE);break;case vc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ii:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Kn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case vc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,S=null,L=null,T=null,M.set(0,0,0),A=0,g=F,v=ie}return}xt=xt||dt,mt=mt||Y,Bt=Bt||J,(dt!==p||xt!==_)&&(r.blendEquationSeparate(tt[dt],tt[xt]),p=dt,_=xt),(Y!==b||J!==S||mt!==L||Bt!==T)&&(r.blendFuncSeparate(ot[Y],ot[J],ot[mt],ot[Bt]),b=Y,S=J,L=mt,T=Bt),(xe.equals(M)===!1||Le!==A)&&(r.blendColor(xe.r,xe.g,xe.b,Le),M.copy(xe),A=Le),g=F,v=!1}function Ct(F,dt){F.side===sn?Lt(r.CULL_FACE):ct(r.CULL_FACE);let Y=F.side===ke;dt&&(Y=!Y),it(Y),F.blending===Ii&&F.transparent===!1?I(qn):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const J=F.stencilWrite;a.setTest(J),J&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Dt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function it(F){y!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),y=F)}function yt(F){F!==od?(ct(r.CULL_FACE),F!==R&&(F===_c?r.cullFace(r.BACK):F===ad?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),R=F}function ht(F){F!==N&&(z&&r.lineWidth(F),N=F)}function Dt(F,dt,Y){F?(ct(r.POLYGON_OFFSET_FILL),(D!==dt||U!==Y)&&(r.polygonOffset(dt,Y),D=dt,U=Y)):Lt(r.POLYGON_OFFSET_FILL)}function _t(F){F?ct(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function C(F){F===void 0&&(F=r.TEXTURE0+H-1),Z!==F&&(r.activeTexture(F),Z=F)}function w(F,dt,Y){Y===void 0&&(Z===null?Y=r.TEXTURE0+H-1:Y=Z);let J=Q[Y];J===void 0&&(J={type:void 0,texture:void 0},Q[Y]=J),(J.type!==F||J.texture!==dt)&&(Z!==Y&&(r.activeTexture(Y),Z=Y),r.bindTexture(F,dt||wt[F]),J.type=F,J.texture=dt)}function V(){const F=Q[Z];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(F){$t.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),$t.copy(F))}function bt(F){$.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function jt(F,dt){let Y=c.get(dt);Y===void 0&&(Y=new WeakMap,c.set(dt,Y));let J=Y.get(F);J===void 0&&(J=r.getUniformBlockIndex(dt,F.name),Y.set(F,J))}function Gt(F,dt){const J=c.get(dt).get(F);l.get(dt)!==J&&(r.uniformBlockBinding(dt,J,F.__bindingPointIndex),l.set(dt,J))}function ce(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,Q={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,S=null,_=null,L=null,T=null,M=new lt(0,0,0),A=0,v=!1,y=null,R=null,N=null,D=null,U=null,$t.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:Lt,bindFramebuffer:kt,drawBuffers:Ut,useProgram:Kt,setBlending:I,setMaterial:Ct,setFlipSided:it,setCullFace:yt,setLineWidth:ht,setPolygonOffset:Dt,setScissorTest:_t,activeTexture:C,bindTexture:w,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:et,texImage2D:Mt,texImage3D:Nt,updateUBOMapping:jt,uniformBlockBinding:Gt,texStorage2D:qt,texStorage3D:st,texSubImage2D:K,texSubImage3D:Tt,compressedTexSubImage2D:ft,compressedTexSubImage3D:vt,scissor:Ot,viewport:bt,reset:ce}}function _h(r,t,e,n){const i=s_(n);switch(e){case Yu:return r*t;case $u:return r*t;case Ku:return r*t*2;case zl:return r*t/i.components*i.byteLength;case Bl:return r*t/i.components*i.byteLength;case Zu:return r*t*2/i.components*i.byteLength;case Hl:return r*t*2/i.components*i.byteLength;case ju:return r*t*3/i.components*i.byteLength;case rn:return r*t*4/i.components*i.byteLength;case Vl:return r*t*4/i.components*i.byteLength;case uo:case fo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ka:case Ja:return Math.max(r,16)*Math.max(t,8)/4;case $a:case Za:return Math.max(r,8)*Math.max(t,8)/2;case Qa:case tl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case el:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case go:case gl:case xl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ju:case _l:return Math.ceil(r/4)*Math.ceil(t/4)*8;case vl:case yl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s_(r){switch(r){case Zn:case Wu:return{byteLength:1,components:1};case hr:case Xu:case wn:return{byteLength:2,components:1};case Ol:case kl:return{byteLength:2,components:4};case Ui:case Fl:case xn:return{byteLength:4,components:1};case qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function r_(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return d?new OffscreenCanvas(C,w):dr("canvas")}function x(C,w,V){let j=1;const et=_t(C);if((et.width>V||et.height>V)&&(j=V/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(j*et.width),Tt=Math.floor(j*et.height);u===void 0&&(u=m(K,Tt));const ft=w?m(K,Tt):u;return ft.width=K,ft.height=Tt,ft.getContext("2d").drawImage(C,0,0,K,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+Tt+")."),ft}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(C,w,V,j,et=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=w;if(w===r.RED&&(V===r.FLOAT&&(K=r.R32F),V===r.HALF_FLOAT&&(K=r.R16F),V===r.UNSIGNED_BYTE&&(K=r.R8)),w===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.R8UI),V===r.UNSIGNED_SHORT&&(K=r.R16UI),V===r.UNSIGNED_INT&&(K=r.R32UI),V===r.BYTE&&(K=r.R8I),V===r.SHORT&&(K=r.R16I),V===r.INT&&(K=r.R32I)),w===r.RG&&(V===r.FLOAT&&(K=r.RG32F),V===r.HALF_FLOAT&&(K=r.RG16F),V===r.UNSIGNED_BYTE&&(K=r.RG8)),w===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RG8UI),V===r.UNSIGNED_SHORT&&(K=r.RG16UI),V===r.UNSIGNED_INT&&(K=r.RG32UI),V===r.BYTE&&(K=r.RG8I),V===r.SHORT&&(K=r.RG16I),V===r.INT&&(K=r.RG32I)),w===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGB8UI),V===r.UNSIGNED_SHORT&&(K=r.RGB16UI),V===r.UNSIGNED_INT&&(K=r.RGB32UI),V===r.BYTE&&(K=r.RGB8I),V===r.SHORT&&(K=r.RGB16I),V===r.INT&&(K=r.RGB32I)),w===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),V===r.UNSIGNED_INT&&(K=r.RGBA32UI),V===r.BYTE&&(K=r.RGBA8I),V===r.SHORT&&(K=r.RGBA16I),V===r.INT&&(K=r.RGBA32I)),w===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),w===r.RGBA){const Tt=et?Lo:Yt.getTransfer(j);V===r.FLOAT&&(K=r.RGBA32F),V===r.HALF_FLOAT&&(K=r.RGBA16F),V===r.UNSIGNED_BYTE&&(K=Tt===se?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(C,w){let V;return C?w===null||w===Ui||w===_s?V=r.DEPTH24_STENCIL8:w===xn?V=r.DEPTH32F_STENCIL8:w===hr&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===_s?V=r.DEPTH_COMPONENT24:w===xn?V=r.DEPTH_COMPONENT32F:w===hr&&(V=r.DEPTH_COMPONENT16),V}function L(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==ze&&C.minFilter!==Ze?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){const w=C.target;w.removeEventListener("dispose",T),A(w),w.isVideoTexture&&h.delete(w)}function M(C){const w=C.target;w.removeEventListener("dispose",M),y(w)}function A(C){const w=n.get(C);if(w.__webglInit===void 0)return;const V=C.source,j=f.get(V);if(j){const et=j[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&v(C),Object.keys(j).length===0&&f.delete(V)}n.remove(C)}function v(C){const w=n.get(C);r.deleteTexture(w.__webglTexture);const V=C.source,j=f.get(V);delete j[w.__cacheKey],o.memory.textures--}function y(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let et=0;et<w.__webglFramebuffer[j].length;et++)r.deleteFramebuffer(w.__webglFramebuffer[j][et]);else r.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)r.deleteFramebuffer(w.__webglFramebuffer[j]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=C.textures;for(let j=0,et=V.length;j<et;j++){const K=n.get(V[j]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(V[j])}n.remove(C)}let R=0;function N(){R=0}function D(){const C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function U(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function H(C,w){const V=n.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,C,w);return}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+w)}function z(C,w){const V=n.get(C);if(C.version>0&&V.__version!==C.version){$(V,C,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+w)}function X(C,w){const V=n.get(C);if(C.version>0&&V.__version!==C.version){$(V,C,w);return}e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+w)}function B(C,w){const V=n.get(C);if(C.version>0&&V.__version!==C.version){rt(V,C,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+w)}const Z={[xs]:r.REPEAT,[di]:r.CLAMP_TO_EDGE,[yo]:r.MIRRORED_REPEAT},Q={[ze]:r.NEAREST,[Gu]:r.NEAREST_MIPMAP_NEAREST,[Qs]:r.NEAREST_MIPMAP_LINEAR,[Ze]:r.LINEAR,[ho]:r.LINEAR_MIPMAP_NEAREST,[Wn]:r.LINEAR_MIPMAP_LINEAR},pt={[Ud]:r.NEVER,[Hd]:r.ALWAYS,[Fd]:r.LESS,[tf]:r.LEQUAL,[Od]:r.EQUAL,[Bd]:r.GEQUAL,[kd]:r.GREATER,[zd]:r.NOTEQUAL};function Ft(C,w){if(w.type===xn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ze||w.magFilter===ho||w.magFilter===Qs||w.magFilter===Wn||w.minFilter===Ze||w.minFilter===ho||w.minFilter===Qs||w.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Z[w.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Z[w.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Z[w.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,Q[w.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,Q[w.minFilter]),w.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ze||w.minFilter!==Qs&&w.minFilter!==Wn||w.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $t(C,w){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));const j=w.source;let et=f.get(j);et===void 0&&(et={},f.set(j,et));const K=U(w);if(K!==C.__cacheKey){et[K]===void 0&&(et[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[K].usedTimes++;const Tt=et[C.__cacheKey];Tt!==void 0&&(et[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&v(w)),C.__cacheKey=K,C.__webglTexture=et[K].texture}return V}function $(C,w,V){let j=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=r.TEXTURE_3D);const et=$t(C,w),K=w.source;e.bindTexture(j,C.__webglTexture,r.TEXTURE0+V);const Tt=n.get(K);if(K.version!==Tt.__version||et===!0){e.activeTexture(r.TEXTURE0+V);const ft=Yt.getPrimaries(Yt.workingColorSpace),vt=w.colorSpace===fi?null:Yt.getPrimaries(w.colorSpace),qt=w.colorSpace===fi||ft===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let st=x(w.image,!1,i.maxTextureSize);st=Dt(w,st);const Mt=s.convert(w.format,w.colorSpace),Nt=s.convert(w.type);let Ot=S(w.internalFormat,Mt,Nt,w.colorSpace,w.isVideoTexture);Ft(j,w);let bt;const jt=w.mipmaps,Gt=w.isVideoTexture!==!0,ce=Tt.__version===void 0||et===!0,F=K.dataReady,dt=L(w,st);if(w.isDepthTexture)Ot=_(w.format===vs,w.type),ce&&(Gt?e.texStorage2D(r.TEXTURE_2D,1,Ot,st.width,st.height):e.texImage2D(r.TEXTURE_2D,0,Ot,st.width,st.height,0,Mt,Nt,null));else if(w.isDataTexture)if(jt.length>0){Gt&&ce&&e.texStorage2D(r.TEXTURE_2D,dt,Ot,jt[0].width,jt[0].height);for(let Y=0,J=jt.length;Y<J;Y++)bt=jt[Y],Gt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,bt.width,bt.height,Mt,Nt,bt.data):e.texImage2D(r.TEXTURE_2D,Y,Ot,bt.width,bt.height,0,Mt,Nt,bt.data);w.generateMipmaps=!1}else Gt?(ce&&e.texStorage2D(r.TEXTURE_2D,dt,Ot,st.width,st.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st.width,st.height,Mt,Nt,st.data)):e.texImage2D(r.TEXTURE_2D,0,Ot,st.width,st.height,0,Mt,Nt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Gt&&ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,Ot,jt[0].width,jt[0].height,st.depth);for(let Y=0,J=jt.length;Y<J;Y++)if(bt=jt[Y],w.format!==rn)if(Mt!==null)if(Gt){if(F)if(w.layerUpdates.size>0){const xt=_h(bt.width,bt.height,w.format,w.type);for(const mt of w.layerUpdates){const Bt=bt.data.subarray(mt*xt/bt.data.BYTES_PER_ELEMENT,(mt+1)*xt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,mt,bt.width,bt.height,1,Mt,Bt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,bt.width,bt.height,st.depth,Mt,bt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Ot,bt.width,bt.height,st.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,bt.width,bt.height,st.depth,Mt,Nt,bt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Ot,bt.width,bt.height,st.depth,0,Mt,Nt,bt.data)}else{Gt&&ce&&e.texStorage2D(r.TEXTURE_2D,dt,Ot,jt[0].width,jt[0].height);for(let Y=0,J=jt.length;Y<J;Y++)bt=jt[Y],w.format!==rn?Mt!==null?Gt?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Ot,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,bt.width,bt.height,Mt,Nt,bt.data):e.texImage2D(r.TEXTURE_2D,Y,Ot,bt.width,bt.height,0,Mt,Nt,bt.data)}else if(w.isDataArrayTexture)if(Gt){if(ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,Ot,st.width,st.height,st.depth),F)if(w.layerUpdates.size>0){const Y=_h(st.width,st.height,w.format,w.type);for(const J of w.layerUpdates){const xt=st.data.subarray(J*Y/st.data.BYTES_PER_ELEMENT,(J+1)*Y/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,Mt,Nt,xt)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,Nt,st.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ot,st.width,st.height,st.depth,0,Mt,Nt,st.data);else if(w.isData3DTexture)Gt?(ce&&e.texStorage3D(r.TEXTURE_3D,dt,Ot,st.width,st.height,st.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,Nt,st.data)):e.texImage3D(r.TEXTURE_3D,0,Ot,st.width,st.height,st.depth,0,Mt,Nt,st.data);else if(w.isFramebufferTexture){if(ce)if(Gt)e.texStorage2D(r.TEXTURE_2D,dt,Ot,st.width,st.height);else{let Y=st.width,J=st.height;for(let xt=0;xt<dt;xt++)e.texImage2D(r.TEXTURE_2D,xt,Ot,Y,J,0,Mt,Nt,null),Y>>=1,J>>=1}}else if(jt.length>0){if(Gt&&ce){const Y=_t(jt[0]);e.texStorage2D(r.TEXTURE_2D,dt,Ot,Y.width,Y.height)}for(let Y=0,J=jt.length;Y<J;Y++)bt=jt[Y],Gt?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,Mt,Nt,bt):e.texImage2D(r.TEXTURE_2D,Y,Ot,Mt,Nt,bt);w.generateMipmaps=!1}else if(Gt){if(ce){const Y=_t(st);e.texStorage2D(r.TEXTURE_2D,dt,Ot,Y.width,Y.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Nt,st)}else e.texImage2D(r.TEXTURE_2D,0,Ot,Mt,Nt,st);g(w)&&p(j),Tt.__version=K.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function rt(C,w,V){if(w.image.length!==6)return;const j=$t(C,w),et=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+V);const K=n.get(et);if(et.version!==K.__version||j===!0){e.activeTexture(r.TEXTURE0+V);const Tt=Yt.getPrimaries(Yt.workingColorSpace),ft=w.colorSpace===fi?null:Yt.getPrimaries(w.colorSpace),vt=w.colorSpace===fi||Tt===ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const qt=w.isCompressedTexture||w.image[0].isCompressedTexture,st=w.image[0]&&w.image[0].isDataTexture,Mt=[];for(let J=0;J<6;J++)!qt&&!st?Mt[J]=x(w.image[J],!0,i.maxCubemapSize):Mt[J]=st?w.image[J].image:w.image[J],Mt[J]=Dt(w,Mt[J]);const Nt=Mt[0],Ot=s.convert(w.format,w.colorSpace),bt=s.convert(w.type),jt=S(w.internalFormat,Ot,bt,w.colorSpace),Gt=w.isVideoTexture!==!0,ce=K.__version===void 0||j===!0,F=et.dataReady;let dt=L(w,Nt);Ft(r.TEXTURE_CUBE_MAP,w);let Y;if(qt){Gt&&ce&&e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,jt,Nt.width,Nt.height);for(let J=0;J<6;J++){Y=Mt[J].mipmaps;for(let xt=0;xt<Y.length;xt++){const mt=Y[xt];w.format!==rn?Ot!==null?Gt?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,mt.width,mt.height,Ot,mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,jt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,0,0,mt.width,mt.height,Ot,bt,mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt,jt,mt.width,mt.height,0,Ot,bt,mt.data)}}}else{if(Y=w.mipmaps,Gt&&ce){Y.length>0&&dt++;const J=_t(Mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,jt,J.width,J.height)}for(let J=0;J<6;J++)if(st){Gt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Mt[J].width,Mt[J].height,Ot,bt,Mt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,Mt[J].width,Mt[J].height,0,Ot,bt,Mt[J].data);for(let xt=0;xt<Y.length;xt++){const Bt=Y[xt].image[J].image;Gt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,Bt.width,Bt.height,Ot,bt,Bt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,jt,Bt.width,Bt.height,0,Ot,bt,Bt.data)}}else{Gt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ot,bt,Mt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,Ot,bt,Mt[J]);for(let xt=0;xt<Y.length;xt++){const mt=Y[xt];Gt?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,0,0,Ot,bt,mt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,xt+1,jt,Ot,bt,mt.image[J])}}}g(w)&&p(r.TEXTURE_CUBE_MAP),K.__version=et.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function wt(C,w,V,j,et,K){const Tt=s.convert(V.format,V.colorSpace),ft=s.convert(V.type),vt=S(V.internalFormat,Tt,ft,V.colorSpace),qt=n.get(w),st=n.get(V);if(st.__renderTarget=w,!qt.__hasExternalTextures){const Mt=Math.max(1,w.width>>K),Nt=Math.max(1,w.height>>K);et===r.TEXTURE_3D||et===r.TEXTURE_2D_ARRAY?e.texImage3D(et,K,vt,Mt,Nt,w.depth,0,Tt,ft,null):e.texImage2D(et,K,vt,Mt,Nt,0,Tt,ft,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),yt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,et,st.__webglTexture,0,it(w)):(et===r.TEXTURE_2D||et>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,et,st.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(C,w,V){if(r.bindRenderbuffer(r.RENDERBUFFER,C),w.depthBuffer){const j=w.depthTexture,et=j&&j.isDepthTexture?j.type:null,K=_(w.stencilBuffer,et),Tt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=it(w);yt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ft,K,w.width,w.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,ft,K,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,K,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,C)}else{const j=w.textures;for(let et=0;et<j.length;et++){const K=j[et],Tt=s.convert(K.format,K.colorSpace),ft=s.convert(K.type),vt=S(K.internalFormat,Tt,ft,K.colorSpace),qt=it(w);V&&yt(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,vt,w.width,w.height):yt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qt,vt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,vt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Lt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);const et=j.__webglTexture,K=it(w);if(w.depthTexture.format===ls)yt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,et,0);else if(w.depthTexture.format===vs)yt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function kt(C){const w=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=j}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Lt(w.__webglFramebuffer,C)}else if(V){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=r.createRenderbuffer(),ct(w.__webglDepthbuffer[j],C,!1);else{const et=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,et,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ct(w.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,et)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ut(C,w,V){const j=n.get(C);w!==void 0&&wt(j.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&kt(C)}function Kt(C){const w=C.texture,V=n.get(C),j=n.get(w);C.addEventListener("dispose",M);const et=C.textures,K=C.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=w.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let vt=0;vt<w.mipmaps.length;vt++)V.__webglFramebuffer[ft][vt]=r.createFramebuffer()}else V.__webglFramebuffer[ft]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)V.__webglFramebuffer[ft]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let ft=0,vt=et.length;ft<vt;ft++){const qt=n.get(et[ft]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&yt(C)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){const vt=et[ft];V.__webglColorRenderbuffer[ft]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);const qt=s.convert(vt.format,vt.colorSpace),st=s.convert(vt.type),Mt=S(vt.internalFormat,qt,st,vt.colorSpace,C.isXRRenderTarget===!0),Nt=it(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt,Mt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),Ft(r.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)wt(V.__webglFramebuffer[ft][vt],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt);else wt(V.__webglFramebuffer[ft],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(w)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ft=0,vt=et.length;ft<vt;ft++){const qt=et[ft],st=n.get(qt);e.bindTexture(r.TEXTURE_2D,st.__webglTexture),Ft(r.TEXTURE_2D,qt),wt(V.__webglFramebuffer,C,qt,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,0),g(qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ft=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,j.__webglTexture),Ft(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)wt(V.__webglFramebuffer[vt],C,w,r.COLOR_ATTACHMENT0,ft,vt);else wt(V.__webglFramebuffer,C,w,r.COLOR_ATTACHMENT0,ft,0);g(w)&&p(ft),e.unbindTexture()}C.depthBuffer&&kt(C)}function tt(C){const w=C.textures;for(let V=0,j=w.length;V<j;V++){const et=w[V];if(g(et)){const K=b(C),Tt=n.get(et).__webglTexture;e.bindTexture(K,Tt),p(K),e.unbindTexture()}}}const ot=[],I=[];function Ct(C){if(C.samples>0){if(yt(C)===!1){const w=C.textures,V=C.width,j=C.height;let et=r.COLOR_BUFFER_BIT;const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(C),ft=w.length>1;if(ft)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=r.STENCIL_BUFFER_BIT)),ft){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);const qt=n.get(w[vt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qt,0)}r.blitFramebuffer(0,0,V,j,0,0,V,j,et,r.NEAREST),l===!0&&(ot.length=0,I.length=0,ot.push(r.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ot.push(K),I.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ft)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);const qt=n.get(w[vt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function it(C){return Math.min(i.maxSamples,C.samples)}function yt(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(C){const w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Dt(C,w){const V=C.colorSpace,j=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Be&&V!==fi&&(Yt.getTransfer(V)===se?(j!==rn||et!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function _t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Ut,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=yt}function o_(r,t){function e(n,i=fi){let s;const o=Yt.getTransfer(i);if(n===Zn)return r.UNSIGNED_BYTE;if(n===Ol)return r.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===qu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return r.BYTE;if(n===Xu)return r.SHORT;if(n===hr)return r.UNSIGNED_SHORT;if(n===Fl)return r.INT;if(n===Ui)return r.UNSIGNED_INT;if(n===xn)return r.FLOAT;if(n===wn)return r.HALF_FLOAT;if(n===Yu)return r.ALPHA;if(n===ju)return r.RGB;if(n===rn)return r.RGBA;if(n===$u)return r.LUMINANCE;if(n===Ku)return r.LUMINANCE_ALPHA;if(n===ls)return r.DEPTH_COMPONENT;if(n===vs)return r.DEPTH_STENCIL;if(n===zl)return r.RED;if(n===Bl)return r.RED_INTEGER;if(n===Zu)return r.RG;if(n===Hl)return r.RG_INTEGER;if(n===Vl)return r.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===Za||n===Ja)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===tl||n===el)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qa||n===tl)return o===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===el)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===nl)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pl)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ml)return o===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===gl||n===xl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===go)return o===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===_l||n===vl||n===yl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===go)return s.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class a_ extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ne extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const l_={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`;class u_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Se,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Re({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f_ extends Cs{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const x=new u_,g=e.getContextAttributes();let p=null,b=null;const S=[],_=[],L=new nt;let T=null;const M=new Oe;M.viewport=new Jt;const A=new Oe;A.viewport=new Jt;const v=[M,A],y=new a_;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=S[$];return rt===void 0&&(rt=new ma,S[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=S[$];return rt===void 0&&(rt=new ma,S[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=S[$];return rt===void 0&&(rt=new ma,S[$]=rt),rt.getHandSpace()};function D($){const rt=_.indexOf($.inputSource);if(rt===-1)return;const wt=S[rt];wt!==void 0&&(wt.update($.inputSource,$.frame,c||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let $=0;$<S.length;$++){const rt=_[$];rt!==null&&(_[$]=null,S[$].disconnect(rt))}R=null,N=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,b=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ln(d.framebufferWidth,d.framebufferHeight,{format:rn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,wt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?vs:ls,wt=g.stencil?_s:Ui);const Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Lt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new ln(f.textureWidth,f.textureHeight,{format:rn,type:Zn,depthTexture:new df(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H($){for(let rt=0;rt<$.removed.length;rt++){const wt=$.removed[rt],ct=_.indexOf(wt);ct>=0&&(_[ct]=null,S[ct].disconnect(wt))}for(let rt=0;rt<$.added.length;rt++){const wt=$.added[rt];let ct=_.indexOf(wt);if(ct===-1){for(let kt=0;kt<S.length;kt++)if(kt>=_.length){_.push(wt),ct=kt;break}else if(_[kt]===null){_[kt]=wt,ct=kt;break}if(ct===-1)break}const Lt=S[ct];Lt&&Lt.connect(wt)}}const z=new P,X=new P;function B($,rt,wt){z.setFromMatrixPosition(rt.matrixWorld),X.setFromMatrixPosition(wt.matrixWorld);const ct=z.distanceTo(X),Lt=rt.projectionMatrix.elements,kt=wt.projectionMatrix.elements,Ut=Lt[14]/(Lt[10]-1),Kt=Lt[14]/(Lt[10]+1),tt=(Lt[9]+1)/Lt[5],ot=(Lt[9]-1)/Lt[5],I=(Lt[8]-1)/Lt[0],Ct=(kt[8]+1)/kt[0],it=Ut*I,yt=Ut*Ct,ht=ct/(-I+Ct),Dt=ht*-I;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Dt),$.translateZ(ht),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Lt[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const _t=Ut+ht,C=Kt+ht,w=it-Dt,V=yt+(ct-Dt),j=tt*Kt/C*_t,et=ot*Kt/C*_t;$.projectionMatrix.makePerspective(w,V,j,et,_t,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Z($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let rt=$.near,wt=$.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),y.near=A.near=M.near=rt,y.far=A.far=M.far=wt,(R!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,N=y.far),M.layers.mask=$.layers.mask|2,A.layers.mask=$.layers.mask|4,y.layers.mask=M.layers.mask|A.layers.mask;const ct=$.parent,Lt=y.cameras;Z(y,ct);for(let kt=0;kt<Lt.length;kt++)Z(Lt[kt],ct);Lt.length===2?B(y,M,A):y.projectionMatrix.copy(M.projectionMatrix),Q($,y,ct)};function Q($,rt,wt){wt===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ys*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let pt=null;function Ft($,rt){if(h=rt.getViewerPose(c||o),m=rt,h!==null){const wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let ct=!1;wt.length!==y.cameras.length&&(y.cameras.length=0,ct=!0);for(let kt=0;kt<wt.length;kt++){const Ut=wt[kt];let Kt=null;if(d!==null)Kt=d.getViewport(Ut);else{const ot=u.getViewSubImage(f,Ut);Kt=ot.viewport,kt===0&&(t.setRenderTargetTextures(b,ot.colorTexture,f.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(b))}let tt=v[kt];tt===void 0&&(tt=new Oe,tt.layers.enable(kt),tt.viewport=new Jt,v[kt]=tt),tt.matrix.fromArray(Ut.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ut.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),kt===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ct===!0&&y.cameras.push(tt)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const kt=u.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,i.renderState)}}for(let wt=0;wt<S.length;wt++){const ct=_[wt],Lt=S[wt];ct!==null&&Lt!==void 0&&Lt.update(ct,rt,c||o)}pt&&pt($,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}const $t=new ff;$t.setAnimationLoop(Ft),this.setAnimationLoop=function($){pt=$},this.dispose=function(){}}}const Si=new Ye,d_=new St;function p_(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,cf(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,b,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),S=b.envMap,_=b.envMapRotation;S&&(g.envMap.value=S,Si.copy(_),Si.x*=-1,Si.y*=-1,Si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),g.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(Si)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m_(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){const _=S.program;n.uniformBlockBinding(b,_)}function c(b,S){let _=i[b.id];_===void 0&&(m(b),_=h(b),i[b.id]=_,b.addEventListener("dispose",g));const L=S.program;n.updateUBOMapping(b,L);const T=t.render.frame;s[b.id]!==T&&(f(b),s[b.id]=T)}function h(b){const S=u();b.__bindingPointIndex=S;const _=r.createBuffer(),L=b.__size,T=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,L,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const S=i[b.id],_=b.uniforms,L=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let T=0,M=_.length;T<M;T++){const A=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,y=A.length;v<y;v++){const R=A[v];if(d(R,T,v,L)===!0){const N=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let H=0;H<D.length;H++){const z=D[H],X=x(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,N+U,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(b,S,_,L){const T=b.value,M=S+"_"+_;if(L[M]===void 0)return typeof T=="number"||typeof T=="boolean"?L[M]=T:L[M]=T.clone(),!0;{const A=L[M];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return L[M]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(b){const S=b.uniforms;let _=0;const L=16;for(let M=0,A=S.length;M<A;M++){const v=Array.isArray(S[M])?S[M]:[S[M]];for(let y=0,R=v.length;y<R;y++){const N=v[y],D=Array.isArray(N.value)?N.value:[N.value];for(let U=0,H=D.length;U<H;U++){const z=D[U],X=x(z),B=_%L,Z=B%X.boundary,Q=B+Z;_+=Z,Q!==0&&L-Q<X.storage&&(_+=L-Q),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=X.storage}}}const T=_%L;return T>0&&(_+=L-T),b.__size=_,b.__cache={},this}function x(b){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){const S=b.target;S.removeEventListener("dispose",g);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(const b in i)r.deleteBuffer(i[b]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class g_{constructor(t={}){const{canvas:e=rp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=gi,this.toneMappingExposure=1;const _=this;let L=!1,T=0,M=0,A=null,v=-1,y=null;const R=new Jt,N=new Jt;let D=null;const U=new lt(0);let H=0,z=e.width,X=e.height,B=1,Z=null,Q=null;const pt=new Jt(0,0,z,X),Ft=new Jt(0,0,z,X);let $t=!1;const $=new Xl;let rt=!1,wt=!1;const ct=new St,Lt=new St,kt=new P,Ut=new Jt,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function ot(){return A===null?B:1}let I=n;function Ct(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dl}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),I===null){const O="webgl2";if(I=Ct(O,E),I===null)throw Ct(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,yt,ht,Dt,_t,C,w,V,j,et,K,Tt,ft,vt,qt,st,Mt,Nt,Ot,bt,jt,Gt,ce,F;function dt(){it=new Mg(I),it.init(),Gt=new o_(I,it),yt=new mg(I,it,t,Gt),ht=new i_(I,it),yt.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),Dt=new wg(I),_t=new Vx,C=new r_(I,it,ht,_t,yt,Gt,Dt),w=new xg(_),V=new yg(_),j=new Lp(I),ce=new dg(I,j),et=new bg(I,j,Dt,ce),K=new Eg(I,et,j,Dt),Ot=new Tg(I,yt,C),st=new gg(_t),Tt=new Hx(_,w,V,it,yt,ce,st),ft=new p_(_,_t),vt=new Wx,qt=new Kx(it),Nt=new fg(_,w,V,ht,K,d,l),Mt=new e_(_,K,yt),F=new m_(I,Dt,yt,ht),bt=new pg(I,it,Dt),jt=new Sg(I,it,Dt),Dt.programs=Tt.programs,_.capabilities=yt,_.extensions=it,_.properties=_t,_.renderLists=vt,_.shadowMap=Mt,_.state=ht,_.info=Dt}dt();const Y=new f_(_,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(z,X,!1))},this.getSize=function(E){return E.set(z,X)},this.setSize=function(E,O,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,X=O,e.width=Math.floor(E*B),e.height=Math.floor(O*B),G===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(z*B,X*B).floor()},this.setDrawingBufferSize=function(E,O,G){z=E,X=O,B=G,e.width=Math.floor(E*G),e.height=Math.floor(O*G),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,O,G,W){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,O,G,W),ht.viewport(R.copy(pt).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(Ft)},this.setScissor=function(E,O,G,W){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,O,G,W),ht.scissor(N.copy(Ft).multiplyScalar(B).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(E){ht.setScissorTest($t=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(E=!0,O=!0,G=!0){let W=0;if(E){let k=!1;if(A!==null){const at=A.texture.format;k=at===Vl||at===Hl||at===Bl}if(k){const at=A.texture.type,gt=at===Zn||at===Ui||at===hr||at===_s||at===Ol||at===kl,Et=Nt.getClearColor(),At=Nt.getClearAlpha(),zt=Et.r,Ht=Et.g,Rt=Et.b;gt?(m[0]=zt,m[1]=Ht,m[2]=Rt,m[3]=At,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=zt,x[1]=Ht,x[2]=Rt,x[3]=At,I.clearBufferiv(I.COLOR,0,x))}else W|=I.COLOR_BUFFER_BIT}O&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),vt.dispose(),qt.dispose(),_t.dispose(),w.dispose(),V.dispose(),K.dispose(),ce.dispose(),F.dispose(),Tt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",hc),Y.removeEventListener("sessionend",uc),xi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=Dt.autoReset,O=Mt.enabled,G=Mt.autoUpdate,W=Mt.needsUpdate,k=Mt.type;dt(),Dt.autoReset=E,Mt.enabled=O,Mt.autoUpdate=G,Mt.needsUpdate=W,Mt.type=k}function mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Bt(E){const O=E.target;O.removeEventListener("dispose",Bt),xe(O)}function xe(E){Le(E),_t.remove(E)}function Le(E){const O=_t.get(E).programs;O!==void 0&&(O.forEach(function(G){Tt.releaseProgram(G)}),E.isShaderMaterial&&Tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,G,W,k,at){O===null&&(O=Kt);const gt=k.isMesh&&k.matrixWorld.determinant()<0,Et=id(E,O,G,W,k);ht.setMaterial(W,gt);let At=G.index,zt=1;if(W.wireframe===!0){if(At=et.getWireframeAttribute(G),At===void 0)return;zt=2}const Ht=G.drawRange,Rt=G.attributes.position;let Zt=Ht.start*zt,he=(Ht.start+Ht.count)*zt;at!==null&&(Zt=Math.max(Zt,at.start*zt),he=Math.min(he,(at.start+at.count)*zt)),At!==null?(Zt=Math.max(Zt,0),he=Math.min(he,At.count)):Rt!=null&&(Zt=Math.max(Zt,0),he=Math.min(he,Rt.count));const ue=he-Zt;if(ue<0||ue===1/0)return;ce.setup(k,W,Et,G,At);let Ve,Qt=bt;if(At!==null&&(Ve=j.get(At),Qt=jt,Qt.setIndex(Ve)),k.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*ot()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(k.isLine){let Pt=W.linewidth;Pt===void 0&&(Pt=1),ht.setLineWidth(Pt*ot()),k.isLineSegments?Qt.setMode(I.LINES):k.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else k.isPoints?Qt.setMode(I.POINTS):k.isSprite&&Qt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Qt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Qt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Pt=k._multiDrawStarts,Ln=k._multiDrawCounts,te=k._multiDrawCount,hn=At?j.get(At).bytesPerElement:1,Oi=_t.get(W).currentProgram.getUniforms();for(let je=0;je<te;je++)Oi.setValue(I,"_gl_DrawID",je),Qt.render(Pt[je]/hn,Ln[je])}else if(k.isInstancedMesh)Qt.renderInstances(Zt,ue,k.count);else if(G.isInstancedBufferGeometry){const Pt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ln=Math.min(G.instanceCount,Pt);Qt.renderInstances(Zt,ue,Ln)}else Qt.render(Zt,ue)};function ie(E,O,G){E.transparent===!0&&E.side===sn&&E.forceSinglePass===!1?(E.side=ke,E.needsUpdate=!0,wr(E,O,G),E.side=$n,E.needsUpdate=!0,wr(E,O,G),E.side=sn):wr(E,O,G)}this.compile=function(E,O,G=null){G===null&&(G=E),p=qt.get(G),p.init(O),S.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==G&&E.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const W=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const at=k.material;if(at)if(Array.isArray(at))for(let gt=0;gt<at.length;gt++){const Et=at[gt];ie(Et,G,k),W.add(Et)}else ie(at,G,k),W.add(at)}),S.pop(),p=null,W},this.compileAsync=function(E,O,G=null){const W=this.compile(E,O,G);return new Promise(k=>{function at(){if(W.forEach(function(gt){_t.get(gt).currentProgram.isReady()&&W.delete(gt)}),W.size===0){k(E);return}setTimeout(at,10)}it.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let cn=null;function Pn(E){cn&&cn(E)}function hc(){xi.stop()}function uc(){xi.start()}const xi=new ff;xi.setAnimationLoop(Pn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(E){cn=E,Y.setAnimationLoop(E),E===null?xi.stop():xi.start()},Y.addEventListener("sessionstart",hc),Y.addEventListener("sessionend",uc),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,A),p=qt.get(E,S.length),p.init(O),S.push(p),Lt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(Lt),wt=this.localClippingEnabled,rt=st.init(this.clippingPlanes,wt),g=vt.get(E,b.length),g.init(),b.push(g),Y.enabled===!0&&Y.isPresenting===!0){const at=_.xr.getDepthSensingMesh();at!==null&&Ho(at,O,-1/0,_.sortObjects)}Ho(E,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Z,Q),tt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,tt&&Nt.addToRenderList(g,E),this.info.render.frame++,rt===!0&&st.beginShadows();const G=p.state.shadowsArray;Mt.render(G,E,O),rt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,k=g.transmissive;if(p.setupLights(),O.isArrayCamera){const at=O.cameras;if(k.length>0)for(let gt=0,Et=at.length;gt<Et;gt++){const At=at[gt];dc(W,k,E,At)}tt&&Nt.render(E);for(let gt=0,Et=at.length;gt<Et;gt++){const At=at[gt];fc(g,E,At,At.viewport)}}else k.length>0&&dc(W,k,E,O),tt&&Nt.render(E),fc(g,E,O);A!==null&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(_,E,O),ce.resetDefaultState(),v=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],rt===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ho(E,O,G,W){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){W&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Lt);const gt=K.update(E),Et=E.material;Et.visible&&g.push(E,gt,Et,G,Ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const gt=K.update(E),Et=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ut.copy(gt.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(Lt)),Array.isArray(Et)){const At=gt.groups;for(let zt=0,Ht=At.length;zt<Ht;zt++){const Rt=At[zt],Zt=Et[Rt.materialIndex];Zt&&Zt.visible&&g.push(E,gt,Zt,G,Ut.z,Rt)}}else Et.visible&&g.push(E,gt,Et,G,Ut.z,null)}}const at=E.children;for(let gt=0,Et=at.length;gt<Et;gt++)Ho(at[gt],O,G,W)}function fc(E,O,G,W){const k=E.opaque,at=E.transmissive,gt=E.transparent;p.setupLightsView(G),rt===!0&&st.setGlobalState(_.clippingPlanes,G),W&&ht.viewport(R.copy(W)),k.length>0&&Sr(k,O,G),at.length>0&&Sr(at,O,G),gt.length>0&&Sr(gt,O,G),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function dc(E,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ln(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?wn:Zn,minFilter:Wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const at=p.state.transmissionRenderTarget[W.id],gt=W.viewport||R;at.setSize(gt.z,gt.w);const Et=_.getRenderTarget();_.setRenderTarget(at),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),tt&&Nt.render(G);const At=_.toneMapping;_.toneMapping=gi;const zt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),rt===!0&&st.setGlobalState(_.clippingPlanes,W),Sr(E,G,W),C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Rt=0,Zt=O.length;Rt<Zt;Rt++){const he=O[Rt],ue=he.object,Ve=he.geometry,Qt=he.material,Pt=he.group;if(Qt.side===sn&&ue.layers.test(W.layers)){const Ln=Qt.side;Qt.side=ke,Qt.needsUpdate=!0,pc(ue,G,W,Ve,Qt,Pt),Qt.side=Ln,Qt.needsUpdate=!0,Ht=!0}}Ht===!0&&(C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at))}_.setRenderTarget(Et),_.setClearColor(U,H),zt!==void 0&&(W.viewport=zt),_.toneMapping=At}function Sr(E,O,G){const W=O.isScene===!0?O.overrideMaterial:null;for(let k=0,at=E.length;k<at;k++){const gt=E[k],Et=gt.object,At=gt.geometry,zt=W===null?gt.material:W,Ht=gt.group;Et.layers.test(G.layers)&&pc(Et,O,G,At,zt,Ht)}}function pc(E,O,G,W,k,at){E.onBeforeRender(_,O,G,W,k,at),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(_,O,G,W,E,at),k.transparent===!0&&k.side===sn&&k.forceSinglePass===!1?(k.side=ke,k.needsUpdate=!0,_.renderBufferDirect(G,O,W,k,E,at),k.side=$n,k.needsUpdate=!0,_.renderBufferDirect(G,O,W,k,E,at),k.side=sn):_.renderBufferDirect(G,O,W,k,E,at),E.onAfterRender(_,O,G,W,k,at)}function wr(E,O,G){O.isScene!==!0&&(O=Kt);const W=_t.get(E),k=p.state.lights,at=p.state.shadowsArray,gt=k.state.version,Et=Tt.getParameters(E,k.state,at,O,G),At=Tt.getProgramCacheKey(Et);let zt=W.programs;W.environment=E.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(E.isMeshStandardMaterial?V:w).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",Bt),zt=new Map,W.programs=zt);let Ht=zt.get(At);if(Ht!==void 0){if(W.currentProgram===Ht&&W.lightsStateVersion===gt)return gc(E,Et),Ht}else Et.uniforms=Tt.getUniforms(E),E.onBeforeCompile(Et,_),Ht=Tt.acquireProgram(Et,At),zt.set(At,Ht),W.uniforms=Et.uniforms;const Rt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Rt.clippingPlanes=st.uniform),gc(E,Et),W.needsLights=rd(E),W.lightsStateVersion=gt,W.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Ht,W.uniformsList=null,Ht}function mc(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=xo.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function gc(E,O){const G=_t.get(E);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function id(E,O,G,W,k){O.isScene!==!0&&(O=Kt),C.resetTextureUnits();const at=O.fog,gt=W.isMeshStandardMaterial?O.environment:null,Et=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Be,At=(W.isMeshStandardMaterial?V:w).get(W.envMap||gt),zt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ht=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,he=!!G.morphAttributes.color;let ue=gi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ue=_.toneMapping);const Ve=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qt=Ve!==void 0?Ve.length:0,Pt=_t.get(W),Ln=p.state.lights;if(rt===!0&&(wt===!0||E!==y)){const Qe=E===y&&W.id===v;st.setState(W,E,Qe)}let te=!1;W.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ln.state.version||Pt.outputColorSpace!==Et||k.isBatchedMesh&&Pt.batching===!1||!k.isBatchedMesh&&Pt.batching===!0||k.isBatchedMesh&&Pt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Pt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Pt.instancing===!1||!k.isInstancedMesh&&Pt.instancing===!0||k.isSkinnedMesh&&Pt.skinning===!1||!k.isSkinnedMesh&&Pt.skinning===!0||k.isInstancedMesh&&Pt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Pt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Pt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Pt.instancingMorph===!1&&k.morphTexture!==null||Pt.envMap!==At||W.fog===!0&&Pt.fog!==at||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==st.numPlanes||Pt.numIntersection!==st.numIntersection)||Pt.vertexAlphas!==zt||Pt.vertexTangents!==Ht||Pt.morphTargets!==Rt||Pt.morphNormals!==Zt||Pt.morphColors!==he||Pt.toneMapping!==ue||Pt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Pt.__version=W.version);let hn=Pt.currentProgram;te===!0&&(hn=wr(W,O,k));let Oi=!1,je=!1,Us=!1;const fe=hn.getUniforms(),yn=Pt.uniforms;if(ht.useProgram(hn.program)&&(Oi=!0,je=!0,Us=!0),W.id!==v&&(v=W.id,je=!0),Oi||y!==E){ht.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),ap(ct),lp(ct),fe.setValue(I,"projectionMatrix",ct)):fe.setValue(I,"projectionMatrix",E.projectionMatrix),fe.setValue(I,"viewMatrix",E.matrixWorldInverse);const Qn=fe.map.cameraPosition;Qn!==void 0&&Qn.setValue(I,kt.setFromMatrixPosition(E.matrixWorld)),yt.logarithmicDepthBuffer&&fe.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&fe.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,je=!0,Us=!0)}if(k.isSkinnedMesh){fe.setOptional(I,k,"bindMatrix"),fe.setOptional(I,k,"bindMatrixInverse");const Qe=k.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),fe.setValue(I,"boneTexture",Qe.boneTexture,C))}k.isBatchedMesh&&(fe.setOptional(I,k,"batchingTexture"),fe.setValue(I,"batchingTexture",k._matricesTexture,C),fe.setOptional(I,k,"batchingIdTexture"),fe.setValue(I,"batchingIdTexture",k._indirectTexture,C),fe.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&fe.setValue(I,"batchingColorTexture",k._colorsTexture,C));const Fs=G.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&Ot.update(k,G,hn),(je||Pt.receiveShadow!==k.receiveShadow)&&(Pt.receiveShadow=k.receiveShadow,fe.setValue(I,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(yn.envMap.value=At,yn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(yn.envMapIntensity.value=O.environmentIntensity),je&&(fe.setValue(I,"toneMappingExposure",_.toneMappingExposure),Pt.needsLights&&sd(yn,Us),at&&W.fog===!0&&ft.refreshFogUniforms(yn,at),ft.refreshMaterialUniforms(yn,W,B,X,p.state.transmissionRenderTarget[E.id]),xo.upload(I,mc(Pt),yn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(xo.upload(I,mc(Pt),yn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&fe.setValue(I,"center",k.center),fe.setValue(I,"modelViewMatrix",k.modelViewMatrix),fe.setValue(I,"normalMatrix",k.normalMatrix),fe.setValue(I,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Qe=W.uniformsGroups;for(let Qn=0,ti=Qe.length;Qn<ti;Qn++){const xc=Qe[Qn];F.update(xc,hn),F.bind(xc,hn)}}return hn}function sd(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function rd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,O,G){_t.get(E.texture).__webglTexture=O,_t.get(E.depthTexture).__webglTexture=G;const W=_t.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const G=_t.get(E);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,G=0){A=E,T=O,M=G;let W=!0,k=null,at=!1,gt=!1;if(E){const At=_t.get(E);if(At.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(At.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(At.__hasExternalTextures)C.rebindTextures(E,_t.get(E.texture).__webglTexture,_t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Rt=E.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&_t.has(Rt)&&(E.width!==Rt.image.width||E.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(gt=!0);const Ht=_t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?k=Ht[O][G]:k=Ht[O],at=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?k=_t.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?k=Ht[G]:k=Ht,R.copy(E.viewport),N.copy(E.scissor),D=E.scissorTest}else R.copy(pt).multiplyScalar(B).floor(),N.copy(Ft).multiplyScalar(B).floor(),D=$t;if(ht.bindFramebuffer(I.FRAMEBUFFER,k)&&W&&ht.drawBuffers(E,k),ht.viewport(R),ht.scissor(N),ht.setScissorTest(D),at){const At=_t.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,At.__webglTexture,G)}else if(gt){const At=_t.get(E.texture),zt=O||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.__webglTexture,G||0,zt)}v=-1},this.readRenderTargetPixels=function(E,O,G,W,k,at,gt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et){ht.bindFramebuffer(I.FRAMEBUFFER,Et);try{const At=E.texture,zt=At.format,Ht=At.type;if(!yt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-W&&G>=0&&G<=E.height-k&&I.readPixels(O,G,W,k,Gt.convert(zt),Gt.convert(Ht),at)}finally{const At=A!==null?_t.get(A).__webglFramebuffer:null;ht.bindFramebuffer(I.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(E,O,G,W,k,at,gt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et){const At=E.texture,zt=At.format,Ht=At.type;if(!yt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-W&&G>=0&&G<=E.height-k){ht.bindFramebuffer(I.FRAMEBUFFER,Et);const Rt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Rt),I.bufferData(I.PIXEL_PACK_BUFFER,at.byteLength,I.STREAM_READ),I.readPixels(O,G,W,k,Gt.convert(zt),Gt.convert(Ht),0);const Zt=A!==null?_t.get(A).__webglFramebuffer:null;ht.bindFramebuffer(I.FRAMEBUFFER,Zt);const he=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await op(I,he,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Rt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,at),I.deleteBuffer(Rt),I.deleteSync(he),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,G=0){E.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-G),k=Math.floor(E.image.width*W),at=Math.floor(E.image.height*W),gt=O!==null?O.x:0,Et=O!==null?O.y:0;C.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,gt,Et,k,at),ht.unbindTexture()},this.copyTextureToTexture=function(E,O,G=null,W=null,k=0){E.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],O=arguments[2],k=arguments[3]||0,G=null);let at,gt,Et,At,zt,Ht,Rt,Zt,he;const ue=E.isCompressedTexture?E.mipmaps[k]:E.image;G!==null?(at=G.max.x-G.min.x,gt=G.max.y-G.min.y,Et=G.isBox3?G.max.z-G.min.z:1,At=G.min.x,zt=G.min.y,Ht=G.isBox3?G.min.z:0):(at=ue.width,gt=ue.height,Et=ue.depth||1,At=0,zt=0,Ht=0),W!==null?(Rt=W.x,Zt=W.y,he=W.z):(Rt=0,Zt=0,he=0);const Ve=Gt.convert(O.format),Qt=Gt.convert(O.type);let Pt;O.isData3DTexture?(C.setTexture3D(O,0),Pt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Pt=I.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Pt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const Ln=I.getParameter(I.UNPACK_ROW_LENGTH),te=I.getParameter(I.UNPACK_IMAGE_HEIGHT),hn=I.getParameter(I.UNPACK_SKIP_PIXELS),Oi=I.getParameter(I.UNPACK_SKIP_ROWS),je=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,At),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ht);const Us=E.isDataArrayTexture||E.isData3DTexture,fe=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const yn=_t.get(E),Fs=_t.get(O),Qe=_t.get(yn.__renderTarget),Qn=_t.get(Fs.__renderTarget);ht.bindFramebuffer(I.READ_FRAMEBUFFER,Qe.__webglFramebuffer),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Et;ti++)Us&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.get(E).__webglTexture,k,Ht+ti),E.isDepthTexture?(fe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.get(O).__webglTexture,k,he+ti),I.blitFramebuffer(At,zt,at,gt,Rt,Zt,at,gt,I.DEPTH_BUFFER_BIT,I.NEAREST)):fe?I.copyTexSubImage3D(Pt,k,Rt,Zt,he+ti,At,zt,at,gt):I.copyTexSubImage2D(Pt,k,Rt,Zt,he+ti,At,zt,at,gt);ht.bindFramebuffer(I.READ_FRAMEBUFFER,null),ht.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else fe?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Pt,k,Rt,Zt,he,at,gt,Et,Ve,Qt,ue.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Pt,k,Rt,Zt,he,at,gt,Et,Ve,ue.data):I.texSubImage3D(Pt,k,Rt,Zt,he,at,gt,Et,Ve,Qt,ue):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,Rt,Zt,at,gt,Ve,Qt,ue.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,Rt,Zt,ue.width,ue.height,Ve,ue.data):I.texSubImage2D(I.TEXTURE_2D,k,Rt,Zt,at,gt,Ve,Qt,ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ln),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,te),I.pixelStorei(I.UNPACK_SKIP_PIXELS,hn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,je),k===0&&O.generateMipmaps&&I.generateMipmap(Pt),ht.unbindTexture()},this.copyTextureToTexture3D=function(E,O,G=null,W=null,k=0){return E.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],O=arguments[3],k=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,G,W,k)},this.initRenderTarget=function(E){_t.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){T=0,M=0,A=null,ht.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class Yl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(t),this.near=e,this.far=n}clone(){return new Yl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class x_ extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class __{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bl,this.updateRanges=[],this.version=0,this.uuid=an()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=an()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new P;class jl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new jl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const vh=new P,yh=new Jt,Mh=new Jt,v_=new P,bh=new St,Xr=new P,ga=new En,Sh=new St,xa=new Io;class y_ extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mc,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xr),this.boundingBox.expandByPoint(Xr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Xr),this.boundingSphere.expandByPoint(Xr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(i),t.ray.intersectsSphere(ga)!==!1&&(Sh.copy(i).invert(),xa.copy(t.ray).applyMatrix4(Sh),!(this.boundingBox!==null&&xa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Mc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;yh.fromBufferAttribute(i.attributes.skinIndex,t),Mh.fromBufferAttribute(i.attributes.skinWeight,t),vh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Mh.getComponent(s);if(o!==0){const a=yh.getComponent(s);bh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(v_.copy(vh).applyMatrix4(bh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class _f extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class vf extends Se{constructor(t=null,e=1,n=1,i,s,o,a,l,c=ze,h=ze,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wh=new St,M_=new St;class $l{constructor(t=[],e=[]){this.uuid=an(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new St;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:M_;wh.multiplyMatrices(a,e[s]),wh.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new $l(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new vf(e,t,t,rn,xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new _f),this.bones.push(o),this.boneInverses.push(new St().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Xe extends de{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new St,Th=new St,qr=[],Eh=new Jn,b_=new St,Hs=new ee,Vs=new En;class qe extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,b_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Eh.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(Eh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Vs.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ji),Th.multiplyMatrices(n,Ji),Hs.matrixWorld=Th,Hs.raycast(t,qr);for(let o=0,a=qr.length;o<a;o++){const l=qr[o];l.instanceId=s,l.object=this,e.push(l)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vf(new Float32Array(i*this.count),i,this.count,zl,xn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class yf extends _n{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const bo=new P,So=new P,Ah=new St,Gs=new Io,Yr=new En,_a=new P,Rh=new P;class Kl extends me{constructor(t=new _e,e=new yf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)bo.fromBufferAttribute(e,i-1),So.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=bo.distanceTo(So);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=s,t.ray.intersectsSphere(Yr)===!1)return;Ah.copy(i).invert(),Gs.copy(t.ray).applyMatrix4(Ah);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){const p=h.getX(x),b=h.getX(x+1),S=jr(this,t,Gs,l,p,b);S&&e.push(S)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(d),p=jr(this,t,Gs,l,x,g);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){const p=jr(this,t,Gs,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=jr(this,t,Gs,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function jr(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(bo.fromBufferAttribute(o,i),So.fromBufferAttribute(o,s),e.distanceSqToSegment(bo,So,_a,Rh)>n)return;_a.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(_a);if(!(l<t.near||l>t.far))return{distance:l,point:Rh.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Ch=new P,Ph=new P;class S_ extends Kl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Ch.fromBufferAttribute(e,i),Ph.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ch.distanceTo(Ph);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class w_ extends Kl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Mf extends _n{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Lh=new St,wl=new Io,$r=new En,Kr=new P;class T_ extends me{constructor(t=new _e,e=new Mf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(i),$r.radius+=s,t.ray.intersectsSphere($r)===!1)return;Lh.copy(i).invert(),wl.copy(t.ray).applyMatrix4(Lh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){const g=c.getX(m);Kr.fromBufferAttribute(u,g),Ih(Kr,g,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Kr.fromBufferAttribute(u,m),Ih(Kr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ih(r,t,e,n,i,s,o){const a=wl.distanceSqToPoint(r);if(a<e){const l=new P;wl.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Zl extends Se{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new nt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],s=[],o=[],a=new P,l=new St;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ae(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Ae(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Jl extends An{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class E_ extends Jl{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ql(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Zr=new P,va=new Ql,ya=new Ql,Ma=new Ql;class A_ extends An{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Zr.subVectors(i[0],i[1]).add(i[0]),c=Zr);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Zr.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),va.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),ya.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Ma.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(va.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ya.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ma.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(va.calc(l),ya.calc(l),Ma.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dh(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function R_(r,t){const e=1-r;return e*e*t}function C_(r,t){return 2*(1-r)*r*t}function P_(r,t){return r*r*t}function rr(r,t,e,n){return R_(r,t)+C_(r,e)+P_(r,n)}function L_(r,t){const e=1-r;return e*e*e*t}function I_(r,t){const e=1-r;return 3*e*e*r*t}function D_(r,t){return 3*(1-r)*r*r*t}function N_(r,t){return r*r*r*t}function or(r,t,e,n,i){return L_(r,t)+I_(r,e)+D_(r,n)+N_(r,i)}class bf extends An{constructor(t=new nt,e=new nt,n=new nt,i=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new nt){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(or(t,i.x,s.x,o.x,a.x),or(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class U_ extends An{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(or(t,i.x,s.x,o.x,a.x),or(t,i.y,s.y,o.y,a.y),or(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sf extends An{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class F_ extends An{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wf extends An{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(rr(t,i.x,s.x,o.x),rr(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O_ extends An{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(rr(t,i.x,s.x,o.x),rr(t,i.y,s.y,o.y),rr(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tf extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Dh(a,l.x,c.x,h.x,u.x),Dh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new nt().fromArray(i))}return this}}var Tl=Object.freeze({__proto__:null,ArcCurve:E_,CatmullRomCurve3:A_,CubicBezierCurve:bf,CubicBezierCurve3:U_,EllipseCurve:Jl,LineCurve:Sf,LineCurve3:F_,QuadraticBezierCurve:wf,QuadraticBezierCurve3:O_,SplineCurve:Tf});class k_ extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Tl[i.type]().fromJSON(i))}return this}}class Nh extends k_{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Sf(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new wf(this.currentPoint.clone(),new nt(t,e),new nt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new bf(this.currentPoint.clone(),new nt(t,e),new nt(n,i),new nt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Tf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new Jl(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wo extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new P,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vr extends _e{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function b(){const _=new P,L=new P;let T=0;const M=(e-t)/n;for(let A=0;A<=s;A++){const v=[],y=A/s,R=y*(e-t)+t;for(let N=0;N<=i;N++){const D=N/i,U=D*l+a,H=Math.sin(U),z=Math.cos(U);L.x=R*H,L.y=-y*n+g,L.z=R*z,u.push(L.x,L.y,L.z),_.set(H,M,z).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-y),v.push(m++)}x.push(v)}for(let A=0;A<i;A++)for(let v=0;v<s;v++){const y=x[v][A],R=x[v+1][A],N=x[v+1][A+1],D=x[v][A+1];(t>0||v!==0)&&(h.push(y,R,D),T+=3),(e>0||v!==s-1)&&(h.push(R,N,D),T+=3)}c.addGroup(p,T,0),p+=T}function S(_){const L=m,T=new nt,M=new P;let A=0;const v=_===!0?t:e,y=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const R=m;for(let N=0;N<=i;N++){const U=N/i*l+a,H=Math.cos(U),z=Math.sin(U);M.x=v*z,M.y=g*y,M.z=v*H,u.push(M.x,M.y,M.z),f.push(0,y,0),T.x=H*.5+.5,T.y=z*.5*y+.5,d.push(T.x,T.y),m++}for(let N=0;N<i;N++){const D=L+N,U=R+N;_===!0?h.push(U,U+1,D):h.push(U+1,U,D),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Uo extends vr{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Uo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fo extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const S=new P,_=new P,L=new P;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],_),d(e[T+2],L),l(S,_,L,b)}function l(b,S,_,L){const T=L+1,M=[];for(let A=0;A<=T;A++){M[A]=[];const v=b.clone().lerp(_,A/T),y=S.clone().lerp(_,A/T),R=T-A;for(let N=0;N<=R;N++)N===0&&A===T?M[A][N]=v:M[A][N]=v.clone().lerp(y,N/R)}for(let A=0;A<T;A++)for(let v=0;v<2*(T-A)-1;v++){const y=Math.floor(v/2);v%2===0?(f(M[A][y+1]),f(M[A+1][y]),f(M[A][y])):(f(M[A][y+1]),f(M[A+1][y+1]),f(M[A+1][y]))}}function c(b){const S=new P;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(b),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function h(){const b=new P;for(let S=0;S<s.length;S+=3){b.x=s[S+0],b.y=s[S+1],b.z=s[S+2];const _=g(b)/2/Math.PI+.5,L=p(b)/Math.PI+.5;o.push(_,1-L)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){const S=o[b+0],_=o[b+2],L=o[b+4],T=Math.max(S,_,L),M=Math.min(S,_,L);T>.9&&M<.1&&(S<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),L<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,S){const _=b*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function m(){const b=new P,S=new P,_=new P,L=new P,T=new nt,M=new nt,A=new nt;for(let v=0,y=0;v<s.length;v+=9,y+=6){b.set(s[v+0],s[v+1],s[v+2]),S.set(s[v+3],s[v+4],s[v+5]),_.set(s[v+6],s[v+7],s[v+8]),T.set(o[y+0],o[y+1]),M.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),L.copy(b).add(S).add(_).divideScalar(3);const R=g(L);x(T,y+0,b,R),x(M,y+2,S,R),x(A,y+4,_,R)}}function x(b,S,_,L){L<0&&b.x===1&&(o[S]=b.x-1),_.x===0&&_.z===0&&(o[S]=L/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.vertices,t.indices,t.radius,t.details)}}class Ef extends Nh{constructor(t){super(t),this.uuid=an(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Nh().fromJSON(i))}return this}}const z_={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Af(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,f,d;if(n&&(s=W_(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let m=e;m<i;m+=e)u=r[m],f=r[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return pr(s,o,e,a,l,d,0),o}};function Af(r,t,e,n,i){let s,o;if(i===ev(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Uh(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Uh(s,r[s],r[s+1],o);return o&&Oo(o,o.next)&&(gr(o),o=o.next),o}function Fi(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Oo(e,e.next)||ge(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pr(r,t,e,n,i,s,o){if(!r)return;!o&&s&&$_(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?H_(r,n,i,s):B_(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),gr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=V_(Fi(r),t,e),pr(r,t,e,n,i,s,2)):o===2&&G_(r,t,e,n,i,s):pr(Fi(r),t,e,n,i,s,1);break}}}function B_(r){const t=r.prev,e=r,n=r.next;if(ge(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&os(i,a,s,l,o,c,m.x,m.y)&&ge(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function H_(r,t,e,n){const i=r.prev,s=r,o=r.next;if(ge(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=El(d,m,t,e,n),b=El(x,g,t,e,n);let S=r.prevZ,_=r.nextZ;for(;S&&S.z>=p&&_&&_.z<=b;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==i&&S!==o&&os(a,h,l,u,c,f,S.x,S.y)&&ge(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&os(a,h,l,u,c,f,_.x,_.y)&&ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==i&&S!==o&&os(a,h,l,u,c,f,S.x,S.y)&&ge(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&os(a,h,l,u,c,f,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function V_(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!Oo(i,s)&&Rf(i,n,n.next,s)&&mr(i,s)&&mr(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),gr(n),gr(n.next),n=r=s),n=n.next}while(n!==r);return Fi(n)}function G_(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&J_(o,a)){let l=Cf(o,a);o=Fi(o,o.next),l=Fi(l,l.next),pr(o,t,e,n,i,s,0),pr(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function W_(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Af(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Z_(c));for(i.sort(X_),s=0;s<i.length;s++)e=q_(i[s],e);return e}function X_(r,t){return r.x-t.x}function q_(r,t){const e=Y_(r,t);if(!e)return t;const n=Cf(e,r);return Fi(n,n.next),Fi(e,e.next)}function Y_(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&os(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),mr(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&j_(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function j_(r,t){return ge(r.prev,r,t.prev)<0&&ge(t.next,r,r.next)<0}function $_(r,t,e,n){let i=r;do i.z===0&&(i.z=El(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,K_(i)}function K_(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function El(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Z_(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function os(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function J_(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Q_(r,t)&&(mr(r,t)&&mr(t,r)&&tv(r,t)&&(ge(r.prev,r,t.prev)||ge(r,t.prev,t))||Oo(r,t)&&ge(r.prev,r,r.next)>0&&ge(t.prev,t,t.next)>0)}function ge(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Oo(r,t){return r.x===t.x&&r.y===t.y}function Rf(r,t,e,n){const i=Qr(ge(r,t,e)),s=Qr(ge(r,t,n)),o=Qr(ge(e,n,r)),a=Qr(ge(e,n,t));return!!(i!==s&&o!==a||i===0&&Jr(r,e,t)||s===0&&Jr(r,n,t)||o===0&&Jr(e,r,n)||a===0&&Jr(e,t,n))}function Jr(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Qr(r){return r>0?1:r<0?-1:0}function Q_(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Rf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function mr(r,t){return ge(r.prev,r,r.next)<0?ge(r,t,r.next)>=0&&ge(r,r.prev,t)>=0:ge(r,t,r.prev)<0||ge(r,r.next,t)<0}function tv(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Cf(r,t){const e=new Al(r.i,r.x,r.y),n=new Al(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Uh(r,t,e,n){const i=new Al(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function gr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Al(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ev(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class ar{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return ar.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Fh(t),Oh(n,t);let o=t.length;e.forEach(Fh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Oh(n,e[l]);const a=z_.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Fh(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Oh(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class tc extends _e{constructor(t=new Ef([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:nv;let S,_=!1,L,T,M,A;p&&(S=p.getSpacedPoints(h),_=!0,f=!1,L=p.computeFrenetFrames(h,!1),T=new P,M=new P,A=new P),f||(g=0,d=0,m=0,x=0);const v=a.extractPoints(c);let y=v.shape;const R=v.holes;if(!ar.isClockWise(y)){y=y.reverse();for(let tt=0,ot=R.length;tt<ot;tt++){const I=R[tt];ar.isClockWise(I)&&(R[tt]=I.reverse())}}const D=ar.triangulateShape(y,R),U=y;for(let tt=0,ot=R.length;tt<ot;tt++){const I=R[tt];y=y.concat(I)}function H(tt,ot,I){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ot,I)}const z=y.length,X=D.length;function B(tt,ot,I){let Ct,it,yt;const ht=tt.x-ot.x,Dt=tt.y-ot.y,_t=I.x-tt.x,C=I.y-tt.y,w=ht*ht+Dt*Dt,V=ht*C-Dt*_t;if(Math.abs(V)>Number.EPSILON){const j=Math.sqrt(w),et=Math.sqrt(_t*_t+C*C),K=ot.x-Dt/j,Tt=ot.y+ht/j,ft=I.x-C/et,vt=I.y+_t/et,qt=((ft-K)*C-(vt-Tt)*_t)/(ht*C-Dt*_t);Ct=K+ht*qt-tt.x,it=Tt+Dt*qt-tt.y;const st=Ct*Ct+it*it;if(st<=2)return new nt(Ct,it);yt=Math.sqrt(st/2)}else{let j=!1;ht>Number.EPSILON?_t>Number.EPSILON&&(j=!0):ht<-Number.EPSILON?_t<-Number.EPSILON&&(j=!0):Math.sign(Dt)===Math.sign(C)&&(j=!0),j?(Ct=-Dt,it=ht,yt=Math.sqrt(w)):(Ct=ht,it=Dt,yt=Math.sqrt(w/2))}return new nt(Ct/yt,it/yt)}const Z=[];for(let tt=0,ot=U.length,I=ot-1,Ct=tt+1;tt<ot;tt++,I++,Ct++)I===ot&&(I=0),Ct===ot&&(Ct=0),Z[tt]=B(U[tt],U[I],U[Ct]);const Q=[];let pt,Ft=Z.concat();for(let tt=0,ot=R.length;tt<ot;tt++){const I=R[tt];pt=[];for(let Ct=0,it=I.length,yt=it-1,ht=Ct+1;Ct<it;Ct++,yt++,ht++)yt===it&&(yt=0),ht===it&&(ht=0),pt[Ct]=B(I[Ct],I[yt],I[ht]);Q.push(pt),Ft=Ft.concat(pt)}for(let tt=0;tt<g;tt++){const ot=tt/g,I=d*Math.cos(ot*Math.PI/2),Ct=m*Math.sin(ot*Math.PI/2)+x;for(let it=0,yt=U.length;it<yt;it++){const ht=H(U[it],Z[it],Ct);ct(ht.x,ht.y,-I)}for(let it=0,yt=R.length;it<yt;it++){const ht=R[it];pt=Q[it];for(let Dt=0,_t=ht.length;Dt<_t;Dt++){const C=H(ht[Dt],pt[Dt],Ct);ct(C.x,C.y,-I)}}}const $t=m+x;for(let tt=0;tt<z;tt++){const ot=f?H(y[tt],Ft[tt],$t):y[tt];_?(M.copy(L.normals[0]).multiplyScalar(ot.x),T.copy(L.binormals[0]).multiplyScalar(ot.y),A.copy(S[0]).add(M).add(T),ct(A.x,A.y,A.z)):ct(ot.x,ot.y,0)}for(let tt=1;tt<=h;tt++)for(let ot=0;ot<z;ot++){const I=f?H(y[ot],Ft[ot],$t):y[ot];_?(M.copy(L.normals[tt]).multiplyScalar(I.x),T.copy(L.binormals[tt]).multiplyScalar(I.y),A.copy(S[tt]).add(M).add(T),ct(A.x,A.y,A.z)):ct(I.x,I.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){const ot=tt/g,I=d*Math.cos(ot*Math.PI/2),Ct=m*Math.sin(ot*Math.PI/2)+x;for(let it=0,yt=U.length;it<yt;it++){const ht=H(U[it],Z[it],Ct);ct(ht.x,ht.y,u+I)}for(let it=0,yt=R.length;it<yt;it++){const ht=R[it];pt=Q[it];for(let Dt=0,_t=ht.length;Dt<_t;Dt++){const C=H(ht[Dt],pt[Dt],Ct);_?ct(C.x,C.y+S[h-1].y,S[h-1].x+I):ct(C.x,C.y,u+I)}}}$(),rt();function $(){const tt=i.length/3;if(f){let ot=0,I=z*ot;for(let Ct=0;Ct<X;Ct++){const it=D[Ct];Lt(it[2]+I,it[1]+I,it[0]+I)}ot=h+g*2,I=z*ot;for(let Ct=0;Ct<X;Ct++){const it=D[Ct];Lt(it[0]+I,it[1]+I,it[2]+I)}}else{for(let ot=0;ot<X;ot++){const I=D[ot];Lt(I[2],I[1],I[0])}for(let ot=0;ot<X;ot++){const I=D[ot];Lt(I[0]+z*h,I[1]+z*h,I[2]+z*h)}}n.addGroup(tt,i.length/3-tt,0)}function rt(){const tt=i.length/3;let ot=0;wt(U,ot),ot+=U.length;for(let I=0,Ct=R.length;I<Ct;I++){const it=R[I];wt(it,ot),ot+=it.length}n.addGroup(tt,i.length/3-tt,1)}function wt(tt,ot){let I=tt.length;for(;--I>=0;){const Ct=I;let it=I-1;it<0&&(it=tt.length-1);for(let yt=0,ht=h+g*2;yt<ht;yt++){const Dt=z*yt,_t=z*(yt+1),C=ot+Ct+Dt,w=ot+it+Dt,V=ot+it+_t,j=ot+Ct+_t;kt(C,w,V,j)}}}function ct(tt,ot,I){l.push(tt),l.push(ot),l.push(I)}function Lt(tt,ot,I){Ut(tt),Ut(ot),Ut(I);const Ct=i.length/3,it=b.generateTopUV(n,i,Ct-3,Ct-2,Ct-1);Kt(it[0]),Kt(it[1]),Kt(it[2])}function kt(tt,ot,I,Ct){Ut(tt),Ut(ot),Ut(Ct),Ut(ot),Ut(I),Ut(Ct);const it=i.length/3,yt=b.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);Kt(yt[0]),Kt(yt[1]),Kt(yt[3]),Kt(yt[1]),Kt(yt[2]),Kt(yt[3])}function Ut(tt){i.push(l[tt*3+0]),i.push(l[tt*3+1]),i.push(l[tt*3+2])}function Kt(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return iv(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Tl[i.type]().fromJSON(i)),new tc(n,t.options)}}const nv={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new nt(s,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],x=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-u),new nt(f,1-m),new nt(x,1-p)]:[new nt(a,1-l),new nt(h,1-u),new nt(d,1-m),new nt(g,1-p)]}};function iv(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yr extends Fo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yr(t.radius,t.detail)}}class ec extends Fo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ec(t.radius,t.detail)}}class ko extends _e{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new P,m=new nt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){const g=x*(n+1);for(let p=0;p<n;p++){const b=p+g,S=b,_=b+n+1,L=b+n+2,T=b+1;a.push(S,_,T),a.push(_,L,T)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zo extends _e{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,f=new P,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const b=[],S=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){const T=L/e;u.x=-t*Math.cos(i+T*s)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(i+T*s)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+_,1-S),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const S=h[p][b+1],_=h[p][b],L=h[p+1][b],T=h[p+1][b+1];(p!==0||o>0)&&d.push(S,_,T),(p!==n-1||l<Math.PI)&&d.push(_,L,T)}this.setIndex(d),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class sv extends Re{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class xr extends _n{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rn extends xr{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class vn extends _n{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function to(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function rv(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ov(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function kh(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Pf(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class Mr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class av extends Mr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sc:s=t,a=2*e-n;break;case wc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:o=t,l=2*n-e;break;case wc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let L=0;L!==a;++L)s[L]=p*o[h+L]+b*o[c+L]+S*o[l+L]+_*o[u+L];return s}}class lv extends Mr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}}class cv extends Mr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Cn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new av(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case fr:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&rv(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vo,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=fr;class Ls extends Cn{constructor(t,e,n){super(t,e,n)}}Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=ur;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Lf extends Cn{}Lf.prototype.ValueTypeName="color";class Ss extends Cn{}Ss.prototype.ValueTypeName="number";class hv extends Mr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Pe.slerpFlat(s,0,o,c-a,o,c,l);return s}}class ws extends Cn{InterpolantFactoryMethodLinear(t){return new hv(this.times,this.values,this.getValueSize(),t)}}ws.prototype.ValueTypeName="quaternion";ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends Cn{constructor(t,e,n){super(t,e,n)}}Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=ur;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class Ts extends Cn{}Ts.prototype.ValueTypeName="vector";class uv{constructor(t="",e=-1,n=[],i=Pd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=an(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(dv(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(Cn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=ov(l);l=kh(l,1,h),c=kh(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Ss(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,x){if(d.length!==0){const g=[],p=[];Pf(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(const x in d){const g=[],p=[];for(let b=0;b!==f[m].morphTargets.length;++b){const S=f[m];g.push(S.time),p.push(S.morphTarget===x?1:0)}i.push(new Ss(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(Ts,d+".position",f,"pos",i),n(ws,d+".quaternion",f,"rot",i),n(Ts,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function fv(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ss;case"vector":case"vector2":case"vector3":case"vector4":return Ts;case"color":return Lf;case"quaternion":return ws;case"bool":case"boolean":return Ls;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function dv(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=fv(r.type);if(r.times===void 0){const e=[],n=[];Pf(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const pi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class pv{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const mv=new pv;class Ds{constructor(t){this.manager=t!==void 0?t:mv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";const On={};class gv extends Error{constructor(t,e){super(t),this.response=e}}class If extends Ds{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=pi.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(On[t]!==void 0){On[t].push({onLoad:e,onProgress:n,onError:i});return}On[t]=[],On[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=On[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let x=0;const g=new ReadableStream({start(p){b();function b(){u.read().then(({done:S,value:_})=>{if(S)p.close();else{x+=_.byteLength;const L=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,M=h.length;T<M;T++){const A=h[T];A.onProgress&&A.onProgress(L)}p.enqueue(_),b()}},S=>{p.error(S)})}}});return new Response(g)}else throw new gv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{pi.add(t,c);const h=On[t];delete On[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=On[t];if(h===void 0)throw this.manager.itemError(t),c;delete On[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class xv extends Ds{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=pi.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=dr("img");function l(){h(),pi.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class _v extends Ds{constructor(t){super(t)}load(t,e,n,i){const s=new Se,o=new xv(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Bo extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vv extends Bo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ba=new St,zh=new P,Bh=new P;class nc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(zh),Bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bh),e.updateMatrixWorld(),ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class yv extends nc{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ys*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Mv extends Bo{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new yv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Hh=new St,Ws=new P,Sa=new P;class bv extends nc{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),Sa.copy(n.position),Sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sa),n.updateMatrixWorld(),i.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Hh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hh)}}class Df extends Bo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sv extends nc{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nf extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Sv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lr{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class wv extends Ds{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=pi.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),pi.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});pi.add(t,l),s.manager.itemStart(t)}}class Tv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Vh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Vh(){return performance.now()}const ic="\\[\\]\\.:\\/",Ev=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",Av="[^"+ic.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",sc),Cv=/(WCOD+)?/.source.replace("WCOD",Av),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),Iv=new RegExp("^"+Rv+Cv+Pv+Lv+"$"),Dv=["material","materials","bones","map"];class Nv{constructor(t,e,n){const i=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class oe{constructor(t,e,n){this.path=e,this.parsedPath=n||oe.parseTrackName(e),this.node=oe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new oe.Composite(t,e,n):new oe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ev,"")}static parseTrackName(t){const e=Iv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Dv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=oe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}oe.Composite=Nv;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);const eo=1/120,ae={blocks:7,block:26,road:9,walk:1.6};ae.cell=ae.block+ae.road;ae.half=ae.blocks*ae.cell/2;ae.bound=ae.half+ae.road*.5-1;const Je={baseRadius:.8,radiusGrowth:1.085,basePower:8,powerGrowth:1.22,xpBase:30,xpGrowth:1.45,accel:40,baseSpeed:12,dashSpeed:34,dashTime:.35,dashCooldown:1.6,dashMult:2.5},Li={baseTime:60,comboWindow:1.6,cashRate:1,bossHp:6e3},Sn={stars:[35,200,700,1900,4800],cops:[0,2,3,5,6,8],vans:[0,0,1,1,2,3],tanks:[0,0,0,1,2,3],helis:[0,0,1,1,2,3],cop:{hp:14,dmg:8,speed:15.5,accel:30,r:1.05,value:25},van:{hp:45,dmg:14,speed:13,accel:22,r:1.25,value:60},tank:{hp:220,dmg:0,speed:5.5,accel:8,r:2.2,value:300,fireEvery:3.4,range:48},shell:{warn:1.15,radius:4.6,dmg:24},heli:{hp:70,dmg:10,speed:17,accel:16,r:1.9,value:150,fireEvery:3.2,range:44}},Di={base:100,perLevel:25,regen:2,regenDelay:4.5,iframes:.6},pn={max:100,time:7,idleDecay:9,power:4,speed:1.35,size:1.3},wa=r=>Je.baseRadius*Math.pow(Je.radiusGrowth,r-1),Gh=r=>Je.basePower*Math.pow(Je.powerGrowth,r-1),Wh=r=>Je.xpBase*Math.pow(Je.xpGrowth,r-1),Uv=[{id:"start",icon:"start",name:"Bigger Start",base:320,growth:1.62,max:30,eff:r=>`Start LV ${1+r}`},{id:"speed",icon:"speed",name:"Speed",base:280,growth:1.7,max:20,eff:r=>`+${r*7}% speed`},{id:"time",icon:"time",name:"More Time",base:400,growth:1.85,max:12,eff:r=>`${Li.baseTime+r*5}s rounds`},{id:"cash",icon:"cash",name:"Cash Bonus",base:560,growth:1.9,max:20,eff:r=>`+${r*15}% cash`},{id:"dash",icon:"dash",name:"Ram Power",base:480,growth:1.8,max:20,eff:r=>`x${(Je.dashMult*(1+.15*r)).toFixed(1)} dash dmg`},{id:"armor",icon:"armor",name:"Armor",base:300,growth:1.7,max:20,eff:r=>`${Di.base+Di.perLevel*r} armor`}],Uf=(r,t)=>Math.round(r.base*6*Math.pow(r.growth,t));function Xh(r){return{startLevel:1+r.start,speedMult:1+.07*r.speed,roundTime:Li.baseTime+5*r.time,cashMult:1+.15*r.cash,dashMult:Je.dashMult*(1+.15*r.dash),dashCooldown:Je.dashCooldown*Math.pow(.94,r.dash),maxHp:Di.base+Di.perLevel*(r.armor||0)}}function rc(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const le=(r,t,e)=>r<t?t:r>e?e:r,Ni=(r,t)=>1-Math.exp(-r*t),q=(r,t)=>r+Math.random()*(t-r),kn=(r,t=Math.random)=>r[Math.floor(t()*r.length)];function We(r){return r=Math.floor(r),r<1e4?r.toLocaleString("en-US"):r<1e6?(r/1e3).toFixed(r<1e5?1:0)+"K":r<1e9?(r/1e6).toFixed(2)+"M":(r/1e9).toFixed(2)+"B"}const be={uTime:{value:0},uNight:{value:0},uLitFrac:{value:.12},uGlassDim:{value:1},uGlow:{value:1},uReflLow:{value:new lt(15004415)},uReflTop:{value:new lt(4034534)}},pe=r=>new lt(r),qh={dusk:{top:pe(2043235),mid:pe(11756414),horizon:pe(16754268),sunGlow:pe(16761466),sun:{color:pe(16757611),intensity:2.7,dir:new P(.75,.3,.45)},hemi:{sky:pe(11780334),ground:pe(10123866),intensity:1.25},fog:{color:pe(14256746),near:130,far:420},lit:.4,night:.8,glassDim:.85,glow:1.6,bloom:{strength:.55,radius:.55,threshold:.86},grade:{sat:1.12,contrast:1.07,tint:[1.05,.98,.93],vignette:.38},smoke:[.86,.76,.72]},night:{top:pe(461599),mid:pe(1318986),horizon:pe(3424378),sunGlow:pe(10466559),sun:{color:pe(9348863),intensity:.9,dir:new P(-.5,.6,.35)},hemi:{sky:pe(5926064),ground:pe(3485266),intensity:1.15},fog:{color:pe(1844560),near:100,far:340},lit:.55,night:1,glassDim:.45,glow:2.2,bloom:{strength:.7,radius:.55,threshold:.7},grade:{sat:1.15,contrast:1.1,tint:[.96,.98,1.06],vignette:.45},smoke:[.55,.56,.66]},day:{top:pe(4034534),mid:pe(9357823),horizon:pe(15004415),sunGlow:pe(16774102),sun:{color:pe(16773334),intensity:2.5,dir:new P(.45,.82,.32)},hemi:{sky:pe(14873343),ground:pe(11904386),intensity:1.35},fog:{color:pe(13625855),near:170,far:430},lit:.12,night:0,glassDim:1,glow:1,bloom:{strength:.35,radius:.4,threshold:.95},grade:{sat:1.08,contrast:1.04,tint:[1,1,1],vignette:.25},smoke:[.92,.9,.88]}};function Fv(r){const t=new Re({side:ke,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new lt},uMid:{value:new lt},uHorizon:{value:new lt},uSunGlow:{value:new lt},uSunDir:{value:new P(0,1,0)}},vertexShader:`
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
      }`}),e=new ee(new zo(1e3,32,16),t);return e.frustumCulled=!1,e.renderOrder=-10,r.add(e),e}function Ov(r,t){const e=qh[t]||qh.dusk;r.skyName=t,r.skyPreset=e;const n=r.sky.material.uniforms;return n.uTop.value.copy(e.top),n.uMid.value.copy(e.mid),n.uHorizon.value.copy(e.horizon),n.uSunGlow.value.copy(e.sunGlow),n.uSunDir.value.copy(e.sun.dir).normalize(),r.scene.background=e.horizon.clone(),r.scene.fog.color.copy(e.fog.color),r.scene.fog.near=e.fog.near,r.scene.fog.far=e.fog.far,r.sun.color.copy(e.sun.color),r.sun.intensity=e.sun.intensity,r.hemi.color.copy(e.hemi.sky),r.hemi.groundColor.copy(e.hemi.ground),r.hemi.intensity=e.hemi.intensity,be.uNight.value=e.night,be.uLitFrac.value=e.lit,be.uGlassDim.value=e.glassDim,be.uGlow.value=e.glow,be.uReflLow.value.copy(e.horizon),be.uReflTop.value.copy(e.mid).lerp(e.top,.5),e}function kv(){const r=new vn({vertexColors:!0,flatShading:!0}),t={uGlowM:{value:1},uFlash:{value:new lt(0,0,0)},uRim:{value:new lt(0,0,0)}};return r.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow;
varying float vGlow;`).replace("#include <color_vertex>",`#include <color_vertex>
vGlow = aGlow;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;
uniform float uGlowM;
uniform vec3 uFlash;
uniform vec3 uRim;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * min(vGlow, 1.0) * uGlowM + uFlash;
float rimK = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
totalEmissiveRadiance += uRim * pow(rimK, 2.2);`)},r.userData.u=t,r}const zv=new P;let Xs=null;function Bv(){if(Xs)return Xs;const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0.06)"),e.addColorStop(.62,"rgba(255,255,255,0.1)"),e.addColorStop(.8,"rgba(255,255,255,0.95)"),e.addColorStop(.9,"rgba(255,255,255,0.3)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Xs=new Zl(r),Xs.colorSpace=Me,Xs}const jn=1.35,Yh=r=>r*r*(3-2*r);class Hv{constructor(t,e,n="mon_",i={}){const s={};for(const[l,c]of Object.entries(e.__pivots))l.startsWith(n)&&(s[l.slice(n.length)]=c);this.armK=i.armSwing??.35,this.color=new lt(i.color||"#ffffff"),this.rimColor=this.color.clone().lerp(new lt(1,1,1),.35),this.mat=kv(),this.u=this.mat.userData.u;const o=(l,c,h)=>{const u=new Ne;s[l]&&(u.position.copy(s[l]),h&&s[h]&&u.position.sub(s[h]));const f=e[n+l];if(f){const d=new ee(f,this.mat);d.castShadow=!0,d.receiveShadow=!0,u.add(d)}return c.add(u),u};this.root=new Ne,this.rig=new Ne,this.root.add(this.rig),this.hips=o("body",this.rig,null),this.head=o("head",this.hips,"body"),this.jaw=o("jaw",this.head,"head"),this.armL=o("arm_l",this.hips,"body"),this.armR=o("arm_r",this.hips,"body"),this.tail1=o("tail1",this.hips,"body"),this.tail2=o("tail2",this.tail1,"tail1"),this.tail3=o("tail3",this.tail2,"tail2"),this.legL=o("leg_l",this.rig,null),this.legR=o("leg_r",this.rig,null),this.hipY=s.body.y,this.legY=this.legL.position.y,this.legLen=s.leg_l.y,this.ring=new ee(new Tn(1,1).rotateX(-Math.PI/2),new ye({map:Bv(),color:this.color,transparent:!0,depthWrite:!1,blending:Kn}));const a=2*1.25*1.5/jn;this.ring.scale.set(a,1,a),this.ring.position.y=.05,this.ring.renderOrder=2,this.root.add(this.ring),t.add(this.root),this.reset()}reset(){this.t=0,this.phase=0,this.lastHalf=0,this.yaw=Math.PI/2,this.runK=0,this.lean=0,this.biteT=0,this.roarT=0,this.roarDur=1,this.flashT=0,this.flashDur=1,this.flashC=[1,.1,.05],this.dead=0,this.breathT=0,this.breathDur=1,this.spinT=0,this.spinDur=1,this.stompT=0,this.stompDur=1,this.pulseT=0,this.rig.rotation.set(0,0,0),this.rig.position.set(0,0,0)}bite(){this.roarT<=0&&this.biteT<=.05&&(this.biteT=.24)}roar(t=1){this.roarT=this.roarDur=t}flash(t,e,n,i=.35){this.flashC=[t,e,n],this.flashT=this.flashDur=i}breath(t){this.breathT=this.breathDur=t}spin(t){this.spinT=this.spinDur=t}stomp(t){this.stompT=this.stompDur=t}pulse(t){this.pulseT=t}fall(){this.dead||(this.dead=.001)}foot(t,e=zv){return this.root.updateMatrixWorld(!0),(t==="l"?this.legL:this.legR).localToWorld(e.set(.25,-this.legLen+.05,0))}update(t,e,n,i,s,o,a,l,c){this.t+=t;const h=this.root;h.position.set(e,0,n),o*=jn,h.scale.setScalar(o);const u=this.u;this.flashT>0&&(this.flashT=Math.max(0,this.flashT-t));const f=this.flashT/this.flashDur;u.uFlash.value.setRGB(this.flashC[0]*f,this.flashC[1]*f,this.flashC[2]*f),this.pulseT>0&&(this.pulseT=Math.max(0,this.pulseT-t));const d=(l?2.4+Math.sin(this.t*14)*.7:a?1.9:1)+this.pulseT*4;u.uGlowM.value=be.uGlow.value*.9*d;const m=be.uNight.value;if(u.uRim.value.copy(this.rimColor).multiplyScalar((.24+m*.5)*(a?1.5:1)),this.ring.material.opacity=(.55+m*.45)*(a?1.4:1)*(.9+Math.sin(this.t*4)*.1),this.ring.visible=!this.dead,this.dead){this.dead=Math.min(1,this.dead+t/.7);const Q=this.dead*this.dead;this.rig.rotation.x=Q*1.45,this.rig.position.y=-Q*.15,this.jaw.rotation.z=-.6*Yh(this.dead);return}const x=Math.hypot(i,s);if(x>.6){const Q=Math.atan2(-s,i),pt=Math.atan2(Math.sin(Q-this.yaw),Math.cos(Q-this.yaw));this.yaw+=pt*Ni(a?18:9,t)}let g=0,p=0;if(this.spinT>0){this.spinT=Math.max(0,this.spinT-t);const Q=1-this.spinT/this.spinDur;p=Yh(Q)*Math.PI*2,g=Math.sin(Math.PI*Q)}h.rotation.y=this.yaw+p;let b=0,S=0;if(this.stompT>0){this.stompT=Math.max(0,this.stompT-t);const Q=1-this.stompT/this.stompDur;Q<.68?b=Math.sin(Q/.68*Math.PI):S=Math.sin((Q-.68)/.32*Math.PI)}let _=0;if(this.breathT>0){this.breathT=Math.max(0,this.breathT-t);const Q=1-this.breathT/this.breathDur;_=Math.min(1,Q/.12,this.breathT/.12)}const L=x/Math.max(o,.01);this.runK+=(Math.min(1,L/4)-this.runK)*Ni(8,t);const T=this.runK,M=2.6+L*.25;this.phase+=L/M*Math.PI*2*t;const A=Math.floor(this.phase/Math.PI);A!==this.lastHalf&&(this.lastHalf=A,T>.25&&c&&c(A%2===0?"r":"l",T));const v=Math.sin(this.phase),y=Math.cos(this.phase),R=.5*T+(a?.18:0),N=v*R;this.legL.rotation.z=N+b*.45,this.legR.rotation.z=-N+b*.3,this.rig.position.y=-this.legLen*(1-Math.cos(N))+b*.55-S*.06,this.legL.position.y=this.legY+Math.max(0,y)*.16*T,this.legR.position.y=this.legY+Math.max(0,-y)*.16*T;let D=0,U=0;if(this.biteT>0&&(this.biteT=Math.max(0,this.biteT-t),D=Math.sin(Math.PI*(1-this.biteT/.24))*.5),this.roarT>0){this.roarT=Math.max(0,this.roarT-t);const Q=1-this.roarT/this.roarDur;U=Math.min(1,Q/.15,this.roarT/.25),D=Math.max(D,U*(.8+Math.sin(this.t*40)*.05))}D=Math.max(D,_*(.72+Math.sin(this.t*50)*.04)),this.jaw.rotation.z=-D;const H=.1*T+(a?.42:0)-U*.22+_*.14+S*.2;this.lean+=(H-this.lean)*Ni(a?14:7,t);const z=1-T;this.hips.rotation.z=-this.lean,this.hips.rotation.x=v*.07*T,this.hips.position.y=this.hipY+Math.sin(this.t*2.2)*.012*z+Math.abs(y)*.03*T,this.head.rotation.z=this.lean*.45+U*.38+Math.sin(this.phase*2)*.03*T-_*.3,this.head.rotation.y=Math.sin(this.t*.7)*.18*z*(1-_)+Math.sin(this.t*18)*.05*_,this.head.rotation.x=Math.sin(this.t*31)*.04*U;const X=v*this.armK*T,B=U*.9-(a?.5:0)+b*.7-S*.4+g*.5;this.armL.rotation.z=-X+B,this.armR.rotation.z=X+B;const Z=this.t;this.tail1.rotation.y=Math.sin(this.phase)*.14*T+Math.sin(Z*1.4)*.08*z,this.tail2.rotation.y=Math.sin(this.phase-.7)*.2*T+Math.sin(Z*1.4-.6)*.12*z,this.tail3.rotation.y=Math.sin(this.phase-1.4)*.26*T+Math.sin(Z*1.4-1.2)*.16*z,this.tail1.rotation.z=-(.1*T+(a?.12:0))+this.lean*.35,this.tail2.rotation.z=-.05*T,this.tail1.rotation.y+=g*.5,this.tail2.rotation.y+=g*.45,this.tail3.rotation.y+=g*.4,this.tail1.rotation.z-=g*.25}}const Qi=new St,ts=new Pe,no=new P,io=new P,Vv=new P(0,1,0),jh=new St().makeScale(0,0,0),$h=["cop","van","tank","heli"],Kh=new Ye;class qs{constructor(t,e,n,i,s){if(this.mesh=new qe(e,n,i),this.mesh.instanceMatrix.setUsage(on),this.mesh.instanceColor=new Xe(new Float32Array(i*3).fill(1),3),s){const o=new lt(s);for(let a=0;a<i;a++)this.mesh.instanceColor.setXYZ(a,o.r,o.g,o.b)}this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=i;for(let o=0;o<i;o++)this.mesh.setMatrixAt(o,jh);t.add(this.mesh),this.free=Array.from({length:i},(o,a)=>i-1-a)}take(){return this.free.length?this.free.pop():-1}give(t){this.mesh.setMatrixAt(t,jh),this.free.push(t),this.mesh.instanceMatrix.needsUpdate=!0}}class Gv{constructor(t,e,n){this.pools={cop:new qs(t,e.car_police,n,10),van:new qs(t,e.car_van,n,4,2372715),tank:new qs(t,e.enemy_tank,n,4),heli:new qs(t,e.enemy_heli,n,4)},this.rotors=new qs(t,e.enemy_heli_rotor,n,4),this.shots=[];const i=new Uo(1,1,18,1,!0).translate(0,-.5,0).rotateX(-Math.PI/2),s=new ye({color:16774095,transparent:!0,opacity:.13,blending:Kn,depthWrite:!1,side:sn}),o=new ye({color:16774095,transparent:!0,opacity:.3,blending:Kn,depthWrite:!1}),a=new wo(1,24).rotateX(-Math.PI/2);this.beams=[];for(let h=0;h<4;h++){const u=new ee(i,s),f=new ee(a,o);u.visible=f.visible=!1,u.renderOrder=f.renderOrder=4,u.frustumCulled=f.frustumCulled=!1,t.add(u,f),this.beams.push({beam:u,spot:f})}this.list=[],this.warns=[];const l=new ko(.86,1,40).rotateX(-Math.PI/2),c=new wo(1,40).rotateX(-Math.PI/2);for(let h=0;h<10;h++){const u=new ee(l,new ye({color:16722458,transparent:!0,opacity:.9,depthWrite:!1})),f=new ee(c,new ye({color:16722458,transparent:!0,opacity:.32,depthWrite:!1}));u.visible=f.visible=!1,u.renderOrder=f.renderOrder=3,t.add(u,f),this.warns.push({ring:u,disc:f,on:!1,t:0,T:1,x:0,z:0,r:1})}this.spawnT=0}reset(){for(const t of this.list)this.pools[t.type].give(t.i),t.type==="heli"&&this.rotors.give(t.i);this.shots.length=0,this.list=[];for(const t of this.warns)t.on=!1,t.ring.visible=t.disc.visible=!1;this.spawnT=2}count(t){let e=0;for(const n of this.list)n.type===t&&!n.dead&&e++;return e}spawn(t,e,n=1){const i=this.pools[t].take();if(i<0)return;const{cell:s,half:o,bound:a}=ae;let l=0,c=0;for(let f=0;f<16;f++){const d=Math.random()*Math.PI*2,m=q(45,65);if(l=e.x+Math.cos(d)*m,c=e.z+Math.sin(d)*m,Math.random()<.5?l=Math.round((l+o)/s)*s-o:c=Math.round((c+o)/s)*s-o,Math.abs(l)<a-2&&Math.abs(c)<a-2)break}l=le(l,-a+2,a-2),c=le(c,-a+2,a-2);const h=Sn[t],u=h.hp*n;this.list.push({type:t,i,x:l,z:c,vx:0,vz:0,yaw:0,hp:u,max:u,r:h.r,cool:.5,fireT:q(1.5,3),stuck:0,dead:!1,alt:14,orb:Math.random()*Math.PI*2,odir:Math.random()<.5?-1:1,rot:0,tilt:0})}kill(t){t.dead||(t.dead=!0,this.pools[t.type].give(t.i),t.type==="heli"&&this.rotors.give(t.i))}update(t,e){const n=e.ball;if(e.state==="play"&&(this.spawnT-=t,this.spawnT<=0)){this.spawnT=1.1;for(const i of $h)if(!(i==="heli"&&!e.world.cityDef.heli)&&this.count(i)<Sn[i+"s"][e.stars]){this.spawn(i,n,e.chaos.threatHp());break}}for(const i of this.list){if(i.dead)continue;if(i.type==="heli"){this.updateHeli(i,t,e);continue}const s=Sn[i.type],o=n.x+n.vx*.45,a=n.z+n.vz*.45,l=o-i.x,c=a-i.z,h=Math.hypot(l,c)||1,u=l/h,f=c/h;let d=e.state==="play"?s.speed:0;i.stun>0&&(i.stun-=t,d=0),i.type==="tank"&&h<20&&(d=0);const m=u*d-i.vx,x=f*d-i.vz,g=Math.hypot(m,x),p=s.accel*t;g>p?(i.vx+=m/g*p,i.vz+=x/g*p):(i.vx+=m,i.vz+=x),i.x+=i.vx*t,i.z+=i.vz*t,this.collideBuildings(i,e.world),i.x=le(i.x,-ae.bound,ae.bound),i.z=le(i.z,-ae.bound,ae.bound);const b=Math.hypot(i.vx,i.vz);if(i.stun>0?i.yaw+=t*9:i.type==="tank"&&b<1?i.yaw=Math.atan2(-f,u):b>.5&&(i.yaw=Math.atan2(-i.vz,i.vx)),i.cool-=t,i.type!=="tank"&&!(i.stun>0)&&b<2.5&&h>14&&e.state==="play"){if(i.stuck+=t,i.stuck>2.5){this.kill(i);continue}}else i.stuck=0;i.type==="tank"&&e.state==="play"&&!(i.stun>0)&&(i.fireT-=t,i.fireT<=0&&h<s.range&&(i.fireT=s.fireEvery,this.fire(n,e)))}for(let i=0;i<this.list.length;i++){const s=this.list[i];if(!s.dead)for(let o=i+1;o<this.list.length;o++){const a=this.list[o];if(a.dead)continue;const l=a.x-s.x,c=a.z-s.z,h=s.r+a.r,u=l*l+c*c;if(u<h*h&&u>1e-6){const f=Math.sqrt(u),d=(h-f)/2;s.x-=l/f*d,s.z-=c/f*d,a.x+=l/f*d,a.z+=c/f*d}}}for(const i of this.list)i.dead||this.write(i);this.updateBeams(t,e),this.list=this.list.filter(i=>!i.dead);for(const i of $h)this.pools[i].mesh.instanceMatrix.needsUpdate=!0;this.rotors.mesh.instanceMatrix.needsUpdate=!0;for(let i=this.shots.length-1;i>=0;i--){const s=this.shots[i];s.t+=t;const o=Math.min(1,s.t/s.T),a=s.x0+(s.x1-s.x0)*o,l=s.z0+(s.z1-s.z0)*o,c=s.y0*(1-o)+.5*o+Math.sin(Math.PI*o)*3;e.world.fire.spawn(a,c,l,.45,q(-.5,.5),q(0,1),q(-.5,.5),1,.3,[1.6,.7,.2]),o>=1&&this.shots.splice(i,1)}for(const i of this.warns){if(!i.on)continue;i.t+=t;const s=Math.min(1,i.t/i.T);i.disc.scale.setScalar(Math.max(.01,i.r*s)),i.ring.material.opacity=.55+.45*Math.abs(Math.sin(i.t*14)),s>=1&&(i.on=!1,i.ring.visible=i.disc.visible=!1,e.chaos.shellHit(i.x,i.z,i.r))}}fire(t,e,n=!1){const i=this.warns.find(o=>!o.on);if(!i)return null;const s=Sn.shell.warn;return i.on=!0,i.t=0,i.T=s,i.r=Sn.shell.radius,i.x=t.x+t.vx*s*.7,i.z=t.z+t.vz*s*.7,i.ring.position.set(i.x,.14,i.z),i.disc.position.set(i.x,.12,i.z),i.ring.scale.setScalar(i.r),i.disc.scale.setScalar(.01),i.ring.visible=i.disc.visible=!0,n||e.sound.cannon(),i}updateHeli(t,e,n){const i=n.ball,s=Sn.heli,o=n.state==="play";let a=o?s.speed:0;t.stun>0&&(t.stun-=e,a=0),t.orb+=e*.45*t.odir;const l=16+i.r*2,c=i.x+Math.cos(t.orb)*l,h=i.z+Math.sin(t.orb)*l,u=c-t.x,f=h-t.z,d=Math.hypot(u,f)||1,m=u/d*a*Math.min(1,d/6)-t.vx,x=f/d*a*Math.min(1,d/6)-t.vz,g=Math.hypot(m,x),p=s.accel*e,b=g>p?p/g:1;t.vx+=m*b,t.vz+=x*b,t.x=le(t.x+t.vx*e,-ae.bound-20,ae.bound+20),t.z=le(t.z+t.vz*e,-ae.bound-20,ae.bound+20);const S=(i.rVis||i.r)*jn,_=t.stun>0?Math.max(3,S*1.2):Math.max(7,S*2.3);t.alt+=(_-t.alt)*Ni(1.5,e);const L=Math.hypot(i.x-t.x,i.z-t.z);t.yaw=t.stun>0?t.yaw+e*7:Math.atan2(-(i.z-t.z),i.x-t.x);const T=Math.hypot(t.vx,t.vz);if(t.tilt+=(Math.min(.35,T*.02)-t.tilt)*Ni(3,e),t.rot+=e*32,t.cool-=e,o&&!(t.stun>0)&&(t.fireT-=e,t.fireT<=0&&L<s.range)){t.fireT=s.fireEvery;const M=this.fire(i,n,!0);M&&(this.shots.push({x0:t.x,y0:t.alt-.8,z0:t.z,x1:M.x,z1:M.z,t:0,T:M.T}),n.sound.missile())}}collideBuildings(t,e){const n=e.query(t.x,t.z,t.r+.5);for(const i of n){if(i.t!=="b")continue;const s=i.w/2,o=i.d/2,a=le(t.x,i.x-s,i.x+s),l=le(t.z,i.z-o,i.z+o);let c=t.x-a,h=t.z-l;const u=c*c+h*h;if(u>=t.r*t.r)continue;let f;if(u>1e-8){const m=Math.sqrt(u);c/=m,h/=m,f=t.r-m}else{const m=s-Math.abs(t.x-i.x),x=o-Math.abs(t.z-i.z);m<x?(c=Math.sign(t.x-i.x)||1,h=0,f=m+t.r):(c=0,h=Math.sign(t.z-i.z)||1,f=x+t.r)}t.x+=c*f,t.z+=h*f;const d=t.vx*c+t.vz*h;d<0&&(t.vx-=c*d,t.vz-=h*d)}}updateBeams(t,e){const n=e.ball;let i=0;this.beamT=(this.beamT||0)+t;const s=this.beamT;for(const o of this.list){if(o.dead||o.type!=="heli"||i>=this.beams.length)continue;const{beam:a,spot:l}=this.beams[i++],c=o.x+Math.cos(-o.yaw)*1.2,h=o.z+Math.sin(-o.yaw)*1.2,u=o.alt-.8,f=n.x+Math.sin(s*1.7+o.i)*n.r*.6,d=n.z+Math.cos(s*1.3+o.i)*n.r*.6,m=Math.hypot(f-c,u,d-h),x=Math.max(1.6,n.r*.9);a.position.set(c,u,h),a.scale.set(x,x,m),a.lookAt(f,0,d),a.visible=!(o.stun>0),l.position.set(f,.07,d),l.scale.setScalar(x*1.1),l.visible=a.visible}for(;i<this.beams.length;i++)this.beams[i].beam.visible=this.beams[i].spot.visible=!1}write(t){if(t.type==="heli"){ts.setFromEuler(Kh.set(0,t.yaw,-t.tilt,"YXZ")),Qi.compose(no.set(t.x,t.alt,t.z),ts,io.set(1,1,1)),this.pools.heli.mesh.setMatrixAt(t.i,Qi),ts.setFromEuler(Kh.set(0,t.rot,0)),Qi.compose(no.set(t.x,t.alt+1.05,t.z),ts,io.set(1,1,1)),this.rotors.mesh.setMatrixAt(t.i,Qi);return}no.set(t.x,0,t.z),ts.setFromAxisAngle(Vv,t.yaw),io.setScalar(1),Qi.compose(no,ts,io),this.pools[t.type].mesh.setMatrixAt(t.i,Qi)}}const Wv=["","POLICE ARE COMING","MORE COPS!","SWAT INCOMING","TANKS DEPLOYED!","THE ARMY IS HERE!"];class Xv{constructor(t){this.g=t,this.enemies=new Gv(t.scene,t.world.geos,t.world.kitMat),t.world.onFallImpact=(e,n,i)=>this.fallImpact(e,n,i),this.booms=[],this.hp=100,this.maxHp=100,this.rage=0,this.rampageT=0,this.rampageDur=pn.time}reset(){const t=this.g;this.enemies.reset(),this.maxHp=t.stats.maxHp,this.hp=this.maxHp,this.heat=0,this.stars=0,this.rage=0,this.iframes=0,this.calm=99,this.booms.length=0,this.cops=0,this.wrecked=!1,this.sirenT=0,this.fastStats={...t.stats,speedMult:t.stats.speedMult*pn.speed},this.rampages=0,this.rageCool=0,t.stars=0,t.ui.stars(0),this.endRampage(),this.rageCool=0}threatHp(){return Math.max(1,Math.pow(this.g.ball.power/8,.8))}threatDmg(){const t=this.g.save.rounds,e=t<2?.6:t<3?.8:1;return(1+.035*(this.g.ball.level-1)+.1*this.stars)*e}get rampaging(){return this.rampageT>0}stepStats(){return this.rampaging?this.fastStats:this.g.stats}step(t){const e=this.g,n=e.ball;this.rampageT>0?(this.rampageT-=t,this.rage=pn.max*Math.max(0,Math.min(1,this.rampageT/this.rampageDur)),Math.random()<.7&&e.world.fire.spawn(n.x-n.vx*.03,n.r*.6,n.z-n.vz*.03,n.r*.42,0,.6,0,1,.35,[2.4,1,.3]),this.rampageT<=0&&this.endRampage()):this.rage>0&&e.time-e.lastSmash>1.5&&(this.rage=Math.max(0,this.rage-pn.idleDecay*t)),this.iframes-=t,this.rageCool>0&&(this.rageCool-=t),this.calm+=t,e.state==="play"&&this.calm>Di.regenDelay&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+Di.regen*e.skills.regenMult*t)),this.enemies.update(t,e),(e.state==="play"||e.state==="end")&&this.collideEnemies();for(let i=this.booms.length-1;i>=0;i--){const s=this.booms[i];s.t-=t,s.t<=0&&(this.booms.splice(i,1),this.explode(s.x,s.z,s.r,s.p,s.ballDmg))}this.stars>0&&e.state==="play"&&(this.sirenT-=t,this.sirenT<=0&&(this.sirenT=2.8,e.sound.siren()))}onReward(t){const e=this.g;this.heat+=t;let n=0;for(;n<5&&this.heat>=Sn.stars[n];)n++;if(n>this.stars&&(this.stars=n,e.stars=n,e.ui.stars(n,!0),e.ui.banner("★".repeat(n),Wv[n],!0),e.sound.siren()),!this.rampaging&&this.rageCool<=0){const i=Math.pow(.45,this.rampages);this.rage=Math.min(pn.max,this.rage+(1.5+Math.sqrt(t)*.65)*e.skills.rageMult*i),this.rage>=pn.max&&this.startRampage()}}startRampage(){const t=this.g,e=t.ball;this.rampageDur=pn.time+t.skills.rampageBonus,this.rampages++,this.rampageT=this.rampageDur,e.rampage=!0,e.setRMul(pn.size),t.ui.rampage(!0),t.ui.banner("RAMPAGE!","Unstoppable for 7 seconds",!0),t.sound.rampageStart(),e.monster&&(e.monster.roar(1.2),t.sound.roar(1.3)),t.sound.setTempo(165),t.slowmo=Math.max(t.slowmo,.25),t.rig.kick(1),t.rig.shake(.4),t.world.rings.spawn(e.x,e.z,e.r,e.r*7,16752704,.6)}endRampage(){const t=this.g;this.rampageT>0&&(this.rageCool=10),this.rampageT=0,this.rage=0,t.ball.rampage&&t.ball.setRMul(1),t.ball.rampage=!1,t.ui.rampage(!1),t.sound.setTempo(128)}hurt(t){const e=this.g;t<=0||this.rampaging||this.iframes>0||e.state!=="play"||(this.hp-=t,this.iframes=Di.iframes,this.calm=0,e.ui.hurt(),e.sound.hurt(),e.ball.monster&&e.ball.monster.flash(1,.12,.05,.35),e.rig.shake(.35),this.hp<=0&&(this.hp=0,this.wreck()))}wreck(){const t=this.g,e=t.ball;this.wrecked=!0,e.monster&&e.monster.fall(),t.world.explosion(e.x,e.z,9),t.sound.explode(1),t.rig.shake(1),t.slowmo=1.2,t.ui.banner("WRECKED!","Buy ARMOR to survive longer"),t.endRound("wrecked")}queueBoom(t,e,n,i,s=.12,o=8){this.booms.push({x:t,z:e,r:n,p:i,t:s,ballDmg:o})}explode(t,e,n,i,s=8,o=!0){const a=this.g,l=a.world;l.explosion(t,e,n),a.sound.explode(Math.min(1,n/10)),a.rig.shake(Math.min(.8,.2+n*.04));for(const u of[...l.query(t,e,n+1)])if(u.alive)if(u.t==="b"){const f=le(t,u.x-u.w/2,u.x+u.w/2),d=le(e,u.z-u.d/2,u.z+u.d/2),m=Math.hypot(t-f,e-d);m<=n&&a.applyBuildingDamage(u,i*(1-.5*m/n),f,d,u.x-t,u.z-e)}else Math.hypot(u.x-t,u.z-e)<n+u.r&&a.destroyStatic(u,u.x-t,u.z-e);for(const u of l.cars.list)u.alive&&Math.hypot(u.x-t,u.z-e)<n+u.hw&&a.destroyCar(u,u.x-t,u.z-e,12);for(const u of this.enemies.list)u.dead||Math.hypot(u.x-t,u.z-e)>n+u.r||(u.hp-=i*.6,u.hp<=0&&this.killEnemy(u,u.x-t,u.z-e));const c=a.ball,h=Math.hypot(c.x-t,c.z-e);if(o&&h<n+c.r){this.hurt(s);const u=(1-h/(n+c.r))*16+4;c.vx+=(c.x-t)/(h||1)*u,c.vz+=(c.z-e)/(h||1)*u}}shellHit(t,e,n){this.explode(t,e,n,70,Sn.shell.dmg*this.threatDmg())}fallImpact(t,e,n){const i=this.g,s=i.world,o=s.fallenBox(t,e,n),a=t.kind==="boss";i.sound.explode(a?1:.8),i.rig.shake(a?1:.6),(a||t.h>24)&&(i.slowmo=Math.max(i.slowmo,a?1.4:.4)),i.popText(o.x,3,o.z,a?"MEGA CRUSH!":"TIMBER!",!0);const l=Math.max(60,(a?3e3:t.hp)*.7),c=o.x-o.w/2,h=o.x+o.w/2,u=o.z-o.d/2,f=o.z+o.d/2;for(const d of[...s.query(o.x,o.z,Math.max(o.w,o.d)/2+1)])if(d.alive)if(d.t==="b"){if(d.x+d.w/2<c||d.x-d.w/2>h||d.z+d.d/2<u||d.z-d.d/2>f)continue;i.applyBuildingDamage(d,l,le(d.x,c,h),le(d.z,u,f),e,n)}else{if(d.x<c-d.r||d.x>h+d.r||d.z<u-d.r||d.z>f+d.r)continue;i.destroyStatic(d,e,n)}for(const d of s.cars.list)d.alive&&d.x>c-1&&d.x<h+1&&d.z>u-1&&d.z<f+1&&i.destroyCar(d,e,n,10);for(const d of this.enemies.list)!d.dead&&d.x>c-d.r&&d.x<h+d.r&&d.z>u-d.r&&d.z<f+d.r&&this.killEnemy(d,e,n)}collideEnemies(){const t=this.g,e=t.ball;for(const n of this.enemies.list){if(n.dead)continue;const i=e.x-n.x,s=e.z-n.z,o=e.r+n.r,a=i*i+s*s;if(a>=o*o)continue;const l=Math.sqrt(a)||1,c=i/l,h=s/l;if(this.rampaging){this.killEnemy(n,-c,-h);continue}if(n.cool<=0){const f=-((e.vx-n.vx)*c+(e.vz-n.vz)*h),d=t.damage(Math.max(f,4));if(d>=n.hp){this.killEnemy(n,-c,-h);continue}n.hp-=d,n.cool=.9,this.hurt(Sn[n.type].dmg*this.threatDmg()),t.sound.clank(),t.world.spark(n.x+c*n.r,.8,n.z+h*n.r,6,.7),e.vx+=c*11,e.vz+=h*11,n.vx-=c*9,n.vz-=h*9}const u=o-l;e.x+=c*u*.6,e.z+=h*u*.6,n.x-=c*u*.4,n.z-=h*u*.4}}killEnemy(t,e,n){if(t.dead)return;const i=this.g,s=Sn[t.type];if(this.enemies.kill(t),this.cops++,i.missions.add("cops"),t.type==="heli"){const o=i.world;o.explosion(t.x,t.z,5,t.alt-1.5);for(let a=0;a<10;a++)o.debris.spawn(t.x,t.alt,t.z,(e||0)*6+(Math.random()-.5)*10,Math.random()*6,(n||0)*6+(Math.random()-.5)*10,.6+Math.random()*.8,.3+Math.random()*.4,.5+Math.random()*.6,.12,.17,.3,12);this.queueBoom(t.x,t.z,6,160,.45,0),i.popText(t.x,4,t.z,"CHOPPER DOWN!",!0),i.addTime(1.5)}else if(t.type==="tank")this.queueBoom(t.x,t.z,8,220,.02,0),i.popText(t.x,3,t.z,"TANK DESTROYED!",!0),i.addTime(2);else{const o=t.type==="cop"?"car_police":"car_van";i.world.launchCar({type:o,x:t.x,z:t.z,color:t.type==="van"?2372715:16777215},e||1,n||0,16),i.popText(t.x,2,t.z,t.type==="cop"?"COP DOWN!":"SWAT DOWN!",!0),i.sound.boom(.45),i.addTime(.7)}i.rig.shake(.25),i.reward(s.value,t.x,2,t.z,.5)}}const zn=(r,t,e)=>r-t*(e-1),Bn={breath:{kind:"active",icon:"fire",name:"FIRE BREATH",max:5,cd:r=>zn(6,.6,r),desc:r=>r===1?"Torch everything in front of you":`Longer, hotter flames · every ${zn(6,.6,r).toFixed(1)}s`},spin:{kind:"active",icon:"tail",name:"TAIL SPIN",max:5,cd:r=>zn(7,.7,r),desc:r=>r===1?"Whirl your tail, smash all around you":`Wider, harder spin · every ${zn(7,.7,r).toFixed(1)}s`},quake:{kind:"active",icon:"stomp",name:"QUAKE STOMP",max:5,cd:r=>zn(9,.9,r),desc:r=>r===1?"Leap and slam: the shockwave flips cars":`Bigger quake · every ${zn(9,.9,r).toFixed(1)}s`},missiles:{kind:"active",icon:"missile",name:"SPINE MISSILES",max:5,cd:r=>zn(6.5,.6,r),desc:r=>r===1?"Your back spines fire homing missiles":`${1+r} missiles · bigger blasts`},roar:{kind:"active",icon:"roar",name:"THUNDER ROAR",max:5,cd:r=>zn(11,1,r),desc:r=>r===1?"Roar blasts cops away and stuns tanks":`Wider, deadlier roar · every ${zn(11,1,r)}s`},hide:{kind:"passive",icon:"hide",name:"THICK HIDE",max:5,desc:()=>"+25% armor, armor regrows faster"},stride:{kind:"passive",icon:"stride",name:"BIG STRIDES",max:5,desc:()=>"+10% move speed"},horns:{kind:"passive",icon:"horns",name:"RAM HORNS",max:5,desc:()=>"Dash recharges faster, +20% dash damage"},claws:{kind:"passive",icon:"claws",name:"MIGHTY CLAWS",max:5,desc:()=>"+18% smash damage (powers too)"},hunger:{kind:"passive",icon:"hunger",name:"HUNGER",max:5,desc:()=>"Grow 20% faster"},rage:{kind:"passive",icon:"rage",name:"RAGE GLAND",max:3,desc:()=>"Rampage fills 35% faster, lasts +1.5s"},gold:{kind:"passive",icon:"gold",name:"GOLDEN CLAWS",max:5,desc:()=>"+15% cash"}},Zh={snack:{kind:"extra",icon:"snack",name:"SNACK BREAK",desc:()=>"+6 seconds on the clock"},loot:{kind:"extra",icon:"loot",name:"LOOT PILE",desc:()=>"Instant cash bonus"}},so=16,Jh=new St,Qh=new Pe,qv=new P,Yv=new P,jv=new Ye,tu=new St().makeScale(0,0,0),$v=[1.25,.42,.08],eu=[1.5,.85,.22];class Kv{constructor(t){this.g=t;const e=new ye({color:new lt(3.2,1.5,.4)});this.mesh=new qe(new ec(1,0),e,so),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(on),t.scene.add(this.mesh),this.missiles=[],this.reset()}reset(){this.lv={},this.cd={},this.flash={},this.queue=0,this.fx=[],this.breath=null,this.missiles.length=0;for(let t=0;t<so;t++)this.mesh.setMatrixAt(t,tu);this.mesh.instanceMatrix.needsUpdate=!0}level(t){return this.lv[t]||0}get xpMult(){return 1+.2*this.level("hunger")}get powerMult(){return 1+.18*this.level("claws")}get rageMult(){return 1+.35*this.level("rage")}get rampageBonus(){return 1.5*this.level("rage")}get regenMult(){return 1+.4*this.level("hide")}apply(t){return{...t,speedMult:t.speedMult*(1+.1*this.level("stride")),dashMult:t.dashMult*(1+.2*this.level("horns")),dashCooldown:t.dashCooldown*Math.pow(.86,this.level("horns")),cashMult:t.cashMult*(1+.15*this.level("gold")),maxHp:t.maxHp*(1+.25*this.level("hide"))}}offer(){const t=Object.keys(Bn).filter(o=>this.level(o)<Bn[o].max),e=Object.keys(this.lv).filter(o=>Bn[o].kind==="active").length,n=o=>{let a=this.level(o)?1.5:1;return Bn[o].kind==="active"&&(a*=e<2?2.2:e>=3&&!this.level(o)?.5:1),a},i=[],s=t.slice();if(e===0){const o=s.filter(a=>Bn[a].kind==="active");for(let a=0;a<2&&o.length;a++){const l=o.splice(Math.floor(Math.random()*o.length),1)[0];i.push(l),s.splice(s.indexOf(l),1)}}for(;i.length<3&&s.length;){const o=s.reduce((c,h)=>c+n(h),0);let a=Math.random()*o,l=0;for(;l<s.length-1&&(a-=n(s[l]),!(a<=0));l++);i.push(s.splice(l,1)[0])}for(const o of["snack","loot"])i.length<3&&i.push(o);return i.sort(()=>Math.random()-.5).map(o=>this.card(o))}card(t){const e=Bn[t]||Zh[t],n=this.level(t);return{id:t,icon:e.icon,name:e.name,kind:e.kind,lv:n,max:e.max||0,desc:e.desc(n+1)}}take(t){const e=this.g;if(Zh[t]){if(t==="snack")e.addTime(6,!0);else{const n=Math.max(50,Math.round(e.cash*.25));e.cash+=n,e.popText(e.ball.x,e.ball.r*3,e.ball.z,`+$${n}`,!0)}return}this.lv[t]=this.level(t)+1,Bn[t].kind==="active"&&(this.cd[t]=Math.min(this.cd[t]??.5,.5))}hud(){const t=[];for(const e of Object.keys(this.lv)){const n=Bn[e],i=n.kind==="active"?le((this.cd[e]||0)/n.cd(this.lv[e]),0,1):0;t.push({id:e,icon:n.icon,lv:this.lv[e],kind:n.kind,cd:i,flash:this.flash[e]||0})}return t}update(t){const e=this.g;for(const n of Object.keys(this.flash))this.flash[n]=Math.max(0,this.flash[n]-t);for(let n=this.fx.length-1;n>=0;n--){const i=this.fx[n];i.t-=t,i.t<=0&&(this.fx.splice(n,1),(e.state==="play"||e.state==="end")&&i.fn())}if(this.updateBreath(t),this.updateMissiles(t),e.state==="play")for(const n of Object.keys(this.lv)){const i=Bn[n];i.kind==="active"&&(this.cd[n]=(this.cd[n]??0)-t,!(this.cd[n]>0||!this.ready(n))&&(this.cd[n]=i.cd(this.lv[n]),this.flash[n]=.35,this.cast(n,this.lv[n])))}}after(t,e){this.fx.push({t,fn:e})}facing(){const t=this.g.ball,e=t.monster;if(e)return[Math.cos(e.yaw),-Math.sin(e.yaw)];const n=t.speed;return n>.5?[t.vx/n,t.vz/n]:[0,-1]}range(t,e){const n=this.g.ball.r;switch(t){case"breath":return n*(4.5+.7*e)+2;case"spin":return n*(2.4+.35*e)+1;case"quake":return n*(3.2+.6*e)+2;case"missiles":return n*9+14;default:return n*(5+.8*e)+5}}ready(t){const e=this.g,n=e.ball,i=this.lv[t],s=this.range(t,i);if(t==="missiles")return this.targets(1,s).length>0;if(t==="roar"){for(const o of e.chaos.enemies.list)if(!o.dead&&Math.hypot(o.x-n.x,o.z-n.z)<s)return!0;return this.anyIn(n.x,n.z,s*.55)}if(t==="breath"){const[o,a]=this.facing();return this.anyIn(n.x+o*n.r*.5,n.z+a*n.r*.5,s,[o,a,.82])}return this.anyIn(n.x,n.z,t==="quake"?s*.8:s)}anyIn(t,e,n,i=null){const s=this.g,o=(a,l,c)=>!i||c<1||(a*i[0]+l*i[1])/c>=i[2];for(const a of s.world.query(t,e,n)){const l=a.t==="b"?le(t,a.x-a.w/2,a.x+a.w/2):a.x,c=a.t==="b"?le(e,a.z-a.d/2,a.z+a.d/2):a.z,h=Math.hypot(l-t,c-e);if(h<n&&o(l-t,c-e,h))return!0}for(const a of s.world.cars.list){if(!a.alive)continue;const l=Math.hypot(a.x-t,a.z-e);if(l<n&&o(a.x-t,a.z-e,l))return!0}for(const a of s.chaos.enemies.list){if(a.dead)continue;const l=Math.hypot(a.x-t,a.z-e);if(l<n&&o(a.x-t,a.z-e,l))return!0}return!1}hitArea(t,e,n,i,s={}){const o=this.g,a=o.world,l=s.edge??.3,c=s.cone,h=(u,f,d)=>!c||d<1||(u*c[0]+f*c[1])/d>=c[2];for(const u of[...a.query(t,e,n+1)])if(u.alive)if(u.t==="b"){const f=le(t,u.x-u.w/2,u.x+u.w/2),d=le(e,u.z-u.d/2,u.z+u.d/2),m=Math.hypot(f-t,d-e);if(m>n||!h(f-t,d-e,m))continue;const x=u.kind==="boss"?.25:1;o.applyBuildingDamage(u,i*x*(1-l*m/n),f,d,u.x-t,u.z-e)}else{const f=Math.hypot(u.x-t,u.z-e);if(f>n+u.r||!h(u.x-t,u.z-e,f))continue;o.destroyStatic(u,u.x-t,u.z-e)}for(const u of a.cars.list){if(!u.alive)continue;const f=Math.hypot(u.x-t,u.z-e);f>n+u.hw||!h(u.x-t,u.z-e,f)||o.destroyCar(u,u.x-t||1,u.z-e,s.carSpeed??12)}if(s.enemyMul!==0)for(const u of o.chaos.enemies.list){if(u.dead)continue;const f=u.x-t,d=u.z-e,m=Math.hypot(f,d)||1;if(!(m>n+u.r||!h(f,d,m))){if(u.hp-=i*(s.enemyMul??1)*(1-l*Math.min(1,m/n)),u.hp<=0){o.chaos.killEnemy(u,f/m,d/m);continue}s.knock&&(u.vx+=f/m*s.knock,u.vz+=d/m*s.knock),s.stun&&(u.stun=Math.max(u.stun||0,s.stun))}}}cast(t,e){const n=this.g,i=n.ball,s=n.world,o=i.monster,a=i.power*this.powerMult*(n.stats.powerMult||1),l=this.range(t,e);if(t==="breath")this.breath={t:0,T:.75,R:l,dmg:a*(.55+.2*e),next:.1},o&&o.breath(.75),n.sound.breath();else if(t==="spin")o&&o.spin(.5),n.sound.whoosh(),this.after(.22,()=>{s.rings.spawn(i.x,i.z,i.r,l*1.15,16773832,.4);for(let c=0;c<12;c++){const h=c/12*Math.PI*2;s.puffs.spawn(i.x+Math.cos(h)*l*.7,.4,i.z+Math.sin(h)*l*.7,i.r*.5,Math.cos(h)*4,.8,Math.sin(h)*4,.9,.6)}this.hitArea(i.x,i.z,l,a*(1.3+.45*e),{edge:.2,carSpeed:16,enemyMul:1.2,knock:10}),n.rig.shake(.3),n.sound.boom(.5)});else if(t==="quake")o&&o.stomp(.5),this.after(.34,()=>{s.rings.spawn(i.x,i.z,i.r*.6,l*1.2,16765834,.6),s.rings.spawn(i.x,i.z,i.r*.3,l*.75,16777215,.35);for(let c=0;c<18;c++){const h=c/18*Math.PI*2,u=q(.6,1);s.puffs.spawn(i.x+Math.cos(h)*i.r*1.2,.3,i.z+Math.sin(h)*i.r*1.2,i.r*.7*u,Math.cos(h)*l*.9,1.2,Math.sin(h)*l*.9,.88,.8)}this.hitArea(i.x,i.z,l,a*(1.2+.4*e),{edge:.5,carSpeed:20,enemyMul:1,knock:14}),n.rig.shake(.75),n.rig.kick(.4),n.hitstop=Math.max(n.hitstop,.05),n.sound.boom(1),n.sound.stomp(1)});else if(t==="missiles"){const c=1+e,h=this.targets(c,l);o&&o.pulse(.6);for(let u=0;u<c&&h.length;u++){const f=h[u%h.length];this.after(u*.09,()=>this.launch(f,e,a))}}else t==="roar"&&(o&&o.roar(.95),n.sound.roar(.9+Math.min(i.r,8)*.06),this.after(.18,()=>{s.rings.spawn(i.x,i.z,i.r,l,10479871,.55),s.rings.spawn(i.x,i.z,i.r*.5,l*.65,16777215,.35),s.spark(i.x,i.r*2,i.z,18,1.4),n.rig.shake(.5);for(const c of n.chaos.enemies.list){if(c.dead)continue;const h=c.x-i.x,u=c.z-i.z,f=Math.hypot(h,u)||1;f>l+c.r||(c.hp-=a*(1.6+.6*e),c.hp<=0?n.chaos.killEnemy(c,h/f,u/f):(c.stun=Math.max(c.stun||0,1.5+.3*e),c.vx+=h/f*16,c.vz+=u/f*16))}this.hitArea(i.x,i.z,l*.6,a*(.4+.15*e),{edge:.6,carSpeed:14,enemyMul:0})}))}updateBreath(t){const e=this.breath;if(!e)return;const n=this.g,i=n.ball;if(e.t+=t,e.t>=e.T||n.state==="results"){this.breath=null;return}const[s,o]=this.facing(),a=i.rVis*jn,l=i.x+s*1.25*a,c=i.z+o*1.25*a,h=2.25*a,u=.42,f=e.R/u;for(let d=0;d<7;d++){const m=q(-.38,.38),x=Math.cos(m),g=Math.sin(m),p=s*x-o*g,b=o*x+s*g,S=q(.75,1.05);n.world.fire.spawn(l,h,c,a*q(.13,.24),p*f*S,-h/u*q(.55,.9),b*f*S,1,u*q(.8,1.1),d%4?$v:eu)}Math.random()<.5&&n.world.puffs.spawn(l+s*e.R*.6,1,c+o*e.R*.6,a*.5,s*2,2.5,o*2,.4,1.1,[.3,.27,.26]),e.t>=e.next&&(e.next+=.18,this.hitArea(i.x+s*i.r*.5,i.z+o*i.r*.5,e.R,e.dmg,{cone:[s,o,.82],edge:.3,carSpeed:10,enemyMul:.8}))}targets(t,e){const n=this.g,i=n.ball,s=i.r*2.2+2,o=[],a=(c,h)=>{const u=Math.hypot(c-i.x,h-i.z);return u>s&&u<e?u:-1},l=[];for(const c of n.chaos.enemies.list){if(c.dead)continue;const h=a(c.x,c.z);h>0&&l.push([h,{obj:c,enemy:!0}])}l.sort((c,h)=>c[0]-h[0]);for(const[,c]of l)o.length<t&&o.push(c);if(o.length<t){const c=[];for(const h of n.world.query(i.x,i.z,e)){if(h.t!=="b"||h.kind==="boss")continue;const u=a(h.x,h.z);u>0&&c.push([u,{obj:h}])}c.sort((h,u)=>h[0]-u[0]);for(const[,h]of c)o.length<t&&o.push(h)}if(o.length<t)for(const c of n.world.cars.list){if(o.length>=t)break;c.alive&&a(c.x,c.z)>0&&o.push({obj:c})}return o}launch(t,e,n){const i=this.g,s=i.ball;if(this.missiles.length>=so)return;const[o,a]=this.facing(),l=s.rVis*jn,c=s.x-o*.4*l+q(-.3,.3)*l,h=s.z-a*.4*l+q(-.3,.3)*l,u=Math.hypot(t.obj.x-c,t.obj.z-h);this.missiles.push({t:0,T:.55+u/50,sx:c,sy:2.4*l,sz:h,tx:t.obj.x,tz:t.obj.z,obj:t.obj,enemy:!!t.enemy,h:2+u*.22+l*.5,blast:s.r*(1.1+.1*e)+1.5,dmg:n*(1.4+.3*e),size:.16*l+.18,spin:q(0,6)}),i.sound.missile()}updateMissiles(t){const e=this.g,n=this.missiles;for(let i=n.length-1;i>=0;i--){const s=n[i];s.t+=t,s.enemy&&!s.obj.dead&&(s.tx=s.obj.x,s.tz=s.obj.z);const o=Math.min(1,s.t/s.T),a=(s.sx+s.tx)/2,l=(s.sz+s.tz)/2,c=Math.max(s.sy,1)+s.h,h=(1-o)*(1-o),u=2*(1-o)*o,f=o*o,d=h*s.sx+u*a+f*s.tx,m=h*s.sy+u*c+f*1,x=h*s.sz+u*l+f*s.tz;s.x=d,s.y=m,s.z=x,e.world.fire.spawn(d,m,x,s.size*.8,q(-1,1),q(0,1.5),q(-1,1),1,.25,eu),o>=1&&(n.splice(i,1),e.chaos.explode(s.tx,s.tz,s.blast,s.dmg,0,!1))}for(let i=0;i<so;i++){const s=n[i];if(!s){this.mesh.setMatrixAt(i,tu);continue}s.spin+=t*12,Qh.setFromEuler(jv.set(s.spin,s.spin*.7,0)),Jh.compose(qv.set(s.x,s.y,s.z),Qh,Yv.setScalar(s.size)),this.mesh.setMatrixAt(i,Jh)}this.mesh.instanceMatrix.needsUpdate=!0}}const To=[{id:"rex",prefix:"mon_",name:"REX",color:"#3aa357",tag:"Balanced · grows 20% faster",stats:{speed:1,armor:1,power:1,size:1,xp:1.2},start:null,anim:{armSwing:.35},unlock:null},{id:"magma",prefix:"mg_",name:"MAGMA",color:"#ff5a1a",tag:"Starts with FIRE BREATH · burning footprints · tough but slow",stats:{speed:.9,armor:1.4,power:1,size:1.05,xp:1},start:"breath",anim:{armSwing:.3},unlock:{cash:6e4}},{id:"volt",prefix:"vt_",name:"VOLT",color:"#4ff2ff",tag:"Starts with THUNDER ROAR · dashes end in a lightning blast · fast but fragile",stats:{speed:1.2,armor:.8,power:1,size:.95,xp:1,dashCd:.75},start:"roar",anim:{armSwing:.25},unlock:{cash:15e4}},{id:"titan",prefix:"tt_",name:"TITAN",color:"#9aa3ad",tag:"Starts with QUAKE STOMP · huge and hits 30% harder · slow",stats:{speed:.85,armor:1.2,power:1.3,size:1.15,xp:1},start:"quake",anim:{armSwing:.65},unlock:{boss:1}}],nu=r=>To.find(t=>t.id===r)||To[0];function Ff(r,t){return!t.unlock||(r.owned||[]).includes(t.id)?{owned:!0}:t.unlock.cash?{owned:!1,cost:t.unlock.cash,canBuy:r.cash>=t.unlock.cash}:{owned:!1,boss:t.unlock.boss,free:(r.bossKills||0)>=t.unlock.boss}}const Es=[{id:"sunny",name:"SUNNY CITY",seed:7,theme:"classic",icon:"sunny",tag:"Suburbs, parks and a downtown tower",skies:["dusk","night","day"],boss:{model:"boss_tower",hp:6e3,bonus:5e3,h:74},mul:1,pay:1,heli:!1,unlock:null},{id:"neon",name:"NEON BAY",seed:23,theme:"neon",icon:"neon",tag:"Neon skyline, harbor & fuel depot · attack choppers · 2x cash",skies:["night","dusk","night"],boss:{model:"neon_spire",hp:16e3,bonus:15e3,h:104},mul:1.8,pay:.45,heli:!0,unlock:{bossKills:1}}],iu=r=>Es.find(t=>t.id===r)||Es[0];function Rl(r,t){return!t.unlock||(r.bossKills||0)>=t.unlock.bossKills}const Ys={suburb:[16171659,16244891,12575648,16033446,11917559,14996213,16117731],roof:[14243643,12600879,4878245,7032639,4161386,14711359],mid:[14250587,14927772,8176824,14853707,13209451,15784373,11060870],down:[10467536,13621472,9085371,12174537,14735048,8366025,14205861],car:[15087942,15858414,4553629,16758531,2792847,8599788,16483584,2829634]},Zv={mid:[7031690,4156298,9063275,4950650,6118010,8018507,4872842],down:[2833259,4009835,2051947,4928880,2381418,4869994,3620971,5978731]},Jv=[14240314,3112883,3121003,15245882,9064376,14707242,3820138,13156528],Qv=[["car_sedan",.32],["car_compact",.54],["car_taxi",.66],["car_police",.71],["car_van",.81],["car_tanker",.9],["car_bus",1]],ty=(r,t,e)=>Math.max(5,Math.round(.06*Math.pow(r*t*e,1.1)));function ey(r=7,t="classic"){const e=rc(r),n=t==="neon",i=n?{...Ys,...Zv}:Ys,{blocks:s,cell:o,half:a,road:l,walk:c,block:h}=ae,u=(s-1)/2,f=[],d=[],m=[],x=(_,L,T,M,A,v,y,R=null)=>{const N=y==="boss"?Li.bossHp:y==="house"?Math.min(8.5,4+T*M*A*.03):ty(T,M,A);f.push({x:_,z:L,w:T,d:M,h:A,color:v,kind:y,roof:R,hp:N,neon:n})},g=(_,L,T=1,M="tree_round")=>d.push({type:M,x:_,z:L,s:T*(.85+e()*.4),rot:e()*Math.PI*2}),p=(_,L)=>Math.atan2(-L,_),b=(_,L,T,M=0)=>d.push({type:_,x:L,z:T,s:1,rot:M});for(let _=0;_<s;_++)for(let L=0;L<s;L++){const T=-a+_*o+l/2,M=-a+L*o+l/2,A=Math.max(Math.abs(_-u),Math.abs(L-u));let v;n?(v=A===0?"plaza":L===s-1?"harbor":A<=2?"down":"mid",v==="mid"&&e()<.06&&(v="park")):(v=A===0?"plaza":A===1?"down":A===2?"mid":"suburb",v!=="plaza"&&e()<.1&&(v="park")),m.push({x0:T,z0:M,x1:T+h,z1:M+h,type:v});const y=T+c+.6,R=M+c+.6,N=h-(c+.6)*2;if(v==="plaza"){const D=T+h/2,U=M+h/2;x(D,U,13,13,64,5211865,"boss");for(let H=0;H<12;H++){const z=H/12*Math.PI*2+Math.PI/12;g(D+Math.cos(z)*9.6,U+Math.sin(z)*9.6,.9,H%2?"tree_pine":"tree_round")}for(let H=0;H<4;H++){const z=H/4*Math.PI*2;b("prop_bench",D+Math.cos(z)*8.6,U+Math.sin(z)*8.6,Math.atan2(Math.cos(z),Math.sin(z)))}}else if(v==="suburb"){const U=N/3;for(let H=0;H<3;H++)for(let z=0;z<3;z++){const X=y+H*U,B=R+z*U;if(e()<.8){const Z=3.8+e()*2,Q=3.8+e()*2,pt=2.6+e()*1.8,Ft=X+U/2+(e()-.5)*(U-Z-.6),$t=B+U/2+(e()-.5)*(U-Q-.6),$={color:kn(Ys.roof,e),h:1.3+e()*.9,alongX:Z>=Q};if(x(Ft,$t,Z,Q,pt,kn(Ys.suburb,e),"house",$),e()<.55){const rt=Ft<X+U/2?X+U-1.1:X+1.1,wt=$t<B+U/2?B+U-1.1:B+1.1;g(rt,wt,.8,e()<.5?"tree_bush":"tree_round")}}else g(X+U*.35,B+U*.4,1,e()<.35?"tree_pine":"tree_round"),e()<.6&&g(X+U*.7,B+U*.65,.9,"tree_bush")}}else if(v==="mid"){const U=N/2;for(let H=0;H<2;H++)for(let z=0;z<2;z++){const X=y+H*U,B=R+z*U;if(e()<(n?.35:.2)){const Z=(U-1.6)/2;for(let Q=0;Q<2;Q++)x(X+.6+Z/2+Q*(Z+.4),B+U/2,Z,U-2.4,4+e()*3,kn(i.mid,e),"shop")}else{const Z=7.2+e()*2.8,Q=7.2+e()*2.8;x(X+U/2,B+U/2,Z,Q,(n?9:6)+e()*9,kn(i.mid,e),"apartment")}}}else if(v==="down")if(e()<(n?.45:.25)){const D=15+e()*3;x(T+h/2,M+h/2,D,D,(n?40:32)+e()*(n?20:14),kn(i.down,e),"tower")}else{const U=N/2;for(let H=0;H<2;H++)for(let z=0;z<2;z++){const X=7.8+e()*2.6,B=7.8+e()*2.6;x(y+H*U+U/2,R+z*U+U/2,X,B,(n?18:14)+e()*(n?22:18),kn(i.down,e),"office")}}else if(v==="harbor")if(_%3===1)for(let D=0;D<2;D++)for(let U=0;U<2;U++)b("prop_fueltank",y+N*(.26+D*.48),R+N*(.26+U*.48),e()*6.28);else for(let D=0;D<3;D++)for(let U=0;U<4;U++){if(e()<.15)continue;const H=y+3.6+D*7.2,z=R+2.2+U*5.6,X=1+Math.floor(e()*3);for(let B=0;B<X;B++)d.push({type:"prop_container",x:H,z,y:B*2.6,s:1,rot:0,color:kn(Jv,e)})}else{const D=10+Math.floor(e()*8);for(let z=0;z<D;z++){const X=y+1+e()*(N-2),B=R+1+e()*(N-2),Z=X-(T+h/2),Q=B-(M+h/2);Z*Z+Q*Q<36||g(X,B,1.1,e()<.4?"tree_pine":"tree_round")}x(y+2,R+2,2.4,2.4,2.4,kn(i.mid,e),"kiosk");const U=T+h/2,H=M+h/2;for(let z=0;z<4;z++){const X=z/4*Math.PI*2+Math.PI/4;b("prop_bench",U+Math.cos(X)*5.2,H+Math.sin(X)*5.2,Math.atan2(-Math.cos(X),-Math.sin(X)))}}if(v!=="plaza"){const D=c*.5;b("prop_lamp",T+1.2,M+D,p(0,-1)),b("prop_lamp",T+h-1.2,M+h-D,p(0,1)),b("prop_lamp",T+D,M+h-1.2,p(-1,0)),b("prop_lamp",T+h-D,M+1.2,p(1,0)),(v==="mid"||v==="down")&&(b("prop_lamp",T+h/2,M+D,p(0,-1)),b("prop_lamp",T+h/2,M+h-D,p(0,1)));const U=Math.floor(e()*4),H=(e()<.5?.3:.7)*h,z=[[T+H,M+D],[T+H,M+h-D],[T+D,M+H],[T+h-D,M+H]][U];if(e()<.75&&b("prop_hydrant",z[0],z[1],e()*6.28),e()<.7){const X=(U+1+Math.floor(e()*3))%4,B=(v==="mid"||v==="down"?.62:.5)*h,Z=[[T+B,M+D],[T+B,M+h-D],[T+D,M+B],[T+h-D,M+B]][X];b("prop_bin",Z[0],Z[1],0)}if((v==="mid"||v==="down")&&e()<.45){const X=Math.floor(e()*4);for(let B=0;B<3;B++){const Z=.42*h-B*.78,Q=[[T+Z,M+D],[T+Z,M+h-D],[T+D,M+Z],[T+h-D,M+Z]][X];b("prop_barrel",Q[0],Q[1],e()*6.28)}}}if(v==="suburb"||v==="park")for(let D=1;D<5;D++){const U=T+h/5*D;e()<.45&&g(U,M+c*.5,.75),e()<.45&&g(U,M+h-c*.5,.75);const H=M+h/5*D;e()<.45&&g(T+c*.5,H,.75),e()<.45&&g(T+h-c*.5,H,.75)}}if(!n){const _={x:ae.cell*.5+9,z:a-3-12.5,w:4.2,d:4.2},L=(T,M)=>Math.abs(T.x-_.x)<_.w/2+(T.w||0)/2+M&&Math.abs(T.z-_.z)<_.d/2+(T.d||0)/2+M;for(let T=f.length-1;T>=0;T--)L(f[T],1.2)&&f.splice(T,1);for(let T=d.length-1;T>=0;T--)L(d[T],1.4)&&d.splice(T,1);f.push({x:_.x,z:_.z,w:_.w,d:_.d,h:14,color:10504758,kind:"landmark",roof:null,hp:15,neon:!1})}const S=[];for(let _=0;_<=s;_++){const L=-a+_*o;for(const T of["x","z"])for(const M of[1,-1]){const A=e()<.5?2:1;for(let v=0;v<A;v++){const y=e();let R="car_sedan";for(const[N,D]of Qv)if(y<D){R=N;break}S.push({type:R,axis:T,dir:M,line:L+M*2.1*(T==="x"?1:-1),t:-a+e()*a*2,speed:R==="car_bus"?4+e()*2:5+e()*4,color:kn(Ys.car,e)})}}}return{buildings:f,trees:d,cars:S,lots:m}}const _o={uBall:{value:new P(0,0,-1e3)},uHole:{value:0},uBack:{value:1}},ny=`
uniform vec3 uBall;
uniform float uHole;
uniform float uBack;
`,iy=`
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
`;function Of(r){Object.assign(r.uniforms,_o),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+ny).replace("#include <clipping_planes_fragment>",iy)}function kf(r,t){const e=(Math.sin(t*91.7+13.1)*43758.5453%1+1)%1;switch(r.kind){case"house":return{style:0,store:!1};case"shop":return{style:0,store:!0};case"kiosk":return{style:0,store:!0};case"apartment":return{style:3,store:e<(r.neon?.8:.5)};case"office":return{style:e<(r.neon?.5:.3)?2:1,store:r.neon?e>.25:e>.6};case"landmark":return{style:4,store:!1};default:return{style:2,store:!1}}}const hs=1.7,oc=r=>r>9?2.2:1.9,sy=r=>Math.max(1,Math.floor((r-1.35)/oc(r))),nr=r=>Math.max(1,Math.floor((r-.5)/hs)),Ta=(r,t)=>(r-nr(r)*hs)/2+(t+.5)*hs,ry=r=>Math.min(.9+oc(r),r-.15),su=`
varying vec3 vBLocal;
varying vec3 vBSize;
varying vec3 vBNormal;
flat varying vec2 vBSeed;
varying float vDmg;
flat varying float vStyle;
`,oy=`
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
`,ay=`
float bBand(float x, float a, float b, float d) {
  return clamp(smoothstep(a - d, a + d, x) - smoothstep(b - d, b + d, x), 0.0, 1.0);
}
// 贴近整数位置的细线（窗棂、竖梃、楼层线），w 为半宽
float bLine(float x, float w, float d) {
  float e = abs(fract(x + 0.5) - 0.5);
  return 1.0 - smoothstep(w - d, w + d, e);
}
float bHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
`,ly=`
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
`;function cy(){const r=[-.5,0,-.5],t=[.5,0,-.5],e=[-.5,0,.5],n=[.5,0,.5],i=[-.5,1,0],s=[.5,1,0],o=[r,s,t,r,i,s,e,n,s,e,s,i,r,e,i,t,s,n],a=new Float32Array(o.flat()),l=new _e;return l.setAttribute("position",new de(a,3)),l.computeVertexNormals(),l}const ai=new lt,es=new St,Ea=new Pe,Aa=new P,ro=new P,hy=new P(0,1,0),Ra=new St,ru=new St,uy=new St,ou=new P;class fy{constructor(t,e=600){this.max=e;const n=new He(1,1,1);n.translate(0,.5,0),this.dmg=new Xe(new Float32Array(e),1),this.dmg.setUsage(on),n.setAttribute("aDmg",this.dmg),this.style=new Xe(new Float32Array(e),1),n.setAttribute("aStyle",this.style),this.uBall=_o.uBall,this.uHole=_o.uHole,this.uBack=_o.uBack;const i=new vn({color:16777215});i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aDmg;
attribute float aStyle;
`+su).replace("#include <begin_vertex>",oy),Object.assign(s.uniforms,{uNight:be.uNight,uLitFrac:be.uLitFrac,uGlassDim:be.uGlassDim,uReflLow:be.uReflLow,uReflTop:be.uReflTop}),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;
uniform float uLitFrac;
uniform float uGlassDim;
uniform vec3 uReflLow;
uniform vec3 uReflTop;
`+su+ay).replace("#include <color_fragment>",ly).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += bEm * uNight * 1.25 + bRefl;`),Of(s)},this.mesh=new qe(n,i,e),this.mesh.instanceMatrix.setUsage(on),this.mesh.instanceColor=new Xe(new Float32Array(e*3),3),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh),this.roofs=new qe(cy(),new vn({color:16777215}),e),this.roofs.instanceMatrix.setUsage(on),this.roofs.instanceColor=new Xe(new Float32Array(e*3),3),this.roofs.castShadow=this.roofs.receiveShadow=!0,this.roofs.frustumCulled=!1,this.roofs.count=0,t.add(this.roofs),this.list=[],this.fx=new Set,this.falling=new Set,this.onImpact=null,this.onHide=null,this.onFall=null,this.onShake=null}build(t){this.list=t,this.fx.clear(),this.falling.clear();let e=0;t.forEach((n,i)=>{n.idx=i,n.alive=!0,n.fall=null,n.hpLeft=n.hp,n.shake=0,n.flash=0;const s=kf(n,i);n.style=s.style,n.store=s.store,this.style.array[i]=s.style+(s.store?.5:0),ai.setHex(n.color),n.lin=[ai.r,ai.g,ai.b],this.dmg.array[i]=0,this.writeMatrix(n),this.writeColor(n),n.roof?(n.roofIdx=e++,ai.setHex(n.roof.color),this.roofs.instanceColor.setXYZ(n.roofIdx,ai.r,ai.g,ai.b),this.writeRoof(n)):n.roofIdx=-1}),this.style.needsUpdate=!0,this.mesh.count=t.length,this.roofs.count=e,this.flush()}writeMatrix(t,e=0,n=0){const i=this.mesh.instanceMatrix.array,s=t.idx*16,o=t.alive&&!t.proxy?1:0;i.fill(0,s,s+16),i[s]=t.w*o,i[s+5]=t.h*o,i[s+10]=t.d*o,i[s+12]=t.x+e,i[s+13]=t.alive?0:-50,i[s+14]=t.z+n,i[s+15]=1}writeRoof(t,e=0,n=0){if(!(t.roofIdx<0)){if(!t.alive)es.makeScale(0,0,0);else{const i=t.roof;Aa.set(t.x+e,t.h,t.z+n),Ea.setFromAxisAngle(hy,i.alongX?0:Math.PI/2),i.alongX?ro.set(t.w+.5,i.h,t.d+.5):ro.set(t.d+.5,i.h,t.w+.5),es.compose(Aa,Ea,ro)}this.roofs.setMatrixAt(t.roofIdx,es)}}writeColor(t){const e=t.flash,n=t.lin;this.mesh.instanceColor.setXYZ(t.idx,n[0]+(1-n[0])*e,n[1]+(1-n[1])*e,n[2]+(1-n[2])*e)}hit(t,e){t.hpLeft-=e,t.shake=1,t.flash=.85,this.dmg.array[t.idx]=Math.min(1,1-t.hpLeft/t.hp),this.dmg.needsUpdate=!0,this.fx.add(t)}destroy(t){t.alive=!1,t.shake=0,t.flash=0,this.fx.delete(t),this.writeMatrix(t),this.writeRoof(t),this.onHide&&this.onHide(t),this.flush()}startFall(t,e,n){t.alive=!1,t.shake=0,t.flash=.6,this.fx.delete(t),t.fall={t:0,T:.75+t.h*.012,dx:e,dz:n},this.falling.add(t),this.writeFall(t,0),this.flush()}writeFall(t,e){if(t.proxy)return;const n=t.fall,i=t.x+n.dx*(t.w/2),s=t.z+n.dz*(t.d/2);ou.set(n.dz,0,-n.dx),ru.makeRotationAxis(ou,e),Ra.makeTranslation(i,0,s).multiply(ru).multiply(uy.makeTranslation(-i,0,-s)),this.onFall&&this.onFall(t,Ra),es.compose(Aa.set(t.x,0,t.z),Ea.identity(),ro.set(t.w,t.h,t.d)),es.premultiply(Ra),this.mesh.setMatrixAt(t.idx,es);const o=t.lin,a=t.flash;this.mesh.instanceColor.setXYZ(t.idx,o[0]+(1-o[0])*a,o[1]+(1-o[1])*a,o[2]+(1-o[2])*a)}update(t){if(this.falling.size){for(const e of this.falling){const n=e.fall;n.t+=t,e.flash=Math.max(0,e.flash-t*3);const i=Math.min(1,n.t/n.T);this.writeFall(e,Math.PI/2*i*i),i>=1&&(this.falling.delete(e),e.fall=null,this.writeMatrix(e),this.onHide&&this.onHide(e),this.onImpact&&this.onImpact(e,n.dx,n.dz))}this.flush()}if(this.fx.size){for(const e of this.fx){e.shake=Math.max(0,e.shake-t*4),e.flash=Math.max(0,e.flash-t*6);const n=e.shake*e.shake*Math.min(.5,.12+e.w*.02),i=(Math.random()-.5)*n,s=(Math.random()-.5)*n;this.writeMatrix(e,i,s),this.writeRoof(e,i,s),this.writeColor(e),this.onShake&&this.onShake(e,i,s),e.shake<=0&&e.flash<=0&&(this.writeMatrix(e),this.writeRoof(e),this.onShake&&this.onShake(e,0,0),this.fx.delete(e))}this.flush()}}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.roofs.instanceMatrix.needsUpdate=!0,this.roofs.instanceColor.needsUpdate=!0}}function br(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new _e;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=au(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const m=au(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function au(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new de(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function lu(r,t){if(t===Ld)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===Ml||t===Qu){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===Ml)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class cu extends Ds{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new xy(e)}),this.register(function(e){return new _y(e)}),this.register(function(e){return new Ay(e)}),this.register(function(e){return new Ry(e)}),this.register(function(e){return new Cy(e)}),this.register(function(e){return new yy(e)}),this.register(function(e){return new My(e)}),this.register(function(e){return new by(e)}),this.register(function(e){return new Sy(e)}),this.register(function(e){return new gy(e)}),this.register(function(e){return new wy(e)}),this.register(function(e){return new vy(e)}),this.register(function(e){return new Ey(e)}),this.register(function(e){return new Ty(e)}),this.register(function(e){return new py(e)}),this.register(function(e){return new Py(e)}),this.register(function(e){return new Ly(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=lr.extractUrlBase(t);o=lr.resolveURL(c,this.path)}else o=lr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new If(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===zf){try{o[Xt.KHR_BINARY_GLTF]=new Iy(t)}catch(u){i&&i(u);return}s=JSON.parse(o[Xt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Xy(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Xt.KHR_MATERIALS_UNLIT:o[u]=new my;break;case Xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Dy(s,this.dracoLoader);break;case Xt.KHR_TEXTURE_TRANSFORM:o[u]=new Ny;break;case Xt.KHR_MESH_QUANTIZATION:o[u]=new Uy;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function dy(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class py{constructor(t){this.parser=t,this.name=Xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new lt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Be);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Nf(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Df(h),c.distance=u;break;case"spot":c=new Mv(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Gn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class my{constructor(){this.name=Xt.KHR_MATERIALS_UNLIT}getMaterialType(){return ye}extendParams(t,e,n){const i=[];t.color=new lt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Be),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Me))}return Promise.all(i)}}class gy{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class xy{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new nt(a,a)}return Promise.all(s)}}class _y{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class vy{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class yy{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new lt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Be)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Me)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class My{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class by{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new lt().setRGB(a[0],a[1],a[2],Be),Promise.all(s)}}class Sy{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class wy{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new lt().setRGB(a[0],a[1],a[2],Be),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Me)),Promise.all(s)}}class Ty{constructor(t){this.parser=t,this.name=Xt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class Ey{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Rn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class Ay{constructor(t){this.parser=t,this.name=Xt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class Ry{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Cy{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Py{constructor(t){this.name=Xt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class Ly{constructor(t){this.name=Xt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==nn.TRIANGLES&&c.mode!==nn.TRIANGLE_STRIP&&c.mode!==nn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const x=new St,g=new P,p=new Pe,b=new P(1,1,1),S=new qe(m.geometry,m.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&b.fromBufferAttribute(l.SCALE,_),S.setMatrixAt(_,x.compose(g,p,b));for(const _ in l)if(_==="_COLOR_0"){const L=l[_];S.instanceColor=new Xe(L.array,L.itemSize,L.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);me.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const zf="glTF",js=12,hu={JSON:1313821514,BIN:5130562};class Iy{constructor(t){this.name=Xt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,js),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==zf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-js,s=new DataView(t,js);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===hu.JSON){const c=new Uint8Array(t,js+o,a);this.content=n.decode(c)}else if(l===hu.BIN){const c=js+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Dy{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Cl[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Cl[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=us[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},a,c,Be,f)})})}}class Ny{constructor(){this.name=Xt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Uy{constructor(){this.name=Xt.KHR_MESH_QUANTIZATION}}class Bf extends Mr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,m=t*c,x=m-c,g=-2*d+3*f,p=d-f,b=1-g,S=p-f+u;for(let _=0;_!==a;_++){const L=o[x+_+a],T=o[x+_+l]*h,M=o[m+_+a],A=o[m+_]*h;s[_]=b*L+S*T+g*M+p*A}return s}}const Fy=new Pe;class Oy extends Bf{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return Fy.fromArray(s).normalize().toArray(s),s}}const nn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uu={9728:ze,9729:Ze,9984:Gu,9985:ho,9986:Qs,9987:Wn},fu={33071:di,33648:yo,10497:xs},Ca={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ky={CUBICSPLINE:void 0,LINEAR:fr,STEP:ur},Pa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function zy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new xr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),r.DefaultMaterial}function wi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Gn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function By(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Hy(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vy(r){let t;const e=r.extensions&&r.extensions[Xt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+La(e.attributes):t=r.indices+":"+La(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+La(r.targets[n]);return t}function La(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Pl(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gy(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Wy=new St;class Xy{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new dy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new _v(this.options.manager):this.textureLoader=new wv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new If(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return wi(s,a,i),Gn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Xt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(lr.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ca[i.type],a=us[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new de(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=Ca[i.type],c=us[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(d&&d!==u){const p=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let S=e.cache.get(b);S||(x=new c(a,p*d,i.count*d/h),S=new __(x,d/h),e.cache.add(b,S)),g=new jl(S,l,f%d/h,m)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),g=new de(x,l,m);if(i.sparse!==void 0){const p=Ca.SCALAR,b=us[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,L=new b(o[1],S,i.sparse.count*p),T=new c(o[2],_,i.sparse.count*l);a!==null&&(g=new de(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let M=0,A=L.length;M<A;M++){const v=L[M];if(g.setX(v,T[M*l]),l>=2&&g.setY(v,T[M*l+1]),l>=3&&g.setZ(v,T[M*l+2]),l>=4&&g.setW(v,T[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=uu[f.magFilter]||Ze,h.minFilter=uu[f.minFilter]||Wn,h.wrapS=fu[f.wrapS]||xs,h.wrapT=fu[f.wrapT]||xs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ze&&h.minFilter!==Ze,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(x){const g=new Se(x);g.needsUpdate=!0,f(g)}),e.load(lr.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Gn(u,o),u.userData.mimeType=o.mimeType||Gy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Xt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[Xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Mf,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new yf,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return xr}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[Xt.KHR_MATERIALS_UNLIT]){const u=i[Xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new lt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Be),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Me)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=sn);const h=s.alphaMode||Pa.OPAQUE;if(h===Pa.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Pa.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ye&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new nt(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==ye&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ye){const u=s.emissiveFactor;a.emissive=new lt().setRGB(u[0],u[1],u[2],Be)}return s.emissiveTexture!==void 0&&o!==ye&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Me)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Gn(u,s),e.associations.set(u,{materials:t}),s.extensions&&wi(i,u,s),u})}createUniqueName(t){const e=oe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return du(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Vy(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Xt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=du(new _e,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?zy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const x=h[d],g=o[d];let p;const b=c[d];if(g.mode===nn.TRIANGLES||g.mode===nn.TRIANGLE_STRIP||g.mode===nn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new y_(x,b):new ee(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===nn.TRIANGLE_STRIP?p.geometry=lu(p.geometry,Qu):g.mode===nn.TRIANGLE_FAN&&(p.geometry=lu(p.geometry,Ml));else if(g.mode===nn.LINES)p=new S_(x,b);else if(g.mode===nn.LINE_STRIP)p=new Kl(x,b);else if(g.mode===nn.LINE_LOOP)p=new w_(x,b);else if(g.mode===nn.POINTS)p=new T_(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Hy(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Gn(p,s),g.extensions&&wi(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&wi(i,u[0],s),u[0];const f=new Ne;s.extensions&&wi(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Oe(sp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Do(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Gn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new St;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new $l(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,b=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let b=0,S=f.length;b<S;b++){const _=f[b],L=d[b],T=m[b],M=x[b],A=g[b];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const v=n._createAnimationTracks(_,L,T,M,A);if(v)for(let y=0;y<v.length;y++)p.push(v[y])}return new uv(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Wy)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new _f:c.length>1?h=new Ne:c.length===1?h=c[0]:h=new me,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Gn(h,s),s.extensions&&wi(n,h,s),s.matrix!==void 0){const u=new St;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new Ne;n.name&&(s.name=i.createUniqueName(n.name)),Gn(s,n),n.extensions&&wi(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof _n||f instanceof Se)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];li[s.path]===li.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(li[s.path]){case li.weights:c=Ss;break;case li.rotation:c=ws;break;case li.position:case li.scale:c=Ts;break;default:switch(n.itemSize){case 1:c=Ss;break;case 2:case 3:default:c=Ts;break}break}const h=i.interpolation!==void 0?ky[i.interpolation]:fr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+li[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Pl(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ws?Oy:Bf;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function qy(r,t,e){const n=t.attributes,i=new Jn;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){const h=Pl(us[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new P,l=new P;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const x=Pl(us[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new En;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function du(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=Cl[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return Yt.workingColorSpace!==Be&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Yt.workingColorSpace}" not supported.`),Gn(r,t),qy(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?By(r,t.targets,e):r})}const Yy=["car_sedan","car_compact","car_taxi","car_police","car_van","car_bus","car_tanker","tree_round","tree_pine","tree_bush","prop_lamp","prop_hydrant","prop_bench","prop_bin","prop_barrel","enemy_tank","dec_balcony","dec_awning","dec_sign","dec_ac","dec_tank","dec_antenna","dec_hut","dec_billboard","dec_dish","dec_solar","dec_chimney","dec_porch","boss_tower","neon_spire","prop_container","prop_fueltank","enemy_heli","enemy_heli_rotor",...["mon_","mg_","vt_","tt_"].flatMap(r=>["body","head","jaw","arm_l","arm_r","leg_l","leg_r","tail1","tail2","tail3"].map(t=>r+t))];async function jy(r){let t;if(/\.b64\.json(\?|$)/.test(r)){const n=await fetch(r);if(!n.ok)throw new Error("kit "+n.status);const i=(await n.json()).glb,s=Uint8Array.from(atob(i),o=>o.charCodeAt(0));t=await new cu().parseAsync(s.buffer,"")}else t=await new cu().loadAsync(r);const e={__pivots:{}};t.scene.updateMatrixWorld(!0);for(const n of Yy){const i=t.scene.getObjectByName(n);i&&(e[n]=Ky(i),/^(mon|mg|vt|tt)_/.test(n)&&(e.__pivots[n]=new P().setFromMatrixPosition(i.matrixWorld)))}return e}const $y=new St;function Ky(r){r.updateMatrixWorld(!0);const t=new St().copy(r.matrixWorld).invert(),e=[];r.traverse(i=>{if(!i.isMesh)return;const s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(const u of Object.keys(s.attributes))u!=="position"&&u!=="normal"&&s.deleteAttribute(u);s.applyMatrix4($y.multiplyMatrices(t,i.matrixWorld));const o=i.material,a=o.color||new lt(1,1,1),l=(o.name||"").startsWith("tint")?1:0,c=o.emissive?o.emissive.r+o.emissive.g+o.emissive.b:0;let h=(o.name||"").startsWith("siren")?2:c>.01?1:0;h===1&&l&&(h=Math.min(1,c/3*(o.emissiveIntensity||1))),ac(s,a.r,a.g,a.b,l,h),e.push(s)});const n=br(e);return n.computeBoundingBox(),n.computeBoundingSphere(),n}function ac(r,t,e,n,i=0,s=0){const o=r.attributes.position.count,a=new Float32Array(o*3),l=new Float32Array(o).fill(i),c=new Float32Array(o).fill(s);for(let h=0;h<o;h++)a[h*3]=t,a[h*3+1]=e,a[h*3+2]=n;return r.setAttribute("color",new de(a,3)),r.setAttribute("aTint",new de(l,1)),r.setAttribute("aGlow",new de(c,1)),r}function pu(){const r=new vn({vertexColors:!0,flatShading:!0});return r.onBeforeCompile=t=>{Object.assign(t.uniforms,{uTime:be.uTime,uGlow:be.uGlow}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += diffuseColor.rgb * min(vGlow, 1.0) * glowK * uGlow * 0.9;`),Of(t)},r}const cr=new Set;class Hf extends qe{constructor(t,e,n){super(t,e,n),this.frustumCulled=!1,this.slot=new Int32Array(n);for(let i=0;i<n;i++)this.slot[i]=i;this.tmpM=new Float32Array(n*16),this.tmpC=new Float32Array(n*3),this.tmpS=new Int32Array(n),this.cullDirty=!0,cr.add(this)}get count(){return this._drawn}set count(t){if(this._total=t,this._drawn=t,this.slot)for(let e=0;e<this.slot.length;e++)this.slot[e]=e;this.cullDirty=!0}get total(){return this._total}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,(this.slot?this.slot[t]:t)*16),this.cullDirty=!0}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,this.slot[t]*16)}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,this.slot[t]*3)}getColorAt(t,e){return e.fromArray(this.instanceColor.array,this.slot[t]*3)}cull(t,e,n,i){const s=this._total,o=this.instanceMatrix.array,a=this.instanceColor?this.instanceColor.array:null,l=this.tmpM,c=this.tmpC,h=this.slot;let u=0,f=s-1;for(let d=0;d<s;d++){const m=h[d],x=m*16,g=o[x+12],p=o[x+14],S=(o[x]!==0||o[x+1]!==0||o[x+2]!==0)&&g>=t&&g<=e&&p>=n&&p<=i?u++:f--;this.tmpS[d]=S,l.set(o.subarray(x,x+16),S*16),a&&c.set(a.subarray(m*3,m*3+3),S*3)}o.set(l.subarray(0,s*16)),a&&a.set(c.subarray(0,s*3)),h.set(this.tmpS.subarray(0,s)),this._drawn=u,this.instanceMatrix.needsUpdate=!0,a&&(this.instanceColor.needsUpdate=!0),this.cullDirty=!1}dispose(){return cr.delete(this),super.dispose()}}const $s=new P,Zy=[[-1,-1],[1,-1],[-1,1],[1,1]];function Jy(r,t,e){r.updateMatrixWorld();const n=r.position;let i=n.x,s=n.x,o=n.z,a=n.z;for(const[l,c]of Zy){$s.set(l,c,.5).unproject(r).sub(n).normalize();const h=$s.y<-1e-4?Math.min(t,-n.y/$s.y):t,u=n.x+$s.x*h,f=n.z+$s.z*h;u<i&&(i=u),u>s&&(s=u),f<o&&(o=f),f>a&&(a=f)}return e[0]=i,e[1]=s,e[2]=o,e[3]=a,e}const oo=8,ao=15,ns=6,Qy=[0,0,0,0];class tM{constructor(){this.used=null,this.on=!0}update(t,e,n){const i=Jy(t,e,Qy),s=Math.hypot(n.x,n.z)||1,o=n.x/s,a=n.z/s;i[0]-=oo+Math.max(0,-o)*ao,i[1]+=oo+Math.max(0,o)*ao,i[2]-=oo+Math.max(0,-a)*ao,i[3]+=oo+Math.max(0,a)*ao,this.on||(i[0]=i[2]=-1e9,i[1]=i[3]=1e9);let l=this.used;const c=!l||i[0]<l[0]||i[1]>l[1]||i[2]<l[2]||i[3]>l[3],h=l&&(l[1]-l[0])*(l[3]-l[2])>1.6*(i[1]-i[0]+2*ns)*(i[3]-i[2]+2*ns),u=c||h;u&&(l=this.used=[i[0]-ns,i[1]+ns,i[2]-ns,i[3]+ns]);for(const f of cr)!f.parent||!u&&!f.cullDirty||f.cull(l[0],l[1],l[2],l[3])}stats(){let t=0,e=0,n=0,i=0;for(const s of cr){if(!s.parent||!s.visible)continue;const o=s.geometry,a=(o.index?o.index.count:o.attributes.position.count)/3;t+=s.count,e+=s.total,n+=a*s.count,i+=a*s.total}return{inst:t,instAll:e,tri:Math.round(n),triAll:Math.round(i),meshes:cr.size}}}const eM={tree_round:{r:.6,hp:3,value:3},tree_pine:{r:.55,hp:3,value:3},tree_bush:{r:.55,hp:2,value:2},prop_lamp:{r:.22,hp:2,value:3},prop_hydrant:{r:.28,hp:2,value:4},prop_bench:{r:.7,hp:2,value:2},prop_bin:{r:.32,hp:2,value:2},prop_barrel:{r:.42,hp:2,value:6,boom:{r:6.5,power:140}},prop_container:{r:2.1,hp:8,value:14},prop_fueltank:{r:2.4,hp:14,value:40,boom:{r:12,power:420}}},Vf={car_sedan:{hl:.62,hw:.62,hp:4,value:6},car_compact:{hl:.45,hw:.58,hp:4,value:5},car_taxi:{hl:.62,hw:.62,hp:4,value:8},car_police:{hl:.62,hw:.62,hp:5,value:12},car_van:{hl:.72,hw:.66,hp:6,value:9},car_bus:{hl:1.97,hw:.76,hp:10,value:18},car_tanker:{hl:1.95,hw:.8,hp:8,value:30,boom:{r:11,power:380}}};function _r(r,t,e=0,n=0){const i=r.index?r.toNonIndexed():r;for(const o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&i.deleteAttribute(o);const s=new lt(t);return ac(i,s.r,s.g,s.b,e,n)}function nM(){const r=new vr(.16,.24,1.2,6).translate(0,.6,0),t=new yr(1,0).translate(0,1.8,0);return br([_r(r,9067067),_r(t,7127626,1)])}function Ks(r=2.2){const t=new He(r,.62,1.12).translate(0,.5,0),e=new He(r*.55,.5,.98).translate(-.15,1.05,0);return br([_r(t,16777215,1),_r(e,3820124)])}function ci(r,t,e=.3){return _r(new He(e,r,e).translate(0,r/2,0),t)}function iM(r){const t=r||{},e=t.tree_round||nM(),n=t.car_sedan||Ks();return{tree_round:e,tree_pine:t.tree_pine||e,tree_bush:t.tree_bush||e,prop_lamp:t.prop_lamp||ci(3.4,4014928,.15),prop_hydrant:t.prop_hydrant||ci(.75,14891822),prop_bench:t.prop_bench||ci(.6,13208139,.8),prop_bin:t.prop_bin||ci(.8,3116891,.5),car_sedan:n,car_compact:t.car_compact||n,car_taxi:t.car_taxi||n,car_police:t.car_police||n,car_van:t.car_van||n,car_bus:t.car_bus||Ks(5.2),car_tanker:t.car_tanker||Ks(5.2),prop_barrel:t.prop_barrel||ci(.9,14034984,.7),prop_container:t.prop_container||ci(2.6,14240314,2.4),prop_fueltank:t.prop_fueltank||ci(3.4,15330801,4.4),neon_spire:t.neon_spire||null,enemy_heli:t.enemy_heli||Ks(4.4),enemy_heli_rotor:t.enemy_heli_rotor||ci(.1,2303532,8),enemy_tank:t.enemy_tank||Ks(4.4),boss_tower:t.boss_tower||null,...Object.fromEntries(Object.entries(t).filter(([i])=>i.startsWith("dec_")))}}const fs=new St,Eo=new Pe,Ao=new P,Ro=new P,mi=new lt,sM=new lt,Gf=new P(0,1,0),Wf=new St().makeScale(0,0,0),Ia=[[1,1,1],[.8,1.05,.75],[1.15,1.05,.6],[.9,.95,1],[1.25,.85,.5]];class Xf{constructor(t,e,n,i){this.scene=t,this.material=e,this.geos=n,this.dynamic=i,this.meshes={}}prepare(t){const e={};for(const i of t)e[i.type]=(e[i.type]||0)+1;for(const i of Object.keys(this.meshes))e[i]||(this.meshes[i].count=0);for(const[i,s]of Object.entries(e)){let o=this.meshes[i];(!o||o.userData.cap<s)&&(o&&(this.scene.remove(o),o.dispose()),o=new Hf(this.geos[i],this.material,s),this.dynamic&&o.instanceMatrix.setUsage(on),o.instanceColor=new Xe(new Float32Array(s*3).fill(1),3),o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1,o.userData.cap=s,this.scene.add(o),this.meshes[i]=o),o.count=s}const n={};for(const i of t)i.li=n[i.type]=(n[i.type]??-1)+1}color(t,e,n,i){this.meshes[t.type].setColorAt(t.li,sM.setRGB(e,n,i))}flush(t=!1){for(const e of Object.values(this.meshes))e.instanceMatrix.needsUpdate=!0,t&&(e.instanceColor.needsUpdate=!0)}}class mu extends Xf{constructor(t,e,n){super(t,e,n,!1),this.list=[]}build(t){this.list=t,this.prepare(t),t.forEach((e,n)=>{if(e.alive=!0,e.color!=null)mi.setHex(e.color),this.color(e,mi.r,mi.g,mi.b);else{const i=e.type.startsWith("tree")?Ia[n%Ia.length]:Ia[0];this.color(e,i[0],i[1],i[2])}this.write(e)}),this.flush(!0)}write(t){t.alive?(Ao.set(t.x,t.y||0,t.z),Eo.setFromAxisAngle(Gf,t.rot||0),Ro.setScalar(t.s||1),fs.compose(Ao,Eo,Ro)):fs.copy(Wf),this.meshes[t.type].setMatrixAt(t.li,fs)}destroy(t){t.alive=!1,this.write(t),this.meshes[t.type].instanceMatrix.needsUpdate=!0}}class rM extends Xf{constructor(t,e,n){super(t,e,n,!0),this.list=[]}build(t){this.list=t.map((e,n)=>({...e,...Vf[e.type],idx:n,alive:!0,cool:0,x:0,z:0})),this.prepare(this.list);for(const e of this.list)mi.setHex(e.color),this.color(e,mi.r,mi.g,mi.b),this.place(e);this.flush(!0)}place(t){t.axis==="x"?(t.x=t.t,t.z=t.line):(t.x=t.line,t.z=t.t),t.yaw=t.axis==="x"?t.dir>0?0:Math.PI:t.dir>0?-Math.PI/2:Math.PI/2,t.alive?(Ao.set(t.x,0,t.z),Eo.setFromAxisAngle(Gf,t.yaw),Ro.setScalar(1),fs.compose(Ao,Eo,Ro)):fs.copy(Wf),this.meshes[t.type].setMatrixAt(t.li,fs)}update(t){const e=ae.half+6;for(const n of this.list)n.alive&&(n.t+=n.dir*n.speed*t,n.t>e&&(n.t=-e),n.t<-e&&(n.t=e),this.place(n));this.flush()}destroy(t){t.alive=!1,this.place(t),this.meshes[t.type].instanceMatrix.needsUpdate=!0}}const qf=["dec_balcony","dec_awning","dec_sign","dec_ac","dec_tank","dec_antenna","dec_hut","dec_billboard","dec_dish","dec_solar","dec_chimney","dec_porch"],oM=[...qf,"dec_acw"];function gu(r,t,e,n,i,s,o){const a=new He(r,t,e).translate(n,i,s).toNonIndexed();a.deleteAttribute("uv");const l=new lt(o);return ac(a,l.r,l.g,l.b)}function aM(){return br([gu(.56,.38,.4,0,.19,0,13225686),gu(.3,.26,.02,.09,.19,.205,4870236)])}const as=[{nx:0,nz:1,yaw:0},{nx:1,nz:0,yaw:Math.PI/2},{nx:0,nz:-1,yaw:Math.PI},{nx:-1,nz:0,yaw:-Math.PI/2}],xu=[14240314,3116907,3108787,15245882,9064376,15789284,14707338],_u=[16732013,4182217,16761405,7310591,16747069,11824127,6283402],vu=[15222906,3983592,15253568,7266400,15239736,11565800,15751740],lM={dec_balcony:[14209736,4014928],dec_awning:[null],dec_sign:[2829619,null],dec_ac:[13225686,4870236],dec_tank:[9067067,4864554],dec_antenna:[4014928],dec_hut:[12433067],dec_billboard:[2829619,null],dec_dish:[15265008],dec_solar:[2373212],dec_chimney:[10177082],dec_porch:[15921128,3882824],dec_acw:[13225686]},cM=new Set(["dec_dish","dec_sign","dec_acw"]),hM=new St().makeScale(0,0,0),uM=new P(0,1,0),Zs=new St,fM=new St,dM=new Pe,pM=new P,mM=new P,Js=new lt,is=(r,t)=>t.nx?r.d:r.w;function yu(r,t,e,n){return t.nz?[r.x-r.w/2+e,r.z+t.nz*(r.d/2+n)]:[r.x+t.nx*(r.w/2+n),r.z-r.d/2+e]}function gM(r){const{half:t,cell:e}=ae,n=-t+Math.floor((r.x+t)/e)*e+e/2,i=-t+Math.floor((r.z+t)/e)*e+e/2,s=r.x-n,o=r.z-i,a=s>=0?as[1]:as[3],l=o>=0?as[0]:as[2];return Math.abs(s)>Math.abs(o)?[a,l]:[l,a]}function xM(r,t){const e=[],n=(i,s,o)=>e.every(a=>(a[0]-i)**2+(a[1]-s)**2>(a[2]+o)**2);return{reserve(i,s,o){e.push([i,s,o])},take(i,s=16){const o=r.w/2-.5-i,a=r.d/2-.5-i;if(o<0||a<0)return null;for(let l=0;l<s;l++){const c=r.x+(t()*2-1)*o,h=r.z+(t()*2-1)*a;if(n(c,h,i))return e.push([c,h,i]),[c,h]}return null}}}class _M{constructor(t,e,n,i,s=!1){var l,c;if(this.meshes={},this.byB=[],this.count=0,!qf.every(h=>n[h]))return;n={...n,dec_acw:aM()},this.acwGeo=n.dec_acw,this.scene=t;const o=[];i.forEach((h,u)=>{if(h.kind==="boss")return;const f=[];this.plan(h,u,rc(5e3+u*7919),f,s);for(const d of f)d.b=u;o.push(...f)});const a={};for(const h of o)a[h.type]=(a[h.type]||0)+1;for(const h of oM){const u=a[h]||0;if(!u)continue;const f=new Hf(n[h],e,u);f.instanceMatrix.setUsage(on),f.instanceColor=new Xe(new Float32Array(u*3).fill(1),3),f.castShadow=!cM.has(h)&&!(s&&h==="dec_balcony"),f.receiveShadow=!0,f.frustumCulled=!1,f.userData.next=0,t.add(f),this.meshes[h]=f}for(const h of o){const u=this.meshes[h.type],f=u.userData.next++,d=new St().compose(pM.set(h.x,h.y,h.z),dM.setFromAxisAngle(uM,h.yaw),mM.set(h.sx,h.sy,h.sz));h.color!=null&&u.setColorAt(f,Js.setHex(h.color)),((l=this.byB)[c=h.b]||(l[c]=[])).push({m:u,li:f,M:d,type:h.type,color:h.color,s:h.sx*h.sy*h.sz})}this.count=o.length;for(const h of Object.values(this.meshes))h.instanceColor.needsUpdate=!0}plan(t,e,n,i,s){const o=(M,A,v,y,R=0,N=1,D=N,U=N,H=null)=>i.push({type:M,x:A,y:v,z:y,yaw:R,sx:N,sy:D,sz:U,color:H}),a=(M,A,v,y,R=0,N=1,D=N,U=N,H=null)=>{const[z,X]=yu(t,A,v,R);o(M,z,y,X,A.yaw,N,D,U,H)},l=()=>Math.floor(n()*4)*(Math.PI/2),{style:c,store:h}=kf(t,e),[u,f]=gM(t),d=t.h,m=oc(d),x=sy(d),g=xM(t,n),p=xu[Math.floor(n()*xu.length)],b=M=>{const A=ry(d),v=A-.78;for(const R of[u,f]){const N=is(t,R);if(!(N<2))if(M){const D=nr(N);for(let U=0;U<D;U++)a("dec_awning",R,Ta(N,U),v+.02,0,hs*.82,.9,.9,p)}else a("dec_awning",R,N/2,v+.02,0,Math.min(N-.7,7),1,1,p)}const y=is(t,u);a("dec_sign",u,y/2,(v+.12+A-.08)/2,0,Math.min(y*.5,3.6),.95,1,vu[Math.floor(n()*vu.length)])},S=(M,A)=>{if(s)return;const v=is(t,M),y=nr(v);for(let R=1;R<x;R++)for(let N=0;N<y;N++){if(n()>A)continue;const D=.9+R*m+(c===3?.09:.02)*m;a("dec_acw",M,Ta(v,N)+(n()<.5?-.32:.32),D,.2)}},_=M=>{const A=is(t,M),v=nr(A),y=v<=2||n()<.3,R=n()<.5?0:1;for(let N=0;N<v;N++)if(!(!y&&N%2!==R))for(let D=1;D<x;D++)a("dec_balcony",M,Ta(A,N),.9+D*m+.12*m,0)},L=(M,A)=>{const v=is(t,M);if(v<4.6*A)return;const[y,R]=yu(t,M,v/2,-1);g.reserve(y,R,2.3*A),o("dec_billboard",y,d,R,M.yaw,A,A,A,_u[Math.floor(n()*_u.length)])},T=(M,A,v=1,y=l())=>{const R=g.take(A*v);R&&o(M,R[0],d,R[1],y,v)};switch(t.kind){case"house":{const M=is(t,u),A=nr(M),v=A>=2?(M-A*hs)/2+Math.floor(A/2)*hs:M/2;if(a("dec_porch",u,v,0,0),t.roof&&n()<.75){const y=t.roof,R=(n()<.5?-1:1)*.28,N=(n()<.5?-1:1)*.45,D=d+y.h*(1-Math.abs(N))-.35;y.alongX?o("dec_chimney",t.x+R*t.w,D,t.z+N*(t.d+.5)/2):o("dec_chimney",t.x+N*(t.w+.5)/2,D,t.z+R*t.d)}break}case"kiosk":b(!1);break;case"shop":b(!1),n()<.4&&L(u,.8);for(let M=0,A=1+Math.floor(n()*2);M<A;M++)T("dec_ac",.8,.9+n()*.2);n()<.35&&T("dec_dish",.6),S(u,.3);break;case"apartment":{h&&b(!0);const M=as.filter(v=>v!==u&&v!==f),A=new Set;if(n()<.85&&A.add(u),n()<.6&&A.add(f),!s)for(const v of M)n()<.3&&A.add(v);for(const v of as)A.has(v)?_(v):S(v,.2);n()<.55&&T("dec_tank",1,.9+n()*.3),n()<.35&&T("dec_hut",1.3);for(let v=0,y=1+Math.floor(n()*3);v<y;v++)T("dec_ac",.8,.9+n()*.25);!s&&n()<.35&&T("dec_dish",.6,1,Math.atan2(u.nx,u.nz)+(n()-.5)),!s&&n()<.25&&T("dec_solar",1.25),n()<.15&&T("dec_antenna",.5);break}case"office":{h&&b(n()<.5),(t.neon?n()<.7:d<24&&n()<.3)&&L(u,1),n()<.75&&T("dec_hut",1.3,1+n()*.3);for(let M=0,A=2+Math.floor(n()*3);M<A;M++)T("dec_ac",.8,1+n()*.3);c===1&&n()<.3&&T("dec_tank",1,1+n()*.2),n()<.35&&T("dec_antenna",.5,1+n()*.4),!s&&n()<.2&&T("dec_solar",1.25);break}case"tower":{T("dec_hut",1.3,1.5);const M=n()<.5?2:1;for(let A=0;A<M;A++)T("dec_antenna",.5,1.8+n()*.6);for(let A=0,v=3+Math.floor(n()*3);A<v;A++)T("dec_ac",.8,1.1+n()*.3);!s&&n()<.5&&T("dec_dish",.6,1.4),t.neon&&(L(u,1.7),n()<.7&&L(f,1.5));break}}}dispose(){for(const t of Object.values(this.meshes))t.parent&&t.parent.remove(t),t.dispose();this.acwGeo&&this.acwGeo.dispose(),this.meshes={},this.byB=[]}build(){for(const t of this.byB)if(t)for(const e of t)e.m.setMatrixAt(e.li,e.M);this.flush()}hide(t,e){const n=this.byB[t.idx];if(!n)return;let i=24;for(const s of n){if(e&&i>0&&(s.type!=="dec_balcony"||Math.random()<.35)){i--;const o=s.m.getMatrixAt(s.li,fM).elements,a=lM[s.type],l=a[Math.floor(Math.random()*a.length)]??s.color??16777215;Js.setHex(l);const c=Math.min(1.1,.3+Math.cbrt(s.s)*.25);e.debris.spawn(o[12],o[13]+.5,o[14],(Math.random()-.5)*10,3+Math.random()*6,(Math.random()-.5)*10,c*(.8+Math.random()*.6),c*(.5+Math.random()*.5),c*(.8+Math.random()*.6),Js.r,Js.g,Js.b,9)}s.m.setMatrixAt(s.li,hM)}this.flush()}fall(t,e){const n=this.byB[t.idx];if(n){for(const i of n)i.m.setMatrixAt(i.li,Zs.multiplyMatrices(e,i.M));this.flush()}}shake(t,e,n){const i=this.byB[t.idx];if(i){for(const s of i)Zs.copy(s.M),Zs.elements[12]+=e,Zs.elements[14]+=n,s.m.setMatrixAt(s.li,Zs);this.flush()}}flush(){for(const t of Object.values(this.meshes))t.instanceMatrix.needsUpdate=!0}}const Ll=12,As=-1.1,Yf=new lt(16732080),jf=new lt(4578559),vM=new lt(1924506),yM=new lt(4034500),$f=new lt(729936),Kf=new lt(1591942),MM=`
  #include <fog_pars_vertex>
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vec4 mvPosition = viewMatrix * w;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,bM=`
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
`;function SM(r){const t=bs.merge([ut.fog,{uTime:{value:0},uExt:{value:r},uSpacing:{value:Ll},uDeep:{value:$f.clone()},uShallow:{value:Kf.clone()},uSunDir:{value:new P(0,1,0)},uSunCol:{value:new lt(0,0,0)},uPink:{value:Yf.clone()},uCyan:{value:jf.clone()}}]);t.uNight=be.uNight,t.uLow=be.uReflLow,t.uTop=be.uReflTop;const e=new Re({uniforms:t,vertexShader:MM,fragmentShader:bM,fog:!0}),n=new ee(new Tn(3e3,3e3),e);return n.rotation.x=-Math.PI/2,n.position.y=As,n}function wM(r){const t=new Ne,e=new vn({color:4870498}),n=new vn({color:10134453}),i=-As+.05;for(let s=0;s<4;s++){const o=s<2,a=s%2?1:-1,l=new ee(new He(o?r*2+1.2:1.2,i,o?1.2:r*2+1.2),e);l.position.set(o?0:a*(r+.6),As+i/2-.05,o?a*(r+.6):0);const c=new ee(new He(o?r*2+1.6:1.6,.3,o?1.6:r*2+1.6),n);c.position.set(l.position.x,.1,l.position.z),t.add(l,c)}return t}function TM(r){const t=[],e=Math.floor((r-3)/Ll);for(let m=-e;m<=e;m++){const x=m*Ll,g=(m%2+2)%2===0?Yf:jf;t.push([r-1.2,x,g],[-(r-1.2),x,g],[x,r-1.2,g],[x,-(r-1.2),g])}const n=new Ne,i=new qe(new vr(.09,.12,4.2,6),new vn({color:2764604}),t.length),s=new qe(new zo(.38,10,8),new ye({color:16777215}),t.length),o=document.createElement("canvas");o.width=o.height=64;const a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.4,"rgba(255,255,255,0.35)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,64,64);const c=new Zl(o),h=new Tn(7,7);h.rotateX(-Math.PI/2);const u=new qe(h,new ye({map:c,color:16777215,transparent:!0,opacity:.5,blending:Kn,depthWrite:!1}),t.length),f=new St,d=new lt;return t.forEach(([m,x,g],p)=>{f.makeTranslation(m,2.1,x),i.setMatrixAt(p,f),f.makeTranslation(m,4.3,x),s.setMatrixAt(p,f),s.setColorAt(p,d.copy(g).multiplyScalar(1.6)),f.makeTranslation(m,.06,x),u.setMatrixAt(p,f),u.setColorAt(p,g)}),u.renderOrder=2,n.add(i,s,u),n.userData.pool=u,n}function EM(){const r=new Ef;r.moveTo(-3.2,-1.2),r.lineTo(1.6,-1.2),r.lineTo(3.4,0),r.lineTo(1.6,1.2),r.lineTo(-3.2,1.2),r.closePath();const t=new tc(r,{depth:1.1,bevelEnabled:!1});t.rotateX(-Math.PI/2),t.translate(0,-.3,0);const e=new He(2.2,1.1,1.7);e.translate(-.9,1.3,0);const n=(i,s)=>{const o=new lt(s),a=i.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return i.setAttribute("color",new de(l,3)),i.toNonIndexed&&i.index?i.toNonIndexed():i};return Zf([n(t,15330805),n(e,3358810)])}function AM(){const r=[],t=(e,n,i,s,o,a,l)=>{const c=new He(s,o,a).toNonIndexed();c.translate(e,n,i);const h=new lt(l),u=c.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<u;d++)h.toArray(f,d*3);c.setAttribute("color",new de(f,3)),r.push(c)};return t(-.9,1.35,.86,1.6,.35,.05,16769162),t(-.9,1.35,-.86,1.6,.35,.05,16769162),t(-.9,2.3,0,.3,.3,.3,16777215),t(1.4,.9,1,.25,.25,.25,3407735),t(1.4,.9,-1,.25,.25,.25,16724821),Zf(r)}function RM(){const r=new _e,t=[-3,0,0,-16,0,4.5,-16,0,-4.5,-3,0,.9,-3,0,-.9,-12,0,0],e=[.32,.36,.4,0,0,0,0,0,0,.24,.28,.32,.24,.28,.32,.02,.02,.03];return r.setAttribute("position",new ne(t,3)),r.setAttribute("color",new ne(e,3)),r.setIndex([0,1,3,0,4,2,3,1,5,4,5,2]),r}function Zf(r){let t=0;for(const a of r)t+=a.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t*3);let s=0;for(const a of r){const l=a.index?a.toNonIndexed():a;l.attributes.normal||l.computeVertexNormals(),e.set(l.attributes.position.array,s*3),n.set(l.attributes.normal.array,s*3),i.set(l.attributes.color.array,s*3),s+=l.attributes.position.count}const o=new _e;return o.setAttribute("position",new de(e,3)),o.setAttribute("normal",new de(n,3)),o.setAttribute("color",new de(i,3)),o}function CM(r,t,e,n){const i=2*(r-t),s=Math.PI/2*t,o=4*(i+s);let a=(e%o+o)%o;const l=[[r-t,r-t,0],[-(r-t),r-t,Math.PI/2],[-(r-t),-(r-t),Math.PI],[r-t,-(r-t),3*Math.PI/2]],c=[[r,-(r-t),0,1],[r-t,r,-1,0],[-r,r-t,0,-1],[-(r-t),-r,1,0]];for(let h=0;h<4;h++){if(a<i){const[u,f,d,m]=c[h];return n.x=u+d*a,n.z=f+m*a,n.yaw=Math.atan2(-m,d),n}if(a-=i,a<s){const[u,f,d]=l[h],m=d+a/t;return n.x=u+Math.cos(m)*t,n.z=f+Math.sin(m)*t,n.yaw=Math.atan2(-Math.cos(m),-Math.sin(m)),n}a-=s}return n}class PM{constructor(t,e){this.group=new Ne;const n=new vn({vertexColors:!0}),i=new ye({vertexColors:!0}),s=new ye({vertexColors:!0,transparent:!0,blending:Kn,depthWrite:!1,side:sn});this.body=new qe(EM(),n,e),this.lights=new qe(AM(),i,e),this.wake=new qe(RM(),s,e);for(const o of[this.body,this.lights,this.wake])o.frustumCulled=!1,this.group.add(o);this.list=[];for(let o=0;o<e;o++){const a=16+o*37%70,l=t+a,c=14+a*.4,h=8*(l-c)+2*Math.PI*c;this.list.push({L:l,r:c,s:h*o/e+o*31,v:(o%2?1:-1)*(3.5+o%3*1.2),bob:o*1.7})}this.t=0,this.p={x:0,z:0,yaw:0},this.m=new St,this.q=new Pe,this.e=new Ye,this.v=new P,this.one=new P(1,1,1),this.update(0)}update(t){this.t+=t;const{p:e,m:n,q:i,e:s,v:o,one:a}=this;this.list.forEach((l,c)=>{l.s+=l.v*t,CM(l.L,l.r,l.s,e);const h=e.yaw+(l.v<0?Math.PI:0),u=Math.sin(this.t*1.3+l.bob);s.set(u*.04,h,Math.sin(this.t*.9+l.bob)*.05),i.setFromEuler(s),o.set(e.x,As+.25+u*.12,e.z),n.compose(o,i,a),this.body.setMatrixAt(c,n),this.lights.setMatrixAt(c,n),s.set(0,h,0),i.setFromEuler(s),o.y=As+.05,n.compose(o,i,a),this.wake.setMatrixAt(c,n)}),this.body.instanceMatrix.needsUpdate=!0,this.lights.instanceMatrix.needsUpdate=!0,this.wake.instanceMatrix.needsUpdate=!0}}function LM(r,t,e){const n=SM(t+1.2),i=TM(t),s=new PM(t,e?4:7);r.add(n,wM(t),i,s.group);const o=n.material.uniforms;return{shore:t+1.2,seaY:As,update(a){o.uTime.value+=a,s.update(a)},setSky(a){o.uDeep.value.copy(vM).lerp($f,a.night),o.uShallow.value.copy(yM).lerp(Kf,a.night),o.uSunDir.value.copy(a.sun.dir).normalize(),o.uSunCol.value.copy(a.sun.color).multiplyScalar(a.sun.intensity*.55),i.userData.pool.material.opacity=.15+.45*a.night}}}function IM(r,t,e,n="classic",i=!1){const s=n==="neon",o=s?{out:"#4c5466",road:"#3a3f49",curb:"#7d848f",walk:"#9aa2ad",mid:"#767986",down:"#6a6f7b",plaza:"#5a5e6e",ring:"#6ee7ff",dock:"#868b93"}:{out:"#8fcf6f",road:"#51565f",curb:"#b9b2a6",walk:"#ddd7cb",mid:"#cfc7b9",down:"#c4c8cc",plaza:"#eadfc9",ring:"#d6c7aa",dock:"#bdb6ab"},{half:a,road:l,cell:c,blocks:h,walk:u}=ae,f=a+l/2+(s?4.5:10),d=f*2,m=2048,x=m/d,g=document.createElement("canvas");g.width=g.height=m;const p=g.getContext("2d"),b=M=>(M+f)*x,S=(M,A,v,y,R)=>{p.fillStyle=R,p.fillRect(b(M),b(A),(v-M)*x,(y-A)*x)};if(S(-f,-f,f,f,o.out),s){p.strokeStyle="rgba(255,255,255,0.07)",p.lineWidth=.12*x;for(let M=-f;M<=f;M+=3)p.beginPath(),p.moveTo(b(M),b(-f)),p.lineTo(b(M),b(f)),p.moveTo(b(-f),b(M)),p.lineTo(b(f),b(M)),p.stroke();S(-f,-f,f,-f+.5,"#8a93a6"),S(-f,f-.5,f,f,"#8a93a6"),S(-f,-f,-f+.5,f,"#8a93a6"),S(f-.5,-f,f,f,"#8a93a6")}S(-a-l/2,-a-l/2,a+l/2,a+l/2,o.road);for(const M of t){S(M.x0-.25,M.z0-.25,M.x1+.25,M.z1+.25,o.curb),S(M.x0,M.z0,M.x1,M.z1,o.walk);const A=M.x0+u,v=M.z0+u,y=M.x1-u,R=M.z1-u;if(M.type==="suburb"){S(A,v,y,R,"#98d478");for(let N=0;N<6;N++)N%2&&S(A,v+(R-v)/6*N,y,v+(R-v)/6*(N+1),"#a1da82")}else if(M.type==="mid")S(A,v,y,R,o.mid);else if(M.type==="down")S(A,v,y,R,o.down);else if(M.type==="harbor"){S(M.x0,M.z0,M.x1,M.z1,o.dock),p.strokeStyle="#e8c23a",p.lineWidth=.25*x;for(let N=1;N<4;N++){const D=M.z0+(M.z1-M.z0)/4*N;p.beginPath(),p.moveTo(b(M.x0+1),b(D)),p.lineTo(b(M.x1-1),b(D)),p.stroke()}}else if(M.type==="plaza"){S(A,v,y,R,o.plaza);const N=b((M.x0+M.x1)/2),D=b((M.z0+M.z1)/2);p.strokeStyle=o.ring,p.lineWidth=.5*x;for(let U=2;U<12;U+=2)p.beginPath(),p.arc(N,D,U*x,0,Math.PI*2),p.stroke()}else{S(A,v,y,R,"#8ed36a");const N=b((M.x0+M.x1)/2),D=b((M.z0+M.z1)/2);p.fillStyle="#e8dcc0",p.fillRect(N-.8*x,b(v),1.6*x,(R-v)*x),p.beginPath(),p.arc(N,D,4.2*x,0,Math.PI*2),p.fillStyle="#e8dcc0",p.fill(),p.beginPath(),p.arc(N,D,3.5*x,0,Math.PI*2),p.fillStyle="#5fb4e8",p.fill()}}p.strokeStyle="#f4f1e6",p.lineWidth=.28*x,p.setLineDash([2.2*x,2.2*x]);for(let M=0;M<=h;M++){const A=-a+M*c;for(let v=0;v<h;v++){const y=-a+v*c+l/2+1.5,R=-a+(v+1)*c-l/2-1.5;p.beginPath(),p.moveTo(b(y),b(A)),p.lineTo(b(R),b(A)),p.moveTo(b(A),b(y)),p.lineTo(b(A),b(R)),p.stroke()}}p.setLineDash([]),p.fillStyle="rgba(244,241,230,0.9)";for(let M=0;M<=h;M++)for(let A=0;A<=h;A++){const v=-a+M*c,y=-a+A*c;for(let R=-3;R<=3;R++){const N=R*1.1;S(v+N-.35,y-l/2-1.4,v+N+.35,y-l/2-.2,p.fillStyle),S(v+N-.35,y+l/2+.2,v+N+.35,y+l/2+1.4,p.fillStyle),S(v-l/2-1.4,y+N-.35,v-l/2-.2,y+N+.35,p.fillStyle),S(v+l/2+.2,y+N-.35,v+l/2+1.4,y+N+.35,p.fillStyle)}}const _=new Zl(g);_.colorSpace=Me,_.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy());const L=new Ne,T=new ee(new Tn(d,d),new vn({map:_}));if(T.rotation.x=-Math.PI/2,T.receiveShadow=!0,L.add(T),s)L.userData.harbor=LM(L,f,i);else{const M=new ee(new Tn(3e3,3e3),new vn({color:9424751}));M.rotation.x=-Math.PI/2,M.position.y=-.05,L.add(M)}return r.add(L),L}const DM=new St,Da=new P,Ti=new Pe,Mu=new P;new St().makeScale(0,0,0);class Na{constructor(t,e,n,i,s={}){this.max=i,this.mesh=new qe(e,n,i),this.mesh.instanceMatrix.setUsage(on),this.mesh.instanceColor=new Xe(new Float32Array(i*3),3),this.mesh.instanceColor.setUsage(on),this.mesh.castShadow=s.shadow??!0,this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh),this.P=new Float32Array(i*3),this.V=new Float32Array(i*3),this.Q=new Float32Array(i*4),this.W=new Float32Array(i*3),this.S=new Float32Array(i*3),this.H=new Float32Array(i),this.life=new Float32Array(i),this.rest=new Float32Array(i),this.alive=new Uint8Array(i),this.C=new Float32Array(i*3),this.n=0,this.next=0,this.gravity=s.gravity??34,this.bounce=s.bounce??.32,this.restTime=s.restTime??5,this.maxLife=s.maxLife??14,this.shrink=s.shrink??!1,this.kick=s.kick??!0,this.sea=null}spawn(t,e,n,i,s,o,a,l,c,h,u,f,d=7){const m=this.next;this.next=(this.next+1)%this.max,m>=this.n&&(this.n=m+1);const x=m*3,g=m*4;return this.P[x]=t,this.P[x+1]=e,this.P[x+2]=n,this.V[x]=i,this.V[x+1]=s,this.V[x+2]=o,this.S[x]=a,this.S[x+1]=l,this.S[x+2]=c,this.W[x]=(Math.random()-.5)*d*2,this.W[x+1]=(Math.random()-.5)*d*2,this.W[x+2]=(Math.random()-.5)*d*2,Ti.setFromAxisAngle(Da.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),Math.random()*6.28),this.Q[g]=Ti.x,this.Q[g+1]=Ti.y,this.Q[g+2]=Ti.z,this.Q[g+3]=Ti.w,this.H[m]=(a+l+c)/6,this.life[m]=0,this.rest[m]=0,this.alive[m]=1,this.C[x]=h,this.C[x+1]=u,this.C[x+2]=f,m}update(t,e){const{P:n,V:i,Q:s,W:o,H:a}=this;for(let l=0;l<this.n;l++){if(!this.alive[l])continue;const c=l*3,h=l*4;if(this.life[l]+=t,this.life[l]>this.maxLife){this.alive[l]=0;continue}if(this.rest[l]>0){if(this.rest[l]+=t,this.rest[l]>this.restTime){n[c+1]-=t*.7,n[c+1]<-a[l]*2&&(this.alive[l]=0);continue}if(this.kick&&e){const v=n[c]-e.x,y=n[c+2]-e.z,R=e.r+a[l],N=v*v+y*y;if(N<R*R&&e.speed>2){const D=Math.sqrt(N)||1,U=e.speed*.7;i[c]=v/D*U+e.vx*.4,i[c+1]=3+e.speed*.25,i[c+2]=y/D*U+e.vz*.4,o[c]=(Math.random()-.5)*12,o[c+2]=(Math.random()-.5)*12,this.rest[l]=0,this.life[l]=Math.min(this.life[l],this.maxLife-4)}}continue}i[c+1]-=this.gravity*t,n[c]+=i[c]*t,n[c+1]+=i[c+1]*t,n[c+2]+=i[c+2]*t;const u=s[h],f=s[h+1],d=s[h+2],m=s[h+3],x=o[c],g=o[c+1],p=o[c+2],b=.5*t;let S=u+b*(x*m+g*d-p*f),_=f+b*(-x*d+g*m+p*u),L=d+b*(x*f-g*u+p*m),T=m+b*(-x*u-g*f-p*d);const M=1/Math.hypot(S,_,L,T);s[h]=S*M,s[h+1]=_*M,s[h+2]=L*M,s[h+3]=T*M;const A=this.sea;if(A&&(n[c]>A.ext||n[c]<-A.ext||n[c+2]>A.ext||n[c+2]<-A.ext)){n[c+1]<A.y&&n[c+1]-i[c+1]*t>=A.y&&A.splash(n[c],n[c+2],a[l]),n[c+1]<A.y&&(i[c]*=.92,i[c+2]*=.92,i[c+1]=Math.max(i[c+1],-2.5),n[c+1]<A.y-a[l]*2-1.5&&(this.alive[l]=0));continue}n[c+1]<a[l]&&(n[c+1]=a[l],i[c+1]<0&&(i[c+1]=-i[c+1]*this.bounce),i[c]*=.62,i[c+2]*=.62,o[c]*=.6,o[c+1]*=.6,o[c+2]*=.6,i[c]*i[c]+i[c+1]*i[c+1]+i[c+2]*i[c+2]<1.2&&(i[c]=i[c+1]=i[c+2]=0,o[c]=o[c+1]=o[c+2]=0,this.rest[l]=1e-4))}}render(){const{P:t,Q:e,S:n,C:i}=this,s=this.mesh.instanceMatrix.array,o=this.mesh.instanceColor.array;let a=0;for(let l=0;l<this.n;l++){if(!this.alive[l])continue;const c=l*3,h=l*4;let u=1;this.shrink&&(u=Math.max(0,1-this.life[l]/this.maxLife)),Da.set(t[c],t[c+1],t[c+2]),Ti.set(e[h],e[h+1],e[h+2],e[h+3]),Mu.set(n[c]*u,n[c+1]*u,n[c+2]*u),DM.compose(Da,Ti,Mu).toArray(s,a*16),o[a*3]=i[c],o[a*3+1]=i[c+1],o[a*3+2]=i[c+2],a++}this.mesh.count=a,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.alive.fill(0),this.render()}}class NM{constructor(t,e=8){this.items=[];const n=new ko(.82,1,48);n.rotateX(-Math.PI/2);for(let i=0;i<e;i++){const s=new ye({color:16777215,transparent:!0,opacity:0,depthWrite:!1}),o=new ee(n,s);o.visible=!1,o.renderOrder=2,t.add(o),this.items.push({m:o,t:0,T:.5,r0:1,r1:10})}this.next=0}spawn(t,e,n,i,s=16777215,o=.5){const a=this.items[this.next];this.next=(this.next+1)%this.items.length,Object.assign(a,{t:0,T:o,r0:n,r1:i}),a.m.position.set(t,.08,e),a.m.material.color.setHex(s),a.m.visible=!0}update(t){for(const e of this.items){if(!e.m.visible)continue;e.t+=t;const n=Math.min(1,e.t/e.T),i=1-Math.pow(1-n,3);e.m.scale.setScalar(e.r0+(e.r1-e.r0)*i),e.m.material.opacity=.85*(1-n),n>=1&&(e.m.visible=!1)}}}const UM=`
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
}`,FM=`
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
}`;class bu{constructor(t,e,n=!1){this.max=e,this.additive=n,this.tint=[1,1,1];const i=new Tn(1,1);this.aP=new Xe(new Float32Array(e*4),4),this.aP.setUsage(on),i.setAttribute("aP",this.aP);const s=new Re({vertexShader:UM,fragmentShader:FM,transparent:!0,depthWrite:!1,blending:n?Kn:Ii});this.mesh=new qe(i,s,e),this.mesh.instanceMatrix.setUsage(on),this.mesh.instanceColor=new Xe(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(on),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?6:5,this.mesh.count=e,t.add(this.mesh),this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.S0=new Float32Array(e),this.S1=new Float32Array(e),this.t=new Float32Array(e),this.T=new Float32Array(e),this.rot=new Float32Array(e),this.rotV=new Float32Array(e),this.on=new Uint8Array(e),this.next=0,this.mesh.instanceMatrix.array.fill(0)}spawn(t,e,n,i,s=0,o=1.5,a=0,l=.92,c=.9,h=null){const u=this.next;this.next=(this.next+1)%this.max;const f=u*3;this.P[f]=t,this.P[f+1]=e,this.P[f+2]=n,this.V[f]=s,this.V[f+1]=o,this.V[f+2]=a,this.additive?(this.S0[u]=i*1.7,this.S1[u]=i*2.4):(this.S0[u]=i*1.3,this.S1[u]=i*3.1),this.t[u]=0,this.T[u]=c*(.8+Math.random()*.4),this.rot[u]=Math.random()*6.28,this.rotV[u]=(Math.random()-.5)*1.6,this.aP.array[u*4+2]=Math.random()*10;const d=this.additive?[1,1,1]:this.tint,m=h||[l,l*.97,l*.93];this.mesh.instanceColor.setXYZ(u,m[0]*d[0],m[1]*d[1],m[2]*d[2]),this.mesh.instanceColor.needsUpdate=!0,this.on[u]=1}update(t){const e=this.mesh.instanceMatrix.array,n=this.aP.array,i=Math.exp(-t*2.4),s=this.additive?2.2:.7,o=this.additive?1:.82;for(let a=0;a<this.max;a++){if(!this.on[a])continue;const l=a*16;this.t[a]+=t;const c=this.t[a]/this.T[a];if(c>=1){this.on[a]=0,e.fill(0,l,l+16),n[a*4]=0;continue}const h=a*3;this.V[h]*=i,this.V[h+2]*=i,this.V[h+1]=this.V[h+1]*i+s*t,this.P[h]+=this.V[h]*t,this.P[h+1]+=this.V[h+1]*t,this.P[h+2]+=this.V[h+2]*t,this.rot[a]+=this.rotV[a]*t;const u=this.S0[a]+(this.S1[a]-this.S0[a])*(1-(1-c)*(1-c));e[l]=u,e[l+1]=0,e[l+2]=0,e[l+5]=u,e[l+10]=u,e[l+12]=this.P[h],e[l+13]=this.P[h+1],e[l+14]=this.P[h+2],e[l+15]=1,n[a*4]=o*(c<.12?c/.12:Math.pow(1-(c-.12)/.88,1.5)),n[a*4+1]=this.rot[a]}this.mesh.instanceMatrix.needsUpdate=!0,this.aP.needsUpdate=!0}}const hi=8,en=new lt,Ua=new Pe,lo=new P,OM=new P,Ce=r=>new lt(r),Fa=Ce(7314632),kM=Ce(16763210),zM=Ce(15660024),BM=Ce(9067067),HM=[Ce(6142799),Ce(8179548),Ce(4890691)],VM=[Ce(4169050),Ce(3508813)],co=Ce(4870236),GM=Ce(13208139),Su=Ce(14891822),WM=Ce(3116891),wu=[Ce(16777215),Ce(16765503),Ce(10251071),Ce(16739179)],XM=[.62,.84,1],qM=Ce(15330801),YM=new St().makeScale(0,0,0);class jM{constructor(t,e=!1,n=null){const i=this.scene=new x_;i.background=new lt(12575999),i.fog=new Yl(13625855,170,430),this.hemi=new vv(14873343,11904386,1.35),i.add(this.hemi);const s=this.sun=new Nf(16773334,2.5);s.castShadow=!0,s.shadow.mapSize.set(e?1024:2048,e?1024:2048);const o=s.shadow.camera;o.left=-55,o.right=55,o.top=55,o.bottom=-55,o.near=1,o.far=220,s.shadow.bias=-4e-4,s.shadow.normalBias=.04,i.add(s,s.target),this.sky=Fv(i),this.flashes=[0,1].map(()=>{const l=new Df(16751168,0,45,2);return i.add(l),l}),this.flashNext=0,this.renderer=t,this.lowEnd=e,this.culler=new tM,this.buildings=new fy(i,900),this.onFallImpact=null,this.buildings.onImpact=(l,c,h)=>{this.fallDebris(l,c,h),this.onFallImpact&&this.onFallImpact(l,c,h)},this.geos=iM(n),this.kitMat=pu(),this.statics=new mu(i,this.kitMat,this.geos),this.cars=new rM(i,this.kitMat,this.geos),this.buildDecor(i),this.bdecor=null,this.buildings.onHide=l=>this.bdecor.hide(l,this),this.buildings.onFall=(l,c)=>this.bdecor.fall(l,c),this.buildings.onShake=(l,c,h)=>this.bdecor.shake(l,c,h),this.flyCars={};for(const l of Object.keys(Vf)){const c=this.geos[l].clone();c.computeBoundingBox();const h=c.boundingBox;c.translate(0,-(h.min.y+h.max.y)/2,0);const u=new Na(i,c,this.kitMat,l==="car_bus"?6:12,{restTime:7,maxLife:18,bounce:.38});u.halfH=Math.min(h.max.y-h.min.y,h.max.z-h.min.z)/2,this.flyCars[l]=u}this.geos.boss_tower&&(this.bossMat=pu(),this.bossMesh=new ee(this.geos.boss_tower,this.bossMat),this.bossMesh.castShadow=this.bossMesh.receiveShadow=!0,i.add(this.bossMesh));const a=new He(1,1,1);this.debris=new Na(i,a,new vn({color:16777215}),e?900:1600),this.sparks=new Na(i,a,new ye({color:16777215}),320,{shadow:!1,gravity:22,maxLife:.55,shrink:!0,kick:!1}),this.puffs=new bu(i,e?260:420,!1),this.fire=new bu(i,e?160:260,!0),this.rings=new NM(i,10),this.stamp=0,this.found=[],this.setSky("dusk"),this.setCity(Es[0])}setCity(t){this.cityDef=t,this.city=ey(t.seed,t.theme),this.ground&&(this.scene.remove(this.ground),this.ground.traverse(i=>{i.isMesh&&(i.geometry.dispose(),i.material.map&&i.material.map.dispose(),i.material.dispose())})),this.ground=IM(this.scene,this.city.lots,this.renderer,t.theme,this.lowEnd);const e=this.ground.userData.harbor;e&&this.skyPreset&&e.setSky(this.skyPreset);const n=e?{ext:e.shore,y:e.seaY,splash:(i,s,o)=>this.splash(i,e.seaY,s,o)}:null;this.debris.sea=n;for(const i of Object.values(this.flyCars))i.sea=n;this.bdecor&&this.bdecor.dispose(),this.bdecor=new _M(this.scene,this.kitMat,this.geos,this.city.buildings,this.lowEnd),this.bossMesh&&(this.bossMesh.geometry=this.geos[t.boss.model]||this.geos.boss_tower);for(const i of Object.values(this.decor.meshes))i.visible=t.theme==="classic";this.reset()}setSky(t){const e=Ov(this,t);return this.ground&&this.ground.userData.harbor&&this.ground.userData.harbor.setSky(e),this.puffs.tint=e.smoke,this.sunDir=e.sun.dir.clone().normalize(),e}reset(){const t=!!this.bossMesh,e=this.cityDef;this.blist=this.city.buildings.map(n=>({...n,hp:n.kind==="boss"?e.boss.hp:n.hp*e.mul,t:"b",cool:0,proxy:t&&n.kind==="boss"})),this.slist=this.city.trees.map(n=>{const i=eM[n.type];return{...n,t:"s",cool:0,hp:i.hp,value:i.value*e.mul,r:i.r*(n.s||1),boom:i.boom}}),this.buildings.build(this.blist),this.bdecor.build(),this.statics.build(this.slist),this.cars.build(this.city.cars);for(const n of this.cars.list)n.value*=e.mul;this.debris.clear(),this.sparks.clear();for(const n of Object.values(this.flyCars))n.clear();this.boss=this.blist.find(n=>n.kind==="boss"),this.landmark=this.blist.find(n=>n.kind==="landmark")||null,this.bossMesh&&this.boss&&(this.bossMesh.position.set(this.boss.x,0,this.boss.z),this.bossMesh.quaternion.identity(),this.bossMesh.visible=!0,this.bossMat.emissive.setScalar(0),this.bossMat.color.setScalar(1)),this.grid=new Map;for(const n of this.blist)this.insert(n,n.x-n.w/2,n.z-n.d/2,n.x+n.w/2,n.z+n.d/2);for(const n of this.slist)this.insert(n,n.x-n.r,n.z-n.r,n.x+n.r,n.z+n.r);this.total=this.blist.reduce((n,i)=>n+(i.kind==="boss"?1500:i.hp),0)+this.slist.reduce((n,i)=>n+i.value,0),this.destroyed=0}buildDecor(t){const e=rc(99),n=ae.half+ae.road/2+6,i=[];for(let s=0;s<560;s++){const o=Math.floor(e()*4),a=(e()*2-1)*(n+40),l=n+1.5+Math.pow(e(),1.6)*48,c=o===0||o===1?a:o===2?-l:l,h=o===0?-l:o===1?l:a,u=e();i.push({type:u<.6?"tree_pine":u<.9?"tree_round":"tree_bush",x:c,z:h,s:1.1+e()*1.4,rot:e()*6.28})}this.decor=new mu(t,this.kitMat,this.geos),this.decor.build(i);for(const s of Object.values(this.decor.meshes))s.castShadow=!1,s.receiveShadow=!1}hideCarsNear(t,e,n){const i=this.cars;for(const s of i.list){if(!s.alive)continue;const o=s.x-t,a=s.z-e;o*o+a*a<n*n&&i.meshes[s.type].setMatrixAt(s.li,YM)}i.flush()}insert(t,e,n,i,s){for(let o=Math.floor(e/hi);o<=Math.floor(i/hi);o++)for(let a=Math.floor(n/hi);a<=Math.floor(s/hi);a++){const l=o*4096+a;let c=this.grid.get(l);c||this.grid.set(l,c=[]),c.push(t)}}query(t,e,n){const i=this.found;i.length=0;const s=++this.stamp;for(let o=Math.floor((t-n)/hi);o<=Math.floor((t+n)/hi);o++)for(let a=Math.floor((e-n)/hi);a<=Math.floor((e+n)/hi);a++){const l=this.grid.get(o*4096+a);if(l)for(const c of l)c.alive&&c._s!==s&&(c._s=s,i.push(c))}return i}cull(t){this.culler.update(t,this.scene.fog?this.scene.fog.far:t.far,this.sunDir)}follow(t,e){const n=this.sunDir;this.sun.position.set(t+n.x*95,n.y*95,e+n.z*95),this.sun.target.position.set(t,0,e)}shadowWide(t){const e=t?135:55,n=this.sun.shadow.camera;n.right!==e&&(n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.far=t?320:220,n.updateProjectionMatrix())}update(t,e){this.ground.userData.harbor&&this.ground.userData.harbor.update(t),this.buildings.update(t),this.cars.update(t),this.debris.update(t,e);for(const i of Object.values(this.flyCars))i.update(t,e);this.sparks.update(t,null),this.puffs.update(t),this.fire.update(t),this.rings.update(t);for(const i of this.flashes)i.intensity>.5?i.intensity*=Math.exp(-t*7):i.intensity=0;const n=this.boss;if(this.bossMesh&&n&&n.alive){const i=n.shake*n.shake*.6;this.bossMesh.position.set(n.x+(Math.random()-.5)*i,0,n.z+(Math.random()-.5)*i),this.bossMat.emissive.setScalar(n.flash*.45),this.bossMat.color.setScalar(1-.4*(1-n.hpLeft/n.hp))}else if(this.bossMesh&&n&&n.fall){const i=n.fall,s=Math.min(1,i.t/i.T),o=n.x+i.dx*(n.w/2),a=n.z+i.dz*(n.d/2);Ua.setFromAxisAngle(OM.set(i.dz,0,-i.dx),Math.PI/2*s*s),lo.set(n.x-o,0,n.z-a).applyQuaternion(Ua),this.bossMesh.position.set(o+lo.x,lo.y,a+lo.z),this.bossMesh.quaternion.copy(Ua)}}fallenBox(t,e,n){const i=t.x+e*(t.w/2),s=t.z+n*(t.d/2),o=t.kind==="boss"?this.cityDef.boss.h:t.h;return e?{x:i+e*(o/2),z:t.z,w:o,d:t.d,h:t.w,lin:t.lin,roof:null,kind:t.kind}:{x:t.x,z:s+n*(o/2),w:t.w,d:o,h:t.d,lin:t.lin,roof:null,kind:t.kind}}fallDebris(t,e,n){const i=this.fallenBox(t,e,n),s=t.kind==="boss";this.shatterBuilding(i,i.x-e*i.w*.3,i.z-n*i.d*.3,e*5,n*5,s);const o=e?i.w:i.d;for(let a=0;a<Math.min(30,4+o/2);a++){const l=a/Math.max(1,o/2)*o-o/2,c=i.x+(e?l:q(-i.w/2,i.w/2)),h=i.z+(n?l:q(-i.d/2,i.d/2));this.puffs.spawn(c,q(.5,1.8),h,q(1.2,2.2),q(-3,3),q(1,2.5),q(-3,3),q(.82,.95),1.2)}}explosion(t,e,n,i=0){const s=[[2.6,1.15,.28],[2.4,1.7,.5],[2.8,.75,.18]],o=Math.min(24,7+Math.round(n*1.3));for(let l=0;l<o;l++){const c=Math.random()*Math.PI*2,h=q(0,n*.35);this.fire.spawn(t+Math.cos(c)*h,i+q(.6,2.4),e+Math.sin(c)*h,q(.8,1.5)*(n/7),Math.cos(c)*q(2,7),q(2,6),Math.sin(c)*q(2,7),1,q(.35,.7),s[l%3])}for(let l=0;l<Math.round(o*.7);l++){const c=Math.random()*Math.PI*2,h=q(0,n*.5);this.puffs.spawn(t+Math.cos(c)*h,i+q(1,3),e+Math.sin(c)*h,q(1,1.7)*(n/7),Math.cos(c)*q(1,4),q(2,4.5),Math.sin(c)*q(1,4),1,q(1.3,2.2),[.24,.22,.22])}this.rings.spawn(t,e,.5,n*1.3,16752704,.45),this.spark(t,1.2,e,Math.min(30,10+Math.round(n*2)),1.6);const a=this.flashes[this.flashNext];this.flashNext=(this.flashNext+1)%this.flashes.length,a.position.set(t,i+3+n*.3,e),a.distance=n*5,a.intensity=90*n}render(){this.debris.render();for(const t of Object.values(this.flyCars))t.render();this.sparks.render()}spark(t,e,n,i=8,s=1){for(let o=0;o<i;o++){const a=Math.random()*Math.PI*2,l=q(5,13)*s,c=q(.12,.26),h=Math.random()<.5;this.sparks.spawn(t,e,n,Math.cos(a)*l,q(3,10)*s,Math.sin(a)*l,c,c,c,h?1.6:1.4,h?.9:1.25,h?.2:.4,14)}}chips(t,e,n,i,s,o,a=3){en.setHex(o);for(let l=0;l<a;l++){const c=q(.25,.55);this.debris.spawn(t,e,n,i*q(3,8)+q(-3,3),q(3,8),s*q(3,8)+q(-3,3),c,c,c,en.r,en.g,en.b)}}chunk(t,e,n,i,s,o,a,l,c,h=[3,8],u=4){this.debris.spawn(t,e,n,i+q(-u,u),q(h[0],h[1]),s+q(-u,u),o,a,l,c.r,c.g,c.b,9)}shatterBuilding(t,e,n,i,s,o=!1){o&&this.bossMesh&&(this.bossMesh.visible=!1);const a=t.w*t.h*t.d,l=o?200:Math.min(120,Math.max(8,Math.round(6+Math.sqrt(a)*1.1))),c=Math.max(Math.min(3.4,Math.cbrt(a/l)),Math.cbrt(a/200)),h=Math.max(1,Math.round(t.w/c)),u=Math.max(1,Math.round(t.h/c)),f=Math.max(1,Math.round(t.d/c)),d=t.w/h,m=t.h/u,x=t.d/f,g=t.lin,p=t.roof?new lt(t.roof.color):null;for(let L=0;L<h;L++)for(let T=0;T<u;T++)for(let M=0;M<f;M++){const A=t.x-t.w/2+(L+.5)*d,v=(T+.5)*m,y=t.z-t.d/2+(M+.5)*x;let R=A-e,N=y-n;const D=Math.hypot(R,N)||1;R/=D,N/=D;const U=T/u,H=q(3,10)*(1-U*.65)*(o?.7:1),z=Math.random();let X=g[0],B=g[1],Z=g[2];if(o){const pt=z<.12?kM:z<.4?zM:null;pt&&(X=pt.r,B=pt.g,Z=pt.b)}else z<.22?(X=Fa.r,B=Fa.g,Z=Fa.b):z<.4&&(X*=.75,B*=.75,Z*=.75);const Q=q(.55,.92);this.debris.spawn(A,v,y,R*H+i*.45*(1-U*.5),q(1,7)*(1-U*.6),N*H+s*.45*(1-U*.5),d*Q,m*Q,x*Q,X,B,Z,o?3:6)}if(p)for(let L=0;L<5;L++){const T=q(.6,1.2);this.debris.spawn(t.x+q(-t.w,t.w)*.4,t.h+.5,t.z+q(-t.d,t.d)*.4,i*.4+q(-5,5),q(4,9),s*.4+q(-5,5),T*1.4,T*.4,T,p.r,p.g,p.b)}const b=Math.max(t.w,t.d),S=Math.min(b,o?12:7),_=Math.min(o?40:16,3+Math.round(l/5));for(let L=0;L<_;L++){const T=q(-.5,.5)*t.w,M=q(-.5,.5)*t.d;this.puffs.spawn(t.x+T,q(.3,Math.min(t.h,4)),t.z+M,S*q(.28,.5),Math.sign(T)*q(1,4),q(.8,2.2),Math.sign(M)*q(1,4),q(.82,.95),o?2.2:1.1)}this.rings.spawn(t.x,t.z,Math.min(b,14)*.5,Math.min(b,20)*(o?3:1.7),16774102,o?1.2:.55),this.spark(e,1,n,o?30:8,o?1.8:1)}shatterStatic(t,e,n){const i=t.s||1,s=t.type;if(s.startsWith("tree")){const o=s==="tree_pine"?VM:HM,a=s==="tree_bush"?5:7,l=s==="tree_bush"?.5:1.8;for(let c=0;c<a;c++){const h=q(.45,.85)*i;this.chunk(t.x+q(-.6,.6),l*i,t.z+q(-.6,.6),e*.5,n*.5,h,h,h,o[c%o.length],[4,9])}s!=="tree_bush"&&this.chunk(t.x,.6*i,t.z,e*.6,n*.6,.35*i,1.2*i,.35*i,BM,[3,6],1),this.puffs.spawn(t.x,1.2,t.z,.9*i,0,1.2,0,.9,.6)}else if(s==="prop_lamp")this.chunk(t.x,1,t.z,e*.6,n*.6,.16,1.7,.16,co,[3,7],2),this.chunk(t.x,2.7,t.z,e*.6,n*.6,.16,1.5,.16,co,[3,7],2),this.debris.spawn(t.x,3.4,t.z,e*.7,q(5,9),n*.7,.36,.1,.22,1.7,1.55,.9,10),this.spark(t.x,3.2,t.z,8,.8);else if(s==="prop_hydrant"){for(let o=0;o<4;o++)this.chunk(t.x,.4,t.z,e*.5,n*.5,.22,.22,.22,Su,[3,7]);for(let o=0;o<14;o++)this.puffs.spawn(t.x+q(-.2,.2),.6,t.z+q(-.2,.2),q(.35,.7),q(-1.5,1.5),q(7,13),q(-1.5,1.5),1,q(.7,1.1),XM)}else if(s==="prop_container"){en.setHex(t.color||14240314);for(let o=0;o<6;o++)this.debris.spawn(t.x+q(-2,2),(t.y||0)+q(.5,2.2),t.z+q(-1,1),e*.5+q(-5,5),q(4,9),n*.5+q(-5,5),q(1.2,2.2),q(.8,1.6),.12,en.r,en.g,en.b,8);for(let o=0;o<2;o++)this.chunk(t.x,(t.y||0)+1.3,t.z,e*.4,n*.4,.2,2.4,.2,co,[3,7]);this.puffs.spawn(t.x,(t.y||0)+1.2,t.z,1.6,0,1.2,0,.85,.7)}else if(s==="prop_fueltank")for(let o=0;o<8;o++){const a=o%3?qM:Su;this.chunk(t.x,q(.5,3),t.z,e*.3,n*.3,q(.8,1.6),q(.6,1.4),.15,a,[6,12],8)}else if(s==="prop_bench"){for(let o=0;o<4;o++)this.chunk(t.x,.5,t.z,e*.5,n*.5,1,.1,.14,GM,[3,7]);for(let o=0;o<2;o++)this.chunk(t.x,.3,t.z,e*.4,n*.4,.1,.45,.1,co,[2,5])}else{for(let o=0;o<3;o++)this.chunk(t.x,.4,t.z,e*.5,n*.5,.3,.3,.3,WM,[3,7]);for(let o=0;o<6;o++){const a=q(.12,.25);this.chunk(t.x,.8,t.z,e*.4,n*.4,a,a,a,wu[o%wu.length],[5,10],5)}}}splash(t,e,n,i){const s=i>.8?4:i>.3?2:1;for(let o=0;o<s;o++)this.puffs.spawn(t+q(-.6,.6)*i,e+.2,n+q(-.6,.6)*i,.5+i*.8,q(-1,1),2.5+i*2,q(-1,1),1,.7,[.8,.9,1])}launchCar(t,e,n,i){const s=this.flyCars[t.type];en.setHex(t.color);const o=Math.hypot(e,n)||1,a=(i*.9+7)*(t.type==="car_bus"?.6:1),l=s.spawn(t.x,s.halfH+.2,t.z,e/o*a+q(-3,3),q(9,14),n/o*a+q(-3,3),1,1,1,en.r,en.g,en.b,t.type==="car_bus"?5:10);s.H[l]=s.halfH,this.spark(t.x,.8,t.z,6,.8),this.puffs.spawn(t.x,.6,t.z,1.1,0,1.5,0,.8,.6)}}const Tu=new Pe,Eu=new P;function $M(){const t=new yr(1,0).attributes.position,e=new Set,n=[];for(let i=0;i<t.count;i++){const s=new P().fromBufferAttribute(t,i).normalize(),o=s.toArray().map(l=>l.toFixed(3)).join(",");if(e.has(o))continue;e.add(o);const a=new Uo(.2,.55,5);a.translate(0,1.05,0),a.applyQuaternion(new Pe().setFromUnitVectors(new P(0,1,0),s)),n.push(a.index?a.toNonIndexed():a)}return n.forEach(i=>i.deleteAttribute("uv")),br(n)}class KM{constructor(t,e=null){if(this.center=new P,this.onStep=null,this.sizeMul=1,e&&e.__pivots&&e.mon_body){this.monsters={};for(const s of To){if(!e[s.prefix+"body"])continue;const o=new Hv(t,e,s.prefix,{...s.anim,color:s.color});o.root.visible=!1,this.monsters[s.id]=o}this.monster=this.monsters.rex,this.group=this.monster.root,this.reset(0,0,1);return}this.group=new Ne,this.spin=new Ne,this.group.add(this.spin);const n=new ee(new yr(1,1),new xr({color:4015188,roughness:.45,metalness:.35,flatShading:!0}));n.castShadow=!0;const i=new ee($M(),new xr({color:16747069,emissive:16730640,emissiveIntensity:.55,roughness:.4,flatShading:!0}));i.castShadow=!0,this.spikeMat=i.material,this.spin.add(n,i),t.add(this.group),this.reset(0,0,1)}setMonster(t,e=1){if(this.sizeMul=e,!this.monsters||!this.monsters[t])return;const n=this.group.visible;for(const i of Object.values(this.monsters))i.root.visible=!1;this.monster=this.monsters[t],this.group=this.monster.root,this.group.visible=n,this.monster.reset()}reset(t,e,n){this.x=this.px=t,this.z=this.pz=e,this.vx=0,this.vz=0,this.level=n,this.xp=0,this.r=wa(n)*this.sizeMul,this.power=Gh(n),this.need=Wh(n),this.rVis=this.r,this.rVel=0,this.dashT=0,this.dashCd=0,this.rMul=1,this.rampage=!1,this.monster&&this.monster.reset(),this.render(1,0)}setRMul(t){this.rMul=t,this.r=wa(this.level)*t*this.sizeMul,this.rVel+=5}get speed(){return Math.hypot(this.vx,this.vz)}get dashing(){return this.dashT>0}addXp(t){this.xp+=t;let e=0;for(;this.xp>=this.need;)this.xp-=this.need,this.level++,this.need=Wh(this.level),e++;return e&&(this.r=wa(this.level)*this.rMul*this.sizeMul,this.power=Gh(this.level),this.rVel+=6),e}step(t,e,n,i){const s=Je.accel*i.speedMult,o=(Je.baseSpeed+this.r*2.2)*i.speedMult;if(e!==0||n!==0){const c=this.speed;if(c>.1&&(this.vx*e+this.vz*n)/c<.3){const u=Math.exp(-t*3.5);this.vx*=u,this.vz*=u}this.vx+=e*s*t,this.vz+=n*s*t}else{const c=Math.exp(-t*1.8);this.vx*=c,this.vz*=c}if(this.dashT>0)this.dashT-=t;else{const c=this.speed;if(c>o){const h=Math.max(o/c,1-t*5);this.vx*=h,this.vz*=h}}this.dashCd>0&&(this.dashCd-=t),this.px=this.x,this.pz=this.z,this.x+=this.vx*t,this.z+=this.vz*t;const l=ae.bound-this.r;this.x>l&&(this.x=l,this.vx=-Math.abs(this.vx)*.5),this.x<-l&&(this.x=-l,this.vx=Math.abs(this.vx)*.5),this.z>l&&(this.z=l,this.vz=-Math.abs(this.vz)*.5),this.z<-l&&(this.z=-l,this.vz=Math.abs(this.vz)*.5)}tryDash(t,e,n){if(this.dashCd>0)return!1;let i=t,s=e;if(!i&&!s){const l=this.speed;l<.5?(i=0,s=-1):(i=this.vx/l,s=this.vz/l)}const o=Math.hypot(i,s)||1,a=(Je.dashSpeed+this.r*4)*n.speedMult;return this.vx=i/o*a,this.vz=s/o*a,this.dashT=Je.dashTime,this.dashCd=n.dashCooldown,!0}render(t,e){e>0&&(this.rVel+=((this.r-this.rVis)*160-this.rVel*11)*e,this.rVis+=this.rVel*e);const n=this.px+(this.x-this.px)*t,i=this.pz+(this.z-this.pz)*t;if(this.monster){this.center.set(n,this.rVis*1.5*jn,i),this.monster.update(e,n,i,this.vx,this.vz,this.rVis,this.dashing,this.rampage,this.onStep);return}this.center.set(n,this.rVis,i),this.group.position.set(n,this.rVis,i),this.group.scale.setScalar(this.rVis);const s=this.speed;s>.01&&e>0&&(Eu.set(this.vz/s,0,-this.vx/s),Tu.setFromAxisAngle(Eu,s*e/this.rVis),this.spin.quaternion.premultiply(Tu)),this.spikeMat.emissiveIntensity=this.rampage?3.6:this.dashing?2.2:.55}}const Au=new P,ui=new P,ss=new P,Ru=new P,Cu=.12;class ZM{constructor(t){this.cam=t,this.t=new P,this.dist=30,this.trauma=0,this.time=0,this.fovKick=0,this.baseFov=50,this.orbitA=0,this.cineMix=0}snap(t,e,n,i){this.aspect=i,this.t.set(t,n*.5,e),this.dist=this.wantDist(n,i)}wantDist(t,e){let n=21+t*7.5;return e<1.25&&(n*=1+(1.25-e)*.95),n}shake(t){this.trauma=Math.min(1,this.trauma+t)}kick(t){this.fovKick=Math.min(1,this.fovKick+t)}zoomOut(t){this.extra=Math.max(this.extra||0,t)}cinematic(t,e,n,i,s,o,a,l){this.cine={t:0,T:o,px:t,pz:e,dx:n,dz:i,h:s,half:a,side:1,spin:1,dk:1,hk:1,blocked:l,picked:!1}}pickCine(t){if(t.picked=!0,!t.blocked)return;Ru.set(t.px-t.dx*2,t.h*.7,t.pz-t.dz*2);let e=1/0;const n={};for(const i of[1,-1])for(const s of[1,-1])for(const o of[1,.75])for(const a of[1,1.8]){Object.assign(t,{side:i,spin:s,dk:o,hk:a});let l=(i<0?.1:0)+(s<0?.05:0)+(o<1?.2:0)+(a>1?.3:0);for(const c of[.2,.5,.85])this.cinePose(t,c*t.T,ui,ss),l+=t.blocked(ui,ss)+this.cineCrowd(t,ui),c<.3&&(l+=t.blocked(ui,Ru));l<e&&(e=l,Object.assign(n,{side:i,spin:s,dk:o,hk:a}))}Object.assign(t,n)}cineCrowd(t,e){const n=e.x-t.px,i=e.z-t.pz,s=n*t.dx+i*t.dz,o=Math.abs(i*t.dx-n*t.dz);return Math.hypot(Math.max(0,t.h*.4-s,s-t.h),Math.max(0,o-t.half-2))<Math.max(18,t.h*.6)?3:0}cinePose(t,e,n,i){const s=t.px+t.dx*t.h*.25,o=t.pz+t.dz*t.h*.25;i.set(s,t.h*.35,o);const a=(.35+e*.15)*t.spin,l=-t.dz*t.side,c=t.dx*t.side,h=this.aspect||1.6,u=(Math.max(28,t.h*1.2)+t.half)*t.dk*(h<1.25?1+(1.25-h)*.95:1),f=l*Math.cos(a)-t.dx*Math.sin(a)*.6,d=c*Math.cos(a)-t.dz*Math.sin(a)*.6,m=Math.max(0,e-(t.T-.9))*(4+t.h*.15);n.set(s+f*u,(5+t.h*.17)*t.hk+m,o+d*u)}update(t,e,n,i,s,o,a){if(this.time+=t,this.aspect=a,this.cineMix=0,this.cine){const l=this.cine;if(l.t+=t,l.t>=l.T)this.cine=null;else if(l.t>=Cu){l.picked||this.pickCine(l),this.followPose(t,e,n,i,s,o,a);const c=this.cam.position.x,h=this.cam.position.y,u=this.cam.position.z;this.cinePose(l,l.t,ui,ss);const f=Math.min(1,(l.t-Cu)/.3,(l.T-l.t)/.45),d=f*f*(3-2*f);this.cineMix=d,this.cam.position.set(c+(ui.x-c)*d,h+(ui.y-h)*d,u+(ui.z-u)*d),Au.set(this.t.x+(ss.x-this.t.x)*d,this.t.y+(ss.y-this.t.y)*d,this.t.z+(ss.z-this.t.z)*d),this.cam.lookAt(Au);const m=this.baseFov+8*d;Math.abs(this.cam.fov-m)>.01&&(this.cam.fov=m,this.cam.updateProjectionMatrix());return}}this.followPose(t,e,n,i,s,o,a)}followPose(t,e,n,i,s,o,a){const c=Ni(5.5,t);this.t.x+=(e+i*.32-this.t.x)*c,this.t.z+=(n+s*.32-this.t.z)*c,this.t.y=o*1.5;const h=this.extra||0;this.dist+=(this.wantDist(o,a)*(1+h)-this.dist)*Ni(h>.05?3.5:2.2,t),this.extra=Math.max(0,h-t*.4);const u=.9,f=this.trauma*this.trauma,d=this.time,m=f*1.6*(Math.sin(d*47.3)*.6+Math.sin(d*91.7)*.4),x=f*1.2*(Math.sin(d*53.1)*.6+Math.sin(d*77.9)*.4),g=f*1.6*(Math.sin(d*61.7)*.6+Math.sin(d*83.3)*.4);this.cam.position.set(this.t.x+m,this.t.y+Math.sin(u)*this.dist+x,this.t.z+Math.cos(u)*this.dist+g),this.cam.lookAt(this.t.x+m*.3,this.t.y,this.t.z+g*.3),this.trauma=Math.max(0,this.trauma-t*1.7),this.fovKick=Math.max(0,this.fovKick-t*2.5);const p=this.baseFov+this.fovKick*9;Math.abs(this.cam.fov-p)>.01&&(this.cam.fov=p,this.cam.updateProjectionMatrix())}hero(t,e,n,i){this.time+=t;const s=this.time,o=Math.sin(s*.15)*.07,a=i*(8.8+Math.sin(s*.11)*1),l=this.trauma*this.trauma,c=l*.9*Math.sin(s*47.3),h=l*.7*Math.sin(s*53.1);this.cam.position.set(e+Math.sin(o)*a+c,i*1.45+h,n+Math.cos(o)*a),this.cam.lookAt(e,i*2.05,n),this.trauma=Math.max(0,this.trauma-t*1.7),this.cam.fov!==this.baseFov&&(this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix())}orbit(t){this.time+=t,this.orbitA+=t*.07;const e=150;this.cam.position.set(Math.sin(this.orbitA)*e,95,Math.cos(this.orbitA)*e),this.cam.lookAt(0,12,0),this.cam.fov!==this.baseFov&&(this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix())}}class JM{constructor(t){this.keys=new Set,this.dashQueued=!1,this.joy={id:-1,sx:0,sy:0,x:0,y:0},this.joyEl=document.getElementById("joy"),this.knob=this.joyEl.querySelector(".knob"),this.R=56,this.lastKind="mouse",this.ballScreen=null;const e=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];window.addEventListener("keydown",s=>{e.includes(s.code)&&s.preventDefault(),this.keys.add(s.code),!s.repeat&&["Space","ShiftLeft","ShiftRight","KeyJ"].includes(s.code)&&(this.dashQueued=!0)}),window.addEventListener("keyup",s=>this.keys.delete(s.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.endJoy()}),t.addEventListener("pointerdown",s=>{if(this.lastKind=s.pointerType,s.button===2){this.dashQueued=!0;return}if(this.joy.id!==-1){this.dashQueued=!0;return}this.joy.id=s.pointerId,this.joy.mouse=s.pointerType==="mouse",this.joy.sx=this.joy.x=s.clientX,this.joy.sy=this.joy.y=s.clientY,this.joy.mouse||(this.joyEl.style.left=s.clientX+"px",this.joyEl.style.top=s.clientY+"px",this.knob.style.transform="translate(0px,0px)",this.joyEl.classList.add("on"));try{t.setPointerCapture(s.pointerId)}catch{}}),t.addEventListener("pointermove",s=>{if(s.pointerId!==this.joy.id||(this.joy.x=s.clientX,this.joy.y=s.clientY,this.joy.mouse))return;let o=this.joy.x-this.joy.sx,a=this.joy.y-this.joy.sy;const l=Math.hypot(o,a);if(l>this.R){const c=(l-this.R)/l;this.joy.sx+=o*c,this.joy.sy+=a*c,this.joyEl.style.left=this.joy.sx+"px",this.joyEl.style.top=this.joy.sy+"px",o=this.joy.x-this.joy.sx,a=this.joy.y-this.joy.sy}this.knob.style.transform=`translate(${o}px,${a}px)`});const n=s=>{s.pointerId===this.joy.id&&this.endJoy()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("contextmenu",s=>s.preventDefault()),document.getElementById("dashBtn").addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),this.dashQueued=!0})}endJoy(){this.joy.id=-1,this.joyEl.classList.remove("on")}move(){const t=this.keys;let e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyS")||t.has("ArrowDown")?1:0)-(t.has("KeyW")||t.has("ArrowUp")?1:0);if(e||n){const i=Math.hypot(e,n);return{x:e/i,y:n/i}}if(this.joy.id!==-1&&this.joy.mouse&&this.ballScreen){const i=this.ballScreen,s=this.joy.x-i.x,o=this.joy.y-i.y,a=Math.hypot(s,o);if(a<16)return{x:0,y:0};const l=Math.min(1,(a-16)/110);return{x:s/a*l,y:o/a*l}}if(this.joy.id!==-1){const i=this.joy.x-this.joy.sx,s=this.joy.y-this.joy.sy,o=Math.hypot(i,s);if(o<8)return{x:0,y:0};const a=Math.min(1,(o-8)/(this.R-20));return{x:i/o*a,y:s/o*a}}return{x:0,y:0}}consumeDash(){const t=this.dashQueued;return this.dashQueued=!1,t}reset(){this.dashQueued=!1,this.endJoy()}}class QM{constructor(){this.ctx=null,this.muted=!1,this.vol={music:1,sfx:1},this.lastBoom=0,this.music={on:!1,step:0,next:0,timer:null}}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.85,this.master.connect(e.destination);const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,n.connect(this.master),this.sfx=e.createGain(),this.sfx.gain.value=.9*this.vol.sfx,this.sfx.connect(n),this.mus=e.createGain(),this.mus.gain.value=.3*this.vol.music,this.mus.connect(n);const i=e.sampleRate;this.noiseBuf=e.createBuffer(1,i,e.sampleRate);const s=this.noiseBuf.getChannelData(0);for(let o=0;o<i;o++)s[o]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.ctx&&this.master.gain.setTargetAtTime(t?0:.85,this.ctx.currentTime,.03)}setVolumes(t,e){if(this.vol={music:t,sfx:e},!this.ctx)return;const n=this.ctx.currentTime;this.mus.gain.setTargetAtTime(.3*t,n,.03),this.sfx.gain.setTargetAtTime(.9*e,n,.03)}get ok(){return this.ctx&&this.ctx.state==="running"&&!this.muted}noise(t,e,n,i,s,o=this.ctx.currentTime,a=this.sfx,l=1){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuf,c.loop=!0;const h=this.ctx.createBiquadFilter();h.type=e,h.Q.value=l,h.frequency.setValueAtTime(n,o),h.frequency.exponentialRampToValueAtTime(Math.max(20,i),o+t);const u=this.ctx.createGain();u.gain.setValueAtTime(s,o),u.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(h).connect(u).connect(a),c.start(o,Math.random()*.5),c.stop(o+t+.05)}tone(t,e,n,i,s,o=this.ctx.currentTime,a=this.sfx){const l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o+i);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.005),c.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c).connect(a),l.start(o),l.stop(o+i+.05)}boom(t=.5){if(!this.ok)return;const e=this.ctx.currentTime;if(e-this.lastBoom<.035)return;this.lastBoom=e;const n=Math.min(1,t);this.noise(.22+n*.6,"lowpass",1400+n*900,90,.45+n*.5),this.tone("sine",120-n*30,34,.18+n*.45,.35+n*.55),n>.3&&this.noise(.08,"highpass",3e3,1500,.2*n)}crunch(){this.ok&&(this.noise(.09,"bandpass",2600,700,.4,void 0,void 0,2),this.tone("square",240,90,.06,.08))}splash(){this.ok&&(this.noise(.6,"bandpass",2200,700,.32,void 0,void 0,.7),this.crunch())}clank(){this.ok&&(this.tone("triangle",520,470,.14,.32),this.tone("square",1310,1220,.08,.05),this.noise(.05,"highpass",4e3,2500,.18))}coin(t=0){if(!this.ok)return;const e=880*Math.pow(2,Math.min(t,18)/12);this.tone("square",e,e,.07,.05)}levelUp(){if(!this.ok)return;const t=this.ctx.currentTime;[523,659,784,1047].forEach((e,n)=>this.tone("triangle",e,e,.16,.22,t+n*.07))}roar(t=1){if(!this.ok)return;const e=this.ctx,n=e.currentTime;if(n-(this.lastRoar||0)<.4)return;this.lastRoar=n;const i=Math.min(t,2),s=.75+i*.45,o=105-i*22,a=e.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(o,n),a.frequency.linearRampToValueAtTime(o*1.45,n+.16),a.frequency.exponentialRampToValueAtTime(o*.55,n+s);const l=e.createOscillator();l.frequency.value=26;const c=e.createGain();if(c.gain.value=o*.12,l.connect(c).connect(a.frequency),!this.dist){const d=new Float32Array(256);for(let m=0;m<256;m++)d[m]=Math.tanh((m/255*2-1)*4);this.dist=d}const h=e.createWaveShaper();h.curve=this.dist;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(1100,n),u.frequency.exponentialRampToValueAtTime(260,n+s);const f=e.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(.42,n+.07),f.gain.setValueAtTime(.42,n+s*.55),f.gain.exponentialRampToValueAtTime(.001,n+s),a.connect(h).connect(u).connect(f).connect(this.sfx),a.start(n),a.stop(n+s+.05),l.start(n),l.stop(n+s+.05),this.noise(s*.9,"bandpass",900,260,.3,n,this.sfx,2.5)}stomp(t=.5){if(!this.ok||t<.05)return;const e=this.ctx.currentTime;e-(this.lastStomp||0)<.12||(this.lastStomp=e,this.tone("sine",70-t*25,28,.16+t*.14,.18+t*.32),this.noise(.12+t*.1,"lowpass",380,60,.08+t*.18))}pickOpen(){if(!this.ok)return;const t=this.ctx.currentTime;[523,784,1047,1568].forEach((e,n)=>this.tone("triangle",e,e*1.01,.24,.12,t+n*.05)),this.noise(.35,"highpass",4e3,9e3,.06,t)}pick(){if(!this.ok)return;const t=this.ctx.currentTime;[392,523,659,784].forEach(e=>this.tone("triangle",e,e,.45,.1,t)),this.tone("sawtooth",220,880,.3,.05,t),this.noise(.3,"bandpass",600,3e3,.12,t,this.sfx,1.2)}breath(){if(!this.ok)return;const t=this.ctx.currentTime;this.noise(.85,"bandpass",500,1500,.45,t,this.sfx,.8),this.noise(.8,"lowpass",400,120,.3,t)}zap(){if(!this.ok)return;const t=this.ctx.currentTime;for(let e=0;e<4;e++)this.noise(.05,"highpass",3e3,6e3,.22,t+e*.035);this.tone("square",1800,120,.22,.05,t),this.tone("sawtooth",90,40,.3,.12,t)}whoosh(){this.ok&&this.noise(.38,"bandpass",280,2400,.4,void 0,void 0,2)}missile(){if(!this.ok)return;const t=this.ctx.currentTime;t-(this.lastMissile||0)<.05||(this.lastMissile=t,this.noise(.22,"highpass",1800,5200,.12,t),this.tone("sawtooth",320,950,.18,.04,t))}dash(){this.ok&&this.noise(.28,"bandpass",500,2600,.35,void 0,void 0,1.5)}collapse(){this.ok&&(this.noise(2.4,"lowpass",500,50,.95),this.tone("sine",70,28,1.6,.8))}tick(t=!1){this.ok&&this.tone("square",t?1500:1100,t?1500:1100,.04,.06)}buzzer(){this.ok&&(this.tone("sawtooth",330,160,.7,.18),this.tone("sawtooth",336,164,.7,.14))}siren(){if(!this.ok)return;const t=this.ctx.currentTime;for(let e=0;e<2;e++)this.tone("square",960,640,.3,.045,t+e*.32),this.tone("square",640,960,.3,.03,t+e*.32+.16)}cannon(){this.ok&&(this.noise(.3,"lowpass",900,120,.4),this.tone("sine",95,40,.3,.45))}hurt(){this.ok&&(this.tone("sawtooth",170,55,.28,.22),this.noise(.18,"lowpass",1400,200,.35))}explode(t=1){this.ok&&(this.lastBoom=0,this.boom(t),this.noise(.5+t*.4,"highpass",2500,800,.18*t))}timber(){this.ok&&(this.noise(1.1,"lowpass",700,70,.45),this.tone("triangle",150,48,1,.3))}rampageStart(){if(!this.ok)return;const t=this.ctx.currentTime;[262,330,392,523,659,784].forEach((e,n)=>this.tone("sawtooth",e,e*1.02,.2,.1,t+n*.05)),this.noise(.7,"bandpass",300,3200,.35,t,void 0,1.2)}setTempo(t){this.music.bpm=t}buy(){if(!this.ok)return;const t=this.ctx.currentTime;this.tone("square",988,988,.06,.07,t),this.tone("square",1319,1319,.12,.07,t+.06)}startMusic(){!this.ctx||this.music.on||(this.music.on=!0,this.music.step=0,this.music.next=this.ctx.currentTime+.1,this.music.timer=setInterval(()=>this.schedule(),40))}stopMusic(){this.music.on=!1,clearInterval(this.music.timer)}schedule(){if(!this.ctx||!this.music.on)return;const t=60/(this.music.bpm||128)/4,e=[110,87.31,130.81,98];for(;this.music.next<this.ctx.currentTime+.15;){const n=this.music.step%16,i=Math.floor(this.music.step/16)%4,s=this.music.next,o=this.mus;if(n%4===0&&this.tone("sine",150,42,.16,.9,s,o),(n===4||n===12)&&this.noise(.13,"bandpass",1900,1200,.38,s,o,.8),n%4===2&&this.noise(.04,"highpass",8e3,6e3,.14,s,o),[0,3,6,8,11,14].includes(n)){const a=e[i]*(n===6||n===14?2:1);this.tone("sawtooth",a,a,.11,.16,s,o)}if(i%2===1&&(n===2||n===10)){const a=e[i]*4;this.tone("square",a,a,.08,.035,s,o)}this.music.next+=t,this.music.step++}}}const Jf=["start","speed","time","cash","dash","armor","fire","tail","stomp","missile","roar","hide","stride","horns","claws","hunger","rage","gold","snack","loot","sunny","neon","lock"],vo=6,tb=Math.ceil(Jf.length/vo);function Vn(r){const t=Jf.indexOf(r);if(t<0)return"";const e=t%vo/(vo-1)*100,n=Math.floor(t/vo)/(tb-1)*100;return`<i class="ico" style="background-position:${+e.toFixed(3)}% ${+n.toFixed(3)}%" aria-hidden="true"></i>`}const It=r=>document.getElementById(r);class eb{constructor(){this.el={hud:It("hud"),cash:It("cashVal"),cashPill:document.querySelector(".cash"),timer:It("timer"),cityFill:It("cityFill"),cityPct:It("cityPct"),lvl:It("lvl"),levelBox:It("levelBox"),xpFill:It("xpFill"),combo:It("combo"),dash:It("dashBtn"),banner:It("banner"),floaters:It("floaters"),title:It("title"),results:It("results"),resTitle:It("resTitle"),resEarned:It("resEarned"),resStats:It("resStats"),bank:It("bankVal"),shop:It("shop"),again:It("againBtn"),mute:It("muteBtn"),hint:It("hint"),hintText:It("hintText"),bossBar:It("bossBar"),bossFill:It("bossFill"),wanted:It("wanted"),tbonus:It("tbonus"),hpFill:It("hpFill"),rageFill:It("rageFill"),rageBar:document.querySelector(".bar.rage"),rageLbl:It("rageLbl"),fx:It("fx"),monsters:It("monsters"),cities:It("cities"),pick:It("pick"),pickTitle:It("pickTitle"),pickCards:It("pickCards"),skillBar:It("skillBar"),pause:It("pause"),pauseBtn:It("pauseBtn"),resume:It("resumeBtn"),quit:It("quitBtn"),volMusic:It("volMusic"),volSfx:It("volSfx"),qualSeg:It("qualSeg"),pauseHint:It("pauseHint"),missions:It("missions"),daily:It("daily"),dailyDay:It("dailyDay"),dailyPips:It("dailyPips"),dailyBtn:It("dailyBtn"),dailyAmt:It("dailyAmt"),dailyNext:It("dailyNext")},this.fl=[];for(let t=0;t<30;t++){const e=document.createElement("div");e.className="fl",e.style.opacity="0",this.el.floaters.appendChild(e),this.fl.push({d:e,on:!1,x:0,y:0,t:0,T:.9})}this.flNext=0,this.cache={},this.comboShown=0}put(t,e,n,i="textContent"){this.cache[t]!==n&&(this.cache[t]=n,i==="width"?e.style.width=n:e[i]=n)}show(t,e){this.el[t].classList.toggle("hidden",!e)}showPause(t,e){this.show("pause",t),t&&(this.el.volMusic.value=String(Math.round(e.music*100)),this.el.volSfx.value=String(Math.round(e.sfx*100)),this.quality(e.quality),this.el.pauseHint.classList.toggle("hidden",!!e.touch))}quality(t){for(const e of this.el.qualSeg.children)e.classList.toggle("on",e.dataset.q===t)}missions(t){const e=this.el.missions;if(e.children.length!==t.list.length){e.innerHTML=t.list.map(()=>'<div class="ms"><span class="t"></span><b></b></div>').join("");for(const n of Object.keys(this.cache))n.startsWith("ms")&&delete this.cache[n]}t.list.forEach((n,i)=>{const s=e.children[i],o=t.progress(n);this.put("ms"+i+"t",s.firstChild,n.text),this.put("ms"+i+"p",s.lastChild,n.done?"✓":n.stat==="city"?`${o}%`:`${o}/${n.goal}`),this.put("ms"+i+"c",s,n.done?"ms done":"ms","className")})}showDaily(t){this.el.dailyDay.textContent=String(t.streak),this.el.dailyAmt.textContent=We(t.cash),[...this.el.dailyPips.children].forEach((e,n)=>e.classList.toggle("on",n<Math.min(t.streak,7))),this.el.daily.classList.remove("claimed"),this.show("daily",!0)}dailyClaimed(t){this.el.daily.classList.add("claimed"),this.el.dailyBtn.textContent=`✓ +$${We(t)} IN BANK`,setTimeout(()=>this.hideDaily(),1600)}hideDaily(){this.show("daily",!1)}hud(t){this.put("cash",this.el.cash,We(t.cash));const e=Math.ceil(Math.max(0,t.time));this.put("time",this.el.timer,String(e)),this.put("low",this.el.timer,e<=10?"low txt":"txt","className");const n=Math.floor(t.city*100);this.put("cityW",this.el.cityFill,Math.min(100,t.city*100).toFixed(1)+"%","width"),this.put("cityP",this.el.cityPct,`CITY ${n}%`),this.put("lvl",this.el.lvl,`LV ${t.level}`),this.put("xp",this.el.xpFill,(t.xp*100).toFixed(1)+"%","width"),this.el.dash.style.setProperty("--cd",t.dashCd.toFixed(3))}stars(t,e=!1){const n=this.el.wanted.children;for(let i=0;i<n.length;i++)n[i].classList.toggle("on",i<t);e&&this.restart(this.el.wanted,"flash")}bars(t,e,n){this.put("hpW",this.el.hpFill,(Math.max(0,t)*100).toFixed(1)+"%","width"),this.put("rageW",this.el.rageFill,(Math.max(0,e)*100).toFixed(1)+"%","width");const i=n||e>=1;this.put("rageFull",this.el.rageBar,i?"bar rage full":"bar rage","className"),this.put("rageLbl",this.el.rageLbl,n?"RAMPAGE!":"RAMPAGE")}showPick(t,e,n){const i=this.el.pickCards;i.innerHTML="",this.el.pickTitle.textContent=`LEVEL ${t}!`,e.forEach((s,o)=>{const a=document.createElement("button");a.className=`pcard ${s.kind}${s.lv===0?" new":""}`,a.style.animationDelay=(o*.08).toFixed(2)+"s";const l=s.kind==="extra"?"BONUS":s.lv===0?"NEW!":`LV ${s.lv} → ${s.lv+1}`,c=s.max?"●".repeat(s.lv+1)+"○".repeat(Math.max(0,s.max-s.lv-1)):"",h=s.kind==="active"?"AUTO POWER":s.kind==="passive"?"PASSIVE":"";a.innerHTML=`<span class="pk-key">${o+1}</span><span class="pk-ic">${Vn(s.icon)}</span><span class="pk-tx"><span class="pk-nm">${s.name}</span><span class="pk-lv">${l}</span><span class="pk-ds">${s.desc}</span><span class="pk-pips">${c}</span><span class="pk-tag">${h}</span></span>`,a.addEventListener("click",u=>{u.stopPropagation(),n(o)}),i.appendChild(a)}),this.show("pick",!0)}hidePick(){this.show("pick",!1)}skillBar(t){const e=t.map(i=>i.id+i.lv).join(","),n=this.el.skillBar;this.cache.skills!==e&&(this.cache.skills=e,n.innerHTML=t.map(i=>`<div class="sk ${i.kind}">${Vn(i.icon)}<b>${i.lv}</b></div>`).join(""));for(let i=0;i<t.length;i++){const s=n.children[i];if(!s)continue;const o=t[i],a=o.cd.toFixed(2);s.dataset.cd!==a&&(s.dataset.cd=a,s.style.setProperty("--cd",a)),s.classList.toggle("fire",o.flash>0)}}hurt(){this.restart(this.el.fx,"hurt")}rampage(t){this.el.fx.classList.toggle("rampage",t)}timeBonus(t){this.el.tbonus.textContent="+"+t.toFixed(1)+"s",this.restart(this.el.tbonus,"show")}restart(t,e){t.classList.remove(e),t.offsetWidth,t.classList.add(e)}hint(t){t?(this.put("hintT",this.el.hintText,t),this.el.hint.classList.add("show")):this.el.hint.classList.remove("show")}boss(t){const e=t===null;this.put("bossHidden",this.el.bossBar,e?"hidden":"","className"),e||this.put("bossW",this.el.bossFill,(t*100).toFixed(1)+"%","width")}countUp(t,e,n=900){const i=performance.now(),s=o=>{const a=Math.min(1,(o-i)/n);t.textContent=We(e*(1-Math.pow(1-a,3))),a<1&&requestAnimationFrame(s)};t.textContent="0",requestAnimationFrame(s)}bumpCash(){const t=this.el.cashPill;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}levelUp(){const t=this.el.levelBox;t.classList.remove("up"),t.offsetWidth,t.classList.add("up")}combo(t){const e=this.el.combo;if(t<3){this.comboShown&&e.classList.remove("show"),this.comboShown=0;return}if(t===this.comboShown)return;this.comboShown=t;const n=(1+Math.min(t,40)*.05).toFixed(2).replace(/0$/,"");e.innerHTML=`x${t}<small>COMBO &middot; CASH x${n}</small>`,e.style.color=t>=30?"#ff4a3d":t>=15?"#ff9a3c":"#ffcf3a",e.classList.add("show"),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}banner(t,e="",n=!1){const i=this.el.banner;i.innerHTML=t+(e?`<small>${e}</small>`:""),i.className="banner txt"+(n?" gold":""),i.offsetWidth,i.classList.add("show")}floater(t,e,n,i=!1){const s=this.fl[this.flNext];this.flNext=(this.flNext+1)%this.fl.length,s.on=!0,s.x=t+(Math.random()-.5)*30,s.y=e-10,s.t=0,s.T=i?1.3:.85,s.d.textContent=n,s.d.className=i?"fl big":"fl"}updateFloaters(t){for(const e of this.fl){if(!e.on)continue;e.t+=t;const n=e.t/e.T;if(n>=1){e.on=!1,e.d.style.opacity="0";continue}const i=e.y-70*(1-Math.pow(1-n,2)),s=n<.15?.6+n/.15*.6:1.2-Math.min(.2,(n-.15)*.6);e.d.style.transform=`translate(${e.x}px, ${i}px) translate(-50%, -50%) scale(${s})`,e.d.style.opacity=String(n>.7?(1-n)/.3:1)}}results(t,e){this.el.banner.className="banner txt",this.el.resTitle.textContent=t.wrecked?"WRECKED!":t.boss?"CITY CRUSHED!":t.quit?"ROUND OVER":"TIME'S UP!",this.countUp(this.el.resEarned,t.earned),this.el.resStats.innerHTML=`<span>Destroyed <b>${Math.floor(t.city*100)}%</b></span><span>Best combo <b>x${t.bestCombo}</b></span><span>Reached <b>LV ${t.level}</b></span><span>Smashed <b>${t.smashed}</b></span><span>Cops &amp; tanks <b>${t.cops||0}</b></span>`+(t.missions?`<span>Missions <b>${t.missions.done}/${t.missions.total}</b>${t.missions.cash?` <b class="res-ms">+$${We(t.missions.cash)}</b>`:""}</span>`:"")+(t.powers&&t.powers.length?`<span class="res-pw">Powers ${t.powers.map(n=>`${Vn(n.icon)}<b>${n.lv}</b>`).join(" ")}</span>`:"")+(t.newCity?`<span class="res-new">${Vn(t.newCity.icon)} ${t.newCity.name} UNLOCKED! Pick it below</span>`:""),this.el.bank.textContent=We(e),this.el.dailyNext.textContent=t.dailyNext?`Come back tomorrow for DAY ${t.dailyNext.streak} bonus: +$${We(t.dailyNext.cash)}`:""}shop(t,e){const n=this.el.shop;n.innerHTML="",Uv.forEach((i,s)=>{const o=t.upg[i.id],a=o>=i.max,l=Uf(i,o),c=document.createElement("div");c.className="card",c.innerHTML=`<div class="ic">${Vn(i.icon)}</div><div class="nm">${i.name}</div><div class="lv">LV ${o}${a?" (MAX)":""}</div><div class="ef">${a?i.eff(o):"&rarr; "+i.eff(o+1)}</div>`;const h=document.createElement("button");h.className="buy",h.textContent=a?"MAX":`$${We(l)}`,h.disabled=a||t.cash<l,h.addEventListener("click",()=>e(i,s)),c.appendChild(h),n.appendChild(c)}),this.el.bank.textContent=We(t.cash)}cities(t,e){const n=this.el.cities;n.innerHTML="";for(const i of Es){const s=Rl(t,i),o=(t.city||"sunny")===i.id&&s,a=document.createElement("div");a.className=`ccard ${i.theme}${o?" sel":""}${s?"":" locked"}`,a.innerHTML=`<div class="cic">${Vn(s?i.icon:"lock")}</div><div class="ctx"><div class="cnm">${i.name}</div><div class="ctg">${i.tag}</div></div>`;const l=document.createElement("button");l.className="mbtn",l.innerHTML=o?"HERE":s?"GO":`${Vn("lock")} TOPPLE THE TOWER`,l.disabled=o||!s,l.addEventListener("click",()=>e(i.id)),a.appendChild(l),n.appendChild(a)}}monsters(t,e){const n=this.el.monsters;n.innerHTML="";for(const i of To){const s=Ff(t,i),o=t.monster===i.id,a=document.createElement("div");a.className="mcard"+(o?" sel":"")+(s.owned?"":" locked"),a.style.setProperty("--mc",i.color),a.innerHTML=`<img class="mimg" src="./portraits/${i.id}.png" alt="${i.name}" draggable="false"><div class="mnm">${i.name}</div><div class="mtg">${i.tag}</div>`;const l=document.createElement("button");l.className="mbtn",l.innerHTML=o?"PLAYING":s.owned?"PLAY":s.cost?`UNLOCK ${We(s.cost)}`:s.free?"UNLOCK!":`${Vn("lock")} TOPPLE THE TOWER`,l.disabled=o||!s.owned&&!(s.canBuy||s.free),l.addEventListener("click",()=>e(i.id)),a.appendChild(l),n.appendChild(a)}}flashCard(t){const e=this.el.shop.children[t];e&&(e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash"))}}const Pu="wreckball_city_v1",Lu=()=>({cash:0,upg:{start:0,speed:0,time:0,cash:0,dash:0,armor:0},best:0,rounds:0,bossKills:0,muted:!1,vol:{music:1,sfx:1},quality:"auto",daily:null,monster:"rex",city:"sunny",owned:["rex"]}),Mn={data:Lu(),load(){try{const r=localStorage.getItem(Pu);if(r){const t=JSON.parse(r),e=Lu();this.data={...e,...t,upg:{...e.upg,...t.upg||{}},vol:{...e.vol,...t.vol||{}}}}}catch{}return this.data},write(){try{localStorage.setItem(Pu,JSON.stringify(this.data))}catch{}}},nb=[{id:"topple",stat:"topples",t:[8,15,25],w:1,text:r=>`Topple ${r} buildings`},{id:"tall",stat:"tall",t:[2,4,6],w:1.2,text:r=>`Topple ${r} skyscrapers`},{id:"cars",stat:"cars",t:[8,14,20],w:1,text:r=>`Smash ${r} cars`},{id:"cops",stat:"cops",t:[10,20,35],w:1.1,text:r=>`Wreck ${r} police`},{id:"combo",stat:"combo",t:[30,60,120],w:1,text:r=>`Hit a x${r} combo`},{id:"city",stat:"city",t:[20,35,50],w:1.2,text:r=>`Destroy ${r}% of the city`},{id:"booms",stat:"booms",t:[4,8,12],w:1,text:r=>`Blow up ${r} explosives`},{id:"stars",stat:"stars",t:[3,4,5],w:1.2,text:r=>`Reach ${r} wanted stars`},{id:"level",stat:"level",t:[7,10,13],w:1,rel:!0,text:r=>`Reach LV ${r}`},{id:"rush",stat:"rush",t:[1,1,1],w:1.5,min:1,text:()=>"Topple 3 skyscrapers in 20s"}],ib=20;class sb{constructor(){this.list=[],this.c={}}start(t,e){const n=t.rounds<3?0:t.rounds<10?1:2,i=Math.max(1e3,Math.round(t.best*.08/100)*100),s=nb.filter(a=>(a.min||0)<=n),o=[];for(;o.length<3&&s.length;)o.push(s.splice(Math.floor(Math.random()*s.length),1)[0]);this.list=o.map(a=>{const l=a.t[n]+(a.rel?e:0);return{id:a.id,stat:a.stat,goal:l,text:a.text(l),cash:Math.round(i*a.w*(1+.25*n)/100)*100,done:!1}}),this.c={topples:0,tall:0,cars:0,cops:0,combo:0,city:0,booms:0,stars:0,level:e,rush:0},this.tallT=[],this.changed=!0}add(t,e=1){this.c[t]+=e,this.changed=!0}max(t,e){e<=this.c[t]||(this.c[t]=e,this.changed=!0)}topple(t,e){if(this.add("topples"),!(t<ib)){for(this.add("tall"),this.tallT.push(e);this.tallT.length&&this.tallT[0]<e-20;)this.tallT.shift();this.tallT.length>=3&&this.max("rush",1)}}check(){if(!this.changed)return[];this.changed=!1;const t=[];for(const e of this.list)e.done||this.c[e.stat]<e.goal||(e.done=!0,t.push(e));return t}progress(t){return Math.min(t.goal,Math.floor(this.c[t.stat]))}get doneCount(){return this.list.filter(t=>t.done).length}}const rb=[1,1.5,2,2.5,3,3.5,5],Co=r=>`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`;function Qf(r,t){const e=Math.max(3e3,r.best*.2);return Math.round(e*rb[Math.min(t,7)-1]/100)*100}function ob(r,t=new Date){const e=Co(t),n=r.daily||{day:"",streak:0};if(n.day===e)return null;const i=Co(new Date(t.getFullYear(),t.getMonth(),t.getDate()-1)),s=n.day===i?n.streak+1:1;return{streak:s,cash:Qf(r,s)}}function ab(r,t,e=new Date){r.daily={day:Co(e),streak:t.streak},r.cash+=t.cash}function lb(r,t=new Date){r.daily={day:Co(t),streak:1}}function cb(r){const e=((r.daily||{streak:0}).streak||0)+1;return{streak:e,cash:Qf(r,e)}}const hb={x:17.5,z:22,r:2.4},Ei=new P;function ub(r,t,e,n,i,s,o){let a=0,l=1;const c=[[r.x,t.x-r.x,e,n],[r.y,t.y-r.y,0,i],[r.z,t.z-r.z,s,o]];for(const[h,u,f,d]of c){if(Math.abs(u)<1e-9){if(h<f||h>d)return!1;continue}let m=(f-h)/u,x=(d-h)/u;if(m>x&&([m,x]=[x,m]),m>a&&(a=m),x<l&&(l=x),a>l)return!1}return!0}const fb=new Set([1,2,4,6,9,12,16,20,25,30,36,42,49,56]),db=6;class pb{constructor(t,e,n){this.renderer=t,this.world=new jM(t,e,n),this.scene=this.world.scene,this.camera=new Oe(50,1,.5,700),this.rig=new ZM(this.camera),this.ball=new KM(this.scene,n),this.ball.onStep=(i,s)=>this.footstep(i,s),this.ball.group.visible=!1,this.input=new JM(t.domElement),this.sound=new QM,this.ui=new eb,this.save=Mn.load(),this.sound.muted=!!this.save.muted,this.sound.setVolumes(this.save.vol.music,this.save.vol.sfx),this.ui.el.mute.classList.toggle("off",this.sound.muted),this.paused=!1,this.setQuality=null,this.stats=Xh(this.save.upg),this.state="title",this.acc=0,this.time=0,this.hitstop=0,this.slowmo=0,this.w=1,this.h=1,this.ballScr={x:0,y:0},this.cash=0,this.timeLeft=0,this.stars=0,this.lastSmash=-99,this.cineT=0,this.cineCd=0,this.cineOn=!1,this.titleT=0,this.titleRoar=1.6,this.post=null,this.chaos=new Xv(this),this.skills=new Kv(this),this.applyMonster(this.save.monster),this.applyCity(this.save.city),this.baseStats=this.stats,this.picking=!1,this.pickDelay=0,this.offers=[],this.missions=new sb,this.bindUI(),this.ui.show("title",!0),this.initDaily()}initDaily(){if(this.daily=null,!this.save.daily&&this.save.rounds===0){lb(this.save),Mn.write();return}this.daily=ob(this.save),this.daily&&this.ui.showDaily(this.daily)}claimDaily(){if(!this.daily)return 0;const t=this.daily;return this.daily=null,ab(this.save,t),Mn.write(),this.sound.coin(20),t.cash}bindUI(){const t=a=>{a&&a.preventDefault(),this.sound.unlock(),this.startRound()};this.ui.el.title.addEventListener("pointerdown",t),window.addEventListener("keydown",a=>{if((a.code==="Escape"||a.code==="KeyP")&&!a.repeat){this.paused?this.resume():this.pause();return}if(!this.paused&&((this.state==="title"||this.state==="results")&&(a.code==="Space"||a.code==="Enter")&&!a.repeat&&t(a),this.picking&&!a.repeat)){const l={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2}[a.code];l!==void 0&&this.choosePick(l)}}),this.ui.el.again.addEventListener("click",()=>t());const e=document.getElementById("statsBtn"),n=document.getElementById("statsText");e.addEventListener("click",()=>{if(!this.playtest||!this.playtest.on)return;const a=this.playtest.text(),l=()=>{e.textContent="✓ 已复制，去群里粘贴吧",e.classList.add("done")},c=()=>{n.value=a,n.classList.remove("hidden"),n.focus(),n.select(),e.textContent="自动复制失败：请长按或用 Ctrl+C 复制下面的文字"};try{navigator.clipboard.writeText(a).then(l,c)}catch{c()}}),this.ui.el.mute.addEventListener("pointerdown",a=>{a.stopPropagation(),this.sound.unlock();const l=!this.sound.muted;this.sound.setMuted(l),this.save.muted=l,Mn.write(),this.ui.el.mute.classList.toggle("off",l)});const i=()=>{this.sound.ctx&&this.sound.unlock()};for(const a of["touchend","click","keydown"])window.addEventListener(a,i,{passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(),this.sound.ctx&&(document.hidden?this.sound.ctx.suspend():this.sound.ctx.resume())});const s=this.ui.el;s.pauseBtn.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.pause()}),s.resume.addEventListener("click",()=>this.resume()),s.quit.addEventListener("click",()=>{this.resume(),this.endRound("quit")});const o=()=>{this.save.vol={music:s.volMusic.value/100,sfx:s.volSfx.value/100},this.sound.unlock(),this.sound.setVolumes(this.save.vol.music,this.save.vol.sfx)};for(const a of[s.volMusic,s.volSfx])a.addEventListener("input",o),a.addEventListener("change",()=>Mn.write());s.dailyBtn.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.sound.unlock();const l=this.claimDaily();l&&this.ui.dailyClaimed(l)}),s.daily.addEventListener("pointerdown",a=>a.stopPropagation()),s.qualSeg.addEventListener("click",a=>{const l=a.target.dataset&&a.target.dataset.q;l&&(this.save.quality=l,Mn.write(),this.ui.quality(l),this.setQuality&&this.setQuality(l))})}pause(){this.paused||this.state!=="play"||this.picking||(this.paused=!0,this.input.reset(),this.ui.showPause(!0,{...this.save.vol,quality:this.save.quality,touch:this.touchUI()}))}resume(){this.paused&&(this.paused=!1,this.input.reset(),this.ui.showPause(!1))}resize(t,e){this.w=t,this.h=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}startRound(){this.world.reset(),this.world.shadowWide(!1);const t=this.world.cityDef.skies,e=this.world.setSky(t[this.save.rounds%t.length]);this.post&&this.post.apply(e),this.cineT=0,this.cineCd=0,this.rig.cine=null,this.baseStats=Xh(this.save.upg),this.skills.reset(),this.stats=this.combinedStats(),this.wasDashing=!1,this.picking=!1,this.paused=!1,this.ui.showPause(!1),this.pickDelay=0,this.pickCool=0,this.roundUps=0,this.landmarkTip=1.2,this.ui.hidePick();const n=ae.cell*.5,i=ae.half-3;this.ball.reset(n,i,this.stats.startLevel),this.chaos.reset(),this.missions.start(this.save,this.ball.level),this.ui.missions(this.missions);const s=this.monsterDef.start;s&&(this.skills.take(s),this.skills.cd[s]=2),this.endReason=null,this.ball.group.visible=!0,this.rig.snap(n,i,this.ball.r,this.w/this.h),this.timeLeft=this.stats.roundTime,this.cash=0,this.combo=0,this.bestCombo=0,this.lastSmash=-99,this.smashed=0,this.bossDown=!1,this.bossHinted=!1,this.bossEndT=0,this.hitstop=0,this.slowmo=0,this.lastTick=99,this.roundT=0,this.bonusTime=0,this.movedT=0,this.tooBigCd=0,this.hintOn=this.save.rounds<2,this.ui.hint(this.hintOn?this.touchUI()?"DRAG ANYWHERE TO STOMP":"HOLD MOUSE OR WASD TO STOMP  ·  SPACE = CHARGE":null),this.state="play",this.input.reset(),this.ui.show("title",!1),this.ui.show("results",!1),this.ui.show("hud",!0),this.ui.combo(0),this.ui.banner("SMASH!","Grow big &middot; Topple the tower",!0);const o=this.claimDaily();o&&(this.ui.hideDaily(),this.ui.banner(`DAILY BONUS +$${We(o)}`,"Added to your bank",!0)),this.sound.startMusic()}missionDone(t){this.cash+=t.cash,this.ui.bumpCash(),this.ui.banner("MISSION COMPLETE!",`${t.text} &middot; +$${We(t.cash)}`,!0),this.sound.coin(30)}draw(){this.world.cull(this.camera),this.post?this.post.render():this.renderer.render(this.scene,this.camera)}sightBlocked(t,e,n){const i=(o,a,l,c,h)=>{const u=Math.hypot(Math.max(0,o-t.x,t.x-a),Math.max(0,c-t.z,t.z-h));return t.y<l+1.5&&u<2?3:(t.y<l+1.5&&u<9?1:0)+(ub(t,e,o,a,l,c,h)?1:0)};let s=0;for(const o of this.world.blist){if(o===n)continue;const a=o.w/2,l=o.d/2;if(o.alive)s+=i(o.x-a,o.x+a,o.h,o.z-l,o.z+l);else if(o.fall){const c=o.x+o.fall.dx*(a+o.h),h=o.z+o.fall.dz*(l+o.h);s+=i(Math.min(o.x-a,c),Math.max(o.x+a,c),o.h,Math.min(o.z-l,h),Math.max(o.z+l,h))}}return s}setCine(t){this.cineOn!==t&&(this.cineOn=t,document.getElementById("ui").classList.toggle("cine",t),document.getElementById("letterbox").classList.toggle("on",t))}frame(t){if(be.uTime.value+=t,this.state==="title"&&this.ball.monster){const a=this.ball.monster,l=hb;this.titleT+=t,this.world.buildings.uHole.value=0,this.world.shadowWide(!1),this.world.follow(l.x,l.z+8),this.world.update(t,null),this.world.hideCarsNear(l.x,l.z,9),this.world.render(),this.ball.group.visible=!0,this.titleT>this.titleRoar&&(this.titleRoar=this.titleT+6.5,a.roar(1.4),this.rig.shake(.35),this.sound.roar(1.2)),a.yaw=-Math.PI/2,a.update(t,l.x,l.z,0,0,l.r,!1,!1,null),this.rig.hero(t,l.x,l.z,l.r*jn),this.draw();return}if(this.state==="title"){this.world.buildings.uHole.value=0,this.world.shadowWide(!0),this.world.follow(0,0),this.world.update(t,null),this.world.render(),this.rig.orbit(t),this.draw();return}if(this.picking||this.paused){this.draw();return}if(this.state==="play"&&this.skills.queue>0&&this.pickCool<=0&&this.cineT<=0&&this.hitstop<=0&&!this.bossDown&&(this.pickDelay-=t,this.pickDelay<=0)){this.openPick(),this.draw();return}let e=1;this.cineT>0&&(this.cineT-=t),this.cineCd-=t,this.setCine(this.cineT>0),this.hitstop>0?(this.hitstop-=t,e=.04):this.slowmo>0?(this.slowmo-=t,e=.3):this.cineT>0&&(e=.5),this.acc+=t*e;let n=0;for(;this.acc>=eo&&n<16;)this.step(eo),this.acc-=eo,n++;n===16&&(this.acc=0);const i=this.ball;i.render(this.acc/eo,t*e),this.rig.update(t,i.group.position.x,i.group.position.z,i.vx,i.vz,i.rVis,this.w/this.h),this.camera.updateMatrixWorld(),Ei.copy(i.group.position).project(this.camera),this.ballScr.x=(Ei.x*.5+.5)*this.w,this.ballScr.y=(-Ei.y*.5+.5)*this.h,this.input.ballScreen=this.ballScr;const s=this.world.boss;this.ui.boss(s&&s.alive&&s.hpLeft<s.hp&&this.state!=="results"?s.hpLeft/s.hp:null);const o=this.world.buildings;if(o.uBall.value.copy(i.center).applyMatrix4(this.camera.matrixWorldInverse),o.uHole.value=(i.rVis*2.4+2.2)*(1-this.rig.cineMix),o.uBack.value=i.rVis*1.5,this.world.follow(i.x,i.z),this.world.render(),this.ui.updateFloaters(t),this.state!=="results"){this.ui.hud({cash:this.cash,time:this.timeLeft,city:this.cityFrac(),level:i.level,xp:i.xp/i.need,dashCd:le(i.dashCd/this.stats.dashCooldown,0,1)});const a=this.chaos;this.ui.bars(a.hp/a.maxHp,a.rage/pn.max,a.rampaging),this.ui.skillBar(this.skills.hud());const l=this.missions;if(l.max("city",Math.floor(this.cityFrac()*100)),l.max("stars",a.stars),this.state==="play")for(const c of l.check())this.missionDone(c);this.ui.missions(l)}this.draw()}step(t){this.time+=t;const e=this.ball;if(this.state==="play"){const s=this.input.move(),o=this.chaos.stepStats();if(this.input.consumeDash()&&e.tryDash(s.x,s.y,o)&&(this.sound.dash(),this.rig.kick(.6),this.rig.shake(.08)),e.step(t,s.x,s.y,o),this.roundT+=t,this.tooBigCd>0&&(this.tooBigCd-=t),this.hintOn&&(e.speed>3&&(this.movedT+=t),(this.movedT>1.5||this.roundT>12)&&(this.hintOn=!1,this.ui.hint(null))),this.bossDown)this.bossEndT-=t,this.bossEndT<=0&&this.endRound("boss");else{this.timeLeft-=t;const a=Math.ceil(this.timeLeft);a<=5&&a>0&&a!==this.lastTick&&(this.lastTick=a,this.sound.tick(a<=3)),this.timeLeft<=0&&(this.timeLeft=0,this.endRound("time"))}}else e.step(t,0,0,this.stats),this.state==="end"&&(this.endT-=t,this.endT<=0&&this.showResults());(this.state==="play"||this.state==="end")&&this.collide(),this.chaos.step(t),this.skills.update(t),this.pickCool>0&&this.state==="play"&&(this.pickCool-=t);const n=this.world.landmark;n&&n.alive&&(Math.random()<t*5&&this.world.puffs.spawn(n.x+q(-.6,.6),n.h+.5,n.z+q(-.6,.6),q(1.2,2),q(-.4,.4),q(2.2,3.2),q(-.4,.4),.55,2.6,[.42,.4,.4]),this.state==="play"&&this.save.rounds<3&&this.roundT<25&&(this.landmarkTip=(this.landmarkTip||0)-t,this.landmarkTip<=0&&(this.landmarkTip=3.5,this.popText(n.x,3,n.z,"TOPPLE IT!",!0))));const i=this.monsterDef.id;if(i==="volt")this.wasDashing&&!e.dashing&&this.state==="play"&&this.voltBurst(),e.dashing&&Math.random()<.8&&this.world.fire.spawn(e.x+q(-.5,.5)*e.r,q(.5,2)*e.r,e.z+q(-.5,.5)*e.r,e.r*.35,0,.5,0,1,.25,[.35,1.3,1.8]);else if(i==="magma"&&e.monster&&Math.random()<t*5){const s=e.monster,o=e.rVis*jn,a=Math.cos(s.yaw),l=-Math.sin(s.yaw);this.world.puffs.spawn(e.x-a*.55*o,2.6*o,e.z-l*.55*o,o*.45,q(-.5,.5),2.2,q(-.5,.5),.35,1.6,[.22,.2,.2])}this.wasDashing=e.dashing,e.dashing&&Math.random()<.6&&this.world.puffs.spawn(e.x-e.vx*.03,e.r*.7,e.z-e.vz*.03,e.r*.55,0,.4,0,1,.35),this.world.update(t,{x:e.x,z:e.z,r:e.r,vx:e.vx,vz:e.vz,speed:e.speed}),this.combo&&this.time-this.lastSmash>Li.comboWindow&&(this.combo=0,this.ui.combo(0))}collide(){const t=this.ball,e=this.world.query(t.x,t.z,t.r+.6);for(let n=0;n<e.length;n++){const i=e[n];i.alive&&(i.t==="b"?this.hitBuilding(i):this.hitSmall(i,i.x,i.z,i.r,"static"))}for(const n of this.world.cars.list){if(!n.alive)continue;let i=n.x,s=n.z;n.axis==="x"?i=le(t.x,n.x-n.hl,n.x+n.hl):s=le(t.z,n.z-n.hl,n.z+n.hl);const o=t.x-i,a=t.z-s,l=t.r+n.hw;o*o+a*a<l*l&&this.hitSmall(n,i,s,n.hw,"car")}}damage(t){const e=this.ball;let n=t<3?.3:le(t/11,.55,1.5);return e.dashing&&(n=Math.max(n,1)*this.stats.dashMult),this.chaos.rampaging&&(n=Math.max(n,1)*pn.power),e.power*n*this.skills.powerMult*this.stats.powerMult}applyBuildingDamage(t,e,n,i,s,o){t.alive&&(e>=t.hpLeft?this.smashBuilding(t,n,i,e,s,o,!1):(this.world.buildings.hit(t,e),this.world.chips(n,Math.min(t.h*.5,3),i,Math.sign(s)||0,Math.sign(o)||0,t.color,2)))}destroyStatic(t,e,n){t.alive&&(this.world.statics.destroy(t),this.world.shatterStatic(t,e,n),t.type==="prop_hydrant"?this.sound.splash():t.type==="prop_lamp"?this.sound.clank():this.sound.crunch(),this.world.destroyed+=t.value,this.reward(t.value,t.x,1.5,t.z,.1,this.world.cityDef.pay),t.boom&&(this.missions.add("booms"),this.chaos.queueBoom(t.x,t.z,t.boom.r,t.boom.power,.08+Math.random()*.12)))}destroyCar(t,e,n,i){if(!t.alive)return;this.world.cars.destroy(t),this.world.launchCar(t,e,n,i);const s=t.type==="car_bus"||t.type==="car_tanker";this.sound.boom(s?.45:.25),this.rig.shake(s?.22:.12),this.reward(t.value,t.x,1.5,t.z,s?.5:.1,this.world.cityDef.pay),this.missions.add("cars"),t.boom&&(this.missions.add("booms"),this.chaos.queueBoom(t.x,t.z,t.boom.r,t.boom.power,.15))}addTime(t,e=!1){if(this.state!=="play"||this.bossDown)return;const n=e?t:t*Math.max(0,1-this.bonusTime/35);n<.05||(e||(this.bonusTime+=n),this.timeLeft+=n,this.ui.timeBonus(n))}hitBuilding(t){const e=this.ball,n=e.r,i=t.w/2,s=t.d/2,o=le(e.x,t.x-i,t.x+i),a=le(e.z,t.z-s,t.z+s),l=e.x-o,c=e.z-a,h=l*l+c*c;if(h>=n*n)return;let u,f,d;if(h>1e-8){const x=Math.sqrt(h);u=l/x,f=c/x,d=n-x}else{const x=i-Math.abs(e.x-t.x),g=s-Math.abs(e.z-t.z);x<g?(u=Math.sign(e.x-t.x)||1,f=0,d=x+n):(u=0,f=Math.sign(e.z-t.z)||1,d=g+n)}const m=-(e.vx*u+e.vz*f);if(t.cool<=this.time){t.cool=this.time+.3;const x=this.damage(m);if(x>=t.hpLeft){this.smashBuilding(t,o,a,x);return}this.world.buildings.hit(t,x),e.monster&&e.monster.bite();const g=Math.max(1,Math.round(x*Li.cashRate*.35*this.stats.cashMult));this.cash+=g;const p=Math.min(n,t.h*.5);this.world.spark(o,p,a,6,.8),this.world.chips(o,p,a,u,f,t.color,e.dashing?5:2),this.sound.clank(),this.rig.shake(.12+(e.dashing?.2:0));const b=Math.max(1,Math.ceil(t.hpLeft/t.hp*100));if(this.popText(o,t.h*.6,a,`${b}%`,!1),t.kind!=="boss"&&this.tooBigCd<=0){this.tooBigCd=2.5;const S=e.power*Math.max(1,le(m/11,.55,1.5))*this.stats.dashMult,_=!e.dashing&&S>=t.hpLeft?"DASH IT!":"TOO BIG! GROW FIRST";this.popText(e.x,e.r*2.6,e.z,_,!0)}t.kind==="boss"&&!this.bossHinted&&(this.bossHinted=!0,this.ui.banner("RAM THE TOWER!","DASH into it again and again",!0))}e.x+=u*d,e.z+=f*d,m>0&&(e.vx+=u*m*1.5,e.vz+=f*m*1.5),e.dashT=0}smashBuilding(t,e,n,i,s=null,o=null,a=!0){const l=this.ball;a&&l.monster&&l.monster.bite();const c=t.kind==="boss";if(c||t.h>=11&&!t.roof){let f=s??l.vx,d=o??l.vz;Math.hypot(f,d)<.5&&(f=t.x-l.x,d=t.z-l.z),Math.abs(f)>Math.abs(d)?(f=Math.sign(f)||1,d=0):(d=Math.sign(d)||1,f=0),this.world.buildings.startFall(t,f,d),this.missions.topple(c?100:t.h,this.roundT);const m=c?this.world.cityDef.boss.h:t.h;if((c||t.h>=26)&&this.cineCd<=0&&this.state==="play"){const x=(.75+t.h*.012)/.5+.9;this.cineT=x,this.cineCd=6;const g=f?t.d/2:t.w/2;this.rig.cinematic(t.x+f*(t.w/2),t.z+d*(t.d/2),f,d,m,x,g,(p,b)=>this.sightBlocked(p,b,t))}else this.rig.zoomOut(Math.min(.8,.15+t.h/70));this.world.spark(e,Math.min(t.h*.3,4),n,12,1.2),this.world.chips(e,Math.min(t.h*.3,4),n,f,d,t.color,6),this.sound.timber()}else this.world.buildings.destroy(t),this.world.shatterBuilding(t,e,n,l.vx,l.vz,!1);if(a){const f=1-.4*le(t.hpLeft/i,0,1);l.vx*=f,l.vz*=f}this.world.destroyed+=c?1500:t.hp,c||this.addTime(Math.min(1,.1+t.hp/250));const u=le(Math.log10(t.hp)/3.4,0,1);this.reward(c?1500*this.world.cityDef.mul:t.hp,t.x,Math.min(t.h,8),t.z,u,this.world.cityDef.pay),this.rig.shake(.12+u*.5),u>.45&&(this.hitstop=Math.max(this.hitstop,.03+(u-.45)*.14)),u>.6&&this.rig.kick(.35),this.sound.boom(u),c&&this.bossKilled()}hitSmall(t,e,n,i,s){const o=this.ball,a=o.x-e,l=o.z-n,c=Math.hypot(a,l)||1,h=a/c,u=l/c,f=o.r+i-c;if(f<=0)return;const d=-(o.vx*h+o.vz*u);if(this.damage(s==="car"?Math.max(d,6):d)>=t.hp){if(s==="static")this.destroyStatic(t,o.vx,o.vz);else{const x=o.speed>2;this.destroyCar(t,x?o.vx:-h*8,x?o.vz:-u*8,o.speed)}return}t.cool<=this.time&&(t.cool=this.time+.3,this.sound.clank()),o.x+=h*f,o.z+=u*f,d>0&&(o.vx+=h*d*1.4,o.vz+=u*d*1.4)}reward(t,e,n,i,s,o=1){this.combo=this.time-this.lastSmash<=Li.comboWindow?this.combo+1:1,this.lastSmash=this.time,this.combo>this.bestCombo&&(this.bestCombo=this.combo),this.missions.max("combo",this.combo),this.smashed++;const a=(1+Math.min(this.combo,40)*.05)*this.stats.cashMult,l=Math.max(1,Math.round(t*Li.cashRate*a*o));this.cash+=l;const c=this.ball.addXp(t*this.skills.xpMult*this.stats.xpMult);c&&this.onLevelUp(c),this.ui.combo(this.combo),this.ui.bumpCash(),this.sound.coin(this.combo),this.popText(e,n,i,`+$${We(l)}`,s>.6),this.chaos.onReward(t)}onLevelUp(t=1){const e=this.ball;if(this.missions.max("level",e.level),this.state==="play"&&!this.bossDown){let n=!1;for(let i=0;i<t;i++)fb.has(++this.roundUps)&&(n=!0);n&&!this.skills.queue&&(this.skills.queue=1,this.pickDelay=.35)}this.ui.levelUp(),this.sound.levelUp(),e.monster&&(e.monster.roar(.9),this.sound.roar(.6+Math.min(e.r,10)*.06)),this.world.rings.spawn(e.x,e.z,e.r,e.r*5,6217983,.6),this.rig.shake(.12),e.level%5===0?this.ui.banner(`LEVEL ${e.level}!`,"Bigger monster &middot; harder hits",!0):this.popText(e.x,e.r*(e.monster?4.6:2.5),e.z,"LEVEL UP!",!0)}bossKilled(){this.bossDown=!0,this.ball.monster&&(this.ball.monster.roar(1.8),this.sound.roar(1.6)),this.bossEndT=3.8,this.slowmo=1.8,this.hitstop=.12,this.rig.shake(1),this.rig.kick(1),this.sound.collapse();const t=Math.round(this.world.cityDef.boss.bonus*this.stats.cashMult);this.cash+=t,this.save.bossKills++,this.newCity=Es.find(e=>e.unlock&&e.unlock.bossKills===this.save.bossKills)||null,this.ui.banner("CITY CRUSHED!",`+$${We(t)} TOWER BONUS`,!0)}openPick(){this.picking=!0,this.pickOpenT=performance.now(),this.offers=this.skills.offer(),this.input.reset(),this.ui.el.banner.className="banner txt",this.ui.showPick(this.ball.level,this.offers,t=>this.choosePick(t)),this.sound.pickOpen()}choosePick(t){if(!this.picking||performance.now()-this.pickOpenT<350)return;const e=this.offers[t];if(!e)return;this.picking=!1,this.skills.queue=Math.max(0,this.skills.queue-1),this.skills.take(e.id),this.refreshStats(),this.ui.hidePick(t),this.input.reset(),this.sound.pick(),this.pickDelay=.3,this.pickCool=db;const n=this.skills.level(e.id);this.ui.banner(`${Vn(e.icon)} ${e.name}`,e.kind==="extra"?e.desc:n>1?`LEVEL ${n}`:"NEW POWER!",!0)}applyCity(t){let e=iu(t);if(Rl(this.save,e)||(e=Es[0]),this.world.cityDef!==e){this.world.setCity(e);const n=this.world.setSky(e.skies[0]);this.post&&this.post.apply(n)}}onCity(t){const e=iu(t);Rl(this.save,e)&&(this.save.city=t,Mn.write(),this.applyCity(t),this.ui.cities(this.save,n=>this.onCity(n)))}applyMonster(t){const e=nu(t);this.monsterDef=e,this.ball.setMonster(e.id,e.stats.size)}combinedStats(){const t=this.monsterDef.stats,e=this.skills.apply(this.baseStats);return e.speedMult*=t.speed,e.maxHp*=t.armor,e.dashCooldown*=t.dashCd||1,e.powerMult=t.power,e.xpMult=t.xp,e}onMonster(t){const e=nu(t),n=Ff(this.save,e);if(!n.owned){if(n.cost&&n.canBuy)this.save.cash-=n.cost;else if(!n.free)return;this.save.owned=[...new Set([...this.save.owned||["rex"],t])],this.sound.buy(),this.ui.banner(e.name+" UNLOCKED!",e.tag,!0)}this.save.monster=t,Mn.write(),this.applyMonster(t),this.ui.monsters(this.save,i=>this.onMonster(i)),this.ui.shop(this.save,(i,s)=>this.buy(i,s))}magmaStep(t){const e=this.ball,n=e.power*this.skills.powerMult*this.stats.powerMult,i=e.rVis*jn;for(let s=0;s<4;s++)this.world.fire.spawn(t.x+q(-.4,.4)*i,.3,t.z+q(-.4,.4)*i,i*q(.18,.3),q(-1,1),q(1.5,3),q(-1,1),1,q(.35,.6),[1.6,.6,.12]);this.state==="play"&&this.skills.hitArea(t.x,t.z,e.r*1.15+.5,n*.3,{edge:.5,carSpeed:8,enemyMul:.5})}voltBurst(){const t=this.ball,e=this.world,n=t.power*this.skills.powerMult*this.stats.powerMult,i=t.r*2.6+1.5;e.rings.spawn(t.x,t.z,t.r,i*1.1,8386303,.4),e.rings.spawn(t.x,t.z,t.r*.5,i*.7,16777215,.25),e.spark(t.x,t.r*1.2,t.z,16,1.3);for(let s=0;s<10;s++){const o=Math.random()*Math.PI*2,a=q(.3,1)*i;e.fire.spawn(t.x+Math.cos(o)*a,q(.4,2)*t.r,t.z+Math.sin(o)*a,t.r*q(.25,.45),0,q(.5,2),0,1,q(.2,.35),[.35,1.3,1.8])}this.skills.hitArea(t.x,t.z,i,n*1.2,{edge:.4,carSpeed:14,enemyMul:1.2,knock:10,stun:1}),this.rig.shake(.3),this.sound.zap()}refreshStats(){const t=this.chaos,e=t.maxHp;this.stats=this.combinedStats(),t.maxHp=this.stats.maxHp,t.hp=Math.min(t.maxHp,t.hp+Math.max(0,t.maxHp-e)),t.fastStats={...this.stats,speedMult:this.stats.speedMult*pn.speed}}footstep(t,e){const n=this.ball;if(!n.monster||this.state==="title")return;const i=n.monster.foot(t),s=n.rVis;for(let o=0;o<2;o++)this.world.puffs.spawn(i.x+q(-.3,.3)*s,.15*s,i.z+q(-.3,.3)*s,s*q(.35,.55),q(-1,1)*s*.6,.5+s*.15,q(-1,1)*s*.6,q(.86,.95),.55);this.rig.shake(Math.min(.32,.04+s*.03)*e),this.sound.stomp(Math.min(1,.25+s*.08)*e),this.monsterDef.id==="magma"&&this.magmaStep(i)}popText(t,e,n,i,s){Ei.set(t,e,n).project(this.camera),!(Ei.z>1)&&this.ui.floater((Ei.x*.5+.5)*this.w,(-Ei.y*.5+.5)*this.h,i,s)}cityFrac(){return le(this.world.destroyed/this.world.total,0,1)}endRound(t){this.state==="play"&&(this.state="end",this.endReason=t,this.endT=t==="boss"?.4:t==="wrecked"?1.8:t==="quit"?.2:1.4,this.skills.queue=0,t==="time"&&(this.ui.banner("TIME'S UP!"),this.sound.buzzer()),this.input.reset())}touchUI(){return this.input.lastKind==="touch"||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches}showResults(){this.state="results",this.ui.hint(null),this.sound.stopMusic();const t=this.cash;if(this.save.cash+=t,this.save.rounds++,this.save.best=Math.max(this.save.best,t),Mn.write(),this.ui.show("hud",!1),this.ui.combo(0),this.chaos.endRampage(),this.ui.results({earned:t,city:this.cityFrac(),bestCombo:this.bestCombo,level:this.ball.level,smashed:this.smashed,boss:this.bossDown,wrecked:this.endReason==="wrecked",quit:this.endReason==="quit",cops:this.chaos.cops,powers:this.skills.hud(),missions:{done:this.missions.doneCount,total:this.missions.list.length,cash:this.missions.list.reduce((e,n)=>e+(n.done?n.cash:0),0)},dailyNext:cb(this.save),newCity:this.newCity},this.save.cash),this.ui.cities(this.save,e=>this.onCity(e)),this.ui.monsters(this.save,e=>this.onMonster(e)),this.ui.shop(this.save,(e,n)=>this.buy(e,n)),this.ui.show("results",!0),this.newCity=null,this.playtest&&this.playtest.on){this.playtest.round({secs:this.roundT,lvl:this.ball.level,cash:t,city:this.cityFrac(),boss:this.bossDown,upg:{...this.save.upg},mon:this.monsterDef.id,cityId:this.world.cityDef.id});const e=document.getElementById("statsBtn");e.textContent="复制试玩数据，发到群里",e.classList.remove("hidden","done"),document.getElementById("statsText").classList.add("hidden")}}buy(t,e){const n=this.save.upg[t.id];if(n>=t.max)return;const i=Uf(t,n);this.save.cash<i||(this.save.cash-=i,this.save.upg[t.id]++,Mn.write(),this.sound.unlock(),this.sound.buy(),this.ui.shop(this.save,(s,o)=>this.buy(s,o)),this.ui.flashCard(e))}}const td="wreckball_playtest_v1";function mb(){try{return JSON.parse(localStorage.getItem(td))}catch{return null}}function Oa(r){try{localStorage.setItem(td,JSON.stringify(r))}catch{}}function gb(){const r=new Date;return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function Iu(){const r=navigator.userAgent,t=/iPhone|iPad|iPod/.test(r)?"iOS":/Android/.test(r)?"Android":/CrOS/.test(r)?"ChromeOS":/Windows/.test(r)?"Windows":/Mac/.test(r)?navigator.maxTouchPoints>1?"iPadOS":"Mac":"Other",e=/MicroMessenger/.test(r)?"WeChat":/Edg\//.test(r)?"Edge":/Chrome\//.test(r)?"Chrome":/Firefox\//.test(r)?"Firefox":/Safari\//.test(r)?"Safari":"Other";return`${t}/${e} ${window.innerWidth}x${window.innerHeight}@${(window.devicePixelRatio||1).toFixed(2)}`}const Du=r=>{const t=Math.round(r/1e3);return t>=60?`${Math.floor(t/60)}分${String(t%60).padStart(2,"0")}秒`:`${t}秒`},xb=r=>r>=1e6?(r/1e6).toFixed(1)+"M":r>=1e4?Math.round(r/1e3)+"K":String(Math.round(r));class _b{constructor(t){if(this.on=!!t,this.version=String(t||""),this.quality=()=>null,!this.on)return;const e=mb()||{first:Date.now(),sessions:0,days:[],playMs:0,pageMs:0,rounds:0,bestLv:0,boss:0,log:[]};e.sessions++;const n=gb();e.days.includes(n)||e.days.push(n),this.s=e,this.fpsAcc=0,this.fpsN=0,this.since=document.visibilityState==="visible"?performance.now():null,document.addEventListener("visibilitychange",()=>this.flushPage()),window.addEventListener("pagehide",()=>this.flushPage()),Oa(e)}flushPage(){if(!this.on)return;const t=performance.now();this.since!==null&&(this.s.pageMs+=t-this.since),this.since=document.visibilityState==="visible"?t:null,Oa(this.s)}frame(t,e){!this.on||!e||t<=0||t>.25||(this.fpsAcc+=t,this.fpsN++)}round(t){if(!this.on)return;const e=this.s;e.rounds++,e.playMs+=t.secs*1e3,e.bestLv=Math.max(e.bestLv,t.lvl),t.boss&&e.boss++,e.log.push({t:Math.round(t.secs),lv:t.lvl,c:Math.round(t.cash),p:Math.round(t.city*100),b:t.boss?1:0,m:t.mon,cy:t.cityId}),e.log.length>40&&e.log.shift(),this.fpsN>30&&(e.fps=Math.round(this.fpsN/this.fpsAcc)),e.upg=t.upg,e.device=Iu();const n=this.quality();n&&(e.q=n),Oa(e)}text(){this.flushPage();const t=this.s,e=t.q?`画质 ${t.q.dpr.toFixed(2)}${t.q.shadows?"":" 无阴影"}`:"画质 -",n=t.log.slice(-8).map(i=>`${i.t}s/LV${i.lv}/$${xb(i.c)}${Number.isFinite(i.p)?`/${i.p}%`:""}${i.cy==="neon"?"/霓虹":""}${i.b?"/Boss":""}`).join(" · ");return[`【Kaiju 试玩数据 ${this.version}】`,`设备 ${t.device||Iu()} · ${e} · 平均 ${t.fps||"-"}fps`,`打开 ${t.sessions} 次 · 玩了 ${t.days.length} 天 · 对局时长 ${Du(t.playMs)} · 页面停留 ${Du(t.pageMs)}`,`共 ${t.rounds} 局 · 最高 LV${t.bestLv} · 推倒 Boss ${t.boss} 次 · 升级 ${t.upg?Object.values(t.upg).join("/"):"-"}`,`最近: ${n||"-"}`].join(`
`)}}const ed={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ns{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const vb=new Do(-1,1,1,-1,0,1);class yb extends _e{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const Mb=new yb;class lc{constructor(t){this._mesh=new ee(Mb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,vb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class nd extends Ns{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=bs.clone(t.uniforms),this.material=new Re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new lc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Nu extends Ns{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class bb extends Ns{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Sb{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nd(ed),this.copyPass.material.blending=qn,this.clock=new Tv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nu!==void 0&&(o instanceof Nu?n=!0:o instanceof bb&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class wb extends Ns{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new lt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Tb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Rs extends Ns{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new lt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(s,o,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new ln(s,o,{type:wn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new ln(s,o,{type:wn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=Tb;this.highPassUniforms=bs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Re({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new nt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ed;this.copyUniforms=bs.clone(h.uniforms),this.blendMaterial=new Re({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new lt,this.oldClearAlpha=1,this.basic=new ye,this.fsQuad=new lc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new nt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Re({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Re({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Rs.BlurDirectionX=new nt(1,0);Rs.BlurDirectionY=new nt(0,1);const Eb={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ab extends Ns{constructor(){super();const t=Eb;this.uniforms=bs.clone(t.uniforms),this.material=new sv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new lc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ou?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ku?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Hu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Rb={uniforms:{tDiffuse:{value:null},uSat:{value:1.1},uContrast:{value:1.05},uTint:{value:new P(1,1,1)},uVignette:{value:.35}},vertexShader:`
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
    }`};class Cb{constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n,this.enabled=!0;const i=t.getDrawingBufferSize(new nt),s=new ln(Math.max(1,i.x),Math.max(1,i.y),{type:wn,samples:4});this.composer=new Sb(t,s),this.composer.addPass(new wb(e,n)),this.bloom=new Rs(new nt(i.x,i.y),.6,.5,.8),this.composer.addPass(this.bloom),this.composer.addPass(new Ab),this.grade=new nd(Rb),this.composer.addPass(this.grade)}setSize(t,e,n){this.composer.setPixelRatio(n),this.composer.setSize(t,e)}apply(t){const e=t.bloom;this.bloom.strength=e.strength,this.bloom.radius=e.radius,this.bloom.threshold=e.threshold;const n=t.grade,i=this.grade.uniforms;i.uSat.value=n.sat,i.uContrast.value=n.contrast,i.uTint.value.set(n.tint[0],n.tint[1],n.tint[2]),i.uVignette.value=n.vignette}render(){this.enabled?this.composer.render():this.renderer.render(this.scene,this.camera)}}const Pb=document.getElementById("game"),Il=navigator.userAgent,cc=/Android|iPhone|iPad|iPod|Mobile/i.test(Il)||navigator.maxTouchPoints>1&&/Macintosh/.test(Il),ds=/CrOS/.test(Il)||cc&&(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||8)<=4,Ge=new g_({canvas:Pb,antialias:!ds,powerPreference:"high-performance"});Ge.setPixelRatio(Math.min(window.devicePixelRatio||1,ds?1.25:cc?1.75:2));Ge.shadowMap.enabled=!0;Ge.shadowMap.type=ds?Nl:Uu;async function Lb(){const r=document.querySelector("#title .tap");r&&(r.textContent="LOADING...");let t=null;try{const d=(window.WRECKBALL_KIT_URL||"./models/city_kit.glb")+"?v=72b78b6b12";t=await jy(new URL(d,document.baseURI).href)}catch(d){console.warn("素材包加载失败，改用程序化备用模型",d)}r&&(r.textContent="TAP TO SMASH");const e=new pb(Ge,ds,t),n=new Cb(Ge,e.scene,e.camera);n.enabled=!ds,n.apply(e.world.skyPreset),e.post=n;function i(){const d=Math.max(1,window.innerWidth),m=Math.max(1,window.innerHeight);Ge.setSize(d,m,!1),n.setSize(d,m,Ge.getPixelRatio()),e.resize(d,m)}window.addEventListener("resize",i),i();const s={mode:"auto",dpr:Ge.getPixelRatio(),min:.7,acc:0,n:0,t:0},o=Ge.getPixelRatio();function a(d){Ge.shadowMap.enabled!==d&&(Ge.shadowMap.enabled=d,e.scene.traverse(m=>{m.material&&(m.material.needsUpdate=!0)}))}function l(d){s.mode=d,s.acc=s.n=s.t=0;const m=window.devicePixelRatio||1;n.enabled=d==="high"||d==="auto"&&!ds,s.dpr=d==="high"?Math.min(m,cc?1.75:2):d==="low"?Math.min(m,1):o,Ge.setPixelRatio(s.dpr),a(d!=="low"),i()}e.setQuality=l,l(e.save.quality||"auto");function c(d){if(s.mode!=="auto"||window.__noAdapt||document.visibilityState!=="visible"||d>.25||e.state!=="play"||e.paused||(s.acc+=d,s.n++,s.t+=d,s.t<3))return;const m=s.acc/s.n;s.acc=s.n=s.t=0,!(m<1/45)&&(n.enabled?n.enabled=!1:s.dpr>s.min+.01?(s.dpr=Math.max(s.min,s.dpr*.8),Ge.setPixelRatio(s.dpr),i()):a(!1))}const h=new _b(window.WRECKBALL_PLAYTEST);h.quality=()=>({mode:s.mode,dpr:s.dpr,shadows:Ge.shadowMap.enabled}),e.playtest=h;let u=performance.now();function f(d){requestAnimationFrame(f);const m=Math.max(0,(d-u)/1e3),x=Math.min(.1,m);u=d;try{c(m),h.frame(m,e.state==="play"),e.frame(x)}catch(g){console.error(g)}}requestAnimationFrame(f)}Lb();
