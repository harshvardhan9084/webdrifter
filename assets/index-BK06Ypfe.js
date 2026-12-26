(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const aa="170",sh=0,Da=1,rh=2,oc=1,ac=2,En=3,Kn=0,De=1,Ve=2,Pn=0,ki=1,co=2,Ia=3,Ua=4,oh=5,oi=100,ah=101,lh=102,ch=103,hh=104,uh=200,dh=201,fh=202,ph=203,ho=204,uo=205,mh=206,gh=207,xh=208,vh=209,_h=210,Mh=211,bh=212,Sh=213,yh=214,fo=0,po=1,mo=2,Bi=3,go=4,xo=5,vo=6,_o=7,la=0,wh=1,Eh=2,qn=0,lc=1,cc=2,hc=3,ca=4,Th=5,uc=6,dc=7,fc=300,Gi=301,Hi=302,Mo=303,bo=304,pr=306,So=1e3,hi=1001,yo=1002,We=1003,Ah=1004,Ts=1005,pn=1006,_r=1007,ui=1008,In=1009,pc=1010,mc=1011,_s=1012,ha=1013,fi=1014,mn=1015,Ln=1016,ua=1017,da=1018,Vi=1020,gc=35902,xc=1021,vc=1022,rn=1023,_c=1024,Mc=1025,Oi=1026,Wi=1027,fa=1028,pa=1029,bc=1030,ma=1031,ga=1033,er=33776,nr=33777,ir=33778,sr=33779,wo=35840,Eo=35841,To=35842,Ao=35843,Co=36196,Ro=37492,Po=37496,Lo=37808,Do=37809,Io=37810,Uo=37811,No=37812,Fo=37813,ko=37814,Oo=37815,zo=37816,Bo=37817,Go=37818,Ho=37819,Vo=37820,Wo=37821,rr=36492,Xo=36494,qo=36495,Sc=36283,Yo=36284,Ko=36285,Zo=36286,Ch=3200,Rh=3201,xa=0,Ph=1,Xn="",Ge="srgb",Zi="srgb-linear",mr="linear",Jt="srgb",_i=7680,Na=519,Lh=512,Dh=513,Ih=514,yc=515,Uh=516,Nh=517,Fh=518,kh=519,Fa=35044,Pe=35048,ka="300 es",Cn=2e3,hr=2001;class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mr=Math.PI/180,jo=180/Math.PI;function Ss(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[i&255]+ye[i>>8&255]+ye[i>>16&255]+ye[i>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function Oh(i,t){return(i%t+t)%t}function br(i,t,e){return(1-e)*i+e*t}function rs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,r,o,a,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],v=s[0],p=s[3],f=s[6],M=s[1],_=s[4],x=s[7],A=s[2],E=s[5],T=s[8];return r[0]=o*v+a*M+l*A,r[3]=o*p+a*_+l*E,r[6]=o*f+a*x+l*T,r[1]=c*v+h*M+u*A,r[4]=c*p+h*_+u*E,r[7]=c*f+h*x+u*T,r[2]=d*v+m*M+g*A,r[5]=d*p+m*_+g*E,r[8]=d*f+m*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,m=c*r-o*l,g=e*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sr.makeScale(t,e)),this}rotate(t){return this.premultiply(Sr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sr=new Ot;function wc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zh(){const i=ur("canvas");return i.style.display="block",i}const Oa={};function fs(i){i in Oa||(Oa[i]=!0,console.warn(i))}function Bh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qt={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Jt&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Jt&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?mr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const za=[.64,.33,.3,.6,.15,.06],Ba=[.2126,.7152,.0722],Ga=[.3127,.329],Ha=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Va=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[Zi]:{primaries:za,whitePoint:Ga,transfer:mr,toXYZ:Ha,fromXYZ:Va,luminanceCoefficients:Ba,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:za,whitePoint:Ga,transfer:Jt,toXYZ:Ha,fromXYZ:Va,luminanceCoefficients:Ba,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let Mi;class Vh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=ur("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ur("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Dn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wh=0;class Ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yr(s[o].image)):r.push(yr(s[o]))}else r=yr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xh=0;class Te extends ji{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=hi,s=hi,r=pn,o=ui,a=rn,l=In,c=Te.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Ss(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=fc;Te.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(m+1)/2,A=(f+1)/2,E=(h+d)/4,T=(u+v)/4,R=(g+p)/4;return _>x&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qh extends ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Te(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ec(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends qh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Tc extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yh extends Te{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==m||h!==g){let p=1-a;const f=l*d+c*m+h*g+u*v,M=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const A=Math.sqrt(_),E=Math.atan2(A,f*M);p=Math.sin(p*E)/A,a=Math.sin(a*E)/A}const x=a*M;if(l=l*p+d*x,c=c*p+m*x,h=h*p+g*x,u=u*p+v*x,p===1-a){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*d,t[e+1]=l*g+h*d+c*u-a*m,t[e+2]=c*g+h*m+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){const m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){const m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wr.copy(this).projectOnVector(t),this.sub(wr)}reflect(t){return this.sub(wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wr=new N,Wa=new pi;class mi{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qe):Qe.fromBufferAttribute(r,o),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Cs.subVectors(this.max,os),bi.subVectors(t.a,os),Si.subVectors(t.b,os),yi.subVectors(t.c,os),Fn.subVectors(Si,bi),kn.subVectors(yi,Si),Zn.subVectors(bi,yi);let e=[0,-Fn.z,Fn.y,0,-kn.z,kn.y,0,-Zn.z,Zn.y,Fn.z,0,-Fn.x,kn.z,0,-kn.x,Zn.z,0,-Zn.x,-Fn.y,Fn.x,0,-kn.y,kn.x,0,-Zn.y,Zn.x,0];return!Er(e,bi,Si,yi,Cs)||(e=[1,0,0,0,1,0,0,0,1],!Er(e,bi,Si,yi,Cs))?!1:(Rs.crossVectors(Fn,kn),e=[Rs.x,Rs.y,Rs.z],Er(e,bi,Si,yi,Cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _n=[new N,new N,new N,new N,new N,new N,new N,new N],Qe=new N,As=new mi,bi=new N,Si=new N,yi=new N,Fn=new N,kn=new N,Zn=new N,os=new N,Cs=new N,Rs=new N,jn=new N;function Er(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){jn.fromArray(i,r);const a=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Kh=new mi,as=new N,Tr=new N;class $i{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);const e=as.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(Tr)),this.expandByPoint(as.copy(t.center).sub(Tr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new N,Ar=new N,Ps=new N,On=new N,Cr=new N,Ls=new N,Rr=new N;class Ac{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ar.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Ar);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ps),a=On.dot(this.direction),l=-On.dot(Ps),c=On.lengthSq(),h=Math.abs(1-o*o);let u,d,m,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ar).addScaledVector(Ps,d),m}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,s,r){Cr.subVectors(e,t),Ls.subVectors(n,t),Rr.crossVectors(Cr,Ls);let o=this.direction.dot(Rr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,t);const l=a*this.direction.dot(Ls.crossVectors(On,Ls));if(l<0)return null;const c=a*this.direction.dot(Cr.cross(On));if(c<0||l+c>o)return null;const h=-a*On.dot(Rr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qt{constructor(t,e,n,s,r,o,a,l,c,h,u,d,m,g,v,p){Qt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,m,g,v,p)}set(t,e,n,s,r,o,a,l,c,h,u,d,m,g,v,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),o=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,m=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,m=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,m=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,m=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,m=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zh,t,jh)}lookAt(t,e,n){const s=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),zn.crossVectors(n,ze),zn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),zn.crossVectors(n,ze)),zn.normalize(),Ds.crossVectors(ze,zn),s[0]=zn.x,s[4]=Ds.x,s[8]=ze.x,s[1]=zn.y,s[5]=Ds.y,s[9]=ze.y,s[2]=zn.z,s[6]=Ds.z,s[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],v=n[6],p=n[10],f=n[14],M=n[3],_=n[7],x=n[11],A=n[15],E=s[0],T=s[4],R=s[8],S=s[12],b=s[1],P=s[5],I=s[9],U=s[13],B=s[2],K=s[6],L=s[10],Y=s[14],z=s[3],et=s[7],nt=s[11],dt=s[15];return r[0]=o*E+a*b+l*B+c*z,r[4]=o*T+a*P+l*K+c*et,r[8]=o*R+a*I+l*L+c*nt,r[12]=o*S+a*U+l*Y+c*dt,r[1]=h*E+u*b+d*B+m*z,r[5]=h*T+u*P+d*K+m*et,r[9]=h*R+u*I+d*L+m*nt,r[13]=h*S+u*U+d*Y+m*dt,r[2]=g*E+v*b+p*B+f*z,r[6]=g*T+v*P+p*K+f*et,r[10]=g*R+v*I+p*L+f*nt,r[14]=g*S+v*U+p*Y+f*dt,r[3]=M*E+_*b+x*B+A*z,r[7]=M*T+_*P+x*K+A*et,r[11]=M*R+_*I+x*L+A*nt,r[15]=M*S+_*U+x*Y+A*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],v=t[7],p=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*m-n*l*m)+v*(+e*l*m-e*c*d+r*o*d-s*o*m+s*c*h-r*l*h)+p*(+e*c*u-e*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],v=t[13],p=t[14],f=t[15],M=u*p*c-v*d*c+v*l*m-a*p*m-u*l*f+a*d*f,_=g*d*c-h*p*c-g*l*m+o*p*m+h*l*f-o*d*f,x=h*v*c-g*u*c+g*a*m-o*v*m-h*a*f+o*u*f,A=g*u*l-h*v*l-g*a*d+o*v*d+h*a*p-o*u*p,E=e*M+n*_+s*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=M*T,t[1]=(v*d*r-u*p*r-v*s*m+n*p*m+u*s*f-n*d*f)*T,t[2]=(a*p*r-v*l*r+v*s*c-n*p*c-a*s*f+n*l*f)*T,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*m-n*l*m)*T,t[4]=_*T,t[5]=(h*p*r-g*d*r+g*s*m-e*p*m-h*s*f+e*d*f)*T,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*f-e*l*f)*T,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*m+e*l*m)*T,t[8]=x*T,t[9]=(g*u*r-h*v*r-g*n*m+e*v*m+h*n*f-e*u*f)*T,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*f+e*a*f)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*m-e*a*m)*T,t[12]=A*T,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*p+e*u*p)*T,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*p-e*a*p)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,m=r*h,g=r*u,v=o*h,p=o*u,f=a*u,M=l*c,_=l*h,x=l*u,A=n.x,E=n.y,T=n.z;return s[0]=(1-(v+f))*A,s[1]=(m+x)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(m-x)*E,s[5]=(1-(d+f))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(g+_)*T,s[9]=(p-M)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=wi.set(s[0],s[1],s[2]).length();const o=wi.set(s[4],s[5],s[6]).length(),a=wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],tn.copy(this);const c=1/r,h=1/o,u=1/a;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,e.setFromRotationMatrix(tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Cn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let m,g;if(a===Cn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===hr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Cn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,m=(n+s)*h;let g,v;if(a===Cn)g=(o+r)*u,v=-2*u;else if(a===hr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new N,tn=new Qt,Zh=new N(0,0,0),jh=new N(1,1,1),zn=new N,Ds=new N,ze=new N,Xa=new Qt,qa=new pi;class ln{constructor(t=0,e=0,n=0,s=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qa.setFromEuler(this),this.setFromQuaternion(qa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class Cc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $h=0;const Ya=new N,Ei=new pi,bn=new Qt,Is=new N,ls=new N,Jh=new N,Qh=new pi,Ka=new N(1,0,0),Za=new N(0,1,0),ja=new N(0,0,1),$a={type:"added"},tu={type:"removed"},Ti={type:"childadded",child:null},Pr={type:"childremoved",child:null};class _e extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new N,e=new ln,n=new pi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Ot}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(Ka,t)}rotateY(t){return this.rotateOnAxis(Za,t)}rotateZ(t){return this.rotateOnAxis(ja,t)}translateOnAxis(t,e){return Ya.copy(t).applyQuaternion(this.quaternion),this.position.add(Ya.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ka,t)}translateY(t){return this.translateOnAxis(Za,t)}translateZ(t){return this.translateOnAxis(ja,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Is.copy(t):Is.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(ls,Is,this.up):bn.lookAt(Is,ls,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(bn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($a),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tu),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($a),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_e.DEFAULT_UP=new N(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const en=new N,Sn=new N,Lr=new N,yn=new N,Ai=new N,Ci=new N,Ja=new N,Dr=new N,Ir=new N,Ur=new N,Nr=new fe,Fr=new fe,kr=new fe;class sn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),Sn.subVectors(n,e),Lr.subVectors(t,e);const o=en.dot(en),a=en.dot(Sn),l=en.dot(Lr),c=Sn.dot(Sn),h=Sn.dot(Lr),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,m=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(o,yn.y),l.addScaledVector(a,yn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nr.setScalar(0),Fr.setScalar(0),kr.setScalar(0),Nr.fromBufferAttribute(t,e),Fr.fromBufferAttribute(t,n),kr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nr,r.x),o.addScaledVector(Fr,r.y),o.addScaledVector(kr,r.z),o}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),Sn.subVectors(t,e),en.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),en.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return sn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ai.subVectors(s,n),Ci.subVectors(r,n),Dr.subVectors(t,n);const l=Ai.dot(Dr),c=Ci.dot(Dr);if(l<=0&&c<=0)return e.copy(n);Ir.subVectors(t,s);const h=Ai.dot(Ir),u=Ci.dot(Ir);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ai,o);Ur.subVectors(t,r);const m=Ai.dot(Ur),g=Ci.dot(Ur);if(g>=0&&m<=g)return e.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ci,a);const p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Ja.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Ja,a);const f=1/(p+v+d);return o=v*f,a=d*f,e.copy(n).addScaledVector(Ai,o).addScaledVector(Ci,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Or(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class St{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=Oh(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Or(o,r,t+1/3),this.g=Or(o,r,t),this.b=Or(o,r,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Rc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return qt.fromWorkingColorSpace(we.copy(this),t),Math.round(Fe(we.r*255,0,255))*65536+Math.round(Fe(we.g*255,0,255))*256+Math.round(Fe(we.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(we.copy(this),e);const n=we.r,s=we.g,r=we.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Ge){qt.fromWorkingColorSpace(we.copy(this),t);const e=we.r,n=we.g,s=we.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Us);const n=br(Bn.h,Us.h,e),s=br(Bn.s,Us.s,e),r=br(Bn.l,Us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new St;St.NAMES=Rc;let eu=0;class gi extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Ss(),this.name="",this.blending=ki,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Na&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class gn extends gi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new N,Ns=new Rt;class le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fa&&(t.usage=this.usage),t}}class Pc extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Lc extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nu=0;const Ye=new Qt,zr=new _e,Ri=new N,Be=new mi,cs=new mi,ve=new N;class be extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wc(t)?Lc:Pc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return zr.lookAt(t),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(ve.addVectors(Be.min,cs.min),Be.expandByPoint(ve),ve.addVectors(Be.max,cs.max),Be.expandByPoint(ve)):(Be.expandByPoint(cs.min),Be.expandByPoint(cs.max))}Be.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ve));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ve.fromBufferAttribute(a,c),l&&(Ri.fromBufferAttribute(t,c),ve.add(Ri)),s=Math.max(s,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;const c=new N,h=new N,u=new N,d=new Rt,m=new Rt,g=new Rt,v=new N,p=new N;function f(R,S,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),m.sub(d),g.sub(d);const P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(P),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),a[R].add(v),a[S].add(v),a[b].add(v),l[R].add(p),l[S].add(p),l[b].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,S=M.length;R<S;++R){const b=M[R],P=b.start,I=b.count;for(let U=P,B=P+I;U<B;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const _=new N,x=new N,A=new N,E=new N;function T(R){A.fromBufferAttribute(s,R),E.copy(A);const S=a[R];_.copy(S),_.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(E,S);const P=x.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,S=M.length;R<S;++R){const b=M[R],P=b.start,I=b.count;for(let U=P,B=P+I;U<B;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,m=t.count;d<m;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new le(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qa=new Qt,$n=new Ac,Fs=new $i,tl=new N,ks=new N,Os=new N,zs=new N,Br=new N,Bs=new N,el=new N,Gs=new N;class ae extends _e{constructor(t=new be,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Bs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Br.fromBufferAttribute(u,t),o?Bs.addScaledVector(Br,h):Bs.addScaledVector(Br.sub(e),h))}e.add(Bs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(r),$n.copy(t.ray).recast(t.near),!(Fs.containsPoint($n.origin)===!1&&($n.intersectSphere(Fs,tl)===null||$n.origin.distanceToSquared(tl)>(t.far-t.near)**2))&&(Qa.copy(r).invert(),$n.copy(t.ray).applyMatrix4(Qa),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],f=o[p.materialIndex],M=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,A=_;x<A;x+=3){const E=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);s=Hs(this,f,t,n,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const M=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);s=Hs(this,o,t,n,c,h,u,M,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],f=o[p.materialIndex],M=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,A=_;x<A;x+=3){const E=x,T=x+1,R=x+2;s=Hs(this,f,t,n,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const M=p,_=p+1,x=p+2;s=Hs(this,o,t,n,c,h,u,M,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function iu(i,t,e,n,s,r,o,a){let l;if(t.side===De?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Kn,a),l===null)return null;Gs.copy(a),Gs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Gs);return c<e.near||c>e.far?null:{distance:c,point:Gs.clone(),object:i}}function Hs(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ks),i.getVertexPosition(l,Os),i.getVertexPosition(c,zs);const h=iu(i,t,e,n,ks,Os,zs,el);if(h){const u=new N;sn.getBarycoord(el,ks,Os,zs,u),s&&(h.uv=sn.getInterpolatedAttribute(s,a,l,c,u,new Rt)),r&&(h.uv1=sn.getInterpolatedAttribute(r,a,l,c,u,new Rt)),o&&(h.normal=sn.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};sn.getNormal(ks,Os,zs,d.normal),h.face=d,h.barycoord=u}return h}class xn extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(v,p,f,M,_,x,A,E,T,R,S){const b=x/T,P=A/R,I=x/2,U=A/2,B=E/2,K=T+1,L=R+1;let Y=0,z=0;const et=new N;for(let nt=0;nt<L;nt++){const dt=nt*P-U;for(let Pt=0;Pt<K;Pt++){const Yt=Pt*b-I;et[v]=Yt*M,et[p]=dt*_,et[f]=B,c.push(et.x,et.y,et.z),et[v]=0,et[p]=0,et[f]=E>0?1:-1,h.push(et.x,et.y,et.z),u.push(Pt/T),u.push(1-nt/R),Y+=1}}for(let nt=0;nt<R;nt++)for(let dt=0;dt<T;dt++){const Pt=d+dt+K*nt,Yt=d+dt+K*(nt+1),X=d+(dt+1)+K*(nt+1),it=d+(dt+1)+K*nt;l.push(Pt,Yt,it),l.push(Yt,X,it),z+=6}a.addGroup(m,z,S),m+=z,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Re(i){const t={};for(let e=0;e<i.length;e++){const n=Xi(i[e]);for(const s in n)t[s]=n[s]}return t}function su(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const Ms={clone:Xi,merge:Re};var ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Me extends gi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ru,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ic extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new N,nl=new Rt,il=new Rt;class je extends Ic{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,nl,il),e.subVectors(il,nl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pi=-90,Li=1;class au extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(Pi,Li,t,e);s.layers=this.layers,this.add(s);const r=new je(Pi,Li,t,e);r.layers=this.layers,this.add(r);const o=new je(Pi,Li,t,e);o.layers=this.layers,this.add(o);const a=new je(Pi,Li,t,e);a.layers=this.layers,this.add(a);const l=new je(Pi,Li,t,e);l.layers=this.layers,this.add(l);const c=new je(Pi,Li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Uc extends Te{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Gi,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lu extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Pn});r.uniforms.tEquirect.value=e;const o=new ae(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=pn),new au(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Gr=new N,cu=new N,hu=new Ot;class si{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Gr.subVectors(n,e).cross(cu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||hu.getNormalMatrix(t),s=this.coplanarPoint(Gr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new $i,Vs=new N;class va{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],v=s[10],p=s[11],f=s[12],M=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,p-m,x-f).normalize(),n[1].setComponents(l+r,d+c,p+m,x+f).normalize(),n[2].setComponents(l+o,d+h,p+g,x+M).normalize(),n[3].setComponents(l-o,d-h,p-g,x-M).normalize(),n[4].setComponents(l-a,d-u,p-v,x-_).normalize(),e===Cn)n[5].setComponents(l+a,d+u,p+v,x+_).normalize();else if(e===hr)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vs.x=s.normal.x>0?t.max.x:t.min.x,Vs.y=s.normal.y>0?t.max.y:t.min.y,Vs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function uu(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){const g=u[d],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){const v=u[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class ys extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,m=[],g=[],v=[],p=[];for(let f=0;f<h;f++){const M=f*d-o;for(let _=0;_<c;_++){const x=_*u-r;g.push(x,-M,0),v.push(0,0,1),p.push(_/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){const _=M+c*f,x=M+c*(f+1),A=M+1+c*(f+1),E=M+1+c*f;m.push(_,x,E),m.push(x,A,E)}this.setIndex(m),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.width,t.height,t.widthSegments,t.heightSegments)}}var du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fu=`#ifdef USE_ALPHAHASH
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
#endif`,pu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vu=`#ifdef USE_AOMAP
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
#endif`,_u=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mu=`#ifdef USE_BATCHING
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
#endif`,bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Su=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eu=`#ifdef USE_IRIDESCENCE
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
#endif`,Tu=`#ifdef USE_BUMPMAP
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
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nu=`#define PI 3.141592653589793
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
} // validated`,Fu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ku=`vec3 transformedNormal = objectNormal;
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
#endif`,Ou=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wu=`#ifdef USE_ENVMAP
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
#endif`,Xu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ju=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qu=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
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
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cd=`PhysicalMaterial material;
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
#endif`,hd=`struct PhysicalMaterial {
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
}`,ud=`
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,md=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bd=`#if defined( USE_POINTS_UV )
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
#endif`,Sd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ad=`#ifdef USE_MORPHTARGETS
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
#endif`,Cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,Nd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Od=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jd=`float getShadowMask() {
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
}`,$d=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jd=`#ifdef USE_SKINNING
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
#endif`,Qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tf=`#ifdef USE_SKINNING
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
#endif`,ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,of=`#ifdef USE_TRANSMISSION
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
#endif`,af=`#ifdef USE_TRANSMISSION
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
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const df=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ff=`uniform sampler2D t2D;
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
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vf=`#include <common>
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
}`,_f=`#if DEPTH_PACKING == 3200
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
}`,Mf=`#define DISTANCE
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
}`,bf=`#define DISTANCE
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
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`uniform float scale;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Tf=`#include <common>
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
}`,Af=`uniform vec3 diffuse;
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
}`,Cf=`#define LAMBERT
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
}`,Rf=`#define LAMBERT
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
}`,Pf=`#define MATCAP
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
}`,Lf=`#define MATCAP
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
}`,Df=`#define NORMAL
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
}`,If=`#define NORMAL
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
}`,Uf=`#define PHONG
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
}`,Nf=`#define PHONG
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
}`,Ff=`#define STANDARD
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
}`,kf=`#define STANDARD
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
}`,Of=`#define TOON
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
}`,zf=`#define TOON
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
}`,Bf=`uniform float size;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Hf=`#include <common>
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
}`,Vf=`uniform vec3 color;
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
}`,Wf=`uniform float rotation;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:du,alphahash_pars_fragment:fu,alphamap_fragment:pu,alphamap_pars_fragment:mu,alphatest_fragment:gu,alphatest_pars_fragment:xu,aomap_fragment:vu,aomap_pars_fragment:_u,batching_pars_vertex:Mu,batching_vertex:bu,begin_vertex:Su,beginnormal_vertex:yu,bsdfs:wu,iridescence_fragment:Eu,bumpmap_pars_fragment:Tu,clipping_planes_fragment:Au,clipping_planes_pars_fragment:Cu,clipping_planes_pars_vertex:Ru,clipping_planes_vertex:Pu,color_fragment:Lu,color_pars_fragment:Du,color_pars_vertex:Iu,color_vertex:Uu,common:Nu,cube_uv_reflection_fragment:Fu,defaultnormal_vertex:ku,displacementmap_pars_vertex:Ou,displacementmap_vertex:zu,emissivemap_fragment:Bu,emissivemap_pars_fragment:Gu,colorspace_fragment:Hu,colorspace_pars_fragment:Vu,envmap_fragment:Wu,envmap_common_pars_fragment:Xu,envmap_pars_fragment:qu,envmap_pars_vertex:Yu,envmap_physical_pars_fragment:sd,envmap_vertex:Ku,fog_vertex:Zu,fog_pars_vertex:ju,fog_fragment:$u,fog_pars_fragment:Ju,gradientmap_pars_fragment:Qu,lightmap_pars_fragment:td,lights_lambert_fragment:ed,lights_lambert_pars_fragment:nd,lights_pars_begin:id,lights_toon_fragment:rd,lights_toon_pars_fragment:od,lights_phong_fragment:ad,lights_phong_pars_fragment:ld,lights_physical_fragment:cd,lights_physical_pars_fragment:hd,lights_fragment_begin:ud,lights_fragment_maps:dd,lights_fragment_end:fd,logdepthbuf_fragment:pd,logdepthbuf_pars_fragment:md,logdepthbuf_pars_vertex:gd,logdepthbuf_vertex:xd,map_fragment:vd,map_pars_fragment:_d,map_particle_fragment:Md,map_particle_pars_fragment:bd,metalnessmap_fragment:Sd,metalnessmap_pars_fragment:yd,morphinstance_vertex:wd,morphcolor_vertex:Ed,morphnormal_vertex:Td,morphtarget_pars_vertex:Ad,morphtarget_vertex:Cd,normal_fragment_begin:Rd,normal_fragment_maps:Pd,normal_pars_fragment:Ld,normal_pars_vertex:Dd,normal_vertex:Id,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:Nd,clearcoat_normal_fragment_maps:Fd,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Od,opaque_fragment:zd,packing:Bd,premultiplied_alpha_fragment:Gd,project_vertex:Hd,dithering_fragment:Vd,dithering_pars_fragment:Wd,roughnessmap_fragment:Xd,roughnessmap_pars_fragment:qd,shadowmap_pars_fragment:Yd,shadowmap_pars_vertex:Kd,shadowmap_vertex:Zd,shadowmask_pars_fragment:jd,skinbase_vertex:$d,skinning_pars_vertex:Jd,skinning_vertex:Qd,skinnormal_vertex:tf,specularmap_fragment:ef,specularmap_pars_fragment:nf,tonemapping_fragment:sf,tonemapping_pars_fragment:rf,transmission_fragment:of,transmission_pars_fragment:af,uv_pars_fragment:lf,uv_pars_vertex:cf,uv_vertex:hf,worldpos_vertex:uf,background_vert:df,background_frag:ff,backgroundCube_vert:pf,backgroundCube_frag:mf,cube_vert:gf,cube_frag:xf,depth_vert:vf,depth_frag:_f,distanceRGBA_vert:Mf,distanceRGBA_frag:bf,equirect_vert:Sf,equirect_frag:yf,linedashed_vert:wf,linedashed_frag:Ef,meshbasic_vert:Tf,meshbasic_frag:Af,meshlambert_vert:Cf,meshlambert_frag:Rf,meshmatcap_vert:Pf,meshmatcap_frag:Lf,meshnormal_vert:Df,meshnormal_frag:If,meshphong_vert:Uf,meshphong_frag:Nf,meshphysical_vert:Ff,meshphysical_frag:kf,meshtoon_vert:Of,meshtoon_frag:zf,points_vert:Bf,points_frag:Gf,shadow_vert:Hf,shadow_frag:Vf,sprite_vert:Wf,sprite_frag:Xf},ct={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},fn={basic:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new St(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Re([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Re([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new St(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Re([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Re([ct.points,ct.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Re([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Re([ct.common,ct.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Re([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Re([ct.sprite,ct.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Re([ct.common,ct.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Re([ct.lights,ct.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};fn.physical={uniforms:Re([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Ws={r:0,b:0,g:0},Qn=new ln,qf=new Qt;function Yf(i,t,e,n,s,r,o){const a=new St(0);let l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const x=g(M);x===null?f(a,l):x&&x.isColor&&(f(x,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,_){const x=g(_);x&&(x.isCubeTexture||x.mapping===pr)?(h===void 0&&(h=new ae(new xn(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Xi(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qn.copy(_.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qf.makeRotationFromEuler(Qn)),h.material.toneMapped=qt.getTransfer(x.colorSpace)!==Jt,(u!==x||d!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ae(new ys(2,2),new Me({name:"BackgroundMaterial",uniforms:Xi(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=qt.getTransfer(x.colorSpace)!==Jt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(Ws,Dc(i)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:v,addToRenderList:p}}function Kf(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(b,P,I,U,B){let K=!1;const L=u(U,I,P);r!==L&&(r=L,c(r.object)),K=m(b,U,I,B),K&&g(b,U,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(b,P,I,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,I){const U=I.wireframe===!0;let B=n[b.id];B===void 0&&(B={},n[b.id]=B);let K=B[P.id];K===void 0&&(K={},B[P.id]=K);let L=K[U];return L===void 0&&(L=d(l()),K[U]=L),L}function d(b){const P=[],I=[],U=[];for(let B=0;B<e;B++)P[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:U,object:b,attributes:{},index:null}}function m(b,P,I,U){const B=r.attributes,K=P.attributes;let L=0;const Y=I.getAttributes();for(const z in Y)if(Y[z].location>=0){const nt=B[z];let dt=K[z];if(dt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),nt===void 0||nt.attribute!==dt||dt&&nt.data!==dt.data)return!0;L++}return r.attributesNum!==L||r.index!==U}function g(b,P,I,U){const B={},K=P.attributes;let L=0;const Y=I.getAttributes();for(const z in Y)if(Y[z].location>=0){let nt=K[z];nt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor));const dt={};dt.attribute=nt,nt&&nt.data&&(dt.data=nt.data),B[z]=dt,L++}r.attributes=B,r.attributesNum=L,r.index=U}function v(){const b=r.newAttributes;for(let P=0,I=b.length;P<I;P++)b[P]=0}function p(b){f(b,0)}function f(b,P){const I=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;I[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),B[b]!==P&&(i.vertexAttribDivisor(b,P),B[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let I=0,U=P.length;I<U;I++)P[I]!==b[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function _(b,P,I,U,B,K,L){L===!0?i.vertexAttribIPointer(b,P,I,B,K):i.vertexAttribPointer(b,P,I,U,B,K)}function x(b,P,I,U){v();const B=U.attributes,K=I.getAttributes(),L=P.defaultAttributeValues;for(const Y in K){const z=K[Y];if(z.location>=0){let et=B[Y];if(et===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),et!==void 0){const nt=et.normalized,dt=et.itemSize,Pt=t.get(et);if(Pt===void 0)continue;const Yt=Pt.buffer,X=Pt.type,it=Pt.bytesPerElement,gt=X===i.INT||X===i.UNSIGNED_INT||et.gpuType===ha;if(et.isInterleavedBufferAttribute){const ot=et.data,Et=ot.stride,At=et.offset;if(ot.isInstancedInterleavedBuffer){for(let Gt=0;Gt<z.locationSize;Gt++)f(z.location+Gt,ot.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Gt=0;Gt<z.locationSize;Gt++)p(z.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Gt=0;Gt<z.locationSize;Gt++)_(z.location+Gt,dt/z.locationSize,X,nt,Et*it,(At+dt/z.locationSize*Gt)*it,gt)}else{if(et.isInstancedBufferAttribute){for(let ot=0;ot<z.locationSize;ot++)f(z.location+ot,et.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ot=0;ot<z.locationSize;ot++)p(z.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let ot=0;ot<z.locationSize;ot++)_(z.location+ot,dt/z.locationSize,X,nt,dt*it,dt/z.locationSize*ot*it,gt)}}else if(L!==void 0){const nt=L[Y];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(z.location,nt);break;case 3:i.vertexAttrib3fv(z.location,nt);break;case 4:i.vertexAttrib4fv(z.location,nt);break;default:i.vertexAttrib1fv(z.location,nt)}}}}M()}function A(){R();for(const b in n){const P=n[b];for(const I in P){const U=P[I];for(const B in U)h(U[B].object),delete U[B];delete P[I]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const I in P){const U=P[I];for(const B in U)h(U[B].object),delete U[B];delete P[I]}delete n[b.id]}function T(b){for(const P in n){const I=n[P];if(I[b.id]===void 0)continue;const U=I[b.id];for(const B in U)h(U[B].object),delete U[B];delete I[b.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function Zf(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function l(c,h,u,d){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==rn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==In&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==mn&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function $f(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new si,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const M=r?0:n,_=M*4;let x=f.clippingState||null;l.value=x,x=h(g,d,_,m);for(let A=0;A!==_;++A)x[A]=e[A];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const f=m+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,x=m;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Jf(i){let t=new WeakMap;function e(o,a){return a===Mo?o.mapping=Gi:a===bo&&(o.mapping=Hi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Mo||a===bo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new lu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class _a extends Ic{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Fi=4,sl=[.125,.215,.35,.446,.526,.582],ai=20,Hr=new _a,rl=new St;let Vr=null,Wr=0,Xr=0,qr=!1;const ri=(1+Math.sqrt(5))/2,Di=1/ri,ol=[new N(-ri,Di,0),new N(ri,Di,0),new N(-Di,0,ri),new N(Di,0,ri),new N(0,ri,-Di),new N(0,ri,Di),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Wr,Xr),this._renderer.xr.enabled=qr,t.scissorTest=!1,Xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Ln,format:rn,colorSpace:Zi,depthBuffer:!1},s=ll(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ll(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qf(r)),this._blurMaterial=tp(r,t,e)}return s}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,s){const a=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(rl),h.toneMapping=qn,h.autoClear=!1;const m=new gn({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new ae(new xn,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(rl),v=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):M===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const _=this._cubeSize;Xs(s,M*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Gi||t.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Xs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Hr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ol[(s-r-1)%ol.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ae(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ai-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):ai;p>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ai}`);const f=[];let M=0;for(let T=0;T<ai;++T){const R=T/v,S=Math.exp(-R*R/2);f.push(S),T===0?M+=S:T<p&&(M+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/M;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const x=this._sizeLods[s],A=3*x*(s>_-Fi?s-_+Fi:0),E=4*(this._cubeSize-x);Xs(e,A,E,3*x,2*x),l.setRenderTarget(e),l.render(u,Hr)}}function Qf(i){const t=[],e=[],n=[];let s=i;const r=i-Fi+1+sl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Fi?l=sl[o-i+Fi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,p=2,f=1,M=new Float32Array(v*g*m),_=new Float32Array(p*g*m),x=new Float32Array(f*g*m);for(let E=0;E<m;E++){const T=E%3*2/3-1,R=E>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];M.set(S,v*g*E),_.set(d,p*g*E);const b=[E,E,E,E,E,E];x.set(b,f*g*E)}const A=new be;A.setAttribute("position",new le(M,v)),A.setAttribute("uv",new le(_,p)),A.setAttribute("faceIndex",new le(x,f)),t.push(A),s>Fi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ll(i,t,e){const n=new an(i,t,e);return n.texture.mapping=pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tp(i,t,e){const n=new Float32Array(ai),s=new N(0,1,0);return new Me({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ma(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function cl(){return new Me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ma(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function hl(){return new Me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Ma(){return`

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
	`}function ep(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Mo||l===bo,h=l===Gi||l===Hi;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new al(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new al(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function np(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ip(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}d.removeEventListener("dispose",o),delete s[d.id];const m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const v=m[g];for(let p=0,f=v.length;p<f;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(u){const d=[],m=u.index,g=u.attributes.position;let v=0;if(m!==null){const M=m.array;v=m.version;for(let _=0,x=M.length;_<x;_+=3){const A=M[_+0],E=M[_+1],T=M[_+2];d.push(A,E,E,T,T,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const A=_+0,E=_+1,T=_+2;d.push(A,E,E,T,T,A)}}else return;const p=new(wc(d)?Lc:Pc)(d,1);p.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){const d=r.get(u);if(d){const m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function sp(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*o),e.update(m,n,1)}function c(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*o,g),e.update(m,n,g))}function h(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,n,1)}function u(d,m,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/o,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,v,0,g);let f=0;for(let M=0;M<g;M++)f+=m[M]*v[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function op(i,t,e){const n=new WeakMap,s=new fe;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*A*4*u),T=new Tc(E,x,A,u);T.type=mn,T.needsUpdate=!0;const R=_*4;for(let b=0;b<u;b++){const P=p[b],I=f[b],U=M[b],B=x*A*4*b;for(let K=0;K<P.count;K++){const L=K*R;m===!0&&(s.fromBufferAttribute(P,K),E[B+L+0]=s.x,E[B+L+1]=s.y,E[B+L+2]=s.z,E[B+L+3]=0),g===!0&&(s.fromBufferAttribute(I,K),E[B+L+4]=s.x,E[B+L+5]=s.y,E[B+L+6]=s.z,E[B+L+7]=0),v===!0&&(s.fromBufferAttribute(U,K),E[B+L+8]=s.x,E[B+L+9]=s.y,E[B+L+10]=s.z,E[B+L+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Rt(x,A)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ap(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Fc extends Te{constructor(t,e,n,s,r,o,a,l,c,h=Oi){if(h!==Oi&&h!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=fi),n===void 0&&h===Wi&&(n=Vi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const kc=new Te,ul=new Fc(1,1),Oc=new Tc,zc=new Yh,Bc=new Uc,dl=[],fl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function Ji(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dl[s];if(r===void 0&&(r=new Float32Array(s),dl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gr(i,t){let e=fl[t];e===void 0&&(e=new Int32Array(t),fl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2fv(this.addr,t),xe(e,t)}}function hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ge(e,t))return;i.uniform3fv(this.addr,t),xe(e,t)}}function up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4fv(this.addr,t),xe(e,t)}}function dp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(ge(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),xe(e,n)}}function fp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(ge(e,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),xe(e,n)}}function pp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(ge(e,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),xe(e,n)}}function mp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2iv(this.addr,t),xe(e,t)}}function xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3iv(this.addr,t),xe(e,t)}}function vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4iv(this.addr,t),xe(e,t)}}function _p(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ge(e,t))return;i.uniform2uiv(this.addr,t),xe(e,t)}}function bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ge(e,t))return;i.uniform3uiv(this.addr,t),xe(e,t)}}function Sp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ge(e,t))return;i.uniform4uiv(this.addr,t),xe(e,t)}}function yp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=yc,r=ul):r=kc,e.setTexture2D(t||r,s)}function wp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zc,s)}function Ep(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bc,s)}function Tp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Oc,s)}function Ap(i){switch(i){case 5126:return lp;case 35664:return cp;case 35665:return hp;case 35666:return up;case 35674:return dp;case 35675:return fp;case 35676:return pp;case 5124:case 35670:return mp;case 35667:case 35671:return gp;case 35668:case 35672:return xp;case 35669:case 35673:return vp;case 5125:return _p;case 36294:return Mp;case 36295:return bp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return wp;case 35680:case 36300:case 36308:case 36293:return Ep;case 36289:case 36303:case 36311:case 36292:return Tp}}function Cp(i,t){i.uniform1fv(this.addr,t)}function Rp(i,t){const e=Ji(t,this.size,2);i.uniform2fv(this.addr,e)}function Pp(i,t){const e=Ji(t,this.size,3);i.uniform3fv(this.addr,e)}function Lp(i,t){const e=Ji(t,this.size,4);i.uniform4fv(this.addr,e)}function Dp(i,t){const e=Ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ip(i,t){const e=Ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Up(i,t){const e=Ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Np(i,t){i.uniform1iv(this.addr,t)}function Fp(i,t){i.uniform2iv(this.addr,t)}function kp(i,t){i.uniform3iv(this.addr,t)}function Op(i,t){i.uniform4iv(this.addr,t)}function zp(i,t){i.uniform1uiv(this.addr,t)}function Bp(i,t){i.uniform2uiv(this.addr,t)}function Gp(i,t){i.uniform3uiv(this.addr,t)}function Hp(i,t){i.uniform4uiv(this.addr,t)}function Vp(i,t,e){const n=this.cache,s=t.length,r=gr(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||kc,r[o])}function Wp(i,t,e){const n=this.cache,s=t.length,r=gr(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zc,r[o])}function Xp(i,t,e){const n=this.cache,s=t.length,r=gr(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bc,r[o])}function qp(i,t,e){const n=this.cache,s=t.length,r=gr(e,s);ge(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Oc,r[o])}function Yp(i){switch(i){case 5126:return Cp;case 35664:return Rp;case 35665:return Pp;case 35666:return Lp;case 35674:return Dp;case 35675:return Ip;case 35676:return Up;case 5124:case 35670:return Np;case 35667:case 35671:return Fp;case 35668:case 35672:return kp;case 35669:case 35673:return Op;case 5125:return zp;case 36294:return Bp;case 36295:return Gp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Vp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return qp}}class Kp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ap(e.type)}}class Zp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yp(e.type)}}class jp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Yr=/(\w+)(\])?(\[|\.)?/g;function xl(i,t){i.seq.push(t),i.map[t.id]=t}function $p(i,t,e){const n=i.name,s=n.length;for(Yr.lastIndex=0;;){const r=Yr.exec(n),o=Yr.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xl(e,c===void 0?new Kp(a,i,t):new Zp(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new jp(a),xl(e,u)),e=u}}}class or{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$p(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function vl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jp=37297;let Qp=0;function tm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const _l=new Ot;function em(i){qt._getMatrix(_l,qt.workingColorSpace,i);const t=`mat3( ${_l.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ml(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tm(i.getShaderSource(t),o)}else return s}function nm(i,t){const e=em(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function im(i,t){let e;switch(t){case lc:e="Linear";break;case cc:e="Reinhard";break;case hc:e="Cineon";break;case ca:e="ACESFilmic";break;case uc:e="AgX";break;case dc:e="Neutral";break;case Th:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qs=new N;function sm(){qt.getLuminanceCoefficients(qs);const i=qs.x.toFixed(4),t=qs.y.toFixed(4),e=qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function om(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function am(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ps(i){return i!==""}function bl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(i){return i.replace(lm,hm)}const cm=new Map;function hm(i,t){let e=zt[t];if(e===void 0){const n=cm.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $o(e)}const um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yl(i){return i.replace(um,dm)}function dm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(t="SHADOWMAP_TYPE_VSM"),t}function pm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gi:case Hi:t="ENVMAP_TYPE_CUBE";break;case pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hi:t="ENVMAP_MODE_REFRACTION";break}return t}function gm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case la:t="ENVMAP_BLENDING_MULTIPLY";break;case wh:t="ENVMAP_BLENDING_MIX";break;case Eh:t="ENVMAP_BLENDING_ADD";break}return t}function xm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function vm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=fm(e),c=pm(e),h=mm(e),u=gm(e),d=xm(e),m=rm(e),g=om(r),v=s.createProgram();let p,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),f.length>0&&(f+=`
`)):(p=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),f=[wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?zt.tonemapping_pars_fragment:"",e.toneMapping!==qn?im("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,nm("linearToOutputTexel",e.outputColorSpace),sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),o=$o(o),o=bl(o,e),o=Sl(o,e),a=$o(a),a=bl(a,e),a=Sl(a,e),o=yl(o),a=yl(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=M+p+o,x=M+f+a,A=vl(s,s.VERTEX_SHADER,_),E=vl(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(A).trim(),B=s.getShaderInfoLog(E).trim();let K=!0,L=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,E);else{const Y=Ml(s,A,"vertex"),z=Ml(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+Y+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||B==="")&&(L=!1);L&&(P.diagnostics={runnable:K,programLog:I,vertexShader:{log:U,prefix:p},fragmentShader:{log:B,prefix:f}})}s.deleteShader(A),s.deleteShader(E),R=new or(s,v),S=am(s,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Jp)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let _m=0;class Mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bm(t),e.set(t,n)),n}}class bm{constructor(t){this.id=_m++,this.code=t,this.usedTimes=0}}function Sm(i,t,e,n,s,r,o){const a=new Cc,l=new Mm,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,b,P,I,U){const B=I.fog,K=U.geometry,L=S.isMeshStandardMaterial?I.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||L),z=Y&&Y.mapping===pr?Y.image.height:null,et=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const nt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dt=nt!==void 0?nt.length:0;let Pt=0;K.morphAttributes.position!==void 0&&(Pt=1),K.morphAttributes.normal!==void 0&&(Pt=2),K.morphAttributes.color!==void 0&&(Pt=3);let Yt,X,it,gt;if(et){const Kt=fn[et];Yt=Kt.vertexShader,X=Kt.fragmentShader}else Yt=S.vertexShader,X=S.fragmentShader,l.update(S),it=l.getVertexShaderID(S),gt=l.getFragmentShaderID(S);const ot=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),At=U.isInstancedMesh===!0,Gt=U.isBatchedMesh===!0,ie=!!S.map,Wt=!!S.matcap,ce=!!Y,k=!!S.aoMap,Ae=!!S.lightMap,Ht=!!S.bumpMap,Vt=!!S.normalMap,Tt=!!S.displacementMap,te=!!S.emissiveMap,wt=!!S.metalnessMap,C=!!S.roughnessMap,y=S.anisotropy>0,G=S.clearcoat>0,$=S.dispersion>0,J=S.iridescence>0,W=S.sheen>0,Z=S.transmission>0,Q=y&&!!S.anisotropyMap,ht=G&&!!S.clearcoatMap,Dt=G&&!!S.clearcoatNormalMap,tt=G&&!!S.clearcoatRoughnessMap,ft=J&&!!S.iridescenceMap,Mt=J&&!!S.iridescenceThicknessMap,yt=W&&!!S.sheenColorMap,pt=W&&!!S.sheenRoughnessMap,Ft=!!S.specularMap,Lt=!!S.specularColorMap,Xt=!!S.specularIntensityMap,D=Z&&!!S.transmissionMap,at=Z&&!!S.thicknessMap,q=!!S.gradientMap,j=!!S.alphaMap,ut=S.alphaTest>0,lt=!!S.alphaHash,It=!!S.extensions;let se=qn;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(se=i.toneMapping);const me={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:X,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:gt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Gt,batchingColor:Gt&&U._colorsTexture!==null,instancing:At,instancingColor:At&&U.instanceColor!==null,instancingMorph:At&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Zi,alphaToCoverage:!!S.alphaToCoverage,map:ie,matcap:Wt,envMap:ce,envMapMode:ce&&Y.mapping,envMapCubeUVHeight:z,aoMap:k,lightMap:Ae,bumpMap:Ht,normalMap:Vt,displacementMap:d&&Tt,emissiveMap:te,normalMapObjectSpace:Vt&&S.normalMapType===Ph,normalMapTangentSpace:Vt&&S.normalMapType===xa,metalnessMap:wt,roughnessMap:C,anisotropy:y,anisotropyMap:Q,clearcoat:G,clearcoatMap:ht,clearcoatNormalMap:Dt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:J,iridescenceMap:ft,iridescenceThicknessMap:Mt,sheen:W,sheenColorMap:yt,sheenRoughnessMap:pt,specularMap:Ft,specularColorMap:Lt,specularIntensityMap:Xt,transmission:Z,transmissionMap:D,thicknessMap:at,gradientMap:q,opaque:S.transparent===!1&&S.blending===ki&&S.alphaToCoverage===!1,alphaMap:j,alphaTest:ut,alphaHash:lt,combine:S.combine,mapUv:ie&&v(S.map.channel),aoMapUv:k&&v(S.aoMap.channel),lightMapUv:Ae&&v(S.lightMap.channel),bumpMapUv:Ht&&v(S.bumpMap.channel),normalMapUv:Vt&&v(S.normalMap.channel),displacementMapUv:Tt&&v(S.displacementMap.channel),emissiveMapUv:te&&v(S.emissiveMap.channel),metalnessMapUv:wt&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:Q&&v(S.anisotropyMap.channel),clearcoatMapUv:ht&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(S.sheenRoughnessMap.channel),specularMapUv:Ft&&v(S.specularMap.channel),specularColorMapUv:Lt&&v(S.specularColorMap.channel),specularIntensityMapUv:Xt&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:at&&v(S.thicknessMap.channel),alphaMapUv:j&&v(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Vt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!K.attributes.uv&&(ie||j),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:U.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:ie&&S.map.isVideoTexture===!0&&qt.getTransfer(S.map.colorSpace)===Jt,decodeVideoTextureEmissive:te&&S.emissiveMap.isVideoTexture===!0&&qt.getTransfer(S.emissiveMap.colorSpace)===Jt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ve,flipSided:S.side===De,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function f(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(b,S),_(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const b=g[S.type];let P;if(b){const I=fn[b];P=Ms.clone(I.uniforms)}else P=S.uniforms;return P}function A(S,b){let P;for(let I=0,U=h.length;I<U;I++){const B=h[I];if(B.cacheKey===b){P=B,++P.usedTimes;break}}return P===void 0&&(P=new vm(i,b,S,r),h.push(P)),P}function E(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:R}}function ym(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function El(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,m,g,v,p){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=p),t++,f}function a(u,d,m,g,v,p){const f=o(u,d,m,g,v,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(u,d,m,g,v,p){const f=o(u,d,m,g,v,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||wm),n.length>1&&n.sort(d||El),s.length>1&&s.sort(d||El)}function h(){for(let u=t,d=i.length;u<d;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Em(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Tl,i.set(n,[o])):s>=r.length?(o=new Tl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new St};break;case"SpotLight":e={position:new N,direction:new N,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Am(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cm=0;function Rm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pm(i){const t=new Tm,e=Am(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const s=new N,r=new Qt,o=new Qt;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,M=0,_=0,x=0,A=0,E=0,T=0;c.sort(Rm);for(let S=0,b=c.length;S<b;S++){const P=c[S],I=P.color,U=P.intensity,B=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(P.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(P.sh.coefficients[L],U);T++}else if(P.isDirectionalLight){const L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Y=P.shadow,z=e.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=P.shadow.matrix,M++}n.directional[m]=L,m++}else if(P.isSpotLight){const L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(I).multiplyScalar(U),L.distance=B,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,n.spot[v]=L;const Y=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,Y.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[v]=Y.matrix,P.castShadow){const z=e.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=K,x++}v++}else if(P.isRectAreaLight){const L=t.get(P);L.color.copy(I).multiplyScalar(U),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=L,p++}else if(P.isPointLight){const L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){const Y=P.shadow,z=e.get(P);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=L,g++}else if(P.isHemisphereLight){const L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(U),L.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[f]=L,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==p||R.hemiLength!==f||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=p,R.hemiLength=f,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=T,n.version=Cm++)}function l(c,h){let u=0,d=0,m=0,g=0,v=0;const p=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const _=c[f];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(_.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Al(i){const t=new Pm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Lm(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Al(i),t.set(s,[a])):r>=o.length?(a=new Al(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Dm extends gi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Im extends gi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Um=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nm=`uniform sampler2D shadow_pass;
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
}`;function Fm(i,t,e){let n=new va;const s=new Rt,r=new Rt,o=new fe,a=new Dm({depthPacking:Rh}),l=new Im,c={},h=e.maxTextureSize,u={[Kn]:De,[De]:Kn,[Ve]:Ve},d=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Um,fragmentShader:Nm}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new be;g.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ae(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let f=this.type;this.render=function(E,T,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Pn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=f!==En&&this.type===En,B=f===En&&this.type!==En;for(let K=0,L=E.length;K<L;K++){const Y=E[K],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const et=z.getFrameExtents();if(s.multiply(et),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,z.mapSize.y=r.y)),z.map===null||U===!0||B===!0){const dt=this.type!==En?{minFilter:We,magFilter:We}:{};z.map!==null&&z.map.dispose(),z.map=new an(s.x,s.y,dt),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const nt=z.getViewportCount();for(let dt=0;dt<nt;dt++){const Pt=z.getViewport(dt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),I.viewport(o),z.updateMatrices(Y,dt),n=z.getFrustum(),x(T,R,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===En&&M(z,R),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(S,b,P)};function M(E,T){const R=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new an(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,R,m,v,null)}function _(E,T,R,S){let b=null;const P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=b.uuid,U=T.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let K=B[U];K===void 0&&(K=b.clone(),B[U]=K,T.addEventListener("dispose",A)),b=K}if(b.visible=T.visible,b.wireframe=T.wireframe,S===En?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=i.properties.get(b);I.light=R}return b}function x(E,T,R,S,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===En)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const U=t.update(E),B=E.material;if(Array.isArray(B)){const K=U.groups;for(let L=0,Y=K.length;L<Y;L++){const z=K[L],et=B[z.materialIndex];if(et&&et.visible){const nt=_(E,et,S,b);E.onBeforeShadow(i,E,T,R,U,nt,z),i.renderBufferDirect(R,null,U,nt,E,z),E.onAfterShadow(i,E,T,R,U,nt,z)}}}else if(B.visible){const K=_(E,B,S,b);E.onBeforeShadow(i,E,T,R,U,K,null),i.renderBufferDirect(R,null,U,K,E,null),E.onAfterShadow(i,E,T,R,U,K,null)}}const I=E.children;for(let U=0,B=I.length;U<B;U++)x(I[U],T,R,S,b)}function A(E){E.target.removeEventListener("dispose",A);for(const R in c){const S=c[R],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const km={[fo]:po,[mo]:vo,[go]:_o,[Bi]:xo,[po]:fo,[vo]:mo,[_o]:go,[xo]:Bi};function Om(i,t){function e(){let D=!1;const at=new fe;let q=null;const j=new fe(0,0,0,0);return{setMask:function(ut){q!==ut&&!D&&(i.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){D=ut},setClear:function(ut,lt,It,se,me){me===!0&&(ut*=se,lt*=se,It*=se),at.set(ut,lt,It,se),j.equals(at)===!1&&(i.clearColor(ut,lt,It,se),j.copy(at))},reset:function(){D=!1,q=null,j.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,q=null,j=null,ut=null;return{setReversed:function(lt){if(at!==lt){const It=t.get("EXT_clip_control");at?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const se=ut;ut=null,this.setClear(se)}at=lt},getReversed:function(){return at},setTest:function(lt){lt?ot(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(lt){q!==lt&&!D&&(i.depthMask(lt),q=lt)},setFunc:function(lt){if(at&&(lt=km[lt]),j!==lt){switch(lt){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=lt}},setLocked:function(lt){D=lt},setClear:function(lt){ut!==lt&&(at&&(lt=1-lt),i.clearDepth(lt),ut=lt)},reset:function(){D=!1,q=null,j=null,ut=null,at=!1}}}function s(){let D=!1,at=null,q=null,j=null,ut=null,lt=null,It=null,se=null,me=null;return{setTest:function(Kt){D||(Kt?ot(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Kt){at!==Kt&&!D&&(i.stencilMask(Kt),at=Kt)},setFunc:function(Kt,Se,Xe){(q!==Kt||j!==Se||ut!==Xe)&&(i.stencilFunc(Kt,Se,Xe),q=Kt,j=Se,ut=Xe)},setOp:function(Kt,Se,Xe){(lt!==Kt||It!==Se||se!==Xe)&&(i.stencilOp(Kt,Se,Xe),lt=Kt,It=Se,se=Xe)},setLocked:function(Kt){D=Kt},setClear:function(Kt){me!==Kt&&(i.clearStencil(Kt),me=Kt)},reset:function(){D=!1,at=null,q=null,j=null,ut=null,lt=null,It=null,se=null,me=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,M=null,_=null,x=null,A=null,E=null,T=new St(0,0,0),R=0,S=!1,b=null,P=null,I=null,U=null,B=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,Y=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=Y>=2);let et=null,nt={};const dt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Yt=new fe().fromArray(dt),X=new fe().fromArray(Pt);function it(D,at,q,j){const ut=new Uint8Array(4),lt=i.createTexture();i.bindTexture(D,lt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<q;It++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(at+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return lt}const gt={};gt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Bi),Ht(!1),Vt(Da),ot(i.CULL_FACE),k(Pn);function ot(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Et(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function At(D,at){return u[D]!==at?(i.bindFramebuffer(D,at),u[D]=at,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Gt(D,at){let q=m,j=!1;if(D){q=d.get(at),q===void 0&&(q=[],d.set(at,q));const ut=D.textures;if(q.length!==ut.length||q[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,It=ut.length;lt<It;lt++)q[lt]=i.COLOR_ATTACHMENT0+lt;q.length=ut.length,j=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,j=!0);j&&i.drawBuffers(q)}function ie(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const Wt={[oi]:i.FUNC_ADD,[ah]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};Wt[ch]=i.MIN,Wt[hh]=i.MAX;const ce={[uh]:i.ZERO,[dh]:i.ONE,[fh]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[_h]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[mh]:i.DST_ALPHA,[ph]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[vh]:i.ONE_MINUS_DST_COLOR,[gh]:i.ONE_MINUS_DST_ALPHA,[Mh]:i.CONSTANT_COLOR,[bh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[yh]:i.ONE_MINUS_CONSTANT_ALPHA};function k(D,at,q,j,ut,lt,It,se,me,Kt){if(D===Pn){v===!0&&(Et(i.BLEND),v=!1);return}if(v===!1&&(ot(i.BLEND),v=!0),D!==oh){if(D!==p||Kt!==S){if((f!==oi||x!==oi)&&(i.blendEquation(i.FUNC_ADD),f=oi,x=oi),Kt)switch(D){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFunc(i.ONE,i.ONE);break;case Ia:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ua:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ia:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ua:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,_=null,A=null,E=null,T.set(0,0,0),R=0,p=D,S=Kt}return}ut=ut||at,lt=lt||q,It=It||j,(at!==f||ut!==x)&&(i.blendEquationSeparate(Wt[at],Wt[ut]),f=at,x=ut),(q!==M||j!==_||lt!==A||It!==E)&&(i.blendFuncSeparate(ce[q],ce[j],ce[lt],ce[It]),M=q,_=j,A=lt,E=It),(se.equals(T)===!1||me!==R)&&(i.blendColor(se.r,se.g,se.b,me),T.copy(se),R=me),p=D,S=!1}function Ae(D,at){D.side===Ve?Et(i.CULL_FACE):ot(i.CULL_FACE);let q=D.side===De;at&&(q=!q),Ht(q),D.blending===ki&&D.transparent===!1?k(Pn):k(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const j=D.stencilWrite;a.setTest(j),j&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),te(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function Vt(D){D!==sh?(ot(i.CULL_FACE),D!==P&&(D===Da?i.cullFace(i.BACK):D===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),P=D}function Tt(D){D!==I&&(L&&i.lineWidth(D),I=D)}function te(D,at,q){D?(ot(i.POLYGON_OFFSET_FILL),(U!==at||B!==q)&&(i.polygonOffset(at,q),U=at,B=q)):Et(i.POLYGON_OFFSET_FILL)}function wt(D){D?ot(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function C(D){D===void 0&&(D=i.TEXTURE0+K-1),et!==D&&(i.activeTexture(D),et=D)}function y(D,at,q){q===void 0&&(et===null?q=i.TEXTURE0+K-1:q=et);let j=nt[q];j===void 0&&(j={type:void 0,texture:void 0},nt[q]=j),(j.type!==D||j.texture!==at)&&(et!==q&&(i.activeTexture(q),et=q),i.bindTexture(D,at||gt[D]),j.type=D,j.texture=at)}function G(){const D=nt[et];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(D){Yt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Yt.copy(D))}function pt(D){X.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Ft(D,at){let q=c.get(at);q===void 0&&(q=new WeakMap,c.set(at,q));let j=q.get(D);j===void 0&&(j=i.getUniformBlockIndex(at,D.name),q.set(D,j))}function Lt(D,at){const j=c.get(at).get(D);l.get(at)!==j&&(i.uniformBlockBinding(at,j,D.__bindingPointIndex),l.set(at,j))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,nt={},u={},d=new WeakMap,m=[],g=null,v=!1,p=null,f=null,M=null,_=null,x=null,A=null,E=null,T=new St(0,0,0),R=0,S=!1,b=null,P=null,I=null,U=null,B=null,Yt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Et,bindFramebuffer:At,drawBuffers:Gt,useProgram:ie,setBlending:k,setMaterial:Ae,setFlipSided:Ht,setCullFace:Vt,setLineWidth:Tt,setPolygonOffset:te,setScissorTest:wt,activeTexture:C,bindTexture:y,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:ft,texImage3D:Mt,updateUBOMapping:Ft,uniformBlockBinding:Lt,texStorage2D:Dt,texStorage3D:tt,texSubImage2D:W,texSubImage3D:Z,compressedTexSubImage2D:Q,compressedTexSubImage3D:ht,scissor:yt,viewport:pt,reset:Xt}}function Cl(i,t,e,n){const s=zm(n);switch(e){case xc:return i*t;case _c:return i*t;case Mc:return i*t*2;case fa:return i*t/s.components*s.byteLength;case pa:return i*t/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case ma:return i*t*2/s.components*s.byteLength;case vc:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case ga:return i*t*4/s.components*s.byteLength;case er:case nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eo:case Ao:return Math.max(i,16)*Math.max(t,8)/4;case wo:case To:return Math.max(i,8)*Math.max(t,8)/2;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rr:case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sc:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ko:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(i){switch(i){case In:case pc:return{byteLength:1,components:1};case _s:case mc:case Ln:return{byteLength:2,components:1};case ua:case da:return{byteLength:2,components:4};case fi:case ha:case mn:return{byteLength:4,components:1};case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Bm(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap;let u;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return m?new OffscreenCanvas(C,y):ur("canvas")}function v(C,y,G){let $=1;const J=wt(C);if((J.width>G||J.height>G)&&($=G/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const W=Math.floor($*J.width),Z=Math.floor($*J.height);u===void 0&&(u=g(W,Z));const Q=y?g(W,Z):u;return Q.width=W,Q.height=Z,Q.getContext("2d").drawImage(C,0,0,W,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+Z+")."),Q}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function p(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,y,G,$,J=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let W=y;if(y===i.RED&&(G===i.FLOAT&&(W=i.R32F),G===i.HALF_FLOAT&&(W=i.R16F),G===i.UNSIGNED_BYTE&&(W=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.R8UI),G===i.UNSIGNED_SHORT&&(W=i.R16UI),G===i.UNSIGNED_INT&&(W=i.R32UI),G===i.BYTE&&(W=i.R8I),G===i.SHORT&&(W=i.R16I),G===i.INT&&(W=i.R32I)),y===i.RG&&(G===i.FLOAT&&(W=i.RG32F),G===i.HALF_FLOAT&&(W=i.RG16F),G===i.UNSIGNED_BYTE&&(W=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.RG8UI),G===i.UNSIGNED_SHORT&&(W=i.RG16UI),G===i.UNSIGNED_INT&&(W=i.RG32UI),G===i.BYTE&&(W=i.RG8I),G===i.SHORT&&(W=i.RG16I),G===i.INT&&(W=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.RGB8UI),G===i.UNSIGNED_SHORT&&(W=i.RGB16UI),G===i.UNSIGNED_INT&&(W=i.RGB32UI),G===i.BYTE&&(W=i.RGB8I),G===i.SHORT&&(W=i.RGB16I),G===i.INT&&(W=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),G===i.UNSIGNED_INT&&(W=i.RGBA32UI),G===i.BYTE&&(W=i.RGBA8I),G===i.SHORT&&(W=i.RGBA16I),G===i.INT&&(W=i.RGBA32I)),y===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),y===i.RGBA){const Z=J?mr:qt.getTransfer($);G===i.FLOAT&&(W=i.RGBA32F),G===i.HALF_FLOAT&&(W=i.RGBA16F),G===i.UNSIGNED_BYTE&&(W=Z===Jt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function x(C,y){let G;return C?y===null||y===fi||y===Vi?G=i.DEPTH24_STENCIL8:y===mn?G=i.DEPTH32F_STENCIL8:y===_s&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===fi||y===Vi?G=i.DEPTH_COMPONENT24:y===mn?G=i.DEPTH_COMPONENT32F:y===_s&&(G=i.DEPTH_COMPONENT16),G}function A(C,y){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==pn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function E(C){const y=C.target;y.removeEventListener("dispose",E),R(y),y.isVideoTexture&&h.delete(y)}function T(C){const y=C.target;y.removeEventListener("dispose",T),b(y)}function R(C){const y=n.get(C);if(y.__webglInit===void 0)return;const G=C.source,$=d.get(G);if($){const J=$[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(C),Object.keys($).length===0&&d.delete(G)}n.remove(C)}function S(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const G=C.source,$=d.get(G);delete $[y.__cacheKey],o.memory.textures--}function b(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let J=0;J<y.__webglFramebuffer[$].length;J++)i.deleteFramebuffer(y.__webglFramebuffer[$][J]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=C.textures;for(let $=0,J=G.length;$<J;$++){const W=n.get(G[$]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(C)}let P=0;function I(){P=0}function U(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function B(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function K(C,y){const G=n.get(C);if(C.isVideoTexture&&Tt(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,C,y);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function L(C,y){const G=n.get(C);if(C.version>0&&G.__version!==C.version){X(G,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function Y(C,y){const G=n.get(C);if(C.version>0&&G.__version!==C.version){X(G,C,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function z(C,y){const G=n.get(C);if(C.version>0&&G.__version!==C.version){it(G,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}const et={[So]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},nt={[We]:i.NEAREST,[Ah]:i.NEAREST_MIPMAP_NEAREST,[Ts]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[_r]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},dt={[Lh]:i.NEVER,[kh]:i.ALWAYS,[Dh]:i.LESS,[yc]:i.LEQUAL,[Ih]:i.EQUAL,[Fh]:i.GEQUAL,[Uh]:i.GREATER,[Nh]:i.NOTEQUAL};function Pt(C,y){if(y.type===mn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===pn||y.magFilter===_r||y.magFilter===Ts||y.magFilter===ui||y.minFilter===pn||y.minFilter===_r||y.minFilter===Ts||y.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,et[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,et[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,et[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,nt[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,nt[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,dt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===We||y.minFilter!==Ts&&y.minFilter!==ui||y.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Yt(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",E));const $=y.source;let J=d.get($);J===void 0&&(J={},d.set($,J));const W=B(y);if(W!==C.__cacheKey){J[W]===void 0&&(J[W]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),J[W].usedTimes++;const Z=J[C.__cacheKey];Z!==void 0&&(J[C.__cacheKey].usedTimes--,Z.usedTimes===0&&S(y)),C.__cacheKey=W,C.__webglTexture=J[W].texture}return G}function X(C,y,G){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);const J=Yt(C,y),W=y.source;e.bindTexture($,C.__webglTexture,i.TEXTURE0+G);const Z=n.get(W);if(W.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+G);const Q=qt.getPrimaries(qt.workingColorSpace),ht=y.colorSpace===Xn?null:qt.getPrimaries(y.colorSpace),Dt=y.colorSpace===Xn||Q===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let tt=v(y.image,!1,s.maxTextureSize);tt=te(y,tt);const ft=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type);let yt=_(y.internalFormat,ft,Mt,y.colorSpace,y.isVideoTexture);Pt($,y);let pt;const Ft=y.mipmaps,Lt=y.isVideoTexture!==!0,Xt=Z.__version===void 0||J===!0,D=W.dataReady,at=A(y,tt);if(y.isDepthTexture)yt=x(y.format===Wi,y.type),Xt&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,yt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,yt,tt.width,tt.height,0,ft,Mt,null));else if(y.isDataTexture)if(Ft.length>0){Lt&&Xt&&e.texStorage2D(i.TEXTURE_2D,at,yt,Ft[0].width,Ft[0].height);for(let q=0,j=Ft.length;q<j;q++)pt=Ft[q],Lt?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,pt.width,pt.height,ft,Mt,pt.data):e.texImage2D(i.TEXTURE_2D,q,yt,pt.width,pt.height,0,ft,Mt,pt.data);y.generateMipmaps=!1}else Lt?(Xt&&e.texStorage2D(i.TEXTURE_2D,at,yt,tt.width,tt.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,Mt,tt.data)):e.texImage2D(i.TEXTURE_2D,0,yt,tt.width,tt.height,0,ft,Mt,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Lt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,yt,Ft[0].width,Ft[0].height,tt.depth);for(let q=0,j=Ft.length;q<j;q++)if(pt=Ft[q],y.format!==rn)if(ft!==null)if(Lt){if(D)if(y.layerUpdates.size>0){const ut=Cl(pt.width,pt.height,y.format,y.type);for(const lt of y.layerUpdates){const It=pt.data.subarray(lt*ut/pt.data.BYTES_PER_ELEMENT,(lt+1)*ut/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,lt,pt.width,pt.height,1,ft,It)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,yt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,pt.width,pt.height,tt.depth,ft,Mt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,yt,pt.width,pt.height,tt.depth,0,ft,Mt,pt.data)}else{Lt&&Xt&&e.texStorage2D(i.TEXTURE_2D,at,yt,Ft[0].width,Ft[0].height);for(let q=0,j=Ft.length;q<j;q++)pt=Ft[q],y.format!==rn?ft!==null?Lt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,yt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,pt.width,pt.height,ft,Mt,pt.data):e.texImage2D(i.TEXTURE_2D,q,yt,pt.width,pt.height,0,ft,Mt,pt.data)}else if(y.isDataArrayTexture)if(Lt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,yt,tt.width,tt.height,tt.depth),D)if(y.layerUpdates.size>0){const q=Cl(tt.width,tt.height,y.format,y.type);for(const j of y.layerUpdates){const ut=tt.data.subarray(j*q/tt.data.BYTES_PER_ELEMENT,(j+1)*q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,tt.width,tt.height,1,ft,Mt,ut)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Mt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,tt.width,tt.height,tt.depth,0,ft,Mt,tt.data);else if(y.isData3DTexture)Lt?(Xt&&e.texStorage3D(i.TEXTURE_3D,at,yt,tt.width,tt.height,tt.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Mt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,yt,tt.width,tt.height,tt.depth,0,ft,Mt,tt.data);else if(y.isFramebufferTexture){if(Xt)if(Lt)e.texStorage2D(i.TEXTURE_2D,at,yt,tt.width,tt.height);else{let q=tt.width,j=tt.height;for(let ut=0;ut<at;ut++)e.texImage2D(i.TEXTURE_2D,ut,yt,q,j,0,ft,Mt,null),q>>=1,j>>=1}}else if(Ft.length>0){if(Lt&&Xt){const q=wt(Ft[0]);e.texStorage2D(i.TEXTURE_2D,at,yt,q.width,q.height)}for(let q=0,j=Ft.length;q<j;q++)pt=Ft[q],Lt?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,ft,Mt,pt):e.texImage2D(i.TEXTURE_2D,q,yt,ft,Mt,pt);y.generateMipmaps=!1}else if(Lt){if(Xt){const q=wt(tt);e.texStorage2D(i.TEXTURE_2D,at,yt,q.width,q.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Mt,tt)}else e.texImage2D(i.TEXTURE_2D,0,yt,ft,Mt,tt);p(y)&&f($),Z.__version=W.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function it(C,y,G){if(y.image.length!==6)return;const $=Yt(C,y),J=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const W=n.get(J);if(J.version!==W.__version||$===!0){e.activeTexture(i.TEXTURE0+G);const Z=qt.getPrimaries(qt.workingColorSpace),Q=y.colorSpace===Xn?null:qt.getPrimaries(y.colorSpace),ht=y.colorSpace===Xn||Z===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Dt=y.isCompressedTexture||y.image[0].isCompressedTexture,tt=y.image[0]&&y.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!Dt&&!tt?ft[j]=v(y.image[j],!0,s.maxCubemapSize):ft[j]=tt?y.image[j].image:y.image[j],ft[j]=te(y,ft[j]);const Mt=ft[0],yt=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),Ft=_(y.internalFormat,yt,pt,y.colorSpace),Lt=y.isVideoTexture!==!0,Xt=W.__version===void 0||$===!0,D=J.dataReady;let at=A(y,Mt);Pt(i.TEXTURE_CUBE_MAP,y);let q;if(Dt){Lt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ft,Mt.width,Mt.height);for(let j=0;j<6;j++){q=ft[j].mipmaps;for(let ut=0;ut<q.length;ut++){const lt=q[ut];y.format!==rn?yt!==null?Lt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,0,0,lt.width,lt.height,yt,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,Ft,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,0,0,lt.width,lt.height,yt,pt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,Ft,lt.width,lt.height,0,yt,pt,lt.data)}}}else{if(q=y.mipmaps,Lt&&Xt){q.length>0&&at++;const j=wt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,Ft,j.width,j.height)}for(let j=0;j<6;j++)if(tt){Lt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,yt,pt,ft[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ft,ft[j].width,ft[j].height,0,yt,pt,ft[j].data);for(let ut=0;ut<q.length;ut++){const It=q[ut].image[j].image;Lt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,0,0,It.width,It.height,yt,pt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,Ft,It.width,It.height,0,yt,pt,It.data)}}else{Lt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,yt,pt,ft[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ft,yt,pt,ft[j]);for(let ut=0;ut<q.length;ut++){const lt=q[ut];Lt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,0,0,yt,pt,lt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,Ft,yt,pt,lt.image[j])}}}p(y)&&f(i.TEXTURE_CUBE_MAP),W.__version=J.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function gt(C,y,G,$,J,W){const Z=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),ht=_(G.internalFormat,Z,Q,G.colorSpace),Dt=n.get(y),tt=n.get(G);if(tt.__renderTarget=y,!Dt.__hasExternalTextures){const ft=Math.max(1,y.width>>W),Mt=Math.max(1,y.height>>W);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,W,ht,ft,Mt,y.depth,0,Z,Q,null):e.texImage2D(J,W,ht,ft,Mt,0,Z,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Vt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,J,tt.__webglTexture,0,Ht(y)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,J,tt.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(C,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const $=y.depthTexture,J=$&&$.isDepthTexture?$.type:null,W=x(y.stencilBuffer,J),Z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=Ht(y);Vt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,W,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,W,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,W,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,C)}else{const $=y.textures;for(let J=0;J<$.length;J++){const W=$[J],Z=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ht=_(W.internalFormat,Z,Q,W.colorSpace),Dt=Ht(y);G&&Vt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,ht,y.width,y.height):Vt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,ht,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ht,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const J=$.__webglTexture,W=Ht(y);if(y.depthTexture.format===Oi)Vt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(y.depthTexture.format===Wi)Vt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function At(C){const y=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=$}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Et(y.__webglFramebuffer,C)}else if(G){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),ot(y.__webglDepthbuffer[$],C,!1);else{const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,W)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ot(y.__webglDepthbuffer,C,!1);else{const $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(C,y,G){const $=n.get(C);y!==void 0&&gt($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&At(C)}function ie(C){const y=C.texture,G=n.get(C),$=n.get(y);C.addEventListener("dispose",T);const J=C.textures,W=C.isWebGLCubeRenderTarget===!0,Z=J.length>1;if(Z||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,o.memory.textures++),W){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let ht=0;ht<y.mipmaps.length;ht++)G.__webglFramebuffer[Q][ht]=i.createFramebuffer()}else G.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[Q]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Z)for(let Q=0,ht=J.length;Q<ht;Q++){const Dt=n.get(J[Q]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Vt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<J.length;Q++){const ht=J[Q];G.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);const Dt=r.convert(ht.format,ht.colorSpace),tt=r.convert(ht.type),ft=_(ht.internalFormat,Dt,tt,ht.colorSpace,C.isXRRenderTarget===!0),Mt=Ht(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps&&y.mipmaps.length>0)for(let ht=0;ht<y.mipmaps.length;ht++)gt(G.__webglFramebuffer[Q][ht],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ht);else gt(G.__webglFramebuffer[Q],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(y)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Z){for(let Q=0,ht=J.length;Q<ht;Q++){const Dt=J[Q],tt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Pt(i.TEXTURE_2D,Dt),gt(G.__webglFramebuffer,C,Dt,i.COLOR_ATTACHMENT0+Q,i.TEXTURE_2D,0),p(Dt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,$.__webglTexture),Pt(Q,y),y.mipmaps&&y.mipmaps.length>0)for(let ht=0;ht<y.mipmaps.length;ht++)gt(G.__webglFramebuffer[ht],C,y,i.COLOR_ATTACHMENT0,Q,ht);else gt(G.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,Q,0);p(y)&&f(Q),e.unbindTexture()}C.depthBuffer&&At(C)}function Wt(C){const y=C.textures;for(let G=0,$=y.length;G<$;G++){const J=y[G];if(p(J)){const W=M(C),Z=n.get(J).__webglTexture;e.bindTexture(W,Z),f(W),e.unbindTexture()}}}const ce=[],k=[];function Ae(C){if(C.samples>0){if(Vt(C)===!1){const y=C.textures,G=C.width,$=C.height;let J=i.COLOR_BUFFER_BIT;const W=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(C),Q=y.length>1;if(Q)for(let ht=0;ht<y.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let ht=0;ht<y.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ht]);const Dt=n.get(y[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,J,i.NEAREST),l===!0&&(ce.length=0,k.length=0,ce.push(i.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ce.push(W),k.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ht=0;ht<y.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ht]);const Dt=n.get(y[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ht(C){return Math.min(s.maxSamples,C.samples)}function Vt(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Tt(C){const y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function te(C,y){const G=C.colorSpace,$=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Zi&&G!==Xn&&(qt.getTransfer(G)===Jt?($!==rn||J!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=K,this.setTexture2DArray=L,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=Gt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Vt}function Gm(i,t){function e(n,s=Xn){let r;const o=qt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===ha)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===xc)return i.ALPHA;if(n===vc)return i.RGB;if(n===rn)return i.RGBA;if(n===_c)return i.LUMINANCE;if(n===Mc)return i.LUMINANCE_ALPHA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===fa)return i.RED;if(n===pa)return i.RED_INTEGER;if(n===bc)return i.RG;if(n===ma)return i.RG_INTEGER;if(n===ga)return i.RGBA_INTEGER;if(n===er||n===nr||n===ir||n===sr)if(o===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Eo||n===To||n===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Ro||n===Po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Ro)return o===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Po)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lo||n===Do||n===Io||n===Uo||n===No||n===Fo||n===ko||n===Oo||n===zo||n===Bo||n===Go||n===Ho||n===Vo||n===Wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rr||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rr)return o===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===Yo||n===Ko||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Hm extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class $e extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vm={type:"move"};class Kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xm=`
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

}`;class qm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Te,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Me({vertexShader:Wm,fragmentShader:Xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ym extends ji{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null;const v=new qm,p=e.getContextAttributes();let f=null,M=null;const _=[],x=[],A=new Rt;let E=null;const T=new je;T.viewport=new fe;const R=new je;R.viewport=new fe;const S=[T,R],b=new Hm;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=_[X];return it===void 0&&(it=new Kr,_[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=_[X];return it===void 0&&(it=new Kr,_[X]=it),it.getGripSpace()},this.getHand=function(X){let it=_[X];return it===void 0&&(it=new Kr,_[X]=it),it.getHandSpace()};function U(X){const it=x.indexOf(X.inputSource);if(it===-1)return;const gt=_[it];gt!==void 0&&(gt.update(X.inputSource,X.frame,c||o),gt.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let X=0;X<_.length;X++){const it=x[X];it!==null&&(x[X]=null,_[X].disconnect(it))}P=null,I=null,v.reset(),t.setRenderTarget(f),m=null,d=null,u=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new an(m.framebufferWidth,m.framebufferHeight,{format:rn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,gt=null,ot=null;p.depth&&(ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?Wi:Oi,gt=p.stencil?Vi:fi);const Et={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new an(d.textureWidth,d.textureHeight,{format:rn,type:In,depthTexture:new Fc(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(X){for(let it=0;it<X.removed.length;it++){const gt=X.removed[it],ot=x.indexOf(gt);ot>=0&&(x[ot]=null,_[ot].disconnect(gt))}for(let it=0;it<X.added.length;it++){const gt=X.added[it];let ot=x.indexOf(gt);if(ot===-1){for(let At=0;At<_.length;At++)if(At>=x.length){x.push(gt),ot=At;break}else if(x[At]===null){x[At]=gt,ot=At;break}if(ot===-1)break}const Et=_[ot];Et&&Et.connect(gt)}}const L=new N,Y=new N;function z(X,it,gt){L.setFromMatrixPosition(it.matrixWorld),Y.setFromMatrixPosition(gt.matrixWorld);const ot=L.distanceTo(Y),Et=it.projectionMatrix.elements,At=gt.projectionMatrix.elements,Gt=Et[14]/(Et[10]-1),ie=Et[14]/(Et[10]+1),Wt=(Et[9]+1)/Et[5],ce=(Et[9]-1)/Et[5],k=(Et[8]-1)/Et[0],Ae=(At[8]+1)/At[0],Ht=Gt*k,Vt=Gt*Ae,Tt=ot/(-k+Ae),te=Tt*-k;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(te),X.translateZ(Tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const wt=Gt+Tt,C=ie+Tt,y=Ht-te,G=Vt+(ot-te),$=Wt*ie/C*wt,J=ce*ie/C*wt;X.projectionMatrix.makePerspective(y,G,$,J,wt,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function et(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let it=X.near,gt=X.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),b.near=R.near=T.near=it,b.far=R.far=T.far=gt,(P!==b.near||I!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,I=b.far),T.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,b.layers.mask=T.layers.mask|R.layers.mask;const ot=X.parent,Et=b.cameras;et(b,ot);for(let At=0;At<Et.length;At++)et(Et[At],ot);Et.length===2?z(b,T,R):b.projectionMatrix.copy(T.projectionMatrix),nt(X,b,ot)};function nt(X,it,gt){gt===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(gt.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=jo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let dt=null;function Pt(X,it){if(h=it.getViewerPose(c||o),g=it,h!==null){const gt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let ot=!1;gt.length!==b.cameras.length&&(b.cameras.length=0,ot=!0);for(let At=0;At<gt.length;At++){const Gt=gt[At];let ie=null;if(m!==null)ie=m.getViewport(Gt);else{const ce=u.getViewSubImage(d,Gt);ie=ce.viewport,At===0&&(t.setRenderTargetTextures(M,ce.colorTexture,d.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(M))}let Wt=S[At];Wt===void 0&&(Wt=new je,Wt.layers.enable(At),Wt.viewport=new fe,S[At]=Wt),Wt.matrix.fromArray(Gt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Gt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ie.x,ie.y,ie.width,ie.height),At===0&&(b.matrix.copy(Wt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ot===!0&&b.cameras.push(Wt)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){const At=u.getDepthInformation(gt[0]);At&&At.isValid&&At.texture&&v.init(t,At,s.renderState)}}for(let gt=0;gt<_.length;gt++){const ot=x[gt],Et=_[gt];ot!==null&&Et!==void 0&&Et.update(ot,it,c||o)}dt&&dt(X,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const Yt=new Nc;Yt.setAnimationLoop(Pt),this.setAnimationLoop=function(X){dt=X},this.dispose=function(){}}}const ti=new ln,Km=new Qt;function Zm(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Dc(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,_,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,x)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,M,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===De&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===De&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const M=t.get(f),_=M.envMap,x=M.envMapRotation;_&&(p.envMap.value=_,ti.copy(x),ti.x*=-1,ti.y*=-1,ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),p.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(ti)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,M){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===De&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const M=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jm(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const x=_.program;n.uniformBlockBinding(M,x)}function c(M,_){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",p));const A=_.program;n.updateUBOMapping(M,A);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const _=u();M.__bindingPointIndex=_;const x=i.createBuffer(),A=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const _=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=x.length;E<T;E++){const R=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,b=R.length;S<b;S++){const P=R[S];if(m(P,E,S,A)===!0){const I=P.__offset,U=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let K=0;K<U.length;K++){const L=U[K],Y=v(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,I+B,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,B),B+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,_,x,A){const E=M.value,T=_+"_"+x;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{const R=A[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return A[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(M){const _=M.uniforms;let x=0;const A=16;for(let T=0,R=_.length;T<R;T++){const S=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,P=S.length;b<P;b++){const I=S[b],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,K=U.length;B<K;B++){const L=U[B],Y=v(L),z=x%A,et=z%Y.boundary,nt=z+et;x+=et,nt!==0&&A-nt<Y.storage&&(x+=A-nt),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Y.storage}}}const E=x%A;return E>0&&(x+=A-E),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){const _=M.target;_.removeEventListener("dispose",p);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class $m{constructor(t={}){const{canvas:e=zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,f=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=qn,this.toneMappingExposure=1;const x=this;let A=!1,E=0,T=0,R=null,S=-1,b=null;const P=new fe,I=new fe;let U=null;const B=new St(0);let K=0,L=e.width,Y=e.height,z=1,et=null,nt=null;const dt=new fe(0,0,L,Y),Pt=new fe(0,0,L,Y);let Yt=!1;const X=new va;let it=!1,gt=!1;const ot=new Qt,Et=new Qt,At=new N,Gt=new fe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ce(){return R===null?z:1}let k=n;function Ae(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${aa}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",lt,!1),k===null){const F="webgl2";if(k=Ae(F,w),k===null)throw Ae(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ht,Vt,Tt,te,wt,C,y,G,$,J,W,Z,Q,ht,Dt,tt,ft,Mt,yt,pt,Ft,Lt,Xt,D;function at(){Ht=new np(k),Ht.init(),Lt=new Gm(k,Ht),Vt=new jf(k,Ht,t,Lt),Tt=new Om(k,Ht),Vt.reverseDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),te=new rp(k),wt=new ym,C=new Bm(k,Ht,Tt,wt,Vt,Lt,te),y=new Jf(x),G=new ep(x),$=new uu(k),Xt=new Kf(k,$),J=new ip(k,$,te,Xt),W=new ap(k,J,$,te),yt=new op(k,Vt,C),tt=new $f(wt),Z=new Sm(x,y,G,Ht,Vt,Xt,tt),Q=new Zm(x,wt),ht=new Em,Dt=new Lm(Ht),Mt=new Yf(x,y,G,Tt,W,m,l),ft=new Fm(x,W,Vt),D=new jm(k,te,Vt,Tt),pt=new Zf(k,Ht,te),Ft=new sp(k,Ht,te),te.programs=Z.programs,x.capabilities=Vt,x.extensions=Ht,x.properties=wt,x.renderLists=ht,x.shadowMap=ft,x.state=Tt,x.info=te}at();const q=new Ym(x,k);this.xr=q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(L,Y,!1))},this.getSize=function(w){return w.set(L,Y)},this.setSize=function(w,F,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=w,Y=F,e.width=Math.floor(w*z),e.height=Math.floor(F*z),H===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(L*z,Y*z).floor()},this.setDrawingBufferSize=function(w,F,H){L=w,Y=F,z=H,e.width=Math.floor(w*H),e.height=Math.floor(F*H),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,F,H,V){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,F,H,V),Tt.viewport(P.copy(dt).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,F,H,V){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,F,H,V),Tt.scissor(I.copy(Pt).multiplyScalar(z).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(w){Tt.setScissorTest(Yt=w)},this.setOpaqueSort=function(w){et=w},this.setTransparentSort=function(w){nt=w},this.getClearColor=function(w){return w.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(w=!0,F=!0,H=!0){let V=0;if(w){let O=!1;if(R!==null){const st=R.texture.format;O=st===ga||st===ma||st===pa}if(O){const st=R.texture.type,mt=st===In||st===fi||st===_s||st===Vi||st===ua||st===da,xt=Mt.getClearColor(),vt=Mt.getClearAlpha(),Ut=xt.r,kt=xt.g,_t=xt.b;mt?(g[0]=Ut,g[1]=kt,g[2]=_t,g[3]=vt,k.clearBufferuiv(k.COLOR,0,g)):(v[0]=Ut,v[1]=kt,v[2]=_t,v[3]=vt,k.clearBufferiv(k.COLOR,0,v))}else V|=k.COLOR_BUFFER_BIT}F&&(V|=k.DEPTH_BUFFER_BIT),H&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ht.dispose(),Dt.dispose(),wt.dispose(),y.dispose(),G.dispose(),W.dispose(),Xt.dispose(),D.dispose(),Z.dispose(),q.dispose(),q.removeEventListener("sessionstart",ts),q.removeEventListener("sessionend",es),cn.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=te.autoReset,F=ft.enabled,H=ft.autoUpdate,V=ft.needsUpdate,O=ft.type;at(),te.autoReset=w,ft.enabled=F,ft.autoUpdate=H,ft.needsUpdate=V,ft.type=O}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){const F=w.target;F.removeEventListener("dispose",It),se(F)}function se(w){me(w),wt.remove(w)}function me(w){const F=wt.get(w).programs;F!==void 0&&(F.forEach(function(H){Z.releaseProgram(H)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,H,V,O,st){F===null&&(F=ie);const mt=O.isMesh&&O.matrixWorld.determinant()<0,xt=eh(w,F,H,V,O);Tt.setMaterial(V,mt);let vt=H.index,Ut=1;if(V.wireframe===!0){if(vt=J.getWireframeAttribute(H),vt===void 0)return;Ut=2}const kt=H.drawRange,_t=H.attributes.position;let Zt=kt.start*Ut,ee=(kt.start+kt.count)*Ut;st!==null&&(Zt=Math.max(Zt,st.start*Ut),ee=Math.min(ee,(st.start+st.count)*Ut)),vt!==null?(Zt=Math.max(Zt,0),ee=Math.min(ee,vt.count)):_t!=null&&(Zt=Math.max(Zt,0),ee=Math.min(ee,_t.count));const re=ee-Zt;if(re<0||re===1/0)return;Xt.setup(O,V,xt,H,vt);let Ie,jt=pt;if(vt!==null&&(Ie=$.get(vt),jt=Ft,jt.setIndex(Ie)),O.isMesh)V.wireframe===!0?(Tt.setLineWidth(V.wireframeLinewidth*ce()),jt.setMode(k.LINES)):jt.setMode(k.TRIANGLES);else if(O.isLine){let bt=V.linewidth;bt===void 0&&(bt=1),Tt.setLineWidth(bt*ce()),O.isLineSegments?jt.setMode(k.LINES):O.isLineLoop?jt.setMode(k.LINE_LOOP):jt.setMode(k.LINE_STRIP)}else O.isPoints?jt.setMode(k.POINTS):O.isSprite&&jt.setMode(k.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)jt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))jt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const bt=O._multiDrawStarts,vn=O._multiDrawCounts,$t=O._multiDrawCount,Je=vt?$.get(vt).bytesPerElement:1,vi=wt.get(V).currentProgram.getUniforms();for(let Oe=0;Oe<$t;Oe++)vi.setValue(k,"_gl_DrawID",Oe),jt.render(bt[Oe]/Je,vn[Oe])}else if(O.isInstancedMesh)jt.renderInstances(Zt,re,O.count);else if(H.isInstancedBufferGeometry){const bt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,vn=Math.min(H.instanceCount,bt);jt.renderInstances(Zt,re,vn)}else jt.render(Zt,re)};function Kt(w,F,H){w.transparent===!0&&w.side===Ve&&w.forceSinglePass===!1?(w.side=De,w.needsUpdate=!0,Es(w,F,H),w.side=Kn,w.needsUpdate=!0,Es(w,F,H),w.side=Ve):Es(w,F,H)}this.compile=function(w,F,H=null){H===null&&(H=w),f=Dt.get(H),f.init(F),_.push(f),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),w!==H&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const V=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const st=O.material;if(st)if(Array.isArray(st))for(let mt=0;mt<st.length;mt++){const xt=st[mt];Kt(xt,H,O),V.add(xt)}else Kt(st,H,O),V.add(st)}),_.pop(),f=null,V},this.compileAsync=function(w,F,H=null){const V=this.compile(w,F,H);return new Promise(O=>{function st(){if(V.forEach(function(mt){wt.get(mt).currentProgram.isReady()&&V.delete(mt)}),V.size===0){O(w);return}setTimeout(st,10)}Ht.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Se=null;function Xe(w){Se&&Se(w)}function ts(){cn.stop()}function es(){cn.start()}const cn=new Nc;cn.setAnimationLoop(Xe),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(w){Se=w,q.setAnimationLoop(w),w===null?cn.stop():cn.start()},q.addEventListener("sessionstart",ts),q.addEventListener("sessionend",es),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,R),f=Dt.get(w,_.length),f.init(F),_.push(f),Et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),X.setFromProjectionMatrix(Et),gt=this.localClippingEnabled,it=tt.init(this.clippingPlanes,gt),p=ht.get(w,M.length),p.init(),M.push(p),q.enabled===!0&&q.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&xi(st,F,-1/0,x.sortObjects)}xi(w,F,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(et,nt),Wt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Wt&&Mt.addToRenderList(p,w),this.info.render.frame++,it===!0&&tt.beginShadows();const H=f.state.shadowsArray;ft.render(H,w,F),it===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,O=p.transmissive;if(f.setupLights(),F.isArrayCamera){const st=F.cameras;if(O.length>0)for(let mt=0,xt=st.length;mt<xt;mt++){const vt=st[mt];Aa(V,O,w,vt)}Wt&&Mt.render(w);for(let mt=0,xt=st.length;mt<xt;mt++){const vt=st[mt];ns(p,w,vt,vt.viewport)}}else O.length>0&&Aa(V,O,w,F),Wt&&Mt.render(w),ns(p,w,F);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,F),Xt.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(f=_[_.length-1],it===!0&&tt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function xi(w,F,H,V){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){V&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);const mt=W.update(w),xt=w.material;xt.visible&&p.push(w,mt,xt,H,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){const mt=W.update(w),xt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Gt.copy(mt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(xt)){const vt=mt.groups;for(let Ut=0,kt=vt.length;Ut<kt;Ut++){const _t=vt[Ut],Zt=xt[_t.materialIndex];Zt&&Zt.visible&&p.push(w,mt,Zt,H,Gt.z,_t)}}else xt.visible&&p.push(w,mt,xt,H,Gt.z,null)}}const st=w.children;for(let mt=0,xt=st.length;mt<xt;mt++)xi(st[mt],F,H,V)}function ns(w,F,H,V){const O=w.opaque,st=w.transmissive,mt=w.transparent;f.setupLightsView(H),it===!0&&tt.setGlobalState(x.clippingPlanes,H),V&&Tt.viewport(P.copy(V)),O.length>0&&ws(O,F,H),st.length>0&&ws(st,F,H),mt.length>0&&ws(mt,F,H),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Aa(w,F,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new an(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Ln:In,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const st=f.state.transmissionRenderTarget[V.id],mt=V.viewport||P;st.setSize(mt.z,mt.w);const xt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(B),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),Wt&&Mt.render(H);const vt=x.toneMapping;x.toneMapping=qn;const Ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),it===!0&&tt.setGlobalState(x.clippingPlanes,V),ws(w,H,V),C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let _t=0,Zt=F.length;_t<Zt;_t++){const ee=F[_t],re=ee.object,Ie=ee.geometry,jt=ee.material,bt=ee.group;if(jt.side===Ve&&re.layers.test(V.layers)){const vn=jt.side;jt.side=De,jt.needsUpdate=!0,Ca(re,H,V,Ie,jt,bt),jt.side=vn,jt.needsUpdate=!0,kt=!0}}kt===!0&&(C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st))}x.setRenderTarget(xt),x.setClearColor(B,K),Ut!==void 0&&(V.viewport=Ut),x.toneMapping=vt}function ws(w,F,H){const V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,st=w.length;O<st;O++){const mt=w[O],xt=mt.object,vt=mt.geometry,Ut=V===null?mt.material:V,kt=mt.group;xt.layers.test(H.layers)&&Ca(xt,F,H,vt,Ut,kt)}}function Ca(w,F,H,V,O,st){w.onBeforeRender(x,F,H,V,O,st),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(x,F,H,V,w,st),O.transparent===!0&&O.side===Ve&&O.forceSinglePass===!1?(O.side=De,O.needsUpdate=!0,x.renderBufferDirect(H,F,V,O,w,st),O.side=Kn,O.needsUpdate=!0,x.renderBufferDirect(H,F,V,O,w,st),O.side=Ve):x.renderBufferDirect(H,F,V,O,w,st),w.onAfterRender(x,F,H,V,O,st)}function Es(w,F,H){F.isScene!==!0&&(F=ie);const V=wt.get(w),O=f.state.lights,st=f.state.shadowsArray,mt=O.state.version,xt=Z.getParameters(w,O.state,st,F,H),vt=Z.getProgramCacheKey(xt);let Ut=V.programs;V.environment=w.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(w.isMeshStandardMaterial?G:y).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",It),Ut=new Map,V.programs=Ut);let kt=Ut.get(vt);if(kt!==void 0){if(V.currentProgram===kt&&V.lightsStateVersion===mt)return Pa(w,xt),kt}else xt.uniforms=Z.getUniforms(w),w.onBeforeCompile(xt,x),kt=Z.acquireProgram(xt,vt),Ut.set(vt,kt),V.uniforms=xt.uniforms;const _t=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_t.clippingPlanes=tt.uniform),Pa(w,xt),V.needsLights=ih(w),V.lightsStateVersion=mt,V.needsLights&&(_t.ambientLightColor.value=O.state.ambient,_t.lightProbe.value=O.state.probe,_t.directionalLights.value=O.state.directional,_t.directionalLightShadows.value=O.state.directionalShadow,_t.spotLights.value=O.state.spot,_t.spotLightShadows.value=O.state.spotShadow,_t.rectAreaLights.value=O.state.rectArea,_t.ltc_1.value=O.state.rectAreaLTC1,_t.ltc_2.value=O.state.rectAreaLTC2,_t.pointLights.value=O.state.point,_t.pointLightShadows.value=O.state.pointShadow,_t.hemisphereLights.value=O.state.hemi,_t.directionalShadowMap.value=O.state.directionalShadowMap,_t.directionalShadowMatrix.value=O.state.directionalShadowMatrix,_t.spotShadowMap.value=O.state.spotShadowMap,_t.spotLightMatrix.value=O.state.spotLightMatrix,_t.spotLightMap.value=O.state.spotLightMap,_t.pointShadowMap.value=O.state.pointShadowMap,_t.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=kt,V.uniformsList=null,kt}function Ra(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=or.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Pa(w,F){const H=wt.get(w);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function eh(w,F,H,V,O){F.isScene!==!0&&(F=ie),C.resetTextureUnits();const st=F.fog,mt=V.isMeshStandardMaterial?F.environment:null,xt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zi,vt=(V.isMeshStandardMaterial?G:y).get(V.envMap||mt),Ut=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),_t=!!H.morphAttributes.position,Zt=!!H.morphAttributes.normal,ee=!!H.morphAttributes.color;let re=qn;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(re=x.toneMapping);const Ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,jt=Ie!==void 0?Ie.length:0,bt=wt.get(V),vn=f.state.lights;if(it===!0&&(gt===!0||w!==b)){const qe=w===b&&V.id===S;tt.setState(V,w,qe)}let $t=!1;V.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==vn.state.version||bt.outputColorSpace!==xt||O.isBatchedMesh&&bt.batching===!1||!O.isBatchedMesh&&bt.batching===!0||O.isBatchedMesh&&bt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&bt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&bt.instancing===!1||!O.isInstancedMesh&&bt.instancing===!0||O.isSkinnedMesh&&bt.skinning===!1||!O.isSkinnedMesh&&bt.skinning===!0||O.isInstancedMesh&&bt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&bt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&bt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&bt.instancingMorph===!1&&O.morphTexture!==null||bt.envMap!==vt||V.fog===!0&&bt.fog!==st||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==tt.numPlanes||bt.numIntersection!==tt.numIntersection)||bt.vertexAlphas!==Ut||bt.vertexTangents!==kt||bt.morphTargets!==_t||bt.morphNormals!==Zt||bt.morphColors!==ee||bt.toneMapping!==re||bt.morphTargetsCount!==jt)&&($t=!0):($t=!0,bt.__version=V.version);let Je=bt.currentProgram;$t===!0&&(Je=Es(V,F,O));let vi=!1,Oe=!1,is=!1;const oe=Je.getUniforms(),hn=bt.uniforms;if(Tt.useProgram(Je.program)&&(vi=!0,Oe=!0,is=!0),V.id!==S&&(S=V.id,Oe=!0),vi||b!==w){Tt.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),Gh(ot),Hh(ot),oe.setValue(k,"projectionMatrix",ot)):oe.setValue(k,"projectionMatrix",w.projectionMatrix),oe.setValue(k,"viewMatrix",w.matrixWorldInverse);const Un=oe.map.cameraPosition;Un!==void 0&&Un.setValue(k,At.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&oe.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&oe.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Oe=!0,is=!0)}if(O.isSkinnedMesh){oe.setOptional(k,O,"bindMatrix"),oe.setOptional(k,O,"bindMatrixInverse");const qe=O.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),oe.setValue(k,"boneTexture",qe.boneTexture,C))}O.isBatchedMesh&&(oe.setOptional(k,O,"batchingTexture"),oe.setValue(k,"batchingTexture",O._matricesTexture,C),oe.setOptional(k,O,"batchingIdTexture"),oe.setValue(k,"batchingIdTexture",O._indirectTexture,C),oe.setOptional(k,O,"batchingColorTexture"),O._colorsTexture!==null&&oe.setValue(k,"batchingColorTexture",O._colorsTexture,C));const ss=H.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&yt.update(O,H,Je),(Oe||bt.receiveShadow!==O.receiveShadow)&&(bt.receiveShadow=O.receiveShadow,oe.setValue(k,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(hn.envMap.value=vt,hn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(hn.envMapIntensity.value=F.environmentIntensity),Oe&&(oe.setValue(k,"toneMappingExposure",x.toneMappingExposure),bt.needsLights&&nh(hn,is),st&&V.fog===!0&&Q.refreshFogUniforms(hn,st),Q.refreshMaterialUniforms(hn,V,z,Y,f.state.transmissionRenderTarget[w.id]),or.upload(k,Ra(bt),hn,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(or.upload(k,Ra(bt),hn,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&oe.setValue(k,"center",O.center),oe.setValue(k,"modelViewMatrix",O.modelViewMatrix),oe.setValue(k,"normalMatrix",O.normalMatrix),oe.setValue(k,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const qe=V.uniformsGroups;for(let Un=0,Nn=qe.length;Un<Nn;Un++){const La=qe[Un];D.update(La,Je),D.bind(La,Je)}}return Je}function nh(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function ih(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,F,H){wt.get(w.texture).__webglTexture=F,wt.get(w.depthTexture).__webglTexture=H;const V=wt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const H=wt.get(w);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,H=0){R=w,E=F,T=H;let V=!0,O=null,st=!1,mt=!1;if(w){const vt=wt.get(w);if(vt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(k.FRAMEBUFFER,null),V=!1;else if(vt.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(vt.__hasExternalTextures)C.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const _t=w.depthTexture;if(vt.__boundDepthTexture!==_t){if(_t!==null&&wt.has(_t)&&(w.width!==_t.image.width||w.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);const kt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[F])?O=kt[F][H]:O=kt[F],st=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?O=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?O=kt[H]:O=kt,P.copy(w.viewport),I.copy(w.scissor),U=w.scissorTest}else P.copy(dt).multiplyScalar(z).floor(),I.copy(Pt).multiplyScalar(z).floor(),U=Yt;if(Tt.bindFramebuffer(k.FRAMEBUFFER,O)&&V&&Tt.drawBuffers(w,O),Tt.viewport(P),Tt.scissor(I),Tt.setScissorTest(U),st){const vt=wt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,H)}else if(mt){const vt=wt.get(w.texture),Ut=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,vt.__webglTexture,H||0,Ut)}S=-1},this.readRenderTargetPixels=function(w,F,H,V,O,st,mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt){Tt.bindFramebuffer(k.FRAMEBUFFER,xt);try{const vt=w.texture,Ut=vt.format,kt=vt.type;if(!Vt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-V&&H>=0&&H<=w.height-O&&k.readPixels(F,H,V,O,Lt.convert(Ut),Lt.convert(kt),st)}finally{const vt=R!==null?wt.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(k.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,F,H,V,O,st,mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt){const vt=w.texture,Ut=vt.format,kt=vt.type;if(!Vt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-V&&H>=0&&H<=w.height-O){Tt.bindFramebuffer(k.FRAMEBUFFER,xt);const _t=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,_t),k.bufferData(k.PIXEL_PACK_BUFFER,st.byteLength,k.STREAM_READ),k.readPixels(F,H,V,O,Lt.convert(Ut),Lt.convert(kt),0);const Zt=R!==null?wt.get(R).__webglFramebuffer:null;Tt.bindFramebuffer(k.FRAMEBUFFER,Zt);const ee=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Bh(k,ee,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,_t),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,st),k.deleteBuffer(_t),k.deleteSync(ee),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,H=0){w.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const V=Math.pow(2,-H),O=Math.floor(w.image.width*V),st=Math.floor(w.image.height*V),mt=F!==null?F.x:0,xt=F!==null?F.y:0;C.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,H,0,0,mt,xt,O,st),Tt.unbindTexture()},this.copyTextureToTexture=function(w,F,H=null,V=null,O=0){w.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],F=arguments[2],O=arguments[3]||0,H=null);let st,mt,xt,vt,Ut,kt,_t,Zt,ee;const re=w.isCompressedTexture?w.mipmaps[O]:w.image;H!==null?(st=H.max.x-H.min.x,mt=H.max.y-H.min.y,xt=H.isBox3?H.max.z-H.min.z:1,vt=H.min.x,Ut=H.min.y,kt=H.isBox3?H.min.z:0):(st=re.width,mt=re.height,xt=re.depth||1,vt=0,Ut=0,kt=0),V!==null?(_t=V.x,Zt=V.y,ee=V.z):(_t=0,Zt=0,ee=0);const Ie=Lt.convert(F.format),jt=Lt.convert(F.type);let bt;F.isData3DTexture?(C.setTexture3D(F,0),bt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),bt=k.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),bt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const vn=k.getParameter(k.UNPACK_ROW_LENGTH),$t=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Je=k.getParameter(k.UNPACK_SKIP_PIXELS),vi=k.getParameter(k.UNPACK_SKIP_ROWS),Oe=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,re.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,re.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,vt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ut),k.pixelStorei(k.UNPACK_SKIP_IMAGES,kt);const is=w.isDataArrayTexture||w.isData3DTexture,oe=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const hn=wt.get(w),ss=wt.get(F),qe=wt.get(hn.__renderTarget),Un=wt.get(ss.__renderTarget);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,qe.__webglFramebuffer),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let Nn=0;Nn<xt;Nn++)is&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,O,kt+Nn),w.isDepthTexture?(oe&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wt.get(F).__webglTexture,O,ee+Nn),k.blitFramebuffer(vt,Ut,st,mt,_t,Zt,st,mt,k.DEPTH_BUFFER_BIT,k.NEAREST)):oe?k.copyTexSubImage3D(bt,O,_t,Zt,ee+Nn,vt,Ut,st,mt):k.copyTexSubImage2D(bt,O,_t,Zt,ee+Nn,vt,Ut,st,mt);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else oe?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(bt,O,_t,Zt,ee,st,mt,xt,Ie,jt,re.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(bt,O,_t,Zt,ee,st,mt,xt,Ie,re.data):k.texSubImage3D(bt,O,_t,Zt,ee,st,mt,xt,Ie,jt,re):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,O,_t,Zt,st,mt,Ie,jt,re.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,O,_t,Zt,re.width,re.height,Ie,re.data):k.texSubImage2D(k.TEXTURE_2D,O,_t,Zt,st,mt,Ie,jt,re);k.pixelStorei(k.UNPACK_ROW_LENGTH,vn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,$t),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Je),k.pixelStorei(k.UNPACK_SKIP_ROWS,vi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Oe),O===0&&F.generateMipmaps&&k.generateMipmap(bt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,H=null,V=null,O=0){return w.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,H,V,O)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,Tt.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}class ba{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new ba(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jm extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qm extends Te{constructor(t=null,e=1,n=1,s,r,o,a,l,c=We,h=We,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li extends le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ii=new Qt,Rl=new Qt,Ys=[],Pl=new mi,t0=new Qt,hs=new ae,us=new $i;class Hn extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),Pl.copy(t.boundingBox).applyMatrix4(Ii),this.boundingBox.union(Pl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ii),us.copy(t.boundingSphere).applyMatrix4(Ii),this.boundingSphere.union(us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),t.ray.intersectsSphere(us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ii),Rl.multiplyMatrices(n,Ii),hs.matrixWorld=Rl,hs.raycast(t,Ys);for(let o=0,a=Ys.length;o<a;o++){const l=Ys[o];l.instanceId=r,l.object=this,e.push(l)}Ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qm(new Float32Array(s*this.count),s,this.count,fa,mn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class e0 extends gi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ll=new Qt,Jo=new Ac,Ks=new $i,Zs=new N;class n0 extends _e{constructor(t=new be,e=new e0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(s),Ks.radius+=r,t.ray.intersectsSphere(Ks)===!1)return;Ll.copy(s).invert(),Jo.copy(t.ray).applyMatrix4(Ll);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,v=m;g<v;g++){const p=c.getX(g);Zs.fromBufferAttribute(u,p),Dl(Zs,p,l,s,t,e,this)}}else{const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,v=m;g<v;g++)Zs.fromBufferAttribute(u,g),Dl(Zs,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Dl(i,t,e,n,s,r,o){const a=Jo.distanceSqToPoint(i);if(a<e){const l=new N;Jo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class i0 extends Te{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yn extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],m=[];let g=0;const v=[],p=n/2;let f=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(m,2));function M(){const x=new N,A=new N;let E=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const S=[],b=R/r,P=b*(e-t)+t;for(let I=0;I<=s;I++){const U=I/s,B=U*l+a,K=Math.sin(B),L=Math.cos(B);A.x=P*K,A.y=-b*n+p,A.z=P*L,u.push(A.x,A.y,A.z),x.set(K,T,L).normalize(),d.push(x.x,x.y,x.z),m.push(U,1-b),S.push(g++)}v.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const b=v[S][R],P=v[S+1][R],I=v[S+1][R+1],U=v[S][R+1];(t>0||S!==0)&&(h.push(b,P,U),E+=3),(e>0||S!==r-1)&&(h.push(P,I,U),E+=3)}c.addGroup(f,E,0),f+=E}function _(x){const A=g,E=new Rt,T=new N;let R=0;const S=x===!0?t:e,b=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*b,0),d.push(0,b,0),m.push(.5,.5),g++;const P=g;for(let I=0;I<=s;I++){const B=I/s*l+a,K=Math.cos(B),L=Math.sin(B);T.x=S*L,T.y=p*b,T.z=S*K,u.push(T.x,T.y,T.z),d.push(0,b,0),E.x=K*.5+.5,E.y=L*.5*b+.5,m.push(E.x,E.y),g++}for(let I=0;I<s;I++){const U=A+I,B=P+I;x===!0?h.push(B,B+1,U):h.push(B+1,B,U),R+=3}c.addGroup(f,R,x===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qi extends Yn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new qi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sa extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const _=new N,x=new N,A=new N;for(let E=0;E<e.length;E+=3)m(e[E+0],_),m(e[E+1],x),m(e[E+2],A),l(_,x,A,M)}function l(M,_,x,A){const E=A+1,T=[];for(let R=0;R<=E;R++){T[R]=[];const S=M.clone().lerp(x,R/E),b=_.clone().lerp(x,R/E),P=E-R;for(let I=0;I<=P;I++)I===0&&R===E?T[R][I]=S:T[R][I]=S.clone().lerp(b,I/P)}for(let R=0;R<E;R++)for(let S=0;S<2*(E-R)-1;S++){const b=Math.floor(S/2);S%2===0?(d(T[R][b+1]),d(T[R+1][b]),d(T[R][b])):(d(T[R][b+1]),d(T[R+1][b+1]),d(T[R+1][b]))}}function c(M){const _=new N;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(M),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const M=new N;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const x=p(M)/2/Math.PI+.5,A=f(M)/Math.PI+.5;o.push(x,1-A)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const _=o[M+0],x=o[M+2],A=o[M+4],E=Math.max(_,x,A),T=Math.min(_,x,A);E>.9&&T<.1&&(_<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function m(M,_){const x=M*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const M=new N,_=new N,x=new N,A=new N,E=new Rt,T=new Rt,R=new Rt;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),E.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),A.copy(M).add(_).add(x).divideScalar(3);const P=p(A);v(E,b+0,M,P),v(T,b+2,_,P),v(R,b+4,x,P)}}function v(M,_,x,A){A<0&&M.x===1&&(o[_]=M.x-1),x.x===0&&x.z===0&&(o[_]=A/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sa(t.vertices,t.indices,t.radius,t.details)}}class Yi extends Sa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yi(t.radius,t.detail)}}class ya extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new N,d=new N,m=[],g=[],v=[],p=[];for(let f=0;f<=n;f++){const M=[],_=f/n;let x=0;f===0&&o===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(E+x,1-_),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const _=h[f][M+1],x=h[f][M],A=h[f+1][M],E=h[f+1][M+1];(f!==0||o>0)&&m.push(_,x,E),(f!==n-1||l<Math.PI)&&m.push(x,A,E)}this.setIndex(m),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class dr extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new N,u=new N,d=new N;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*r,p=m/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,f=(s+1)*(m-1)+g,M=(s+1)*m+g;o.push(v,p,M),o.push(p,f,M)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class s0 extends Me{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Tn extends gi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vn extends gi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gc extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class r0 extends Gc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Zr=new Qt,Il=new N,Ul=new N;class o0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Il.setFromMatrixPosition(t.matrixWorld),e.position.copy(Il),Ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ul),e.updateMatrixWorld(),Zr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class a0 extends o0{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class l0 extends Gc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new a0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class c0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Nl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Nl(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=aa);class h0{fixedDt;maxFrameTime=.1;acc=0;last=0;raf=0;running=!1;onStep=()=>{};onRender=()=>{};stats={fps:60,frameMs:0,stepMs:0,renderMs:0,stepsThisFrame:0};fpsEma=60;fpsTimer=0;fpsFrames=0;onFps=()=>{};constructor(t=1/120){this.fixedDt=t,this.tick=this.tick.bind(this)}start(){this.running||(this.running=!0,this.last=performance.now(),this.raf=requestAnimationFrame(this.tick))}stop(){this.running=!1,cancelAnimationFrame(this.raf)}tick(t){if(!this.running)return;const e=performance.now();let n=(t-this.last)/1e3;this.last=t,n>this.maxFrameTime&&(n=this.maxFrameTime);const s=performance.now();this.acc+=n;let r=0;for(;this.acc>=this.fixedDt;)if(this.onStep(this.fixedDt),this.acc-=this.fixedDt,r++,r>12){this.acc=0;break}const o=performance.now();this.onRender(n);const a=performance.now(),l=performance.now()-e;this.fpsEma=this.fpsEma*.9+1/Math.max(n,1e-4)*.1,this.fpsFrames++,this.fpsTimer+=n,this.fpsTimer>=1&&(this.onFps(this.fpsFrames/this.fpsTimer),this.fpsTimer=0,this.fpsFrames=0),this.stats.fps=this.fpsEma,this.stats.frameMs=l,this.stats.stepMs=this.stats.stepMs*.9+(o-s)*.1,this.stats.renderMs=this.stats.renderMs*.9+(a-o)*.1,this.stats.stepsThisFrame=r,this.raf=requestAnimationFrame(this.tick)}}const He=Math.PI*2;function rt(i,t,e){return i<t?t:i>e?e:i}function Bt(i,t,e){return i+(t-i)*e}function ke(i,t,e){const n=rt((e-i)/(t-i),0,1);return n*n*(3-2*n)}function he(i,t,e,n){return Bt(i,t,1-Math.exp(-e*n))}function u0(i,t){return(i%t+t)%t}function Rn(i,t,e=0){let n=(i|0)*374761393+(t|0)*668265263+(e|0)*1274126177;return n=(n^n>>>13)>>>0,n=n*1274126177>>>0,((n^n>>>16)>>>0)/4294967296}function bs(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fl(i,t){let e=u0(i-t+Math.PI,He)-Math.PI;return e===Math.PI&&(e=Math.PI),e}function gs(i){if(!isFinite(i)||i<=0)return"--:--.--";const t=Math.floor(i/60),e=Math.floor(i%60),n=Math.floor(i*100%100);return`${t}:${String(e).padStart(2,"0")}.${String(n).padStart(2,"0")}`}class d0{constructor(t){this.settings=t;const e=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"]);window.addEventListener("keydown",n=>{n.repeat||(this.keys.add(n.code),this.syncKeyAxes(),(e.has(n.code)||Object.values(this.settings.binds).includes(n.code))&&n.preventDefault())}),window.addEventListener("keyup",n=>{this.keys.delete(n.code),this.syncKeyAxes()}),window.addEventListener("blur",()=>{this.keys.clear(),this.syncKeyAxes()}),window.addEventListener("gamepadconnected",n=>{this.gamepadIndex=n.gamepad.index}),window.addEventListener("gamepaddisconnected",()=>{this.gamepadIndex=-1})}state=f0();keys=new Set;prevShiftUp=!1;prevShiftDown=!1;prevCam=!1;prevReset=!1;prevPhoto=!1;gamepadIndex=-1;touch={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1,lookX:0,lookY:0,zoom:1,shiftUp:!1,shiftDown:!1,camNext:!1,reset:!1,photo:!1};mLookX=0;mLookY=0;mZoom=1;tiltGamma=0;freeCamActive=!1;keyThrottle=0;keyBrake=0;keySteer=0;syncKeyAxes(){const t=this.keys,e=this.settings.binds,n=t.has(e.throttle)||t.has("ArrowUp"),s=t.has(e.brake)||t.has("ArrowDown"),r=t.has(e.left)||t.has("ArrowLeft"),o=t.has(e.right)||t.has("ArrowRight");this.keyThrottle=n?1:0,this.keyBrake=s?1:0,this.keySteer=(r?-1:0)+(o?1:0)}touchState(){return this.touch}mouseLook(t,e){this.mLookX+=t,this.mLookY+=e}wheelZoom(t){this.mZoom*=t}poll(t,e){const n=this.state,s=this.settings.binds;let r=this.keyThrottle,o=this.keyBrake,a=this.keySteer;const l=this.keys.has(s.handbrake);e=e||this.freeCamActive;const c=e&&(this.keys.has(s.throttle)||this.keys.has("ArrowUp")),h=e&&(this.keys.has(s.brake)||this.keys.has("ArrowDown")),u=e&&this.keys.has(s.left),d=e&&this.keys.has(s.right),m=e&&(this.keys.has(s.shiftUp)||this.keys.has("ShiftLeft")),g=e&&(this.keys.has(s.shiftDown)||this.keys.has("ControlLeft"));let v=!1,p=!1,f=!1,M=!1,_=!1,x=!1,A=!1;const E=this.gamepadIndex>=0?navigator.getGamepads()[this.gamepadIndex]:null;if(E){const U=E.axes,B=nt=>Math.abs(nt)<.12?0:nt,K=B(U[0]??0);Math.abs(K)>.01&&(a=kl(K));const L=E.buttons[7]?.value??0,Y=E.buttons[6]?.value??0;L>.02&&(r=Math.max(r,L)),Y>.02&&(o=Math.max(o,Y)),x=!!E.buttons[1]?.pressed,v=!!E.buttons[5]?.pressed,p=!!E.buttons[4]?.pressed,f=!!E.buttons[3]?.pressed,M=!!E.buttons[2]?.pressed,_=!!E.buttons[8]?.pressed,A=!!E.buttons[0]?.pressed;const z=B(U[2]??0),et=B(U[3]??0);Math.abs(z)>.05&&(n.lookX+=z*2.6*t),Math.abs(et)>.05&&(n.lookY+=et*2*t*(this.settings.invertLookY?-1:1))}const T=this.touch;if(T.throttle>0&&(r=Math.max(r,T.throttle)),T.brake>0&&(o=Math.max(o,T.brake)),Math.abs(T.steer)>.001&&(a=T.steer),this.settings.steerScheme==="tilt"&&this.tiltGamma!==0){const U=rt(this.tiltGamma/(28/this.settings.tiltSens),-1,1);Math.abs(U)>.02&&(a=kl(U))}const R=this.keys.has(s.shiftUp)||T.shiftUp||v,S=this.keys.has(s.shiftDown)||T.shiftDown||p,b=this.keys.has(s.camera)||T.camNext||f,P=this.keys.has(s.reset)||T.reset||M,I=this.keys.has(s.photo)||T.photo||_;return n.throttle=r,n.brake=o,n.steer=a,n.handbrake=l||T.handbrake||x,n.clutchKick=this.keys.has(s.clutch)&&r>.5,n.shiftUp=R&&!this.prevShiftUp,n.shiftDown=S&&!this.prevShiftDown,n.camNext=b&&!this.prevCam,n.reset=P&&!this.prevReset,n.photo=I&&!this.prevPhoto,n.horn=this.keys.has(s.horn)||A||T.horn,n.lookX+=this.mLookX+T.lookX,n.lookY+=(this.mLookY+T.lookY)*(this.settings.invertLookY?-1:1),n.zoom=T.zoom*this.mZoom,n.flyF=c?1:0,n.flyB=h?1:0,n.flyL=u?1:0,n.flyR=d?1:0,n.flyUp=m?1:0,n.flyDown=g?1:0,this.prevShiftUp=R,this.prevShiftDown=S,this.prevCam=b,this.prevReset=P,this.prevPhoto=I,n}endFrame(){const t=this.state;t.lookX=0,t.lookY=0,t.zoom=1,this.mLookX=0,this.mLookY=0,this.mZoom=1,this.touch.lookX=0,this.touch.lookY=0,this.touch.zoom=1}}function kl(i){return Math.sign(i)*(Math.exp(.42*Math.abs(i))-1)/(Math.exp(.42)-1)}function f0(){return{throttle:0,brake:0,steer:0,handbrake:!1,clutchKick:!1,shiftUp:!1,shiftDown:!1,lookX:0,lookY:0,zoom:1,camNext:!1,flyF:0,flyB:0,flyL:0,flyR:0,flyUp:0,flyDown:0,reset:!1,photo:!1,horn:!1}}const Ol={throttle:"THROTTLE",brake:"BRAKE",left:"STEER LEFT",right:"STEER RIGHT",handbrake:"HANDBRAKE",clutch:"CLUTCH KICK",shiftUp:"GEAR UP",shiftDown:"GEAR DOWN",camera:"CAMERA",reset:"RESET CAR",photo:"PHOTO MODE",horn:"HORN"},Ze={preset:"medium",renderScale:1,dynamicRes:!0,materials:1,shadows:1,fogDistance:900,terrainLod:1,vegetation:.6,particles:.7,skidMarks:1,bloom:!0,vignette:!0,grain:!1,fxaa:!0,dayTime:9.5,dayCycle:!0,fov:72,fovBoost:!0,camShake:!0,steerScheme:"buttons",tiltSens:1.4,steerSens:1,assist:1,invertLookY:!1,volMaster:.8,volEngine:.7,volTires:.8,volWind:.6,units:"kmh",showFps:!0,showTelemetry:!1,autoGear:!0,autoSteer:!1,autoSpeed:!1,cruiseSpeed:80,tuneTireGrip:1,tuneSpringF:1,tuneSpringR:1,tuneARB:1,tuneDiffLock:.45,tuneBrakeBias:.65,tuneSteerMax:34,tuneSteerSpeedSens:.55,tunePower:1,tuneAWD:!1,paint:"#e8542f",binds:{throttle:"KeyW",brake:"KeyS",left:"KeyA",right:"KeyD",handbrake:"Space",clutch:"ShiftLeft",shiftUp:"KeyE",shiftDown:"KeyQ",camera:"KeyC",reset:"KeyR",photo:"KeyP",horn:"KeyH"}},Hc={off:{renderScale:.65,materials:0,shadows:0,fogDistance:420,terrainLod:0,vegetation:0,particles:.25,skidMarks:1,bloom:!1,vignette:!1,grain:!1,fxaa:!1,dynamicRes:!0},low:{renderScale:.75,materials:0,shadows:1,fogDistance:600,terrainLod:0,vegetation:.3,particles:.5,skidMarks:1,bloom:!1,vignette:!0,grain:!1,fxaa:!0,dynamicRes:!0},medium:{renderScale:1,materials:1,shadows:1,fogDistance:900,terrainLod:1,vegetation:.6,particles:.7,skidMarks:1,bloom:!0,vignette:!0,grain:!1,fxaa:!0,dynamicRes:!0},high:{renderScale:1,materials:2,shadows:2,fogDistance:1400,terrainLod:1,vegetation:.85,particles:.9,skidMarks:2,bloom:!0,vignette:!0,grain:!0,fxaa:!0,dynamicRes:!1},ultra:{renderScale:1.5,materials:2,shadows:3,fogDistance:2200,terrainLod:2,vegetation:1,particles:1,skidMarks:2,bloom:!0,vignette:!0,grain:!0,fxaa:!0,dynamicRes:!1}},zl=[24,34,48],p0=["renderScale","materials","shadows","fogDistance","terrainLod","vegetation","particles","skidMarks","bloom","vignette","grain","fxaa","dynamicRes"];function wa(){return typeof window>"u"?!1:"ontouchstart"in window||navigator.maxTouchPoints>0}function Vc(){const i={...Ze},t=navigator.deviceMemory??8,e=navigator.hardwareConcurrency??8;return(wa()||e<=4||t<=4)&&(Object.assign(i,Hc.off,{preset:"off",steerScheme:"buttons"}),i.fov=78),i}const Wc="webdrifter.settings.v1";class m0{data;onChange=[];constructor(){this.data=g0()}set(t,e){this.data[t]!==e&&(this.data[t]=e,p0.includes(t)&&(this.data.preset="custom"),this.persist(),this.onChange.forEach(n=>n(this.data,t)))}applyPreset(t){Object.assign(this.data,Hc[t],{preset:t}),this.persist(),this.onChange.forEach(e=>e(this.data,"preset"))}replace(t){Object.assign(this.data,t),this.persist(),this.onChange.forEach(e=>e(this.data,null))}persist(){try{localStorage.setItem(Wc,JSON.stringify(this.data))}catch{}}}function g0(){const i=Vc();try{const t=localStorage.getItem(Wc);if(!t)return i;const e=JSON.parse(t),n={...i};for(const s of Object.keys(i))e[s]!==void 0&&(n[s]=e[s]);return n.binds={...Ze.binds,...e.binds??{}},n}catch{return i}}const Ee={vw:1,vh:1,rotated:!1};let Wn=null,jr=!1;function x0(){Wn=document.getElementById("app"),Bl();const i=()=>{jr||(jr=!0,requestAnimationFrame(()=>{jr=!1,Bl()}))};window.addEventListener("resize",i),window.addEventListener("orientationchange",i),window.visualViewport?.addEventListener("resize",i)}function Bl(){const i=window.innerWidth,t=window.innerHeight,e=t>i,n=Ee.rotated;Ee.rotated=e,Ee.vw=e?t:i,Ee.vh=e?i:t,Wn&&(e?(Wn.style.width=`${t}px`,Wn.style.height=`${i}px`,Wn.style.transform="translate(-50%,-50%) rotate(90deg)"):(Wn.style.width=`${i}px`,Wn.style.height=`${t}px`,Wn.style.transform="translate(-50%,-50%) rotate(0deg)"));const s=document.documentElement.style;e?(s.setProperty("--safe-l","env(safe-area-inset-top, 0px)"),s.setProperty("--safe-r","env(safe-area-inset-bottom, 0px)"),s.setProperty("--safe-t","env(safe-area-inset-right, 0px)"),s.setProperty("--safe-b","env(safe-area-inset-left, 0px)")):(s.removeProperty("--safe-l"),s.removeProperty("--safe-r"),s.removeProperty("--safe-t"),s.removeProperty("--safe-b")),document.body.classList.toggle("wd-small",Ee.vh<=400),n!==Ee.rotated&&window.dispatchEvent(new CustomEvent("wd-orient",{detail:{...Ee}}))}function $r(i,t){const e=window.innerWidth,n=window.innerHeight;if(!Ee.rotated)return{x:i,y:t};const s=i-e/2,r=t-n/2;return{x:Ee.vw/2+r,y:Ee.vh/2-s}}function v0(i){const t=i.getBoundingClientRect();return Ee.rotated?{x:t.top,y:window.innerWidth-t.right,w:t.height,h:t.width}:{x:t.left,y:t.top,w:t.width,h:t.height}}const Jr=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],_0=.5*(Math.sqrt(3)-1),ds=(3-Math.sqrt(3))/6;class on{perm;constructor(t=1337){const e=bs(t),n=new Uint8Array(256);for(let s=0;s<256;s++)n[s]=s;for(let s=255;s>0;s--){const r=e()*(s+1)|0,o=n[s];n[s]=n[r],n[r]=o}this.perm=new Uint8Array(512);for(let s=0;s<512;s++)this.perm[s]=n[s&255]}noise(t,e){const n=this.perm,s=(t+e)*_0,r=Math.floor(t+s),o=Math.floor(e+s),a=(r+o)*ds,l=t-(r-a),c=e-(o-a),h=l>c?1:0,u=l>c?0:1,d=l-h+ds,m=c-u+ds,g=l-1+2*ds,v=c-1+2*ds,p=r&255,f=o&255;let M=0,_=.5-l*l-c*c;if(_>0){const E=Jr[n[p+n[f]]&7];_*=_,M+=_*_*(E[0]*l+E[1]*c)}let x=.5-d*d-m*m;if(x>0){const E=Jr[n[p+h+n[f+u]]&7];x*=x,M+=x*x*(E[0]*d+E[1]*m)}let A=.5-g*g-v*v;if(A>0){const E=Jr[n[p+1+n[f+1]]&7];A*=A,M+=A*A*(E[0]*g+E[1]*v)}return 70*M}fbm(t,e,n=4,s=2,r=.5,o=1){let a=1,l=0,c=0;for(let h=0;h<n;h++)l+=a*this.noise(t*o,e*o),c+=a,a*=r,o*=s;return l/c}ridged(t,e,n=4,s=1){let r=1,o=0,a=0;for(let l=0;l<n;l++){const c=1-Math.abs(this.noise(t*s,e*s));o+=r*c*c,a+=r,r*=.5,s*=2.05}return o/a}}const nn=64;class xs{segs=[];hash=new Map;cellSize=nn;static key(t,e){return(t&65535)*65536+(e&65535)}addPolyline(t){const e=t.pts.length/3;let n=0;const s=[];for(let r=0;r<e-1;r++){const o=t.pts[r*3],a=t.pts[r*3+1],l=t.pts[r*3+2],c=t.pts[(r+1)*3],h=t.pts[(r+1)*3+1],u=t.pts[(r+1)*3+2],d=Math.hypot(c-o,u-l);s.push({ax:o,ay:a,az:l,bx:c,by:h,bz:u,w:t.width,cum:n}),n+=d}this.addSegs(s)}addSegs(t){for(let e=0;e<t.length;e++){const n=t[e],s=this.segs.length+e,r=Math.floor(Math.min(n.ax,n.bx)/nn),o=Math.floor(Math.max(n.ax,n.bx)/nn),a=Math.floor(Math.min(n.az,n.bz)/nn),l=Math.floor(Math.max(n.az,n.bz)/nn);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++){const u=xs.key(c,h);let d=this.hash.get(u);d||(d=[],this.hash.set(u,d)),d.push(s)}}for(let e=0;e<t.length;e++)this.segs.push(t[e])}packRange(t,e){const n=Math.max(0,t),s=Math.min(this.segs.length,e),r=new Float32Array((s-n)*8);for(let o=n;o<s;o++){const a=this.segs[o],l=(o-n)*8;r[l]=a.ax,r[l+1]=a.ay,r[l+2]=a.az,r[l+3]=a.bx,r[l+4]=a.by,r[l+5]=a.bz,r[l+6]=a.w,r[l+7]=a.cum}return r}packAll(){return this.packRange(0,this.segs.length)}addPackedSegs(t){const e=[];for(let n=0;n<t.length;n+=8)e.push({ax:t[n],ay:t[n+1],az:t[n+2],bx:t[n+3],by:t[n+4],bz:t[n+5],w:t[n+6],cum:t[n+7]});this.addSegs(e)}query(t,e){const n=Math.floor(t/nn),s=Math.floor(e/nn);let r=1/0,o=0,a=0,l=-1,c=0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){const d=this.hash.get(xs.key(n+h,s+u));if(d)for(let m=0;m<d.length;m++){const g=d[m],v=this.segs[g],p=v.bx-v.ax,f=v.bz-v.az,M=p*p+f*f;let _=M>0?((t-v.ax)*p+(e-v.az)*f)/M:0;_=rt(_,0,1);const x=v.ax+p*_,A=v.az+f*_,E=Math.hypot(t-x,e-A);E<r&&(r=E,o=v.ay+(v.by-v.ay)*_,a=_,l=g,c=v.cum+Math.sqrt(M)*_)}}return[r,o,a,l,c]}headingNear(t,e){const[,,,n]=this.query(t,e);if(n<0)return 0;const s=this.segs[n];return Math.atan2(s.bz-s.az,s.bx-s.ax)}collectNear(t,e,n,s){const r=new Set,o=Math.floor((t-n)/nn),a=Math.floor((t+n)/nn),l=Math.floor((e-n)/nn),c=Math.floor((e+n)/nn);for(let h=o;h<=a;h++)for(let u=l;u<=c;u++){const d=this.hash.get(xs.key(h,u));if(d)for(const m of d){if(r.has(m))continue;r.add(m);const g=this.segs[m];Math.max(g.ax,g.bx)<t-n||Math.min(g.ax,g.bx)>t+n||Math.max(g.az,g.bz)<e-n||Math.min(g.az,g.bz)>e+n||s.push(g.ax,g.ay,g.az,g.bx,g.by,g.bz,g.w,g.cum)}}}}const Ne=7,Gl=.42,M0=.1,b0=.045,js=.034,S0=1.5,y0=.5,w0=.25,Qr=1300,to=150;class E0{constructor(t,e,n=.35){this.seed=t,this.terrain=e,this.baseHeading=n,this.nA=new on(t+401),this.nB=new on(t+402),this.nC=new on(t+403),this.px.push(0);const s=e(0,0);this.py.push(s),this.emaY=s,this.pz.push(0),this.hd.push(this.baseHeading)}px=[];py=[];pz=[];hd=[];emaY=0;nA;nB;nC;hpCache=new Map;flushed=0;get nodeCount(){return this.px.length}get length(){return(this.px.length-1)*Ne}hairpinSlot(t){let e=this.hpCache.get(t);return e===void 0&&(e=Rn(t,17,this.seed)<.42?{s:t*Qr+Rn(t,29,this.seed)*(Qr-to),dir:Rn(t,43,this.seed)<.5?-1:1,amp:1.9+Rn(t,61,this.seed)*.7}:null,this.hpCache.set(t,e)),e}headingFn(t){let e=this.baseHeading+this.nB.fbm(t*33e-5,3.7,3,2,.5)*S0+this.nA.fbm(t*.0011,9.2,3,2,.5)*y0+this.nC.fbm(t*.0031,21.4,2,2,.5)*w0;const n=Math.floor(t/Qr);for(const s of[n,n+1]){const r=this.hairpinSlot(s);if(r&&t>=r.s&&t<=r.s+to){const o=(t-r.s)/to;e+=r.dir*r.amp*(1-Math.cos(2*Math.PI*o))/2}}return e}curvAt(t){return rt(eo(this.headingFn(t)-this.headingFn(t-Ne)),-js*Ne,js*Ne)/Ne}ensure(t){for(;this.length<t;)this.grow()}grow(){const t=this.px.length,e=(t-1)*Ne,n=rt(eo(this.headingFn(e)-this.hd[t-1]),-js*Ne,js*Ne),s=this.hd[t-1]+n,r=this.px[t-1]+Math.cos(s)*Ne,o=this.pz[t-1]+Math.sin(s)*Ne,a=this.terrain(r,o);this.emaY+=(a-this.emaY)*b0;const l=rt((this.emaY-this.py[t-1])*M0,-Gl,Gl);this.px.push(r),this.py.push(this.py[t-1]+l),this.pz.push(o),this.hd.push(s)}packedNew(){const t=this.px.length;if(t-1<=this.flushed)return null;const e=this.flushed,n=t-1-e,s=new Float32Array(n*8);for(let r=e;r<t-1;r++){const o=(r-e)*8;s[o]=this.px[r],s[o+1]=this.py[r],s[o+2]=this.pz[r],s[o+3]=this.px[r+1],s[o+4]=this.py[r+1],s[o+5]=this.pz[r+1],s[o+6]=12.8,s[o+7]=r*Ne}return this.flushed=t-1,s}pointAt(t){const e=rt(t/Ne,0,this.px.length-1.0001),n=Math.floor(e),s=e-n,r=this.px[n]+(this.px[n+1]-this.px[n])*s,o=this.py[n]+(this.py[n+1]-this.py[n])*s,a=this.pz[n]+(this.pz[n+1]-this.pz[n])*s,l=this.hd[n]+eo(this.hd[n+1]-this.hd[n])*s;return{x:r,y:o,z:a,heading:l}}curvMaxAhead(t,e){let n=0;const s=Math.min(t+e,this.length);for(let r=8;r<=e;r+=12){const o=t+r;if(o>s)break;n=Math.max(n,Math.abs(this.curvAt(o)))}return n}minDistGlobal(t,e,n=4){let s=1/0;for(let r=0;r<this.px.length;r+=n){const o=t-this.px[r],a=e-this.pz[r],l=o*o+a*a;l<s&&(s=l)}return Math.sqrt(s)}nearest(t,e,n=0){const s=this.px.length;let r=0,o=1/0;const a=(g,v,p=1)=>{for(let f=Math.max(0,g);f<=Math.min(s-1,v);f+=p){const M=t-this.px[f],_=e-this.pz[f],x=M*M+_*_;x<o&&(o=x,r=f)}};a(n-90,n+90),o>676&&s>8&&(o=1/0,a(0,s-1,8),a(r-8,r+8));let l=Math.max(0,Math.min(r,s-2)),c=0,h=1/0,u=0,d=0,m=0;for(const g of[r-1,r]){if(g<0||g>=s-1)continue;const v=this.px[g],p=this.pz[g],f=this.px[g+1]-v,M=this.pz[g+1]-p,_=f*f+M*M||1,x=rt(((t-v)*f+(e-p)*M)/_,0,1),A=v+f*x,E=p+M*x,T=Math.hypot(t-A,e-E);T<h&&(h=T,l=g,c=x,u=A,m=E,d=this.py[g]+(this.py[g+1]-this.py[g])*x)}return{i:l,t:c,x:u,y:d,z:m,dist:h,s:l*Ne+c*Ne,heading:this.hd[l]}}}function eo(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}const Le=[{kind:"skidpad",name:"skidpad",x:220,z:1050,r:175,hw:0,hh:0,rot:0,elev:0,label:"SKIDPAD"},{kind:"gymkhana",name:"gymkhana",x:-1150,z:1750,r:150,hw:0,hh:0,rot:0,elev:0,label:"GYMKHANA"},{kind:"airport",name:"airport",x:-2600,z:-1500,r:0,hw:620,hh:75,rot:.35,elev:0,label:"AIRPORT STRIP"},{kind:"circuit",name:"circuit",x:1500,z:-2400,r:640,hw:0,hh:0,rot:0,elev:0,label:"DRIFT CIRCUIT"},{kind:"figure8",name:"figure8",x:3400,z:900,r:300,hw:0,hh:0,rot:0,elev:0,label:"FIGURE-8"}],T0=[{idx:0,s:900,lat:260},{idx:1,s:2200,lat:-240},{idx:2,s:3800,lat:270},{idx:3,s:5600,lat:-830},{idx:4,s:7400,lat:570}],A0=3200;function C0(i){for(const t of T0){const e=Le[t.idx],s=(e.kind==="airport"?e.hh:e.r*(e.kind==="circuit"?1.22:1))+(e.kind==="circuit"||e.kind==="figure8"?55:95);let r=t.s,o=0,a=0,l=0;for(let c=0;c<90;c++){i.ensure(r+A0);const h=i.pointAt(r),u=-Math.sin(h.heading),d=Math.cos(h.heading),m=h.x+u*t.lat,g=h.z+d*t.lat;if(o=m,a=g,l=h.heading,i.minDistGlobal(m,g,3)>=s)break;r+=170}e.x=o,e.z=a,e.kind==="airport"&&(e.rot=l)}}function R0(i,t,e){switch(i.kind){case"skidpad":case"gymkhana":return Math.hypot(t-i.x,e-i.z)-i.r;case"airport":{const n=t-i.x,s=e-i.z,r=Math.cos(-i.rot),o=Math.sin(-i.rot),a=n*r-s*o,l=n*o+s*r,c=Math.max(Math.abs(a)-i.hw,0),h=Math.max(Math.abs(l)-i.hh,0);return Math.hypot(c,h)}case"circuit":case"figure8":return 1/0}}function Hl(i,t,e,n,s,r,o){const a=e.length,l=[];for(let u=0;u<a;u++){const d=e[(u-1+a)%a],m=e[u],g=e[(u+1)%a],v=e[(u+2)%a],p=14;for(let f=0;f<p;f++){const M=f/p,_=M*M,x=_*M,A=.5*(2*m[0]+(-d[0]+g[0])*M+(2*d[0]-5*m[0]+4*g[0]-v[0])*_+(-d[0]+3*m[0]-3*g[0]+v[0])*x),E=.5*(2*m[1]+(-d[1]+g[1])*M+(2*d[1]-5*m[1]+4*g[1]-v[1])*_+(-d[1]+3*m[1]-3*g[1]+v[1])*x);l.push(A,n(A,E),E)}}const c={pts:new Float32Array(l),width:s,kind:r},h=c.pts.length/3;for(let u=0;u<3;u++){const d=new Float32Array(h);for(let m=0;m<h;m++){let g=0;for(let v=-2;v<=2;v++)g+=c.pts[(m+v+h)%h*3+1];d[m]=g/5}for(let m=0;m<h;m++)c.pts[m*3+1]=d[m]}return c}function P0(i,t,e=55){for(const n of Le){if(n.kind==="circuit"||n.kind==="figure8")continue;let s=0,r=0;for(let o=0;o<12;o++){const a=o/12*He,l=n.kind==="airport"?n.hw*.6:n.r*.55;s+=t(n.x+Math.cos(a)*l,n.z+Math.sin(a)*l),r++}n.elev=s/r}{const n=Le[3],s=bs(e+3),r=[];for(let o=0;o<14;o++){const a=o/14*He,l=n.r*(.72+s()*.5);r.push([n.x+Math.cos(a)*l,n.z+Math.sin(a)*l*.82])}i.addPolyline(Hl(n.x,n.z,r,t,13,2))}{const n=Le[4],s=(r,o,a)=>{const l=[];for(let c=0;c<10;c++){const h=c/10*He;l.push([n.x+r+Math.cos(h)*n.r,n.z+o+Math.sin(h)*n.r*.9])}i.addPolyline(Hl(n.x+r,n.z+o,l,t,12,4))};s(-n.r*.62,0),s(n.r*.62,0)}{const n=Le[2],s=Math.cos(n.rot),r=Math.sin(n.rot),o=n.hw,a=n.x-s*o,l=n.z-r*o,c=n.x+s*o,h=n.z+r*o,u=new Float32Array(6);u[0]=a,u[1]=n.elev,u[2]=l,u[3]=c,u[4]=n.elev,u[5]=h,i.addPolyline({pts:u,width:n.hh*2,kind:3})}}function L0(i=91){const t=[],e=[],n=bs(i),s=Le[1];{for(let r=0;r<7;r++){const o=s.x-110+r*26,a=r%2===0?-1:1;t.push(o,s.z+a*16)}for(const[r,o,a]of[[52,-34,34],[-48,40,30]])for(let l=0;l<12;l++){const c=l/12*He;t.push(s.x+r+Math.cos(c)*a,s.z+o+Math.sin(c)*a)}for(let r=0;r<4;r++){const o=r/4*He+.4;t.push(s.x-30+Math.cos(o)*22,s.z-90+Math.sin(o)*22)}for(let r=0;r<18;r++)t.push(s.x+(n()-.5)*240,s.z+(n()-.5)*240)}{const r=Le[3],o=[],a=bs(i+7);for(let l=0;l<14;l++){const c=l/14*He,h=r.r*(.72+a()*.5);o.push([r.x+Math.cos(c)*h,r.z+Math.sin(c)*h*.82])}for(let l=0;l<o.length;l++){const c=o[l],h=o[(l+1)%o.length],u=h[0]-c[0],d=h[1]-c[1],m=Math.hypot(u,d),g=Math.ceil(m/11),v=Math.atan2(d,u);for(let p=0;p<g;p++){const f=p/g,M=c[0]+u*f,_=c[1]+d*f,x=M-Math.sin(v)*8.5,A=_+Math.cos(v)*8.5;e.push(x,A,v);const E=M+Math.sin(v)*8.5,T=_-Math.cos(v)*8.5;e.push(E,T,v),p===0&&t.push(M,_)}}}return{cones:new Float32Array(t),barriers:new Float32Array(e)}}function D0(i,t,e){let n=0,s=0;for(const r of Le){if(r.kind==="circuit"||r.kind==="figure8")continue;const o=R0(r,i,t),a=1-ke(0,55,o);a>n&&(n=a,s=r.elev)}return[n,s]}const Xc=0,qc=1,Qo=2,ar=3,I0=6.4;function Nt(i){return i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4)}function U0(i=77){const t=new on(i),e=new on(i+500),n=new on(i+900),s=new on(i+1300);return(r,o)=>{const a=t.fbm(r*.0011+3.7,o*.0011-1.2,2,2,.5)*55,l=e.fbm(r*.0011-8.1,o*.0011+4.4,2,2,.5)*55,c=r+a,h=o+l,u=t.fbm(c*85e-5,h*85e-5,4,2.1,.5)*10,d=n.fbm(c*26e-5,h*26e-5,3,2,.5)*13,m=s.fbm(c*.0031,h*.0031,3,2.05,.5)*3.2,g=e.fbm(c*.006,h*.006,2,2,.5)*1.2,v=ke(.3,.72,n.fbm(r*9e-5,o*9e-5,2,2,.5)*.5+.5),p=e.ridged(c*48e-5,h*48e-5,3)*34*v;let f=u+d+m+g+p;const M=ke(.62,.8,s.fbm(r*16e-5+7.7,o*16e-5-3.1,2,2,.5)*.5+.5);if(M>.001){const E=Math.floor(f/6)*6,T=ke(.22,.62,f-E);f=Bt(f,E+T*6,M*.5)}const _=ke(.6,.82,e.fbm(r*19e-5-4.2,o*19e-5+8.8,2,2,.5)*.5+.5);_>.001&&(f-=_*ke(8,2,f)*7);const x=1-ke(4,16,f);return f-=f*x*.35,f}}class N0{terrain;net;path;constructor(t=77){this.terrain=U0(t),this.path=new E0(t,this.terrain),this.net=new xs,this.path.ensure(16e3),C0(this.path);const e=this.path.packedNew();e&&this.net.addPackedSegs(e)}ground(t,e,n){const s=this.terrain(t,e),[r,o,,,a]=this.net.query(t,e),l=I0,c=r===1/0?0:1-ke(l-.35,l+1.35,r);let h=0;if(r!==1/0){const v=Math.abs(s-o),p=l-.35,f=p+Math.min(52,Math.max(5,v*2.4));h=r<=p?1:r>=f?0:(f-r)/(f-p)}const[u,d]=D0(t,e,this.terrain),m=u*(1-h);let g=s;g=Bt(g,o,h),g=Bt(g,d,m),n.h=g,n.roadW=c,n.lotW=m,n.roadDist=r===1/0?99:r,n.roadPhase=a,c>.55?n.surf=Xc:m>.55?n.surf=qc:c>.02||m>.02||h>.5?n.surf=Qo:n.surf=g>52?Qo:ar}colorAt(t,e,n,s,r,o){Yc(t,e,n,s,r,o)}zonesData(){const t=new Float32Array(Le.length*8);return Le.forEach((e,n)=>{const s=["skidpad","gymkhana","airport","circuit","figure8"].indexOf(e.kind);t[n*8]=s,t[n*8+1]=e.x,t[n*8+2]=e.z,t[n*8+3]=e.r,t[n*8+4]=e.hw,t[n*8+5]=e.hh,t[n*8+6]=e.rot,t[n*8+7]=e.elev}),t}spawnPoint(){const t=this.path.pointAt(90);return{x:t.x,y:t.y+.5,z:t.z,heading:t.heading}}}const F0=new on(311),k0=new on(312),no=new on(313);function ta(i,t){return rt(ke(.55,.95,t)+ke(58,90,i),0,1)}function ea(i){return ke(105,135,i)}function vs(i,t){const e=F0.fbm(i*.0031,t*.0031,2,2,.5),n=k0.fbm(i*.011,t*.011,2,2,.5);return rt(.55+e*.5+n*.16,0,1)}function Yc(i,t,e,n,s,r){const o=Rn(Math.floor(i*.5),Math.floor(t*.5),7)*.02-.01;if(s.surf===Xc){const p=Rn(Math.floor(i*.09),Math.floor(t*.09),41)*.05,f=s.roadDist??99,M=Math.max(0,1-Math.abs(f-1.55)/.95)*.045,_=.24+p+o*.3-M;r.r=Nt(_*1.09),r.g=Nt(_*1),r.b=Nt(_*.88);return}if(s.surf===qc){const f=.26+Rn(Math.floor(i*.09),Math.floor(t*.09),41)*.05+o*.3;r.r=Nt(f*1.08),r.g=Nt(f*1),r.b=Nt(f*.9);return}if(s.surf===Qo){const p=s.roadW??0,f=no.fbm(i*.09,t*.09,2,2,.5)*.5+.5;if(!(p>.02||(s.lotW??0)>.02||(s.roadDist??99)<12)){const _=ta(e,n),x=vs(i,t);let A=Bt(.345,.27,x),E=Bt(.372,.415,x),T=Bt(.168,.155,x);const R=no.fbm(i*.021,t*.021,2,2,.5),S=ke(.05,.55,R)*.4;A=Bt(A,.4,S),E=Bt(E,.382,S),T=Bt(T,.208,S),A=Bt(A,.42+o,_),E=Bt(E,.405+o,_),T=Bt(T,.375+o*.6,_);const b=ea(e);r.r=Nt(rt(Bt(A,.92,b),0,1)),r.g=Nt(rt(Bt(E,.94,b),0,1)),r.b=Nt(rt(Bt(T,.97,b),0,1));return}if(p>.02){const _=rt((p-.02)*2.2,0,1),x=.4+f*.07,A=.335+f*.06,E=.225;r.r=Nt(rt(Bt(x,.3,_)+o*.3,0,1)),r.g=Nt(rt(Bt(A,.275,_)+o*.3,0,1)),r.b=Nt(rt(Bt(E,.225,_)+o*.3,0,1));return}r.r=Nt(rt(.4+f*.08+o,0,1)),r.g=Nt(rt(.335+f*.07+o,0,1)),r.b=Nt(rt(.225+o*.5,0,1));return}const a=vs(i,t);let l=Bt(.335,.235,a),c=Bt(.395,.43,a),h=Bt(.165,.14,a);const u=no.fbm(i*.021,t*.021,2,2,.5),d=ke(.08,.5,u)*(.62-a*.3);d>0&&(l=Bt(l,.41,d),c=Bt(c,.392,d),h=Bt(h,.205,d)),l+=o*.3,c+=o*.24,h+=o*.18;const m=s.roadDist??99;if(m<17){const p=(1-ke(9,17,m))*.5;l=Bt(l,.385,p),c=Bt(c,.345,p),h=Bt(h,.215,p)}const g=ta(e,n);l=Bt(l,.42+o,g),c=Bt(c,.4+o,g),h=Bt(h,.36+o*.6,g);const v=ea(e);r.r=Nt(rt(Bt(l,.92,v),0,1)),r.g=Nt(rt(Bt(c,.94,v),0,1)),r.b=Nt(rt(Bt(h,.97,v),0,1))}const Ke=128;function O0(i,t,e,n){const s=n+1,r=Ke,o=t*r,a=e*r,l=r/n,c=new Float32Array(s*s),h=new Uint8Array(s*s),u=new Float32Array(s*s),d=new Float32Array(s*s),m=new Float32Array(s*s),g={h:0,surf:0,roadW:0,lotW:0,roadDist:0,roadPhase:0};for(let L=0;L<s;L++)for(let Y=0;Y<s;Y++){const z=o+Y*l,et=a+L*l;i.ground(z,et,g);const nt=L*s+Y;c[nt]=g.h,h[nt]=g.surf,u[nt]=g.roadDist??99,d[nt]=g.roadPhase??0,m[nt]=g.roadW??0}const v={r:0,g:0,b:0},p={h:0,surf:0,roadW:0,lotW:0,roadDist:0,roadPhase:0},f=s*s+(s*4-4),M=new Float32Array(f*3),_=new Float32Array(f*3),x=new Float32Array(f),A=new Float32Array(f);for(let L=0;L<s;L++)for(let Y=0;Y<s;Y++){const z=L*s+Y,et=o+Y*l,nt=a+L*l,dt=c[z],Pt=c[L*s+Math.min(Y+1,s-1)],Yt=c[L*s+Math.max(Y-1,0)],X=c[Math.min(L+1,s-1)*s+Y],it=c[Math.max(L-1,0)*s+Y],gt=Math.min(1,(Math.abs(Pt-Yt)+Math.abs(X-it))/(2*l)/1.2);p.h=dt,p.surf=h[z],p.roadDist=u[z],p.roadPhase=d[z],p.roadW=m[z],i.colorAt(et,nt,dt,gt,p,v),M[z*3]=et,M[z*3+1]=dt,M[z*3+2]=nt,_[z*3]=v.r,_[z*3+1]=v.g,_[z*3+2]=v.b,x[z]=h[z],A[z]=Math.min(1,ta(dt,gt)+ea(dt))}const E=n*n,T=n*4,R=new Uint32Array(E*6+T*6);let S=0;for(let L=0;L<n;L++)for(let Y=0;Y<n;Y++){const z=L*s+Y,et=z+1,nt=z+s,dt=nt+1;R[S++]=z,R[S++]=nt,R[S++]=et,R[S++]=et,R[S++]=nt,R[S++]=dt}const b=s*s,P=9;let I=b;const U=(L,Y)=>{const z=(Y*s+L)*3,et=I;M[I*3]=M[z],M[I*3+1]=M[z+1]-P,M[I*3+2]=M[z+2],_[I*3]=_[z]*.72,_[I*3+1]=_[z+1]*.72,_[I*3+2]=_[z+2]*.72;const nt=Y*s+L;return x[I]=x[nt],A[I]=A[nt],I++,et},B=[];for(let L=0;L<s;L++)B.push([L,0]);for(let L=1;L<s;L++)B.push([s-1,L]);for(let L=s-2;L>=0;L--)B.push([L,s-1]);for(let L=s-2;L>=1;L--)B.push([0,L]);const K=new Array(B.length);for(let L=0;L<B.length;L++)K[L]=U(B[L][0],B[L][1]);for(let L=0;L<B.length;L++){const Y=(L+1)%B.length,z=K[L],et=K[Y],nt=B[L][1]*s+B[L][0],dt=B[Y][1]*s+B[Y][0];R[S++]=nt,R[S++]=z,R[S++]=dt,R[S++]=dt,R[S++]=z,R[S++]=et}return{positions:M,colors:_,surfs:x,rocks:A,indices:R}}const z0=`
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
`,B0=`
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
  } else if (vSurf < 1.5) {     // lot slab: large patched concrete feel
    n1 = tdFbm(tp * 0.33, TD_OCT - 1);
    n2 = tdNoise(tp * 5.0) * hf;
    diffuseColor.rgb *= 0.9 + 0.15 * n1 + 0.08 * (n2 - 0.5);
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
`;function Kc(i){let t;i===0?t=new gn({vertexColors:!0,side:Ve}):i===1?t=new Vn({vertexColors:!0,side:Ve}):t=new Tn({vertexColors:!0,roughness:.94,metalness:.02,side:Ve});const e=i===0?2:i===1?3:4;return t.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
#define TD_OCT ${e}
${z0}`).replace("#include <color_fragment>",`#include <color_fragment>
${B0}`)},t.customProgramCacheKey=()=>"wd-terrain-"+i,t}class G0{constructor(t){this.world=t,this.material=Kc(1),this.initWorker()}group=new $e;material;chunks=new Map;pending=new Map;queue=[];worker=null;workerReady=!1;gs={h:0,surf:0,roadW:0,lotW:0};lastCarKey="";lastLod=1;requestId=0;workerFailed=!1;roadHint=0;zoneKeep=Le.map(t=>[t.x,t.z,Math.max(t.r,t.hw,t.hh)+150]);chunksLive=0;queueLen=0;initWorker(){try{const t=new Worker(new URL(""+new URL("worker-niKGt0sE.js",import.meta.url).href,import.meta.url),{type:"module"});t.onmessage=e=>{const n=e.data;if(n.type==="ready"){this.workerReady=!0;return}n.type==="geo"&&this.onGeo(n.cx,n.cz,n.segs,n.rid,n.geo)},t.onerror=()=>{this.workerFailed=!0},t.postMessage({type:"init",zones:this.world.zonesData(),seed:77,segs:this.world.net.packAll()}),this.worker=t}catch{this.workerFailed=!0}}pushRoads(t){!this.worker||this.workerFailed||this.worker.postMessage({type:"roads",segs:t},[t.buffer])}key(t,e){return t+","+e}segsFor(t,e){return t<150?44:t>620?Math.max(8,zl[e]>>1):zl[e]}visible(t,e,n,s,r,o,a,l,c){const h=t*Ke+Ke/2,u=e*Ke+Ke/2;if(Math.hypot(h-n,u-s)<=420)return!0;for(const[f,M,_]of this.zoneKeep){const x=h-f,A=u-M;if(x*x+A*A<(_+Ke)*(_+Ke))return!0}const m=h-r,g=u-o,v=m*a+g*l;return!(v>c*1.04||v<-Math.min(480,c*.55)||Math.abs(m*-l+g*a)>Math.min(c*.85,700))}update(t,e,n,s){const r=Math.floor(t/Ke),o=Math.floor(e/Ke),a=this.lastCarKey?parseInt(this.lastCarKey.split(",")[0]):NaN,l=this.lastCarKey?parseInt(this.lastCarKey.split(",")[1]):NaN,c=r!==a||o!==l;this.lastCarKey=this.key(r,o);const h=s!==this.lastLod;this.lastLod=s;const u=Math.ceil((n+120)/Ke),d=this.world.path.nearest(t,e,this.roadHint);this.roadHint=d.i;const m=Math.cos(d.heading),g=Math.sin(d.heading),v=new Map;if(c||h||this.queue.length===0){for(let p=-u;p<=u;p++)for(let f=-u;f<=u;f++){const M=r+p,_=o+f,x=Math.hypot(p,f)*Ke;x>n+140||this.visible(M,_,t,e,d.x,d.z,m,g,n)&&v.set(this.key(M,_),this.segsFor(x,s))}for(const[p,f]of this.chunks)v.has(p)||this.disposeEntry(p,f);this.queue.length=0;for(const[p,f]of v){const M=this.chunks.get(p),_=this.pending.get(p);if(M&&M.segs===f||_!==void 0)continue;const[x,A]=p.split(",").map(Number),E=Math.hypot(x-r,A-o)*Ke;this.queue.push({key:p,cx:x,cz:A,segs:f,dist:E})}this.queue.sort((p,f)=>p.dist-f.dist)}if(this.queueLen=this.queue.length,!this.workerReady||this.workerFailed){const p=performance.now();for(;this.queue.length>0&&performance.now()-p<6;){const f=this.queue.shift();this.meshMainThread(f.key,f.cx,f.cz,f.segs)}}else if(this.queue.length>0){let p=this.pending.size;for(;this.queue.length>0&&p<5;){const f=this.queue.shift(),M=++this.requestId;this.pending.set(f.key,M),this.worker.postMessage({type:"chunk",cx:f.cx,cz:f.cz,segs:f.segs,rid:M}),p++}}}onGeo(t,e,n,s,r){const o=this.key(t,e);if(this.pending.get(o)!==s){this.pending.delete(o);return}this.pending.delete(o),this.install(o,t,e,n,r.positions,r.colors,r.surfs,r.rocks,r.indices)}meshMainThread(t,e,n,s){const r=O0({ground:(o,a,l)=>this.world.ground(o,a,l),colorAt:(o,a,l,c,h,u)=>Yc(o,a,l,c,h,u)},e,n,s);this.install(t,e,n,s,r.positions,r.colors,r.surfs,r.rocks,r.indices)}install(t,e,n,s,r,o,a,l,c){const h=this.chunks.get(t);h&&this.disposeEntry(t,h);const u=new be;u.setAttribute("position",new le(r,3)),u.setAttribute("color",new le(o,3)),u.setAttribute("aSurf",new le(a,1)),u.setAttribute("aRock",new le(l,1)),u.setIndex(new le(c,1)),u.computeVertexNormals(),u.computeBoundingSphere();const d=new ae(u,this.material);d.matrixAutoUpdate=!1,d.updateMatrix(),d.frustumCulled=!0,this.group.add(d),this.chunks.set(t,{mesh:d,segs:s}),this.chunksLive=this.chunks.size}disposeEntry(t,e){this.group.remove(e.mesh),e.mesh.geometry.dispose(),this.chunks.delete(t),this.chunksLive=this.chunks.size}setMaterial(t){const e=this.material;this.material=t;for(const[,n]of this.chunks)n.mesh.material=t;e!==t&&"dispose"in e&&e.dispose()}keys(){return[...this.chunks.keys()]}}const Vl=.55,H0=.17,V0=.3,Wl=.09,W0=8;function Xl(i,t,e,n,s,r,o,a,l,c,h,u){const d=Math.hypot(s-e,r-n),m=Math.max(1,Math.ceil(d/W0));let g=e,v=n,p=t(e,n)+Wl;for(let f=1;f<=m;f++){const M=f/m,_=e+(s-e)*M,x=n+(r-n)*M,A=t(_,x)+Wl,E=i.positions.length/3;i.positions.push(g+o*l,p,v+a*l,g-o*l,p,v-a*l,_+o*l,A,x+a*l,_-o*l,A,x-a*l);for(let T=0;T<4;T++)i.colors.push(c,h,u);i.indices.push(E,E+1,E+2,E+2,E+1,E+3),g=_,v=x,p=A}}class X0{constructor(t,e){this.net=t,this.ground=e,this.mat=new gn({vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,side:Ve,fog:!0}),this.group.renderOrder=1}group=new $e;meshes=new Map;queue=[];queued=new Set;mat;segsBuf=[];update(t){const e=new Set(t);for(const[n,s]of this.meshes)e.has(n)||(this.group.remove(s),s.geometry.dispose(),this.meshes.delete(n));for(const n of t)!this.meshes.has(n)&&!this.queued.has(n)&&(this.queued.add(n),this.queue.push(n));if(this.queue.length>0){const n=this.queue.shift();if(this.queued.delete(n),e.has(n)&&!this.meshes.has(n)){const[s,r]=n.split(",").map(Number);this.build(s,r,n)}}}clear(){for(const[,t]of this.meshes)this.group.remove(t),t.geometry.dispose();this.meshes.clear(),this.queue.length=0,this.queued.clear()}build(t,e,n){const r=t*128,o=e*128;this.segsBuf.length=0,this.net.collectNear(r+128/2,o+128/2,128*.78,this.segsBuf);const a={positions:[],colors:[],indices:[]},l=this.segsBuf.length/8,c=new Uint8Array(l);for(let d=0;d<l;d++){const m=d*8,g=this.segsBuf[m],v=this.segsBuf[m+2],p=this.segsBuf[m+3],f=this.segsBuf[m+5],M=this.segsBuf[m+6],_=(g+p)/2,x=(v+f)/2,A=Math.hypot(p-g,f-v)||1,E=(p-g)/A,T=(f-v)/A;for(let R=0;R<l&&!c[d];R++){if(R===d)continue;const S=R*8,b=this.segsBuf[S],P=this.segsBuf[S+2],I=this.segsBuf[S+3]-b,U=this.segsBuf[S+5]-P,B=this.segsBuf[S+6],K=I*I+U*U||1;let L=((_-b)*I+(x-P)*U)/K;L=L<0?0:L>1?1:L;const Y=b+I*L,z=P+U*L;if(Math.hypot(_-Y,x-z)>2.4)continue;const et=Math.sqrt(K)||1;if(!(Math.abs(E*(I/et)+T*(U/et))<.75)){if(B>M+.01)c[d]=1;else if(Math.abs(B-M)<=.01){const nt=this.segsBuf[S+5],dt=this.segsBuf[S+3];(nt<v||nt===v&&dt<g)&&(c[d]=1)}}}}for(let d=0;d<l;d++){const m=d*8,g=this.segsBuf[m];this.segsBuf[m+1];const v=this.segsBuf[m+2],p=this.segsBuf[m+3];this.segsBuf[m+4];const f=this.segsBuf[m+5],M=this.segsBuf[m+6],_=this.segsBuf[m+7];let x=p-g,A=f-v;const E=Math.hypot(x,A);if(E<1||c[d])continue;x/=E,A/=E;const T=-A,R=x,S=Math.min(5,M/2-.45);for(const U of[1,-1]){const B=T*(S-Vl)*U,K=R*(S-Vl)*U,L=g+B,Y=v+K,z=p+B,et=f+K;ql(L,Y,z,et,r,o,128)&&Xl(a,this.ground,L,Y,z,et,T,R,H0/2,Nt(.88),Nt(.82),Nt(.66))}const b=M>=10.5?12:9,P=M>=10.5?6:4.5;let I=Math.ceil(_/b)*b-_;for(;I<E;){const U=Math.min(I+P,E);if(U-I>.4){const B=g+x*I,K=v+A*I,L=g+x*U,Y=v+A*U;ql(B,K,L,Y,r,o,128)&&Xl(a,this.ground,B,K,L,Y,T,R,V0/2,Nt(.98),Nt(.58),Nt(.1))}I+=b}}if(a.positions.length===0)return;const h=new be;h.setAttribute("position",new ue(a.positions,3)),h.setAttribute("color",new ue(a.colors,3)),h.setIndex(a.indices),h.computeBoundingSphere();const u=new ae(h,this.mat);u.matrixAutoUpdate=!1,u.updateMatrix(),u.frustumCulled=!0,this.meshes.set(n,u),this.group.add(u)}}function ql(i,t,e,n,s,r,o){const l=Math.min(i,e)<s+o+4&&Math.max(i,e)>s-4,c=Math.min(t,n)<r+o+4&&Math.max(t,n)>r-4;return l&&c}function xr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new be;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const m=i[d].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Yl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const m=[];for(let v=0;v<o[h].length;++v)m.push(o[h][v][d]);const g=Yl(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Yl(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new le(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,m=h.count;d<m;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const q0=new on(771);function Y0(){const i=new Yn(.22,.32,2.6,5);i.translate(0,1.3,0);const t=new qi(2.6,4.2,6);t.translate(0,3.8,0);const e=new qi(1.9,3.4,6);e.translate(0,5.6,0);const n=xr([i,t,e]),s=n.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position.count;for(let a=0;a<s;a++){let l=.26,c=.36,h=.17;if(a>=o){const u=a>=o+t.attributes.position.count?.78:1;l=.115*u,c=.3*u,h=.125*u}r[a*3]=Nt(l),r[a*3+1]=Nt(c),r[a*3+2]=Nt(h)}return n.setAttribute("color",new le(r,3)),n}function K0(){const i=new Yn(.16,.26,2.4,5).toNonIndexed();i.translate(0,1.2,0);const t=[],e=[{y:2.6,r:1.7,sy:.82},{y:3.5,r:1.35,sy:.78},{y:4.25,r:.92,sy:.72}];for(const a of e){const l=new Yi(a.r,0);l.scale(1,a.sy,1),l.translate(0,a.y,0),t.push(l)}const n=xr([i,...t]),s=n.attributes.position.count,r=new Float32Array(s*3),o=i.attributes.position.count;for(let a=0;a<s;a++){let l,c,h;if(a<o)l=.3,c=.245,h=.16;else{const u=a<o+t[0].attributes.position.count?0:a<o+t[0].attributes.position.count+t[1].attributes.position.count?1:2,d=[.82,1,1.12][u];l=.205*d,c=.335*d,h=.115*d}r[a*3]=Nt(l),r[a*3+1]=Nt(c),r[a*3+2]=Nt(h)}return n.setAttribute("color",new le(r,3)),n}function Z0(){const i=new Yi(.72,0);i.scale(1.25,.72,1.1),i.translate(0,.42,0);const t=new Yi(.5,0);t.scale(1.15,.7,1),t.translate(.42,.34,.28);const e=xr([i,t]),n=e.attributes.position.count,s=new Float32Array(n*3),r=i.attributes.position.count;for(let o=0;o<n;o++){const a=o<r?1:1.15;s[o*3]=Nt(.165*a),s[o*3+1]=Nt(.27*a),s[o*3+2]=Nt(.105*a)}return e.setAttribute("color",new le(s,3)),e}function j0(){const i=[];for(let s=0;s<5;s++){const r=s/5*Math.PI*2+.6,o=.34+s%3*.09,a=new qi(.055,o,3,1,!0);a.translate(0,o/2,0),a.rotateX(Math.sin(r)*.34),a.rotateZ(Math.cos(r)*.34),a.translate(Math.cos(r)*.07,0,Math.sin(r)*.07),i.push(a)}const t=xr(i),e=t.attributes.position.count,n=new Float32Array(e*3);for(let s=0;s<e;s++){const r=t.attributes.position.getY(s),o=Math.min(1,Math.max(0,r/.5));n[s*3]=Nt(Bt(.13,.36,o)),n[s*3+1]=Nt(Bt(.19,.42,o)),n[s*3+2]=Nt(Bt(.07,.14,o))}return t.setAttribute("color",new le(n,3)),t}class $0{constructor(t,e){this.world=t;const n=Y0(),s=new Vn({vertexColors:!0});this.trees=new Hn(n,s,4e3),this.trees.count=0,this.trees.frustumCulled=!0,this.trees.instanceMatrix.setUsage(Pe),this.trees.instanceColor=new li(new Float32Array(4e3*3),3),this.trees.instanceColor.setUsage(Pe);const r=K0(),o=new Vn({vertexColors:!0});this.leafTrees=new Hn(r,o,1600),this.leafTrees.count=0,this.leafTrees.frustumCulled=!0,this.leafTrees.instanceMatrix.setUsage(Pe),this.leafTrees.instanceColor=new li(new Float32Array(1600*3),3),this.leafTrees.instanceColor.setUsage(Pe);const a=Z0(),l=new Vn({vertexColors:!0});this.bushes=new Hn(a,l,800),this.bushes.count=0,this.bushes.frustumCulled=!0,this.bushes.instanceMatrix.setUsage(Pe),this.bushes.instanceColor=new li(new Float32Array(800*3),3),this.bushes.instanceColor.setUsage(Pe);const c=j0(),h=new Vn({vertexColors:!0});this.tufts=new Hn(c,h,3600),this.tufts.count=0,this.tufts.frustumCulled=!0,this.tufts.instanceMatrix.setUsage(Pe),this.tufts.instanceColor=new li(new Float32Array(3600*3),3),this.tufts.instanceColor.setUsage(Pe);const u=new Yi(1,0),d=new Vn({color:6514284,flatShading:!0});this.rocks=new Hn(u,d,900),this.rocks.count=0,this.rocks.instanceMatrix.setUsage(Pe),this.rocks.instanceColor=new li(new Float32Array(900*3),3),this.rocks.instanceColor.setUsage(Pe);const m=new qi(.32,.85,7);m.translate(0,.42,0);const g=new Vn({color:16741400});this.cones=new Hn(m,g,400);const v=L0(91);let p=0;for(let x=0;x+1<v.cones.length&&p<400;x+=2){const A=v.cones[x],E=v.cones[x+1],T=this.groundAt(A,E);isFinite(T)&&(this.m4.makeTranslation(A,T,E),this.cones.setMatrixAt(p++,this.m4))}this.cones.count=p,this.cones.instanceMatrix.needsUpdate=!0,this.cones.computeBoundingSphere();const f=new xn(2.6,.9,.35);f.translate(0,.45,0);const M=new Vn({color:15263978});this.barriers=new Hn(f,M,600);let _=0;for(let x=0;x+2<v.barriers.length&&_<600;x+=3){const A=v.barriers[x],E=v.barriers[x+1],T=v.barriers[x+2],R=this.groundAt(A,E);isFinite(R)&&(this.q.setFromAxisAngle(new N(0,1,0),-T),this.m4.compose(this.v.set(A,R,E),this.q,this.sc.set(1,1,1)),this.barriers.setMatrixAt(_++,this.m4))}this.barriers.count=_,this.barriers.instanceMatrix.needsUpdate=!0,this.barriers.computeBoundingSphere(),this.group.add(this.trees,this.leafTrees,this.bushes,this.tufts,this.rocks,this.cones,this.barriers),this.vegetation=e}group=new $e;trees;leafTrees;bushes;tufts;rocks;cones;barriers;gs={h:0,surf:0,roadW:0,lotW:0,roadDist:99};m4=new Qt;q=new pi;v=new N;sc=new N;col=new St;activeTreeCount=0;colliders=new Map;groundAt(t,e){return this.world.ground(t,e,this.gs),this.gs.h}vegetation;rb=null;rebuildAround(t,e,n){if(this.vegetation<=.01){this.trees.count=0,this.leafTrees.count=0,this.bushes.count=0,this.tufts.count=0,this.rocks.count=0,this.activeTreeCount=0,this.colliders.clear(),this.rb=null;return}const r=[...n],o=Math.floor(t/128),a=Math.floor(e/128);r.sort((l,c)=>{const[h,u]=l.split(",").map(Number),[d,m]=c.split(",").map(Number),g=Math.max(Math.abs(h-o),Math.abs(u-a)),v=Math.max(Math.abs(d-o),Math.abs(m-a));return g-v}),this.rb={keys:r,carX:t,carZ:e,idx:0,ti:0,li:0,bi2:0,tfi:0,ri:0,solids:new Map}}tick(t){const e=this.rb;if(!e)return;const n=performance.now(),s=this.vegetation,r=Math.floor(e.carX/128),o=Math.floor(e.carZ/128);let a=e.ti,l=e.li,c=e.bi2,h=e.tfi,u=e.ri;for(;e.idx<e.keys.length;){const d=e.keys[e.idx++],[m,g]=d.split(",").map(Number),v=[],p=bs(Rn(m,g,1234)*4294967295|0),M=Math.max(Math.abs(m-r),Math.abs(g-o))<=2,_=Math.round(26*s);for(let x=0;x<_;x++){const A=m*128+p()*128,E=g*128+p()*128;if(this.world.ground(A,E,this.gs),this.gs.surf!==ar)continue;const T=this.gs.roadDist??99;if(T<12.5)continue;const R=T>11.5&&T<28;if(q0.fbm(A*.0075,E*.0075,2,2,.5)<-.12&&p()<(R?.16:.52))continue;const b=vs(A,E);if(b>.56+(p()-.5)*.24&&l<this.leafTrees.instanceMatrix.count){const I=.75+p()*.75;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(A,this.gs.h-.1,E),this.q,this.sc.set(I,I*(.9+p()*.35),I)),this.leafTrees.setMatrixAt(l,this.m4);const U=1-b*.55+p()*.22;this.leafTrees.setColorAt(l,this.col.setRGB(.95+.5*U,1.08+.26*U,.78+.36*(1-U))),l++,v.push(A,E,.3*I+.12)}else if(a<this.trees.instanceMatrix.count){const I=.7+p()*.85;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(A,this.gs.h-.15,E),this.q,this.sc.set(I,I*(.85+p()*.5),I)),this.trees.setMatrixAt(a,this.m4);const U=p();this.trees.setColorAt(a,this.col.setRGB(1.05+.5*U,1.15+.28*(1-U),.95+.38*p())),a++,v.push(A,E,.3*I+.12)}if(p()<.3&&u<this.rocks.instanceMatrix.count){const I=.4+p()*1.6;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(A,this.gs.h-I*.3,E),this.q,this.sc.set(I,I*.7,I)),this.rocks.setMatrixAt(u,this.m4);const U=p();this.rocks.setColorAt(u,this.col.setRGB(.72+.26*U,.72+.24*U,.7+.2*U)),u++,v.push(A,E,.72*I+.08)}}if(M){const x=Math.round(22*s);for(let E=0;E<x;E++){const T=m*128+p()*128,R=g*128+p()*128;if(this.world.ground(T,R,this.gs),this.gs.surf!==ar||(this.gs.roadDist??99)<10)continue;if(c>=this.bushes.instanceMatrix.count)break;const S=.55+p()*.9;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(T,this.gs.h-.06,R),this.q,this.sc.set(S,S*(.8+p()*.4),S)),this.bushes.setMatrixAt(c,this.m4);const P=1-vs(T,R)*.5+p()*.2;this.bushes.setColorAt(c,this.col.setRGB(.92+.44*P,1.05+.22*P,.78+.32*(1-P))),c++}const A=Math.round(140*s);for(let E=0;E<A;E++){const T=m*128+p()*128,R=g*128+p()*128;if(this.world.ground(T,R,this.gs),this.gs.surf!==ar||(this.gs.roadDist??99)<8.5)continue;if(h>=this.tufts.instanceMatrix.count)break;const S=1.1+p()*1.5;this.q.setFromAxisAngle(this.v.set(0,1,0),p()*Math.PI*2),this.m4.compose(this.v.set(T,this.gs.h-.03,R),this.q,this.sc.set(S,S*(.8+p()*.5),S)),this.tufts.setMatrixAt(h,this.m4);const b=vs(T,R),P=p()*.18,I=Bt(.72,1.12,1-b)+P,U=Bt(.98,.96,1-b)+P*.6,B=Bt(.84,.56,1-b);this.tufts.setColorAt(h,this.col.setRGB(I,U,B)),h++}}if(e.solids.set(d,v),performance.now()-n>t&&e.idx<e.keys.length){e.ti=a,e.li=l,e.bi2=c,e.tfi=h,e.ri=u;return}}this.colliders=e.solids,this.trees.count=a,this.leafTrees.count=l,this.bushes.count=c,this.tufts.count=h,this.rocks.count=u;for(const d of[this.trees,this.leafTrees,this.bushes,this.tufts,this.rocks])d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),d.computeBoundingSphere();this.activeTreeCount=a+l,this.rb=null}collectObstacles(t,e,n,s){for(const[r,o]of this.colliders){if(o.length===0)continue;const a=Number(r.split(",")[0])*128+64,l=Number(r.split(",")[1])*128+64,c=64,h=Math.max(a-c,Math.min(t,a+c)),u=Math.max(l-c,Math.min(e,l+c)),d=t-h,m=e-u;if(!(d*d+m*m>n*n))for(let g=0;g+2<o.length;g+=3){const v=t-o[g],p=e-o[g+1],f=n+o[g+2];v*v+p*p<=f*f&&s.push(o[g],o[g+1],o[g+2])}}}}const J0={Bl:7.6,Cl:1.5,El:.92,Bs:10.5,Cs:1.65,Es:.9,mu0:1.18};function Zc(i,t,e,n){const s=t*i;return Math.sin(e*Math.atan(s-n*(s-Math.atan(s))))}function Q0(i,t){return Zc(i,t.Bl,t.Cl,t.El)}function tg(i,t){return Zc(i,t.Bs,t.Cs,t.Es)}function eg(i,t,e,n,s,r){if(e<=1){r.fx=0,r.fy=0;return}const o=Math.max(.8,1-55e-6*Math.max(0,e-3200)),a=n*e*o;let l=tg(t,s)*a,c=-Q0(i,s)*a;const h=Math.hypot(l,c);if(h>a){const u=a/h;l*=u,c*=u}r.fx=l,r.fy=c}const ng=[1,1,.66,.5],ig={tireGrip:1,springF:1,springR:1,arb:1,diffLock:.45,brakeBias:.65,steerMaxDeg:34,steerSpeedSens:.55,steerSens:1,power:1,awd:!1,autoGear:!0,assist:1},vr=9.81,ci=1350,sg=1180,na=1.22,ia=1.38,di=1.56,io=.52,Kl=.335,Ui=2.5,jc=.36,Zl=.22,rg=66e3,og=74e3,jl=24e3,so=na+ia,$c=170,ag=21,lg=vr/$c,ro=[3.42,2.19,1.56,1.19,.97,.81],$l=3.68,sa=900,lr=7600,$s=.16,cg=ci*vr*.485/2,hg=ci*vr*.515/2,Jl=[{x:na,z:di/2,front:!0,left:!0},{x:na,z:-di/2,front:!0,left:!1},{x:-ia,z:di/2*.95,front:!1,left:!0},{x:-ia,z:-.78*.95,front:!1,left:!1}];function ug(i,t,e){const n=rt(i/lr,0,1.16);let s=520*(.38+2*n-1.42*n*n);return i>lr-130&&(s*=.12),s*=.12+.88*t,s-=(1-t)*rt(i/lr,0,1)*46,Math.max(0,s)*e}const dg=[64,104,148,194,240],fg=[26,52,80,112,148],pg=[30,48,74,102,134];function mg(){const i=()=>({x:0,z:0,gh:0,surf:0,contact:!0,compression:.05,Fz:0,slipAngle:0,slipRatio:0,fx:0,fy:0,fxS:0,fyS:0,omega:0,steerAngle:0});return{x:0,z:0,y:jc,vx:0,vz:0,vy:0,yaw:0,yawRate:0,speed:0,axB:0,ayB:0,beta:0,pitch:0,roll:0,airborne:!1,gear:1,rpm:sa,shiftTimer:0,wheels:[i(),i(),i(),i()],drifting:!1,driftAngleDeg:0,engineLoad:0,offRoad:!1,gyPrev:0}}const Ni={h:0,surf:0},oo={fx:0,fy:0};function gg(i,t,e,n,s){const r=Math.cos(i.yaw),o=Math.sin(i.yaw),a=r,l=o,c=-o,h=r;i.speed=Math.hypot(i.vx,i.vz);const u=i.vx*a+i.vz*l,d=i.vx*c+i.vz*h;i.beta=Math.abs(u)>1.5?Math.atan2(d,Math.abs(u)):i.beta*Math.max(0,1-8*e),i.driftAngleDeg=he(i.driftAngleDeg,Math.abs(i.beta)*180/Math.PI,7,e),i.drifting=Math.abs(i.beta)>.13&&i.speed>7.5,i.offRoad=i.wheels[2].surf>=2&&i.wheels[3].surf>=2;const m=1-s.steerSpeedSens*rt(i.speed/55,0,1)*.7,g=s.steerMaxDeg*Math.PI/180*m,v=rt(t.steer,-1,1)*g;let p=0;s.assist>=1&&i.drifting&&(p=rt(i.beta*.5,-.45,.45)*(1-Math.abs(t.steer)*.3));const f=rt(v+p,-g,g),M=(5+3.5*(1-rt(i.speed/40,0,1)))*s.steerSens,_=he(i.wheels[0].steerAngle,f,M,e);i.wheels[0].steerAngle=_,i.wheels[1].steerAngle=_*.9,i.shiftTimer>0&&(i.shiftTimer-=e),i.shiftTimer<=0&&(t.shiftUp&&i.gear<ro.length&&i.gear>=0?(i.gear++,i.shiftTimer=$s):t.shiftDown&&i.gear>-1&&(i.gear--,i.shiftTimer=$s));const x=i.gear>=1?ro[i.gear-1]*$l:i.gear===-1?-3.1*$l:0,A=s.awd?[0,1,2,3]:[2,3];let E=0;for(const W of A)E+=i.wheels[W].omega;const T=E/A.length,R=Math.abs(T*x)*60/(2*Math.PI);i.rpm=i.gear!==0?rt(R,sa,lr+250):he(i.rpm,sa+t.throttle*4600,3.5,e);const S=i.speed*3.6;if(s.autoGear&&i.gear>=1&&i.shiftTimer<=0){const W=t.throttle>.42,Z=W?7060:4900,Q=(W?dg:fg)[i.gear-1];i.rpm>Z&&t.throttle>.14&&i.gear<ro.length&&S>Q?(i.gear++,i.shiftTimer=$s):i.rpm<2150&&i.gear>1&&S<pg[i.gear-2]&&(i.gear--,i.shiftTimer=$s)}const b=i.gear===0?0:ug(i.rpm,t.throttle,s.power)*x*.88*(i.shiftTimer>0?.35:1),P=t.clutchKick?1+.9*rt(1-i.speed/16,0,1):1,I=b*P/(s.awd?4:2),U=i.axB,B=i.ayB,K=rt(ci*U*io/so,-5600,5600),L=rt(ci*B*io/di,-5200,5200)*(1.3-.3*s.arb),Y=rt(ci*B*io/di,-5200,5200)*(.7+.3*s.arb),z=.34*i.speed*i.speed,et=[0,0,0,0];for(let W=0;W<4;W++){const Z=Jl[W];let Q=Z.front?cg:hg;Q+=Z.front?z*.42:z*.58,Q+=Z.front?-K:K;const ht=Z.front?L:Y;Q+=(Z.left?-1:1)*(ht*.72+(Z.front?jl*s.arb:jl*s.arb*.8)*B*22e-5),et[W]=Math.max(0,Q)}let nt=0,dt=0,Pt=0;const Yt=J0,X=[0,0,0,0],it=i.airborne;for(let W=0;W<4;W++){const Z=i.wheels[W],Q=Jl[W],ht=i.x+Q.x*a+Q.z*c,Dt=i.z+Q.x*l+Q.z*h;if(Z.x=ht,Z.z=Dt,n(ht,Dt,Ni),Z.gh=Ni.h,Z.surf=Ni.surf,Z.contact=!0,Ni.surf>=2){const j=.025*rt(i.speed*.09,0,1);Z.gh+=(Rn(Math.floor(ht*.55),Math.floor(Dt*.55),97)-.5)*2*j}X[W]=Z.gh;const tt=et[W];Z.Fz=it?0:tt;const ft=Q.front?rg*s.springF:og*s.springR;Z.compression=it?he(Z.compression,0,9,e):he(Z.compression,rt(tt/ft,0,Zl),26,e);const Mt=Q.x*a+Q.z*c,yt=Q.x*l+Q.z*h,pt=i.vx-i.yawRate*yt,Ft=i.vz+i.yawRate*Mt;if(it)Z.fx=0,Z.fy=0,Z.fxS=0,Z.fyS=0,Z.slipAngle=0,Z.slipRatio=0;else{const j=Q.front?Z.steerAngle:0,ut=Math.cos(j),lt=Math.sin(j),It=a*ut+c*lt,se=l*ut+h*lt,me=c*ut-a*lt,Kt=h*ut-l*lt,Se=pt*It+Ft*se,Xe=pt*me+Ft*Kt,ts=Math.abs(Se)>.8?Math.atan2(Xe,Math.abs(Se)):rt(Xe*1.8,-.7,.7),es=rt((Z.omega*Kl-Se)/Math.max(Math.abs(Se),3.2),-1.4,1.4);let cn=(ng[Ni.surf]??1)*s.tireGrip*Yt.mu0;t.handbrake&&!Q.front&&(cn*=.8),eg(ts,es,tt,cn,Yt,oo),Z.slipAngle=ts,Z.slipRatio=es,Z.fxS=he(Z.fxS,oo.fx,60,e),Z.fyS=he(Z.fyS,oo.fy,60,e),Z.fx=Z.fxS,Z.fy=Z.fyS;const xi=Z.fx*It+Z.fy*me,ns=Z.fx*se+Z.fy*Kt;nt+=xi,dt+=ns,Pt+=Mt*ns-yt*xi}const Lt=A.includes(W);let Xt=0;Lt&&i.gear!==0&&(Math.abs(pt*a+Ft*l)<.3&&t.throttle<.06&&!it||(Xt+=I)),Xt+=-Z.fx*Kl;const D=Q.front?s.brakeBias:1-s.brakeBias;let at=t.brake*2550*D*2;t.handbrake&&!Q.front&&(at+=2800),Z.omega+=Xt/Ui*e;const q=at/Ui*e;Math.abs(q)>=Math.abs(Z.omega)?Z.omega=0:Z.omega-=Math.sign(Z.omega)*q,it||(Z.omega-=Z.omega*(.05+(Ni.surf>=2?.16:0))*e),Z.omega=rt(Z.omega,-300,300)}{const W=320+s.diffLock*950,Z=i.wheels[2],Q=i.wheels[3],ht=Z.omega-Q.omega,Dt=rt(-ht*130*(.3+s.diffLock),-W,W);if(Z.omega+=Dt/Ui*e,Q.omega-=Dt/Ui*e,s.awd){const tt=i.wheels[0],ft=i.wheels[1],Mt=tt.omega-ft.omega,yt=rt(-Mt*70*(.2+s.diffLock*.4),-240,240);tt.omega+=yt/Ui*e,ft.omega-=yt/Ui*e}}const gt=.44*i.speed*i.speed;if(i.speed>.25&&(nt-=i.vx/i.speed*gt,dt-=i.vz/i.speed*gt),!it&&i.wheels[2].surf>=2&&i.wheels[3].surf>=2&&i.speed>.5){const W=240+44*i.speed;nt-=i.vx/i.speed*W,dt-=i.vz/i.speed*W}if(!it&&i.speed>.4){const W=(X[0]+X[1])*.5,Z=(X[2]+X[3])*.5,Q=(X[0]+X[2])*.5,ht=(X[1]+X[3])*.5,Dt=(W-Z)/so,tt=(ht-Q)/(di*.975),ft=Math.hypot(Dt,tt);if(ft>.62){const Mt=a*Dt+c*tt,yt=l*Dt+h*tt,pt=Math.hypot(Mt,yt)||1,Ft=Mt/pt,Lt=yt/pt,Xt=i.vx*Ft+i.vz*Lt;if(Xt>0){const D=rt((ft-.62)/.45,0,1)*Math.min(1,Xt*.35);i.vx-=Ft*Xt*D,i.vz-=Lt*Xt*D}}}s.assist>=2&&(Pt-=i.yawRate*620,Math.abs(i.beta)>.5&&(Pt-=Math.sign(i.beta)*1500*rt((Math.abs(i.beta)-.5)*4,0,1)));const ot=nt/ci,Et=dt/ci;i.vx+=ot*e,i.vz+=Et*e,(!isFinite(i.vx)||!isFinite(i.vz))&&(i.vx=0,i.vz=0),i.speed<.6&&t.brake>.4&&t.throttle<.05&&(i.vx*=Math.max(0,1-8*e),i.vz*=Math.max(0,1-8*e)),Pt-=i.yawRate*260,i.yawRate=rt(i.yawRate+Pt/sg*e,-3.6,3.6),i.x+=i.vx*e,i.z+=i.vz*e,i.yaw+=i.yawRate*e;const At=5800;Math.abs(i.x)>At&&(i.x=rt(i.x,-At,At),i.vx*=-.25),Math.abs(i.z)>At&&(i.z=rt(i.z,-At,At),i.vz*=-.25);const Gt=ot*a+Et*l,ie=ot*c+Et*h;i.axB=he(i.axB,Gt,9,e),i.ayB=he(i.ayB,ie,9,e),i.engineLoad=he(i.engineLoad,t.throttle,8,e);const Wt=(X[0]+X[1]+X[2]+X[3])/4,ce=e*(3+Math.max(0,i.speed)*.42),k=Math.min(Wt,i.gyPrev+ce);i.gyPrev=k;const Ae=k+jc+lg;i.airborne=i.y-Ae>.18;const Ht=Ae-i.y;let Vt=-vr;if(!i.airborne&&Ht>0){const W=Math.min(Ht,Zl);Vt+=W*$c-i.vy*ag}i.vy+=Vt*e,i.y+=i.vy*e;const Tt=(X[0]+X[1])/2,te=(X[2]+X[3])/2,wt=(X[0]+X[2])/2,C=(X[1]+X[3])/2,y=Math.atan2(te-Tt,so),G=Math.atan2(C-wt,di*.975),$=rt(-U*.0042,-.05,.05),J=rt(B*.0042,-.06,.06);i.pitch=he(i.pitch,rt(y,-.35,.35)+$,10,e),i.roll=he(i.roll,rt(-G,-.35,.35)+J,10,e)}function xg(){return{hint:0,steer:0}}const vg=4.2;function _g(i,t,e,n,s,r,o){const a={steer:0,throttle:0,brake:0,recapture:!1,onRoad:!1},l=i.nearest(t.x,t.z,o.hint);o.hint=l.i;const c=l.dist<30;a.onRoad=c;const h=l.s,u=rt((Math.abs(t.beta)-.09)*4.5,0,1);if(s){const d=Math.max(t.speed,2);if(c){const m=rt(d*1.05,12,68),g=i.pointAt(h+m),v=Math.atan2(g.z-t.z,g.x-t.x);let f=Fl(v,t.yaw)*(1.45/(1+d*.012));const M=-Math.sin(l.heading),_=Math.cos(l.heading),x=(t.x-l.x)*M+(t.z-l.z)*_;f-=rt(x,-8,8)*.05,f+=rt(t.beta*.85,-.7,.7)*u,f-=rt(t.yawRate*.16,-.45,.45)*u,f*=1-.45*u,a.steer=he(o.steer,rt(f,-1,1),6.5,e)}else{a.recapture=!0;const m=i.pointAt(l.s+rt(10+l.dist*1.7,14,85)),g=Math.atan2(m.z-t.z,m.x-t.x),v=Fl(g,t.yaw),p=-Math.sin(l.heading),f=Math.cos(l.heading),M=(t.x-l.x)*p+(t.z-l.z)*f;let _=v*1.7-rt(M,-16,16)*.032;a.steer=he(o.steer,rt(_,-1,1),6.5,e)}o.steer=a.steer}if(r){const d=Math.max(t.speed,.1),m=rt(d*d/4.6,40,260),g=i.curvMaxAhead(h,m),v=g>1e-4?Math.sqrt(vg/g):999;let p=Math.min(n/3.6,v*.8);c||(p=Math.min(p,10.5)),p*=c?rt(1-l.dist/12,.45,1):.9,u>.4&&(p*=.6);const f=p-t.speed;a.throttle=rt(f*.3,0,1),a.brake=t.speed>p+1.2?rt((t.speed-p)*.24,0,.9):0,s&&(a.brake*=1-.35*rt(Math.abs(a.steer)*1.3,0,1))}return a}function ne(i,t,e,n,s,r,o){const a=new xn(i,t,e),l=new ae(a,o);return l.position.set(n,s,r),l}function Js(i,t,e,n,s,r,o,a){const l=ne(i,t,e,n,s,r,a);return l.rotation.z=o,l}function Mg(i=15225903){const t=new $e,e=new $e;t.add(e);const n=new Tn({color:i,metalness:.22,roughness:.36}),s=new Tn({color:1316380,metalness:.1,roughness:.62}),r=new Tn({color:1450542,metalness:.35,roughness:.12,transparent:!0,opacity:.9}),o=new Tn({color:2237741,metalness:.2,roughness:.5}),a=new Tn({color:10133672,metalness:.75,roughness:.3}),l=R=>(R.castShadow=!0,R);e.add(l(ne(4.3,.4,1.78,0,.5,0,n))),e.add(l(Js(1.15,.3,1.72,1.55,.63,0,-.1,n))),e.add(l(Js(.9,.3,1.7,-1.78,.68,0,.14,n))),e.add(l(ne(1.9,.42,1.52,-.2,.93,0,n))),e.add(l(Js(.62,.44,1.46,.78,.92,0,-.42,r))),e.add(l(Js(.52,.4,1.42,-1.18,.94,0,.5,r))),e.add(ne(1.5,.3,.05,-.2,.97,.765,r)),e.add(ne(1.5,.3,.05,-.2,.97,-.765,r)),e.add(ne(1.28,.05,1.4,-.25,1.16,0,n)),e.add(ne(1.28,.02,.42,-.25,1.185,0,o)),e.add(ne(.5,.26,1.8,2.05,.42,0,s)),e.add(ne(.55,.08,1.86,2.2,.26,0,s)),e.add(ne(.45,.28,1.78,-2.02,.42,0,s)),e.add(ne(.4,.1,1.7,-2.1,.24,0,s)),e.add(ne(2.7,.12,.14,0,.27,.9,s)),e.add(ne(2.7,.12,.14,0,.27,-.9,s)),e.add(l(ne(.34,.05,1.76,-2.02,1.14,0,o))),e.add(ne(.32,.16,.05,-2.02,1.1,.88,o)),e.add(ne(.32,.16,.05,-2.02,1.1,-.88,o)),e.add(ne(.07,.26,.07,-2,1,.62,o)),e.add(ne(.07,.26,.07,-2,1,-.62,o)),e.add(ne(.2,.09,.1,.62,1.04,.94,o)),e.add(ne(.2,.09,.1,.62,1.04,-.94,o));for(const R of[.45,-.45]){const S=new ae(new Yn(.055,.055,.18,10),a);S.rotation.z=Math.PI/2,S.position.set(-2.18,.36,R),e.add(S)}const c=new gn({color:3343621}),h=ne(.06,.11,1.6,-2.24,.72,0,c);e.add(h),e.add(ne(.05,.06,1.3,-2.24,.58,0,o));const u=new gn({color:16118488}),d=ne(.06,.1,1.44,2.26,.62,0,u);e.add(d),e.add(ne(.05,.05,1.2,2.27,.5,0,s));const m=new gn({color:4014408});e.add(ne(.05,.05,.22,-2.24,.5,.62,m)),e.add(ne(.05,.05,.22,-2.24,.5,-.62,m));const g=[],v=new dr(.235,.115,7,18),p=new Yn(.21,.21,.2,12);p.rotateX(Math.PI/2);const f=new dr(.205,.022,5,14),M=new Yn(.13,.13,.035,10);M.rotateX(Math.PI/2);const _=new xn(.05,.36,.045),x=new Tn({color:1381914,roughness:.92}),A=new Tn({color:14080738,metalness:.7,roughness:.3}),E=new Tn({color:3816772,metalness:.5,roughness:.55}),T=[[1.22,.87],[1.22,-.87],[-1.38,.83],[-1.38,-.83]];for(const[R,S]of T){const b=new $e,P=new $e,I=new ae(v,x);I.castShadow=!0;const U=new ae(p,A),B=new ae(f,A);B.position.z=.1;const K=new ae(f,A);K.position.z=-.1;const L=new ae(M,E);P.add(I,U,B,K,L);for(let Y=0;Y<6;Y++){const z=new ae(_,A);z.rotation.z=Y/6*Math.PI,z.position.z=.09*Math.sign(S),P.add(z)}b.add(P),b.position.set(R,.335,S),b.spin=P,g.push(b),t.add(b)}return{group:t,bodyGroup:e,wheels:g,brakeLights:h,headLights:d,setPaint(R){n.color.setHex(R)},setHeadlights(R){u.color.setHex(R?16775388:3816773)},setReversing(R){m.color.setHex(R?16777215:4014408)}}}const bg=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Sg=`
varying vec3 vDir;
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 sunColor;
uniform vec3 sunDir;
uniform float haze;
uniform float uTime;
uniform float uDaylight;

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
  vec3 col = mix(horizonColor, topColor, pow(t, 0.7));
  float sun = max(dot(dir, normalize(sunDir)), 0.0);
  col += sunColor * pow(sun, 220.0) * 2.2;          // disc
  col += sunColor * pow(sun, 8.0) * 0.28 * haze;    // glow
  // stars: 3D hash grid on the view ray — only sky pixels pay for it, and
  // they fade in with the daylight floor so dusk gets a soft sprinkle first
  float night = 1.0 - clamp(uDaylight * 1.6, 0.0, 1.0);
  if (night > 0.01 && dir.y > -0.04) {
    vec3 sp = dir * 90.0;
    vec3 cell = floor(sp);
    float hsh = fract(sin(dot(cell, vec3(12.989, 78.233, 37.719))) * 43758.5453);
    vec3 fp = fract(sp) - 0.5;
    float star = smoothstep(0.16, 0.0, length(fp)) * step(0.982, hsh);
    float tw = 0.55 + 0.45 * sin(uTime * (1.6 + hsh * 2.6) + hsh * 6.28);
    col += vec3(0.92, 0.95, 1.0) * star * tw * night * smoothstep(-0.02, 0.14, dir.y);
  }
  // moon: soft disc parked opposite the sun + a faint halo
  vec3 md = normalize(-sunDir);
  float m = max(dot(dir, md), 0.0);
  col += vec3(0.93, 0.95, 1.04) * (smoothstep(0.99965, 0.99985, m) * 1.5 + pow(m, 90.0) * 0.10) * night;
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
    col = mix(col, cloudCol, cl * 0.78);
  }
  gl_FragColor = vec4(col, 1.0);
}`;class yg{mesh;sun;ambient;mat;daylight=1;constructor(){this.mat=new Me({vertexShader:bg,fragmentShader:Sg,side:De,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new St(3040184)},horizonColor:{value:new St(11460850)},sunColor:{value:new St(16773836)},sunDir:{value:new N(.5,.6,.3)},haze:{value:1},uTime:{value:0},uDaylight:{value:1}}}),this.mesh=new ae(new ya(1,24,12),this.mat),this.mesh.scale.setScalar(4e3),this.mesh.frustumCulled=!1,this.sun=new l0(16777215,2.6),this.sun.position.set(300,500,200),this.ambient=new r0(12441855,4870719,.9)}update(t,e,n,s){const r=(t-6)/13,o=Math.sin(Math.PI*Math.min(1,Math.max(0,r))),a=Math.PI*r*1.15+.4,l=new N(Math.cos(a),Math.max(o,-.25),Math.sin(a)*.6).normalize();this.daylight=Math.min(1,Math.max(0,o*1.4)),this.mat.uniforms.sunDir.value.copy(l);const c=new St(3040184).lerp(new St(659504),1-this.daylight),h=new St(11460850).lerp(new St(16757355),Math.max(0,1-Math.abs(o-.12)*3.2)*.85).lerp(new St(1054252),1-this.daylight),u=new St(16773321).lerp(new St(16747325),Math.max(0,1-o*2.4));this.mat.uniforms.topColor.value.copy(c),this.mat.uniforms.horizonColor.value.copy(h),this.mat.uniforms.sunColor.value.copy(u),this.mat.uniforms.uDaylight.value=this.daylight,this.sun.position.copy(l).multiplyScalar(600),this.sun.intensity=2.85*Math.max(.12,o),this.sun.color.copy(u).lerp(new St(16777215),.55),this.ambient.intensity=.22+.62*this.daylight,this.ambient.color.copy(h).lerp(new St(12441855),.5),e.color.copy(h).lerp(c,.25);const d=this.sun.shadow.camera;d.left=-s,d.right=s,d.top=s,d.bottom=-s,d.near=50,d.far=1500,d.updateProjectionMatrix(),this.mesh.position.set(n.position.x,0,n.position.z)}tick(t){this.mat.uniforms.uTime.value+=t}follow(t,e){this.mesh.position.set(t,0,e)}setExtent(t){this.mesh.scale.setScalar(Math.max(500,t*.95))}}const Jc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Qi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const wg=new _a(-1,1,1,-1,0,1);class Eg extends be{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}}const Tg=new Eg;class Ea{constructor(t){this._mesh=new ae(Tg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,wg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ra extends Qi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ms.clone(t.uniforms),this.material=new Me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ea(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ql extends Qi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Ag extends Qi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Cg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Rt);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ra(Jc),this.copyPass.material.blending=Pn,this.clock=new c0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ql!==void 0&&(o instanceof Ql?n=!0:o instanceof Ag&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Rg extends Qi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new St}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Pg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ki extends Qi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Rt(t.x,t.y):new Rt(256,256),this.clearColor=new St(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,o,{type:Ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new an(r,o,{type:Ln});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const m=new an(r,o,{type:Ln});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}const a=Pg;this.highPassUniforms=Ms.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Jc;this.copyUniforms=Ms.clone(h.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:co,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new St,this.oldClearAlpha=1,this.basic=new gn,this.fsQuad=new Ea(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ki.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ki.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Rt(.5,.5)},direction:{value:new Rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ki.BlurDirectionX=new Rt(1,0);Ki.BlurDirectionY=new Rt(0,1);const Lg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Dg extends Qi{constructor(){super();const t=Lg;this.uniforms=Ms.clone(t.uniforms),this.material=new s0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ea(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ig={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Rt(1/1024,1/512)}},vertexShader:`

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
			
		}`},Ug={uniforms:{tDiffuse:{value:null},vignette:{value:1},grain:{value:0},time:{value:0},aspect:{value:1}},vertexShader:`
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
    }`};class Ng{constructor(t,e,n){this.scene=t,this.camera=e,this.renderer=n}composer=null;bloom=null;vg=null;fxaa=null;key="";w=0;h=0;dpr=1;configure(t,e,n,s,r){const o=`${t}|${e}|${n}|${s}`;if(o===this.key&&this.composer){this.vg&&(this.vg.uniforms.time.value=r);return}if(this.key=o,!t&&!e&&!n&&!s){this.composer=null,this.bloom=this.vg=this.fxaa=null;return}const a=new Cg(this.renderer);if(a.addPass(new Rg(this.scene,this.camera)),t){const l=new Ki(new Rt(256,256),.45,.5,.82);a.addPass(l),this.bloom=l}else this.bloom=null;if(e||n){const l=new ra(Ug);l.uniforms.vignette.value=e?1:0,l.uniforms.grain.value=n?1:0,a.addPass(l),this.vg=l}else this.vg=null;if(s){const l=new ra(Ig);a.addPass(l),this.fxaa=l}else this.fxaa=null;a.addPass(new Dg),this.composer=a,this.setSize(this.w,this.h,this.dpr)}setSize(t,e,n){if(this.w=t,this.h=e,this.dpr=n,!this.composer)return;this.composer.setSize(t,e);const s=Math.floor(t*n),r=Math.floor(e*n);this.fxaa&&this.fxaa.material.uniforms.resolution.value.set(1/s,1/r),this.vg&&(this.vg.uniforms.aspect.value=t/e),this.bloom&&this.bloom.setSize(Math.max(160,s>>1),Math.max(160,r>>1))}render(t){this.composer?(this.vg&&(this.vg.uniforms.time.value+=t),this.composer.render(t)):this.renderer.render(this.scene,this.camera)}}const ei=900,ao={r:Nt(.165),g:Nt(.152),b:Nt(.135)},tc=Nt(.055),ec=Nt(.055),nc=Nt(.062);class Fg{mesh;cursor=0;ages;baseColors;m4=new Qt;q=new pi;up=new N(0,1,0);scale=new N;pos=new N;enabled=!0;persistent=!1;constructor(){const t=new ys(1,1);t.rotateX(-Math.PI/2);const e=new gn({transparent:!0,opacity:.46,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});this.mesh=new Hn(t,e,ei),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Pe),this.ages=new Float32Array(ei),this.baseColors=new Float32Array(ei*3);const n=new St(tc,ec,nc);for(let s=0;s<ei;s++)this.mesh.setColorAt(s,n),this.baseColors[s*3]=n.r,this.baseColors[s*3+1]=n.g,this.baseColors[s*3+2]=n.b;this.mesh.instanceColor&&this.mesh.instanceColor.setUsage(Pe)}add(t,e,n,s,r,o,a,l){if(!this.enabled)return;const c=this.cursor;this.cursor=(this.cursor+1)%ei;const h=s-t,u=o-n,d=Math.hypot(h,u);if(d<.02)return;const m=Math.atan2(u,h);this.q.setFromAxisAngle(this.up,-m+Math.PI/2),this.pos.set((t+s)/2,(e+r)/2+.03,(n+o)/2),this.scale.set(a,1,d+.05),this.m4.compose(this.pos,this.q,this.scale),this.mesh.setMatrixAt(c,this.m4),this.mesh.instanceMatrix.needsUpdate=!0;const g=new St(tc*l,ec*l,nc*l);this.mesh.setColorAt(c,g),this.baseColors[c*3]=g.r,this.baseColors[c*3+1]=g.g,this.baseColors[c*3+2]=g.b,this.ages[c]=0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.mesh.count<ei&&(this.mesh.count=Math.min(ei,Math.max(this.mesh.count,c+1)))}update(t){if(this.persistent)return;const e=new St;let n=!1;for(let s=0;s<this.mesh.count;s++){if(this.ages[s]+=t,this.ages[s]>14)continue;const r=Math.min(1,this.ages[s]/14),o=this.baseColors[s*3],a=this.baseColors[s*3+1],l=this.baseColors[s*3+2];e.setRGB(o+(ao.r-o)*r,a+(ao.g-a)*r,l+(ao.b-l)*r),this.mesh.setColorAt(s,e),n=!0}n&&this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}clear(){this.mesh.count=0,this.cursor=0}}const un=320;function kg(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.5,"rgba(255,255,255,0.28)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new i0(i)}class Og{points;pos;vel;life;maxLife;size;alpha;growth;cursor=0;geo;amount=1;constructor(){this.pos=new Float32Array(un*3),this.vel=new Float32Array(un*3),this.life=new Float32Array(un),this.maxLife=new Float32Array(un),this.size=new Float32Array(un),this.alpha=new Float32Array(un),this.growth=new Float32Array(un),this.geo=new be,this.geo.setAttribute("position",new le(this.pos,3).setUsage(Pe)),this.geo.setAttribute("psize",new le(this.size,1).setUsage(Pe)),this.geo.setAttribute("palpha",new le(this.alpha,1).setUsage(Pe));const t=new Me({transparent:!0,depthWrite:!1,uniforms:{map:{value:kg()}},vertexShader:`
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
        }`});this.points=new n0(this.geo,t),this.points.frustumCulled=!1;for(let e=0;e<un;e++)this.pos[e*3+1]=-1e3}spawn(t,e,n,s,r,o,a,l){if(this.amount<=.01||Math.random()>this.amount)return;const c=this.cursor;this.cursor=(this.cursor+1)%un,this.pos[c*3]=t,this.pos[c*3+1]=e,this.pos[c*3+2]=n,this.vel[c*3]=s*.25+(Math.random()-.5)*1.6,this.vel[c*3+1]=1.1+Math.random()*1.4,this.vel[c*3+2]=r*.25+(Math.random()-.5)*1.6,this.life[c]=a,this.maxLife[c]=a,this.size[c]=o,this.growth[c]=l,this.alpha[c]=.3}update(t){for(let e=0;e<un;e++){if(this.life[e]<=0)continue;if(this.life[e]-=t,this.life[e]<=0){this.pos[e*3+1]=-1e3,this.alpha[e]=0;continue}this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t,this.vel[e*3]*=1-.7*t,this.vel[e*3+2]*=1-.7*t;const n=this.life[e]/this.maxLife[e];this.alpha[e]=Math.min(.3,n*.62),this.size[e]+=this.growth[e]*t}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.psize.needsUpdate=!0,this.geo.attributes.palpha.needsUpdate=!0}}const lo=["chase","chasefar","hood","orbit","top","cinematic","free"],zg={chase:"CHASE",chasefar:"CHASE FAR",hood:"HOOD",orbit:"ORBIT",top:"TOP",cinematic:"CINEMATIC",free:"FREE CAM",photo:"PHOTO"},ic=new N,Qs=new N;class Bg{constructor(t){this.cam=t}mode="chase";orbitYaw=0;orbitPitch=.32;orbitDist=9;chaseLook=0;chaseZoom=1;cineTimer=0;cineAngle=0;cineDist=8;cineHeight=2.4;pos=new N(0,5,-10);lookAt=new N;shake=0;freePos=new N(0,8,-14);freeYaw=0;freePitch=-.3;groundY=(t,e)=>0;fovBoost=!0;shakeEnabled=!0;setGroundFn(t){this.groundY=t}next(){const t=lo.indexOf(this.mode);return this.mode=lo[(t+1)%lo.length],this.mode}set(t){if(this.mode=t,t==="free"){this.freePos.copy(this.pos);const e=ic.copy(this.lookAt).sub(this.pos);this.freeYaw=Math.atan2(e.z,e.x),this.freePitch=Math.asin(rt(e.y/Math.max(.001,e.length()),-1,1))}t==="photo"&&(this.orbitYaw=.6,this.orbitPitch=.28)}kick(t){this.shake=Math.min(1.5,this.shake+t)}update(t,e,n,s){const r=e.speed;this.mode==="orbit"||this.mode==="photo"?(this.orbitYaw-=n.lookX,this.orbitPitch=rt(this.orbitPitch+n.lookY,.05,1.35),this.orbitDist=rt(this.orbitDist*n.zoom,3.2,60)):this.mode==="free"?(this.freeYaw-=n.lookX*1.4,this.freePitch=rt(this.freePitch+n.lookY*1.4,-1.4,1.4)):(this.mode==="chase"||this.mode==="chasefar")&&(this.chaseLook+=n.lookX,this.chaseLook=rt(this.chaseLook,-2.4,2.4),Math.abs(n.lookX)<1e-4&&(this.chaseLook=he(this.chaseLook,0,2.2,t)),this.chaseZoom=rt(this.chaseZoom*n.zoom,.55,2));let o=s;switch(this.mode){case"chase":case"chasefar":{const l=this.mode==="chasefar",c=((l?9.4:6.6)+r*.055)*this.chaseZoom,h=((l?3.3:2.3)+r*.013)*(.75+.25*this.chaseZoom),u=e.yaw+this.chaseLook,d=-Math.cos(u),m=-Math.sin(u),g=e.x+d*c,v=e.z+m*c,p=e.y+h,f=5.2+r*.05;this.pos.x=he(this.pos.x,g,f,t),this.pos.y=he(this.pos.y,p,6.5,t),this.pos.z=he(this.pos.z,v,f,t);const M=Math.atan2(e.vz,e.vx)-e.yaw,_=Math.atan2(Math.sin(M),Math.cos(M)),x=Math.min(1,Math.abs(e.driftAngleDeg)/35),A=2.4*x;Qs.set(e.x+e.vx*.18-Math.sin(e.yaw)*_*A,e.y+.85,e.z+e.vz*.18+Math.cos(e.yaw)*_*A),this.lookAt.lerp(Qs,1-Math.exp(-9*t)),this.fovBoost&&(o=s+rt(r*.2,0,9)+x*2.5);break}case"hood":{const l=Math.cos(e.yaw),c=Math.sin(e.yaw);this.pos.set(e.x+l*.4,e.y+1.06,e.z+c*.4),Qs.set(e.x+l*30,e.y+.4,e.z+c*30),this.lookAt.copy(Qs),this.fovBoost&&(o=s+rt(r*.3,0,16));break}case"orbit":case"photo":{const l=this.orbitDist,c=Math.cos(this.orbitPitch),h=Math.sin(this.orbitPitch),u=e.x+Math.sin(this.orbitYaw)*l*c,d=e.z+Math.cos(this.orbitYaw)*l*c,m=e.y+.8+l*h;this.pos.set(u,m,d),this.lookAt.set(e.x,e.y+.7,e.z),this.mode==="photo"&&(this.orbitYaw+=t*.06);break}case"top":{this.pos.set(e.x-Math.cos(e.yaw)*.001,e.y+26,e.z+.001),this.lookAt.set(e.x,e.y,e.z);break}case"cinematic":{this.cineTimer-=t,this.cineTimer<=0&&(this.cineTimer=3.2+Math.random()*2.5,this.cineAngle=Math.random()*Math.PI*2,this.cineDist=5.5+Math.random()*9,this.cineHeight=.6+Math.random()*3.4);const l=e.x+Math.sin(this.cineAngle)*this.cineDist,c=e.z+Math.cos(this.cineAngle)*this.cineDist;this.pos.x=he(this.pos.x,l,2.2,t),this.pos.y=he(this.pos.y,e.y+this.cineHeight,2.4,t),this.pos.z=he(this.pos.z,c,2.2,t),this.lookAt.lerp(ic.set(e.x,e.y+.6,e.z),1-Math.exp(-5*t));break}case"free":{const l=26*t,c=Math.cos(this.freeYaw),h=Math.sin(this.freeYaw);(n.flyF||n.flyB)&&(this.freePos.x+=(n.flyF-n.flyB)*c*l,this.freePos.z+=(n.flyF-n.flyB)*h*l),(n.flyL||n.flyR)&&(this.freePos.x+=(n.flyR-n.flyL)*-h*l,this.freePos.z+=(n.flyR-n.flyL)*c*l),this.freePos.y+=(n.flyUp-n.flyDown)*l,this.pos.copy(this.freePos);const u=Math.cos(this.freePitch),d=Math.sin(this.freePitch);this.lookAt.set(this.freePos.x+c*u,this.freePos.y+d,this.freePos.z+h*u);break}}const a=this.groundY(this.pos.x,this.pos.z)+1.1;if(this.pos.y<a&&(this.pos.y=a),this.shakeEnabled&&this.shake>.001&&this.mode!=="photo"){const l=this.shake*.12;this.pos.x+=(Math.random()-.5)*l,this.pos.y+=(Math.random()-.5)*l,this.pos.z+=(Math.random()-.5)*l}this.shake=he(this.shake,0,7,t),this.cam.position.copy(this.pos),this.cam.lookAt(this.lookAt),this.cam.fov=he(this.cam.fov,o,6,t),this.cam.updateProjectionMatrix()}}class Gg{ctx=null;master;engineGain;osc1;osc2;osc3;osc4;modOsc;modDepth;engineNoise;engineNoiseGain;engineFilter;tireGain;tireFilter;windGain;windFilter;rollGain;rollFilter;started=!1;building=!1;vol={master:.8,engine:.7,tires:.8,wind:.6};thumpTimer=0;stillT=0;shiftDuck=0;hornNodes=null;hornOn=!1;setVolumes(t,e,n,s){this.vol={master:t,engine:e,tires:n,wind:s},this.started&&(this.master.gain.value=t)}unlock(){if(!this.started){this.start();return}this.ctx&&this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{})}duck(){if(!this.started||!this.ctx)return;const t=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(0,t,.07),this.engineNoiseGain.gain.setTargetAtTime(0,t,.07),this.tireGain.gain.setTargetAtTime(0,t,.05),this.windGain.gain.setTargetAtTime(0,t,.09),this.rollGain.gain.setTargetAtTime(0,t,.08),this.modDepth.gain.setTargetAtTime(0,t,.07)}suspendCtx(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend().catch(()=>{})}get state(){return this.ctx?this.ctx.state:"none"}get ready(){return this.started}async start(){if(!(this.started||this.building)){this.building=!0;try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx||(this.ctx=new t);const e=this.ctx;(e.state==="suspended"||e.state==="interrupted")&&e.resume().catch(()=>{}),this.master=e.createGain(),this.master.gain.value=this.vol.master;const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n),n.connect(e.destination),this.engineGain=e.createGain(),this.engineGain.gain.value=0,this.engineFilter=e.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=900,this.engineFilter.Q.value=.7,this.engineGain.connect(this.engineFilter),this.engineFilter.connect(this.master),this.osc1=e.createOscillator(),this.osc1.type="sawtooth",this.osc2=e.createOscillator(),this.osc2.type="square",this.osc3=e.createOscillator(),this.osc3.type="sawtooth",this.osc4=e.createOscillator(),this.osc4.type="square";const s=e.createGain();s.gain.value=.45;const r=e.createGain();r.gain.value=.1;const o=e.createGain();o.gain.value=.18,this.osc1.connect(this.engineGain),this.osc2.connect(s),s.connect(this.engineGain),this.osc3.connect(r),r.connect(this.engineGain),this.osc4.connect(o),o.connect(this.engineGain),this.osc1.start(),this.osc2.start(),this.osc3.start(),this.osc4.start(),this.modOsc=e.createOscillator(),this.modOsc.type="sine",this.modOsc.frequency.value=30,this.modDepth=e.createGain(),this.modDepth.gain.value=0,this.modOsc.connect(this.modDepth),this.modDepth.connect(this.engineGain.gain),this.modOsc.start();const a=e.createBuffer(1,e.sampleRate,e.sampleRate),l=a.getChannelData(0);for(let d=0;d<l.length;d++)l[d]=Math.random()*2-1;this.noiseBuf=a,this.engineNoise=e.createBufferSource(),this.engineNoise.buffer=a,this.engineNoise.loop=!0,this.engineNoiseGain=e.createGain(),this.engineNoiseGain.gain.value=0,this.engineNoise.connect(this.engineNoiseGain),this.engineNoiseGain.connect(this.engineFilter),this.engineNoise.start(),this.tireGain=e.createGain(),this.tireGain.gain.value=0,this.tireFilter=e.createBiquadFilter(),this.tireFilter.type="bandpass",this.tireFilter.frequency.value=1100,this.tireFilter.Q.value=2.8;const c=e.createBufferSource();c.buffer=a,c.loop=!0,c.connect(this.tireFilter),this.tireFilter.connect(this.tireGain),this.tireGain.connect(this.master),c.start(),this.windGain=e.createGain(),this.windGain.gain.value=0,this.windFilter=e.createBiquadFilter(),this.windFilter.type="lowpass",this.windFilter.frequency.value=500;const h=e.createBufferSource();h.buffer=a,h.loop=!0,h.connect(this.windFilter),this.windFilter.connect(this.windGain),this.windGain.connect(this.master),h.start(),this.rollGain=e.createGain(),this.rollGain.gain.value=0,this.rollFilter=e.createBiquadFilter(),this.rollFilter.type="lowpass",this.rollFilter.frequency.value=260,this.rollFilter.Q.value=.8;const u=e.createBufferSource();u.buffer=a,u.loop=!0,u.playbackRate.value=.62,u.connect(this.rollFilter),this.rollFilter.connect(this.rollGain),this.rollGain.connect(this.master),u.start(),this.started=!0}catch{this.started=!1}finally{this.building=!1}}}noiseBuf=null;update(t,e,n,s,r,o,a,l,c=0){if(!this.started||!this.ctx)return;const h=this.ctx.currentTime,u=(T,R,S=.045)=>T.setTargetAtTime(R,h,S),d=55+e*235;u(this.osc1.frequency,d,.03),u(this.osc2.frequency,d*.502,.03),u(this.osc3.frequency,d*2,.03),u(this.osc4.frequency,d*3.02,.03);const m=r<.6&&n<.04;this.stillT=m?this.stillT+t:0;const g=Math.min(1,Math.max(0,(this.stillT-1.2)/1.2)),v=1-g*g*(3-2*g);this.shiftDuck=Math.max(0,this.shiftDuck-t);const p=this.shiftDuck>0?.65:1;u(this.modOsc.frequency,Math.max(8,d*.5),.03),u(this.modDepth.gain,(.04+n*.08)*v,.05);const f=(.09+.42*n*e*1.25)*this.vol.engine*v*p;u(this.engineGain.gain,Math.min(.42,f)),u(this.engineFilter.frequency,620+e*1500+n*700),u(this.engineNoiseGain.gain,(.006+n*.016)*v);const M=Math.max(0,s-.09)*(o?.22:1);u(this.tireGain.gain,Math.min(.4,M*.26)*this.vol.tires,.06),u(this.tireFilter.frequency,o?420:780+M*500+r*2,.08);const _=Math.min(1,(r/55)**2);u(this.windGain.gain,_*.24*this.vol.wind,.12),u(this.windFilter.frequency,240+r*13,.12);const x=Math.min(1,r/26),A=c<2,E=A?.05:c===2?.11:.075;u(this.rollGain.gain,x*E*this.vol.tires,.14),u(this.rollFilter.frequency,(A?210:c===2?520:330)+r*2.6,.16),this.thumpTimer-=t,l>.55&&a&&this.thumpTimer<=0&&this.noiseBuf!==null&&(this.thumpTimer=.25,this.thump(Math.min(1,l)))}thump(t){if(!this.started||!this.ctx)return;const e=this.ctx,n=e.createOscillator(),s=e.createGain();n.type="sine",n.frequency.value=95+t*55,n.frequency.exponentialRampToValueAtTime(48,e.currentTime+.11),s.gain.value=.3*t,s.gain.exponentialRampToValueAtTime(.001,e.currentTime+.12),n.connect(s),s.connect(this.master),n.start(),n.stop(e.currentTime+.14)}setHorn(t){if(!this.started||!this.ctx||t===this.hornOn)return;this.hornOn=t;const e=this.ctx;if(t){const n=e.createGain();n.gain.value=0;const s=e.createOscillator(),r=e.createOscillator();s.type="sawtooth",r.type="sawtooth",s.frequency.value=423,r.frequency.value=318,s.connect(n),r.connect(n);const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=1700,n.connect(o),o.connect(this.master),s.start(),r.start(),n.gain.setTargetAtTime(.11,e.currentTime,.02),this.hornNodes={o1:s,o2:r,g:n}}else if(this.hornNodes){const{o1:n,o2:s,g:r}=this.hornNodes;this.hornNodes=null,r.gain.setTargetAtTime(0,e.currentTime,.03),setTimeout(()=>{try{n.stop(),s.stop()}catch{}},200)}}shiftBlip(){if(!this.started||!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();this.noiseBuf&&(n.buffer=this.noiseBuf);const s=t.createBiquadFilter();s.type="bandpass",s.Q.value=1.4,s.frequency.setValueAtTime(1350,e),s.frequency.exponentialRampToValueAtTime(420,e+.09);const r=t.createGain();r.gain.setValueAtTime(.16,e),r.gain.exponentialRampToValueAtTime(.001,e+.1),n.connect(s),s.connect(r),r.connect(this.master),n.start(e),n.stop(e+.12);const o=t.createOscillator(),a=t.createGain();o.type="sine",o.frequency.setValueAtTime(190,e),o.frequency.exponentialRampToValueAtTime(72,e+.09),a.gain.setValueAtTime(.14,e),a.gain.exponentialRampToValueAtTime(.001,e+.11),o.connect(a),a.connect(this.master),o.start(e),o.stop(e+.13),this.shiftDuck=.14}bankJingle(){if(!this.started||!this.ctx)return;const t=this.ctx;[660,880,1320].forEach((n,s)=>{const r=t.createOscillator(),o=t.createGain();r.type="sine",r.frequency.value=n;const a=t.currentTime+s*.09;o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(.1,a+.02),o.gain.exponentialRampToValueAtTime(.001,a+.22),r.connect(o),o.connect(this.master),r.start(a),r.stop(a+.24)})}}class Hg{constructor(t){this.units=t,this.root=document.getElementById("ui");const e=(s,r)=>{const o=document.createElement("div");return o.className=s,o.innerHTML=r,this.root.appendChild(o),o};this.speedo=document.createElement("canvas"),this.speedo.width=240,this.speedo.height=150,this.speedo.className="hud-speedo",this.root.appendChild(this.speedo),this.gearEl=e("hud-gear","D"),this.gmeter=document.createElement("canvas"),this.gmeter.width=110,this.gmeter.height=110,this.gmeter.className="hud-gmeter",this.root.appendChild(this.gmeter),this.scoreEl=e("hud-score",""),this.scoreTotal=e("hud-total","SCORE 0"),this.multEl=e("hud-mult",""),this.lapEl=e("hud-lap",""),this.fpsEl=e("hud-fps",""),this.camEl=e("hud-cam",""),this.autoEl=e("hud-auto",""),this.toastEl=e("hud-toast",""),this.minimap=document.createElement("canvas"),this.minimap.width=180,this.minimap.height=180,this.minimap.className="hud-minimap",this.root.appendChild(this.minimap);const n=document.createElement("style");n.textContent=Vg,document.head.appendChild(n)}root;speedo;gmeter;scoreEl;scoreTotal;multEl;lapEl;fpsEl;toastEl;gearEl;camEl;autoEl;autoTxt="";minimap;toastTimer=0;segData=[];toast(t,e=2200){this.toastEl.textContent=t,this.toastEl.style.opacity="1",this.toastTimer=e/1e3}setCamLabel(t){this.camEl.textContent=t,this.camEl.style.opacity="1",setTimeout(()=>{this.camEl.style.opacity="0.55"},1400)}setAuto(t){t!==this.autoTxt&&(this.autoTxt=t,this.autoEl.textContent=t,this.autoEl.style.opacity=t?"1":"0")}setMinimapSegs(t){this.segData=t}setUnits(t){this.units=t}update(t,e,n,s,r,o){const a=this.speedo.getContext("2d"),l=240,c=150;a.clearRect(0,0,l,c);const h=l/2,u=c*.92,d=100,m=this.units==="kmh"?e.speed*3.6:e.speed*2.237,g=this.units==="kmh"?300:190,v=Math.PI*1.05,p=Math.PI*1.95;a.fillStyle="rgba(10,14,22,0.42)",a.beginPath(),a.arc(h,u,d+12,Math.PI,Math.PI*2),a.closePath(),a.fill(),a.lineCap="round",a.lineWidth=9,a.strokeStyle="rgba(255,255,255,0.14)",a.beginPath(),a.arc(h,u,d,v,p),a.stroke();const f=rt(m/g,0,1),M=a.createLinearGradient(0,0,l,0);M.addColorStop(0,"#4dd2ff"),M.addColorStop(1,"#ffb340"),a.strokeStyle=f>.82?"#ff5238":M,a.beginPath(),a.arc(h,u,d,v,v+(p-v)*f),a.stroke(),a.lineWidth=2,a.strokeStyle="rgba(255,255,255,0.3)";for(let T=0;T<=10;T++){const R=v+(p-v)*(T/10);a.beginPath(),a.moveTo(h+Math.cos(R)*(d-14),u+Math.sin(R)*(d-14)),a.lineTo(h+Math.cos(R)*d,u+Math.sin(R)*d),a.stroke()}const _=v+(p-v)*f;a.strokeStyle="#fff",a.lineWidth=3,a.beginPath(),a.moveTo(h,u),a.lineTo(h+Math.cos(_)*(d-22),u+Math.sin(_)*(d-22)),a.stroke(),a.fillStyle="#ffb340",a.beginPath(),a.arc(h,u,4.5,0,Math.PI*2),a.fill(),a.textAlign="center",a.fillStyle="#fff",a.font="bold 32px ui-monospace, monospace",a.fillText(String(Math.round(m)),h,u-18),a.font="10px ui-monospace, monospace",a.fillStyle="rgba(255,255,255,0.55)",a.fillText(this.units.toUpperCase(),h,u+14),this.gearEl.textContent=e.gear===-1?"R":e.gear===0?"N":String(e.gear);const x=this.gmeter.getContext("2d");x.clearRect(0,0,110,110),x.strokeStyle="rgba(255,255,255,0.16)",x.lineWidth=1;for(const T of[22,44])x.beginPath(),x.arc(55,55,T,0,He),x.stroke();x.beginPath(),x.moveTo(55,8),x.lineTo(55,102),x.moveTo(8,55),x.lineTo(102,55),x.stroke();const A=55+rt(e.ayB/22,-1,1)*44,E=55-rt(e.axB/22,-1,1)*44;x.fillStyle="#ffb340",x.beginPath(),x.arc(A,E,5,0,He),x.fill(),x.strokeStyle="rgba(255,179,64,0.4)",x.beginPath(),x.arc(A,E,12,0,He),x.stroke(),s.active?(this.scoreEl.textContent=`+${Math.round(s.current)}`,this.multEl.textContent=`x${s.multiplier.toFixed(1)}`,this.scoreEl.style.opacity="1",this.multEl.style.opacity="1"):(this.scoreEl.style.opacity="0",this.multEl.style.opacity="0"),this.scoreTotal.textContent=`SCORE ${Math.round(s.total)}  BEST ${Math.round(s.best)}`,r.active?(this.lapEl.innerHTML=`TIME ${gs(r.current)}<br>LAST ${gs(r.last)} · BEST ${gs(r.best)}`,this.lapEl.style.opacity="1"):this.lapEl.style.opacity="0",this.fpsEl.textContent=o?`${n.fps.toFixed(0)} FPS · phys ${n.stepMs.toFixed(1)}ms · ren ${n.renderMs.toFixed(1)}ms`:"",this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=.4&&(this.toastEl.style.opacity=String(Math.max(0,this.toastTimer/.4)))),this.drawMinimap(e)}drawMinimap(t){const e=this.minimap.getContext("2d"),n=180;e.clearRect(0,0,n,n),e.fillStyle="rgba(10,14,22,0.55)",e.beginPath(),e.arc(n/2,n/2,n/2-2,0,He),e.fill(),e.save(),e.beginPath(),e.arc(n/2,n/2,n/2-3,0,He),e.clip();const s=n/900,r=l=>n/2+(l-t.x)*s,o=l=>n/2+(l-t.z)*s;e.strokeStyle="rgba(180,190,205,0.7)",e.lineWidth=2;const a=this.segData;e.beginPath();for(let l=0;l<a.length;l+=8)e.moveTo(r(a[l]),o(a[l+2])),e.lineTo(r(a[l+3]),o(a[l+5]));e.stroke(),e.fillStyle="#ffb340";for(const l of Le)e.beginPath(),e.arc(r(l.x),o(l.z),4,0,He),e.fill();e.save(),e.translate(n/2,n/2),e.rotate(t.yaw),e.fillStyle="#4dd2ff",e.beginPath(),e.moveTo(7,0),e.lineTo(-5,4.5),e.lineTo(-5,-4.5),e.closePath(),e.fill(),e.restore(),e.restore()}}const Vg=`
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
`;class An{constructor(t,e){this.input=t,this.settings=e,this.root=document.createElement("div"),this.root.className="wd-touch",document.getElementById("ui").appendChild(this.root);const n=document.createElement("style");n.textContent=Wg,document.head.appendChild(n),this.build(),window.addEventListener("deviceorientation",s=>{let r;if(Ee.rotated)r=s.beta??0;else{const o=screen.orientation?.angle??0;o===90?r=s.beta??0:o===270?r=-(s.beta??0):r=s.gamma??0}this.tiltRaw=r})}visible=!1;root;steerL=null;steerR=null;slider=null;sliderKnob=null;tiltHint=null;steerZone=null;pedalZone=null;shiftCol=null;photoExit=null;photoShot=null;sliderPointer=-1;tiltRaw=0;lookPointer=-1;lookLastX=0;lookLastY=0;lastPinchDist=0;async requestTilt(){const t=window.DeviceOrientationEvent;if(t&&typeof t.requestPermission=="function")try{return await t.requestPermission()==="granted"}catch{return!1}return!0}btn(t,e,n){const s=document.createElement("div");return s.className=t,s.textContent=e,n.appendChild(s),s}static buzz(t=8){try{navigator.vibrate?.(t)}catch{}}build(){const t=this.input.touchState(),e=document.createElement("div");e.className="wd-steerzone",this.root.appendChild(e),this.steerZone=e,this.steerL=this.btn("wd-steerbtn","◂",e),this.steerR=this.btn("wd-steerbtn","▸",e),this.bindHold(this.steerL,()=>{t.steer=-1,An.buzz(6)},()=>{t.steer=0}),this.bindHold(this.steerR,()=>{t.steer=1,An.buzz(6)},()=>{t.steer=0}),this.slider=document.createElement("div"),this.slider.className="wd-slider",this.sliderKnob=document.createElement("div"),this.sliderKnob.className="wd-sliderknob",this.slider.appendChild(this.sliderKnob),e.appendChild(this.slider),this.slider.addEventListener("pointerdown",x=>{this.sliderPointer=x.pointerId;const A=this.slider;A&&A.setPointerCapture(x.pointerId),this.sliderMove(x)}),this.slider.addEventListener("pointermove",x=>{x.pointerId===this.sliderPointer&&this.sliderMove(x)});const n=x=>{x.pointerId===this.sliderPointer&&(this.sliderPointer=-1,t.steer=0,this.setKnob(0))};this.slider.addEventListener("pointerup",n),this.slider.addEventListener("pointercancel",n),this.tiltHint=this.btn("wd-tilthint","TILT TO STEER",e);const s=document.createElement("div");s.className="wd-pedalzone",this.root.appendChild(s),this.pedalZone=s;const r=document.createElement("div");r.className="wd-gascol";const o=document.createElement("div");o.className="wd-shiftcol";const a=this.btn("wd-shiftpaddle","▲",o),l=this.btn("wd-shiftpaddle","▼",o);this.bindHold(a,()=>{t.shiftUp=!0,An.buzz(8)},()=>{t.shiftUp=!1}),this.bindHold(l,()=>{t.shiftDown=!0,An.buzz(8)},()=>{t.shiftDown=!1}),s.appendChild(o),this.shiftCol=o,o.style.display="none";const c=document.createElement("div");c.className="wd-gascol";const h=this.btn("wd-horn","HORN",c),u=this.btn("wd-pedal wd-brake","BRAKE",c);s.appendChild(c),s.appendChild(r);const d=this.btn("wd-handbrake","DRIFT",r),m=this.btn("wd-pedal wd-gas","GAS",r);this.bindHold(u,()=>{t.brake=1},()=>{t.brake=0}),this.bindHold(m,()=>{t.throttle=1},()=>{t.throttle=0}),this.bindHold(d,()=>{t.handbrake=!0,An.buzz(14)},()=>{t.handbrake=!1}),this.bindHold(h,()=>{t.horn=!0,An.buzz(10)},()=>{t.horn=!1});const g=document.createElement("div");g.className="wd-lookzone",this.root.appendChild(g),g.addEventListener("pointerdown",x=>{this.lookPointer=x.pointerId;const A=$r(x.clientX,x.clientY);this.lookLastX=A.x,this.lookLastY=A.y,g.setPointerCapture(x.pointerId)}),g.addEventListener("pointermove",x=>{if(x.pointerId!==this.lookPointer||p.size>=2)return;const A=$r(x.clientX,x.clientY);t.lookX+=(A.x-this.lookLastX)*.0042,t.lookY+=(A.y-this.lookLastY)*.0038,t.zoom=1,this.lookLastX=A.x,this.lookLastY=A.y});const v=x=>{x.pointerId===this.lookPointer&&(this.lookPointer=-1)};g.addEventListener("pointerup",v),g.addEventListener("pointercancel",v);const p=new Map;g.addEventListener("pointerdown",x=>{p.set(x.pointerId,{x:x.clientX,y:x.clientY})}),g.addEventListener("pointermove",x=>{if(p.has(x.pointerId)&&(p.set(x.pointerId,{x:x.clientX,y:x.clientY}),p.size===2)){const A=[...p.values()],E=Math.hypot(A[0].x-A[1].x,A[0].y-A[1].y);this.lastPinchDist>0&&(t.zoom=tr(this.lastPinchDist/E,.85,1.18)),this.lastPinchDist=E}});const f=x=>{p.delete(x.pointerId),p.size<2&&(this.lastPinchDist=0),p.size<2&&(t.zoom=1)};g.addEventListener("pointerup",f),g.addEventListener("pointercancel",f);const M=document.createElement("div");M.className="wd-photoexit",M.textContent="✕ EXIT",M.addEventListener("pointerdown",x=>{x.stopPropagation(),this.onPhotoExit?.()}),this.root.appendChild(M),this.photoExit=M;const _=document.createElement("div");_.className="wd-photoshot",_.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="4.4"/><path d="M4 8h3l1.6-2h6.8L17 8h3v10H4V8z"/></svg>SAVE',_.addEventListener("pointerdown",x=>{x.stopPropagation(),An.buzz(10),this.onPhotoSave?.()}),this.root.appendChild(_),this.photoShot=_,this.applyScheme()}setKnob(t){const e=this.sliderKnob;if(!e)return;const n=50*Math.abs(t);e.style.width=`${n}%`,t>=0?(e.style.left="50%",e.style.right="auto"):(e.style.left="auto",e.style.right="50%")}onMap=null;onPause=null;onPhotoExit=null;onPhotoSave=null;sliderMove(t){const e=this.slider;if(!e)return;const n=v0(e),s=$r(t.clientX,t.clientY),o=(tr((s.x-n.x)/n.w,0,1)-.5)*2,a=tr(o*1.6,-1,1);this.input.touchState().steer=a,this.setKnob(tr(o,-1,1))}bindHold(t,e,n){t.addEventListener("pointerdown",r=>{r.stopPropagation(),t.setPointerCapture(r.pointerId),t.classList.add("wd-active"),e()});const s=()=>{t.classList.remove("wd-active"),n()};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),t.addEventListener("lostpointercapture",s)}applyScheme(){const t=this.settings.steerScheme;this.input.touchState().steer=0,this.setKnob(0),this.steerL.style.display=t==="buttons"?"flex":"none",this.steerR.style.display=t==="buttons"?"flex":"none",this.slider.style.display=t==="slider"?"block":"none",this.tiltHint.style.display=t==="tilt"?"block":"none"}setManualMode(t){this.shiftCol&&(this.shiftCol.style.display=t?"flex":"none")}setVisible(t){this.visible=t,this.root.style.display=t?"block":"none",document.body.classList.toggle("wd-touch-mode",t)}setPhotoMode(t){this.visible&&(this.steerZone&&(this.steerZone.style.display=t?"none":""),this.pedalZone&&(this.pedalZone.style.display=t?"none":""),this.photoExit&&(this.photoExit.style.display=t?"flex":"none"),this.photoShot&&(this.photoShot.style.display=t?"flex":"none"))}update(){this.settings.steerScheme==="tilt"?this.input.tiltGamma=this.tiltRaw:this.input.tiltGamma=0}}function tr(i,t,e){return i<t?t:i>e?e:i}const Wg=`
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
`,wn={cam:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.2" r="3.4"/></svg>',map:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',rst:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 3v4h-4"/></svg>',photo:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3v5.6M12 15.4V21M3 12h5.6M15.4 12H21"/></svg>',auto:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.1"/><path d="M3.5 12h6.4M14.1 12h6.4M12 14.1V20.5M6 6.4l4 3.7M18 6.4l-4 3.7M6 17.6l4-3.7M18 17.6l-4-3.7"/></svg>',fs:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',fsExit:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',pause:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" stroke="none"><rect x="7" y="5" width="3.4" height="14" rx="1.2"/><rect x="13.6" y="5" width="3.4" height="14" rx="1.2"/></svg>'};class Xg{root;visible=!0;autoBtn;fsBtn;onFsChange=()=>{const t=!!(document.fullscreenElement||document.webkitFullscreenElement);this.fsBtn.innerHTML=t?wn.fsExit:wn.fs,this.fsBtn.classList.toggle("wd-on",t)};constructor(t){this.root=document.createElement("div"),this.root.className="wd-topbar";const e=(a,l,c)=>{const h=document.createElement("div");return h.className="wd-topico",h.innerHTML=a,h.title=l,h.addEventListener("pointerdown",u=>u.stopPropagation()),h.addEventListener("click",u=>{u.stopPropagation(),c()}),this.root.appendChild(h),h};e(wn.cam,"Camera (C)",t.onCam),e(wn.map,"Map (M)",t.onMap),e(wn.rst,"Reset to road (R)",t.onReset),e(wn.photo,"Photo mode (P)",t.onPhoto),this.autoBtn=e(wn.auto,"Autopilot modes",t.onAuto),this.autoBtn.classList.add("wd-autoico");const n=document.documentElement;typeof n.requestFullscreen=="function"||typeof n.webkitRequestFullscreen=="function"?(this.fsBtn=e(wn.fs,"Fullscreen",t.onFullscreen),document.addEventListener("fullscreenchange",this.onFsChange),document.addEventListener("webkitfullscreenchange",this.onFsChange)):this.fsBtn=document.createElement("div"),e(wn.pause,"Pause (ESC)",t.onPause).classList.add("wd-pauseico");const o=document.createElement("style");o.textContent=qg,document.head.appendChild(o),document.getElementById("ui").appendChild(this.root)}setAutoMode(t){this.autoBtn.classList.toggle("wd-on",t!==""),this.autoBtn.dataset.mode=t}setVisible(t){this.visible=t,this.root.style.display=t?"flex":"none"}setPhotoMode(t){t?this.root.style.display="none":this.visible&&(this.root.style.display="flex")}dispose(){document.removeEventListener("fullscreenchange",this.onFsChange),document.removeEventListener("webkitfullscreenchange",this.onFsChange)}}const qg=`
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
`,ni={play:'<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',gear:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.2 5.2l1.9 1.9M16.9 16.9l1.9 1.9M18.8 5.2l-1.9 1.9M7.1 16.9l-1.9 1.9"/></svg>',wrench:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4.6 4.6 0 0 0-6.1 5.7L3 17.6V21h3.4l5.6-5.6a4.6 4.6 0 0 0 5.7-6.1l-2.9 2.9-2.5-.6-.6-2.5z"/></svg>',map:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',photo:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3v5.6M12 15.4V21M3 12h5.6M15.4 12H21"/></svg>',rst:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 3v4h-4"/></svg>'};class Yg{constructor(t,e){this.store=t,this.cb=e,this.root=document.createElement("div"),this.root.className="wd-menu-root",document.getElementById("ui").appendChild(this.root);const n=document.createElement("style");n.textContent=Zg,document.head.appendChild(n),this.panel=document.createElement("div"),this.panel.className="wd-panel",this.panel.style.display="none",this.panelHead=document.createElement("div"),this.panelHead.className="wd-panelhead";const s=Ct("button","wd-backbtn","&#8592;");s.addEventListener("click",()=>this.showPause()),this.panelHead.appendChild(s),this.panelTitle=Ct("span","wd-title",""),this.panelHead.appendChild(this.panelTitle),this.panel.appendChild(this.panelHead),this.panelTabs=Ct("div","wd-tabs"),this.panel.appendChild(this.panelTabs),this.panelBody=document.createElement("div"),this.panelBody.className="wd-panelbody",this.panel.appendChild(this.panelBody),this.root.appendChild(this.panel),this.root.style.display="none"}root;panel;panelHead;panelTitle;panelTabs;panelBody;mapCanvas=null;segProvider=null;playerPos=null;open=!1;listenBind=null;bindHandler=null;settingsTab="gfx";setProviders(t,e){this.segProvider=t,this.playerPos=e}showPause(){this.open=!0,this.root.style.display="flex",this.panel.style.display="flex",this.panelHead.style.display="none",this.panelTabs.style.display="none",this.panelTabs.innerHTML="",this.panelBody.innerHTML="";const t=this.panelBody,e=this.cb.sessionStats();t.appendChild(Ct("div","wd-kicker","WEBDRIFTER"));const n=Ct("div","wd-titlerow");if(n.appendChild(Ct("div","wd-bigtitle","PAUSED")),e.auto!==""){const p=Ct("div","wd-autobadge",`<i>${ni.play}</i>AUTO ${e.auto}`);p.title="driver assistance active",n.appendChild(p)}t.appendChild(n);const s=Ct("div","wd-ribbon"),r=document.createElement("canvas");r.width=920,r.height=168,s.appendChild(r),t.appendChild(s),this.drawRibbon(r);const o=Ct("button","wd-btn wd-resume-hero",`<i>${ni.play}</i><span>RESUME</span>`);o.addEventListener("click",()=>this.cb.onResume()),t.appendChild(o);const a=Ct("div","wd-tiles"),l=(p,f,M)=>{const _=Ct("button","wd-btn wd-tilebtn",`<i>${p}</i><span>${f}</span>`);return _.addEventListener("click",M),a.appendChild(_),_};l(ni.gear,"SETTINGS",()=>this.showSettings()),l(ni.wrench,"GARAGE",()=>this.showGarage()),l(ni.map,"MAP",()=>this.showMap()),l(ni.photo,"PHOTO",()=>{this.close(),this.cb.onPhoto()});let c=!1,h=0;const u=l(ni.rst,"RESTART",()=>{c?(clearTimeout(h),this.close(),this.cb.onRestart()):(c=!0,u.classList.add("wd-armed"),u.querySelector("span").textContent="SURE? TAP AGAIN",h=window.setTimeout(()=>{c=!1,u.classList.remove("wd-armed"),u.querySelector("span").textContent="RESTART"},2600))});u.classList.add("wd-wide"),t.appendChild(a),t.appendChild(Ct("div","wd-sechead","<span>SESSION</span>"));const d=e.bestLap>0?gs(e.bestLap):"--",m=(p,f)=>`<div><b>${p}</b><span>${f}</span></div>`,g=Ct("div","wd-stats");g.innerHTML=m(e.distKm.toFixed(1),"KM DRIVEN")+m(String(e.score),"SCORE")+m(String(e.bestDrift),"TOP DRIFT")+m(d,"BEST LAP")+m(String(e.topKmh),"TOP KM/H")+m(e.clock,"IN-GAME"),t.appendChild(g);const v=matchMedia("(pointer: coarse)").matches;t.appendChild(Ct("div","wd-note",v?"Pedals to drive · DRIFT button for handbrake slides · top bar: camera, map, reset, photo, AUTO, fullscreen, pause":"W/S gas+brake · A/D steer · SPACE handbrake · C camera · R reset · H horn · M map · F fullscreen · ESC pause"))}drawRibbon(t){if(!this.segProvider||!this.playerPos)return;const e=t.getContext("2d"),n=t.width,s=t.height,r=this.playerPos(),o=620,a=g=>(g-r.x)/o*n+n/2,l=g=>(g-r.z)/o*s+s/2,c=e.createRadialGradient(n/2,s/2,10,n/2,s/2,n*.6);c.addColorStop(0,"rgba(255,179,64,0.10)"),c.addColorStop(1,"rgba(255,179,64,0)"),e.fillStyle=c,e.fillRect(0,0,n,s);const h=this.segProvider(),u=()=>{e.beginPath();for(let g=0;g<h.length;g+=8)e.moveTo(a(h[g]),l(h[g+2])),e.lineTo(a(h[g+3]),l(h[g+5]))};e.lineCap="round",e.lineJoin="round",e.strokeStyle="rgba(255,255,255,0.10)",e.lineWidth=13,u(),e.stroke(),e.strokeStyle="rgba(38,44,56,0.95)",e.lineWidth=9,u(),e.stroke(),e.setLineDash([10,12]),e.strokeStyle="rgba(255,179,64,0.85)",e.lineWidth=1.6,u(),e.stroke(),e.setLineDash([]);const d=a(r.x),m=l(r.z);e.fillStyle="#4dd2ff",e.shadowColor="#4dd2ff",e.shadowBlur=14,e.save(),e.translate(d,m),e.rotate(r.yaw),e.beginPath(),e.moveTo(13,0),e.lineTo(-8,8),e.lineTo(-4,0),e.lineTo(-8,-8),e.closePath(),e.fill(),e.restore(),e.shadowBlur=0}close(){this.open=!1,this.root.style.display="none",this.panel.style.display="none",this.cancelBind()}startBind(t){this.cancelBind(),this.listenBind=t,this.showSettings(),this.bindHandler=e=>{e.preventDefault(),e.stopPropagation(),this.cancelBind(),e.code!=="Escape"&&this.store.set("binds",{...this.store.data.binds,[t]:e.code}),this.showSettings()},window.addEventListener("keydown",this.bindHandler,!0)}cancelBind(){this.bindHandler&&(window.removeEventListener("keydown",this.bindHandler,!0),this.bindHandler=null),this.listenBind=null}showSubScreen(t){this.open=!0,this.root.style.display="flex",this.panel.style.display="flex",this.panelHead.style.display="flex",this.panelHead.classList.remove("wd-head-plain"),this.panelHead.querySelector(".wd-backbtn").style.display="flex",this.panelTitle.textContent=t,this.panelBody.innerHTML=""}showSettings(){this.showSubScreen("SETTINGS");const t=this.store.data,e=this.panelTabs;e.style.display="flex",e.innerHTML="";const n=this.panelBody;let s=this.settingsTab;const r=()=>{if(n.innerHTML="",s==="gfx"){const c=["off","low","medium","high","ultra"],h=Ct("div","wd-row");h.appendChild(Ct("span","wd-label","QUALITY PRESET"));const u=Ct("div","wd-seg");for(const d of c){const m=Ct("button","wd-segbtn"+(t.preset===d?" wd-on":""),d.toUpperCase());m.addEventListener("click",()=>{this.store.applyPreset(d),this.cb.onSettingsChanged("preset"),r()}),u.appendChild(m)}h.appendChild(u),n.appendChild(h),n.appendChild(de("RENDER SCALE",.5,2,.05,()=>t.renderScale,d=>this.store.set("renderScale",d))),n.appendChild(ii("MATERIALS",["FLAT","STYLIZED","REALISTIC"],()=>t.materials,d=>this.store.set("materials",d))),n.appendChild(ii("SHADOWS",["OFF","1K","2K","4K"],()=>t.shadows,d=>this.store.set("shadows",d))),n.appendChild(de("DRAW DISTANCE",350,2400,50,()=>t.fogDistance,d=>this.store.set("fogDistance",d))),n.appendChild(ii("TERRAIN MESH",["LO","MED","HI"],()=>t.terrainLod,d=>this.store.set("terrainLod",d))),n.appendChild(de("VEGETATION",0,1,.05,()=>t.vegetation,d=>this.store.set("vegetation",d))),n.appendChild(de("PARTICLES",0,1,.05,()=>t.particles,d=>this.store.set("particles",d))),n.appendChild(ii("SKID MARKS",["OFF","FADING","PERSIST"],()=>t.skidMarks,d=>this.store.set("skidMarks",d))),n.appendChild(Ce("BLOOM",()=>t.bloom,d=>this.store.set("bloom",d),t.materials===0?"NEEDS MATERIALS > FLAT":void 0)),n.appendChild(Ce("VIGNETTE",()=>t.vignette,d=>this.store.set("vignette",d))),n.appendChild(Ce("FILM GRAIN",()=>t.grain,d=>this.store.set("grain",d))),n.appendChild(Ce("FXAA",()=>t.fxaa,d=>this.store.set("fxaa",d))),n.appendChild(Ce("DYN. RESOLUTION",()=>t.dynamicRes,d=>this.store.set("dynamicRes",d))),n.appendChild(Ce("DAY CYCLE",()=>t.dayCycle,d=>{this.store.set("dayCycle",d),this.showSettings()})),n.appendChild(de("TIME OF DAY",0,24,.25,()=>t.dayTime,d=>this.store.set("dayTime",d),void 0,t.dayCycle?"AUTO — DAY CYCLE ON":void 0))}if(s==="cam"&&(n.appendChild(de("FIELD OF VIEW",55,100,1,()=>t.fov,c=>this.store.set("fov",c))),n.appendChild(Ce("SPEED FOV BOOST",()=>t.fovBoost,c=>this.store.set("fovBoost",c))),n.appendChild(Ce("CAMERA SHAKE",()=>t.camShake,c=>this.store.set("camShake",c))),n.appendChild(Ce("INVERT LOOK Y",()=>t.invertLookY,c=>this.store.set("invertLookY",c)))),s==="input"){n.appendChild(ii("TOUCH STEERING",["BUTTONS","TILT","SLIDER"],()=>["buttons","tilt","slider"].indexOf(t.steerScheme),h=>{this.store.set("steerScheme",["buttons","tilt","slider"][h]),this.cb.onSettingsChanged("steerScheme")})),n.appendChild(de("TILT SENSITIVITY",.5,3,.1,()=>t.tiltSens,h=>this.store.set("tiltSens",h))),n.appendChild(de("STEER SENSITIVITY",.5,2,.05,()=>t.steerSens,h=>this.store.set("steerSens",h))),n.appendChild(ii("DRIFT ASSISTS",["OFF","COUNTERSTEER","STABILITY"],()=>t.assist,h=>this.store.set("assist",h))),n.appendChild(Ce("AUTO GEARBOX",()=>t.autoGear,h=>this.store.set("autoGear",h))),n.appendChild(Ce("AUTO STEER (AI)",()=>t.autoSteer,h=>this.store.set("autoSteer",h))),n.appendChild(Ce("AUTO SPEED (CRUISE)",()=>t.autoSpeed,h=>this.store.set("autoSpeed",h))),n.appendChild(de("CRUISE TARGET",40,200,5,()=>t.cruiseSpeed,h=>this.store.set("cruiseSpeed",h),h=>`${Math.round(h)} KM/H`));const c=Ct("div","wd-note",this.listenBind?"PRESS A KEY NOW · ESC CANCELS":"TAP AN ACTION TO REBIND ITS KEY");n.appendChild(c);for(const h of Object.keys(Ol)){const u=Ct("button","wd-btn wd-bindrow"+(this.listenBind===h?" wd-accent":""));u.innerHTML=`<span>${Ol[h]}</span><b>${this.listenBind===h?"PRESS KEY…":Kg(t.binds[h])}</b>`,this.listenBind===h&&u.classList.add("wd-listening"),u.addEventListener("click",d=>{if(d.stopPropagation(),this.listenBind===h){this.listenBind=null,this.showSettings();return}this.startBind(h)}),n.appendChild(u)}}if(s==="hud"&&(n.appendChild(ii("SPEED UNITS",["KMH","MPH"],()=>t.units==="kmh"?0:1,c=>this.store.set("units",c===0?"kmh":"mph"))),n.appendChild(Ce("FPS / TIMINGS",()=>t.showFps,c=>this.store.set("showFps",c))),n.appendChild(Ce("TIRE TELEMETRY",()=>t.showTelemetry,c=>this.store.set("showTelemetry",c)))),s==="audio"){const c=this.cb.audioState(),h=c==="running",u=Ct("div","wd-row wd-audiostat"+(h?" wd-ok":" wd-warn"),`<span>SOUND ENGINE</span><b>${c.toUpperCase()}</b>`);n.appendChild(u),h||n.appendChild(Ct("div","wd-note","Not running yet — close this menu and tap the road once. Browsers only allow sound to start on a touch or key press.")),n.appendChild(de("MASTER",0,1,.05,()=>t.volMaster,d=>this.store.set("volMaster",d))),n.appendChild(de("ENGINE",0,1,.05,()=>t.volEngine,d=>this.store.set("volEngine",d))),n.appendChild(de("TIRES",0,1,.05,()=>t.volTires,d=>this.store.set("volTires",d))),n.appendChild(de("WIND",0,1,.05,()=>t.volWind,d=>this.store.set("volWind",d)))}n.appendChild(a)},o=(c,h)=>{const u=Ct("button","wd-tabbtn"+(s===h?" wd-on":""),c);u.addEventListener("click",()=>{this.settingsTab=h,s=h,e.querySelectorAll(".wd-tabbtn").forEach(d=>d.classList.remove("wd-on")),u.classList.add("wd-on"),r()}),e.appendChild(u)},a=Ct("button","wd-btn wd-danger","RESET ALL DEFAULTS");let l=!1;a.addEventListener("click",()=>{if(!l){l=!0,a.textContent="TAP AGAIN TO CONFIRM RESET",setTimeout(()=>{l=!1,a.textContent="RESET ALL DEFAULTS"},2500);return}this.store.replace(Vc()),this.showSettings()}),o("GRAPHICS","gfx"),o("CAMERA","cam"),o("INPUT","input"),o("HUD","hud"),o("AUDIO","audio"),r()}showGarage(){this.showSubScreen("GARAGE / TUNING"),this.panelTabs.style.display="none",this.panelTabs.innerHTML="";const t=this.store.data,e=this.panelBody,n=()=>this.cb.tuning();e.appendChild(de("TIRE GRIP",.8,1.3,.01,()=>n().tireGrip,u=>this.cb.setTuning("tireGrip",u))),e.appendChild(de("SPRINGS FRONT",.6,1.8,.05,()=>n().springF,u=>this.cb.setTuning("springF",u))),e.appendChild(de("SPRINGS REAR",.6,1.8,.05,()=>n().springR,u=>this.cb.setTuning("springR",u))),e.appendChild(de("ANTI-ROLL BAR",.4,1.6,.05,()=>n().arb,u=>this.cb.setTuning("arb",u))),e.appendChild(de("DIFF LOCK",0,1,.05,()=>n().diffLock,u=>this.cb.setTuning("diffLock",u))),e.appendChild(de("BRAKE BIAS F",.5,.8,.01,()=>n().brakeBias,u=>this.cb.setTuning("brakeBias",u))),e.appendChild(de("STEER ANGLE",20,42,1,()=>n().steerMaxDeg,u=>this.cb.setTuning("steerMaxDeg",u))),e.appendChild(de("STEER SPD-SENS",0,1,.05,()=>n().steerSpeedSens,u=>this.cb.setTuning("steerSpeedSens",u))),e.appendChild(de("ENGINE POWER",.7,1.5,.05,()=>n().power,u=>this.cb.setTuning("power",u))),e.appendChild(Ce("AWD",()=>!!n().awd,u=>this.cb.setTuning("awd",u)));const s=Ct("div","wd-row");s.appendChild(Ct("span","wd-label","SETUPS"));const r=Ct("div","wd-seg"),o={tireGrip:Ze.tuneTireGrip,springF:Ze.tuneSpringF,springR:Ze.tuneSpringR,arb:Ze.tuneARB,diffLock:Ze.tuneDiffLock,brakeBias:Ze.tuneBrakeBias,steerMaxDeg:Ze.tuneSteerMax,steerSpeedSens:Ze.tuneSteerSpeedSens,power:Ze.tunePower,awd:Ze.tuneAWD},a=(u,d)=>{const m=Ct("button","wd-segbtn",u);m.addEventListener("click",()=>{for(const[g,v]of Object.entries(d))this.cb.setTuning(g,v);this.showGarage()}),r.appendChild(m)};a("STOCK",{...o}),a("GRIP",{...o,tireGrip:1.2,springF:1.2,springR:1.15,arb:.8,diffLock:.3,steerMaxDeg:32}),a("DRIFT",{...o,tireGrip:.94,springF:.9,springR:.75,arb:1.35,diffLock:.75,steerMaxDeg:42,steerSpeedSens:.3,power:1.15}),a("RALLY",{...o,tireGrip:1.05,springF:.8,springR:.9,arb:1.1,diffLock:.6,steerMaxDeg:40,steerSpeedSens:.4,brakeBias:.6,power:1.05,awd:!0}),s.appendChild(r),e.appendChild(s);const l=Ct("div","wd-row");l.appendChild(Ct("span","wd-label","PAINT"));const c=["#e8542f","#4dd2ff","#7ce07c","#ffd23e","#d94fd4","#e8e8ea","#2a2d35","#ff3b6b"],h=Ct("div","wd-swatches");for(const u of c){const d=Ct("button","wd-swatch");d.style.background=u,t.paint.toLowerCase()===u.toLowerCase()&&d.classList.add("wd-on"),d.addEventListener("click",()=>{this.store.set("paint",u),this.cb.onSettingsChanged("paint"),this.showGarage()}),h.appendChild(d)}l.appendChild(h),e.appendChild(l)}showMap(){this.showSubScreen("MAP & TELEPORT"),this.panelTabs.style.display="none",this.panelTabs.innerHTML="";const t=this.panelBody,e=Ct("div","wd-mapwrap"),n=document.createElement("canvas");n.width=640,n.height=400,n.className="wd-map",e.appendChild(n),t.appendChild(e),this.mapCanvas=n;const s=Ct("div","wd-row wd-zones");Le.forEach((o,a)=>{const l=Ct("button","wd-btn wd-zonebtn",o.label);l.addEventListener("click",()=>{this.close(),this.cb.onTeleport(a)}),s.appendChild(l)}),t.appendChild(s);const r=Ct("div","wd-note","One endless procedural road — it keeps generating ahead of you forever. Zone buttons teleport instantly.");t.appendChild(r),this.drawMap()}drawMap(){if(!this.mapCanvas||!this.segProvider||!this.playerPos)return;const t=this.mapCanvas.getContext("2d"),e=640,n=400;t.fillStyle="#0a0e16",t.fillRect(0,0,e,n);const s=this.playerPos(),r=5200,o=c=>(c-s.x)/r*e+e/2,a=c=>(c-s.z)/r*n+n/2;t.strokeStyle="rgba(255,255,255,0.06)";for(const c of[1e3,2e3])t.beginPath(),t.arc(e/2,n/2,c/r*e,0,Math.PI*2),t.stroke();const l=this.segProvider();t.strokeStyle="rgba(170,182,200,0.65)",t.lineWidth=2,t.beginPath();for(let c=0;c<l.length;c+=8)t.moveTo(o(l[c]),a(l[c+2])),t.lineTo(o(l[c+3]),a(l[c+5]));t.stroke();for(const c of Le)t.fillStyle="#ffb340",t.beginPath(),t.arc(o(c.x),a(c.z),6,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,0.75)",t.font="10px monospace",t.textAlign="center",t.fillText(c.label,o(c.x),a(c.z)-10);t.fillStyle="#4dd2ff",t.save(),t.translate(e/2,n/2),t.rotate(s.yaw),t.beginPath(),t.moveTo(9,0),t.lineTo(-6,5.5),t.lineTo(-6,-5.5),t.closePath(),t.fill(),t.restore()}updateMapLive(){this.open&&this.mapCanvas&&this.drawMap()}}function Ct(i,t,e){const n=document.createElement(i);return n.className=t,e!==void 0&&(n.innerHTML=e),n}function Kg(i){return i.startsWith("Key")?i.slice(3):i.startsWith("Digit")||i.startsWith("Arrow")?i.slice(5):i.startsWith("Numpad")?"NUM "+i.slice(6):{Space:"SPACE",ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",ControlRight:"R-CTRL",AltLeft:"L-ALT",AltRight:"R-ALT",Enter:"ENTER",Escape:"ESC",Tab:"TAB",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",CapsLock:"CAPS"}[i]??i.toUpperCase()}function de(i,t,e,n,s,r,o,a){const l=Ct("div","wd-row wd-sliderow");l.appendChild(Ct("span","wd-label",i));const c=document.createElement("input");c.type="range",c.min=String(t),c.max=String(e),c.step=String(n),c.value=String(s());const h=Ct("span","wd-val",a??(o?o(s()):String(s())));a&&(c.disabled=!0,l.classList.add("wd-disabled"));let u=0;return c.addEventListener("input",()=>{const d=Number(c.value);h.textContent=o?o(d):String(d),clearTimeout(u),u=window.setTimeout(()=>r(d),60)}),l.appendChild(c),l.appendChild(h),l}function ii(i,t,e,n){const s=Ct("div","wd-row");s.appendChild(Ct("span","wd-label",i));const r=Ct("div","wd-seg");return t.forEach((o,a)=>{const l=Ct("button","wd-segbtn"+(e()===a?" wd-on":""),o);l.addEventListener("click",()=>{n(a),s.querySelectorAll(".wd-segbtn").forEach(c=>c.classList.remove("wd-on")),l.classList.add("wd-on")}),r.appendChild(l)}),s.appendChild(r),s}function Ce(i,t,e,n){const s=Ct("div","wd-row");s.appendChild(Ct("span","wd-label",n?`${i} ·`:i));const r=Ct("div","wd-seg"),o=Ct("button","wd-segbtn"+(n||!t()?" wd-on":""),n??"OFF"),a=Ct("button","wd-segbtn"+(!n&&t()?" wd-on":""),"ON");return n?(o.classList.add("wd-disabled"),a.classList.add("wd-disabled")):(o.addEventListener("click",()=>{e(!1),o.classList.add("wd-on"),a.classList.remove("wd-on")}),a.addEventListener("click",()=>{e(!0),a.classList.add("wd-on"),o.classList.remove("wd-on")})),r.appendChild(o),r.appendChild(a),s.appendChild(r),s}const Zg=`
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
`;class jg{canvas;trace=[];visible=!1;constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=300,this.canvas.height=168,this.canvas.className="hud-telemetry",this.canvas.style.cssText=`
      position: absolute; pointer-events: none;
      left: calc(12px + var(--safe-l)); top: calc(26px + var(--safe-t));
      background: rgba(8,12,20,0.62); border-radius: 10px; display: none;
      border: 1px solid rgba(255,255,255,0.12);
    `,document.getElementById("ui").appendChild(this.canvas)}setVisible(t){this.visible=t,this.canvas.style.display=t?"block":"none"}update(t){if(!this.visible)return;const e=this.canvas.getContext("2d");e.clearRect(0,0,300,168);const n=84,s=84,r=62;e.strokeStyle="rgba(255,255,255,0.15)",e.lineWidth=1,e.beginPath(),e.arc(n,s,r,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(n,s,r/2,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(n-r,s),e.lineTo(n+r,s),e.moveTo(n,s-r),e.lineTo(n,s+r),e.stroke(),this.trace.push([t.ayB,t.axB]),this.trace.length>130&&this.trace.shift(),e.strokeStyle="rgba(255,179,64,0.55)",e.lineWidth=1.5,e.beginPath(),this.trace.forEach(([l,c],h)=>{const u=n+l/20*r,d=s-c/20*r;h===0?e.moveTo(u,d):e.lineTo(u,d)}),e.stroke(),e.fillStyle="#4dd2ff",e.beginPath(),e.arc(n+t.ayB/20*r,s-t.axB/20*r,4,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255,255,255,0.6)",e.font="9px monospace",e.textAlign="center",e.fillText("G-G CIRCLE",n,160);const o=["FL","FR","RL","RR"],a=180;for(let l=0;l<4;l++){const c=t.wheels[l],h=18+l*36;e.fillStyle="rgba(255,255,255,0.6)",e.font="10px monospace",e.textAlign="left",e.fillText(o[l],a,h-4);const u=Math.min(1,Math.abs(c.slipAngle)/.9);e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(a+26,h-12,100,8),e.fillStyle=u>.55?"#ff5238":"#ffb340",e.fillRect(a+26,h-12,u*100,8);const d=Math.min(1,c.Fz/6200);e.fillStyle="rgba(255,255,255,0.12)",e.fillRect(a+26,h+0,100,5),e.fillStyle="#4dd2ff",e.fillRect(a+26,h+0,d*100,5)}}}class $g{current=0;total=0;best=0;multiplier=1;active=!1;idleTime=0;endGrace=.8;onBank=null;onDrop=null;constructor(){try{this.best=Number(localStorage.getItem("webdrifter.best")||0)}catch{this.best=0}}update(t,e,n,s,r){if(e&&!r&&n>7&&s>11){this.active=!0,this.idleTime=0;const a=n*s*t*.55;this.current+=a*this.multiplier,this.multiplier=Math.min(6,this.multiplier+t*.22)}else if(this.active){if(r||s>120){this.onDrop&&this.current>30&&this.onDrop(this.current),this.current=0,this.multiplier=1,this.active=!1,this.idleTime=0;return}if(this.idleTime+=t,this.idleTime>this.endGrace){const a=Math.round(this.current);if(a>25){if(this.total+=a,this.total>this.best){this.best=this.total;try{localStorage.setItem("webdrifter.best",String(this.best))}catch{}}this.onBank&&this.onBank(a,this.multiplier)}this.current=0,this.multiplier=1,this.active=!1}}}reset(){this.current=0,this.total=0,this.multiplier=1,this.active=!1}}const sc="webdrifter.benched.v1",rc="webdrifter.lapbest.v1";class Jg{constructor(t,e,n){this.onBoot=e,this.settings=n,this.dayTime=n.data.dayTime,this.renderer=new $m({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Ge,this.renderer.toneMapping=ca,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ac,this.camera=new je(n.data.fov,Ee.vw/Ee.vh,.3,3e3),this.fog=new ba(10336464,1.35/n.data.fogDistance),this.scene.fog=this.fog,e(.1,"GENERATING THE ENDLESS ROAD"),this.world=new N0(77),e(.25,"BUILDING DRIFT ZONES"),P0(this.world.net,this.world.terrain,55),e(.45,"STREAMING TERRAIN"),this.chunks=new G0(this.world),this.scene.add(this.chunks.group),this.markings=new X0(this.world.net,(g,v)=>{const p={h:0,surf:0,roadW:0,lotW:0};return this.world.ground(g,v,p),p.h}),this.scene.add(this.markings.group),this.props=new $0(this.world,n.data.vegetation),this.scene.add(this.props.group),this.scene.add(this.skids.mesh),this.scene.add(this.particles.points),this.lapMarker=new $e;const s=new gn({color:16777215}),r=new ae(new xn(9,.06,1.1),s);r.position.y=.05,this.lapMarker.add(r);for(const g of[-1,1]){const v=new ae(new xn(.35,1.7,.35),s);v.position.set(g*4.7,.85,0),this.lapMarker.add(v)}this.lapMarker.visible=!1,this.scene.add(this.lapMarker);try{this.lap.best=parseFloat(localStorage.getItem(rc)||"0")||0}catch{}this.sky=new yg,this.scene.add(this.sky.mesh),this.scene.add(this.sky.sun),this.scene.add(this.sky.ambient),this.sky.sun.castShadow=!0,this.sky.sun.shadow.bias=-4e-4,this.car=mg();const o=this.world.spawnPoint();this.car.x=o.x,this.car.z=o.z,this.car.yaw=o.heading,this.car.y=o.y+.36,this.carVisual=Mg(parseInt(n.data.paint.slice(1),16)),this.scene.add(this.carVisual.group),this.postfx=new Ng(this.scene,this.camera,this.renderer),this.rig=new Bg(this.camera),this.rig.setGroundFn((g,v)=>{const p={h:0,surf:0};return this.world.ground(g,v,p),p.h}),this.input=new d0(n.data),this.hud=new Hg(n.data.units),this.telemetry=new jg,this.loop=new h0(1/120),this.loop.onStep=g=>this.step(g),this.loop.onRender=g=>this.render(g),this.loop.onFps=g=>{this.fpsAvg=g};const a={onResume:()=>{this.menus.close(),this.paused=!1,this.touch?.setVisible(!0)},onTeleport:g=>this.teleport(g),onPhoto:()=>this.enterPhoto(),onSettingsChanged:g=>{},onRestart:()=>this.restart(),tuning:()=>this.tuning,setTuning:(g,v)=>{const f={tireGrip:"tuneTireGrip",springF:"tuneSpringF",springR:"tuneSpringR",arb:"tuneARB",diffLock:"tuneDiffLock",brakeBias:"tuneBrakeBias",steerMaxDeg:"tuneSteerMax",steerSpeedSens:"tuneSteerSpeedSens",power:"tunePower",awd:"tuneAWD"}[g];f&&this.settings.set(f,v),this.tuning[g]=v},lapInfo:()=>({last:this.lap.last,best:this.lap.best}),audioState:()=>this.audio.state,sessionStats:()=>{const g=Math.floor(this.dayTime)%24,v=Math.floor(this.dayTime%1*60);return{distKm:this.odo/1e3,score:Math.round(this.scoring.total),bestDrift:Math.round(this.scoring.best),bestLap:this.lap.best,clock:`${String(g).padStart(2,"0")}:${String(v).padStart(2,"0")}`,topKmh:Math.round(this.topKmh),auto:this.lastAutoMode}}};this.menus=new Yg(n,a),this.menus.setProviders(()=>{const g=[];return this.world.net.collectNear(this.car.x,this.car.z,2600,g),g},()=>({x:this.car.x,z:this.car.z,yaw:this.car.yaw})),this.touchDevice&&(this.touch=new An(this.input,n.data),this.touch.onMap=()=>this.toggleMap(),this.touch.onPause=()=>this.togglePause(),this.touch.onPhotoExit=()=>this.exitPhoto(),this.touch.onPhotoSave=()=>this.savePhoto(),this.touch.setVisible(!0));const l=()=>this.input.touchState();this.topbar=new Xg({onCam:()=>{l().camNext=!0,setTimeout(()=>{l().camNext=!1},120)},onMap:()=>this.toggleMap(),onReset:()=>{l().reset=!0,setTimeout(()=>{l().reset=!1},120)},onPhoto:()=>{this.photoMode||this.enterPhoto()},onAuto:()=>this.cycleAuto(),onFullscreen:()=>this.toggleFullscreen(),onPause:()=>this.togglePause()}),this.scoring.onBank=g=>{this.hud.toast(`DRIFT BANKED +${g}`),this.audio.bankJingle();try{navigator.vibrate?.([18,40,18])}catch{}},this.scoring.onDrop=()=>{this.hud.toast("DRIFT LOST")},window.addEventListener("keydown",g=>{g.code==="Escape"?this.photoMode?this.exitPhoto():this.togglePause():g.code==="KeyM"&&!this.menus.open&&!this.photoMode?this.toggleMap():g.code==="KeyF"&&!this.menus.open&&!this.photoMode&&this.toggleFullscreen()});const c=()=>this.audio.unlock();window.addEventListener("pointerdown",c,{passive:!0}),window.addEventListener("keydown",c,{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?this.audio.suspendCtx():this.audio.unlock()});let h=!1,u=0,d=0;t.addEventListener("pointerdown",g=>{g.button===0&&(h=!0,u=g.clientX,d=g.clientY)}),window.addEventListener("pointermove",g=>{h&&(this.input.mouseLook((g.clientX-u)*.0042,(g.clientY-d)*.0038),u=g.clientX,d=g.clientY)}),window.addEventListener("pointerup",()=>{h=!1}),window.addEventListener("wheel",g=>{this.input.wheelZoom(Math.exp(rt(g.deltaY,-240,240)*.0012))},{passive:!0});const m=()=>this.resize();window.addEventListener("resize",m),window.addEventListener("wd-orient",m),this.resize(),this.applySettings(null),this.updateCarVisual(.016,!0),this.settings.onChange.push((g,v)=>this.applySettings(v)),e(.9,"CALIBRATING")}renderer;scene=new Jm;camera;sky;postfx;fog;world;chunks;markings;props;car;tuning={...ig};carVisual;carInput={throttle:0,brake:0,steer:0,handbrake:!1,clutchKick:!1,shiftUp:!1,shiftDown:!1};input;loop;audio=new Gg;skids=new Fg;particles=new Og;hud;touch=null;topbar;menus;telemetry;scoring=new $g;settings;rig;paused=!1;photoMode=!1;frameInput=null;wheelSpin=[0,0,0,0];minimapTimer=0;brakeHold=0;photoCapLevel=!1;currentZone=-1;lapMarker;lastMarkPos=[null,null,null,null].map(()=>({x:0,y:0,z:0}));lap={active:!1,current:0,last:0,best:0,startX:0,startZ:0,dirX:1,dirZ:0,minTime:12};smokeAcc=0;worldStreamAcc=0;lastChunkKeys="";propsTimer=0;govScale=1;govTimer=0;fpsAvg=60;bench=null;time=0;dayTime;touchDevice=wa();odo=0;topKmh=0;audioWatch=0;obsBuf=[];roadHint=0;autoHint=0;autoState=xg();stuckTimer=0;auto={steer:0,throttle:0,brake:0,active:!1};lastAutoMode="";applySettings(t){const e=this.settings.data;if(this.hud.setUnits(e.units),this.applyPixelRatio(),e.shadows===0)this.renderer.shadowMap.enabled=!1,this.sky.sun.castShadow=!1;else{this.renderer.shadowMap.enabled=!0,this.sky.sun.castShadow=!0;const s=[1024,2048,4096][e.shadows-1];this.sky.sun.shadow.mapSize.x!==s&&(this.sky.sun.shadow.mapSize.set(s,s),this.sky.sun.shadow.map?.dispose(),this.sky.sun.shadow.map=null)}this.fog.density=1.35/e.fogDistance,this.camera.far=e.fogDistance+400,this.camera.fov=e.fov,this.camera.updateProjectionMatrix(),this.sky.setExtent(this.camera.far),this.scene.background=this.fog.color;const n=Kc(e.materials);this.chunks.setMaterial(n),this.props.vegetation!==e.vegetation&&(this.props.vegetation=e.vegetation,this.props.rebuildAround(this.car.x,this.car.z,this.chunks.keys())),this.particles.amount=e.particles,this.skids.enabled=e.skidMarks!==0,this.skids.persistent=e.skidMarks===2,this.rig.fovBoost=e.fovBoost,this.rig.shakeEnabled=e.camShake,this.tuning.tireGrip=e.tuneTireGrip,this.tuning.springF=e.tuneSpringF,this.tuning.springR=e.tuneSpringR,this.tuning.arb=e.tuneARB,this.tuning.diffLock=e.tuneDiffLock,this.tuning.brakeBias=e.tuneBrakeBias,this.tuning.steerMaxDeg=e.tuneSteerMax,this.tuning.steerSpeedSens=e.tuneSteerSpeedSens,this.tuning.steerSens=e.steerSens,this.tuning.power=e.tunePower,this.tuning.awd=e.tuneAWD,this.tuning.autoGear=e.autoGear,this.tuning.assist=e.assist,this.carVisual.setPaint(parseInt(e.paint.slice(1),16)),this.audio.setVolumes(e.volMaster,e.volEngine,e.volTires,e.volWind),this.touch&&(this.touch.applyScheme(),this.touch.setManualMode(!e.autoGear),e.steerScheme==="tilt"&&this.touch.requestTilt().then(s=>{s||this.hud.toast("TILT PERMISSION DENIED — USE BUTTONS",3e3)})),this.dayTime=e.dayTime,this.hud.setMinimapSegs(this.segsForMinimap())}collideWorld(){const t=this.car,e=this.obsBuf;e.length=0,this.props.collectObstacles(t.x,t.z,3.4,e);for(let n=0;n+2<e.length;n+=3){const s=e[n],r=e[n+1],a=e[n+2]+.9;let l=t.x-s,c=t.z-r;const h=l*l+c*c;if(h>=a*a)continue;const u=Math.max(Math.sqrt(h),.01);l/=u,c/=u,t.x=s+l*a,t.z=r+c*a;const d=t.vx*l+t.vz*c;if(d>=0)continue;const m=-d;t.vx-=l*d*1.38,t.vz-=c*d*1.38,t.vx*=.94,t.vz*=.94;const g=Math.sin(t.yaw),v=Math.cos(t.yaw),p=l*-g+c*v;if(t.yawRate=rt(t.yawRate-p*Math.min(2.2,m*.16),-3.6,3.6),m>1.2){this.audio.thump(rt(m/12,.3,1));try{navigator.vibrate?.([26,46,18])}catch{}}}}updateAuto(t){const e=this.settings.data,n=this.paused||this.photoMode||this.rig.mode==="free",s=!n&&e.autoSteer&&e.autoSpeed?"PILOT":!n&&e.autoSteer?"STEER":!n&&e.autoSpeed?"SPEED":"";if(s!==this.lastAutoMode&&(this.lastAutoMode=s,this.topbar.setAutoMode(s),this.hud.setAuto(s===""?"":`AUTO ${s}`)),s===""){this.auto.active=!1;return}this.auto.active=!0;const r=_g(this.world.path,this.car,t,e.cruiseSpeed,e.autoSteer,e.autoSpeed,this.autoState);this.autoHint=this.autoState.hint,e.autoSteer&&(this.auto.steer=r.steer),e.autoSpeed&&(this.auto.throttle=r.throttle,this.auto.brake=r.brake),r.recapture?(this.stuckTimer+=t,(this.stuckTimer>4.2||Math.abs(this.car.speed)<1.2&&this.stuckTimer>1.4)&&(this.stuckTimer=0,this.respawn())):this.stuckTimer=0}lastRatio=0;lastVw=0;lastVh=0;_gq={h:0,surf:0};_gc=[0,0,0,0];groundPhys(t,e,n){this.world.ground(t,e,n);const s=128/44,r=Math.floor(t/s)*s,o=Math.floor(e/s)*s,a=(t-r)/s,l=(e-o)/s,c=this._gq,h=this._gc;this.world.ground(r,o,c),h[0]=c.h,this.world.ground(r+s,o,c),h[1]=c.h,this.world.ground(r,o+s,c),h[2]=c.h,this.world.ground(r+s,o+s,c),h[3]=c.h,n.h=a+l<=1?h[0]+(h[2]-h[0])*l+(h[1]-h[0])*a:h[3]+(h[2]-h[3])*(1-a)+(h[1]-h[3])*(1-l)}applyPixelRatio(){const t=this.settings.data,e=Math.min(devicePixelRatio||1,2),n=t.materials>=2?2:this.touchDevice?1:1.3,s=Math.min(e*t.renderScale*this.govScale,n),r=Ee.vw,o=Ee.vh;s===this.lastRatio&&r===this.lastVw&&o===this.lastVh||(this.lastRatio=s,this.lastVw=r,this.lastVh=o,this.renderer.setPixelRatio(s),this.renderer.setSize(r,o,!1),this.camera.aspect=r/o,this.camera.updateProjectionMatrix(),this.postfx.setSize(r,o,s))}resize(){this.applyPixelRatio()}segsForMinimap(){const t=[];return this.world.net.collectNear(this.car.x,this.car.z,430,t),t}togglePause(){this.photoMode||(this.menus.open?(this.menus.close(),this.paused=!1,this.touch?.setVisible(!0)):(this.paused=!0,this.touch?.setVisible(!1),this.menus.showPause()))}toggleMap(){this.photoMode||(this.menus.open?(this.menus.close(),this.paused=!1,this.touch?.setVisible(!0)):(this.paused=!0,this.touch?.setVisible(!1),this.menus.showMap()))}toggleFullscreen(){const t=document.documentElement,e=document,n=document.fullscreenElement??e.webkitFullscreenElement;try{n?document.exitFullscreen?document.exitFullscreen():e.webkitExitFullscreen?.():(t.requestFullscreen?t.requestFullscreen():t.webkitRequestFullscreen?.())?.catch?.(()=>{})}catch{}}cycleAuto(){const t=this.settings,e=t.data.autoSteer,n=t.data.autoSpeed;!e&&!n?t.set("autoSteer",!0):e&&!n?(t.set("autoSteer",!1),t.set("autoSpeed",!0)):!e&&n?t.set("autoSteer",!0):(t.set("autoSteer",!1),t.set("autoSpeed",!1));const s=t.data,r=s.autoSteer&&s.autoSpeed?"AUTO PILOT":s.autoSteer?"AUTO STEER":s.autoSpeed?"AUTO SPEED":"AUTO OFF";this.hud.toast(r,1600)}teleport(t){const e=Le[t];if(this.currentZone=t,this.audio.thump(.5),e.kind==="circuit"){const n=this.world.net.query(e.x,e.z-e.r*.55);let s=!1;if(n[3]>=0){const[,o,,a]=n,l=this.world.net.segs[a];let c=l.bx-l.ax,h=l.bz-l.az;const u=Math.hypot(c,h)||1;c/=u,h/=u,this.placeCar(l.ax,l.az,o,Math.atan2(h,c)),this.lap.startX=l.ax,this.lap.startZ=l.az,this.lap.dirX=c,this.lap.dirZ=h,s=!0}if(!s){const o={h:0,surf:0};this.world.ground(e.x,e.z-e.r*.6,o),this.placeCar(e.x,e.z-e.r*.6,o.h,0),this.lap.startX=e.x,this.lap.startZ=e.z-e.r*.6,this.lap.dirX=1,this.lap.dirZ=0}this.lap.active=!0,this.lap.current=0;const r={h:0,surf:0};this.world.ground(this.lap.startX,this.lap.startZ,r),this.lapMarker.position.set(this.lap.startX,r.h,this.lap.startZ),this.lapMarker.rotation.y=Math.atan2(this.lap.dirX,this.lap.dirZ),this.lapMarker.visible=!0,this.hud.toast("DRIFT CIRCUIT — LAP TIMER ON")}else{if(this.lapMarker.visible=!1,e.kind==="figure8"){const n=e.x,s=e.z-e.r*.71,r=this.world.net.query(n,s);if(r[3]>=0){const[,o,,a]=r,l=this.world.net.segs[a];let c=l.bx-l.ax,h=l.bz-l.az;const u=Math.hypot(c,h)||1;c/=u,h/=u,this.placeCar(l.ax,l.az,o,Math.atan2(h,c))}else{const o={h:0,surf:0};this.world.ground(n,s,o),this.placeCar(n,s,o.h,.6)}}else{const n={h:0,surf:0};this.world.ground(e.x,e.z,n),this.placeCar(e.x,e.z,n.h,0)}this.lap.active=!1,this.hud.toast(e.label)}this.menus.close(),this.paused=!1,this.touch?.setVisible(!0)}placeCar(t,e,n,s){this.car.x=t,this.car.z=e,this.car.y=n+.36,this.car.gyPrev=n,this.car.yaw=s,this.car.vx=0,this.car.vz=0,this.car.vy=0,this.car.yawRate=0,this.car.gear=1,this.car.rpm=900,this.car.beta=0,this.car.driftAngleDeg=0,this.car.axB=0,this.car.ayB=0;for(const r of this.car.wheels)r.omega=0,r.slipAngle=0,r.slipRatio=0;this.lastMarkPos.forEach(r=>{r.x=t,r.y=n,r.z=e}),this.scoring.reset(),this.skids.clear()}respawn(){const[t,e,,n]=this.world.net.query(this.car.x,this.car.z),s=this.world.path.nearest(this.car.x,this.car.z,this.roadHint);if(this.roadHint=s.i,n>=0&&t<=s.dist+.001){const r=this.world.net.segs[n],o=r.bx-r.ax,a=r.bz-r.az,l=o*o+a*a||1,c=rt(((this.car.x-r.ax)*o+(this.car.z-r.az)*a)/l,0,1),h=Math.sqrt(l);this.placeCar(r.ax+o*c,r.az+a*c,e,Math.atan2(a/h,o/h))}else this.placeCar(s.x,s.z,s.y,s.heading);this.hud.toast("BACK ON THE ROAD")}restart(){this.scoring.total=0,this.lap.last=0;const t=this.currentZone===3;this.lap.active=t,t&&(this.lap.current=0),this.respawn(),this.touch?.setVisible(!0)}enterPhoto(){this.photoMode=!0,this.paused=!0,this.rig.set("photo"),this.hud.setCamLabel("PHOTO"),this.hud.toast(this.touchDevice?"PHOTO MODE — drag to orbit · pinch to zoom · SAVE snaps":"PHOTO MODE — drag to orbit · wheel to zoom · SPACE/E saves · P/ESC exits",4e3),this.touch&&(this.touch.setVisible(!0),this.touch.setPhotoMode(!0)),this.topbar.setPhotoMode(!0)}exitPhoto(){this.photoMode=!1,this.paused=!1,this.rig.set("chase"),this.hud.setCamLabel("CHASE"),this.touch&&this.touch.setPhotoMode(!1),this.topbar.setPhotoMode(!1)}savePhoto(){this.capture()}capture(){this.render(.016),this.renderer.domElement.toBlob(t=>{if(!t)return;const e=document.createElement("a");e.href=URL.createObjectURL(t),e.download="webdrifter.png",e.click(),this.hud.toast("PHOTO SAVED")})}step(t){if(this.time+=t,this.touch&&this.touch.update(),this.paused||this.photoMode){this.audio.duck(),this.audio.setHorn(!1);return}const e=this.frameInput??this.input.poll(t,!1),n=this.input.freeCamActive,s=this.carInput;if(s.throttle=n?0:e.throttle,s.brake=n?0:e.brake,s.steer=n?0:e.steer,s.handbrake=n?!1:e.handbrake,s.clutchKick=n?!1:e.clutchKick,s.shiftUp=e.shiftUp,s.shiftDown=e.shiftDown,this.auto.active&&!n){const h=this.settings.data;h.autoSpeed&&e.throttle<.12&&e.brake<.12&&(s.throttle=Math.max(s.throttle,this.auto.throttle),s.brake=Math.max(s.brake,this.auto.brake)),h.autoSteer&&Math.abs(e.steer)<.15&&(s.steer=this.auto.steer)}e.shiftUp=!1,e.shiftDown=!1,this.car.gear>=1&&this.car.speed<.6&&s.brake>.5&&s.throttle<.05?(this.brakeHold+=t,this.brakeHold>.55&&(this.car.gear=-1,this.brakeHold=0)):this.car.gear===-1&&this.car.speed<.6&&s.brake>.5&&s.throttle<.05?(this.brakeHold+=t,this.brakeHold>.55&&(this.car.gear=1,this.brakeHold=0)):this.brakeHold=0;const r=this.car.gear;this.bench&&(s.throttle=.85,s.brake=0,s.steer=Math.sin(this.time*.7)*.35,s.handbrake=!1,s.clutchKick=!1),gg(this.car,s,t,(h,u,d)=>this.groundPhys(h,u,d),this.tuning),this.collideWorld(),this.odo+=Math.hypot(this.car.vx,this.car.vz)*t;const o=Math.hypot(this.car.vx,this.car.vz)*3.6;o>this.topKmh&&(this.topKmh=o),r!==this.car.gear&&this.audio.shiftBlip();for(let h=0;h<4;h++)this.wheelSpin[h]+=this.car.wheels[h].omega*t;const a=Math.max(Math.abs(this.car.wheels[2].slipAngle),Math.abs(this.car.wheels[3].slipAngle),Math.abs(this.car.wheels[2].slipRatio),Math.abs(this.car.wheels[3].slipRatio),Math.abs(this.car.wheels[0].slipAngle)>.35?Math.abs(this.car.wheels[0].slipAngle):0);for(let h=0;h<4;h++){const u=this.car.wheels[h],d=h>=2?Math.abs(u.slipAngle)>.17||Math.abs(u.slipRatio)>.24||s.handbrake&&this.car.speed>3:Math.abs(u.slipAngle)>.32,m=this.lastMarkPos[h];if(d&&u.surf<=1&&this.skids.enabled){const g=Math.hypot(u.x-m.x,u.z-m.z);g>.35&&g<6?(this.skids.add(m.x,m.y,m.z,u.x,u.gh,u.z,.22,rt(a*1.7,.4,1.8)),m.x=u.x,m.y=u.gh,m.z=u.z):g>=6&&(m.x=u.x,m.y=u.gh,m.z=u.z)}else(!d||u.surf>1)&&(m.x=u.x,m.y=u.gh,m.z=u.z)}if(this.smokeAcc+=t,a>.3&&this.car.speed>4&&this.smokeAcc>.016){this.smokeAcc=0;for(const h of[2,3]){const u=this.car.wheels[h];u.surf>=2?this.car.speed>6&&this.particles.spawn(u.x,u.gh+.3,u.z,-this.car.vx,-this.car.vz,2.2,.9,3.4):this.particles.spawn(u.x,u.gh+.25,u.z,this.car.vx*.1,this.car.vz*.1,1.5,.75,2.6)}}const l=this.car.wheels[2].surf>=2&&this.car.wheels[3].surf>=2;if(this.scoring.update(t,this.car.drifting,this.car.speed,this.car.driftAngleDeg,l),this.lap.active){this.lap.current+=t;const h=Math.hypot(this.car.x-this.lap.startX,this.car.z-this.lap.startZ),u=Math.cos(this.car.yaw)*this.lap.dirX+Math.sin(this.car.yaw)*this.lap.dirZ>.15;if(h<10&&u&&this.lap.current>this.lap.minTime){if(this.lap.last=this.lap.current,this.lap.best<=0||this.lap.current<this.lap.best){this.lap.best=this.lap.current;try{localStorage.setItem(rc,String(this.lap.best))}catch{}}this.lap.current=0,this.hud.toast(`LAP ${gs(this.lap.last)}`),this.audio.bankJingle()}}const c=Math.max(0,-this.car.vy)*.4;c>.6&&this.rig.kick(c*.5),this.car.airborne&&c>.5&&this.audio.thump(Math.min(1,c))}render(t){const e=this.settings.data,n=this.input.poll(t,this.rig.mode==="free");if(this.frameInput=n,n.camNext)if(this.photoMode)this.exitPhoto();else{let c=this.rig.next();this.touchDevice&&c==="free"&&(c=this.rig.next()),this.hud.setCamLabel(zg[c])}if(n.photo&&(this.photoMode?this.exitPhoto():this.enterPhoto()),n.reset&&this.respawn(),this.photoMode){const c=n.shiftUp||n.handbrake;c&&!this.photoCapLevel&&this.capture(),this.photoCapLevel=c}else this.photoCapLevel=!1;e.dayCycle&&!this.paused&&(this.dayTime=(this.dayTime+t*.02)%24),this.sky.update(this.dayTime,this.fog,this.scene,[0,90,160,260][e.shadows]),this.sky.tick(t),this.sky.sun.position.add(Qg.set(this.car.x,0,this.car.z)),this.sky.sun.target.position.set(this.car.x,0,this.car.z),this.sky.sun.target.updateMatrixWorld(),this.sky.follow(this.car.x,this.car.z),this.updateCarVisual(t,!1),this.input.freeCamActive=this.rig.mode==="free",this.rig.update(t,this.car,n,e.fov),this.input.endFrame();const s=e.fogDistance*.92+80,r=this.world.path.nearest(this.car.x,this.car.z,this.roadHint);this.roadHint=r.i;const o=r.s+(s+140)*1.75+300;if(o>this.world.path.length){this.world.path.ensure(o);const c=this.world.path.packedNew();c&&(this.world.net.addPackedSegs(c),this.chunks.pushRoads(c))}this.chunks.update(this.car.x,this.car.z,s,e.terrainLod),this.markings.update(this.chunks.keys());const a=`${Math.floor(this.car.x/128)},${Math.floor(this.car.z/128)}|${this.chunks.chunksLive}`;this.propsTimer-=t,a!==this.lastChunkKeys&&this.propsTimer<=0&&(this.lastChunkKeys=a,this.propsTimer=.35,this.props.rebuildAround(this.car.x,this.car.z,this.chunks.keys())),this.props.tick(2.5),this.skids.update(t),this.particles.update(t),this.updateAuto(t);const l=rt((this.car.rpm-900)/6700,0,1);if(!this.paused&&!this.photoMode){const c=Math.max(Math.abs(this.car.wheels[2].slipAngle)+Math.abs(this.car.wheels[2].slipRatio)*.6,Math.abs(this.car.wheels[3].slipAngle)+Math.abs(this.car.wheels[3].slipRatio)*.6),h=Math.max(0,-this.car.vy),u=Math.max(this.car.wheels[2].surf,this.car.wheels[3].surf);this.audio.update(t,l,this.car.engineLoad,c,this.car.speed,this.car.offRoad,!this.car.airborne,h,u),this.audio.setHorn(n.horn)}if(this.audioWatch-=t,this.audioWatch<=0&&(this.audioWatch=2,this.audio.unlock()),this.postfx.configure(e.bloom&&e.materials>0,e.vignette,e.grain,e.fxaa,this.time),this.postfx.render(t),this.hud.update(t,this.car,this.loop.stats,this.scoring,this.lap,e.showFps),this.telemetry.setVisible(e.showTelemetry),this.telemetry.update(this.car),this.menus.updateMapLive(),this.minimapTimer-=t,this.minimapTimer<=0&&(this.minimapTimer=2,this.hud.setMinimapSegs(this.segsForMinimap())),this.bench)this.bench.t+=t,this.bench.sum+=this.fpsAvg,this.bench.n++,this.bench.t>5&&this.finishBenchmark();else if(this.govTimer+=t,this.govTimer>4&&(this.govTimer=0,e.dynamicRes&&!this.photoMode)){const c=this.touchDevice?46:56;let h=this.govScale;this.fpsAvg<c-7?h=Math.max(.55,h*.96):this.fpsAvg>c+8&&h<1&&(h=Math.min(1,h*1.04)),h=Math.round(h*50)/50,h!==this.govScale&&(this.govScale=h,this.applyPixelRatio())}}finishBenchmark(){const t=this.bench.sum/Math.max(1,this.bench.n);this.bench=null;let e="off";this.touchDevice?t>52&&(e="low"):t>55?e="high":t>40?e="medium":t>26&&(e="low"),this.settings.applyPreset(e),this.applySettings("preset");try{localStorage.setItem(sc,"1")}catch{}this.hud.toast(`AUTO-TUNED: ${e.toUpperCase()} (${t.toFixed(0)} FPS)`,3e3)}startBenchmarkIfNeeded(){let t=!1;try{t=localStorage.getItem(sc)==="1"}catch{}t||(this.settings.applyPreset(this.touchDevice?"off":"medium"),this.applySettings("preset"),this.bench={t:0,sum:0,n:0},this.hud.toast("CALIBRATING GRAPHICS FOR YOUR DEVICE…",4e3))}bounceY=0;bounceV=0;prevVy=0;updateCarVisual(t,e){const n=this.car,s=this.carVisual.group;s.position.set(n.x,n.y,n.z),s.rotation.y=-n.yaw,this.carVisual.bodyGroup.rotation.z=n.pitch,this.carVisual.bodyGroup.rotation.x=n.roll,!n.airborne&&this.prevVy<-3.2&&(this.bounceV-=Math.min(2.2,-this.prevVy)*.16),this.prevVy=n.vy,this.bounceV+=(-this.bounceY*210-this.bounceV*13)*t,this.bounceY=Math.max(-.1,Math.min(.05,this.bounceY+this.bounceV*t)),this.carVisual.bodyGroup.position.y=this.bounceY;for(let o=0;o<4;o++){const a=n.wheels[o],l=this.carVisual.wheels[o];l.rotation.y=-a.steerAngle,l.position.y=.335-a.compression}this.updateWheelSpin();const r=this.carInput.brake>.15||this.carInput.handbrake;this.carVisual.brakeLights.material.color.setHex(r?16722458:3343621),this.carVisual.setReversing(n.gear===-1),this.carVisual.setHeadlights(this.sky.daylight<.4)}updateWheelSpin(){for(let t=0;t<4;t++){const n=this.carVisual.wheels[t].spin;n.rotation.z=-this.wheelSpin[t]}}start(){this.loop.start()}stop(){this.loop.stop()}stats(){return{roadSegs:this.world.net.segs.length,chunks:this.chunks.chunksLive,queue:this.chunks.queueLen,trees:this.props.activeTreeCount,fps:this.fpsAvg,govScale:this.govScale}}}const Qg=new N;x0();const fr=document.getElementById("boot"),tx=document.querySelector("#bootbar i"),Qc=document.getElementById("bootmsg");function cr(i,t){tx.style.width=`${Math.round(i*100)}%`,t&&(Qc.textContent=t)}cr(.02,"STARTING ENGINE");const ms=new m0,ex=document.getElementById("gl");let dn=null,th=!1;try{dn=new Jg(ex,cr,ms),th=!0,cr(1,"READY — TAP TO DRIVE");const i=document.getElementById("boot-hint");i&&(i.textContent=wa()?"TOUCH · TAP TO START":"KEYBOARD · WASD DRIVE · SPACE DRIFT · ENTER START")}catch(i){console.error(i),cr(1,`ERROR: ${i.message}`),Qc.style.color="#ff5238"}let oa=!1;function Ta(){oa||!dn||!th||(oa=!0,(async()=>{try{const i=document.documentElement;!document.fullscreenElement&&i.requestFullscreen&&await i.requestFullscreen(),await screen.orientation?.lock?.("landscape")}catch{}})(),nx(dn.audio.start().then(()=>{dn.audio.ready||setTimeout(()=>{try{dn.hud.toast("TAP TO ENABLE SOUND",3200)}catch{}},1500),dn.audio.setVolumes(ms.data.volMaster,ms.data.volEngine,ms.data.volTires,ms.data.volWind)}).catch(()=>{})),dn.applySettings(null),dn.startBenchmarkIfNeeded(),dn.start(),fr.style.opacity="0",setTimeout(()=>{fr.style.display="none"},450))}function nx(i){i?.catch(()=>{})}fr.addEventListener("pointerdown",Ta);fr.addEventListener("click",Ta);window.addEventListener("keydown",i=>{!oa&&(i.code==="Enter"||i.code==="Space"||i.code==="KeyW"||i.code==="ArrowUp")&&Ta()});window.__wd=dn;navigator.serviceWorker?.register("./sw.js").catch(()=>{});
