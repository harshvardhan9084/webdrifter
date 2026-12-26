(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mo="170",bh=0,Go=1,yh=2,Mc=1,bc=2,An=3,$n=0,De=1,Oe=2,Dn=0,Hi=1,Es=2,Ho=3,Vo=4,Sh=5,ci=100,wh=101,Eh=102,Th=103,Ah=104,Ch=200,Rh=201,Ph=202,Lh=203,_a=204,Ma=205,Dh=206,Ih=207,Uh=208,Nh=209,Fh=210,kh=211,Oh=212,zh=213,Bh=214,ba=0,ya=1,Sa=2,qi=3,wa=4,Ea=5,Ta=6,Aa=7,go=0,Gh=1,Hh=2,Zn=0,yc=1,Sc=2,wc=3,xo=4,Vh=5,Ec=6,Tc=7,Ac=300,Yi=301,Ki=302,Ca=303,Ra=304,yr=306,Pa=1e3,fi=1001,La=1002,Ye=1003,Wh=1004,Ds=1005,xn=1006,Tr=1007,pi=1008,Nn=1009,Cc=1010,Rc=1011,Ts=1012,vo=1013,xi=1014,vn=1015,In=1016,_o=1017,Mo=1018,Zi=1020,Pc=35902,Lc=1021,Dc=1022,on=1023,Ic=1024,Uc=1025,Vi=1026,ji=1027,bo=1028,yo=1029,Nc=1030,So=1031,wo=1033,lr=33776,cr=33777,hr=33778,ur=33779,Da=35840,Ia=35841,Ua=35842,Na=35843,Fa=36196,ka=37492,Oa=37496,za=37808,Ba=37809,Ga=37810,Ha=37811,Va=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Ka=37817,Za=37818,ja=37819,$a=37820,Ja=37821,dr=36492,Qa=36494,to=36495,Fc=36283,eo=36284,no=36285,io=36286,Xh=3200,qh=3201,Eo=0,Yh=1,Kn="",Ve="srgb",ns="srgb-linear",Sr="linear",Jt="srgb",wi=7680,Wo=519,Kh=512,Zh=513,jh=514,kc=515,$h=516,Jh=517,Qh=518,tu=519,Xo=35044,Pe=35048,qo="300 es",Ln=2e3,xr=2001;class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ar=Math.PI/180,vr=180/Math.PI;function Rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function eu(i,t){return(i%t+t)%t}function Cr(i,t,e){return(1-e)*i+e*t}function ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,r,a,o,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],v=s[0],p=s[3],f=s[6],M=s[1],_=s[4],x=s[7],C=s[2],E=s[5],T=s[8];return r[0]=a*v+o*M+l*C,r[3]=a*p+o*_+l*E,r[6]=a*f+o*x+l*T,r[1]=c*v+h*M+u*C,r[4]=c*p+h*_+u*E,r[7]=c*f+h*x+u*T,r[2]=d*v+m*M+g*C,r[5]=d*p+m*_+g*E,r[8]=d*f+m*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=e*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rr.makeScale(t,e)),this}rotate(t){return this.premultiply(Rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new Ot;function Oc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){const i=_r("canvas");return i.style.display="block",i}const Yo={};function Ms(i){i in Yo||(Yo[i]=!0,console.warn(i))}function iu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function su(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ru(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Jt&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Jt&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Sr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ko=[.64,.33,.3,.6,.15,.06],Zo=[.2126,.7152,.0722],jo=[.3127,.329],$o=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jo=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[ns]:{primaries:Ko,whitePoint:jo,transfer:Sr,toXYZ:$o,fromXYZ:Jo,luminanceCoefficients:Zo,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:Ko,whitePoint:jo,transfer:Jt,toXYZ:$o,fromXYZ:Jo,luminanceCoefficients:Zo,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});let Ei;class au{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ei===void 0&&(Ei=_r("canvas")),Ei.width=t.width,Ei.height=t.height;const n=Ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_r("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Un(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ou=0;class zc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pr(s[a].image)):r.push(Pr(s[a]))}else r=Pr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Pr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?au.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lu=0;class Te extends is{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=fi,s=fi,r=xn,a=pi,o=on,l=Nn,c=Te.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Rs(),this.name="",this.source=new zc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pa:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pa:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=Ac;Te.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(m+1)/2,C=(f+1)/2,E=(h+d)/4,T=(u+v)/4,R=(g+p)/4;return _>x&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cu extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Te(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new zc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends cu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bc extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hu extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _i{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==m||h!==g){let p=1-o;const f=l*d+c*m+h*g+u*v,M=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const C=Math.sqrt(_),E=Math.atan2(C,f*M);p=Math.sin(p*E)/C,o=Math.sin(o*E)/C}const x=o*M;if(l=l*p+d*x,c=c*p+m*x,h=h*p+g*x,u=u*p+v*x,p===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-o*m,t[e+2]=c*g+h*m+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lr.copy(this).projectOnVector(t),this.sub(Lr)}reflect(t){return this.sub(Lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lr=new F,Qo=new _i;class Mi{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Is.copy(n.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),Us.subVectors(this.max,fs),Ti.subVectors(t.a,fs),Ai.subVectors(t.b,fs),Ci.subVectors(t.c,fs),On.subVectors(Ai,Ti),zn.subVectors(Ci,Ai),Jn.subVectors(Ti,Ci);let e=[0,-On.z,On.y,0,-zn.z,zn.y,0,-Jn.z,Jn.y,On.z,0,-On.x,zn.z,0,-zn.x,Jn.z,0,-Jn.x,-On.y,On.x,0,-zn.y,zn.x,0,-Jn.y,Jn.x,0];return!Dr(e,Ti,Ai,Ci,Us)||(e=[1,0,0,0,1,0,0,0,1],!Dr(e,Ti,Ai,Ci,Us))?!1:(Ns.crossVectors(On,zn),e=[Ns.x,Ns.y,Ns.z],Dr(e,Ti,Ai,Ci,Us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new F,new F,new F,new F,new F,new F,new F,new F],en=new F,Is=new Mi,Ti=new F,Ai=new F,Ci=new F,On=new F,zn=new F,Jn=new F,fs=new F,Us=new F,Ns=new F,Qn=new F;function Dr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qn.fromArray(i,r);const o=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const uu=new Mi,ps=new F,Ir=new F;class ss{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):uu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ir.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(Ir)),this.expandByPoint(ps.copy(t.center).sub(Ir))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new F,Ur=new F,Fs=new F,Bn=new F,Nr=new F,ks=new F,Fr=new F;class Gc{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ur.copy(t).add(e).multiplyScalar(.5),Fs.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(Ur);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Fs),o=Bn.dot(this.direction),l=-Bn.dot(Fs),c=Bn.lengthSq(),h=Math.abs(1-a*a);let u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ur).addScaledVector(Fs,d),m}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){Nr.subVectors(e,t),ks.subVectors(n,t),Fr.crossVectors(Nr,ks);let a=this.direction.dot(Fr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bn.subVectors(this.origin,t);const l=o*this.direction.dot(ks.crossVectors(Bn,ks));if(l<0)return null;const c=o*this.direction.dot(Nr.cross(Bn));if(c<0||l+c>a)return null;const h=-o*Bn.dot(Fr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,s,r,a,o,l,c,h,u,d,m,g,v,p){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,m,g,v,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,m,g,v,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),a=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,m=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(du,t,fu)}lookAt(t,e,n){const s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Gn.crossVectors(n,Ge),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Gn.crossVectors(n,Ge)),Gn.normalize(),Os.crossVectors(Ge,Gn),s[0]=Gn.x,s[4]=Os.x,s[8]=Ge.x,s[1]=Gn.y,s[5]=Os.y,s[9]=Ge.y,s[2]=Gn.z,s[6]=Os.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],v=n[6],p=n[10],f=n[14],M=n[3],_=n[7],x=n[11],C=n[15],E=s[0],T=s[4],R=s[8],y=s[12],b=s[1],P=s[5],I=s[9],L=s[13],N=s[2],q=s[6],D=s[10],K=s[14],B=s[3],Q=s[7],tt=s[11],ht=s[15];return r[0]=a*E+o*b+l*N+c*B,r[4]=a*T+o*P+l*q+c*Q,r[8]=a*R+o*I+l*D+c*tt,r[12]=a*y+o*L+l*K+c*ht,r[1]=h*E+u*b+d*N+m*B,r[5]=h*T+u*P+d*q+m*Q,r[9]=h*R+u*I+d*D+m*tt,r[13]=h*y+u*L+d*K+m*ht,r[2]=g*E+v*b+p*N+f*B,r[6]=g*T+v*P+p*q+f*Q,r[10]=g*R+v*I+p*D+f*tt,r[14]=g*y+v*L+p*K+f*ht,r[3]=M*E+_*b+x*N+C*B,r[7]=M*T+_*P+x*q+C*Q,r[11]=M*R+_*I+x*D+C*tt,r[15]=M*y+_*L+x*K+C*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],v=t[7],p=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*m-n*l*m)+v*(+e*l*m-e*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+p*(+e*c*u-e*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],v=t[13],p=t[14],f=t[15],M=u*p*c-v*d*c+v*l*m-o*p*m-u*l*f+o*d*f,_=g*d*c-h*p*c-g*l*m+a*p*m+h*l*f-a*d*f,x=h*v*c-g*u*c+g*o*m-a*v*m-h*o*f+a*u*f,C=g*u*l-h*v*l-g*o*d+a*v*d+h*o*p-a*u*p,E=e*M+n*_+s*x+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=M*T,t[1]=(v*d*r-u*p*r-v*s*m+n*p*m+u*s*f-n*d*f)*T,t[2]=(o*p*r-v*l*r+v*s*c-n*p*c-o*s*f+n*l*f)*T,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*m-n*l*m)*T,t[4]=_*T,t[5]=(h*p*r-g*d*r+g*s*m-e*p*m-h*s*f+e*d*f)*T,t[6]=(g*l*r-a*p*r-g*s*c+e*p*c+a*s*f-e*l*f)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*m+e*l*m)*T,t[8]=x*T,t[9]=(g*u*r-h*v*r-g*n*m+e*v*m+h*n*f-e*u*f)*T,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*f+e*o*f)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*m-e*o*m)*T,t[12]=C*T,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*p+e*u*p)*T,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*p-e*o*p)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,g=r*u,v=a*h,p=a*u,f=o*u,M=l*c,_=l*h,x=l*u,C=n.x,E=n.y,T=n.z;return s[0]=(1-(v+f))*C,s[1]=(m+x)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(m-x)*E,s[5]=(1-(d+f))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(g+_)*T,s[9]=(p-M)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ri.set(s[0],s[1],s[2]).length();const a=Ri.set(s[4],s[5],s[6]).length(),o=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);const c=1/r,h=1/a,u=1/o;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,e.setFromRotationMatrix(nn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ln){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let m,g;if(o===Ln)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===xr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,m=(n+s)*h;let g,v;if(o===Ln)g=(a+r)*u,v=-2*u;else if(o===xr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ri=new F,nn=new te,du=new F(0,0,0),fu=new F(1,1,1),Gn=new F,Os=new F,Ge=new F,tl=new te,el=new _i;class un{constructor(t=0,e=0,n=0,s=un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return el.setFromEuler(this),this.setFromQuaternion(el,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Hc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pu=0;const nl=new F,Pi=new _i,yn=new te,zs=new F,ms=new F,mu=new F,gu=new _i,il=new F(1,0,0),sl=new F(0,1,0),rl=new F(0,0,1),al={type:"added"},xu={type:"removed"},Li={type:"childadded",child:null},kr={type:"childremoved",child:null};class pe extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pe.DEFAULT_UP.clone();const t=new F,e=new un,n=new _i,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Ot}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(il,t)}rotateY(t){return this.rotateOnAxis(sl,t)}rotateZ(t){return this.rotateOnAxis(rl,t)}translateOnAxis(t,e){return nl.copy(t).applyQuaternion(this.quaternion),this.position.add(nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(il,t)}translateY(t){return this.translateOnAxis(sl,t)}translateZ(t){return this.translateOnAxis(rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zs.copy(t):zs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(ms,zs,this.up):yn.lookAt(zs,ms,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(yn),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(al),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xu),kr.child=t,this.dispatchEvent(kr),kr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(al),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}pe.DEFAULT_UP=new F(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sn=new F,Sn=new F,Or=new F,wn=new F,Di=new F,Ii=new F,ol=new F,zr=new F,Br=new F,Gr=new F,Hr=new fe,Vr=new fe,Wr=new fe;class an{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),Sn.subVectors(n,e),Or.subVectors(t,e);const a=sn.dot(sn),o=sn.dot(Sn),l=sn.dot(Or),c=Sn.dot(Sn),h=Sn.dot(Or),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hr.setScalar(0),Vr.setScalar(0),Wr.setScalar(0),Hr.fromBufferAttribute(t,e),Vr.fromBufferAttribute(t,n),Wr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hr,r.x),a.addScaledVector(Vr,r.y),a.addScaledVector(Wr,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),Sn.subVectors(t,e),sn.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),sn.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return an.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return an.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return an.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return an.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return an.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Di.subVectors(s,n),Ii.subVectors(r,n),zr.subVectors(t,n);const l=Di.dot(zr),c=Ii.dot(zr);if(l<=0&&c<=0)return e.copy(n);Br.subVectors(t,s);const h=Di.dot(Br),u=Ii.dot(Br);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Di,a);Gr.subVectors(t,r);const m=Di.dot(Gr),g=Ii.dot(Gr);if(g>=0&&m<=g)return e.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ii,o);const p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return ol.subVectors(r,s),o=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(ol,o);const f=1/(p+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(Di,a).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Xr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Mt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=eu(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xr(a,r,t+1/3),this.g=Xr(a,r,t),this.b=Xr(a,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=Vc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Yt.fromWorkingColorSpace(we.copy(this),t),Math.round(Fe(we.r*255,0,255))*65536+Math.round(Fe(we.g*255,0,255))*256+Math.round(Fe(we.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(we.copy(this),e);const n=we.r,s=we.g,r=we.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Ve){Yt.fromWorkingColorSpace(we.copy(this),t);const e=we.r,n=we.g,s=we.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(Bs);const n=Cr(Hn.h,Bs.h,e),s=Cr(Hn.s,Bs.s,e),r=Cr(Hn.l,Bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new Mt;Mt.NAMES=Vc;let vu=0;class bi extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Rs(),this.name="",this.blending=Hi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=Ma,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==Ma&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qe extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new F,Gs=new Pt;class ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xo,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xo&&(t.usage=this.usage),t}}class Wc extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xc extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let _u=0;const je=new te,qr=new pe,Ui=new F,He=new Mi,gs=new Mi,_e=new F;class Me extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oc(t)?Xc:Wc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return qr.lookAt(t),qr.updateMatrix(),this.applyMatrix4(qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(_e.addVectors(He.min,gs.min),He.expandByPoint(_e),_e.addVectors(He.max,gs.max),He.expandByPoint(_e)):(He.expandByPoint(gs.min),He.expandByPoint(gs.max))}He.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)_e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_e));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_e.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(t,c),_e.add(Ui)),s=Math.max(s,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new F,l[R]=new F;const c=new F,h=new F,u=new F,d=new Pt,m=new Pt,g=new Pt,v=new F,p=new F;function f(R,y,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),m.sub(d),g.sub(d);const P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(P),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),o[R].add(v),o[y].add(v),o[b].add(v),l[R].add(p),l[y].add(p),l[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,y=M.length;R<y;++R){const b=M[R],P=b.start,I=b.count;for(let L=P,N=P+I;L<N;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const _=new F,x=new F,C=new F,E=new F;function T(R){C.fromBufferAttribute(s,R),E.copy(C);const y=o[R];_.copy(y),_.sub(C.multiplyScalar(C.dot(y))).normalize(),x.crossVectors(E,y);const P=x.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,y=M.length;R<y;++R){const b=M[R],P=b.start,I=b.count;for(let L=P,N=P+I;L<N;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,m=t.count;d<m;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ll=new te,ti=new Gc,Hs=new ss,cl=new F,Vs=new F,Ws=new F,Xs=new F,Yr=new F,qs=new F,hl=new F,Ys=new F;class Qt extends pe{constructor(t=new Me,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Yr.fromBufferAttribute(u,t),a?qs.addScaledVector(Yr,h):qs.addScaledVector(Yr.sub(e),h))}e.add(qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Hs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Hs,cl)===null||ti.origin.distanceToSquared(cl)>(t.far-t.near)**2))&&(ll.copy(r).invert(),ti.copy(t.ray).applyMatrix4(ll),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],f=a[p.materialIndex],M=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,C=_;x<C;x+=3){const E=o.getX(x),T=o.getX(x+1),R=o.getX(x+2);s=Ks(this,f,t,n,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const M=o.getX(p),_=o.getX(p+1),x=o.getX(p+2);s=Ks(this,a,t,n,c,h,u,M,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],f=a[p.materialIndex],M=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,C=_;x<C;x+=3){const E=x,T=x+1,R=x+2;s=Ks(this,f,t,n,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const M=p,_=p+1,x=p+2;s=Ks(this,a,t,n,c,h,u,M,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Mu(i,t,e,n,s,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===$n,o),l===null)return null;Ys.copy(o),Ys.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ys);return c<e.near||c>e.far?null:{distance:c,point:Ys.clone(),object:i}}function Ks(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Vs),i.getVertexPosition(l,Ws),i.getVertexPosition(c,Xs);const h=Mu(i,t,e,n,Vs,Ws,Xs,hl);if(h){const u=new F;an.getBarycoord(hl,Vs,Ws,Xs,u),s&&(h.uv=an.getInterpolatedAttribute(s,o,l,c,u,new Pt)),r&&(h.uv1=an.getInterpolatedAttribute(r,o,l,c,u,new Pt)),a&&(h.normal=an.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};an.getNormal(Vs,Ws,Xs,d.normal),h.face=d,h.barycoord=u}return h}class dn extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function g(v,p,f,M,_,x,C,E,T,R,y){const b=x/T,P=C/R,I=x/2,L=C/2,N=E/2,q=T+1,D=R+1;let K=0,B=0;const Q=new F;for(let tt=0;tt<D;tt++){const ht=tt*P-L;for(let At=0;At<q;At++){const Wt=At*b-I;Q[v]=Wt*M,Q[p]=ht*_,Q[f]=N,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[p]=0,Q[f]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(At/T),u.push(1-tt/R),K+=1}}for(let tt=0;tt<R;tt++)for(let ht=0;ht<T;ht++){const At=d+ht+q*tt,Wt=d+ht+q*(tt+1),X=d+(ht+1)+q*(tt+1),it=d+(ht+1)+q*tt;l.push(At,Wt,it),l.push(Wt,X,it),B+=6}o.addGroup(m,B,y),m+=B,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $i(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Re(i){const t={};for(let e=0;e<i.length;e++){const n=$i(i[e]);for(const s in n)t[s]=n[s]}return t}function bu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const As={clone:$i,merge:Re};var yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class be extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Yc extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new F,ul=new Pt,dl=new Pt;class We extends Yc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,ul,dl),e.subVectors(dl,ul)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ni=-90,Fi=1;class wu extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new We(Ni,Fi,t,e);s.layers=this.layers,this.add(s);const r=new We(Ni,Fi,t,e);r.layers=this.layers,this.add(r);const a=new We(Ni,Fi,t,e);a.layers=this.layers,this.add(a);const o=new We(Ni,Fi,t,e);o.layers=this.layers,this.add(o);const l=new We(Ni,Fi,t,e);l.layers=this.layers,this.add(l);const c=new We(Ni,Fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kc extends Te{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Yi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Eu extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Dn});r.uniforms.tEquirect.value=e;const a=new Qt(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=xn),new wu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Kr=new F,Tu=new F,Au=new Ot;class oi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Kr.subVectors(n,e).cross(Tu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Kr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Au.getNormalMatrix(t),s=this.coplanarPoint(Kr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new ss,Zs=new F;class To{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],v=s[10],p=s[11],f=s[12],M=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,p-m,x-f).normalize(),n[1].setComponents(l+r,d+c,p+m,x+f).normalize(),n[2].setComponents(l+a,d+h,p+g,x+M).normalize(),n[3].setComponents(l-a,d-h,p-g,x-M).normalize(),n[4].setComponents(l-o,d-u,p-v,x-_).normalize(),e===Ln)n[5].setComponents(l+o,d+u,p+v,x+_).normalize();else if(e===xr)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Zs.x=s.normal.x>0?t.max.x:t.min.x,Zs.y=s.normal.y>0?t.max.y:t.min.y,Zs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cu(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){const g=u[d],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){const v=u[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class vi extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],g=[],v=[],p=[];for(let f=0;f<h;f++){const M=f*d-a;for(let _=0;_<c;_++){const x=_*u-r;g.push(x,-M,0),v.push(0,0,1),p.push(_/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const _=M+c*f,x=M+c*(f+1),C=M+1+c*(f+1),E=M+1+c*f;m.push(_,x,E),m.push(x,C,E)}this.setIndex(m),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pu=`#ifdef USE_ALPHAHASH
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
#endif`,Lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nu=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ku=`#ifdef USE_BATCHING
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
#endif`,Ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hu=`#ifdef USE_IRIDESCENCE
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
#endif`,Vu=`#ifdef USE_BUMPMAP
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
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ju=`#define PI 3.141592653589793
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
} // validated`,Qu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,td=`vec3 transformedNormal = objectNormal;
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
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,od=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gd=`#ifdef USE_GRADIENTMAP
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
}`,xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Md=`uniform bool receiveShadow;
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
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Td=`PhysicalMaterial material;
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
#endif`,Ad=`struct PhysicalMaterial {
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
}`,Cd=`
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Id=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ud=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Od=`#if defined( USE_POINTS_UV )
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
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`#ifdef USE_MORPHTARGETS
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
#endif`,Xd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,Jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ef=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pf=`float getShadowMask() {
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
}`,mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vf=`#ifdef USE_SKINNING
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
#endif`,_f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#ifdef USE_TRANSMISSION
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pf=`uniform sampler2D t2D;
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
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Df=`#ifdef ENVMAP_TYPE_CUBE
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nf=`#include <common>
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
}`,Ff=`#if DEPTH_PACKING == 3200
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
}`,kf=`#define DISTANCE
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
}`,Of=`#define DISTANCE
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`uniform float scale;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Vf=`#include <common>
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
}`,Wf=`uniform vec3 diffuse;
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
}`,Xf=`#define LAMBERT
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
}`,qf=`#define LAMBERT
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
}`,Yf=`#define MATCAP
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
}`,Kf=`#define MATCAP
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
}`,Zf=`#define NORMAL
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
}`,jf=`#define NORMAL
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
}`,$f=`#define PHONG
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
}`,Jf=`#define PHONG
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
}`,Qf=`#define STANDARD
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
}`,tp=`#define STANDARD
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
}`,ep=`#define TOON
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
}`,np=`#define TOON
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
}`,ip=`uniform float size;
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,ap=`uniform vec3 color;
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
}`,op=`uniform float rotation;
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
}`,lp=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Ru,alphahash_pars_fragment:Pu,alphamap_fragment:Lu,alphamap_pars_fragment:Du,alphatest_fragment:Iu,alphatest_pars_fragment:Uu,aomap_fragment:Nu,aomap_pars_fragment:Fu,batching_pars_vertex:ku,batching_vertex:Ou,begin_vertex:zu,beginnormal_vertex:Bu,bsdfs:Gu,iridescence_fragment:Hu,bumpmap_pars_fragment:Vu,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:Xu,clipping_planes_pars_vertex:qu,clipping_planes_vertex:Yu,color_fragment:Ku,color_pars_fragment:Zu,color_pars_vertex:ju,color_vertex:$u,common:Ju,cube_uv_reflection_fragment:Qu,defaultnormal_vertex:td,displacementmap_pars_vertex:ed,displacementmap_vertex:nd,emissivemap_fragment:id,emissivemap_pars_fragment:sd,colorspace_fragment:rd,colorspace_pars_fragment:ad,envmap_fragment:od,envmap_common_pars_fragment:ld,envmap_pars_fragment:cd,envmap_pars_vertex:hd,envmap_physical_pars_fragment:bd,envmap_vertex:ud,fog_vertex:dd,fog_pars_vertex:fd,fog_fragment:pd,fog_pars_fragment:md,gradientmap_pars_fragment:gd,lightmap_pars_fragment:xd,lights_lambert_fragment:vd,lights_lambert_pars_fragment:_d,lights_pars_begin:Md,lights_toon_fragment:yd,lights_toon_pars_fragment:Sd,lights_phong_fragment:wd,lights_phong_pars_fragment:Ed,lights_physical_fragment:Td,lights_physical_pars_fragment:Ad,lights_fragment_begin:Cd,lights_fragment_maps:Rd,lights_fragment_end:Pd,logdepthbuf_fragment:Ld,logdepthbuf_pars_fragment:Dd,logdepthbuf_pars_vertex:Id,logdepthbuf_vertex:Ud,map_fragment:Nd,map_pars_fragment:Fd,map_particle_fragment:kd,map_particle_pars_fragment:Od,metalnessmap_fragment:zd,metalnessmap_pars_fragment:Bd,morphinstance_vertex:Gd,morphcolor_vertex:Hd,morphnormal_vertex:Vd,morphtarget_pars_vertex:Wd,morphtarget_vertex:Xd,normal_fragment_begin:qd,normal_fragment_maps:Yd,normal_pars_fragment:Kd,normal_pars_vertex:Zd,normal_vertex:jd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:Jd,clearcoat_normal_fragment_maps:Qd,clearcoat_pars_fragment:tf,iridescence_pars_fragment:ef,opaque_fragment:nf,packing:sf,premultiplied_alpha_fragment:rf,project_vertex:af,dithering_fragment:of,dithering_pars_fragment:lf,roughnessmap_fragment:cf,roughnessmap_pars_fragment:hf,shadowmap_pars_fragment:uf,shadowmap_pars_vertex:df,shadowmap_vertex:ff,shadowmask_pars_fragment:pf,skinbase_vertex:mf,skinning_pars_vertex:gf,skinning_vertex:xf,skinnormal_vertex:vf,specularmap_fragment:_f,specularmap_pars_fragment:Mf,tonemapping_fragment:bf,tonemapping_pars_fragment:yf,transmission_fragment:Sf,transmission_pars_fragment:wf,uv_pars_fragment:Ef,uv_pars_vertex:Tf,uv_vertex:Af,worldpos_vertex:Cf,background_vert:Rf,background_frag:Pf,backgroundCube_vert:Lf,backgroundCube_frag:Df,cube_vert:If,cube_frag:Uf,depth_vert:Nf,depth_frag:Ff,distanceRGBA_vert:kf,distanceRGBA_frag:Of,equirect_vert:zf,equirect_frag:Bf,linedashed_vert:Gf,linedashed_frag:Hf,meshbasic_vert:Vf,meshbasic_frag:Wf,meshlambert_vert:Xf,meshlambert_frag:qf,meshmatcap_vert:Yf,meshmatcap_frag:Kf,meshnormal_vert:Zf,meshnormal_frag:jf,meshphong_vert:$f,meshphong_frag:Jf,meshphysical_vert:Qf,meshphysical_frag:tp,meshtoon_vert:ep,meshtoon_frag:np,points_vert:ip,points_frag:sp,shadow_vert:rp,shadow_frag:ap,sprite_vert:op,sprite_frag:lp},ct={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},gn={basic:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Mt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Re([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Re([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Mt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Re([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Re([ct.points,ct.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Re([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Re([ct.common,ct.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Re([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Re([ct.sprite,ct.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Re([ct.common,ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Re([ct.lights,ct.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};gn.physical={uniforms:Re([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const js={r:0,b:0,g:0},ni=new un,cp=new te;function hp(i,t,e,n,s,r,a){const o=new Mt(0);let l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const x=g(M);x===null?f(o,l):x&&x.isColor&&(f(x,1),_=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,_){const x=g(_);x&&(x.isCubeTexture||x.mapping===yr)?(h===void 0&&(h=new Qt(new dn(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:$i(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ni.copy(_.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cp.makeRotationFromEuler(ni)),h.material.toneMapped=Yt.getTransfer(x.colorSpace)!==Jt,(u!==x||d!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Qt(new vi(2,2),new be({name:"BackgroundMaterial",uniforms:$i(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(x.colorSpace)!==Jt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(js,qc(i)),n.buffers.color.setClear(js.r,js.g,js.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:v,addToRenderList:p}}function up(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(b,P,I,L,N){let q=!1;const D=u(L,I,P);r!==D&&(r=D,c(r.object)),q=m(b,L,I,N),q&&g(b,L,I,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(b,P,I,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,I){const L=I.wireframe===!0;let N=n[b.id];N===void 0&&(N={},n[b.id]=N);let q=N[P.id];q===void 0&&(q={},N[P.id]=q);let D=q[L];return D===void 0&&(D=d(l()),q[L]=D),D}function d(b){const P=[],I=[],L=[];for(let N=0;N<e;N++)P[N]=0,I[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:L,object:b,attributes:{},index:null}}function m(b,P,I,L){const N=r.attributes,q=P.attributes;let D=0;const K=I.getAttributes();for(const B in K)if(K[B].location>=0){const tt=N[B];let ht=q[B];if(ht===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),tt===void 0||tt.attribute!==ht||ht&&tt.data!==ht.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function g(b,P,I,L){const N={},q=P.attributes;let D=0;const K=I.getAttributes();for(const B in K)if(K[B].location>=0){let tt=q[B];tt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor));const ht={};ht.attribute=tt,tt&&tt.data&&(ht.data=tt.data),N[B]=ht,D++}r.attributes=N,r.attributesNum=D,r.index=L}function v(){const b=r.newAttributes;for(let P=0,I=b.length;P<I;P++)b[P]=0}function p(b){f(b,0)}function f(b,P){const I=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;I[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),N[b]!==P&&(i.vertexAttribDivisor(b,P),N[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let I=0,L=P.length;I<L;I++)P[I]!==b[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function _(b,P,I,L,N,q,D){D===!0?i.vertexAttribIPointer(b,P,I,N,q):i.vertexAttribPointer(b,P,I,L,N,q)}function x(b,P,I,L){v();const N=L.attributes,q=I.getAttributes(),D=P.defaultAttributeValues;for(const K in q){const B=q[K];if(B.location>=0){let Q=N[K];if(Q===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){const tt=Q.normalized,ht=Q.itemSize,At=t.get(Q);if(At===void 0)continue;const Wt=At.buffer,X=At.type,it=At.bytesPerElement,gt=X===i.INT||X===i.UNSIGNED_INT||Q.gpuType===vo;if(Q.isInterleavedBufferAttribute){const at=Q.data,Et=at.stride,Ct=Q.offset;if(at.isInstancedInterleavedBuffer){for(let Gt=0;Gt<B.locationSize;Gt++)f(B.location+Gt,at.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Gt=0;Gt<B.locationSize;Gt++)p(B.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Gt=0;Gt<B.locationSize;Gt++)_(B.location+Gt,ht/B.locationSize,X,tt,Et*it,(Ct+ht/B.locationSize*Gt)*it,gt)}else{if(Q.isInstancedBufferAttribute){for(let at=0;at<B.locationSize;at++)f(B.location+at,Q.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let at=0;at<B.locationSize;at++)p(B.location+at);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let at=0;at<B.locationSize;at++)_(B.location+at,ht/B.locationSize,X,tt,ht*it,ht/B.locationSize*at*it,gt)}}else if(D!==void 0){const tt=D[K];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(B.location,tt);break;case 3:i.vertexAttrib3fv(B.location,tt);break;case 4:i.vertexAttrib4fv(B.location,tt);break;default:i.vertexAttrib1fv(B.location,tt)}}}}M()}function C(){R();for(const b in n){const P=n[b];for(const I in P){const L=P[I];for(const N in L)h(L[N].object),delete L[N];delete P[I]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const I in P){const L=P[I];for(const N in L)h(L[N].object),delete L[N];delete P[I]}delete n[b.id]}function T(b){for(const P in n){const I=n[P];if(I[b.id]===void 0)continue;const L=I[b.id];for(const N in L)h(L[N].object),delete L[N];delete I[b.id]}}function R(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function dp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function l(c,h,u,d){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==on&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Nn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==vn&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:C,maxSamples:E}}function pp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new oi,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const M=r?0:n,_=M*4;let x=f.clippingState||null;l.value=x,x=h(g,d,_,m);for(let C=0;C!==_;++C)x[C]=e[C];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const f=m+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,x=m;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function mp(i){let t=new WeakMap;function e(a,o){return o===Ca?a.mapping=Yi:o===Ra&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ca||o===Ra)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Eu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ao extends Yc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Gi=4,fl=[.125,.215,.35,.446,.526,.582],hi=20,Zr=new Ao,pl=new Mt;let jr=null,$r=0,Jr=0,Qr=!1;const li=(1+Math.sqrt(5))/2,ki=1/li,ml=[new F(-li,ki,0),new F(li,ki,0),new F(-ki,0,li),new F(ki,0,li),new F(0,li,-ki),new F(0,li,ki),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class gl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){jr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),Qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jr,$r,Jr),this._renderer.xr.enabled=Qr,t.scissorTest=!1,$s(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),Qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:In,format:on,colorSpace:ns,depthBuffer:!1},s=xl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gp(r)),this._blurMaterial=xp(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Zr)}_sceneToCubeUV(t,e,n,s){const o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(pl),h.toneMapping=Zn,h.autoClear=!1;const m=new qe({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new Qt(new dn,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(pl),v=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const _=this._cubeSize;$s(s,M*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Yi||t.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;$s(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Zr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ml[(s-r-1)%ml.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*hi-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):hi;p>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hi}`);const f=[];let M=0;for(let T=0;T<hi;++T){const R=T/v,y=Math.exp(-R*R/2);f.push(y),T===0?M+=y:T<p&&(M+=2*y)}for(let T=0;T<f.length;T++)f[T]=f[T]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const x=this._sizeLods[s],C=3*x*(s>_-Gi?s-_+Gi:0),E=4*(this._cubeSize-x);$s(e,C,E,3*x,2*x),l.setRenderTarget(e),l.render(u,Zr)}}function gp(i){const t=[],e=[],n=[];let s=i;const r=i-Gi+1+fl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Gi?l=fl[a-i+Gi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,p=2,f=1,M=new Float32Array(v*g*m),_=new Float32Array(p*g*m),x=new Float32Array(f*g*m);for(let E=0;E<m;E++){const T=E%3*2/3-1,R=E>2?0:-1,y=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];M.set(y,v*g*E),_.set(d,p*g*E);const b=[E,E,E,E,E,E];x.set(b,f*g*E)}const C=new Me;C.setAttribute("position",new ie(M,v)),C.setAttribute("uv",new ie(_,p)),C.setAttribute("faceIndex",new ie(x,f)),t.push(C),s>Gi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xl(i,t,e){const n=new hn(i,t,e);return n.texture.mapping=yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $s(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xp(i,t,e){const n=new Float32Array(hi),s=new F(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Co(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function vl(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Co(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function _l(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Co(){return`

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
	`}function vp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ca||l===Ra,h=l===Yi||l===Ki;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new gl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new gl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function _p(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mp(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}d.removeEventListener("dispose",a),delete s[d.id];const m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const v=m[g];for(let p=0,f=v.length;p<f;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(u){const d=[],m=u.index,g=u.attributes.position;let v=0;if(m!==null){const M=m.array;v=m.version;for(let _=0,x=M.length;_<x;_+=3){const C=M[_+0],E=M[_+1],T=M[_+2];d.push(C,E,E,T,T,C)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const C=_+0,E=_+1,T=_+2;d.push(C,E,E,T,T,C)}}else return;const p=new(Oc(d)?Xc:Wc)(d,1);p.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){const d=r.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function bp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*a),e.update(m,n,1)}function c(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*a,g),e.update(m,n,g))}function h(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,n,1)}function u(d,m,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/a,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,v,0,g);let f=0;for(let M=0;M<g;M++)f+=m[M]*v[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sp(i,t,e){const n=new WeakMap,s=new fe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let y=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*C*4*u),T=new Bc(E,x,C,u);T.type=vn,T.needsUpdate=!0;const R=_*4;for(let b=0;b<u;b++){const P=p[b],I=f[b],L=M[b],N=x*C*4*b;for(let q=0;q<P.count;q++){const D=q*R;m===!0&&(s.fromBufferAttribute(P,q),E[N+D+0]=s.x,E[N+D+1]=s.y,E[N+D+2]=s.z,E[N+D+3]=0),g===!0&&(s.fromBufferAttribute(I,q),E[N+D+4]=s.x,E[N+D+5]=s.y,E[N+D+6]=s.z,E[N+D+7]=0),v===!0&&(s.fromBufferAttribute(L,q),E[N+D+8]=s.x,E[N+D+9]=s.y,E[N+D+10]=s.z,E[N+D+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Pt(x,C)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class jc extends Te{constructor(t,e,n,s,r,a,o,l,c,h=Vi){if(h!==Vi&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=xi),n===void 0&&h===ji&&(n=Zi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const $c=new Te,Ml=new jc(1,1),Jc=new Bc,Qc=new hu,th=new Kc,bl=[],yl=[],Sl=new Float32Array(16),wl=new Float32Array(9),El=new Float32Array(4);function rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=bl[s];if(r===void 0&&(r=new Float32Array(s),bl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wr(i,t){let e=yl[t];e===void 0&&(e=new Int32Array(t),yl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ep(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function Ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function Cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function Rp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;El.set(n),i.uniformMatrix2fv(this.addr,!1,El),ve(e,n)}}function Pp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;wl.set(n),i.uniformMatrix3fv(this.addr,!1,wl),ve(e,n)}}function Lp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Sl.set(n),i.uniformMatrix4fv(this.addr,!1,Sl),ve(e,n)}}function Dp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function Up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Fp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function Bp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ml.compareFunction=kc,r=Ml):r=$c,e.setTexture2D(t||r,s)}function Gp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qc,s)}function Hp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||th,s)}function Vp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jc,s)}function Wp(i){switch(i){case 5126:return Ep;case 35664:return Tp;case 35665:return Ap;case 35666:return Cp;case 35674:return Rp;case 35675:return Pp;case 35676:return Lp;case 5124:case 35670:return Dp;case 35667:case 35671:return Ip;case 35668:case 35672:return Up;case 35669:case 35673:return Np;case 5125:return Fp;case 36294:return kp;case 36295:return Op;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return Gp;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return Vp}}function Xp(i,t){i.uniform1fv(this.addr,t)}function qp(i,t){const e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Yp(i,t){const e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Kp(i,t){const e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Zp(i,t){const e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jp(i,t){const e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $p(i,t){const e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jp(i,t){i.uniform1iv(this.addr,t)}function Qp(i,t){i.uniform2iv(this.addr,t)}function tm(i,t){i.uniform3iv(this.addr,t)}function em(i,t){i.uniform4iv(this.addr,t)}function nm(i,t){i.uniform1uiv(this.addr,t)}function im(i,t){i.uniform2uiv(this.addr,t)}function sm(i,t){i.uniform3uiv(this.addr,t)}function rm(i,t){i.uniform4uiv(this.addr,t)}function am(i,t,e){const n=this.cache,s=t.length,r=wr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||$c,r[a])}function om(i,t,e){const n=this.cache,s=t.length,r=wr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qc,r[a])}function lm(i,t,e){const n=this.cache,s=t.length,r=wr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||th,r[a])}function cm(i,t,e){const n=this.cache,s=t.length,r=wr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jc,r[a])}function hm(i){switch(i){case 5126:return Xp;case 35664:return qp;case 35665:return Yp;case 35666:return Kp;case 35674:return Zp;case 35675:return jp;case 35676:return $p;case 5124:case 35670:return Jp;case 35667:case 35671:return Qp;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return cm}}class um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wp(e.type)}}class dm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hm(e.type)}}class fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ta=/(\w+)(\])?(\[|\.)?/g;function Tl(i,t){i.seq.push(t),i.map[t.id]=t}function pm(i,t,e){const n=i.name,s=n.length;for(ta.lastIndex=0;;){const r=ta.exec(n),a=ta.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tl(e,c===void 0?new um(o,i,t):new dm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new fm(o),Tl(e,u)),e=u}}}class fr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);pm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Al(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const mm=37297;let gm=0;function xm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Cl=new Ot;function vm(i){Yt._getMatrix(Cl,Yt.workingColorSpace,i);const t=`mat3( ${Cl.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case Sr:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+xm(i.getShaderSource(t),a)}else return s}function _m(i,t){const e=vm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mm(i,t){let e;switch(t){case yc:e="Linear";break;case Sc:e="Reinhard";break;case wc:e="Cineon";break;case xo:e="ACESFilmic";break;case Ec:e="AgX";break;case Tc:e="Neutral";break;case Vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new F;function bm(){Yt.getLuminanceCoefficients(Js);const i=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ym(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function Sm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bs(i){return i!==""}function Pl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ll(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Em=/^[ \t]*#include +<([\w\d./]+)>/gm;function so(i){return i.replace(Em,Am)}const Tm=new Map;function Am(i,t){let e=zt[t];if(e===void 0){const n=Tm.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return so(e)}const Cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dl(i){return i.replace(Cm,Rm)}function Rm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Il(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Pm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function Lm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case Ki:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ki:t="ENVMAP_MODE_REFRACTION";break}return t}function Im(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case go:t="ENVMAP_BLENDING_MULTIPLY";break;case Gh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function Um(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Nm(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Pm(e),c=Lm(e),h=Dm(e),u=Im(e),d=Um(e),m=ym(e),g=Sm(r),v=s.createProgram();let p,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),f.length>0&&(f+=`
`)):(p=[Il(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),f=[Il(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?Mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,_m("linearToOutputTexel",e.outputColorSpace),bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),a=so(a),a=Pl(a,e),a=Ll(a,e),o=so(o),o=Pl(o,e),o=Ll(o,e),a=Dl(a),o=Dl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=M+p+a,x=M+f+o,C=Al(s,s.VERTEX_SHADER,_),E=Al(s,s.FRAGMENT_SHADER,x);s.attachShader(v,C),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(C).trim(),N=s.getShaderInfoLog(E).trim();let q=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,E);else{const K=Rl(s,C,"vertex"),B=Rl(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+K+`
`+B)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||N==="")&&(D=!1);D&&(P.diagnostics={runnable:q,programLog:I,vertexShader:{log:L,prefix:p},fragmentShader:{log:N,prefix:f}})}s.deleteShader(C),s.deleteShader(E),R=new fr(s,v),y=wm(s,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,mm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}let Fm=0;class km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Om(t),e.set(t,n)),n}}class Om{constructor(t){this.id=Fm++,this.code=t,this.usedTimes=0}}function zm(i,t,e,n,s,r,a){const o=new Hc,l=new km,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,b,P,I,L){const N=I.fog,q=L.geometry,D=y.isMeshStandardMaterial?I.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),B=K&&K.mapping===yr?K.image.height:null,Q=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ht=tt!==void 0?tt.length:0;let At=0;q.morphAttributes.position!==void 0&&(At=1),q.morphAttributes.normal!==void 0&&(At=2),q.morphAttributes.color!==void 0&&(At=3);let Wt,X,it,gt;if(Q){const Kt=gn[Q];Wt=Kt.vertexShader,X=Kt.fragmentShader}else Wt=y.vertexShader,X=y.fragmentShader,l.update(y),it=l.getVertexShaderID(y),gt=l.getFragmentShaderID(y);const at=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),Ct=L.isInstancedMesh===!0,Gt=L.isBatchedMesh===!0,se=!!y.map,Xt=!!y.matcap,ce=!!K,O=!!y.aoMap,Ae=!!y.lightMap,Ht=!!y.bumpMap,Vt=!!y.normalMap,Tt=!!y.displacementMap,ee=!!y.emissiveMap,wt=!!y.metalnessMap,A=!!y.roughnessMap,S=y.anisotropy>0,G=y.clearcoat>0,$=y.dispersion>0,J=y.iridescence>0,W=y.sheen>0,Z=y.transmission>0,et=S&&!!y.anisotropyMap,ut=G&&!!y.clearcoatMap,Dt=G&&!!y.clearcoatNormalMap,nt=G&&!!y.clearcoatRoughnessMap,ft=J&&!!y.iridescenceMap,bt=J&&!!y.iridescenceThicknessMap,St=W&&!!y.sheenColorMap,pt=W&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,Lt=!!y.specularColorMap,qt=!!y.specularIntensityMap,U=Z&&!!y.transmissionMap,ot=Z&&!!y.thicknessMap,Y=!!y.gradientMap,j=!!y.alphaMap,dt=y.alphaTest>0,lt=!!y.alphaHash,It=!!y.extensions;let re=Zn;y.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(re=i.toneMapping);const ge={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:Wt,fragmentShader:X,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:gt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Gt,batchingColor:Gt&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ns,alphaToCoverage:!!y.alphaToCoverage,map:se,matcap:Xt,envMap:ce,envMapMode:ce&&K.mapping,envMapCubeUVHeight:B,aoMap:O,lightMap:Ae,bumpMap:Ht,normalMap:Vt,displacementMap:d&&Tt,emissiveMap:ee,normalMapObjectSpace:Vt&&y.normalMapType===Yh,normalMapTangentSpace:Vt&&y.normalMapType===Eo,metalnessMap:wt,roughnessMap:A,anisotropy:S,anisotropyMap:et,clearcoat:G,clearcoatMap:ut,clearcoatNormalMap:Dt,clearcoatRoughnessMap:nt,dispersion:$,iridescence:J,iridescenceMap:ft,iridescenceThicknessMap:bt,sheen:W,sheenColorMap:St,sheenRoughnessMap:pt,specularMap:Ft,specularColorMap:Lt,specularIntensityMap:qt,transmission:Z,transmissionMap:U,thicknessMap:ot,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Hi&&y.alphaToCoverage===!1,alphaMap:j,alphaTest:dt,alphaHash:lt,combine:y.combine,mapUv:se&&v(y.map.channel),aoMapUv:O&&v(y.aoMap.channel),lightMapUv:Ae&&v(y.lightMap.channel),bumpMapUv:Ht&&v(y.bumpMap.channel),normalMapUv:Vt&&v(y.normalMap.channel),displacementMapUv:Tt&&v(y.displacementMap.channel),emissiveMapUv:ee&&v(y.emissiveMap.channel),metalnessMapUv:wt&&v(y.metalnessMap.channel),roughnessMapUv:A&&v(y.roughnessMap.channel),anisotropyMapUv:et&&v(y.anisotropyMap.channel),clearcoatMapUv:ut&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(y.sheenRoughnessMap.channel),specularMapUv:Ft&&v(y.specularMap.channel),specularColorMapUv:Lt&&v(y.specularColorMap.channel),specularIntensityMapUv:qt&&v(y.specularIntensityMap.channel),transmissionMapUv:U&&v(y.transmissionMap.channel),thicknessMapUv:ot&&v(y.thicknessMap.channel),alphaMapUv:j&&v(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Vt||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!q.attributes.uv&&(se||j),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:L.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:At,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:se&&y.map.isVideoTexture===!0&&Yt.getTransfer(y.map.colorSpace)===Jt,decodeVideoTextureEmissive:ee&&y.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(y.emissiveMap.colorSpace)===Jt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Oe,flipSided:y.side===De,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:It&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&y.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function f(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(M(b,y),_(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function _(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const b=g[y.type];let P;if(b){const I=gn[b];P=As.clone(I.uniforms)}else P=y.uniforms;return P}function C(y,b){let P;for(let I=0,L=h.length;I<L;I++){const N=h[I];if(N.cacheKey===b){P=N,++P.usedTimes;break}}return P===void 0&&(P=new Nm(i,b,y,r),h.push(P)),P}function E(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:R}}function Bm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ul(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,m,g,v,p){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=p),t++,f}function o(u,d,m,g,v,p){const f=a(u,d,m,g,v,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(u,d,m,g,v,p){const f=a(u,d,m,g,v,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Gm),n.length>1&&n.sort(d||Ul),s.length>1&&s.sort(d||Ul)}function h(){for(let u=t,d=i.length;u<d;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Hm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Nl,i.set(n,[a])):s>=r.length?(a=new Nl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Mt};break;case"SpotLight":e={position:new F,direction:new F,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Wm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Xm=0;function qm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ym(i){const t=new Vm,e=Wm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new te,a=new te;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,M=0,_=0,x=0,C=0,E=0,T=0;c.sort(qm);for(let y=0,b=c.length;y<b;y++){const P=c[y],I=P.color,L=P.intensity,N=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*L,u+=I.g*L,d+=I.b*L;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],L);T++}else if(P.isDirectionalLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,B=e.get(P);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=P.shadow.matrix,M++}n.directional[m]=D,m++}else if(P.isSpotLight){const D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(I).multiplyScalar(L),D.distance=N,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[v]=D;const K=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,K.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[v]=K.matrix,P.castShadow){const B=e.get(P);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=q,x++}v++}else if(P.isRectAreaLight){const D=t.get(P);D.color.copy(I).multiplyScalar(L),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=D,p++}else if(P.isPointLight){const D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){const K=P.shadow,B=e.get(P);B.shadowIntensity=K.intensity,B.shadowBias=K.bias,B.shadowNormalBias=K.normalBias,B.shadowRadius=K.radius,B.shadowMapSize=K.mapSize,B.shadowCameraNear=K.camera.near,B.shadowCameraFar=K.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=D,g++}else if(P.isHemisphereLight){const D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(L),D.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[f]=D,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==f||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==C||R.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=f,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=C,R.numLightProbes=T,n.version=Xm++)}function l(c,h){let u=0,d=0,m=0,g=0,v=0;const p=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const _=c[f];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(_.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Fl(i){const t=new Ym(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Km(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Fl(i),t.set(s,[o])):r>=a.length?(o=new Fl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Zm extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jm extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $m=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jm=`uniform sampler2D shadow_pass;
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
}`;function Qm(i,t,e){let n=new To;const s=new Pt,r=new Pt,a=new fe,o=new Zm({depthPacking:qh}),l=new jm,c={},h=e.maxTextureSize,u={[$n]:De,[De]:$n,[Oe]:Oe},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:$m,fragmentShader:Jm}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let f=this.type;this.render=function(E,T,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const y=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Dn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=f!==An&&this.type===An,N=f===An&&this.type!==An;for(let q=0,D=E.length;q<D;q++){const K=E[q],B=K.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Q=B.getFrameExtents();if(s.multiply(Q),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,B.mapSize.y=r.y)),B.map===null||L===!0||N===!0){const ht=this.type!==An?{minFilter:Ye,magFilter:Ye}:{};B.map!==null&&B.map.dispose(),B.map=new hn(s.x,s.y,ht),B.map.texture.name=K.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const tt=B.getViewportCount();for(let ht=0;ht<tt;ht++){const At=B.getViewport(ht);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),I.viewport(a),B.updateMatrices(K,ht),n=B.getFrustum(),x(T,R,B.camera,K,this.type)}B.isPointLightShadow!==!0&&this.type===An&&M(B,R),B.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(y,b,P)};function M(E,T){const R=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new hn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,R,m,v,null)}function _(E,T,R,y){let b=null;const P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=b.uuid,L=T.uuid;let N=c[I];N===void 0&&(N={},c[I]=N);let q=N[L];q===void 0&&(q=b.clone(),N[L]=q,T.addEventListener("dispose",C)),b=q}if(b.visible=T.visible,b.wireframe=T.wireframe,y===An?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=i.properties.get(b);I.light=R}return b}function x(E,T,R,y,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===An)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const L=t.update(E),N=E.material;if(Array.isArray(N)){const q=L.groups;for(let D=0,K=q.length;D<K;D++){const B=q[D],Q=N[B.materialIndex];if(Q&&Q.visible){const tt=_(E,Q,y,b);E.onBeforeShadow(i,E,T,R,L,tt,B),i.renderBufferDirect(R,null,L,tt,E,B),E.onAfterShadow(i,E,T,R,L,tt,B)}}}else if(N.visible){const q=_(E,N,y,b);E.onBeforeShadow(i,E,T,R,L,q,null),i.renderBufferDirect(R,null,L,q,E,null),E.onAfterShadow(i,E,T,R,L,q,null)}}const I=E.children;for(let L=0,N=I.length;L<N;L++)x(I[L],T,R,y,b)}function C(E){E.target.removeEventListener("dispose",C);for(const R in c){const y=c[R],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const t0={[ba]:ya,[Sa]:Ta,[wa]:Aa,[qi]:Ea,[ya]:ba,[Ta]:Sa,[Aa]:wa,[Ea]:qi};function e0(i,t){function e(){let U=!1;const ot=new fe;let Y=null;const j=new fe(0,0,0,0);return{setMask:function(dt){Y!==dt&&!U&&(i.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){U=dt},setClear:function(dt,lt,It,re,ge){ge===!0&&(dt*=re,lt*=re,It*=re),ot.set(dt,lt,It,re),j.equals(ot)===!1&&(i.clearColor(dt,lt,It,re),j.copy(ot))},reset:function(){U=!1,Y=null,j.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,Y=null,j=null,dt=null;return{setReversed:function(lt){if(ot!==lt){const It=t.get("EXT_clip_control");ot?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const re=dt;dt=null,this.setClear(re)}ot=lt},getReversed:function(){return ot},setTest:function(lt){lt?at(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(lt){Y!==lt&&!U&&(i.depthMask(lt),Y=lt)},setFunc:function(lt){if(ot&&(lt=t0[lt]),j!==lt){switch(lt){case ba:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=lt}},setLocked:function(lt){U=lt},setClear:function(lt){dt!==lt&&(ot&&(lt=1-lt),i.clearDepth(lt),dt=lt)},reset:function(){U=!1,Y=null,j=null,dt=null,ot=!1}}}function s(){let U=!1,ot=null,Y=null,j=null,dt=null,lt=null,It=null,re=null,ge=null;return{setTest:function(Kt){U||(Kt?at(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Kt){ot!==Kt&&!U&&(i.stencilMask(Kt),ot=Kt)},setFunc:function(Kt,ye,Ke){(Y!==Kt||j!==ye||dt!==Ke)&&(i.stencilFunc(Kt,ye,Ke),Y=Kt,j=ye,dt=Ke)},setOp:function(Kt,ye,Ke){(lt!==Kt||It!==ye||re!==Ke)&&(i.stencilOp(Kt,ye,Ke),lt=Kt,It=ye,re=Ke)},setLocked:function(Kt){U=Kt},setClear:function(Kt){ge!==Kt&&(i.clearStencil(Kt),ge=Kt)},reset:function(){U=!1,ot=null,Y=null,j=null,dt=null,lt=null,It=null,re=null,ge=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,M=null,_=null,x=null,C=null,E=null,T=new Mt(0,0,0),R=0,y=!1,b=null,P=null,I=null,L=null,N=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,K=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=K>=2);let Q=null,tt={};const ht=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Wt=new fe().fromArray(ht),X=new fe().fromArray(At);function it(U,ot,Y,j){const dt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(U,lt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<Y;It++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(ot+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return lt}const gt={};gt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(qi),Ht(!1),Vt(Go),at(i.CULL_FACE),O(Dn);function at(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Et(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ct(U,ot){return u[U]!==ot?(i.bindFramebuffer(U,ot),u[U]=ot,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Gt(U,ot){let Y=m,j=!1;if(U){Y=d.get(ot),Y===void 0&&(Y=[],d.set(ot,Y));const dt=U.textures;if(Y.length!==dt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,It=dt.length;lt<It;lt++)Y[lt]=i.COLOR_ATTACHMENT0+lt;Y.length=dt.length,j=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,j=!0);j&&i.drawBuffers(Y)}function se(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Xt={[ci]:i.FUNC_ADD,[wh]:i.FUNC_SUBTRACT,[Eh]:i.FUNC_REVERSE_SUBTRACT};Xt[Th]=i.MIN,Xt[Ah]=i.MAX;const ce={[Ch]:i.ZERO,[Rh]:i.ONE,[Ph]:i.SRC_COLOR,[_a]:i.SRC_ALPHA,[Fh]:i.SRC_ALPHA_SATURATE,[Uh]:i.DST_COLOR,[Dh]:i.DST_ALPHA,[Lh]:i.ONE_MINUS_SRC_COLOR,[Ma]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Ih]:i.ONE_MINUS_DST_ALPHA,[kh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[zh]:i.CONSTANT_ALPHA,[Bh]:i.ONE_MINUS_CONSTANT_ALPHA};function O(U,ot,Y,j,dt,lt,It,re,ge,Kt){if(U===Dn){v===!0&&(Et(i.BLEND),v=!1);return}if(v===!1&&(at(i.BLEND),v=!0),U!==Sh){if(U!==p||Kt!==y){if((f!==ci||x!==ci)&&(i.blendEquation(i.FUNC_ADD),f=ci,x=ci),Kt)switch(U){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.ONE,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,_=null,C=null,E=null,T.set(0,0,0),R=0,p=U,y=Kt}return}dt=dt||ot,lt=lt||Y,It=It||j,(ot!==f||dt!==x)&&(i.blendEquationSeparate(Xt[ot],Xt[dt]),f=ot,x=dt),(Y!==M||j!==_||lt!==C||It!==E)&&(i.blendFuncSeparate(ce[Y],ce[j],ce[lt],ce[It]),M=Y,_=j,C=lt,E=It),(re.equals(T)===!1||ge!==R)&&(i.blendColor(re.r,re.g,re.b,ge),T.copy(re),R=ge),p=U,y=!1}function Ae(U,ot){U.side===Oe?Et(i.CULL_FACE):at(i.CULL_FACE);let Y=U.side===De;ot&&(Y=!Y),Ht(Y),U.blending===Hi&&U.transparent===!1?O(Dn):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const j=U.stencilWrite;o.setTest(j),j&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ee(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function Vt(U){U!==bh?(at(i.CULL_FACE),U!==P&&(U===Go?i.cullFace(i.BACK):U===yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),P=U}function Tt(U){U!==I&&(D&&i.lineWidth(U),I=U)}function ee(U,ot,Y){U?(at(i.POLYGON_OFFSET_FILL),(L!==ot||N!==Y)&&(i.polygonOffset(ot,Y),L=ot,N=Y)):Et(i.POLYGON_OFFSET_FILL)}function wt(U){U?at(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+q-1),Q!==U&&(i.activeTexture(U),Q=U)}function S(U,ot,Y){Y===void 0&&(Q===null?Y=i.TEXTURE0+q-1:Y=Q);let j=tt[Y];j===void 0&&(j={type:void 0,texture:void 0},tt[Y]=j),(j.type!==U||j.texture!==ot)&&(Q!==Y&&(i.activeTexture(Y),Q=Y),i.bindTexture(U,ot||gt[U]),j.type=U,j.texture=ot)}function G(){const U=tt[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(U){Wt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Wt.copy(U))}function pt(U){X.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),X.copy(U))}function Ft(U,ot){let Y=c.get(ot);Y===void 0&&(Y=new WeakMap,c.set(ot,Y));let j=Y.get(U);j===void 0&&(j=i.getUniformBlockIndex(ot,U.name),Y.set(U,j))}function Lt(U,ot){const j=c.get(ot).get(U);l.get(ot)!==j&&(i.uniformBlockBinding(ot,j,U.__bindingPointIndex),l.set(ot,j))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,tt={},u={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,M=null,_=null,x=null,C=null,E=null,T=new Mt(0,0,0),R=0,y=!1,b=null,P=null,I=null,L=null,N=null,Wt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Et,bindFramebuffer:Ct,drawBuffers:Gt,useProgram:se,setBlending:O,setMaterial:Ae,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Tt,setPolygonOffset:ee,setScissorTest:wt,activeTexture:A,bindTexture:S,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:ft,texImage3D:bt,updateUBOMapping:Ft,uniformBlockBinding:Lt,texStorage2D:Dt,texStorage3D:nt,texSubImage2D:W,texSubImage3D:Z,compressedTexSubImage2D:et,compressedTexSubImage3D:ut,scissor:St,viewport:pt,reset:qt}}function kl(i,t,e,n){const s=n0(n);switch(e){case Lc:return i*t;case Ic:return i*t;case Uc:return i*t*2;case bo:return i*t/s.components*s.byteLength;case yo:return i*t/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case So:return i*t*2/s.components*s.byteLength;case Dc:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case wo:return i*t*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Na:return Math.max(i,16)*Math.max(t,8)/4;case Da:case Ua:return Math.max(i,8)*Math.max(t,8)/2;case Fa:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dr:case Qa:case to:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fc:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case no:case io:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n0(i){switch(i){case Nn:case Cc:return{byteLength:1,components:1};case Ts:case Rc:case In:return{byteLength:2,components:1};case _o:case Mo:return{byteLength:2,components:4};case xi:case vo:case vn:return{byteLength:4,components:1};case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function i0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):_r("canvas")}function v(A,S,G){let $=1;const J=wt(A);if((J.width>G||J.height>G)&&($=G/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const W=Math.floor($*J.width),Z=Math.floor($*J.height);u===void 0&&(u=g(W,Z));const et=S?g(W,Z):u;return et.width=W,et.height=Z,et.getContext("2d").drawImage(A,0,0,W,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+Z+")."),et}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function p(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,S,G,$,J=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let W=S;if(S===i.RED&&(G===i.FLOAT&&(W=i.R32F),G===i.HALF_FLOAT&&(W=i.R16F),G===i.UNSIGNED_BYTE&&(W=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.R8UI),G===i.UNSIGNED_SHORT&&(W=i.R16UI),G===i.UNSIGNED_INT&&(W=i.R32UI),G===i.BYTE&&(W=i.R8I),G===i.SHORT&&(W=i.R16I),G===i.INT&&(W=i.R32I)),S===i.RG&&(G===i.FLOAT&&(W=i.RG32F),G===i.HALF_FLOAT&&(W=i.RG16F),G===i.UNSIGNED_BYTE&&(W=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.RG8UI),G===i.UNSIGNED_SHORT&&(W=i.RG16UI),G===i.UNSIGNED_INT&&(W=i.RG32UI),G===i.BYTE&&(W=i.RG8I),G===i.SHORT&&(W=i.RG16I),G===i.INT&&(W=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.RGB8UI),G===i.UNSIGNED_SHORT&&(W=i.RGB16UI),G===i.UNSIGNED_INT&&(W=i.RGB32UI),G===i.BYTE&&(W=i.RGB8I),G===i.SHORT&&(W=i.RGB16I),G===i.INT&&(W=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),G===i.UNSIGNED_INT&&(W=i.RGBA32UI),G===i.BYTE&&(W=i.RGBA8I),G===i.SHORT&&(W=i.RGBA16I),G===i.INT&&(W=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),S===i.RGBA){const Z=J?Sr:Yt.getTransfer($);G===i.FLOAT&&(W=i.RGBA32F),G===i.HALF_FLOAT&&(W=i.RGBA16F),G===i.UNSIGNED_BYTE&&(W=Z===Jt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function x(A,S){let G;return A?S===null||S===xi||S===Zi?G=i.DEPTH24_STENCIL8:S===vn?G=i.DEPTH32F_STENCIL8:S===Ts&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===Zi?G=i.DEPTH_COMPONENT24:S===vn?G=i.DEPTH_COMPONENT32F:S===Ts&&(G=i.DEPTH_COMPONENT16),G}function C(A,S){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ye&&A.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function E(A){const S=A.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function T(A){const S=A.target;S.removeEventListener("dispose",T),b(S)}function R(A){const S=n.get(A);if(S.__webglInit===void 0)return;const G=A.source,$=d.get(G);if($){const J=$[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(A),Object.keys($).length===0&&d.delete(G)}n.remove(A)}function y(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const G=A.source,$=d.get(G);delete $[S.__cacheKey],a.memory.textures--}function b(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let J=0;J<S.__webglFramebuffer[$].length;J++)i.deleteFramebuffer(S.__webglFramebuffer[$][J]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=A.textures;for(let $=0,J=G.length;$<J;$++){const W=n.get(G[$]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(A)}let P=0;function I(){P=0}function L(){const A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function N(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function q(A,S){const G=n.get(A);if(A.isVideoTexture&&Tt(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,A,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function D(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){X(G,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function K(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){X(G,A,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function B(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){it(G,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const Q={[Pa]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},tt={[Ye]:i.NEAREST,[Wh]:i.NEAREST_MIPMAP_NEAREST,[Ds]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Tr]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},ht={[Kh]:i.NEVER,[tu]:i.ALWAYS,[Zh]:i.LESS,[kc]:i.LEQUAL,[jh]:i.EQUAL,[Qh]:i.GEQUAL,[$h]:i.GREATER,[Jh]:i.NOTEQUAL};function At(A,S){if(S.type===vn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xn||S.magFilter===Tr||S.magFilter===Ds||S.magFilter===pi||S.minFilter===xn||S.minFilter===Tr||S.minFilter===Ds||S.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Q[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,tt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ye||S.minFilter!==Ds&&S.minFilter!==pi||S.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Wt(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",E));const $=S.source;let J=d.get($);J===void 0&&(J={},d.set($,J));const W=N(S);if(W!==A.__cacheKey){J[W]===void 0&&(J[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),J[W].usedTimes++;const Z=J[A.__cacheKey];Z!==void 0&&(J[A.__cacheKey].usedTimes--,Z.usedTimes===0&&y(S)),A.__cacheKey=W,A.__webglTexture=J[W].texture}return G}function X(A,S,G){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);const J=Wt(A,S),W=S.source;e.bindTexture($,A.__webglTexture,i.TEXTURE0+G);const Z=n.get(W);if(W.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+G);const et=Yt.getPrimaries(Yt.workingColorSpace),ut=S.colorSpace===Kn?null:Yt.getPrimaries(S.colorSpace),Dt=S.colorSpace===Kn||et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let nt=v(S.image,!1,s.maxTextureSize);nt=ee(S,nt);const ft=r.convert(S.format,S.colorSpace),bt=r.convert(S.type);let St=_(S.internalFormat,ft,bt,S.colorSpace,S.isVideoTexture);At($,S);let pt;const Ft=S.mipmaps,Lt=S.isVideoTexture!==!0,qt=Z.__version===void 0||J===!0,U=W.dataReady,ot=C(S,nt);if(S.isDepthTexture)St=x(S.format===ji,S.type),qt&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,St,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,St,nt.width,nt.height,0,ft,bt,null));else if(S.isDataTexture)if(Ft.length>0){Lt&&qt&&e.texStorage2D(i.TEXTURE_2D,ot,St,Ft[0].width,Ft[0].height);for(let Y=0,j=Ft.length;Y<j;Y++)pt=Ft[Y],Lt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,pt.width,pt.height,ft,bt,pt.data):e.texImage2D(i.TEXTURE_2D,Y,St,pt.width,pt.height,0,ft,bt,pt.data);S.generateMipmaps=!1}else Lt?(qt&&e.texStorage2D(i.TEXTURE_2D,ot,St,nt.width,nt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,ft,bt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,St,nt.width,nt.height,0,ft,bt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Lt&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,St,Ft[0].width,Ft[0].height,nt.depth);for(let Y=0,j=Ft.length;Y<j;Y++)if(pt=Ft[Y],S.format!==on)if(ft!==null)if(Lt){if(U)if(S.layerUpdates.size>0){const dt=kl(pt.width,pt.height,S.format,S.type);for(const lt of S.layerUpdates){const It=pt.data.subarray(lt*dt/pt.data.BYTES_PER_ELEMENT,(lt+1)*dt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,lt,pt.width,pt.height,1,ft,It)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,pt.width,pt.height,nt.depth,ft,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,St,pt.width,pt.height,nt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,pt.width,pt.height,nt.depth,ft,bt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,St,pt.width,pt.height,nt.depth,0,ft,bt,pt.data)}else{Lt&&qt&&e.texStorage2D(i.TEXTURE_2D,ot,St,Ft[0].width,Ft[0].height);for(let Y=0,j=Ft.length;Y<j;Y++)pt=Ft[Y],S.format!==on?ft!==null?Lt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,St,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,pt.width,pt.height,ft,bt,pt.data):e.texImage2D(i.TEXTURE_2D,Y,St,pt.width,pt.height,0,ft,bt,pt.data)}else if(S.isDataArrayTexture)if(Lt){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,St,nt.width,nt.height,nt.depth),U)if(S.layerUpdates.size>0){const Y=kl(nt.width,nt.height,S.format,S.type);for(const j of S.layerUpdates){const dt=nt.data.subarray(j*Y/nt.data.BYTES_PER_ELEMENT,(j+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,ft,bt,dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,bt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,nt.width,nt.height,nt.depth,0,ft,bt,nt.data);else if(S.isData3DTexture)Lt?(qt&&e.texStorage3D(i.TEXTURE_3D,ot,St,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,bt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,St,nt.width,nt.height,nt.depth,0,ft,bt,nt.data);else if(S.isFramebufferTexture){if(qt)if(Lt)e.texStorage2D(i.TEXTURE_2D,ot,St,nt.width,nt.height);else{let Y=nt.width,j=nt.height;for(let dt=0;dt<ot;dt++)e.texImage2D(i.TEXTURE_2D,dt,St,Y,j,0,ft,bt,null),Y>>=1,j>>=1}}else if(Ft.length>0){if(Lt&&qt){const Y=wt(Ft[0]);e.texStorage2D(i.TEXTURE_2D,ot,St,Y.width,Y.height)}for(let Y=0,j=Ft.length;Y<j;Y++)pt=Ft[Y],Lt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,ft,bt,pt):e.texImage2D(i.TEXTURE_2D,Y,St,ft,bt,pt);S.generateMipmaps=!1}else if(Lt){if(qt){const Y=wt(nt);e.texStorage2D(i.TEXTURE_2D,ot,St,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,bt,nt)}else e.texImage2D(i.TEXTURE_2D,0,St,ft,bt,nt);p(S)&&f($),Z.__version=W.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function it(A,S,G){if(S.image.length!==6)return;const $=Wt(A,S),J=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);const W=n.get(J);if(J.version!==W.__version||$===!0){e.activeTexture(i.TEXTURE0+G);const Z=Yt.getPrimaries(Yt.workingColorSpace),et=S.colorSpace===Kn?null:Yt.getPrimaries(S.colorSpace),ut=S.colorSpace===Kn||Z===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Dt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!Dt&&!nt?ft[j]=v(S.image[j],!0,s.maxCubemapSize):ft[j]=nt?S.image[j].image:S.image[j],ft[j]=ee(S,ft[j]);const bt=ft[0],St=r.convert(S.format,S.colorSpace),pt=r.convert(S.type),Ft=_(S.internalFormat,St,pt,S.colorSpace),Lt=S.isVideoTexture!==!0,qt=W.__version===void 0||$===!0,U=J.dataReady;let ot=C(S,bt);At(i.TEXTURE_CUBE_MAP,S);let Y;if(Dt){Lt&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ft,bt.width,bt.height);for(let j=0;j<6;j++){Y=ft[j].mipmaps;for(let dt=0;dt<Y.length;dt++){const lt=Y[dt];S.format!==on?St!==null?Lt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,lt.width,lt.height,St,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Ft,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,lt.width,lt.height,St,pt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Ft,lt.width,lt.height,0,St,pt,lt.data)}}}else{if(Y=S.mipmaps,Lt&&qt){Y.length>0&&ot++;const j=wt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ft,j.width,j.height)}for(let j=0;j<6;j++)if(nt){Lt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,St,pt,ft[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ft,ft[j].width,ft[j].height,0,St,pt,ft[j].data);for(let dt=0;dt<Y.length;dt++){const It=Y[dt].image[j].image;Lt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,It.width,It.height,St,pt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Ft,It.width,It.height,0,St,pt,It.data)}}else{Lt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,St,pt,ft[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ft,St,pt,ft[j]);for(let dt=0;dt<Y.length;dt++){const lt=Y[dt];Lt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,St,pt,lt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Ft,St,pt,lt.image[j])}}}p(S)&&f(i.TEXTURE_CUBE_MAP),W.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function gt(A,S,G,$,J,W){const Z=r.convert(G.format,G.colorSpace),et=r.convert(G.type),ut=_(G.internalFormat,Z,et,G.colorSpace),Dt=n.get(S),nt=n.get(G);if(nt.__renderTarget=S,!Dt.__hasExternalTextures){const ft=Math.max(1,S.width>>W),bt=Math.max(1,S.height>>W);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,W,ut,ft,bt,S.depth,0,Z,et,null):e.texImage2D(J,W,ut,ft,bt,0,Z,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,J,nt.__webglTexture,0,Ht(S)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,J,nt.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(A,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const $=S.depthTexture,J=$&&$.isDepthTexture?$.type:null,W=x(S.stencilBuffer,J),Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=Ht(S);Vt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,W,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,W,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,W,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,A)}else{const $=S.textures;for(let J=0;J<$.length;J++){const W=$[J],Z=r.convert(W.format,W.colorSpace),et=r.convert(W.type),ut=_(W.internalFormat,Z,et,W.colorSpace),Dt=Ht(S);G&&Vt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,ut,S.width,S.height):Vt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);const J=$.__webglTexture,W=Ht(S);if(S.depthTexture.format===Vi)Vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(S.depthTexture.format===ji)Vt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ct(A){const S=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const $=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=$}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Et(S.__webglFramebuffer,A)}else if(G){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),at(S.__webglDepthbuffer[$],A,!1);else{const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),at(S.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(A,S,G){const $=n.get(A);S!==void 0&&gt($.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ct(A)}function se(A){const S=A.texture,G=n.get(A),$=n.get(S);A.addEventListener("dispose",T);const J=A.textures,W=A.isWebGLCubeRenderTarget===!0,Z=J.length>1;if(Z||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,a.memory.textures++),W){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let ut=0;ut<S.mipmaps.length;ut++)G.__webglFramebuffer[et][ut]=i.createFramebuffer()}else G.__webglFramebuffer[et]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)G.__webglFramebuffer[et]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Z)for(let et=0,ut=J.length;et<ut;et++){const Dt=n.get(J[et]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Vt(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<J.length;et++){const ut=J[et];G.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[et]);const Dt=r.convert(ut.format,ut.colorSpace),nt=r.convert(ut.type),ft=_(ut.internalFormat,Dt,nt,ut.colorSpace,A.isXRRenderTarget===!0),bt=Ht(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ft,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,G.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),at(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),At(i.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)gt(G.__webglFramebuffer[et][ut],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut);else gt(G.__webglFramebuffer[et],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);p(S)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Z){for(let et=0,ut=J.length;et<ut;et++){const Dt=J[et],nt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),At(i.TEXTURE_2D,Dt),gt(G.__webglFramebuffer,A,Dt,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,0),p(Dt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(et=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,$.__webglTexture),At(et,S),S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)gt(G.__webglFramebuffer[ut],A,S,i.COLOR_ATTACHMENT0,et,ut);else gt(G.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,et,0);p(S)&&f(et),e.unbindTexture()}A.depthBuffer&&Ct(A)}function Xt(A){const S=A.textures;for(let G=0,$=S.length;G<$;G++){const J=S[G];if(p(J)){const W=M(A),Z=n.get(J).__webglTexture;e.bindTexture(W,Z),f(W),e.unbindTexture()}}}const ce=[],O=[];function Ae(A){if(A.samples>0){if(Vt(A)===!1){const S=A.textures,G=A.width,$=A.height;let J=i.COLOR_BUFFER_BIT;const W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(A),et=S.length>1;if(et)for(let ut=0;ut<S.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ut]);const Dt=n.get(S[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,J,i.NEAREST),l===!0&&(ce.length=0,O.length=0,ce.push(i.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ce.push(W),O.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let ut=0;ut<S.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ut]);const Dt=n.get(S[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ht(A){return Math.min(s.maxSamples,A.samples)}function Vt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Tt(A){const S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ee(A,S){const G=A.colorSpace,$=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==ns&&G!==Kn&&(Yt.getTransfer(G)===Jt?($!==on||J!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function wt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=D,this.setTexture3D=K,this.setTextureCube=B,this.rebindTextures=Gt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Vt}function s0(i,t){function e(n,s=Kn){let r;const a=Yt.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.BYTE;if(n===Rc)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===on)return i.RGBA;if(n===Ic)return i.LUMINANCE;if(n===Uc)return i.LUMINANCE_ALPHA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===yo)return i.RED_INTEGER;if(n===Nc)return i.RG;if(n===So)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ia||n===Ua||n===Na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===ka||n===Oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===ka)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===Ba||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===Za||n===ja||n===$a||n===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dr||n===Qa||n===to)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dr)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===eo||n===no||n===io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class r0 extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ze extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const a0={type:"move"};class ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const o0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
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

}`;class c0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Te,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new be({vertexShader:o0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h0 extends is{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null;const v=new c0,p=e.getContextAttributes();let f=null,M=null;const _=[],x=[],C=new Pt;let E=null;const T=new We;T.viewport=new fe;const R=new We;R.viewport=new fe;const y=[T,R],b=new r0;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=_[X];return it===void 0&&(it=new ea,_[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=_[X];return it===void 0&&(it=new ea,_[X]=it),it.getGripSpace()},this.getHand=function(X){let it=_[X];return it===void 0&&(it=new ea,_[X]=it),it.getHandSpace()};function L(X){const it=x.indexOf(X.inputSource);if(it===-1)return;const gt=_[it];gt!==void 0&&(gt.update(X.inputSource,X.frame,c||a),gt.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let X=0;X<_.length;X++){const it=x[X];it!==null&&(x[X]=null,_[X].disconnect(it))}P=null,I=null,v.reset(),t.setRenderTarget(f),m=null,d=null,u=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new hn(m.framebufferWidth,m.framebufferHeight,{format:on,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,gt=null,at=null;p.depth&&(at=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?ji:Vi,gt=p.stencil?Zi:xi);const Et={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new hn(d.textureWidth,d.textureHeight,{format:on,type:Nn,depthTexture:new jc(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(X){for(let it=0;it<X.removed.length;it++){const gt=X.removed[it],at=x.indexOf(gt);at>=0&&(x[at]=null,_[at].disconnect(gt))}for(let it=0;it<X.added.length;it++){const gt=X.added[it];let at=x.indexOf(gt);if(at===-1){for(let Ct=0;Ct<_.length;Ct++)if(Ct>=x.length){x.push(gt),at=Ct;break}else if(x[Ct]===null){x[Ct]=gt,at=Ct;break}if(at===-1)break}const Et=_[at];Et&&Et.connect(gt)}}const D=new F,K=new F;function B(X,it,gt){D.setFromMatrixPosition(it.matrixWorld),K.setFromMatrixPosition(gt.matrixWorld);const at=D.distanceTo(K),Et=it.projectionMatrix.elements,Ct=gt.projectionMatrix.elements,Gt=Et[14]/(Et[10]-1),se=Et[14]/(Et[10]+1),Xt=(Et[9]+1)/Et[5],ce=(Et[9]-1)/Et[5],O=(Et[8]-1)/Et[0],Ae=(Ct[8]+1)/Ct[0],Ht=Gt*O,Vt=Gt*Ae,Tt=at/(-O+Ae),ee=Tt*-O;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ee),X.translateZ(Tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const wt=Gt+Tt,A=se+Tt,S=Ht-ee,G=Vt+(at-ee),$=Xt*se/A*wt,J=ce*se/A*wt;X.projectionMatrix.makePerspective(S,G,$,J,wt,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let it=X.near,gt=X.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),b.near=R.near=T.near=it,b.far=R.far=T.far=gt,(P!==b.near||I!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,I=b.far),T.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,b.layers.mask=T.layers.mask|R.layers.mask;const at=X.parent,Et=b.cameras;Q(b,at);for(let Ct=0;Ct<Et.length;Ct++)Q(Et[Ct],at);Et.length===2?B(b,T,R):b.projectionMatrix.copy(T.projectionMatrix),tt(X,b,at)};function tt(X,it,gt){gt===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(gt.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=vr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ht=null;function At(X,it){if(h=it.getViewerPose(c||a),g=it,h!==null){const gt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let at=!1;gt.length!==b.cameras.length&&(b.cameras.length=0,at=!0);for(let Ct=0;Ct<gt.length;Ct++){const Gt=gt[Ct];let se=null;if(m!==null)se=m.getViewport(Gt);else{const ce=u.getViewSubImage(d,Gt);se=ce.viewport,Ct===0&&(t.setRenderTargetTextures(M,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(M))}let Xt=y[Ct];Xt===void 0&&(Xt=new We,Xt.layers.enable(Ct),Xt.viewport=new fe,y[Ct]=Xt),Xt.matrix.fromArray(Gt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Gt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(se.x,se.y,se.width,se.height),Ct===0&&(b.matrix.copy(Xt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),at===!0&&b.cameras.push(Xt)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const Ct=u.getDepthInformation(gt[0]);Ct&&Ct.isValid&&Ct.texture&&v.init(t,Ct,s.renderState)}}for(let gt=0;gt<_.length;gt++){const at=x[gt],Et=_[gt];at!==null&&Et!==void 0&&Et.update(at,it,c||a)}ht&&ht(X,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const Wt=new Zc;Wt.setAnimationLoop(At),this.setAnimationLoop=function(X){ht=X},this.dispose=function(){}}}const ii=new un,u0=new te;function d0(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,qc(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,_,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,x)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,M,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===De&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===De&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const M=t.get(f),_=M.envMap,x=M.envMapRotation;_&&(p.envMap.value=_,ii.copy(x),ii.x*=-1,ii.y*=-1,ii.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),p.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(ii)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,M){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const M=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const x=_.program;n.uniformBlockBinding(M,x)}function c(M,_){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",p));const C=_.program;n.updateUBOMapping(M,C);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const _=u();M.__bindingPointIndex=_;const x=i.createBuffer(),C=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=s[M.id],x=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=x.length;E<T;E++){const R=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,b=R.length;y<b;y++){const P=R[y];if(m(P,E,y,C)===!0){const I=P.__offset,L=Array.isArray(P.value)?P.value:[P.value];let N=0;for(let q=0;q<L.length;q++){const D=L[q],K=v(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,I+N,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,_,x,C){const E=M.value,T=_+"_"+x;if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:C[T]=E.clone(),!0;{const R=C[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return C[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(M){const _=M.uniforms;let x=0;const C=16;for(let T=0,R=_.length;T<R;T++){const y=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,P=y.length;b<P;b++){const I=y[b],L=Array.isArray(I.value)?I.value:[I.value];for(let N=0,q=L.length;N<q;N++){const D=L[N],K=v(D),B=x%C,Q=B%K.boundary,tt=B+Q;x+=Q,tt!==0&&C-tt<K.storage&&(x+=C-tt),I.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=K.storage}}}const E=x%C;return E>0&&(x+=C-E),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){const _=M.target;_.removeEventListener("dispose",p);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class p0{constructor(t={}){const{canvas:e=nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,f=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=Zn,this.toneMappingExposure=1;const x=this;let C=!1,E=0,T=0,R=null,y=-1,b=null;const P=new fe,I=new fe;let L=null;const N=new Mt(0);let q=0,D=e.width,K=e.height,B=1,Q=null,tt=null;const ht=new fe(0,0,D,K),At=new fe(0,0,D,K);let Wt=!1;const X=new To;let it=!1,gt=!1;const at=new te,Et=new te,Ct=new F,Gt=new fe,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function ce(){return R===null?B:1}let O=n;function Ae(w,k){return e.getContext(w,k)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mo}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),O===null){const k="webgl2";if(O=Ae(k,w),O===null)throw Ae(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ht,Vt,Tt,ee,wt,A,S,G,$,J,W,Z,et,ut,Dt,nt,ft,bt,St,pt,Ft,Lt,qt,U;function ot(){Ht=new _p(O),Ht.init(),Lt=new s0(O,Ht),Vt=new fp(O,Ht,t,Lt),Tt=new e0(O,Ht),Vt.reverseDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),ee=new yp(O),wt=new Bm,A=new i0(O,Ht,Tt,wt,Vt,Lt,ee),S=new mp(x),G=new vp(x),$=new Cu(O),qt=new up(O,$),J=new Mp(O,$,ee,qt),W=new wp(O,J,$,ee),St=new Sp(O,Vt,A),nt=new pp(wt),Z=new zm(x,S,G,Ht,Vt,qt,nt),et=new d0(x,wt),ut=new Hm,Dt=new Km(Ht),bt=new hp(x,S,G,Tt,W,m,l),ft=new Qm(x,W,Vt),U=new f0(O,ee,Vt,Tt),pt=new dp(O,Ht,ee),Ft=new bp(O,Ht,ee),ee.programs=Z.programs,x.capabilities=Vt,x.extensions=Ht,x.properties=wt,x.renderLists=ut,x.shadowMap=ft,x.state=Tt,x.info=ee}ot();const Y=new h0(x,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(D,K,!1))},this.getSize=function(w){return w.set(D,K)},this.setSize=function(w,k,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=w,K=k,e.width=Math.floor(w*B),e.height=Math.floor(k*B),H===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(D*B,K*B).floor()},this.setDrawingBufferSize=function(w,k,H){D=w,K=k,B=H,e.width=Math.floor(w*H),e.height=Math.floor(k*H),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,k,H,V){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,k,H,V),Tt.viewport(P.copy(ht).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(At)},this.setScissor=function(w,k,H,V){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,k,H,V),Tt.scissor(I.copy(At).multiplyScalar(B).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){Tt.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){tt=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(w=!0,k=!0,H=!0){let V=0;if(w){let z=!1;if(R!==null){const st=R.texture.format;z=st===wo||st===So||st===yo}if(z){const st=R.texture.type,mt=st===Nn||st===xi||st===Ts||st===Zi||st===_o||st===Mo,xt=bt.getClearColor(),vt=bt.getClearAlpha(),Ut=xt.r,kt=xt.g,_t=xt.b;mt?(g[0]=Ut,g[1]=kt,g[2]=_t,g[3]=vt,O.clearBufferuiv(O.COLOR,0,g)):(v[0]=Ut,v[1]=kt,v[2]=_t,v[3]=vt,O.clearBufferiv(O.COLOR,0,v))}else V|=O.COLOR_BUFFER_BIT}k&&(V|=O.DEPTH_BUFFER_BIT),H&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ut.dispose(),Dt.dispose(),wt.dispose(),S.dispose(),G.dispose(),W.dispose(),qt.dispose(),U.dispose(),Z.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",os),Y.removeEventListener("sessionend",ls),Qe.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=ee.autoReset,k=ft.enabled,H=ft.autoUpdate,V=ft.needsUpdate,z=ft.type;ot(),ee.autoReset=w,ft.enabled=k,ft.autoUpdate=H,ft.needsUpdate=V,ft.type=z}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){const k=w.target;k.removeEventListener("dispose",It),re(k)}function re(w){ge(w),wt.remove(w)}function ge(w){const k=wt.get(w).programs;k!==void 0&&(k.forEach(function(H){Z.releaseProgram(H)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,H,V,z,st){k===null&&(k=se);const mt=z.isMesh&&z.matrixWorld.determinant()<0,xt=vh(w,k,H,V,z);Tt.setMaterial(V,mt);let vt=H.index,Ut=1;if(V.wireframe===!0){if(vt=J.getWireframeAttribute(H),vt===void 0)return;Ut=2}const kt=H.drawRange,_t=H.attributes.position;let Zt=kt.start*Ut,ne=(kt.start+kt.count)*Ut;st!==null&&(Zt=Math.max(Zt,st.start*Ut),ne=Math.min(ne,(st.start+st.count)*Ut)),vt!==null?(Zt=Math.max(Zt,0),ne=Math.min(ne,vt.count)):_t!=null&&(Zt=Math.max(Zt,0),ne=Math.min(ne,_t.count));const ae=ne-Zt;if(ae<0||ae===1/0)return;qt.setup(z,V,xt,H,vt);let Ie,jt=pt;if(vt!==null&&(Ie=$.get(vt),jt=Ft,jt.setIndex(Ie)),z.isMesh)V.wireframe===!0?(Tt.setLineWidth(V.wireframeLinewidth*ce()),jt.setMode(O.LINES)):jt.setMode(O.TRIANGLES);else if(z.isLine){let yt=V.linewidth;yt===void 0&&(yt=1),Tt.setLineWidth(yt*ce()),z.isLineSegments?jt.setMode(O.LINES):z.isLineLoop?jt.setMode(O.LINE_LOOP):jt.setMode(O.LINE_STRIP)}else z.isPoints?jt.setMode(O.POINTS):z.isSprite&&jt.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)jt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))jt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const yt=z._multiDrawStarts,_n=z._multiDrawCounts,$t=z._multiDrawCount,tn=vt?$.get(vt).bytesPerElement:1,Si=wt.get(V).currentProgram.getUniforms();for(let Be=0;Be<$t;Be++)Si.setValue(O,"_gl_DrawID",Be),jt.render(yt[Be]/tn,_n[Be])}else if(z.isInstancedMesh)jt.renderInstances(Zt,ae,z.count);else if(H.isInstancedBufferGeometry){const yt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,_n=Math.min(H.instanceCount,yt);jt.renderInstances(Zt,ae,_n)}else jt.render(Zt,ae)};function Kt(w,k,H){w.transparent===!0&&w.side===Oe&&w.forceSinglePass===!1?(w.side=De,w.needsUpdate=!0,Ls(w,k,H),w.side=$n,w.needsUpdate=!0,Ls(w,k,H),w.side=Oe):Ls(w,k,H)}this.compile=function(w,k,H=null){H===null&&(H=w),f=Dt.get(H),f.init(k),_.push(f),H.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),w!==H&&w.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const V=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const st=z.material;if(st)if(Array.isArray(st))for(let mt=0;mt<st.length;mt++){const xt=st[mt];Kt(xt,H,z),V.add(xt)}else Kt(st,H,z),V.add(st)}),_.pop(),f=null,V},this.compileAsync=function(w,k,H=null){const V=this.compile(w,k,H);return new Promise(z=>{function st(){if(V.forEach(function(mt){wt.get(mt).currentProgram.isReady()&&V.delete(mt)}),V.size===0){z(w);return}setTimeout(st,10)}Ht.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ye=null;function Ke(w){ye&&ye(w)}function os(){Qe.stop()}function ls(){Qe.start()}const Qe=new Zc;Qe.setAnimationLoop(Ke),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(w){ye=w,Y.setAnimationLoop(w),w===null?Qe.stop():Qe.start()},Y.addEventListener("sessionstart",os),Y.addEventListener("sessionend",ls),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,k,R),f=Dt.get(w,_.length),f.init(k),_.push(f),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(Et),gt=this.localClippingEnabled,it=nt.init(this.clippingPlanes,gt),p=ut.get(w,M.length),p.init(),M.push(p),Y.enabled===!0&&Y.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&yi(st,k,-1/0,x.sortObjects)}yi(w,k,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Q,tt),Xt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Xt&&bt.addToRenderList(p,w),this.info.render.frame++,it===!0&&nt.beginShadows();const H=f.state.shadowsArray;ft.render(H,w,k),it===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,z=p.transmissive;if(f.setupLights(),k.isArrayCamera){const st=k.cameras;if(z.length>0)for(let mt=0,xt=st.length;mt<xt;mt++){const vt=st[mt];Fo(V,z,w,vt)}Xt&&bt.render(w);for(let mt=0,xt=st.length;mt<xt;mt++){const vt=st[mt];cs(p,w,vt,vt.viewport)}}else z.length>0&&Fo(V,z,w,k),Xt&&bt.render(w),cs(p,w,k);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,k),qt.resetDefaultState(),y=-1,b=null,_.pop(),_.length>0?(f=_[_.length-1],it===!0&&nt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function yi(w,k,H,V){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){V&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);const mt=W.update(w),xt=w.material;xt.visible&&p.push(w,mt,xt,H,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){const mt=W.update(w),xt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Gt.copy(mt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(xt)){const vt=mt.groups;for(let Ut=0,kt=vt.length;Ut<kt;Ut++){const _t=vt[Ut],Zt=xt[_t.materialIndex];Zt&&Zt.visible&&p.push(w,mt,Zt,H,Gt.z,_t)}}else xt.visible&&p.push(w,mt,xt,H,Gt.z,null)}}const st=w.children;for(let mt=0,xt=st.length;mt<xt;mt++)yi(st[mt],k,H,V)}function cs(w,k,H,V){const z=w.opaque,st=w.transmissive,mt=w.transparent;f.setupLightsView(H),it===!0&&nt.setGlobalState(x.clippingPlanes,H),V&&Tt.viewport(P.copy(V)),z.length>0&&Ps(z,k,H),st.length>0&&Ps(st,k,H),mt.length>0&&Ps(mt,k,H),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Fo(w,k,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new hn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?In:Nn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const st=f.state.transmissionRenderTarget[V.id],mt=V.viewport||P;st.setSize(mt.z,mt.w);const xt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(N),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Xt&&bt.render(H);const vt=x.toneMapping;x.toneMapping=Zn;const Ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),it===!0&&nt.setGlobalState(x.clippingPlanes,V),Ps(w,H,V),A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let _t=0,Zt=k.length;_t<Zt;_t++){const ne=k[_t],ae=ne.object,Ie=ne.geometry,jt=ne.material,yt=ne.group;if(jt.side===Oe&&ae.layers.test(V.layers)){const _n=jt.side;jt.side=De,jt.needsUpdate=!0,ko(ae,H,V,Ie,jt,yt),jt.side=_n,jt.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st))}x.setRenderTarget(xt),x.setClearColor(N,q),Ut!==void 0&&(V.viewport=Ut),x.toneMapping=vt}function Ps(w,k,H){const V=k.isScene===!0?k.overrideMaterial:null;for(let z=0,st=w.length;z<st;z++){const mt=w[z],xt=mt.object,vt=mt.geometry,Ut=V===null?mt.material:V,kt=mt.group;xt.layers.test(H.layers)&&ko(xt,k,H,vt,Ut,kt)}}function ko(w,k,H,V,z,st){w.onBeforeRender(x,k,H,V,z,st),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(x,k,H,V,w,st),z.transparent===!0&&z.side===Oe&&z.forceSinglePass===!1?(z.side=De,z.needsUpdate=!0,x.renderBufferDirect(H,k,V,z,w,st),z.side=$n,z.needsUpdate=!0,x.renderBufferDirect(H,k,V,z,w,st),z.side=Oe):x.renderBufferDirect(H,k,V,z,w,st),w.onAfterRender(x,k,H,V,z,st)}function Ls(w,k,H){k.isScene!==!0&&(k=se);const V=wt.get(w),z=f.state.lights,st=f.state.shadowsArray,mt=z.state.version,xt=Z.getParameters(w,z.state,st,k,H),vt=Z.getProgramCacheKey(xt);let Ut=V.programs;V.environment=w.isMeshStandardMaterial?k.environment:null,V.fog=k.fog,V.envMap=(w.isMeshStandardMaterial?G:S).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",It),Ut=new Map,V.programs=Ut);let kt=Ut.get(vt);if(kt!==void 0){if(V.currentProgram===kt&&V.lightsStateVersion===mt)return zo(w,xt),kt}else xt.uniforms=Z.getUniforms(w),w.onBeforeCompile(xt,x),kt=Z.acquireProgram(xt,vt),Ut.set(vt,kt),V.uniforms=xt.uniforms;const _t=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_t.clippingPlanes=nt.uniform),zo(w,xt),V.needsLights=Mh(w),V.lightsStateVersion=mt,V.needsLights&&(_t.ambientLightColor.value=z.state.ambient,_t.lightProbe.value=z.state.probe,_t.directionalLights.value=z.state.directional,_t.directionalLightShadows.value=z.state.directionalShadow,_t.spotLights.value=z.state.spot,_t.spotLightShadows.value=z.state.spotShadow,_t.rectAreaLights.value=z.state.rectArea,_t.ltc_1.value=z.state.rectAreaLTC1,_t.ltc_2.value=z.state.rectAreaLTC2,_t.pointLights.value=z.state.point,_t.pointLightShadows.value=z.state.pointShadow,_t.hemisphereLights.value=z.state.hemi,_t.directionalShadowMap.value=z.state.directionalShadowMap,_t.directionalShadowMatrix.value=z.state.directionalShadowMatrix,_t.spotShadowMap.value=z.state.spotShadowMap,_t.spotLightMatrix.value=z.state.spotLightMatrix,_t.spotLightMap.value=z.state.spotLightMap,_t.pointShadowMap.value=z.state.pointShadowMap,_t.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=kt,V.uniformsList=null,kt}function Oo(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=fr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function zo(w,k){const H=wt.get(w);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.batchingColor=k.batchingColor,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.instancingMorph=k.instancingMorph,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function vh(w,k,H,V,z){k.isScene!==!0&&(k=se),A.resetTextureUnits();const st=k.fog,mt=V.isMeshStandardMaterial?k.environment:null,xt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ns,vt=(V.isMeshStandardMaterial?G:S).get(V.envMap||mt),Ut=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),_t=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,ne=!!H.morphAttributes.color;let ae=Zn;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ae=x.toneMapping);const Ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,jt=Ie!==void 0?Ie.length:0,yt=wt.get(V),_n=f.state.lights;if(it===!0&&(gt===!0||w!==b)){const Ze=w===b&&V.id===y;nt.setState(V,w,Ze)}let $t=!1;V.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==_n.state.version||yt.outputColorSpace!==xt||z.isBatchedMesh&&yt.batching===!1||!z.isBatchedMesh&&yt.batching===!0||z.isBatchedMesh&&yt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&yt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&yt.instancing===!1||!z.isInstancedMesh&&yt.instancing===!0||z.isSkinnedMesh&&yt.skinning===!1||!z.isSkinnedMesh&&yt.skinning===!0||z.isInstancedMesh&&yt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&yt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&yt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&yt.instancingMorph===!1&&z.morphTexture!==null||yt.envMap!==vt||V.fog===!0&&yt.fog!==st||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==nt.numPlanes||yt.numIntersection!==nt.numIntersection)||yt.vertexAlphas!==Ut||yt.vertexTangents!==kt||yt.morphTargets!==_t||yt.morphNormals!==Zt||yt.morphColors!==ne||yt.toneMapping!==ae||yt.morphTargetsCount!==jt)&&($t=!0):($t=!0,yt.__version=V.version);let tn=yt.currentProgram;$t===!0&&(tn=Ls(V,k,z));let Si=!1,Be=!1,hs=!1;const oe=tn.getUniforms(),fn=yt.uniforms;if(Tt.useProgram(tn.program)&&(Si=!0,Be=!0,hs=!0),V.id!==y&&(y=V.id,Be=!0),Si||b!==w){Tt.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),su(at),ru(at),oe.setValue(O,"projectionMatrix",at)):oe.setValue(O,"projectionMatrix",w.projectionMatrix),oe.setValue(O,"viewMatrix",w.matrixWorldInverse);const Fn=oe.map.cameraPosition;Fn!==void 0&&Fn.setValue(O,Ct.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&oe.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&oe.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Be=!0,hs=!0)}if(z.isSkinnedMesh){oe.setOptional(O,z,"bindMatrix"),oe.setOptional(O,z,"bindMatrixInverse");const Ze=z.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),oe.setValue(O,"boneTexture",Ze.boneTexture,A))}z.isBatchedMesh&&(oe.setOptional(O,z,"batchingTexture"),oe.setValue(O,"batchingTexture",z._matricesTexture,A),oe.setOptional(O,z,"batchingIdTexture"),oe.setValue(O,"batchingIdTexture",z._indirectTexture,A),oe.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&oe.setValue(O,"batchingColorTexture",z._colorsTexture,A));const us=H.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&St.update(z,H,tn),(Be||yt.receiveShadow!==z.receiveShadow)&&(yt.receiveShadow=z.receiveShadow,oe.setValue(O,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(fn.envMap.value=vt,fn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&k.environment!==null&&(fn.envMapIntensity.value=k.environmentIntensity),Be&&(oe.setValue(O,"toneMappingExposure",x.toneMappingExposure),yt.needsLights&&_h(fn,hs),st&&V.fog===!0&&et.refreshFogUniforms(fn,st),et.refreshMaterialUniforms(fn,V,B,K,f.state.transmissionRenderTarget[w.id]),fr.upload(O,Oo(yt),fn,A)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(fr.upload(O,Oo(yt),fn,A),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&oe.setValue(O,"center",z.center),oe.setValue(O,"modelViewMatrix",z.modelViewMatrix),oe.setValue(O,"normalMatrix",z.normalMatrix),oe.setValue(O,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ze=V.uniformsGroups;for(let Fn=0,kn=Ze.length;Fn<kn;Fn++){const Bo=Ze[Fn];U.update(Bo,tn),U.bind(Bo,tn)}}return tn}function _h(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Mh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,k,H){wt.get(w.texture).__webglTexture=k,wt.get(w.depthTexture).__webglTexture=H;const V=wt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){const H=wt.get(w);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,H=0){R=w,E=k,T=H;let V=!0,z=null,st=!1,mt=!1;if(w){const vt=wt.get(w);if(vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(O.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(vt.__hasExternalTextures)A.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const _t=w.depthTexture;if(vt.__boundDepthTexture!==_t){if(_t!==null&&wt.has(_t)&&(w.width!==_t.image.width||w.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);const kt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[k])?z=kt[k][H]:z=kt[k],st=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?z=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?z=kt[H]:z=kt,P.copy(w.viewport),I.copy(w.scissor),L=w.scissorTest}else P.copy(ht).multiplyScalar(B).floor(),I.copy(At).multiplyScalar(B).floor(),L=Wt;if(Tt.bindFramebuffer(O.FRAMEBUFFER,z)&&V&&Tt.drawBuffers(w,z),Tt.viewport(P),Tt.scissor(I),Tt.setScissorTest(L),st){const vt=wt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,vt.__webglTexture,H)}else if(mt){const vt=wt.get(w.texture),Ut=k||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,H||0,Ut)}y=-1},this.readRenderTargetPixels=function(w,k,H,V,z,st,mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt){Tt.bindFramebuffer(O.FRAMEBUFFER,xt);try{const vt=w.texture,Ut=vt.format,kt=vt.type;if(!Vt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-V&&H>=0&&H<=w.height-z&&O.readPixels(k,H,V,z,Lt.convert(Ut),Lt.convert(kt),st)}finally{const vt=R!==null?wt.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(O.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,k,H,V,z,st,mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt){const vt=w.texture,Ut=vt.format,kt=vt.type;if(!Vt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-V&&H>=0&&H<=w.height-z){Tt.bindFramebuffer(O.FRAMEBUFFER,xt);const _t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.bufferData(O.PIXEL_PACK_BUFFER,st.byteLength,O.STREAM_READ),O.readPixels(k,H,V,z,Lt.convert(Ut),Lt.convert(kt),0);const Zt=R!==null?wt.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(O.FRAMEBUFFER,Zt);const ne=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await iu(O,ne,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,st),O.deleteBuffer(_t),O.deleteSync(ne),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,H=0){w.isTexture!==!0&&(Ms("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);const V=Math.pow(2,-H),z=Math.floor(w.image.width*V),st=Math.floor(w.image.height*V),mt=k!==null?k.x:0,xt=k!==null?k.y:0;A.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,mt,xt,z,st),Tt.unbindTexture()},this.copyTextureToTexture=function(w,k,H=null,V=null,z=0){w.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],k=arguments[2],z=arguments[3]||0,H=null);let st,mt,xt,vt,Ut,kt,_t,Zt,ne;const ae=w.isCompressedTexture?w.mipmaps[z]:w.image;H!==null?(st=H.max.x-H.min.x,mt=H.max.y-H.min.y,xt=H.isBox3?H.max.z-H.min.z:1,vt=H.min.x,Ut=H.min.y,kt=H.isBox3?H.min.z:0):(st=ae.width,mt=ae.height,xt=ae.depth||1,vt=0,Ut=0,kt=0),V!==null?(_t=V.x,Zt=V.y,ne=V.z):(_t=0,Zt=0,ne=0);const Ie=Lt.convert(k.format),jt=Lt.convert(k.type);let yt;k.isData3DTexture?(A.setTexture3D(k,0),yt=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),yt=O.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),yt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);const _n=O.getParameter(O.UNPACK_ROW_LENGTH),$t=O.getParameter(O.UNPACK_IMAGE_HEIGHT),tn=O.getParameter(O.UNPACK_SKIP_PIXELS),Si=O.getParameter(O.UNPACK_SKIP_ROWS),Be=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ae.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,vt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ut),O.pixelStorei(O.UNPACK_SKIP_IMAGES,kt);const hs=w.isDataArrayTexture||w.isData3DTexture,oe=k.isDataArrayTexture||k.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const fn=wt.get(w),us=wt.get(k),Ze=wt.get(fn.__renderTarget),Fn=wt.get(us.__renderTarget);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,Ze.__webglFramebuffer),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let kn=0;kn<xt;kn++)hs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,z,kt+kn),w.isDepthTexture?(oe&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(k).__webglTexture,z,ne+kn),O.blitFramebuffer(vt,Ut,st,mt,_t,Zt,st,mt,O.DEPTH_BUFFER_BIT,O.NEAREST)):oe?O.copyTexSubImage3D(yt,z,_t,Zt,ne+kn,vt,Ut,st,mt):O.copyTexSubImage2D(yt,z,_t,Zt,ne+kn,vt,Ut,st,mt);Tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else oe?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(yt,z,_t,Zt,ne,st,mt,xt,Ie,jt,ae.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(yt,z,_t,Zt,ne,st,mt,xt,Ie,ae.data):O.texSubImage3D(yt,z,_t,Zt,ne,st,mt,xt,Ie,jt,ae):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,_t,Zt,st,mt,Ie,jt,ae.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,_t,Zt,ae.width,ae.height,Ie,ae.data):O.texSubImage2D(O.TEXTURE_2D,z,_t,Zt,st,mt,Ie,jt,ae);O.pixelStorei(O.UNPACK_ROW_LENGTH,_n),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,$t),O.pixelStorei(O.UNPACK_SKIP_PIXELS,tn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Si),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Be),z===0&&k.generateMipmaps&&O.generateMipmap(yt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(w,k,H=null,V=null,z=0){return w.isTexture!==!0&&(Ms("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],k=arguments[3],z=arguments[4]||0),Ms('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,H,V,z)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,Tt.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class Ro{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=e}clone(){return new Ro(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class m0 extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class g0 extends Te{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ye,h=Ye,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui extends ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Oi=new te,Ol=new te,Qs=[],zl=new Mi,x0=new te,xs=new Qt,vs=new ss;class qn extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),zl.copy(t.boundingBox).applyMatrix4(Oi),this.boundingBox.union(zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Oi),vs.copy(t.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),t.ray.intersectsSphere(vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Oi),Ol.multiplyMatrices(n,Oi),xs.matrixWorld=Ol,xs.raycast(t,Qs);for(let a=0,o=Qs.length;a<o;a++){const l=Qs[a];l.instanceId=r,l.object=this,e.push(l)}Qs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new g0(new Float32Array(s*this.count),s,this.count,bo,vn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class eh extends bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bl=new te,ro=new Gc,tr=new ss,er=new F;class nh extends pe{constructor(t=new Me,e=new eh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(s),tr.radius+=r,t.ray.intersectsSphere(tr)===!1)return;Bl.copy(s).invert(),ro.copy(t.ray).applyMatrix4(Bl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=d,v=m;g<v;g++){const p=c.getX(g);er.fromBufferAttribute(u,p),Gl(er,p,l,s,t,e,this)}}else{const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=d,v=m;g<v;g++)er.fromBufferAttribute(u,g),Gl(er,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gl(i,t,e,n,s,r,a){const o=ro.distanceSqToPoint(i);if(o<e){const l=new F;ro.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ih extends Te{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jn extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],m=[];let g=0;const v=[],p=n/2;let f=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(m,2));function M(){const x=new F,C=new F;let E=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const y=[],b=R/r,P=b*(e-t)+t;for(let I=0;I<=s;I++){const L=I/s,N=L*l+o,q=Math.sin(N),D=Math.cos(N);C.x=P*q,C.y=-b*n+p,C.z=P*D,u.push(C.x,C.y,C.z),x.set(q,T,D).normalize(),d.push(x.x,x.y,x.z),m.push(L,1-b),y.push(g++)}v.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const b=v[y][R],P=v[y+1][R],I=v[y+1][R+1],L=v[y][R+1];(t>0||y!==0)&&(h.push(b,P,L),E+=3),(e>0||y!==r-1)&&(h.push(P,I,L),E+=3)}c.addGroup(f,E,0),f+=E}function _(x){const C=g,E=new Pt,T=new F;let R=0;const y=x===!0?t:e,b=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*b,0),d.push(0,b,0),m.push(.5,.5),g++;const P=g;for(let I=0;I<=s;I++){const N=I/s*l+o,q=Math.cos(N),D=Math.sin(N);T.x=y*D,T.y=p*b,T.z=y*q,u.push(T.x,T.y,T.z),d.push(0,b,0),E.x=q*.5+.5,E.y=D*.5*b+.5,m.push(E.x,E.y),g++}for(let I=0;I<s;I++){const L=C+I,N=P+I;x===!0?h.push(N,N+1,L):h.push(N+1,N,L),R+=3}c.addGroup(f,R,x===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ji extends jn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Po extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new F,x=new F,C=new F;for(let E=0;E<e.length;E+=3)m(e[E+0],_),m(e[E+1],x),m(e[E+2],C),l(_,x,C,M)}function l(M,_,x,C){const E=C+1,T=[];for(let R=0;R<=E;R++){T[R]=[];const y=M.clone().lerp(x,R/E),b=_.clone().lerp(x,R/E),P=E-R;for(let I=0;I<=P;I++)I===0&&R===E?T[R][I]=y:T[R][I]=y.clone().lerp(b,I/P)}for(let R=0;R<E;R++)for(let y=0;y<2*(E-R)-1;y++){const b=Math.floor(y/2);y%2===0?(d(T[R][b+1]),d(T[R+1][b]),d(T[R][b])):(d(T[R][b+1]),d(T[R+1][b+1]),d(T[R+1][b]))}}function c(M){const _=new F;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(M),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const M=new F;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const x=p(M)/2/Math.PI+.5,C=f(M)/Math.PI+.5;a.push(x,1-C)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const _=a[M+0],x=a[M+2],C=a[M+4],E=Math.max(_,x,C),T=Math.min(_,x,C);E>.9&&T<.1&&(_<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function m(M,_){const x=M*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const M=new F,_=new F,x=new F,C=new F,E=new Pt,T=new Pt,R=new Pt;for(let y=0,b=0;y<r.length;y+=9,b+=6){M.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),E.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),C.copy(M).add(_).add(x).divideScalar(3);const P=p(C);v(E,b+0,M,P),v(T,b+2,_,P),v(R,b+4,x,P)}}function v(M,_,x,C){C<0&&M.x===1&&(a[_]=M.x-1),x.x===0&&x.z===0&&(a[_]=C/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.vertices,t.indices,t.radius,t.details)}}class Qi extends Po{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qi(t.radius,t.detail)}}class Lo extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,d=new F,m=[],g=[],v=[],p=[];for(let f=0;f<=n;f++){const M=[],_=f/n;let x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const E=C/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(E+x,1-_),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const _=h[f][M+1],x=h[f][M],C=h[f+1][M],E=h[f+1][M+1];(f!==0||a>0)&&m.push(_,x,E),(f!==n-1||l<Math.PI)&&m.push(x,C,E)}this.setIndex(m),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mr extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new F,u=new F,d=new F;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*r,p=m/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,f=(s+1)*(m-1)+g,M=(s+1)*m+g;a.push(v,p,M),a.push(p,f,M)}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class v0 extends be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Cn extends bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rn extends bi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Do extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _0 extends Do{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const na=new te,Hl=new F,Vl=new F;class sh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hl),Vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vl),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class M0 extends sh{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=vr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class b0 extends Do{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new M0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class y0 extends sh{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class S0 extends Do{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new y0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class w0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Wl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mo);class E0{fixedDt;maxFrameTime=.1;acc=0;last=0;raf=0;running=!1;onStep=()=>{};onRender=()=>{};stats={fps:60,frameMs:0,stepMs:0,renderMs:0,stepsThisFrame:0};fpsEma=60;fpsTimer=0;fpsFrames=0;onFps=()=>{};constructor(t=1/120){this.fixedDt=t,this.tick=this.tick.bind(this)}start(){this.running||(this.running=!0,this.last=performance.now(),this.raf=requestAnimationFrame(this.tick))}stop(){this.running=!1,cancelAnimationFrame(this.raf)}tick(t){if(!this.running)return;const e=performance.now();let n=(t-this.last)/1e3;this.last=t,n>this.maxFrameTime&&(n=this.maxFrameTime);const s=performance.now();this.acc+=n;let r=0;for(;this.acc>=this.fixedDt;)if(this.onStep(this.fixedDt),this.acc-=this.fixedDt,r++,r>12){this.acc=0;break}const a=performance.now();this.onRender(n);const o=performance.now(),l=performance.now()-e;this.fpsEma=this.fpsEma*.9+1/Math.max(n,1e-4)*.1,this.fpsFrames++,this.fpsTimer+=n,this.fpsTimer>=1&&(this.onFps(this.fpsFrames/this.fpsTimer),this.fpsTimer=0,this.fpsFrames=0),this.stats.fps=this.fpsEma,this.stats.frameMs=l,this.stats.stepMs=this.stats.stepMs*.9+(a-s)*.1,this.stats.renderMs=this.stats.renderMs*.9+(o-a)*.1,this.stats.stepsThisFrame=r,this.raf=requestAnimationFrame(this.tick)}}const Xe=Math.PI*2;function rt(i,t,e){return i<t?t:i>e?e:i}function Bt(i,t,e){return i+(t-i)*e}function ke(i,t,e){const n=rt((e-i)/(t-i),0,1);return n*n*(3-2*n)}function ue(i,t,e,n){return Bt(i,t,1-Math.exp(-e*n))}function T0(i,t){return(i%t+t)%t}function ln(i,t,e=0){let n=(i|0)*374761393+(t|0)*668265263+(e|0)*1274126177;return n=(n^n>>>13)>>>0,n=n*1274126177>>>0,((n^n>>>16)>>>0)/4294967296}function Cs(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Xl(i,t){let e=T0(i-t+Math.PI,Xe)-Math.PI;return e===Math.PI&&(e=Math.PI),e}function gi(i){if(!isFinite(i)||i<=0)return"--:--.--";const t=Math.floor(i/60),e=Math.floor(i%60),n=Math.floor(i*100%100);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(2,"0")}`}class A0{constructor(t){this.settings=t;const e=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);window.addEventListener("keydown",n=>{n.repeat||(this.keys.add(n.code),this.syncKeyAxes(),(e.has(n.code)||Object.values(this.settings.binds).includes(n.code))&&n.preventDefault())}),window.addEventListener("keyup",n=>{this.keys.delete(n.code),this.syncKeyAxes()}),window.addEventListener("blur",()=>{this.keys.clear(),this.syncKeyAxes()}),window.addEventListener("gamepadconnected",n=>{this.gamepadIndex=n.gamepad.index}),window.addEventListener("gamepaddisconnected",()=>{this.gamepadIndex=-1})}state=C0();keys=new Set;prevShiftUp=!1;prevShiftDown=!1;prevCam=!1;prevReset=!1;prevPhoto=!1;gamepadIndex=-1;touch={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1,lookX:0,lookY:0,zoom:1,shiftUp:!1,shiftDown:!1,camNext:!1,reset:!1,photo:!1};mLookX=0;mLookY=0;mZoom=1;tiltGamma=0;freeCamActive=!1;keyThrottle=0;keyBrake=0;keySteer=0;syncKeyAxes(){const t=this.keys,e=this.settings.binds,n=t.has(e.throttle)||t.has("ArrowUp"),s=t.has(e.brake)||t.has("ArrowDown"),r=t.has(e.left)||t.has("ArrowLeft"),a=t.has(e.right)||t.has("ArrowRight");this.keyThrottle=n?1:0,this.keyBrake=s?1:0,this.keySteer=(r?-1:0)+(a?1:0)}touchState(){return this.touch}mouseLook(t,e){this.mLookX+=t,this.mLookY+=e}wheelZoom(t){this.mZoom*=t}poll(t,e){const n=this.state,s=this.settings.binds;let r=this.keyThrottle,a=this.keyBrake,o=this.keySteer;const l=this.keys.has(s.handbrake);e=e||this.freeCamActive;const c=e&&(this.keys.has(s.throttle)||this.keys.has("ArrowUp")),h=e&&(this.keys.has(s.brake)||this.keys.has("ArrowDown")),u=e&&this.keys.has(s.left),d=e&&this.keys.has(s.right),m=e&&(this.keys.has(s.shiftUp)||this.keys.has("ShiftLeft")),g=e&&(this.keys.has(s.shiftDown)||this.keys.has("ControlLeft"));let v=!1,p=!1,f=!1,M=!1,_=!1,x=!1,C=!1;const E=this.gamepadIndex>=0?navigator.getGamepads()[this.gamepadIndex]:null;if(E){const L=E.axes,N=tt=>Math.abs(tt)<.12?0:tt,q=N(L[0]??0);Math.abs(q)>.01&&(o=ql(q));const D=E.buttons[7]?.value??0,K=E.buttons[6]?.value??0;D>.02&&(r=Math.max(r,D)),K>.02&&(a=Math.max(a,K)),x=!!E.buttons[1]?.pressed,v=!!E.buttons[5]?.pressed,p=!!E.buttons[4]?.pressed,f=!!E.buttons[3]?.pressed,M=!!E.buttons[2]?.pressed,_=!!E.buttons[8]?.pressed,C=!!E.buttons[0]?.pressed;const B=N(L[2]??0),Q=N(L[3]??0);Math.abs(B)>.05&&(n.lookX+=B*2.6*t),Math.abs(Q)>.05&&(n.lookY+=Q*2*t*(this.settings.invertLookY?-1:1))}const T=this.touch;if(T.throttle>0&&(r=Math.max(r,T.throttle)),T.brake>0&&(a=Math.max(a,T.brake)),Math.abs(T.steer)>.001&&(o=T.steer),this.settings.steerScheme==="tilt"&&this.tiltGamma!==0){const L=rt(this.tiltGamma/(28/this.settings.tiltSens),-1,1);Math.abs(L)>.02&&(o=ql(L))}const R=this.keys.has(s.shiftUp)||T.shiftUp||v,y=this.keys.has(s.shiftDown)||T.shiftDown||p,b=this.keys.has(s.camera)||T.camNext||f,P=this.keys.has(s.reset)||T.reset||M,I=this.keys.has(s.photo)||T.photo||_;return n.throttle=r,n.brake=a,n.steer=o,n.handbrake=l||T.handbrake||x,n.clutchKick=this.keys.has(s.clutch)&&r>.5,n.shiftUp=R&&!this.prevShiftUp,n.shiftDown=y&&!this.prevShiftDown,n.camNext=b&&!this.prevCam,n.reset=P&&!this.prevReset,n.photo=I&&!this.prevPhoto,n.horn=this.keys.has(s.horn)||C||T.horn,n.lookX+=this.mLookX+T.lookX,n.lookY+=(this.mLookY+T.lookY)*(this.settings.invertLookY?-1:1),n.zoom=T.zoom*this.mZoom,n.flyF=c?1:0,n.flyB=h?1:0,n.flyL=u?1:0,n.flyR=d?1:0,n.flyUp=m?1:0,n.flyDown=g?1:0,this.prevShiftUp=R,this.prevShiftDown=y,this.prevCam=b,this.prevReset=P,this.prevPhoto=I,n}endFrame(){const t=this.state;t.lookX=0,t.lookY=0,t.zoom=1,this.mLookX=0,this.mLookY=0,this.mZoom=1,this.touch.lookX=0,this.touch.lookY=0,this.touch.zoom=1}}function ql(i){return Math.sign(i)*(Math.exp(.42*Math.abs(i))-1)/(Math.exp(.42)-1)}function C0(){return{throttle:0,brake:0,steer:0,handbrake:!1,clutchKick:!1,shiftUp:!1,shiftDown:!1,lookX:0,lookY:0,zoom:1,camNext:!1,flyF:0,flyB:0,flyL:0,flyR:0,flyUp:0,flyDown:0,reset:!1,photo:!1,horn:!1}}const Yl={throttle:"THROTTLE",brake:"BRAKE",left:"STEER LEFT",right:"STEER RIGHT",handbrake:"HANDBRAKE",clutch:"CLUTCH KICK",shiftUp:"GEAR UP",shiftDown:"GEAR DOWN",camera:"CAMERA",reset:"RESET CAR",photo:"PHOTO MODE",horn:"HORN"},Je={preset:"medium",renderScale:1,dynamicRes:!0,materials:1,shadows:1,fogDistance:900,terrainLod:1,vegetation:.6,particles:.7,skidMarks:1,bloom:!0,vignette:!0,grain:!1,fxaa:!0,dayTime:9.5,dayCycle:!0,fov:72,fovBoost:!0,camShake:!0,steerScheme:"buttons",tiltSens:1.4,steerSens:1,assist:1,invertLookY:!1,volMaster:.8,volEngine:.7,volTires:.8,volWind:.6,units:"kmh",showFps:!0,showTelemetry:!1,autoGear:!0,traffic:.55,weatherMode:"auto",autoSteer:!1,autoSpeed:!1,cruiseSpeed:80,tuneTireGrip:1,tuneSpringF:1,tuneSpringR:1,tuneARB:1,tuneDiffLock:.45,tuneBrakeBias:.65,tuneSteerMax:34,tuneSteerSpeedSens:.55,tunePower:1,tuneAWD:!1,paint:"#e8542f",binds:{throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",handbrake:"Space",clutch:"ShiftLeft",shiftUp:"KeyE",shiftDown:"KeyQ",camera:"KeyC",reset:"KeyR",photo:"KeyP",horn:"KeyH"}},rh={off:{renderScale:.65,materials:0,shadows:0,fogDistance:420,terrainLod:0,vegetation:0,particles:.25,skidMarks:1,bloom:!1,vignette:!1,grain:!1,fxaa:!1,dynamicRes:!0},low:{renderScale:.75,materials:0,shadows:1,fogDistance:600,terrainLod:0,vegetation:.3,particles:.5,skidMarks:1,bloom:!1,vignette:!0,grain:!1,fxaa:!0,dynamicRes:!0},medium:{renderScale:1,materials:1,shadows:1,fogDistance:900,terrainLod:1,vegetation:.6,particles:.7,skidMarks:1,bloom:!0,vignette:!0,grain:!1,fxaa:!0,dynamicRes:!0},high:{renderScale:1,materials:2,shadows:2,fogDistance:1400,terrainLod:1,vegetation:.85,particles:.9,skidMarks:2,bloom:!0,vignette:!0,grain:!0,fxaa:!0,dynamicRes:!1},ultra:{renderScale:1.5,materials:2,shadows:3,fogDistance:2200,terrainLod:2,vegetation:1,particles:1,skidMarks:2,bloom:!0,vignette:!0,grain:!0,fxaa:!0,dynamicRes:!1}},Kl=[24,34,48],R0=["renderScale","materials","shadows","fogDistance","terrainLod","vegetation","particles","skidMarks","bloom","vignette","grain","fxaa","dynamicRes"];function Io(){return typeof window>"u"?!1:"ontouchstart"in window||navigator.maxTouchPoints>0}function ah(){const i={...Je},t=navigator.deviceMemory??8,e=navigator.hardwareConcurrency??8;return(Io()||e<=4||t<=4)&&(Object.assign(i,rh.off,{preset:"off",steerScheme:"buttons"}),i.fov=78,i.traffic=.3),i}const oh="webdrifter.settings.v1";class P0{data;onChange=[];constructor(){this.data=L0()}set(t,e){this.data[t]!==e&&(this.data[t]=e,R0.includes(t)&&(this.data.preset="custom"),this.persist(),this.onChange.forEach(n=>n(this.data,t)))}applyPreset(t){Object.assign(this.data,rh[t],{preset:t}),this.persist(),this.onChange.forEach(e=>e(this.data,"preset"))}replace(t){Object.assign(this.data,t),this.persist(),this.onChange.forEach(e=>e(this.data,null))}persist(){try{localStorage.setItem(oh,JSON.stringify(this.data))}catch{}}}function L0(){const i=ah();try{const t=localStorage.getItem(oh);if(!t)return i;const e=JSON.parse(t),n={...i};for(const s of Object.keys(i))e[s]!==void 0&&(n[s]=e[s]);return n.binds={...Je.binds,...e.binds??{}},n}catch{return i}}const Ee={vw:1,vh:1,rotated:!1};let Yn=null,ia=!1;function D0(){Yn=document.getElementById("app"),Zl();const i=()=>{ia||(ia=!0,requestAnimationFrame(()=>{ia=!1,Zl()}))};window.addEventListener("resize",i),window.addEventListener("orientationchange",i),window.visualViewport?.addEventListener("resize",i)}function Zl(){const i=window.innerWidth,t=window.innerHeight,e=t>i,n=Ee.rotated;Ee.rotated=e,Ee.vw=e?t:i,Ee.vh=e?i:t,Yn&&(e?(Yn.style.width=`${t}px`,Yn.style.height=`${i}px`,Yn.style.transform="translate(-50%,-50%) rotate(90deg)"):(Yn.style.width=`${i}px`,Yn.style.height=`${t}px`,Yn.style.transform="translate(-50%,-50%) rotate(0deg)"));const s=document.documentElement.style;e?(s.setProperty("--safe-l","env(safe-area-inset-top, 0px)"),s.setProperty("--safe-r","env(safe-area-inset-bottom, 0px)"),s.setProperty("--safe-t","env(safe-area-inset-right, 0px)"),s.setProperty("--safe-b","env(safe-area-inset-left, 0px)")):(s.removeProperty("--safe-l"),s.removeProperty("--safe-r"),s.removeProperty("--safe-t"),s.removeProperty("--safe-b")),document.body.classList.toggle("wd-small",Ee.vh<=400),n!==Ee.rotated&&window.dispatchEvent(new CustomEvent("wd-orient",{detail:{...Ee}}))}function sa(i,t){const e=window.innerWidth,n=window.innerHeight;if(!Ee.rotated)return{x:i,y:t};const s=i-e/2,r=t-n/2;return{x:Ee.vw/2+r,y:Ee.vh/2-s}}function I0(i){const t=i.getBoundingClientRect();return Ee.rotated?{x:t.top,y:window.innerWidth-t.right,w:t.height,h:t.width}:{x:t.left,y:t.top,w:t.width,h:t.height}}const ra=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],U0=.5*(Math.sqrt(3)-1),_s=(3-Math.sqrt(3))/6;class cn{perm;constructor(t=1337){const e=Cs(t),n=new Uint8Array(256);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){const r=e()*(s+1)|0,a=n[s];n[s]=n[r],n[r]=a}this.perm=new Uint8Array(512);for(let s=0;s<512;s++)this.perm[s]=n[s&255]}noise(t,e){const n=this.perm,s=(t+e)*U0,r=Math.floor(t+s),a=Math.floor(e+s),o=(r+a)*_s,l=t-(r-o),c=e-(a-o),h=l>c?1:0,u=l>c?0:1,d=l-h+_s,m=c-u+_s,g=l-1+2*_s,v=c-1+2*_s,p=r&255,f=a&255;let M=0,_=.5-l*l-c*c;if(_>0){const E=ra[n[p+n[f]]&7];_*=_,M+=_*_*(E[0]*l+E[1]*c)}let x=.5-d*d-m*m;if(x>0){const E=ra[n[p+h+n[f+u]]&7];x*=x,M+=x*x*(E[0]*d+E[1]*m)}let C=.5-g*g-v*v;if(C>0){const E=ra[n[p+1+n[f+1]]&7];C*=C,M+=C*C*(E[0]*g+E[1]*v)}return 70*M}fbm(t,e,n=4,s=2,r=.5,a=1){let o=1,l=0,c=0;for(let h=0;h<n;h++)l+=o*this.noise(t*a,e*a),c+=o,o*=r,a*=s;return l/c}ridged(t,e,n=4,s=1){let r=1,a=0,o=0;for(let l=0;l<n;l++){const c=1-Math.abs(this.noise(t*s,e*s));a+=r*c*c,o+=r,r*=.5,s*=2.05}return a/o}}const rn=64;class Ss{segs=[];hash=new Map;cellSize=rn;static key(t,e){return(t&65535)*65536+(e&65535)}addPolyline(t){const e=t.pts.length/3;let n=0;const s=[];for(let r=0;r<e-1;r++){const a=t.pts[r*3],o=t.pts[r*3+1],l=t.pts[r*3+2],c=t.pts[(r+1)*3],h=t.pts[(r+1)*3+1],u=t.pts[(r+1)*3+2],d=Math.hypot(c-a,u-l);s.push({ax:a,ay:o,az:l,bx:c,by:h,bz:u,w:t.width,cum:n}),n+=d}this.addSegs(s)}addSegs(t){for(let e=0;e<t.length;e++){const n=t[e],s=this.segs.length+e,r=Math.floor(Math.min(n.ax,n.bx)/rn),a=Math.floor(Math.max(n.ax,n.bx)/rn),o=Math.floor(Math.min(n.az,n.bz)/rn),l=Math.floor(Math.max(n.az,n.bz)/rn);for(let c=r;c<=a;c++)for(let h=o;h<=l;h++){const u=Ss.key(c,h);let d=this.hash.get(u);d||(d=[],this.hash.set(u,d)),d.push(s)}}for(let e=0;e<t.length;e++)this.segs.push(t[e])}packRange(t,e){const n=Math.max(0,t),s=Math.min(this.segs.length,e),r=new Float32Array((s-n)*8);for(let a=n;a<s;a++){const o=this.segs[a],l=(a-n)*8;r[l]=o.ax,r[l+1]=o.ay,r[l+2]=o.az,r[l+3]=o.bx,r[l+4]=o.by,r[l+5]=o.bz,r[l+6]=o.w,r[l+7]=o.cum}return r}packAll(){return this.packRange(0,this.segs.length)}addPackedSegs(t){const e=[];for(let n=0;n<t.length;n+=8)e.push({ax:t[n],ay:t[n+1],az:t[n+2],bx:t[n+3],by:t[n+4],bz:t[n+5],w:t[n+6],cum:t[n+7]});this.addSegs(e)}query(t,e){const n=Math.floor(t/rn),s=Math.floor(e/rn);let r=1/0,a=0,o=0,l=-1,c=0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){const d=this.hash.get(Ss.key(n+h,s+u));if(d)for(let m=0;m<d.length;m++){const g=d[m],v=this.segs[g],p=v.bx-v.ax,f=v.bz-v.az,M=p*p+f*f;let _=M>0?((t-v.ax)*p+(e-v.az)*f)/M:0;_=rt(_,0,1);const x=v.ax+p*_,C=v.az+f*_,E=Math.hypot(t-x,e-C);E<r&&(r=E,a=v.ay+(v.by-v.ay)*_,o=_,l=g,c=v.cum+Math.sqrt(M)*_)}}return[r,a,o,l,c]}headingNear(t,e){const[,,,n]=this.query(t,e);if(n<0)return 0;const s=this.segs[n];return Math.atan2(s.bz-s.az,s.bx-s.ax)}collectNear(t,e,n,s){const r=new Set,a=Math.floor((t-n)/rn),o=Math.floor((t+n)/rn),l=Math.floor((e-n)/rn),c=Math.floor((e+n)/rn);for(let h=a;h<=o;h++)for(let u=l;u<=c;u++){const d=this.hash.get(Ss.key(h,u));if(d)for(const m of d){if(r.has(m))continue;r.add(m);const g=this.segs[m];Math.max(g.ax,g.bx)<t-n||Math.min(g.ax,g.bx)>t+n||Math.max(g.az,g.bz)<e-n||Math.min(g.az,g.bz)>e+n||s.push(g.ax,g.ay,g.az,g.bx,g.by,g.bz,g.w,g.cum)}}}}const Ne=7,jl=.42,N0=.1,F0=.045,nr=.034,k0=1.5,O0=.5,z0=.25,aa=1300,oa=150;class B0{constructor(t,e,n=.35){this.seed=t,this.terrain=e,this.baseHeading=n,this.nA=new cn(t+401),this.nB=new cn(t+402),this.nC=new cn(t+403),this.px.push(0);const s=e(0,0);this.py.push(s),this.emaY=s,this.pz.push(0),this.hd.push(this.baseHeading)}px=[];py=[];pz=[];hd=[];emaY=0;nA;nB;nC;hpCache=new Map;flushed=0;get nodeCount(){return this.px.length}get length(){return(this.px.length-1)*Ne}hairpinSlot(t){let e=this.hpCache.get(t);return e===void 0&&(e=ln(t,17,this.seed)<.42?{s:t*aa+ln(t,29,this.seed)*(aa-oa),dir:ln(t,43,this.seed)<.5?-1:1,amp:1.9+ln(t,61,this.seed)*.7}:null,this.hpCache.set(t,e)),e}headingFn(t){let e=this.baseHeading+this.nB.fbm(t*33e-5,3.7,3,2,.5)*k0+this.nA.fbm(t*.0011,9.2,3,2,.5)*O0+this.nC.fbm(t*.0031,21.4,2,2,.5)*z0;const n=Math.floor(t/aa);for(const s of[n,n+1]){const r=this.hairpinSlot(s);if(r&&t>=r.s&&t<=r.s+oa){const a=(t-r.s)/oa;e+=r.dir*r.amp*(1-Math.cos(2*Math.PI*a))/2}}return e}curvAt(t){return rt(la(this.headingFn(t)-this.headingFn(t-Ne)),-nr*Ne,nr*Ne)/Ne}ensure(t){for(;this.length<t;)this.grow()}grow(){const t=this.px.length,e=(t-1)*Ne,n=rt(la(this.headingFn(e)-this.hd[t-1]),-nr*Ne,nr*Ne),s=this.hd[t-1]+n,r=this.px[t-1]+Math.cos(s)*Ne,a=this.pz[t-1]+Math.sin(s)*Ne,o=this.terrain(r,a);this.emaY+=(o-this.emaY)*F0;const l=rt((this.emaY-this.py[t-1])*N0,-jl,jl);this.px.push(r),this.py.push(this.py[t-1]+l),this.pz.push(a),this.hd.push(s)}packedNew(){const t=this.px.length;if(t-1<=this.flushed)return null;const e=this.flushed,n=t-1-e,s=new Float32Array(n*8);for(let r=e;r<t-1;r++){const a=(r-e)*8;s[a]=this.px[r],s[a+1]=this.py[r],s[a+2]=this.pz[r],s[a+3]=this.px[r+1],s[a+4]=this.py[r+1],s[a+5]=this.pz[r+1],s[a+6]=12.8,s[a+7]=r*Ne}return this.flushed=t-1,s}pointAt(t){const e=rt(t/Ne,0,this.px.length-1.0001),n=Math.floor(e),s=e-n,r=this.px[n]+(this.px[n+1]-this.px[n])*s,a=this.py[n]+(this.py[n+1]-this.py[n])*s,o=this.pz[n]+(this.pz[n+1]-this.pz[n])*s,l=this.hd[n]+la(this.hd[n+1]-this.hd[n])*s;return{x:r,y:a,z:o,heading:l}}curvMaxAhead(t,e){let n=0;const s=Math.min(t+e,this.length);for(let r=8;r<=e;r+=12){const a=t+r;if(a>s)break;n=Math.max(n,Math.abs(this.curvAt(a)))}return n}minDistGlobal(t,e,n=4){let s=1/0;for(let r=0;r<this.px.length;r+=n){const a=t-this.px[r],o=e-this.pz[r],l=a*a+o*o;l<s&&(s=l)}return Math.sqrt(s)}nearest(t,e,n=0){const s=this.px.length;let r=0,a=1/0;const o=(g,v,p=1)=>{for(let f=Math.max(0,g);f<=Math.min(s-1,v);f+=p){const M=t-this.px[f],_=e-this.pz[f],x=M*M+_*_;x<a&&(a=x,r=f)}};o(n-90,n+90),a>676&&s>8&&(a=1/0,o(0,s-1,8),o(r-8,r+8));let l=Math.max(0,Math.min(r,s-2)),c=0,h=1/0,u=0,d=0,m=0;for(const g of[r-1,r]){if(g<0||g>=s-1)continue;const v=this.px[g],p=this.pz[g],f=this.px[g+1]-v,M=this.pz[g+1]-p,_=f*f+M*M||1,x=rt(((t-v)*f+(e-p)*M)/_,0,1),C=v+f*x,E=p+M*x,T=Math.hypot(t-C,e-E);T<h&&(h=T,l=g,c=x,u=C,m=E,d=this.py[g]+(this.py[g+1]-this.py[g])*x)}return{i:l,t:c,x:u,y:d,z:m,dist:h,s:l*Ne+c*Ne,heading:this.hd[l]}}}function la(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}const Le=[{kind:"skidpad",name:"skidpad",x:220,z:1050,r:175,hw:0,hh:0,rot:0,elev:0,label:"SKIDPAD"},{kind:"gymkhana",name:"gymkhana",x:-1150,z:1750,r:150,hw:0,hh:0,rot:0,elev:0,label:"GYMKHANA"},{kind:"airport",name:"airport",x:-2600,z:-1500,r:0,hw:620,hh:75,rot:.35,elev:0,label:"AIRPORT STRIP"},{kind:"circuit",name:"circuit",x:1500,z:-2400,r:640,hw:0,hh:0,rot:0,elev:0,label:"DRIFT CIRCUIT"},{kind:"figure8",name:"figure8",x:3400,z:900,r:300,hw:0,hh:0,rot:0,elev:0,label:"FIGURE-8"}],G0=[{idx:0,s:900,lat:260},{idx:1,s:2200,lat:-240},{idx:2,s:3800,lat:270},{idx:3,s:5600,lat:-830},{idx:4,s:7400,lat:570}],H0=3200;function V0(i){for(const t of G0){const e=Le[t.idx],s=(e.kind==="airport"?e.hh:e.r*(e.kind==="circuit"?1.22:1))+(e.kind==="circuit"||e.kind==="figure8"?55:95);let r=t.s,a=0,o=0,l=0;for(let c=0;c<90;c++){i.ensure(r+H0);const h=i.pointAt(r),u=-Math.sin(h.heading),d=Math.cos(h.heading),m=h.x+u*t.lat,g=h.z+d*t.lat;if(a=m,o=g,l=h.heading,i.minDistGlobal(m,g,3)>=s)break;r+=170}e.x=a,e.z=o,e.kind==="airport"&&(e.rot=l)}}function W0(i,t,e){switch(i.kind){case"skidpad":case"gymkhana":return Math.hypot(t-i.x,e-i.z)-i.r;case"airport":{const n=t-i.x,s=e-i.z,r=Math.cos(-i.rot),a=Math.sin(-i.rot),o=n*r-s*a,l=n*a+s*r,c=Math.max(Math.abs(o)-i.hw,0),h=Math.max(Math.abs(l)-i.hh,0);return Math.hypot(c,h)}case"circuit":case"figure8":return 1/0}}function $l(i,t,e,n,s,r,a){const o=e.length,l=[];for(let u=0;u<o;u++){const d=e[(u-1+o)%o],m=e[u],g=e[(u+1)%o],v=e[(u+2)%o],p=14;for(let f=0;f<p;f++){const M=f/p,_=M*M,x=_*M,C=.5*(2*m[0]+(-d[0]+g[0])*M+(2*d[0]-5*m[0]+4*g[0]-v[0])*_+(-d[0]+3*m[0]-3*g[0]+v[0])*x),E=.5*(2*m[1]+(-d[1]+g[1])*M+(2*d[1]-5*m[1]+4*g[1]-v[1])*_+(-d[1]+3*m[1]-3*g[1]+v[1])*x);l.push(C,n(C,E),E)}}const c={pts:new Float32Array(l),width:s,kind:r},h=c.pts.length/3;for(let u=0;u<3;u++){const d=new Float32Array(h);for(let m=0;m<h;m++){let g=0;for(let v=-2;v<=2;v++)g+=c.pts[(m+v+h)%h*3+1];d[m]=g/5}for(let m=0;m<h;m++)c.pts[m*3+1]=d[m]}return c}function X0(i,t,e=55){for(const n of Le){if(n.kind==="circuit"||n.kind==="figure8")continue;let s=0,r=0;for(let a=0;a<12;a++){const o=a/12*Xe,l=n.kind==="airport"?n.hw*.6:n.r*.55;s+=t(n.x+Math.cos(o)*l,n.z+Math.sin(o)*l),r++}n.elev=s/r}{const n=Le[3],s=Cs(e+3),r=[];for(let a=0;a<14;a++){const o=a/14*Xe,l=n.r*(.72+s()*.5);r.push([n.x+Math.cos(o)*l,n.z+Math.sin(o)*l*.82])}i.addPolyline($l(n.x,n.z,r,t,13,2))}{const n=Le[4],s=(r,a,o)=>{const l=[];for(let c=0;c<10;c++){const h=c/10*Xe;l.push([n.x+r+Math.cos(h)*n.r,n.z+a+Math.sin(h)*n.r*.9])}i.addPolyline($l(n.x+r,n.z+a,l,t,12,4))};s(-n.r*.62,0),s(n.r*.62,0)}{const n=Le[2],s=Math.cos(n.rot),r=Math.sin(n.rot),a=n.hw,o=n.x-s*a,l=n.z-r*a,c=n.x+s*a,h=n.z+r*a,u=new Float32Array(6);u[0]=o,u[1]=n.elev,u[2]=l,u[3]=c,u[4]=n.elev,u[5]=h,i.addPolyline({pts:u,width:n.hh*2,kind:3})}}function q0(i=91){const t=[],e=[],n=Cs(i),s=Le[1];{for(let r=0;r<7;r++){const a=s.x-110+r*26,o=r%2===0?-1:1;t.push(a,s.z+o*16)}for(const[r,a,o]of[[52,-34,34],[-48,40,30]])for(let l=0;l<12;l++){const c=l/12*Xe;t.push(s.x+r+Math.cos(c)*o,s.z+a+Math.sin(c)*o)}for(let r=0;r<4;r++){const a=r/4*Xe+.4;t.push(s.x-30+Math.cos(a)*22,s.z-90+Math.sin(a)*22)}for(let r=0;r<18;r++)t.push(s.x+(n()-.5)*240,s.z+(n()-.5)*240)}{const r=Le[3],a=[],o=Cs(i+7);for(let l=0;l<14;l++){const c=l/14*Xe,h=r.r*(.72+o()*.5);a.push([r.x+Math.cos(c)*h,r.z+Math.sin(c)*h*.82])}for(let l=0;l<a.length;l++){const c=a[l],h=a[(l+1)%a.length],u=h[0]-c[0],d=h[1]-c[1],m=Math.hypot(u,d),g=Math.ceil(m/11),v=Math.atan2(d,u);for(let p=0;p<g;p++){const f=p/g,M=c[0]+u*f,_=c[1]+d*f,x=M-Math.sin(v)*8.5,C=_+Math.cos(v)*8.5;e.push(x,C,v);const E=M+Math.sin(v)*8.5,T=_-Math.cos(v)*8.5;e.push(E,T,v),p===0&&t.push(M,_)}}}return{cones:new Float32Array(t),barriers:new Float32Array(e)}}function Y0(i,t,e){let n=0,s=0;for(const r of Le){if(r.kind==="circuit"||r.kind==="figure8")continue;const a=W0(r,i,t),o=1-ke(0,55,a);o>n&&(n=o,s=r.elev)}return[n,s]}const lh=0,ch=1,ao=2,pr=3,K0=6.4;function Nt(i){return i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)}function Z0(i=77){const t=new cn(i),e=new cn(i+500),n=new cn(i+900),s=new cn(i+1300);return(r,a)=>{const o=t.fbm(r*.0011+3.7,a*.0011-1.2,2,2,.5)*55,l=e.fbm(r*.0011-8.1,a*.0011+4.4,2,2,.5)*55,c=r+o,h=a+l,u=t.fbm(c*85e-5,h*85e-5,4,2.1,.5)*10,d=n.fbm(c*26e-5,h*26e-5,3,2,.5)*13,m=s.fbm(c*.0031,h*.0031,3,2.05,.5)*3.2,g=e.fbm(c*.006,h*.006,2,2,.5)*1.2,v=ke(.3,.72,n.fbm(r*9e-5,a*9e-5,2,2,.5)*.5+.5),p=e.ridged(c*48e-5,h*48e-5,3)*34*v;let f=u+d+m+g+p;const M=ke(.62,.8,s.fbm(r*16e-5+7.7,a*16e-5-3.1,2,2,.5)*.5+.5);if(M>.001){const E=Math.floor(f/6)*6,T=ke(.22,.62,f-E);f=Bt(f,E+T*6,M*.5)}const _=ke(.6,.82,e.fbm(r*19e-5-4.2,a*19e-5+8.8,2,2,.5)*.5+.5);_>.001&&(f-=_*ke(8,2,f)*7);const x=1-ke(4,16,f);return f-=f*x*.35,f}}class j0{terrain;net;path;constructor(t=77){this.terrain=Z0(t),this.path=new B0(t,this.terrain),this.net=new Ss,this.path.ensure(16e3),V0(this.path);const e=this.path.packedNew();e&&this.net.addPackedSegs(e)}ground(t,e,n){const s=this.terrain(t,e),[r,a,,,o]=this.net.query(t,e),l=K0,c=r===1/0?0:1-ke(l-.35,l+1.35,r);let h=0;if(r!==1/0){const v=Math.abs(s-a),p=l-.35,f=p+Math.min(52,Math.max(5,v*2.4));h=r<=p?1:r>=f?0:(f-r)/(f-p)}const[u,d]=Y0(t,e,this.terrain),m=u*(1-h);let g=s;g=Bt(g,a,h),g=Bt(g,d,m),n.h=g,n.roadW=c,n.lotW=m,n.roadDist=r===1/0?99:r,n.roadPhase=o,c>.55?n.surf=lh:m>.55?n.surf=ch:c>.02||m>.02||h>.5?n.surf=ao:n.surf=g>52?ao:pr}colorAt(t,e,n,s,r,a){hh(t,e,n,s,r,a)}zonesData(){const t=new Float32Array(Le.length*8);return Le.forEach((e,n)=>{const s=["skidpad","gymkhana","airport","circuit","figure8"].indexOf(e.kind);t[n*8]=s,t[n*8+1]=e.x,t[n*8+2]=e.z,t[n*8+3]=e.r,t[n*8+4]=e.hw,t[n*8+5]=e.hh,t[n*8+6]=e.rot,t[n*8+7]=e.elev}),t}spawnPoint(){const t=this.path.pointAt(90);return{x:t.x,y:t.y+.5,z:t.z,heading:t.heading}}}const $0=new cn(311),J0=new cn(312),ca=new cn(313);function oo(i,t){return rt(ke(.55,.95,t)+ke(58,90,i),0,1)}function lo(i){return ke(105,135,i)}function ws(i,t){const e=$0.fbm(i*.0031,t*.0031,2,2,.5),n=J0.fbm(i*.011,t*.011,2,2,.5);return rt(.55+e*.5+n*.16,0,1)}function hh(i,t,e,n,s,r){const a=ln(Math.floor(i*.5),Math.floor(t*.5),7)*.02-.01;if(s.surf===lh){const p=ln(Math.floor(i*.09),Math.floor(t*.09),41)*.05,f=s.roadDist??99,M=Math.max(0,1-Math.abs(f-1.55)/.95)*.045,_=.24+p+a*.3-M;r.r=Nt(_*1.09),r.g=Nt(_*1),r.b=Nt(_*.88);return}if(s.surf===ch){const f=.26+ln(Math.floor(i*.09),Math.floor(t*.09),41)*.05+a*.3;r.r=Nt(f*1.08),r.g=Nt(f*1),r.b=Nt(f*.9);return}if(s.surf===ao){const p=s.roadW??0,f=ca.fbm(i*.09,t*.09,2,2,.5)*.5+.5;if(!(p>.02||(s.lotW??0)>.02||(s.roadDist??99)<12)){const _=oo(e,n),x=ws(i,t);let C=Bt(.345,.27,x),E=Bt(.372,.415,x),T=Bt(.168,.155,x);const R=ca.fbm(i*.021,t*.021,2,2,.5),y=ke(.05,.55,R)*.4;C=Bt(C,.4,y),E=Bt(E,.382,y),T=Bt(T,.208,y),C=Bt(C,.42+a,_),E=Bt(E,.405+a,_),T=Bt(T,.375+a*.6,_);const b=lo(e);r.r=Nt(rt(Bt(C,.92,b),0,1)),r.g=Nt(rt(Bt(E,.94,b),0,1)),r.b=Nt(rt(Bt(T,.97,b),0,1));return}if(p>.02){const _=rt((p-.02)*2.2,0,1),x=.4+f*.07,C=.335+f*.06,E=.225;r.r=Nt(rt(Bt(x,.3,_)+a*.3,0,1)),r.g=Nt(rt(Bt(C,.275,_)+a*.3,0,1)),r.b=Nt(rt(Bt(E,.225,_)+a*.3,0,1));return}r.r=Nt(rt(.4+f*.08+a,0,1)),r.g=Nt(rt(.335+f*.07+a,0,1)),r.b=Nt(rt(.225+a*.5,0,1));return}const o=ws(i,t);let l=Bt(.335,.235,o),c=Bt(.395,.43,o),h=Bt(.165,.14,o);const u=ca.fbm(i*.021,t*.021,2,2,.5),d=ke(.08,.5,u)*(.62-o*.3);d>0&&(l=Bt(l,.41,d),c=Bt(c,.392,d),h=Bt(h,.205,d)),l+=a*.3,c+=a*.24,h+=a*.18;const m=s.roadDist??99;if(m<17){const p=(1-ke(9,17,m))*.5;l=Bt(l,.385,p),c=Bt(c,.345,p),h=Bt(h,.215,p)}const g=oo(e,n);l=Bt(l,.42+a,g),c=Bt(c,.4+a,g),h=Bt(h,.36+a*.6,g);const v=lo(e);r.r=Nt(rt(Bt(l,.92,v),0,1)),r.g=Nt(rt(Bt(c,.94,v),0,1)),r.b=Nt(rt(Bt(h,.97,v),0,1))}const $e=128;function Q0(i,t,e,n){const s=n+1,r=$e,a=t*r,o=e*r,l=r/n,c=new Float32Array(s*s),h=new Uint8Array(s*s),u=new Float32Array(s*s),d=new Float32Array(s*s),m=new Float32Array(s*s),g={h:0,surf:0,roadW:0,lotW:0,roadDist:0,roadPhase:0};for(let D=0;D<s;D++)for(let K=0;K<s;K++){const B=a+K*l,Q=o+D*l;i.ground(B,Q,g);const tt=D*s+K;c[tt]=g.h,h[tt]=g.surf,u[tt]=g.roadDist??99,d[tt]=g.roadPhase??0,m[tt]=g.roadW??0}const v={r:0,g:0,b:0},p={h:0,surf:0,roadW:0,lotW:0,roadDist:0,roadPhase:0},f=s*s+(s*4-4),M=new Float32Array(f*3),_=new Float32Array(f*3),x=new Float32Array(f),C=new Float32Array(f);for(let D=0;D<s;D++)for(let K=0;K<s;K++){const B=D*s+K,Q=a+K*l,tt=o+D*l,ht=c[B],At=c[D*s+Math.min(K+1,s-1)],Wt=c[D*s+Math.max(K-1,0)],X=c[Math.min(D+1,s-1)*s+K],it=c[Math.max(D-1,0)*s+K],gt=Math.min(1,(Math.abs(At-Wt)+Math.abs(X-it))/(2*l)/1.2);p.h=ht,p.surf=h[B],p.roadDist=u[B],p.roadPhase=d[B],p.roadW=m[B],i.colorAt(Q,tt,ht,gt,p,v),M[B*3]=Q,M[B*3+1]=ht,M[B*3+2]=tt,_[B*3]=v.r,_[B*3+1]=v.g,_[B*3+2]=v.b,x[B]=h[B],C[B]=Math.min(1,oo(ht,gt)+lo(ht))}const E=n*n,T=n*4,R=new Uint32Array(E*6+T*6);let y=0;for(let D=0;D<n;D++)for(let K=0;K<n;K++){const B=D*s+K,Q=B+1,tt=B+s,ht=tt+1;R[y++]=B,R[y++]=tt,R[y++]=Q,R[y++]=Q,R[y++]=tt,R[y++]=ht}const b=s*s,P=9;let I=b;const L=(D,K)=>{const B=(K*s+D)*3,Q=I;M[I*3]=M[B],M[I*3+1]=M[B+1]-P,M[I*3+2]=M[B+2],_[I*3]=_[B]*.72,_[I*3+1]=_[B+1]*.72,_[I*3+2]=_[B+2]*.72;const tt=K*s+D;return x[I]=x[tt],C[I]=C[tt],I++,Q},N=[];for(let D=0;D<s;D++)N.push([D,0]);for(let D=1;D<s;D++)N.push([s-1,D]);for(let D=s-2;D>=0;D--)N.push([D,s-1]);for(let D=s-2;D>=1;D--)N.push([0,D]);const q=new Array(N.length);for(let D=0;D<N.length;D++)q[D]=L(N[D][0],N[D][1]);for(let D=0;D<N.length;D++){const K=(D+1)%N.length,B=q[D],Q=q[K],tt=N[D][1]*s+N[D][0],ht=N[K][1]*s+N[K][0];R[y++]=tt,R[y++]=B,R[y++]=ht,R[y++]=ht,R[y++]=B,R[y++]=Q}return{positions:M,colors:_,surfs:x,rocks:C,indices:R}}const tg=`
float tdHash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float tdNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = tdHash(i);
  float b = tdHash(i + vec2(1.0, 0.0));
  float c = tdHash(i + vec2(0.0, 1.0));
  float d = tdHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float tdFbm(vec2 p, int oct) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) {
    if (i >= oct) break;
    v += a * tdNoise(p);
    p = p * 2.17 + vec2(11.3, 7.9);
    a *= 0.5;
  }
  return v;
}
`,eg=`
{
  vec2 tp = vWPos.xz;
  float camD = distance(vWPos, cameraPosition);
  float hf = 1.0 - clamp(camD / 170.0, 0.0, 1.0);   // high-freq detail fades out by ~170 m
  // mid-freq detail also fades (240..540 m) — unfaded it shimmers on far hills
  float mf = 1.0 - clamp((camD - 240.0) / 300.0, 0.0, 1.0);
  float lum = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b));
  float snowM = smoothstep(0.5, 0.72, lum);          // snow stays clean and smooth
  // macro variation — broad value shifts so flats never read as flat plastic
  // (weights lowered: at phone draw distances the old ±0.20 band plus the
  // vertex grain aliased into a diamond moiré across hillsides)
  float macro = tdFbm(tp * 0.011, 2);
  diffuseColor.rgb *= 0.90 + 0.14 * macro;
  float n1 = 0.0; float n2 = 0.0;
  if (vSurf < 0.5) {            // asphalt road: aggregate + mottling
    n1 = tdNoise(tp * 1.7);
    n2 = tdNoise(tp * 9.0) * hf;
    diffuseColor.rgb *= 0.9 + 0.13 * n1 + 0.1 * (n2 - 0.5);
    // wet asphalt: darker, rain sheen handled by the dimmer sky itself
    diffuseColor.rgb *= 1.0 - uWet * 0.34;
  } else if (vSurf < 1.5) {     // lot slab: large patched concrete feel
    n1 = tdFbm(tp * 0.33, TD_OCT - 1);
    n2 = tdNoise(tp * 5.0) * hf;
    diffuseColor.rgb *= 0.9 + 0.15 * n1 + 0.08 * (n2 - 0.5);
    diffuseColor.rgb *= 1.0 - uWet * 0.30;
  } else if (vSurf < 2.5) {     // dirt / gravel / mountain ground: pebble mottling
    n1 = mix(0.5, tdFbm(tp * 0.8, TD_OCT - 1), mf);
    n2 = tdNoise(tp * 3.2) * hf;
    diffuseColor.rgb *= 0.86 + 0.2 * n1 + 0.12 * (n2 - 0.5);
    // large rock-face banding on steep mountain ground (not road shoulders)
    float band = tdFbm(tp * vec2(0.16, 0.55), 2);
    diffuseColor.rgb *= 1.0 - 0.12 * band * vRock;
  } else {                      // grass: clumpy grain + hue wobble + blade flecks
    n1 = mix(0.5, tdFbm(tp * 0.55, TD_OCT - 1), mf);
    n2 = tdNoise(tp * 2.6) * hf;
    diffuseColor.rgb *= 0.88 + 0.16 * n1 + 0.09 * (n2 - 0.5);
    // hue wobble — warm yellow-green vs cool green patches, breaks the
    // single-hue felt look without fighting the vertex-level biome colors
    float hue = tdFbm(tp * 0.023, 2);
    diffuseColor.rgb *= mix(vec3(1.05, 1.0, 0.84), vec3(0.93, 1.0, 1.08), hue);
    // near-camera blade flecks: bright tips / dark gaps, gone by ~170 m
    float fl = tdNoise(tp * 7.0);
    diffuseColor.rgb *= 1.0 + smoothstep(0.72, 0.92, fl) * hf * 0.20;
    diffuseColor.rgb *= 1.0 - (1.0 - smoothstep(0.18, 0.5, fl)) * hf * 0.12;
  }
  // rock striation, weighted by the slope/altitude blend (not on snow)
  float rockD = tdFbm(tp * vec2(0.9, 1.7), TD_OCT - 1);
  diffuseColor.rgb *= mix(1.0, 0.8 + 0.3 * rockD, vRock * (1.0 - snowM));
}
`;function uh(i){let t;i===0?t=new qe({vertexColors:!0,side:Oe}):i===1?t=new Rn({vertexColors:!0,side:Oe}):t=new Cn({vertexColors:!0,roughness:.94,metalness:.02,side:Oe});const e=i===0?2:i===1?3:4;return t.onBeforeCompile=n=>{n.uniforms.uWet={value:0},t.userData.uWet=n.uniforms.uWet,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aSurf;
attribute float aRock;
varying float vSurf;
varying float vRock;
varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSurf = aSurf;
vRock = aRock;
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vSurf;
varying float vRock;
varying vec3 vWPos;
uniform float uWet;
#define TD_OCT ${e}
${tg}`).replace("#include <color_fragment>",`#include <color_fragment>
${eg}`)},t.customProgramCacheKey=()=>"wd-terrain-"+i,t}class ng{constructor(t){this.world=t,this.material=uh(1),this.initWorker()}group=new ze;material;chunks=new Map;pending=new Map;queue=[];worker=null;workerReady=!1;gs={h:0,surf:0,roadW:0,lotW:0};lastCarKey="";lastLod=1;requestId=0;workerFailed=!1;roadHint=0;zoneKeep=Le.map(t=>[t.x,t.z,Math.max(t.r,t.hw,t.hh)+150]);chunksLive=0;queueLen=0;initWorker(){try{const t=new Worker(new URL(""+new URL("worker-niKGt0sE.js",import.meta.url).href,import.meta.url),{type:"module"});t.onmessage=e=>{const n=e.data;if(n.type==="ready"){this.workerReady=!0;return}n.type==="geo"&&this.onGeo(n.cx,n.cz,n.segs,n.rid,n.geo)},t.onerror=()=>{this.workerFailed=!0},t.postMessage({type:"init",zones:this.world.zonesData(),seed:77,segs:this.world.net.packAll()}),this.worker=t}catch{this.workerFailed=!0}}pushRoads(t){!this.worker||this.workerFailed||this.worker.postMessage({type:"roads",segs:t},[t.buffer])}key(t,e){return t+","+e}segsFor(t,e){return t<150?44:t>620?Math.max(8,Kl[e]>>1):Kl[e]}visible(t,e,n,s,r,a,o,l,c){const h=t*$e+$e/2,u=e*$e+$e/2;if(Math.hypot(h-n,u-s)<=420)return!0;for(const[f,M,_]of this.zoneKeep){const x=h-f,C=u-M;if(x*x+C*C<(_+$e)*(_+$e))return!0}const m=h-r,g=u-a,v=m*o+g*l;return!(v>c*1.04||v<-Math.min(480,c*.55)||Math.abs(m*-l+g*o)>Math.min(c*.85,700))}update(t,e,n,s){const r=Math.floor(t/$e),a=Math.floor(e/$e),o=this.lastCarKey?parseInt(this.lastCarKey.split(",")[0]):NaN,l=this.lastCarKey?parseInt(this.lastCarKey.split(",")[1]):NaN,c=r!==o||a!==l;this.lastCarKey=this.key(r,a);const h=s!==this.lastLod;this.lastLod=s;const u=Math.ceil((n+120)/$e),d=this.world.path.nearest(t,e,this.roadHint);this.roadHint=d.i;const m=Math.cos(d.heading),g=Math.sin(d.heading),v=new Map;if(c||h||this.queue.length===0){for(let p=-u;p<=u;p++)for(let f=-u;f<=u;f++){const M=r+p,_=a+f,x=Math.hypot(p,f)*$e;x>n+140||this.visible(M,_,t,e,d.x,d.z,m,g,n)&&v.set(this.key(M,_),this.segsFor(x,s))}for(const[p,f]of this.chunks)v.has(p)||this.disposeEntry(p,f);this.queue.length=0;for(const[p,f]of v){const M=this.chunks.get(p),_=this.pending.get(p);if(M&&M.segs===f||_!==void 0)continue;const[x,C]=p.split(",").map(Number),E=Math.hypot(x-r,C-a)*$e;this.queue.push({key:p,cx:x,cz:C,segs:f,dist:E})}this.queue.sort((p,f)=>p.dist-f.dist)}if(this.queueLen=this.queue.length,!this.workerReady||this.workerFailed){const p=performance.now();for(;this.queue.length>0&&performance.now()-p<6;){const f=this.queue.shift();this.meshMainThread(f.key,f.cx,f.cz,f.segs)}}else if(this.queue.length>0){let p=this.pending.size;for(;this.queue.length>0&&p<5;){const f=this.queue.shift(),M=++this.requestId;this.pending.set(f.key,M),this.worker.postMessage({type:"chunk",cx:f.cx,cz:f.cz,segs:f.segs,rid:M}),p++}}}onGeo(t,e,n,s,r){const a=this.key(t,e);if(this.pending.get(a)!==s){this.pending.delete(a);return}this.pending.delete(a),this.install(a,t,e,n,r.positions,r.colors,r.surfs,r.rocks,r.indices)}meshMainThread(t,e,n,s){const r=Q0({ground:(a,o,l)=>this.world.ground(a,o,l),colorAt:(a,o,l,c,h,u)=>hh(a,o,l,c,h,u)},e,n,s);this.install(t,e,n,s,r.positions,r.colors,r.surfs,r.rocks,r.indices)}install(t,e,n,s,r,a,o,l,c){const h=this.chunks.get(t);h&&this.disposeEntry(t,h);const u=new Me;u.setAttribute("position",new ie(r,3)),u.setAttribute("color",new ie(a,3)),u.setAttribute("aSurf",new ie(o,1)),u.setAttribute("aRock",new ie(l,1)),u.setIndex(new ie(c,1)),u.computeVertexNormals(),u.computeBoundingSphere();const d=new Qt(u,this.material);d.matrixAutoUpdate=!1,d.updateMatrix(),d.frustumCulled=!0,this.group.add(d),this.chunks.set(t,{mesh:d,segs:s}),this.chunksLive=this.chunks.size}disposeEntry(t,e){this.group.remove(e.mesh),e.mesh.geometry.dispose(),this.chunks.delete(t),this.chunksLive=this.chunks.size}setMaterial(t){const e=this.material;this.material=t;for(const[,n]of this.chunks)n.mesh.material=t;e!==t&&"dispose"in e&&e.dispose()}keys(){return[...this.chunks.keys()]}}const Jl=.55,ig=.17,sg=.3,Ql=.09,rg=8;function tc(i,t,e,n,s,r,a,o,l,c,h,u){const d=Math.hypot(s-e,r-n),m=Math.max(1,Math.ceil(d/rg));let g=e,v=n,p=t(e,n)+Ql;for(let f=1;f<=m;f++){const M=f/m,_=e+(s-e)*M,x=n+(r-n)*M,C=t(_,x)+Ql,E=i.positions.length/3;i.positions.push(g+a*l,p,v+o*l,g-a*l,p,v-o*l,_+a*l,C,x+o*l,_-a*l,C,x-o*l);for(let T=0;T<4;T++)i.colors.push(c,h,u);i.indices.push(E,E+1,E+2,E+2,E+1,E+3),g=_,v=x,p=C}}class ag{constructor(t,e){this.net=t,this.ground=e,this.mat=new qe({vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,side:Oe,fog:!0}),this.group.renderOrder=1}group=new ze;meshes=new Map;queue=[];queued=new Set;mat;segsBuf=[];update(t){const e=new Set(t);for(const[n,s]of this.meshes)e.has(n)||(this.group.remove(s),s.geometry.dispose(),this.meshes.delete(n));for(const n of t)!this.meshes.has(n)&&!this.queued.has(n)&&(this.queued.add(n),this.queue.push(n));if(this.queue.length>0){const n=this.queue.shift();if(this.queued.delete(n),e.has(n)&&!this.meshes.has(n)){const[s,r]=n.split(",").map(Number);this.build(s,r,n)}}}clear(){for(const[,t]of this.meshes)this.group.remove(t),t.geometry.dispose();this.meshes.clear(),this.queue.length=0,this.queued.clear()}build(t,e,n){const r=t*128,a=e*128;this.segsBuf.length=0,this.net.collectNear(r+128/2,a+128/2,128*.78,this.segsBuf);const o={positions:[],colors:[],indices:[]},l=this.segsBuf.length/8,c=new Uint8Array(l);for(let d=0;d<l;d++){const m=d*8,g=this.segsBuf[m],v=this.segsBuf[m+2],p=this.segsBuf[m+3],f=this.segsBuf[m+5],M=this.segsBuf[m+6],_=(g+p)/2,x=(v+f)/2,C=Math.hypot(p-g,f-v)||1,E=(p-g)/C,T=(f-v)/C;for(let R=0;R<l&&!c[d];R++){if(R===d)continue;const y=R*8,b=this.segsBuf[y],P=this.segsBuf[y+2],I=this.segsBuf[y+3]-b,L=this.segsBuf[y+5]-P,N=this.segsBuf[y+6],q=I*I+L*L||1;let D=((_-b)*I+(x-P)*L)/q;D=D<0?0:D>1?1:D;const K=b+I*D,B=P+L*D;if(Math.hypot(_-K,x-B)>2.4)continue;const Q=Math.sqrt(q)||1;if(!(Math.abs(E*(I/Q)+T*(L/Q))<.75)){if(N>M+.01)c[d]=1;else if(Math.abs(N-M)<=.01){const tt=this.segsBuf[y+5],ht=this.segsBuf[y+3];(tt<v||tt===v&&ht<g)&&(c[d]=1)}}}}for(let d=0;d<l;d++){const m=d*8,g=this.segsBuf[m];this.segsBuf[m+1];const v=this.segsBuf[m+2],p=this.segsBuf[m+3];this.segsBuf[m+4];const f=this.segsBuf[m+5],M=this.segsBuf[m+6],_=this.segsBuf[m+7];let x=p-g,C=f-v;const E=Math.hypot(x,C);if(E<1||c[d])continue;x/=E,C/=E;const T=-C,R=x,y=Math.min(5,M/2-.45);for(const L of[1,-1]){const N=T*(y-Jl)*L,q=R*(y-Jl)*L,D=g+N,K=v+q,B=p+N,Q=f+q;ec(D,K,B,Q,r,a,128)&&tc(o,this.ground,D,K,B,Q,T,R,ig/2,Nt(.88),Nt(.82),Nt(.66))}const b=M>=10.5?12:9,P=M>=10.5?6:4.5;let I=Math.ceil(_/b)*b-_;for(;I<E;){const L=Math.min(I+P,E);if(L-I>.4){const N=g+x*I,q=v+C*I,D=g+x*L,K=v+C*L;ec(N,q,D,K,r,a,128)&&tc(o,this.ground,N,q,D,K,T,R,sg/2,Nt(.98),Nt(.58),Nt(.1))}I+=b}}if(o.positions.length===0)return;const h=new Me;h.setAttribute("position",new de(o.positions,3)),h.setAttribute("color",new de(o.colors,3)),h.setIndex(o.indices),h.computeBoundingSphere();const u=new Qt(h,this.mat);u.matrixAutoUpdate=!1,u.updateMatrix(),u.frustumCulled=!0,this.meshes.set(n,u),this.group.add(u)}}function ec(i,t,e,n,s,r,a){const l=Math.min(i,e)<s+a+4&&Math.max(i,e)>s-4,c=Math.min(t,n)<r+a+4&&Math.max(t,n)>r-4;return l&&c}function ts(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Me;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const m=i[d].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=nc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const m=[];for(let v=0;v<a[h].length;++v)m.push(a[h][v][d]);const g=nc(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function nc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new ie(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,m=h.count;d<m;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const og=new cn(771);function lg(){const i=new jn(.22,.32,2.6,5);i.translate(0,1.3,0);const t=new Ji(2.6,4.2,6);t.translate(0,3.8,0);const e=new Ji(1.9,3.4,6);e.translate(0,5.6,0);const n=ts([i,t,e]),s=n.attributes.position.count,r=new Float32Array(s*3),a=i.attributes.position.count;for(let o=0;o<s;o++){let l=.26,c=.36,h=.17;if(o>=a){const u=o>=a+t.attributes.position.count?.78:1;l=.115*u,c=.3*u,h=.125*u}r[o*3]=Nt(l),r[o*3+1]=Nt(c),r[o*3+2]=Nt(h)}return n.setAttribute("color",new ie(r,3)),n}function cg(){const i=new jn(.16,.26,2.4,5).toNonIndexed();i.translate(0,1.2,0);const t=[],e=[{y:2.6,r:1.7,sy:.82},{y:3.5,r:1.35,sy:.78},{y:4.25,r:.92,sy:.72}];for(const o of e){const l=new Qi(o.r,0);l.scale(1,o.sy,1),l.translate(0,o.y,0),t.push(l)}const n=ts([i,...t]),s=n.attributes.position.count,r=new Float32Array(s*3),a=i.attributes.position.count;for(let o=0;o<s;o++){let l,c,h;if(o<a)l=.3,c=.245,h=.16;else{const u=o<a+t[0].attributes.position.count?0:o<a+t[0].attributes.position.count+t[1].attributes.position.count?1:2,d=[.82,1,1.12][u];l=.205*d,c=.335*d,h=.115*d}r[o*3]=Nt(l),r[o*3+1]=Nt(c),r[o*3+2]=Nt(h)}return n.setAttribute("color",new ie(r,3)),n}function hg(){const i=new Qi(.72,0);i.scale(1.25,.72,1.1),i.translate(0,.42,0);const t=new Qi(.5,0);t.scale(1.15,.7,1),t.translate(.42,.34,.28);const e=ts([i,t]),n=e.attributes.position.count,s=new Float32Array(n*3),r=i.attributes.position.count;for(let a=0;a<n;a++){const o=a<r?1:1.15;s[a*3]=Nt(.165*o),s[a*3+1]=Nt(.27*o),s[a*3+2]=Nt(.105*o)}return e.setAttribute("color",new ie(s,3)),e}function ug(){const i=[];for(let s=0;s<5;s++){const r=s/5*Math.PI*2+.6,a=.34+s%3*.09,o=new Ji(.055,a,3,1,!0);o.translate(0,a/2,0),o.rotateX(Math.sin(r)*.34),o.rotateZ(Math.cos(r)*.34),o.translate(Math.cos(r)*.07,0,Math.sin(r)*.07),i.push(o)}const t=ts(i),e=t.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){const r=t.attributes.position.getY(s),a=Math.min(1,Math.max(0,r/.5));n[s*3]=Nt(Bt(.13,.36,a)),n[s*3+1]=Nt(Bt(.19,.42,a)),n[s*3+2]=Nt(Bt(.07,.14,a))}return t.setAttribute("color",new ie(n,3)),t}class dg{constructor(t,e){this.world=t;const n=lg(),s=new Rn({vertexColors:!0});this.trees=new qn(n,s,4e3),this.trees.count=0,this.trees.frustumCulled=!0,this.trees.instanceMatrix.setUsage(Pe),this.trees.instanceColor=new ui(new Float32Array(4e3*3),3),this.trees.instanceColor.setUsage(Pe);const r=cg(),a=new Rn({vertexColors:!0});this.leafTrees=new qn(r,a,1600),this.leafTrees.count=0,this.leafTrees.frustumCulled=!0,this.leafTrees.instanceMatrix.setUsage(Pe),this.leafTrees.instanceColor=new ui(new Float32Array(1600*3),3),this.leafTrees.instanceColor.setUsage(Pe);const o=hg(),l=new Rn({vertexColors:!0});this.bushes=new qn(o,l,800),this.bushes.count=0,this.bushes.frustumCulled=!0,this.bushes.instanceMatrix.setUsage(Pe),this.bushes.instanceColor=new ui(new Float32Array(800*3),3),this.bushes.instanceColor.setUsage(Pe);const c=ug(),h=new Rn({vertexColors:!0});this.tufts=new qn(c,h,3600),this.tufts.count=0,this.tufts.frustumCulled=!0,this.tufts.instanceMatrix.setUsage(Pe),this.tufts.instanceColor=new ui(new Float32Array(3600*3),3),this.tufts.instanceColor.setUsage(Pe);const u=new Qi(1,0),d=new Rn({color:6514284,flatShading:!0});this.rocks=new qn(u,d,900),this.rocks.count=0,this.rocks.instanceMatrix.setUsage(Pe),this.rocks.instanceColor=new ui(new Float32Array(900*3),3),this.rocks.instanceColor.setUsage(Pe);const m=new Ji(.32,.85,7);m.translate(0,.42,0);const g=new Rn({color:16741400});this.cones=new qn(m,g,400);const v=q0(91);let p=0;for(let x=0;x+1<v.cones.length&&p<400;x+=2){const C=v.cones[x],E=v.cones[x+1],T=this.groundAt(C,E);isFinite(T)&&(this.m4.makeTranslation(C,T,E),this.cones.setMatrixAt(p++,this.m4))}this.cones.count=p,this.cones.instanceMatrix.needsUpdate=!0,this.cones.computeBoundingSphere();const f=new dn(2.6,.9,.35);f.translate(0,.45,0);const M=new Rn({color:15263978});this.barriers=new qn(f,M,600);let _=0;for(let x=0;x+2<v.barriers.length&&_<600;x+=3){const C=v.barriers[x],E=v.barriers[x+1],T=v.barriers[x+2],R=this.groundAt(C,E);isFinite(R)&&(this.q.setFromAxisAngle(new F(0,1,0),-T),this.m4.compose(this.v.set(C,R,E),this.q,this.sc.set(1,1,1)),this.barriers.setMatrixAt(_++,this.m4))}this.barriers.count=_,this.barriers.instanceMatrix.needsUpdate=!0,this.barriers.computeBoundingSphere(),this.group.add(this.trees,this.leafTrees,this.bushes,this.tufts,this.rocks,this.cones,this.barriers),this.vegetation=e}group=new ze;trees;leafTrees;bushes;tufts;rocks;cones;barriers;gs={h:0,surf:0,roadW:0,lotW:0,roadDist:99};m4=new te;q=new _i;v=new F;sc=new F;col=new Mt;activeTreeCount=0;colliders=new Map;groundAt(t,e){return this.world.ground(t,e,this.gs),this.gs.h}vegetation;rb=null;rebuildAround(t,e,n){if(this.vegetation<=.01){this.trees.count=0,this.leafTrees.count=0,this.bushes.count=0,this.tufts.count=0,this.rocks.count=0,this.activeTreeCount=0,this.colliders.clear(),this.rb=null;return}const r=[...n],a=Math.floor(t/128),o=Math.floor(e/128);r.sort((l,c)=>{const[h,u]=l.split(",").map(Number),[d,m]=c.split(",").map(Number),g=Math.max(Math.abs(h-a),Math.abs(u-o)),v=Math.max(Math.abs(d-a),Math.abs(m-o));return g-v}),this.rb={keys:r,carX:t,carZ:e,idx:0,ti:0,li:0,bi2:0,tfi:0,ri:0,solids:new Map}}tick(t){const e=this.rb;if(!e)return;const n=performance.now(),s=this.vegetation,r=Math.floor(e.carX/128),a=Math.floor(e.carZ/128);let o=e.ti,l=e.li,c=e.bi2,h=e.tfi,u=e.ri;for(;e.idx<e.keys.length;){const d=e.keys[e.idx++],[m,g]=d.split(",").map(Number),v=[],p=Cs(ln(m,g,1234)*4294967295|0),M=Math.max(Math.abs(m-r),Math.abs(g-a))<=2,_=Math.round(26*s);for(let x=0;x<_;x++){const C=m*128+p()*128,E=g*128+p()*128;if(this.world.ground(C,E,this.gs),this.gs.surf!==pr)continue;const T=this.gs.roadDist??99;if(T<12.5)continue;const R=T>11.5&&T<28;if(og.fbm(C*.0075,E*.0075,2,2,.5)<-.12&&p()<(R?.16:.52))continue;const b=ws(C,E);if(b>.56+(p()-.5)*.24&&l<this.leafTrees.instanceMatrix.count){const I=.75+p()*.75;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(C,this.gs.h-.1,E),this.q,this.sc.set(I,I*(.9+p()*.35),I)),this.leafTrees.setMatrixAt(l,this.m4);const L=1-b*.55+p()*.22;this.leafTrees.setColorAt(l,this.col.setRGB(.95+.5*L,1.08+.26*L,.78+.36*(1-L))),l++,v.push(C,E,.3*I+.12)}else if(o<this.trees.instanceMatrix.count){const I=.7+p()*.85;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(C,this.gs.h-.15,E),this.q,this.sc.set(I,I*(.85+p()*.5),I)),this.trees.setMatrixAt(o,this.m4);const L=p();this.trees.setColorAt(o,this.col.setRGB(1.05+.5*L,1.15+.28*(1-L),.95+.38*p())),o++,v.push(C,E,.3*I+.12)}if(p()<.3&&u<this.rocks.instanceMatrix.count){const I=.4+p()*1.6;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(C,this.gs.h-I*.3,E),this.q,this.sc.set(I,I*.7,I)),this.rocks.setMatrixAt(u,this.m4);const L=p();this.rocks.setColorAt(u,this.col.setRGB(.72+.26*L,.72+.24*L,.7+.2*L)),u++,v.push(C,E,.72*I+.08)}}if(M){const x=Math.round(22*s);for(let E=0;E<x;E++){const T=m*128+p()*128,R=g*128+p()*128;if(this.world.ground(T,R,this.gs),this.gs.surf!==pr||(this.gs.roadDist??99)<10)continue;if(c>=this.bushes.instanceMatrix.count)break;const y=.55+p()*.9;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(T,this.gs.h-.06,R),this.q,this.sc.set(y,y*(.8+p()*.4),y)),this.bushes.setMatrixAt(c,this.m4);const P=1-ws(T,R)*.5+p()*.2;this.bushes.setColorAt(c,this.col.setRGB(.92+.44*P,1.05+.22*P,.78+.32*(1-P))),c++}const C=Math.round(140*s);for(let E=0;E<C;E++){const T=m*128+p()*128,R=g*128+p()*128;if(this.world.ground(T,R,this.gs),this.gs.surf!==pr||(this.gs.roadDist??99)<8.5)continue;if(h>=this.tufts.instanceMatrix.count)break;const y=1.1+p()*1.5;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(T,this.gs.h-.03,R),this.q,this.sc.set(y,y*(.8+p()*.5),y)),this.tufts.setMatrixAt(h,this.m4);const b=ws(T,R),P=p()*.18,I=Bt(.72,1.12,1-b)+P,L=Bt(.98,.96,1-b)+P*.6,N=Bt(.84,.56,1-b);this.tufts.setColorAt(h,this.col.setRGB(I,L,N)),h++}}if(e.solids.set(d,v),performance.now()-n>t&&e.idx<e.keys.length){e.ti=o,e.li=l,e.bi2=c,e.tfi=h,e.ri=u;return}}this.colliders=e.solids,this.trees.count=o,this.leafTrees.count=l,this.bushes.count=c,this.tufts.count=h,this.rocks.count=u;for(const d of[this.trees,this.leafTrees,this.bushes,this.tufts,this.rocks])d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),d.computeBoundingSphere();this.activeTreeCount=o+l,this.rb=null}collectObstacles(t,e,n,s){for(const[r,a]of this.colliders){if(a.length===0)continue;const o=Number(r.split(",")[0])*128+64,l=Number(r.split(",")[1])*128+64,c=64,h=Math.max(o-c,Math.min(t,o+c)),u=Math.max(l-c,Math.min(e,l+c)),d=t-h,m=e-u;if(!(d*d+m*m>n*n))for(let g=0;g+2<a.length;g+=3){const v=t-a[g],p=e-a[g+1],f=n+a[g+2];v*v+p*p<=f*f&&s.push(a[g],a[g+1],a[g+2])}}}}const fg={Bl:7.6,Cl:1.5,El:.92,Bs:10.5,Cs:1.65,Es:.9,mu0:1.18};function dh(i,t,e,n){const s=t*i;return Math.sin(e*Math.atan(s-n*(s-Math.atan(s))))}function pg(i,t){return dh(i,t.Bl,t.Cl,t.El)}function mg(i,t){return dh(i,t.Bs,t.Cs,t.Es)}function gg(i,t,e,n,s,r){if(e<=1){r.fx=0,r.fy=0;return}const a=Math.max(.8,1-55e-6*Math.max(0,e-3200)),o=n*e*a;let l=mg(t,s)*o,c=-pg(i,s)*o;const h=Math.hypot(l,c);if(h>o){const u=o/h;l*=u,c*=u}r.fx=l,r.fy=c}const xg=[1,1,.66,.5],vg={tireGrip:1,springF:1,springR:1,arb:1,diffLock:.45,brakeBias:.65,steerMaxDeg:34,steerSpeedSens:.55,steerSens:1,power:1,awd:!1,autoGear:!0,assist:1},Er=9.81,di=1350,_g=1180,co=1.22,ho=1.38,mi=1.56,ha=.52,ic=.335,zi=2.5,fh=.36,sc=.22,Mg=66e3,bg=74e3,rc=24e3,ua=co+ho,ph=170,yg=21,Sg=Er/ph,da=[3.42,2.19,1.56,1.19,.97,.81],ac=3.68,uo=900,mr=7600,ir=.16,wg=di*Er*.485/2,Eg=di*Er*.515/2,oc=[{x:co,z:mi/2,front:!0,left:!0},{x:co,z:-mi/2,front:!0,left:!1},{x:-ho,z:mi/2*.95,front:!1,left:!0},{x:-ho,z:-.78*.95,front:!1,left:!1}];function Tg(i,t,e){const n=rt(i/mr,0,1.16);let s=520*(.38+2*n-1.42*n*n);return i>mr-130&&(s*=.12),s*=.12+.88*t,s-=(1-t)*rt(i/mr,0,1)*46,Math.max(0,s)*e}const Ag=[64,104,148,194,240],Cg=[26,52,80,112,148],Rg=[30,48,74,102,134];function Pg(){const i=()=>({x:0,z:0,gh:0,surf:0,contact:!0,compression:.05,Fz:0,slipAngle:0,slipRatio:0,fx:0,fy:0,fxS:0,fyS:0,omega:0,steerAngle:0});return{x:0,z:0,y:fh,vx:0,vz:0,vy:0,yaw:0,yawRate:0,speed:0,axB:0,ayB:0,beta:0,pitch:0,roll:0,airborne:!1,gear:1,rpm:uo,shiftTimer:0,wheels:[i(),i(),i(),i()],drifting:!1,driftAngleDeg:0,engineLoad:0,offRoad:!1,gyPrev:0}}const si={h:0,surf:0},fa={fx:0,fy:0};function Lg(i,t,e,n,s){const r=Math.cos(i.yaw),a=Math.sin(i.yaw),o=r,l=a,c=-a,h=r;i.speed=Math.hypot(i.vx,i.vz);const u=i.vx*o+i.vz*l,d=i.vx*c+i.vz*h;i.beta=Math.abs(u)>1.5?Math.atan2(d,Math.abs(u)):i.beta*Math.max(0,1-8*e),i.driftAngleDeg=ue(i.driftAngleDeg,Math.abs(i.beta)*180/Math.PI,7,e),i.drifting=Math.abs(i.beta)>.13&&i.speed>7.5,i.offRoad=i.wheels[2].surf>=2&&i.wheels[3].surf>=2;const m=1-s.steerSpeedSens*rt(i.speed/55,0,1)*.7,g=s.steerMaxDeg*Math.PI/180*m,v=rt(t.steer,-1,1)*g;let p=0;s.assist>=1&&i.drifting&&(p=rt(i.beta*.5,-.45,.45)*(1-Math.abs(t.steer)*.3));const f=rt(v+p,-g,g),M=(5+3.5*(1-rt(i.speed/40,0,1)))*s.steerSens,_=ue(i.wheels[0].steerAngle,f,M,e);i.wheels[0].steerAngle=_,i.wheels[1].steerAngle=_*.9,i.shiftTimer>0&&(i.shiftTimer-=e),i.shiftTimer<=0&&(t.shiftUp&&i.gear<da.length&&i.gear>=0?(i.gear++,i.shiftTimer=ir):t.shiftDown&&i.gear>-1&&(i.gear--,i.shiftTimer=ir));const x=i.gear>=1?da[i.gear-1]*ac:i.gear===-1?-3.1*ac:0,C=s.awd?[0,1,2,3]:[2,3];let E=0;for(const W of C)E+=i.wheels[W].omega;const T=E/C.length,R=Math.abs(T*x)*60/(2*Math.PI);i.rpm=i.gear!==0?rt(R,uo,mr+250):ue(i.rpm,uo+t.throttle*4600,3.5,e);const y=i.speed*3.6;if(s.autoGear&&i.gear>=1&&i.shiftTimer<=0){const W=t.throttle>.42,Z=W?7060:4900,et=(W?Ag:Cg)[i.gear-1];i.rpm>Z&&t.throttle>.14&&i.gear<da.length&&y>et?(i.gear++,i.shiftTimer=ir):i.rpm<2150&&i.gear>1&&y<Rg[i.gear-2]&&(i.gear--,i.shiftTimer=ir)}const b=i.gear===0?0:Tg(i.rpm,t.throttle,s.power)*x*.88*(i.shiftTimer>0?.35:1),P=t.clutchKick?1+.9*rt(1-i.speed/16,0,1):1,I=b*P/(s.awd?4:2),L=i.axB,N=i.ayB,q=rt(di*L*ha/ua,-5600,5600),D=rt(di*N*ha/mi,-5200,5200)*(1.3-.3*s.arb),K=rt(di*N*ha/mi,-5200,5200)*(.7+.3*s.arb),B=.34*i.speed*i.speed,Q=[0,0,0,0];for(let W=0;W<4;W++){const Z=oc[W];let et=Z.front?wg:Eg;et+=Z.front?B*.42:B*.58,et+=Z.front?-q:q;const ut=Z.front?D:K;et+=(Z.left?-1:1)*(ut*.72+(Z.front?rc*s.arb:rc*s.arb*.8)*N*22e-5),Q[W]=Math.max(0,et)}let tt=0,ht=0,At=0;const Wt=fg,X=[0,0,0,0],it=i.airborne;for(let W=0;W<4;W++){const Z=i.wheels[W],et=oc[W],ut=i.x+et.x*o+et.z*c,Dt=i.z+et.x*l+et.z*h;if(Z.x=ut,Z.z=Dt,n(ut,Dt,si),Z.gh=si.h,Z.surf=si.surf,Z.contact=!0,si.surf>=2){const j=.025*rt(i.speed*.09,0,1);Z.gh+=(ln(Math.floor(ut*.55),Math.floor(Dt*.55),97)-.5)*2*j}X[W]=Z.gh;const nt=Q[W];Z.Fz=it?0:nt;const ft=et.front?Mg*s.springF:bg*s.springR;Z.compression=it?ue(Z.compression,0,9,e):ue(Z.compression,rt(nt/ft,0,sc),26,e);const bt=et.x*o+et.z*c,St=et.x*l+et.z*h,pt=i.vx-i.yawRate*St,Ft=i.vz+i.yawRate*bt;if(it)Z.fx=0,Z.fy=0,Z.fxS=0,Z.fyS=0,Z.slipAngle=0,Z.slipRatio=0;else{const j=et.front?Z.steerAngle:0,dt=Math.cos(j),lt=Math.sin(j),It=o*dt+c*lt,re=l*dt+h*lt,ge=c*dt-o*lt,Kt=h*dt-l*lt,ye=pt*It+Ft*re,Ke=pt*ge+Ft*Kt,os=Math.abs(ye)>.8?Math.atan2(Ke,Math.abs(ye)):rt(Ke*1.8,-.7,.7),ls=rt((Z.omega*ic-ye)/Math.max(Math.abs(ye),3.2),-1.4,1.4);let Qe=(xg[si.surf]??1)*s.tireGrip*Wt.mu0;t.handbrake&&!et.front&&(Qe*=.8),si.surf<=1&&(s.wet??0)>0&&(Qe*=1-.24*(s.wet??0)),gg(os,ls,nt,Qe,Wt,fa),Z.slipAngle=os,Z.slipRatio=ls,Z.fxS=ue(Z.fxS,fa.fx,60,e),Z.fyS=ue(Z.fyS,fa.fy,60,e),Z.fx=Z.fxS,Z.fy=Z.fyS;const yi=Z.fx*It+Z.fy*ge,cs=Z.fx*re+Z.fy*Kt;tt+=yi,ht+=cs,At+=bt*cs-St*yi}const Lt=C.includes(W);let qt=0;Lt&&i.gear!==0&&(Math.abs(pt*o+Ft*l)<.3&&t.throttle<.06&&!it||(qt+=I)),qt+=-Z.fx*ic;const U=et.front?s.brakeBias:1-s.brakeBias;let ot=t.brake*2550*U*2;t.handbrake&&!et.front&&(ot+=2800),Z.omega+=qt/zi*e;const Y=ot/zi*e;Math.abs(Y)>=Math.abs(Z.omega)?Z.omega=0:Z.omega-=Math.sign(Z.omega)*Y,it||(Z.omega-=Z.omega*(.05+(si.surf>=2?.16:0))*e),Z.omega=rt(Z.omega,-300,300)}{const W=320+s.diffLock*950,Z=i.wheels[2],et=i.wheels[3],ut=Z.omega-et.omega,Dt=rt(-ut*130*(.3+s.diffLock),-W,W);if(Z.omega+=Dt/zi*e,et.omega-=Dt/zi*e,s.awd){const nt=i.wheels[0],ft=i.wheels[1],bt=nt.omega-ft.omega,St=rt(-bt*70*(.2+s.diffLock*.4),-240,240);nt.omega+=St/zi*e,ft.omega-=St/zi*e}}const gt=.44*i.speed*i.speed;if(i.speed>.25&&(tt-=i.vx/i.speed*gt,ht-=i.vz/i.speed*gt),tt+=t.extFX??0,ht+=t.extFZ??0,!it&&i.wheels[2].surf>=2&&i.wheels[3].surf>=2&&i.speed>.5){const W=240+44*i.speed;tt-=i.vx/i.speed*W,ht-=i.vz/i.speed*W}if(!it&&i.speed>.4){const W=(X[0]+X[1])*.5,Z=(X[2]+X[3])*.5,et=(X[0]+X[2])*.5,ut=(X[1]+X[3])*.5,Dt=(W-Z)/ua,nt=(ut-et)/(mi*.975),ft=Math.hypot(Dt,nt);if(ft>.62){const bt=o*Dt+c*nt,St=l*Dt+h*nt,pt=Math.hypot(bt,St)||1,Ft=bt/pt,Lt=St/pt,qt=i.vx*Ft+i.vz*Lt;if(qt>0){const U=rt((ft-.62)/.45,0,1)*Math.min(1,qt*.35);i.vx-=Ft*qt*U,i.vz-=Lt*qt*U}}}s.assist>=2&&(At-=i.yawRate*620,Math.abs(i.beta)>.5&&(At-=Math.sign(i.beta)*1500*rt((Math.abs(i.beta)-.5)*4,0,1)));const at=tt/di,Et=ht/di;i.vx+=at*e,i.vz+=Et*e,(!isFinite(i.vx)||!isFinite(i.vz))&&(i.vx=0,i.vz=0),i.speed<.6&&t.brake>.4&&t.throttle<.05&&(i.vx*=Math.max(0,1-8*e),i.vz*=Math.max(0,1-8*e)),At-=i.yawRate*260,i.yawRate=rt(i.yawRate+At/_g*e,-3.6,3.6),i.x+=i.vx*e,i.z+=i.vz*e,i.yaw+=i.yawRate*e;const Ct=5800;Math.abs(i.x)>Ct&&(i.x=rt(i.x,-Ct,Ct),i.vx*=-.25),Math.abs(i.z)>Ct&&(i.z=rt(i.z,-Ct,Ct),i.vz*=-.25);const Gt=at*o+Et*l,se=at*c+Et*h;i.axB=ue(i.axB,Gt,9,e),i.ayB=ue(i.ayB,se,9,e),i.engineLoad=ue(i.engineLoad,t.throttle,8,e);const Xt=(X[0]+X[1]+X[2]+X[3])/4,ce=e*(3+Math.max(0,i.speed)*.42),O=Math.min(Xt,i.gyPrev+ce);i.gyPrev=O;const Ae=O+fh+Sg;i.airborne=i.y-Ae>.18;const Ht=Ae-i.y;let Vt=-Er;if(!i.airborne&&Ht>0){const W=Math.min(Ht,sc);Vt+=W*ph-i.vy*yg}i.vy+=Vt*e,i.y+=i.vy*e;const Tt=(X[0]+X[1])/2,ee=(X[2]+X[3])/2,wt=(X[0]+X[2])/2,A=(X[1]+X[3])/2,S=Math.atan2(ee-Tt,ua),G=Math.atan2(A-wt,mi*.975),$=rt(-L*.0042,-.05,.05),J=rt(N*.0042,-.06,.06);i.pitch=ue(i.pitch,rt(S,-.35,.35)+$,10,e),i.roll=ue(i.roll,rt(-G,-.35,.35)+J,10,e)}function Dg(){return{hint:0,steer:0}}const Ig=4.2;function Ug(i,t,e,n,s,r,a){const o={steer:0,throttle:0,brake:0,recapture:!1,onRoad:!1},l=i.nearest(t.x,t.z,a.hint);a.hint=l.i;const c=l.dist<30;o.onRoad=c;const h=l.s,u=rt((Math.abs(t.beta)-.09)*4.5,0,1);if(s){const d=Math.max(t.speed,2);if(c){const m=rt(d*1.05,12,68),g=i.pointAt(h+m),v=Math.atan2(g.z-t.z,g.x-t.x);let f=Xl(v,t.yaw)*(1.45/(1+d*.012));const M=-Math.sin(l.heading),_=Math.cos(l.heading),x=(t.x-l.x)*M+(t.z-l.z)*_;f-=rt(x,-8,8)*.05,f+=rt(t.beta*.85,-.7,.7)*u,f-=rt(t.yawRate*.16,-.45,.45)*u,f*=1-.45*u,o.steer=ue(a.steer,rt(f,-1,1),6.5,e)}else{o.recapture=!0;const m=i.pointAt(l.s+rt(10+l.dist*1.7,14,85)),g=Math.atan2(m.z-t.z,m.x-t.x),v=Xl(g,t.yaw),p=-Math.sin(l.heading),f=Math.cos(l.heading),M=(t.x-l.x)*p+(t.z-l.z)*f;let _=v*1.7-rt(M,-16,16)*.032;o.steer=ue(a.steer,rt(_,-1,1),6.5,e)}a.steer=o.steer}if(r){const d=Math.max(t.speed,.1),m=rt(d*d/4.6,40,260),g=i.curvMaxAhead(h,m),v=g>1e-4?Math.sqrt(Ig/g):999;let p=Math.min(n/3.6,v*.8);c||(p=Math.min(p,10.5)),p*=c?rt(1-l.dist/12,.45,1):.9,u>.4&&(p*=.6);const f=p-t.speed;o.throttle=rt(f*.3,0,1),o.brake=t.speed>p+1.2?rt((t.speed-p)*.24,0,.9):0,s&&(o.brake*=1-.35*rt(Math.abs(o.steer)*1.3,0,1))}return o}function le(i,t,e,n,s,r,a){const o=new dn(i,t,e),l=new Qt(o,a);return l.position.set(n,s,r),l}function sr(i,t,e,n,s,r,a,o){const l=le(i,t,e,n,s,r,o);return l.rotation.z=a,l}function lc(i=15225903){const t=new ze,e=new ze;t.add(e);const n=new Cn({color:i,metalness:.22,roughness:.36}),s=new Cn({color:1316380,metalness:.1,roughness:.62}),r=new Cn({color:1450542,metalness:.35,roughness:.12,transparent:!0,opacity:.9}),a=new Cn({color:2237741,metalness:.2,roughness:.5}),o=new Cn({color:10133672,metalness:.75,roughness:.3}),l=L=>(L.castShadow=!0,L);e.add(l(le(4.3,.4,1.78,0,.5,0,n))),e.add(l(sr(1.15,.3,1.72,1.55,.63,0,-.1,n))),e.add(l(sr(.9,.3,1.7,-1.78,.68,0,.14,n))),e.add(l(le(1.9,.42,1.52,-.2,.93,0,n))),e.add(l(sr(.62,.44,1.46,.78,.92,0,-.42,r))),e.add(l(sr(.52,.4,1.42,-1.18,.94,0,.5,r))),e.add(le(1.5,.3,.05,-.2,.97,.765,r)),e.add(le(1.5,.3,.05,-.2,.97,-.765,r)),e.add(le(1.28,.05,1.4,-.25,1.16,0,n)),e.add(le(1.28,.02,.42,-.25,1.185,0,a)),e.add(le(.5,.26,1.8,2.05,.42,0,s)),e.add(le(.55,.08,1.86,2.2,.26,0,s)),e.add(le(.45,.28,1.78,-2.02,.42,0,s)),e.add(le(.4,.1,1.7,-2.1,.24,0,s)),e.add(le(2.7,.12,.14,0,.27,.9,s)),e.add(le(2.7,.12,.14,0,.27,-.9,s)),e.add(l(le(.34,.05,1.76,-2.02,1.14,0,a))),e.add(le(.32,.16,.05,-2.02,1.1,.88,a)),e.add(le(.32,.16,.05,-2.02,1.1,-.88,a)),e.add(le(.07,.26,.07,-2,1,.62,a)),e.add(le(.07,.26,.07,-2,1,-.62,a)),e.add(le(.2,.09,.1,.62,1.04,.94,a)),e.add(le(.2,.09,.1,.62,1.04,-.94,a));for(const L of[.45,-.45]){const N=new Qt(new jn(.055,.055,.18,10),o);N.rotation.z=Math.PI/2,N.position.set(-2.18,.36,L),e.add(N)}const c=new qe({color:3343621}),h=le(.06,.11,1.6,-2.24,.72,0,c);e.add(h),e.add(le(.05,.06,1.3,-2.24,.58,0,a));const u=new qe({color:16118488}),d=le(.06,.1,1.44,2.26,.62,0,u);e.add(d),e.add(le(.05,.05,1.2,2.27,.5,0,s));const m=[],g=new Mr(.235,.115,7,18),v=new jn(.21,.21,.2,12);v.rotateX(Math.PI/2);const p=new Mr(.205,.022,5,14),f=new jn(.13,.13,.035,10);f.rotateX(Math.PI/2);const M=new dn(.05,.36,.045),_=new Cn({color:1381914,roughness:.92}),x=new Cn({color:14080738,metalness:.7,roughness:.3}),C=new Cn({color:3816772,metalness:.5,roughness:.55,emissive:16734744,emissiveIntensity:0}),E=[[1.22,.87],[1.22,-.87],[-1.38,.83],[-1.38,-.83]];for(const[L,N]of E){const q=new ze,D=new ze,K=new Qt(g,_);K.castShadow=!0;const B=new Qt(v,x),Q=new Qt(p,x);Q.position.z=.1;const tt=new Qt(p,x);tt.position.z=-.1;const ht=new Qt(f,C);D.add(K,B,Q,tt,ht);for(let At=0;At<6;At++){const Wt=new Qt(M,x);Wt.rotation.z=At/6*Math.PI,Wt.position.z=.09*Math.sign(N),D.add(Wt)}q.add(D),q.position.set(L,.335,N),q.spin=D,m.push(q),t.add(q)}const T=new b0(16772811,0,85,.62,.75,1.55);T.position.set(2.1,.72,0);const R=new pe;R.position.set(34,-1.6,0),T.target=R,T.castShadow=!1,t.add(T,R);const y=new qe({color:16772542,transparent:!0,opacity:0,blending:Es,depthWrite:!1});{const L=document.createElement("canvas");L.width=L.height=128;const N=L.getContext("2d"),q=N.createRadialGradient(64,64,4,64,64,64);q.addColorStop(0,"rgba(255,255,255,0.85)"),q.addColorStop(.55,"rgba(255,255,255,0.32)"),q.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=q,N.fillRect(0,0,128,128);const D=new ih(L);y.map=D,y.alphaMap=D}const b=new Qt(new vi(15,8.5),y);b.rotation.x=-Math.PI/2,b.position.set(7.4,-.28,0),b.renderOrder=2,t.add(b);const P=new qe({color:16754240,transparent:!0,opacity:.9,blending:Es,depthWrite:!1,side:Oe}),I=[];for(const L of[.45,-.45]){const N=new Qt(new vi(.5,.28),P);N.rotation.y=Math.PI/2,N.position.set(-2.34,.36,L),N.visible=!1,I.push(N),t.add(N)}return{group:t,bodyGroup:e,wheels:m,brakeLights:h,headLights:d,setPaint(L){n.color.setHex(L)},setHeadlights(L){u.color.setHex(L?16775388:3816773)},setBrakeGlow(L){C.emissiveIntensity=L*2.4},setBeam(L){T.intensity=L*130,y.opacity=L*.09},flashExhaust(L){for(const N of I)N.visible=L}}}const Ng=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Fg=`
varying vec3 vDir;
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 sunColor;
uniform vec3 sunDir;
uniform float haze;
uniform float uTime;
uniform float uDaylight;
uniform float uOvercast;

float skyHash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float skyNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = skyHash(i);
  float b = skyHash(i + vec2(1.0, 0.0));
  float c = skyHash(i + vec2(0.0, 1.0));
  float d = skyHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float skyFbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * skyNoise(p);
    p = p * 2.13 + vec2(7.7, 3.1);
    a *= 0.5;
  }
  return v;
}
void main() {
  vec3 dir = normalize(vDir);
  float t = clamp(dir.y * 1.4 + 0.12, 0.0, 1.0);
  // overcast washes the gradient toward a flat gray ceiling — sky reads as
  // one system with the fog/lights the game dims in step
  vec3 ocGray = vec3(0.52, 0.55, 0.60);
  vec3 ocGrayTop = vec3(0.30, 0.33, 0.38);
  vec3 top2 = mix(topColor, ocGrayTop, uOvercast);
  vec3 hor2 = mix(horizonColor, ocGray, uOvercast);
  vec3 col = mix(hor2, top2, pow(t, 0.7));
  float sun = max(dot(dir, normalize(sunDir)), 0.0);
  float sunVis = 1.0 - uOvercast * 0.92;              // sun blots out under cloud
  col += sunColor * pow(sun, 220.0) * 2.2 * sunVis;   // disc
  col += sunColor * pow(sun, 8.0) * 0.28 * haze * sunVis; // glow
  // cloud layer: ray hits a virtual ceiling plane, fbm shapes the cover
  if (dir.y > 0.015) {
    vec2 cp = dir.xz / (dir.y + 0.14) * 1.9;
    cp += vec2(uTime * 0.0085, uTime * 0.0031);
    float cl = skyFbm(cp * 2.35);
    cl = smoothstep(0.52, 0.74, cl);
    cl *= smoothstep(0.015, 0.14, dir.y);           // dissolve at the horizon
    float shade = 0.55 + 0.45 * skyNoise(cp * 5.2 + vec2(0.0, uTime * 0.004));
    vec3 cloudCol = mix(vec3(1.02, 1.0, 0.97), sunColor * 1.05, 0.3) * shade;
    cloudCol = mix(cloudCol * 0.22, cloudCol, clamp(uDaylight + 0.15, 0.0, 1.0));
    // overcast fills the gaps: cover thickens and darkens toward gray slate
    cl = mix(cl, 0.85, uOvercast * 0.75);
    cloudCol = mix(cloudCol, vec3(0.34, 0.36, 0.40) * clamp(uDaylight + 0.25, 0.1, 1.0), uOvercast * 0.85);
    col = mix(col, cloudCol, cl * 0.78);
  }
  gl_FragColor = vec4(col, 1.0);
}`;class kg{mesh;sun;ambient;mat;daylight=1;constructor(){this.mat=new be({vertexShader:Ng,fragmentShader:Fg,side:De,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new Mt(3040184)},horizonColor:{value:new Mt(11460850)},sunColor:{value:new Mt(16773836)},sunDir:{value:new F(.5,.6,.3)},haze:{value:1},uTime:{value:0},uDaylight:{value:1},uOvercast:{value:0}}}),this.mesh=new Qt(new Lo(1,24,12),this.mat),this.mesh.scale.setScalar(4e3),this.mesh.frustumCulled=!1,this.sun=new S0(16777215,2.6),this.sun.position.set(300,500,200),this.ambient=new _0(12441855,4870719,.9)}update(t,e,n,s,r=0){const a=(t-6)/13,o=Math.sin(Math.PI*Math.min(1,Math.max(0,a))),l=Math.PI*a*1.15+.4,c=new F(Math.cos(l),Math.max(o,-.25),Math.sin(l)*.6).normalize();this.daylight=Math.min(1,Math.max(0,o*1.4)),this.mat.uniforms.sunDir.value.copy(c);const h=new Mt(3040184).lerp(new Mt(659504),1-this.daylight),u=new Mt(11460850).lerp(new Mt(16757355),Math.max(0,1-Math.abs(o-.12)*3.2)*.85).lerp(new Mt(1054252),1-this.daylight),d=new Mt(16773321).lerp(new Mt(16747325),Math.max(0,1-o*2.4));this.mat.uniforms.topColor.value.copy(h),this.mat.uniforms.horizonColor.value.copy(u),this.mat.uniforms.sunColor.value.copy(d),this.mat.uniforms.uDaylight.value=this.daylight,this.mat.uniforms.uOvercast.value=r,this.sun.position.copy(c).multiplyScalar(600),this.sun.intensity=2.85*Math.max(.12,o)*(1-.68*r),this.sun.color.copy(d).lerp(new Mt(16777215),.55),this.ambient.intensity=.3+.54*this.daylight+.34*r,this.ambient.color.copy(u).lerp(new Mt(this.daylight>.2?12441855:5926805),.5),e.color.copy(u).lerp(h,.25),r>.01&&e.color.lerp(new Mt(9344931),r*.65);const m=this.sun.shadow.camera;m.left=-s,m.right=s,m.top=s,m.bottom=-s,m.near=50,m.far=1500,m.updateProjectionMatrix(),this.mesh.position.set(n.position.x,0,n.position.z)}tick(t){this.mat.uniforms.uTime.value+=t}follow(t,e){this.mesh.position.set(t,0,e)}setExtent(t){this.mesh.scale.setScalar(Math.max(500,t*.95))}}const rr=850,Wn=46,pa=20,Og=23,cc=5.5;class zg{state="clear";mode="auto";overcast=0;rain=0;wet=0;gustFX=0;gustFZ=0;event=null;ocTarget=0;rainTarget=0;timer=0;thunderT=18;gustPhase=0;constructor(){this.timer=75+Math.random()*90}decide(){const t=Math.random();this.state==="clear"?this.state=t<.42?"overcast":"clear":this.state==="overcast"?this.state=t<.5?"rain":t<.72?"clear":"overcast":this.state=t<.62?"overcast":"clear",this.mode==="clear"&&(this.state="clear"),this.mode==="rain"&&(this.state="rain"),this.timer=this.state==="clear"?95+Math.random()*130:this.state==="overcast"?40+Math.random()*55:45+Math.random()*70,this.state!=="clear"&&this.ocTarget<.25&&(this.event=this.state==="rain"?"WEATHER: RAIN ROLLING IN":"WEATHER: CLOUDS BUILDING"),this.state==="clear"&&this.ocTarget>.4&&(this.event="WEATHER: CLEARING UP")}update(t){this.timer-=t,this.timer<=0&&this.decide(),this.mode==="clear"?(this.ocTarget=0,this.rainTarget=0):this.mode==="rain"?(this.ocTarget=.85,this.rainTarget=1):(this.ocTarget=this.state==="clear"?.04:this.state==="overcast"?.72:.88,this.rainTarget=this.state==="rain"?1:0);const e=this.ocTarget>this.overcast?5.5:7.5;this.overcast+=(this.ocTarget-this.overcast)*Math.min(1,t/(e/4)),this.rain+=(this.rainTarget-this.rain)*Math.min(1,t/3.2),this.rain<.004&&this.rainTarget===0&&(this.rain=0),this.overcast<.004&&this.ocTarget<.05&&(this.overcast=0),this.rain>.25?this.wet=Math.min(1,this.wet+t*.35):this.wet=Math.max(0,this.wet-t*.028),this.gustPhase+=t*(.35+this.rain*.5);const n=260*this.overcast+620*this.rain,s=Math.sin(this.gustPhase*1.7)*.6+Math.sin(this.gustPhase*3.9+1.3)*.4,r=Math.cos(this.gustPhase*1.3+.7)*.6+Math.sin(this.gustPhase*2.8)*.4;this.gustFX=s*n,this.gustFZ=r*n,this.thunderT-=t,this.rain>.7&&this.thunderT<=0&&(this.thunderT=22+Math.random()*40,this.event="THUNDER")}label(){return this.mode==="clear"?"CLEAR":this.mode==="rain"||this.rain>.4?"RAIN":this.overcast>.4?"OVERCAST":"CLEAR"}}class Bg{points;geo;pos;vel;n=rr;constructor(){this.pos=new Float32Array(rr*3),this.vel=new Float32Array(rr);for(let e=0;e<rr;e++)this.pos[e*3]=(Math.random()-.5)*Wn,this.pos[e*3+1]=Math.random()*pa,this.pos[e*3+2]=(Math.random()-.5)*Wn,this.vel[e]=.75+Math.random()*.5;this.geo=new Me,this.geo.setAttribute("position",new ie(this.pos,3));const t=new eh({color:11454168,size:.16,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,fog:!0});this.points=new nh(this.geo,t),this.points.frustumCulled=!1,this.points.renderOrder=5}update(t,e,n,s,r,a,o){const l=this.points.material;if(this.points.visible=e>.02,!this.points.visible)return;l.opacity=Math.min(.5,e*.5);const c=Math.hypot(a,o)||1,h=a/c*cc,u=o/c*cc,d=this.pos,m=s+pa*.72,g=s-pa*.4;for(let v=0;v<this.n;v++){const p=v*3,f=Og*this.vel[v]*t;d[p+1]-=f,d[p]+=h*t*this.vel[v],d[p+2]+=u*t*this.vel[v],d[p+1]<g?(d[p+1]=m+Math.random()*3,d[p]=n+(Math.random()-.5)*Wn,d[p+2]=r+(Math.random()-.5)*Wn):(Math.abs(d[p]-n)>Wn*.6&&(d[p]=n+(Math.random()-.5)*Wn),Math.abs(d[p+2]-r)>Wn*.6&&(d[p+2]=r+(Math.random()-.5)*Wn))}this.geo.attributes.position.needsUpdate=!0}}const Bi=2.7,ma=1.15,Gg=470,hc=170,Hg=360,uc=[12106948,5923952,8014394,3622492,9407100,2569276,7233350];function En(i,t,e,n,s,r,a,o){const l=new dn(i,t,e);a!==0&&l.rotateZ(a),l.translate(n,s,r);const c=new Mt(o),h=l.attributes.position.count,u=new Float32Array(h*3);for(let d=0;d<h;d++)u[d*3]=c.r,u[d*3+1]=c.g,u[d*3+2]=c.b;return l.setAttribute("color",new ie(u,3)),l}function Vg(i,t,e){const n=uc[i%uc.length],s=1316378,r=1713198,a=[],o=(...d)=>a.push(...d);o(En(4.1,.52,1.72,0,.52,0,0,n)),o(En(1.9,.5,1.56,-.25,.98,0,0,n)),o(En(.6,.36,1.5,.85,.95,0,-.4,r)),o(En(.55,.34,1.46,-1.12,.95,0,.42,r)),o(En(4.24,.18,1.78,0,.26,0,0,s));for(const[d,m]of[[1.32,.82],[1.32,-.82],[-1.3,.82],[-1.3,-.82]])o(En(.62,.62,.24,d,.31,m,0,s));const l=new Qt(ts(a,!1),e);l.castShadow=!0;const c=[En(.08,.12,.34,2.06,.58,.55,0,16774876),En(.08,.12,.34,2.06,.58,-.55,0,16774876),En(.08,.13,1.5,-2.06,.6,0,0,16722458)],h=new Qt(ts(c,!1),t),u=new ze;return u.add(l,h),u}class Wg{group=new ze;count;cars=[];path;lightsMat;bodyMat;paintCursor=0;hint=0;constructor(t,e){this.path=t,this.lightsMat=new qe({vertexColors:!0,color:9079434}),this.bodyMat=new Rn({vertexColors:!0}),this.count=Math.max(0,Math.round(e));for(let n=0;n<this.count;n++)this.spawnCar(!0);this.group.visible=this.count>0}setCount(t){const e=Math.max(0,Math.min(8,Math.round(t)));for(;this.cars.length>e;){const n=this.cars.pop();this.group.remove(n.mesh)}for(;this.cars.length<e;)this.spawnCar(!0);this.count=e,this.group.visible=e>0}spawnCar(t){const e=ln(this.cars.length,91,7)<.58?1:-1,n=Vg(this.paintCursor++,this.lightsMat,this.bodyMat);this.group.add(n);const s={s:0,dir:e,v:0,cruise:12.5+ln(this.paintCursor,37,11)*7,mesh:n,painted:!0};this.cars.push(s),this.respawn(s,t,0,0)}respawn(t,e,n,s){const r=this.path.nearest(n,s,0),a=e?Math.min(this.path.length*.5,120):r.s,o=hc+Math.random()*(Hg-hc);let l=a+(e?o*(.4+Math.random()*.9):o);t.dir===-1&&(l=a+o*(1+Math.random()*.8)),l=Math.max(30,Math.min(this.path.length-40,l));for(let c=0;c<8;c++){let h=!1;for(const u of this.cars)if(!(u===t||u.dir!==t.dir)&&Math.abs(u.s-l)<26){h=!0,l+=30;break}if(!h)break}t.s=l,t.v=t.cruise*(.5+Math.random()*.5)}setNight(t){this.lightsMat.color.setHex(t?16777215:7829367)}update(t,e,n){if(this.count===0)return;const s=this.path.nearest(e,n,this.hint);this.hint=s.i,s.s;const r=this.path.length;for(const a of this.cars){const o=7+a.v*1.5;let l=a.cruise;for(const f of this.cars){if(f===a||f.dir!==a.dir)continue;let M=(f.s-a.s)*a.dir;M>0&&M<o+8&&(l=Math.min(l,Math.max(2,f.v*.92-(o+8-M)*.3)))}{const f=a.s+o*a.dir,M=this.path.pointAt(Math.max(30,Math.min(r-10,f))),_=Math.sin(M.heading),x=-Math.cos(M.heading),C=a.dir===1?_:-_,E=a.dir===1?x:-x,T=M.x+C*(a.dir===1,Bi),R=M.z+E*(a.dir===1,Bi),y=Math.cos(M.heading)*a.dir,b=Math.sin(M.heading)*a.dir,P=e-T,I=n-R,L=P*y+I*b,N=P*-b+I*y;L>-2&&L<o+12&&Math.abs(N)<3.6&&(l=Math.min(l,Math.max(0,(L-6)*.8)))}a.v<l?a.v=Math.min(l,a.v+4.2*t):a.v=Math.max(l,a.v-8.5*t),a.s+=a.v*a.dir*t,a.s<25&&(a.s=r-60),a.s>r-30&&(a.s=Math.max(30,r-30));const c=Math.hypot(a.mesh.position.x-e,a.mesh.position.z-n);!Number.isNaN(c)&&(c>Gg||a.v<.5&&c>240)&&this.respawn(a,!1,e,n);const h=Math.max(30,Math.min(r-10,a.s)),u=this.path.pointAt(h),d=Math.sin(u.heading),m=-Math.cos(u.heading),g=d*a.dir,v=m*a.dir;a.mesh.position.set(u.x+g*Bi,u.y,u.z+v*Bi);const p=a.dir===1?u.heading:u.heading+Math.PI;a.mesh.rotation.y=-p}}collectCircles(t,e,n,s){for(const r of this.cars){const a=r.mesh.position,o=a.x-t,l=a.z-e;o*o+l*l>(n+ma+2)*(n+ma+2)||s.push(a.x,a.z,ma)}}nearestDist(t,e){let n=1/0;for(const s of this.cars){const r=s.mesh.position,a=Math.hypot(r.x-t,r.z-e);a<n&&(n=a)}return n}}const mh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class as{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xg=new Ao(-1,1,1,-1,0,1);class qg extends Me{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const Yg=new qg;class Uo{constructor(t){this._mesh=new Qt(Yg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class fo extends as{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=As.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Uo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class dc extends as{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Kg extends as{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Zg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Pt);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fo(mh),this.copyPass.material.blending=Dn,this.clock=new w0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}dc!==void 0&&(a instanceof dc?n=!0:a instanceof Kg&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class jg extends as{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Mt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const $g={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Mt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class es extends as{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Pt(t.x,t.y):new Pt(256,256),this.clearColor=new Mt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new hn(r,a,{type:In});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const m=new hn(r,a,{type:In});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}const o=$g;this.highPassUniforms=As.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Pt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=mh;this.copyUniforms=As.clone(h.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Es,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Mt,this.oldClearAlpha=1,this.basic=new qe,this.fsQuad=new Uo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Pt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=es.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=es.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Pt(.5,.5)},direction:{value:new Pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}es.BlurDirectionX=new Pt(1,0);es.BlurDirectionY=new Pt(0,1);const Jg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Qg extends as{constructor(){super();const t=Jg;this.uniforms=As.clone(t.uniforms),this.material=new v0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Uo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Tc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const tx={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Pt(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		// FXAA algorithm from NVIDIA, C# implementation by Jasper Flick, GLSL port by Dave Hoskins
		// http://developer.download.nvidia.com/assets/gamedev/files/sdk/11/FXAA_WhitePaper.pdf
		// https://catlikecoding.com/unity/tutorials/advanced-rendering/fxaa/

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;
			
			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {
				
				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );
			
		}`},ex={uniforms:{tDiffuse:{value:null},vignette:{value:1},grain:{value:0},time:{value:0},aspect:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float vignette;
    uniform float grain;
    uniform float time;
    uniform float aspect;
    varying vec2 vUv;
    float rand(vec2 co) { return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      if (vignette > 0.0) {
        vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
        float v = 1.0 - dot(p, p) * 0.55 * vignette;
        c.rgb *= clamp(v, 0.0, 1.0);
      }
      if (grain > 0.0) {
        float g = (rand(vUv * vec2(1920.0, 1080.0) + time) - 0.5) * grain;
        c.rgb += g * 0.055;
      }
      gl_FragColor = c;
    }`};class nx{constructor(t,e,n){this.scene=t,this.camera=e,this.renderer=n}composer=null;bloom=null;vg=null;fxaa=null;key="";w=0;h=0;dpr=1;configure(t,e,n,s,r){const a=`${t}|${e}|${n}|${s}`;if(a===this.key&&this.composer){this.vg&&(this.vg.uniforms.time.value=r);return}if(this.key=a,!t&&!e&&!n&&!s){this.composer=null,this.bloom=this.vg=this.fxaa=null;return}const o=new Zg(this.renderer);if(o.addPass(new jg(this.scene,this.camera)),t){const l=new es(new Pt(256,256),.45,.5,.82);o.addPass(l),this.bloom=l}else this.bloom=null;if(e||n){const l=new fo(ex);l.uniforms.vignette.value=e?1:0,l.uniforms.grain.value=n?1:0,o.addPass(l),this.vg=l}else this.vg=null;if(s){const l=new fo(tx);o.addPass(l),this.fxaa=l}else this.fxaa=null;o.addPass(new Qg),this.composer=o,this.setSize(this.w,this.h,this.dpr)}setSize(t,e,n){if(this.w=t,this.h=e,this.dpr=n,!this.composer)return;this.composer.setSize(t,e);const s=Math.floor(t*n),r=Math.floor(e*n);this.fxaa&&this.fxaa.material.uniforms.resolution.value.set(1/s,1/r),this.vg&&(this.vg.uniforms.aspect.value=t/e),this.bloom&&this.bloom.setSize(Math.max(160,s>>1),Math.max(160,r>>1))}render(t){this.composer?(this.vg&&(this.vg.uniforms.time.value+=t),this.composer.render(t)):this.renderer.render(this.scene,this.camera)}}const ri=900,ga={r:Nt(.165),g:Nt(.152),b:Nt(.135)},fc=Nt(.055),pc=Nt(.055),mc=Nt(.062);class ix{mesh;cursor=0;ages;baseColors;m4=new te;q=new _i;up=new F(0,1,0);scale=new F;pos=new F;enabled=!0;persistent=!1;constructor(){const t=new vi(1,1);t.rotateX(-Math.PI/2);const e=new qe({transparent:!0,opacity:.46,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});this.mesh=new qn(t,e,ri),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Pe),this.ages=new Float32Array(ri),this.baseColors=new Float32Array(ri*3);const n=new Mt(fc,pc,mc);for(let s=0;s<ri;s++)this.mesh.setColorAt(s,n),this.baseColors[s*3]=n.r,this.baseColors[s*3+1]=n.g,this.baseColors[s*3+2]=n.b;this.mesh.instanceColor&&this.mesh.instanceColor.setUsage(Pe)}add(t,e,n,s,r,a,o,l){if(!this.enabled)return;const c=this.cursor;this.cursor=(this.cursor+1)%ri;const h=s-t,u=a-n,d=Math.hypot(h,u);if(d<.02)return;const m=Math.atan2(u,h);this.q.setFromAxisAngle(this.up,-m+Math.PI/2),this.pos.set((t+s)/2,(e+r)/2+.03,(n+a)/2),this.scale.set(o,1,d+.05),this.m4.compose(this.pos,this.q,this.scale),this.mesh.setMatrixAt(c,this.m4),this.mesh.instanceMatrix.needsUpdate=!0;const g=new Mt(fc*l,pc*l,mc*l);this.mesh.setColorAt(c,g),this.baseColors[c*3]=g.r,this.baseColors[c*3+1]=g.g,this.baseColors[c*3+2]=g.b,this.ages[c]=0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.mesh.count<ri&&(this.mesh.count=Math.min(ri,Math.max(this.mesh.count,c+1)))}update(t){if(this.persistent)return;const e=new Mt;let n=!1;for(let s=0;s<this.mesh.count;s++){if(this.ages[s]+=t,this.ages[s]>14)continue;const r=Math.min(1,this.ages[s]/14),a=this.baseColors[s*3],o=this.baseColors[s*3+1],l=this.baseColors[s*3+2];e.setRGB(a+(ga.r-a)*r,o+(ga.g-o)*r,l+(ga.b-l)*r),this.mesh.setColorAt(s,e),n=!0}n&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.mesh.count=0,this.cursor=0}}const pn=320;function sx(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.5,"rgba(255,255,255,0.28)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ih(i)}class rx{points;pos;vel;life;maxLife;size;alpha;growth;cursor=0;geo;amount=1;constructor(){this.pos=new Float32Array(pn*3),this.vel=new Float32Array(pn*3),this.life=new Float32Array(pn),this.maxLife=new Float32Array(pn),this.size=new Float32Array(pn),this.alpha=new Float32Array(pn),this.growth=new Float32Array(pn),this.geo=new Me,this.geo.setAttribute("position",new ie(this.pos,3).setUsage(Pe)),this.geo.setAttribute("psize",new ie(this.size,1).setUsage(Pe)),this.geo.setAttribute("palpha",new ie(this.alpha,1).setUsage(Pe));const t=new be({transparent:!0,depthWrite:!1,uniforms:{map:{value:sx()}},vertexShader:`
        attribute float psize;
        attribute float palpha;
        varying float vAlpha;
        void main() {
          vAlpha = palpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          // was 240: at the tighter chase distance a grown sprite covered the
          // whole road behind the car as a white flare
          gl_PointSize = min(psize * (170.0 / -mv.z), 96.0);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D map;
        varying float vAlpha;
        void main() {
          vec4 c = texture2D(map, gl_PointCoord);
          gl_FragColor = vec4(c.rgb, c.a * vAlpha);
        }`});this.points=new nh(this.geo,t),this.points.frustumCulled=!1;for(let e=0;e<pn;e++)this.pos[e*3+1]=-1e3}spawn(t,e,n,s,r,a,o,l){if(this.amount<=.01||Math.random()>this.amount)return;const c=this.cursor;this.cursor=(this.cursor+1)%pn,this.pos[c*3]=t,this.pos[c*3+1]=e,this.pos[c*3+2]=n,this.vel[c*3]=s*.25+(Math.random()-.5)*1.6,this.vel[c*3+1]=1.1+Math.random()*1.4,this.vel[c*3+2]=r*.25+(Math.random()-.5)*1.6,this.life[c]=o,this.maxLife[c]=o,this.size[c]=a,this.growth[c]=l,this.alpha[c]=.3}update(t){for(let e=0;e<pn;e++){if(this.life[e]<=0)continue;if(this.life[e]-=t,this.life[e]<=0){this.pos[e*3+1]=-1e3,this.alpha[e]=0;continue}this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t,this.vel[e*3]*=1-.7*t,this.vel[e*3+2]*=1-.7*t;const n=this.life[e]/this.maxLife[e];this.alpha[e]=Math.min(.3,n*.62),this.size[e]+=this.growth[e]*t}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.psize.needsUpdate=!0,this.geo.attributes.palpha.needsUpdate=!0}}const xa=["chase","chasefar","hood","orbit","top","cinematic","free"],ax={chase:"CHASE",chasefar:"CHASE FAR",hood:"HOOD",orbit:"ORBIT",top:"TOP",cinematic:"CINEMATIC",free:"FREE CAM",photo:"PHOTO"},gc=new F,ar=new F;class ox{constructor(t){this.cam=t}mode="chase";orbitYaw=0;orbitPitch=.32;orbitDist=9;chaseLook=0;chaseZoom=1;cineTimer=0;cineAngle=0;cineDist=8;cineHeight=2.4;pos=new F(0,5,-10);lookAt=new F;shake=0;freePos=new F(0,8,-14);freeYaw=0;freePitch=-.3;groundY=(t,e)=>0;fovBoost=!0;shakeEnabled=!0;setGroundFn(t){this.groundY=t}next(){const t=xa.indexOf(this.mode);return this.mode=xa[(t+1)%xa.length],this.mode}set(t){if(this.mode=t,t==="free"){this.freePos.copy(this.pos);const e=gc.copy(this.lookAt).sub(this.pos);this.freeYaw=Math.atan2(e.z,e.x),this.freePitch=Math.asin(rt(e.y/Math.max(.001,e.length()),-1,1))}t==="photo"&&(this.orbitYaw=.6,this.orbitPitch=.28)}kick(t){this.shake=Math.min(1.5,this.shake+t)}update(t,e,n,s){const r=e.speed;this.mode==="orbit"||this.mode==="photo"?(this.orbitYaw-=n.lookX,this.orbitPitch=rt(this.orbitPitch+n.lookY,.05,1.35),this.orbitDist=rt(this.orbitDist*n.zoom,3.2,60)):this.mode==="free"?(this.freeYaw-=n.lookX*1.4,this.freePitch=rt(this.freePitch+n.lookY*1.4,-1.4,1.4)):(this.mode==="chase"||this.mode==="chasefar")&&(this.chaseLook+=n.lookX,this.chaseLook=rt(this.chaseLook,-2.4,2.4),Math.abs(n.lookX)<1e-4&&(this.chaseLook=ue(this.chaseLook,0,2.2,t)),this.chaseZoom=rt(this.chaseZoom*n.zoom,.55,2));let a=s;switch(this.mode){case"chase":case"chasefar":{const l=this.mode==="chasefar",c=((l?9.4:6.6)+r*.055)*this.chaseZoom,h=((l?3.3:2.3)+r*.013)*(.75+.25*this.chaseZoom),u=e.yaw+this.chaseLook,d=-Math.cos(u),m=-Math.sin(u),g=e.x+d*c,v=e.z+m*c,p=e.y+h,f=5.2+r*.05;this.pos.x=ue(this.pos.x,g,f,t),this.pos.y=ue(this.pos.y,p,6.5,t),this.pos.z=ue(this.pos.z,v,f,t),ar.set(e.x+e.vx*.18,e.y+.85,e.z+e.vz*.18),this.lookAt.lerp(ar,1-Math.exp(-9*t)),this.fovBoost&&(a=s+rt(r*.2,0,9));break}case"hood":{const l=Math.cos(e.yaw),c=Math.sin(e.yaw);this.pos.set(e.x+l*.4,e.y+1.06,e.z+c*.4),ar.set(e.x+l*30,e.y+.4,e.z+c*30),this.lookAt.copy(ar),this.fovBoost&&(a=s+rt(r*.3,0,16));break}case"orbit":case"photo":{const l=this.orbitDist,c=Math.cos(this.orbitPitch),h=Math.sin(this.orbitPitch),u=e.x+Math.sin(this.orbitYaw)*l*c,d=e.z+Math.cos(this.orbitYaw)*l*c,m=e.y+.8+l*h;this.pos.set(u,m,d),this.lookAt.set(e.x,e.y+.7,e.z),this.mode==="photo"&&(this.orbitYaw+=t*.06);break}case"top":{this.pos.set(e.x-Math.cos(e.yaw)*.001,e.y+26,e.z+.001),this.lookAt.set(e.x,e.y,e.z);break}case"cinematic":{this.cineTimer-=t,this.cineTimer<=0&&(this.cineTimer=3.2+Math.random()*2.5,this.cineAngle=Math.random()*Math.PI*2,this.cineDist=5.5+Math.random()*9,this.cineHeight=.6+Math.random()*3.4);const l=e.x+Math.sin(this.cineAngle)*this.cineDist,c=e.z+Math.cos(this.cineAngle)*this.cineDist;this.pos.x=ue(this.pos.x,l,2.2,t),this.pos.y=ue(this.pos.y,e.y+this.cineHeight,2.4,t),this.pos.z=ue(this.pos.z,c,2.2,t),this.lookAt.lerp(gc.set(e.x,e.y+.6,e.z),1-Math.exp(-5*t));break}case"free":{const l=26*t,c=Math.cos(this.freeYaw),h=Math.sin(this.freeYaw);(n.flyF||n.flyB)&&(this.freePos.x+=(n.flyF-n.flyB)*c*l,this.freePos.z+=(n.flyF-n.flyB)*h*l),(n.flyL||n.flyR)&&(this.freePos.x+=(n.flyR-n.flyL)*-h*l,this.freePos.z+=(n.flyR-n.flyL)*c*l),this.freePos.y+=(n.flyUp-n.flyDown)*l,this.pos.copy(this.freePos);const u=Math.cos(this.freePitch),d=Math.sin(this.freePitch);this.lookAt.set(this.freePos.x+c*u,this.freePos.y+d,this.freePos.z+h*u);break}}const o=this.groundY(this.pos.x,this.pos.z)+1.1;if(this.pos.y<o&&(this.pos.y=o),this.shakeEnabled&&this.shake>.001&&this.mode!=="photo"){const l=this.shake*.12;this.pos.x+=(Math.random()-.5)*l,this.pos.y+=(Math.random()-.5)*l,this.pos.z+=(Math.random()-.5)*l}this.shake=ue(this.shake,0,7,t),this.cam.position.copy(this.pos),this.cam.lookAt(this.lookAt),this.cam.fov=ue(this.cam.fov,a,6,t),this.cam.updateProjectionMatrix()}}class lx{ctx=null;master;engineGain;osc1;osc2;osc3;osc4;modOsc;modDepth;engineNoise;engineNoiseGain;engineFilter;tireGain;tireFilter;windGain;windFilter;rainGain;turboGain;turboFilter;started=!1;building=!1;vol={master:.8,engine:.7,tires:.8,wind:.6};thumpTimer=0;stillT=0;hornNodes=null;hornOn=!1;setVolumes(t,e,n,s){this.vol={master:t,engine:e,tires:n,wind:s},this.started&&(this.master.gain.value=t)}unlock(){if(!this.started){this.start();return}this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}duck(){if(!this.started||!this.ctx)return;const t=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,t,.07),this.engineNoiseGain.gain.setTargetAtTime(0,t,.07),this.tireGain.gain.setTargetAtTime(0,t,.05),this.windGain.gain.setTargetAtTime(0,t,.09),this.rainGain.gain.setTargetAtTime(0,t,.3),this.turboGain.gain.setTargetAtTime(0,t,.08),this.modDepth.gain.setTargetAtTime(0,t,.07)}suspendCtx(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}get state(){return this.ctx?this.ctx.state:"none"}get ready(){return this.started}async start(){if(!(this.started||this.building)){this.building=!0;try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx||(this.ctx=new t);const e=this.ctx;(e.state==="suspended"||e.state==="interrupted")&&e.resume().catch(()=>{}),this.master=e.createGain(),this.master.gain.value=this.vol.master;const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n),n.connect(e.destination),this.engineGain=e.createGain(),this.engineGain.gain.value=0,this.engineFilter=e.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=900,this.engineFilter.Q.value=.7,this.engineGain.connect(this.engineFilter),this.engineFilter.connect(this.master),this.osc1=e.createOscillator(),this.osc1.type="sawtooth",this.osc2=e.createOscillator(),this.osc2.type="square",this.osc3=e.createOscillator(),this.osc3.type="sawtooth",this.osc4=e.createOscillator(),this.osc4.type="square";const s=e.createGain();s.gain.value=.45;const r=e.createGain();r.gain.value=.1;const a=e.createGain();a.gain.value=.18,this.osc1.connect(this.engineGain),this.osc2.connect(s),s.connect(this.engineGain),this.osc3.connect(r),r.connect(this.engineGain),this.osc4.connect(a),a.connect(this.engineGain),this.osc1.start(),this.osc2.start(),this.osc3.start(),this.osc4.start(),this.modOsc=e.createOscillator(),this.modOsc.type="sine",this.modOsc.frequency.value=30,this.modDepth=e.createGain(),this.modDepth.gain.value=0,this.modOsc.connect(this.modDepth),this.modDepth.connect(this.engineGain.gain),this.modOsc.start();const o=e.createBuffer(1,e.sampleRate,e.sampleRate),l=o.getChannelData(0);for(let v=0;v<l.length;v++)l[v]=Math.random()*2-1;this.noiseBuf=o,this.engineNoise=e.createBufferSource(),this.engineNoise.buffer=o,this.engineNoise.loop=!0,this.engineNoiseGain=e.createGain(),this.engineNoiseGain.gain.value=0,this.engineNoise.connect(this.engineNoiseGain),this.engineNoiseGain.connect(this.engineFilter),this.engineNoise.start(),this.tireGain=e.createGain(),this.tireGain.gain.value=0,this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=1100,this.tireFilter.Q.value=2.8;const c=e.createBufferSource();c.buffer=o,c.loop=!0,c.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.master),c.start(),this.windGain=e.createGain(),this.windGain.gain.value=0,this.windFilter=e.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=500;const h=e.createBufferSource();h.buffer=o,h.loop=!0,h.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master),h.start(),this.rainGain=e.createGain(),this.rainGain.gain.value=0;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2600;const d=e.createBiquadFilter();d.type="highpass",d.frequency.value=380;const m=e.createBufferSource();m.buffer=o,m.loop=!0,m.connect(d),d.connect(u),u.connect(this.rainGain),this.rainGain.connect(this.master),m.start(),this.turboGain=e.createGain(),this.turboGain.gain.value=0,this.turboFilter=e.createBiquadFilter(),this.turboFilter.type="bandpass",this.turboFilter.frequency.value=1800,this.turboFilter.Q.value=3.5;const g=e.createBufferSource();g.buffer=o,g.loop=!0,g.connect(this.turboFilter),this.turboFilter.connect(this.turboGain),this.turboGain.connect(this.master),g.start(),this.started=!0}catch{this.started=!1}finally{this.building=!1}}}noiseBuf=null;update(t,e,n,s,r,a,o,l){if(!this.started||!this.ctx)return;const c=this.ctx.currentTime,h=(_,x,C=.045)=>_.setTargetAtTime(x,c,C),u=55+e*235;h(this.osc1.frequency,u,.03),h(this.osc2.frequency,u*.502,.03),h(this.osc3.frequency,u*2,.03),h(this.osc4.frequency,u*3.02,.03);const d=r<.6&&n<.04;this.stillT=d?this.stillT+t:0;const m=Math.min(1,Math.max(0,(this.stillT-1.2)/1.2)),g=1-m*m*(3-2*m);h(this.modOsc.frequency,Math.max(8,u*.5),.03),h(this.modDepth.gain,(.04+n*.08)*g,.05);const v=(.09+.42*n*e*1.25)*this.vol.engine*g;h(this.engineGain.gain,Math.min(.42,v)),h(this.engineFilter.frequency,620+e*1500+n*700),h(this.engineNoiseGain.gain,(.006+n*.016)*g);const p=Math.max(0,s-.09)*(a?.22:1);h(this.tireGain.gain,Math.min(.4,p*.26)*this.vol.tires,.06),h(this.tireFilter.frequency,a?420:780+p*500+r*2,.08);const f=Math.min(1,(r/55)**2);h(this.windGain.gain,f*.24*this.vol.wind,.12),h(this.windFilter.frequency,240+r*13,.12);const M=n*n*e*e;h(this.turboGain.gain,Math.min(.05,M*.05)*this.vol.engine,.09),h(this.turboFilter.frequency,1300+e*2700,.09),this.thumpTimer-=t,l>.55&&o&&this.thumpTimer<=0&&this.noiseBuf!==null&&(this.thumpTimer=.25,this.thump(Math.min(1,l)))}setRain(t){!this.started||!this.ctx||this.rainGain.gain.setTargetAtTime(t*.16*this.vol.wind,this.ctx.currentTime,.5)}pop(){if(!this.started||!this.ctx||this.noiseBuf===null)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuf;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=320,s.Q.value=1.1;const r=t.createGain();r.gain.setValueAtTime(.34,e),r.gain.exponentialRampToValueAtTime(.001,e+.09),n.connect(s),s.connect(r),r.connect(this.master),n.start(e,Math.random()*.8,.1);const a=t.createOscillator(),o=t.createGain();a.type="sine",a.frequency.setValueAtTime(88,e),a.frequency.exponentialRampToValueAtTime(42,e+.08),o.gain.setValueAtTime(.18,e),o.gain.exponentialRampToValueAtTime(.001,e+.1),a.connect(o),o.connect(this.master),a.start(e),a.stop(e+.11)}thunder(){if(!this.started||!this.ctx||this.noiseBuf===null)return;const t=this.ctx,e=t.currentTime,n=t.createOscillator(),s=t.createOscillator(),r=t.createGain();n.type="sine",s.type="sine",n.frequency.setValueAtTime(58,e),n.frequency.exponentialRampToValueAtTime(30,e+1.3),s.frequency.setValueAtTime(43,e),s.frequency.exponentialRampToValueAtTime(24,e+1.3),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.16,e+.28),r.gain.exponentialRampToValueAtTime(.001,e+1.45),n.connect(r),s.connect(r);const a=t.createBufferSource();a.buffer=this.noiseBuf;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=160;const l=t.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(.12,e+.35),l.gain.exponentialRampToValueAtTime(.001,e+1.5),a.connect(o),o.connect(l),l.connect(this.master),n.connect(r),s.connect(r),r.connect(this.master),n.start(e),s.start(e),a.start(e),n.stop(e+1.5),s.stop(e+1.5),a.stop(e+1.6)}thump(t){if(!this.started||!this.ctx)return;const e=this.ctx,n=e.createOscillator(),s=e.createGain();n.type="sine",n.frequency.value=95+t*55,n.frequency.exponentialRampToValueAtTime(48,e.currentTime+.11),s.gain.value=.3*t,s.gain.exponentialRampToValueAtTime(.001,e.currentTime+.12),n.connect(s),s.connect(this.master),n.start(),n.stop(e.currentTime+.14)}setHorn(t){if(!this.started||!this.ctx||t===this.hornOn)return;this.hornOn=t;const e=this.ctx;if(t){const n=e.createGain();n.gain.value=0;const s=e.createOscillator(),r=e.createOscillator();s.type="sawtooth",r.type="sawtooth",s.frequency.value=423,r.frequency.value=318,s.connect(n),r.connect(n);const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=1700,n.connect(a),a.connect(this.master),s.start(),r.start(),n.gain.setTargetAtTime(.11,e.currentTime,.02),this.hornNodes={o1:s,o2:r,g:n}}else if(this.hornNodes){const{o1:n,o2:s,g:r}=this.hornNodes;this.hornNodes=null,r.gain.setTargetAtTime(0,e.currentTime,.03),setTimeout(()=>{try{n.stop(),s.stop()}catch{}},200)}}shiftBlip(){if(!this.started||!this.ctx)return;const t=this.ctx,e=t.createOscillator(),n=t.createGain();e.type="triangle",e.frequency.value=980,n.gain.value=.07,n.gain.exponentialRampToValueAtTime(.001,t.currentTime+.07),e.connect(n),n.connect(this.master),e.start(),e.stop(t.currentTime+.08)}bankJingle(){if(!this.started||!this.ctx)return;const t=this.ctx;[660,880,1320].forEach((n,s)=>{const r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.value=n;const o=t.currentTime+s*.09;a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(.1,o+.02),a.gain.exponentialRampToValueAtTime(.001,o+.22),r.connect(a),a.connect(this.master),r.start(o),r.stop(o+.24)})}}class cx{constructor(t){this.units=t,this.root=document.getElementById("ui");const e=(s,r)=>{const a=document.createElement("div");return a.className=s,a.innerHTML=r,this.root.appendChild(a),a};this.speedo=document.createElement("canvas"),this.speedo.width=240,this.speedo.height=150,this.speedo.className="hud-speedo",this.root.appendChild(this.speedo),this.gearEl=e("hud-gear","D"),this.gmeter=document.createElement("canvas"),this.gmeter.width=110,this.gmeter.height=110,this.gmeter.className="hud-gmeter",this.root.appendChild(this.gmeter),this.scoreEl=e("hud-score",""),this.scoreTotal=e("hud-total","SCORE 0"),this.multEl=e("hud-mult",""),this.lapEl=e("hud-lap",""),this.fpsEl=e("hud-fps",""),this.camEl=e("hud-cam",""),this.autoEl=e("hud-auto",""),this.toastEl=e("hud-toast",""),this.minimap=document.createElement("canvas"),this.minimap.width=180,this.minimap.height=180,this.minimap.className="hud-minimap",this.root.appendChild(this.minimap);const n=document.createElement("style");n.textContent=hx,document.head.appendChild(n)}root;speedo;gmeter;scoreEl;scoreTotal;multEl;lapEl;fpsEl;toastEl;gearEl;camEl;autoEl;autoTxt="";minimap;toastTimer=0;segData=[];toast(t,e=2200){this.toastEl.textContent=t,this.toastEl.style.opacity="1",this.toastTimer=e/1e3}setCamLabel(t){this.camEl.textContent=t,this.camEl.style.opacity="1",setTimeout(()=>{this.camEl.style.opacity="0.55"},1400)}setAuto(t){t!==this.autoTxt&&(this.autoTxt=t,this.autoEl.textContent=t,this.autoEl.style.opacity=t?"1":"0")}setMinimapSegs(t){this.segData=t}setUnits(t){this.units=t}update(t,e,n,s,r,a){const o=this.speedo.getContext("2d"),l=240,c=150;o.clearRect(0,0,l,c);const h=l/2,u=c*.92,d=100,m=this.units==="kmh"?e.speed*3.6:e.speed*2.237,g=this.units==="kmh"?300:190,v=Math.PI*1.05,p=Math.PI*1.95;o.fillStyle="rgba(10,14,22,0.42)",o.beginPath(),o.arc(h,u,d+12,Math.PI,Math.PI*2),o.closePath(),o.fill(),o.lineCap="round",o.lineWidth=9,o.strokeStyle="rgba(255,255,255,0.14)",o.beginPath(),o.arc(h,u,d,v,p),o.stroke();const f=rt(m/g,0,1),M=o.createLinearGradient(0,0,l,0);M.addColorStop(0,"#4dd2ff"),M.addColorStop(1,"#ffb340"),o.strokeStyle=f>.82?"#ff5238":M,o.beginPath(),o.arc(h,u,d,v,v+(p-v)*f),o.stroke(),o.lineWidth=2,o.strokeStyle="rgba(255,255,255,0.3)";for(let T=0;T<=10;T++){const R=v+(p-v)*(T/10);o.beginPath(),o.moveTo(h+Math.cos(R)*(d-14),u+Math.sin(R)*(d-14)),o.lineTo(h+Math.cos(R)*d,u+Math.sin(R)*d),o.stroke()}const _=v+(p-v)*f;o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.moveTo(h,u),o.lineTo(h+Math.cos(_)*(d-22),u+Math.sin(_)*(d-22)),o.stroke(),o.fillStyle="#ffb340",o.beginPath(),o.arc(h,u,4.5,0,Math.PI*2),o.fill(),o.textAlign="center",o.fillStyle="#fff",o.font="bold 32px ui-monospace, monospace",o.fillText(String(Math.round(m)),h,u-18),o.font="10px ui-monospace, monospace",o.fillStyle="rgba(255,255,255,0.55)",o.fillText(this.units.toUpperCase(),h,u+14),this.gearEl.textContent=e.gear===-1?"R":e.gear===0?"N":String(e.gear);const x=this.gmeter.getContext("2d");x.clearRect(0,0,110,110),x.strokeStyle="rgba(255,255,255,0.16)",x.lineWidth=1;for(const T of[22,44])x.beginPath(),x.arc(55,55,T,0,Xe),x.stroke();x.beginPath(),x.moveTo(55,8),x.lineTo(55,102),x.moveTo(8,55),x.lineTo(102,55),x.stroke();const C=55+rt(e.ayB/22,-1,1)*44,E=55-rt(e.axB/22,-1,1)*44;x.fillStyle="#ffb340",x.beginPath(),x.arc(C,E,5,0,Xe),x.fill(),x.strokeStyle="rgba(255,179,64,0.4)",x.beginPath(),x.arc(C,E,12,0,Xe),x.stroke(),s.active?(this.scoreEl.textContent=`+${Math.round(s.current)}`,this.multEl.textContent=`x${s.multiplier.toFixed(1)}`,this.scoreEl.style.opacity="1",this.multEl.style.opacity="1"):(this.scoreEl.style.opacity="0",this.multEl.style.opacity="0"),this.scoreTotal.textContent=`SCORE ${Math.round(s.total)}  BEST ${Math.round(s.best)}`,r.active?(this.lapEl.innerHTML=`TIME ${gi(r.current)}<br>LAST ${gi(r.last)} · BEST ${gi(r.best)}`,this.lapEl.style.opacity="1"):this.lapEl.style.opacity="0",this.fpsEl.textContent=a?`${n.fps.toFixed(0)} FPS · phys ${n.stepMs.toFixed(1)}ms · ren ${n.renderMs.toFixed(1)}ms`:"",this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=.4&&(this.toastEl.style.opacity=String(Math.max(0,this.toastTimer/.4)))),this.drawMinimap(e)}drawMinimap(t){const e=this.minimap.getContext("2d"),n=180;e.clearRect(0,0,n,n),e.fillStyle="rgba(10,14,22,0.55)",e.beginPath(),e.arc(n/2,n/2,n/2-2,0,Xe),e.fill(),e.save(),e.beginPath(),e.arc(n/2,n/2,n/2-3,0,Xe),e.clip();const s=n/900,r=l=>n/2+(l-t.x)*s,a=l=>n/2+(l-t.z)*s;e.strokeStyle="rgba(180,190,205,0.7)",e.lineWidth=2;const o=this.segData;e.beginPath();for(let l=0;l<o.length;l+=8)e.moveTo(r(o[l]),a(o[l+2])),e.lineTo(r(o[l+3]),a(o[l+5]));e.stroke(),e.fillStyle="#ffb340";for(const l of Le)e.beginPath(),e.arc(r(l.x),a(l.z),4,0,Xe),e.fill();e.save(),e.translate(n/2,n/2),e.rotate(t.yaw),e.fillStyle="#4dd2ff",e.beginPath(),e.moveTo(7,0),e.lineTo(-5,4.5),e.lineTo(-5,-4.5),e.closePath(),e.fill(),e.restore(),e.restore()}}const hx=`
/* every direct #ui child is a passive overlay — EXCEPT the menu root, which
   must take pointer input (pause/settings/garage/map). The old blanket rule
   out-specifies .wd-menu-root's pointer-events:auto and made every menu
   button unclickable. */
#ui > div:not(.wd-menu-root) { position: absolute; pointer-events: none; }
.hud-speedo { position: absolute; left: calc(14px + var(--safe-l)); bottom: calc(8px + var(--safe-b)); }
.hud-gear {
  position: absolute;
  left: calc(150px + var(--safe-l)); bottom: calc(88px + var(--safe-b));
  font-size: 26px; font-weight: 800; color: #ffb340;
  background: rgba(10,14,22,0.5); border: 1px solid rgba(255,179,64,0.35);
  border-radius: 10px; padding: 2px 12px; min-width: 44px; text-align: center;
}
.hud-gmeter { position: absolute; left: calc(200px + var(--safe-l)); bottom: calc(10px + var(--safe-b)); opacity: .85; }
.hud-score {
  right: calc(50% + 60px); top: 34%; transform: translateX(50%);
  font-size: 42px; font-weight: 900; color: #ffb340; text-shadow: 0 2px 18px rgba(0,0,0,.7);
  opacity: 0; transition: opacity .25s;
}
.hud-mult {
  right: 50%; top: calc(34% + 52px); transform: translateX(50%);
  font-size: 20px; font-weight: 700; color: #4dd2ff; opacity: 0; transition: opacity .25s;
}
.hud-total {
  right: calc(16px + var(--safe-r)); top: calc(62px + var(--safe-t));
  font-size: 14px; color: rgba(255,255,255,.85); text-shadow: 0 1px 8px rgba(0,0,0,.8);
  text-align: right;
}
.hud-lap {
  right: calc(16px + var(--safe-r)); top: calc(106px + var(--safe-t));
  font-size: 13px; color: #dfe6f0; text-align: right; opacity: 0; transition: opacity .3s;
  line-height: 1.5;
}
.hud-fps {
  left: calc(12px + var(--safe-l)); top: calc(8px + var(--safe-t));
  font-size: 10px; color: rgba(255,255,255,.5); letter-spacing: .05em;
}
.hud-cam {
  left: 50%; top: calc(10px + var(--safe-t)); transform: translateX(-50%);
  font-size: 12px; letter-spacing: .3em; color: rgba(255,255,255,.8); transition: opacity .5s;
}
.hud-auto {
  left: 50%; top: calc(32px + var(--safe-t)); transform: translateX(-50%);
  font-size: 11px; font-weight: 800; letter-spacing: .22em; color: #0f131a;
  background: rgba(77,210,255,0.85); border-radius: 999px; padding: 3px 12px;
  opacity: 0; transition: opacity .3s;
}
.hud-toast {
  left: 50%; bottom: 26%; transform: translateX(-50%);
  font-size: 16px; font-weight: 700; color: #fff;
  background: rgba(14,20,30,0.62); border: 1px solid rgba(255,255,255,0.16);
  border-radius: 999px; padding: 9px 20px;
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  text-shadow: none; white-space: nowrap;
  opacity: 0; transition: opacity .3s; letter-spacing: .08em;
}
.hud-minimap { position: absolute; right: calc(16px + var(--safe-r)); bottom: calc(16px + var(--safe-b)); width: 150px; height: 150px; }

/* ---- touch mode: controls own the corners, HUD moves to free space ---- */
body.wd-touch-mode .hud-speedo {
  left: 50%; transform: translateX(-50%);
  bottom: calc(10px + var(--safe-b)); width: 200px; height: 125px;
}
body.wd-touch-mode .hud-gear {
  left: calc(50% + 46px); bottom: calc(64px + var(--safe-b)); font-size: 22px;
  padding: 1px 10px; min-width: 38px;
}
body.wd-touch-mode .hud-gmeter { display: none; }
body.wd-touch-mode .hud-minimap {
  left: calc(12px + var(--safe-l)); right: auto; bottom: auto;
  top: calc(28px + var(--safe-t)); width: 112px; height: 112px;
}
body.wd-touch-mode .hud-score { font-size: 34px; }
body.wd-touch-mode.wd-small .hud-speedo { width: 170px; height: 106px; }
body.wd-touch-mode.wd-small .hud-gear { left: calc(50% + 40px); bottom: calc(56px + var(--safe-b)); font-size: 19px; }
body.wd-touch-mode.wd-small .hud-minimap { width: 96px; height: 96px; top: calc(24px + var(--safe-t)); }
`;class Pn{constructor(t,e){this.input=t,this.settings=e,this.root=document.createElement("div"),this.root.className="wd-touch",document.getElementById("ui").appendChild(this.root);const n=document.createElement("style");n.textContent=ux,document.head.appendChild(n),this.build(),window.addEventListener("deviceorientation",s=>{let r;if(Ee.rotated)r=s.beta??0;else{const a=screen.orientation?.angle??0;a===90?r=s.beta??0:a===270?r=-(s.beta??0):r=s.gamma??0}this.tiltRaw=r})}visible=!1;root;steerL=null;steerR=null;slider=null;sliderKnob=null;tiltHint=null;steerZone=null;pedalZone=null;shiftCol=null;photoExit=null;photoShot=null;sliderPointer=-1;tiltRaw=0;lookPointer=-1;lookLastX=0;lookLastY=0;lastPinchDist=0;async requestTilt(){const t=window.DeviceOrientationEvent;if(t&&typeof t.requestPermission=="function")try{return await t.requestPermission()==="granted"}catch{return!1}return!0}btn(t,e,n){const s=document.createElement("div");return s.className=t,s.textContent=e,n.appendChild(s),s}static buzz(t=8){try{navigator.vibrate?.(t)}catch{}}build(){const t=this.input.touchState(),e=document.createElement("div");e.className="wd-steerzone",this.root.appendChild(e),this.steerZone=e,this.steerL=this.btn("wd-steerbtn","◂",e),this.steerR=this.btn("wd-steerbtn","▸",e),this.bindHold(this.steerL,()=>{t.steer=-1,Pn.buzz(6)},()=>{t.steer=0}),this.bindHold(this.steerR,()=>{t.steer=1,Pn.buzz(6)},()=>{t.steer=0}),this.slider=document.createElement("div"),this.slider.className="wd-slider",this.sliderKnob=document.createElement("div"),this.sliderKnob.className="wd-sliderknob",this.slider.appendChild(this.sliderKnob),e.appendChild(this.slider),this.slider.addEventListener("pointerdown",x=>{this.sliderPointer=x.pointerId;const C=this.slider;C&&C.setPointerCapture(x.pointerId),this.sliderMove(x)}),this.slider.addEventListener("pointermove",x=>{x.pointerId===this.sliderPointer&&this.sliderMove(x)});const n=x=>{x.pointerId===this.sliderPointer&&(this.sliderPointer=-1,t.steer=0,this.setKnob(0))};this.slider.addEventListener("pointerup",n),this.slider.addEventListener("pointercancel",n),this.tiltHint=this.btn("wd-tilthint","TILT TO STEER",e);const s=document.createElement("div");s.className="wd-pedalzone",this.root.appendChild(s),this.pedalZone=s;const r=document.createElement("div");r.className="wd-gascol";const a=document.createElement("div");a.className="wd-shiftcol";const o=this.btn("wd-shiftpaddle","▲",a),l=this.btn("wd-shiftpaddle","▼",a);this.bindHold(o,()=>{t.shiftUp=!0,Pn.buzz(8)},()=>{t.shiftUp=!1}),this.bindHold(l,()=>{t.shiftDown=!0,Pn.buzz(8)},()=>{t.shiftDown=!1}),s.appendChild(a),this.shiftCol=a,a.style.display="none";const c=document.createElement("div");c.className="wd-gascol";const h=this.btn("wd-horn","HORN",c),u=this.btn("wd-pedal wd-brake","BRAKE",c);s.appendChild(c),s.appendChild(r);const d=this.btn("wd-handbrake","DRIFT",r),m=this.btn("wd-pedal wd-gas","GAS",r);this.bindHold(u,()=>{t.brake=1},()=>{t.brake=0}),this.bindHold(m,()=>{t.throttle=1},()=>{t.throttle=0}),this.bindHold(d,()=>{t.handbrake=!0,Pn.buzz(14)},()=>{t.handbrake=!1}),this.bindHold(h,()=>{t.horn=!0,Pn.buzz(10)},()=>{t.horn=!1});const g=document.createElement("div");g.className="wd-lookzone",this.root.appendChild(g),g.addEventListener("pointerdown",x=>{this.lookPointer=x.pointerId;const C=sa(x.clientX,x.clientY);this.lookLastX=C.x,this.lookLastY=C.y,g.setPointerCapture(x.pointerId)}),g.addEventListener("pointermove",x=>{if(x.pointerId!==this.lookPointer||p.size>=2)return;const C=sa(x.clientX,x.clientY);t.lookX+=(C.x-this.lookLastX)*.0042,t.lookY+=(C.y-this.lookLastY)*.0038,t.zoom=1,this.lookLastX=C.x,this.lookLastY=C.y});const v=x=>{x.pointerId===this.lookPointer&&(this.lookPointer=-1)};g.addEventListener("pointerup",v),g.addEventListener("pointercancel",v);const p=new Map;g.addEventListener("pointerdown",x=>{p.set(x.pointerId,{x:x.clientX,y:x.clientY})}),g.addEventListener("pointermove",x=>{if(p.has(x.pointerId)&&(p.set(x.pointerId,{x:x.clientX,y:x.clientY}),p.size===2)){const C=[...p.values()],E=Math.hypot(C[0].x-C[1].x,C[0].y-C[1].y);this.lastPinchDist>0&&(t.zoom=or(this.lastPinchDist/E,.85,1.18)),this.lastPinchDist=E}});const f=x=>{p.delete(x.pointerId),p.size<2&&(this.lastPinchDist=0),p.size<2&&(t.zoom=1)};g.addEventListener("pointerup",f),g.addEventListener("pointercancel",f);const M=document.createElement("div");M.className="wd-photoexit",M.textContent="✕ EXIT",M.addEventListener("pointerdown",x=>{x.stopPropagation(),this.onPhotoExit?.()}),this.root.appendChild(M),this.photoExit=M;const _=document.createElement("div");_.className="wd-photoshot",_.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="4.4"/><path d="M4 8h3l1.6-2h6.8L17 8h3v10H4V8z"/></svg>SAVE',_.addEventListener("pointerdown",x=>{x.stopPropagation(),Pn.buzz(10),this.onPhotoSave?.()}),this.root.appendChild(_),this.photoShot=_,this.applyScheme()}setKnob(t){const e=this.sliderKnob;if(!e)return;const n=50*Math.abs(t);e.style.width=`${n}%`,t>=0?(e.style.left="50%",e.style.right="auto"):(e.style.left="auto",e.style.right="50%")}onMap=null;onPause=null;onPhotoExit=null;onPhotoSave=null;sliderMove(t){const e=this.slider;if(!e)return;const n=I0(e),s=sa(t.clientX,t.clientY),a=(or((s.x-n.x)/n.w,0,1)-.5)*2,o=or(a*1.6,-1,1);this.input.touchState().steer=o,this.setKnob(or(a,-1,1))}bindHold(t,e,n){t.addEventListener("pointerdown",r=>{r.stopPropagation(),t.setPointerCapture(r.pointerId),t.classList.add("wd-active"),e()});const s=()=>{t.classList.remove("wd-active"),n()};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",s)}applyScheme(){const t=this.settings.steerScheme;this.input.touchState().steer=0,this.setKnob(0),this.steerL.style.display=t==="buttons"?"flex":"none",this.steerR.style.display=t==="buttons"?"flex":"none",this.slider.style.display=t==="slider"?"block":"none",this.tiltHint.style.display=t==="tilt"?"block":"none"}setManualMode(t){this.shiftCol&&(this.shiftCol.style.display=t?"flex":"none")}setVisible(t){this.visible=t,this.root.style.display=t?"block":"none",document.body.classList.toggle("wd-touch-mode",t)}setPhotoMode(t){this.visible&&(this.steerZone&&(this.steerZone.style.display=t?"none":""),this.pedalZone&&(this.pedalZone.style.display=t?"none":""),this.photoExit&&(this.photoExit.style.display=t?"flex":"none"),this.photoShot&&(this.photoShot.style.display=t?"flex":"none"))}update(){this.settings.steerScheme==="tilt"?this.input.tiltGamma=this.tiltRaw:this.input.tiltGamma=0}}function or(i,t,e){return i<t?t:i>e?e:i}const ux=`
.wd-touch { position: absolute; inset: 0; pointer-events: none; z-index: 5; }
.wd-touch > div { pointer-events: auto; }
.wd-lookzone { position: absolute; inset: 0; touch-action: none; z-index: 0; }

.wd-steerzone {
  position: absolute; left: calc(12px + var(--safe-l)); bottom: calc(12px + var(--safe-b));
  display: flex; gap: 12px; align-items: flex-end; z-index: 2;
}
.wd-steerbtn {
  width: 84px; height: 84px; border-radius: 22px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: #fff; font-size: 34px; display: flex; align-items: center; justify-content: center;
  touch-action: none; user-select: none;
  box-shadow: 0 4px 16px rgba(0,0,0,0.25);
  transition: transform 60ms, background 80ms, border-color 80ms;
}
.wd-steerbtn.wd-active {
  background: rgba(77,210,255,0.30); border-color: rgba(77,210,255,0.85);
  transform: scale(0.94);
  box-shadow: 0 0 22px rgba(77,210,255,0.35);
}
.wd-slider {
  width: min(40cqw, 300px); height: 62px; border-radius: 18px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  position: relative; touch-action: none;
}
.wd-slider::before {
  content: ''; position: absolute; left: 50%; top: 12px; bottom: 12px; width: 2px;
  background: rgba(255,255,255,0.35); transform: translateX(-1px); border-radius: 2px;
}
.wd-sliderknob {
  position: absolute; top: 8px; bottom: 8px; left: 50%; width: 0;
  background: rgba(255,179,64,0.42); border-radius: 12px;
  border-right: 2.5px solid rgba(255,179,64,0.9);
}
.wd-tilthint {
  font-size: 11px; color: rgba(255,255,255,0.55); letter-spacing: .2em;
  background: none; border: none; padding-bottom: 20px;
  text-shadow: 0 1px 6px rgba(0,0,0,.8);
}

.wd-pedalzone {
  position: absolute; right: calc(12px + var(--safe-r)); bottom: calc(12px + var(--safe-b));
  display: flex; gap: 12px; align-items: flex-end; z-index: 2;
}
.wd-gascol { display: flex; flex-direction: column; gap: 10px; align-items: stretch; }
.wd-shiftcol { display: flex; flex-direction: column; gap: 10px; align-items: stretch; }
.wd-shiftpaddle {
  width: 62px; height: 44px; border-radius: 14px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: rgba(255,255,255,0.85); font-size: 16px; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  touch-action: none; user-select: none;
  transition: transform 60ms, background 80ms;
}
.wd-shiftpaddle.wd-active { background: rgba(255,179,64,0.4); transform: scale(0.94); }
.wd-pedal {
  width: 96px; height: 96px; border-radius: 24px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: #fff; font-size: 15px; font-weight: 800; letter-spacing: .1em;
  display: flex; align-items: center; justify-content: center; touch-action: none;
  user-select: none; box-shadow: 0 4px 16px rgba(0,0,0,0.25);
  transition: transform 60ms, background 80ms, border-color 80ms;
}
.wd-gas { background: rgba(38,120,74,0.34); border-color: rgba(77,210,127,0.55); }
.wd-brake { background: rgba(128,40,28,0.34); border-color: rgba(255,82,56,0.55); }
.wd-pedal.wd-active { transform: scale(0.94); }
.wd-gas.wd-active {
  background: rgba(77,210,127,0.45); border-color: rgba(77,210,127,0.95);
  box-shadow: 0 0 24px rgba(77,210,127,0.4);
}
.wd-brake.wd-active {
  background: rgba(255,82,56,0.45); border-color: rgba(255,82,56,0.95);
  box-shadow: 0 0 24px rgba(255,82,56,0.4);
}
.wd-handbrake {
  width: 96px; height: 60px; border-radius: 18px;
  background: rgba(120,80,18,0.38); border: 1.5px solid rgba(255,179,64,0.7);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: #ffcf8a; font-size: 15px; font-weight: 800; letter-spacing: .14em;
  display: flex; align-items: center; justify-content: center;
  touch-action: none; user-select: none;
  transition: transform 60ms, background 80ms;
}
.wd-handbrake.wd-active {
  background: rgba(255,179,64,0.5); color: #fff;
  transform: scale(0.94);
  box-shadow: 0 0 26px rgba(255,179,64,0.45);
}

.wd-horn {
  height: 44px; border-radius: 14px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: rgba(255,255,255,0.8); font-size: 11.5px; font-weight: 800; letter-spacing: .14em;
  display: flex; align-items: center; justify-content: center;
  touch-action: none; user-select: none;
  transition: transform 60ms, background 80ms;
}
.wd-horn.wd-active {
  background: rgba(255,210,120,0.5); color: #fff;
  transform: scale(0.94);
  box-shadow: 0 0 20px rgba(255,179,64,0.4);
}

.wd-photoexit {
  position: absolute; right: calc(12px + var(--safe-r)); top: calc(12px + var(--safe-t));
  min-width: 88px; height: 44px; padding: 0 14px; border-radius: 13px;
  background: rgba(16,22,34,0.55); border: 1px solid rgba(255,255,255,0.25);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: #fff; font-size: 13px; font-weight: 700; letter-spacing: .08em;
  display: none; align-items: center; justify-content: center; touch-action: none;
  z-index: 2;
}
.wd-photoshot {
  position: absolute; right: calc(116px + var(--safe-r)); top: calc(12px + var(--safe-t));
  min-width: 88px; height: 44px; padding: 0 14px; border-radius: 13px;
  background: rgba(255,179,64,0.22); border: 1px solid rgba(255,179,64,0.6);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: #ffcf8a; font-size: 13px; font-weight: 700; letter-spacing: .08em;
  gap: 6px;
  display: none; align-items: center; justify-content: center; touch-action: none;
  z-index: 2;
}
.wd-active { background: rgba(255,255,255,0.30) !important; }

/* smaller phones (or rotated portrait): shrink controls a bit */
body.wd-small .wd-steerbtn { width: 72px; height: 72px; font-size: 28px; }
body.wd-small .wd-pedal { width: 84px; height: 84px; }
body.wd-small .wd-handbrake { width: 84px; height: 52px; }
body.wd-small .wd-shiftpaddle { width: 54px; height: 38px; font-size: 14px; }
body.wd-small .wd-horn { height: 38px; font-size: 10.5px; }
body.wd-small .wd-slider { height: 54px; }
`,Tn={cam:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.2" r="3.4"/></svg>',map:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',rst:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 3v4h-4"/></svg>',photo:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3v5.6M12 15.4V21M3 12h5.6M15.4 12H21"/></svg>',auto:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.1"/><path d="M3.5 12h6.4M14.1 12h6.4M12 14.1V20.5M6 6.4l4 3.7M18 6.4l-4 3.7M6 17.6l4-3.7M18 17.6l-4-3.7"/></svg>',fs:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',fsExit:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',pause:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" stroke="none"><rect x="7" y="5" width="3.4" height="14" rx="1.2"/><rect x="13.6" y="5" width="3.4" height="14" rx="1.2"/></svg>'};class dx{root;visible=!0;autoBtn;fsBtn;onFsChange=()=>{const t=!!(document.fullscreenElement||document.webkitFullscreenElement);this.fsBtn.innerHTML=t?Tn.fsExit:Tn.fs,this.fsBtn.classList.toggle("wd-on",t)};constructor(t){this.root=document.createElement("div"),this.root.className="wd-topbar";const e=(o,l,c)=>{const h=document.createElement("div");return h.className="wd-topico",h.innerHTML=o,h.title=l,h.addEventListener("pointerdown",u=>u.stopPropagation()),h.addEventListener("click",u=>{u.stopPropagation(),c()}),this.root.appendChild(h),h};e(Tn.cam,"Camera (C)",t.onCam),e(Tn.map,"Map (M)",t.onMap),e(Tn.rst,"Reset to road (R)",t.onReset),e(Tn.photo,"Photo mode (P)",t.onPhoto),this.autoBtn=e(Tn.auto,"Autopilot modes",t.onAuto),this.autoBtn.classList.add("wd-autoico");const n=document.documentElement;typeof n.requestFullscreen=="function"||typeof n.webkitRequestFullscreen=="function"?(this.fsBtn=e(Tn.fs,"Fullscreen",t.onFullscreen),document.addEventListener("fullscreenchange",this.onFsChange),document.addEventListener("webkitfullscreenchange",this.onFsChange)):this.fsBtn=document.createElement("div"),e(Tn.pause,"Pause (ESC)",t.onPause).classList.add("wd-pauseico");const a=document.createElement("style");a.textContent=fx,document.head.appendChild(a),document.getElementById("ui").appendChild(this.root)}setAutoMode(t){this.autoBtn.classList.toggle("wd-on",t!==""),this.autoBtn.dataset.mode=t}setVisible(t){this.visible=t,this.root.style.display=t?"flex":"none"}setPhotoMode(t){t?this.root.style.display="none":this.visible&&(this.root.style.display="flex")}dispose(){document.removeEventListener("fullscreenchange",this.onFsChange),document.removeEventListener("webkitfullscreenchange",this.onFsChange)}}const fx=`
/* #ui strips pointer input from ALL direct children via an ID rule
   (#ui > div:not(.wd-menu-root)) — this selector matches that specificity so
   the bar wins and its buttons stay clickable. */
#ui > div.wd-topbar {
  position: absolute;
  top: calc(10px + var(--safe-t));
  right: calc(10px + var(--safe-r));
  display: flex; gap: 8px; align-items: center;
  z-index: 6; pointer-events: auto;
}
.wd-topico {
  pointer-events: auto;
  width: 44px; height: 44px; border-radius: 13px;
  background: rgba(14,20,31,0.55);
  border: 1.5px solid rgba(255,255,255,0.18);
  backdrop-filter: blur(7px); -webkit-backdrop-filter: blur(7px);
  color: rgba(255,255,255,0.9);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; touch-action: manipulation; user-select: none;
  box-shadow: 0 3px 14px rgba(0,0,0,0.3);
  transition: background 90ms, transform 70ms, border-color 90ms, color 90ms;
}
.wd-topico:hover { background: rgba(255,255,255,0.14); color: #fff; }
.wd-topico:active { transform: scale(0.92); background: rgba(77,210,255,0.28); }
.wd-topico.wd-on {
  background: rgba(255,179,64,0.26); border-color: rgba(255,179,64,0.75); color: #ffcf8a;
}
.wd-autoico[data-mode]:not([data-mode=""])::after {
  content: attr(data-mode);
  position: absolute; top: -7px; right: -6px;
  font-size: 8px; font-weight: 800; letter-spacing: .04em;
  background: #ffb340; color: #14161c;
  border-radius: 6px; padding: 1px 4px;
}
.wd-autoico { position: relative; }
.wd-pauseico {
  background: rgba(255,179,64,0.2);
  border-color: rgba(255,179,64,0.6);
  color: #ffcf8a;
}
.wd-pauseico:hover { background: rgba(255,179,64,0.34); color: #fff; }

/* HUD readouts slide under the bar so nothing overlaps */
.wd-topbar ~ .wd-topbar { display: none; }

body.wd-small .wd-topico { width: 40px; height: 40px; border-radius: 11px; }
body.wd-small .wd-topico svg { width: 17px; height: 17px; }
`,ai={play:'<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',gear:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.2 5.2l1.9 1.9M16.9 16.9l1.9 1.9M18.8 5.2l-1.9 1.9M7.1 16.9l-1.9 1.9"/></svg>',wrench:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4.6 4.6 0 0 0-6.1 5.7L3 17.6V21h3.4l5.6-5.6a4.6 4.6 0 0 0 5.7-6.1l-2.9 2.9-2.5-.6-.6-2.5z"/></svg>',map:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',photo:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3v5.6M12 15.4V21M3 12h5.6M15.4 12H21"/></svg>',rst:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 3v4h-4"/></svg>'};class px{constructor(t,e){this.store=t,this.cb=e,this.root=document.createElement("div"),this.root.className="wd-menu-root",document.getElementById("ui").appendChild(this.root);const n=document.createElement("style");n.textContent=gx,document.head.appendChild(n),this.panel=document.createElement("div"),this.panel.className="wd-panel",this.panel.style.display="none",this.panelHead=document.createElement("div"),this.panelHead.className="wd-panelhead";const s=Rt("button","wd-backbtn","&#8592;");s.addEventListener("click",()=>this.showPause()),this.panelHead.appendChild(s),this.panelTitle=Rt("span","wd-title",""),this.panelHead.appendChild(this.panelTitle),this.panel.appendChild(this.panelHead),this.panelTabs=Rt("div","wd-tabs"),this.panel.appendChild(this.panelTabs),this.panelBody=document.createElement("div"),this.panelBody.className="wd-panelbody",this.panel.appendChild(this.panelBody),this.root.appendChild(this.panel),this.root.style.display="none"}root;panel;panelHead;panelTitle;panelTabs;panelBody;mapCanvas=null;segProvider=null;playerPos=null;open=!1;listenBind=null;bindHandler=null;settingsTab="gfx";setProviders(t,e){this.segProvider=t,this.playerPos=e}showPause(){this.open=!0,this.root.style.display="flex",this.panel.style.display="flex",this.panelHead.style.display="none",this.panelTabs.style.display="none",this.panelTabs.innerHTML="",this.panelBody.innerHTML="";const t=this.panelBody,e=this.cb.sessionStats();t.appendChild(Rt("div","wd-kicker","WEBDRIFTER"));const n=Rt("div","wd-titlerow");if(n.appendChild(Rt("div","wd-bigtitle","PAUSED")),e.auto!==""){const p=Rt("div","wd-autobadge",`<i>${ai.play}</i>AUTO ${e.auto}`);p.title="driver assistance active",n.appendChild(p)}t.appendChild(n);const s=Rt("div","wd-ribbon"),r=document.createElement("canvas");r.width=920,r.height=168,s.appendChild(r),t.appendChild(s),this.drawRibbon(r);const a=Rt("button","wd-btn wd-resume-hero",`<i>${ai.play}</i><span>RESUME</span>`);a.addEventListener("click",()=>this.cb.onResume()),t.appendChild(a);const o=Rt("div","wd-tiles"),l=(p,f,M)=>{const _=Rt("button","wd-btn wd-tilebtn",`<i>${p}</i><span>${f}</span>`);return _.addEventListener("click",M),o.appendChild(_),_};l(ai.gear,"SETTINGS",()=>this.showSettings()),l(ai.wrench,"GARAGE",()=>this.showGarage()),l(ai.map,"MAP",()=>this.showMap()),l(ai.photo,"PHOTO",()=>{this.close(),this.cb.onPhoto()});let c=!1,h=0;const u=l(ai.rst,"RESTART",()=>{c?(clearTimeout(h),this.close(),this.cb.onRestart()):(c=!0,u.classList.add("wd-armed"),u.querySelector("span").textContent="SURE? TAP AGAIN",h=window.setTimeout(()=>{c=!1,u.classList.remove("wd-armed"),u.querySelector("span").textContent="RESTART"},2600))});u.classList.add("wd-wide"),t.appendChild(o),t.appendChild(Rt("div","wd-sechead","<span>SESSION</span>"));const d=e.bestLap>0?gi(e.bestLap):"--",m=(p,f)=>`<div><b>${p}</b><span>${f}</span></div>`,g=Rt("div","wd-stats");g.innerHTML=m(e.distKm.toFixed(1),"KM DRIVEN")+m(String(e.score),"SCORE")+m(String(e.bestDrift),"TOP DRIFT")+m(d,"BEST LAP")+m(String(e.topKmh),"TOP KM/H")+m(e.clock,"IN-GAME")+m(e.weather,"WEATHER")+m(e.ghost,"GHOST PB"),t.appendChild(g);const v=matchMedia("(pointer: coarse)").matches;t.appendChild(Rt("div","wd-note",v?"Pedals to drive · DRIFT button for handbrake slides · top bar: camera, map, reset, photo, AUTO, fullscreen, pause":"W/S gas+brake · A/D steer · SPACE handbrake · C camera · R reset · H horn · M map · F fullscreen · ESC pause"))}drawRibbon(t){if(!this.segProvider||!this.playerPos)return;const e=t.getContext("2d"),n=t.width,s=t.height,r=this.playerPos(),a=620,o=g=>(g-r.x)/a*n+n/2,l=g=>(g-r.z)/a*s+s/2,c=e.createRadialGradient(n/2,s/2,10,n/2,s/2,n*.6);c.addColorStop(0,"rgba(255,179,64,0.10)"),c.addColorStop(1,"rgba(255,179,64,0)"),e.fillStyle=c,e.fillRect(0,0,n,s);const h=this.segProvider(),u=()=>{e.beginPath();for(let g=0;g<h.length;g+=8)e.moveTo(o(h[g]),l(h[g+2])),e.lineTo(o(h[g+3]),l(h[g+5]))};e.lineCap="round",e.lineJoin="round",e.strokeStyle="rgba(255,255,255,0.10)",e.lineWidth=13,u(),e.stroke(),e.strokeStyle="rgba(38,44,56,0.95)",e.lineWidth=9,u(),e.stroke(),e.setLineDash([10,12]),e.strokeStyle="rgba(255,179,64,0.85)",e.lineWidth=1.6,u(),e.stroke(),e.setLineDash([]);const d=o(r.x),m=l(r.z);e.fillStyle="#4dd2ff",e.shadowColor="#4dd2ff",e.shadowBlur=14,e.save(),e.translate(d,m),e.rotate(r.yaw),e.beginPath(),e.moveTo(13,0),e.lineTo(-8,8),e.lineTo(-4,0),e.lineTo(-8,-8),e.closePath(),e.fill(),e.restore(),e.shadowBlur=0}close(){this.open=!1,this.root.style.display="none",this.panel.style.display="none",this.cancelBind()}startBind(t){this.cancelBind(),this.listenBind=t,this.showSettings(),this.bindHandler=e=>{e.preventDefault(),e.stopPropagation(),this.cancelBind(),e.code!=="Escape"&&this.store.set("binds",{...this.store.data.binds,[t]:e.code}),this.showSettings()},window.addEventListener("keydown",this.bindHandler,!0)}cancelBind(){this.bindHandler&&(window.removeEventListener("keydown",this.bindHandler,!0),this.bindHandler=null),this.listenBind=null}showSubScreen(t){this.open=!0,this.root.style.display="flex",this.panel.style.display="flex",this.panelHead.style.display="flex",this.panelHead.classList.remove("wd-head-plain"),this.panelHead.querySelector(".wd-backbtn").style.display="flex",this.panelTitle.textContent=t,this.panelBody.innerHTML=""}showSettings(){this.showSubScreen("SETTINGS");const t=this.store.data,e=this.panelTabs;e.style.display="flex",e.innerHTML="";const n=this.panelBody;let s=this.settingsTab;const r=()=>{if(n.innerHTML="",s==="gfx"){const c=["off","low","medium","high","ultra"],h=Rt("div","wd-row");h.appendChild(Rt("span","wd-label","QUALITY PRESET"));const u=Rt("div","wd-seg");for(const d of c){const m=Rt("button","wd-segbtn"+(t.preset===d?" wd-on":""),d.toUpperCase());m.addEventListener("click",()=>{this.store.applyPreset(d),this.cb.onSettingsChanged("preset"),r()}),u.appendChild(m)}h.appendChild(u),n.appendChild(h),n.appendChild(he("RENDER SCALE",.5,2,.05,()=>t.renderScale,d=>this.store.set("renderScale",d))),n.appendChild(Xn("MATERIALS",["FLAT","STYLIZED","REALISTIC"],()=>t.materials,d=>this.store.set("materials",d))),n.appendChild(Xn("SHADOWS",["OFF","1K","2K","4K"],()=>t.shadows,d=>this.store.set("shadows",d))),n.appendChild(he("DRAW DISTANCE",350,2400,50,()=>t.fogDistance,d=>this.store.set("fogDistance",d))),n.appendChild(Xn("TERRAIN MESH",["LO","MED","HI"],()=>t.terrainLod,d=>this.store.set("terrainLod",d))),n.appendChild(he("VEGETATION",0,1,.05,()=>t.vegetation,d=>this.store.set("vegetation",d))),n.appendChild(he("PARTICLES",0,1,.05,()=>t.particles,d=>this.store.set("particles",d))),n.appendChild(Xn("SKID MARKS",["OFF","FADING","PERSIST"],()=>t.skidMarks,d=>this.store.set("skidMarks",d))),n.appendChild(Ce("BLOOM",()=>t.bloom,d=>this.store.set("bloom",d),t.materials===0?"NEEDS MATERIALS > FLAT":void 0)),n.appendChild(Ce("VIGNETTE",()=>t.vignette,d=>this.store.set("vignette",d))),n.appendChild(Ce("FILM GRAIN",()=>t.grain,d=>this.store.set("grain",d))),n.appendChild(Ce("FXAA",()=>t.fxaa,d=>this.store.set("fxaa",d))),n.appendChild(Ce("DYN. RESOLUTION",()=>t.dynamicRes,d=>this.store.set("dynamicRes",d))),n.appendChild(Ce("DAY CYCLE",()=>t.dayCycle,d=>{this.store.set("dayCycle",d),this.showSettings()})),n.appendChild(he("TIME OF DAY",0,24,.25,()=>t.dayTime,d=>this.store.set("dayTime",d),void 0,t.dayCycle?"AUTO — DAY CYCLE ON":void 0)),n.appendChild(Xn("WEATHER",["AUTO","CLEAR","RAIN"],()=>["auto","clear","rain"].indexOf(t.weatherMode),d=>{this.store.set("weatherMode",["auto","clear","rain"][d])}))}if(s==="cam"&&(n.appendChild(he("FIELD OF VIEW",55,100,1,()=>t.fov,c=>this.store.set("fov",c))),n.appendChild(Ce("SPEED FOV BOOST",()=>t.fovBoost,c=>this.store.set("fovBoost",c))),n.appendChild(Ce("CAMERA SHAKE",()=>t.camShake,c=>this.store.set("camShake",c))),n.appendChild(Ce("INVERT LOOK Y",()=>t.invertLookY,c=>this.store.set("invertLookY",c)))),s==="input"){n.appendChild(Xn("TOUCH STEERING",["BUTTONS","TILT","SLIDER"],()=>["buttons","tilt","slider"].indexOf(t.steerScheme),h=>{this.store.set("steerScheme",["buttons","tilt","slider"][h]),this.cb.onSettingsChanged("steerScheme")})),n.appendChild(he("TILT SENSITIVITY",.5,3,.1,()=>t.tiltSens,h=>this.store.set("tiltSens",h))),n.appendChild(he("STEER SENSITIVITY",.5,2,.05,()=>t.steerSens,h=>this.store.set("steerSens",h))),n.appendChild(Xn("DRIFT ASSISTS",["OFF","COUNTERSTEER","STABILITY"],()=>t.assist,h=>this.store.set("assist",h))),n.appendChild(Ce("AUTO GEARBOX",()=>t.autoGear,h=>this.store.set("autoGear",h))),n.appendChild(Ce("AUTO STEER (AI)",()=>t.autoSteer,h=>this.store.set("autoSteer",h))),n.appendChild(Ce("AUTO SPEED (CRUISE)",()=>t.autoSpeed,h=>this.store.set("autoSpeed",h))),n.appendChild(he("CRUISE TARGET",40,200,5,()=>t.cruiseSpeed,h=>this.store.set("cruiseSpeed",h),h=>`${Math.round(h)} KM/H`)),n.appendChild(he("TRAFFIC",0,1,.05,()=>t.traffic,h=>this.store.set("traffic",h),void 0,t.traffic<.02?"EMPTY ROAD":void 0));const c=Rt("div","wd-note",this.listenBind?"PRESS A KEY NOW · ESC CANCELS":"TAP AN ACTION TO REBIND ITS KEY");n.appendChild(c);for(const h of Object.keys(Yl)){const u=Rt("button","wd-btn wd-bindrow"+(this.listenBind===h?" wd-accent":""));u.innerHTML=`<span>${Yl[h]}</span><b>${this.listenBind===h?"PRESS KEY…":mx(t.binds[h])}</b>`,this.listenBind===h&&u.classList.add("wd-listening"),u.addEventListener("click",d=>{if(d.stopPropagation(),this.listenBind===h){this.listenBind=null,this.showSettings();return}this.startBind(h)}),n.appendChild(u)}}if(s==="hud"&&(n.appendChild(Xn("SPEED UNITS",["KMH","MPH"],()=>t.units==="kmh"?0:1,c=>this.store.set("units",c===0?"kmh":"mph"))),n.appendChild(Ce("FPS / TIMINGS",()=>t.showFps,c=>this.store.set("showFps",c))),n.appendChild(Ce("TIRE TELEMETRY",()=>t.showTelemetry,c=>this.store.set("showTelemetry",c)))),s==="audio"){const c=this.cb.audioState(),h=c==="running",u=Rt("div","wd-row wd-audiostat"+(h?" wd-ok":" wd-warn"),`<span>SOUND ENGINE</span><b>${c.toUpperCase()}</b>`);n.appendChild(u),h||n.appendChild(Rt("div","wd-note","Not running yet — close this menu and tap the road once. Browsers only allow sound to start on a touch or key press.")),n.appendChild(he("MASTER",0,1,.05,()=>t.volMaster,d=>this.store.set("volMaster",d))),n.appendChild(he("ENGINE",0,1,.05,()=>t.volEngine,d=>this.store.set("volEngine",d))),n.appendChild(he("TIRES",0,1,.05,()=>t.volTires,d=>this.store.set("volTires",d))),n.appendChild(he("WIND",0,1,.05,()=>t.volWind,d=>this.store.set("volWind",d)))}n.appendChild(o)},a=(c,h)=>{const u=Rt("button","wd-tabbtn"+(s===h?" wd-on":""),c);u.addEventListener("click",()=>{this.settingsTab=h,s=h,e.querySelectorAll(".wd-tabbtn").forEach(d=>d.classList.remove("wd-on")),u.classList.add("wd-on"),r()}),e.appendChild(u)},o=Rt("button","wd-btn wd-danger","RESET ALL DEFAULTS");let l=!1;o.addEventListener("click",()=>{if(!l){l=!0,o.textContent="TAP AGAIN TO CONFIRM RESET",setTimeout(()=>{l=!1,o.textContent="RESET ALL DEFAULTS"},2500);return}this.store.replace(ah()),this.showSettings()}),a("GRAPHICS","gfx"),a("CAMERA","cam"),a("INPUT","input"),a("HUD","hud"),a("AUDIO","audio"),r()}showGarage(){this.showSubScreen("GARAGE / TUNING"),this.panelTabs.style.display="none",this.panelTabs.innerHTML="";const t=this.store.data,e=this.panelBody,n=()=>this.cb.tuning();e.appendChild(he("TIRE GRIP",.8,1.3,.01,()=>n().tireGrip,u=>this.cb.setTuning("tireGrip",u))),e.appendChild(he("SPRINGS FRONT",.6,1.8,.05,()=>n().springF,u=>this.cb.setTuning("springF",u))),e.appendChild(he("SPRINGS REAR",.6,1.8,.05,()=>n().springR,u=>this.cb.setTuning("springR",u))),e.appendChild(he("ANTI-ROLL BAR",.4,1.6,.05,()=>n().arb,u=>this.cb.setTuning("arb",u))),e.appendChild(he("DIFF LOCK",0,1,.05,()=>n().diffLock,u=>this.cb.setTuning("diffLock",u))),e.appendChild(he("BRAKE BIAS F",.5,.8,.01,()=>n().brakeBias,u=>this.cb.setTuning("brakeBias",u))),e.appendChild(he("STEER ANGLE",20,42,1,()=>n().steerMaxDeg,u=>this.cb.setTuning("steerMaxDeg",u))),e.appendChild(he("STEER SPD-SENS",0,1,.05,()=>n().steerSpeedSens,u=>this.cb.setTuning("steerSpeedSens",u))),e.appendChild(he("ENGINE POWER",.7,1.5,.05,()=>n().power,u=>this.cb.setTuning("power",u))),e.appendChild(Ce("AWD",()=>!!n().awd,u=>this.cb.setTuning("awd",u)));const s=Rt("div","wd-row");s.appendChild(Rt("span","wd-label","SETUPS"));const r=Rt("div","wd-seg"),a={tireGrip:Je.tuneTireGrip,springF:Je.tuneSpringF,springR:Je.tuneSpringR,arb:Je.tuneARB,diffLock:Je.tuneDiffLock,brakeBias:Je.tuneBrakeBias,steerMaxDeg:Je.tuneSteerMax,steerSpeedSens:Je.tuneSteerSpeedSens,power:Je.tunePower,awd:Je.tuneAWD},o=(u,d)=>{const m=Rt("button","wd-segbtn",u);m.addEventListener("click",()=>{for(const[g,v]of Object.entries(d))this.cb.setTuning(g,v);this.showGarage()}),r.appendChild(m)};o("STOCK",{...a}),o("GRIP",{...a,tireGrip:1.2,springF:1.2,springR:1.15,arb:.8,diffLock:.3,steerMaxDeg:32}),o("DRIFT",{...a,tireGrip:.94,springF:.9,springR:.75,arb:1.35,diffLock:.75,steerMaxDeg:42,steerSpeedSens:.3,power:1.15}),o("RALLY",{...a,tireGrip:1.05,springF:.8,springR:.9,arb:1.1,diffLock:.6,steerMaxDeg:40,steerSpeedSens:.4,brakeBias:.6,power:1.05,awd:!0}),s.appendChild(r),e.appendChild(s);const l=Rt("div","wd-row");l.appendChild(Rt("span","wd-label","PAINT"));const c=["#e8542f","#4dd2ff","#7ce07c","#ffd23e","#d94fd4","#e8e8ea","#2a2d35","#ff3b6b"],h=Rt("div","wd-swatches");for(const u of c){const d=Rt("button","wd-swatch");d.style.background=u,t.paint.toLowerCase()===u.toLowerCase()&&d.classList.add("wd-on"),d.addEventListener("click",()=>{this.store.set("paint",u),this.cb.onSettingsChanged("paint"),this.showGarage()}),h.appendChild(d)}l.appendChild(h),e.appendChild(l)}showMap(){this.showSubScreen("MAP & TELEPORT"),this.panelTabs.style.display="none",this.panelTabs.innerHTML="";const t=this.panelBody,e=Rt("div","wd-mapwrap"),n=document.createElement("canvas");n.width=640,n.height=400,n.className="wd-map",e.appendChild(n),t.appendChild(e),this.mapCanvas=n;const s=Rt("div","wd-row wd-zones");Le.forEach((a,o)=>{const l=Rt("button","wd-btn wd-zonebtn",a.label);l.addEventListener("click",()=>{this.close(),this.cb.onTeleport(o)}),s.appendChild(l)}),t.appendChild(s);const r=Rt("div","wd-note","One endless procedural road — it keeps generating ahead of you forever. Zone buttons teleport instantly.");t.appendChild(r),this.drawMap()}drawMap(){if(!this.mapCanvas||!this.segProvider||!this.playerPos)return;const t=this.mapCanvas.getContext("2d"),e=640,n=400;t.fillStyle="#0a0e16",t.fillRect(0,0,e,n);const s=this.playerPos(),r=5200,a=c=>(c-s.x)/r*e+e/2,o=c=>(c-s.z)/r*n+n/2;t.strokeStyle="rgba(255,255,255,0.06)";for(const c of[1e3,2e3])t.beginPath(),t.arc(e/2,n/2,c/r*e,0,Math.PI*2),t.stroke();const l=this.segProvider();t.strokeStyle="rgba(170,182,200,0.65)",t.lineWidth=2,t.beginPath();for(let c=0;c<l.length;c+=8)t.moveTo(a(l[c]),o(l[c+2])),t.lineTo(a(l[c+3]),o(l[c+5]));t.stroke();for(const c of Le)t.fillStyle="#ffb340",t.beginPath(),t.arc(a(c.x),o(c.z),6,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,0.75)",t.font="10px monospace",t.textAlign="center",t.fillText(c.label,a(c.x),o(c.z)-10);t.fillStyle="#4dd2ff",t.save(),t.translate(e/2,n/2),t.rotate(s.yaw),t.beginPath(),t.moveTo(9,0),t.lineTo(-6,5.5),t.lineTo(-6,-5.5),t.closePath(),t.fill(),t.restore()}updateMapLive(){this.open&&this.mapCanvas&&this.drawMap()}}function Rt(i,t,e){const n=document.createElement(i);return n.className=t,e!==void 0&&(n.innerHTML=e),n}function mx(i){return i.startsWith("Key")?i.slice(3):i.startsWith("Digit")||i.startsWith("Arrow")?i.slice(5):i.startsWith("Numpad")?"NUM "+i.slice(6):{Space:"SPACE",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",Enter:"ENTER",Escape:"ESC",Tab:"TAB",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",CapsLock:"CAPS"}[i]??i.toUpperCase()}function he(i,t,e,n,s,r,a,o){const l=Rt("div","wd-row wd-sliderow");l.appendChild(Rt("span","wd-label",i));const c=document.createElement("input");c.type="range",c.min=String(t),c.max=String(e),c.step=String(n),c.value=String(s());const h=Rt("span","wd-val",o??(a?a(s()):String(s())));o&&(c.disabled=!0,l.classList.add("wd-disabled"));let u=0;return c.addEventListener("input",()=>{const d=Number(c.value);h.textContent=a?a(d):String(d),clearTimeout(u),u=window.setTimeout(()=>r(d),60)}),l.appendChild(c),l.appendChild(h),l}function Xn(i,t,e,n){const s=Rt("div","wd-row");s.appendChild(Rt("span","wd-label",i));const r=Rt("div","wd-seg");return t.forEach((a,o)=>{const l=Rt("button","wd-segbtn"+(e()===o?" wd-on":""),a);l.addEventListener("click",()=>{n(o),s.querySelectorAll(".wd-segbtn").forEach(c=>c.classList.remove("wd-on")),l.classList.add("wd-on")}),r.appendChild(l)}),s.appendChild(r),s}function Ce(i,t,e,n){const s=Rt("div","wd-row");s.appendChild(Rt("span","wd-label",n?`${i} ·`:i));const r=Rt("div","wd-seg"),a=Rt("button","wd-segbtn"+(n||!t()?" wd-on":""),n??"OFF"),o=Rt("button","wd-segbtn"+(!n&&t()?" wd-on":""),"ON");return n?(a.classList.add("wd-disabled"),o.classList.add("wd-disabled")):(a.addEventListener("click",()=>{e(!1),a.classList.add("wd-on"),o.classList.remove("wd-on")}),o.addEventListener("click",()=>{e(!0),o.classList.add("wd-on"),a.classList.remove("wd-on")})),r.appendChild(a),r.appendChild(o),s.appendChild(r),s}const gx=`
.wd-menu-root {
  position: absolute; inset: 0; display: none; align-items: center; justify-content: center;
  background: rgba(4,7,12,0.62);
  -webkit-backdrop-filter: blur(14px) saturate(1.15);
  backdrop-filter: blur(14px) saturate(1.15);
  pointer-events: auto; z-index: 50;
}
.wd-panel {
  width: min(560px, 94%); max-height: 92%;
  display: flex; flex-direction: column; overflow: hidden;
  background: linear-gradient(180deg, rgba(19,26,40,0.97) 0%, rgba(11,15,24,0.97) 100%);
  border: 1px solid rgba(255,255,255,0.14);
  border-radius: 18px; padding: 14px 16px 16px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.55), 0 2px 10px rgba(0,0,0,0.35);
  position: relative;
  animation: wd-pop 0.22s cubic-bezier(0.2, 0.9, 0.3, 1.2);
}
/* amber hairline across the panel top — the signature accent */
.wd-panel::before {
  content: ''; position: absolute; top: 0; left: 18%; right: 18%; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(255,179,64,0.85), transparent);
  border-radius: 2px; pointer-events: none;
}
@keyframes wd-pop {
  from { opacity: 0; transform: translateY(16px) scale(0.96); }
  to { opacity: 1; transform: none; }
}
/* persistent header — BACK + title never scroll away */
.wd-panelhead {
  display: flex; align-items: center; gap: 12px;
  padding-bottom: 10px; margin-bottom: 10px;
  border-bottom: 1px solid rgba(255,255,255,0.12);
  flex: 0 0 auto;
}
.wd-backbtn {
  width: 42px; height: 38px; flex: 0 0 auto;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.2);
  border-radius: 11px; color: #dfe6f0; font-size: 19px; font-weight: 700;
  cursor: pointer;
}
.wd-backbtn:active { background: rgba(255,179,64,0.3); color: #fff; }
.wd-head-plain { border-bottom-color: transparent; }
.wd-panelhead.wd-head-plain { justify-content: center; }
.wd-panelbody {
  overflow-y: auto; flex: 1 1 auto; min-height: 0;
  -webkit-overflow-scrolling: touch;
  padding-right: 4px;
}
.wd-title {
  font-size: 19px; font-weight: 800; letter-spacing: .2em; color: #fff;
  flex: 1; text-align: left;
}
.wd-head-plain .wd-title { text-align: center; }
.wd-btn {
  display: block; width: 100%; margin: 8px 0; padding: 12px 16px;
  background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.16);
  color: #dfe6f0; font-size: 14px; font-weight: 700; letter-spacing: .12em;
  border-radius: 12px; cursor: pointer; text-align: left;
  transition: transform 0.08s ease, background 0.15s ease, border-color 0.15s ease;
}
.wd-btn:active { transform: scale(0.975); }
/* pause menu: brand kicker, big title, ribbon, hero, tiles */
.wd-kicker {
  font-size: 9px; font-weight: 800; letter-spacing: .42em; color: rgba(255,179,64,0.85);
  text-align: center; margin: 2px 0 6px;
}
.wd-titlerow { display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 10px; }
.wd-bigtitle {
  font-size: 26px; font-weight: 900; letter-spacing: .34em; color: #fff;
  text-indent: .34em; /* balance the tracking so it optically centers */
}
.wd-autobadge {
  display: flex; align-items: center; gap: 5px;
  font-size: 9.5px; font-weight: 800; letter-spacing: .14em; color: #4dd2ff;
  background: rgba(77,210,255,0.12); border: 1px solid rgba(77,210,255,0.4);
  border-radius: 999px; padding: 4px 10px;
}
.wd-ribbon {
  border-radius: 14px; overflow: hidden; border: 1px solid rgba(255,255,255,0.12);
  background: radial-gradient(120% 140% at 50% 50%, rgba(30,40,60,0.6), rgba(10,14,22,0.8));
  margin-bottom: 10px;
}
.wd-ribbon canvas { width: 100%; height: auto; display: block; }
.wd-resume-hero {
  display: flex; align-items: center; justify-content: center; gap: 10px;
  font-size: 16px; font-weight: 900; letter-spacing: .24em; text-indent: .12em;
  padding: 15px 16px; color: #241503;
  background: linear-gradient(135deg, #ffcf70 0%, #ffb340 45%, #ff9430 100%);
  border-color: rgba(255,196,96,0.9);
  box-shadow: 0 6px 22px rgba(255,164,48,0.35), inset 0 1px 0 rgba(255,255,255,0.45);
}
.wd-resume-hero:active { box-shadow: 0 3px 12px rgba(255,164,48,0.3), inset 0 1px 0 rgba(255,255,255,0.3); }
.wd-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 10px 0 2px; }
.wd-tilebtn {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 7px;
  margin: 0; padding: 13px 8px 11px; font-size: 11px; letter-spacing: .16em; text-indent: .16em;
}
.wd-tilebtn i {
  display: flex; align-items: center; justify-content: center;
  width: 34px; height: 34px; border-radius: 10px;
  background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12);
  color: #dfe6f0;
}
.wd-tilebtn:active i { background: rgba(255,179,64,0.22); color: #ffb340; border-color: rgba(255,179,64,0.5); }
.wd-tilebtn.wd-wide { grid-column: 1 / -1; }
.wd-tilebtn.wd-armed {
  background: rgba(255,59,60,0.22); border-color: rgba(255,59,60,0.7); color: #ff7b7b;
  animation: wd-pulse 0.9s ease-in-out infinite;
}
.wd-tilebtn.wd-armed i { background: rgba(255,59,60,0.2); border-color: rgba(255,59,60,0.6); color: #ff7b7b; }
@keyframes wd-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,59,60,0.35); }
  50% { box-shadow: 0 0 0 7px rgba(255,59,60,0); }
}
.wd-sechead {
  display: flex; align-items: center; gap: 10px; margin: 14px 0 8px;
  font-size: 8.5px; font-weight: 800; letter-spacing: .34em; color: rgba(255,255,255,0.4);
}
.wd-sechead span { flex: 0 0 auto; }
.wd-sechead::before, .wd-sechead::after {
  content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.12);
}
.wd-stats {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px;
}
.wd-stats > div {
  text-align: center;
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px; padding: 8px 4px 6px;
}
.wd-stats b { display: block; font-size: 15px; color: #ffb340; letter-spacing: .04em; font-variant-numeric: tabular-nums; }
.wd-stats span { display: block; font-size: 8.5px; color: rgba(255,255,255,0.55); letter-spacing: .14em; margin-top: 3px; }
.wd-accent { background: rgba(255,179,64,0.18); border-color: rgba(255,179,64,0.5); color: #ffb340; }
.wd-danger { background: rgba(255,59,60,0.14); border-color: rgba(255,59,60,0.45); color: #ff6b6b; text-align: center; }
.wd-note { font-size: 11px; color: rgba(255,255,255,0.5); margin-top: 12px; line-height: 1.6; }
.wd-tabs { display: flex; gap: 6px; margin-bottom: 12px; flex-wrap: wrap; flex: 0 0 auto; }
.wd-tabbtn {
  flex: 1; padding: 9px 6px; font-size: 11px; letter-spacing: .1em; font-weight: 700;
  background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.65);
  border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; cursor: pointer;
}
.wd-tabbtn.wd-on { background: rgba(255,179,64,0.18); color: #ffb340; border-color: rgba(255,179,64,0.5); }
.wd-body { display: flex; flex-direction: column; gap: 6px; }
.wd-row { display: flex; align-items: center; gap: 10px; margin: 4px 0; flex-wrap: wrap; }
.wd-label { font-size: 11px; color: rgba(255,255,255,0.6); min-width: 120px; letter-spacing: .08em; }
.wd-val { font-size: 11px; color: #ffb340; min-width: 42px; text-align: right; }
.wd-sliderow input[type=range] { flex: 1; accent-color: #ffb340; min-width: 120px; }
.wd-seg { display: flex; gap: 4px; flex: 1; flex-wrap: wrap; }
.wd-segbtn {
  flex: 1; padding: 8px 8px; font-size: 10px; font-weight: 700; letter-spacing: .06em;
  background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.6);
  border: 1px solid rgba(255,255,255,0.12); border-radius: 9px; cursor: pointer; min-width: 48px;
}
.wd-segbtn.wd-on { background: rgba(77,210,255,0.15); color: #4dd2ff; border-color: rgba(77,210,255,0.45); }
.wd-disabled { opacity: 0.45; }
.wd-disabled input[type=range] { pointer-events: none; }
.wd-segbtn.wd-disabled { cursor: default; }
.wd-swatches { display: flex; gap: 8px; flex-wrap: wrap; }
.wd-swatch {
  width: 30px; height: 30px; border-radius: 8px; cursor: pointer;
  border: 2px solid rgba(255,255,255,0.25);
}
.wd-swatch.wd-on { border-color: #fff; }
.wd-mapwrap { border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.14); }
.wd-map { width: 100%; height: auto; display: block; }
.wd-zones { margin-top: 10px; }
.wd-zonebtn { text-align: center; width: auto; flex: 1; min-width: 100px; font-size: 11px; }
.wd-bindrow { display: flex; justify-content: space-between; align-items: center; padding: 9px 14px; margin: 4px 0; }
.wd-bindrow span { font-size: 11px; letter-spacing: .1em; color: rgba(255,255,255,0.75); }
.wd-bindrow b { font-size: 12px; color: #ffb340; letter-spacing: .08em; }
.wd-bindrow.wd-listening { border-color: rgba(255,179,64,0.6); }
.wd-audiostat {
  justify-content: space-between;
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12);
  border-radius: 10px; padding: 9px 14px; margin: 6px 0;
}
.wd-audiostat span { font-size: 11px; letter-spacing: .12em; color: rgba(255,255,255,0.75); }
.wd-audiostat b { font-size: 12px; letter-spacing: .1em; font-variant-numeric: tabular-nums; }
.wd-audiostat.wd-ok b { color: #59e08b; }
.wd-audiostat.wd-warn b { color: #ffb340; }

/* compact rotated/landscape phones: denser menus */
body.wd-small .wd-panel { padding: 12px; border-radius: 14px; }
body.wd-small .wd-title { font-size: 16px; margin-bottom: 8px; }
body.wd-small .wd-btn { padding: 10px 13px; margin: 6px 0; font-size: 12.5px; }
body.wd-small .wd-bigtitle { font-size: 21px; }
body.wd-small .wd-kicker { font-size: 8px; margin-bottom: 4px; }
body.wd-small .wd-titlerow { margin-bottom: 8px; }
body.wd-small .wd-resume-hero { font-size: 14px; padding: 12px 13px; }
body.wd-small .wd-ribbon { border-radius: 11px; margin-bottom: 8px; }
body.wd-small .wd-tiles { gap: 6px; margin: 8px 0 0; }
body.wd-small .wd-tilebtn { padding: 10px 6px 9px; font-size: 10px; gap: 5px; }
body.wd-small .wd-tilebtn i { width: 30px; height: 30px; border-radius: 9px; }
body.wd-small .wd-sechead { margin: 10px 0 6px; }
body.wd-small .wd-stats b { font-size: 13px; }
body.wd-small .wd-stats > div { padding: 6px 3px 5px; }
body.wd-small .wd-label { min-width: 86px; font-size: 10px; }
body.wd-small .wd-note { font-size: 10px; }
body.wd-small .wd-tabbtn { padding: 7px 4px; font-size: 10px; }
`;class xx{canvas;trace=[];visible=!1;constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=300,this.canvas.height=168,this.canvas.className="hud-telemetry",this.canvas.style.cssText=`
      position: absolute; pointer-events: none;
      left: calc(12px + var(--safe-l)); top: calc(26px + var(--safe-t));
      background: rgba(8,12,20,0.62); border-radius: 10px; display: none;
      border: 1px solid rgba(255,255,255,0.12);
    `,document.getElementById("ui").appendChild(this.canvas)}setVisible(t){this.visible=t,this.canvas.style.display=t?"block":"none"}update(t){if(!this.visible)return;const e=this.canvas.getContext("2d");e.clearRect(0,0,300,168);const n=84,s=84,r=62;e.strokeStyle="rgba(255,255,255,0.15)",e.lineWidth=1,e.beginPath(),e.arc(n,s,r,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(n,s,r/2,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(n-r,s),e.lineTo(n+r,s),e.moveTo(n,s-r),e.lineTo(n,s+r),e.stroke(),this.trace.push([t.ayB,t.axB]),this.trace.length>130&&this.trace.shift(),e.strokeStyle="rgba(255,179,64,0.55)",e.lineWidth=1.5,e.beginPath(),this.trace.forEach(([l,c],h)=>{const u=n+l/20*r,d=s-c/20*r;h===0?e.moveTo(u,d):e.lineTo(u,d)}),e.stroke(),e.fillStyle="#4dd2ff",e.beginPath(),e.arc(n+t.ayB/20*r,s-t.axB/20*r,4,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.6)",e.font="9px monospace",e.textAlign="center",e.fillText("G-G CIRCLE",n,160);const a=["FL","FR","RL","RR"],o=180;for(let l=0;l<4;l++){const c=t.wheels[l],h=18+l*36;e.fillStyle="rgba(255,255,255,0.6)",e.font="10px monospace",e.textAlign="left",e.fillText(a[l],o,h-4);const u=Math.min(1,Math.abs(c.slipAngle)/.9);e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(o+26,h-12,100,8),e.fillStyle=u>.55?"#ff5238":"#ffb340",e.fillRect(o+26,h-12,u*100,8);const d=Math.min(1,c.Fz/6200);e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(o+26,h+0,100,5),e.fillStyle="#4dd2ff",e.fillRect(o+26,h+0,d*100,5)}}}class vx{current=0;total=0;best=0;multiplier=1;active=!1;idleTime=0;endGrace=.8;onBank=null;onDrop=null;constructor(){try{this.best=Number(localStorage.getItem("webdrifter.best")||0)}catch{this.best=0}}update(t,e,n,s,r){if(e&&!r&&n>7&&s>11){this.active=!0,this.idleTime=0;const o=n*s*t*.55;this.current+=o*this.multiplier,this.multiplier=Math.min(6,this.multiplier+t*.22)}else if(this.active){if(r||s>120){this.onDrop&&this.current>30&&this.onDrop(this.current),this.current=0,this.multiplier=1,this.active=!1,this.idleTime=0;return}if(this.idleTime+=t,this.idleTime>this.endGrace){const o=Math.round(this.current);if(o>25){if(this.total+=o,this.total>this.best){this.best=this.total;try{localStorage.setItem("webdrifter.best",String(this.best))}catch{}}this.onBank&&this.onBank(o,this.multiplier)}this.current=0,this.multiplier=1,this.active=!1}}}reset(){this.current=0,this.total=0,this.multiplier=1,this.active=!1}}const Xi=.1,_x=300,va="webdrifter.ghost.v1";class Mx{data=[];acc=0;recording=!1;start(){this.data=[],this.acc=0,this.recording=!0}stop(){this.recording=!1}add(t,e,n,s,r){this.recording&&(this.acc+=t,!(this.acc<Xi)&&(this.acc-=Xi,!(this.data.length>=_x/Xi*4)&&this.data.push(e,n,s,r)))}finish(){return this.recording=!1,this.data.length>=40?this.data:null}}class xc{data=null;duration=0;loaded=!1;static save(t){try{const e=t.map(n=>Math.round(n*100)/100);return localStorage.setItem(va,JSON.stringify({dt:Xi,d:e})),!0}catch{return!1}}load(){this.data=null,this.loaded=!1,this.duration=0;try{const t=localStorage.getItem(va);if(!t)return!1;const n=JSON.parse(t).d;return!n||n.length<40?!1:(this.data=n,this.duration=n.length/4*Xi,this.loaded=!0,!0)}catch{return!1}}hasGhost(){if(this.loaded)return!0;try{return!!localStorage.getItem(va)}catch{return!1}}sample(t){if(!this.data)return null;const e=this.data.length/4;let n=t/Xi;n>=e-1&&(n=e-1.001);const s=Math.floor(n),r=n-s,a=s*4,o=(s+1)*4,l=this.data;let c=l[o+3]-l[a+3];for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;return{x:l[a]+(l[o]-l[a])*r,y:l[a+1]+(l[o+1]-l[a+1])*r,z:l[a+2]+(l[o+2]-l[a+2])*r,yaw:l[a+3]+c*r}}}const vc="webdrifter.benched.v1",_c="webdrifter.lapbest.v1";class bx{constructor(t,e,n){this.onBoot=e,this.settings=n,this.dayTime=n.data.dayTime,this.renderer=new p0({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Ve,this.renderer.toneMapping=xo,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=bc,this.camera=new We(n.data.fov,Ee.vw/Ee.vh,.3,3e3),this.fog=new Ro(10336464,1.35/n.data.fogDistance),this.scene.fog=this.fog,e(.1,"GENERATING THE ENDLESS ROAD"),this.world=new j0(77),e(.25,"BUILDING DRIFT ZONES"),X0(this.world.net,this.world.terrain,55),e(.45,"STREAMING TERRAIN"),this.chunks=new ng(this.world),this.scene.add(this.chunks.group),this.markings=new ag(this.world.net,(p,f)=>{const M={h:0,surf:0,roadW:0,lotW:0};return this.world.ground(p,f,M),M.h}),this.scene.add(this.markings.group),this.props=new dg(this.world,n.data.vegetation),this.scene.add(this.props.group),this.scene.add(this.rainFX.points),this.traffic=new Wg(this.world.path,Math.round(n.data.traffic*5)),this.scene.add(this.traffic.group);const s=lc(10476799),r=new qe({color:10476799,transparent:!0,opacity:.28,depthWrite:!1});s.group.traverse(p=>{const f=p;f.isMesh&&(f.material=r,f.castShadow=!1,f.receiveShadow=!1)}),this.ghostMesh=s.group,this.ghostMesh.visible=!1,this.scene.add(this.ghostMesh),this.ghostPlay.load(),this.scene.add(this.skids.mesh),this.scene.add(this.particles.points),this.lapMarker=new ze;const a=new qe({color:16777215}),o=new Qt(new dn(9,.06,1.1),a);o.position.y=.05,this.lapMarker.add(o);for(const p of[-1,1]){const f=new Qt(new dn(.35,1.7,.35),a);f.position.set(p*4.7,.85,0),this.lapMarker.add(f)}this.lapMarker.visible=!1,this.scene.add(this.lapMarker);try{this.lap.best=parseFloat(localStorage.getItem(_c)||"0")||0}catch{}this.sky=new kg,this.scene.add(this.sky.mesh),this.scene.add(this.sky.sun),this.scene.add(this.sky.ambient),this.sky.sun.castShadow=!0,this.sky.sun.shadow.bias=-4e-4,this.car=Pg();const l=this.world.spawnPoint();this.car.x=l.x,this.car.z=l.z,this.car.yaw=l.heading,this.car.y=l.y+.36,this.carVisual=lc(parseInt(n.data.paint.slice(1),16)),this.scene.add(this.carVisual.group),this.postfx=new nx(this.scene,this.camera,this.renderer),this.rig=new ox(this.camera),this.rig.setGroundFn((p,f)=>{const M={h:0,surf:0};return this.world.ground(p,f,M),M.h}),this.input=new A0(n.data),this.hud=new cx(n.data.units),this.telemetry=new xx,this.loop=new E0(1/120),this.loop.onStep=p=>this.step(p),this.loop.onRender=p=>this.render(p),this.loop.onFps=p=>{this.fpsAvg=p};const c={onResume:()=>{this.menus.close(),this.paused=!1,this.touch?.setVisible(!0)},onTeleport:p=>this.teleport(p),onPhoto:()=>this.enterPhoto(),onSettingsChanged:p=>{},onRestart:()=>this.restart(),tuning:()=>this.tuning,setTuning:(p,f)=>{const _={tireGrip:"tuneTireGrip",springF:"tuneSpringF",springR:"tuneSpringR",arb:"tuneARB",diffLock:"tuneDiffLock",brakeBias:"tuneBrakeBias",steerMaxDeg:"tuneSteerMax",steerSpeedSens:"tuneSteerSpeedSens",power:"tunePower",awd:"tuneAWD"}[p];_&&this.settings.set(_,f),this.tuning[p]=f},lapInfo:()=>({last:this.lap.last,best:this.lap.best}),audioState:()=>this.audio.state,sessionStats:()=>{const p=Math.floor(this.dayTime)%24,f=Math.floor(this.dayTime%1*60);return{distKm:this.odo/1e3,score:Math.round(this.scoring.total),bestDrift:Math.round(this.scoring.best),bestLap:this.lap.best,clock:`${String(p).padStart(2,"0")}:${String(f).padStart(2,"0")}`,topKmh:Math.round(this.topKmh),auto:this.lastAutoMode,weather:this.weather.label(),ghost:this.ghostPlay.hasGhost()&&this.lap.best>0?gi(this.lap.best):"--"}}};this.menus=new px(n,c),this.menus.setProviders(()=>{const p=[];return this.world.net.collectNear(this.car.x,this.car.z,2600,p),p},()=>({x:this.car.x,z:this.car.z,yaw:this.car.yaw})),this.touchDevice&&(this.touch=new Pn(this.input,n.data),this.touch.onMap=()=>this.toggleMap(),this.touch.onPause=()=>this.togglePause(),this.touch.onPhotoExit=()=>this.exitPhoto(),this.touch.onPhotoSave=()=>this.savePhoto(),this.touch.setVisible(!0));const h=()=>this.input.touchState();this.topbar=new dx({onCam:()=>{h().camNext=!0,setTimeout(()=>{h().camNext=!1},120)},onMap:()=>this.toggleMap(),onReset:()=>{h().reset=!0,setTimeout(()=>{h().reset=!1},120)},onPhoto:()=>{this.photoMode||this.enterPhoto()},onAuto:()=>this.cycleAuto(),onFullscreen:()=>this.toggleFullscreen(),onPause:()=>this.togglePause()}),this.scoring.onBank=p=>{this.hud.toast(`DRIFT BANKED +${p}`),this.audio.bankJingle();try{navigator.vibrate?.([18,40,18])}catch{}},this.scoring.onDrop=()=>{this.hud.toast("DRIFT LOST")},window.addEventListener("keydown",p=>{p.code==="Escape"?this.photoMode?this.exitPhoto():this.togglePause():p.code==="KeyM"&&!this.menus.open&&!this.photoMode?this.toggleMap():p.code==="KeyF"&&!this.menus.open&&!this.photoMode&&this.toggleFullscreen()});const u=()=>this.audio.unlock();window.addEventListener("pointerdown",u,{passive:!0}),window.addEventListener("keydown",u,{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?this.audio.suspendCtx():this.audio.unlock()});let d=!1,m=0,g=0;t.addEventListener("pointerdown",p=>{p.button===0&&(d=!0,m=p.clientX,g=p.clientY)}),window.addEventListener("pointermove",p=>{d&&(this.input.mouseLook((p.clientX-m)*.0042,(p.clientY-g)*.0038),m=p.clientX,g=p.clientY)}),window.addEventListener("pointerup",()=>{d=!1}),window.addEventListener("wheel",p=>{this.input.wheelZoom(Math.exp(rt(p.deltaY,-240,240)*.0012))},{passive:!0});const v=()=>this.resize();window.addEventListener("resize",v),window.addEventListener("wd-orient",v),this.resize(),this.applySettings(null),this.updateCarVisual(!0),this.settings.onChange.push((p,f)=>this.applySettings(f)),e(.9,"CALIBRATING")}renderer;scene=new m0;camera;sky;postfx;fog;world;chunks;markings;props;weather=new zg;rainFX=new Bg;traffic;ghostRec=new Mx;ghostPlay=new xc;ghostMesh;car;tuning={...vg};carVisual;carInput={throttle:0,brake:0,steer:0,handbrake:!1,clutchKick:!1,shiftUp:!1,shiftDown:!1};input;loop;audio=new lx;skids=new ix;particles=new rx;hud;touch=null;topbar;menus;telemetry;scoring=new vx;settings;rig;paused=!1;photoMode=!1;frameInput=null;wheelSpin=[0,0,0,0];minimapTimer=0;brakeHold=0;photoCapLevel=!1;currentZone=-1;lapMarker;lastMarkPos=[null,null,null,null].map(()=>({x:0,y:0,z:0}));lap={active:!1,current:0,last:0,best:0,startX:0,startZ:0,dirX:1,dirZ:0,minTime:12};smokeAcc=0;worldStreamAcc=0;lastChunkKeys="";propsTimer=0;govScale=1;govTimer=0;fpsAvg=60;bench=null;time=0;dayTime;prevThrottle=0;backfireT=0;backfireCool=0;trafficBuf=[];touchDevice=Io();odo=0;topKmh=0;audioWatch=0;obsBuf=[];roadHint=0;autoHint=0;autoState=Dg();stuckTimer=0;auto={steer:0,throttle:0,brake:0,active:!1};lastAutoMode="";applySettings(t){const e=this.settings.data;if(this.hud.setUnits(e.units),this.applyPixelRatio(),e.shadows===0)this.renderer.shadowMap.enabled=!1,this.sky.sun.castShadow=!1;else{this.renderer.shadowMap.enabled=!0,this.sky.sun.castShadow=!0;const r=[1024,2048,4096][e.shadows-1];this.sky.sun.shadow.mapSize.x!==r&&(this.sky.sun.shadow.mapSize.set(r,r),this.sky.sun.shadow.map?.dispose(),this.sky.sun.shadow.map=null)}this.fog.density=1.35/e.fogDistance,this.camera.far=e.fogDistance+400,this.camera.fov=e.fov,this.camera.updateProjectionMatrix(),this.sky.setExtent(this.camera.far),this.scene.background=this.fog.color;const n=uh(e.materials);this.chunks.setMaterial(n),this.props.vegetation!==e.vegetation&&(this.props.vegetation=e.vegetation,this.props.rebuildAround(this.car.x,this.car.z,this.chunks.keys())),this.particles.amount=e.particles,this.skids.enabled=e.skidMarks!==0,this.skids.persistent=e.skidMarks===2,this.rig.fovBoost=e.fovBoost,this.rig.shakeEnabled=e.camShake,this.tuning.tireGrip=e.tuneTireGrip,this.tuning.springF=e.tuneSpringF,this.tuning.springR=e.tuneSpringR,this.tuning.arb=e.tuneARB,this.tuning.diffLock=e.tuneDiffLock,this.tuning.brakeBias=e.tuneBrakeBias,this.tuning.steerMaxDeg=e.tuneSteerMax,this.tuning.steerSpeedSens=e.tuneSteerSpeedSens,this.tuning.steerSens=e.steerSens,this.tuning.power=e.tunePower,this.tuning.awd=e.tuneAWD,this.tuning.autoGear=e.autoGear,this.tuning.assist=e.assist,this.carVisual.setPaint(parseInt(e.paint.slice(1),16)),this.audio.setVolumes(e.volMaster,e.volEngine,e.volTires,e.volWind),this.touch&&(this.touch.applyScheme(),this.touch.setManualMode(!e.autoGear),e.steerScheme==="tilt"&&this.touch.requestTilt().then(r=>{r||this.hud.toast("TILT PERMISSION DENIED — USE BUTTONS",3e3)})),this.dayTime=e.dayTime,this.weather.mode=e.weatherMode;const s=Math.round(e.traffic*5);this.traffic.count!==s&&this.traffic.setCount(s),this.hud.setMinimapSegs(this.segsForMinimap())}collideWorld(){const t=this.car,e=this.obsBuf;e.length=0,this.props.collectObstacles(t.x,t.z,3.4,e),this.traffic.collectCircles(t.x,t.z,3.4,e);for(let n=0;n+2<e.length;n+=3){const s=e[n],r=e[n+1],o=e[n+2]+.9;let l=t.x-s,c=t.z-r;const h=l*l+c*c;if(h>=o*o)continue;const u=Math.max(Math.sqrt(h),.01);l/=u,c/=u,t.x=s+l*o,t.z=r+c*o;const d=t.vx*l+t.vz*c;if(d>=0)continue;const m=-d;t.vx-=l*d*1.38,t.vz-=c*d*1.38,t.vx*=.94,t.vz*=.94;const g=Math.sin(t.yaw),v=Math.cos(t.yaw),p=l*-g+c*v;if(t.yawRate=rt(t.yawRate-p*Math.min(2.2,m*.16),-3.6,3.6),m>1.2){this.audio.thump(rt(m/12,.3,1));try{navigator.vibrate?.([26,46,18])}catch{}}}}updateAuto(t){const e=this.settings.data,n=this.paused||this.photoMode||this.rig.mode==="free",s=!n&&e.autoSteer&&e.autoSpeed?"PILOT":!n&&e.autoSteer?"STEER":!n&&e.autoSpeed?"SPEED":"";if(s!==this.lastAutoMode&&(this.lastAutoMode=s,this.topbar.setAutoMode(s),this.hud.setAuto(s===""?"":`AUTO ${s}`)),s===""){this.auto.active=!1;return}this.auto.active=!0;const r=Ug(this.world.path,this.car,t,e.cruiseSpeed,e.autoSteer,e.autoSpeed,this.autoState);this.autoHint=this.autoState.hint,e.autoSteer&&(this.auto.steer=r.steer),e.autoSpeed&&(this.auto.throttle=r.throttle,this.auto.brake=r.brake),r.recapture?(this.stuckTimer+=t,(this.stuckTimer>4.2||Math.abs(this.car.speed)<1.2&&this.stuckTimer>1.4)&&(this.stuckTimer=0,this.respawn())):this.stuckTimer=0}lastRatio=0;lastVw=0;lastVh=0;_gq={h:0,surf:0};_gc=[0,0,0,0];groundPhys(t,e,n){this.world.ground(t,e,n);const s=128/44,r=Math.floor(t/s)*s,a=Math.floor(e/s)*s,o=(t-r)/s,l=(e-a)/s,c=this._gq,h=this._gc;this.world.ground(r,a,c),h[0]=c.h,this.world.ground(r+s,a,c),h[1]=c.h,this.world.ground(r,a+s,c),h[2]=c.h,this.world.ground(r+s,a+s,c),h[3]=c.h,n.h=o+l<=1?h[0]+(h[2]-h[0])*l+(h[1]-h[0])*o:h[3]+(h[2]-h[3])*(1-o)+(h[1]-h[3])*(1-l)}terrainWet=null;terrainMatRef=null;terrainMaterial_wetUniform(){const t=this.chunks.material;if(t!==this.terrainMatRef&&(this.terrainMatRef=t,this.terrainWet=null),!this.terrainWet&&t){const e=t.userData.uWet;e&&(this.terrainWet=e)}return this.terrainWet}applyPixelRatio(){const t=this.settings.data,e=Math.min(devicePixelRatio||1,2),n=t.materials>=2?2:this.touchDevice?1:1.3,s=Math.min(e*t.renderScale*this.govScale,n),r=Ee.vw,a=Ee.vh;s===this.lastRatio&&r===this.lastVw&&a===this.lastVh||(this.lastRatio=s,this.lastVw=r,this.lastVh=a,this.renderer.setPixelRatio(s),this.renderer.setSize(r,a,!1),this.camera.aspect=r/a,this.camera.updateProjectionMatrix(),this.postfx.setSize(r,a,s))}resize(){this.applyPixelRatio()}segsForMinimap(){const t=[];return this.world.net.collectNear(this.car.x,this.car.z,430,t),t}togglePause(){this.photoMode||(this.menus.open?(this.menus.close(),this.paused=!1,this.touch?.setVisible(!0)):(this.paused=!0,this.touch?.setVisible(!1),this.menus.showPause()))}toggleMap(){this.photoMode||(this.menus.open?(this.menus.close(),this.paused=!1,this.touch?.setVisible(!0)):(this.paused=!0,this.touch?.setVisible(!1),this.menus.showMap()))}toggleFullscreen(){const t=document.documentElement,e=document,n=document.fullscreenElement??e.webkitFullscreenElement;try{n?document.exitFullscreen?document.exitFullscreen():e.webkitExitFullscreen?.():(t.requestFullscreen?t.requestFullscreen():t.webkitRequestFullscreen?.())?.catch?.(()=>{})}catch{}}cycleAuto(){const t=this.settings,e=t.data.autoSteer,n=t.data.autoSpeed;!e&&!n?t.set("autoSteer",!0):e&&!n?(t.set("autoSteer",!1),t.set("autoSpeed",!0)):!e&&n?t.set("autoSteer",!0):(t.set("autoSteer",!1),t.set("autoSpeed",!1));const s=t.data,r=s.autoSteer&&s.autoSpeed?"AUTO PILOT":s.autoSteer?"AUTO STEER":s.autoSpeed?"AUTO SPEED":"AUTO OFF";this.hud.toast(r,1600)}teleport(t){const e=Le[t];if(this.currentZone=t,this.audio.thump(.5),e.kind==="circuit"){const n=this.world.net.query(e.x,e.z-e.r*.55);let s=!1;if(n[3]>=0){const[,a,,o]=n,l=this.world.net.segs[o];let c=l.bx-l.ax,h=l.bz-l.az;const u=Math.hypot(c,h)||1;c/=u,h/=u,this.placeCar(l.ax,l.az,a,Math.atan2(h,c)),this.lap.startX=l.ax,this.lap.startZ=l.az,this.lap.dirX=c,this.lap.dirZ=h,s=!0}if(!s){const a={h:0,surf:0};this.world.ground(e.x,e.z-e.r*.6,a),this.placeCar(e.x,e.z-e.r*.6,a.h,0),this.lap.startX=e.x,this.lap.startZ=e.z-e.r*.6,this.lap.dirX=1,this.lap.dirZ=0}this.lap.active=!0,this.lap.current=0,this.ghostRec.start();const r={h:0,surf:0};this.world.ground(this.lap.startX,this.lap.startZ,r),this.lapMarker.position.set(this.lap.startX,r.h,this.lap.startZ),this.lapMarker.rotation.y=Math.atan2(this.lap.dirX,this.lap.dirZ),this.lapMarker.visible=!0,this.hud.toast("DRIFT CIRCUIT — LAP TIMER ON")}else{if(this.lapMarker.visible=!1,e.kind==="figure8"){const n=e.x,s=e.z-e.r*.71,r=this.world.net.query(n,s);if(r[3]>=0){const[,a,,o]=r,l=this.world.net.segs[o];let c=l.bx-l.ax,h=l.bz-l.az;const u=Math.hypot(c,h)||1;c/=u,h/=u,this.placeCar(l.ax,l.az,a,Math.atan2(h,c))}else{const a={h:0,surf:0};this.world.ground(n,s,a),this.placeCar(n,s,a.h,.6)}}else{const n={h:0,surf:0};this.world.ground(e.x,e.z,n),this.placeCar(e.x,e.z,n.h,0)}this.lap.active=!1,this.hud.toast(e.label)}this.menus.close(),this.paused=!1,this.touch?.setVisible(!0)}placeCar(t,e,n,s){this.car.x=t,this.car.z=e,this.car.y=n+.36,this.car.gyPrev=n,this.car.yaw=s,this.car.vx=0,this.car.vz=0,this.car.vy=0,this.car.yawRate=0,this.car.gear=1,this.car.rpm=900,this.car.beta=0,this.car.driftAngleDeg=0,this.car.axB=0,this.car.ayB=0;for(const r of this.car.wheels)r.omega=0,r.slipAngle=0,r.slipRatio=0;this.lastMarkPos.forEach(r=>{r.x=t,r.y=n,r.z=e}),this.scoring.reset(),this.skids.clear()}respawn(){const[t,e,,n]=this.world.net.query(this.car.x,this.car.z),s=this.world.path.nearest(this.car.x,this.car.z,this.roadHint);if(this.roadHint=s.i,n>=0&&t<=s.dist+.001){const r=this.world.net.segs[n],a=r.bx-r.ax,o=r.bz-r.az,l=a*a+o*o||1,c=rt(((this.car.x-r.ax)*a+(this.car.z-r.az)*o)/l,0,1),h=Math.sqrt(l);this.placeCar(r.ax+a*c,r.az+o*c,e,Math.atan2(o/h,a/h))}else this.placeCar(s.x,s.z,s.y,s.heading);this.hud.toast("BACK ON THE ROAD")}restart(){this.scoring.total=0,this.lap.last=0;const t=this.currentZone===3;this.lap.active=t,t&&(this.lap.current=0,this.ghostRec.start()),this.respawn(),this.touch?.setVisible(!0)}enterPhoto(){this.photoMode=!0,this.paused=!0,this.rig.set("photo"),this.hud.setCamLabel("PHOTO"),this.hud.toast(this.touchDevice?"PHOTO MODE — drag to orbit · pinch to zoom · SAVE snaps":"PHOTO MODE — drag to orbit · wheel to zoom · SPACE/E saves · P/ESC exits",4e3),this.touch&&(this.touch.setVisible(!0),this.touch.setPhotoMode(!0)),this.topbar.setPhotoMode(!0)}exitPhoto(){this.photoMode=!1,this.paused=!1,this.rig.set("chase"),this.hud.setCamLabel("CHASE"),this.touch&&this.touch.setPhotoMode(!1),this.topbar.setPhotoMode(!1)}savePhoto(){this.capture()}capture(){this.render(.016),this.renderer.domElement.toBlob(t=>{if(!t)return;const e=document.createElement("a");e.href=URL.createObjectURL(t),e.download="webdrifter.png",e.click(),this.hud.toast("PHOTO SAVED")})}step(t){if(this.time+=t,this.touch&&this.touch.update(),this.paused||this.photoMode){this.audio.duck(),this.audio.setHorn(!1);return}const e=this.frameInput??this.input.poll(t,!1),n=this.input.freeCamActive,s=this.carInput;if(s.throttle=n?0:e.throttle,s.brake=n?0:e.brake,s.steer=n?0:e.steer,s.handbrake=n?!1:e.handbrake,s.clutchKick=n?!1:e.clutchKick,s.shiftUp=e.shiftUp,s.shiftDown=e.shiftDown,s.extFX=this.weather.gustFX,s.extFZ=this.weather.gustFZ,this.tuning.wet=this.weather.wet,this.auto.active&&!n){const h=this.settings.data;h.autoSpeed&&e.throttle<.12&&e.brake<.12&&(s.throttle=Math.max(s.throttle,this.auto.throttle),s.brake=Math.max(s.brake,this.auto.brake)),h.autoSteer&&Math.abs(e.steer)<.15&&(s.steer=this.auto.steer)}e.shiftUp=!1,e.shiftDown=!1,this.car.gear>=1&&this.car.speed<.6&&s.brake>.5&&s.throttle<.05?(this.brakeHold+=t,this.brakeHold>.55&&(this.car.gear=-1,this.brakeHold=0)):this.car.gear===-1&&this.car.speed<.6&&s.brake>.5&&s.throttle<.05?(this.brakeHold+=t,this.brakeHold>.55&&(this.car.gear=1,this.brakeHold=0)):this.brakeHold=0;const r=this.car.gear;this.bench&&(s.throttle=.85,s.brake=0,s.steer=Math.sin(this.time*.7)*.35,s.handbrake=!1,s.clutchKick=!1),Lg(this.car,s,t,(h,u,d)=>this.groundPhys(h,u,d),this.tuning),this.collideWorld(),this.odo+=Math.hypot(this.car.vx,this.car.vz)*t;const a=Math.hypot(this.car.vx,this.car.vz)*3.6;a>this.topKmh&&(this.topKmh=a),r!==this.car.gear&&this.audio.shiftBlip();for(let h=0;h<4;h++)this.wheelSpin[h]+=this.car.wheels[h].omega*t;this.backfireCool-=t,this.backfireT>0&&(this.backfireT-=t,this.backfireT<=0&&this.carVisual.flashExhaust(!1)),this.prevThrottle>.45&&s.throttle<.08&&this.car.rpm>5600&&this.backfireCool<=0&&Math.random()<.55&&(this.backfireCool=1.1,this.backfireT=.09,this.carVisual.flashExhaust(!0),this.audio.pop(),this.rig.kick(.06)),this.prevThrottle=s.throttle;const o=Math.max(Math.abs(this.car.wheels[2].slipAngle),Math.abs(this.car.wheels[3].slipAngle),Math.abs(this.car.wheels[2].slipRatio),Math.abs(this.car.wheels[3].slipRatio),Math.abs(this.car.wheels[0].slipAngle)>.35?Math.abs(this.car.wheels[0].slipAngle):0);for(let h=0;h<4;h++){const u=this.car.wheels[h],d=h>=2?Math.abs(u.slipAngle)>.17||Math.abs(u.slipRatio)>.24||s.handbrake&&this.car.speed>3:Math.abs(u.slipAngle)>.32,m=this.lastMarkPos[h];if(d&&u.surf<=1&&this.skids.enabled){const g=Math.hypot(u.x-m.x,u.z-m.z);g>.35&&g<6?(this.skids.add(m.x,m.y,m.z,u.x,u.gh,u.z,.22,rt(o*1.7,.4,1.8)),m.x=u.x,m.y=u.gh,m.z=u.z):g>=6&&(m.x=u.x,m.y=u.gh,m.z=u.z)}else(!d||u.surf>1)&&(m.x=u.x,m.y=u.gh,m.z=u.z)}if(this.smokeAcc+=t,o>.3&&this.car.speed>4&&this.smokeAcc>.016){this.smokeAcc=0;for(const h of[2,3]){const u=this.car.wheels[h];u.surf>=2?this.car.speed>6&&this.particles.spawn(u.x,u.gh+.3,u.z,-this.car.vx,-this.car.vz,2.2,.9,3.4):this.particles.spawn(u.x,u.gh+.25,u.z,this.car.vx*.1,this.car.vz*.1,1.5,.75,2.6)}}const l=this.car.wheels[2].surf>=2&&this.car.wheels[3].surf>=2;if(this.scoring.update(t,this.car.drifting,this.car.speed,this.car.driftAngleDeg,l),this.lap.active){this.lap.current+=t,this.ghostRec.add(t,this.car.x,this.car.y,this.car.z,this.car.yaw);const h=Math.hypot(this.car.x-this.lap.startX,this.car.z-this.lap.startZ),u=Math.cos(this.car.yaw)*this.lap.dirX+Math.sin(this.car.yaw)*this.lap.dirZ>.15;if(h<10&&u&&this.lap.current>this.lap.minTime){if(this.lap.last=this.lap.current,this.lap.best<=0||this.lap.current<this.lap.best){this.lap.best=this.lap.current;try{localStorage.setItem(_c,String(this.lap.best))}catch{}const m=this.ghostRec.finish();m&&xc.save(m)&&(this.ghostPlay.load(),this.hud.toast(`NEW GHOST — RACE YOUR ${gi(this.lap.current)} PB`,3600))}else this.ghostRec.stop();this.ghostRec.start(),this.lap.current=0,this.hud.toast(`LAP ${gi(this.lap.last)}`),this.audio.bankJingle()}}const c=Math.max(0,-this.car.vy)*.4;c>.6&&this.rig.kick(c*.5),this.car.airborne&&c>.5&&this.audio.thump(Math.min(1,c))}render(t){const e=this.settings.data,n=this.input.poll(t,this.rig.mode==="free");if(this.frameInput=n,n.camNext)if(this.photoMode)this.exitPhoto();else{let h=this.rig.next();this.touchDevice&&h==="free"&&(h=this.rig.next()),this.hud.setCamLabel(ax[h])}if(n.photo&&(this.photoMode?this.exitPhoto():this.enterPhoto()),n.reset&&this.respawn(),this.photoMode){const h=n.shiftUp||n.handbrake;h&&!this.photoCapLevel&&this.capture(),this.photoCapLevel=h}else this.photoCapLevel=!1;e.dayCycle&&!this.paused&&(this.dayTime=(this.dayTime+t*.02)%24),this.weather.update(t),this.weather.event&&(this.weather.event==="THUNDER"?this.paused||this.audio.thunder():this.paused||this.hud.toast(this.weather.event,3e3),this.weather.event=null),this.sky.update(this.dayTime,this.fog,this.scene,[0,90,160,260][e.shadows],this.weather.overcast),this.sky.tick(t),this.sky.sun.position.add(yx.set(this.car.x,0,this.car.z)),this.sky.sun.target.position.set(this.car.x,0,this.car.z),this.sky.sun.target.updateMatrixWorld(),this.sky.follow(this.car.x,this.car.z),this.fog.density=1.35/e.fogDistance*(1+.22*this.weather.overcast+.5*this.weather.rain);const s=this.terrainMaterial_wetUniform();s&&(s.value=this.weather.wet),this.rainFX.update(t,this.weather.rain,this.camera.position.x,this.camera.position.y,this.camera.position.z,this.weather.gustFX,this.weather.gustFZ),this.updateCarVisual(!1),this.input.freeCamActive=this.rig.mode==="free",this.rig.update(t,this.car,n,e.fov),this.input.endFrame();const r=e.fogDistance*.92+80,a=this.world.path.nearest(this.car.x,this.car.z,this.roadHint);this.roadHint=a.i;const o=a.s+(r+140)*1.75+300;if(o>this.world.path.length){this.world.path.ensure(o);const h=this.world.path.packedNew();h&&(this.world.net.addPackedSegs(h),this.chunks.pushRoads(h))}if(this.chunks.update(this.car.x,this.car.z,r,e.terrainLod),this.markings.update(this.chunks.keys()),!this.paused&&!this.photoMode&&(this.traffic.update(t,this.car.x,this.car.z),this.traffic.setNight(this.sky.daylight<.4)),this.lap.active&&this.ghostPlay.loaded){const h=this.ghostPlay.sample(this.lap.current);this.ghostMesh.visible=h!==null,h&&(this.ghostMesh.position.set(h.x,h.y+.02,h.z),this.ghostMesh.rotation.y=-h.yaw)}else this.ghostMesh.visible=!1;const l=`${Math.floor(this.car.x/128)},${Math.floor(this.car.z/128)}|${this.chunks.chunksLive}`;this.propsTimer-=t,l!==this.lastChunkKeys&&this.propsTimer<=0&&(this.lastChunkKeys=l,this.propsTimer=.35,this.props.rebuildAround(this.car.x,this.car.z,this.chunks.keys())),this.props.tick(2.5),this.skids.update(t),this.particles.update(t),this.updateAuto(t);const c=rt((this.car.rpm-900)/6700,0,1);if(!this.paused&&!this.photoMode){const h=Math.max(Math.abs(this.car.wheels[2].slipAngle)+Math.abs(this.car.wheels[2].slipRatio)*.6,Math.abs(this.car.wheels[3].slipAngle)+Math.abs(this.car.wheels[3].slipRatio)*.6),u=Math.max(0,-this.car.vy);this.audio.update(t,c,this.car.engineLoad,h,this.car.speed,this.car.offRoad,!this.car.airborne,u),this.audio.setHorn(n.horn),this.audio.setRain(this.weather.rain)}if(this.audioWatch-=t,this.audioWatch<=0&&(this.audioWatch=2,this.audio.unlock()),this.postfx.configure(e.bloom&&e.materials>0,e.vignette,e.grain,e.fxaa,this.time),this.postfx.render(t),this.hud.update(t,this.car,this.loop.stats,this.scoring,this.lap,e.showFps),this.telemetry.setVisible(e.showTelemetry),this.telemetry.update(this.car),this.menus.updateMapLive(),this.minimapTimer-=t,this.minimapTimer<=0&&(this.minimapTimer=2,this.hud.setMinimapSegs(this.segsForMinimap())),this.bench)this.bench.t+=t,this.bench.sum+=this.fpsAvg,this.bench.n++,this.bench.t>5&&this.finishBenchmark();else if(this.govTimer+=t,this.govTimer>4&&(this.govTimer=0,e.dynamicRes&&!this.photoMode)){const h=this.touchDevice?46:56;let u=this.govScale;this.fpsAvg<h-7?u=Math.max(.55,u*.96):this.fpsAvg>h+8&&u<1&&(u=Math.min(1,u*1.04)),u=Math.round(u*50)/50,u!==this.govScale&&(this.govScale=u,this.applyPixelRatio())}}finishBenchmark(){const t=this.bench.sum/Math.max(1,this.bench.n);this.bench=null;let e="off";this.touchDevice?t>52&&(e="low"):t>55?e="high":t>40?e="medium":t>26&&(e="low"),this.settings.applyPreset(e),this.applySettings("preset");try{localStorage.setItem(vc,"1")}catch{}this.hud.toast(`AUTO-TUNED: ${e.toUpperCase()} (${t.toFixed(0)} FPS)`,3e3)}startBenchmarkIfNeeded(){let t=!1;try{t=localStorage.getItem(vc)==="1"}catch{}t||(this.settings.applyPreset(this.touchDevice?"off":"medium"),this.applySettings("preset"),this.bench={t:0,sum:0,n:0},this.hud.toast("CALIBRATING GRAPHICS FOR YOUR DEVICE…",4e3))}updateCarVisual(t){const e=this.car,n=this.carVisual.group;n.position.set(e.x,e.y,e.z),n.rotation.y=-e.yaw,this.carVisual.bodyGroup.rotation.z=e.pitch,this.carVisual.bodyGroup.rotation.x=e.roll;for(let o=0;o<4;o++){const l=e.wheels[o],c=this.carVisual.wheels[o];c.rotation.y=-l.steerAngle,c.position.y=.335-l.compression}this.updateWheelSpin();const s=this.carInput.brake>.15||this.carInput.handbrake;this.carVisual.brakeLights.material.color.setHex(s?16722458:3343621);const r=rt(this.carInput.brake*rt((e.speed*3.6-40)/70,0,1),0,1);this.carVisual.setBrakeGlow(r);const a=rt((.45-this.sky.daylight)/.45,0,1);this.carVisual.setBeam(a),this.carVisual.setHeadlights(this.sky.daylight<.4)}updateWheelSpin(){for(let t=0;t<4;t++){const n=this.carVisual.wheels[t].spin;n.rotation.z=-this.wheelSpin[t]}}start(){this.loop.start()}stop(){this.loop.stop()}stats(){return{roadSegs:this.world.net.segs.length,chunks:this.chunks.chunksLive,queue:this.chunks.queueLen,trees:this.props.activeTreeCount,fps:this.fpsAvg,govScale:this.govScale}}}const yx=new F;D0();const br=document.getElementById("boot"),Sx=document.querySelector("#bootbar i"),gh=document.getElementById("bootmsg");function gr(i,t){Sx.style.width=`${Math.round(i*100)}%`,t&&(gh.textContent=t)}gr(.02,"STARTING ENGINE");const ys=new P0,wx=document.getElementById("gl");let mn=null,xh=!1;try{mn=new bx(wx,gr,ys),xh=!0,gr(1,"READY — TAP TO DRIVE");const i=document.getElementById("boot-hint");i&&(i.textContent=Io()?"TOUCH · TAP TO START":"KEYBOARD · WASD DRIVE · SPACE DRIFT · ENTER START")}catch(i){console.error(i),gr(1,`ERROR: ${i.message}`),gh.style.color="#ff5238"}let po=!1;function No(){po||!mn||!xh||(po=!0,(async()=>{try{const i=document.documentElement;!document.fullscreenElement&&i.requestFullscreen&&await i.requestFullscreen(),await screen.orientation?.lock?.("landscape")}catch{}})(),Ex(mn.audio.start().then(()=>{mn.audio.ready||setTimeout(()=>{try{mn.hud.toast("TAP TO ENABLE SOUND",3200)}catch{}},1500),mn.audio.setVolumes(ys.data.volMaster,ys.data.volEngine,ys.data.volTires,ys.data.volWind)}).catch(()=>{})),mn.applySettings(null),mn.startBenchmarkIfNeeded(),mn.start(),br.style.opacity="0",setTimeout(()=>{br.style.display="none"},450))}function Ex(i){i?.catch(()=>{})}br.addEventListener("pointerdown",No);br.addEventListener("click",No);window.addEventListener("keydown",i=>{!po&&(i.code==="Enter"||i.code==="Space"||i.code==="KeyW"||i.code==="ArrowUp")&&No()});window.__wd=mn;navigator.serviceWorker?.register("./sw.js").catch(()=>{});
