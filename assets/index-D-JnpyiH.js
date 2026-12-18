(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=e(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bc="170",cp=0,hh=1,hp=2,Sc=1,Nf=2,jn=3,ni=0,Ke=1,We=2,ti=0,Ei=1,sn=2,uh=3,fh=4,up=5,Gi=100,fp=101,dp=102,pp=103,mp=104,gp=200,xp=201,vp=202,_p=203,Ml=204,bl=205,yp=206,Mp=207,bp=208,Sp=209,wp=210,Tp=211,Ep=212,Ap=213,Rp=214,Sl=0,wl=1,Tl=2,Ns=3,El=4,Al=5,Rl=6,Cl=7,wc=0,Cp=1,Pp=2,Ai=0,Uf=1,Of=2,kf=3,Ff=4,Lp=5,zf=6,Bf=7,dh="attached",Ip="detached",Hf=300,Us=301,Os=302,Pl=303,Ll=304,la=306,ks=1e3,Si=1001,ta=1002,je=1003,Gf=1004,Mr=1005,cn=1006,Wo=1007,Jn=1008,ii=1009,Vf=1010,Wf=1011,Or=1012,Tc=1013,Yi=1014,Cn=1015,Un=1016,Ec=1017,Ac=1018,Fs=1020,qf=35902,Xf=1021,$f=1022,gn=1023,Yf=1024,Kf=1025,Rs=1026,zs=1027,Rc=1028,Cc=1029,jf=1030,Pc=1031,Lc=1033,qo=33776,Xo=33777,$o=33778,Yo=33779,Il=35840,Dl=35841,Nl=35842,Ul=35843,Ol=36196,kl=37492,Fl=37496,zl=37808,Bl=37809,Hl=37810,Gl=37811,Vl=37812,Wl=37813,ql=37814,Xl=37815,$l=37816,Yl=37817,Kl=37818,jl=37819,Zl=37820,Jl=37821,Ko=36492,Ql=36494,tc=36495,Zf=36283,ec=36284,nc=36285,ic=36286,kr=2300,Fr=2301,va=2302,ph=2400,mh=2401,gh=2402,Dp=2500,Np=0,Jf=1,sc=2,Up=3200,Op=3201,Ic=0,kp=1,bi="",Se="srgb",Je="srgb-linear",ca="linear",le="srgb",Zi=7680,xh=519,Fp=512,zp=513,Bp=514,Qf=515,Hp=516,Gp=517,Vp=518,Wp=519,rc=35044,xn=35048,vh="300 es",Qn=2e3,ea=2001;class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _h=1234567;const Er=Math.PI/180,Bs=180/Math.PI;function vn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[r&255]+Ge[r>>8&255]+Ge[r>>16&255]+Ge[r>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Ne(r,t,e){return Math.max(t,Math.min(e,r))}function Dc(r,t){return(r%t+t)%t}function qp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function Xp(r,t,e){return r!==t?(e-r)/(t-r):0}function Ar(r,t,e){return(1-e)*r+e*t}function $p(r,t,e,n){return Ar(r,t,1-Math.exp(-e*n))}function Yp(r,t=1){return t-Math.abs(Dc(r,t*2)-t)}function Kp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function jp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Zp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Jp(r,t){return r+Math.random()*(t-r)}function Qp(r){return r*(.5-Math.random())}function tm(r){r!==void 0&&(_h=r);let t=_h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function em(r){return r*Er}function nm(r){return r*Bs}function im(r){return(r&r-1)===0&&r!==0}function sm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function rm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function om(r,t,e,n,i){const s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ce(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const am={DEG2RAD:Er,RAD2DEG:Bs,generateUUID:vn,clamp:Ne,euclideanModulo:Dc,mapLinear:qp,inverseLerp:Xp,lerp:Ar,damp:$p,pingpong:Yp,smoothstep:Kp,smootherstep:jp,randInt:Zp,randFloat:Jp,randFloatSpread:Qp,seededRandom:tm,degToRad:em,radToDeg:nm,isPowerOfTwo:im,ceilPowerOfTwo:sm,floorPowerOfTwo:rm,setQuaternionFromProperEuler:om,normalize:ce,denormalize:An};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,i,s,o,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],M=i[1],b=i[4],v=i[7],I=i[2],T=i[5],S=i[8];return s[0]=o*x+a*M+l*I,s[3]=o*g+a*b+l*T,s[6]=o*p+a*v+l*S,s[1]=c*x+h*M+u*I,s[4]=c*g+h*b+u*T,s[7]=c*p+h*v+u*S,s[2]=f*x+d*M+m*I,s[5]=f*g+d*b+m*T,s[8]=f*p+d*v+m*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new Xt;function td(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function zr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function lm(){const r=zr("canvas");return r.style.display="block",r}const yh={};function br(r){r in yh||(yh[r]=!0,console.warn(r))}function cm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function hm(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function um(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:Je,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(r.r=Cs(r.r),r.g=Cs(r.g),r.b=Cs(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?ca:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ei(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Cs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Mh=[.64,.33,.3,.6,.15,.06],bh=[.2126,.7152,.0722],Sh=[.3127,.329],wh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[Je]:{primaries:Mh,whitePoint:Sh,transfer:ca,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:bh,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:Mh,whitePoint:Sh,transfer:le,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:bh,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}});let Ji;class fm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=zr("canvas")),Ji.width=t.width,Ji.height=t.height;const n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ei(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dm=0;class ed{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ya(i[o].image)):s.push(ya(i[o]))}else s=ya(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function ya(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fm.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pm=0;class Ce extends Ys{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,n=Si,i=Si,s=cn,o=Jn,a=gn,l=ii,c=Ce.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=vn(),this.name="",this.source=new ed(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Si:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Si:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Hf;Ce.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,v=(d+1)/2,I=(p+1)/2,T=(h+f)/4,S=(u+x)/4,E=(m+g)/4;return b>v&&b>I?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=T/n,s=S/n):v>I?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=E/i):I<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(I),n=S/s,i=E/s),this.set(n,i,s,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mm extends Ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ce(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ed(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends mm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nd extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gm extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ie{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a;const p=l*f+c*d+h*m+u*x,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const I=Math.sqrt(b),T=Math.atan2(I,p*M);g=Math.sin(g*T)/I,a=Math.sin(a*T)/I}const v=a*M;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){const I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ma.copy(this).projectOnVector(t),this.sub(Ma)}reflect(t){return this.sub(Ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ma=new L,Eh=new Ie;class si{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(s,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}const i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),to.subVectors(this.max,ir),Qi.subVectors(t.a,ir),ts.subVectors(t.b,ir),es.subVectors(t.c,ir),ai.subVectors(ts,Qi),li.subVectors(es,ts),Pi.subVectors(Qi,es);let e=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Pi.z,Pi.y,ai.z,0,-ai.x,li.z,0,-li.x,Pi.z,0,-Pi.x,-ai.y,ai.x,0,-li.y,li.x,0,-Pi.y,Pi.x,0];return!ba(e,Qi,ts,es,to)||(e=[1,0,0,0,1,0,0,0,1],!ba(e,Qi,ts,es,to))?!1:(eo.crossVectors(ai,li),e=[eo.x,eo.y,eo.z],ba(e,Qi,ts,es,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gn=[new L,new L,new L,new L,new L,new L,new L,new L],Sn=new L,Qr=new si,Qi=new L,ts=new L,es=new L,ai=new L,li=new L,Pi=new L,ir=new L,to=new L,eo=new L,Li=new L;function ba(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Li.fromArray(r,s);const a=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const xm=new si,sr=new L,Sa=new L;class On{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Sa)),this.expandByPoint(sr.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new L,wa=new L,no=new L,ci=new L,Ta=new L,io=new L,Ea=new L;class ha{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wa.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(wa);const s=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=ci.dot(this.direction),l=-ci.dot(no),c=ci.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(wa).addScaledVector(no,f),d}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,s=t.radius*t.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,i,s){Ta.subVectors(e,t),io.subVectors(n,t),Ea.crossVectors(Ta,io);let o=this.direction.dot(Ea),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);const l=a*this.direction.dot(io.crossVectors(ci,io));if(l<0)return null;const c=a*this.direction.dot(Ta.cross(ci));if(c<0||l+c>o)return null;const h=-a*ci.dot(Ea);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tt{constructor(t,e,n,i,s,o,a,l,c,h,u,f,d,m,x,g){Tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,i,s,o,a,l,c,h,u,f,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),s=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,_m)}lookAt(t,e,n){const i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),hi.crossVectors(n,an),hi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),hi.crossVectors(n,an)),hi.normalize(),so.crossVectors(an,hi),i[0]=hi.x,i[4]=so.x,i[8]=an.x,i[1]=hi.y,i[5]=so.y,i[9]=an.y,i[2]=hi.z,i[6]=so.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],b=n[7],v=n[11],I=n[15],T=i[0],S=i[4],E=i[8],_=i[12],y=i[1],R=i[5],U=i[9],N=i[13],O=i[2],V=i[6],H=i[10],$=i[14],G=i[3],Q=i[7],ct=i[11],Mt=i[15];return s[0]=o*T+a*y+l*O+c*G,s[4]=o*S+a*R+l*V+c*Q,s[8]=o*E+a*U+l*H+c*ct,s[12]=o*_+a*N+l*$+c*Mt,s[1]=h*T+u*y+f*O+d*G,s[5]=h*S+u*R+f*V+d*Q,s[9]=h*E+u*U+f*H+d*ct,s[13]=h*_+u*N+f*$+d*Mt,s[2]=m*T+x*y+g*O+p*G,s[6]=m*S+x*R+g*V+p*Q,s[10]=m*E+x*U+g*H+p*ct,s[14]=m*_+x*N+g*$+p*Mt,s[3]=M*T+b*y+v*O+I*G,s[7]=M*S+b*R+v*V+I*Q,s[11]=M*E+b*U+v*H+I*ct,s[15]=M*_+b*N+v*$+I*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+x*(+e*l*d-e*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,b=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,I=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,T=e*M+n*b+i*v+s*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/T;return t[0]=M*S,t[1]=(x*f*s-u*g*s-x*i*d+n*g*d+u*i*p-n*f*p)*S,t[2]=(a*g*s-x*l*s+x*i*c-n*g*c-a*i*p+n*l*p)*S,t[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*S,t[4]=b*S,t[5]=(h*g*s-m*f*s+m*i*d-e*g*d-h*i*p+e*f*p)*S,t[6]=(m*l*s-o*g*s-m*i*c+e*g*c+o*i*p-e*l*p)*S,t[7]=(o*f*s-h*l*s+h*i*c-e*f*c-o*i*d+e*l*d)*S,t[8]=v*S,t[9]=(m*u*s-h*x*s-m*n*d+e*x*d+h*n*p-e*u*p)*S,t[10]=(o*x*s-m*a*s+m*n*c-e*x*c-o*n*p+e*a*p)*S,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*S,t[12]=I*S,t[13]=(h*x*i-m*u*i+m*n*f-e*x*f-h*n*g+e*u*g)*S,t[14]=(m*a*i-o*x*i-m*n*l+e*x*l+o*n*g-e*a*g)*S,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,x=o*h,g=o*u,p=a*u,M=l*c,b=l*h,v=l*u,I=n.x,T=n.y,S=n.z;return i[0]=(1-(x+p))*I,i[1]=(d+v)*I,i[2]=(m-b)*I,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(f+p))*T,i[6]=(g+M)*T,i[7]=0,i[8]=(m+b)*S,i[9]=(g-M)*S,i[10]=(1-(f+x))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=ns.set(i[0],i[1],i[2]).length();const o=ns.set(i[4],i[5],i[6]).length(),a=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const c=1/s,h=1/o,u=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Qn){const l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(a===Qn)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ea)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Qn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-s),f=(e+t)*c,d=(n+i)*h;let m,x;if(a===Qn)m=(o+s)*u,x=-2*u;else if(a===ea)m=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ns=new L,wn=new Tt,vm=new L(0,0,0),_m=new L(1,1,1),hi=new L,so=new L,an=new L,Ah=new Tt,Rh=new Ie;class rn{constructor(t=0,e=0,n=0,i=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class id{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ym=0;const Ch=new L,is=new Ie,Wn=new Tt,ro=new L,rr=new L,Mm=new L,bm=new Ie,Ph=new L(1,0,0),Lh=new L(0,1,0),Ih=new L(0,0,1),Dh={type:"added"},Sm={type:"removed"},ss={type:"childadded",child:null},Aa={type:"childremoved",child:null};class ye extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new L,e=new rn,n=new Ie,i=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Xt}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new id,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Ph,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Ch.copy(t).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ph,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ro.copy(t):ro.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(rr,ro,this.up):Wn.lookAt(ro,rr,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(Wn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dh),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),Aa.child=t,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dh),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ye.DEFAULT_UP=new L(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new L,qn=new L,Ra=new L,Xn=new L,rs=new L,os=new L,Nh=new L,Ca=new L,Pa=new L,La=new L,Ia=new ie,Da=new ie,Na=new ie;class Rn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Tn.subVectors(t,e),i.cross(Tn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Tn.subVectors(i,e),qn.subVectors(n,e),Ra.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot(qn),l=Tn.dot(Ra),c=qn.dot(qn),h=qn.dot(Ra),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ia.setScalar(0),Da.setScalar(0),Na.setScalar(0),Ia.fromBufferAttribute(t,e),Da.fromBufferAttribute(t,n),Na.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ia,s.x),o.addScaledVector(Da,s.y),o.addScaledVector(Na,s.z),o}static isFrontFacing(t,e,n,i){return Tn.subVectors(n,e),qn.subVectors(t,e),Tn.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Tn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let o,a;rs.subVectors(i,n),os.subVectors(s,n),Ca.subVectors(t,n);const l=rs.dot(Ca),c=os.dot(Ca);if(l<=0&&c<=0)return e.copy(n);Pa.subVectors(t,i);const h=rs.dot(Pa),u=os.dot(Pa);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(rs,o);La.subVectors(t,s);const d=rs.dot(La),m=os.dot(La);if(m>=0&&d<=m)return e.copy(s);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(os,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Nh.subVectors(s,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(Nh,a);const p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Ua(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=Dc(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ua(o,s,t+1/3),this.g=Ua(o,s,t),this.b=Ua(o,s,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=Se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return te.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ne(Ve.r*255,0,255))*65536+Math.round(Ne(Ve.g*255,0,255))*256+Math.round(Ne(Ve.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,s=Ve.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Se){te.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(oo);const n=Ar(ui.h,oo.h,e),i=Ar(ui.s,oo.s,e),s=Ar(ui.l,oo.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new lt;lt.NAMES=sd;let wm=0;class Ln extends Ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=vn(),this.name="",this.blending=Ei,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=bl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==bl&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ge extends Ln{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new L,ao=new it;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}}class rd extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class od extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Tm=0;const fn=new Tt,Oa=new ye,as=new L,ln=new si,or=new si,De=new L;class we extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?od:rd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Oa.lookAt(t),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,i=e.count;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];or.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(ln.min,or.min),ln.expandByPoint(De),De.addVectors(ln.max,or.max),ln.expandByPoint(De)):(ln.expandByPoint(or.min),ln.expandByPoint(or.max))}ln.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)De.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(De));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(t,c),De.add(as)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new L,l[E]=new L;const c=new L,h=new L,u=new L,f=new it,d=new it,m=new it,x=new L,g=new L;function p(E,_,y){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,_),m.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[E].add(x),a[_].add(x),a[y].add(x),l[E].add(g),l[_].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,_=M.length;E<_;++E){const y=M[E],R=y.start,U=y.count;for(let N=R,O=R+U;N<O;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const b=new L,v=new L,I=new L,T=new L;function S(E){I.fromBufferAttribute(i,E),T.copy(I);const _=a[E];b.copy(_),b.sub(I.multiplyScalar(I.dot(_))).normalize(),v.crossVectors(T,_);const R=v.dot(l[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,R)}for(let E=0,_=M.length;E<_;++E){const y=M[E],R=y.start,U=y.count;for(let N=R,O=R+U;N<O;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,s=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uh=new Tt,Ii=new ha,lo=new On,Oh=new L,co=new L,ho=new L,uo=new L,ka=new L,fo=new L,kh=new L,po=new L;class jt extends ye{constructor(t=new we,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(s&&a){fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],u=s[l];h!==0&&(ka.fromBufferAttribute(u,t),o?fo.addScaledVector(ka,h):fo.addScaledVector(ka.sub(e),h))}e.add(fo)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),Ii.copy(t.ray).recast(t.near),!(lo.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(lo,Oh)===null||Ii.origin.distanceToSquared(Oh)>(t.far-t.near)**2))&&(Uh.copy(s).invert(),Ii.copy(t.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,I=b;v<I;v+=3){const T=a.getX(v),S=a.getX(v+1),E=a.getX(v+2);i=mo(this,p,t,n,c,h,u,T,S,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);i=mo(this,o,t,n,c,h,u,M,b,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,I=b;v<I;v+=3){const T=v,S=v+1,E=v+2;i=mo(this,p,t,n,c,h,u,T,S,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=g,b=g+1,v=g+2;i=mo(this,o,t,n,c,h,u,M,b,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Em(r,t,e,n,i,s,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ni,a),l===null)return null;po.copy(a),po.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:r}}function mo(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,co),r.getVertexPosition(l,ho),r.getVertexPosition(c,uo);const h=Em(r,t,e,n,co,ho,uo,kh);if(h){const u=new L;Rn.getBarycoord(kh,co,ho,uo,u),i&&(h.uv=Rn.getInterpolatedAttribute(i,a,l,c,u,new it)),s&&(h.uv1=Rn.getInterpolatedAttribute(s,a,l,c,u,new it)),o&&(h.normal=Rn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};Rn.getNormal(co,ho,uo,f.normal),h.face=f,h.barycoord=u}return h}class qe extends we{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function m(x,g,p,M,b,v,I,T,S,E,_){const y=v/S,R=I/E,U=v/2,N=I/2,O=T/2,V=S+1,H=E+1;let $=0,G=0;const Q=new L;for(let ct=0;ct<H;ct++){const Mt=ct*R-N;for(let Ot=0;Ot<V;Ot++){const Zt=Ot*y-U;Q[x]=Zt*M,Q[g]=Mt*b,Q[p]=O,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Ot/S),u.push(1-ct/E),$+=1}}for(let ct=0;ct<E;ct++)for(let Mt=0;Mt<S;Mt++){const Ot=f+Mt+V*ct,Zt=f+Mt+V*(ct+1),Z=f+(Mt+1)+V*(ct+1),ot=f+(Mt+1)+V*ct;l.push(Ot,Zt,ot),l.push(Zt,Z,ot),G+=6}a.addGroup(d,G,_),d+=G,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(r){const t={};for(let e=0;e<r.length;e++){const n=Hs(r[e]);for(const i in n)t[i]=n[i]}return t}function Am(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function ad(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Gs={clone:Hs,merge:$e};var Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Re extends Ln{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ld extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new L,Fh=new it,zh=new it;class Ye extends ld{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,zh),e.subVectors(zh,Fh)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ls=-90,cs=1;class Pm extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ye(ls,cs,t,e);i.layers=this.layers,this.add(i);const s=new Ye(ls,cs,t,e);s.layers=this.layers,this.add(s);const o=new Ye(ls,cs,t,e);o.layers=this.layers,this.add(o);const a=new Ye(ls,cs,t,e);a.layers=this.layers,this.add(a);const l=new Ye(ls,cs,t,e);l.layers=this.layers,this.add(l);const c=new Ye(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(const c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class cd extends Ce{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Us,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lm extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new cd(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qe(5,5,5),s=new Re({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ti});s.uniforms.tEquirect.value=e;const o=new jt(i,s),a=e.minFilter;return e.minFilter===Jn&&(e.minFilter=cn),new Pm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}}const Fa=new L,Im=new L,Dm=new Xt;class zi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Fa.subVectors(n,e).cross(Im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Fa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Dm.getNormalMatrix(t),i=this.coplanarPoint(Fa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new On,go=new L;class Nc{constructor(t=new zi,e=new zi,n=new zi,i=new zi,s=new zi,o=new zi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],x=i[10],g=i[11],p=i[12],M=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-s,f-c,g-d,v-p).normalize(),n[1].setComponents(l+s,f+c,g+d,v+p).normalize(),n[2].setComponents(l+o,f+h,g+m,v+M).normalize(),n[3].setComponents(l-o,f-h,g-m,v-M).normalize(),n[4].setComponents(l-a,f-u,g-x,v-b).normalize(),e===Qn)n[5].setComponents(l+a,f+u,g+x,v+b).normalize();else if(e===ea)n[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(go.x=i.normal.x>0?t.max.x:t.min.x,go.y=i.normal.y>0?t.max.y:t.min.y,go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hd(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Nm(r){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class hn extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const M=p*f-o;for(let b=0;b<c;b++){const v=b*u-s;m.push(v,-M,0),x.push(0,0,1),g.push(b/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const b=M+c*p,v=M+c*(p+1),I=M+1+c*(p+1),T=M+1+c*p;d.push(b,v,T),d.push(v,I,T)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Km=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,D0=`struct PhysicalMaterial {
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
}`,N0=`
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Kg=`uniform vec3 diffuse;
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
}`,jg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,tx=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,ox=`#define TOON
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
}`,ax=`#define TOON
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
}`,lx=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Um,alphahash_pars_fragment:Om,alphamap_fragment:km,alphamap_pars_fragment:Fm,alphatest_fragment:zm,alphatest_pars_fragment:Bm,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:qm,beginnormal_vertex:Xm,bsdfs:$m,iridescence_fragment:Ym,bumpmap_pars_fragment:Km,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Qm,color_fragment:t0,color_pars_fragment:e0,color_pars_vertex:n0,color_vertex:i0,common:s0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:o0,displacementmap_pars_vertex:a0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:x0,fog_vertex:v0,fog_pars_vertex:_0,fog_fragment:y0,fog_pars_fragment:M0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:S0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:T0,lights_pars_begin:E0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:P0,lights_phong_pars_fragment:L0,lights_physical_fragment:I0,lights_physical_pars_fragment:D0,lights_fragment_begin:N0,lights_fragment_maps:U0,lights_fragment_end:O0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:B0,map_fragment:H0,map_pars_fragment:G0,map_particle_fragment:V0,map_particle_pars_fragment:W0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:X0,morphinstance_vertex:$0,morphcolor_vertex:Y0,morphnormal_vertex:K0,morphtarget_pars_vertex:j0,morphtarget_vertex:Z0,normal_fragment_begin:J0,normal_fragment_maps:Q0,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:fg,dithering_pars_fragment:dg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:vg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:bg,skinnormal_vertex:Sg,specularmap_fragment:wg,specularmap_pars_fragment:Tg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Ig,worldpos_vertex:Dg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Og,backgroundCube_frag:kg,cube_vert:Fg,cube_frag:zg,depth_vert:Bg,depth_frag:Hg,distanceRGBA_vert:Gg,distanceRGBA_frag:Vg,equirect_vert:Wg,equirect_frag:qg,linedashed_vert:Xg,linedashed_frag:$g,meshbasic_vert:Yg,meshbasic_frag:Kg,meshlambert_vert:jg,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:Qg,meshnormal_vert:tx,meshnormal_frag:ex,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:rx,meshtoon_vert:ox,meshtoon_frag:ax,points_vert:lx,points_frag:cx,shadow_vert:hx,shadow_frag:ux,sprite_vert:fx,sprite_frag:dx},ft={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Nn={basic:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new lt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:$e([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:$e([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new lt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:$e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:$e([ft.points,ft.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:$e([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:$e([ft.common,ft.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:$e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:$e([ft.sprite,ft.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:$e([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:$e([ft.lights,ft.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Nn.physical={uniforms:$e([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const xo={r:0,b:0,g:0},Ni=new rn,px=new Tt;function mx(r,t,e,n,i,s,o){const a=new lt(0);let l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function x(M){let b=!1;const v=m(M);v===null?p(a,l):v&&v.isColor&&(p(v,1),b=!0);const I=r.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(M,b){const v=m(b);v&&(v.isCubeTexture||v.mapping===la)?(h===void 0&&(h=new jt(new qe(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Hs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ni.copy(b.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(px.makeRotationFromEuler(Ni)),h.material.toneMapped=te.getTransfer(v.colorSpace)!==le,(u!==v||f!==v.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new jt(new hn(2,2),new Re({name:"BackgroundMaterial",uniforms:Hs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=te.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(xo,ad(r)),n.buffers.color.setClear(xo.r,xo.g,xo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:g}}function gx(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,o=!1;function a(y,R,U,N,O){let V=!1;const H=u(N,U,R);s!==H&&(s=H,c(s.object)),V=d(y,N,U,O),V&&m(y,N,U,O),O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(y,R,U,N),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,R,U){const N=U.wireframe===!0;let O=n[y.id];O===void 0&&(O={},n[y.id]=O);let V=O[R.id];V===void 0&&(V={},O[R.id]=V);let H=V[N];return H===void 0&&(H=f(l()),V[N]=H),H}function f(y){const R=[],U=[],N=[];for(let O=0;O<e;O++)R[O]=0,U[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:N,object:y,attributes:{},index:null}}function d(y,R,U,N){const O=s.attributes,V=R.attributes;let H=0;const $=U.getAttributes();for(const G in $)if($[G].location>=0){const ct=O[G];let Mt=V[G];if(Mt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Mt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Mt=y.instanceColor)),ct===void 0||ct.attribute!==Mt||Mt&&ct.data!==Mt.data)return!0;H++}return s.attributesNum!==H||s.index!==N}function m(y,R,U,N){const O={},V=R.attributes;let H=0;const $=U.getAttributes();for(const G in $)if($[G].location>=0){let ct=V[G];ct===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ct=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ct=y.instanceColor));const Mt={};Mt.attribute=ct,ct&&ct.data&&(Mt.data=ct.data),O[G]=Mt,H++}s.attributes=O,s.attributesNum=H,s.index=N}function x(){const y=s.newAttributes;for(let R=0,U=y.length;R<U;R++)y[R]=0}function g(y){p(y,0)}function p(y,R){const U=s.newAttributes,N=s.enabledAttributes,O=s.attributeDivisors;U[y]=1,N[y]===0&&(r.enableVertexAttribArray(y),N[y]=1),O[y]!==R&&(r.vertexAttribDivisor(y,R),O[y]=R)}function M(){const y=s.newAttributes,R=s.enabledAttributes;for(let U=0,N=R.length;U<N;U++)R[U]!==y[U]&&(r.disableVertexAttribArray(U),R[U]=0)}function b(y,R,U,N,O,V,H){H===!0?r.vertexAttribIPointer(y,R,U,O,V):r.vertexAttribPointer(y,R,U,N,O,V)}function v(y,R,U,N){x();const O=N.attributes,V=U.getAttributes(),H=R.defaultAttributeValues;for(const $ in V){const G=V[$];if(G.location>=0){let Q=O[$];if(Q===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const ct=Q.normalized,Mt=Q.itemSize,Ot=t.get(Q);if(Ot===void 0)continue;const Zt=Ot.buffer,Z=Ot.type,ot=Ot.bytesPerElement,wt=Z===r.INT||Z===r.UNSIGNED_INT||Q.gpuType===Tc;if(Q.isInterleavedBufferAttribute){const st=Q.data,Dt=st.stride,kt=Q.offset;if(st.isInstancedInterleavedBuffer){for(let dt=0;dt<G.locationSize;dt++)p(G.location+dt,st.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let dt=0;dt<G.locationSize;dt++)g(G.location+dt);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let dt=0;dt<G.locationSize;dt++)b(G.location+dt,Mt/G.locationSize,Z,ct,Dt*ot,(kt+Mt/G.locationSize*dt)*ot,wt)}else{if(Q.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)p(G.location+st,Q.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let st=0;st<G.locationSize;st++)g(G.location+st);r.bindBuffer(r.ARRAY_BUFFER,Zt);for(let st=0;st<G.locationSize;st++)b(G.location+st,Mt/G.locationSize,Z,ct,Mt*ot,Mt/G.locationSize*st*ot,wt)}}else if(H!==void 0){const ct=H[$];if(ct!==void 0)switch(ct.length){case 2:r.vertexAttrib2fv(G.location,ct);break;case 3:r.vertexAttrib3fv(G.location,ct);break;case 4:r.vertexAttrib4fv(G.location,ct);break;default:r.vertexAttrib1fv(G.location,ct)}}}}M()}function I(){E();for(const y in n){const R=n[y];for(const U in R){const N=R[U];for(const O in N)h(N[O].object),delete N[O];delete R[U]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const U in R){const N=R[U];for(const O in N)h(N[O].object),delete N[O];delete R[U]}delete n[y.id]}function S(y){for(const R in n){const U=n[R];if(U[y.id]===void 0)continue;const N=U[y.id];for(const O in N)h(N[O].object),delete N[O];delete U[y.id]}}function E(){_(),o=!0,s!==i&&(s=i,c(s.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function xx(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==gn&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const E=S===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ii&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Cn&&!E)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:I,maxSamples:T}}function _x(r){const t=this;let e=null,n=0,i=!1,s=!1;const o=new zi,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{const M=s?0:n,b=M*4;let v=p.clippingState||null;l.value=v,v=h(m,f,b,d);for(let I=0;I!==b;++I)v[I]=e[I];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function yx(r){let t=new WeakMap;function e(o,a){return a===Pl?o.mapping=Us:a===Ll&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Pl||a===Ll)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Lm(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ua extends ld{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ss=4,Bh=[.125,.215,.35,.446,.526,.582],Vi=20,za=new ua,Hh=new lt;let Ba=null,Ha=0,Ga=0,Va=!1;const Bi=(1+Math.sqrt(5))/2,hs=1/Bi,Gh=[new L(-Bi,hs,0),new L(Bi,hs,0),new L(-hs,0,Bi),new L(hs,0,Bi),new L(0,Bi,-hs),new L(0,Bi,hs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Vh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ba=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,Ha,Ga),this._renderer.xr.enabled=Va,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Un,format:gn,colorSpace:Je,depthBuffer:!1},i=Wh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mx(s)),this._blurMaterial=bx(s,t,e)}return i}_compileMaterial(t){const e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,za)}_sceneToCubeUV(t,e,n,i){const a=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Hh),h.toneMapping=Ai,h.autoClear=!1;const d=new ge({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),m=new jt(new qe,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(Hh),x=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const b=this._cubeSize;vo(i,M*b,p>2?b:0,b,b),h.setRenderTarget(i),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Us||t.mapping===Os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new jt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;vo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,za)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Gh[(i-s-1)%Gh.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new jt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Vi-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Vi;g>Vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vi}`);const p=[];let M=0;for(let S=0;S<Vi;++S){const E=S/x,_=Math.exp(-E*E/2);p.push(_),S===0?M+=_:S<g&&(M+=2*_)}for(let S=0;S<p.length;S++)p[S]=p[S]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;const v=this._sizeLods[i],I=3*v*(i>b-Ss?i-b+Ss:0),T=4*(this._cubeSize-v);vo(e,I,T,3*v,2*v),l.setRenderTarget(e),l.render(u,za)}}function Mx(r){const t=[],e=[],n=[];let i=r;const s=r-Ss+1+Bh.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Ss?l=Bh[o-r+Ss-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),b=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let T=0;T<d;T++){const S=T%3*2/3-1,E=T>2?0:-1,_=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];M.set(_,x*m*T),b.set(f,g*m*T);const y=[T,T,T,T,T,T];v.set(y,p*m*T)}const I=new we;I.setAttribute("position",new xe(M,x)),I.setAttribute("uv",new xe(b,g)),I.setAttribute("faceIndex",new xe(v,p)),t.push(I),i>Ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wh(r,t,e){const n=new _n(r,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function bx(r,t,e){const n=new Float32Array(Vi),i=new L(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function qh(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Xh(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function Sx(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Pl||l===Ll,h=l===Us||l===Os;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Vh(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Vh(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function wx(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Tx(r,t,e,n){const i={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],r.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],r.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let b=0,v=M.length;b<v;b+=3){const I=M[b+0],T=M[b+1],S=M[b+2];f.push(I,T,T,S,S,I)}}else if(m!==void 0){const M=m.array;x=m.version;for(let b=0,v=M.length/3-1;b<v;b+=3){const I=b+0,T=b+1,S=b+2;f.push(I,T,T,S,S,I)}}else return;const g=new(td(f)?od:rd)(f,1);g.version=x;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ex(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ax(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rx(r,t,e){const n=new WeakMap,i=new ie;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let I=a.attributes.position.count*v,T=1;I>t.maxTextureSize&&(T=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const S=new Float32Array(I*T*4*u),E=new nd(S,I,T,u);E.type=Cn,E.needsUpdate=!0;const _=v*4;for(let R=0;R<u;R++){const U=p[R],N=M[R],O=b[R],V=I*T*4*R;for(let H=0;H<U.count;H++){const $=H*_;m===!0&&(i.fromBufferAttribute(U,H),S[V+$+0]=i.x,S[V+$+1]=i.y,S[V+$+2]=i.z,S[V+$+3]=0),x===!0&&(i.fromBufferAttribute(N,H),S[V+$+4]=i.x,S[V+$+5]=i.y,S[V+$+6]=i.z,S[V+$+7]=0),g===!0&&(i.fromBufferAttribute(O,H),S[V+$+8]=i.x,S[V+$+9]=i.y,S[V+$+10]=i.z,S[V+$+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new it(I,T)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Cx(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class ud extends Ce{constructor(t,e,n,i,s,o,a,l,c,h=Rs){if(h!==Rs&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=Yi),n===void 0&&h===zs&&(n=Fs),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const fd=new Ce,$h=new ud(1,1),dd=new nd,pd=new gm,md=new cd,Yh=[],Kh=[],jh=new Float32Array(16),Zh=new Float32Array(9),Jh=new Float32Array(4);function Ks(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Yh[i];if(s===void 0&&(s=new Float32Array(i),Yh[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Pe(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Le(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function fa(r,t){let e=Kh[t];e===void 0&&(e=new Int32Array(t),Kh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Px(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Lx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2fv(this.addr,t),Le(e,t)}}function Ix(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;r.uniform3fv(this.addr,t),Le(e,t)}}function Dx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4fv(this.addr,t),Le(e,t)}}function Nx(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Jh.set(n),r.uniformMatrix2fv(this.addr,!1,Jh),Le(e,n)}}function Ux(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Zh.set(n),r.uniformMatrix3fv(this.addr,!1,Zh),Le(e,n)}}function Ox(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;jh.set(n),r.uniformMatrix4fv(this.addr,!1,jh),Le(e,n)}}function kx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Fx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2iv(this.addr,t),Le(e,t)}}function zx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3iv(this.addr,t),Le(e,t)}}function Bx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4iv(this.addr,t),Le(e,t)}}function Hx(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Gx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2uiv(this.addr,t),Le(e,t)}}function Vx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3uiv(this.addr,t),Le(e,t)}}function Wx(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4uiv(this.addr,t),Le(e,t)}}function qx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?($h.compareFunction=Qf,s=$h):s=fd,e.setTexture2D(t||s,i)}function Xx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||pd,i)}function $x(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||md,i)}function Yx(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dd,i)}function Kx(r){switch(r){case 5126:return Px;case 35664:return Lx;case 35665:return Ix;case 35666:return Dx;case 35674:return Nx;case 35675:return Ux;case 35676:return Ox;case 5124:case 35670:return kx;case 35667:case 35671:return Fx;case 35668:case 35672:return zx;case 35669:case 35673:return Bx;case 5125:return Hx;case 36294:return Gx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Yx}}function jx(r,t){r.uniform1fv(this.addr,t)}function Zx(r,t){const e=Ks(t,this.size,2);r.uniform2fv(this.addr,e)}function Jx(r,t){const e=Ks(t,this.size,3);r.uniform3fv(this.addr,e)}function Qx(r,t){const e=Ks(t,this.size,4);r.uniform4fv(this.addr,e)}function tv(r,t){const e=Ks(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function ev(r,t){const e=Ks(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function nv(r,t){const e=Ks(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function iv(r,t){r.uniform1iv(this.addr,t)}function sv(r,t){r.uniform2iv(this.addr,t)}function rv(r,t){r.uniform3iv(this.addr,t)}function ov(r,t){r.uniform4iv(this.addr,t)}function av(r,t){r.uniform1uiv(this.addr,t)}function lv(r,t){r.uniform2uiv(this.addr,t)}function cv(r,t){r.uniform3uiv(this.addr,t)}function hv(r,t){r.uniform4uiv(this.addr,t)}function uv(r,t,e){const n=this.cache,i=t.length,s=fa(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||fd,s[o])}function fv(r,t,e){const n=this.cache,i=t.length,s=fa(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||pd,s[o])}function dv(r,t,e){const n=this.cache,i=t.length,s=fa(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||md,s[o])}function pv(r,t,e){const n=this.cache,i=t.length,s=fa(e,i);Pe(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||dd,s[o])}function mv(r){switch(r){case 5126:return jx;case 35664:return Zx;case 35665:return Jx;case 35666:return Qx;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}class gv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kx(e.type)}}class xv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mv(e.type)}}class vv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(t,e[a.id],n)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function Qh(r,t){r.seq.push(t),r.map[t.id]=t}function _v(r,t,e){const n=r.name,i=n.length;for(Wa.lastIndex=0;;){const s=Wa.exec(n),o=Wa.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Qh(e,c===void 0?new gv(a,r,t):new xv(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new vv(a),Qh(e,u)),e=u}}}class jo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);_v(s,o,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function tu(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const yv=37297;let Mv=0;function bv(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const eu=new Xt;function Sv(r){te._getMatrix(eu,te.workingColorSpace,r);const t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(r)){case ca:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function nu(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+bv(r.getShaderSource(t),o)}else return i}function wv(r,t){const e=Sv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tv(r,t){let e;switch(t){case Uf:e="Linear";break;case Of:e="Reinhard";break;case kf:e="Cineon";break;case Ff:e="ACESFilmic";break;case zf:e="AgX";break;case Bf:e="Neutral";break;case Lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _o=new L;function Ev(){te.getLuminanceCoefficients(_o);const r=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Rv(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cv(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Sr(r){return r!==""}function iu(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function su(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(r){return r.replace(Pv,Iv)}const Lv=new Map;function Iv(r,t){let e=Yt[t];if(e===void 0){const n=Lv.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}const Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(r){return r.replace(Dv,Nv)}function Nv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ou(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Uv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Nf?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ov(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Us:case Os:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kv(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Os:t="ENVMAP_MODE_REFRACTION";break}return t}function Fv(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case wc:t="ENVMAP_BLENDING_MULTIPLY";break;case Cp:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function zv(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bv(r,t,e,n){const i=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Uv(e),c=Ov(e),h=kv(e),u=Fv(e),f=zv(e),d=Av(e),m=Rv(s),x=i.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(g=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,wv("linearToOutputTexel",e.outputColorSpace),Ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=oc(o),o=iu(o,e),o=su(o,e),a=oc(a),a=iu(a,e),a=su(a,e),o=ru(o),a=ru(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=M+g+o,v=M+p+a,I=tu(i,i.VERTEX_SHADER,b),T=tu(i,i.FRAGMENT_SHADER,v);i.attachShader(x,I),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function S(R){if(r.debug.checkShaderErrors){const U=i.getProgramInfoLog(x).trim(),N=i.getShaderInfoLog(I).trim(),O=i.getShaderInfoLog(T).trim();let V=!0,H=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,I,T);else{const $=nu(i,I,"vertex"),G=nu(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+$+`
`+G)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||O==="")&&(H=!1);H&&(R.diagnostics={runnable:V,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:O,prefix:p}})}i.deleteShader(I),i.deleteShader(T),E=new jo(i,x),_=Cv(i,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,yv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}let Hv=0;class Gv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vv(t),e.set(t,n)),n}}class Vv{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}}function Wv(r,t,e,n,i,s,o){const a=new id,l=new Gv,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,y,R,U,N){const O=U.fog,V=N.geometry,H=_.isMeshStandardMaterial?U.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||H),G=$&&$.mapping===la?$.image.height:null,Q=m[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));const ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Mt=ct!==void 0?ct.length:0;let Ot=0;V.morphAttributes.position!==void 0&&(Ot=1),V.morphAttributes.normal!==void 0&&(Ot=2),V.morphAttributes.color!==void 0&&(Ot=3);let Zt,Z,ot,wt;if(Q){const ae=Nn[Q];Zt=ae.vertexShader,Z=ae.fragmentShader}else Zt=_.vertexShader,Z=_.fragmentShader,l.update(_),ot=l.getVertexShaderID(_),wt=l.getFragmentShaderID(_);const st=r.getRenderTarget(),Dt=r.state.buffers.depth.getReversed(),kt=N.isInstancedMesh===!0,dt=N.isBatchedMesh===!0,zt=!!_.map,J=!!_.matcap,rt=!!$,D=!!_.aoMap,Rt=!!_.lightMap,nt=!!_.bumpMap,gt=!!_.normalMap,ut=!!_.displacementMap,Ut=!!_.emissiveMap,yt=!!_.metalnessMap,C=!!_.roughnessMap,w=_.anisotropy>0,W=_.clearcoat>0,j=_.dispersion>0,tt=_.iridescence>0,K=_.sheen>0,Ct=_.transmission>0,pt=w&&!!_.anisotropyMap,bt=W&&!!_.clearcoatMap,Qt=W&&!!_.clearcoatNormalMap,at=W&&!!_.clearcoatRoughnessMap,Et=tt&&!!_.iridescenceMap,Ft=tt&&!!_.iridescenceThicknessMap,Bt=K&&!!_.sheenColorMap,At=K&&!!_.sheenRoughnessMap,ee=!!_.specularMap,$t=!!_.specularColorMap,ue=!!_.specularIntensityMap,F=Ct&&!!_.transmissionMap,mt=Ct&&!!_.thicknessMap,Y=!!_.gradientMap,et=!!_.alphaMap,_t=_.alphaTest>0,xt=!!_.alphaHash,Wt=!!_.extensions;let be=Ai;_.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(be=r.toneMapping);const He={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Zt,fragmentShader:Z,defines:_.defines,customVertexShaderID:ot,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:dt,batchingColor:dt&&N._colorsTexture!==null,instancing:kt,instancingColor:kt&&N.instanceColor!==null,instancingMorph:kt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?r.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Je,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:J,envMap:rt,envMapMode:rt&&$.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Rt,bumpMap:nt,normalMap:gt,displacementMap:f&&ut,emissiveMap:Ut,normalMapObjectSpace:gt&&_.normalMapType===kp,normalMapTangentSpace:gt&&_.normalMapType===Ic,metalnessMap:yt,roughnessMap:C,anisotropy:w,anisotropyMap:pt,clearcoat:W,clearcoatMap:bt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:at,dispersion:j,iridescence:tt,iridescenceMap:Et,iridescenceThicknessMap:Ft,sheen:K,sheenColorMap:Bt,sheenRoughnessMap:At,specularMap:ee,specularColorMap:$t,specularIntensityMap:ue,transmission:Ct,transmissionMap:F,thicknessMap:mt,gradientMap:Y,opaque:_.transparent===!1&&_.blending===Ei&&_.alphaToCoverage===!1,alphaMap:et,alphaTest:_t,alphaHash:xt,combine:_.combine,mapUv:zt&&x(_.map.channel),aoMapUv:D&&x(_.aoMap.channel),lightMapUv:Rt&&x(_.lightMap.channel),bumpMapUv:nt&&x(_.bumpMap.channel),normalMapUv:gt&&x(_.normalMap.channel),displacementMapUv:ut&&x(_.displacementMap.channel),emissiveMapUv:Ut&&x(_.emissiveMap.channel),metalnessMapUv:yt&&x(_.metalnessMap.channel),roughnessMapUv:C&&x(_.roughnessMap.channel),anisotropyMapUv:pt&&x(_.anisotropyMap.channel),clearcoatMapUv:bt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(_.sheenRoughnessMap.channel),specularMapUv:ee&&x(_.specularMap.channel),specularColorMapUv:$t&&x(_.specularColorMap.channel),specularIntensityMapUv:ue&&x(_.specularIntensityMap.channel),transmissionMapUv:F&&x(_.transmissionMap.channel),thicknessMapUv:mt&&x(_.thicknessMap.channel),alphaMapUv:et&&x(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(gt||w),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(zt||et),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ot,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:be,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===le,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===le,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===We,flipSided:_.side===Ke,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)y.push(R),y.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(M(y,_),b(y,_),y.push(r.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function M(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function b(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){const y=m[_.type];let R;if(y){const U=Nn[y];R=Gs.clone(U.uniforms)}else R=_.uniforms;return R}function I(_,y){let R;for(let U=0,N=h.length;U<N;U++){const O=h[U];if(O.cacheKey===y){R=O,++R.usedTimes;break}}return R===void 0&&(R=new Bv(r,y,_,s),h.push(R)),R}function T(_){if(--_.usedTimes===0){const y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function S(_){l.remove(_)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:I,releaseProgram:T,releaseShaderCache:S,programs:h,dispose:E}}function qv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Xv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function au(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function lu(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Xv),n.length>1&&n.sort(f||au),i.length>1&&i.sort(f||au)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function $v(){let r=new WeakMap;function t(n,i){const s=r.get(n);let o;return s===void 0?(o=new lu,r.set(n,[o])):i>=s.length?(o=new lu,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Yv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new lt};break;case"SpotLight":e={position:new L,direction:new L,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":e={color:new lt,position:new L,halfWidth:new L,halfHeight:new L};break}return r[t.id]=e,e}}}function Kv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let jv=0;function Zv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Jv(r){const t=new Yv,e=Kv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,s=new Tt,o=new Tt;function a(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,b=0,v=0,I=0,T=0,S=0;c.sort(Zv);for(let _=0,y=c.length;_<y;_++){const R=c[_],U=R.color,N=R.intensity,O=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*N,u+=U.g*N,f+=U.b*N;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],N);S++}else if(R.isDirectionalLight){const H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const $=R.shadow,G=e.get(R);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=H,d++}else if(R.isSpotLight){const H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(U).multiplyScalar(N),H.distance=O,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;const $=R.shadow;if(R.map&&(n.spotLightMap[I]=R.map,I++,$.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=$.matrix,R.castShadow){const G=e.get(R);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=V,v++}x++}else if(R.isRectAreaLight){const H=t.get(R);H.color.copy(U).multiplyScalar(N),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=H,g++}else if(R.isPointLight){const H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){const $=R.shadow,G=e.get(R);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,b++}n.point[m]=H,m++}else if(R.isHemisphereLight){const H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(N),H.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=H,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==M||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==I||E.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=M,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=I,E.numLightProbes=S,n.version=jv++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const b=c[p];if(b.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(b.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function cu(r){const t=new Jv(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Qv(r){let t=new WeakMap;function e(i,s=0){const o=t.get(i);let a;return o===void 0?(a=new cu(r),t.set(i,[a])):s>=o.length?(a=new cu(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class t_ extends Ln{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class e_ extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`;function s_(r,t,e){let n=new Nc;const i=new it,s=new it,o=new ie,a=new t_({depthPacking:Op}),l=new e_,c={},h=e.maxTextureSize,u={[ni]:Ke,[Ke]:ni,[We]:We},f=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new we;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new jt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let p=this.type;this.render=function(T,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const _=r.getRenderTarget(),y=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),U=r.state;U.setBlending(ti),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==jn&&this.type===jn,O=p===jn&&this.type!==jn;for(let V=0,H=T.length;V<H;V++){const $=T[V],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const Q=G.getFrameExtents();if(i.multiply(Q),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Q.x),i.x=s.x*Q.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Q.y),i.y=s.y*Q.y,G.mapSize.y=s.y)),G.map===null||N===!0||O===!0){const Mt=this.type!==jn?{minFilter:je,magFilter:je}:{};G.map!==null&&G.map.dispose(),G.map=new _n(i.x,i.y,Mt),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const ct=G.getViewportCount();for(let Mt=0;Mt<ct;Mt++){const Ot=G.getViewport(Mt);o.set(s.x*Ot.x,s.y*Ot.y,s.x*Ot.z,s.y*Ot.w),U.viewport(o),G.updateMatrices($,Mt),n=G.getFrustum(),v(S,E,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===jn&&M(G,E),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(_,y,R)};function M(T,S){const E=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new _n(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(S,null,E,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(S,null,E,d,x,null)}function b(T,S,E,_){let y=null;const R=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=E.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const U=y.uuid,N=S.uuid;let O=c[U];O===void 0&&(O={},c[U]=O);let V=O[N];V===void 0&&(V=y.clone(),O[N]=V,S.addEventListener("dispose",I)),y=V}if(y.visible=S.visible,y.wireframe=S.wireframe,_===jn?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:u[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=r.properties.get(y);U.light=E}return y}function v(T,S,E,_,y){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===jn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const N=t.update(T),O=T.material;if(Array.isArray(O)){const V=N.groups;for(let H=0,$=V.length;H<$;H++){const G=V[H],Q=O[G.materialIndex];if(Q&&Q.visible){const ct=b(T,Q,_,y);T.onBeforeShadow(r,T,S,E,N,ct,G),r.renderBufferDirect(E,null,N,ct,T,G),T.onAfterShadow(r,T,S,E,N,ct,G)}}}else if(O.visible){const V=b(T,O,_,y);T.onBeforeShadow(r,T,S,E,N,V,null),r.renderBufferDirect(E,null,N,V,T,null),T.onAfterShadow(r,T,S,E,N,V,null)}}const U=T.children;for(let N=0,O=U.length;N<O;N++)v(U[N],S,E,_,y)}function I(T){T.target.removeEventListener("dispose",I);for(const E in c){const _=c[E],y=T.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const r_={[Sl]:wl,[Tl]:Rl,[El]:Cl,[Ns]:Al,[wl]:Sl,[Rl]:Tl,[Cl]:El,[Al]:Ns};function o_(r,t){function e(){let F=!1;const mt=new ie;let Y=null;const et=new ie(0,0,0,0);return{setMask:function(_t){Y!==_t&&!F&&(r.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){F=_t},setClear:function(_t,xt,Wt,be,He){He===!0&&(_t*=be,xt*=be,Wt*=be),mt.set(_t,xt,Wt,be),et.equals(mt)===!1&&(r.clearColor(_t,xt,Wt,be),et.copy(mt))},reset:function(){F=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let F=!1,mt=!1,Y=null,et=null,_t=null;return{setReversed:function(xt){if(mt!==xt){const Wt=t.get("EXT_clip_control");mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const be=_t;_t=null,this.setClear(be)}mt=xt},getReversed:function(){return mt},setTest:function(xt){xt?st(r.DEPTH_TEST):Dt(r.DEPTH_TEST)},setMask:function(xt){Y!==xt&&!F&&(r.depthMask(xt),Y=xt)},setFunc:function(xt){if(mt&&(xt=r_[xt]),et!==xt){switch(xt){case Sl:r.depthFunc(r.NEVER);break;case wl:r.depthFunc(r.ALWAYS);break;case Tl:r.depthFunc(r.LESS);break;case Ns:r.depthFunc(r.LEQUAL);break;case El:r.depthFunc(r.EQUAL);break;case Al:r.depthFunc(r.GEQUAL);break;case Rl:r.depthFunc(r.GREATER);break;case Cl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=xt}},setLocked:function(xt){F=xt},setClear:function(xt){_t!==xt&&(mt&&(xt=1-xt),r.clearDepth(xt),_t=xt)},reset:function(){F=!1,Y=null,et=null,_t=null,mt=!1}}}function i(){let F=!1,mt=null,Y=null,et=null,_t=null,xt=null,Wt=null,be=null,He=null;return{setTest:function(ae){F||(ae?st(r.STENCIL_TEST):Dt(r.STENCIL_TEST))},setMask:function(ae){mt!==ae&&!F&&(r.stencilMask(ae),mt=ae)},setFunc:function(ae,Mn,Bn){(Y!==ae||et!==Mn||_t!==Bn)&&(r.stencilFunc(ae,Mn,Bn),Y=ae,et=Mn,_t=Bn)},setOp:function(ae,Mn,Bn){(xt!==ae||Wt!==Mn||be!==Bn)&&(r.stencilOp(ae,Mn,Bn),xt=ae,Wt=Mn,be=Bn)},setLocked:function(ae){F=ae},setClear:function(ae){He!==ae&&(r.clearStencil(ae),He=ae)},reset:function(){F=!1,mt=null,Y=null,et=null,_t=null,xt=null,Wt=null,be=null,He=null}}}const s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,b=null,v=null,I=null,T=null,S=new lt(0,0,0),E=0,_=!1,y=null,R=null,U=null,N=null,O=null;const V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=$>=2);let Q=null,ct={};const Mt=r.getParameter(r.SCISSOR_BOX),Ot=r.getParameter(r.VIEWPORT),Zt=new ie().fromArray(Mt),Z=new ie().fromArray(Ot);function ot(F,mt,Y,et){const _t=new Uint8Array(4),xt=r.createTexture();r.bindTexture(F,xt),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Wt=0;Wt<Y;Wt++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(mt,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,_t):r.texImage2D(mt+Wt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_t);return xt}const wt={};wt[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),wt[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),wt[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(r.DEPTH_TEST),o.setFunc(Ns),nt(!1),gt(hh),st(r.CULL_FACE),D(ti);function st(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Dt(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function kt(F,mt){return u[F]!==mt?(r.bindFramebuffer(F,mt),u[F]=mt,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=mt),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=mt),!0):!1}function dt(F,mt){let Y=d,et=!1;if(F){Y=f.get(mt),Y===void 0&&(Y=[],f.set(mt,Y));const _t=F.textures;if(Y.length!==_t.length||Y[0]!==r.COLOR_ATTACHMENT0){for(let xt=0,Wt=_t.length;xt<Wt;xt++)Y[xt]=r.COLOR_ATTACHMENT0+xt;Y.length=_t.length,et=!0}}else Y[0]!==r.BACK&&(Y[0]=r.BACK,et=!0);et&&r.drawBuffers(Y)}function zt(F){return m!==F?(r.useProgram(F),m=F,!0):!1}const J={[Gi]:r.FUNC_ADD,[fp]:r.FUNC_SUBTRACT,[dp]:r.FUNC_REVERSE_SUBTRACT};J[pp]=r.MIN,J[mp]=r.MAX;const rt={[gp]:r.ZERO,[xp]:r.ONE,[vp]:r.SRC_COLOR,[Ml]:r.SRC_ALPHA,[wp]:r.SRC_ALPHA_SATURATE,[bp]:r.DST_COLOR,[yp]:r.DST_ALPHA,[_p]:r.ONE_MINUS_SRC_COLOR,[bl]:r.ONE_MINUS_SRC_ALPHA,[Sp]:r.ONE_MINUS_DST_COLOR,[Mp]:r.ONE_MINUS_DST_ALPHA,[Tp]:r.CONSTANT_COLOR,[Ep]:r.ONE_MINUS_CONSTANT_COLOR,[Ap]:r.CONSTANT_ALPHA,[Rp]:r.ONE_MINUS_CONSTANT_ALPHA};function D(F,mt,Y,et,_t,xt,Wt,be,He,ae){if(F===ti){x===!0&&(Dt(r.BLEND),x=!1);return}if(x===!1&&(st(r.BLEND),x=!0),F!==up){if(F!==g||ae!==_){if((p!==Gi||v!==Gi)&&(r.blendEquation(r.FUNC_ADD),p=Gi,v=Gi),ae)switch(F){case Ei:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case sn:r.blendFunc(r.ONE,r.ONE);break;case uh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case fh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ei:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case sn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case uh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case fh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,b=null,I=null,T=null,S.set(0,0,0),E=0,g=F,_=ae}return}_t=_t||mt,xt=xt||Y,Wt=Wt||et,(mt!==p||_t!==v)&&(r.blendEquationSeparate(J[mt],J[_t]),p=mt,v=_t),(Y!==M||et!==b||xt!==I||Wt!==T)&&(r.blendFuncSeparate(rt[Y],rt[et],rt[xt],rt[Wt]),M=Y,b=et,I=xt,T=Wt),(be.equals(S)===!1||He!==E)&&(r.blendColor(be.r,be.g,be.b,He),S.copy(be),E=He),g=F,_=!1}function Rt(F,mt){F.side===We?Dt(r.CULL_FACE):st(r.CULL_FACE);let Y=F.side===Ke;mt&&(Y=!Y),nt(Y),F.blending===Ei&&F.transparent===!1?D(ti):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ut(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(r.SAMPLE_ALPHA_TO_COVERAGE):Dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function nt(F){y!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),y=F)}function gt(F){F!==cp?(st(r.CULL_FACE),F!==R&&(F===hh?r.cullFace(r.BACK):F===hp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Dt(r.CULL_FACE),R=F}function ut(F){F!==U&&(H&&r.lineWidth(F),U=F)}function Ut(F,mt,Y){F?(st(r.POLYGON_OFFSET_FILL),(N!==mt||O!==Y)&&(r.polygonOffset(mt,Y),N=mt,O=Y)):Dt(r.POLYGON_OFFSET_FILL)}function yt(F){F?st(r.SCISSOR_TEST):Dt(r.SCISSOR_TEST)}function C(F){F===void 0&&(F=r.TEXTURE0+V-1),Q!==F&&(r.activeTexture(F),Q=F)}function w(F,mt,Y){Y===void 0&&(Q===null?Y=r.TEXTURE0+V-1:Y=Q);let et=ct[Y];et===void 0&&(et={type:void 0,texture:void 0},ct[Y]=et),(et.type!==F||et.texture!==mt)&&(Q!==Y&&(r.activeTexture(Y),Q=Y),r.bindTexture(F,mt||wt[F]),et.type=F,et.texture=mt)}function W(){const F=ct[Q];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{r.compressedTexImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{r.texSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{r.texSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(){try{r.texStorage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{r.texStorage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{r.texImage2D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{r.texImage3D.apply(r,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(F){Zt.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),Zt.copy(F))}function At(F){Z.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function ee(F,mt){let Y=c.get(mt);Y===void 0&&(Y=new WeakMap,c.set(mt,Y));let et=Y.get(F);et===void 0&&(et=r.getUniformBlockIndex(mt,F.name),Y.set(F,et))}function $t(F,mt){const et=c.get(mt).get(F);l.get(mt)!==et&&(r.uniformBlockBinding(mt,et,F.__bindingPointIndex),l.set(mt,et))}function ue(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Q=null,ct={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,b=null,v=null,I=null,T=null,S=new lt(0,0,0),E=0,_=!1,y=null,R=null,U=null,N=null,O=null,Zt.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:st,disable:Dt,bindFramebuffer:kt,drawBuffers:dt,useProgram:zt,setBlending:D,setMaterial:Rt,setFlipSided:nt,setCullFace:gt,setLineWidth:ut,setPolygonOffset:Ut,setScissorTest:yt,activeTexture:C,bindTexture:w,unbindTexture:W,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:Et,texImage3D:Ft,updateUBOMapping:ee,uniformBlockBinding:$t,texStorage2D:Qt,texStorage3D:at,texSubImage2D:K,texSubImage3D:Ct,compressedTexSubImage2D:pt,compressedTexSubImage3D:bt,scissor:Bt,viewport:At,reset:ue}}function hu(r,t,e,n){const i=a_(n);switch(e){case Xf:return r*t;case Yf:return r*t;case Kf:return r*t*2;case Rc:return r*t/i.components*i.byteLength;case Cc:return r*t/i.components*i.byteLength;case jf:return r*t*2/i.components*i.byteLength;case Pc:return r*t*2/i.components*i.byteLength;case $f:return r*t*3/i.components*i.byteLength;case gn:return r*t*4/i.components*i.byteLength;case Lc:return r*t*4/i.components*i.byteLength;case qo:case Xo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case $o:case Yo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(r,16)*Math.max(t,8)/4;case Il:case Nl:return Math.max(r,8)*Math.max(t,8)/2;case Ol:case kl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Fl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ko:case Ql:case tc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Zf:case ec:return Math.ceil(r/4)*Math.ceil(t/4)*8;case nc:case ic:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a_(r){switch(r){case ii:case Vf:return{byteLength:1,components:1};case Or:case Wf:case Un:return{byteLength:2,components:1};case Ec:case Ac:return{byteLength:2,components:4};case Yi:case Tc:case Cn:return{byteLength:4,components:1};case qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function l_(r,t,e,n,i,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return d?new OffscreenCanvas(C,w):zr("canvas")}function x(C,w,W){let j=1;const tt=yt(C);if((tt.width>W||tt.height>W)&&(j=W/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(j*tt.width),Ct=Math.floor(j*tt.height);u===void 0&&(u=m(K,Ct));const pt=w?m(K,Ct):u;return pt.width=K,pt.height=Ct,pt.getContext("2d").drawImage(C,0,0,K,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Ct+")."),pt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(C,w,W,j,tt=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=w;if(w===r.RED&&(W===r.FLOAT&&(K=r.R32F),W===r.HALF_FLOAT&&(K=r.R16F),W===r.UNSIGNED_BYTE&&(K=r.R8)),w===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.R8UI),W===r.UNSIGNED_SHORT&&(K=r.R16UI),W===r.UNSIGNED_INT&&(K=r.R32UI),W===r.BYTE&&(K=r.R8I),W===r.SHORT&&(K=r.R16I),W===r.INT&&(K=r.R32I)),w===r.RG&&(W===r.FLOAT&&(K=r.RG32F),W===r.HALF_FLOAT&&(K=r.RG16F),W===r.UNSIGNED_BYTE&&(K=r.RG8)),w===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.RG8UI),W===r.UNSIGNED_SHORT&&(K=r.RG16UI),W===r.UNSIGNED_INT&&(K=r.RG32UI),W===r.BYTE&&(K=r.RG8I),W===r.SHORT&&(K=r.RG16I),W===r.INT&&(K=r.RG32I)),w===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.RGB8UI),W===r.UNSIGNED_SHORT&&(K=r.RGB16UI),W===r.UNSIGNED_INT&&(K=r.RGB32UI),W===r.BYTE&&(K=r.RGB8I),W===r.SHORT&&(K=r.RGB16I),W===r.INT&&(K=r.RGB32I)),w===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),W===r.UNSIGNED_INT&&(K=r.RGBA32UI),W===r.BYTE&&(K=r.RGBA8I),W===r.SHORT&&(K=r.RGBA16I),W===r.INT&&(K=r.RGBA32I)),w===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),w===r.RGBA){const Ct=tt?ca:te.getTransfer(j);W===r.FLOAT&&(K=r.RGBA32F),W===r.HALF_FLOAT&&(K=r.RGBA16F),W===r.UNSIGNED_BYTE&&(K=Ct===le?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(C,w){let W;return C?w===null||w===Yi||w===Fs?W=r.DEPTH24_STENCIL8:w===Cn?W=r.DEPTH32F_STENCIL8:w===Or&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===Fs?W=r.DEPTH_COMPONENT24:w===Cn?W=r.DEPTH_COMPONENT32F:w===Or&&(W=r.DEPTH_COMPONENT16),W}function I(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==je&&C.minFilter!==cn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){const w=C.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&h.delete(w)}function S(C){const w=C.target;w.removeEventListener("dispose",S),y(w)}function E(C){const w=n.get(C);if(w.__webglInit===void 0)return;const W=C.source,j=f.get(W);if(j){const tt=j[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&_(C),Object.keys(j).length===0&&f.delete(W)}n.remove(C)}function _(C){const w=n.get(C);r.deleteTexture(w.__webglTexture);const W=C.source,j=f.get(W);delete j[w.__cacheKey],o.memory.textures--}function y(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let tt=0;tt<w.__webglFramebuffer[j].length;tt++)r.deleteFramebuffer(w.__webglFramebuffer[j][tt]);else r.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)r.deleteFramebuffer(w.__webglFramebuffer[j]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const W=C.textures;for(let j=0,tt=W.length;j<tt;j++){const K=n.get(W[j]);K.__webglTexture&&(r.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(W[j])}n.remove(C)}let R=0;function U(){R=0}function N(){const C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function O(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function V(C,w){const W=n.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,C,w);return}}e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+w)}function H(C,w){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,w);return}e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+w)}function $(C,w){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,w);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+w)}function G(C,w){const W=n.get(C);if(C.version>0&&W.__version!==C.version){ot(W,C,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+w)}const Q={[ks]:r.REPEAT,[Si]:r.CLAMP_TO_EDGE,[ta]:r.MIRRORED_REPEAT},ct={[je]:r.NEAREST,[Gf]:r.NEAREST_MIPMAP_NEAREST,[Mr]:r.NEAREST_MIPMAP_LINEAR,[cn]:r.LINEAR,[Wo]:r.LINEAR_MIPMAP_NEAREST,[Jn]:r.LINEAR_MIPMAP_LINEAR},Mt={[Fp]:r.NEVER,[Wp]:r.ALWAYS,[zp]:r.LESS,[Qf]:r.LEQUAL,[Bp]:r.EQUAL,[Vp]:r.GEQUAL,[Hp]:r.GREATER,[Gp]:r.NOTEQUAL};function Ot(C,w){if(w.type===Cn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===cn||w.magFilter===Wo||w.magFilter===Mr||w.magFilter===Jn||w.minFilter===cn||w.minFilter===Wo||w.minFilter===Mr||w.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,Q[w.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Q[w.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Q[w.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,ct[w.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===je||w.minFilter!==Mr&&w.minFilter!==Jn||w.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Zt(C,w){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",T));const j=w.source;let tt=f.get(j);tt===void 0&&(tt={},f.set(j,tt));const K=O(w);if(K!==C.__cacheKey){tt[K]===void 0&&(tt[K]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),tt[K].usedTimes++;const Ct=tt[C.__cacheKey];Ct!==void 0&&(tt[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&_(w)),C.__cacheKey=K,C.__webglTexture=tt[K].texture}return W}function Z(C,w,W){let j=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=r.TEXTURE_3D);const tt=Zt(C,w),K=w.source;e.bindTexture(j,C.__webglTexture,r.TEXTURE0+W);const Ct=n.get(K);if(K.version!==Ct.__version||tt===!0){e.activeTexture(r.TEXTURE0+W);const pt=te.getPrimaries(te.workingColorSpace),bt=w.colorSpace===bi?null:te.getPrimaries(w.colorSpace),Qt=w.colorSpace===bi||pt===bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let at=x(w.image,!1,i.maxTextureSize);at=Ut(w,at);const Et=s.convert(w.format,w.colorSpace),Ft=s.convert(w.type);let Bt=b(w.internalFormat,Et,Ft,w.colorSpace,w.isVideoTexture);Ot(j,w);let At;const ee=w.mipmaps,$t=w.isVideoTexture!==!0,ue=Ct.__version===void 0||tt===!0,F=K.dataReady,mt=I(w,at);if(w.isDepthTexture)Bt=v(w.format===zs,w.type),ue&&($t?e.texStorage2D(r.TEXTURE_2D,1,Bt,at.width,at.height):e.texImage2D(r.TEXTURE_2D,0,Bt,at.width,at.height,0,Et,Ft,null));else if(w.isDataTexture)if(ee.length>0){$t&&ue&&e.texStorage2D(r.TEXTURE_2D,mt,Bt,ee[0].width,ee[0].height);for(let Y=0,et=ee.length;Y<et;Y++)At=ee[Y],$t?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,At.width,At.height,Et,Ft,At.data):e.texImage2D(r.TEXTURE_2D,Y,Bt,At.width,At.height,0,Et,Ft,At.data);w.generateMipmaps=!1}else $t?(ue&&e.texStorage2D(r.TEXTURE_2D,mt,Bt,at.width,at.height),F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,at.width,at.height,Et,Ft,at.data)):e.texImage2D(r.TEXTURE_2D,0,Bt,at.width,at.height,0,Et,Ft,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$t&&ue&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Bt,ee[0].width,ee[0].height,at.depth);for(let Y=0,et=ee.length;Y<et;Y++)if(At=ee[Y],w.format!==gn)if(Et!==null)if($t){if(F)if(w.layerUpdates.size>0){const _t=hu(At.width,At.height,w.format,w.type);for(const xt of w.layerUpdates){const Wt=At.data.subarray(xt*_t/At.data.BYTES_PER_ELEMENT,(xt+1)*_t/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,xt,At.width,At.height,1,Et,Wt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,At.width,At.height,at.depth,Et,At.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Y,Bt,At.width,At.height,at.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?F&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Y,0,0,0,At.width,At.height,at.depth,Et,Ft,At.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Y,Bt,At.width,At.height,at.depth,0,Et,Ft,At.data)}else{$t&&ue&&e.texStorage2D(r.TEXTURE_2D,mt,Bt,ee[0].width,ee[0].height);for(let Y=0,et=ee.length;Y<et;Y++)At=ee[Y],w.format!==gn?Et!==null?$t?F&&e.compressedTexSubImage2D(r.TEXTURE_2D,Y,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(r.TEXTURE_2D,Y,Bt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,At.width,At.height,Et,Ft,At.data):e.texImage2D(r.TEXTURE_2D,Y,Bt,At.width,At.height,0,Et,Ft,At.data)}else if(w.isDataArrayTexture)if($t){if(ue&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Bt,at.width,at.height,at.depth),F)if(w.layerUpdates.size>0){const Y=hu(at.width,at.height,w.format,w.type);for(const et of w.layerUpdates){const _t=at.data.subarray(et*Y/at.data.BYTES_PER_ELEMENT,(et+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,Et,Ft,_t)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Ft,at.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Bt,at.width,at.height,at.depth,0,Et,Ft,at.data);else if(w.isData3DTexture)$t?(ue&&e.texStorage3D(r.TEXTURE_3D,mt,Bt,at.width,at.height,at.depth),F&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Ft,at.data)):e.texImage3D(r.TEXTURE_3D,0,Bt,at.width,at.height,at.depth,0,Et,Ft,at.data);else if(w.isFramebufferTexture){if(ue)if($t)e.texStorage2D(r.TEXTURE_2D,mt,Bt,at.width,at.height);else{let Y=at.width,et=at.height;for(let _t=0;_t<mt;_t++)e.texImage2D(r.TEXTURE_2D,_t,Bt,Y,et,0,Et,Ft,null),Y>>=1,et>>=1}}else if(ee.length>0){if($t&&ue){const Y=yt(ee[0]);e.texStorage2D(r.TEXTURE_2D,mt,Bt,Y.width,Y.height)}for(let Y=0,et=ee.length;Y<et;Y++)At=ee[Y],$t?F&&e.texSubImage2D(r.TEXTURE_2D,Y,0,0,Et,Ft,At):e.texImage2D(r.TEXTURE_2D,Y,Bt,Et,Ft,At);w.generateMipmaps=!1}else if($t){if(ue){const Y=yt(at);e.texStorage2D(r.TEXTURE_2D,mt,Bt,Y.width,Y.height)}F&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Et,Ft,at)}else e.texImage2D(r.TEXTURE_2D,0,Bt,Et,Ft,at);g(w)&&p(j),Ct.__version=K.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ot(C,w,W){if(w.image.length!==6)return;const j=Zt(C,w),tt=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+W);const K=n.get(tt);if(tt.version!==K.__version||j===!0){e.activeTexture(r.TEXTURE0+W);const Ct=te.getPrimaries(te.workingColorSpace),pt=w.colorSpace===bi?null:te.getPrimaries(w.colorSpace),bt=w.colorSpace===bi||Ct===pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let et=0;et<6;et++)!Qt&&!at?Et[et]=x(w.image[et],!0,i.maxCubemapSize):Et[et]=at?w.image[et].image:w.image[et],Et[et]=Ut(w,Et[et]);const Ft=Et[0],Bt=s.convert(w.format,w.colorSpace),At=s.convert(w.type),ee=b(w.internalFormat,Bt,At,w.colorSpace),$t=w.isVideoTexture!==!0,ue=K.__version===void 0||j===!0,F=tt.dataReady;let mt=I(w,Ft);Ot(r.TEXTURE_CUBE_MAP,w);let Y;if(Qt){$t&&ue&&e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,ee,Ft.width,Ft.height);for(let et=0;et<6;et++){Y=Et[et].mipmaps;for(let _t=0;_t<Y.length;_t++){const xt=Y[_t];w.format!==gn?Bt!==null?$t?F&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,xt.width,xt.height,Bt,xt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,ee,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,xt.width,xt.height,Bt,At,xt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,ee,xt.width,xt.height,0,Bt,At,xt.data)}}}else{if(Y=w.mipmaps,$t&&ue){Y.length>0&&mt++;const et=yt(Et[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,ee,et.width,et.height)}for(let et=0;et<6;et++)if(at){$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Et[et].width,Et[et].height,Bt,At,Et[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Et[et].width,Et[et].height,0,Bt,At,Et[et].data);for(let _t=0;_t<Y.length;_t++){const Wt=Y[_t].image[et].image;$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Wt.width,Wt.height,Bt,At,Wt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,ee,Wt.width,Wt.height,0,Bt,At,Wt.data)}}else{$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,At,Et[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Bt,At,Et[et]);for(let _t=0;_t<Y.length;_t++){const xt=Y[_t];$t?F&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,Bt,At,xt.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,ee,Bt,At,xt.image[et])}}}g(w)&&p(r.TEXTURE_CUBE_MAP),K.__version=tt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function wt(C,w,W,j,tt,K){const Ct=s.convert(W.format,W.colorSpace),pt=s.convert(W.type),bt=b(W.internalFormat,Ct,pt,W.colorSpace),Qt=n.get(w),at=n.get(W);if(at.__renderTarget=w,!Qt.__hasExternalTextures){const Et=Math.max(1,w.width>>K),Ft=Math.max(1,w.height>>K);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,bt,Et,Ft,w.depth,0,Ct,pt,null):e.texImage2D(tt,K,bt,Et,Ft,0,Ct,pt,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),gt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,tt,at.__webglTexture,0,nt(w)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,tt,at.__webglTexture,K),e.bindFramebuffer(r.FRAMEBUFFER,null)}function st(C,w,W){if(r.bindRenderbuffer(r.RENDERBUFFER,C),w.depthBuffer){const j=w.depthTexture,tt=j&&j.isDepthTexture?j.type:null,K=v(w.stencilBuffer,tt),Ct=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=nt(w);gt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,K,w.width,w.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,K,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,K,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ct,r.RENDERBUFFER,C)}else{const j=w.textures;for(let tt=0;tt<j.length;tt++){const K=j[tt],Ct=s.convert(K.format,K.colorSpace),pt=s.convert(K.type),bt=b(K.internalFormat,Ct,pt,K.colorSpace),Qt=nt(w);W&&gt(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Qt,bt,w.width,w.height):gt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Qt,bt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,bt,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Dt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const tt=j.__webglTexture,K=nt(w);if(w.depthTexture.format===Rs)gt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(w.depthTexture.format===zs)gt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(C){const w=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=j}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Dt(w.__webglFramebuffer,C)}else if(W){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=r.createRenderbuffer(),st(w.__webglDepthbuffer[j],C,!1);else{const tt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,K),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,K)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),st(w.__webglDepthbuffer,C,!1);else{const j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,tt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,tt),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,tt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(C,w,W){const j=n.get(C);w!==void 0&&wt(j.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&kt(C)}function zt(C){const w=C.texture,W=n.get(C),j=n.get(w);C.addEventListener("dispose",S);const tt=C.textures,K=C.isWebGLCubeRenderTarget===!0,Ct=tt.length>1;if(Ct||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=w.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let bt=0;bt<w.mipmaps.length;bt++)W.__webglFramebuffer[pt][bt]=r.createFramebuffer()}else W.__webglFramebuffer[pt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)W.__webglFramebuffer[pt]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Ct)for(let pt=0,bt=tt.length;pt<bt;pt++){const Qt=n.get(tt[pt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<tt.length;pt++){const bt=tt[pt];W.__webglColorRenderbuffer[pt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);const Qt=s.convert(bt.format,bt.colorSpace),at=s.convert(bt.type),Et=b(bt.internalFormat,Qt,at,bt.colorSpace,C.isXRRenderTarget===!0),Ft=nt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ft,Et,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),st(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(K){e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),Ot(r.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)wt(W.__webglFramebuffer[pt][bt],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt);else wt(W.__webglFramebuffer[pt],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(w)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let pt=0,bt=tt.length;pt<bt;pt++){const Qt=tt[pt],at=n.get(Qt);e.bindTexture(r.TEXTURE_2D,at.__webglTexture),Ot(r.TEXTURE_2D,Qt),wt(W.__webglFramebuffer,C,Qt,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,0),g(Qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let pt=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pt=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(pt,j.__webglTexture),Ot(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)wt(W.__webglFramebuffer[bt],C,w,r.COLOR_ATTACHMENT0,pt,bt);else wt(W.__webglFramebuffer,C,w,r.COLOR_ATTACHMENT0,pt,0);g(w)&&p(pt),e.unbindTexture()}C.depthBuffer&&kt(C)}function J(C){const w=C.textures;for(let W=0,j=w.length;W<j;W++){const tt=w[W];if(g(tt)){const K=M(C),Ct=n.get(tt).__webglTexture;e.bindTexture(K,Ct),p(K),e.unbindTexture()}}}const rt=[],D=[];function Rt(C){if(C.samples>0){if(gt(C)===!1){const w=C.textures,W=C.width,j=C.height;let tt=r.COLOR_BUFFER_BIT;const K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ct=n.get(C),pt=w.length>1;if(pt)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),pt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);const Qt=n.get(w[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Qt,0)}r.blitFramebuffer(0,0,W,j,0,0,W,j,tt,r.NEAREST),l===!0&&(rt.length=0,D.length=0,rt.push(r.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(rt.push(K),D.push(K),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,D)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pt)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);const Qt=n.get(w[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,Qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const w=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function nt(C){return Math.min(i.maxSamples,C.samples)}function gt(C){const w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(C){const w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Ut(C,w){const W=C.colorSpace,j=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Je&&W!==bi&&(te.getTransfer(W)===le?(j!==gn||tt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=dt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=gt}function c_(r,t){function e(n,i=bi){let s;const o=te.getTransfer(i);if(n===ii)return r.UNSIGNED_BYTE;if(n===Ec)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return r.UNSIGNED_SHORT_5_5_5_1;if(n===qf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Vf)return r.BYTE;if(n===Wf)return r.SHORT;if(n===Or)return r.UNSIGNED_SHORT;if(n===Tc)return r.INT;if(n===Yi)return r.UNSIGNED_INT;if(n===Cn)return r.FLOAT;if(n===Un)return r.HALF_FLOAT;if(n===Xf)return r.ALPHA;if(n===$f)return r.RGB;if(n===gn)return r.RGBA;if(n===Yf)return r.LUMINANCE;if(n===Kf)return r.LUMINANCE_ALPHA;if(n===Rs)return r.DEPTH_COMPONENT;if(n===zs)return r.DEPTH_STENCIL;if(n===Rc)return r.RED;if(n===Cc)return r.RED_INTEGER;if(n===jf)return r.RG;if(n===Pc)return r.RG_INTEGER;if(n===Lc)return r.RGBA_INTEGER;if(n===qo||n===Xo||n===$o||n===Yo)if(o===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Dl||n===Nl||n===Ul)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Il)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===kl||n===Fl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ol||n===kl)return o===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===$l||n===Yl||n===Kl||n===jl||n===Zl||n===Jl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===zl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===Ql||n===tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ko)return o===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zf||n===ec||n===nc||n===ic)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ko)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}class h_ extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ze extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u_={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`;class p_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ce,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Re({vertexShader:f_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m_ extends Ys{constructor(t,e){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const x=new p_,g=e.getContextAttributes();let p=null,M=null;const b=[],v=[],I=new it;let T=null;const S=new Ye;S.viewport=new ie;const E=new Ye;E.viewport=new ie;const _=[S,E],y=new h_;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=b[Z];return ot===void 0&&(ot=new qa,b[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=b[Z];return ot===void 0&&(ot=new qa,b[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=b[Z];return ot===void 0&&(ot=new qa,b[Z]=ot),ot.getHandSpace()};function N(Z){const ot=v.indexOf(Z.inputSource);if(ot===-1)return;const wt=b[ot];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||o),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",V);for(let Z=0;Z<b.length;Z++){const ot=v[Z];ot!==null&&(v[Z]=null,b[Z].disconnect(ot))}R=null,U=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,M=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",O),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),i.renderState.layers===void 0){const ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new _n(d.framebufferWidth,d.framebufferHeight,{format:gn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,wt=null,st=null;g.depth&&(st=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?zs:Rs,wt=g.stencil?Fs:Yi);const Dt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:s};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Dt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new _n(f.textureWidth,f.textureHeight,{format:gn,type:ii,depthTexture:new ud(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(Z){for(let ot=0;ot<Z.removed.length;ot++){const wt=Z.removed[ot],st=v.indexOf(wt);st>=0&&(v[st]=null,b[st].disconnect(wt))}for(let ot=0;ot<Z.added.length;ot++){const wt=Z.added[ot];let st=v.indexOf(wt);if(st===-1){for(let kt=0;kt<b.length;kt++)if(kt>=v.length){v.push(wt),st=kt;break}else if(v[kt]===null){v[kt]=wt,st=kt;break}if(st===-1)break}const Dt=b[st];Dt&&Dt.connect(wt)}}const H=new L,$=new L;function G(Z,ot,wt){H.setFromMatrixPosition(ot.matrixWorld),$.setFromMatrixPosition(wt.matrixWorld);const st=H.distanceTo($),Dt=ot.projectionMatrix.elements,kt=wt.projectionMatrix.elements,dt=Dt[14]/(Dt[10]-1),zt=Dt[14]/(Dt[10]+1),J=(Dt[9]+1)/Dt[5],rt=(Dt[9]-1)/Dt[5],D=(Dt[8]-1)/Dt[0],Rt=(kt[8]+1)/kt[0],nt=dt*D,gt=dt*Rt,ut=st/(-D+Rt),Ut=ut*-D;if(ot.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ut),Z.translateZ(ut),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const yt=dt+ut,C=zt+ut,w=nt-Ut,W=gt+(st-Ut),j=J*zt/C*yt,tt=rt*zt/C*yt;Z.projectionMatrix.makePerspective(w,W,j,tt,yt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Q(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ot=Z.near,wt=Z.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),y.near=E.near=S.near=ot,y.far=E.far=S.far=wt,(R!==y.near||U!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,U=y.far),S.layers.mask=Z.layers.mask|2,E.layers.mask=Z.layers.mask|4,y.layers.mask=S.layers.mask|E.layers.mask;const st=Z.parent,Dt=y.cameras;Q(y,st);for(let kt=0;kt<Dt.length;kt++)Q(Dt[kt],st);Dt.length===2?G(y,S,E):y.projectionMatrix.copy(S.projectionMatrix),ct(Z,y,st)};function ct(Z,ot,wt){wt===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Mt=null;function Ot(Z,ot){if(h=ot.getViewerPose(c||o),m=ot,h!==null){const wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let st=!1;wt.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let kt=0;kt<wt.length;kt++){const dt=wt[kt];let zt=null;if(d!==null)zt=d.getViewport(dt);else{const rt=u.getViewSubImage(f,dt);zt=rt.viewport,kt===0&&(t.setRenderTargetTextures(M,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(M))}let J=_[kt];J===void 0&&(J=new Ye,J.layers.enable(kt),J.viewport=new ie,_[kt]=J),J.matrix.fromArray(dt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(dt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(zt.x,zt.y,zt.width,zt.height),kt===0&&(y.matrix.copy(J.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(J)}const Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const kt=u.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,i.renderState)}}for(let wt=0;wt<b.length;wt++){const st=v[wt],Dt=b[wt];st!==null&&Dt!==void 0&&Dt.update(st,ot,c||o)}Mt&&Mt(Z,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}const Zt=new hd;Zt.setAnimationLoop(Ot),this.setAnimationLoop=function(Z){Mt=Z},this.dispose=function(){}}}const Ui=new rn,g_=new Tt;function x_(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ad(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),b=M.envMap,v=M.envMapRotation;b&&(g.envMap.value=b,Ui.copy(v),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),g.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(Ui)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function v_(r,t,e,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){const v=b.program;n.uniformBlockBinding(M,v)}function c(M,b){let v=i[M.id];v===void 0&&(m(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",g));const I=b.program;n.updateUBOMapping(M,I);const T=t.render.frame;s[M.id]!==T&&(f(M),s[M.id]=T)}function h(M){const b=u();M.__bindingPointIndex=b;const v=r.createBuffer(),I=M.__size,T=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,I,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const b=i[M.id],v=M.uniforms,I=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let T=0,S=v.length;T<S;T++){const E=Array.isArray(v[T])?v[T]:[v[T]];for(let _=0,y=E.length;_<y;_++){const R=E[_];if(d(R,T,_,I)===!0){const U=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let O=0;for(let V=0;V<N.length;V++){const H=N[V],$=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,U+O,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(M,b,v,I){const T=M.value,S=b+"_"+v;if(I[S]===void 0)return typeof T=="number"||typeof T=="boolean"?I[S]=T:I[S]=T.clone(),!0;{const E=I[S];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return I[S]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function m(M){const b=M.uniforms;let v=0;const I=16;for(let S=0,E=b.length;S<E;S++){const _=Array.isArray(b[S])?b[S]:[b[S]];for(let y=0,R=_.length;y<R;y++){const U=_[y],N=Array.isArray(U.value)?U.value:[U.value];for(let O=0,V=N.length;O<V;O++){const H=N[O],$=x(H),G=v%I,Q=G%$.boundary,ct=G+Q;v+=Q,ct!==0&&I-ct<$.storage&&(v+=I-ct),U.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=$.storage}}}const T=v%I;return T>0&&(v+=I-T),M.__size=v,M.__cache={},this}function x(M){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function g(M){const b=M.target;b.removeEventListener("dispose",g);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function p(){for(const M in i)r.deleteBuffer(i[M]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class __{constructor(t={}){const{canvas:e=lm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=Ai,this.toneMappingExposure=1;const v=this;let I=!1,T=0,S=0,E=null,_=-1,y=null;const R=new ie,U=new ie;let N=null;const O=new lt(0);let V=0,H=e.width,$=e.height,G=1,Q=null,ct=null;const Mt=new ie(0,0,H,$),Ot=new ie(0,0,H,$);let Zt=!1;const Z=new Nc;let ot=!1,wt=!1;const st=new Tt,Dt=new Tt,kt=new L,dt=new ie,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function rt(){return E===null?G:1}let D=n;function Rt(A,z){return e.getContext(A,z)}try{const A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",xt,!1),D===null){const z="webgl2";if(D=Rt(z,A),D===null)throw Rt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let nt,gt,ut,Ut,yt,C,w,W,j,tt,K,Ct,pt,bt,Qt,at,Et,Ft,Bt,At,ee,$t,ue,F;function mt(){nt=new wx(D),nt.init(),$t=new c_(D,nt),gt=new vx(D,nt,t,$t),ut=new o_(D,nt),gt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Ut=new Ax(D),yt=new qv,C=new l_(D,nt,ut,yt,gt,$t,Ut),w=new yx(v),W=new Sx(v),j=new Nm(D),ue=new gx(D,j),tt=new Tx(D,j,Ut,ue),K=new Cx(D,tt,j,Ut),Bt=new Rx(D,gt,C),at=new _x(yt),Ct=new Wv(v,w,W,nt,gt,ue,at),pt=new x_(v,yt),bt=new $v,Qt=new Qv(nt),Ft=new mx(v,w,W,ut,K,d,l),Et=new s_(v,K,gt),F=new v_(D,Ut,gt,ut),At=new xx(D,nt,Ut),ee=new Ex(D,nt,Ut),Ut.programs=Ct.programs,v.capabilities=gt,v.extensions=nt,v.properties=yt,v.renderLists=bt,v.shadowMap=Et,v.state=ut,v.info=Ut}mt();const Y=new m_(v,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(H,$,!1))},this.getSize=function(A){return A.set(H,$)},this.setSize=function(A,z,q=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,$=z,e.width=Math.floor(A*G),e.height=Math.floor(z*G),q===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(H*G,$*G).floor()},this.setDrawingBufferSize=function(A,z,q){H=A,$=z,G=q,e.width=Math.floor(A*q),e.height=Math.floor(z*q),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(Mt)},this.setViewport=function(A,z,q,X){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,z,q,X),ut.viewport(R.copy(Mt).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(Ot)},this.setScissor=function(A,z,q,X){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,z,q,X),ut.scissor(U.copy(Ot).multiplyScalar(G).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(A){ut.setScissorTest(Zt=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){ct=A},this.getClearColor=function(A){return A.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(A=!0,z=!0,q=!0){let X=0;if(A){let B=!1;if(E!==null){const ht=E.texture.format;B=ht===Lc||ht===Pc||ht===Cc}if(B){const ht=E.texture.type,vt=ht===ii||ht===Yi||ht===Or||ht===Fs||ht===Ec||ht===Ac,Pt=Ft.getClearColor(),Lt=Ft.getClearAlpha(),Ht=Pt.r,qt=Pt.g,It=Pt.b;vt?(m[0]=Ht,m[1]=qt,m[2]=It,m[3]=Lt,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Ht,x[1]=qt,x[2]=It,x[3]=Lt,D.clearBufferiv(D.COLOR,0,x))}else X|=D.COLOR_BUFFER_BIT}z&&(X|=D.DEPTH_BUFFER_BIT),q&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),bt.dispose(),Qt.dispose(),yt.dispose(),w.dispose(),W.dispose(),K.dispose(),ue.dispose(),F.dispose(),Ct.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",nh),Y.removeEventListener("sessionend",ih),Ci.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const A=Ut.autoReset,z=Et.enabled,q=Et.autoUpdate,X=Et.needsUpdate,B=Et.type;mt(),Ut.autoReset=A,Et.enabled=z,Et.autoUpdate=q,Et.needsUpdate=X,Et.type=B}function xt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Wt(A){const z=A.target;z.removeEventListener("dispose",Wt),be(z)}function be(A){He(A),yt.remove(A)}function He(A){const z=yt.get(A).programs;z!==void 0&&(z.forEach(function(q){Ct.releaseProgram(q)}),A.isShaderMaterial&&Ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,q,X,B,ht){z===null&&(z=zt);const vt=B.isMesh&&B.matrixWorld.determinant()<0,Pt=op(A,z,q,X,B);ut.setMaterial(X,vt);let Lt=q.index,Ht=1;if(X.wireframe===!0){if(Lt=tt.getWireframeAttribute(q),Lt===void 0)return;Ht=2}const qt=q.drawRange,It=q.attributes.position;let ne=qt.start*Ht,fe=(qt.start+qt.count)*Ht;ht!==null&&(ne=Math.max(ne,ht.start*Ht),fe=Math.min(fe,(ht.start+ht.count)*Ht)),Lt!==null?(ne=Math.max(ne,0),fe=Math.min(fe,Lt.count)):It!=null&&(ne=Math.max(ne,0),fe=Math.min(fe,It.count));const de=fe-ne;if(de<0||de===1/0)return;ue.setup(B,X,Pt,q,Lt);let Qe,se=At;if(Lt!==null&&(Qe=j.get(Lt),se=ee,se.setIndex(Qe)),B.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*rt()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(B.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),ut.setLineWidth(Nt*rt()),B.isLineSegments?se.setMode(D.LINES):B.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else B.isPoints?se.setMode(D.POINTS):B.isSprite&&se.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)se.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))se.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Nt=B._multiDrawStarts,Hn=B._multiDrawCounts,re=B._multiDrawCount,bn=Lt?j.get(Lt).bytesPerElement:1,ji=yt.get(X).currentProgram.getUniforms();for(let on=0;on<re;on++)ji.setValue(D,"_gl_DrawID",on),se.render(Nt[on]/bn,Hn[on])}else if(B.isInstancedMesh)se.renderInstances(ne,de,B.count);else if(q.isInstancedBufferGeometry){const Nt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Hn=Math.min(q.instanceCount,Nt);se.renderInstances(ne,de,Hn)}else se.render(ne,de)};function ae(A,z,q){A.transparent===!0&&A.side===We&&A.forceSinglePass===!1?(A.side=Ke,A.needsUpdate=!0,Jr(A,z,q),A.side=ni,A.needsUpdate=!0,Jr(A,z,q),A.side=We):Jr(A,z,q)}this.compile=function(A,z,q=null){q===null&&(q=A),p=Qt.get(q),p.init(z),b.push(p),q.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==q&&A.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const X=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ht=B.material;if(ht)if(Array.isArray(ht))for(let vt=0;vt<ht.length;vt++){const Pt=ht[vt];ae(Pt,q,B),X.add(Pt)}else ae(ht,q,B),X.add(ht)}),b.pop(),p=null,X},this.compileAsync=function(A,z,q=null){const X=this.compile(A,z,q);return new Promise(B=>{function ht(){if(X.forEach(function(vt){yt.get(vt).currentProgram.isReady()&&X.delete(vt)}),X.size===0){B(A);return}setTimeout(ht,10)}nt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Mn=null;function Bn(A){Mn&&Mn(A)}function nh(){Ci.stop()}function ih(){Ci.start()}const Ci=new hd;Ci.setAnimationLoop(Bn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(A){Mn=A,Y.setAnimationLoop(A),A===null?Ci.stop():Ci.start()},Y.addEventListener("sessionstart",nh),Y.addEventListener("sessionend",ih),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(z),z=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,z,E),p=Qt.get(A,b.length),p.init(z),b.push(p),Dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),wt=this.localClippingEnabled,ot=at.init(this.clippingPlanes,wt),g=bt.get(A,M.length),g.init(),M.push(g),Y.enabled===!0&&Y.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&xa(ht,z,-1/0,v.sortObjects)}xa(A,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Q,ct),J=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,J&&Ft.addToRenderList(g,A),this.info.render.frame++,ot===!0&&at.beginShadows();const q=p.state.shadowsArray;Et.render(q,A,z),ot===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,B=g.transmissive;if(p.setupLights(),z.isArrayCamera){const ht=z.cameras;if(B.length>0)for(let vt=0,Pt=ht.length;vt<Pt;vt++){const Lt=ht[vt];rh(X,B,A,Lt)}J&&Ft.render(A);for(let vt=0,Pt=ht.length;vt<Pt;vt++){const Lt=ht[vt];sh(g,A,Lt,Lt.viewport)}}else B.length>0&&rh(X,B,A,z),J&&Ft.render(A),sh(g,A,z);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(v,A,z),ue.resetDefaultState(),_=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],ot===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function xa(A,z,q,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){X&&dt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Dt);const vt=K.update(A),Pt=A.material;Pt.visible&&g.push(A,vt,Pt,q,dt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){const vt=K.update(A),Pt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),dt.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),dt.copy(vt.boundingSphere.center)),dt.applyMatrix4(A.matrixWorld).applyMatrix4(Dt)),Array.isArray(Pt)){const Lt=vt.groups;for(let Ht=0,qt=Lt.length;Ht<qt;Ht++){const It=Lt[Ht],ne=Pt[It.materialIndex];ne&&ne.visible&&g.push(A,vt,ne,q,dt.z,It)}}else Pt.visible&&g.push(A,vt,Pt,q,dt.z,null)}}const ht=A.children;for(let vt=0,Pt=ht.length;vt<Pt;vt++)xa(ht[vt],z,q,X)}function sh(A,z,q,X){const B=A.opaque,ht=A.transmissive,vt=A.transparent;p.setupLightsView(q),ot===!0&&at.setGlobalState(v.clippingPlanes,q),X&&ut.viewport(R.copy(X)),B.length>0&&Zr(B,z,q),ht.length>0&&Zr(ht,z,q),vt.length>0&&Zr(vt,z,q),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function rh(A,z,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new _n(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Un:ii,minFilter:Jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const ht=p.state.transmissionRenderTarget[X.id],vt=X.viewport||R;ht.setSize(vt.z,vt.w);const Pt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(O),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),J&&Ft.render(q);const Lt=v.toneMapping;v.toneMapping=Ai;const Ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ot===!0&&at.setGlobalState(v.clippingPlanes,X),Zr(A,q,X),C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht),nt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let It=0,ne=z.length;It<ne;It++){const fe=z[It],de=fe.object,Qe=fe.geometry,se=fe.material,Nt=fe.group;if(se.side===We&&de.layers.test(X.layers)){const Hn=se.side;se.side=Ke,se.needsUpdate=!0,oh(de,q,X,Qe,se,Nt),se.side=Hn,se.needsUpdate=!0,qt=!0}}qt===!0&&(C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht))}v.setRenderTarget(Pt),v.setClearColor(O,V),Ht!==void 0&&(X.viewport=Ht),v.toneMapping=Lt}function Zr(A,z,q){const X=z.isScene===!0?z.overrideMaterial:null;for(let B=0,ht=A.length;B<ht;B++){const vt=A[B],Pt=vt.object,Lt=vt.geometry,Ht=X===null?vt.material:X,qt=vt.group;Pt.layers.test(q.layers)&&oh(Pt,z,q,Lt,Ht,qt)}}function oh(A,z,q,X,B,ht){A.onBeforeRender(v,z,q,X,B,ht),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(v,z,q,X,A,ht),B.transparent===!0&&B.side===We&&B.forceSinglePass===!1?(B.side=Ke,B.needsUpdate=!0,v.renderBufferDirect(q,z,X,B,A,ht),B.side=ni,B.needsUpdate=!0,v.renderBufferDirect(q,z,X,B,A,ht),B.side=We):v.renderBufferDirect(q,z,X,B,A,ht),A.onAfterRender(v,z,q,X,B,ht)}function Jr(A,z,q){z.isScene!==!0&&(z=zt);const X=yt.get(A),B=p.state.lights,ht=p.state.shadowsArray,vt=B.state.version,Pt=Ct.getParameters(A,B.state,ht,z,q),Lt=Ct.getProgramCacheKey(Pt);let Ht=X.programs;X.environment=A.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(A.isMeshStandardMaterial?W:w).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",Wt),Ht=new Map,X.programs=Ht);let qt=Ht.get(Lt);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===vt)return lh(A,Pt),qt}else Pt.uniforms=Ct.getUniforms(A),A.onBeforeCompile(Pt,v),qt=Ct.acquireProgram(Pt,Lt),Ht.set(Lt,qt),X.uniforms=Pt.uniforms;const It=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(It.clippingPlanes=at.uniform),lh(A,Pt),X.needsLights=lp(A),X.lightsStateVersion=vt,X.needsLights&&(It.ambientLightColor.value=B.state.ambient,It.lightProbe.value=B.state.probe,It.directionalLights.value=B.state.directional,It.directionalLightShadows.value=B.state.directionalShadow,It.spotLights.value=B.state.spot,It.spotLightShadows.value=B.state.spotShadow,It.rectAreaLights.value=B.state.rectArea,It.ltc_1.value=B.state.rectAreaLTC1,It.ltc_2.value=B.state.rectAreaLTC2,It.pointLights.value=B.state.point,It.pointLightShadows.value=B.state.pointShadow,It.hemisphereLights.value=B.state.hemi,It.directionalShadowMap.value=B.state.directionalShadowMap,It.directionalShadowMatrix.value=B.state.directionalShadowMatrix,It.spotShadowMap.value=B.state.spotShadowMap,It.spotLightMatrix.value=B.state.spotLightMatrix,It.spotLightMap.value=B.state.spotLightMap,It.pointShadowMap.value=B.state.pointShadowMap,It.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function ah(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=jo.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function lh(A,z){const q=yt.get(A);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function op(A,z,q,X,B){z.isScene!==!0&&(z=zt),C.resetTextureUnits();const ht=z.fog,vt=X.isMeshStandardMaterial?z.environment:null,Pt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Je,Lt=(X.isMeshStandardMaterial?W:w).get(X.envMap||vt),Ht=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,fe=!!q.morphAttributes.color;let de=Ai;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(de=v.toneMapping);const Qe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,se=Qe!==void 0?Qe.length:0,Nt=yt.get(X),Hn=p.state.lights;if(ot===!0&&(wt===!0||A!==y)){const un=A===y&&X.id===_;at.setState(X,A,un)}let re=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Hn.state.version||Nt.outputColorSpace!==Pt||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==Lt||X.fog===!0&&Nt.fog!==ht||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==at.numPlanes||Nt.numIntersection!==at.numIntersection)||Nt.vertexAlphas!==Ht||Nt.vertexTangents!==qt||Nt.morphTargets!==It||Nt.morphNormals!==ne||Nt.morphColors!==fe||Nt.toneMapping!==de||Nt.morphTargetsCount!==se)&&(re=!0):(re=!0,Nt.__version=X.version);let bn=Nt.currentProgram;re===!0&&(bn=Jr(X,z,B));let ji=!1,on=!1,er=!1;const pe=bn.getUniforms(),In=Nt.uniforms;if(ut.useProgram(bn.program)&&(ji=!0,on=!0,er=!0),X.id!==_&&(_=X.id,on=!0),ji||y!==A){ut.buffers.depth.getReversed()?(st.copy(A.projectionMatrix),hm(st),um(st),pe.setValue(D,"projectionMatrix",st)):pe.setValue(D,"projectionMatrix",A.projectionMatrix),pe.setValue(D,"viewMatrix",A.matrixWorldInverse);const ri=pe.map.cameraPosition;ri!==void 0&&ri.setValue(D,kt.setFromMatrixPosition(A.matrixWorld)),gt.logarithmicDepthBuffer&&pe.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,on=!0,er=!0)}if(B.isSkinnedMesh){pe.setOptional(D,B,"bindMatrix"),pe.setOptional(D,B,"bindMatrixInverse");const un=B.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),pe.setValue(D,"boneTexture",un.boneTexture,C))}B.isBatchedMesh&&(pe.setOptional(D,B,"batchingTexture"),pe.setValue(D,"batchingTexture",B._matricesTexture,C),pe.setOptional(D,B,"batchingIdTexture"),pe.setValue(D,"batchingIdTexture",B._indirectTexture,C),pe.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&pe.setValue(D,"batchingColorTexture",B._colorsTexture,C));const nr=q.morphAttributes;if((nr.position!==void 0||nr.normal!==void 0||nr.color!==void 0)&&Bt.update(B,q,bn),(on||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,pe.setValue(D,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(In.envMap.value=Lt,In.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(In.envMapIntensity.value=z.environmentIntensity),on&&(pe.setValue(D,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&ap(In,er),ht&&X.fog===!0&&pt.refreshFogUniforms(In,ht),pt.refreshMaterialUniforms(In,X,G,$,p.state.transmissionRenderTarget[A.id]),jo.upload(D,ah(Nt),In,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(jo.upload(D,ah(Nt),In,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(D,"center",B.center),pe.setValue(D,"modelViewMatrix",B.modelViewMatrix),pe.setValue(D,"normalMatrix",B.normalMatrix),pe.setValue(D,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const un=X.uniformsGroups;for(let ri=0,oi=un.length;ri<oi;ri++){const ch=un[ri];F.update(ch,bn),F.bind(ch,bn)}}return bn}function ap(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function lp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,z,q){yt.get(A.texture).__webglTexture=z,yt.get(A.depthTexture).__webglTexture=q;const X=yt.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,z){const q=yt.get(A);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,q=0){E=A,T=z,S=q;let X=!0,B=null,ht=!1,vt=!1;if(A){const Lt=yt.get(A);if(Lt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Lt.__hasExternalTextures)C.rebindTextures(A,yt.get(A.texture).__webglTexture,yt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const It=A.depthTexture;if(Lt.__boundDepthTexture!==It){if(It!==null&&yt.has(It)&&(A.width!==It.image.width||A.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(vt=!0);const qt=yt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?B=qt[z][q]:B=qt[z],ht=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?B=yt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?B=qt[q]:B=qt,R.copy(A.viewport),U.copy(A.scissor),N=A.scissorTest}else R.copy(Mt).multiplyScalar(G).floor(),U.copy(Ot).multiplyScalar(G).floor(),N=Zt;if(ut.bindFramebuffer(D.FRAMEBUFFER,B)&&X&&ut.drawBuffers(A,B),ut.viewport(R),ut.scissor(U),ut.setScissorTest(N),ht){const Lt=yt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,q)}else if(vt){const Lt=yt.get(A.texture),Ht=z||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,q||0,Ht)}_=-1},this.readRenderTargetPixels=function(A,z,q,X,B,ht,vt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(Pt=Pt[vt]),Pt){ut.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const Lt=A.texture,Ht=Lt.format,qt=Lt.type;if(!gt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&q>=0&&q<=A.height-B&&D.readPixels(z,q,X,B,$t.convert(Ht),$t.convert(qt),ht)}finally{const Lt=E!==null?yt.get(E).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(A,z,q,X,B,ht,vt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&vt!==void 0&&(Pt=Pt[vt]),Pt){const Lt=A.texture,Ht=Lt.format,qt=Lt.type;if(!gt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=A.width-X&&q>=0&&q<=A.height-B){ut.bindFramebuffer(D.FRAMEBUFFER,Pt);const It=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,It),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),D.readPixels(z,q,X,B,$t.convert(Ht),$t.convert(qt),0);const ne=E!==null?yt.get(E).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,ne);const fe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await cm(D,fe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,It),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(It),D.deleteSync(fe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,z=null,q=0){A.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-q),B=Math.floor(A.image.width*X),ht=Math.floor(A.image.height*X),vt=z!==null?z.x:0,Pt=z!==null?z.y:0;C.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,vt,Pt,B,ht),ut.unbindTexture()},this.copyTextureToTexture=function(A,z,q=null,X=null,B=0){A.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],z=arguments[2],B=arguments[3]||0,q=null);let ht,vt,Pt,Lt,Ht,qt,It,ne,fe;const de=A.isCompressedTexture?A.mipmaps[B]:A.image;q!==null?(ht=q.max.x-q.min.x,vt=q.max.y-q.min.y,Pt=q.isBox3?q.max.z-q.min.z:1,Lt=q.min.x,Ht=q.min.y,qt=q.isBox3?q.min.z:0):(ht=de.width,vt=de.height,Pt=de.depth||1,Lt=0,Ht=0,qt=0),X!==null?(It=X.x,ne=X.y,fe=X.z):(It=0,ne=0,fe=0);const Qe=$t.convert(z.format),se=$t.convert(z.type);let Nt;z.isData3DTexture?(C.setTexture3D(z,0),Nt=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),Nt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),Nt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const Hn=D.getParameter(D.UNPACK_ROW_LENGTH),re=D.getParameter(D.UNPACK_IMAGE_HEIGHT),bn=D.getParameter(D.UNPACK_SKIP_PIXELS),ji=D.getParameter(D.UNPACK_SKIP_ROWS),on=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,de.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ht),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt);const er=A.isDataArrayTexture||A.isData3DTexture,pe=z.isDataArrayTexture||z.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const In=yt.get(A),nr=yt.get(z),un=yt.get(In.__renderTarget),ri=yt.get(nr.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,un.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let oi=0;oi<Pt;oi++)er&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(A).__webglTexture,B,qt+oi),A.isDepthTexture?(pe&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(z).__webglTexture,B,fe+oi),D.blitFramebuffer(Lt,Ht,ht,vt,It,ne,ht,vt,D.DEPTH_BUFFER_BIT,D.NEAREST)):pe?D.copyTexSubImage3D(Nt,B,It,ne,fe+oi,Lt,Ht,ht,vt):D.copyTexSubImage2D(Nt,B,It,ne,fe+oi,Lt,Ht,ht,vt);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pe?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Nt,B,It,ne,fe,ht,vt,Pt,Qe,se,de.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(Nt,B,It,ne,fe,ht,vt,Pt,Qe,de.data):D.texSubImage3D(Nt,B,It,ne,fe,ht,vt,Pt,Qe,se,de):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,B,It,ne,ht,vt,Qe,se,de.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,B,It,ne,de.width,de.height,Qe,de.data):D.texSubImage2D(D.TEXTURE_2D,B,It,ne,ht,vt,Qe,se,de);D.pixelStorei(D.UNPACK_ROW_LENGTH,Hn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,re),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ji),D.pixelStorei(D.UNPACK_SKIP_IMAGES,on),B===0&&z.generateMipmaps&&D.generateMipmap(Nt),ut.unbindTexture()},this.copyTextureToTexture3D=function(A,z,q=null,X=null,B=0){return A.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,A=arguments[2],z=arguments[3],B=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,z,q,X,B)},this.initRenderTarget=function(A){yt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,ut.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class Oc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(t),this.near=e,this.far=n}clone(){return new Oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class y_ extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class M_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new L;class kc{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new kc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const uu=new L,fu=new ie,du=new ie,b_=new L,pu=new Tt,yo=new L,Xa=new On,mu=new Tt,$a=new ha;class S_ extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new Tt,this.bindMatrixInverse=new Tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yo),this.boundingSphere.expandByPoint(yo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(i),t.ray.intersectsSphere(Xa)!==!1&&(mu.copy(i).invert(),$a.copy(t.ray).applyMatrix4(mu),!(this.boundingBox!==null&&$a.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,$a)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;fu.fromBufferAttribute(i.attributes.skinIndex,t),du.fromBufferAttribute(i.attributes.skinWeight,t),uu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=du.getComponent(s);if(o!==0){const a=fu.getComponent(s);pu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(b_.copy(uu).applyMatrix4(pu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class gd extends ye{constructor(){super(),this.isBone=!0,this.type="Bone"}}class xd extends Ce{constructor(t=null,e=1,n=1,i,s,o,a,l,c=je,h=je,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const gu=new Tt,w_=new Tt;class Fc{constructor(t=[],e=[]){this.uuid=vn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Tt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Tt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:w_;gu.multiplyMatrices(a,e[s]),gu.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Fc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new xd(e,t,t,gn,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new gd),this.bones.push(o),this.boneInverses.push(new Tt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class nn extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const us=new Tt,xu=new Tt,Mo=[],vu=new si,T_=new Tt,ar=new jt,lr=new On;class Be extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,T_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),vu.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(vu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),lr.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,us),xu.multiplyMatrices(n,us),ar.matrixWorld=xu,ar.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){const l=Mo[o];l.instanceId=s,l.object=this,e.push(l)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xd(new Float32Array(i*this.count),i,this.count,Rc,Cn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class vd extends Ln{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const na=new L,ia=new L,_u=new Tt,cr=new ha,bo=new On,Ya=new L,yu=new L;class zc extends ye{constructor(t=new we,e=new vd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)na.fromBufferAttribute(e,i-1),ia.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=na.distanceTo(ia);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(i),bo.radius+=s,t.ray.intersectsSphere(bo)===!1)return;_u.copy(i).invert(),cr.copy(t.ray).applyMatrix4(_u);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){const p=h.getX(x),M=h.getX(x+1),b=So(this,t,cr,l,p,M);b&&e.push(b)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(d),p=So(this,t,cr,l,x,g);p&&e.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){const p=So(this,t,cr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=So(this,t,cr,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function So(r,t,e,n,i,s){const o=r.geometry.attributes.position;if(na.fromBufferAttribute(o,i),ia.fromBufferAttribute(o,s),e.distanceSqToSegment(na,ia,Ya,yu)>n)return;Ya.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Ya);if(!(l<t.near||l>t.far))return{distance:l,point:yu.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Mu=new L,bu=new L;class E_ extends zc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Mu.fromBufferAttribute(e,i),bu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mu.distanceTo(bu);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class A_ extends zc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class _d extends Ln{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Su=new Tt,ac=new ha,wo=new On,To=new L;class R_ extends ye{constructor(t=new we,e=new _d){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=s,t.ray.intersectsSphere(wo)===!1)return;Su.copy(i).invert(),ac.copy(t.ray).applyMatrix4(Su);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){const g=c.getX(m);To.fromBufferAttribute(u,g),wu(To,g,l,i,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)To.fromBufferAttribute(u,m),wu(To,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wu(r,t,e,n,i,s,o){const a=ac.distanceSqToPoint(r);if(a<e){const l=new L;ac.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class js extends Ce{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new it:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],s=[],o=[],a=new L,l=new Tt;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ne(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(Ne(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bc extends kn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){const n=e,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class C_ extends Bc{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hc(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+n*a}}}const Eo=new L,Ka=new Hc,ja=new Hc,Za=new Hc;class P_ extends kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Eo.subVectors(i[0],i[1]).add(i[0]),c=Eo);const u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Eo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ka.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),ja.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Za.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ja.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Za.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ka.calc(l),ja.calc(l),Za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tu(r,t,e,n,i){const s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function L_(r,t){const e=1-r;return e*e*t}function I_(r,t){return 2*(1-r)*r*t}function D_(r,t){return r*r*t}function Rr(r,t,e,n){return L_(r,t)+I_(r,e)+D_(r,n)}function N_(r,t){const e=1-r;return e*e*e*t}function U_(r,t){const e=1-r;return 3*e*e*r*t}function O_(r,t){return 3*(1-r)*r*r*t}function k_(r,t){return r*r*r*t}function Cr(r,t,e,n,i){return N_(r,t)+U_(r,e)+O_(r,n)+k_(r,i)}class yd extends kn{constructor(t=new it,e=new it,n=new it,i=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,s.x,o.x,a.x),Cr(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class F_ extends kn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,s.x,o.x,a.x),Cr(t,i.y,s.y,o.y,a.y),Cr(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Md extends kn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class z_ extends kn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bd extends kn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Rr(t,i.x,s.x,o.x),Rr(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class B_ extends kn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Rr(t,i.x,s.x,o.x),Rr(t,i.y,s.y,o.y),Rr(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sd extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Tu(a,l.x,c.x,h.x,u.x),Tu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new it().fromArray(i))}return this}}var lc=Object.freeze({__proto__:null,ArcCurve:C_,CatmullRomCurve3:P_,CubicBezierCurve:yd,CubicBezierCurve3:F_,EllipseCurve:Bc,LineCurve:Md,LineCurve3:z_,QuadraticBezierCurve:bd,QuadraticBezierCurve3:B_,SplineCurve:Sd});class H_ extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new lc[i.type]().fromJSON(i))}return this}}class Eu extends H_{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Md(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const s=new bd(this.currentPoint.clone(),new it(t,e),new it(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){const a=new yd(this.currentPoint.clone(),new it(t,e),new it(n,i),new it(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Sd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){const c=new Bc(t,e,n,i,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Br extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],o=[],a=[],l=[],c=new L,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Br(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ri extends we{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function M(){const v=new L,I=new L;let T=0;const S=(e-t)/n;for(let E=0;E<=s;E++){const _=[],y=E/s,R=y*(e-t)+t;for(let U=0;U<=i;U++){const N=U/i,O=N*l+a,V=Math.sin(O),H=Math.cos(O);I.x=R*V,I.y=-y*n+g,I.z=R*H,u.push(I.x,I.y,I.z),v.set(V,S,H).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-y),_.push(m++)}x.push(_)}for(let E=0;E<i;E++)for(let _=0;_<s;_++){const y=x[_][E],R=x[_+1][E],U=x[_+1][E+1],N=x[_][E+1];(t>0||_!==0)&&(h.push(y,R,N),T+=3),(e>0||_!==s-1)&&(h.push(R,U,N),T+=3)}c.addGroup(p,T,0),p+=T}function b(v){const I=m,T=new it,S=new L;let E=0;const _=v===!0?t:e,y=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const R=m;for(let U=0;U<=i;U++){const O=U/i*l+a,V=Math.cos(O),H=Math.sin(O);S.x=_*H,S.y=g*y,S.z=_*V,u.push(S.x,S.y,S.z),f.push(0,y,0),T.x=V*.5+.5,T.y=H*.5*y+.5,d.push(T.x,T.y),m++}for(let U=0;U<i;U++){const N=I+U,O=R+U;v===!0?h.push(O,O+1,N):h.push(O+1,O,N),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xr extends Ri{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Xr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class da extends we{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const b=new L,v=new L,I=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],b),d(e[T+1],v),d(e[T+2],I),l(b,v,I,M)}function l(M,b,v,I){const T=I+1,S=[];for(let E=0;E<=T;E++){S[E]=[];const _=M.clone().lerp(v,E/T),y=b.clone().lerp(v,E/T),R=T-E;for(let U=0;U<=R;U++)U===0&&E===T?S[E][U]=_:S[E][U]=_.clone().lerp(y,U/R)}for(let E=0;E<T;E++)for(let _=0;_<2*(T-E)-1;_++){const y=Math.floor(_/2);_%2===0?(f(S[E][y+1]),f(S[E+1][y]),f(S[E][y])):(f(S[E][y+1]),f(S[E+1][y+1]),f(S[E+1][y]))}}function c(M){const b=new L;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(M),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function h(){const M=new L;for(let b=0;b<s.length;b+=3){M.x=s[b+0],M.y=s[b+1],M.z=s[b+2];const v=g(M)/2/Math.PI+.5,I=p(M)/Math.PI+.5;o.push(v,1-I)}m(),u()}function u(){for(let M=0;M<o.length;M+=6){const b=o[M+0],v=o[M+2],I=o[M+4],T=Math.max(b,v,I),S=Math.min(b,v,I);T>.9&&S<.1&&(b<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,b){const v=M*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function m(){const M=new L,b=new L,v=new L,I=new L,T=new it,S=new it,E=new it;for(let _=0,y=0;_<s.length;_+=9,y+=6){M.set(s[_+0],s[_+1],s[_+2]),b.set(s[_+3],s[_+4],s[_+5]),v.set(s[_+6],s[_+7],s[_+8]),T.set(o[y+0],o[y+1]),S.set(o[y+2],o[y+3]),E.set(o[y+4],o[y+5]),I.copy(M).add(b).add(v).divideScalar(3);const R=g(I);x(T,y+0,M,R),x(S,y+2,b,R),x(E,y+4,v,R)}}function x(M,b,v,I){I<0&&M.x===1&&(o[b]=M.x-1),v.x===0&&v.z===0&&(o[b]=I/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.vertices,t.indices,t.radius,t.details)}}class wd extends Eu{constructor(t){super(t),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Eu().fromJSON(i))}return this}}const G_={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let s=Td(r,0,i,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,f,d;if(n&&(s=$_(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let m=e;m<i;m+=e)u=r[m],f=r[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Hr(s,o,e,a,l,d,0),o}};function Td(r,t,e,n,i){let s,o;if(i===sy(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Au(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Au(s,r[s],r[s+1],o);return o&&pa(o,o.next)&&(Vr(o),o=o.next),o}function Ki(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(pa(e,e.next)||Me(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hr(r,t,e,n,i,s,o){if(!r)return;!o&&s&&J_(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?W_(r,n,i,s):V_(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Vr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=q_(Ki(r),t,e),Hr(r,t,e,n,i,s,2)):o===2&&X_(r,t,e,n,i,s):Hr(Ki(r),t,e,n,i,s,1);break}}}function V_(r){const t=r.prev,e=r,n=r.next;if(Me(t,e,n)>=0)return!1;const i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ws(i,a,s,l,o,c,m.x,m.y)&&Me(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function W_(r,t,e,n){const i=r.prev,s=r,o=r.next;if(Me(i,s,o)>=0)return!1;const a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=cc(d,m,t,e,n),M=cc(x,g,t,e,n);let b=r.prevZ,v=r.nextZ;for(;b&&b.z>=p&&v&&v.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ws(a,h,l,u,c,f,b.x,b.y)&&Me(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&ws(a,h,l,u,c,f,v.x,v.y)&&Me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ws(a,h,l,u,c,f,b.x,b.y)&&Me(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&ws(a,h,l,u,c,f,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function q_(r,t,e){let n=r;do{const i=n.prev,s=n.next.next;!pa(i,s)&&Ed(i,n,n.next,s)&&Gr(i,s)&&Gr(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Vr(n),Vr(n.next),n=r=s),n=n.next}while(n!==r);return Ki(n)}function X_(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ey(o,a)){let l=Ad(o,a);o=Ki(o,o.next),l=Ki(l,l.next),Hr(o,t,e,n,i,s,0),Hr(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function $_(r,t,e,n){const i=[];let s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Td(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(ty(c));for(i.sort(Y_),s=0;s<i.length;s++)e=K_(i[s],e);return e}function Y_(r,t){return r.x-t.x}function K_(r,t){const e=j_(r,t);if(!e)return t;const n=Ad(e,r);return Ki(n,n.next),Ki(e,e.next)}function j_(r,t){let e=t,n=-1/0,i;const s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&ws(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),Gr(e,r)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Z_(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Z_(r,t){return Me(r.prev,r,t.prev)<0&&Me(t.next,r,r.next)<0}function J_(r,t,e,n){let i=r;do i.z===0&&(i.z=cc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Q_(i)}function Q_(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function cc(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function ty(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function ws(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function ey(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!ny(r,t)&&(Gr(r,t)&&Gr(t,r)&&iy(r,t)&&(Me(r.prev,r,t.prev)||Me(r,t.prev,t))||pa(r,t)&&Me(r.prev,r,r.next)>0&&Me(t.prev,t,t.next)>0)}function Me(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function pa(r,t){return r.x===t.x&&r.y===t.y}function Ed(r,t,e,n){const i=Ro(Me(r,t,e)),s=Ro(Me(r,t,n)),o=Ro(Me(e,n,r)),a=Ro(Me(e,n,t));return!!(i!==s&&o!==a||i===0&&Ao(r,e,t)||s===0&&Ao(r,n,t)||o===0&&Ao(e,r,n)||a===0&&Ao(e,t,n))}function Ao(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ro(r){return r>0?1:r<0?-1:0}function ny(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Gr(r,t){return Me(r.prev,r,r.next)<0?Me(r,t,r.next)>=0&&Me(r,r.prev,t)>=0:Me(r,t,r.prev)<0||Me(r,r.next,t)<0}function iy(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Ad(r,t){const e=new hc(r.i,r.x,r.y),n=new hc(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Au(r,t,e,n){const i=new hc(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Vr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function hc(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sy(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class Pr{static area(t){const e=t.length;let n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Pr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],s=[];Ru(t),Cu(n,t);let o=t.length;e.forEach(Ru);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Cu(n,e[l]);const a=G_.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Ru(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Cu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class Gc extends we{constructor(t=new wd([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(s,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:ry;let b,v=!1,I,T,S,E;p&&(b=p.getSpacedPoints(h),v=!0,f=!1,I=p.computeFrenetFrames(h,!1),T=new L,S=new L,E=new L),f||(g=0,d=0,m=0,x=0);const _=a.extractPoints(c);let y=_.shape;const R=_.holes;if(!Pr.isClockWise(y)){y=y.reverse();for(let J=0,rt=R.length;J<rt;J++){const D=R[J];Pr.isClockWise(D)&&(R[J]=D.reverse())}}const N=Pr.triangulateShape(y,R),O=y;for(let J=0,rt=R.length;J<rt;J++){const D=R[J];y=y.concat(D)}function V(J,rt,D){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(rt,D)}const H=y.length,$=N.length;function G(J,rt,D){let Rt,nt,gt;const ut=J.x-rt.x,Ut=J.y-rt.y,yt=D.x-J.x,C=D.y-J.y,w=ut*ut+Ut*Ut,W=ut*C-Ut*yt;if(Math.abs(W)>Number.EPSILON){const j=Math.sqrt(w),tt=Math.sqrt(yt*yt+C*C),K=rt.x-Ut/j,Ct=rt.y+ut/j,pt=D.x-C/tt,bt=D.y+yt/tt,Qt=((pt-K)*C-(bt-Ct)*yt)/(ut*C-Ut*yt);Rt=K+ut*Qt-J.x,nt=Ct+Ut*Qt-J.y;const at=Rt*Rt+nt*nt;if(at<=2)return new it(Rt,nt);gt=Math.sqrt(at/2)}else{let j=!1;ut>Number.EPSILON?yt>Number.EPSILON&&(j=!0):ut<-Number.EPSILON?yt<-Number.EPSILON&&(j=!0):Math.sign(Ut)===Math.sign(C)&&(j=!0),j?(Rt=-Ut,nt=ut,gt=Math.sqrt(w)):(Rt=ut,nt=Ut,gt=Math.sqrt(w/2))}return new it(Rt/gt,nt/gt)}const Q=[];for(let J=0,rt=O.length,D=rt-1,Rt=J+1;J<rt;J++,D++,Rt++)D===rt&&(D=0),Rt===rt&&(Rt=0),Q[J]=G(O[J],O[D],O[Rt]);const ct=[];let Mt,Ot=Q.concat();for(let J=0,rt=R.length;J<rt;J++){const D=R[J];Mt=[];for(let Rt=0,nt=D.length,gt=nt-1,ut=Rt+1;Rt<nt;Rt++,gt++,ut++)gt===nt&&(gt=0),ut===nt&&(ut=0),Mt[Rt]=G(D[Rt],D[gt],D[ut]);ct.push(Mt),Ot=Ot.concat(Mt)}for(let J=0;J<g;J++){const rt=J/g,D=d*Math.cos(rt*Math.PI/2),Rt=m*Math.sin(rt*Math.PI/2)+x;for(let nt=0,gt=O.length;nt<gt;nt++){const ut=V(O[nt],Q[nt],Rt);st(ut.x,ut.y,-D)}for(let nt=0,gt=R.length;nt<gt;nt++){const ut=R[nt];Mt=ct[nt];for(let Ut=0,yt=ut.length;Ut<yt;Ut++){const C=V(ut[Ut],Mt[Ut],Rt);st(C.x,C.y,-D)}}}const Zt=m+x;for(let J=0;J<H;J++){const rt=f?V(y[J],Ot[J],Zt):y[J];v?(S.copy(I.normals[0]).multiplyScalar(rt.x),T.copy(I.binormals[0]).multiplyScalar(rt.y),E.copy(b[0]).add(S).add(T),st(E.x,E.y,E.z)):st(rt.x,rt.y,0)}for(let J=1;J<=h;J++)for(let rt=0;rt<H;rt++){const D=f?V(y[rt],Ot[rt],Zt):y[rt];v?(S.copy(I.normals[J]).multiplyScalar(D.x),T.copy(I.binormals[J]).multiplyScalar(D.y),E.copy(b[J]).add(S).add(T),st(E.x,E.y,E.z)):st(D.x,D.y,u/h*J)}for(let J=g-1;J>=0;J--){const rt=J/g,D=d*Math.cos(rt*Math.PI/2),Rt=m*Math.sin(rt*Math.PI/2)+x;for(let nt=0,gt=O.length;nt<gt;nt++){const ut=V(O[nt],Q[nt],Rt);st(ut.x,ut.y,u+D)}for(let nt=0,gt=R.length;nt<gt;nt++){const ut=R[nt];Mt=ct[nt];for(let Ut=0,yt=ut.length;Ut<yt;Ut++){const C=V(ut[Ut],Mt[Ut],Rt);v?st(C.x,C.y+b[h-1].y,b[h-1].x+D):st(C.x,C.y,u+D)}}}Z(),ot();function Z(){const J=i.length/3;if(f){let rt=0,D=H*rt;for(let Rt=0;Rt<$;Rt++){const nt=N[Rt];Dt(nt[2]+D,nt[1]+D,nt[0]+D)}rt=h+g*2,D=H*rt;for(let Rt=0;Rt<$;Rt++){const nt=N[Rt];Dt(nt[0]+D,nt[1]+D,nt[2]+D)}}else{for(let rt=0;rt<$;rt++){const D=N[rt];Dt(D[2],D[1],D[0])}for(let rt=0;rt<$;rt++){const D=N[rt];Dt(D[0]+H*h,D[1]+H*h,D[2]+H*h)}}n.addGroup(J,i.length/3-J,0)}function ot(){const J=i.length/3;let rt=0;wt(O,rt),rt+=O.length;for(let D=0,Rt=R.length;D<Rt;D++){const nt=R[D];wt(nt,rt),rt+=nt.length}n.addGroup(J,i.length/3-J,1)}function wt(J,rt){let D=J.length;for(;--D>=0;){const Rt=D;let nt=D-1;nt<0&&(nt=J.length-1);for(let gt=0,ut=h+g*2;gt<ut;gt++){const Ut=H*gt,yt=H*(gt+1),C=rt+Rt+Ut,w=rt+nt+Ut,W=rt+nt+yt,j=rt+Rt+yt;kt(C,w,W,j)}}}function st(J,rt,D){l.push(J),l.push(rt),l.push(D)}function Dt(J,rt,D){dt(J),dt(rt),dt(D);const Rt=i.length/3,nt=M.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);zt(nt[0]),zt(nt[1]),zt(nt[2])}function kt(J,rt,D,Rt){dt(J),dt(rt),dt(Rt),dt(rt),dt(D),dt(Rt);const nt=i.length/3,gt=M.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);zt(gt[0]),zt(gt[1]),zt(gt[3]),zt(gt[1]),zt(gt[2]),zt(gt[3])}function dt(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function zt(J){s.push(J.x),s.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return oy(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new lc[i.type]().fromJSON(i)),new Gc(n,t.options)}}const ry={generateTopUV:function(r,t,e,n,i){const s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new it(s,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],x=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(f,1-m),new it(x,1-p)]:[new it(a,1-l),new it(h,1-u),new it(d,1-m),new it(g,1-p)]}};function oy(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $r extends da{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $r(t.radius,t.detail)}}class Vc extends da{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vc(t.radius,t.detail)}}class Yr extends we{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new L,m=new it;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){const g=x*(n+1);for(let p=0;p<n;p++){const M=p+g,b=M,v=M+n+1,I=M+n+2,T=M+1;a.push(b,v,T),a.push(v,I,T)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ma extends we{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const M=[],b=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let I=0;I<=e;I++){const T=I/e;u.x=-t*Math.cos(i+T*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(i+T*s)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+v,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const b=h[p][M+1],v=h[p][M],I=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&d.push(b,v,T),(p!==n-1||l<Math.PI)&&d.push(v,I,T)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ay extends Re{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Wr extends Ln{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fn extends Wr{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ze extends Ln{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Co(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ly(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function cy(r){function t(i,s){return r[i]-r[s]}const e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Pu(r,t,e){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Rd(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push.apply(e,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}class Kr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class hy extends Kr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,n){const i=this.parameterPositions;let s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:s=t,a=2*e-n;break;case gh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:o=t,l=2*n-e;break;case gh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let I=0;I!==a;++I)s[I]=p*o[h+I]+M*o[c+I]+b*o[l+I]+v*o[u+I];return s}}class uy extends Kr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}}class fy extends Kr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class zn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Co(e,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Co(t.times,Array),values:Co(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fy(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uy(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hy(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Fr:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&ly(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===va,s=t.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{const u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Fr;class Zs extends zn{constructor(t,e,n){super(t,e,n)}}Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=kr;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Cd extends zn{}Cd.prototype.ValueTypeName="color";class Vs extends zn{}Vs.prototype.ValueTypeName="number";class dy extends Kr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Ie.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Ws extends zn{InterpolantFactoryMethodLinear(t){return new dy(this.times,this.values,this.getValueSize(),t)}}Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Js extends zn{constructor(t,e,n){super(t,e,n)}}Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=kr;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;class qs extends zn{}qs.prototype.ValueTypeName="vector";class py{constructor(t="",e=-1,n=[],i=Dp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=vn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(gy(n[o]).scale(i));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let s=0,o=n.length;s!==o;++s)e.push(zn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=cy(l);l=Pu(l,1,h),c=Pu(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Vs(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(s);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,x){if(d.length!==0){const g=[],p=[];Rd(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(const x in d){const g=[],p=[];for(let M=0;M!==f[m].morphTargets.length;++M){const b=f[m];g.push(b.time),p.push(b.morphTarget===x?1:0)}i.push(new Vs(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{const d=".bones["+e[u].name+"]";n(qs,d+".position",f,"pos",i),n(Ws,d+".quaternion",f,"rot",i),n(qs,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function my(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vs;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return Cd;case"quaternion":return Ws;case"bool":case"boolean":return Zs;case"string":return Js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function gy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=my(r.type);if(r.times===void 0){const e=[],n=[];Rd(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}const wi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class xy{constructor(t,e,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const vy=new xy;class Qs{constructor(t){this.manager=t!==void 0?t:vy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const $n={};class _y extends Error{constructor(t,e){super(t),this.response=e}}class Pd extends Qs{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=wi.get(t);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if($n[t]!==void 0){$n[t].push({onLoad:e,onProgress:n,onError:i});return}$n[t]=[],$n[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=$n[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let x=0;const g=new ReadableStream({start(p){M();function M(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{x+=v.byteLength;const I=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,S=h.length;T<S;T++){const E=h[T];E.onProgress&&E.onProgress(I)}p.enqueue(v),M()}},b=>{p.error(b)})}}});return new Response(g)}else throw new _y(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{wi.add(t,c);const h=$n[t];delete $n[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=$n[t];if(h===void 0)throw this.manager.itemError(t),c;delete $n[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class yy extends Qs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=wi.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=zr("img");function l(){h(),wi.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class My extends Qs{constructor(t){super(t)}load(t,e,n,i){const s=new Ce,o=new yy(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class ga extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class by extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ja=new Tt,Lu=new L,Iu=new L;class Wc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Sy extends Wc{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Bs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class wy extends ga{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Sy}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Du=new Tt,hr=new L,Qa=new L;class Ty extends Wc{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(hr),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),i.makeTranslation(-hr.x,-hr.y,-hr.z),Du.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du)}}class Ld extends ga{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ty}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ey extends Wc{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Id extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Ey}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Lr{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Ay extends Qs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=wi.get(t);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),s.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(t,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),wi.remove(t),s.manager.itemError(t),s.manager.itemEnd(t)});wi.add(t,l),s.manager.itemStart(t)}}class Ry{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Nu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Nu(){return performance.now()}const qc="\\[\\]\\.:\\/",Cy=new RegExp("["+qc+"]","g"),Xc="[^"+qc+"]",Py="[^"+qc.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",Xc),Iy=/(WCOD+)?/.source.replace("WCOD",Py),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),Ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),Uy=new RegExp("^"+Ly+Iy+Dy+Ny+"$"),Oy=["material","materials","bones","map"];class ky{constructor(t,e,n){const i=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class he{constructor(t,e,n){this.path=e,this.parsedPath=n||he.parseTrackName(e),this.node=he.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new he.Composite(t,e,n):new he(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(t){const e=Uy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Oy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let s=e.propertyIndex;if(t||(t=he.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[i];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}he.Composite=ky;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);const Uu={"LOADING...":"加载中…","TAP TO SMASH":"点击开砸","Stomp the city. Grow huge. Topple the tower.":"踩平城市，越长越大，推倒巨塔！","Drag to stomp · Tap to charge":"拖动走路 · 点一下冲刺","Drag to stomp · Tap DASH to ram":"拖动走路 · 点冲刺按钮撞楼","Hold mouse or WASD to stomp · Click / SPACE to dash":"按住鼠标或 WASD 走路 · 点击 / 空格冲刺","CLICK TO SMASH":"点击开砸","DRAG TO STOMP":"拖动屏幕走路","HOLD MOUSE OR WASD TO STOMP":"按住鼠标或 WASD 走路","TAP DASH TO RAM BIG BUILDINGS":"点冲刺按钮，撞倒大楼","CLICK OR SPACE TO DASH INTO BIG BUILDINGS":"点击或空格冲刺，撞倒大楼","Hold mouse or WASD to stomp · Click / SPACE to charge":"按住鼠标或 WASD 移动 · 点击 / 空格 冲刺","DAILY BONUS · DAY {0}":"每日奖励 · 第 {0} 天","CLAIM +${0}":"领取 +${0}","✓ +${0} IN BANK":"✓ +${0} 已存入","CITY {0}%":"拆除 {0}%",ARMOR:"护甲",RAMPAGE:"狂暴","RAMPAGE!":"狂暴！",TOWER:"巨塔",DASH:"冲刺","AUTO POWERS":"技能自动释放","COMBO · CASH x{0}":"连击 · 金钱 x{0}","+{0}s":"+{0}秒","DRAG TO STOMP  ·  TAP = CHARGE":"拖动走路 · 点一下冲刺","HOLD MOUSE OR WASD TO STOMP  ·  CLICK / SPACE = CHARGE":"按住鼠标或 WASD 移动 · 点击 / 空格 冲刺","LEVEL UP!":"升级！","LEVEL {0}!":"{0} 级！","CHOOSE A POWER":"选择一个技能","NEW POWER!":"新技能！","LEVEL {0}":"{0} 级",BONUS:"奖励","NEW!":"新！","AUTO POWER":"自动释放",PASSIVE:"被动",PAUSED:"已暂停",MUSIC:"音乐",SOUND:"音效",GRAPHICS:"画质",AUTO:"自动",HIGH:"高",LOW:"低","AUTO DASH":"自动冲刺","POWER CARDS":"技能卡",CHOOSE:"自己选",ON:"开",OFF:"关",LANGUAGE:"语言",RESUME:"继续","END ROUND":"结束本局","P to resume":"按 P 继续","TIME'S UP!":"时间到！","WRECKED!":"被打爆了！","CITY CRUSHED!":"城市被踏平！","ROUND OVER":"本局结束",Destroyed:"拆除","Best combo":"最高连击",Reached:"达到",Smashed:"砸毁","Cops & tanks":"警车和坦克",Missions:"任务","{0} UNLOCKED! Pick it below":"{0} 已解锁！在下面选择","Come back tomorrow for DAY {0} bonus: +${1}":"明天再来领第 {0} 天奖励：+${1}",BANK:"存款",UPGRADES:"升级",MONSTERS:"怪兽",CITY:"城市","SMASH AGAIN":"再砸一局",MAX:"满级","(MAX)":"(满级)",HERE:"在这里",GO:"出发","TOPPLE THE TOWER":"推倒巨塔解锁",PLAYING:"使用中",PLAY:"使用","UNLOCK {0}":"解锁 {0}","UNLOCK!":"解锁！","Copy playtest stats for the group chat":"复制试玩数据，发到群里","✓ Copied! Paste it in the group chat":"✓ 已复制，去群里粘贴吧","Copy failed: long-press or Ctrl+C the text below":"自动复制失败：请长按或用 Ctrl+C 复制下面的文字","QUICK FEEDBACK":"快速反馈","How fun is it?":"好玩吗？",Boring:"无聊",OK:"还行",Fun:"好玩","Awesome!":"超好玩！","Best part?":"最爽的是？","Smashing buildings":"拆楼","Fighting police & tanks":"打警察和坦克","Growing huge":"越长越大",Powers:"技能","Toppling the tower":"推倒巨塔","New monsters":"解锁新怪兽","Most annoying?":"最烦的是？",Controls:"操作","Rounds too short":"一局太短","Gets repetitive":"玩久了重复",Laggy:"卡顿","Too hard":"太难",Nothing:"没有","Thanks! Now copy it to the group chat 👇":"谢谢！点下面复制，发到群里 👇",Change:"改答案","Bigger Start":"更大开局",Speed:"速度","More Time":"更多时间","Cash Bonus":"金钱加成","Ram Power":"冲撞力",Armor:"护甲","Start LV {0}":"开局 LV {0}","+{0}% speed":"速度 +{0}%","{0}s rounds":"每局 {0} 秒","+{0}% cash":"金钱 +{0}%","x{0} dash dmg":"冲刺伤害 x{0}","{0} armor":"护甲 {0}","SUNNY CITY":"阳光城","NEON BAY":"霓虹港湾","Suburbs, parks and a downtown tower":"郊区、公园和市中心的巨塔","Neon skyline, harbor & fuel depot · attack choppers · 2x cash":"霓虹天际线、港口和油库 · 武装直升机 · 2 倍收入",REX:"暴龙",MAGMA:"熔岩巨兽",VOLT:"雷电蜥",TITAN:"石像泰坦","Balanced · grows 20% faster":"均衡 · 成长快 20%","Starts with FIRE BREATH · burning footprints · tough but slow":"开局自带火焰吐息 · 脚印会燃烧 · 皮厚但慢","Starts with THUNDER ROAR · dashes end in a lightning blast · fast but fragile":"开局自带雷霆咆哮 · 冲刺结束时放出闪电 · 快但脆","Starts with QUAKE STOMP · huge and hits 30% harder · slow":"开局自带震地重踏 · 体型巨大，伤害 +30% · 慢","FIRE BREATH":"火焰吐息","TAIL SPIN":"甩尾旋风","QUAKE STOMP":"震地重踏","SPINE MISSILES":"背刺导弹","THUNDER ROAR":"雷霆咆哮","THICK HIDE":"厚皮","BIG STRIDES":"大步流星","RAM HORNS":"冲撞犄角","MIGHTY CLAWS":"巨力爪",HUNGER:"饥饿","RAGE GLAND":"狂怒腺","GOLDEN CLAWS":"黄金爪","SNACK BREAK":"加餐时间","LOOT PILE":"战利品堆","Torch everything in front of you":"烧光面前的一切","Longer, hotter flames · every {0}s":"火焰更长更猛 · 每 {0} 秒","Whirl your tail, smash all around you":"甩尾转圈，砸烂身边一圈","Wider, harder spin · every {0}s":"范围更大、伤害更高 · 每 {0} 秒","Leap and slam: the shockwave flips cars":"跳起重踏：冲击波掀翻汽车","Bigger quake · every {0}s":"震波更大 · 每 {0} 秒","Your back spines fire homing missiles":"背刺发射追踪导弹","{0} missiles · bigger blasts":"{0} 枚导弹 · 爆炸更大","Roar blasts cops away and stuns tanks":"咆哮震飞警察、震晕坦克","Wider, deadlier roar · every {0}s":"咆哮范围更大、更致命 · 每 {0} 秒","+25% armor, armor regrows faster":"护甲 +25%，回复更快","+10% move speed":"移动速度 +10%","Dash recharges faster, +20% dash damage":"冲刺冷却更快，冲刺伤害 +20%","+18% smash damage (powers too)":"破坏伤害 +18%（技能也算）","Grow 20% faster":"成长快 20%","Rampage fills 35% faster, lasts +1.5s":"狂暴充能快 35%，持续 +1.5 秒","+15% cash":"金钱 +15%","+6 seconds on the clock":"时间 +6 秒","Instant cash bonus":"立即获得一笔钱","INFERNO BREATH":"地狱火吐息","CYCLONE TAIL":"旋风尾","TECTONIC SLAM":"地裂重踏","CLUSTER SPINES":"集束背刺","SONIC ROAR":"音爆咆哮","Blue-hot flames · longer reach · +50% damage":"蓝白色地狱火 · 喷得更远 · 伤害 +50%","Spins twice · the second whirl is wider":"连甩两圈 · 第二圈更大","Two aftershocks rip the ground apart":"再来两次余震，把地面撕开","Every missile bursts into 3 blasts":"每枚导弹落地再炸开 3 朵","Huge range · smashes buildings too":"范围超大 · 连楼一起震碎","{0} EVOLVED!":"{0} 进化了！","LAVA BREATH":"熔岩吐息","METEOR STOMP":"陨石重踏","TORNADO DASH":"龙卷冲刺","IRON ROAR":"钢铁咆哮","Fire breath leaves burning lava pools":"火焰在地上留下燃烧的岩浆池","Every stomp fires a missile volley":"每次重踏同时打出一轮导弹","Every dash ends in a free tail spin":"每次冲刺都附带一圈甩尾","Roars restore armor and shield you":"咆哮回复护甲，短时间无敌","COMBO!":"组合！","+ARMOR":"+护甲",Combos:"组合","SMASH!":"开砸！","FINAL RAMPAGE!":"终极暴走！","Last {0}s · cash x2 · powers 2x faster":"最后 {0} 秒 · 收入翻倍 · 技能冷却快一倍","Grow big · Topple the tower":"长大 · 推倒巨塔","DAILY BONUS +${0}":"每日奖励 +${0}","Added to your bank":"已存入","MISSION COMPLETE!":"任务完成！","TOPPLE IT!":"推倒它！","DASH IT!":"冲刺撞它！","TOO BIG! GROW FIRST":"太硬了！先长大","RAM THE TOWER!":"撞巨塔！","DASH into it again and again":"一次又一次冲刺撞它","Bigger monster · harder hits":"体型更大 · 伤害更高","+${0} TOWER BONUS":"巨塔奖励 +${0}","{0} UNLOCKED!":"{0} 已解锁！","REBUILT!":"重建了！","THE CITY REBUILDS!":"城市在重建！","Smash it again for more cash":"再砸一次，再赚一笔","POLICE ARE COMING":"警察来了","MORE COPS!":"更多警察！","SWAT INCOMING":"特警出动","TANKS DEPLOYED!":"坦克出动！","THE ARMY IS HERE!":"军队来了！","Unstoppable for 7 seconds":"7 秒内无人能挡","Buy ARMOR to survive longer":"买护甲能撑更久","MEGA CRUSH!":"超级压碎！","TIMBER!":"倒啦！","CHOPPER DOWN!":"直升机击落！","TANK DESTROYED!":"坦克摧毁！","COP DOWN!":"警车撞翻！","SWAT DOWN!":"特警车撞翻！","Topple {0} buildings":"推倒 {0} 栋楼","Topple {0} skyscrapers":"推倒 {0} 栋摩天楼","Smash {0} cars":"砸毁 {0} 辆车","Wreck {0} police":"撞翻 {0} 辆警车","Hit a x{0} combo":"打出 x{0} 连击","Destroy {0}% of the city":"拆除城市 {0}%","Blow up {0} explosives":"引爆 {0} 个爆炸物","Reach {0} wanted stars":"通缉达到 {0} 星","Reach LV {0}":"达到 LV {0}","Topple 3 skyscrapers in 20s":"20 秒内推倒 3 栋摩天楼",NUISANCE:"捣蛋鬼",TROUBLEMAKER:"惹祸精","STREET MENACE":"街头恶霸","WRECKING CREW":"拆迁狂魔","CITY NIGHTMARE":"城市噩梦",CALAMITY:"天灾",APOCALYPSE:"末日浩劫","GOD OF DESTRUCTION":"毁灭之神",WANTED:"通缉",BOUNTY:"悬赏","Districts {0}/{1}":"征服街区 {0}/{1}","MAX RANK":"已是最高头衔","Next: {0} at ${1}":"下一级：{0}（悬赏 ${1}）","NEW TITLE!":"新头衔！","PROMOTED!":"晋升！",CONQUEST:"征服地图",Yours:"你的","Hot today":"今日热点",Tower:"巨塔","City conquered! Your golden statue stands in the plaza.":"全城征服！你的金像立在广场上。","Flatten every building in a district at once (before it rebuilds) to plant your flag":"同时拆光一个街区（赶在重建前）→ 插上你的旗","TODAY'S HOT DISTRICT":"今日热点街区","Follow the orange light · flatten it for x3 cash":"跟着橙色光柱走 · 拆平它奖金 x3","HOT DISTRICT DESTROYED!":"热点街区被拆平！","DISTRICT CONQUERED!":"街区征服！","Flag planted":"插上你的旗","CITY CONQUERED!":"全城征服！","Your golden statue now stands in the plaza":"你的金像已经立在广场上","GOLDEN KAIJU UNLOCKED!":"解锁金身怪兽！","GOLDEN KAIJU: conquer every district of a city":"金身怪兽：征服一座城市的全部街区后解锁","GOLDEN KAIJU: ON":"金身：开","GOLDEN KAIJU: OFF":"金身：关","THE DAILY RUBBLE":"废墟日报","Come back tomorrow: DAY {0} bonus +${1} and a new hot district":"明天再来：第 {0} 天奖励 +${1} · 新的热点街区","{0} TOPPLES THE GREAT TOWER OF {1}!":"{0}推倒{1}巨塔！","{0} DISTRICTS WIPED OFF THE MAP IN ONE DAY":"一天之内 {0} 个街区从地图上消失","TODAY'S HOT DISTRICT FLATTENED — MAYOR IN HIDING":"今日热点街区被夷为平地，市长连夜出逃","ARMY STOPS {0}... FOR NOW":"军队暂时击退{0}……只是暂时","{0} POLICE CARS LOST — CHIEF RESIGNS":"{0} 辆警车报废，警察局长引咎辞职","{0}% OF {1} IN RUINS":"{1}已有 {0}% 沦为废墟","x{0} COMBO! WITNESSES SPEECHLESS":"{0} 连击！目击者全看呆了","GIANT {0} SPOTTED STOMPING THROUGH {1}":"巨型{0}现身{1}，所到之处一片狼藉","BOSS INCOMING!":"Boss 来袭！","SIZE UP!":"体型升级！",HATCHLING:"幼崽","CAR CRUSHER":"碾车怪","HOUSE STOMPER":"踩房巨兽","TOWER TOPPLER":"推塔巨兽","SKYLINE TITAN":"天际泰坦","CITY EATER":"吞城魔王","BOSS DOWN!":"Boss 被打爆！","ARMORED ICE CREAM TRUCK":"装甲冰淇淋车","HOT DOG BLIMP":"热狗飞艇","HONK HONK!":"嘀嘀——！","SPLAT!":"啪叽！","MUSTARD!":"芥末！","CRUSHED!":"砸中！","ENRAGED!":"暴怒了！","FREE {0}!":"免费送{0}！","CHROME SKIN":"限定镀铬皮肤","TOMORROW · DAY {0}":"明天 · 第 {0} 天","on day {0}":"第 {0} 天送","new hot district":"新的热点街区","Day {0}: {1}":"第 {0} 天：{1}","COME BACK TOMORROW · DAY {0}":"明天再来 · 第 {0} 天","Daily gift · pick it on the results screen":"每日礼物 · 在结算页选它","Daily gift · you are playing it now!":"每日礼物 · 已经换上，直接开砸！","Daily gift · equipped!":"每日礼物 · 已经换上！","Daily login gift":"登录礼物","DAILY GIFT":"每日礼物","pick it after this round":"这局结束后去选",NORMAL:"原色",GOLDEN:"金身",CHROME:"镀铬","Conquer a whole city":"征服整座城市","Day 7 login reward":"连续登录第 7 天","BRONZE STATUE":"铜像","SILVER STATUE":"银像","GOLDEN STATUE":"金像","LAST ONE!":"最后一栋！","{0} LEFT!":"还剩 {0} 栋！","NEW STATUE!":"新雕像！","tougher · bigger bounty":"更硬 · 奖金更多","Watch ad: x2 cash":"看广告：本局收入翻倍","Doubled!":"已翻倍！","No ad available right now":"现在没有广告可看","SHARE POSTER":"分享通缉令",SHARE:"分享","SAVE IMAGE":"保存图片",CLOSE:"关闭","Long-press or right-click the picture to save it":"长按或右键图片也能保存","Can you beat my bounty?":"你的悬赏能超过我吗？","DEAD OR ALIVE · FOR CRIMES AGAINST {0}":"死活不论 · 罪行：大闹{0}",CRIMES:"罪行","Towers toppled":"推倒巨塔次数","Districts conquered":"征服街区","Best rampage":"最佳一局",Rampages:"闹事次数","{0} in the plaza":"{0}立在广场上了","ARMY'S LAST STAND":"军队最后一搏","DASH into it to smash it · dodge the circles":"冲刺撞它就能打爆 · 躲开地上的圈","{0} WRECKS ARMORED ICE CREAM TRUCK — KIDS DEVASTATED":"{0}砸烂装甲冰淇淋车，全城小朋友哭了","HOT DOG BLIMP SHOT DOWN BY {0} — LUNCH CANCELLED":"热狗飞艇被{0}击落，全城午饭泡汤"};let Ts="en";function Fy(){const r=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""];return/^zh\b/i.test(r[0]||"")?"zh":"en"}function Dd(r){Ts=r==="zh"||r==="en"?r:Fy();const t=document.documentElement;return t.lang=Ts==="zh"?"zh-CN":"en",t.classList.toggle("zh",Ts==="zh"),zy(),Ts}function P(r,...t){let e=r;return Ts==="zh"&&Uu[r]!==void 0&&(e=Uu[r]),t.length&&(e=e.replace(/\{(\d)\}/g,(n,i)=>String(t[+i]))),e}function zy(r=document){for(const t of r.querySelectorAll("[data-i18n]"))t.textContent=P(t.dataset.i18n);for(const t of r.querySelectorAll("[data-i18n-label]"))t.dataset.label=P(t.dataset.i18nLabel);for(const t of r.querySelectorAll("[data-lang]"))t.classList.toggle("on",t.dataset.lang===Ts)}const Po=1/120,Vt={blocks:7,block:26,road:9,walk:1.6};Vt.cell=Vt.block+Vt.road;Vt.half=Vt.blocks*Vt.cell/2;Vt.bound=Vt.half+Vt.road*.5-1;const yn={baseRadius:.8,radiusGrowth:1.085,basePower:8,powerGrowth:1.22,xpBase:30,xpGrowth:1.45,baseSpeed:12,dashSpeed:34,dashTime:.35,dashCooldown:1.6,dashMult:2.5},By={turnStill:14,turnRun:6.5,turnEase:14,targetUp:12,targetDown:18,accel:6.5,decel:8,stop:14,carry:.9,overDecel:4,dashSteer:2.5},Ir={delay:24,jitter:8,rise:1.6,slow:12},Wi={baseTime:75,comboWindow:1.6,cashRate:.8,bossHp:6e3},Fe={stars:[35,200,700,1900,4800],cops:[0,2,3,5,6,8],vans:[0,0,1,1,2,3],tanks:[0,0,0,1,2,3],helis:[0,0,1,1,2,3],cop:{hp:14,dmg:8,speed:15.5,accel:30,r:1.05,value:25},van:{hp:45,dmg:14,speed:13,accel:22,r:1.25,value:60},tank:{hp:220,dmg:0,speed:5.5,accel:8,r:2.2,value:300,fireEvery:3.4,range:48},shell:{warn:1.15,radius:4.6,dmg:24},heli:{hp:70,dmg:10,speed:17,accel:16,r:1.9,value:150,fireEvery:3.2,range:44},icecream:{hp:260,dmg:24,speed:9,charge:24,accel:14,r:3.4,value:600,fireEvery:3.2},blimp:{hp:230,dmg:0,speed:7.5,accel:6,r:4.2,value:600,fireEvery:4.5}},fs={time:15,cash:2},Xi={base:100,perLevel:25,regen:2,regenDelay:4.5,iframes:.6},En={max:100,time:7,idleDecay:9,power:4,speed:1.35,size:1.3},Dr=[{lv:1,name:"HATCHLING"},{lv:5,name:"CAR CRUSHER"},{lv:9,name:"HOUSE STOMPER"},{lv:13,name:"TOWER TOPPLER"},{lv:17,name:"SKYLINE TITAN"},{lv:21,name:"CITY EATER"}];function Lo(r){let t=0;for(;t+1<Dr.length&&r>=Dr[t+1].lv;)t++;return t}const tl=r=>yn.baseRadius*Math.pow(yn.radiusGrowth,r-1),Ou=r=>yn.basePower*Math.pow(yn.powerGrowth,r-1),uc=r=>yn.xpBase*Math.pow(yn.xpGrowth,r-1),Hy=[{id:"start",icon:"start",name:"Bigger Start",base:320,growth:1.62,max:30,eff:r=>P("Start LV {0}",1+r)},{id:"speed",icon:"speed",name:"Speed",base:280,growth:1.7,max:20,eff:r=>P("+{0}% speed",r*7)},{id:"time",icon:"time",name:"More Time",base:400,growth:1.85,max:12,eff:r=>P("{0}s rounds",Wi.baseTime+r*5)},{id:"cash",icon:"cash",name:"Cash Bonus",base:560,growth:1.9,max:20,eff:r=>P("+{0}% cash",r*15)},{id:"dash",icon:"dash",name:"Ram Power",base:480,growth:1.8,max:20,eff:r=>P("x{0} dash dmg",(yn.dashMult*(1+.15*r)).toFixed(1))},{id:"armor",icon:"armor",name:"Armor",base:300,growth:1.7,max:20,eff:r=>P("{0} armor",Xi.base+Xi.perLevel*r)}],Nd=(r,t)=>Math.round(r.base*6*Math.pow(r.growth,t));function ku(r){return{startLevel:1+r.start,speedMult:1+.07*r.speed,roundTime:Wi.baseTime+5*r.time,cashMult:1+.15*r.cash,dashMult:yn.dashMult*(1+.15*r.dash),dashCooldown:yn.dashCooldown*Math.pow(.94,r.dash),maxHp:Xi.base+Xi.perLevel*(r.armor||0)}}function $c(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Gt=(r,t,e)=>r<t?t:r>e?e:r,Gy=(r,t,e)=>r+(t-r)*e,me=(r,t)=>1-Math.exp(-r*t),k=(r,t)=>r+Math.random()*(t-r),Yn=(r,t=Math.random)=>r[Math.floor(t()*r.length)];function Kt(r){return r=Math.floor(r),r<1e4?r.toLocaleString("en-US"):r<1e6?(r/1e3).toFixed(r<1e5?1:0)+"K":r<1e9?(r/1e6).toFixed(2)+"M":(r/1e9).toFixed(2)+"B"}const Ae={uTime:{value:0},uNight:{value:0},uLitFrac:{value:.12},uGlassDim:{value:1},uGlow:{value:1},uReflLow:{value:new lt(15004415)},uReflTop:{value:new lt(4034534)}},ve=r=>new lt(r),Fu={dusk:{top:ve(2043235),mid:ve(11756414),horizon:ve(16754268),sunGlow:ve(16761466),sun:{color:ve(16757611),intensity:2.7,dir:new L(.75,.3,.45)},hemi:{sky:ve(11780334),ground:ve(10123866),intensity:1.25},fog:{color:ve(14256746),near:130,far:420},lit:.4,night:.8,glassDim:.85,glow:1.6,bloom:{strength:.55,radius:.55,threshold:.86},grade:{sat:1.12,contrast:1.07,tint:[1.05,.98,.93],vignette:.38},smoke:[.86,.76,.72]},night:{top:ve(461599),mid:ve(1318986),horizon:ve(3424378),sunGlow:ve(10466559),sun:{color:ve(9348863),intensity:.9,dir:new L(-.5,.6,.35)},hemi:{sky:ve(5926064),ground:ve(3485266),intensity:1.15},fog:{color:ve(1844560),near:100,far:340},lit:.55,night:1,glassDim:.45,glow:2.2,bloom:{strength:.7,radius:.55,threshold:.7},grade:{sat:1.15,contrast:1.1,tint:[.96,.98,1.06],vignette:.45},smoke:[.55,.56,.66]},day:{top:ve(4034534),mid:ve(9357823),horizon:ve(15004415),sunGlow:ve(16774102),sun:{color:ve(16773334),intensity:2.5,dir:new L(.45,.82,.32)},hemi:{sky:ve(14873343),ground:ve(11904386),intensity:1.35},fog:{color:ve(13625855),near:170,far:430},lit:.12,night:0,glassDim:1,glow:1,bloom:{strength:.35,radius:.4,threshold:.95},grade:{sat:1.08,contrast:1.04,tint:[1,1,1],vignette:.25},smoke:[.92,.9,.88]}};function Vy(r){const t=new Re({side:Ke,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new lt},uMid:{value:new lt},uHorizon:{value:new lt},uSunGlow:{value:new lt},uSunDir:{value:new L(0,1,0)}},vertexShader:`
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
      }`}),e=new jt(new ma(1e3,32,16),t);return e.frustumCulled=!1,e.renderOrder=-10,r.add(e),e}function Wy(r,t){const e=Fu[t]||Fu.dusk;r.skyName=t,r.skyPreset=e;const n=r.sky.material.uniforms;return n.uTop.value.copy(e.top),n.uMid.value.copy(e.mid),n.uHorizon.value.copy(e.horizon),n.uSunGlow.value.copy(e.sunGlow),n.uSunDir.value.copy(e.sun.dir).normalize(),r.scene.background=e.horizon.clone(),r.scene.fog.color.copy(e.fog.color),r.scene.fog.near=e.fog.near,r.scene.fog.far=e.fog.far,r.sun.color.copy(e.sun.color),r.sun.intensity=e.sun.intensity,r.hemi.color.copy(e.hemi.sky),r.hemi.groundColor.copy(e.hemi.ground),r.hemi.intensity=e.hemi.intensity,Ae.uNight.value=e.night,Ae.uLitFrac.value=e.lit,Ae.uGlassDim.value=e.glassDim,Ae.uGlow.value=e.glow,Ae.uReflLow.value.copy(e.horizon),Ae.uReflTop.value.copy(e.mid).lerp(e.top,.5),e}const Es={gold:{name:"GOLDEN",color:15773744,rim:16765527,css:"#ffc23a",shine:.8},chrome:{name:"CHROME",color:8228258,rim:10479871,css:"#bfe3ff",shine:1},bronze:{name:"BRONZE",color:12088122,rim:16756848,css:"#c07a3e",shine:.7},silver:{name:"SILVER",color:11121343,rim:16777215,css:"#d0d5de",shine:.9}};function zu(r,t,e){return r==="gold"?!!e:(t.skins||[]).includes(r)}function qy(){const r=new Ze({vertexColors:!0,flatShading:!0}),t={uGlowM:{value:1},uFlash:{value:new lt(0,0,0)},uRim:{value:new lt(0,0,0)},uShine:{value:0}};return r.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow;
varying float vGlow;`).replace("#include <color_vertex>",`#include <color_vertex>
vGlow = aGlow;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;
uniform float uGlowM;
uniform vec3 uFlash;
uniform vec3 uRim;
uniform float uShine;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * min(vGlow, 1.0) * uGlowM + uFlash;
float rimK = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
totalEmissiveRadiance += uRim * pow(rimK, 2.2);
if (uShine > 0.0) { float spk = pow(max(dot(normalize(normal), normalize(vec3(-0.35, 0.8, 0.5))), 0.0), 16.0);
totalEmissiveRadiance += uShine * (vec3(1.0, 0.96, 0.88) * spk * 0.8 + diffuseColor.rgb * 0.25 * pow(rimK, 1.5)); }`)},r.userData.u=t,r}const Xy=new L;let ur=null;function $y(){if(ur)return ur;const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0.06)"),e.addColorStop(.62,"rgba(255,255,255,0.1)"),e.addColorStop(.8,"rgba(255,255,255,0.95)"),e.addColorStop(.9,"rgba(255,255,255,0.3)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),ur=new js(r),ur.colorSpace=Se,ur}const Pn=1.35,el=r=>r*r*(3-2*r);class Ud{constructor(t,e,n="mon_",i={}){const s={};for(const[u,f]of Object.entries(e.__pivots))u.startsWith(n)&&(s[u.slice(n.length)]=f);this.armK=i.armSwing??.35,this.color=new lt(i.color||"#ffffff"),this.rimColor=this.color.clone().lerp(new lt(1,1,1),.35),this.mat=qy(),this.u=this.mat.userData.u;const o=(u,f,d)=>{const m=new ze;s[u]&&(m.position.copy(s[u]),d&&s[d]&&m.position.sub(s[d]));const x=e[n+u];if(x){const g=new jt(x,this.mat);g.castShadow=!0,g.receiveShadow=!0,m.add(g)}return f.add(m),m};this.root=new ze,this.rig=new ze,this.root.add(this.rig),this.hips=o("body",this.rig,null),this.head=o("head",this.hips,"body"),this.jaw=o("jaw",this.head,"head"),this.armL=o("arm_l",this.hips,"body"),this.armR=o("arm_r",this.hips,"body"),this.tail1=o("tail1",this.hips,"body"),this.tail2=o("tail2",this.tail1,"tail1"),this.tail3=o("tail3",this.tail2,"tail2"),this.legL=o("leg_l",this.rig,null),this.legR=o("leg_r",this.rig,null),this.shinL=o("shin_l",this.legL,"leg_l"),this.shinR=o("shin_r",this.legR,"leg_r"),this.footL=o("foot_l",this.shinL,"shin_l"),this.footR=o("foot_r",this.shinR,"shin_r"),this.hipY=s.body.y,this.legY=this.legL.position.y,this.legLen=s.leg_l.y;const a=s.leg_l,l=s.shin_l,c=s.foot_l;this.ik=a&&l&&c?{L1:Math.hypot(l.x-a.x,l.y-a.y),L2:Math.hypot(c.x-l.x,c.y-l.y),a1:Math.atan2(l.y-a.y,l.x-a.x),a2:Math.atan2(c.y-l.y,c.x-l.x),hx:a.x,hy:a.y,fx:c.x,fy:c.y}:null,this.ik&&(this.ik.len=this.ik.L1+this.ik.L2),this.gait={x:0,y:0,p:0},this.ring=new jt(new hn(1,1).rotateX(-Math.PI/2),new ge({map:$y(),color:this.color,transparent:!0,depthWrite:!1,blending:sn}));const h=2*1.25*1.5/Pn;this.ring.scale.set(h,1,h),this.ring.position.y=.05,this.ring.renderOrder=2,this.root.add(this.ring),t.add(this.root),this.reset()}reset(){this.t=0,this.phase=0,this.lastHalf=0,this.yaw=Math.PI/2,this.runK=0,this.lean=0,this.roll=0,this.accS=0,this.prevSp=0,this.biteT=0,this.roarT=0,this.roarDur=1,this.flashT=0,this.flashDur=1,this.flashC=[1,.1,.05],this.dead=0,this.breathT=0,this.breathDur=1,this.spinT=0,this.spinDur=1,this.stompT=0,this.stompDur=1,this.pulseT=0,this.stride=0,this.freq=.9,this.prevYaw=this.yaw,this.tailTurn=[0,0,0],this.rig.rotation.set(0,0,0),this.rig.position.set(0,0,0)}setSkin(t){const e=t&&Es[t]||null;if((this.skin||null)===(e?t:null))return;this.skin=e?t:null,this.baseColor||(this.baseColor=this.color.clone()),this.mat.vertexColors=!e,this.mat.color.set(e?e.color:16777215),this.mat.needsUpdate=!0,this.mat.userData.u.uShine.value=e?e.shine:0;const n=e?new lt(e.rim):this.baseColor;this.rimColor=n.clone().lerp(new lt(1,1,1),e?.5:.35),this.ring.material.color.copy(n)}setGold(t){this.setSkin(t?"gold":null)}bite(){this.roarT<=0&&this.biteT<=.05&&(this.biteT=.24)}roar(t=1){this.roarT=this.roarDur=t}flash(t,e,n,i=.35){this.flashC=[t,e,n],this.flashT=this.flashDur=i}breath(t){this.breathT=this.breathDur=t}spin(t){this.spinT=this.spinDur=t}stomp(t){this.stompT=this.stompDur=t}pulse(t){this.pulseT=t}fall(){this.dead||(this.dead=.001)}foot(t,e=Xy){return this.root.updateMatrixWorld(!0),this.ik?(t==="l"?this.footL:this.footR).localToWorld(e.set(.18,-this.ik.fy+.05,0)):(t==="l"?this.legL:this.legR).localToWorld(e.set(.25,-this.legLen+.05,0))}gaitAt(t,e,n,i,s){const o=this.gait,a=Math.min(1,e/.35);if(t<i){const l=t/i;o.x=e*(.5-l),o.p=l>.7?-((l-.7)/.3)*.5*a:0,o.y=s*Math.sin(-o.p)}else{const l=(t-i)/(1-i);o.x=e*(el(l)-.5),o.y=n*Math.sin(Math.PI*Math.min(1,l*1.12))+s*Math.sin(.5*a)*Math.max(0,1-l*3),o.p=(l<.75?-.5+l/.75*.75:.25*(1-(l-.75)/.25))*a}return o}solveLeg(t,e,n,i,s,o){const a=this.ik,l=i-a.hx,c=s-a.hy,h=Gt(Math.hypot(l,c),Math.abs(a.L1-a.L2)+.01,a.len*.999),u=Math.atan2(c,l),f=u+Math.acos(Gt((a.L1*a.L1+h*h-a.L2*a.L2)/(2*a.L1*h),-1,1)),d=a.hx+Math.cos(f)*a.L1,m=a.hy+Math.sin(f)*a.L1,x=Math.atan2(a.hy+Math.sin(u)*h-m,a.hx+Math.cos(u)*h-d);t.rotation.z=f-a.a1,e.rotation.z=x-a.a2-(f-a.a1),n.rotation.z=o-(x-a.a2)}update(t,e,n,i,s,o,a,l,c,h=null,u=0){this.t+=t;const f=this.root;f.position.set(e,0,n),o*=Pn,f.scale.setScalar(o);const d=this.u;this.flashT>0&&(this.flashT=Math.max(0,this.flashT-t));const m=this.flashT/this.flashDur;d.uFlash.value.setRGB(this.flashC[0]*m,this.flashC[1]*m,this.flashC[2]*m),this.pulseT>0&&(this.pulseT=Math.max(0,this.pulseT-t));const x=(l?2.4+Math.sin(this.t*14)*.7:a?1.9:1)+this.pulseT*4;d.uGlowM.value=Ae.uGlow.value*.9*x;const g=Ae.uNight.value;if(d.uRim.value.copy(this.rimColor).multiplyScalar((.24+g*.5)*(a?1.5:1)),this.ring.material.opacity=(.55+g*.45)*(a?1.4:1)*(.9+Math.sin(this.t*4)*.1),this.ring.visible=!this.dead,this.dead){this.dead=Math.min(1,this.dead+t/.7);const dt=this.dead*this.dead;this.rig.rotation.x=dt*1.45,this.rig.position.y=-dt*.15,this.jaw.rotation.z=-.6*el(this.dead);return}const p=Math.hypot(i,s);if(h!==null){const dt=Math.atan2(Math.sin(h-this.yaw),Math.cos(h-this.yaw));this.yaw+=dt*me(a?24:16,t)}else if(p>.6){const dt=Math.atan2(-s,i),zt=Math.atan2(Math.sin(dt-this.yaw),Math.cos(dt-this.yaw));this.yaw+=zt*me(a?18:9,t)}const M=Math.min(1,p/Math.max(o*5,.01)),b=Gt(u*M*.035,-.24,.24);this.roll+=(b-this.roll)*me(7,t),t>0&&(this.accS+=((p-this.prevSp)/t-this.accS)*me(10,t)),this.prevSp=p;let v=0,I=0;if(this.spinT>0){this.spinT=Math.max(0,this.spinT-t);const dt=1-this.spinT/this.spinDur;I=el(dt)*Math.PI*2,v=Math.sin(Math.PI*dt)}f.rotation.y=this.yaw+I,this.rig.rotation.x=this.roll;let T=0,S=0;if(this.stompT>0){this.stompT=Math.max(0,this.stompT-t);const dt=1-this.stompT/this.stompDur;dt<.68?T=Math.sin(dt/.68*Math.PI):S=Math.sin((dt-.68)/.32*Math.PI)}let E=0;if(this.breathT>0){this.breathT=Math.max(0,this.breathT-t);const dt=1-this.breathT/this.breathDur;E=Math.min(1,dt/.12,this.breathT/.12)}const _=p/Math.max(o,.01);this.runK+=(Math.min(1,_/4)-this.runK)*me(8,t);const y=this.runK;let R,U;if(this.ik){const dt=this.ik,zt=dt.len,J=Math.min(1,_/12),rt=.62-.27*J-(a?.05:0),D=(.9+.4*J)*zt,Rt=Gt(_*rt/D,.9,a?3.2:2.5);this.freq+=(Rt-this.freq)*me(6,t),this.stride+=(Math.min(_*rt/this.freq,1.45*zt)-this.stride)*me(10,t);const nt=this.stride;this.phase+=this.freq*Math.PI*2*t,this.phase>Math.PI*128&&(this.phase-=Math.PI*128,this.lastHalf-=128);const gt=Math.floor(this.phase/Math.PI);gt!==this.lastHalf&&(this.lastHalf=gt,y>.25&&c&&T<.3&&c(gt%2===0?"l":"r",y)),R=Math.min(1,nt/(.6*zt));const ut=this.phase/Math.PI-gt,Ut=.1+(rt-.1)*J;U=.5+.5*Math.cos(Math.PI*2*(ut-Ut));const yt=(.04+.1*y+(a?.08:0))*zt;this.rig.position.y=-yt-(.045+.04*J)*zt*R*U+T*.55-S*.14;const C=(.1+.16*y)*zt*Math.min(1,nt/(.3*zt)),w=1-Math.min(1,T*1.5),W=(.02+.08*J)*nt,j=dt.fy-this.rig.position.y,tt=this.phase/(Math.PI*2);let K=this.gaitAt(tt-Math.floor(tt),nt,C,rt,.4);this.solveLeg(this.legL,this.shinL,this.footL,dt.fx+(K.x-W)*w+T*.3,j+K.y*w+T*.8,K.p*w-T*.3),K=this.gaitAt(tt+.5-Math.floor(tt+.5),nt,C,rt,.4),this.solveLeg(this.legR,this.shinR,this.footR,dt.fx+(K.x-W)*w+T*.15,j+K.y*w+T*.75,K.p*w-T*.2)}else{this.phase+=_/(2.6+_*.25)*Math.PI*2*t;const dt=Math.floor(this.phase/Math.PI);dt!==this.lastHalf&&(this.lastHalf=dt,y>.25&&c&&c(dt%2===0?"r":"l",y));const zt=Math.sin(this.phase)*(.5*y+(a?.18:0)),J=Math.cos(this.phase);this.legL.rotation.z=zt+T*.45,this.legR.rotation.z=-zt+T*.3,this.rig.position.y=-this.legLen*(1-Math.cos(zt))+T*.55-S*.06,this.legL.position.y=this.legY+Math.max(0,J)*.16*y,this.legR.position.y=this.legY+Math.max(0,-J)*.16*y,R=y,U=Math.abs(J)}const N=Math.sin(this.phase),O=Math.cos(this.phase);let V=0,H=0;if(this.biteT>0&&(this.biteT=Math.max(0,this.biteT-t),V=Math.sin(Math.PI*(1-this.biteT/.24))*.5),this.roarT>0){this.roarT=Math.max(0,this.roarT-t);const dt=1-this.roarT/this.roarDur;H=Math.min(1,dt/.15,this.roarT/.25),V=Math.max(V,H*(.8+Math.sin(this.t*40)*.05))}V=Math.max(V,E*(.72+Math.sin(this.t*50)*.04)),this.jaw.rotation.z=-V;const $=a?0:Gt(this.accS*.006,-.14,.1),G=.14*y+(a?.42:0)-H*.22+E*.14+S*.2+$;this.lean+=(G-this.lean)*me(a?14:7,t);const Q=1-y,ct=R*(1-.5*y),Mt=-N*.07*ct,Ot=O*.08*R,Zt=U*.035*R;this.hips.rotation.z=-this.lean-Zt,this.hips.rotation.x=Mt,this.hips.rotation.y=Ot,this.hips.position.z=-N*.05*ct,this.hips.position.y=this.hipY+Math.sin(this.t*2.2)*.012*Q,this.head.rotation.z=this.lean*.45+Zt*.8+H*.38-E*.3,this.head.rotation.y=-Ot*.7+Math.sin(this.t*.7)*.18*Q*(1-E)+Math.sin(this.t*18)*.05*E,this.head.rotation.x=-Mt*.7+Math.sin(this.t*31)*.04*H;const Z=O*this.armK*(.35+.65*y)*R,ot=H*.9-(a?.5:0)+T*.7-S*.4+v*.5-U*.05*R;this.armL.rotation.z=-Z+ot,this.armR.rotation.z=Z+ot;const wt=Math.atan2(Math.sin(this.yaw-this.prevYaw),Math.cos(this.yaw-this.prevYaw));this.prevYaw=this.yaw;const st=this.tailTurn;st[0]+=(Gt(t>0?-wt/t*.06:0,-.35,.35)-st[0])*me(5,t),st[1]+=(st[0]-st[1])*me(3.5,t),st[2]+=(st[1]-st[2])*me(2.5,t);const Dt=this.t,kt=R*(.5+.5*y);this.tail1.rotation.y=st[0]+Math.sin(this.phase)*.14*kt+Math.sin(Dt*1.4)*.08*Q,this.tail2.rotation.y=st[1]*.9+Math.sin(this.phase-.7)*.2*kt+Math.sin(Dt*1.4-.6)*.12*Q,this.tail3.rotation.y=st[2]*.8+Math.sin(this.phase-1.4)*.26*kt+Math.sin(Dt*1.4-1.2)*.16*Q,this.tail1.rotation.z=-(.1*y+(a?.12:0))+this.lean*.35+Zt*.6,this.tail2.rotation.z=-.05*y,this.tail1.rotation.y+=v*.5,this.tail2.rotation.y+=v*.45,this.tail3.rotation.y+=v*.4,this.tail1.rotation.z-=v*.25}}const ds=new Tt,ps=new Ie,Io=new L,Do=new L,Yy=new L(0,1,0),Bu=new Tt().makeScale(0,0,0),Hu=["cop","van","tank","heli"],Gu=new rn;class fr{constructor(t,e,n,i,s){if(this.mesh=new Be(e,n,i),this.mesh.instanceMatrix.setUsage(xn),this.mesh.instanceColor=new nn(new Float32Array(i*3).fill(1),3),s){const o=new lt(s);for(let a=0;a<i;a++)this.mesh.instanceColor.setXYZ(a,o.r,o.g,o.b)}this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=i;for(let o=0;o<i;o++)this.mesh.setMatrixAt(o,Bu);t.add(this.mesh),this.free=Array.from({length:i},(o,a)=>i-1-a)}take(){return this.free.length?this.free.pop():-1}give(t){this.mesh.setMatrixAt(t,Bu),this.free.push(t),this.mesh.instanceMatrix.needsUpdate=!0}}class Ky{constructor(t,e,n){this.pools={cop:new fr(t,e.car_police,n,10),van:new fr(t,e.car_van,n,4,2372715),tank:new fr(t,e.enemy_tank,n,4),heli:new fr(t,e.enemy_heli,n,4)},this.rotors=new fr(t,e.enemy_heli_rotor,n,4),this.shots=[];const i=new Xr(1,1,18,1,!0).translate(0,-.5,0).rotateX(-Math.PI/2),s=new ge({color:16774095,transparent:!0,opacity:.13,blending:sn,depthWrite:!1,side:We}),o=new ge({color:16774095,transparent:!0,opacity:.3,blending:sn,depthWrite:!1}),a=new Br(1,24).rotateX(-Math.PI/2);this.beams=[];for(let h=0;h<4;h++){const u=new jt(i,s),f=new jt(a,o);u.visible=f.visible=!1,u.renderOrder=f.renderOrder=4,u.frustumCulled=f.frustumCulled=!1,t.add(u,f),this.beams.push({beam:u,spot:f})}this.list=[],this.warns=[];const l=new Yr(.86,1,40).rotateX(-Math.PI/2),c=new Br(1,40).rotateX(-Math.PI/2);for(let h=0;h<10;h++){const u=new jt(l,new ge({color:16722458,transparent:!0,opacity:.9,depthWrite:!1})),f=new jt(c,new ge({color:16722458,transparent:!0,opacity:.32,depthWrite:!1}));u.visible=f.visible=!1,u.renderOrder=f.renderOrder=3,t.add(u,f),this.warns.push({ring:u,disc:f,on:!1,t:0,T:1,x:0,z:0,r:1})}this.spawnT=0}reset(){for(const t of this.list)t.boss||(this.pools[t.type].give(t.i),t.type==="heli"&&this.rotors.give(t.i));this.shots.length=0,this.list=[];for(const t of this.warns)t.on=!1,t.ring.visible=t.disc.visible=!1;this.spawnT=2}count(t){let e=0;for(const n of this.list)n.type===t&&!n.dead&&e++;return e}spawn(t,e,n=1){const i=this.pools[t].take();if(i<0)return;const{cell:s,half:o,bound:a}=Vt;let l=0,c=0;for(let f=0;f<16;f++){const d=Math.random()*Math.PI*2,m=k(45,65);if(l=e.x+Math.cos(d)*m,c=e.z+Math.sin(d)*m,Math.random()<.5?l=Math.round((l+o)/s)*s-o:c=Math.round((c+o)/s)*s-o,Math.abs(l)<a-2&&Math.abs(c)<a-2)break}l=Gt(l,-a+2,a-2),c=Gt(c,-a+2,a-2);const h=Fe[t],u=h.hp*n;this.list.push({type:t,i,x:l,z:c,vx:0,vz:0,yaw:0,hp:u,max:u,r:h.r,cool:.5,fireT:k(1.5,3),stuck:0,dead:!1,alt:14,orb:Math.random()*Math.PI*2,odir:Math.random()<.5?-1:1,rot:0,tilt:0})}kill(t){t.dead||(t.dead=!0,!t.boss&&(this.pools[t.type].give(t.i),t.type==="heli"&&this.rotors.give(t.i)))}update(t,e){const n=e.ball;if(e.state==="play"&&(this.spawnT-=t,this.spawnT<=0)){this.spawnT=e.finale?.6:1.1;const i=Math.min(5,e.stars+(e.finale?1:0));for(const s of Hu)if(!(s==="heli"&&!e.world.cityDef.heli)&&this.count(s)<Fe[s+"s"][i]){this.spawn(s,n,e.chaos.threatHp());break}}for(const i of this.list){if(i.dead||i.boss)continue;if(i.type==="heli"){this.updateHeli(i,t,e);continue}const s=Fe[i.type],o=n.x+n.vx*.45,a=n.z+n.vz*.45,l=o-i.x,c=a-i.z,h=Math.hypot(l,c)||1,u=l/h,f=c/h;let d=e.state==="play"?s.speed:0;i.stun>0&&(i.stun-=t,d=0),i.type==="tank"&&h<20&&(d=0);const m=u*d-i.vx,x=f*d-i.vz,g=Math.hypot(m,x),p=s.accel*t;g>p?(i.vx+=m/g*p,i.vz+=x/g*p):(i.vx+=m,i.vz+=x),i.x+=i.vx*t,i.z+=i.vz*t,this.collideBuildings(i,e.world),i.x=Gt(i.x,-Vt.bound,Vt.bound),i.z=Gt(i.z,-Vt.bound,Vt.bound);const M=Math.hypot(i.vx,i.vz);if(i.stun>0?i.yaw+=t*9:i.type==="tank"&&M<1?i.yaw=Math.atan2(-f,u):M>.5&&(i.yaw=Math.atan2(-i.vz,i.vx)),i.cool-=t,i.type!=="tank"&&!(i.stun>0)&&M<2.5&&h>14&&e.state==="play"){if(i.stuck+=t,i.stuck>2.5){this.kill(i);continue}}else i.stuck=0;i.type==="tank"&&e.state==="play"&&!(i.stun>0)&&(i.fireT-=t,i.fireT<=0&&h<s.range&&(i.fireT=s.fireEvery,this.fire(n,e)))}for(let i=0;i<this.list.length;i++){const s=this.list[i];if(!s.dead)for(let o=i+1;o<this.list.length;o++){const a=this.list[o];if(a.dead)continue;const l=a.x-s.x,c=a.z-s.z,h=s.r+a.r,u=l*l+c*c;if(u<h*h&&u>1e-6){const f=Math.sqrt(u),d=s.boss?0:a.boss?h-f:(h-f)/2,m=a.boss?0:s.boss?h-f:(h-f)/2;s.x-=l/f*d,s.z-=c/f*d,a.x+=l/f*m,a.z+=c/f*m}}}for(const i of this.list)!i.dead&&!i.boss&&this.write(i);this.updateBeams(t,e),this.list=this.list.filter(i=>!i.dead);for(const i of Hu)this.pools[i].mesh.instanceMatrix.needsUpdate=!0;this.rotors.mesh.instanceMatrix.needsUpdate=!0;for(let i=this.shots.length-1;i>=0;i--){const s=this.shots[i];s.t+=t;const o=Math.min(1,s.t/s.T),a=s.x0+(s.x1-s.x0)*o,l=s.z0+(s.z1-s.z0)*o,c=s.y0*(1-o)+.5*o+Math.sin(Math.PI*o)*(s.arc??3);s.col?e.world.puffs.spawn(a,c,l,.55,k(-.3,.3),k(-.5,.5),k(-.3,.3),1,.35,s.col):e.world.fire.spawn(a,c,l,.45,k(-.5,.5),k(0,1),k(-.5,.5),1,.3,[1.6,.7,.2]),o>=1&&this.shots.splice(i,1)}for(const i of this.warns){if(!i.on)continue;i.t+=t;const s=Math.min(1,i.t/i.T);i.disc.scale.setScalar(Math.max(.01,i.r*s)),i.ring.material.opacity=.55+.45*Math.abs(Math.sin(i.t*14)),s>=1&&(i.on=!1,i.ring.visible=i.disc.visible=!1,e.chaos.shellHit(i.x,i.z,i.r,i.splat))}}fire(t,e,n=!1,i=null){const s=this.warns.find(a=>!a.on);if(!s)return null;const o=i?.T??Fe.shell.warn;return s.on=!0,s.t=0,s.T=o,s.r=i?.r??Fe.shell.radius,s.x=i?.x??t.x+t.vx*o*.7,s.z=i?.z??t.z+t.vz*o*.7,s.splat=i?.splat||null,s.ring.material.color.setHex(i?.color??16722458),s.disc.material.color.setHex(i?.color??16722458),s.ring.position.set(s.x,.14,s.z),s.disc.position.set(s.x,.12,s.z),s.ring.scale.setScalar(s.r),s.disc.scale.setScalar(.01),s.ring.visible=s.disc.visible=!0,n||e.sound.cannon(),s}updateHeli(t,e,n){const i=n.ball,s=Fe.heli,o=n.state==="play";let a=o?s.speed:0;t.stun>0&&(t.stun-=e,a=0),t.orb+=e*.45*t.odir;const l=16+i.r*2,c=i.x+Math.cos(t.orb)*l,h=i.z+Math.sin(t.orb)*l,u=c-t.x,f=h-t.z,d=Math.hypot(u,f)||1,m=u/d*a*Math.min(1,d/6)-t.vx,x=f/d*a*Math.min(1,d/6)-t.vz,g=Math.hypot(m,x),p=s.accel*e,M=g>p?p/g:1;t.vx+=m*M,t.vz+=x*M,t.x=Gt(t.x+t.vx*e,-Vt.bound-20,Vt.bound+20),t.z=Gt(t.z+t.vz*e,-Vt.bound-20,Vt.bound+20);const b=(i.rVis||i.r)*Pn,v=t.stun>0?Math.max(3,b*1.2):Math.max(7,b*2.3);t.alt+=(v-t.alt)*me(1.5,e);const I=Math.hypot(i.x-t.x,i.z-t.z);t.yaw=t.stun>0?t.yaw+e*7:Math.atan2(-(i.z-t.z),i.x-t.x);const T=Math.hypot(t.vx,t.vz);if(t.tilt+=(Math.min(.35,T*.02)-t.tilt)*me(3,e),t.rot+=e*32,t.cool-=e,o&&!(t.stun>0)&&(t.fireT-=e,t.fireT<=0&&I<s.range)){t.fireT=s.fireEvery;const S=this.fire(i,n,!0);S&&(this.shots.push({x0:t.x,y0:t.alt-.8,z0:t.z,x1:S.x,z1:S.z,t:0,T:S.T}),n.sound.missile())}}collideBuildings(t,e){const n=e.query(t.x,t.z,t.r+.5);for(const i of n){if(i.t!=="b")continue;const s=i.w/2,o=i.d/2,a=Gt(t.x,i.x-s,i.x+s),l=Gt(t.z,i.z-o,i.z+o);let c=t.x-a,h=t.z-l;const u=c*c+h*h;if(u>=t.r*t.r)continue;let f;if(u>1e-8){const m=Math.sqrt(u);c/=m,h/=m,f=t.r-m}else{const m=s-Math.abs(t.x-i.x),x=o-Math.abs(t.z-i.z);m<x?(c=Math.sign(t.x-i.x)||1,h=0,f=m+t.r):(c=0,h=Math.sign(t.z-i.z)||1,f=x+t.r)}t.x+=c*f,t.z+=h*f;const d=t.vx*c+t.vz*h;d<0&&(t.vx-=c*d,t.vz-=h*d)}}updateBeams(t,e){const n=e.ball;let i=0;this.beamT=(this.beamT||0)+t;const s=this.beamT;for(const o of this.list){if(o.dead||o.type!=="heli"||i>=this.beams.length)continue;const{beam:a,spot:l}=this.beams[i++],c=o.x+Math.cos(-o.yaw)*1.2,h=o.z+Math.sin(-o.yaw)*1.2,u=o.alt-.8,f=n.x+Math.sin(s*1.7+o.i)*n.r*.6,d=n.z+Math.cos(s*1.3+o.i)*n.r*.6,m=Math.hypot(f-c,u,d-h),x=Math.max(1.6,n.r*.9);a.position.set(c,u,h),a.scale.set(x,x,m),a.lookAt(f,0,d),a.visible=!(o.stun>0),l.position.set(f,.07,d),l.scale.setScalar(x*1.1),l.visible=a.visible}for(;i<this.beams.length;i++)this.beams[i].beam.visible=this.beams[i].spot.visible=!1}write(t){if(t.type==="heli"){ps.setFromEuler(Gu.set(0,t.yaw,-t.tilt,"YXZ")),ds.compose(Io.set(t.x,t.alt,t.z),ps,Do.set(1,1,1)),this.pools.heli.mesh.setMatrixAt(t.i,ds),ps.setFromEuler(Gu.set(0,t.rot,0)),ds.compose(Io.set(t.x,t.alt+1.05,t.z),ps,Do.set(1,1,1)),this.rotors.mesh.setMatrixAt(t.i,ds);return}Io.set(t.x,0,t.z),ps.setFromAxisAngle(Yy,t.yaw),Do.setScalar(1),ds.compose(Io,ps,Do),this.pools[t.type].mesh.setMatrixAt(t.i,ds)}}const Vu=["","POLICE ARE COMING","MORE COPS!","SWAT INCOMING","TANKS DEPLOYED!","THE ARMY IS HERE!"];class jy{constructor(t){this.g=t,this.enemies=new Ky(t.scene,t.world.geos,t.world.kitMat),t.world.onFallImpact=(e,n,i)=>this.fallImpact(e,n,i),this.booms=[],this.hp=100,this.maxHp=100,this.rage=0,this.rampageT=0,this.rampageDur=En.time}reset(){const t=this.g;this.enemies.reset(),this.maxHp=t.stats.maxHp,this.hp=this.maxHp,this.heat=0,this.stars=0,this.rage=0,this.iframes=0,this.calm=99,this.booms.length=0,this.cops=0,this.wrecked=!1,this.sirenT=0,this.fastStats={...t.stats,speedMult:t.stats.speedMult*En.speed},this.rampages=0,this.rageCool=0,t.stars=0,t.ui.stars(0),this.endRampage(),this.rageCool=0}threatHp(){return Math.max(1,Math.pow(this.g.ball.power/8,.8))}threatDmg(){const t=this.g.save.rounds,e=t<2?.6:t<3?.8:1;return(1+.035*(this.g.ball.level-1)+.1*this.stars)*e}get rampaging(){return this.rampageT>0}stepStats(){return this.rampaging?this.fastStats:this.g.stats}step(t){const e=this.g,n=e.ball;this.rampageT>0?(this.rampageT-=t,this.rage=En.max*Math.max(0,Math.min(1,this.rampageT/this.rampageDur)),Math.random()<.7&&e.world.fire.spawn(n.x-n.vx*.03,n.r*.6,n.z-n.vz*.03,n.r*.42,0,.6,0,1,.35,[2.4,1,.3]),this.rampageT<=0&&this.endRampage()):this.rage>0&&e.time-e.lastSmash>1.5&&(this.rage=Math.max(0,this.rage-En.idleDecay*t)),this.iframes-=t,this.rageCool>0&&(this.rageCool-=t),this.calm+=t,e.state==="play"&&this.calm>Xi.regenDelay&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+Xi.regen*e.skills.regenMult*t)),this.enemies.update(t,e),(e.state==="play"||e.state==="end")&&this.collideEnemies();for(let i=this.booms.length-1;i>=0;i--){const s=this.booms[i];s.t-=t,s.t<=0&&(this.booms.splice(i,1),this.explode(s.x,s.z,s.r,s.p,s.ballDmg))}this.stars>0&&e.state==="play"&&(this.sirenT-=t,this.sirenT<=0&&(this.sirenT=2.8,e.sound.siren()))}lastStand(){const t=this.g;this.heat=Math.max(this.heat,Fe.stars[4]),this.stars<5&&(this.stars=5,t.stars=5,t.ui.stars(5,!0),t.sound.siren())}onReward(t){const e=this.g;this.heat+=t;let n=0;for(;n<5&&this.heat>=Fe.stars[n];)n++;if(n>this.stars&&(this.stars=n,e.stars=n,e.ui.stars(n,!0),n>=4?e.ui.banner("★".repeat(n),P(Vu[n]),!0):e.ui.toast("★".repeat(n),P(Vu[n]),"star"),e.sound.siren()),!this.rampaging&&this.rageCool<=0){const i=Math.pow(.45,this.rampages);this.rage=Math.min(En.max,this.rage+(1.5+Math.sqrt(t)*.65)*e.skills.rageMult*i),this.rage>=En.max&&this.startRampage()}}startRampage(){const t=this.g,e=t.ball;this.rampageDur=En.time+t.skills.rampageBonus,this.rampages++,this.rampageT=this.rampageDur,e.rampage=!0,e.setRMul(En.size),t.ui.rampage(!0),t.ui.banner(P("RAMPAGE!"),P("Unstoppable for 7 seconds"),!0),t.sound.rampageStart(),e.monster&&(e.monster.roar(1.2),t.sound.roar(1.3)),t.sound.setTempo(165),t.slowmo=Math.max(t.slowmo,.25),t.rig.kick(1),t.rig.shake(.4),t.world.rings.spawn(e.x,e.z,e.r,e.r*7,16752704,.6)}endRampage(){const t=this.g;this.rampageT>0&&(this.rageCool=10),this.rampageT=0,this.rage=0,t.ball.rampage&&t.ball.setRMul(1),t.ball.rampage=!1,t.ui.rampage(!1),t.sound.setTempo(t.finale&&t.state==="play"?150:128)}hurt(t){const e=this.g;t<=0||this.rampaging||this.iframes>0||e.state!=="play"||(this.hp-=t,this.iframes=Xi.iframes,this.calm=0,e.ui.hurt(),e.sound.hurt(),e.ball.monster&&e.ball.monster.flash(1,.12,.05,.35),e.rig.shake(.35),this.hp<=0&&(this.hp=0,this.wreck()))}wreck(){const t=this.g,e=t.ball;this.wrecked=!0,e.monster&&e.monster.fall(),t.world.explosion(e.x,e.z,9),t.sound.explode(1),t.rig.shake(1),t.slowmo=1.2,t.ui.banner(P("WRECKED!"),P("Buy ARMOR to survive longer"),!1,3),t.endRound("wrecked")}queueBoom(t,e,n,i,s=.12,o=8){this.booms.push({x:t,z:e,r:n,p:i,t:s,ballDmg:o})}explode(t,e,n,i,s=8,o=!0){const a=this.g,l=a.world;l.explosion(t,e,n),a.sound.explode(Math.min(1,n/10)),a.rig.shake(Math.min(.8,.2+n*.04));for(const u of[...l.query(t,e,n+1)])if(u.alive)if(u.t==="b"){const f=Gt(t,u.x-u.w/2,u.x+u.w/2),d=Gt(e,u.z-u.d/2,u.z+u.d/2),m=Math.hypot(t-f,e-d);m<=n&&a.applyBuildingDamage(u,i*(1-.5*m/n),f,d,u.x-t,u.z-e)}else Math.hypot(u.x-t,u.z-e)<n+u.r&&a.destroyStatic(u,u.x-t,u.z-e);for(const u of l.cars.list)u.alive&&Math.hypot(u.x-t,u.z-e)<n+u.hw&&a.destroyCar(u,u.x-t,u.z-e,12);for(const u of this.enemies.list)u.dead||Math.hypot(u.x-t,u.z-e)>n+u.r||(u.hp-=i*.6,u.hp<=0&&this.killEnemy(u,u.x-t,u.z-e));const c=a.ball,h=Math.hypot(c.x-t,c.z-e);if(o&&h<n+c.r){this.hurt(s);const u=(1-h/(n+c.r))*16+4;c.vx+=(c.x-t)/(h||1)*u,c.vz+=(c.z-e)/(h||1)*u}}shellHit(t,e,n,i=null){i?this.splat(t,e,n,i):this.explode(t,e,n,70,Fe.shell.dmg*this.threatDmg())}splat(t,e,n,i){const s=this.g,o=s.world,[a,l,c]=i.col;for(let f=0;f<10;f++)o.puffs.spawn(t+k(-n,n)*.5,.6,e+k(-n,n)*.5,k(1.1,2),k(-3,3),k(1.5,4),k(-3,3),1,.9,i.col);for(let f=0;f<9;f++){const d=k(.25,.5);o.debris.spawn(t,.6,e,k(-7,7),k(4,9),k(-7,7),d,d,d,a,l,c,6)}o.rings.spawn(t,e,n*.3,n*1.15,i.hex,.45),s.sound.splash(),s.rig.shake(.15),s.popText(t,1.5,e,P(i.word),!1);for(const f of o.cars.list)f.alive&&Math.hypot(f.x-t,f.z-e)<n+f.hw&&s.destroyCar(f,f.x-t,f.z-e,8);const h=s.ball,u=Math.hypot(h.x-t,h.z-e);if(u<n+h.r){this.hurt(i.dmg*this.threatDmg());const f=(1-u/(n+h.r))*10+3;h.vx+=(h.x-t)/(u||1)*f,h.vz+=(h.z-e)/(u||1)*f}}fallImpact(t,e,n){const i=this.g,s=i.world,o=s.fallenBox(t,e,n),a=t.kind==="boss";i.sound.explode(a?1:.8),i.rig.shake(a?1:.6),(a||t.h>24)&&(i.slowmo=Math.max(i.slowmo,a?1.4:.4)),i.popText(o.x,3,o.z,P(a?"MEGA CRUSH!":"TIMBER!"),!0);const l=Math.max(60,(a?3e3:t.hp)*.7),c=o.x-o.w/2,h=o.x+o.w/2,u=o.z-o.d/2,f=o.z+o.d/2;for(const d of[...s.query(o.x,o.z,Math.max(o.w,o.d)/2+1)])if(d.alive)if(d.t==="b"){if(d.x+d.w/2<c||d.x-d.w/2>h||d.z+d.d/2<u||d.z-d.d/2>f)continue;i.applyBuildingDamage(d,l,Gt(d.x,c,h),Gt(d.z,u,f),e,n)}else{if(d.x<c-d.r||d.x>h+d.r||d.z<u-d.r||d.z>f+d.r)continue;i.destroyStatic(d,e,n)}for(const d of s.cars.list)d.alive&&d.x>c-1&&d.x<h+1&&d.z>u-1&&d.z<f+1&&i.destroyCar(d,e,n,10);for(const d of this.enemies.list)!d.dead&&d.x>c-d.r&&d.x<h+d.r&&d.z>u-d.r&&d.z<f+d.r&&this.killEnemy(d,e,n)}collideEnemies(){const t=this.g,e=t.ball;for(const n of this.enemies.list){if(n.dead)continue;const i=e.x-n.x,s=e.z-n.z,o=e.r+n.r,a=i*i+s*s;if(a>=o*o)continue;const l=Math.sqrt(a)||1,c=i/l,h=s/l;if(this.rampaging){this.killEnemy(n,-c,-h);continue}if(n.cool<=0){const f=-((e.vx-n.vx)*c+(e.vz-n.vz)*h),d=t.damage(Math.max(f,4));if(d>=n.hp){n.hp=0,this.killEnemy(n,-c,-h);continue}n.hp-=d,n.cool=n.boss?.45:.9,(!n.boss||n.charging>0)&&this.hurt(Fe[n.type].dmg*this.threatDmg()*(n.dmgMul||1)),t.sound.clank(),t.world.spark(n.x+c*n.r,.8,n.z+h*n.r,6,.7),e.vx+=c*11,e.vz+=h*11,n.vx-=c*9,n.vz-=h*9}const u=o-l;e.x+=c*u*.6,e.z+=h*u*.6,n.x-=c*u*.4,n.z-=h*u*.4}}killEnemy(t,e,n){if(t.dead)return;const i=this.g;if(t.boss){if(i.state!=="play"||t.hp>0&&(t.hitCd>0||(t.hitCd=.5,t.hp-=t.max*.12,i.popText(t.x,t.type==="blimp"?t.alt:4,t.z,P("CRUSHED!"),!0),i.rig.shake(.3),t.hp>0)))return;this.enemies.kill(t),i.jokes.defeat(t,e,n);return}const s=Fe[t.type];if(this.enemies.kill(t),this.cops++,i.missions.add("cops"),t.type==="heli"){const o=i.world;o.explosion(t.x,t.z,5,t.alt-1.5);for(let a=0;a<10;a++)o.debris.spawn(t.x,t.alt,t.z,(e||0)*6+(Math.random()-.5)*10,Math.random()*6,(n||0)*6+(Math.random()-.5)*10,.6+Math.random()*.8,.3+Math.random()*.4,.5+Math.random()*.6,.12,.17,.3,12);this.queueBoom(t.x,t.z,6,160,.45,0),i.popText(t.x,4,t.z,P("CHOPPER DOWN!"),!0),i.addTime(1.5)}else if(t.type==="tank")this.queueBoom(t.x,t.z,8,220,.02,0),i.popText(t.x,3,t.z,P("TANK DESTROYED!"),!0),i.addTime(2);else{const o=t.type==="cop"?"car_police":"car_van";i.world.launchCar({type:o,x:t.x,z:t.z,color:t.type==="van"?2372715:16777215},e||1,n||0,16),i.popText(t.x,2,t.z,t.type==="cop"?P("COP DOWN!"):P("SWAT DOWN!"),!0),i.sound.boom(.45),i.addTime(.7)}i.rig.shake(.25),i.reward(s.value,t.x,2,t.z,.5)}}const Kn=(r,t,e)=>r-t*(e-1),Oe={breath:{kind:"active",icon:"fire",name:"FIRE BREATH",max:5,cd:r=>Kn(6,.6,r),desc:r=>r===1?P("Torch everything in front of you"):P("Longer, hotter flames · every {0}s",Kn(6,.6,r).toFixed(1))},spin:{kind:"active",icon:"tail",name:"TAIL SPIN",max:5,cd:r=>Kn(7,.7,r),desc:r=>r===1?P("Whirl your tail, smash all around you"):P("Wider, harder spin · every {0}s",Kn(7,.7,r).toFixed(1))},quake:{kind:"active",icon:"stomp",name:"QUAKE STOMP",max:5,cd:r=>Kn(9,.9,r),desc:r=>r===1?P("Leap and slam: the shockwave flips cars"):P("Bigger quake · every {0}s",Kn(9,.9,r).toFixed(1))},missiles:{kind:"active",icon:"missile",name:"SPINE MISSILES",max:5,cd:r=>Kn(6.5,.6,r),desc:r=>r===1?P("Your back spines fire homing missiles"):P("{0} missiles · bigger blasts",1+r)},roar:{kind:"active",icon:"roar",name:"THUNDER ROAR",max:5,cd:r=>Kn(11,1,r),desc:r=>r===1?P("Roar blasts cops away and stuns tanks"):P("Wider, deadlier roar · every {0}s",Kn(11,1,r))},hide:{kind:"passive",icon:"hide",name:"THICK HIDE",max:5,desc:()=>P("+25% armor, armor regrows faster")},stride:{kind:"passive",icon:"stride",name:"BIG STRIDES",max:5,desc:()=>P("+10% move speed")},horns:{kind:"passive",icon:"horns",name:"RAM HORNS",max:5,desc:()=>P("Dash recharges faster, +20% dash damage")},claws:{kind:"passive",icon:"claws",name:"MIGHTY CLAWS",max:5,desc:()=>P("+18% smash damage (powers too)")},hunger:{kind:"passive",icon:"hunger",name:"HUNGER",max:5,desc:()=>P("Grow 20% faster")},rage:{kind:"passive",icon:"rage",name:"RAGE GLAND",max:3,desc:()=>P("Rampage fills 35% faster, lasts +1.5s")},gold:{kind:"passive",icon:"gold",name:"GOLDEN CLAWS",max:5,desc:()=>P("+15% cash")}},Wu=10,qu={breath:{name:"INFERNO BREATH",desc:()=>P("Blue-hot flames · longer reach · +50% damage")},spin:{name:"CYCLONE TAIL",desc:()=>P("Spins twice · the second whirl is wider")},quake:{name:"TECTONIC SLAM",desc:()=>P("Two aftershocks rip the ground apart")},missiles:{name:"CLUSTER SPINES",desc:()=>P("Every missile bursts into 3 blasts")},roar:{name:"SONIC ROAR",desc:()=>P("Huge range · smashes buildings too")}},nl=[{id:"lava",name:"LAVA BREATH",a:"breath",b:"rage",desc:()=>P("Fire breath leaves burning lava pools")},{id:"meteor",name:"METEOR STOMP",a:"quake",b:"missiles",desc:()=>P("Every stomp fires a missile volley")},{id:"tornado",name:"TORNADO DASH",a:"spin",b:"horns",desc:()=>P("Every dash ends in a free tail spin")},{id:"iron",name:"IRON ROAR",a:"roar",b:"hide",desc:()=>P("Roars restore armor and shield you")}],Xu={snack:{kind:"extra",icon:"snack",name:"SNACK BREAK",desc:()=>P("+6 seconds on the clock")},loot:{kind:"extra",icon:"loot",name:"LOOT PILE",desc:()=>P("Instant cash bonus")}},No=16,$u=new Tt,Yu=new Ie,Zy=new L,Jy=new L,Qy=new rn,Ku=new Tt().makeScale(0,0,0),tM=[1.25,.42,.08],ju=[1.5,.85,.22],eM=[.2,.42,1.2],nM=[.5,.75,1.3],iM=[1.7,.5,.08];class sM{constructor(t){this.g=t;const e=new ge({color:new lt(3.2,1.5,.4)});this.mesh=new Be(new Vc(1,0),e,No),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(xn),t.scene.add(this.mesh),this.missiles=[],this.reset()}reset(){this.lv={},this.cd={},this.flash={},this.evo={},this.evoP={},this.combos=new Set,this.lava=[],this.tornadoCd=0,this.queue=0,this.fx=[],this.breath=null,this.missiles.length=0;for(let t=0;t<No;t++)this.mesh.setMatrixAt(t,Ku);this.mesh.instanceMatrix.needsUpdate=!0}level(t){return this.lv[t]||0}get xpMult(){return 1+.2*this.level("hunger")}get powerMult(){return 1+.18*this.level("claws")}get rageMult(){return 1+.35*this.level("rage")}get rampageBonus(){return 1.5*this.level("rage")}get regenMult(){return 1+.4*this.level("hide")}apply(t){return{...t,speedMult:t.speedMult*(1+.1*this.level("stride")),dashMult:t.dashMult*(1+.2*this.level("horns")),dashCooldown:t.dashCooldown*Math.pow(.86,this.level("horns")),cashMult:t.cashMult*(1+.15*this.level("gold")),maxHp:t.maxHp*(1+.25*this.level("hide"))}}offer(){const t=Object.keys(Oe).filter(o=>this.level(o)<Oe[o].max),e=Object.keys(this.lv).filter(o=>Oe[o].kind==="active").length,n=o=>{let a=this.level(o)?1.5:1;return Oe[o].kind==="active"&&(a*=e<2?2.2:e>=3&&!this.level(o)?.5:1),this.comboFor(o)&&(a*=2.4),a},i=[],s=t.slice();if(e===0){const o=s.filter(a=>Oe[a].kind==="active");for(let a=0;a<2&&o.length;a++){const l=o.splice(Math.floor(Math.random()*o.length),1)[0];i.push(l),s.splice(s.indexOf(l),1)}}for(;i.length<3&&s.length;){const o=s.reduce((c,h)=>c+n(h),0);let a=Math.random()*o,l=0;for(;l<s.length-1&&(a-=n(s[l]),!(a<=0));l++);i.push(s.splice(l,1)[0])}for(const o of["snack","loot"])i.length<3&&i.push(o);return i.sort(()=>Math.random()-.5).map(o=>this.card(o))}comboFor(t){if(this.level(t))return null;for(const e of nl)if(!this.combos.has(e.id)&&(e.a===t&&this.level(e.b)||e.b===t&&this.level(e.a)))return e;return null}card(t){const e=Oe[t]||Xu[t],n=this.level(t),i=Oe[t]?this.comboFor(t):null;return{id:t,icon:e.icon,name:P(e.name),kind:e.kind,lv:n,max:e.max||0,desc:e.desc(n+1),combo:i?{name:P(i.name),icons:[Oe[i.a].icon,Oe[i.b].icon]}:null}}take(t){const e=this.g;if(Xu[t]){if(t==="snack")e.addTime(6,!0);else{const n=Math.max(50,Math.round(e.cash*.25));e.cash+=n,e.popText(e.ball.x,e.ball.r*3,e.ball.z,`+$${n}`,!0)}return}this.lv[t]=this.level(t)+1,Oe[t].kind==="active"&&(this.cd[t]=Math.min(this.cd[t]??.5,.5));for(const n of nl)this.combos.has(n.id)||!this.level(n.a)||!this.level(n.b)||(this.combos.add(n.id),e.onCombo&&e.onCombo(n))}hud(){const t=[];for(const e of Object.keys(this.lv)){const n=Oe[e],i=n.kind==="active",s=i?Gt((this.cd[e]||0)/n.cd(this.lv[e]),0,1):0;t.push({id:e,icon:n.icon,lv:this.lv[e],kind:n.kind,cd:s,flash:this.flash[e]||0,evo:!!this.evo[e],ev:i?Gt((this.evoP[e]||0)/Wu,0,1):0})}return t}comboHud(){return nl.filter(t=>this.combos.has(t.id)).map(t=>({id:t.id,name:P(t.name),icons:[Oe[t.a].icon,Oe[t.b].icon]}))}addEvo(t,e){this.evo[t]||!qu[t]||(this.evoP[t]=(this.evoP[t]||0)+1+.5*(e-1),!(this.evoP[t]<Wu)&&(this.evo[t]=!0,this.flash[t]=1,this.g.onEvolve&&this.g.onEvolve(t,Oe[t],qu[t])))}onDash(){if(!this.combos.has("tornado")||this.tornadoCd>0)return;this.tornadoCd=1.1;const t=this.g,e=t.ball,n=this.level("spin");this.after(.3,()=>{if(t.state!=="play")return;const i=this.range("spin",n)*.85,s=e.power*this.powerMult*(t.stats.powerMult||1);e.monster&&e.monster.spin(.4),t.world.rings.spawn(e.x,e.z,e.r,i*1.1,15919318,.4,{dust:!0});for(let o=0;o<8;o++){const a=o/8*Math.PI*2;t.world.puffs.spawn(e.x+Math.cos(a)*i*.6,.5+o*.25,e.z+Math.sin(a)*i*.6,e.r*.45,-Math.sin(a)*6,2.5,Math.cos(a)*6,.9,.55)}this.hitArea(e.x,e.z,i,s*(.7+.2*n),{edge:.25,carSpeed:16,enemyMul:1,knock:9}),t.sound.whoosh(),t.rig.shake(.2)})}update(t){const e=this.g;for(const n of Object.keys(this.flash))this.flash[n]=Math.max(0,this.flash[n]-t);for(let n=this.fx.length-1;n>=0;n--){const i=this.fx[n];i.t-=t,i.t<=0&&(this.fx.splice(n,1),(e.state==="play"||e.state==="end")&&i.fn())}if(this.updateBreath(t),this.updateMissiles(t),this.updateLava(t),this.tornadoCd>0&&(this.tornadoCd-=t),e.state==="play")for(const n of Object.keys(this.lv)){const i=Oe[n];i.kind==="active"&&(this.cd[n]=(this.cd[n]??0)-t*(e.finale?2:1),!(this.cd[n]>0||!this.ready(n))&&(this.cd[n]=i.cd(this.lv[n]),this.flash[n]=.35,this.cast(n,this.lv[n]),this.addEvo(n,this.lv[n])))}}after(t,e){this.fx.push({t,fn:e})}facing(){const t=this.g.ball,e=t.monster;if(e)return[Math.cos(e.yaw),-Math.sin(e.yaw)];const n=t.speed;return n>.5?[t.vx/n,t.vz/n]:[0,-1]}range(t,e){const n=this.g.ball.r;switch(t){case"breath":return(n*(4.5+.7*e)+2)*(this.evo.breath?1.3:1);case"spin":return n*(2.4+.35*e)+1;case"quake":return n*(3.2+.6*e)+2;case"missiles":return n*9+14;default:return(n*(5+.8*e)+5)*(this.evo.roar?1.35:1)}}ready(t){const e=this.g,n=e.ball,i=this.lv[t],s=this.range(t,i);if(t==="missiles")return this.targets(1,s).length>0;if(t==="roar"){for(const o of e.chaos.enemies.list)if(!o.dead&&Math.hypot(o.x-n.x,o.z-n.z)<s)return!0;return this.anyIn(n.x,n.z,s*.55)}if(t==="breath"){const[o,a]=this.facing();return this.anyIn(n.x+o*n.r*.5,n.z+a*n.r*.5,s,[o,a,.82])}return this.anyIn(n.x,n.z,t==="quake"?s*.8:s)}anyIn(t,e,n,i=null){const s=this.g,o=(a,l,c)=>!i||c<1||(a*i[0]+l*i[1])/c>=i[2];for(const a of s.world.query(t,e,n)){const l=a.t==="b"?Gt(t,a.x-a.w/2,a.x+a.w/2):a.x,c=a.t==="b"?Gt(e,a.z-a.d/2,a.z+a.d/2):a.z,h=Math.hypot(l-t,c-e);if(h<n&&o(l-t,c-e,h))return!0}for(const a of s.world.cars.list){if(!a.alive)continue;const l=Math.hypot(a.x-t,a.z-e);if(l<n&&o(a.x-t,a.z-e,l))return!0}for(const a of s.chaos.enemies.list){if(a.dead)continue;const l=Math.hypot(a.x-t,a.z-e);if(l<n&&o(a.x-t,a.z-e,l))return!0}return!1}hitArea(t,e,n,i,s={}){const o=this.g,a=o.world,l=s.edge??.3,c=s.cone,h=(u,f,d)=>!c||d<1||(u*c[0]+f*c[1])/d>=c[2];for(const u of[...a.query(t,e,n+1)])if(u.alive)if(u.t==="b"){const f=Gt(t,u.x-u.w/2,u.x+u.w/2),d=Gt(e,u.z-u.d/2,u.z+u.d/2),m=Math.hypot(f-t,d-e);if(m>n||!h(f-t,d-e,m))continue;const x=u.kind==="boss"?.25:1;o.applyBuildingDamage(u,i*x*(1-l*m/n),f,d,u.x-t,u.z-e)}else{const f=Math.hypot(u.x-t,u.z-e);if(f>n+u.r||!h(u.x-t,u.z-e,f))continue;o.destroyStatic(u,u.x-t,u.z-e)}for(const u of a.cars.list){if(!u.alive)continue;const f=Math.hypot(u.x-t,u.z-e);f>n+u.hw||!h(u.x-t,u.z-e,f)||o.destroyCar(u,u.x-t||1,u.z-e,s.carSpeed??12)}if(s.enemyMul!==0)for(const u of o.chaos.enemies.list){if(u.dead)continue;const f=u.x-t,d=u.z-e,m=Math.hypot(f,d)||1;if(!(m>n+u.r||!h(f,d,m))){if(u.hp-=i*(s.enemyMul??1)*(1-l*Math.min(1,m/n)),u.hp<=0){o.chaos.killEnemy(u,f/m,d/m);continue}s.knock&&(u.vx+=f/m*s.knock,u.vz+=d/m*s.knock),s.stun&&(u.stun=Math.max(u.stun||0,s.stun))}}}cast(t,e){const n=this.g,i=n.ball,s=n.world,o=i.monster,a=i.power*this.powerMult*(n.stats.powerMult||1),l=this.range(t,e);if(t==="breath"){const c=!!this.evo.breath;this.breath={t:0,T:.75,R:l,dmg:a*(.55+.2*e)*(c?1.5:1),next:.1,evo:c,lava:this.combos.has("lava")?2:0,P:a},o&&o.breath(.75),n.sound.breath()}else if(t==="spin"){o&&o.spin(.5),n.sound.whoosh();const c=(h,u)=>{s.rings.spawn(i.x,i.z,i.r,h*1.15,15919318,.45,{dust:!0});for(let f=0;f<12;f++){const d=f/12*Math.PI*2;s.puffs.spawn(i.x+Math.cos(d)*h*.7,.4,i.z+Math.sin(d)*h*.7,i.r*.5,Math.cos(d)*4,.8,Math.sin(d)*4,.9,.6)}this.hitArea(i.x,i.z,h,u,{edge:.2,carSpeed:16,enemyMul:1.2,knock:10}),n.rig.shake(.3),n.sound.boom(.5)};this.after(.22,()=>c(l,a*(1.3+.45*e))),this.evo.spin&&this.after(.55,()=>{o&&o.spin(.45),n.sound.whoosh();for(let h=0;h<10;h++){const u=h/10*Math.PI*2;s.puffs.spawn(i.x+Math.cos(u)*l*.9,.5+h*.35,i.z+Math.sin(u)*l*.9,i.r*.55,-Math.sin(u)*7,3,Math.cos(u)*7,.92,.7)}c(l*1.35,a*(.9+.3*e))})}else if(t==="quake")o&&o.stomp(.5),this.after(.34,()=>{s.rings.spawn(i.x,i.z,i.r*.6,l*1.2,15721679,.75,{dust:!0,alpha:.6}),s.rings.spawn(i.x,i.z,i.r*.4,l*.95,16767392,.4,{width:.12,alpha:.5}),s.cracks.spawn(i.x,i.z,i.r*1.6+l*.25,2.6);for(let c=0;c<18;c++){const h=c/18*Math.PI*2,u=k(.6,1);s.puffs.spawn(i.x+Math.cos(h)*i.r*1.2,.3,i.z+Math.sin(h)*i.r*1.2,i.r*.7*u,Math.cos(h)*l*.9,1.2,Math.sin(h)*l*.9,.88,.8)}if(this.hitArea(i.x,i.z,l,a*(1.2+.4*e),{edge:.5,carSpeed:20,enemyMul:1,knock:14}),n.rig.shake(.75),n.rig.kick(.4),n.hitstop=Math.max(n.hitstop,.05),n.sound.boom(1),n.sound.stomp(1),this.combos.has("meteor")&&this.volley(2+this.level("missiles"),this.level("missiles"),a),this.evo.quake)for(const[c,h]of[[1.5,.35],[1.9,.7]])this.after(h,()=>{s.rings.spawn(i.x,i.z,i.r*.6,l*c*1.1,15721679,.7,{dust:!0,alpha:.5}),s.rings.spawn(i.x,i.z,i.r*.4,l*c*.9,16760944,.4,{width:.1,alpha:.45}),s.cracks.spawn(i.x+k(-1,1)*i.r,i.z+k(-1,1)*i.r,i.r*1.4+l*.22*c,2.4),this.hitArea(i.x,i.z,l*c,a*(.55+.18*e)*(c>1.6?.8:1),{edge:.6,carSpeed:18,enemyMul:.8,knock:10}),n.rig.shake(.45),n.sound.boom(.7)})});else if(t==="missiles")o&&o.pulse(.6),this.volley(1+e,e,a,l);else if(t==="roar"){o&&o.roar(.95),n.sound.roar(.9+Math.min(i.r,8)*.06);const c=!!this.evo.roar;this.after(.18,()=>{if(s.rings.spawn(i.x,i.z,i.r,l,10479871,.55),s.rings.spawn(i.x,i.z,i.r*.5,l*.65,16777215,.35),c&&s.rings.spawn(i.x,i.z,i.r*.8,l*1.1,13212671,.8,{width:.2,alpha:.6}),s.spark(i.x,i.r*2,i.z,18,1.4),n.rig.shake(c?.8:.5),this.combos.has("iron")){const h=n.chaos;h.hp=Math.min(h.maxHp,h.hp+h.maxHp*.25),h.iframes=Math.max(h.iframes,1.5),s.rings.spawn(i.x,i.z,i.r*.5,i.r*3.2,8257448,.5,{width:.4}),n.popText(i.x,i.r*3.4,i.z,P("+ARMOR"),!0)}for(const h of n.chaos.enemies.list){if(h.dead)continue;const u=h.x-i.x,f=h.z-i.z,d=Math.hypot(u,f)||1;d>l+h.r||(h.hp-=a*(1.6+.6*e),h.hp<=0?n.chaos.killEnemy(h,u/d,f/d):(h.stun=Math.max(h.stun||0,1.5+.3*e+(c?1:0)),h.vx+=u/d*16,h.vz+=f/d*16))}c?this.hitArea(i.x,i.z,l,a*(.9+.3*e),{edge:.45,carSpeed:18,enemyMul:0}):this.hitArea(i.x,i.z,l*.6,a*(.4+.15*e),{edge:.6,carSpeed:14,enemyMul:0})})}}volley(t,e,n,i=null){const s=this.targets(t,i??this.range("missiles",e));for(let o=0;o<t&&s.length;o++){const a=s[o%s.length];this.after(o*.09,()=>this.launch(a,e,n))}}updateLava(t){const e=this.g;for(let n=this.lava.length-1;n>=0;n--){const i=this.lava[n];if(i.t-=t,i.t<=0||e.state==="results"){this.lava.splice(n,1);continue}const s=Math.min(1,i.t/.8);if(Math.random()<.85*s){const o=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*i.r;e.world.fire.spawn(i.x+Math.cos(o)*a,.25,i.z+Math.sin(o)*a,i.r*k(.22,.38),0,k(.6,1.8),0,1,k(.35,.6),iM)}Math.random()<.1&&e.world.puffs.spawn(i.x+k(-.5,.5)*i.r,.6,i.z+k(-.5,.5)*i.r,i.r*.5,0,1.8,0,.3,1.2,[.25,.22,.21]),i.tick-=t,i.tick<=0&&e.state==="play"&&(i.tick=.35,this.hitArea(i.x,i.z,i.r,i.dmg,{edge:.3,carSpeed:6,enemyMul:.8}))}}updateBreath(t){const e=this.breath;if(!e)return;const n=this.g,i=n.ball;if(e.t+=t,e.t>=e.T||n.state==="results"){this.breath=null;return}const[s,o]=this.facing(),a=i.rVis*Pn,l=i.x+s*1.25*a,c=i.z+o*1.25*a,h=2.25*a,u=.42,f=e.R/u;for(let d=0;d<7;d++){const m=k(-.38,.38),x=Math.cos(m),g=Math.sin(m),p=s*x-o*g,M=o*x+s*g,b=k(.75,1.05),v=e.evo?d%4?eM:nM:d%4?tM:ju;n.world.fire.spawn(l,h,c,a*k(.13,.24),p*f*b,-h/u*k(.55,.9),M*f*b,1,u*k(.8,1.1),v)}if(Math.random()<.5&&n.world.puffs.spawn(l+s*e.R*.6,1,c+o*e.R*.6,a*.5,s*2,2.5,o*2,.4,1.1,[.3,.27,.26]),e.t>=e.next&&(e.next+=.18,this.hitArea(i.x+s*i.r*.5,i.z+o*i.r*.5,e.R,e.dmg,{cone:[s,o,.82],edge:.3,carSpeed:10,enemyMul:.8})),e.lava>0&&e.t>=.3*(3-e.lava)&&this.lava.length<6){e.lava--;const d=e.R*k(.55,.8);this.lava.push({x:i.x+s*d,z:i.z+o*d,r:i.r*.9+1.6,t:3,tick:.2,dmg:e.P*.3})}}targets(t,e){const n=this.g,i=n.ball,s=i.r*2.2+2,o=[],a=(c,h)=>{const u=Math.hypot(c-i.x,h-i.z);return u>s&&u<e?u:-1},l=[];for(const c of n.chaos.enemies.list){if(c.dead)continue;const h=a(c.x,c.z);h>0&&l.push([h,{obj:c,enemy:!0}])}l.sort((c,h)=>c[0]-h[0]);for(const[,c]of l)o.length<t&&o.push(c);if(o.length<t){const c=[];for(const h of n.world.query(i.x,i.z,e)){if(h.t!=="b"||h.kind==="boss")continue;const u=a(h.x,h.z);u>0&&c.push([u,{obj:h}])}c.sort((h,u)=>h[0]-u[0]);for(const[,h]of c)o.length<t&&o.push(h)}if(o.length<t)for(const c of n.world.cars.list){if(o.length>=t)break;c.alive&&a(c.x,c.z)>0&&o.push({obj:c})}return o}launch(t,e,n){const i=this.g,s=i.ball;if(this.missiles.length>=No)return;const[o,a]=this.facing(),l=s.rVis*Pn,c=s.x-o*.4*l+k(-.3,.3)*l,h=s.z-a*.4*l+k(-.3,.3)*l,u=Math.hypot(t.obj.x-c,t.obj.z-h);this.missiles.push({t:0,T:.55+u/50,sx:c,sy:2.4*l,sz:h,tx:t.obj.x,tz:t.obj.z,obj:t.obj,enemy:!!t.enemy,h:2+u*.22+l*.5,blast:s.r*(1.1+.1*e)+1.5,dmg:n*(1.4+.3*e),size:.16*l+.18,spin:k(0,6)}),i.sound.missile()}updateMissiles(t){const e=this.g,n=this.missiles;for(let i=n.length-1;i>=0;i--){const s=n[i];s.t+=t,s.enemy&&!s.obj.dead&&(s.tx=s.obj.x,s.tz=s.obj.z);const o=Math.min(1,s.t/s.T),a=(s.sx+s.tx)/2,l=(s.sz+s.tz)/2,c=Math.max(s.sy,1)+s.h,h=(1-o)*(1-o),u=2*(1-o)*o,f=o*o,d=h*s.sx+u*a+f*s.tx,m=h*s.sy+u*c+f*1,x=h*s.sz+u*l+f*s.tz;if(s.x=d,s.y=m,s.z=x,e.world.fire.spawn(d,m,x,s.size*.8,k(-1,1),k(0,1.5),k(-1,1),1,.25,ju),o>=1&&(n.splice(i,1),e.chaos.explode(s.tx,s.tz,s.blast,s.dmg,0,!1),this.evo.missiles))for(let g=0;g<3;g++){const p=g/3*Math.PI*2+k(-.4,.4),M=s.blast*k(.7,1.1),b=s.tx+Math.cos(p)*M,v=s.tz+Math.sin(p)*M;this.after(.1+g*.07,()=>e.chaos.explode(b,v,s.blast*.6,s.dmg*.4,0,!1))}}for(let i=0;i<No;i++){const s=n[i];if(!s){this.mesh.setMatrixAt(i,Ku);continue}s.spin+=t*12,Yu.setFromEuler(Qy.set(s.spin,s.spin*.7,0)),$u.compose(Zy.set(s.x,s.y,s.z),Yu,Jy.setScalar(s.size)),this.mesh.setMatrixAt(i,$u)}this.mesh.instanceMatrix.needsUpdate=!0}}const qi=[{id:"rex",prefix:"mon_",name:"REX",color:"#3aa357",tag:"Balanced · grows 20% faster",stats:{speed:1,armor:1,power:1,size:1,xp:1.2},start:null,anim:{armSwing:.35},unlock:null},{id:"magma",prefix:"mg_",name:"MAGMA",color:"#ff5a1a",tag:"Starts with FIRE BREATH · burning footprints · tough but slow",stats:{speed:.9,armor:1.4,power:1,size:1.05,xp:1},start:"breath",anim:{armSwing:.3},unlock:{gift:2}},{id:"volt",prefix:"vt_",name:"VOLT",color:"#4ff2ff",tag:"Starts with THUNDER ROAR · dashes end in a lightning blast · fast but fragile",stats:{speed:1.2,armor:.8,power:1,size:.95,xp:1,dashCd:.75},start:"roar",anim:{armSwing:.25},unlock:{gift:5}},{id:"titan",prefix:"tt_",name:"TITAN",color:"#9aa3ad",tag:"Starts with QUAKE STOMP · huge and hits 30% harder · slow",stats:{speed:.85,armor:1.2,power:1.3,size:1.15,xp:1},start:"quake",anim:{armSwing:.65},unlock:{boss:1}}],il=r=>qi.find(t=>t.id===r)||qi[0];function Od(r,t){return!t.unlock||(r.owned||[]).includes(t.id)?{owned:!0}:t.unlock.gift?{owned:!1,gift:t.unlock.gift}:t.unlock.cash?{owned:!1,cost:t.unlock.cash,canBuy:r.cash>=t.unlock.cash}:{owned:!1,boss:t.unlock.boss,free:(r.bossKills||0)>=t.unlock.boss}}const $i=[{id:"sunny",name:"SUNNY CITY",seed:7,theme:"classic",icon:"sunny",tag:"Suburbs, parks and a downtown tower",skies:["dusk","night","day"],boss:{model:"boss_tower",hp:6e3,bonus:5e3,h:74},mul:1,pay:1,heli:!1,unlock:null},{id:"neon",name:"NEON BAY",seed:23,theme:"neon",icon:"neon",tag:"Neon skyline, harbor & fuel depot · attack choppers · 2x cash",skies:["night","dusk","night"],boss:{model:"neon_spire",hp:16e3,bonus:15e3,h:104},mul:1.8,pay:.45,heli:!0,unlock:{bossKills:1}}],Zu=r=>$i.find(t=>t.id===r)||$i[0];function fc(r,t){return!t.unlock||(r.bossKills||0)>=t.unlock.bossKills}const dr={suburb:[16171659,16244891,12575648,16033446,11917559,14996213,16117731],roof:[14243643,12600879,4878245,7032639,4161386,14711359],mid:[14250587,14927772,8176824,14853707,13209451,15784373,11060870],down:[10467536,13621472,9085371,12174537,14735048,8366025,14205861],car:[15087942,15858414,4553629,16758531,2792847,8599788,16483584,2829634]},rM={mid:[7031690,4156298,9063275,4950650,6118010,8018507,4872842],down:[2833259,4009835,2051947,4928880,2381418,4869994,3620971,5978731]},oM=[14240314,3112883,3121003,15245882,9064376,14707242,3820138,13156528],aM=[["car_sedan",.32],["car_compact",.54],["car_taxi",.66],["car_police",.71],["car_van",.81],["car_tanker",.9],["car_bus",1]],lM=(r,t,e)=>Math.max(5,Math.round(.06*Math.pow(r*t*e,1.1)));function cM(r=7,t="classic"){const e=$c(r),n=t==="neon",i=n?{...dr,...rM}:dr,{blocks:s,cell:o,half:a,road:l,walk:c,block:h}=Vt,u=(s-1)/2,f=[],d=[],m=[],x=(v,I,T,S,E,_,y,R=null)=>{const U=y==="boss"?Wi.bossHp:y==="house"?Math.min(8.5,4+T*S*E*.03):lM(T,S,E);f.push({x:v,z:I,w:T,d:S,h:E,color:_,kind:y,roof:R,hp:U,neon:n})},g=(v,I,T=1,S="tree_round")=>d.push({type:S,x:v,z:I,s:T*(.85+e()*.4),rot:e()*Math.PI*2}),p=(v,I)=>Math.atan2(-I,v),M=(v,I,T,S=0)=>d.push({type:v,x:I,z:T,s:1,rot:S});for(let v=0;v<s;v++)for(let I=0;I<s;I++){const T=-a+v*o+l/2,S=-a+I*o+l/2,E=Math.max(Math.abs(v-u),Math.abs(I-u));let _;n?(_=E===0?"plaza":I===s-1?"harbor":E<=2?"down":"mid",_==="mid"&&e()<.06&&(_="park")):(_=E===0?"plaza":E===1?"down":E===2?"mid":"suburb",_!=="plaza"&&e()<.1&&(_="park")),m.push({x0:T,z0:S,x1:T+h,z1:S+h,type:_});const y=T+c+.6,R=S+c+.6,U=h-(c+.6)*2;if(_==="plaza"){const N=T+h/2,O=S+h/2;x(N,O,13,13,64,5211865,"boss");for(let V=0;V<12;V++){const H=V/12*Math.PI*2+Math.PI/12;g(N+Math.cos(H)*9.6,O+Math.sin(H)*9.6,.9,V%2?"tree_pine":"tree_round")}for(let V=0;V<4;V++){const H=V/4*Math.PI*2;M("prop_bench",N+Math.cos(H)*8.6,O+Math.sin(H)*8.6,Math.atan2(Math.cos(H),Math.sin(H)))}}else if(_==="suburb"){const O=U/3;for(let V=0;V<3;V++)for(let H=0;H<3;H++){const $=y+V*O,G=R+H*O;if(e()<.8){const Q=3.8+e()*2,ct=3.8+e()*2,Mt=2.6+e()*1.8,Ot=$+O/2+(e()-.5)*(O-Q-.6),Zt=G+O/2+(e()-.5)*(O-ct-.6),Z={color:Yn(dr.roof,e),h:1.3+e()*.9,alongX:Q>=ct};if(x(Ot,Zt,Q,ct,Mt,Yn(dr.suburb,e),"house",Z),e()<.55){const ot=Ot<$+O/2?$+O-1.1:$+1.1,wt=Zt<G+O/2?G+O-1.1:G+1.1;g(ot,wt,.8,e()<.5?"tree_bush":"tree_round")}}else g($+O*.35,G+O*.4,1,e()<.35?"tree_pine":"tree_round"),e()<.6&&g($+O*.7,G+O*.65,.9,"tree_bush")}}else if(_==="mid"){const O=U/2;for(let V=0;V<2;V++)for(let H=0;H<2;H++){const $=y+V*O,G=R+H*O;if(e()<(n?.35:.2)){const Q=(O-1.6)/2;for(let ct=0;ct<2;ct++)x($+.6+Q/2+ct*(Q+.4),G+O/2,Q,O-2.4,4+e()*3,Yn(i.mid,e),"shop")}else{const Q=7.2+e()*2.8,ct=7.2+e()*2.8;x($+O/2,G+O/2,Q,ct,(n?9:6)+e()*9,Yn(i.mid,e),"apartment")}}}else if(_==="down")if(e()<(n?.45:.25)){const N=15+e()*3;x(T+h/2,S+h/2,N,N,(n?40:32)+e()*(n?20:14),Yn(i.down,e),"tower")}else{const O=U/2;for(let V=0;V<2;V++)for(let H=0;H<2;H++){const $=7.8+e()*2.6,G=7.8+e()*2.6;x(y+V*O+O/2,R+H*O+O/2,$,G,(n?18:14)+e()*(n?22:18),Yn(i.down,e),"office")}}else if(_==="harbor")if(v%3===1)for(let N=0;N<2;N++)for(let O=0;O<2;O++)M("prop_fueltank",y+U*(.26+N*.48),R+U*(.26+O*.48),e()*6.28);else for(let N=0;N<3;N++)for(let O=0;O<4;O++){if(e()<.15)continue;const V=y+3.6+N*7.2,H=R+2.2+O*5.6,$=1+Math.floor(e()*3);for(let G=0;G<$;G++)d.push({type:"prop_container",x:V,z:H,y:G*2.6,s:1,rot:0,color:Yn(oM,e)})}else{const N=10+Math.floor(e()*8);for(let H=0;H<N;H++){const $=y+1+e()*(U-2),G=R+1+e()*(U-2),Q=$-(T+h/2),ct=G-(S+h/2);Q*Q+ct*ct<36||g($,G,1.1,e()<.4?"tree_pine":"tree_round")}x(y+2,R+2,2.4,2.4,2.4,Yn(i.mid,e),"kiosk");const O=T+h/2,V=S+h/2;for(let H=0;H<4;H++){const $=H/4*Math.PI*2+Math.PI/4;M("prop_bench",O+Math.cos($)*5.2,V+Math.sin($)*5.2,Math.atan2(-Math.cos($),-Math.sin($)))}}if(_!=="plaza"){const N=c*.5;M("prop_lamp",T+1.2,S+N,p(0,-1)),M("prop_lamp",T+h-1.2,S+h-N,p(0,1)),M("prop_lamp",T+N,S+h-1.2,p(-1,0)),M("prop_lamp",T+h-N,S+1.2,p(1,0)),(_==="mid"||_==="down")&&(M("prop_lamp",T+h/2,S+N,p(0,-1)),M("prop_lamp",T+h/2,S+h-N,p(0,1)));const O=Math.floor(e()*4),V=(e()<.5?.3:.7)*h,H=[[T+V,S+N],[T+V,S+h-N],[T+N,S+V],[T+h-N,S+V]][O];if(e()<.75&&M("prop_hydrant",H[0],H[1],e()*6.28),e()<.7){const $=(O+1+Math.floor(e()*3))%4,G=(_==="mid"||_==="down"?.62:.5)*h,Q=[[T+G,S+N],[T+G,S+h-N],[T+N,S+G],[T+h-N,S+G]][$];M("prop_bin",Q[0],Q[1],0)}if((_==="mid"||_==="down")&&e()<.45){const $=Math.floor(e()*4);for(let G=0;G<3;G++){const Q=.42*h-G*.78,ct=[[T+Q,S+N],[T+Q,S+h-N],[T+N,S+Q],[T+h-N,S+Q]][$];M("prop_barrel",ct[0],ct[1],e()*6.28)}}}if(_==="suburb"||_==="park")for(let N=1;N<5;N++){const O=T+h/5*N;e()<.45&&g(O,S+c*.5,.75),e()<.45&&g(O,S+h-c*.5,.75);const V=S+h/5*N;e()<.45&&g(T+c*.5,V,.75),e()<.45&&g(T+h-c*.5,V,.75)}}if(!n){const v={x:Vt.cell*.5+9,z:a-3-12.5,w:4.2,d:4.2},I=(T,S)=>Math.abs(T.x-v.x)<v.w/2+(T.w||0)/2+S&&Math.abs(T.z-v.z)<v.d/2+(T.d||0)/2+S;for(let T=f.length-1;T>=0;T--)I(f[T],1.2)&&f.splice(T,1);for(let T=d.length-1;T>=0;T--)I(d[T],1.4)&&d.splice(T,1);f.push({x:v.x,z:v.z,w:v.w,d:v.d,h:14,color:10504758,kind:"landmark",roof:null,hp:15,neon:!1})}const b=[];for(let v=0;v<=s;v++){const I=-a+v*o;for(const T of["x","z"])for(const S of[1,-1]){const E=e()<.5?2:1;for(let _=0;_<E;_++){const y=e();let R="car_sedan";for(const[U,N]of aM)if(y<N){R=U;break}b.push({type:R,axis:T,dir:S,line:I+S*2.1*(T==="x"?1:-1),t:-a+e()*a*2,speed:R==="car_bus"?4+e()*2:5+e()*4,color:Yn(dr.car,e)})}}}return{buildings:f,trees:d,cars:b,lots:m}}const Zo={uBall:{value:new L(0,0,-1e3)},uHole:{value:0},uBack:{value:1}},hM=`
uniform vec3 uBall;
uniform float uHole;
uniform float uBack;
`,uM=`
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
`;function kd(r){Object.assign(r.uniforms,Zo),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+hM).replace("#include <clipping_planes_fragment>",uM)}function Fd(r,t){const e=(Math.sin(t*91.7+13.1)*43758.5453%1+1)%1;switch(r.kind){case"house":return{style:0,store:!1};case"shop":return{style:0,store:!0};case"kiosk":return{style:0,store:!0};case"apartment":return{style:3,store:e<(r.neon?.8:.5)};case"office":return{style:e<(r.neon?.5:.3)?2:1,store:r.neon?e>.25:e>.6};case"landmark":return{style:4,store:!1};default:return{style:2,store:!1}}}const Ps=1.7,Yc=r=>r>9?2.2:1.9,fM=r=>Math.max(1,Math.floor((r-1.35)/Yc(r))),wr=r=>Math.max(1,Math.floor((r-.5)/Ps)),sl=(r,t)=>(r-wr(r)*Ps)/2+(t+.5)*Ps,dM=r=>Math.min(.9+Yc(r),r-.15),Ju=`
varying vec3 vBLocal;
varying vec3 vBSize;
varying vec3 vBNormal;
flat varying vec2 vBSeed;
varying float vDmg;
flat varying float vStyle;
`,pM=`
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
`,mM=`
float bBand(float x, float a, float b, float d) {
  return clamp(smoothstep(a - d, a + d, x) - smoothstep(b - d, b + d, x), 0.0, 1.0);
}
// 贴近整数位置的细线（窗棂、竖梃、楼层线），w 为半宽
float bLine(float x, float w, float d) {
  float e = abs(fract(x + 0.5) - 0.5);
  return 1.0 - smoothstep(w - d, w + d, e);
}
float bHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
`,gM=`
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
`;function xM(){const r=[-.5,0,-.5],t=[.5,0,-.5],e=[-.5,0,.5],n=[.5,0,.5],i=[-.5,1,0],s=[.5,1,0],o=[r,s,t,r,i,s,e,n,s,e,s,i,r,e,i,t,s,n],a=new Float32Array(o.flat()),l=new we;return l.setAttribute("position",new xe(a,3)),l.computeVertexNormals(),l}const di=new lt,ms=new Tt,rl=new Ie,ol=new L,Uo=new L,vM=new L(0,1,0),al=new Tt,Qu=new Tt,_M=new Tt,tf=new L;class yM{constructor(t,e=600){this.max=e;const n=new qe(1,1,1);n.translate(0,.5,0),this.dmg=new nn(new Float32Array(e),1),this.dmg.setUsage(xn),n.setAttribute("aDmg",this.dmg),this.style=new nn(new Float32Array(e),1),n.setAttribute("aStyle",this.style),this.uBall=Zo.uBall,this.uHole=Zo.uHole,this.uBack=Zo.uBack;const i=new Ze({color:16777215});i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aDmg;
attribute float aStyle;
`+Ju).replace("#include <begin_vertex>",pM),Object.assign(s.uniforms,{uNight:Ae.uNight,uLitFrac:Ae.uLitFrac,uGlassDim:Ae.uGlassDim,uReflLow:Ae.uReflLow,uReflTop:Ae.uReflTop}),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;
uniform float uLitFrac;
uniform float uGlassDim;
uniform vec3 uReflLow;
uniform vec3 uReflTop;
`+Ju+mM).replace("#include <color_fragment>",gM).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += bEm * uNight * 1.25 + bRefl;`),kd(s)},this.mesh=new Be(n,i,e),this.mesh.instanceMatrix.setUsage(xn),this.mesh.instanceColor=new nn(new Float32Array(e*3),3),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh),this.roofs=new Be(xM(),new Ze({color:16777215}),e),this.roofs.instanceMatrix.setUsage(xn),this.roofs.instanceColor=new nn(new Float32Array(e*3),3),this.roofs.castShadow=this.roofs.receiveShadow=!0,this.roofs.frustumCulled=!1,this.roofs.count=0,t.add(this.roofs),this.list=[],this.fx=new Set,this.falling=new Set,this.rising=new Set,this.onRise=null,this.onImpact=null,this.onHide=null,this.onFall=null,this.onShake=null}build(t){this.list=t,this.fx.clear(),this.falling.clear(),this.rising.clear();let e=0;t.forEach((n,i)=>{n.idx=i,n.alive=!0,n.fall=null,n.rise=null,n.hpLeft=n.hp,n.shake=0,n.flash=0;const s=Fd(n,i);n.style=s.style,n.store=s.store,this.style.array[i]=s.style+(s.store?.5:0),di.setHex(n.color),n.lin=[di.r,di.g,di.b],this.dmg.array[i]=0,this.writeMatrix(n),this.writeColor(n),n.roof?(n.roofIdx=e++,di.setHex(n.roof.color),this.roofs.instanceColor.setXYZ(n.roofIdx,di.r,di.g,di.b),this.writeRoof(n)):n.roofIdx=-1}),this.style.needsUpdate=!0,this.mesh.count=t.length,this.roofs.count=e,this.flush()}writeMatrix(t,e=0,n=0,i=0){const s=this.mesh.instanceMatrix.array,o=t.idx*16,a=t.alive&&!t.proxy?1:0;s.fill(0,o,o+16),s[o]=t.w*a,s[o+5]=t.h*a,s[o+10]=t.d*a,s[o+12]=t.x+e,s[o+13]=t.alive?i:-50,s[o+14]=t.z+n,s[o+15]=1}writeRoof(t,e=0,n=0,i=0){if(!(t.roofIdx<0)){if(!t.alive)ms.makeScale(0,0,0);else{const s=t.roof;ol.set(t.x+e,t.h+i,t.z+n),rl.setFromAxisAngle(vM,s.alongX?0:Math.PI/2),s.alongX?Uo.set(t.w+.5,s.h,t.d+.5):Uo.set(t.d+.5,s.h,t.w+.5),ms.compose(ol,rl,Uo)}this.roofs.setMatrixAt(t.roofIdx,ms)}}writeColor(t){const e=t.flash,n=t.lin;this.mesh.instanceColor.setXYZ(t.idx,n[0]+(1-n[0])*e,n[1]+(1-n[1])*e,n[2]+(1-n[2])*e)}hit(t,e){t.hpLeft-=e,t.shake=1,t.flash=.85,this.dmg.array[t.idx]=Math.min(1,1-t.hpLeft/t.hp),this.dmg.needsUpdate=!0,this.fx.add(t)}destroy(t){t.alive=!1,t.shake=0,t.flash=0,this.fx.delete(t),this.rising.delete(t),t.rise=null,this.writeMatrix(t),this.writeRoof(t),this.onHide&&this.onHide(t),this.flush()}startFall(t,e,n){t.alive=!1,t.shake=0,t.flash=.6,this.fx.delete(t),this.rising.delete(t),t.rise=null,t.fall={t:0,T:.75+t.h*.012,dx:e,dz:n},this.falling.add(t),this.writeFall(t,0),this.flush()}rebuild(t,e=1.6){t.alive=!0,t.fall=null,t.hpLeft=t.hp,t.cool=0,t.shake=0,t.flash=0,this.fx.delete(t),this.dmg.array[t.idx]=0,this.dmg.needsUpdate=!0,t.rise={t:0,T:e,oy:0},this.rising.add(t),this.writeRise(t,0),this.flush()}writeRise(t,e){const i=-(1-(1-Math.pow(1-e,3)))*(t.h+.6);t.rise.oy=i,this.writeMatrix(t,0,0,i),this.writeRoof(t,0,0,i),this.onRise&&this.onRise(t,i)}writeFall(t,e){if(t.proxy)return;const n=t.fall,i=t.x+n.dx*(t.w/2),s=t.z+n.dz*(t.d/2);tf.set(n.dz,0,-n.dx),Qu.makeRotationAxis(tf,e),al.makeTranslation(i,0,s).multiply(Qu).multiply(_M.makeTranslation(-i,0,-s)),this.onFall&&this.onFall(t,al),ms.compose(ol.set(t.x,0,t.z),rl.identity(),Uo.set(t.w,t.h,t.d)),ms.premultiply(al),this.mesh.setMatrixAt(t.idx,ms);const o=t.lin,a=t.flash;this.mesh.instanceColor.setXYZ(t.idx,o[0]+(1-o[0])*a,o[1]+(1-o[1])*a,o[2]+(1-o[2])*a)}update(t){if(this.falling.size){for(const e of this.falling){const n=e.fall;n.t+=t,e.flash=Math.max(0,e.flash-t*3);const i=Math.min(1,n.t/n.T);this.writeFall(e,Math.PI/2*i*i),i>=1&&(this.falling.delete(e),e.fall=null,this.writeMatrix(e),this.onHide&&this.onHide(e),this.onImpact&&this.onImpact(e,n.dx,n.dz))}this.flush()}if(this.rising.size){for(const e of this.rising){const n=e.rise;n.t+=t;const i=Math.min(1,n.t/n.T);this.writeRise(e,i),i>=1&&(this.rising.delete(e),e.rise=null,this.writeMatrix(e),this.writeRoof(e),this.onShake&&this.onShake(e,0,0),e.flash=Math.max(e.flash,.55),e.shake=Math.max(e.shake,.7),this.fx.add(e))}this.flush()}if(this.fx.size){for(const e of this.fx){e.shake=Math.max(0,e.shake-t*4),e.flash=Math.max(0,e.flash-t*6);const n=e.shake*e.shake*Math.min(.5,.12+e.w*.02),i=(Math.random()-.5)*n,s=(Math.random()-.5)*n,o=e.rise?e.rise.oy:0;this.writeMatrix(e,i,s,o),this.writeRoof(e,i,s,o),this.writeColor(e),this.onShake&&!e.rise&&this.onShake(e,i,s),e.shake<=0&&e.flash<=0&&(this.writeMatrix(e,0,0,o),this.writeRoof(e,0,0,o),this.onShake&&!e.rise&&this.onShake(e,0,0),this.fx.delete(e))}this.flush()}}flush(){this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.roofs.instanceMatrix.needsUpdate=!0,this.roofs.instanceColor.needsUpdate=!0}}function jr(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new we;let c=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(const h in s){const u=ef(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const m=ef(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function ef(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new xe(o,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function nf(r,t){if(t===Np)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===sc||t===Jf){let e=r.getIndex();if(e===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=e.count-2,i=[];if(t===sc)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}class sf extends Qs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new TM(e)}),this.register(function(e){return new EM(e)}),this.register(function(e){return new UM(e)}),this.register(function(e){return new OM(e)}),this.register(function(e){return new kM(e)}),this.register(function(e){return new RM(e)}),this.register(function(e){return new CM(e)}),this.register(function(e){return new PM(e)}),this.register(function(e){return new LM(e)}),this.register(function(e){return new wM(e)}),this.register(function(e){return new IM(e)}),this.register(function(e){return new AM(e)}),this.register(function(e){return new NM(e)}),this.register(function(e){return new DM(e)}),this.register(function(e){return new bM(e)}),this.register(function(e){return new FM(e)}),this.register(function(e){return new zM(e)})}load(t,e,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Lr.extractUrlBase(t);o=Lr.resolveURL(c,this.path)}else o=Lr.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new Pd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===zd){try{o[Jt.KHR_BINARY_GLTF]=new BM(t)}catch(u){i&&i(u);return}s=JSON.parse(o[Jt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new QM(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Jt.KHR_MATERIALS_UNLIT:o[u]=new SM;break;case Jt.KHR_DRACO_MESH_COMPRESSION:o[u]=new HM(s,this.dracoLoader);break;case Jt.KHR_TEXTURE_TRANSFORM:o[u]=new GM;break;case Jt.KHR_MESH_QUANTIZATION:o[u]=new VM;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}}function MM(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}const Jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class bM{constructor(t){this.parser=t,this.name=Jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t];let c;const h=new lt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Je);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Id(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ld(h),c.distance=u;break;case"spot":c=new wy(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Zn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class SM{constructor(){this.name=Jt.KHR_MATERIALS_UNLIT}getMaterialType(){return ge}extendParams(t,e,n){const i=[];t.color=new lt(1,1,1),t.opacity=1;const s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Je),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Se))}return Promise.all(i)}}class wM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}}class TM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new it(a,a)}return Promise.all(s)}}class EM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class AM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class RM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];e.sheenColor=new lt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Je)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Se)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class CM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class PM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new lt().setRGB(a[0],a[1],a[2],Je),Promise.all(s)}}class LM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class IM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new lt().setRGB(a[0],a[1],a[2],Je),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Se)),Promise.all(s)}}class DM{constructor(t){this.parser=t,this.name=Jt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}}class NM{constructor(t){this.parser=t,this.name=Jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Fn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class UM{constructor(t){this.parser=t,this.name=Jt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}}class OM{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class kM{constructor(t){this.parser=t,this.name=Jt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;const o=s.extensions[e],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class FM{constructor(t){this.name=Jt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class zM{constructor(t){this.name=Jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==mn.TRIANGLES&&c.mode!==mn.TRIANGLE_STRIP&&c.mode!==mn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const m of u){const x=new Tt,g=new L,p=new Ie,M=new L(1,1,1),b=new Be(m.geometry,m.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,x.compose(g,p,M));for(const v in l)if(v==="_COLOR_0"){const I=l[v];b.instanceColor=new nn(I.array,I.itemSize,I.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);ye.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const zd="glTF",pr=12,rf={JSON:1313821514,BIN:5130562};class BM{constructor(t){this.name=Jt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,pr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==zd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-pr,s=new DataView(t,pr);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===rf.JSON){const c=new Uint8Array(t,pr+o,a);this.content=n.decode(c)}else if(l===rf.BIN){const c=pr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class HM{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=dc[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=dc[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[t.attributes[h]],d=Ls[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const m in d.attributes){const x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},a,c,Je,f)})})}}class GM{constructor(){this.name=Jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class VM{constructor(){this.name=Jt.KHR_MESH_QUANTIZATION}}class Bd extends Kr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,m=t*c,x=m-c,g=-2*d+3*f,p=d-f,M=1-g,b=p-f+u;for(let v=0;v!==a;v++){const I=o[x+v+a],T=o[x+v+l]*h,S=o[m+v+a],E=o[m+v]*h;s[v]=M*I+b*T+g*S+p*E}return s}}const WM=new Ie;class qM extends Bd{interpolate_(t,e,n,i){const s=super.interpolate_(t,e,n,i);return WM.fromArray(s).normalize().toArray(s),s}}const mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ls={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},of={9728:je,9729:cn,9984:Gf,9985:Wo,9986:Mr,9987:Jn},af={33071:Si,33648:ta,10497:ks},ll={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},XM={CUBICSPLINE:void 0,LINEAR:Fr,STEP:kr},cl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $M(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Wr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),r.DefaultMaterial}function Oi(r,t,e){for(const n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Zn(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function YM(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){const f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function KM(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jM(r){let t;const e=r.extensions&&r.extensions[Jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+hl(e.attributes):t=r.indices+":"+hl(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+hl(r.targets[n]);return t}function hl(r){let t="";const e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function pc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ZM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const JM=new Tt;class QM{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new MM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new My(this.options.manager):this.textureLoader=new Ay(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Oi(s,a,i),Zn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){const o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Jt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(Lr.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=ll[i.type],a=Ls[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new xe(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=ll[i.type],c=Ls[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(d&&d!==u){const p=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=e.cache.get(M);b||(x=new c(a,p*d,i.count*d/h),b=new M_(x,d/h),e.cache.add(M,b)),g=new kc(b,l,f%d/h,m)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),g=new xe(x,l,m);if(i.sparse!==void 0){const p=ll.SCALAR,M=Ls[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,I=new M(o[1],b,i.sparse.count*p),T=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new xe(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,E=I.length;S<E;S++){const _=I[S];if(g.setX(_,T[S*l]),l>=2&&g.setY(_,T[S*l+1]),l>=3&&g.setZ(_,T[S*l+2]),l>=4&&g.setW(_,T[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){const i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(s.samplers||{})[o.sampler]||{};return h.magFilter=of[f.magFilter]||cn,h.minFilter=of[f.minFilter]||Jn,h.wrapS=af[f.wrapS]||ks,h.wrapT=af[f.wrapT]||ks,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==je&&h.minFilter!==cn,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(x){const g=new Ce(x);g.needsUpdate=!0,f(g)}),e.load(Lr.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Zn(u,o),u.userData.mimeType=o.mimeType||ZM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Jt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Jt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[Jt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new _d,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new vd,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Wr}loadMaterial(t){const e=this,n=this.json,i=this.extensions,s=n.materials[t];let o;const a={},l=s.extensions||{},c=[];if(l[Jt.KHR_MATERIALS_UNLIT]){const u=i[Jt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{const u=s.pbrMetallicRoughness||{};if(a.color=new lt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Je),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Se)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=We);const h=s.alphaMode||cl.OPAQUE;if(h===cl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===cl.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ge&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new it(1,1),s.normalTexture.scale!==void 0)){const u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==ge&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ge){const u=s.emissiveFactor;a.emissive=new lt().setRGB(u[0],u[1],u[2],Je)}return s.emissiveTexture!==void 0&&o!==ge&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Se)),Promise.all(c).then(function(){const u=new o(a);return s.name&&(u.name=s.name),Zn(u,s),e.associations.set(u,{materials:t}),s.extensions&&Oi(i,u,s),u})}createUniqueName(t){const e=he.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return lf(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=jM(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Jt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=lf(new we,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?$M(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){const x=h[d],g=o[d];let p;const M=c[d];if(g.mode===mn.TRIANGLES||g.mode===mn.TRIANGLE_STRIP||g.mode===mn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new S_(x,M):new jt(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===mn.TRIANGLE_STRIP?p.geometry=nf(p.geometry,Jf):g.mode===mn.TRIANGLE_FAN&&(p.geometry=nf(p.geometry,sc));else if(g.mode===mn.LINES)p=new E_(x,M);else if(g.mode===mn.LINE_STRIP)p=new zc(x,M);else if(g.mode===mn.LINE_LOOP)p=new A_(x,M);else if(g.mode===mn.POINTS)p=new R_(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&KM(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Zn(p,s),g.extensions&&Oi(i,p,g),e.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&Oi(i,u[0],s),u[0];const f=new ze;s.extensions&&Oi(i,f,s),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ye(am.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new ua(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Zn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const f=new Tt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Fc(a,l)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],m=i.samplers[d.sampler],x=d.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,M=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let M=0,b=f.length;M<b;M++){const v=f[M],I=d[M],T=m[M],S=x[M],E=g[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const _=n._createAnimationTracks(v,I,T,S,E);if(_)for(let y=0;y<_.length;y++)p.push(_[y])}return new py(s,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,JM)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new gd:c.length>1?h=new ze:c.length===1?h=c[0]:h=new ye,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Zn(h,s),s.extensions&&Oi(n,h,s),s.matrix!==void 0){const u=new Tt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,s=new ze;n.name&&(s.name=i.createUniqueName(n.name)),Zn(s,n),n.extensions&&Oi(e,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof Ln||f instanceof Ce)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){const o=[],a=t.name?t.name:t.uuid,l=[];pi[s.path]===pi.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(pi[s.path]){case pi.weights:c=Vs;break;case pi.rotation:c=Ws;break;case pi.position:case pi.scale:c=qs;break;default:switch(n.itemSize){case 1:c=Vs;break;case 2:case 3:default:c=qs;break}break}const h=i.interpolation!==void 0?XM[i.interpolation]:Fr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){const m=new c(l[f]+"."+pi[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=pc(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ws?qM:Bd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function t1(r,t,e){const n=t.attributes,i=new si;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){const h=pc(Ls[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=t.targets;if(s!==void 0){const a=new L,l=new L;for(let c=0,h=s.length;c<h;c++){const u=s[c];if(u.POSITION!==void 0){const f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const x=pc(Ls[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new On;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function lf(r,t,e){const n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=dc[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){const o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return te.workingColorSpace!==Je&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${te.workingColorSpace}" not supported.`),Zn(r,t),t1(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?YM(r,t.targets,e):r})}const e1=["car_sedan","car_compact","car_taxi","car_police","car_van","car_bus","car_tanker","tree_round","tree_pine","tree_bush","prop_lamp","prop_hydrant","prop_bench","prop_bin","prop_barrel","enemy_tank","dec_balcony","dec_awning","dec_sign","dec_ac","dec_tank","dec_antenna","dec_hut","dec_billboard","dec_dish","dec_solar","dec_chimney","dec_porch","boss_tower","neon_spire","prop_container","prop_fueltank","enemy_heli","enemy_heli_rotor","boss_icecream","boss_blimp",...["mon_","mg_","vt_","tt_"].flatMap(r=>["body","head","jaw","arm_l","arm_r","leg_l","leg_r","shin_l","shin_r","foot_l","foot_r","tail1","tail2","tail3"].map(t=>r+t))];async function n1(r){let t;if(/\.b64\.json(\?|$)/.test(r)){const n=await fetch(r);if(!n.ok)throw new Error("kit "+n.status);const i=(await n.json()).glb,s=Uint8Array.from(atob(i),o=>o.charCodeAt(0));t=await new sf().parseAsync(s.buffer,"")}else t=await new sf().loadAsync(r);const e={__pivots:{}};t.scene.updateMatrixWorld(!0);for(const n of e1){const i=t.scene.getObjectByName(n);i&&(e[n]=s1(i),/^(mon|mg|vt|tt)_/.test(n)&&(e.__pivots[n]=new L().setFromMatrixPosition(i.matrixWorld)))}return e}const i1=new Tt;function s1(r){r.updateMatrixWorld(!0);const t=new Tt().copy(r.matrixWorld).invert(),e=[];r.traverse(i=>{if(!i.isMesh)return;const s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();for(const u of Object.keys(s.attributes))u!=="position"&&u!=="normal"&&s.deleteAttribute(u);s.applyMatrix4(i1.multiplyMatrices(t,i.matrixWorld));const o=i.material,a=o.color||new lt(1,1,1),l=(o.name||"").startsWith("tint")?1:0,c=o.emissive?o.emissive.r+o.emissive.g+o.emissive.b:0;let h=(o.name||"").startsWith("siren")?2:c>.01?1:0;h===1&&l&&(h=Math.min(1,c/3*(o.emissiveIntensity||1))),Kc(s,a.r,a.g,a.b,l,h),e.push(s)});const n=jr(e);return n.computeBoundingBox(),n.computeBoundingSphere(),n}function Kc(r,t,e,n,i=0,s=0){const o=r.attributes.position.count,a=new Float32Array(o*3),l=new Float32Array(o).fill(i),c=new Float32Array(o).fill(s);for(let h=0;h<o;h++)a[h*3]=t,a[h*3+1]=e,a[h*3+2]=n;return r.setAttribute("color",new xe(a,3)),r.setAttribute("aTint",new xe(l,1)),r.setAttribute("aGlow",new xe(c,1)),r}function cf(){const r=new Ze({vertexColors:!0,flatShading:!0});return r.onBeforeCompile=t=>{Object.assign(t.uniforms,{uTime:Ae.uTime,uGlow:Ae.uGlow}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += diffuseColor.rgb * min(vGlow, 1.0) * glowK * uGlow * 0.9;`),kd(t)},r}const Nr=new Set;class Hd extends Be{constructor(t,e,n){super(t,e,n),this.frustumCulled=!1,this.slot=new Int32Array(n);for(let i=0;i<n;i++)this.slot[i]=i;this.tmpM=new Float32Array(n*16),this.tmpC=new Float32Array(n*3),this.tmpS=new Int32Array(n),this.cullDirty=!0,Nr.add(this)}get count(){return this._drawn}set count(t){if(this._total=t,this._drawn=t,this.slot)for(let e=0;e<this.slot.length;e++)this.slot[e]=e;this.cullDirty=!0}get total(){return this._total}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,(this.slot?this.slot[t]:t)*16),this.cullDirty=!0}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,this.slot[t]*16)}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,this.slot[t]*3)}getColorAt(t,e){return e.fromArray(this.instanceColor.array,this.slot[t]*3)}cull(t,e,n,i){const s=this._total,o=this.instanceMatrix.array,a=this.instanceColor?this.instanceColor.array:null,l=this.tmpM,c=this.tmpC,h=this.slot;let u=0,f=s-1;for(let d=0;d<s;d++){const m=h[d],x=m*16,g=o[x+12],p=o[x+14],b=(o[x]!==0||o[x+1]!==0||o[x+2]!==0)&&g>=t&&g<=e&&p>=n&&p<=i?u++:f--;this.tmpS[d]=b,l.set(o.subarray(x,x+16),b*16),a&&c.set(a.subarray(m*3,m*3+3),b*3)}o.set(l.subarray(0,s*16)),a&&a.set(c.subarray(0,s*3)),h.set(this.tmpS.subarray(0,s)),this._drawn=u,this.instanceMatrix.needsUpdate=!0,a&&(this.instanceColor.needsUpdate=!0),this.cullDirty=!1}dispose(){return Nr.delete(this),super.dispose()}}const mr=new L,r1=[[-1,-1],[1,-1],[-1,1],[1,1]];function o1(r,t,e){r.updateMatrixWorld();const n=r.position;let i=n.x,s=n.x,o=n.z,a=n.z;for(const[l,c]of r1){mr.set(l,c,.5).unproject(r).sub(n).normalize();const h=mr.y<-1e-4?Math.min(t,-n.y/mr.y):t,u=n.x+mr.x*h,f=n.z+mr.z*h;u<i&&(i=u),u>s&&(s=u),f<o&&(o=f),f>a&&(a=f)}return e[0]=i,e[1]=s,e[2]=o,e[3]=a,e}const Oo=8,ko=15,gs=6,a1=[0,0,0,0];class l1{constructor(){this.used=null,this.on=!0}update(t,e,n){const i=o1(t,e,a1),s=Math.hypot(n.x,n.z)||1,o=n.x/s,a=n.z/s;i[0]-=Oo+Math.max(0,-o)*ko,i[1]+=Oo+Math.max(0,o)*ko,i[2]-=Oo+Math.max(0,-a)*ko,i[3]+=Oo+Math.max(0,a)*ko,this.on||(i[0]=i[2]=-1e9,i[1]=i[3]=1e9);let l=this.used;const c=!l||i[0]<l[0]||i[1]>l[1]||i[2]<l[2]||i[3]>l[3],h=l&&(l[1]-l[0])*(l[3]-l[2])>1.6*(i[1]-i[0]+2*gs)*(i[3]-i[2]+2*gs),u=c||h;u&&(l=this.used=[i[0]-gs,i[1]+gs,i[2]-gs,i[3]+gs]);for(const f of Nr)!f.parent||!u&&!f.cullDirty||f.cull(l[0],l[1],l[2],l[3])}stats(){let t=0,e=0,n=0,i=0;for(const s of Nr){if(!s.parent||!s.visible)continue;const o=s.geometry,a=(o.index?o.index.count:o.attributes.position.count)/3;t+=s.count,e+=s.total,n+=a*s.count,i+=a*s.total}return{inst:t,instAll:e,tri:Math.round(n),triAll:Math.round(i),meshes:Nr.size}}}const c1={tree_round:{r:.6,hp:3,value:3},tree_pine:{r:.55,hp:3,value:3},tree_bush:{r:.55,hp:2,value:2},prop_lamp:{r:.22,hp:2,value:3},prop_hydrant:{r:.28,hp:2,value:4},prop_bench:{r:.7,hp:2,value:2},prop_bin:{r:.32,hp:2,value:2},prop_barrel:{r:.42,hp:2,value:6,boom:{r:6.5,power:140}},prop_container:{r:2.1,hp:8,value:14},prop_fueltank:{r:2.4,hp:14,value:40,boom:{r:12,power:420}}},Gd={car_sedan:{hl:.62,hw:.62,hp:4,value:6},car_compact:{hl:.45,hw:.58,hp:4,value:5},car_taxi:{hl:.62,hw:.62,hp:4,value:8},car_police:{hl:.62,hw:.62,hp:5,value:12},car_van:{hl:.72,hw:.66,hp:6,value:9},car_bus:{hl:1.97,hw:.76,hp:10,value:18},car_tanker:{hl:1.95,hw:.8,hp:8,value:30,boom:{r:11,power:380}}};function qr(r,t,e=0,n=0){const i=r.index?r.toNonIndexed():r;for(const o of Object.keys(i.attributes))o!=="position"&&o!=="normal"&&i.deleteAttribute(o);const s=new lt(t);return Kc(i,s.r,s.g,s.b,e,n)}function h1(){const r=new Ri(.16,.24,1.2,6).translate(0,.6,0),t=new $r(1,0).translate(0,1.8,0);return jr([qr(r,9067067),qr(t,7127626,1)])}function ki(r=2.2){const t=new qe(r,.62,1.12).translate(0,.5,0),e=new qe(r*.55,.5,.98).translate(-.15,1.05,0);return jr([qr(t,16777215,1),qr(e,3820124)])}function mi(r,t,e=.3){return qr(new qe(e,r,e).translate(0,r/2,0),t)}function u1(r){const t=r||{},e=t.tree_round||h1(),n=t.car_sedan||ki();return{tree_round:e,tree_pine:t.tree_pine||e,tree_bush:t.tree_bush||e,prop_lamp:t.prop_lamp||mi(3.4,4014928,.15),prop_hydrant:t.prop_hydrant||mi(.75,14891822),prop_bench:t.prop_bench||mi(.6,13208139,.8),prop_bin:t.prop_bin||mi(.8,3116891,.5),car_sedan:n,car_compact:t.car_compact||n,car_taxi:t.car_taxi||n,car_police:t.car_police||n,car_van:t.car_van||n,car_bus:t.car_bus||ki(5.2),car_tanker:t.car_tanker||ki(5.2),prop_barrel:t.prop_barrel||mi(.9,14034984,.7),prop_container:t.prop_container||mi(2.6,14240314,2.4),prop_fueltank:t.prop_fueltank||mi(3.4,15330801,4.4),neon_spire:t.neon_spire||null,enemy_heli:t.enemy_heli||ki(4.4),enemy_heli_rotor:t.enemy_heli_rotor||mi(.1,2303532,8),enemy_tank:t.enemy_tank||ki(4.4),boss_tower:t.boss_tower||null,boss_icecream:t.boss_icecream||ki(7.2),boss_blimp:t.boss_blimp||ki(10),...Object.fromEntries(Object.entries(t).filter(([i])=>i.startsWith("dec_")))}}const Is=new Tt,sa=new Ie,ra=new L,oa=new L,Ti=new lt,f1=new lt,Vd=new L(0,1,0),Wd=new Tt().makeScale(0,0,0),ul=[[1,1,1],[.8,1.05,.75],[1.15,1.05,.6],[.9,.95,1],[1.25,.85,.5]];class qd{constructor(t,e,n,i){this.scene=t,this.material=e,this.geos=n,this.dynamic=i,this.meshes={}}prepare(t){const e={};for(const i of t)e[i.type]=(e[i.type]||0)+1;for(const i of Object.keys(this.meshes))e[i]||(this.meshes[i].count=0);for(const[i,s]of Object.entries(e)){let o=this.meshes[i];(!o||o.userData.cap<s)&&(o&&(this.scene.remove(o),o.dispose()),o=new Hd(this.geos[i],this.material,s),this.dynamic&&o.instanceMatrix.setUsage(xn),o.instanceColor=new nn(new Float32Array(s*3).fill(1),3),o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1,o.userData.cap=s,this.scene.add(o),this.meshes[i]=o),o.count=s}const n={};for(const i of t)i.li=n[i.type]=(n[i.type]??-1)+1}color(t,e,n,i){this.meshes[t.type].setColorAt(t.li,f1.setRGB(e,n,i))}flush(t=!1){for(const e of Object.values(this.meshes))e.instanceMatrix.needsUpdate=!0,t&&(e.instanceColor.needsUpdate=!0)}}class hf extends qd{constructor(t,e,n){super(t,e,n,!1),this.list=[]}build(t){this.list=t,this.prepare(t),t.forEach((e,n)=>{if(e.alive=!0,e.color!=null)Ti.setHex(e.color),this.color(e,Ti.r,Ti.g,Ti.b);else{const i=e.type.startsWith("tree")?ul[n%ul.length]:ul[0];this.color(e,i[0],i[1],i[2])}this.write(e)}),this.flush(!0)}write(t){t.alive?(ra.set(t.x,t.y||0,t.z),sa.setFromAxisAngle(Vd,t.rot||0),oa.setScalar(t.s||1),Is.compose(ra,sa,oa)):Is.copy(Wd),this.meshes[t.type].setMatrixAt(t.li,Is)}destroy(t){t.alive=!1,this.write(t),this.meshes[t.type].instanceMatrix.needsUpdate=!0}}class d1 extends qd{constructor(t,e,n){super(t,e,n,!0),this.list=[]}build(t){this.list=t.map((e,n)=>({...e,...Gd[e.type],idx:n,alive:!0,cool:0,x:0,z:0})),this.prepare(this.list);for(const e of this.list)Ti.setHex(e.color),this.color(e,Ti.r,Ti.g,Ti.b),this.place(e);this.flush(!0)}place(t){t.axis==="x"?(t.x=t.t,t.z=t.line):(t.x=t.line,t.z=t.t),t.yaw=t.axis==="x"?t.dir>0?0:Math.PI:t.dir>0?-Math.PI/2:Math.PI/2,t.alive?(ra.set(t.x,0,t.z),sa.setFromAxisAngle(Vd,t.yaw),oa.setScalar(1),Is.compose(ra,sa,oa)):Is.copy(Wd),this.meshes[t.type].setMatrixAt(t.li,Is)}update(t){const e=Vt.half+6;for(const n of this.list)n.alive&&(n.t+=n.dir*n.speed*t,n.t>e&&(n.t=-e),n.t<-e&&(n.t=e),this.place(n));this.flush()}destroy(t){t.alive=!1,this.place(t),this.meshes[t.type].instanceMatrix.needsUpdate=!0}}const Xd=["dec_balcony","dec_awning","dec_sign","dec_ac","dec_tank","dec_antenna","dec_hut","dec_billboard","dec_dish","dec_solar","dec_chimney","dec_porch"],p1=[...Xd,"dec_acw"];function uf(r,t,e,n,i,s,o){const a=new qe(r,t,e).translate(n,i,s).toNonIndexed();a.deleteAttribute("uv");const l=new lt(o);return Kc(a,l.r,l.g,l.b)}function m1(){return jr([uf(.56,.38,.4,0,.19,0,13225686),uf(.3,.26,.02,.09,.19,.205,4870236)])}const As=[{nx:0,nz:1,yaw:0},{nx:1,nz:0,yaw:Math.PI/2},{nx:0,nz:-1,yaw:Math.PI},{nx:-1,nz:0,yaw:-Math.PI/2}],ff=[14240314,3116907,3108787,15245882,9064376,15789284,14707338],df=[16732013,4182217,16761405,7310591,16747069,11824127,6283402],pf=[15222906,3983592,15253568,7266400,15239736,11565800,15751740],g1={dec_balcony:[14209736,4014928],dec_awning:[null],dec_sign:[2829619,null],dec_ac:[13225686,4870236],dec_tank:[9067067,4864554],dec_antenna:[4014928],dec_hut:[12433067],dec_billboard:[2829619,null],dec_dish:[15265008],dec_solar:[2373212],dec_chimney:[10177082],dec_porch:[15921128,3882824],dec_acw:[13225686]},x1=new Set(["dec_dish","dec_sign","dec_acw"]),v1=new Tt().makeScale(0,0,0),_1=new L(0,1,0),gi=new Tt,y1=new Tt,M1=new Ie,b1=new L,S1=new L,gr=new lt,xs=(r,t)=>t.nx?r.d:r.w;function mf(r,t,e,n){return t.nz?[r.x-r.w/2+e,r.z+t.nz*(r.d/2+n)]:[r.x+t.nx*(r.w/2+n),r.z-r.d/2+e]}function w1(r){const{half:t,cell:e}=Vt,n=-t+Math.floor((r.x+t)/e)*e+e/2,i=-t+Math.floor((r.z+t)/e)*e+e/2,s=r.x-n,o=r.z-i,a=s>=0?As[1]:As[3],l=o>=0?As[0]:As[2];return Math.abs(s)>Math.abs(o)?[a,l]:[l,a]}function T1(r,t){const e=[],n=(i,s,o)=>e.every(a=>(a[0]-i)**2+(a[1]-s)**2>(a[2]+o)**2);return{reserve(i,s,o){e.push([i,s,o])},take(i,s=16){const o=r.w/2-.5-i,a=r.d/2-.5-i;if(o<0||a<0)return null;for(let l=0;l<s;l++){const c=r.x+(t()*2-1)*o,h=r.z+(t()*2-1)*a;if(n(c,h,i))return e.push([c,h,i]),[c,h]}return null}}}class E1{constructor(t,e,n,i,s=!1){var l,c;if(this.meshes={},this.byB=[],this.count=0,!Xd.every(h=>n[h]))return;n={...n,dec_acw:m1()},this.acwGeo=n.dec_acw,this.scene=t;const o=[];i.forEach((h,u)=>{if(h.kind==="boss")return;const f=[];this.plan(h,u,$c(5e3+u*7919),f,s);for(const d of f)d.b=u;o.push(...f)});const a={};for(const h of o)a[h.type]=(a[h.type]||0)+1;for(const h of p1){const u=a[h]||0;if(!u)continue;const f=new Hd(n[h],e,u);f.instanceMatrix.setUsage(xn),f.instanceColor=new nn(new Float32Array(u*3).fill(1),3),f.castShadow=!x1.has(h)&&!(s&&h==="dec_balcony"),f.receiveShadow=!0,f.frustumCulled=!1,f.userData.next=0,t.add(f),this.meshes[h]=f}for(const h of o){const u=this.meshes[h.type],f=u.userData.next++,d=new Tt().compose(b1.set(h.x,h.y,h.z),M1.setFromAxisAngle(_1,h.yaw),S1.set(h.sx,h.sy,h.sz));h.color!=null&&u.setColorAt(f,gr.setHex(h.color)),((l=this.byB)[c=h.b]||(l[c]=[])).push({m:u,li:f,M:d,type:h.type,color:h.color,s:h.sx*h.sy*h.sz})}this.count=o.length;for(const h of Object.values(this.meshes))h.instanceColor.needsUpdate=!0}plan(t,e,n,i,s){const o=(S,E,_,y,R=0,U=1,N=U,O=U,V=null)=>i.push({type:S,x:E,y:_,z:y,yaw:R,sx:U,sy:N,sz:O,color:V}),a=(S,E,_,y,R=0,U=1,N=U,O=U,V=null)=>{const[H,$]=mf(t,E,_,R);o(S,H,y,$,E.yaw,U,N,O,V)},l=()=>Math.floor(n()*4)*(Math.PI/2),{style:c,store:h}=Fd(t,e),[u,f]=w1(t),d=t.h,m=Yc(d),x=fM(d),g=T1(t,n),p=ff[Math.floor(n()*ff.length)],M=S=>{const E=dM(d),_=E-.78;for(const R of[u,f]){const U=xs(t,R);if(!(U<2))if(S){const N=wr(U);for(let O=0;O<N;O++)a("dec_awning",R,sl(U,O),_+.02,0,Ps*.82,.9,.9,p)}else a("dec_awning",R,U/2,_+.02,0,Math.min(U-.7,7),1,1,p)}const y=xs(t,u);a("dec_sign",u,y/2,(_+.12+E-.08)/2,0,Math.min(y*.5,3.6),.95,1,pf[Math.floor(n()*pf.length)])},b=(S,E)=>{if(s)return;const _=xs(t,S),y=wr(_);for(let R=1;R<x;R++)for(let U=0;U<y;U++){if(n()>E)continue;const N=.9+R*m+(c===3?.09:.02)*m;a("dec_acw",S,sl(_,U)+(n()<.5?-.32:.32),N,.2)}},v=S=>{const E=xs(t,S),_=wr(E),y=_<=2||n()<.3,R=n()<.5?0:1;for(let U=0;U<_;U++)if(!(!y&&U%2!==R))for(let N=1;N<x;N++)a("dec_balcony",S,sl(E,U),.9+N*m+.12*m,0)},I=(S,E)=>{const _=xs(t,S);if(_<4.6*E)return;const[y,R]=mf(t,S,_/2,-1);g.reserve(y,R,2.3*E),o("dec_billboard",y,d,R,S.yaw,E,E,E,df[Math.floor(n()*df.length)])},T=(S,E,_=1,y=l())=>{const R=g.take(E*_);R&&o(S,R[0],d,R[1],y,_)};switch(t.kind){case"house":{const S=xs(t,u),E=wr(S),_=E>=2?(S-E*Ps)/2+Math.floor(E/2)*Ps:S/2;if(a("dec_porch",u,_,0,0),t.roof&&n()<.75){const y=t.roof,R=(n()<.5?-1:1)*.28,U=(n()<.5?-1:1)*.45,N=d+y.h*(1-Math.abs(U))-.35;y.alongX?o("dec_chimney",t.x+R*t.w,N,t.z+U*(t.d+.5)/2):o("dec_chimney",t.x+U*(t.w+.5)/2,N,t.z+R*t.d)}break}case"kiosk":M(!1);break;case"shop":M(!1),n()<.4&&I(u,.8);for(let S=0,E=1+Math.floor(n()*2);S<E;S++)T("dec_ac",.8,.9+n()*.2);n()<.35&&T("dec_dish",.6),b(u,.3);break;case"apartment":{h&&M(!0);const S=As.filter(_=>_!==u&&_!==f),E=new Set;if(n()<.85&&E.add(u),n()<.6&&E.add(f),!s)for(const _ of S)n()<.3&&E.add(_);for(const _ of As)E.has(_)?v(_):b(_,.2);n()<.55&&T("dec_tank",1,.9+n()*.3),n()<.35&&T("dec_hut",1.3);for(let _=0,y=1+Math.floor(n()*3);_<y;_++)T("dec_ac",.8,.9+n()*.25);!s&&n()<.35&&T("dec_dish",.6,1,Math.atan2(u.nx,u.nz)+(n()-.5)),!s&&n()<.25&&T("dec_solar",1.25),n()<.15&&T("dec_antenna",.5);break}case"office":{h&&M(n()<.5),(t.neon?n()<.7:d<24&&n()<.3)&&I(u,1),n()<.75&&T("dec_hut",1.3,1+n()*.3);for(let S=0,E=2+Math.floor(n()*3);S<E;S++)T("dec_ac",.8,1+n()*.3);c===1&&n()<.3&&T("dec_tank",1,1+n()*.2),n()<.35&&T("dec_antenna",.5,1+n()*.4),!s&&n()<.2&&T("dec_solar",1.25);break}case"tower":{T("dec_hut",1.3,1.5);const S=n()<.5?2:1;for(let E=0;E<S;E++)T("dec_antenna",.5,1.8+n()*.6);for(let E=0,_=3+Math.floor(n()*3);E<_;E++)T("dec_ac",.8,1.1+n()*.3);!s&&n()<.5&&T("dec_dish",.6,1.4),t.neon&&(I(u,1.7),n()<.7&&I(f,1.5));break}}}dispose(){for(const t of Object.values(this.meshes))t.parent&&t.parent.remove(t),t.dispose();this.acwGeo&&this.acwGeo.dispose(),this.meshes={},this.byB=[]}build(){for(const t of this.byB)if(t)for(const e of t)e.m.setMatrixAt(e.li,e.M);this.flush()}hide(t,e){const n=this.byB[t.idx];if(!n)return;let i=24;for(const s of n){if(e&&i>0&&(s.type!=="dec_balcony"||Math.random()<.35)){i--;const o=s.m.getMatrixAt(s.li,y1).elements,a=g1[s.type],l=a[Math.floor(Math.random()*a.length)]??s.color??16777215;gr.setHex(l);const c=Math.min(1.1,.3+Math.cbrt(s.s)*.25);e.debris.spawn(o[12],o[13]+.5,o[14],(Math.random()-.5)*10,3+Math.random()*6,(Math.random()-.5)*10,c*(.8+Math.random()*.6),c*(.5+Math.random()*.5),c*(.8+Math.random()*.6),gr.r,gr.g,gr.b,9)}s.m.setMatrixAt(s.li,v1)}this.flush()}fall(t,e){const n=this.byB[t.idx];if(n){for(const i of n)i.m.setMatrixAt(i.li,gi.multiplyMatrices(e,i.M));this.flush()}}rise(t,e){const n=this.byB[t.idx];if(n){for(const i of n)gi.copy(i.M),gi.elements[13]+=e,i.m.setMatrixAt(i.li,gi);this.flush()}}shake(t,e,n){const i=this.byB[t.idx];if(i){for(const s of i)gi.copy(s.M),gi.elements[12]+=e,gi.elements[14]+=n,s.m.setMatrixAt(s.li,gi);this.flush()}}flush(){for(const t of Object.values(this.meshes))t.instanceMatrix.needsUpdate=!0}}const mc=12,Xs=-1.1,$d=new lt(16732080),Yd=new lt(4578559),A1=new lt(1924506),R1=new lt(4034500),Kd=new lt(729936),jd=new lt(1591942),C1=`
  #include <fog_pars_vertex>
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vec4 mvPosition = viewMatrix * w;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,P1=`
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
`;function L1(r){const t=Gs.merge([ft.fog,{uTime:{value:0},uExt:{value:r},uSpacing:{value:mc},uDeep:{value:Kd.clone()},uShallow:{value:jd.clone()},uSunDir:{value:new L(0,1,0)},uSunCol:{value:new lt(0,0,0)},uPink:{value:$d.clone()},uCyan:{value:Yd.clone()}}]);t.uNight=Ae.uNight,t.uLow=Ae.uReflLow,t.uTop=Ae.uReflTop;const e=new Re({uniforms:t,vertexShader:C1,fragmentShader:P1,fog:!0}),n=new jt(new hn(3e3,3e3),e);return n.rotation.x=-Math.PI/2,n.position.y=Xs,n}function I1(r){const t=new ze,e=new Ze({color:4870498}),n=new Ze({color:10134453}),i=-Xs+.05;for(let s=0;s<4;s++){const o=s<2,a=s%2?1:-1,l=new jt(new qe(o?r*2+1.2:1.2,i,o?1.2:r*2+1.2),e);l.position.set(o?0:a*(r+.6),Xs+i/2-.05,o?a*(r+.6):0);const c=new jt(new qe(o?r*2+1.6:1.6,.3,o?1.6:r*2+1.6),n);c.position.set(l.position.x,.1,l.position.z),t.add(l,c)}return t}function D1(r){const t=[],e=Math.floor((r-3)/mc);for(let m=-e;m<=e;m++){const x=m*mc,g=(m%2+2)%2===0?$d:Yd;t.push([r-1.2,x,g],[-(r-1.2),x,g],[x,r-1.2,g],[x,-(r-1.2),g])}const n=new ze,i=new Be(new Ri(.09,.12,4.2,6),new Ze({color:2764604}),t.length),s=new Be(new ma(.38,10,8),new ge({color:16777215}),t.length),o=document.createElement("canvas");o.width=o.height=64;const a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.4,"rgba(255,255,255,0.35)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,64,64);const c=new js(o),h=new hn(7,7);h.rotateX(-Math.PI/2);const u=new Be(h,new ge({map:c,color:16777215,transparent:!0,opacity:.5,blending:sn,depthWrite:!1}),t.length),f=new Tt,d=new lt;return t.forEach(([m,x,g],p)=>{f.makeTranslation(m,2.1,x),i.setMatrixAt(p,f),f.makeTranslation(m,4.3,x),s.setMatrixAt(p,f),s.setColorAt(p,d.copy(g).multiplyScalar(1.6)),f.makeTranslation(m,.06,x),u.setMatrixAt(p,f),u.setColorAt(p,g)}),u.renderOrder=2,n.add(i,s,u),n.userData.pool=u,n}function N1(){const r=new wd;r.moveTo(-3.2,-1.2),r.lineTo(1.6,-1.2),r.lineTo(3.4,0),r.lineTo(1.6,1.2),r.lineTo(-3.2,1.2),r.closePath();const t=new Gc(r,{depth:1.1,bevelEnabled:!1});t.rotateX(-Math.PI/2),t.translate(0,-.3,0);const e=new qe(2.2,1.1,1.7);e.translate(-.9,1.3,0);const n=(i,s)=>{const o=new lt(s),a=i.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)o.toArray(l,c*3);return i.setAttribute("color",new xe(l,3)),i.toNonIndexed&&i.index?i.toNonIndexed():i};return Zd([n(t,15330805),n(e,3358810)])}function U1(){const r=[],t=(e,n,i,s,o,a,l)=>{const c=new qe(s,o,a).toNonIndexed();c.translate(e,n,i);const h=new lt(l),u=c.attributes.position.count,f=new Float32Array(u*3);for(let d=0;d<u;d++)h.toArray(f,d*3);c.setAttribute("color",new xe(f,3)),r.push(c)};return t(-.9,1.35,.86,1.6,.35,.05,16769162),t(-.9,1.35,-.86,1.6,.35,.05,16769162),t(-.9,2.3,0,.3,.3,.3,16777215),t(1.4,.9,1,.25,.25,.25,3407735),t(1.4,.9,-1,.25,.25,.25,16724821),Zd(r)}function O1(){const r=new we,t=[-3,0,0,-16,0,4.5,-16,0,-4.5,-3,0,.9,-3,0,-.9,-12,0,0],e=[.32,.36,.4,0,0,0,0,0,0,.24,.28,.32,.24,.28,.32,.02,.02,.03];return r.setAttribute("position",new oe(t,3)),r.setAttribute("color",new oe(e,3)),r.setIndex([0,1,3,0,4,2,3,1,5,4,5,2]),r}function Zd(r){let t=0;for(const a of r)t+=a.attributes.position.count;const e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t*3);let s=0;for(const a of r){const l=a.index?a.toNonIndexed():a;l.attributes.normal||l.computeVertexNormals(),e.set(l.attributes.position.array,s*3),n.set(l.attributes.normal.array,s*3),i.set(l.attributes.color.array,s*3),s+=l.attributes.position.count}const o=new we;return o.setAttribute("position",new xe(e,3)),o.setAttribute("normal",new xe(n,3)),o.setAttribute("color",new xe(i,3)),o}function k1(r,t,e,n){const i=2*(r-t),s=Math.PI/2*t,o=4*(i+s);let a=(e%o+o)%o;const l=[[r-t,r-t,0],[-(r-t),r-t,Math.PI/2],[-(r-t),-(r-t),Math.PI],[r-t,-(r-t),3*Math.PI/2]],c=[[r,-(r-t),0,1],[r-t,r,-1,0],[-r,r-t,0,-1],[-(r-t),-r,1,0]];for(let h=0;h<4;h++){if(a<i){const[u,f,d,m]=c[h];return n.x=u+d*a,n.z=f+m*a,n.yaw=Math.atan2(-m,d),n}if(a-=i,a<s){const[u,f,d]=l[h],m=d+a/t;return n.x=u+Math.cos(m)*t,n.z=f+Math.sin(m)*t,n.yaw=Math.atan2(-Math.cos(m),-Math.sin(m)),n}a-=s}return n}class F1{constructor(t,e){this.group=new ze;const n=new Ze({vertexColors:!0}),i=new ge({vertexColors:!0}),s=new ge({vertexColors:!0,transparent:!0,blending:sn,depthWrite:!1,side:We});this.body=new Be(N1(),n,e),this.lights=new Be(U1(),i,e),this.wake=new Be(O1(),s,e);for(const o of[this.body,this.lights,this.wake])o.frustumCulled=!1,this.group.add(o);this.list=[];for(let o=0;o<e;o++){const a=16+o*37%70,l=t+a,c=14+a*.4,h=8*(l-c)+2*Math.PI*c;this.list.push({L:l,r:c,s:h*o/e+o*31,v:(o%2?1:-1)*(3.5+o%3*1.2),bob:o*1.7})}this.t=0,this.p={x:0,z:0,yaw:0},this.m=new Tt,this.q=new Ie,this.e=new rn,this.v=new L,this.one=new L(1,1,1),this.update(0)}update(t){this.t+=t;const{p:e,m:n,q:i,e:s,v:o,one:a}=this;this.list.forEach((l,c)=>{l.s+=l.v*t,k1(l.L,l.r,l.s,e);const h=e.yaw+(l.v<0?Math.PI:0),u=Math.sin(this.t*1.3+l.bob);s.set(u*.04,h,Math.sin(this.t*.9+l.bob)*.05),i.setFromEuler(s),o.set(e.x,Xs+.25+u*.12,e.z),n.compose(o,i,a),this.body.setMatrixAt(c,n),this.lights.setMatrixAt(c,n),s.set(0,h,0),i.setFromEuler(s),o.y=Xs+.05,n.compose(o,i,a),this.wake.setMatrixAt(c,n)}),this.body.instanceMatrix.needsUpdate=!0,this.lights.instanceMatrix.needsUpdate=!0,this.wake.instanceMatrix.needsUpdate=!0}}function z1(r,t,e){const n=L1(t+1.2),i=D1(t),s=new F1(t,e?4:7);r.add(n,I1(t),i,s.group);const o=n.material.uniforms;return{shore:t+1.2,seaY:Xs,update(a){o.uTime.value+=a,s.update(a)},setSky(a){o.uDeep.value.copy(A1).lerp(Kd,a.night),o.uShallow.value.copy(R1).lerp(jd,a.night),o.uSunDir.value.copy(a.sun.dir).normalize(),o.uSunCol.value.copy(a.sun.color).multiplyScalar(a.sun.intensity*.55),i.userData.pool.material.opacity=.15+.45*a.night}}}function B1(r,t,e,n="classic",i=!1){const s=n==="neon",o=s?{out:"#4c5466",road:"#3a3f49",curb:"#7d848f",walk:"#9aa2ad",mid:"#767986",down:"#6a6f7b",plaza:"#5a5e6e",ring:"#6ee7ff",dock:"#868b93"}:{out:"#8fcf6f",road:"#51565f",curb:"#b9b2a6",walk:"#ddd7cb",mid:"#cfc7b9",down:"#c4c8cc",plaza:"#eadfc9",ring:"#d6c7aa",dock:"#bdb6ab"},{half:a,road:l,cell:c,blocks:h,walk:u}=Vt,f=a+l/2+(s?4.5:10),d=f*2,m=2048,x=m/d,g=document.createElement("canvas");g.width=g.height=m;const p=g.getContext("2d"),M=S=>(S+f)*x,b=(S,E,_,y,R)=>{p.fillStyle=R,p.fillRect(M(S),M(E),(_-S)*x,(y-E)*x)};if(b(-f,-f,f,f,o.out),s){p.strokeStyle="rgba(255,255,255,0.07)",p.lineWidth=.12*x;for(let S=-f;S<=f;S+=3)p.beginPath(),p.moveTo(M(S),M(-f)),p.lineTo(M(S),M(f)),p.moveTo(M(-f),M(S)),p.lineTo(M(f),M(S)),p.stroke();b(-f,-f,f,-f+.5,"#8a93a6"),b(-f,f-.5,f,f,"#8a93a6"),b(-f,-f,-f+.5,f,"#8a93a6"),b(f-.5,-f,f,f,"#8a93a6")}b(-a-l/2,-a-l/2,a+l/2,a+l/2,o.road);for(const S of t){b(S.x0-.25,S.z0-.25,S.x1+.25,S.z1+.25,o.curb),b(S.x0,S.z0,S.x1,S.z1,o.walk);const E=S.x0+u,_=S.z0+u,y=S.x1-u,R=S.z1-u;if(S.type==="suburb"){b(E,_,y,R,"#98d478");for(let U=0;U<6;U++)U%2&&b(E,_+(R-_)/6*U,y,_+(R-_)/6*(U+1),"#a1da82")}else if(S.type==="mid")b(E,_,y,R,o.mid);else if(S.type==="down")b(E,_,y,R,o.down);else if(S.type==="harbor"){b(S.x0,S.z0,S.x1,S.z1,o.dock),p.strokeStyle="#e8c23a",p.lineWidth=.25*x;for(let U=1;U<4;U++){const N=S.z0+(S.z1-S.z0)/4*U;p.beginPath(),p.moveTo(M(S.x0+1),M(N)),p.lineTo(M(S.x1-1),M(N)),p.stroke()}}else if(S.type==="plaza"){b(E,_,y,R,o.plaza);const U=M((S.x0+S.x1)/2),N=M((S.z0+S.z1)/2);p.strokeStyle=o.ring,p.lineWidth=.5*x;for(let O=2;O<12;O+=2)p.beginPath(),p.arc(U,N,O*x,0,Math.PI*2),p.stroke()}else{b(E,_,y,R,"#8ed36a");const U=M((S.x0+S.x1)/2),N=M((S.z0+S.z1)/2);p.fillStyle="#e8dcc0",p.fillRect(U-.8*x,M(_),1.6*x,(R-_)*x),p.beginPath(),p.arc(U,N,4.2*x,0,Math.PI*2),p.fillStyle="#e8dcc0",p.fill(),p.beginPath(),p.arc(U,N,3.5*x,0,Math.PI*2),p.fillStyle="#5fb4e8",p.fill()}}p.strokeStyle="#f4f1e6",p.lineWidth=.28*x,p.setLineDash([2.2*x,2.2*x]);for(let S=0;S<=h;S++){const E=-a+S*c;for(let _=0;_<h;_++){const y=-a+_*c+l/2+1.5,R=-a+(_+1)*c-l/2-1.5;p.beginPath(),p.moveTo(M(y),M(E)),p.lineTo(M(R),M(E)),p.moveTo(M(E),M(y)),p.lineTo(M(E),M(R)),p.stroke()}}p.setLineDash([]),p.fillStyle="rgba(244,241,230,0.9)";for(let S=0;S<=h;S++)for(let E=0;E<=h;E++){const _=-a+S*c,y=-a+E*c;for(let R=-3;R<=3;R++){const U=R*1.1;b(_+U-.35,y-l/2-1.4,_+U+.35,y-l/2-.2,p.fillStyle),b(_+U-.35,y+l/2+.2,_+U+.35,y+l/2+1.4,p.fillStyle),b(_-l/2-1.4,y+U-.35,_-l/2-.2,y+U+.35,p.fillStyle),b(_+l/2+.2,y+U-.35,_+l/2+1.4,y+U+.35,p.fillStyle)}}const v=new js(g);v.colorSpace=Se,v.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy());const I=new ze,T=new jt(new hn(d,d),new Ze({map:v}));if(T.rotation.x=-Math.PI/2,T.receiveShadow=!0,I.add(T),s)I.userData.harbor=z1(I,f,i);else{const S=new jt(new hn(3e3,3e3),new Ze({color:9424751}));S.rotation.x=-Math.PI/2,S.position.y=-.05,I.add(S)}return r.add(I),I}const H1=new Tt,fl=new L,Fi=new Ie,gf=new L;new Tt().makeScale(0,0,0);class dl{constructor(t,e,n,i,s={}){this.max=i,this.mesh=new Be(e,n,i),this.mesh.instanceMatrix.setUsage(xn),this.mesh.instanceColor=new nn(new Float32Array(i*3),3),this.mesh.instanceColor.setUsage(xn),this.mesh.castShadow=s.shadow??!0,this.mesh.frustumCulled=!1,this.mesh.count=0,t.add(this.mesh),this.P=new Float32Array(i*3),this.V=new Float32Array(i*3),this.Q=new Float32Array(i*4),this.W=new Float32Array(i*3),this.S=new Float32Array(i*3),this.H=new Float32Array(i),this.life=new Float32Array(i),this.rest=new Float32Array(i),this.alive=new Uint8Array(i),this.C=new Float32Array(i*3),this.n=0,this.next=0,this.gravity=s.gravity??34,this.bounce=s.bounce??.32,this.restTime=s.restTime??5,this.sink=s.sink??0,this.maxLife=s.maxLife??14,this.shrink=s.shrink??!1,this.kick=s.kick??!0,this.sea=null}spawn(t,e,n,i,s,o,a,l,c,h,u,f,d=7){const m=this.next;this.next=(this.next+1)%this.max,m>=this.n&&(this.n=m+1);const x=m*3,g=m*4;return this.P[x]=t,this.P[x+1]=e,this.P[x+2]=n,this.V[x]=i,this.V[x+1]=s,this.V[x+2]=o,this.S[x]=a,this.S[x+1]=l,this.S[x+2]=c,this.W[x]=(Math.random()-.5)*d*2,this.W[x+1]=(Math.random()-.5)*d*2,this.W[x+2]=(Math.random()-.5)*d*2,Fi.setFromAxisAngle(fl.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),Math.random()*6.28),this.Q[g]=Fi.x,this.Q[g+1]=Fi.y,this.Q[g+2]=Fi.z,this.Q[g+3]=Fi.w,this.H[m]=(a+l+c)/6,this.life[m]=0,this.rest[m]=0,this.alive[m]=1,this.C[x]=h,this.C[x+1]=u,this.C[x+2]=f,m}update(t,e){const{P:n,V:i,Q:s,W:o,H:a}=this;for(let l=0;l<this.n;l++){if(!this.alive[l])continue;const c=l*3,h=l*4;if(this.life[l]+=t,this.life[l]>this.maxLife){this.alive[l]=0;continue}if(this.rest[l]>0){if(this.rest[l]+=t,this.rest[l]>this.restTime){n[c+1]-=t*(this.sink?this.sink*(1+a[l]):.7),n[c+1]<-a[l]*2&&(this.alive[l]=0);continue}if(this.kick&&e){const _=n[c]-e.x,y=n[c+2]-e.z,R=e.r+a[l],U=_*_+y*y;if(U<R*R&&e.speed>2){const N=Math.sqrt(U)||1,O=e.speed*.7;i[c]=_/N*O+e.vx*.4,i[c+1]=3+e.speed*.25,i[c+2]=y/N*O+e.vz*.4,o[c]=(Math.random()-.5)*12,o[c+2]=(Math.random()-.5)*12,this.rest[l]=0,this.life[l]=Math.min(this.life[l],this.maxLife-4)}}continue}i[c+1]-=this.gravity*t,n[c]+=i[c]*t,n[c+1]+=i[c+1]*t,n[c+2]+=i[c+2]*t;const u=s[h],f=s[h+1],d=s[h+2],m=s[h+3],x=o[c],g=o[c+1],p=o[c+2],M=.5*t;let b=u+M*(x*m+g*d-p*f),v=f+M*(-x*d+g*m+p*u),I=d+M*(x*f-g*u+p*m),T=m+M*(-x*u-g*f-p*d);const S=1/Math.hypot(b,v,I,T);s[h]=b*S,s[h+1]=v*S,s[h+2]=I*S,s[h+3]=T*S;const E=this.sea;if(E&&(n[c]>E.ext||n[c]<-E.ext||n[c+2]>E.ext||n[c+2]<-E.ext)){n[c+1]<E.y&&n[c+1]-i[c+1]*t>=E.y&&E.splash(n[c],n[c+2],a[l]),n[c+1]<E.y&&(i[c]*=.92,i[c+2]*=.92,i[c+1]=Math.max(i[c+1],-2.5),n[c+1]<E.y-a[l]*2-1.5&&(this.alive[l]=0));continue}n[c+1]<a[l]&&(n[c+1]=a[l],i[c+1]<0&&(i[c+1]=-i[c+1]*this.bounce),i[c]*=.62,i[c+2]*=.62,o[c]*=.6,o[c+1]*=.6,o[c+2]*=.6,i[c]*i[c]+i[c+1]*i[c+1]+i[c+2]*i[c+2]<1.2&&(i[c]=i[c+1]=i[c+2]=0,o[c]=o[c+1]=o[c+2]=0,this.rest[l]=1e-4))}}render(){const{P:t,Q:e,S:n,C:i}=this,s=this.mesh.instanceMatrix.array,o=this.mesh.instanceColor.array;let a=0;for(let l=0;l<this.n;l++){if(!this.alive[l])continue;const c=l*3,h=l*4;let u=1;this.shrink&&(u=Math.max(0,1-this.life[l]/this.maxLife)),fl.set(t[c],t[c+1],t[c+2]),Fi.set(e[h],e[h+1],e[h+2],e[h+3]),gf.set(n[c]*u,n[c+1]*u,n[c+2]*u),H1.compose(fl,Fi,gf).toArray(s,a*16),o[a*3]=i[c],o[a*3+1]=i[c+1],o[a*3+2]=i[c+2],a++}this.mesh.count=a,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.alive.fill(0),this.render()}}const G1=`
varying vec2 vP;
void main() {
  vP = position.xz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,V1=`
uniform vec3 uColor;
uniform float uAlpha;
uniform float uWidth;
uniform float uSeed;
uniform float uCrest;
varying vec2 vP;
void main() {
  float r = length(vP);
  float a = atan(vP.y, vP.x);
  float edge = 1.0 - 0.045 * (0.6 * sin(a * 7.0 + uSeed) + 0.4 * sin(a * 13.0 - uSeed * 1.7));
  float d = edge - r;
  if (d < 0.0) discard;
  float rim = smoothstep(0.0, 0.025, d);
  float tail = 1.0 - smoothstep(0.0, uWidth, d);
  float crest = 1.0 - smoothstep(0.0, uWidth * 0.2, d);
  float al = rim * (tail * tail * 0.7 + crest * 0.4) * uAlpha;
  if (al < 0.004) discard;
  gl_FragColor = vec4(uColor * (1.0 + crest * uCrest), al);
}`;class W1{constructor(t,e=8){this.items=[],this.tint=[1,1,1];const n=new Br(1,72);n.rotateX(-Math.PI/2);for(let i=0;i<e;i++){const s={uColor:{value:new lt},uAlpha:{value:0},uWidth:{value:.3},uSeed:{value:0},uCrest:{value:.6}},o=new Re({vertexShader:G1,fragmentShader:V1,uniforms:s,transparent:!0,depthWrite:!1}),a=new jt(n,o);a.visible=!1,a.renderOrder=2,a.frustumCulled=!1,t.add(a),this.items.push({m:a,uni:s,t:0,T:.5,r0:1,r1:10,alpha:.8,width:.3})}this.next=0}spawn(t,e,n,i,s=16777215,o=.5,a={}){const l=this.items[this.next];this.next=(this.next+1)%this.items.length;const c=!!a.dust;Object.assign(l,{t:0,T:o,r0:n,r1:i,alpha:a.alpha??(c?.5:.55),width:a.width??(c?.28:.3)}),l.m.position.set(t,.08,e);const h=l.uni.uColor.value.setHex(s);c&&h.setRGB(h.r*this.tint[0],h.g*this.tint[1],h.b*this.tint[2]),l.uni.uCrest.value=c?.35:1.4,l.uni.uSeed.value=Math.random()*100,l.m.material.blending=c?Ei:sn,l.m.scale.setScalar(Math.max(.01,n)),l.uni.uAlpha.value=0,l.m.visible=!0}update(t){for(const e of this.items){if(!e.m.visible)continue;e.t+=t;const n=Math.min(1,e.t/e.T),i=1-Math.pow(1-n,3);e.m.scale.setScalar(Math.max(.01,e.r0+(e.r1-e.r0)*i)),e.uni.uAlpha.value=e.alpha*Math.pow(1-n,1.3),e.uni.uWidth.value=e.width*(1-.4*i),n>=1&&(e.m.visible=!1)}}}let xr=null;function q1(){if(xr)return xr;const r=512,t=document.createElement("canvas");t.width=t.height=r;const e=t.getContext("2d"),n=r/2,i=e.createRadialGradient(n,n,0,n,n,r*.19);i.addColorStop(0,"rgba(255,255,255,0.95)"),i.addColorStop(.55,"rgba(255,255,255,0.6)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.beginPath();for(let a=0;a<=24;a++){const l=a/24*Math.PI*2,c=r*(.13+Math.random()*.05),h=n+Math.cos(l)*c,u=n+Math.sin(l)*c;a?e.lineTo(h,u):e.moveTo(h,u)}e.fill(),e.strokeStyle="#fff",e.lineCap="round",e.lineJoin="round";const s=(a,l,c,h,u,f)=>{let d=a,m=l,x=0;for(;x<h;){const g=10+Math.random()*22;c+=(Math.random()-.5)*.7;const p=d+Math.cos(c)*g,M=m+Math.sin(c)*g;e.lineWidth=Math.max(1.4,u*Math.pow(1-x/h,.8)),e.beginPath(),e.moveTo(d,m),e.lineTo(p,M),e.stroke(),d=p,m=M,x+=g,f<2&&Math.random()<.09&&s(d,m,c+(Math.random()<.5?-1:1)*(.45+Math.random()*.5),(h-x)*(.4+Math.random()*.4),u*.55,f+1)}},o=11+Math.floor(Math.random()*4);for(let a=0;a<o;a++){const l=a/o*Math.PI*2+(Math.random()-.5)*.4,c=r*.06;s(n+Math.cos(l)*c,n+Math.sin(l)*c,l,r*(.24+Math.random()*.2),12+Math.random()*6,0)}return xr=new js(t),xr.anisotropy=4,xr}class X1{constructor(t,e=6){const n=new hn(2,2);n.rotateX(-Math.PI/2),this.items=[];for(let i=0;i<e;i++){const s=new ge({map:q1(),color:2761244,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),o=new jt(n,s);o.visible=!1,o.renderOrder=1,o.frustumCulled=!1,t.add(o),this.items.push({m:o,t:0,T:3,size:1})}this.next=0}spawn(t,e,n,i=3){const s=this.items[this.next];this.next=(this.next+1)%this.items.length,Object.assign(s,{t:0,T:i,size:n}),s.m.position.set(t,.04,e),s.m.rotation.y=Math.random()*Math.PI*2,s.m.scale.setScalar(n*.3),s.m.visible=!0}update(t){for(const e of this.items){if(!e.m.visible)continue;e.t+=t;const n=e.t/e.T;if(n>=1){e.m.visible=!1;continue}const i=Math.min(1,e.t/.15);e.m.scale.setScalar(e.size*(.3+.7*(1-(1-i)*(1-i)))),e.m.material.opacity=.85*(n<.55?1:1-(n-.55)/.45)}}clear(){for(const t of this.items)t.m.visible=!1}}const $1=`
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
}`,Y1=`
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
}`;class xf{constructor(t,e,n=!1){this.max=e,this.additive=n,this.tint=[1,1,1];const i=new hn(1,1);this.aP=new nn(new Float32Array(e*4),4),this.aP.setUsage(xn),i.setAttribute("aP",this.aP);const s=new Re({vertexShader:$1,fragmentShader:Y1,transparent:!0,depthWrite:!1,blending:n?sn:Ei});this.mesh=new Be(i,s,e),this.mesh.instanceMatrix.setUsage(xn),this.mesh.instanceColor=new nn(new Float32Array(e*3),3),this.mesh.instanceColor.setUsage(xn),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n?6:5,this.mesh.count=e,t.add(this.mesh),this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.S0=new Float32Array(e),this.S1=new Float32Array(e),this.t=new Float32Array(e),this.T=new Float32Array(e),this.rot=new Float32Array(e),this.rotV=new Float32Array(e),this.on=new Uint8Array(e),this.next=0,this.mesh.instanceMatrix.array.fill(0)}spawn(t,e,n,i,s=0,o=1.5,a=0,l=.92,c=.9,h=null){const u=this.next;this.next=(this.next+1)%this.max;const f=u*3;this.P[f]=t,this.P[f+1]=e,this.P[f+2]=n,this.V[f]=s,this.V[f+1]=o,this.V[f+2]=a,this.additive?(this.S0[u]=i*1.7,this.S1[u]=i*2.4):(this.S0[u]=i*1.3,this.S1[u]=i*3.1),this.t[u]=0,this.T[u]=c*(.8+Math.random()*.4),this.rot[u]=Math.random()*6.28,this.rotV[u]=(Math.random()-.5)*1.6,this.aP.array[u*4+2]=Math.random()*10;const d=this.additive?[1,1,1]:this.tint,m=h||[l,l*.97,l*.93];this.mesh.instanceColor.setXYZ(u,m[0]*d[0],m[1]*d[1],m[2]*d[2]),this.mesh.instanceColor.needsUpdate=!0,this.on[u]=1}update(t){const e=this.mesh.instanceMatrix.array,n=this.aP.array,i=Math.exp(-t*2.4),s=this.additive?2.2:.7,o=this.additive?1:.82;for(let a=0;a<this.max;a++){if(!this.on[a])continue;const l=a*16;this.t[a]+=t;const c=this.t[a]/this.T[a];if(c>=1){this.on[a]=0,e.fill(0,l,l+16),n[a*4]=0;continue}const h=a*3;this.V[h]*=i,this.V[h+2]*=i,this.V[h+1]=this.V[h+1]*i+s*t,this.P[h]+=this.V[h]*t,this.P[h+1]+=this.V[h+1]*t,this.P[h+2]+=this.V[h+2]*t,this.rot[a]+=this.rotV[a]*t;const u=this.S0[a]+(this.S1[a]-this.S0[a])*(1-(1-c)*(1-c));e[l]=u,e[l+1]=0,e[l+2]=0,e[l+5]=u,e[l+10]=u,e[l+12]=this.P[h],e[l+13]=this.P[h+1],e[l+14]=this.P[h+2],e[l+15]=1,n[a*4]=o*(c<.12?c/.12:Math.pow(1-(c-.12)/.88,1.5)),n[a*4+1]=this.rot[a]}this.mesh.instanceMatrix.needsUpdate=!0,this.aP.needsUpdate=!0}}const vf=Vt.blocks*Vt.blocks,vs=new Tt,vr=new Ie,_r=new L,_s=new L;function Ur(r){const{blocks:t,cell:e,half:n,road:i,block:s}=Vt,o=Math.floor(r/t),a=r%t,l=-n+o*e+i/2,c=-n+a*e+i/2;return{x0:l,z0:c,cx:l+s/2,cz:c+s/2}}function K1(){const r=document.createElement("canvas");r.width=256,r.height=160;const t=r.getContext("2d");(()=>{t.beginPath(),t.moveTo(0,0),t.lineTo(256,0),t.lineTo(200,80),t.lineTo(256,160),t.lineTo(0,160),t.closePath()})(),t.fillStyle="#fff",t.fill(),t.lineWidth=14,t.strokeStyle="#2a2f3a",t.stroke(),t.strokeStyle="#22262e",t.lineCap="round",t.lineWidth=13;for(let i=0;i<3;i++)t.beginPath(),t.moveTo(58+i*30,34),t.quadraticCurveTo(80+i*30,80,70+i*30,128),t.stroke();const n=new js(r);return n.colorSpace=Se,n.anisotropy=4,n}function j1(r){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle="#f3e6c4",e.fillRect(0,0,256,128),e.strokeStyle="#6a4a2a",e.lineWidth=8,e.strokeRect(4,4,248,120),e.fillStyle="#3a2410",e.textAlign="center";const n=(s,o,a,l)=>{let c=o;do e.font=a.replace("#",c);while(e.measureText(s).width>228&&--c>12);e.fillText(s,128,l)};n(r[0],30,'900 #px "Arial Black", "Microsoft YaHei", sans-serif',54),n(r[1],28,'800 #px system-ui, "Microsoft YaHei", sans-serif',98);const i=new js(t);return i.colorSpace=Se,i}function Z1(){const r=new Ze({side:We,map:K1(),alphaTest:.5}),t={uT:{value:0}};return r.onBeforeCompile=e=>{e.uniforms.uT=t.uT,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float k = position.x / 2.6;
transformed.z += sin(uT * 5.0 - position.x * 2.4 + instanceMatrix[3].x) * 0.3 * k;
transformed.y += sin(uT * 3.3 - position.x * 1.5) * 0.08 * k;`)},r.userData.u=t,r}class J1{constructor(t,e){this.scene=t,this.kit=e,this.t=0;const n=new Ri(.09,.13,6,6).translate(0,3,0);this.poles=new Be(n,new Ze({color:14606046}),vf);const i=new hn(2.6,1.6,8,1).translate(1.3,0,0);this.flagMat=Z1(),this.cloths=new Be(i,this.flagMat,vf),this.poles.castShadow=this.cloths.castShadow=!0,this.poles.count=this.cloths.count=0,t.add(this.poles,this.cloths);const s=new Ri(3,6,90,24,1,!0).translate(0,45,0);this.beamMat=new ge({color:16747034,transparent:!0,opacity:.22,depthWrite:!1,blending:sn,side:We}),this.beam=new jt(s,this.beamMat);const o=new Yr(10.5,12,48).rotateX(-Math.PI/2);this.ringMat=new ge({color:16753210,transparent:!0,opacity:.6,depthWrite:!1,blending:sn}),this.ring=new jt(o,this.ringMat),this.ring.position.y=.12,this.hot=new ze,this.hot.add(this.beam,this.ring),this.hot.visible=!1,t.add(this.hot);const a=new Xr(1.6,3.2,4).rotateX(Math.PI).translate(0,1.6,0);this.tgtMat=new ge({color:16765498,transparent:!0,opacity:.95,depthTest:!1}),this.tgts=new Be(a,this.tgtMat,12),this.tgts.count=0,this.tgts.renderOrder=5,this.tgts.frustumCulled=!1,this.tgtList=[],t.add(this.tgts),this.statue=null,this.flagPos=[],this.flagLots=new Set,this.raise=new Map,this.flagIdx=new Map;const l=new Ri(1.2,2.6,70,16,1,!0).translate(0,35,0);this.sbeamMat=new ge({color:16765527,transparent:!0,opacity:.16,depthWrite:!1,blending:sn,side:We}),this.sbeam=new jt(l,this.sbeamMat),this.sbeam.visible=!1,t.add(this.sbeam),this.base=new jt(new qe(4.4,1.4,4.4).translate(0,.7,0),new Ze({color:3817290})),this.base.castShadow=this.base.receiveShadow=!0,this.base.visible=!1,t.add(this.base),this.signMat=new Ze({side:We}),this.sign=new jt(new hn(3.6,1.8),this.signMat),this.sign.visible=!1,t.add(this.sign)}setFlags(t,e,n=!1){this.flagMat.color.set(e);const i=this.flagLots;this.flagLots=new Set(t),this.flagPos.length=0,this.flagIdx=new Map;for(const o of[...this.raise.keys()])this.flagLots.has(o)||this.raise.delete(o);let s=0;for(const o of t){const a=Ur(o),l=a.cx>0?-1:1,c=a.cz>0?-1:1,h=a.cx+l*(Vt.block/2-.9),u=a.cz+c*(Vt.block/2-.9);this.flagPos.push({x:h,z:u,a:l>0?Math.PI:0}),n&&!i.has(o)&&this.raise.set(o,0),this.flagIdx.set(o,s),this.placeFlag(s,this.raise.has(o)?this.raise.get(o):1),s++}this.poles.count=this.cloths.count=s,this.poles.computeBoundingSphere(),this.cloths.computeBoundingSphere()}setTargets(t){this.tgtList=t.slice(0,12),this.tgts.count=this.tgtList.length}placeFlag(t,e){const n=this.flagPos[t];_s.set(n.x,0,n.z),vr.setFromAxisAngle(_r.set(0,1,0),n.a),vs.compose(_s,vr,_r.set(1,1,1)),this.poles.setMatrixAt(t,vs);const i=1-Math.pow(1-e,3);_s.y=1.2+(5.2-1.2)*i,vs.compose(_s,vr,_r.set(1,1,1)),this.cloths.setMatrixAt(t,vs),this.poles.instanceMatrix.needsUpdate=this.cloths.instanceMatrix.needsUpdate=!0}setHot(t){if(this.hot.visible=t>=0,t<0)return;const e=Ur(t);this.hot.position.set(e.cx,0,e.cz)}setStatue(t,e,n,i){if(!e){this.base.visible=this.sign.visible=this.sbeam.visible=!1;return}const s=e.x0+Vt.block-2.8,o=e.z0+Vt.block-2.8;this.base.position.set(s,0,o),this.base.visible=!0;const a=i?i.join("|"):"";a!==this.signKey&&(this.signKey=a,this.signMat.map&&this.signMat.map.dispose(),this.signMat.map=i?j1(i):null,this.signMat.needsUpdate=!0),this.sign.visible=!!i,this.sign.rotation.set(0,Math.PI/4,0),t?this.sign.position.set(s+2.35,.75,o+2.35):this.sign.position.set(s,2.4,o),this.sign.scale.setScalar(t?.5:1);const l=t&&n?t+":"+n.id:null;if(this.statueKey!==l){if(this.statueKey=l,this.statue){this.scene.remove(this.statue.root);const c=this.statue.ring;c&&(c.geometry.dispose(),c.material.dispose()),this.statue.mat&&this.statue.mat.dispose(),this.statue=null}if(l&&this.kit&&this.kit[n.prefix+"body"]){const c=new Ud(this.scene,this.kit,n.prefix,{...n.anim,color:n.color});c.setSkin(t),c.ring.visible=!1;const h=t==="gold"?4:t==="silver"?3.5:3;c.root.scale.setScalar(h),c.root.position.set(s,1.4,o),c.yaw=-Math.PI/4,c.root.rotation.y=-Math.PI/4,this.statue=c}}this.sbeam.visible=t==="silver"||t==="gold",this.sbeam.visible&&(this.sbeam.position.set(s,0,o),this.sbeamMat.color.set(Es[t].rim))}update(t){if(this.t+=t,this.flagMat.userData.u.uT.value=this.t,this.raise.size)for(const[e,n]of this.raise){const i=Math.min(1,n+t/1.2);i>=1?this.raise.delete(e):this.raise.set(e,i);const s=this.flagIdx.get(e);s!=null&&this.placeFlag(s,i)}if(this.tgts.count){const e=Math.abs(Math.sin(this.t*4))*2.2,n=1+.08*Math.sin(this.t*8);this.tgtList.forEach((i,s)=>{_s.set(i.x,i.h+3+e,i.z),vr.setFromAxisAngle(_r.set(0,1,0),this.t*2),vs.compose(_s,vr,_r.set(n,n,n)),this.tgts.setMatrixAt(s,vs)}),this.tgts.instanceMatrix.needsUpdate=!0}if(this.sbeam.visible&&(this.sbeamMat.opacity=.12+.06*Math.sin(this.t*2)),this.hot.visible){const e=.5+.5*Math.sin(this.t*3);this.beamMat.opacity=.14+e*.14,this.ringMat.opacity=.35+e*.4;const n=1+.06*Math.sin(this.t*3);this.ring.scale.set(n,1,n)}}}const xi=8,dn=new lt,pl=new Ie,Fo=new L,Q1=new L,Ue=r=>new lt(r),ml=Ue(7314632),tb=Ue(16763210),eb=Ue(15660024),nb=Ue(9067067),ib=[Ue(6142799),Ue(8179548),Ue(4890691)],sb=[Ue(4169050),Ue(3508813)],zo=Ue(4870236),rb=Ue(13208139),_f=Ue(14891822),ob=Ue(3116891),yf=[Ue(16777215),Ue(16765503),Ue(10251071),Ue(16739179)],ab=[.62,.84,1],lb=Ue(15330801),cb=new Tt().makeScale(0,0,0),hb=[0,0,0];function Mf(r,t=hb){const e=Math.random(),n=r[0]*.3+r[1]*.59+r[2]*.11;if(e<.1)t[0]=ml.r*.8,t[1]=ml.g*.8,t[2]=ml.b*.8;else if(e<.36){const i=k(.2,.34);t[0]=i*(.82+r[0]*.25),t[1]=i*(.8+r[1]*.25),t[2]=i*(.76+r[2]*.25)}else if(e<.46){const i=k(.035,.07);t[0]=i*1.1,t[1]=i,t[2]=i*.92}else{const i=k(.5,.75);t[0]=(r[0]*.62+n*.38)*i,t[1]=(r[1]*.62+n*.38)*i,t[2]=(r[2]*.62+n*.38)*i}return t}class ub{constructor(t,e=!1,n=null){const i=this.scene=new y_;i.background=new lt(12575999),i.fog=new Oc(13625855,170,430),this.hemi=new by(14873343,11904386,1.35),i.add(this.hemi);const s=this.sun=new Id(16773334,2.5);s.castShadow=!0,s.shadow.mapSize.set(e?1024:2048,e?1024:2048);const o=s.shadow.camera;o.left=-55,o.right=55,o.top=55,o.bottom=-55,o.near=1,o.far=220,s.shadow.bias=-4e-4,s.shadow.normalBias=.04,i.add(s,s.target),this.sky=Vy(i),this.flashes=[0,1].map(()=>{const l=new Ld(16751168,0,45,2);return i.add(l),l}),this.flashNext=0,this.renderer=t,this.lowEnd=e,this.culler=new l1,this.buildings=new yM(i,900),this.onFallImpact=null,this.buildings.onImpact=(l,c,h)=>{this.fallDebris(l,c,h),this.onFallImpact&&this.onFallImpact(l,c,h)},this.geos=u1(n),this.kitMat=cf(),this.statics=new hf(i,this.kitMat,this.geos),this.cars=new d1(i,this.kitMat,this.geos),this.buildDecor(i),this.bdecor=null,this.buildings.onHide=l=>{this.bdecor.hide(l,this),this.queueRebuild(l)},this.buildings.onFall=(l,c)=>this.bdecor.fall(l,c),this.buildings.onShake=(l,c,h)=>this.bdecor.shake(l,c,h),this.buildings.onRise=(l,c)=>this.bdecor.rise(l,c),this.rebuildQ=[],this.clock=0,this.rebuildOn=!0,this.onRebuild=null,this.flyCars={};for(const l of Object.keys(Gd)){const c=this.geos[l].clone();c.computeBoundingBox();const h=c.boundingBox;c.translate(0,-(h.min.y+h.max.y)/2,0);const u=new dl(i,c,this.kitMat,l==="car_bus"?6:12,{restTime:7,maxLife:18,bounce:.38});u.halfH=Math.min(h.max.y-h.min.y,h.max.z-h.min.z)/2,this.flyCars[l]=u}this.geos.boss_tower&&(this.bossMat=cf(),this.bossMesh=new jt(this.geos.boss_tower,this.bossMat),this.bossMesh.castShadow=this.bossMesh.receiveShadow=!0,i.add(this.bossMesh));const a=new qe(1,1,1);this.debris=new dl(i,a,new Ze({color:16777215}),e?900:1600,{restTime:2.5,maxLife:10,sink:.9}),this.sparks=new dl(i,a,new ge({color:16777215}),320,{shadow:!1,gravity:22,maxLife:.55,shrink:!0,kick:!1}),this.puffs=new xf(i,e?260:420,!1),this.fire=new xf(i,e?160:260,!0),this.rings=new W1(i,12),this.cracks=new X1(i,6),this.stamp=0,this.found=[],this.marks=new J1(i,n),this.setSky("dusk"),this.setCity($i[0])}setCity(t){this.cityDef=t,this.city=cM(t.seed,t.theme),this.ground&&(this.scene.remove(this.ground),this.ground.traverse(i=>{i.isMesh&&(i.geometry.dispose(),i.material.map&&i.material.map.dispose(),i.material.dispose())})),this.ground=B1(this.scene,this.city.lots,this.renderer,t.theme,this.lowEnd);const e=this.ground.userData.harbor;e&&this.skyPreset&&e.setSky(this.skyPreset);const n=e?{ext:e.shore,y:e.seaY,splash:(i,s,o)=>this.splash(i,e.seaY,s,o)}:null;this.debris.sea=n;for(const i of Object.values(this.flyCars))i.sea=n;this.bdecor&&this.bdecor.dispose(),this.bdecor=new E1(this.scene,this.kitMat,this.geos,this.city.buildings,this.lowEnd),this.bossMesh&&(this.bossMesh.geometry=this.geos[t.boss.model]||this.geos.boss_tower);for(const i of Object.values(this.decor.meshes))i.visible=t.theme==="classic";this.reset()}setSky(t){const e=Wy(this,t);return this.ground&&this.ground.userData.harbor&&this.ground.userData.harbor.setSky(e),this.puffs.tint=e.smoke,this.rings.tint=e.smoke,this.sunDir=e.sun.dir.clone().normalize(),e}reset(){const t=!!this.bossMesh,e=this.cityDef;this.blist=this.city.buildings.map(n=>({...n,hp:n.kind==="boss"?e.boss.hp*(this.towerMul||1):n.hp*e.mul,t:"b",cool:0,proxy:t&&n.kind==="boss"})),this.slist=this.city.trees.map(n=>{const i=c1[n.type];return{...n,t:"s",cool:0,hp:i.hp,value:i.value*e.mul,r:i.r*(n.s||1),boom:i.boom}}),this.buildings.build(this.blist),this.bdecor.build(),this.statics.build(this.slist),this.cars.build(this.city.cars);for(const n of this.cars.list)n.value*=e.mul;this.debris.clear(),this.sparks.clear(),this.cracks.clear();for(const n of Object.values(this.flyCars))n.clear();this.boss=this.blist.find(n=>n.kind==="boss"),this.landmark=this.blist.find(n=>n.kind==="landmark")||null,this.bossMesh&&this.boss&&(this.bossMesh.position.set(this.boss.x,0,this.boss.z),this.bossMesh.quaternion.identity(),this.bossMesh.visible=!0,this.bossMat.emissive.setScalar(0),this.bossMat.color.setScalar(1)),this.grid=new Map;for(const n of this.blist)this.insert(n,n.x-n.w/2,n.z-n.d/2,n.x+n.w/2,n.z+n.d/2);for(const n of this.slist)this.insert(n,n.x-n.r,n.z-n.r,n.x+n.r,n.z+n.r);this.total=this.blist.reduce((n,i)=>n+(i.kind==="boss"?1500:i.hp),0)+this.slist.reduce((n,i)=>n+i.value,0),this.destroyed=0,this.rebuildQ.length=0}queueRebuild(t){if(!this.rebuildOn||t.kind==="boss")return;const e=this.rebuildExtra?this.rebuildExtra(t):0;this.rebuildQ.push({b:t,at:this.clock+Ir.delay+e+k(-8,Ir.jitter)})}updateRebuild(t){const e=this.rebuildQ;for(let n=e.length-1;n>=0;n--){const i=e[n];if(this.clock<i.at)continue;const s=i.b,o=Math.max(Math.abs(t.x-s.x)-s.w/2,0),a=Math.max(Math.abs(t.z-s.z)-s.d/2,0);if(Math.hypot(o,a)<t.r*2+6){i.at=this.clock+1.5;continue}e.splice(n,1),this.buildings.rebuild(s,Ir.rise);const l=Math.min(12,4+Math.round((s.w+s.d)/4));for(let c=0;c<l;c++){const h=c/l*Math.PI*2,u=Math.cos(h)*(s.w/2+.4),f=Math.sin(h)*(s.d/2+.4);this.puffs.spawn(s.x+u,.4,s.z+f,k(1.2,2.2),Math.cos(h)*k(1,3),k(.6,1.6),Math.sin(h)*k(1,3),k(.82,.92),1.3)}this.onRebuild&&this.onRebuild(s)}}buildDecor(t){const e=$c(99),n=Vt.half+Vt.road/2+6,i=[];for(let s=0;s<560;s++){const o=Math.floor(e()*4),a=(e()*2-1)*(n+40),l=n+1.5+Math.pow(e(),1.6)*48,c=o===0||o===1?a:o===2?-l:l,h=o===0?-l:o===1?l:a,u=e();i.push({type:u<.6?"tree_pine":u<.9?"tree_round":"tree_bush",x:c,z:h,s:1.1+e()*1.4,rot:e()*6.28})}this.decor=new hf(t,this.kitMat,this.geos),this.decor.build(i);for(const s of Object.values(this.decor.meshes))s.castShadow=!1,s.receiveShadow=!1}hideCarsNear(t,e,n){const i=this.cars;for(const s of i.list){if(!s.alive)continue;const o=s.x-t,a=s.z-e;o*o+a*a<n*n&&i.meshes[s.type].setMatrixAt(s.li,cb)}i.flush()}insert(t,e,n,i,s){for(let o=Math.floor(e/xi);o<=Math.floor(i/xi);o++)for(let a=Math.floor(n/xi);a<=Math.floor(s/xi);a++){const l=o*4096+a;let c=this.grid.get(l);c||this.grid.set(l,c=[]),c.push(t)}}query(t,e,n){const i=this.found;i.length=0;const s=++this.stamp;for(let o=Math.floor((t-n)/xi);o<=Math.floor((t+n)/xi);o++)for(let a=Math.floor((e-n)/xi);a<=Math.floor((e+n)/xi);a++){const l=this.grid.get(o*4096+a);if(l)for(const c of l)c.alive&&c._s!==s&&(c._s=s,i.push(c))}return i}cull(t){this.culler.update(t,this.scene.fog?this.scene.fog.far:t.far,this.sunDir)}follow(t,e){const n=this.sunDir;this.sun.position.set(t+n.x*95,n.y*95,e+n.z*95),this.sun.target.position.set(t,0,e)}shadowWide(t){const e=t?135:55,n=this.sun.shadow.camera;n.right!==e&&(n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.far=t?320:220,n.updateProjectionMatrix())}update(t,e){this.ground.userData.harbor&&this.ground.userData.harbor.update(t),e&&(this.clock+=t,this.updateRebuild(e)),this.marks.update(t),this.buildings.update(t),this.cars.update(t),this.debris.update(t,e);for(const i of Object.values(this.flyCars))i.update(t,e);this.sparks.update(t,null),this.puffs.update(t),this.fire.update(t),this.rings.update(t),this.cracks.update(t);for(const i of this.flashes)i.intensity>.5?i.intensity*=Math.exp(-t*7):i.intensity=0;const n=this.boss;if(this.bossMesh&&n&&n.alive){const i=n.shake*n.shake*.6;this.bossMesh.position.set(n.x+(Math.random()-.5)*i,0,n.z+(Math.random()-.5)*i),this.bossMat.emissive.setScalar(n.flash*.45),this.bossMat.color.setScalar(1-.4*(1-n.hpLeft/n.hp))}else if(this.bossMesh&&n&&n.fall){const i=n.fall,s=Math.min(1,i.t/i.T),o=n.x+i.dx*(n.w/2),a=n.z+i.dz*(n.d/2);pl.setFromAxisAngle(Q1.set(i.dz,0,-i.dx),Math.PI/2*s*s),Fo.set(n.x-o,0,n.z-a).applyQuaternion(pl),this.bossMesh.position.set(o+Fo.x,Fo.y,a+Fo.z),this.bossMesh.quaternion.copy(pl)}}fallenBox(t,e,n){const i=t.x+e*(t.w/2),s=t.z+n*(t.d/2),o=t.kind==="boss"?this.cityDef.boss.h:t.h;return e?{x:i+e*(o/2),z:t.z,w:o,d:t.d,h:t.w,lin:t.lin,roof:null,kind:t.kind}:{x:t.x,z:s+n*(o/2),w:t.w,d:o,h:t.d,lin:t.lin,roof:null,kind:t.kind}}fallDebris(t,e,n){const i=this.fallenBox(t,e,n),s=t.kind==="boss";this.shatterBuilding(i,i.x-e*i.w*.3,i.z-n*i.d*.3,e*5,n*5,s);const o=s?this.cityDef.boss.h:t.h;if(s||o>=18){const l=t.x+e*(t.w/2+o*.8),c=t.z+n*(t.d/2+o*.8);this.cracks.spawn(l,c,s?16:Math.min(11,3.5+o*.18),s?4.5:3)}const a=e?i.w:i.d;for(let l=0;l<Math.min(30,4+a/2);l++){const c=l/Math.max(1,a/2)*a-a/2,h=i.x+(e?c:k(-i.w/2,i.w/2)),u=i.z+(n?c:k(-i.d/2,i.d/2));this.puffs.spawn(h,k(.5,1.8),u,k(1.2,2.2),k(-3,3),k(1,2.5),k(-3,3),k(.82,.95),1.2)}}explosion(t,e,n,i=0){const s=[[2.6,1.15,.28],[2.4,1.7,.5],[2.8,.75,.18]],o=Math.min(24,7+Math.round(n*1.3));for(let l=0;l<o;l++){const c=Math.random()*Math.PI*2,h=k(0,n*.35);this.fire.spawn(t+Math.cos(c)*h,i+k(.6,2.4),e+Math.sin(c)*h,k(.8,1.5)*(n/7),Math.cos(c)*k(2,7),k(2,6),Math.sin(c)*k(2,7),1,k(.35,.7),s[l%3])}for(let l=0;l<Math.round(o*.7);l++){const c=Math.random()*Math.PI*2,h=k(0,n*.5);this.puffs.spawn(t+Math.cos(c)*h,i+k(1,3),e+Math.sin(c)*h,k(1,1.7)*(n/7),Math.cos(c)*k(1,4),k(2,4.5),Math.sin(c)*k(1,4),1,k(1.3,2.2),[.24,.22,.22])}this.rings.spawn(t,e,.5,n*1.3,16752704,.45,{width:.35}),this.spark(t,1.2,e,Math.min(30,10+Math.round(n*2)),1.6);const a=this.flashes[this.flashNext];this.flashNext=(this.flashNext+1)%this.flashes.length,a.position.set(t,i+3+n*.3,e),a.distance=n*5,a.intensity=90*n}render(){this.debris.render();for(const t of Object.values(this.flyCars))t.render();this.sparks.render()}spark(t,e,n,i=8,s=1){for(let o=0;o<i;o++){const a=Math.random()*Math.PI*2,l=k(5,13)*s,c=k(.12,.26),h=Math.random()<.5;this.sparks.spawn(t,e,n,Math.cos(a)*l,k(3,10)*s,Math.sin(a)*l,c,c,c,h?1.6:1.4,h?.9:1.25,h?.2:.4,14)}}chips(t,e,n,i,s,o,a=3){dn.setHex(o);const l=[dn.r,dn.g,dn.b];for(let c=0;c<a;c++){const h=k(.18,.42),u=Mf(l);this.debris.spawn(t,e,n,i*k(3,8)+k(-3,3),k(3,8),s*k(3,8)+k(-3,3),h,h*k(.5,1),h*k(.6,1),u[0],u[1],u[2])}}chunk(t,e,n,i,s,o,a,l,c,h=[3,8],u=4){this.debris.spawn(t,e,n,i+k(-u,u),k(h[0],h[1]),s+k(-u,u),o,a,l,c.r,c.g,c.b,9)}shatterBuilding(t,e,n,i,s,o=!1){o&&this.bossMesh&&(this.bossMesh.visible=!1);const a=t.w*t.h*t.d,l=o?220:Math.min(110,Math.max(12,Math.round(10+Math.sqrt(a)*1.2))),c=Math.min(o?1.9:1.3,Math.max(.45,Math.cbrt(a/l)*.6)),h=t.lin,u=t.roof?new lt(t.roof.color):null;for(let M=0;M<l;M++){const b=t.x+k(-.5,.5)*t.w,v=Math.pow(Math.random(),1.5),I=v*t.h+.2,T=t.z+k(-.5,.5)*t.d;let S=b-e,E=T-n;const _=Math.hypot(S,E)||1;S/=_,E/=_;const y=k(3,10)*(1-v*.65)*(o?.7:1);let R,U,N;const O=Math.random();if(o&&O<.4){const Q=O<.12?tb:eb;R=Q.r,U=Q.g,N=Q.b}else{const Q=Mf(h);R=Q[0],U=Q[1],N=Q[2]}const V=Math.random(),H=c*(V<.15?k(1,1.4):V<.6?k(.5,.85):k(.22,.45)),$=V<.15?k(.3,.5):k(.6,1),G=Math.floor(Math.random()*3);this.debris.spawn(b,I,T,S*y+i*.45*(1-v*.5),k(1,7)*(1-v*.6),E*y+s*.45*(1-v*.5),H*(G===0?$:k(.8,1.1)),H*(G===1?$:k(.8,1.1)),H*(G===2?$:k(.8,1.1)),R,U,N,o?3:6)}if(u)for(let M=0;M<5;M++){const b=k(.5,.9),v=k(.6,.8);this.debris.spawn(t.x+k(-t.w,t.w)*.4,t.h+.5,t.z+k(-t.d,t.d)*.4,i*.4+k(-5,5),k(4,9),s*.4+k(-5,5),b*1.4,b*.3,b,u.r*v,u.g*v,u.b*v)}const f=Math.max(t.w,t.d),d=Math.min(f,o?12:7),m=Math.min(o?40:16,3+Math.round(l/5));for(let M=0;M<m;M++){const b=k(-.5,.5)*t.w,v=k(-.5,.5)*t.d;this.puffs.spawn(t.x+b,k(.3,Math.min(t.h,4)),t.z+v,d*k(.28,.5),Math.sign(b)*k(1,4),k(.8,2.2),Math.sign(v)*k(1,4),k(.82,.95),o?2.2:1.1)}const x=Math.min(f,14)*.5,g=Math.min(f,20)*(o?3:1.7);this.rings.spawn(t.x,t.z,x,g,15721679,o?1.4:.8,{dust:!0});const p=o?14:7;for(let M=0;M<p;M++){const b=M/p*Math.PI*2+k(-.3,.3),v=(g-x)*k(1.6,2.2);this.puffs.spawn(t.x+Math.cos(b)*x*.9,k(.3,.8),t.z+Math.sin(b)*x*.9,k(1.1,1.8)*(o?1.5:1),Math.cos(b)*v,k(.3,.9),Math.sin(b)*v,k(.8,.92),o?1.6:1)}this.spark(e,1,n,o?30:8,o?1.8:1)}shatterStatic(t,e,n){const i=t.s||1,s=t.type;if(s.startsWith("tree")){const o=s==="tree_pine"?sb:ib,a=s==="tree_bush"?5:7,l=s==="tree_bush"?.5:1.8;for(let c=0;c<a;c++){const h=k(.45,.85)*i;this.chunk(t.x+k(-.6,.6),l*i,t.z+k(-.6,.6),e*.5,n*.5,h,h,h,o[c%o.length],[4,9])}s!=="tree_bush"&&this.chunk(t.x,.6*i,t.z,e*.6,n*.6,.35*i,1.2*i,.35*i,nb,[3,6],1),this.puffs.spawn(t.x,1.2,t.z,.9*i,0,1.2,0,.9,.6)}else if(s==="prop_lamp")this.chunk(t.x,1,t.z,e*.6,n*.6,.16,1.7,.16,zo,[3,7],2),this.chunk(t.x,2.7,t.z,e*.6,n*.6,.16,1.5,.16,zo,[3,7],2),this.debris.spawn(t.x,3.4,t.z,e*.7,k(5,9),n*.7,.36,.1,.22,1.7,1.55,.9,10),this.spark(t.x,3.2,t.z,8,.8);else if(s==="prop_hydrant"){for(let o=0;o<4;o++)this.chunk(t.x,.4,t.z,e*.5,n*.5,.22,.22,.22,_f,[3,7]);for(let o=0;o<14;o++)this.puffs.spawn(t.x+k(-.2,.2),.6,t.z+k(-.2,.2),k(.35,.7),k(-1.5,1.5),k(7,13),k(-1.5,1.5),1,k(.7,1.1),ab)}else if(s==="prop_container"){dn.setHex(t.color||14240314);for(let o=0;o<6;o++)this.debris.spawn(t.x+k(-2,2),(t.y||0)+k(.5,2.2),t.z+k(-1,1),e*.5+k(-5,5),k(4,9),n*.5+k(-5,5),k(1.2,2.2),k(.8,1.6),.12,dn.r,dn.g,dn.b,8);for(let o=0;o<2;o++)this.chunk(t.x,(t.y||0)+1.3,t.z,e*.4,n*.4,.2,2.4,.2,zo,[3,7]);this.puffs.spawn(t.x,(t.y||0)+1.2,t.z,1.6,0,1.2,0,.85,.7)}else if(s==="prop_fueltank")for(let o=0;o<8;o++){const a=o%3?lb:_f;this.chunk(t.x,k(.5,3),t.z,e*.3,n*.3,k(.8,1.6),k(.6,1.4),.15,a,[6,12],8)}else if(s==="prop_bench"){for(let o=0;o<4;o++)this.chunk(t.x,.5,t.z,e*.5,n*.5,1,.1,.14,rb,[3,7]);for(let o=0;o<2;o++)this.chunk(t.x,.3,t.z,e*.4,n*.4,.1,.45,.1,zo,[2,5])}else{for(let o=0;o<3;o++)this.chunk(t.x,.4,t.z,e*.5,n*.5,.3,.3,.3,ob,[3,7]);for(let o=0;o<6;o++){const a=k(.12,.25);this.chunk(t.x,.8,t.z,e*.4,n*.4,a,a,a,yf[o%yf.length],[5,10],5)}}}splash(t,e,n,i){const s=i>.8?4:i>.3?2:1;for(let o=0;o<s;o++)this.puffs.spawn(t+k(-.6,.6)*i,e+.2,n+k(-.6,.6)*i,.5+i*.8,k(-1,1),2.5+i*2,k(-1,1),1,.7,[.8,.9,1])}launchCar(t,e,n,i){const s=this.flyCars[t.type];dn.setHex(t.color);const o=Math.hypot(e,n)||1,a=(i*.9+7)*(t.type==="car_bus"?.6:1),l=s.spawn(t.x,s.halfH+.2,t.z,e/o*a+k(-3,3),k(9,14),n/o*a+k(-3,3),1,1,1,dn.r,dn.g,dn.b,t.type==="car_bus"?5:10);s.H[l]=s.halfH,this.spark(t.x,.8,t.z,6,.8),this.puffs.spawn(t.x,.6,t.z,1.1,0,1.5,0,.8,.6)}}const bf=new Ie,Sf=new L,Bo=(r,t)=>Math.atan2(Math.sin(r-t),Math.cos(r-t)),fb=r=>{const t=Gt(r,0,1);return t*t*(3-2*t)};function db(){const t=new $r(1,0).attributes.position,e=new Set,n=[];for(let i=0;i<t.count;i++){const s=new L().fromBufferAttribute(t,i).normalize(),o=s.toArray().map(l=>l.toFixed(3)).join(",");if(e.has(o))continue;e.add(o);const a=new Xr(.2,.55,5);a.translate(0,1.05,0),a.applyQuaternion(new Ie().setFromUnitVectors(new L(0,1,0),s)),n.push(a.index?a.toNonIndexed():a)}return n.forEach(i=>i.deleteAttribute("uv")),jr(n)}class pb{constructor(t,e=null){if(this.center=new L,this.onStep=null,this.sizeMul=1,e&&e.__pivots&&e.mon_body){this.monsters={};for(const s of qi){if(!e[s.prefix+"body"])continue;const o=new Ud(t,e,s.prefix,{...s.anim,color:s.color});o.root.visible=!1,this.monsters[s.id]=o}this.monster=this.monsters.rex,this.group=this.monster.root,this.reset(0,0,1);return}this.group=new ze,this.spin=new ze,this.group.add(this.spin);const n=new jt(new $r(1,1),new Wr({color:4015188,roughness:.45,metalness:.35,flatShading:!0}));n.castShadow=!0;const i=new jt(db(),new Wr({color:16747069,emissive:16730640,emissiveIntensity:.55,roughness:.4,flatShading:!0}));i.castShadow=!0,this.spikeMat=i.material,this.spin.add(n,i),t.add(this.group),this.reset(0,0,1)}setMonster(t,e=1){if(this.sizeMul=e,!this.monsters||!this.monsters[t])return;const n=this.group.visible;for(const i of Object.values(this.monsters))i.root.visible=!1;this.monster=this.monsters[t],this.group=this.monster.root,this.group.visible=n,this.monster.reset()}reset(t,e,n){this.x=this.px=t,this.z=this.pz=e,this.vx=0,this.vz=0,this.heading=-Math.PI/2,this.turnRate=0,this.stS=0,this.level=n,this.xp=0,this.r=tl(n)*this.sizeMul,this.power=Ou(n),this.need=uc(n),this.rVis=this.r,this.rVel=0,this.dashT=0,this.dashCd=0,this.rMul=1,this.rampage=!1,this.monster&&this.monster.reset(),this.render(1,0)}setRMul(t){this.rMul=t,this.r=tl(this.level)*t*this.sizeMul,this.rVel+=5}get speed(){return Math.hypot(this.vx,this.vz)}get dashing(){return this.dashT>0}addXp(t){this.xp+=t;let e=0;for(;this.xp>=this.need;)this.xp-=this.need,this.level++,this.need=uc(this.level),e++;return e&&(this.r=tl(this.level)*this.rMul*this.sizeMul,this.power=Ou(this.level),this.rVel+=6),e}step(t,e,n,i){const s=By,o=(yn.baseSpeed+this.r*2.2)*i.speedMult,a=Math.min(1,Math.hypot(e,n)),l=this.heading;let c=l;const h=a>.02?Math.atan2(n,e):c;if(this.dashT>0){if(this.dashT-=t,a>.2){const f=Gt(Bo(h,c),-2.5*t,s.dashSteer*t);c+=f;const d=Math.cos(f),m=Math.sin(f),x=this.vx*d-this.vz*m;this.vz=this.vx*m+this.vz*d,this.vx=x}}else{let f=this.vx*Math.cos(c)+this.vz*Math.sin(c),d=0;if(a>.02){const b=Gy(s.turnStill,s.turnRun,Gt(f/o,0,1)),v=Gt(Bo(h,c)*me(s.turnEase,t),-b*t,b*t);c+=v;const I=v*s.carry,T=Math.cos(I),S=Math.sin(I),E=this.vx*T-this.vz*S;this.vz=this.vx*S+this.vz*T,this.vx=E;const _=Math.cos(Bo(h,c));d=a*o*(.35+.65*fb((_+1)/1.6))}this.stS+=(d-this.stS)*me(d>this.stS?s.targetUp:s.targetDown,t);const m=Math.cos(c),x=Math.sin(c);f=this.vx*m+this.vz*x;const g=this.vz*m-this.vx*x;let p;f>o?p=f+(o-f)*me(s.overDecel,t):f<0?p=f*Math.exp(-10*t)+this.stS*me(s.accel,t):p=f+(this.stS-f)*me(this.stS>f?s.accel:a>.02?s.decel:s.stop,t);const M=g*Math.exp(-10*t);this.vx=m*p-x*M,this.vz=x*p+m*M}this.heading=Math.atan2(Math.sin(c),Math.cos(c)),this.turnRate=Bo(this.heading,l)/t,this.dashCd>0&&(this.dashCd-=t),this.px=this.x,this.pz=this.z,this.x+=this.vx*t,this.z+=this.vz*t;const u=Vt.bound-this.r;this.x>u&&(this.x=u,this.vx=-Math.abs(this.vx)*.5),this.x<-u&&(this.x=-u,this.vx=Math.abs(this.vx)*.5),this.z>u&&(this.z=u,this.vz=-Math.abs(this.vz)*.5),this.z<-u&&(this.z=-u,this.vz=Math.abs(this.vz)*.5)}tryDash(t,e,n,i=null){if(this.dashCd>0)return!1;let s=t,o=e;i?(s=i.x,o=i.y):!s&&!o&&(s=Math.cos(this.heading),o=Math.sin(this.heading));const a=Math.hypot(s,o)||1,l=(yn.dashSpeed+this.r*4)*n.speedMult;return this.vx=s/a*l,this.vz=o/a*l,this.heading=Math.atan2(o,s),this.dashT=yn.dashTime,this.dashCd=n.dashCooldown,!0}render(t,e){e>0&&(this.rVel+=((this.r-this.rVis)*160-this.rVel*11)*e,this.rVis+=this.rVel*e);const n=this.px+(this.x-this.px)*t,i=this.pz+(this.z-this.pz)*t;if(this.monster){this.center.set(n,this.rVis*1.5*Pn,i),this.monster.update(e,n,i,this.vx,this.vz,this.rVis,this.dashing,this.rampage,this.onStep,-this.heading,this.turnRate);return}this.center.set(n,this.rVis,i),this.group.position.set(n,this.rVis,i),this.group.scale.setScalar(this.rVis);const s=this.speed;s>.01&&e>0&&(Sf.set(this.vz/s,0,-this.vx/s),bf.setFromAxisAngle(Sf,s*e/this.rVis),this.spin.quaternion.premultiply(bf)),this.spikeMat.emissiveIntensity=this.rampage?3.6:this.dashing?2.2:.55}}const wf=new L,vi=new L,ys=new L,Tf=new L,Ef=.12;class mb{constructor(t){this.cam=t,this.t=new L,this.dist=30,this.trauma=0,this.time=0,this.fovKick=0,this.baseFov=50,this.orbitA=0,this.cineMix=0}snap(t,e,n,i){this.aspect=i,this.t.set(t,n*.5,e),this.dist=this.wantDist(n,i)}wantDist(t,e){let n=21+t*7.5;return e<1.25&&(n*=1+(1.25-e)*.6),n}shake(t){this.trauma=Math.min(1,this.trauma+t)}kick(t){this.fovKick=Math.min(1,this.fovKick+t)}zoomOut(t){this.extra=Math.max(this.extra||0,t)}cinematic(t,e,n,i,s,o,a,l){this.cine={t:0,T:o,px:t,pz:e,dx:n,dz:i,h:s,half:a,side:1,spin:1,dk:1,hk:1,blocked:l,picked:!1}}pickCine(t){if(t.picked=!0,!t.blocked)return;Tf.set(t.px-t.dx*2,t.h*.7,t.pz-t.dz*2);let e=1/0;const n={};for(const i of[1,-1])for(const s of[1,-1])for(const o of[1,.75])for(const a of[1,1.8]){Object.assign(t,{side:i,spin:s,dk:o,hk:a});let l=(i<0?.1:0)+(s<0?.05:0)+(o<1?.2:0)+(a>1?.3:0);for(const c of[.2,.5,.85])this.cinePose(t,c*t.T,vi,ys),l+=t.blocked(vi,ys)+this.cineCrowd(t,vi),c<.3&&(l+=t.blocked(vi,Tf));l<e&&(e=l,Object.assign(n,{side:i,spin:s,dk:o,hk:a}))}Object.assign(t,n),e>=2&&(this.cine=null,this.cineDropped=!0)}cineCrowd(t,e){const n=e.x-t.px,i=e.z-t.pz,s=n*t.dx+i*t.dz,o=Math.abs(i*t.dx-n*t.dz);return Math.hypot(Math.max(0,t.h*.4-s,s-t.h),Math.max(0,o-t.half-2))<Math.max(18,t.h*.6)?3:0}cinePose(t,e,n,i){const s=t.px+t.dx*t.h*.25,o=t.pz+t.dz*t.h*.25;i.set(s,t.h*.35,o);const a=(.35+e*.15)*t.spin,l=-t.dz*t.side,c=t.dx*t.side,h=this.aspect||1.6,u=(Math.max(28,t.h*1.2)+t.half)*t.dk*(h<1.25?1+(1.25-h)*.95:1),f=l*Math.cos(a)-t.dx*Math.sin(a)*.6,d=c*Math.cos(a)-t.dz*Math.sin(a)*.6,m=Math.max(0,e-(t.T-.9))*(4+t.h*.15);n.set(s+f*u,(5+t.h*.17)*t.hk+m,o+d*u)}update(t,e,n,i,s,o,a){if(this.time+=t,this.aspect=a,this.cineMix=0,this.cine){const l=this.cine;if(l.t+=t,l.t>=l.T)this.cine=null;else if(l.t>=Ef){if(l.picked||this.pickCine(l),this.followPose(t,e,n,i,s,o,a),!this.cine)return;const c=this.cam.position.x,h=this.cam.position.y,u=this.cam.position.z;this.cinePose(l,l.t,vi,ys);const f=Math.min(1,(l.t-Ef)/.3,(l.T-l.t)/.45),d=f*f*(3-2*f);this.cineMix=d,this.cam.position.set(c+(vi.x-c)*d,h+(vi.y-h)*d,u+(vi.z-u)*d),wf.set(this.t.x+(ys.x-this.t.x)*d,this.t.y+(ys.y-this.t.y)*d,this.t.z+(ys.z-this.t.z)*d),this.cam.lookAt(wf);const m=this.baseFov+8*d;Math.abs(this.cam.fov-m)>.01&&(this.cam.fov=m,this.cam.updateProjectionMatrix());return}}this.followPose(t,e,n,i,s,o,a)}followPose(t,e,n,i,s,o,a){const c=me(5.5,t);this.t.x+=(e+i*.32-this.t.x)*c,this.t.z+=(n+s*.32-this.t.z)*c,this.t.y=o*1.5;const h=this.extra||0;this.dist+=(this.wantDist(o,a)*(1+h)-this.dist)*me(h>.05?3.5:2.2,t),this.extra=Math.max(0,h-t*.4);const u=.9,f=this.trauma*this.trauma,d=this.time,m=f*1.6*(Math.sin(d*47.3)*.6+Math.sin(d*91.7)*.4),x=f*1.2*(Math.sin(d*53.1)*.6+Math.sin(d*77.9)*.4),g=f*1.6*(Math.sin(d*61.7)*.6+Math.sin(d*83.3)*.4);this.cam.position.set(this.t.x+m,this.t.y+Math.sin(u)*this.dist+x,this.t.z+Math.cos(u)*this.dist+g),this.cam.lookAt(this.t.x+m*.3,this.t.y,this.t.z+g*.3),this.trauma=Math.max(0,this.trauma-t*1.7),this.fovKick=Math.max(0,this.fovKick-t*2.5);const p=this.baseFov+this.fovKick*9;Math.abs(this.cam.fov-p)>.01&&(this.cam.fov=p,this.cam.updateProjectionMatrix())}hero(t,e,n,i){this.time+=t;const s=this.time,o=Math.sin(s*.15)*.07,a=i*(8.8+Math.sin(s*.11)*1),l=this.trauma*this.trauma,c=l*.9*Math.sin(s*47.3),h=l*.7*Math.sin(s*53.1);this.cam.position.set(e+Math.sin(o)*a+c,i*1.45+h,n+Math.cos(o)*a),this.cam.lookAt(e,i*2.05,n),this.trauma=Math.max(0,this.trauma-t*1.7),this.cam.fov!==this.baseFov&&(this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix())}orbit(t){this.time+=t,this.orbitA+=t*.07;const e=150;this.cam.position.set(Math.sin(this.orbitA)*e,95,Math.cos(this.orbitA)*e),this.cam.lookAt(0,12,0),this.cam.fov!==this.baseFov&&(this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix())}}const gb=230,xb=14;class vb{constructor(t){this.keys=new Set,this.dashQueued=!1,this.dashDir=null,this.joy={id:-1,sx:0,sy:0,x:0,y:0,ox:0,oy:0,t0:0,far:0},this.joyEl=document.getElementById("joy"),this.knob=this.joyEl.querySelector(".knob"),this.R=56,this.lastKind="mouse",this.ballScreen=null;const e=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];window.addEventListener("keydown",s=>{e.includes(s.code)&&s.preventDefault(),this.keys.add(s.code),!s.repeat&&["Space","ShiftLeft","ShiftRight","KeyJ"].includes(s.code)&&(this.dashQueued=!0)}),window.addEventListener("keyup",s=>this.keys.delete(s.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.endJoy()}),t.addEventListener("pointerdown",s=>{if(this.lastKind=s.pointerType,s.button===2){this.dashQueued=!0;return}if(this.joy.id!==-1){this.dashQueued=!0;return}this.joy.id=s.pointerId,this.joy.mouse=s.pointerType==="mouse",this.joy.sx=this.joy.x=this.joy.ox=s.clientX,this.joy.sy=this.joy.y=this.joy.oy=s.clientY,this.joy.t0=performance.now(),this.joy.far=0,this.joy.mouse||(this.joyEl.style.left=s.clientX+"px",this.joyEl.style.top=s.clientY+"px",this.knob.style.transform="translate(0px,0px)",this.joyEl.classList.add("on"));try{t.setPointerCapture(s.pointerId)}catch{}}),t.addEventListener("pointermove",s=>{if(s.pointerId!==this.joy.id||(this.joy.x=s.clientX,this.joy.y=s.clientY,this.joy.far=Math.max(this.joy.far,Math.hypot(s.clientX-this.joy.ox,s.clientY-this.joy.oy)),this.joy.mouse))return;let o=this.joy.x-this.joy.sx,a=this.joy.y-this.joy.sy;const l=Math.hypot(o,a);if(l>this.R){const c=(l-this.R)/l;this.joy.sx+=o*c,this.joy.sy+=a*c,this.joyEl.style.left=this.joy.sx+"px",this.joyEl.style.top=this.joy.sy+"px",o=this.joy.x-this.joy.sx,a=this.joy.y-this.joy.sy}this.knob.style.transform=`translate(${o}px,${a}px)`});const n=s=>{if(s.pointerId===this.joy.id){if(s.type==="pointerup"&&performance.now()-this.joy.t0<gb&&this.joy.far<xb){this.dashQueued=!0,this.dashDir=null;const o=this.ballScreen;if(this.joy.mouse&&o){const a=s.clientX-o.x,l=s.clientY-o.y,c=Math.hypot(a,l);c>16&&(this.dashDir={x:a/c,y:l/c})}}this.endJoy()}};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("contextmenu",s=>s.preventDefault()),document.getElementById("dashBtn").addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),this.dashQueued=!0})}endJoy(){this.joy.id=-1,this.joyEl.classList.remove("on")}move(){const t=this.keys;let e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyS")||t.has("ArrowDown")?1:0)-(t.has("KeyW")||t.has("ArrowUp")?1:0);if(e||n){const i=Math.hypot(e,n);return{x:e/i,y:n/i}}if(this.joy.id!==-1&&this.joy.mouse&&this.ballScreen){const i=this.ballScreen,s=this.joy.x-i.x,o=this.joy.y-i.y,a=Math.hypot(s,o);if(a<16)return{x:0,y:0};const l=Math.min(1,(a-16)/110);return{x:s/a*l,y:o/a*l}}if(this.joy.id!==-1){const i=this.joy.x-this.joy.sx,s=this.joy.y-this.joy.sy,o=Math.hypot(i,s);if(o<8)return{x:0,y:0};const a=Math.min(1,(o-8)/(this.R-28));return{x:i/o*a,y:s/o*a}}return{x:0,y:0}}consumeDash(){const t=this.dashQueued;return this.dashQueued=!1,t}takeDashDir(){const t=this.dashDir;return this.dashDir=null,t}reset(){this.dashQueued=!1,this.dashDir=null,this.endJoy()}}const _b={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1},yb={smash:3,car:2,explode:2,whoosh:2,collapse:1,roar:1,stomp:1,cannon:1,splash:1,hurt:1,siren:1,clank:1,breath:1,missile:1,dash:1,coin:1,levelup:1,pickopen:1,pick:1,buy:1,tick:1,buzzer:1,m_kick:1,m_snare:1,m_hat:1,m_bass:1,m_lead:1};class Mb{constructor(){this.ctx=null,this.muted=!1,this.extMute=!1,this.vol={music:1,sfx:1},this.lastBoom=0,this.music={on:!1,step:0,next:0,timer:null},this.buf={}}loadSamples(){if(this.loading)return;this.loading=!0;const t=_b&&"./"||"./";for(const[e,n]of Object.entries(yb))for(let i=1;i<=n;i++){const s=`${t}sfx/${e}${n>1?i:""}.mp3`;fetch(s).then(o=>o.ok?o.arrayBuffer():Promise.reject(o.status)).then(o=>new Promise((a,l)=>this.ctx.decodeAudioData(o,a,l))).then(o=>(this.buf[e]=this.buf[e]||[]).push(o)).catch(()=>{})}}play(t,e=1,n=1,i=0,s=this.ctx.currentTime,o=this.sfx){const a=this.buf[t];if(!a||!a.length)return!1;const l=this.ctx.createBufferSource();l.buffer=a[Math.floor(Math.random()*a.length)],l.playbackRate.value=n;const c=this.ctx.createGain();return c.gain.setValueAtTime(e,s),i&&(c.gain.setValueAtTime(e,s+i*.7),c.gain.linearRampToValueAtTime(1e-4,s+i)),l.connect(c).connect(o),l.start(s),i&&l.stop(s+i+.02),!0}vary(t=.08){return 1+(Math.random()*2-1)*t}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted||this.extMute?0:.8,this.master.connect(e.destination);const n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=6,n.attack.value=.003;const i=e.createDynamicsCompressor();i.threshold.value=-3,i.knee.value=0,i.ratio.value=20,i.attack.value=.001,i.release.value=.1,n.connect(i).connect(this.master),this.sfx=e.createGain(),this.sfx.gain.value=.9*this.vol.sfx,this.sfx.connect(n),this.mus=e.createGain(),this.mus.gain.value=.3*this.vol.music,this.mus.connect(n);const s=e.sampleRate;this.noiseBuf=e.createBuffer(1,s,e.sampleRate);const o=this.noiseBuf.getChannelData(0);for(let a=0;a<s;a++)o[a]=Math.random()*2-1}this.ctx.state==="suspended"&&this.ctx.resume(),this.loadSamples()}setMuted(t){this.muted=t,this.applyGain()}setExtMute(t){this.extMute=!!t,this.applyGain()}applyGain(){this.ctx&&this.master.gain.setTargetAtTime(this.muted||this.extMute?0:.8,this.ctx.currentTime,.03)}setVolumes(t,e){if(this.vol={music:t,sfx:e},!this.ctx)return;const n=this.ctx.currentTime;this.mus.gain.setTargetAtTime(.3*t,n,.03),this.sfx.gain.setTargetAtTime(.9*e,n,.03)}get ok(){return this.ctx&&this.ctx.state==="running"&&!this.muted&&!this.extMute}noise(t,e,n,i,s,o=this.ctx.currentTime,a=this.sfx,l=1){const c=this.ctx.createBufferSource();c.buffer=this.noiseBuf,c.loop=!0;const h=this.ctx.createBiquadFilter();h.type=e,h.Q.value=l,h.frequency.setValueAtTime(n,o),h.frequency.exponentialRampToValueAtTime(Math.max(20,i),o+t);const u=this.ctx.createGain();u.gain.setValueAtTime(s,o),u.gain.exponentialRampToValueAtTime(.001,o+t),c.connect(h).connect(u).connect(a),c.start(o,Math.random()*.5),c.stop(o+t+.05)}tone(t,e,n,i,s,o=this.ctx.currentTime,a=this.sfx){const l=this.ctx.createOscillator();l.type=t,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),o+i);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.005),c.gain.exponentialRampToValueAtTime(.001,o+i),l.connect(c).connect(a),l.start(o),l.stop(o+i+.05)}boom(t=.5){if(!this.ok)return;const e=this.ctx.currentTime;if(e-this.lastBoom<.035)return;this.lastBoom=e;const n=Math.min(1,t);if(this.play("smash",.45+n*.55,(1.2-n*.4)*this.vary())){n>.5&&this.tone("sine",90-n*20,34,.12+n*.3,n*.25);return}this.noise(.22+n*.6,"lowpass",1400+n*900,90,.45+n*.5),this.tone("sine",120-n*30,34,.18+n*.45,.35+n*.55),n>.3&&this.noise(.08,"highpass",3e3,1500,.2*n)}crunch(){this.ok&&(this.play("car",.45,1.25*this.vary(.1))||(this.noise(.09,"bandpass",2600,700,.4,void 0,void 0,2),this.tone("square",240,90,.06,.08)))}splash(){this.ok&&(this.play("splash",.7,this.vary())||(this.noise(.6,"bandpass",2200,700,.32,void 0,void 0,.7),this.crunch()))}clank(){this.ok&&(this.play("clank",.3,.9*this.vary(),.6)||(this.tone("triangle",520,470,.14,.32),this.tone("square",1310,1220,.08,.05),this.noise(.05,"highpass",4e3,2500,.18)))}coin(t=0){if(!this.ok||this.play("coin",.11,.75*Math.pow(2,Math.min(t,18)/24)))return;const e=880*Math.pow(2,Math.min(t,18)/12);this.tone("square",e,e,.07,.05)}levelUp(){if(!this.ok||this.play("levelup",.55))return;const t=this.ctx.currentTime;[523,659,784,1047].forEach((e,n)=>this.tone("triangle",e,e,.16,.22,t+n*.07))}roar(t=1){if(!this.ok)return;const e=this.ctx,n=e.currentTime;if(n-(this.lastRoar||0)<.4)return;this.lastRoar=n;const i=Math.min(t,2);if(this.play("roar",.55+i*.2,(1.2-i*.22)*this.vary(.05),1.3+i*.8))return;const s=.75+i*.45,o=105-i*22,a=e.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(o,n),a.frequency.linearRampToValueAtTime(o*1.45,n+.16),a.frequency.exponentialRampToValueAtTime(o*.55,n+s);const l=e.createOscillator();l.frequency.value=26;const c=e.createGain();if(c.gain.value=o*.12,l.connect(c).connect(a.frequency),!this.dist){const d=new Float32Array(256);for(let m=0;m<256;m++)d[m]=Math.tanh((m/255*2-1)*4);this.dist=d}const h=e.createWaveShaper();h.curve=this.dist;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(1100,n),u.frequency.exponentialRampToValueAtTime(260,n+s);const f=e.createGain();f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(.42,n+.07),f.gain.setValueAtTime(.42,n+s*.55),f.gain.exponentialRampToValueAtTime(.001,n+s),a.connect(h).connect(u).connect(f).connect(this.sfx),a.start(n),a.stop(n+s+.05),l.start(n),l.stop(n+s+.05),this.noise(s*.9,"bandpass",900,260,.3,n,this.sfx,2.5)}stomp(t=.5){if(!this.ok||t<.05)return;const e=this.ctx.currentTime;e-(this.lastStomp||0)<.12||(this.lastStomp=e,!this.play("stomp",.1+t*.4,(1.25-t*.3)*this.vary(.06))&&(this.tone("sine",70-t*25,28,.16+t*.14,.18+t*.32),this.noise(.12+t*.1,"lowpass",380,60,.08+t*.18)))}pickOpen(){if(!this.ok||this.play("pickopen",.5))return;const t=this.ctx.currentTime;[523,784,1047,1568].forEach((e,n)=>this.tone("triangle",e,e*1.01,.24,.12,t+n*.05)),this.noise(.35,"highpass",4e3,9e3,.06,t)}pick(){if(!this.ok||this.play("pick",.5))return;const t=this.ctx.currentTime;[392,523,659,784].forEach(e=>this.tone("triangle",e,e,.45,.1,t)),this.tone("sawtooth",220,880,.3,.05,t),this.noise(.3,"bandpass",600,3e3,.12,t,this.sfx,1.2)}breath(){if(!this.ok||this.play("breath",.8,this.vary(.06)))return;const t=this.ctx.currentTime;this.noise(.85,"bandpass",500,1500,.45,t,this.sfx,.8),this.noise(.8,"lowpass",400,120,.3,t)}zap(){if(!this.ok)return;const t=this.ctx.currentTime;for(let e=0;e<4;e++)this.noise(.05,"highpass",3e3,6e3,.22,t+e*.035);this.tone("square",1800,120,.22,.05,t),this.tone("sawtooth",90,40,.3,.12,t)}whoosh(){this.ok&&(this.play("whoosh",.6,1.15*this.vary())||this.noise(.38,"bandpass",280,2400,.4,void 0,void 0,2))}missile(){if(!this.ok)return;const t=this.ctx.currentTime;t-(this.lastMissile||0)<.05||(this.lastMissile=t,!this.play("missile",.28,this.vary(.12))&&(this.noise(.22,"highpass",1800,5200,.12,t),this.tone("sawtooth",320,950,.18,.04,t)))}dash(){this.ok&&(this.play("dash",.7,this.vary())||this.noise(.28,"bandpass",500,2600,.35,void 0,void 0,1.5))}collapse(){this.ok&&(this.play("collapse",1,.85)||(this.noise(2.4,"lowpass",500,50,.95),this.tone("sine",70,28,1.6,.8)))}tick(t=!1){this.ok&&(this.play("tick",.6,t?1.25:1)||this.tone("square",t?1500:1100,t?1500:1100,.04,.06))}buzzer(){this.ok&&(this.play("buzzer",.7,.8)||(this.tone("sawtooth",330,160,.7,.18),this.tone("sawtooth",336,164,.7,.14)))}siren(){if(!this.ok||this.play("siren",.22,this.vary(.04)))return;const t=this.ctx.currentTime;for(let e=0;e<2;e++)this.tone("square",960,640,.3,.045,t+e*.32),this.tone("square",640,960,.3,.03,t+e*.32+.16)}cannon(){this.ok&&(this.play("cannon",.45,this.vary())||(this.noise(.3,"lowpass",900,120,.4),this.tone("sine",95,40,.3,.45)))}hurt(){this.ok&&(this.play("hurt",.75,this.vary())||(this.tone("sawtooth",170,55,.28,.22),this.noise(.18,"lowpass",1400,200,.35)))}explode(t=1){if(this.ok){if(this.lastBoom=0,this.play("explode",.35+t*.5,(1.15-t*.25)*this.vary(.05))){this.lastBoom=this.ctx.currentTime;return}this.boom(t),this.noise(.5+t*.4,"highpass",2500,800,.18*t)}}timber(){this.ok&&(this.play("collapse",.6,1.1)||(this.noise(1.1,"lowpass",700,70,.45),this.tone("triangle",150,48,1,.3)))}rampageStart(){if(!this.ok)return;const t=this.ctx.currentTime;[262,330,392,523,659,784].forEach((e,n)=>this.tone("sawtooth",e,e*1.02,.2,.1,t+n*.05)),this.noise(.7,"bandpass",300,3200,.35,t,void 0,1.2)}setTempo(t){this.music.bpm=t}jingle(){if(!this.ok)return;const t=this.ctx.currentTime;[784,1319,1175,1047,1175,1319,1568,1319,1047].forEach((e,n)=>{this.tone("triangle",e,e,.22,.2,t+n*.13),this.tone("sine",e*2,e*2,.12,.05,t+n*.13)})}honk(){if(!this.ok)return;const t=this.ctx.currentTime;for(const e of[0,.24])this.tone("square",330,322,.18,.12,t+e),this.tone("square",415,405,.18,.1,t+e)}foghorn(){if(!this.ok)return;const t=this.ctx.currentTime;this.tone("sawtooth",110,98,1.2,.16,t),this.tone("square",55,49,1.2,.08,t),this.tone("sawtooth",110,98,.7,.12,t+1.3)}buy(){if(!this.ok||this.play("buy",.5))return;const t=this.ctx.currentTime;this.tone("square",988,988,.06,.07,t),this.tone("square",1319,1319,.12,.07,t+.06)}startMusic(){!this.ctx||this.music.on||(this.music.on=!0,this.music.step=0,this.music.next=this.ctx.currentTime+.1,this.music.timer=setInterval(()=>this.schedule(),40))}stopMusic(){this.music.on=!1,clearInterval(this.music.timer)}schedule(){if(!this.ctx||!this.music.on)return;const t=60/(this.music.bpm||128)/4,e=[110,87.31,130.81,98];for(;this.music.next<this.ctx.currentTime+.15;){const n=this.music.step%16,i=Math.floor(this.music.step/16)%4,s=this.music.next,o=this.mus;if(n%4===0&&!this.play("m_kick",.5,1,.4,s,o)&&this.tone("sine",150,42,.16,.9,s,o),(n===4||n===12)&&!this.play("m_snare",.7,1,.35,s,o)&&this.noise(.13,"bandpass",1900,1200,.38,s,o,.8),n%4===2&&!this.play("m_hat",.35,1,.12,s,o)&&this.noise(.04,"highpass",8e3,6e3,.14,s,o),[0,3,6,8,11,14].includes(n)){const a=e[i]*(n===6||n===14?2:1);this.play("m_bass",.35,a/110,.2,s,o)||this.tone("sawtooth",a,a,.11,.16,s,o)}if(i%2===1&&(n===2||n===10)){const a=e[i]*4;this.play("m_lead",.28,a/440,.25,s,o)||this.tone("square",a,a,.08,.035,s,o)}this.music.next+=t,this.music.step++}}}const Jd=["start","speed","time","cash","dash","armor","fire","tail","stomp","missile","roar","hide","stride","horns","claws","hunger","rage","gold","snack","loot","sunny","neon","lock"],Jo=6,bb=Math.ceil(Jd.length/Jo);function ke(r){const t=Jd.indexOf(r);if(t<0)return"";const e=t%Jo/(Jo-1)*100,n=Math.floor(t/Jo)/(bb-1)*100;return`<i class="ico" style="background-position:${+e.toFixed(3)}% ${+n.toFixed(3)}%" aria-hidden="true"></i>`}function _i(r,t){const{blocks:e,cell:n,half:i}=Vt,s=Math.floor((r+i)/n),o=Math.floor((t+i)/n);return s<0||o<0||s>=e||o>=e?-1:s*e+o}const Sb={prop_fueltank:1,prop_container:1};function gc(r){return r.t==="b"?r.kind!=="boss":!!Sb[r.type]}function wb(r){const t=new Map,e=n=>{if(!gc(n))return;const i=_i(n.x,n.z);i<0||t.set(i,(t.get(i)||0)+1)};return r.blist.forEach(e),r.slist.forEach(e),t}const Mi=(r,t)=>r.conq&&r.conq[t]||[],jc=(r=new Date)=>`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`;function Tb(r,t,e){const n=jc()+t;let i=2166136261;for(let l=0;l<n.length;l++)i=Math.imul(i^n.charCodeAt(l),16777619)>>>0;const s=new Set(Mi(r,t)),o=e.filter(l=>!s.has(l)),a=o.length?o:e;return a.length?a[i%a.length]:-1}const Eb=(r,t)=>r.hotDone===jc()+t,gl=r=>Math.round((r.infamy||0)*10),Ms=[{id:"nuisance",name:"NUISANCE",min:0},{id:"troublemaker",name:"TROUBLEMAKER",min:3e5},{id:"menace",name:"STREET MENACE",min:12e5},{id:"wrecker",name:"WRECKING CREW",min:3e6},{id:"nightmare",name:"CITY NIGHTMARE",min:6e6},{id:"calamity",name:"CALAMITY",min:12e6},{id:"apocalypse",name:"APOCALYPSE",min:25e6},{id:"god",name:"GOD OF DESTRUCTION",min:6e7}];function xc(r){let t=0;for(;t+1<Ms.length&&r>=Ms[t+1].min;)t++;const e=Ms[t+1]||null,n=e?(r-Ms[t].min)/(e.min-Ms[t].min):1;return{i:t,rank:Ms[t],next:e,frac:Math.max(0,Math.min(1,n))}}function Ab(r,t){for(const[e,n]of Object.entries(t))if(n>0&&Mi(r,e).length>=n)return!0;return!1}const Zc=[{id:"bronze",name:"BRONZE STATUE",frac:1/3},{id:"silver",name:"SILVER STATUE",frac:2/3},{id:"gold",name:"GOLDEN STATUE",frac:1}],Qd=(r,t)=>Math.ceil(r.frac*t-1e-6);function xl(r,t){if(!t)return null;let e=null;for(const n of Zc)r>=Qd(n,t)&&(e=n.id);return e}function Af(r,t){if(!t)return null;for(const e of Zc){const n=Qd(e,t);if(r<n)return{id:e.id,name:e.name,need:n,left:n-r}}return null}function Rb(r,t,e,n){const i=Math.floor(r.city*100);return r.boss?n("{0} TOPPLES THE GREAT TOWER OF {1}!",t,e):r.newConq>=3?n("{0} DISTRICTS WIPED OFF THE MAP IN ONE DAY",r.newConq):r.hot?n("TODAY'S HOT DISTRICT FLATTENED — MAYOR IN HIDING"):r.joke==="icecream"?n("{0} WRECKS ARMORED ICE CREAM TRUCK — KIDS DEVASTATED",t):r.joke==="blimp"?n("HOT DOG BLIMP SHOT DOWN BY {0} — LUNCH CANCELLED",t):r.wrecked?n("ARMY STOPS {0}... FOR NOW",t):r.cops>=25?n("{0} POLICE CARS LOST — CHIEF RESIGNS",r.cops):i>=40?n("{0}% OF {1} IN RUINS",i,e):r.bestCombo>=80?n("x{0} COMBO! WITNESSES SPEECHLESS",r.bestCombo):n("GIANT {0} SPOTTED STOMPING THROUGH {1}",t,e)}const St=r=>document.getElementById(r),Cb=r=>r<0?0:r>1?1:r;class Pb{constructor(){this.el={hud:St("hud"),cash:St("cashVal"),cashPill:document.querySelector(".cash"),timer:St("timer"),cityFill:St("cityFill"),cityPct:St("cityPct"),lvl:St("lvl"),levelBox:St("levelBox"),xpFill:St("xpFill"),combo:St("combo"),dash:St("dashBtn"),banner:St("banner"),floaters:St("floaters"),title:St("title"),results:St("results"),resTitle:St("resTitle"),resEarned:St("resEarned"),resStats:St("resStats"),bank:St("bankVal"),shop:St("shop"),again:St("againBtn"),mute:St("muteBtn"),hint:St("hint"),hintText:St("hintText"),bossBar:St("bossBar"),bossFill:St("bossFill"),wanted:St("wanted"),tbonus:St("tbonus"),hpFill:St("hpFill"),rageFill:St("rageFill"),rageBar:document.querySelector(".bar.rage"),rageLbl:St("rageLbl"),fx:St("fx"),monsters:St("monsters"),cities:St("cities"),pick:St("pick"),pickTitle:St("pickTitle"),pickCards:St("pickCards"),skillBar:St("skillBar"),pause:St("pause"),pauseBtn:St("pauseBtn"),resume:St("resumeBtn"),quit:St("quitBtn"),volMusic:St("volMusic"),volSfx:St("volSfx"),qualSeg:St("qualSeg"),autoSeg:St("autoSeg"),pickSeg:St("pickSeg"),pauseHint:St("pauseHint"),titleHint:St("titleHint"),missions:St("missions"),daily:St("daily"),dailyTitle:St("dailyTitle"),dailyPips:St("dailyPips"),dailyBtn:St("dailyBtn"),dailyNext:St("dailyNext"),toasts:St("toasts"),finTag:St("finTag")},this.bannerBusy=0,this.bannerPrio=0,this.fl=[];for(let t=0;t<30;t++){const e=document.createElement("div");e.className="fl",e.style.opacity="0",this.el.floaters.appendChild(e),this.fl.push({d:e,on:!1,x:0,y:0,t:0,T:.9})}this.flNext=0,this.cache={},this.comboShown=0}put(t,e,n,i="textContent"){this.cache[t]!==n&&(this.cache[t]=n,i==="width"||i==="background"?e.style[i]=n:e[i]=n)}show(t,e){this.el[t].classList.toggle("hidden",!e)}showPause(t,e){this.show("pause",t),t&&(this.el.volMusic.value=String(Math.round(e.music*100)),this.el.volSfx.value=String(Math.round(e.sfx*100)),this.quality(e.quality),this.autoDash(e.autoDash),this.autoPick(e.autoPick),this.el.pauseHint.classList.toggle("hidden",!!e.touch))}quality(t){for(const e of this.el.qualSeg.children)e.classList.toggle("on",e.dataset.q===t)}autoDash(t){for(const e of this.el.autoSeg.children)e.classList.toggle("on",e.dataset.a===(t?"on":"off"))}autoPick(t){for(const e of this.el.pickSeg.children)e.classList.toggle("on",e.dataset.p===(t?"auto":"pick"))}titleHint(t){this.el.titleHint.textContent=P(t?"Drag to stomp · Tap DASH to ram":"Hold mouse or WASD to stomp · Click / SPACE to dash");const e=document.querySelector("#title .tap");e&&(e.dataset.i18n=t?"TAP TO SMASH":"CLICK TO SMASH",e.textContent=P(e.dataset.i18n))}missions(t){const e=this.el.missions;if(e.children.length!==t.list.length){e.innerHTML=t.list.map(()=>'<div class="ms"><span class="t"></span><b></b></div>').join("");for(const n of Object.keys(this.cache))n.startsWith("ms")&&delete this.cache[n]}t.list.forEach((n,i)=>{const s=e.children[i],o=t.progress(n);this.put("ms"+i+"t",s.firstChild,n.text),this.put("ms"+i+"p",s.lastChild,n.done?"✓":n.stat==="city"?`${o}%`:`${o}/${n.goal}`),this.put("ms"+i+"c",s,n.done?"ms done":n.fresh?"ms new":"ms","className")})}giftHtml(t){if(!t)return"";if(t.monster){const e=qi.find(n=>n.id===t.monster);return`<img class="dg-img" src="./portraits/${t.monster}.png" alt="" draggable="false"><b>${P("FREE {0}!",P(e?e.name:t.monster))}</b>`}return`<span class="dg-sw sk-${t.skin}"></span><b>${P("CHROME SKIN")}</b>`}giftName(t){return t.monster?P("FREE {0}!",P((qi.find(e=>e.id===t.monster)||{}).name||t.monster)):P("CHROME SKIN")}showDaily(t){const e=t.n||t.streak;this.el.dailyTitle.textContent=P("DAILY BONUS · DAY {0}",e);const n=St("dailyGift");n.innerHTML=this.giftHtml(t.gift),n.classList.toggle("hidden",!t.gift),this.el.daily.classList.remove("teaser"),this.el.dailyBtn.classList.remove("hidden"),this.el.dailyBtn.textContent=P("CLAIM +${0}",Kt(t.cash)),[...this.el.dailyPips.children].forEach((i,s)=>i.classList.toggle("on",s<(e-1)%7+1)),this.el.daily.classList.remove("claimed"),this.show("daily",!0)}dailyClaimed(t){this.el.daily.classList.add("claimed"),this.el.dailyBtn.textContent=P("✓ +${0} IN BANK",Kt(t)),setTimeout(()=>this.hideDaily(),1600)}hideDaily(){this.show("daily",!1)}showTomorrow(t){const e=t.gift?{day:t.streak,gift:t.gift}:t.next;this.el.dailyTitle.textContent=P("TOMORROW · DAY {0}",t.streak);const n=St("dailyGift");n.innerHTML=e?this.giftHtml(e.gift)+(e.day>t.streak?`<small>${P("on day {0}",e.day)}</small>`:""):`<b>+$${Kt(t.cash)}</b>`,n.classList.remove("hidden"),[...this.el.dailyPips.children].forEach((i,s)=>i.classList.toggle("on",s<Math.min(t.have,7))),this.el.dailyBtn.classList.add("hidden"),this.el.daily.classList.add("teaser"),this.show("daily",!0)}tomorrowCard(t){if(!t)return"";const e=t.gift?{day:t.streak,gift:t.gift}:t.next;if(t.compact){const o=t.gift?this.giftName(t.gift):e?`+$${Kt(t.cash)} · ${P("Day {0}: {1}",e.day,this.giftName(e.gift))}`:`+$${Kt(t.cash)}`;return`<div class="tm-line">${P("COME BACK TOMORROW · DAY {0}",t.streak)} · <b>${o}</b></div>`}const n=e&&e.day===t.streak?`<div class="tm-main">${this.giftHtml(e.gift)}</div><div class="tm-sub">+$${Kt(t.cash)} · ${P("new hot district")}</div>`:`<div class="tm-main"><b>+$${Kt(t.cash)}</b></div><div class="tm-sub">${e?P("Day {0}: {1}",e.day,e.gift.monster?P("FREE {0}!",P((qi.find(o=>o.id===e.gift.monster)||{}).name||"")):P("CHROME SKIN"))+" · ":""}${P("new hot district")}</div>`,i=t.off||0,s=[1,2,3,4,5,6,7].map(o=>`<i class="${o<=t.have?"on":""}${i+o===t.streak?" tm":""}${t.gifts&&t.gifts[o-1]?" gift":""}">${t.gifts&&t.gifts[o-1]?"🎁":i+o}</i>`).join("");return`<div class="tm-head">${P("COME BACK TOMORROW · DAY {0}",t.streak)}</div>${n}<div class="tm-days">${s}</div>`}hud(t){this.put("cash",this.el.cash,Kt(t.cash));const e=Math.ceil(Math.max(0,t.time));this.put("time",this.el.timer,String(e)),this.put("low",this.el.timer,e<=10?"low txt":t.finale?"fin txt":"txt","className");const n=Math.floor(t.city*100);this.put("cityW",this.el.cityFill,Math.min(100,t.city*100).toFixed(1)+"%","width"),this.put("cityP",this.el.cityPct,P("CITY {0}%",n)),this.put("lvl",this.el.lvl,`LV ${t.level}${t.stage?` <small>${P(t.stage)}</small>`:""}`,"innerHTML"),this.put("xp",this.el.xpFill,(t.xp*100).toFixed(1)+"%","width"),this.el.dash.style.setProperty("--cd",t.dashCd.toFixed(3))}stars(t,e=!1){const n=this.el.wanted.children;for(let i=0;i<n.length;i++)n[i].classList.toggle("on",i<t);e&&this.restart(this.el.wanted,"flash")}bars(t,e,n){this.put("hpW",this.el.hpFill,(Math.max(0,t)*100).toFixed(1)+"%","width"),this.put("rageW",this.el.rageFill,(Math.max(0,e)*100).toFixed(1)+"%","width");const i=n||e>=1;this.put("rageFull",this.el.rageBar,i?"bar rage full":"bar rage","className"),this.put("rageLbl",this.el.rageLbl,P(n?"RAMPAGE!":"RAMPAGE"))}showPick(t,e,n,i=-1){const s=this.el.pickCards;s.innerHTML="",this.el.pickTitle.textContent=P("LEVEL {0}!",t),e.forEach((o,a)=>{const l=document.createElement("button");l.className=`pcard ${o.kind}${o.lv===0?" new":""}${a===i?" rec":""}${o.combo?" pcombo":""}`,l.style.animationDelay=(a*.08).toFixed(2)+"s";const c=o.kind==="extra"?P("BONUS"):o.lv===0?P("NEW!"):`LV ${o.lv} → ${o.lv+1}`,h=o.max?"●".repeat(o.lv+1)+"○".repeat(Math.max(0,o.max-o.lv-1)):"",u=o.kind==="active"?P("AUTO POWER"):o.kind==="passive"?P("PASSIVE"):"",f=o.combo?`<span class="pk-combo">${ke(o.combo.icons[0])}${ke(o.combo.icons[1])} ${P("COMBO!")}<em> ${o.combo.name}</em></span>`:"";l.innerHTML=f+`<span class="pk-key">${a+1}</span><span class="pk-ic">${ke(o.icon)}</span><span class="pk-tx"><span class="pk-nm">${o.name}</span><span class="pk-lv">${c}</span><span class="pk-ds">${o.desc}</span><span class="pk-pips">${h}</span><span class="pk-tag">${u}</span></span>`+(a===i?`<span class="pk-auto">${P("AUTO")}</span><span class="pk-timer"><i></i></span>`:""),l.addEventListener("click",d=>{d.stopPropagation(),n(a)}),s.appendChild(l)}),this.pickBar=s.querySelector(".pk-timer i"),this.show("pick",!0),document.getElementById("ui").classList.add("picking")}pickTimer(t){this.pickBar&&(this.pickBar.style.transform=`scaleX(${Cb(t).toFixed(3)})`)}hidePick(){this.show("pick",!1),this.pickBar=null,document.getElementById("ui").classList.remove("picking")}skillBar(t,e=[]){const n=t.map(s=>s.id+s.lv+(s.evo?"*":"")).join(",")+"|"+e.map(s=>s.id).join(","),i=this.el.skillBar;this.cache.skills!==n&&(this.cache.skills=n,i.innerHTML=t.map(s=>`<div class="sk ${s.kind}${s.evo?" evo":""}">${ke(s.icon)}<b>${s.lv}</b>${s.kind==="active"&&!s.evo?'<i class="ev"></i>':""}</div>`).join("")+e.map(s=>`<div class="sk cmb" title="${s.name}">${ke(s.icons[0])}${ke(s.icons[1])}</div>`).join(""));for(let s=0;s<t.length;s++){const o=i.children[s];if(!o)continue;const a=t[s],l=a.cd.toFixed(2);o.dataset.cd!==l&&(o.dataset.cd=l,o.style.setProperty("--cd",l));const c=a.ev.toFixed(2);o.dataset.ev!==c&&(o.dataset.ev=c,o.style.setProperty("--ev",c)),o.classList.toggle("fire",a.flash>0)}}hurt(){this.restart(this.el.fx,"hurt")}rampage(t){this.el.fx.classList.toggle("rampage",t)}timeBonus(t){this.el.tbonus.textContent=P("+{0}s",t.toFixed(1)),this.restart(this.el.tbonus,"show")}restart(t,e){t.classList.remove(e),t.offsetWidth,t.classList.add(e)}hint(t){t?(this.put("hintT",this.el.hintText,t),this.el.hint.classList.add("show")):this.el.hint.classList.remove("show")}boss(t,e=null,n=null){const i=t===null;this.put("bossHidden",this.el.bossBar,i?"hidden":"","className"),!i&&(this.put("bossW",this.el.bossFill,(t*100).toFixed(1)+"%","width"),this.bossLbl||(this.bossLbl=this.el.bossBar.querySelector(".txt")),this.put("bossL",this.bossLbl,e||P("TOWER")),this.put("bossC",this.el.bossFill,n||"","background"))}countUp(t,e,n=900,i=0){const s=performance.now(),o=a=>{const l=Math.min(1,(a-s)/n);t.textContent=Kt(i+(e-i)*(1-Math.pow(1-l,3))),l<1&&requestAnimationFrame(o)};t.textContent=Kt(i),requestAnimationFrame(o)}bumpCash(){const t=this.el.cashPill;t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump")}levelUp(){const t=this.el.levelBox;t.classList.remove("up"),t.offsetWidth,t.classList.add("up")}combo(t){const e=this.el.combo;if(t<3){this.comboShown&&e.classList.remove("show"),this.comboShown=0;return}if(t===this.comboShown)return;this.comboShown=t;const n=(1+Math.min(t,40)*.05).toFixed(2).replace(/0$/,"");e.innerHTML=`x${t}<small>${P("COMBO · CASH x{0}",n)}</small>`,e.style.color=t>=30?"#ff4a3d":t>=15?"#ff9a3c":"#ffcf3a",e.classList.add("show"),e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}banner(t,e="",n=!1,i=2){const s=performance.now();if(s<this.bannerBusy&&i<=this.bannerPrio){if(i<3){this.toast(t,e,n?"gold":"");return}const a=this.bannerQ=this.bannerQ||[];a.push([t,e,n,i]),a.length>2&&a.shift(),clearTimeout(this.bannerQT),this.bannerQT=setTimeout(()=>this.flushBanner(),this.bannerBusy-s+80);return}this.bannerBusy=s+1150,this.bannerPrio=i;for(const a of this.fl)a.on&&a.d.classList.contains("big")&&(a.t=Math.max(a.t,a.T*.72));const o=this.el.banner;o.innerHTML=t+(e?`<small>${e}</small>`:""),o.className="banner txt"+(n?" gold":"")+(this.el.hud.classList.contains("hidden")?" onres":"")+(this.el.results.classList.contains("hidden")?"":" low"),o.offsetWidth,o.classList.add("show")}flushBanner(){const t=this.bannerQ;if(!t||!t.length)return;const e=t.shift();this.bannerBusy=0,this.banner(...e),t.length&&(this.bannerQT=setTimeout(()=>this.flushBanner(),1230))}bannerOn(){return performance.now()<(this.bannerBusy||0)+450}toast(t,e="",n=""){const i=this.el.toasts,s=document.createElement("div");for(s.className="toast"+(n?" "+n:""),s.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,i.appendChild(s);i.children.length>3;)i.firstChild.remove();setTimeout(()=>s.remove(),2900)}clearToasts(){this.el.toasts.innerHTML="",this.bannerBusy=0,this.bannerQ=[],clearTimeout(this.bannerQT)}finale(t){this.el.fx.classList.toggle("finale",t),this.el.finTag.classList.toggle("on",t)}floater(t,e,n,i=!1){const s=performance.now(),o=!/^[+-]?\$|%$/.test(n),a=(this.flLast=this.flLast||{})[n];if(o&&a&&s-a.t<600&&Math.abs(a.x-t)<200)return;if(this.flLast[n]={t:s,x:t},this.bannerOn()){if(i&&o)return;const d=this.el.banner.getBoundingClientRect();d.height&&e>d.top-30&&e<d.bottom+70&&(e=d.bottom+80)}const l=this.fl[this.flNext];this.flNext=(this.flNext+1)%this.fl.length,l.on=!0,l.x=t+(Math.random()-.5)*30,l.y=e-10,l.t=0,l.T=i?1.3:.85,l.d.textContent=n,l.d.className=i?"fl big":"fl";const c=this.el.floaters.clientWidth;if(l.x<160||l.x>c-160){const d=l.d.offsetWidth*1.2/2+6;l.x=Math.min(Math.max(l.x,d),c-d)}l.y=Math.max(l.y,96);const h=this.hudRectsFn?this.hudRectsFn():[],u=this.el.floaters.clientHeight||innerHeight,f=n.length*(i?12:7);for(const d of h)l.x+f>d.left-8&&l.x-f<d.right+8&&l.y>d.top-30&&l.y<d.bottom+80&&(l.y=d.top>u*.5?d.top-40:d.bottom+90)}updateFloaters(t){for(const e of this.fl){if(!e.on)continue;e.t+=t;const n=e.t/e.T;if(n>=1){e.on=!1,e.d.style.opacity="0";continue}const i=e.y-70*(1-Math.pow(1-n,2)),s=n<.15?.6+n/.15*.6:1.2-Math.min(.2,(n-.15)*.6);e.d.style.transform=`translate(${e.x}px, ${i}px) translate(-50%, -50%) scale(${s})`,e.d.style.opacity=String(n>.7?(1-n)/.3:1)}}results(t,e){this.el.banner.className="banner txt",this.el.resTitle.textContent=P(t.boss?"CITY CRUSHED!":t.wrecked?"WRECKED!":t.quit?"ROUND OVER":"TIME'S UP!"),this.countUp(this.el.resEarned,t.earned),this.el.resStats.innerHTML=`<span>${P("Destroyed")} <b>${Math.floor(t.city*100)}%</b></span><span>${P("Best combo")} <b>x${t.bestCombo}</b></span><span>${P("Reached")} <b>LV ${t.level}</b>${t.stage?` <b class="res-ms">${P(t.stage)}</b>`:""}</span><span>${P("Smashed")} <b>${t.smashed}</b></span><span>${P("Cops & tanks")} <b>${t.cops||0}</b></span>`+(t.missions?`<span>${P("Missions")} <b><i class="ck">✓</i>${t.missions.done}</b>${t.missions.cash?` <b class="res-ms">+$${Kt(t.missions.cash)}</b>`:""}</span>`:"")+(t.powers&&t.powers.length?`<span class="res-pw">${P("Powers")} ${t.powers.map(n=>`${ke(n.icon)}<b>${n.lv}${n.evo?"★":""}</b>`).join(" ")}</span>`:"")+(t.combos&&t.combos.length?`<span class="res-cmb">${P("Combos")} ${t.combos.map(n=>`<b>${n.name}</b>`).join(" · ")}</span>`:"")+(t.joke?`<span class="res-new">${P("BOSS DOWN!")} <b>${t.joke}</b></span>`:"")+(t.newCity?`<span class="res-new">${ke(t.newCity.icon)} ${P("{0} UNLOCKED! Pick it below",P(t.newCity.name))}</span>`:""),this.el.bank.textContent=Kt(e),t.headline&&(St("headline").innerHTML=`<small>${P("THE DAILY RUBBLE")}</small>${t.headline}`),t.legend&&this.legend(t.legend,t.map),this.el.dailyNext.innerHTML=this.tomorrowCard(t.dailyNext)}wanted(t){const e=St("poster");if(e){if(!t||!t.bounty&&!t.conq){e.classList.add("hidden");return}e.classList.remove("hidden"),e.classList.toggle("gold",!!t.gold),e.classList.toggle("sk-chrome",t.skin==="chrome"),e.style.setProperty("--mc",t.skinCss||t.monster.color),e.innerHTML=`<div class="pw-head">${P("WANTED")}</div><img class="pw-img" src="./portraits/${t.monster.id}.png" alt="" draggable="false"><div class="pw-rank">${P(t.rank.name)}</div><div class="pw-bounty"><small>${P("BOUNTY")}</small> $${Kt(t.bounty)}</div>`+this.rankBar(t)+(t.total?`<div class="pw-conq">🚩 ${P("Districts {0}/{1}",t.conq,t.total)}</div>`:"")}}rankBar(t){return t.next?`<div class="pw-bar"><i style="width:${Math.round(t.frac*100)}%"></i></div><div class="pw-next">${P("Next: {0} at ${1}",P(t.next.name),Kt(t.next.min))}</div>`:`<div class="pw-next">${P("MAX RANK")}</div>`}legend(t,e){const n=St("legend");if(!n)return;const i=t.rankUp&&t.prevBounty!=null?{...t,...xc(t.prevBounty)}:t,s=e.cells.map(l=>`<i class="cm-${l}"${l==="done"||l==="new"?` style="--mc:${e.color}"`:""}></i>`).join("");n.innerHTML=`<div class="lg-poster${t.gold?" gold":""}${t.skin==="chrome"?" sk-chrome":""}" style="--mc:${t.skinCss||t.monster.color}"><div class="pw-head">${P("WANTED")}</div><img class="pw-img" src="./portraits/${t.monster.id}.png" alt="" draggable="false"><div class="pw-rank">${P(i.rank.name)}</div><div class="pw-bounty"><small>${P("BOUNTY")}</small> $<span id="lgBounty">${Kt(t.prevBounty??t.bounty)}</span></div>`+this.rankBar(i)+`<button class="share-btn">📸 ${P("SHARE POSTER")}</button></div><div class="lg-map"><div class="cm-title">${P("CONQUEST")} <b>${t.conq}/${t.total}</b></div><div class="cmap" style="--n:${e.n}">${s}</div><div class="cm-key"><span><i class="cm-done" style="--mc:${e.color}"></i>${P("Yours")}</span><span><i class="cm-hot"></i>${P("Hot today")}</span><span><i class="cm-plaza"></i>${P("Tower")}</span></div><div class="cm-tip">${t.conq>=t.total&&t.total?P("City conquered! Your golden statue stands in the plaza."):P("Flatten every building in a district at once (before it rebuilds) to plant your flag")}</div></div>`;const o=n.querySelector(".share-btn");o&&o.addEventListener("click",()=>{if(o.disabled||!this.onShare)return;o.disabled=!0;const l=o.textContent;o.textContent="⏳ …",Promise.resolve(this.onShare()).finally(()=>{o.disabled=!1,o.textContent=l})}),t.prevBounty!=null&&t.prevBounty!==t.bounty&&this.countUp(St("lgBounty"),t.bounty,1600,t.prevBounty);const a=St("rankStrip");a&&(a.classList.toggle("hidden",!t.rankUp),a.classList.remove("done"),t.rankUp&&(a.innerHTML=`<img class="rs-img" src="./portraits/${t.monster.id}.png" alt="" draggable="false"><div class="rs-mid"><div class="rs-rank">${P(i.rank.name)}</div><div class="rs-bar"><i style="width:${Math.round((i.frac||0)*100)}%"></i></div><div class="rs-b">${P("BOUNTY")} $<span id="rsBounty">${Kt(t.prevBounty)}</span></div></div>`,this.countUp(St("rsBounty"),t.bounty,1600,t.prevBounty)))}arrow(t,e){this.arrows=this.arrows||{};let n=this.arrows[t];if(n||(n=this.arrows[t]=document.createElement("div"),n.className="edge-arrow "+t+" hidden",n.innerHTML="<i></i><b></b>",this.el.hud.appendChild(n)),!e){n.classList.contains("hidden")||n.classList.add("hidden");return}n.classList.remove("hidden"),n.style.left=(e.x+1)/2*100+"%",n.style.top=(1-e.y)/2*100+"%",n.firstChild.style.transform="rotate("+e.a+"rad)",this.put("arrowT"+t,n.lastChild,e.text)}rankUp(t,e){const n=document.querySelector(".lg-poster"),i=St("rankStrip");for(const s of[n&&n.querySelector(".pw-bar i"),i&&i.querySelector(".rs-bar i")])s&&requestAnimationFrame(()=>{s.style.transition="width 1.5s ease-in",s.style.width="100%"});clearTimeout(this.stampT),this.stampT=setTimeout(()=>{if(!this.el.results.classList.contains("hidden")){if(n){n.querySelector(".pw-rank").textContent=P(t.rank.name);const s=n.querySelector(".pw-bar")||n.querySelector(".pw-next"),o=document.createElement("div");if(o.innerHTML=this.rankBar(t),s){const l=n.querySelector(".pw-next");l&&l!==s&&l.remove(),s.replaceWith(...o.childNodes)}const a=document.createElement("div");a.className="pw-stamp",a.textContent=P("PROMOTED!"),n.appendChild(a),n.classList.add("rank-up")}if(i&&!i.classList.contains("hidden")){i.querySelector(".rs-rank").innerHTML=`<small>${P("PROMOTED!")}</small> ${P(t.rank.name)}`;const s=i.querySelector(".rs-bar i");s.style.transition="none",s.style.width=Math.round((t.frac||0)*100)+"%",i.classList.add("done")}this.banner(P("NEW TITLE!"),P(t.rank.name),!0,3),e&&e()}},1650)}goldBtn(t,e){const n=St("goldRow");if(!n)return;n.innerHTML="";const i=[{id:"",name:"NORMAL",open:!0},{id:"gold",name:"GOLDEN",open:!!t.goldOpen,how:"Conquer a whole city"},{id:"chrome",name:"CHROME",open:(t.skins||[]).includes("chrome"),how:"Day 7 login reward"}];for(const s of i){const o=document.createElement("button"),a=(t.skin||"")===s.id;o.className="skin-btn"+(a?" on":"")+(s.open?"":" locked")+(s.id?" sk-"+s.id:""),o.innerHTML=s.open?P(s.name):`${ke("lock")} ${P(s.name)}<small>${P(s.how)}</small>`,o.disabled=!s.open||a,s.open&&!a&&o.addEventListener("click",()=>e(s.id)),n.appendChild(o)}}shop(t,e){const n=this.el.shop;n.innerHTML="",Hy.forEach((i,s)=>{const o=t.upg[i.id],a=o>=i.max,l=Nd(i,o),c=document.createElement("div");c.className="card",c.innerHTML=`<div class="ic">${ke(i.icon)}</div><div class="nm">${P(i.name)}</div><div class="lv">LV ${o}${a?" "+P("(MAX)"):""}</div><div class="ef">${a?i.eff(o):"&rarr; "+i.eff(o+1)}</div>`;const h=document.createElement("button");h.className="buy",h.textContent=a?P("MAX"):`$${Kt(l)}`,h.disabled=a||t.cash<l,h.disabled||c.classList.add("can"),h.addEventListener("click",u=>{u.stopPropagation(),e(i,s)}),h.disabled||c.addEventListener("click",()=>e(i,s)),c.appendChild(h),n.appendChild(c)}),this.el.bank.textContent=Kt(t.cash)}cities(t,e){const n=this.el.cities;n.innerHTML="";for(const i of $i){const s=fc(t,i),o=(t.city||"sunny")===i.id&&s,a=document.createElement("div");a.className=`ccard ${i.theme}${o?" sel":""}${s?"":" locked"}`,a.innerHTML=`<div class="cic">${ke(s?i.icon:"lock")}</div><div class="ctx"><div class="cnm">${P(i.name)}</div><div class="ctg">${P(i.tag)}</div></div>`;const l=document.createElement("button");l.className="mbtn",l.innerHTML=o?P("HERE"):s?P("GO"):`${ke("lock")} ${P("TOPPLE THE TOWER")}`,l.disabled=o||!s,l.addEventListener("click",()=>e(i.id)),a.appendChild(l),n.appendChild(a)}}monsters(t,e){const n=this.el.monsters;n.innerHTML="";for(const i of qi){const s=Od(t,i),o=t.monster===i.id,a=document.createElement("div");a.className="mcard"+(o?" sel":"")+(s.owned?"":" locked"),a.style.setProperty("--mc",i.color),a.innerHTML=`<img class="mimg" src="./portraits/${i.id}.png" alt="${P(i.name)}" draggable="false"><div class="mnm">${P(i.name)}</div><div class="mtg">${P(i.tag)}</div>`;const l=document.createElement("button");l.className="mbtn",l.innerHTML=o?P("PLAYING"):s.owned?P("PLAY"):s.gift?"🎁 "+P("Daily login gift"):s.cost?P("UNLOCK {0}",Kt(s.cost)):s.free?P("UNLOCK!"):`${ke("lock")} ${P("TOPPLE THE TOWER")}`,l.disabled=o||!s.owned&&!(s.canBuy||s.free),l.addEventListener("click",()=>e(i.id)),a.appendChild(l),n.appendChild(a)}}flashCard(t){const e=this.el.shop.children[t];e&&(e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash"))}}const Rf="wreckball_city_v1",Cf=()=>({cash:0,upg:{start:0,speed:0,time:0,cash:0,dash:0,armor:0},best:0,rounds:0,bossKills:0,muted:!1,vol:{music:1,sfx:1},quality:"auto",daily:null,monster:"rex",city:"sunny",owned:["rex"],lang:"auto",infamy:0,conq:{},hotDone:"",hot:{},towers:{},smashBest:0,gold:!1,skin:"",skins:[],rankSeen:0,autoPick:!1}),Ee={data:Cf(),load(){try{const r=localStorage.getItem(Rf);if(r){const t=JSON.parse(r),e=Cf();this.data={...e,...t,upg:{...e.upg,...t.upg||{}},vol:{...e.vol,...t.vol||{}},conq:{...t.conq||{}},hot:{...t.hot||{}},towers:{...t.towers||{}}},t.infamy==null&&t.rounds&&(this.data.infamy=Math.round((t.best||0)*t.rounds*.6),this.data.rankSeen=-1),t.skin==null&&t.gold&&(this.data.skin="gold"),t.towers==null&&t.bossKills&&(this.data.towers={sunny:t.bossKills}),t.smashBest==null&&(this.data.smashBest=Math.round((t.best||0)*.6))}}catch{}return this.data},write(){try{localStorage.setItem(Rf,JSON.stringify(this.data))}catch{}}},vl=[{id:"topple",stat:"topples",t:[8,15,25],w:1,text:r=>P("Topple {0} buildings",r)},{id:"tall",stat:"tall",t:[2,4,6],w:1.2,text:r=>P("Topple {0} skyscrapers",r)},{id:"cars",stat:"cars",t:[8,14,20],w:1,text:r=>P("Smash {0} cars",r)},{id:"cops",stat:"cops",t:[10,20,35],w:1.1,text:r=>P("Wreck {0} police",r)},{id:"combo",stat:"combo",t:[30,60,120],w:1,text:r=>P("Hit a x{0} combo",r)},{id:"city",stat:"city",t:[20,35,50],w:1.2,text:r=>P("Destroy {0}% of the city",r)},{id:"booms",stat:"booms",t:[4,8,12],w:1,text:r=>P("Blow up {0} explosives",r)},{id:"stars",stat:"stars",t:[3,4,5],w:1.2,text:r=>P("Reach {0} wanted stars",r)},{id:"level",stat:"level",t:[7,10,13],w:1,rel:!0,text:r=>P("Reach LV {0}",r)},{id:"rush",stat:"rush",t:[1,1,1],w:1.5,min:1,text:()=>P("Topple 3 skyscrapers in 20s")}],Lb=20,Ib=new Set(["topples","tall","cars","cops","booms"]),Db=2.5;class Nb{constructor(){this.list=[],this.c={},this.done=[],this.uid=0}start(t,e){this.tier=t.rounds<3?0:t.rounds<10?1:2;const n=t.smashBest!=null?t.smashBest:(t.best||0)*.6;this.unit=Math.max(1e3,Math.round(n*.06/100)*100),this.c={topples:0,tall:0,cars:0,cops:0,combo:0,city:0,booms:0,stars:0,level:e,rush:0},this.tallT=[],this.done=[],this.chain=0;const i=vl.filter(o=>(o.min||0)<=this.tier),s=[];for(;s.length<3&&i.length;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);this.list=s.map(o=>this.make(o,this.tier,o.t[this.tier]+(o.rel?e:0),0,!1)),this.changed=!0}make(t,e,n,i,s){return{id:t.id,stat:t.stat,goal:n,base:i,fresh:s,uid:++this.uid,get text(){return t.text(n)},cash:Math.round(this.unit*t.w*(1+.25*e)/100)*100,done:!1,doneAt:0}}next(t){const e=Math.min(2,this.tier+1+Math.floor(this.chain/3)),n=this.c,i=new Set(this.list.filter(a=>a!==t).map(a=>a.id)),s=vl.filter(a=>(a.min||0)<=e&&!i.has(a.id)&&a.id!==t.id);let o=vl.find(a=>a.id===t.id&&(a.min||0)<=e);for(;;){if(!s.length){if(!o)break;s.push(o),o=null}const a=s.splice(Math.floor(Math.random()*s.length),1)[0],l=a.t[e];if(Ib.has(a.stat))return this.make(a,e,l,n[a.stat],!0);let c;if(a.stat==="combo"?c=Math.max(l,Math.ceil((n.combo+15)/10)*10):a.stat==="city"?c=n.city>=85?0:Math.min(95,Math.max(l,Math.ceil((n.city+8)/5)*5)):a.stat==="stars"?c=n.stars>=5?0:Math.max(l,n.stars+1):a.stat==="level"?c=n.level+3+e:c=n.rush>=1?0:1,c>0)return this.make(a,e,c,0,!0)}return null}refill(t){for(let e=0;e<this.list.length;e++){const n=this.list[e];if(!n.done||t-n.doneAt<Db)continue;const i=this.next(n);i&&(this.list[e]=i,this.chain++,this.changed=!0)}}add(t,e=1){this.c[t]+=e,this.changed=!0}max(t,e){e<=this.c[t]||(this.c[t]=e,this.changed=!0)}topple(t,e){if(this.add("topples"),!(t<Lb)){for(this.add("tall"),this.tallT.push(e);this.tallT.length&&this.tallT[0]<e-20;)this.tallT.shift();this.tallT.length>=3&&this.max("rush",1)}}check(t=0){if(!this.changed)return[];this.changed=!1;const e=[];for(const n of this.list)n.done||this.c[n.stat]-n.base<n.goal||(n.done=!0,n.doneAt=t,this.done.push(n),e.push(n));return e}progress(t){return Math.min(t.goal,Math.floor(this.c[t.stat]-t.base))}get doneCount(){return this.done.length}get doneCash(){return this.done.reduce((t,e)=>t+e.cash,0)}}const Ub=[1,1.5,2,2.5,3,3.5,5],Jc=[[2,{monster:"magma"}],[5,{monster:"volt"}],[7,{skin:"chrome"}]],Qc=(r,t)=>t.monster?(r.owned||[]).includes(t.monster):(r.skins||[]).includes(t.skin);function tp(r,t){for(const[e,n]of Jc)if(e<=t&&!Qc(r,n))return n;return null}function Ob(r,t){for(const[e,n]of Jc)if(!Qc(r,n))return{day:Math.max(e,t),gift:n};return null}const ep=r=>r?r.claims!=null?r.claims:r.streak||0:0,aa=r=>`${r.getFullYear()}-${r.getMonth()+1}-${r.getDate()}`;function np(r,t){const e=Math.max(3e3,r.best*.2);return Math.round(e*Ub[Math.min(t,7)-1]/100)*100}function kb(r,t=new Date){const e=aa(t),n=r.daily||{day:"",streak:0};if(n.day===e)return null;const i=aa(new Date(t.getFullYear(),t.getMonth(),t.getDate()-1)),s=n.day===i?n.streak+1:1,o=ep(n)+1;return{streak:s,n:o,cash:np(r,s),gift:tp(r,o)}}function Fb(r,t,e=new Date){r.daily={day:aa(e),streak:t.streak,claims:t.n},r.cash+=t.cash;const n=t.gift;n&&n.monster&&(r.owned=[...new Set([...r.owned||["rex"],n.monster])]),n&&n.skin&&(r.skins=[...new Set([...r.skins||[],n.skin])])}function zb(r,t=new Date){r.daily={day:aa(t),streak:1,claims:1}}function Pf(r){const t=r.daily||{streak:0},e=(t.streak||0)+1,n=ep(t),i=n+1,s=Math.floor(n/7)*7,o=[1,2,3,4,5,6,7].map(a=>{const l=s+a,c=Jc.find(([h,u])=>!Qc(r,u)&&Math.max(h,i)===l);return c?c[1]:null});return{streak:i,cash:np(r,e),gift:tp(r,i),next:Ob(r,i),have:n-s,gifts:o,off:s}}const Dn=[{key:"fun",q:"How fun is it?",big:!0,opts:[{id:1,ic:"😴",label:"Boring",zh:"无聊"},{id:2,ic:"🙂",label:"OK",zh:"还行"},{id:3,ic:"😀",label:"Fun",zh:"好玩"},{id:4,ic:"🤩",label:"Awesome!",zh:"超好玩"}]},{key:"best",q:"Best part?",opts:[{id:"smash",ic:"💥",label:"Smashing buildings",zh:"拆楼"},{id:"chase",ic:"🚓",label:"Fighting police & tanks",zh:"打警察坦克"},{id:"grow",ic:"📈",label:"Growing huge",zh:"越长越大"},{id:"powers",ic:"⚡",label:"Powers",zh:"技能"},{id:"tower",ic:"🗼",label:"Toppling the tower",zh:"推倒巨塔"},{id:"monsters",ic:"🦖",label:"New monsters",zh:"解锁怪兽"}]},{key:"worst",q:"Most annoying?",opts:[{id:"controls",ic:"🎮",label:"Controls",zh:"操作"},{id:"short",ic:"⏱️",label:"Rounds too short",zh:"一局太短"},{id:"samey",ic:"🔁",label:"Gets repetitive",zh:"玩久了重复"},{id:"lag",ic:"🐢",label:"Laggy",zh:"卡顿"},{id:"hard",ic:"😵",label:"Too hard",zh:"太难"},{id:"none",ic:"👍",label:"Nothing",zh:"没有"}]}],vc=(r,t)=>{const e=Dn.find(n=>n.key===r);return e&&e.opts.find(n=>n.id===t)};function Bb(r){if(!r||!Dn.some(n=>r[n.key]!==void 0))return"反馈: 还没填";const t=n=>(vc(n,r[n])||{zh:"-"}).zh,e=vc("fun",r.fun);return`反馈: 好玩度 ${e?`${e.id}/4(${e.zh})`:"-"} · 最爽: ${t("best")} · 最烦: ${t("worst")}`}class Hb{constructor(t,e,n){this.pt=t,this.el=e,this.body=e.querySelector(".fb-body"),this.onDone=n,this.cur=-1,this.editing=!1,this.body.addEventListener("click",i=>this.click(i))}answers(){return this.pt.feedback()||{}}firstOpen(t=-1){const e=this.answers();for(let n=t+1;n<Dn.length;n++)if(e[Dn[n].key]===void 0)return n;for(let n=0;n<=t;n++)if(e[Dn[n].key]===void 0)return n;return-1}show(){!this.pt||!this.pt.on||(this.el.classList.remove("hidden"),this.editing=!1,this.cur=this.firstOpen(),this.render())}click(t){const e=t.target.closest("button");if(!e)return;if(e.dataset.edit!==void 0){this.editing=!0,this.cur=0,this.render();return}if(e.dataset.i===void 0||this.cur<0)return;const n=Dn[this.cur];this.pt.setFeedback(n.key,n.opts[+e.dataset.i].id);const i=this.cur;this.cur=this.editing?i+1<Dn.length?i+1:-1:this.firstOpen(i),this.cur<0&&(this.editing=!1,this.onDone&&this.onDone()),this.render(this.cur<0)}render(t=!1){const e=this.answers();if(this.cur<0){const s=Dn.map(o=>{const a=vc(o.key,e[o.key]);return a?`${a.ic} ${P(a.label)}`:""}).filter(Boolean);this.body.innerHTML=(t?`<div class="fb-thanks">${P("Thanks! Now copy it to the group chat 👇")}</div>`:"")+`<div class="fb-done">${s.join(" · ")} <button class="fb-edit" data-edit>${P("Change")}</button></div>`;return}const n=Dn[this.cur],i=n.opts.map((s,o)=>`<button class="fb-opt${e[n.key]===s.id?" on":""}" data-i="${o}"><span class="e">${s.ic}</span><span>${P(s.label)}</span></button>`).join("");this.body.innerHTML=`<div class="fb-head">${P("QUICK FEEDBACK")} <span class="fb-step">${this.cur+1}/${Dn.length}</span></div><div class="fb-q">${P(n.q)}</div><div class="fb-opts${n.big?" big":""}">${i}</div>`}}const bs=1080,_l=1350,yi='"Arial Black", "Segoe UI Black", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif',Gb='Georgia, "Times New Roman", "Songti SC", "SimSun", serif';function Vb(r){return new Promise(t=>{const e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=r})}function Wb(r,t,e,n){const i=/[㐀-鿿]/.test(t),s=i?[...t]:t.split(" "),o=i?"":" ",a=[];let l="";for(const c of s){const h=l?l+o+c:c;r.measureText(h).width>e&&l?(a.push(l),l=c):l=h}return l&&a.push(l),a.length>n&&(a.length=n,a[n-1]=a[n-1].replace(/.{0,2}$/,"…")),a}function Ho(r,t,e,n,i=yi,s="900"){let o=e;do{if(r.font=`${s} ${o}px ${i}`,r.measureText(t).width<=n)break;o-=2}while(o>14);return o}async function qb(r){const{L:t,map:e}=r,n=document.createElement("canvas");n.width=bs,n.height=_l;const i=n.getContext("2d"),s=t.skinCss||t.monster.color;i.fillStyle="#1c2236",i.fillRect(0,0,bs,_l),i.save(),i.translate(bs/2,_l/2),i.rotate(-.012);const o=980,a=1250,l=i.createLinearGradient(0,-a/2,0,a/2);l.addColorStop(0,t.gold?"#fff2b8":"#f5e6c0"),l.addColorStop(1,t.gold?"#ffc94a":"#e4c98a"),i.shadowColor="rgba(0,0,0,0.55)",i.shadowBlur=40,i.shadowOffsetY=14,i.fillStyle=l,i.fillRect(-o/2,-a/2,o,a),i.shadowColor="transparent";const c=i.createRadialGradient(0,0,a*.35,0,0,a*.75);c.addColorStop(0,"rgba(120,70,20,0)"),c.addColorStop(1,"rgba(120,70,20,0.28)"),i.fillStyle=c,i.fillRect(-o/2,-a/2,o,a),i.strokeStyle="rgba(80,45,10,0.75)",i.lineWidth=6,i.strokeRect(-o/2+22,-a/2+22,o-44,a-44),i.lineWidth=2,i.strokeRect(-o/2+34,-a/2+34,o-68,a-68),i.restore(),i.textAlign="center",i.textBaseline="alphabetic";const h=bs/2;i.fillStyle="#7a1c0c",Ho(i,P("WANTED"),140,820),i.fillText(P("WANTED"),h,190),i.fillStyle="#6a4a2a",Ho(i,P("DEAD OR ALIVE · FOR CRIMES AGAINST {0}",r.cityName.toUpperCase()),28,840,yi,"800"),i.fillText(P("DEAD OR ALIVE · FOR CRIMES AGAINST {0}",r.cityName.toUpperCase()),h,232);const u=await Vb(`./portraits/${t.monster.id}.png`),f=360,d=h-f/2,m=260,x=i.createRadialGradient(d+f/2,m+f*.4,20,d+f/2,m+f/2,f*.7);x.addColorStop(0,"#ffffff"),x.addColorStop(.35,s),x.addColorStop(1,"#2a2f3a"),i.fillStyle=x,i.fillRect(d,m,f,f),u&&(t.skin&&(i.filter=t.skin==="gold"?"sepia(1) saturate(4) hue-rotate(-12deg) brightness(1.1)":"grayscale(1) brightness(1.25) contrast(1.1)"),i.drawImage(u,d,m,f,f),i.filter="none"),i.strokeStyle="#3a2410",i.lineWidth=10,i.strokeRect(d,m,f,f),i.fillStyle="#3a2410",Ho(i,P(t.rank.name),60,860),i.fillText(P(t.rank.name),h,690),i.font=`800 28px ${yi}`,i.fillStyle="#6a4a2a",i.fillText(P("BOUNTY"),h,730),i.fillStyle="#7a1c0c",Ho(i,"$"+Kt(t.bounty),90,860),i.fillText("$"+Kt(t.bounty),h,815);let g=845;if(r.headline){i.font=`900 32px ${Gb}`;const E=Wb(i,r.headline.toUpperCase(),820,2),_=30+E.length*40;i.save(),i.translate(h,g+_/2),i.rotate(-.015),i.fillStyle="#f7f4ea",i.fillRect(-440,-_/2,880,_),i.strokeStyle="#1b1b1b",i.lineWidth=4,i.beginPath(),i.moveTo(-440,-_/2+4),i.lineTo(440,-_/2+4),i.moveTo(-440,_/2-4),i.lineTo(440,_/2-4),i.stroke(),i.fillStyle="#1b1b1b",E.forEach((y,R)=>i.fillText(y,0,-_/2+50+R*40)),i.restore(),g+=_+20}else g+=30;const p=g,M=120;i.textAlign="left",i.font=`900 30px ${yi}`,i.fillStyle="#7a1c0c",i.fillText(P("CRIMES"),M,p+30),i.font=`800 26px ${yi}`,r.stats.slice(0,4).forEach(([E,_],y)=>{const R=p+74+y*42;i.fillStyle="#3a2410",i.fillText(E,M,R),i.textAlign="right",i.fillStyle="#7a1c0c",i.fillText(_,600,R),i.textAlign="left"});const b=e.n,v=160,I=bs-130-v,T=p+46,S=v/b;return i.fillStyle="rgba(58,36,16,0.85)",i.fillRect(I-8,T-8,v+16,v+16),e.cells.forEach((E,_)=>{const y=_%b,R=Math.floor(_/b);i.fillStyle=E==="done"||E==="new"?e.color:E==="plaza"?"#2c4a8a":E==="none"?"#6b5a40":"#d9c9a0",i.fillRect(I+y*S+2,T+R*S+2,S-4,S-4)}),i.textAlign="center",i.font=`900 30px ${yi}`,i.fillStyle="#7a1c0c",i.fillText(`🚩 ${t.conq}/${t.total}`,I+v/2,p+30),i.fillStyle="#3a2410",i.fillRect(96,1196,bs-192,64),i.fillStyle="#ffd23a",i.font=`900 34px ${yi}`,i.fillText("KAIJU CITY SMASH",h,1232),i.fillStyle="#f5e6c0",i.font=`800 18px ${yi}`,i.fillText(P("Can you beat my bounty?"),h,1254),n}async function Xb(r){if(document.querySelector(".share-box"))return null;const t=await qb(r),e=t.toDataURL("image/png"),n=await new Promise(h=>t.toBlob(h,"image/png")),i="kaiju-wanted.png",s=n&&typeof File<"u"?new File([n],i,{type:"image/png"}):null,o=!!(s&&navigator.canShare&&navigator.canShare({files:[s]})),a=document.createElement("div");a.className="share-box",a.innerHTML=`<div class="sh-card"><img class="sh-img" alt="" src="${e}"><div class="sh-side"><div class="sh-hint">${P("Long-press or right-click the picture to save it")}</div><div class="sh-btns">${o?`<button class="buy sh-share">${P("SHARE")}</button>`:""}<a class="buy sh-save" download="${i}" href="${e}">${P("SAVE IMAGE")}</a><button class="ghost-btn sh-close">${P("CLOSE")}</button></div></div></div>`;const l=()=>a.remove();a.addEventListener("pointerdown",h=>{h.stopPropagation(),h.target===a&&l()}),a.querySelector(".sh-close").addEventListener("click",l);const c=a.querySelector(".sh-share");return c&&c.addEventListener("click",async()=>{try{await navigator.share({files:[s],title:"Kaiju City Smash",text:P("Can you beat my bounty?")})}catch{}}),document.getElementById("ui").appendChild(a),a}const $b="https://sdk.crazygames.com/crazygames-sdk-v3.js",Qo=location.hostname,Yb=new URLSearchParams(location.search),Kb=Qo==="localhost"||Qo==="127.0.0.1"||Qo===""||location.protocol==="file:",jb=Yb.get("useLocalSdk")==="true"||!(Kb||/\.github\.io$/.test(Qo)),Hi=()=>window.CrazyGames&&window.CrazyGames.SDK;function Zb(){return new Promise(r=>{if(Hi())return r(!0);const t=document.createElement("script");t.src=$b,t.async=!0;const e=setTimeout(()=>r(!1),1e4);t.onload=()=>{clearTimeout(e),r(!0)},t.onerror=()=>{clearTimeout(e),r(!1)},document.head.appendChild(t)})}const _e={env:"none",ok:!1,muted:!1,adShowing:!1,adsWork:!1,noAds:!1,onMute:null,onAd:null,_play:!1,_sentPlay:!1,_loading:!1,_happy:0,async init(){if(jb&&!(!await Zb()||!Hi())){try{await Hi().init()}catch(r){console.warn("[CG] init failed",r);return}if(this.env=Hi().environment,this.ok=this.env==="local"||this.env==="crazygames",!!this.ok){try{const r=Hi().game.settings||{};this.setMuted(!!r.muteAudio),Hi().game.addSettingsChangeListener(t=>this.setMuted(!!(t&&t.muteAudio)))}catch(r){console.warn("[CG] settings",r)}this._loading&&this._call(r=>r.game.loadingStart()),this._sync()}}},_call(r){if(this.ok)try{return r(Hi())}catch(t){console.warn("[CG]",t);return}},setMuted(r){this.muted=r,this.onMute&&this.onMute(r)},loadingStart(){this._loading=!0,this._call(r=>r.game.loadingStart())},loadingStop(){this._loading&&(this._loading=!1,this._call(r=>r.game.loadingStop()))},gameplayStart(){this._play=!0,this._sync()},gameplayStop(){this._play=!1,this._sync()},_sync(){if(!this.ok||this._play===this._sentPlay||this.adShowing)return;const r=performance.now(),t=1100-(r-(this._lastSync||-1e9));if(t>0){clearTimeout(this._syncT),this._syncT=setTimeout(()=>this._sync(),t);return}this._lastSync=r,this._sentPlay=this._play,this._call(e=>this._play?e.game.gameplayStart():e.game.gameplayStop())},happytime(){const r=performance.now();r-this._happy<3e4||(this._happy=r,this._call(t=>t.game.happytime()))},midgame(r){this._ad("midgame",()=>r(),()=>r())},rewarded(r,t){this._ad("rewarded",r,t)},_ad(r,t,e){if(!this.ok||this.adShowing||this.adPending){e&&e("unavailable");return}let n=!1,i=!1;this.adPending=!0;let s=!1;const o=(h,u)=>{if(n){s&&h&&r==="rewarded"&&(s=!1,t&&t());return}n=!0,clearTimeout(l),(u==="adsDisabled"||u==="adblock")&&(this.noAds=!0),h?t&&t():e&&e(u||"other")},a=(h,u)=>{s||(this.adPending=!1),i&&(i=!1,this.adShowing=!1,this.onAd&&this.onAd(!1),this._sync()),o(h,u)},l=setTimeout(()=>{i||(this.adPending=!1,o(!1,"timeout"),s=!0)},12e3),c=this._call(h=>h.ad.requestAd(r,{adStarted:()=>{i=!0,this.adShowing=!0,this.adsWork=!0,this.onAd&&this.onAd(!0)},adFinished:()=>a(!0),adError:u=>a(!1,u&&u.code)}));c&&typeof c.catch=="function"&&c.catch(h=>a(!1,h&&h.code)),this.ok||a(!1,"unavailable")}},Tr={icecream:{name:"ARMORED ICE CREAM TRUCK",geo:"boss_icecream",bar:"#ff8fc0",splat:{col:[1,.62,.8],hex:16748480,word:"SPLAT!",dmg:12},debris:[[1,.56,.75],[1,.96,.86],[.5,.89,.77],[.85,.6,.3]]},blimp:{name:"HOT DOG BLIMP",geo:"boss_blimp",bar:"#ffd21f",splat:{col:[1,.85,.15],hex:16765471,word:"MUSTARD!",dmg:11},debris:[[.78,.31,.18],[.94,.7,.36],[1,.82,.12],[.95,.95,.97]]}},yr=["icecream","blimp"],yl=[{name:"",hp:1,dmg:1,size:1,bonus:1,fire:1,ring:0},{name:"MK II",hp:1.5,dmg:1.2,size:1.18,bonus:1.5,fire:1,ring:16726586},{name:"MK III",hp:2,dmg:1.4,size:1.32,bonus:2,fire:.85,ring:12602111}],{cell:_c,half:yc,blocks:Go}=Vt,pn=r=>-yc+r*_c;class Jb{constructor(t){this.g=t,this.meshes={};for(const[e,n]of Object.entries(Tr)){const i=new jt(t.world.geos[n.geo],t.world.kitMat);i.castShadow=!0,i.visible=!1,t.scene.add(i),this.meshes[e]=i}this.auraMat=new ge({color:16726586,transparent:!0,opacity:.7,depthWrite:!1,blending:sn}),this.aura=new jt(new Yr(4.2,5.4,40).rotateX(-Math.PI/2),this.auraMat),this.aura.visible=!1,t.scene.add(this.aura),this.e=null,this.reset()}reset(){for(const e of Object.values(this.meshes))e.visible=!1;this.aura&&(this.aura.visible=!1),this.e=null,this.done=!1,this.killed=null,this.kills=[],this.second=!1;const t=this.g.save.rounds||0;this.kind=yr[t%yr.length],this.at=t<1?24:k(22,48)}get name(){return this.e?this.label(this.e):""}label(t){const e=yl[(t.mk||1)-1];return P(Tr[t.type].name)+(e.name?" "+e.name:"")}mkOf(t){const e=(this.g.save.jokes||{})[t]||0;return 1+Math.min(2,e)}update(t){const e=this.g;!this.e&&!this.done&&e.state==="play"&&e.roundT>=this.at&&e.timeLeft>22&&this.spawn();const n=this.e;if(!n)return;if(n.dead){this.e=null;return}n.hitCd>0&&(n.hitCd-=t),n.cool>0&&(n.cool-=t),!n.mad&&n.hp<n.max*.5&&n.hp>0&&(n.mad=!0,e.popText(n.x,n.type==="blimp"?n.alt+3:7,n.z,P("ENRAGED!"),!0),e.rig.shake(.35),n.type==="icecream"?e.sound.honk():e.sound.foghorn()),n.hp<n.lastHp-.01&&(n.squash=1,e.world.spark(n.x,n.type==="blimp"?n.alt:2.5,n.z,6,.8)),n.lastHp=n.hp,n.squash=Math.max(0,n.squash-t*5),n.type==="icecream"?this.drive(n,t):this.fly(n,t),n.enter=Math.max(0,n.enter-t);const i=this.meshes[n.type],s=n.squash,o=n.size||1;if(i.scale.set(o*(1+.12*s),o*(1-.16*s),o*(1+.12*s)),this.aura.visible){const a=.5+.5*Math.sin(e.time*6);this.aura.position.set(n.x,.15,n.z),this.aura.scale.setScalar(o*(n.type==="blimp"?1.3:1)*(1+.08*a)),this.auraMat.opacity=(.45+.4*a)*(1-n.enter)}i.rotation.set(0,n.yaw,n.type==="blimp"?-n.tilt:0,"YXZ"),n.type==="blimp"?i.position.set(n.x,n.alt+Math.sin(n.bob)*.5,n.z):i.position.set(n.x,-6*n.enter*n.enter+(n.rev>0?Math.sin(e.time*60)*.06:0),n.z)}spawn(){const t=this.g,e=t.ball;let n=null,i=-1e9;for(let d=0;d<=Go;d++)for(let m=0;m<=Go;m++){const x=pn(d),g=pn(m),p=-Math.abs(Math.hypot(x-e.x,g-e.z)-40)-(g>e.z+5?15:0)+Math.random()*6;p>i&&(i=p,n=[d,m])}const[s,o]=n,a=Fe[this.kind],l=this.mkOf(this.kind),c=yl[l-1],h=a.hp*c.hp*t.chaos.threatHp()*(t.save.rounds<1?.7:1),u={type:this.kind,boss:!0,i:-1,x:pn(s),z:pn(o),vx:0,vz:0,yaw:0,hp:h,max:h,lastHp:h,r:a.r*c.size,mk:l,size:c.size,dmgMul:c.dmg,fireMul:c.fire,cool:.5,stun:0,dead:!1,hitCd:0,squash:0,enter:1,spd:0,fireT:2.5,chargeT:5,charging:0,rev:0,ax:"x",dir:1,lane:pn(o),alt:40,bob:0,tilt:0,orb:Math.atan2(pn(o)-e.z,pn(s)-e.x),odir:Math.random()<.5?-1:1,salvo:0};u.type==="icecream"&&(this.choose(u,s,o,!1),u.yaw=this.yawOf(u)),t.chaos.enemies.list.push(u),this.e=u;const f=this.meshes[u.type];f.visible=!0,l>1?t.ui.banner(P("BOSS INCOMING!"),`${this.label(u)} · ${P("tougher · bigger bounty")}`,!0,3):t.ui.banner(P("BOSS INCOMING!"),P("DASH into it to smash it · dodge the circles"),!0,3),this.aura.visible=l>1,l>1&&this.auraMat.color.set(c.ring),u.type==="icecream"?t.sound.jingle():t.sound.foghorn(),t.rig.shake(.3)}yawOf(t){return t.ax==="x"?t.dir>0?0:Math.PI:t.dir>0?-Math.PI/2:Math.PI/2}choose(t,e,n,i){const s=this.g.ball,o=s.x+s.vx*.6,a=s.z+s.vz*.6;let l=null,c=1e9;for(const[h,u]of[["x",1],["x",-1],["z",1],["z",-1]]){const f=h==="x"?e+u:e,d=h==="z"?n+u:n;if(f<0||f>Go||d<0||d>Go)continue;const m=h===t.ax&&u===-t.dir;let x=Math.hypot(pn(f)-o,pn(d)-a)+(m?40:0)+Math.random()*3;i&&h===t.ax&&u===t.dir&&(x-=1e3),x<c&&(c=x,l=[h,u])}l&&([t.ax,t.dir]=l,t.lane=t.ax==="x"?pn(n):pn(e))}drive(t,e){const n=this.g,i=n.ball,s=Fe.icecream,o=n.state==="play",a=Math.hypot(i.x-t.x,i.z-t.z);t.stun>0&&(t.stun-=e);const l=t.stun>0,c=t.ax==="x"?(i.x-t.x)*t.dir:(i.z-t.z)*t.dir,h=t.ax==="x"?Math.abs(i.z-t.z):Math.abs(i.x-t.x);t.chargeT-=e,o&&!l&&t.enter<=0&&t.rev<=0&&t.charging<=0&&t.chargeT<=0&&c>6&&c<45&&h<4+i.r&&(t.rev=.7,t.chargeT=6.5,n.sound.honk(),n.popText(t.x,6,t.z,P("HONK HONK!"),!0));const u=t.mad?1.3:1;let f=o&&t.enter<=0?(a>16?s.speed:s.speed*.6)*u:0;t.rev>0&&(t.rev-=e,f=0,t.rev<=0&&(t.charging=1.6)),t.charging>0&&(t.charging-=e,f=s.charge*(t.mad?1.15:1),Math.random()<.5&&n.world.puffs.spawn(t.x,.6,t.z,1.1,0,.8,0,.8,.6)),l&&(f=0),t.spd+=Gt(f-t.spd,-42*e,s.accel*e);const d=t.ax,m=t.ax==="x"?"z":"x",x=t[d];t[d]+=t.dir*t.spd*e,t[m]+=(t.lane-t[m])*me(5,e);const g=M=>(M+yc)/_c;let p=-1;if(t.dir>0?Math.floor(g(t[d]))>Math.floor(g(x))&&(p=Math.floor(g(t[d]))):Math.ceil(g(t[d]))<Math.ceil(g(x))&&(p=Math.ceil(g(t[d]))),p>=0){t[d]=pn(p);const M=Math.round((t[m]+yc)/_c);d==="x"?this.choose(t,p,M,t.charging>0):this.choose(t,M,p,t.charging>0)}if(t.vx=t.ax==="x"?t.dir*t.spd:0,t.vz=t.ax==="z"?t.dir*t.spd:0,l)t.yaw+=e*6;else{let M=this.yawOf(t)-t.yaw;M=Math.atan2(Math.sin(M),Math.cos(M)),t.yaw+=M*me(7,e)}if(t.fireT-=e,o&&!l&&t.enter<=0&&t.rev<=0&&t.charging<=0&&t.fireT<=0&&a<36&&a>8){t.fireT=s.fireEvery*(n.stars>=3?.8:1)*(t.mad?.65:1)*t.fireMul;const M=i.x+i.vx*.9,b=i.z+i.vz*.9;if(this.lob(t,t.x,6.5*t.size,t.z,M,b,1.25,4.2),t.mk>1){const v=M-t.x,I=b-t.z,T=Math.hypot(v,I)||1,S=6+i.r*.7;for(const E of[-1,1])this.lob(t,t.x,6.5*t.size,t.z,M-I/T*S*E,b+v/T*S*E,1.45,3.6)}n.sound.cannon()}}fly(t,e){const n=this.g,i=n.ball,s=Fe.blimp,o=n.state==="play";t.stun>0&&(t.stun-=e);const a=t.stun>0;t.bob+=e*1.4,t.orb+=e*.22*t.odir;const l=13+i.r*2,c=i.x+Math.cos(t.orb)*l,h=i.z+Math.sin(t.orb)*l,u=c-t.x,f=h-t.z,d=Math.hypot(u,f)||1,m=o&&!a?s.speed*Math.min(1,d/8):0,x=u/d*m-t.vx,g=f/d*m-t.vz,p=Math.hypot(x,g),M=s.accel*e,b=p>M?M/p:1;t.vx+=x*b,t.vz+=g*b,t.x=Gt(t.x+t.vx*e,-Vt.bound-10,Vt.bound+10),t.z=Gt(t.z+t.vz*e,-Vt.bound-10,Vt.bound+10);const v=(i.rVis||i.r)*Pn,I=a?Math.max(4,v*1.2):Math.max(10,v*2.6);t.alt+=(I-t.alt)*me(t.enter>0?2.5:1.2,e);const T=Math.hypot(t.vx,t.vz);if(a)t.yaw+=e*3;else if(T>.6){let E=Math.atan2(-t.vz,t.vx)-t.yaw;E=Math.atan2(Math.sin(E),Math.cos(E)),t.yaw+=E*me(1.5,e)}t.tilt+=((a?.4:Math.min(.12,T*.012))-t.tilt)*me(2,e),t.fireT-=e;const S=Math.hypot(i.x-t.x,i.z-t.z);if(o&&!a&&t.enter<=0&&t.fireT<=0&&S<34){t.fireT=s.fireEvery*(n.stars>=3?.8:1)*(t.mad?.65:1)*t.fireMul;const E=i.x+i.vx*.8,_=i.z+i.vz*.8,y=Math.cos(t.yaw),R=-Math.sin(t.yaw),U=6+i.r*.8,N=(t.mad?2:1)+(t.mk>1?1:0);for(let O=-N;O<=N;O++)this.lob(t,t.x,t.alt-2.4,t.z,E+y*U*O,_+R*U*O,1.35+(O+N)*.2,3.2);n.sound.whoosh()}}lob(t,e,n,i,s,o,a,l){const c=this.g,h=Tr[t.type].splat,u=t.dmgMul>1?{...h,dmg:h.dmg*t.dmgMul}:h,f=c.chaos.enemies.fire(c.ball,c,!0,{x:s,z:o,T:a,r:l,color:u.hex,splat:u});f&&c.chaos.enemies.shots.push({x0:e,y0:n,z0:i,x1:f.x,z1:f.z,t:0,T:f.T,col:u.col,arc:t.type==="blimp"?0:5})}defeat(t){const e=this.g,n=e.world,i=Tr[t.type];this.meshes[t.type].visible=!1,this.meshes[t.type].scale.setScalar(1),this.aura.visible=!1,this.e=null,this.done=!0,this.killed=t.type,this.kills.push(this.label(t)),!this.second&&(e.save.rounds||0)>=4&&e.timeLeft>45&&(this.second=!0,this.done=!1,this.kind=yr[(yr.indexOf(t.type)+1)%yr.length],this.at=e.roundT+k(15,28));const s=t.type==="blimp"?t.alt:0;n.explosion(t.x,t.z,8,s),e.chaos.queueBoom(t.x+k(-3,3),t.z+k(-3,3),6,200,.3,0),e.chaos.queueBoom(t.x+k(-3,3),t.z+k(-3,3),7,240,.6,0);for(let h=0;h<26;h++){const u=i.debris[h%i.debris.length],f=k(.4,1.1);n.debris.spawn(t.x+k(-2,2),s+k(1,4),t.z+k(-2,2),k(-10,10),k(6,15),k(-10,10),f,f*k(.5,1),f,u[0],u[1],u[2],10)}for(let h=0;h<12;h++)n.puffs.spawn(t.x+k(-3,3),s+k(1,4),t.z+k(-3,3),k(1.4,2.4),k(-4,4),k(2,6),k(-4,4),1,1.2,i.splat.col);e.sound.explode(1),e.sound.roar(1.2),_e.happytime(),e.rig.shake(1),e.rig.kick(1),e.slowmo=Math.max(e.slowmo,1),e.ball.monster&&e.ball.monster.roar(1.4);const o=yl[(t.mk||1)-1],a=Math.round(Math.max(4e3,(e.missions.unit||1e3)*5)*o.bonus/100)*100;e.cash+=a,e.bonusCash+=a,e.ui.bumpCash(),e.ui.banner(P("BOSS DOWN!"),`${this.label(t)} &middot; +$${Kt(a)}`,!0,3);const l=Math.max(Fe[t.type].value*.1,uc(e.ball.level)*(.8+.4*((t.mk||1)-1)));e.reward(l,t.x,s+4,t.z,1,Fe[t.type].value/l,Fe[t.type].value),e.addTime(6),e.popText(t.x,s+6,t.z,`+$${Kt(a)}`,!0);const c=e.save;c.jokes={...c.jokes||{},[t.type]:((c.jokes||{})[t.type]||0)+1}}}const Qb={x:17.5,z:22,r:2.4},tn=new L;function tS(r,t,e,n,i,s,o){let a=0,l=1;const c=[[r.x,t.x-r.x,e,n],[r.y,t.y-r.y,0,i],[r.z,t.z-r.z,s,o]];for(const[h,u,f,d]of c){if(Math.abs(u)<1e-9){if(h<f||h>d)return!1;continue}let m=(f-h)/u,x=(d-h)/u;if(m>x&&([m,x]=[x,m]),m>a&&(a=m),x<l&&(l=x),a>l)return!1}return!0}const eS=new Set([1,3,5,8,12,17,23,30,38,47,57]),nS=r=>12+4*r,iS=[4.5,3.5],sS=.35;class rS{constructor(t,e,n){this.renderer=t,this.world=new ub(t,e,n),this.scene=this.world.scene,this.camera=new Ye(50,1,.5,700),this.rig=new mb(this.camera),this.ball=new pb(this.scene,n),this.ball.onStep=(i,s)=>this.footstep(i,s),this.world.onRebuild=i=>this.onRebuild(i),this.world.rebuildExtra=i=>this.lotSlow&&this.lotSlow.has(_i(i.x,i.z))?Ir.slow:0,this.ball.group.visible=!1,this.input=new vb(t.domElement),this.sound=new Mb,this.ui=new Pb,this.ui.hudRectsFn=()=>this.hudRects(),this.ui.onShare=()=>this.shareWanted(),_e.onMute=i=>this.sound.setExtMute(i||_e.adShowing),_e.onAd=i=>{this.sound.setExtMute(i||_e.muted),i&&this.state==="play"&&this.pause(!0)},this.sound.setExtMute(_e.muted),this.save=Ee.load(),this.sound.muted=!!this.save.muted,this.sound.setVolumes(this.save.vol.music,this.save.vol.sfx),this.ui.el.mute.classList.toggle("off",this.sound.muted),this.paused=!1,this.setQuality=null,this.stats=ku(this.save.upg),this.state="title",this.acc=0,this.time=0,this.hitstop=0,this.slowmo=0,this.w=1,this.h=1,this.ballScr={x:0,y:0},this.cash=0,this.timeLeft=0,this.stars=0,this.lastSmash=-99,this.cineT=0,this.cineCd=0,this.cineOn=!1,this.titleT=0,this.titleRoar=1.6,this.post=null,this.chaos=new jy(this),this.jokes=new Jb(this),this.skills=new sM(this),this.applyMonster(this.save.monster),this.applyCity(this.save.city),this.save.rankSeen<0&&(this.save.rankSeen=xc(gl(this.save)).i),this.refreshLegend(),this.baseStats=this.stats,this.picking=!1,this.finale=!1,this.pickDelay=0,this.offers=[],this.roundPicks=0,this.pickRec=0,this.pickT=0,this.pickDur=1,this.missions=new Nb,this.bindUI(),this.ui.titleHint(this.touchUI()),this.ui.wanted(this.legendInfo()),this.ui.show("title",!0),this.initDaily()}initDaily(){if(this.daily=null,!this.save.daily&&this.save.rounds===0){zb(this.save),Ee.write();return}this.daily=kb(this.save),this.daily?this.ui.showDaily(this.daily):this.save.rounds>=1&&this.ui.showTomorrow(Pf(this.save))}giftBanner(t){if(t.monster){const e=il(t.monster);this.save.monster=t.monster,Ee.write(),this.applyMonster(t.monster),this.state==="title"&&this.ui.wanted(this.legendInfo()),this.ui.banner(P("{0} UNLOCKED!",P(e.name)),P("Daily gift · you are playing it now!"),!0,3)}else this.setSkin(t.skin),this.ui.banner(P("CHROME SKIN"),P("Daily gift · equipped!"),!0,3);this.sound.levelUp()}claimDaily(){if(!this.daily)return 0;const t=this.daily;return this.daily=null,Fb(this.save,t),Ee.write(),this.sound.coin(20),t.cash}bindUI(){const t=a=>{if(a&&a.preventDefault(),this.sound.unlock(),!(this.state==="play"||this.adBusy||_e.adShowing||_e.adPending||document.querySelector(".share-box"))){if(this.state==="results"&&_e.ok&&!_e.noAds&&(this.save.rounds||0)>=2&&!this.rewardUsed){this.adBusy=!0,_e.midgame(()=>{this.adBusy=!1,this.startRound()});return}this.startRound()}};this.ui.el.title.addEventListener("pointerdown",t),window.addEventListener("keydown",a=>{if(a.code==="KeyP"&&!a.repeat){this.paused?this.resume():this.pause();return}if(!this.paused&&((this.state==="title"||this.state==="results")&&(a.code==="Space"||a.code==="Enter")&&!a.repeat&&t(a),this.picking&&!a.repeat)){const l={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2}[a.code];l!==void 0&&this.choosePick(l)}}),this.ui.el.again.addEventListener("click",()=>t());const e=document.getElementById("statsBtn"),n=document.getElementById("statsText");e.addEventListener("click",()=>{if(!this.playtest||!this.playtest.on)return;const a=this.playtest.text();e.classList.remove("pulse");const l=()=>{e.textContent=P("✓ Copied! Paste it in the group chat"),e.classList.add("done")},c=()=>{n.value=a,n.classList.remove("hidden"),n.focus(),n.select(),e.textContent=P("Copy failed: long-press or Ctrl+C the text below")};try{navigator.clipboard.writeText(a).then(l,c)}catch{c()}}),this.ui.el.mute.addEventListener("pointerdown",a=>{a.stopPropagation(),this.sound.unlock();const l=!this.sound.muted;this.sound.setMuted(l),this.save.muted=l,Ee.write(),this.ui.el.mute.classList.toggle("off",l)});const i=()=>{this.sound.ctx&&this.sound.unlock()};for(const a of["touchend","click","keydown"])window.addEventListener(a,i,{passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(!0),this.sound.ctx&&(document.hidden?this.sound.ctx.suspend():this.sound.ctx.resume())});const s=this.ui.el;s.pauseBtn.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.pause()}),s.resume.addEventListener("click",()=>this.resume()),s.quit.addEventListener("click",()=>{this.paused=!1,this.input.reset(),this.ui.showPause(!1),this.endRound("quit")});const o=()=>{this.save.vol={music:s.volMusic.value/100,sfx:s.volSfx.value/100},this.sound.unlock(),this.sound.setVolumes(this.save.vol.music,this.save.vol.sfx)};for(const a of[s.volMusic,s.volSfx])a.addEventListener("input",o),a.addEventListener("change",()=>Ee.write());s.dailyBtn.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),this.sound.unlock();const l=this.daily&&this.daily.gift,c=this.claimDaily();c&&this.ui.dailyClaimed(c),c&&l&&this.giftBanner(l)}),s.daily.addEventListener("pointerdown",a=>a.stopPropagation()),s.qualSeg.addEventListener("click",a=>{const l=a.target.dataset&&a.target.dataset.q;l&&(this.save.quality=l,Ee.write(),this.ui.quality(l),this.setQuality&&this.setQuality(l))}),s.autoSeg.addEventListener("click",a=>{const l=a.target.dataset&&a.target.dataset.a;l&&(this.save.autoDash=l==="on",Ee.write(),this.ui.autoDash(this.save.autoDash))}),s.pickSeg.addEventListener("click",a=>{const l=a.target.dataset&&a.target.dataset.p;l&&(this.save.autoPick=l==="auto",Ee.write(),this.ui.autoPick(this.save.autoPick))});for(const a of document.querySelectorAll(".lang-seg"))a.addEventListener("pointerdown",l=>l.stopPropagation()),a.addEventListener("click",l=>{const c=l.target.dataset&&l.target.dataset.lang;c&&this.setLang(c)})}setLang(t){this.save.lang=t,Ee.write(),Dd(t),this.ui.cache={},this.ui.titleHint(this.touchUI()),this.daily&&!this.ui.el.daily.classList.contains("hidden")&&this.ui.showDaily(this.daily),(this.state==="play"||this.state==="end")&&(this.refreshHud(),this.hintOn&&this.ui.hint(this.moveHint())),this.fb&&this.fb.render(),this.state==="title"&&this.ui.wanted(this.legendInfo())}moveHint(){const t=this.touchUI();return this.hintOn===2?P(t?"TAP DASH TO RAM BIG BUILDINGS":"CLICK OR SPACE TO DASH INTO BIG BUILDINGS"):P(t?"DRAG TO STOMP":"HOLD MOUSE OR WASD TO STOMP")}pause(t=!1){this.paused||this.state!=="play"||(this.paused=!0,t||_e.gameplayStop(),this.input.reset(),this.ui.showPause(!0,{...this.save.vol,quality:this.save.quality,touch:this.touchUI(),autoDash:this.autoDash,autoPick:!!this.save.autoPick}))}resume(){this.paused&&(this.paused=!1,_e.gameplayStart(),this.input.reset(),this.ui.showPause(!1))}resize(t,e){this.w=t,this.h=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}startRound(){this.finale=!1,this.ui.finale(!1);const t=(this.save.towers||{})[this.world.cityDef.id]||0;this.world.towerMul=Math.min(3,.6+.4*t),this.world.reset(),this.world.shadowWide(!1);const e=this.world.cityDef.skies,n=this.world.setSky(e[this.save.rounds%e.length]);this.post&&this.post.apply(n),this.cineT=0,this.cineCd=0,this.rig.cine=null,this.baseStats=ku(this.save.upg),this.skills.reset(),this.stats=this.combinedStats(),this.wasDashing=!1,this.picking=!1,this.paused=!1,this.ui.showPause(!1),this.pickDelay=0,this.pickCool=0,this.roundUps=0,this.roundPicks=0,this.landmarkTip=1.2,this.ui.hidePick();const i=Vt.cell*.5,s=Vt.half-3;this.ball.reset(i,s,this.stats.startLevel),this.chaos.reset(),this.jokes.reset(),this.missions.start(this.save,this.ball.level),this.lotKill=new Map,this.lotSlow=new Set,this.lotHintSet=new Set,this.world.marks.setTargets([]),this.newConq=[],this.hotHit=!1;const o=this.world.cityDef.id,a=jc(),l=this.save.hot={...this.save.hot||{}};(!l[o]||l[o].day!==a)&&(l[o]={day:a,lot:Tb(this.save,o,this.lotList),done:Eb(this.save,o)}),this.hotRec=l[o],this.hot=this.hotRec.done||this.save.rounds<1?-1:this.hotRec.lot,this.world.marks.setHot(this.hot),this.ui.missions(this.missions),this.ui.el.missions.classList.toggle("hidden",this.save.rounds<1);const c=this.monsterDef.start;c&&(this.skills.take(c),this.skills.cd[c]=2),this.endReason=null,this.ball.group.visible=!0,this.rig.snap(i,s,this.ball.r,this.w/this.h),this.timeLeft=this.stats.roundTime,this.cash=0,this.combo=0,this.bestCombo=0,this.lastSmash=-99,this.smashed=0,this.bossDown=!1,this.bonusCash=0,this.bossHinted=!1,this.bossEndT=0,this.hitstop=0,this.slowmo=0,this.lastTick=99,this.roundT=0,this.bonusTime=0,this.movedT=0,this.tooBigCd=0,this.rebuildHinted=!1,this.hintOn=this.save.rounds<2?1:0,this.dashedOnce=!1,this.ui.hint(this.hintOn?this.moveHint():null),this.state="play",_e.gameplayStart(),this.input.reset(),this.ui.show("title",!1),this.ui.show("results",!1),this.ui.show("hud",!0),this.ui.combo(0),this.ui.clearToasts(),this.ui.banner(P("SMASH!"),P("Grow big · Topple the tower"),!0),this.hot>=0&&this.ui.toast(P("TODAY'S HOT DISTRICT"),P("Follow the orange light · flatten it for x3 cash"),"hot");const h=this.daily&&this.daily.gift,u=this.claimDaily();h&&this.ui.toast(P("DAILY GIFT"),this.ui.giftHtml(h).replace(/<img[^>]*>|<span[^>]*><\/span>/g,"")+" · "+P("pick it after this round"),"gold"),u&&(this.ui.hideDaily(),this.save.rounds>=1&&this.ui.toast(P("DAILY BONUS +${0}",Kt(u)),P("Added to your bank"),"gold")),this.sound.startMusic()}missionDone(t){this.cash+=t.cash,this.bonusCash+=t.cash,this.ui.bumpCash(),this.ui.toast(`✓ ${P("MISSION COMPLETE!")}`,`${t.text} &middot; +$${Kt(t.cash)}`,"gold"),this.sound.coin(30)}draw(){this.world.cull(this.camera),this.hotArrow(),this.post?this.post.render():this.renderer.render(this.scene,this.camera)}sightBlocked(t,e,n){const i=(o,a,l,c,h)=>{const u=Math.hypot(Math.max(0,o-t.x,t.x-a),Math.max(0,c-t.z,t.z-h));return t.y<l+1.5&&u<2?3:(t.y<l+1.5&&u<9?1:0)+(tS(t,e,o,a,l,c,h)?1:0)};let s=0;for(const o of this.world.blist){if(o===n)continue;const a=o.w/2,l=o.d/2;if(o.alive)s+=i(o.x-a,o.x+a,o.h,o.z-l,o.z+l);else if(o.fall){const c=o.x+o.fall.dx*(a+o.h),h=o.z+o.fall.dz*(l+o.h);s+=i(Math.min(o.x-a,c),Math.max(o.x+a,c),o.h,Math.min(o.z-l,h),Math.max(o.z+l,h))}}return s}setCine(t){this.cineOn!==t&&(this.cineOn=t,document.getElementById("ui").classList.toggle("cine",t),document.getElementById("letterbox").classList.toggle("on",t))}frame(t){if(Ae.uTime.value+=t,this.state==="title"&&this.ball.monster){const l=this.ball.monster,c=Qb;this.titleT+=t,this.world.buildings.uHole.value=0,this.world.shadowWide(!1),this.world.follow(c.x,c.z+8),this.world.update(t,null),this.world.hideCarsNear(c.x,c.z,9),this.world.render(),this.ball.group.visible=!0,this.titleT>this.titleRoar&&(this.titleRoar=this.titleT+6.5,l.roar(1.4),this.rig.shake(.35),this.sound.roar(1.2)),l.yaw=-Math.PI/2,l.update(t,c.x,c.z,0,0,c.r,!1,!1,null),this.rig.hero(t,c.x,c.z,c.r*Pn),this.draw();return}if(this.state==="title"){this.world.buildings.uHole.value=0,this.world.shadowWide(!0),this.world.follow(0,0),this.world.update(t,null),this.world.render(),this.rig.orbit(t),this.draw();return}if(this.paused){this.draw();return}this.state==="play"&&!this.picking&&this.skills.queue>0&&this.pickCool<=0&&this.cineT<=0&&this.hitstop<=0&&!this.ui.bannerOn()&&(this.pickDelay-=t,this.pickDelay<=0&&this.openPick()),this.picking&&(this.pickT-=t,this.ui.pickTimer(this.pickT/this.pickDur),this.pickT<=0&&this.choosePick(this.pickRec,!0));let e=1;this.cineT>0&&(this.cineT-=t),this.rig.cineDropped&&(this.rig.cineDropped=!1,this.cineT=0,this.rig.zoomOut(.6)),this.cineCd-=t,this.setCine(this.cineT>0),this.hitstop>0?(this.hitstop-=t,e=.04):this.slowmo>0?(this.slowmo-=t,e=.3):this.cineT>0&&(e=.5),this.picking&&(e=Math.min(e,sS)),this.acc+=t*e;let n=0;for(;this.acc>=Po&&n<16;)this.step(Po),this.acc-=Po,n++;n===16&&(this.acc=0);const i=this.ball;i.render(this.acc/Po,t*e),this.rig.update(t,i.group.position.x,i.group.position.z,i.vx,i.vz,i.rVis,this.w/this.h),this.camera.updateMatrixWorld(),tn.copy(i.group.position).project(this.camera),this.ballScr.x=(tn.x*.5+.5)*this.w,this.ballScr.y=(-tn.y*.5+.5)*this.h,this.input.ballScreen=this.ballScr;const s=this.world.boss,o=this.jokes.e;o&&this.state!=="results"?this.ui.boss(Math.max(0,o.hp/o.max),this.jokes.label(o),Tr[o.type].bar):this.ui.boss(s&&s.alive&&s.hpLeft<s.hp&&this.state!=="results"?s.hpLeft/s.hp:null);const a=this.world.buildings;if(a.uBall.value.copy(i.center).applyMatrix4(this.camera.matrixWorldInverse),a.uHole.value=(i.rVis*2.4+2.2)*(1-this.rig.cineMix),a.uBack.value=i.rVis*1.5,this.world.follow(i.x,i.z),this.world.render(),this.ui.updateFloaters(t),this.state!=="results"){const l=this.missions;if(l.max("city",Math.floor(this.cityFrac()*100)),l.max("stars",this.chaos.stars),this.state==="play"){for(const c of l.check(this.roundT))this.missionDone(c);l.refill(this.roundT)}this.refreshHud()}this.draw()}refreshHud(){const t=this.ball,e=this.chaos;this.ui.hud({cash:this.cash,time:this.timeLeft,city:this.cityFrac(),level:t.level,stage:Dr[Lo(t.level)].name,xp:t.xp/t.need,dashCd:Gt(t.dashCd/this.stats.dashCooldown,0,1),finale:this.finale}),this.ui.bars(e.hp/e.maxHp,e.rage/En.max,e.rampaging),this.ui.skillBar(this.skills.hud(),this.skills.comboHud()),this.ui.missions(this.missions)}step(t){this.time+=t;const e=this.ball;if(this.state==="play"){const s=this.input.move(),o=this.chaos.stepStats();let a=this.input.consumeDash();const l=this.input.takeDashDir();!a&&this.autoDash&&this.wantAutoDash(s)&&(a=!0),a&&e.tryDash(s.x,s.y,o,l)&&(this.sound.dash(),this.rig.kick(.6),this.rig.shake(.08),this.skills.onDash(),this.dashedOnce=!0),e.step(t,s.x,s.y,o),this.roundT+=t,this.tooBigCd>0&&(this.tooBigCd-=t),this.hintOn&&(e.speed>3&&(this.movedT+=t),this.hintOn===1&&(this.movedT>1.5||this.roundT>10)?(this.hintOn=this.dashedOnce?0:2,this.ui.hint(this.hintOn?this.moveHint():null)):this.hintOn===2&&(this.dashedOnce||this.roundT>24)&&(this.hintOn=0,this.ui.hint(null))),this.roundT>8&&this.ui.el.missions.classList.contains("hidden")&&this.ui.el.missions.classList.remove("hidden"),this.timeLeft-=t;const c=Math.ceil(this.timeLeft);c<=5&&c>0&&c!==this.lastTick&&(this.lastTick=c,this.sound.tick(c<=3)),!this.finale&&this.timeLeft<=fs.time&&this.timeLeft>0&&this.startFinale(),this.timeLeft<=0&&(this.timeLeft=0,this.endRound("time"))}else e.step(t,0,0,this.stats),this.state==="end"&&(this.endT-=t,this.endT<=0&&this.showResults());(this.state==="play"||this.state==="end")&&this.collide(),this.chaos.step(t),this.jokes.update(t),this.skills.update(t),this.pickCool>0&&this.state==="play"&&(this.pickCool-=t);const n=this.world.landmark;n&&n.alive&&(Math.random()<t*5&&this.world.puffs.spawn(n.x+k(-.6,.6),n.h+.5,n.z+k(-.6,.6),k(1.2,2),k(-.4,.4),k(2.2,3.2),k(-.4,.4),.55,2.6,[.42,.4,.4]),this.state==="play"&&this.save.rounds<3&&this.roundT<25&&(this.landmarkTip=(this.landmarkTip||0)-t,this.landmarkTip<=0&&(this.landmarkTip=3.5,this.popText(n.x,3,n.z,P("TOPPLE IT!"),!0))));const i=this.monsterDef.id;if(i==="volt")this.wasDashing&&!e.dashing&&this.state==="play"&&this.voltBurst(),e.dashing&&Math.random()<.8&&this.world.fire.spawn(e.x+k(-.5,.5)*e.r,k(.5,2)*e.r,e.z+k(-.5,.5)*e.r,e.r*.35,0,.5,0,1,.25,[.35,1.3,1.8]);else if(i==="magma"&&e.monster&&Math.random()<t*5){const s=e.monster,o=e.rVis*Pn,a=Math.cos(s.yaw),l=-Math.sin(s.yaw);this.world.puffs.spawn(e.x-a*.55*o,2.6*o,e.z-l*.55*o,o*.45,k(-.5,.5),2.2,k(-.5,.5),.35,1.6,[.22,.2,.2])}this.wasDashing=e.dashing,e.dashing&&Math.random()<.6&&this.world.puffs.spawn(e.x-e.vx*.03,e.r*.7,e.z-e.vz*.03,e.r*.55,0,.4,0,1,.35),this.world.update(t,{x:e.x,z:e.z,r:e.r,vx:e.vx,vz:e.vz,speed:e.speed}),this.combo&&this.time-this.lastSmash>Wi.comboWindow&&(this.combo=0,this.ui.combo(0))}collide(){const t=this.ball,e=this.world.query(t.x,t.z,t.r+.6);for(let n=0;n<e.length;n++){const i=e[n];i.alive&&(i.t==="b"?this.hitBuilding(i):this.hitSmall(i,i.x,i.z,i.r,"static"))}for(const n of this.world.cars.list){if(!n.alive)continue;let i=n.x,s=n.z;n.axis==="x"?i=Gt(t.x,n.x-n.hl,n.x+n.hl):s=Gt(t.z,n.z-n.hl,n.z+n.hl);const o=t.x-i,a=t.z-s,l=t.r+n.hw;o*o+a*a<l*l&&this.hitSmall(n,i,s,n.hw,"car")}}damage(t){const e=this.ball;let n=t<3?.3:Gt(t/11,.55,1.5);return e.dashing&&(n=Math.max(n,1)*this.stats.dashMult),this.chaos.rampaging&&(n=Math.max(n,1)*En.power),e.power*n*this.skills.powerMult*this.stats.powerMult}applyBuildingDamage(t,e,n,i,s,o){t.alive&&(e>=t.hpLeft?this.smashBuilding(t,n,i,e,s,o,!1):(this.world.buildings.hit(t,e),this.world.chips(n,Math.min(t.h*.5,3),i,Math.sign(s)||0,Math.sign(o)||0,t.color,2)))}destroyStatic(t,e,n){t.alive&&(this.world.statics.destroy(t),this.world.shatterStatic(t,e,n),t.type==="prop_hydrant"?this.sound.splash():t.type==="prop_lamp"?this.sound.clank():this.sound.crunch(),this.world.destroyed+=t.value,this.reward(t.value,t.x,1.5,t.z,.1,this.world.cityDef.pay),this.lotDown(t),t.boom&&(this.missions.add("booms"),this.chaos.queueBoom(t.x,t.z,t.boom.r,t.boom.power,.08+Math.random()*.12)))}destroyCar(t,e,n,i){if(!t.alive)return;this.world.cars.destroy(t),this.world.launchCar(t,e,n,i);const s=t.type==="car_bus"||t.type==="car_tanker";this.sound.boom(s?.45:.25),this.rig.shake(s?.22:.12),this.reward(t.value,t.x,1.5,t.z,s?.5:.1,this.world.cityDef.pay),this.missions.add("cars"),t.boom&&(this.missions.add("booms"),this.chaos.queueBoom(t.x,t.z,t.boom.r,t.boom.power,.15))}addTime(t,e=!1){if(this.state!=="play"||this.bossDown||this.finale&&!e)return;const n=e?t:t*Math.max(0,1-this.bonusTime/35);n<.05||(e||(this.bonusTime+=n),this.timeLeft+=n,this.ui.timeBonus(n))}hitBuilding(t){const e=this.ball,n=e.r,i=t.w/2,s=t.d/2,o=Gt(e.x,t.x-i,t.x+i),a=Gt(e.z,t.z-s,t.z+s),l=e.x-o,c=e.z-a,h=l*l+c*c;if(h>=n*n)return;let u,f,d;if(h>1e-8){const x=Math.sqrt(h);u=l/x,f=c/x,d=n-x}else{const x=i-Math.abs(e.x-t.x),g=s-Math.abs(e.z-t.z);x<g?(u=Math.sign(e.x-t.x)||1,f=0,d=x+n):(u=0,f=Math.sign(e.z-t.z)||1,d=g+n)}const m=-(e.vx*u+e.vz*f);if(t.cool<=this.time){t.cool=this.time+.3;const x=this.damage(m);if(x>=t.hpLeft){this.smashBuilding(t,o,a,x);return}this.world.buildings.hit(t,x),e.monster&&e.monster.bite();const g=Math.max(1,Math.round(x*Wi.cashRate*.35*this.stats.cashMult*(this.finale?fs.cash:1)));this.cash+=g;const p=Math.min(n,t.h*.5);this.world.spark(o,p,a,6,.8),this.world.chips(o,p,a,u,f,t.color,e.dashing?5:2),this.sound.clank(),this.rig.shake(.12+(e.dashing?.2:0));const M=Math.max(1,Math.ceil(t.hpLeft/t.hp*100));if(this.popText(o,t.h*.6,a,`${M}%`,!1),t.kind!=="boss"&&this.tooBigCd<=0&&this.save.rounds<3){this.tooBigCd=4;const b=e.power*Math.max(1,Gt(m/11,.55,1.5))*this.stats.dashMult,v=!e.dashing&&b>=t.hpLeft?P("DASH IT!"):P("TOO BIG! GROW FIRST");this.popText(e.x,e.r*2.6,e.z,v,!0)}t.kind==="boss"&&!this.bossHinted&&(this.bossHinted=!0,this.ui.banner(P("RAM THE TOWER!"),P("DASH into it again and again"),!0))}e.x+=u*d,e.z+=f*d,m>0&&(e.vx+=u*m*1.5,e.vz+=f*m*1.5),e.dashT=0}smashBuilding(t,e,n,i,s=null,o=null,a=!0){const l=this.ball;a&&l.monster&&l.monster.bite();const c=t.kind==="boss";if(c||t.h>=11&&!t.roof){let f=s??l.vx,d=o??l.vz;Math.hypot(f,d)<.5&&(f=t.x-l.x,d=t.z-l.z),Math.abs(f)>Math.abs(d)?(f=Math.sign(f)||1,d=0):(d=Math.sign(d)||1,f=0),this.world.buildings.startFall(t,f,d),this.missions.topple(c?100:t.h,this.roundT);const m=c?this.world.cityDef.boss.h:t.h;if((c||t.h>=26)&&this.cineCd<=0&&this.state==="play"){const x=(.75+t.h*.012)/.5+.9;this.cineT=x,this.cineCd=6;const g=f?t.d/2:t.w/2;this.rig.cinematic(t.x+f*(t.w/2),t.z+d*(t.d/2),f,d,m,x,g,(p,M)=>this.sightBlocked(p,M,t))}else this.rig.zoomOut(Math.min(.8,.15+t.h/70));this.world.spark(e,Math.min(t.h*.3,4),n,12,1.2),this.world.chips(e,Math.min(t.h*.3,4),n,f,d,t.color,6),this.sound.timber()}else this.world.buildings.destroy(t),this.world.shatterBuilding(t,e,n,l.vx,l.vz,!1);if(a){const f=1-.4*Gt(t.hpLeft/i,0,1);l.vx*=f,l.vz*=f}t.counted||(t.counted=!0,this.world.destroyed+=c?1500:t.hp),c||this.lotDown(t),c||this.addTime(Math.min(1,.1+t.hp/250));const u=Gt(Math.log10(t.hp)/3.4,0,1);this.reward(c?1500*this.world.cityDef.mul:t.hp,t.x,Math.min(t.h,8),t.z,u,this.world.cityDef.pay),this.rig.shake(.12+u*.5),u>.45&&(this.hitstop=Math.max(this.hitstop,.03+(u-.45)*.14)),u>.6&&this.rig.kick(.35),this.sound.boom(u),c&&this.bossKilled()}hitSmall(t,e,n,i,s){const o=this.ball,a=o.x-e,l=o.z-n,c=Math.hypot(a,l)||1,h=a/c,u=l/c,f=o.r+i-c;if(f<=0)return;const d=-(o.vx*h+o.vz*u);if(this.damage(s==="car"?Math.max(d,6):d)>=t.hp){if(s==="static")this.destroyStatic(t,o.vx,o.vz);else{const x=o.speed>2;this.destroyCar(t,x?o.vx:-h*8,x?o.vz:-u*8,o.speed)}return}t.cool<=this.time&&(t.cool=this.time+.3,this.sound.clank()),o.x+=h*f,o.z+=u*f,d>0&&(o.vx+=h*d*1.4,o.vz+=u*d*1.4)}reward(t,e,n,i,s,o=1,a=t){this.combo=this.time-this.lastSmash<=Wi.comboWindow?this.combo+1:1,this.lastSmash=this.time,this.combo>this.bestCombo&&(this.bestCombo=this.combo),this.missions.max("combo",this.combo),this.smashed++;const l=(1+Math.min(this.combo,40)*.05)*this.stats.cashMult*(this.finale?fs.cash:1),c=Math.max(1,Math.round(t*Wi.cashRate*l*o));this.cash+=c;const h=this.ball.addXp(t*this.skills.xpMult*this.stats.xpMult);h&&this.onLevelUp(h),this.ui.combo(this.combo),this.ui.bumpCash(),this.sound.coin(this.combo),this.popText(e,n,i,`+$${Kt(c)}`,s>.6),this.chaos.onReward(a)}onLevelUp(t=1){const e=this.ball;if(this.missions.max("level",e.level),this.state==="play"){let i=!1;for(let s=0;s<t;s++)eS.has(++this.roundUps)&&!(this.save.rounds<1&&this.roundUps===1)&&(i=!0);i&&!this.skills.queue&&(this.skills.queue=1,this.pickDelay=.35)}this.ui.levelUp(),this.sound.levelUp(),e.monster&&(e.monster.roar(.9),this.sound.roar(.6+Math.min(e.r,10)*.06)),this.world.rings.spawn(e.x,e.z,e.r,e.r*5,6217983,.6),this.rig.shake(.12);const n=Lo(e.level);n>Lo(e.level-t)&&this.state==="play"?this.stageUp(n):e.level%5===0?this.ui.toast(P("LEVEL {0}!",e.level),P("Bigger monster · harder hits"),"lvl"):this.ui.bannerOn()||this.popText(e.x,e.r*(e.monster?4.6:2.5),e.z,P("LEVEL UP!"),!0)}startFinale(t=!1){const e=this.ball;this.finale=!0,this.ui.finale(!0),t||this.ui.banner(P("FINAL RAMPAGE!"),P("Last {0}s · cash x2 · powers 2x faster",fs.time),!0,3),this.sound.rampageStart(),this.sound.setTempo(this.chaos.rampaging?165:150),e.monster&&(e.monster.roar(1.3),this.sound.roar(1.2)),this.rig.kick(.8),this.rig.shake(.5),this.world.rings.spawn(e.x,e.z,e.r,e.r*9,16730685,.7)}bossKilled(){_e.happytime(),this.bossDown=!0,this.ball.monster&&(this.ball.monster.roar(1.8),this.sound.roar(1.6)),this.slowmo=1.8,this.hitstop=.12,this.rig.shake(1),this.rig.kick(1),this.sound.collapse();const t=this.missions.unit||1e3,e=(this.save.towers||{})[this.world.cityDef.id]||0,n=Math.round(Math.max(this.world.cityDef.boss.bonus*this.stats.cashMult,t*12*(1+.25*Math.min(2,e)))/100)*100;this.cash+=n,this.bonusCash+=n,this.ui.bumpCash(),this.save.bossKills++;const i=this.world.cityDef.id;this.save.towers={...this.save.towers||{},[i]:((this.save.towers||{})[i]||0)+1},this.newCity=$i.find(s=>s.unlock&&s.unlock.bossKills===this.save.bossKills)||null,this.chaos.lastStand(),this.timeLeft=Math.max(this.timeLeft,fs.time),this.timeLeft<=fs.time&&!this.finale&&this.startFinale(!0),this.ui.banner(P("CITY CRUSHED!"),P("+${0} TOWER BONUS",Kt(n))+" &middot; "+P("ARMY'S LAST STAND"),!0,3)}openPick(){if(this.offers=this.skills.offer(),this.pickRec=this.recommend(this.offers),this.picking=!0,this.save.autoPick){this.choosePick(this.pickRec,!0);return}this.pickOpenT=performance.now(),this.pickDur=this.pickT=iS[this.roundPicks?1:0],this.ui.showPick(this.ball.level,this.offers,t=>this.choosePick(t),this.pickRec),this.sound.pickOpen()}recommend(t){const e=this.skills.hud().filter(s=>s.kind==="active").length;let n=0,i=-1;return t.forEach((s,o)=>{let a=0;s.kind==="active"?a=s.lv>0?4:e<2?5:e<3?3:1.5:s.kind==="passive"&&(a=s.lv>0?2.2:2),s.combo&&(a+=3.5),a+=Math.random()*.1,a>i&&(i=a,n=o)}),n}choosePick(t,e=!1){if(!this.picking||!e&&performance.now()-this.pickOpenT<350)return;const n=this.offers[t];if(!n)return;this.picking=!1,this.roundPicks++,this.skills.queue=Math.max(0,this.skills.queue-1),this.skills.take(n.id),this.refreshStats(),this.ui.hidePick(t),this.sound.pick(),this.pickDelay=.3,this.pickCool=nS(this.roundPicks);const i=this.skills.level(n.id);this.ui.toast(`${ke(n.icon)} ${n.name}`,n.kind==="extra"?n.desc:i>1?P("LEVEL {0}",i):P("NEW POWER!"),"pw")}onCombo(t){const e=this.ball;this.ui.banner(`${ke(Oe[t.a].icon)}${ke(Oe[t.b].icon)} ${P(t.name)}`,`${P("COMBO!")} &middot; ${t.desc()}`,!0),this.sound.levelUp(),this.sound.rampageStart(),this.world.rings.spawn(e.x,e.z,e.r,e.r*6,16764730,.6),this.rig.kick(.5)}onEvolve(t,e,n){const i=this.ball;this.ui.banner(`${ke(e.icon)} ${P(n.name)}`,`${P("{0} EVOLVED!",P(e.name))} &middot; ${n.desc()}`,!0),this.sound.levelUp(),i.monster&&(i.monster.roar(1.1),this.sound.roar(1.1)),this.world.rings.spawn(i.x,i.z,i.r,i.r*7,13212671,.7),this.world.spark(i.x,i.r*2,i.z,20,1.5),this.rig.kick(.6),this.rig.shake(.3)}applyCity(t){let e=Zu(t);if(fc(this.save,e)||(e=$i[0]),this.world.cityDef!==e){this.world.setCity(e);const n=this.world.setSky(e.skies[0]);this.post&&this.post.apply(n),this.world.marks.setHot(-1),this.newConq=[],this.hot=-1,this.lastHead=""}this.refreshLegend()}onCity(t){const e=Zu(t);fc(this.save,e)&&(this.save.city=t,Ee.write(),this.applyCity(t),this.ui.cities(this.save,n=>this.onCity(n)))}applyMonster(t){const e=il(t);this.monsterDef=e,this.ball.setMonster(e.id,e.stats.size),this.lotN&&this.refreshLegend()}combinedStats(){const t=this.monsterDef.stats,e=this.skills.apply(this.baseStats);return e.speedMult*=t.speed,e.maxHp*=t.armor,e.dashCooldown*=t.dashCd||1,e.powerMult=t.power,e.xpMult=t.xp,e}onMonster(t){const e=il(t),n=Od(this.save,e);if(!n.owned){if(n.cost&&n.canBuy)this.save.cash-=n.cost;else if(!n.free)return;this.save.owned=[...new Set([...this.save.owned||["rex"],t])],this.sound.buy(),this.ui.banner(P("{0} UNLOCKED!",P(e.name)),P(e.tag),!0,3)}this.save.monster=t,Ee.write(),this.applyMonster(t),this.ui.monsters(this.save,i=>this.onMonster(i)),this.ui.shop(this.save,(i,s)=>this.buy(i,s))}magmaStep(t){const e=this.ball,n=e.power*this.skills.powerMult*this.stats.powerMult,i=e.rVis*Pn;for(let s=0;s<4;s++)this.world.fire.spawn(t.x+k(-.4,.4)*i,.3,t.z+k(-.4,.4)*i,i*k(.18,.3),k(-1,1),k(1.5,3),k(-1,1),1,k(.35,.6),[1.6,.6,.12]);this.state==="play"&&this.skills.hitArea(t.x,t.z,e.r*1.15+.5,n*.3,{edge:.5,carSpeed:8,enemyMul:.5})}voltBurst(){const t=this.ball,e=this.world,n=t.power*this.skills.powerMult*this.stats.powerMult,i=t.r*2.6+1.5;e.rings.spawn(t.x,t.z,t.r,i*1.1,8386303,.4),e.rings.spawn(t.x,t.z,t.r*.5,i*.7,16777215,.25),e.spark(t.x,t.r*1.2,t.z,16,1.3);for(let s=0;s<10;s++){const o=Math.random()*Math.PI*2,a=k(.3,1)*i;e.fire.spawn(t.x+Math.cos(o)*a,k(.4,2)*t.r,t.z+Math.sin(o)*a,t.r*k(.25,.45),0,k(.5,2),0,1,k(.2,.35),[.35,1.3,1.8])}this.skills.hitArea(t.x,t.z,i,n*1.2,{edge:.4,carSpeed:14,enemyMul:1.2,knock:10,stun:1}),this.rig.shake(.3),this.sound.zap()}refreshStats(){const t=this.chaos,e=t.maxHp;this.stats=this.combinedStats(),t.maxHp=this.stats.maxHp,t.hp=Math.min(t.maxHp,t.hp+Math.max(0,t.maxHp-e)),t.fastStats={...this.stats,speedMult:this.stats.speedMult*En.speed}}footstep(t,e){const n=this.ball;if(!n.monster||this.state==="title")return;const i=n.monster.foot(t),s=n.rVis;for(let o=0;o<2;o++)this.world.puffs.spawn(i.x+k(-.3,.3)*s,.15*s,i.z+k(-.3,.3)*s,s*k(.35,.55),k(-1,1)*s*.6,.5+s*.15,k(-1,1)*s*.6,k(.86,.95),.55);this.rig.shake(Math.min(.32,.04+s*.03)*e),this.sound.stomp(Math.min(1,.25+s*.08)*e),this.monsterDef.id==="magma"&&this.magmaStep(i)}popText(t,e,n,i,s){tn.set(t,e,n).project(this.camera),!(tn.z>1)&&this.ui.floater((tn.x*.5+.5)*this.w,(-tn.y*.5+.5)*this.h,i,s)}stageUp(t){const e=this.ball,n=Dr[t];this.ui.banner(P("SIZE UP!"),P(n.name),!0,2.6),this.slowmo=Math.max(this.slowmo,.5),this.rig.kick(1),this.rig.shake(.5),e.monster&&e.monster.roar(1.6),this.sound.roar(1.4);const i=e.r*Pn*3+7;this.world.rings.spawn(e.x,e.z,e.r,i,16765527,.7,{width:.5}),this.world.rings.spawn(e.x,e.z,e.r,i*.7,16777215,.5);for(const s of[...this.world.query(e.x,e.z,i)])s.alive&&s.t!=="b"&&Math.hypot(s.x-e.x,s.z-e.z)<i&&this.destroyStatic(s,s.x-e.x,s.z-e.z);for(const s of this.world.cars.list)s.alive&&Math.hypot(s.x-e.x,s.z-e.z)<i&&this.destroyCar(s,s.x-e.x,s.z-e.z,14);for(const s of this.chaos.enemies.list)!s.dead&&Math.hypot(s.x-e.x,s.z-e.z)<i*1.5&&(s.stun=Math.max(s.stun||0,1.5))}refreshLegend(){const t=this.world.cityDef.id;this.lotN=wb(this.world),this.lotList=[...this.lotN.keys()].sort((n,i)=>n-i);const e={};for(const n of $i)e[n.id]=n.id===t?this.lotList.length:this.save.conqTotal?.[n.id]||0;if(this.save.conqTotal={...this.save.conqTotal||{},[t]:this.lotList.length},this.goldOpen=Ab(this.save,e),this.save.skin&&!zu(this.save.skin,this.save,this.goldOpen)&&(this.save.skin=""),this.ball.monsters)for(const n of Object.values(this.ball.monsters))n.setSkin(this.save.skin||null);this.world.marks.setFlags(Mi(this.save,t),this.flagColor()),this.updateStatue()}updateStatue(){const t=Mi(this.save,this.world.cityDef.id).length,e=this.lotList?this.lotList.length:0,n=this.world.boss?Ur(_i(this.world.boss.x,this.world.boss.z)):null,i=Af(t,e);this.world.marks.setStatue(xl(t,e),n,this.monsterDef,i?[P(i.name),`🚩 ${t} / ${i.need}`]:null)}lotDown(t){if(this.state!=="play"||!gc(t)||t.lotDone||!this.lotN)return;t.lotDone=!0;const e=_i(t.x,t.z),n=this.lotN.get(e);if(!n)return;const i=(this.lotKill.get(e)||0)+1;if(this.lotKill.set(e,i),i>=n){this.conquer(e);return}if(n<3||!this.lotWorth(e))return;if(i*2>=n&&!this.lotSlow.has(e)){this.lotSlow.add(e);for(const o of this.world.rebuildQ)_i(o.b.x,o.b.z)===e&&(o.at+=Ir.slow)}const s=n-i;s<=2&&(this.popText(t.x,(t.t==="b"?t.h:3)+5,t.z,P(s===1?"LAST ONE!":"{0} LEFT!",s),!0),this.lotHintSet.add(e),this.updateTargets())}lotWorth(t){return t===this.hot&&!this.hotHit?!0:!Mi(this.save,this.world.cityDef.id).includes(t)}updateTargets(){const t=[];if(this.lotHintSet&&this.lotHintSet.size){const e=n=>{if(n.lotDone||!gc(n))return;const i=_i(n.x,n.z);this.lotHintSet.has(i)&&t.push({x:n.x,z:n.z,h:n.t==="b"?n.h:6})};this.world.blist.forEach(e),this.world.slist.forEach(e)}this.world.marks.setTargets(t)}lotUp(t){if(!t.lotDone||!this.lotKill)return;t.lotDone=!1;const e=_i(t.x,t.z);this.lotKill.set(e,Math.max(0,(this.lotKill.get(e)||0)-1)),this.lotHintSet&&this.lotHintSet.has(e)&&((this.lotN.get(e)||0)-this.lotKill.get(e)>2&&this.lotHintSet.delete(e),this.updateTargets())}conquer(t){const e=this.world.cityDef.id,n=Mi(this.save,e),i=!n.includes(t),s=t===this.hot&&!this.hotHit;if(this.lotHintSet&&this.lotHintSet.delete(t)&&this.updateTargets(),!i&&!s)return;const o=Ur(t),a=this.missions.unit||1e3;let l=0;i&&(this.save.conq={...this.save.conq,[e]:[...n,t]},this.newConq.push(t),l+=a,this.world.marks.setFlags(this.save.conq[e],this.flagColor(),!0)),s&&(this.hotHit=!0,this.hotRec&&(this.hotRec.done=!0),this.world.marks.setHot(-1),l+=a*4);const c=this.lotList.length,h=this.save.conq[e]?this.save.conq[e].length:n.length;let u=null;if(i){const d=xl(h-1,c),m=xl(h,c);m&&m!==d&&(u=Zc.find(x=>x.id===m),l+=a*({bronze:5,silver:10,gold:20}[m]||0))}l=Math.round(l/100)*100,this.cash+=l,this.bonusCash+=l,this.ui.bumpCash(),Ee.write(),this.popText(o.cx,10,o.cz,`+$${Kt(l)}`,!0),this.world.rings.spawn(o.cx,o.cz,4,22,s?16753210:16765527,1),this.sound.levelUp();const f=Af(h,c);if(i&&h>=c){const d=this.goldOpen;this.refreshLegend(),_e.happytime(),this.ui.banner(P("CITY CONQUERED!"),P(d?"Your golden statue now stands in the plaza":"GOLDEN KAIJU UNLOCKED!")+` · +$${Kt(l)}`,!0,4)}else if(u)this.updateStatue(),_e.happytime(),this.ui.banner(P("NEW STATUE!"),`${P("{0} in the plaza",P(u.name))} · +$${Kt(l)}`,!0,4),this.sound.boom(.5);else if(s)this.ui.banner(P("HOT DISTRICT DESTROYED!"),`x3 · +$${Kt(l)}`,!0,3);else{const d=f?`🚩 ${h}/${f.need} → ${P(f.name)}`:`🚩 ${h}/${c}`;this.ui.toast(P("DISTRICT CONQUERED!"),`${d} · +$${Kt(l)}`,"gold")}i&&!u&&this.updateStatue()}hotArrow(){const t=this.state==="play",e=t&&this.hot>=0&&!this.hotHit?Ur(this.hot):null;this.ui.arrow("hot",e?this.edgePoint(e.cx,4,e.cz,"🔥"):null);const n=this.jokes.e;this.ui.arrow("boss",t&&n&&n.enter<=0?this.edgePoint(n.x,n.type==="blimp"?n.alt:3,n.z,"⚠"):null)}edgePoint(t,e,n,i){if(tn.set(t,e,n).project(this.camera),tn.z<1&&Math.abs(tn.x)<.8&&Math.abs(tn.y)<.8)return null;let s=tn.x,o=tn.y;tn.z>=1&&(s=-s,o=-o);const a=1/Math.max(Math.hypot(s/.78,o/.6),.001),l=Math.round(Math.hypot(t-this.ball.x,n-this.ball.z)),c=(this._ep=this._ep||{})[i]||(this._ep[i]={m:-1});c.x=s*a,c.y=o*a,c.a=Math.atan2(-o,s);const h=window.innerWidth,u=window.innerHeight,f=this.hudRects();for(let d=0;d<14;d++){const m=(c.x+1)/2*h,x=(1-c.y)/2*u;let g=!1;for(const p of f)if(m>p.left-28&&m<p.right+28&&x>p.top-26&&x<p.bottom+26){g=!0;break}if(!g)break;c.x*=.9,c.y*=.9}return c.m!==l&&(c.m=l,c.text=i+" "+l+"m"),c}hudRects(){const t=performance.now();return this._hudR&&t-this._hudT<500?this._hudR:(this._hudT=t,this._hudR=[".left-col",".right-col",".timer-wrap","#levelBox","#dashBtn","#skillBar","#combo"].map(e=>document.querySelector(e)).filter(Boolean).map(e=>e.getBoundingClientRect()).filter(e=>e.width>0&&e.height>0),this._hudR)}legendInfo(t=null){const e=gl(this.save),n=xc(e),i=this.world.cityDef.id;return{bounty:e,prevBounty:t,rank:n.rank,rankI:n.i,next:n.next,frac:n.frac,monster:this.monsterDef,skinCss:Es[this.save.skin]?Es[this.save.skin].css:"",gold:this.save.skin==="gold",skin:this.save.skin||"",skins:this.save.skins||[],goldOpen:this.goldOpen,conq:Mi(this.save,i).length,total:this.lotList?this.lotList.length:0}}shareWanted(){const t=(i,s)=>Object.values(i||{}).reduce((o,a)=>o+s(a),0),e=[[P("Towers toppled"),Kt(t(this.save.towers,i=>i||0))],[P("Districts conquered"),Kt(t(this.save.conq,i=>i?i.length:0))],[P("Best rampage"),"$"+Kt(this.save.best||0)],[P("Rampages"),Kt(this.save.rounds||0)]],n=(this.lastHead||"").replace(/<[^>]*>/g,"");return this.sound.buy(),Xb({L:this.legendInfo(),map:this.conquestMap(),headline:n,cityName:P(this.world.cityDef.name),stats:e})}conquestMap(){const t=this.world.cityDef.id,e=new Set(Mi(this.save,t)),n=new Set(this.newConq||[]),i=this.world.boss?_i(this.world.boss.x,this.world.boss.z):-1,s=[],o=Vt.blocks;for(let l=0;l<o;l++)for(let c=0;c<o;c++){const h=c*o+l;let u="none";h===i?u="plaza":n.has(h)?u="new":e.has(h)?u="done":h===this.hot&&!this.hotHit?u="hot":this.lotN&&this.lotN.has(h)&&(u="open"),s.push(u)}const a=Es[this.save.skin];return{cells:s,n:o,color:a?a.css:this.monsterDef.color}}flagColor(){const t=Es[this.save.skin];return t?t.color:this.monsterDef.color}setSkin(t){t&&!zu(t,this.save,this.goldOpen)||(this.save.skin=t||"",Ee.write(),this.refreshLegend(),this.sound.buy(),this.ui.goldBtn(this.legendInfo(),e=>this.setSkin(e)))}cityFrac(){return Gt(this.world.destroyed/this.world.total,0,1)}endRound(t){this.state==="play"&&(this.state="end",this.endReason=t,this.endT=t==="boss"?.4:t==="wrecked"?1.8:t==="quit"?.2:1.4,this.skills.queue=0,this.ui.finale(!1),this.picking&&(this.picking=!1,this.ui.hidePick()),t==="time"&&(this.ui.banner(P("TIME'S UP!"),"",!1,3),this.sound.buzzer()),this.input.reset())}onRebuild(t){this.lotUp(t),!(this.state!=="play"||this.rebuildHinted)&&(this.rebuildHinted=!0,this.popText(t.x,t.h+1.5,t.z,P("REBUILT!"),!0),this.save.seenRebuild||(this.save.seenRebuild=!0,Ee.write(),this.ui.toast(P("THE CITY REBUILDS!"),P("Smash it again for more cash"),"gold")))}get autoDash(){return this.save.autoDash??this.touchUI()}wantAutoDash(t){const e=this.ball;if(e.dashCd>0||e.dashing)return!1;const n=Math.hypot(t.x,t.y);if(n<.35)return!1;const i=Math.cos(e.heading),s=Math.sin(e.heading);if((t.x*i+t.y*s)/n<.8)return!1;const o=1.5+e.speed*.12,a=e.r+o,l=this.world.query(e.x+i*a*.5,e.z+s*a*.5,a),c=this.damage(e.speed);for(let h=0;h<l.length;h++){const u=l[h];if(!u.alive||u.t!=="b"||u.hpLeft<=c)continue;const f=Gt(e.x,u.x-u.w/2,u.x+u.w/2),d=Gt(e.z,u.z-u.d/2,u.z+u.d/2),m=f-e.x,x=d-e.z,g=Math.hypot(m,x);if(!(g-e.r>o)&&!(g>.01&&(m*i+x*s)/g<.6))return!0}return!1}touchUI(){return this.input.lastKind==="touch"||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches}showResults(){this.state="results",_e.gameplayStop(),this.ui.hint(null),this.sound.stopMusic();const t=this.cash,e=gl(this.save);this.save.cash+=t,this.save.infamy=(this.save.infamy||0)+t,this.save.rounds++,this.save.best=Math.max(this.save.best,t),this.save.smashBest=Math.max(this.save.smashBest||0,t-(this.bonusCash||0));const n=this.legendInfo(e),i=new Date().toDateString();if(n.rankUp=n.rankI>(this.save.rankSeen||0),this.tmCompact=n.rankUp||this.save.tmDay===i,n.rankUp||(this.save.tmDay=i),n.rankUp&&(this.save.rankSeen=n.rankI),Ee.write(),this.ui.show("hud",!1),this.ui.combo(0),this.ui.clearToasts(),this.chaos.endRampage(),this.ui.results({earned:t,city:this.cityFrac(),bestCombo:this.bestCombo,level:this.ball.level,stage:Dr[Lo(this.ball.level)].name,smashed:this.smashed,boss:this.bossDown,wrecked:this.endReason==="wrecked",quit:this.endReason==="quit",cops:this.chaos.cops,powers:this.skills.hud(),combos:this.skills.comboHud(),missions:{done:this.missions.doneCount,cash:this.missions.doneCash},dailyNext:{...Pf(this.save),compact:this.tmCompact},newCity:this.newCity,legend:n,joke:this.jokes.kills&&this.jokes.kills.length?this.jokes.kills.join(" · "):null,map:this.conquestMap(),newConq:this.newConq.length,hot:this.hotHit,headline:this.lastHead=Rb({city:this.cityFrac(),boss:this.bossDown,wrecked:this.endReason==="wrecked",cops:this.chaos.cops||0,bestCombo:this.bestCombo,newConq:this.newConq.length,hot:this.hotHit,joke:this.jokes.killed},P(this.monsterDef.name),P(this.world.cityDef.name),P)},this.save.cash),this.ui.cities(this.save,s=>this.onCity(s)),this.ui.monsters(this.save,s=>this.onMonster(s)),this.ui.shop(this.save,(s,o)=>this.buy(s,o)),this.ui.goldBtn(n,s=>this.setSkin(s)),this.ui.show("results",!0),this.doubleOffer(t),n.rankUp&&this.ui.rankUp(n,()=>{this.sound.levelUp(),this.sound.boom(.5)}),this.newCity=null,this.playtest&&this.playtest.on){this.playtest.round({secs:this.roundT,lvl:this.ball.level,cash:t,city:this.cityFrac(),boss:this.bossDown,upg:{...this.save.upg},mon:this.monsterDef.id,cityId:this.world.cityDef.id});const s=document.getElementById("statsBtn");s.textContent=P("Copy playtest stats for the group chat"),s.classList.remove("hidden","done","pulse"),document.getElementById("statsText").classList.add("hidden"),this.fb||(this.fb=new Hb(this.playtest,document.getElementById("fbCard"),()=>s.classList.add("pulse"))),this.fb.show()}}doubleOffer(t){this.rewardUsed=!1;const e=document.getElementById("dblBtn");if(!e)return;const n=_e.ok&&!_e.noAds&&t>=500;e.classList.toggle("hidden",!n),n&&(e.disabled=!1,e.innerHTML=`📺 ${P("Watch ad: x2 cash")} <b>+$${Kt(t)}</b>`,e.onclick=()=>{e.disabled||this.state!=="results"||(e.disabled=!0,this.adBusy=!0,_e.rewarded(()=>{this.adBusy=!1,this.rewardUsed=!0,this.save.cash+=t,Ee.write(),this.sound.coin(20),e.innerHTML=`✓ ${P("Doubled!")} <b>+$${Kt(t)}</b>`,this.ui.shop(this.save,(i,s)=>this.buy(i,s)),this.ui.bumpBank&&this.ui.bumpBank()},()=>{this.adBusy=!1,e.innerHTML=P("No ad available right now"),setTimeout(()=>e.classList.add("hidden"),2500)}))})}buy(t,e){const n=this.save.upg[t.id];if(n>=t.max)return;const i=Nd(t,n);this.save.cash<i||(this.save.cash-=i,this.save.upg[t.id]++,Ee.write(),this.sound.unlock(),this.sound.buy(),this.ui.shop(this.save,(s,o)=>this.buy(s,o)),this.ui.flashCard(e))}}const ip="wreckball_playtest_v1";function oS(){try{return JSON.parse(localStorage.getItem(ip))}catch{return null}}function Vo(r){try{localStorage.setItem(ip,JSON.stringify(r))}catch{}}function aS(){const r=new Date;return`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function Lf(){const r=navigator.userAgent,t=/iPhone|iPad|iPod/.test(r)?"iOS":/Android/.test(r)?"Android":/CrOS/.test(r)?"ChromeOS":/Windows/.test(r)?"Windows":/Mac/.test(r)?navigator.maxTouchPoints>1?"iPadOS":"Mac":"Other",e=/MicroMessenger/.test(r)?"WeChat":/Edg\//.test(r)?"Edge":/Chrome\//.test(r)?"Chrome":/Firefox\//.test(r)?"Firefox":/Safari\//.test(r)?"Safari":"Other";return`${t}/${e} ${window.innerWidth}x${window.innerHeight}@${(window.devicePixelRatio||1).toFixed(2)}`}const If=r=>{const t=Math.round(r/1e3);return t>=60?`${Math.floor(t/60)}分${String(t%60).padStart(2,"0")}秒`:`${t}秒`},lS=r=>r>=1e6?(r/1e6).toFixed(1)+"M":r>=1e4?Math.round(r/1e3)+"K":String(Math.round(r));class cS{constructor(t){if(this.on=!!t,this.version=String(t||""),this.quality=()=>null,!this.on)return;const e=oS()||{first:Date.now(),sessions:0,days:[],playMs:0,pageMs:0,rounds:0,bestLv:0,boss:0,log:[]};e.sessions++;const n=aS();e.days.includes(n)||e.days.push(n),this.s=e,this.fpsAcc=0,this.fpsN=0,this.since=document.visibilityState==="visible"?performance.now():null,document.addEventListener("visibilitychange",()=>this.flushPage()),window.addEventListener("pagehide",()=>this.flushPage()),Vo(e)}flushPage(){if(!this.on)return;const t=performance.now();this.since!==null&&(this.s.pageMs+=t-this.since),this.since=document.visibilityState==="visible"?t:null,Vo(this.s)}frame(t,e){!this.on||!e||t<=0||t>.25||(this.fpsAcc+=t,this.fpsN++)}round(t){if(!this.on)return;const e=this.s;e.rounds++,e.playMs+=t.secs*1e3,e.bestLv=Math.max(e.bestLv,t.lvl),t.boss&&e.boss++,e.log.push({t:Math.round(t.secs),lv:t.lvl,c:Math.round(t.cash),p:Math.round(t.city*100),b:t.boss?1:0,m:t.mon,cy:t.cityId}),e.log.length>40&&e.log.shift(),this.fpsN>30&&(e.fps=Math.round(this.fpsN/this.fpsAcc)),e.upg=t.upg,e.device=Lf();const n=this.quality();n&&(e.q=n),Vo(e)}feedback(){const t=this.on&&this.s.fb;return t&&t.v===this.version?t:null}setFeedback(t,e){this.on&&(this.s.fb={...this.feedback()||{v:this.version},[t]:e},Vo(this.s))}text(){this.flushPage();const t=this.s,e=t.q?`画质 ${t.q.dpr.toFixed(2)}${t.q.shadows?"":" 无阴影"}`:"画质 -",n=t.log.slice(-8).map(i=>`${i.t}s/LV${i.lv}/$${lS(i.c)}${Number.isFinite(i.p)?`/${i.p}%`:""}${i.cy==="neon"?"/霓虹":""}${i.b?"/Boss":""}`).join(" · ");return[`【Kaiju 试玩数据 ${this.version}】`,`设备 ${t.device||Lf()} · ${e} · 平均 ${t.fps||"-"}fps`,`打开 ${t.sessions} 次 · 玩了 ${t.days.length} 天 · 对局时长 ${If(t.playMs)} · 页面停留 ${If(t.pageMs)}`,`共 ${t.rounds} 局 · 最高 LV${t.bestLv} · 推倒 Boss ${t.boss} 次 · 升级 ${t.upg?Object.values(t.upg).join("/"):"-"}`,`最近: ${n||"-"}`,Bb(this.feedback())].join(`
`)}}const sp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class tr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hS=new ua(-1,1,1,-1,0,1);class uS extends we{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}}const fS=new uS;class th{constructor(t){this._mesh=new jt(fS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,hS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class rp extends tr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Gs.clone(t.uniforms),this.material=new Re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new th(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Df extends tr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class dS extends tr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class pS{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Un}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rp(sp),this.copyPass.material.blending=ti,this.clock=new Ry}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Df!==void 0&&(o instanceof Df?n=!0:o instanceof dS&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class mS extends tr{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new lt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const gS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $s extends tr{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new lt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(s,o,{type:Un}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new _n(s,o,{type:Un});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new _n(s,o,{type:Un});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=gS;this.highPassUniforms=Gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Re({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new it(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=sp;this.copyUniforms=Gs.clone(h.uniforms),this.blendMaterial=new Re({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:sn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new lt,this.oldClearAlpha=1,this.basic=new ge,this.fsQuad=new th(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new it(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Re({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}}$s.BlurDirectionX=new it(1,0);$s.BlurDirectionY=new it(0,1);const xS={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class vS extends tr{constructor(){super();const t=xS;this.uniforms=Gs.clone(t.uniforms),this.material=new ay({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new th(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Of?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ff?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const _S={uniforms:{tDiffuse:{value:null},uSat:{value:1.1},uContrast:{value:1.05},uTint:{value:new L(1,1,1)},uVignette:{value:.35}},vertexShader:`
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
    }`};class yS{constructor(t,e,n){this.renderer=t,this.scene=e,this.camera=n,this.enabled=!0;const i=t.getDrawingBufferSize(new it),s=new _n(Math.max(1,i.x),Math.max(1,i.y),{type:Un,samples:4});this.composer=new pS(t,s),this.composer.addPass(new mS(e,n)),this.bloom=new $s(new it(i.x,i.y),.6,.5,.8),this.composer.addPass(this.bloom),this.composer.addPass(new vS),this.grade=new rp(_S),this.composer.addPass(this.grade)}setSize(t,e,n){this.composer.setPixelRatio(n),this.composer.setSize(t,e)}apply(t){const e=t.bloom;this.bloom.strength=e.strength,this.bloom.radius=e.radius,this.bloom.threshold=e.threshold;const n=t.grade,i=this.grade.uniforms;i.uSat.value=n.sat,i.uContrast.value=n.contrast,i.uTint.value.set(n.tint[0],n.tint[1],n.tint[2]),i.uVignette.value=n.vignette}render(){this.enabled?this.composer.render():this.renderer.render(this.scene,this.camera)}}_e.loadingStart();_e.init();Dd(Ee.load().lang);const MS=document.getElementById("game"),Mc=navigator.userAgent,eh=/Android|iPhone|iPad|iPod|Mobile/i.test(Mc)||navigator.maxTouchPoints>1&&/Macintosh/.test(Mc),Ds=/CrOS/.test(Mc)||eh&&(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||8)<=4,en=new __({canvas:MS,antialias:!Ds,powerPreference:"high-performance"});en.setPixelRatio(Math.min(window.devicePixelRatio||1,Ds?1.25:eh?1.5:2));en.shadowMap.enabled=!0;en.shadowMap.type=Ds?Sc:Nf;async function bS(){const r=document.querySelector("#title .tap");r&&(r.textContent=P("LOADING..."));let t=null;try{const m=(window.WRECKBALL_KIT_URL||"./models/city_kit.glb")+"?v=7eebff5766";t=await n1(new URL(m,document.baseURI).href)}catch(m){console.warn("素材包加载失败，改用程序化备用模型",m)}r&&(r.textContent=P("TAP TO SMASH"));const e=new rS(en,Ds,t);_e.loadingStop();const n=new yS(en,e.scene,e.camera);n.enabled=!Ds,n.apply(e.world.skyPreset),e.post=n;function i(){const m=Math.max(1,window.innerWidth),x=Math.max(1,window.innerHeight);en.setSize(m,x,!1),n.setSize(m,x,en.getPixelRatio()),e.resize(m,x)}window.addEventListener("resize",i),i();const s={mode:"auto",dpr:en.getPixelRatio(),min:.7,acc:0,n:0,t:0,steps:0},o=en.getPixelRatio();function a(m){en.shadowMap.enabled!==m&&(en.shadowMap.enabled=m,e.scene.traverse(x=>{x.material&&(x.material.needsUpdate=!0)}))}function l(m){s.mode=m,s.acc=s.n=s.t=0;const x=window.devicePixelRatio||1;n.enabled=m==="high"||m==="auto"&&!Ds,s.dpr=m==="high"?Math.min(x,eh?1.75:2):m==="low"?Math.min(x,1):o,en.setPixelRatio(s.dpr),a(m!=="low"),i()}e.setQuality=l,l(e.save.quality||"auto");function c(m){if(s.mode!=="auto"||window.__noAdapt||document.visibilityState!=="visible"||m>.25||e.state!=="play"&&e.state!=="title"||e.paused||(s.acc+=m,s.n++,s.t+=m,s.t<(s.steps<4?1.5:3)))return;const x=s.acc/s.n;s.acc=s.n=s.t=0,x>1/45&&(h(),x>1/30&&h())}function h(){s.steps++,n.enabled?n.enabled=!1:s.dpr>s.min+.01?(s.dpr=Math.max(s.min,s.dpr*.8),en.setPixelRatio(s.dpr),i()):a(!1)}const u=new cS(window.WRECKBALL_PLAYTEST);u.quality=()=>({mode:s.mode,dpr:s.dpr,shadows:en.shadowMap.enabled}),e.playtest=u;let f=performance.now();function d(m){requestAnimationFrame(d);const x=Math.max(0,(m-f)/1e3),g=Math.min(.1,x);f=m;try{c(x),u.frame(x,e.state==="play"),e.frame(g)}catch(p){console.error(p)}}requestAnimationFrame(d)}bS();
