(()=>{var wo="170";var Al=0,ko=1,Cl=2;var $c=1,To=2,pn=3,Un=0,Ee=1,Je=2,In=0,bi=1,Ho=2,Go=3,Wo=4,Rl=5,Yn=100,Il=101,Pl=102,Ll=103,Ul=104,Dl=200,Nl=201,Fl=202,Ol=203,Qr=204,jr=205,Bl=206,zl=207,Vl=208,kl=209,Hl=210,Gl=211,Wl=212,Xl=213,ql=214,ta=0,ea=1,na=2,Ai=3,ia=4,sa=5,ra=6,aa=7,Jc=0,Yl=1,Zl=2,Pn=0,$l=1,Jl=2,Kl=3,Eo=4,Ql=5,jl=6,th=7;var Kc=300,Ci=301,Ri=302,oa=303,ca=304,fr=306,Ki=1e3,Jn=1001,Qi=1002,Qe=1003,eh=1004;var ps=1005;var sn=1006,xr=1007;var Kn=1008;var vn=1009,Qc=1010,jc=1011,ji=1012,Ao=1013,Qn=1014,gn=1015,ri=1016,Co=1017,Ro=1018,Ii=1020,tl=35902,el=1021,nl=1022,Ke=1023,il=1024,sl=1025,wi=1026,Pi=1027,rl=1028,Io=1029,al=1030,Po=1031;var Lo=1033,zs=33776,Vs=33777,ks=33778,Hs=33779,la=35840,ha=35841,ua=35842,da=35843,fa=36196,pa=37492,ma=37496,ga=37808,_a=37809,xa=37810,va=37811,ya=37812,Ma=37813,Sa=37814,ba=37815,wa=37816,Ta=37817,Ea=37818,Aa=37819,Ca=37820,Ra=37821,Gs=36492,Ia=36494,Pa=36495,ol=36283,La=36284,Ua=36285,Da=36286;var Ws=2300,Na=2301,vr=2302,Xo=2400,qo=2401,Yo=2402;var nh=3200,ih=3201;var cl=0,sh=1,Rn="",Te="srgb",Fi="srgb-linear",pr="linear",ie="srgb";var oi=7680;var Zo=519,rh=512,ah=513,oh=514,ll=515,ch=516,lh=517,hh=518,uh=519,$o=35044;var Jo="300 es",_n=2e3,Xs=2001,Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yr=Math.PI/180,Fa=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function Mr(i,t,e){return(1-e)*i+e*t}function ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],T=s[1],b=s[4],y=s[7],z=s[2],R=s[5],P=s[8];return r[0]=a*x+o*T+c*z,r[3]=a*m+o*b+c*R,r[6]=a*f+o*y+c*P,r[1]=l*x+h*T+u*z,r[4]=l*m+h*b+u*R,r[7]=l*f+h*y+u*P,r[2]=d*x+p*T+g*z,r[5]=d*m+p*b+g*R,r[8]=d*f+p*y+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Sr.makeScale(t,e)),this}rotate(t){return this.premultiply(Sr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sr=new Wt;function hl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fh(){let i=qs("canvas");return i.style.display="block",i}var Ko={};function qi(i){i in Ko||(Ko[i]=!0,console.warn(i))}function ph(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mh(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=xn(i.r),i.g=xn(i.g),i.b=xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?pr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qo=[.64,.33,.3,.6,.15,.06],jo=[.2126,.7152,.0722],tc=[.3127,.329],ec=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Fi]:{primaries:Qo,whitePoint:tc,transfer:pr,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:jo,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:Qo,whitePoint:tc,transfer:ie,toXYZ:ec,fromXYZ:nc,luminanceCoefficients:jo,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});var ci,Oa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ci===void 0&&(ci=qs("canvas")),ci.width=t.width,ci.height=t.height;let n=ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xn(e[n]/255)*255):e[n]=xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_h=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(br(s[a].image)):r.push(br(s[a]))}else r=br(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function br(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xh=0,Re=class i extends Dn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=sn,a=Kn,o=Ke,c=vn,l=i.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Oi(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Qi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Qi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=Kc;Re.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(p+1)/2,z=(f+1)/2,R=(h+d)/4,P=(u+x)/4,D=(g+m)/4;return b>y&&b>z?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=P/n):y>z?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=D/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=P/r,s=D/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Dn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Re(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ys(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zs=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*x,T=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let z=Math.sqrt(b),R=Math.atan2(z,f*T);m=Math.sin(m*R)/z,o=Math.sin(o*R)/z}let y=o*T;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-o){let z=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=z,l*=z,h*=z,u*=z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ic.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wr.copy(this).projectOnVector(t),this.sub(wr)}reflect(t){return this.sub(wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wr=new U,ic=new Nn,jn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ye.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ye.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ye.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ye):Ye.fromBufferAttribute(r,a),Ye.applyMatrix4(t.matrixWorld),this.expandByPoint(Ye);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ms.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ms.copy(n.boundingBox)),ms.applyMatrix4(t.matrixWorld),this.union(ms)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ye),Ye.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hi),gs.subVectors(this.max,Hi),li.subVectors(t.a,Hi),hi.subVectors(t.b,Hi),ui.subVectors(t.c,Hi),bn.subVectors(hi,li),wn.subVectors(ui,hi),Vn.subVectors(li,ui);let e=[0,-bn.z,bn.y,0,-wn.z,wn.y,0,-Vn.z,Vn.y,bn.z,0,-bn.x,wn.z,0,-wn.x,Vn.z,0,-Vn.x,-bn.y,bn.x,0,-wn.y,wn.x,0,-Vn.y,Vn.x,0];return!Tr(e,li,hi,ui,gs)||(e=[1,0,0,0,1,0,0,0,1],!Tr(e,li,hi,ui,gs))?!1:(_s.crossVectors(bn,wn),e=[_s.x,_s.y,_s.z],Tr(e,li,hi,ui,gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ye).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ye).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ln=[new U,new U,new U,new U,new U,new U,new U,new U],Ye=new U,ms=new jn,li=new U,hi=new U,ui=new U,bn=new U,wn=new U,Vn=new U,Hi=new U,gs=new U,_s=new U,kn=new U;function Tr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){kn.fromArray(i,r);let o=s.x*Math.abs(kn.x)+s.y*Math.abs(kn.y)+s.z*Math.abs(kn.z),c=t.dot(kn),l=e.dot(kn),h=n.dot(kn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var vh=new jn,Gi=new U,Er=new U,ts=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gi.subVectors(t,this.center);let e=Gi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Er.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gi.copy(t.center).add(Er)),this.expandByPoint(Gi.copy(t.center).sub(Er))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hn=new U,Ar=new U,xs=new U,Tn=new U,Cr=new U,vs=new U,Rr=new U,$s=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ar.copy(t).add(e).multiplyScalar(.5),xs.copy(e).sub(t).normalize(),Tn.copy(this.origin).sub(Ar);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xs),o=Tn.dot(this.direction),c=-Tn.dot(xs),l=Tn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ar).addScaledVector(xs,d),p}intersectSphere(t,e){hn.subVectors(t.center,this.origin);let n=hn.dot(this.direction),s=hn.dot(hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,n,s,r){Cr.subVectors(e,t),vs.subVectors(n,t),Rr.crossVectors(Cr,vs);let a=this.direction.dot(Rr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Tn.subVectors(this.origin,t);let c=o*this.direction.dot(vs.crossVectors(Tn,vs));if(c<0)return null;let l=o*this.direction.dot(Cr.cross(Tn));if(l<0||c+l>a)return null;let h=-o*Tn.dot(Rr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/di.setFromMatrixColumn(t,0).length(),r=1/di.setFromMatrixColumn(t,1).length(),a=1/di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yh,t,Mh)}lookAt(t,e,n){let s=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),En.crossVectors(n,Oe),En.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),En.crossVectors(n,Oe)),En.normalize(),ys.crossVectors(Oe,En),s[0]=En.x,s[4]=ys.x,s[8]=Oe.x,s[1]=En.y,s[5]=ys.y,s[9]=Oe.y,s[2]=En.z,s[6]=ys.z,s[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],T=n[3],b=n[7],y=n[11],z=n[15],R=s[0],P=s[4],D=s[8],S=s[12],v=s[1],I=s[5],q=s[9],G=s[13],F=s[2],et=s[6],Z=s[10],lt=s[14],Y=s[3],gt=s[7],pt=s[11],Mt=s[15];return r[0]=a*R+o*v+c*F+l*Y,r[4]=a*P+o*I+c*et+l*gt,r[8]=a*D+o*q+c*Z+l*pt,r[12]=a*S+o*G+c*lt+l*Mt,r[1]=h*R+u*v+d*F+p*Y,r[5]=h*P+u*I+d*et+p*gt,r[9]=h*D+u*q+d*Z+p*pt,r[13]=h*S+u*G+d*lt+p*Mt,r[2]=g*R+x*v+m*F+f*Y,r[6]=g*P+x*I+m*et+f*gt,r[10]=g*D+x*q+m*Z+f*pt,r[14]=g*S+x*G+m*lt+f*Mt,r[3]=T*R+b*v+y*F+z*Y,r[7]=T*P+b*I+y*et+z*gt,r[11]=T*D+b*q+y*Z+z*pt,r[15]=T*S+b*G+y*lt+z*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+x*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],T=u*m*l-x*d*l+x*c*p-o*m*p-u*c*f+o*d*f,b=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,y=h*x*l-g*u*l+g*o*p-a*x*p-h*o*f+a*u*f,z=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,R=e*T+n*b+s*y+r*z;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=T*P,t[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*P,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*f+n*c*f)*P,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*P,t[4]=b*P,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*P,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*P,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*P,t[8]=y*P,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*f-e*u*f)*P,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*f+e*o*f)*P,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*P,t[12]=z*P,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*P,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*P,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,T=c*l,b=c*h,y=c*u,z=n.x,R=n.y,P=n.z;return s[0]=(1-(x+f))*z,s[1]=(p+y)*z,s[2]=(g-b)*z,s[3]=0,s[4]=(p-y)*R,s[5]=(1-(d+f))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(g+b)*P,s[9]=(m-T)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=di.set(s[0],s[1],s[2]).length(),a=di.set(s[4],s[5],s[6]).length(),o=di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ze.copy(this);let l=1/r,h=1/a,u=1/o;return Ze.elements[0]*=l,Ze.elements[1]*=l,Ze.elements[2]*=l,Ze.elements[4]*=h,Ze.elements[5]*=h,Ze.elements[6]*=h,Ze.elements[8]*=u,Ze.elements[9]*=u,Ze.elements[10]*=u,e.setFromRotationMatrix(Ze),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=_n){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(o===_n)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Xs)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_n){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,p=(n+s)*h,g,x;if(o===_n)g=(a+r)*u,x=-2*u;else if(o===Xs)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},di=new U,Ze=new ue,yh=new U(0,0,0),Mh=new U(1,1,1),En=new U,ys=new U,Oe=new U,sc=new ue,rc=new Nn,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sh=0,ac=new U,fi=new Nn,un=new ue,Ms=new U,Wi=new U,bh=new U,wh=new Nn,oc=new U(1,0,0),cc=new U(0,1,0),lc=new U(0,0,1),hc={type:"added"},Th={type:"removed"},pi={type:"childadded",child:null},Ir={type:"childremoved",child:null},Ue=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new rn,n=new Nn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Wt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.multiply(fi),this}rotateOnWorldAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.premultiply(fi),this}rotateX(t){return this.rotateOnAxis(oc,t)}rotateY(t){return this.rotateOnAxis(cc,t)}rotateZ(t){return this.rotateOnAxis(lc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oc,t)}translateY(t){return this.translateOnAxis(cc,t)}translateZ(t){return this.translateOnAxis(lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ms.copy(t):Ms.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Wi,Ms,this.up):un.lookAt(Ms,Wi,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(un),this.quaternion.premultiply(fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),pi.child=t,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Th),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new U(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=new U,dn=new U,Pr=new U,fn=new U,mi=new U,gi=new U,uc=new U,Lr=new U,Ur=new U,Dr=new U,Nr=new de,Fr=new de,Or=new de,Zn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$e.subVectors(t,e),s.cross($e);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$e.subVectors(s,e),dn.subVectors(n,e),Pr.subVectors(t,e);let a=$e.dot($e),o=$e.dot(dn),c=$e.dot(Pr),l=dn.dot(dn),h=dn.dot(Pr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fn.x),c.addScaledVector(a,fn.y),c.addScaledVector(o,fn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Nr.setScalar(0),Fr.setScalar(0),Or.setScalar(0),Nr.fromBufferAttribute(t,e),Fr.fromBufferAttribute(t,n),Or.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nr,r.x),a.addScaledVector(Fr,r.y),a.addScaledVector(Or,r.z),a}static isFrontFacing(t,e,n,s){return $e.subVectors(n,e),dn.subVectors(t,e),$e.cross(dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $e.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),$e.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;mi.subVectors(s,n),gi.subVectors(r,n),Lr.subVectors(t,n);let c=mi.dot(Lr),l=gi.dot(Lr);if(c<=0&&l<=0)return e.copy(n);Ur.subVectors(t,s);let h=mi.dot(Ur),u=gi.dot(Ur);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(mi,a);Dr.subVectors(t,r);let p=mi.dot(Dr),g=gi.dot(Dr);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(gi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return uc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(uc,o);let f=1/(m+x+d);return a=x*f,o=d*f,e.copy(n).addScaledVector(mi,a).addScaledVector(gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Br(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=dh(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Br(a,r,t+1/3),this.g=Br(a,r,t),this.b=Br(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=ul[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return Kt.fromWorkingColorSpace(we.copy(this),t),Math.round(ye(we.r*255,0,255))*65536+Math.round(ye(we.g*255,0,255))*256+Math.round(ye(we.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(we.copy(this),e);let n=we.r,s=we.g,r=we.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Te){Kt.fromWorkingColorSpace(we.copy(this),t);let e=we.r,n=we.g,s=we.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(Ss);let n=Mr(An.h,Ss.h,e),s=Mr(An.s,Ss.s,e),r=Mr(An.l,Ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},we=new Yt;Yt.NAMES=ul;var Eh=0,Fn=class extends Dn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Oi(),this.name="",this.blending=bi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qr,this.blendDst=jr,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},an=class extends Fn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pe=new U,bs=new ft,We=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$o,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bs.fromBufferAttribute(this,e),bs.applyMatrix3(t),this.setXY(e,bs.x,bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),n=Le(n,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$o&&(t.usage=this.usage),t}};var Js=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ks=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ah=0,Ge=new ue,zr=new Ue,_i=new U,Be=new jn,Xi=new jn,ve=new U,ze=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hl(t)?Ks:Js)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return zr.lookAt(t),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(ve.addVectors(Be.min,Xi.min),Be.expandByPoint(ve),ve.addVectors(Be.max,Xi.max),Be.expandByPoint(ve)):(Be.expandByPoint(Xi.min),Be.expandByPoint(Xi.max))}Be.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ve.fromBufferAttribute(o,l),c&&(_i.fromBufferAttribute(t,l),ve.add(_i)),s=Math.max(s,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new U,c[D]=new U;let l=new U,h=new U,u=new U,d=new ft,p=new ft,g=new ft,x=new U,m=new U;function f(D,S,v){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[D].add(x),o[S].add(x),o[v].add(x),c[D].add(m),c[S].add(m),c[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,S=T.length;D<S;++D){let v=T[D],I=v.start,q=v.count;for(let G=I,F=I+q;G<F;G+=3)f(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new U,y=new U,z=new U,R=new U;function P(D){z.fromBufferAttribute(s,D),R.copy(z);let S=o[D];b.copy(S),b.sub(z.multiplyScalar(z.dot(S))).normalize(),y.crossVectors(R,S);let I=y.dot(c[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,I)}for(let D=0,S=T.length;D<S;++D){let v=T[D],I=v.start,q=v.count;for(let G=I,F=I+q;G<F;G+=3)P(t.getX(G+0)),P(t.getX(G+1)),P(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new We(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=new ue,Hn=new $s,ws=new ts,fc=new U,Ts=new U,Es=new U,As=new U,Vr=new U,Cs=new U,pc=new U,Rs=new U,me=class extends Ue{constructor(t=new ze,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Cs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Vr.fromBufferAttribute(u,t),a?Cs.addScaledVector(Vr,h):Cs.addScaledVector(Vr.sub(e),h))}e.add(Cs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(r),Hn.copy(t.ray).recast(t.near),!(ws.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(ws,fc)===null||Hn.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(dc.copy(r).invert(),Hn.copy(t.ray).applyMatrix4(dc),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,z=b;y<z;y+=3){let R=o.getX(y),P=o.getX(y+1),D=o.getX(y+2);s=Is(this,f,t,n,l,h,u,R,P,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let T=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=Is(this,a,t,n,l,h,u,T,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,z=b;y<z;y+=3){let R=y,P=y+1,D=y+2;s=Is(this,f,t,n,l,h,u,R,P,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let T=m,b=m+1,y=m+2;s=Is(this,a,t,n,l,h,u,T,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ch(i,t,e,n,s,r,a,o){let c;if(t.side===Ee?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Un,o),c===null)return null;Rs.copy(o),Rs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Rs);return l<e.near||l>e.far?null:{distance:l,point:Rs.clone(),object:i}}function Is(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ts),i.getVertexPosition(c,Es),i.getVertexPosition(l,As);let h=Ch(i,t,e,n,Ts,Es,As,pc);if(h){let u=new U;Zn.getBarycoord(pc,Ts,Es,As,u),s&&(h.uv=Zn.getInterpolatedAttribute(s,o,c,l,u,new ft)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,o,c,l,u,new ft)),a&&(h.normal=Zn.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new U,materialIndex:0};Zn.getNormal(Ts,Es,As,d.normal),h.face=d,h.barycoord=u}return h}var ti=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(x,m,f,T,b,y,z,R,P,D,S){let v=y/P,I=z/D,q=y/2,G=z/2,F=R/2,et=P+1,Z=D+1,lt=0,Y=0,gt=new U;for(let pt=0;pt<Z;pt++){let Mt=pt*I-G;for(let zt=0;zt<et;zt++){let $t=zt*v-q;gt[x]=$t*T,gt[m]=Mt*b,gt[f]=F,l.push(gt.x,gt.y,gt.z),gt[x]=0,gt[m]=0,gt[f]=R>0?1:-1,h.push(gt.x,gt.y,gt.z),u.push(zt/P),u.push(1-pt/D),lt+=1}}for(let pt=0;pt<D;pt++)for(let Mt=0;Mt<P;Mt++){let zt=d+Mt+et*pt,$t=d+Mt+et*(pt+1),K=d+(Mt+1)+et*(pt+1),ut=d+(Mt+1)+et*pt;c.push(zt,$t,ut),c.push($t,K,ut),Y+=6}o.addGroup(p,Y,S),p+=Y,d+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=Li(i[e]);for(let s in n)t[s]=n[s]}return t}function Rh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Ih={clone:Li,merge:Ae},Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Fn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=Rh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Qs=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=_n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=new U,mc=new ft,gc=new ft,Ce=class extends Qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,mc,gc),e.subVectors(gc,mc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xi=-90,vi=1,Va=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(xi,vi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(xi,vi,t,e);r.layers=this.layers,this.add(r);let a=new Ce(xi,vi,t,e);a.layers=this.layers,this.add(a);let o=new Ce(xi,vi,t,e);o.layers=this.layers,this.add(o);let c=new Ce(xi,vi,t,e);c.layers=this.layers,this.add(c);let l=new Ce(xi,vi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},js=class extends Re{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ci,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ka=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new js(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ee,blending:In});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=sn),new Va(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kr=new U,Uh=new U,Dh=new Wt,mn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kr.subVectors(n,e).cross(Uh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(kr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dh.getNormalMatrix(t),s=this.coplanarPoint(kr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gn=new ts,Ps=new U,ns=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],T=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,m-p,y-f).normalize(),n[1].setComponents(c+r,d+l,m+p,y+f).normalize(),n[2].setComponents(c+a,d+h,m+g,y+T).normalize(),n[3].setComponents(c-a,d-h,m-g,y-T).normalize(),n[4].setComponents(c-o,d-u,m-x,y-b).normalize(),e===_n)n[5].setComponents(c+o,d+u,m+x,y+b).normalize();else if(e===Xs)n[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gn)}intersectsSprite(t){return Gn.center.set(0,0,0),Gn.radius=.7071067811865476,Gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ps.x=s.normal.x>0?t.max.x:t.min.x,Ps.y=s.normal.y>0?t.max.y:t.min.y,Ps.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nh(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var yn=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let T=f*d-a;for(let b=0;b<l;b++){let y=b*u-r;g.push(y,-T,0),x.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let T=0;T<o;T++){let b=T+l*f,y=T+l*(f+1),z=T+1+l*(f+1),R=T+1+l*f;p.push(b,y,R),p.push(y,z,R)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oh=`#ifdef USE_ALPHAHASH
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
#endif`,Bh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hh=`#ifdef USE_AOMAP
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
#endif`,Gh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wh=`#ifdef USE_BATCHING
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
#endif`,Xh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$h=`#ifdef USE_IRIDESCENCE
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
#endif`,Jh=`#ifdef USE_BUMPMAP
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
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,su=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ru=`#define PI 3.141592653589793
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
} // validated`,au=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ou=`vec3 transformedNormal = objectNormal;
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
#endif`,cu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,du="gl_FragColor = linearToOutputTexel( gl_FragColor );",fu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gu=`#ifdef USE_ENVMAP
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
#endif`,_u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xu=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Su=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bu=`#ifdef USE_GRADIENTMAP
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
}`,wu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Au=`uniform bool receiveShadow;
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
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Ru=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uu=`PhysicalMaterial material;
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
#endif`,Du=`struct PhysicalMaterial {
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
}`,Nu=`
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
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ou=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ku=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xu=`#if defined( USE_POINTS_UV )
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
#endif`,qu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$u=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ju=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ku=`#ifdef USE_MORPHTARGETS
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
#endif`,Qu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ju=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,td=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sd=`#ifdef USE_NORMALMAP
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
#endif`,rd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ad=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,od=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ld=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,md=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yd=`float getShadowMask() {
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
}`,Md=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sd=`#ifdef USE_SKINNING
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
#endif`,bd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wd=`#ifdef USE_SKINNING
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
#endif`,Td=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ed=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ad=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rd=`#ifdef USE_TRANSMISSION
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
#endif`,Id=`#ifdef USE_TRANSMISSION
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
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fd=`uniform sampler2D t2D;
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
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kd=`#include <common>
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
}`,Hd=`#if DEPTH_PACKING == 3200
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
}`,Gd=`#define DISTANCE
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
}`,Wd=`#define DISTANCE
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
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yd=`uniform float scale;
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
}`,Zd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,Jd=`uniform vec3 diffuse;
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
}`,Kd=`#define LAMBERT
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
}`,Qd=`#define LAMBERT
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
}`,jd=`#define MATCAP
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
}`,tf=`#define MATCAP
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
}`,ef=`#define NORMAL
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
}`,nf=`#define NORMAL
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
}`,sf=`#define PHONG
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
}`,rf=`#define PHONG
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
}`,af=`#define STANDARD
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
}`,of=`#define STANDARD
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
}`,cf=`#define TOON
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
}`,lf=`#define TOON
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
}`,hf=`uniform float size;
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
}`,uf=`uniform vec3 diffuse;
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
}`,df=`#include <common>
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
}`,ff=`uniform vec3 color;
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
}`,pf=`uniform float rotation;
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
}`,mf=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Fh,alphahash_pars_fragment:Oh,alphamap_fragment:Bh,alphamap_pars_fragment:zh,alphatest_fragment:Vh,alphatest_pars_fragment:kh,aomap_fragment:Hh,aomap_pars_fragment:Gh,batching_pars_vertex:Wh,batching_vertex:Xh,begin_vertex:qh,beginnormal_vertex:Yh,bsdfs:Zh,iridescence_fragment:$h,bumpmap_pars_fragment:Jh,clipping_planes_fragment:Kh,clipping_planes_pars_fragment:Qh,clipping_planes_pars_vertex:jh,clipping_planes_vertex:tu,color_fragment:eu,color_pars_fragment:nu,color_pars_vertex:iu,color_vertex:su,common:ru,cube_uv_reflection_fragment:au,defaultnormal_vertex:ou,displacementmap_pars_vertex:cu,displacementmap_vertex:lu,emissivemap_fragment:hu,emissivemap_pars_fragment:uu,colorspace_fragment:du,colorspace_pars_fragment:fu,envmap_fragment:pu,envmap_common_pars_fragment:mu,envmap_pars_fragment:gu,envmap_pars_vertex:_u,envmap_physical_pars_fragment:Cu,envmap_vertex:xu,fog_vertex:vu,fog_pars_vertex:yu,fog_fragment:Mu,fog_pars_fragment:Su,gradientmap_pars_fragment:bu,lightmap_pars_fragment:wu,lights_lambert_fragment:Tu,lights_lambert_pars_fragment:Eu,lights_pars_begin:Au,lights_toon_fragment:Ru,lights_toon_pars_fragment:Iu,lights_phong_fragment:Pu,lights_phong_pars_fragment:Lu,lights_physical_fragment:Uu,lights_physical_pars_fragment:Du,lights_fragment_begin:Nu,lights_fragment_maps:Fu,lights_fragment_end:Ou,logdepthbuf_fragment:Bu,logdepthbuf_pars_fragment:zu,logdepthbuf_pars_vertex:Vu,logdepthbuf_vertex:ku,map_fragment:Hu,map_pars_fragment:Gu,map_particle_fragment:Wu,map_particle_pars_fragment:Xu,metalnessmap_fragment:qu,metalnessmap_pars_fragment:Yu,morphinstance_vertex:Zu,morphcolor_vertex:$u,morphnormal_vertex:Ju,morphtarget_pars_vertex:Ku,morphtarget_vertex:Qu,normal_fragment_begin:ju,normal_fragment_maps:td,normal_pars_fragment:ed,normal_pars_vertex:nd,normal_vertex:id,normalmap_pars_fragment:sd,clearcoat_normal_fragment_begin:rd,clearcoat_normal_fragment_maps:ad,clearcoat_pars_fragment:od,iridescence_pars_fragment:cd,opaque_fragment:ld,packing:hd,premultiplied_alpha_fragment:ud,project_vertex:dd,dithering_fragment:fd,dithering_pars_fragment:pd,roughnessmap_fragment:md,roughnessmap_pars_fragment:gd,shadowmap_pars_fragment:_d,shadowmap_pars_vertex:xd,shadowmap_vertex:vd,shadowmask_pars_fragment:yd,skinbase_vertex:Md,skinning_pars_vertex:Sd,skinning_vertex:bd,skinnormal_vertex:wd,specularmap_fragment:Td,specularmap_pars_fragment:Ed,tonemapping_fragment:Ad,tonemapping_pars_fragment:Cd,transmission_fragment:Rd,transmission_pars_fragment:Id,uv_pars_fragment:Pd,uv_pars_vertex:Ld,uv_vertex:Ud,worldpos_vertex:Dd,background_vert:Nd,background_frag:Fd,backgroundCube_vert:Od,backgroundCube_frag:Bd,cube_vert:zd,cube_frag:Vd,depth_vert:kd,depth_frag:Hd,distanceRGBA_vert:Gd,distanceRGBA_frag:Wd,equirect_vert:Xd,equirect_frag:qd,linedashed_vert:Yd,linedashed_frag:Zd,meshbasic_vert:$d,meshbasic_frag:Jd,meshlambert_vert:Kd,meshlambert_frag:Qd,meshmatcap_vert:jd,meshmatcap_frag:tf,meshnormal_vert:ef,meshnormal_frag:nf,meshphong_vert:sf,meshphong_frag:rf,meshphysical_vert:af,meshphysical_frag:of,meshtoon_vert:cf,meshtoon_frag:lf,points_vert:hf,points_frag:uf,shadow_vert:df,shadow_frag:ff,sprite_vert:pf,sprite_frag:mf},vt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},nn={basic:{uniforms:Ae([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ae([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ae([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ae([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ae([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ae([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ae([vt.points,vt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ae([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ae([vt.common,vt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ae([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ae([vt.sprite,vt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ae([vt.common,vt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ae([vt.lights,vt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};nn.physical={uniforms:Ae([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Ls={r:0,b:0,g:0},Wn=new rn,gf=new ue;function _f(i,t,e,n,s,r,a){let o=new Yt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function x(T){let b=!1,y=g(T);y===null?f(o,c):y&&y.isColor&&(f(y,1),b=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,a):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,b){let y=g(b);y&&(y.isCubeTexture||y.mapping===fr)?(h===void 0&&(h=new me(new ti(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Li(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wn.copy(b.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gf.makeRotationFromEuler(Wn)),h.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ie,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new yn(2,2),new De({name:"BackgroundMaterial",uniforms:Li(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,b){T.getRGB(Ls,dl(i)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),c=b,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(o,c)},render:x,addToRenderList:m}}function xf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,I,q,G,F){let et=!1,Z=u(G,q,I);r!==Z&&(r=Z,l(r.object)),et=p(v,G,q,F),et&&g(v,G,q,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,y(v,I,q,G),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,I,q){let G=q.wireframe===!0,F=n[v.id];F===void 0&&(F={},n[v.id]=F);let et=F[I.id];et===void 0&&(et={},F[I.id]=et);let Z=et[G];return Z===void 0&&(Z=d(c()),et[G]=Z),Z}function d(v){let I=[],q=[],G=[];for(let F=0;F<e;F++)I[F]=0,q[F]=0,G[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:q,attributeDivisors:G,object:v,attributes:{},index:null}}function p(v,I,q,G){let F=r.attributes,et=I.attributes,Z=0,lt=q.getAttributes();for(let Y in lt)if(lt[Y].location>=0){let pt=F[Y],Mt=et[Y];if(Mt===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(Mt=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(Mt=v.instanceColor)),pt===void 0||pt.attribute!==Mt||Mt&&pt.data!==Mt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==G}function g(v,I,q,G){let F={},et=I.attributes,Z=0,lt=q.getAttributes();for(let Y in lt)if(lt[Y].location>=0){let pt=et[Y];pt===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor));let Mt={};Mt.attribute=pt,pt&&pt.data&&(Mt.data=pt.data),F[Y]=Mt,Z++}r.attributes=F,r.attributesNum=Z,r.index=G}function x(){let v=r.newAttributes;for(let I=0,q=v.length;I<q;I++)v[I]=0}function m(v){f(v,0)}function f(v,I){let q=r.newAttributes,G=r.enabledAttributes,F=r.attributeDivisors;q[v]=1,G[v]===0&&(i.enableVertexAttribArray(v),G[v]=1),F[v]!==I&&(i.vertexAttribDivisor(v,I),F[v]=I)}function T(){let v=r.newAttributes,I=r.enabledAttributes;for(let q=0,G=I.length;q<G;q++)I[q]!==v[q]&&(i.disableVertexAttribArray(q),I[q]=0)}function b(v,I,q,G,F,et,Z){Z===!0?i.vertexAttribIPointer(v,I,q,F,et):i.vertexAttribPointer(v,I,q,G,F,et)}function y(v,I,q,G){x();let F=G.attributes,et=q.getAttributes(),Z=I.defaultAttributeValues;for(let lt in et){let Y=et[lt];if(Y.location>=0){let gt=F[lt];if(gt===void 0&&(lt==="instanceMatrix"&&v.instanceMatrix&&(gt=v.instanceMatrix),lt==="instanceColor"&&v.instanceColor&&(gt=v.instanceColor)),gt!==void 0){let pt=gt.normalized,Mt=gt.itemSize,zt=t.get(gt);if(zt===void 0)continue;let $t=zt.buffer,K=zt.type,ut=zt.bytesPerElement,St=K===i.INT||K===i.UNSIGNED_INT||gt.gpuType===Ao;if(gt.isInterleavedBufferAttribute){let ht=gt.data,At=ht.stride,Ot=gt.offset;if(ht.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Y.locationSize;Ct++)f(Y.location+Ct,ht.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ct=0;Ct<Y.locationSize;Ct++)m(Y.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Ct=0;Ct<Y.locationSize;Ct++)b(Y.location+Ct,Mt/Y.locationSize,K,pt,At*ut,(Ot+Mt/Y.locationSize*Ct)*ut,St)}else{if(gt.isInstancedBufferAttribute){for(let ht=0;ht<Y.locationSize;ht++)f(Y.location+ht,gt.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let ht=0;ht<Y.locationSize;ht++)m(Y.location+ht);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let ht=0;ht<Y.locationSize;ht++)b(Y.location+ht,Mt/Y.locationSize,K,pt,Mt*ut,Mt/Y.locationSize*ht*ut,St)}}else if(Z!==void 0){let pt=Z[lt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(Y.location,pt);break;case 3:i.vertexAttrib3fv(Y.location,pt);break;case 4:i.vertexAttrib4fv(Y.location,pt);break;default:i.vertexAttrib1fv(Y.location,pt)}}}}T()}function z(){D();for(let v in n){let I=n[v];for(let q in I){let G=I[q];for(let F in G)h(G[F].object),delete G[F];delete I[q]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let q in I){let G=I[q];for(let F in G)h(G[F].object),delete G[F];delete I[q]}delete n[v.id]}function P(v){for(let I in n){let q=n[I];if(q[v.id]===void 0)continue;let G=q[v.id];for(let F in G)h(G[F].object),delete G[F];delete q[v.id]}}function D(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:z,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function vf(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function yf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Ke&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let D=P===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==vn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==gn&&!D)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:z,maxSamples:R}}function Mf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let T=r?0:n,b=T*4,y=f.clippingState||null;c.value=y,y=h(g,d,b,p);for(let z=0;z!==b;++z)y[z]=e[z];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,y=p;b!==x;++b,y+=4)a.copy(u[b]).applyMatrix4(T,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Sf(i){let t=new WeakMap;function e(a,o){return o===oa?a.mapping=Ci:o===ca&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===oa||o===ca)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ka(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ui=class extends Qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mi=4,_c=[.125,.215,.35,.446,.526,.582],$n=20,Hr=new Ui,xc=new Yt,Gr=null,Wr=0,Xr=0,qr=!1,qn=(1+Math.sqrt(5))/2,yi=1/qn,vc=[new U(-qn,yi,0),new U(qn,yi,0),new U(-yi,0,qn),new U(yi,0,qn),new U(0,qn,-yi),new U(0,qn,yi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Di=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Gr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gr,Wr,Xr),this._renderer.xr.enabled=qr,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ci||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:ri,format:Ke,colorSpace:Fi,depthBuffer:!1},s=yc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bf(r)),this._blurMaterial=wf(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,s){let o=new Ce(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(xc),h.toneMapping=Pn,h.autoClear=!1;let p=new an({name:"PMREM.Background",side:Ee,depthWrite:!1,depthTest:!1}),g=new me(new ti,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(xc),x=!0);for(let f=0;f<6;f++){let T=f%3;T===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):T===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let b=this._cubeSize;Us(s,T*b,f>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ci||t.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Us(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Hr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vc[(s-r-1)%vc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new me(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$n-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):$n;m>$n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$n}`);let f=[],T=0;for(let P=0;P<$n;++P){let D=P/x,S=Math.exp(-D*D/2);f.push(S),P===0?T+=S:P<m&&(T+=2*S)}for(let P=0;P<f.length;P++)f[P]=f[P]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let y=this._sizeLods[s],z=3*y*(s>b-Mi?s-b+Mi:0),R=4*(this._cubeSize-y);Us(e,z,R,3*y,2*y),c.setRenderTarget(e),c.render(u,Hr)}};function bf(i){let t=[],e=[],n=[],s=i,r=i-Mi+1+_c.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Mi?c=_c[a-i+Mi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,T=new Float32Array(x*g*p),b=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let R=0;R<p;R++){let P=R%3*2/3-1,D=R>2?0:-1,S=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];T.set(S,x*g*R),b.set(d,m*g*R);let v=[R,R,R,R,R,R];y.set(v,f*g*R)}let z=new ze;z.setAttribute("position",new We(T,x)),z.setAttribute("uv",new We(b,m)),z.setAttribute("faceIndex",new We(y,f)),t.push(z),s>Mi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yc(i,t,e){let n=new je(i,t,e);return n.texture.mapping=fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Us(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wf(i,t,e){let n=new Float32Array($n),s=new U(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Mc(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Sc(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Uo(){return`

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
	`}function Tf(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===oa||c===ca,h=c===Ci||c===Ri;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Di(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Di(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Ef(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Af(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let T=p.array;x=p.version;for(let b=0,y=T.length;b<y;b+=3){let z=T[b+0],R=T[b+1],P=T[b+2];d.push(z,R,R,P,P,z)}}else if(g!==void 0){let T=g.array;x=g.version;for(let b=0,y=T.length/3-1;b<y;b+=3){let z=b+0,R=b+1,P=b+2;d.push(z,R,R,P,P,z)}}else return;let m=new(hl(d)?Ks:Js)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Cf(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*x[T];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function If(i,t,e){let n=new WeakMap,s=new de;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,z=1;y>t.maxTextureSize&&(z=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*z*4*u),P=new Zs(R,y,z,u);P.type=gn,P.needsUpdate=!0;let D=b*4;for(let v=0;v<u;v++){let I=m[v],q=f[v],G=T[v],F=y*z*4*v;for(let et=0;et<I.count;et++){let Z=et*D;p===!0&&(s.fromBufferAttribute(I,et),R[F+Z+0]=s.x,R[F+Z+1]=s.y,R[F+Z+2]=s.z,R[F+Z+3]=0),g===!0&&(s.fromBufferAttribute(q,et),R[F+Z+4]=s.x,R[F+Z+5]=s.y,R[F+Z+6]=s.z,R[F+Z+7]=0),x===!0&&(s.fromBufferAttribute(G,et),R[F+Z+8]=s.x,R[F+Z+9]=s.y,R[F+Z+10]=s.z,R[F+Z+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new ft(y,z)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Pf(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var tr=class extends Re{constructor(t,e,n,s,r,a,o,c,l,h=wi){if(h!==wi&&h!==Pi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=Qn),n===void 0&&h===Pi&&(n=Ii),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pl=new Re,bc=new tr(1,1),ml=new Zs,gl=new za,_l=new js,wc=[],Tc=[],Ec=new Float32Array(16),Ac=new Float32Array(9),Cc=new Float32Array(4);function Bi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wc[s];if(r===void 0&&(r=new Float32Array(s),wc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mr(i,t){let e=Tc[t];e===void 0&&(e=new Int32Array(t),Tc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Uf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),xe(e,t)}}function Df(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),xe(e,t)}}function Nf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),xe(e,t)}}function Ff(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Cc.set(n),i.uniformMatrix2fv(this.addr,!1,Cc),xe(e,n)}}function Of(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Ac.set(n),i.uniformMatrix3fv(this.addr,!1,Ac),xe(e,n)}}function Bf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xe(e,t)}else{if(_e(e,n))return;Ec.set(n),i.uniformMatrix4fv(this.addr,!1,Ec),xe(e,n)}}function zf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),xe(e,t)}}function kf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),xe(e,t)}}function Hf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),xe(e,t)}}function Gf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),xe(e,t)}}function Xf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),xe(e,t)}}function qf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),xe(e,t)}}function Yf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bc.compareFunction=ll,r=bc):r=pl,e.setTexture2D(t||r,s)}function Zf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gl,s)}function $f(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_l,s)}function Jf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ml,s)}function Kf(i){switch(i){case 5126:return Lf;case 35664:return Uf;case 35665:return Df;case 35666:return Nf;case 35674:return Ff;case 35675:return Of;case 35676:return Bf;case 5124:case 35670:return zf;case 35667:case 35671:return Vf;case 35668:case 35672:return kf;case 35669:case 35673:return Hf;case 5125:return Gf;case 36294:return Wf;case 36295:return Xf;case 36296:return qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Yf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return $f;case 36289:case 36303:case 36311:case 36292:return Jf}}function Qf(i,t){i.uniform1fv(this.addr,t)}function jf(i,t){let e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function tp(i,t){let e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function ep(i,t){let e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function np(i,t){let e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ip(i,t){let e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sp(i,t){let e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rp(i,t){i.uniform1iv(this.addr,t)}function ap(i,t){i.uniform2iv(this.addr,t)}function op(i,t){i.uniform3iv(this.addr,t)}function cp(i,t){i.uniform4iv(this.addr,t)}function lp(i,t){i.uniform1uiv(this.addr,t)}function hp(i,t){i.uniform2uiv(this.addr,t)}function up(i,t){i.uniform3uiv(this.addr,t)}function dp(i,t){i.uniform4uiv(this.addr,t)}function fp(i,t,e){let n=this.cache,s=t.length,r=mr(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||pl,r[a])}function pp(i,t,e){let n=this.cache,s=t.length,r=mr(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gl,r[a])}function mp(i,t,e){let n=this.cache,s=t.length,r=mr(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_l,r[a])}function gp(i,t,e){let n=this.cache,s=t.length,r=mr(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ml,r[a])}function _p(i){switch(i){case 5126:return Qf;case 35664:return jf;case 35665:return tp;case 35666:return ep;case 35674:return np;case 35675:return ip;case 35676:return sp;case 5124:case 35670:return rp;case 35667:case 35671:return ap;case 35668:case 35672:return op;case 35669:case 35673:return cp;case 5125:return lp;case 36294:return hp;case 36295:return up;case 36296:return dp;case 35678:case 36198:case 36298:case 36306:case 35682:return fp;case 35679:case 36299:case 36307:return pp;case 35680:case 36300:case 36308:case 36293:return mp;case 36289:case 36303:case 36311:case 36292:return gp}}var Ha=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kf(e.type)}},Ga=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_p(e.type)}},Wa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Yr=/(\w+)(\])?(\[|\.)?/g;function Rc(i,t){i.seq.push(t),i.map[t.id]=t}function xp(i,t,e){let n=i.name,s=n.length;for(Yr.lastIndex=0;;){let r=Yr.exec(n),a=Yr.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Rc(e,l===void 0?new Ha(o,i,t):new Ga(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Wa(o),Rc(e,u)),e=u}}}var Ei=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);xp(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ic(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vp=37297,yp=0;function Mp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pc=new Wt;function Sp(i){Kt._getMatrix(Pc,Kt.workingColorSpace,i);let t=`mat3( ${Pc.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case pr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Mp(i.getShaderSource(t),a)}else return s}function bp(i,t){let e=Sp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wp(i,t){let e;switch(t){case $l:e="Linear";break;case Jl:e="Reinhard";break;case Kl:e="Cineon";break;case Eo:e="ACESFilmic";break;case jl:e="AgX";break;case th:e="Neutral";break;case Ql:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ds=new U;function Tp(){Kt.getLuminanceCoefficients(Ds);let i=Ds.x.toFixed(4),t=Ds.y.toFixed(4),e=Ds.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ep(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yi).join(`
`)}function Ap(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Yi(i){return i!==""}function Uc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xa(i){return i.replace(Rp,Pp)}var Ip=new Map;function Pp(i,t){let e=qt[t];if(e===void 0){let n=Ip.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xa(e)}var Lp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nc(i){return i.replace(Lp,Up)}function Up(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Dp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$c?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===To?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Np(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Ri:t="ENVMAP_TYPE_CUBE";break;case fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ri:t="ENVMAP_MODE_REFRACTION";break}return t}function Op(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jc:t="ENVMAP_BLENDING_MULTIPLY";break;case Yl:t="ENVMAP_BLENDING_MIX";break;case Zl:t="ENVMAP_BLENDING_ADD";break}return t}function Bp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function zp(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Dp(e),l=Np(e),h=Fp(e),u=Op(e),d=Bp(e),p=Ep(e),g=Ap(r),x=s.createProgram(),m,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yi).join(`
`),f.length>0&&(f+=`
`)):(m=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),f=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Pn?wp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,bp("linearToOutputTexel",e.outputColorSpace),Tp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yi).join(`
`)),a=Xa(a),a=Uc(a,e),a=Dc(a,e),o=Xa(o),o=Uc(o,e),o=Dc(o,e),a=Nc(a),o=Nc(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=T+m+a,y=T+f+o,z=Ic(s,s.VERTEX_SHADER,b),R=Ic(s,s.FRAGMENT_SHADER,y);s.attachShader(x,z),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(I){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(z).trim(),F=s.getShaderInfoLog(R).trim(),et=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,z,R);else{let lt=Lc(s,z,"vertex"),Y=Lc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+lt+`
`+Y)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||F==="")&&(Z=!1);Z&&(I.diagnostics={runnable:et,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:F,prefix:f}})}s.deleteShader(z),s.deleteShader(R),D=new Ei(s,x),S=Cp(s,x)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,vp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yp++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=z,this.fragmentShader=R,this}var Vp=0,qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ya(t),e.set(t,n)),n}},Ya=class{constructor(t){this.id=Vp++,this.code=t,this.usedTimes=0}};function kp(i,t,e,n,s,r,a){let o=new es,c=new qa,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,v,I,q,G){let F=q.fog,et=G.geometry,Z=S.isMeshStandardMaterial?q.environment:null,lt=(S.isMeshStandardMaterial?e:t).get(S.envMap||Z),Y=lt&&lt.mapping===fr?lt.image.height:null,gt=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let pt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Mt=pt!==void 0?pt.length:0,zt=0;et.morphAttributes.position!==void 0&&(zt=1),et.morphAttributes.normal!==void 0&&(zt=2),et.morphAttributes.color!==void 0&&(zt=3);let $t,K,ut,St;if(gt){let st=nn[gt];$t=st.vertexShader,K=st.fragmentShader}else $t=S.vertexShader,K=S.fragmentShader,c.update(S),ut=c.getVertexShaderID(S),St=c.getFragmentShaderID(S);let ht=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Ot=G.isInstancedMesh===!0,Ct=G.isBatchedMesh===!0,kt=!!S.map,j=!!S.matcap,ct=!!lt,A=!!S.aoMap,It=!!S.lightMap,at=!!S.bumpMap,yt=!!S.normalMap,mt=!!S.displacementMap,Pt=!!S.emissiveMap,bt=!!S.metalnessMap,w=!!S.roughnessMap,_=S.anisotropy>0,k=S.clearcoat>0,Q=S.dispersion>0,it=S.iridescence>0,tt=S.sheen>0,Rt=S.transmission>0,xt=_&&!!S.anisotropyMap,Et=k&&!!S.clearcoatMap,Xt=k&&!!S.clearcoatNormalMap,ot=k&&!!S.clearcoatRoughnessMap,_t=it&&!!S.iridescenceMap,Bt=it&&!!S.iridescenceThicknessMap,Vt=tt&&!!S.sheenColorMap,C=tt&&!!S.sheenRoughnessMap,H=!!S.specularMap,$=!!S.specularColorMap,nt=!!S.specularIntensityMap,E=Rt&&!!S.transmissionMap,O=Rt&&!!S.thicknessMap,L=!!S.gradientMap,V=!!S.alphaMap,J=S.alphaTest>0,rt=!!S.alphaHash,wt=!!S.extensions,Zt=Pn;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let Lt={shaderID:gt,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:K,defines:S.defines,customVertexShaderID:ut,customFragmentShaderID:St,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ct,batchingColor:Ct&&G._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&G.instanceColor!==null,instancingMorph:Ot&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Fi,alphaToCoverage:!!S.alphaToCoverage,map:kt,matcap:j,envMap:ct,envMapMode:ct&&lt.mapping,envMapCubeUVHeight:Y,aoMap:A,lightMap:It,bumpMap:at,normalMap:yt,displacementMap:d&&mt,emissiveMap:Pt,normalMapObjectSpace:yt&&S.normalMapType===sh,normalMapTangentSpace:yt&&S.normalMapType===cl,metalnessMap:bt,roughnessMap:w,anisotropy:_,anisotropyMap:xt,clearcoat:k,clearcoatMap:Et,clearcoatNormalMap:Xt,clearcoatRoughnessMap:ot,dispersion:Q,iridescence:it,iridescenceMap:_t,iridescenceThicknessMap:Bt,sheen:tt,sheenColorMap:Vt,sheenRoughnessMap:C,specularMap:H,specularColorMap:$,specularIntensityMap:nt,transmission:Rt,transmissionMap:E,thicknessMap:O,gradientMap:L,opaque:S.transparent===!1&&S.blending===bi&&S.alphaToCoverage===!1,alphaMap:V,alphaTest:J,alphaHash:rt,combine:S.combine,mapUv:kt&&x(S.map.channel),aoMapUv:A&&x(S.aoMap.channel),lightMapUv:It&&x(S.lightMap.channel),bumpMapUv:at&&x(S.bumpMap.channel),normalMapUv:yt&&x(S.normalMap.channel),displacementMapUv:mt&&x(S.displacementMap.channel),emissiveMapUv:Pt&&x(S.emissiveMap.channel),metalnessMapUv:bt&&x(S.metalnessMap.channel),roughnessMapUv:w&&x(S.roughnessMap.channel),anisotropyMapUv:xt&&x(S.anisotropyMap.channel),clearcoatMapUv:Et&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:C&&x(S.sheenRoughnessMap.channel),specularMapUv:H&&x(S.specularMap.channel),specularColorMapUv:$&&x(S.specularColorMap.channel),specularIntensityMapUv:nt&&x(S.specularIntensityMap.channel),transmissionMapUv:E&&x(S.transmissionMap.channel),thicknessMapUv:O&&x(S.thicknessMap.channel),alphaMapUv:V&&x(S.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(yt||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!et.attributes.uv&&(kt||V),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:G.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:zt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:kt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ie,decodeVideoTextureEmissive:Pt&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Je,flipSided:S.side===Ee,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&S.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function f(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)v.push(I),v.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(T(v,S),b(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function T(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function b(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let v=g[S.type],I;if(v){let q=nn[v];I=Ih.clone(q.uniforms)}else I=S.uniforms;return I}function z(S,v){let I;for(let q=0,G=h.length;q<G;q++){let F=h[q];if(F.cacheKey===v){I=F,++I.usedTimes;break}}return I===void 0&&(I=new zp(i,v,S,r),h.push(I)),I}function R(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function P(S){c.remove(S)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:z,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:D}}function Hp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Oc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Gp),n.length>1&&n.sort(d||Oc),s.length>1&&s.sort(d||Oc)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Wp(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bc,i.set(n,[a])):s>=r.length?(a=new Bc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function qp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yp=0;function Zp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $p(i){let t=new Xp,e=qp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new ue,a=new ue;function o(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,T=0,b=0,y=0,z=0,R=0,P=0;l.sort(Zp);for(let S=0,v=l.length;S<v;S++){let I=l[S],q=I.color,G=I.intensity,F=I.distance,et=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=q.r*G,u+=q.g*G,d+=q.b*G;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(I.sh.coefficients[Z],G);P++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let lt=I.shadow,Y=e.get(I);Y.shadowIntensity=lt.intensity,Y.shadowBias=lt.bias,Y.shadowNormalBias=lt.normalBias,Y.shadowRadius=lt.radius,Y.shadowMapSize=lt.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=et,n.directionalShadowMatrix[p]=I.shadow.matrix,T++}n.directional[p]=Z,p++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(q).multiplyScalar(G),Z.distance=F,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[x]=Z;let lt=I.shadow;if(I.map&&(n.spotLightMap[z]=I.map,z++,lt.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[x]=lt.matrix,I.castShadow){let Y=e.get(I);Y.shadowIntensity=lt.intensity,Y.shadowBias=lt.bias,Y.shadowNormalBias=lt.normalBias,Y.shadowRadius=lt.radius,Y.shadowMapSize=lt.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=et,y++}x++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(q).multiplyScalar(G),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=Z,m++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let lt=I.shadow,Y=e.get(I);Y.shadowIntensity=lt.intensity,Y.shadowBias=lt.bias,Y.shadowNormalBias=lt.normalBias,Y.shadowRadius=lt.radius,Y.shadowMapSize=lt.mapSize,Y.shadowCameraNear=lt.camera.near,Y.shadowCameraFar=lt.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(G),Z.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[f]=Z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==T||D.numPointShadows!==b||D.numSpotShadows!==y||D.numSpotMaps!==z||D.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+z-R,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=T,D.numPointShadows=b,D.numSpotShadows=y,D.numSpotMaps=z,D.numLightProbes=P,n.version=Yp++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,T=l.length;f<T;f++){let b=l[f];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function zc(i){let t=new $p(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Jp(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zc(i),t.set(s,[o])):r>=a.length?(o=new zc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Za=class extends Fn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$a=class extends Fn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qp=`uniform sampler2D shadow_pass;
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
}`;function jp(i,t,e){let n=new ns,s=new ft,r=new ft,a=new de,o=new Za({depthPacking:ih}),c=new $a,l={},h=e.maxTextureSize,u={[Un]:Ee,[Ee]:Un,[Je]:Je},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Kp,fragmentShader:Qp}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$c;let f=this.type;this.render=function(R,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),q=i.state;q.setBlending(In),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let G=f!==pn&&this.type===pn,F=f===pn&&this.type!==pn;for(let et=0,Z=R.length;et<Z;et++){let lt=R[et],Y=lt.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let gt=Y.getFrameExtents();if(s.multiply(gt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/gt.x),s.x=r.x*gt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/gt.y),s.y=r.y*gt.y,Y.mapSize.y=r.y)),Y.map===null||G===!0||F===!0){let Mt=this.type!==pn?{minFilter:Qe,magFilter:Qe}:{};Y.map!==null&&Y.map.dispose(),Y.map=new je(s.x,s.y,Mt),Y.map.texture.name=lt.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let pt=Y.getViewportCount();for(let Mt=0;Mt<pt;Mt++){let zt=Y.getViewport(Mt);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),q.viewport(a),Y.updateMatrices(lt,Mt),n=Y.getFrustum(),y(P,D,Y.camera,lt,this.type)}Y.isPointLightShadow!==!0&&this.type===pn&&T(Y,D),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,I)};function T(R,P){let D=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new je(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,D,d,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,D,p,x,null)}function b(R,P,D,S){let v=null,I=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)v=I;else if(v=D.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let q=v.uuid,G=P.uuid,F=l[q];F===void 0&&(F={},l[q]=F);let et=F[G];et===void 0&&(et=v.clone(),F[G]=et,P.addEventListener("dispose",z)),v=et}if(v.visible=P.visible,v.wireframe=P.wireframe,S===pn?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:u[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let q=i.properties.get(v);q.light=D}return v}function y(R,P,D,S,v){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===pn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let G=t.update(R),F=R.material;if(Array.isArray(F)){let et=G.groups;for(let Z=0,lt=et.length;Z<lt;Z++){let Y=et[Z],gt=F[Y.materialIndex];if(gt&&gt.visible){let pt=b(R,gt,S,v);R.onBeforeShadow(i,R,P,D,G,pt,Y),i.renderBufferDirect(D,null,G,pt,R,Y),R.onAfterShadow(i,R,P,D,G,pt,Y)}}}else if(F.visible){let et=b(R,F,S,v);R.onBeforeShadow(i,R,P,D,G,et,null),i.renderBufferDirect(D,null,G,et,R,null),R.onAfterShadow(i,R,P,D,G,et,null)}}let q=R.children;for(let G=0,F=q.length;G<F;G++)y(q[G],P,D,S,v)}function z(R){R.target.removeEventListener("dispose",z);for(let D in l){let S=l[D],v=R.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var tm={[ta]:ea,[na]:ra,[ia]:aa,[Ai]:sa,[ea]:ta,[ra]:na,[aa]:ia,[sa]:Ai};function em(i,t){function e(){let E=!1,O=new de,L=null,V=new de(0,0,0,0);return{setMask:function(J){L!==J&&!E&&(i.colorMask(J,J,J,J),L=J)},setLocked:function(J){E=J},setClear:function(J,rt,wt,Zt,Lt){Lt===!0&&(J*=Zt,rt*=Zt,wt*=Zt),O.set(J,rt,wt,Zt),V.equals(O)===!1&&(i.clearColor(J,rt,wt,Zt),V.copy(O))},reset:function(){E=!1,L=null,V.set(-1,0,0,0)}}}function n(){let E=!1,O=!1,L=null,V=null,J=null;return{setReversed:function(rt){if(O!==rt){let wt=t.get("EXT_clip_control");O?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);let Zt=J;J=null,this.setClear(Zt)}O=rt},getReversed:function(){return O},setTest:function(rt){rt?ht(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(rt){L!==rt&&!E&&(i.depthMask(rt),L=rt)},setFunc:function(rt){if(O&&(rt=tm[rt]),V!==rt){switch(rt){case ta:i.depthFunc(i.NEVER);break;case ea:i.depthFunc(i.ALWAYS);break;case na:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case ia:i.depthFunc(i.EQUAL);break;case sa:i.depthFunc(i.GEQUAL);break;case ra:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}V=rt}},setLocked:function(rt){E=rt},setClear:function(rt){J!==rt&&(O&&(rt=1-rt),i.clearDepth(rt),J=rt)},reset:function(){E=!1,L=null,V=null,J=null,O=!1}}}function s(){let E=!1,O=null,L=null,V=null,J=null,rt=null,wt=null,Zt=null,Lt=null;return{setTest:function(st){E||(st?ht(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(st){O!==st&&!E&&(i.stencilMask(st),O=st)},setFunc:function(st,Jt,jt){(L!==st||V!==Jt||J!==jt)&&(i.stencilFunc(st,Jt,jt),L=st,V=Jt,J=jt)},setOp:function(st,Jt,jt){(rt!==st||wt!==Jt||Zt!==jt)&&(i.stencilOp(st,Jt,jt),rt=st,wt=Jt,Zt=jt)},setLocked:function(st){E=st},setClear:function(st){Lt!==st&&(i.clearStencil(st),Lt=st)},reset:function(){E=!1,O=null,L=null,V=null,J=null,rt=null,wt=null,Zt=null,Lt=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,T=null,b=null,y=null,z=null,R=null,P=new Yt(0,0,0),D=0,S=!1,v=null,I=null,q=null,G=null,F=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,lt=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=lt>=1):Y.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=lt>=2);let gt=null,pt={},Mt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),$t=new de().fromArray(Mt),K=new de().fromArray(zt);function ut(E,O,L,V){let J=new Uint8Array(4),rt=i.createTexture();i.bindTexture(E,rt),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<L;wt++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(O,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(O+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return rt}let St={};St[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(Ai),at(!1),yt(ko),ht(i.CULL_FACE),A(In);function ht(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function At(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function Ot(E,O){return u[E]!==O?(i.bindFramebuffer(E,O),u[E]=O,E===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=O),E===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=O),!0):!1}function Ct(E,O){let L=p,V=!1;if(E){L=d.get(O),L===void 0&&(L=[],d.set(O,L));let J=E.textures;if(L.length!==J.length||L[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,wt=J.length;rt<wt;rt++)L[rt]=i.COLOR_ATTACHMENT0+rt;L.length=J.length,V=!0}}else L[0]!==i.BACK&&(L[0]=i.BACK,V=!0);V&&i.drawBuffers(L)}function kt(E){return g!==E?(i.useProgram(E),g=E,!0):!1}let j={[Yn]:i.FUNC_ADD,[Il]:i.FUNC_SUBTRACT,[Pl]:i.FUNC_REVERSE_SUBTRACT};j[Ll]=i.MIN,j[Ul]=i.MAX;let ct={[Dl]:i.ZERO,[Nl]:i.ONE,[Fl]:i.SRC_COLOR,[Qr]:i.SRC_ALPHA,[Hl]:i.SRC_ALPHA_SATURATE,[Vl]:i.DST_COLOR,[Bl]:i.DST_ALPHA,[Ol]:i.ONE_MINUS_SRC_COLOR,[jr]:i.ONE_MINUS_SRC_ALPHA,[kl]:i.ONE_MINUS_DST_COLOR,[zl]:i.ONE_MINUS_DST_ALPHA,[Gl]:i.CONSTANT_COLOR,[Wl]:i.ONE_MINUS_CONSTANT_COLOR,[Xl]:i.CONSTANT_ALPHA,[ql]:i.ONE_MINUS_CONSTANT_ALPHA};function A(E,O,L,V,J,rt,wt,Zt,Lt,st){if(E===In){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),E!==Rl){if(E!==m||st!==S){if((f!==Yn||y!==Yn)&&(i.blendEquation(i.FUNC_ADD),f=Yn,y=Yn),st)switch(E){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.ONE,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}T=null,b=null,z=null,R=null,P.set(0,0,0),D=0,m=E,S=st}return}J=J||O,rt=rt||L,wt=wt||V,(O!==f||J!==y)&&(i.blendEquationSeparate(j[O],j[J]),f=O,y=J),(L!==T||V!==b||rt!==z||wt!==R)&&(i.blendFuncSeparate(ct[L],ct[V],ct[rt],ct[wt]),T=L,b=V,z=rt,R=wt),(Zt.equals(P)===!1||Lt!==D)&&(i.blendColor(Zt.r,Zt.g,Zt.b,Lt),P.copy(Zt),D=Lt),m=E,S=!1}function It(E,O){E.side===Je?At(i.CULL_FACE):ht(i.CULL_FACE);let L=E.side===Ee;O&&(L=!L),at(L),E.blending===bi&&E.transparent===!1?A(In):A(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let V=E.stencilWrite;o.setTest(V),V&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Pt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(E){v!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),v=E)}function yt(E){E!==Al?(ht(i.CULL_FACE),E!==I&&(E===ko?i.cullFace(i.BACK):E===Cl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),I=E}function mt(E){E!==q&&(Z&&i.lineWidth(E),q=E)}function Pt(E,O,L){E?(ht(i.POLYGON_OFFSET_FILL),(G!==O||F!==L)&&(i.polygonOffset(O,L),G=O,F=L)):At(i.POLYGON_OFFSET_FILL)}function bt(E){E?ht(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function w(E){E===void 0&&(E=i.TEXTURE0+et-1),gt!==E&&(i.activeTexture(E),gt=E)}function _(E,O,L){L===void 0&&(gt===null?L=i.TEXTURE0+et-1:L=gt);let V=pt[L];V===void 0&&(V={type:void 0,texture:void 0},pt[L]=V),(V.type!==E||V.texture!==O)&&(gt!==L&&(i.activeTexture(L),gt=L),i.bindTexture(E,O||St[E]),V.type=E,V.texture=O)}function k(){let E=pt[gt];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Vt(E){$t.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),$t.copy(E))}function C(E){K.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),K.copy(E))}function H(E,O){let L=l.get(O);L===void 0&&(L=new WeakMap,l.set(O,L));let V=L.get(E);V===void 0&&(V=i.getUniformBlockIndex(O,E.name),L.set(E,V))}function $(E,O){let V=l.get(O).get(E);c.get(O)!==V&&(i.uniformBlockBinding(O,V,E.__bindingPointIndex),c.set(O,V))}function nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},gt=null,pt={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,T=null,b=null,y=null,z=null,R=null,P=new Yt(0,0,0),D=0,S=!1,v=null,I=null,q=null,G=null,F=null,$t.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:At,bindFramebuffer:Ot,drawBuffers:Ct,useProgram:kt,setBlending:A,setMaterial:It,setFlipSided:at,setCullFace:yt,setLineWidth:mt,setPolygonOffset:Pt,setScissorTest:bt,activeTexture:w,bindTexture:_,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:it,texImage2D:_t,texImage3D:Bt,updateUBOMapping:H,uniformBlockBinding:$,texStorage2D:Xt,texStorage3D:ot,texSubImage2D:tt,texSubImage3D:Rt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Vt,viewport:C,reset:nt}}function Vc(i,t,e,n){let s=nm(n);switch(e){case el:return i*t;case il:return i*t;case sl:return i*t*2;case rl:return i*t/s.components*s.byteLength;case Io:return i*t/s.components*s.byteLength;case al:return i*t*2/s.components*s.byteLength;case Po:return i*t*2/s.components*s.byteLength;case nl:return i*t*3/s.components*s.byteLength;case Ke:return i*t*4/s.components*s.byteLength;case Lo:return i*t*4/s.components*s.byteLength;case zs:case Vs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ks:case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:case da:return Math.max(i,16)*Math.max(t,8)/4;case la:case ua:return Math.max(i,8)*Math.max(t,8)/2;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gs:case Ia:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ol:case La:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nm(i){switch(i){case vn:case Qc:return{byteLength:1,components:1};case ji:case jc:case ri:return{byteLength:2,components:1};case Co:case Ro:return{byteLength:2,components:4};case Qn:case Ao:case gn:return{byteLength:4,components:1};case tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function im(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return p?new OffscreenCanvas(w,_):qs("canvas")}function x(w,_,k){let Q=1,it=bt(w);if((it.width>k||it.height>k)&&(Q=k/Math.max(it.width,it.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let tt=Math.floor(Q*it.width),Rt=Math.floor(Q*it.height);u===void 0&&(u=g(tt,Rt));let xt=_?g(tt,Rt):u;return xt.width=tt,xt.height=Rt,xt.getContext("2d").drawImage(w,0,0,tt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+tt+"x"+Rt+")."),xt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,_,k,Q,it=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let tt=_;if(_===i.RED&&(k===i.FLOAT&&(tt=i.R32F),k===i.HALF_FLOAT&&(tt=i.R16F),k===i.UNSIGNED_BYTE&&(tt=i.R8)),_===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.R8UI),k===i.UNSIGNED_SHORT&&(tt=i.R16UI),k===i.UNSIGNED_INT&&(tt=i.R32UI),k===i.BYTE&&(tt=i.R8I),k===i.SHORT&&(tt=i.R16I),k===i.INT&&(tt=i.R32I)),_===i.RG&&(k===i.FLOAT&&(tt=i.RG32F),k===i.HALF_FLOAT&&(tt=i.RG16F),k===i.UNSIGNED_BYTE&&(tt=i.RG8)),_===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.RG8UI),k===i.UNSIGNED_SHORT&&(tt=i.RG16UI),k===i.UNSIGNED_INT&&(tt=i.RG32UI),k===i.BYTE&&(tt=i.RG8I),k===i.SHORT&&(tt=i.RG16I),k===i.INT&&(tt=i.RG32I)),_===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),k===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),k===i.UNSIGNED_INT&&(tt=i.RGB32UI),k===i.BYTE&&(tt=i.RGB8I),k===i.SHORT&&(tt=i.RGB16I),k===i.INT&&(tt=i.RGB32I)),_===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),k===i.UNSIGNED_INT&&(tt=i.RGBA32UI),k===i.BYTE&&(tt=i.RGBA8I),k===i.SHORT&&(tt=i.RGBA16I),k===i.INT&&(tt=i.RGBA32I)),_===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),_===i.RGBA){let Rt=it?pr:Kt.getTransfer(Q);k===i.FLOAT&&(tt=i.RGBA32F),k===i.HALF_FLOAT&&(tt=i.RGBA16F),k===i.UNSIGNED_BYTE&&(tt=Rt===ie?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(w,_){let k;return w?_===null||_===Qn||_===Ii?k=i.DEPTH24_STENCIL8:_===gn?k=i.DEPTH32F_STENCIL8:_===ji&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Qn||_===Ii?k=i.DEPTH_COMPONENT24:_===gn?k=i.DEPTH_COMPONENT32F:_===ji&&(k=i.DEPTH_COMPONENT16),k}function z(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Qe&&w.minFilter!==sn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function R(w){let _=w.target;_.removeEventListener("dispose",R),D(_),_.isVideoTexture&&h.delete(_)}function P(w){let _=w.target;_.removeEventListener("dispose",P),v(_)}function D(w){let _=n.get(w);if(_.__webglInit===void 0)return;let k=w.source,Q=d.get(k);if(Q){let it=Q[_.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(w),Object.keys(Q).length===0&&d.delete(k)}n.remove(w)}function S(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let k=w.source,Q=d.get(k);delete Q[_.__cacheKey],a.memory.textures--}function v(w){let _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let it=0;it<_.__webglFramebuffer[Q].length;it++)i.deleteFramebuffer(_.__webglFramebuffer[Q][it]);else i.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=w.textures;for(let Q=0,it=k.length;Q<it;Q++){let tt=n.get(k[Q]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(k[Q])}n.remove(w)}let I=0;function q(){I=0}function G(){let w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function F(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function et(w,_){let k=n.get(w);if(w.isVideoTexture&&mt(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,w,_);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+_)}function Z(w,_){let k=n.get(w);if(w.version>0&&k.__version!==w.version){K(k,w,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+_)}function lt(w,_){let k=n.get(w);if(w.version>0&&k.__version!==w.version){K(k,w,_);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+_)}function Y(w,_){let k=n.get(w);if(w.version>0&&k.__version!==w.version){ut(k,w,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+_)}let gt={[Ki]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Qi]:i.MIRRORED_REPEAT},pt={[Qe]:i.NEAREST,[eh]:i.NEAREST_MIPMAP_NEAREST,[ps]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[xr]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Mt={[rh]:i.NEVER,[uh]:i.ALWAYS,[ah]:i.LESS,[ll]:i.LEQUAL,[oh]:i.EQUAL,[hh]:i.GEQUAL,[ch]:i.GREATER,[lh]:i.NOTEQUAL};function zt(w,_){if(_.type===gn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===sn||_.magFilter===xr||_.magFilter===ps||_.magFilter===Kn||_.minFilter===sn||_.minFilter===xr||_.minFilter===ps||_.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,gt[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,gt[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,gt[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,pt[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,pt[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Mt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Qe||_.minFilter!==ps&&_.minFilter!==Kn||_.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function $t(w,_){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",R));let Q=_.source,it=d.get(Q);it===void 0&&(it={},d.set(Q,it));let tt=F(_);if(tt!==w.__cacheKey){it[tt]===void 0&&(it[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),it[tt].usedTimes++;let Rt=it[w.__cacheKey];Rt!==void 0&&(it[w.__cacheKey].usedTimes--,Rt.usedTimes===0&&S(_)),w.__cacheKey=tt,w.__webglTexture=it[tt].texture}return k}function K(w,_,k){let Q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=i.TEXTURE_3D);let it=$t(w,_),tt=_.source;e.bindTexture(Q,w.__webglTexture,i.TEXTURE0+k);let Rt=n.get(tt);if(tt.version!==Rt.__version||it===!0){e.activeTexture(i.TEXTURE0+k);let xt=Kt.getPrimaries(Kt.workingColorSpace),Et=_.colorSpace===Rn?null:Kt.getPrimaries(_.colorSpace),Xt=_.colorSpace===Rn||xt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let ot=x(_.image,!1,s.maxTextureSize);ot=Pt(_,ot);let _t=r.convert(_.format,_.colorSpace),Bt=r.convert(_.type),Vt=b(_.internalFormat,_t,Bt,_.colorSpace,_.isVideoTexture);zt(Q,_);let C,H=_.mipmaps,$=_.isVideoTexture!==!0,nt=Rt.__version===void 0||it===!0,E=tt.dataReady,O=z(_,ot);if(_.isDepthTexture)Vt=y(_.format===Pi,_.type),nt&&($?e.texStorage2D(i.TEXTURE_2D,1,Vt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Vt,ot.width,ot.height,0,_t,Bt,null));else if(_.isDataTexture)if(H.length>0){$&&nt&&e.texStorage2D(i.TEXTURE_2D,O,Vt,H[0].width,H[0].height);for(let L=0,V=H.length;L<V;L++)C=H[L],$?E&&e.texSubImage2D(i.TEXTURE_2D,L,0,0,C.width,C.height,_t,Bt,C.data):e.texImage2D(i.TEXTURE_2D,L,Vt,C.width,C.height,0,_t,Bt,C.data);_.generateMipmaps=!1}else $?(nt&&e.texStorage2D(i.TEXTURE_2D,O,Vt,ot.width,ot.height),E&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,_t,Bt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,ot.width,ot.height,0,_t,Bt,ot.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){$&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,O,Vt,H[0].width,H[0].height,ot.depth);for(let L=0,V=H.length;L<V;L++)if(C=H[L],_.format!==Ke)if(_t!==null)if($){if(E)if(_.layerUpdates.size>0){let J=Vc(C.width,C.height,_.format,_.type);for(let rt of _.layerUpdates){let wt=C.data.subarray(rt*J/C.data.BYTES_PER_ELEMENT,(rt+1)*J/C.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,rt,C.width,C.height,1,_t,wt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,0,C.width,C.height,ot.depth,_t,C.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,L,Vt,C.width,C.height,ot.depth,0,C.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?E&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,L,0,0,0,C.width,C.height,ot.depth,_t,Bt,C.data):e.texImage3D(i.TEXTURE_2D_ARRAY,L,Vt,C.width,C.height,ot.depth,0,_t,Bt,C.data)}else{$&&nt&&e.texStorage2D(i.TEXTURE_2D,O,Vt,H[0].width,H[0].height);for(let L=0,V=H.length;L<V;L++)C=H[L],_.format!==Ke?_t!==null?$?E&&e.compressedTexSubImage2D(i.TEXTURE_2D,L,0,0,C.width,C.height,_t,C.data):e.compressedTexImage2D(i.TEXTURE_2D,L,Vt,C.width,C.height,0,C.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?E&&e.texSubImage2D(i.TEXTURE_2D,L,0,0,C.width,C.height,_t,Bt,C.data):e.texImage2D(i.TEXTURE_2D,L,Vt,C.width,C.height,0,_t,Bt,C.data)}else if(_.isDataArrayTexture)if($){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,O,Vt,ot.width,ot.height,ot.depth),E)if(_.layerUpdates.size>0){let L=Vc(ot.width,ot.height,_.format,_.type);for(let V of _.layerUpdates){let J=ot.data.subarray(V*L/ot.data.BYTES_PER_ELEMENT,(V+1)*L/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,V,ot.width,ot.height,1,_t,Bt,J)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,_t,Bt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,ot.width,ot.height,ot.depth,0,_t,Bt,ot.data);else if(_.isData3DTexture)$?(nt&&e.texStorage3D(i.TEXTURE_3D,O,Vt,ot.width,ot.height,ot.depth),E&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,_t,Bt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,ot.width,ot.height,ot.depth,0,_t,Bt,ot.data);else if(_.isFramebufferTexture){if(nt)if($)e.texStorage2D(i.TEXTURE_2D,O,Vt,ot.width,ot.height);else{let L=ot.width,V=ot.height;for(let J=0;J<O;J++)e.texImage2D(i.TEXTURE_2D,J,Vt,L,V,0,_t,Bt,null),L>>=1,V>>=1}}else if(H.length>0){if($&&nt){let L=bt(H[0]);e.texStorage2D(i.TEXTURE_2D,O,Vt,L.width,L.height)}for(let L=0,V=H.length;L<V;L++)C=H[L],$?E&&e.texSubImage2D(i.TEXTURE_2D,L,0,0,_t,Bt,C):e.texImage2D(i.TEXTURE_2D,L,Vt,_t,Bt,C);_.generateMipmaps=!1}else if($){if(nt){let L=bt(ot);e.texStorage2D(i.TEXTURE_2D,O,Vt,L.width,L.height)}E&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Bt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Vt,_t,Bt,ot);m(_)&&f(Q),Rt.__version=tt.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ut(w,_,k){if(_.image.length!==6)return;let Q=$t(w,_),it=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let tt=n.get(it);if(it.version!==tt.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);let Rt=Kt.getPrimaries(Kt.workingColorSpace),xt=_.colorSpace===Rn?null:Kt.getPrimaries(_.colorSpace),Et=_.colorSpace===Rn||Rt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Xt=_.isCompressedTexture||_.image[0].isCompressedTexture,ot=_.image[0]&&_.image[0].isDataTexture,_t=[];for(let V=0;V<6;V++)!Xt&&!ot?_t[V]=x(_.image[V],!0,s.maxCubemapSize):_t[V]=ot?_.image[V].image:_.image[V],_t[V]=Pt(_,_t[V]);let Bt=_t[0],Vt=r.convert(_.format,_.colorSpace),C=r.convert(_.type),H=b(_.internalFormat,Vt,C,_.colorSpace),$=_.isVideoTexture!==!0,nt=tt.__version===void 0||Q===!0,E=it.dataReady,O=z(_,Bt);zt(i.TEXTURE_CUBE_MAP,_);let L;if(Xt){$&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,O,H,Bt.width,Bt.height);for(let V=0;V<6;V++){L=_t[V].mipmaps;for(let J=0;J<L.length;J++){let rt=L[J];_.format!==Ke?Vt!==null?$?E&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,J,0,0,rt.width,rt.height,Vt,rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,J,H,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,J,0,0,rt.width,rt.height,Vt,C,rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,J,H,rt.width,rt.height,0,Vt,C,rt.data)}}}else{if(L=_.mipmaps,$&&nt){L.length>0&&O++;let V=bt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,O,H,V.width,V.height)}for(let V=0;V<6;V++)if(ot){$?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,_t[V].width,_t[V].height,Vt,C,_t[V].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,H,_t[V].width,_t[V].height,0,Vt,C,_t[V].data);for(let J=0;J<L.length;J++){let wt=L[J].image[V].image;$?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,J+1,0,0,wt.width,wt.height,Vt,C,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,J+1,H,wt.width,wt.height,0,Vt,C,wt.data)}}else{$?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Vt,C,_t[V]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,H,Vt,C,_t[V]);for(let J=0;J<L.length;J++){let rt=L[J];$?E&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,J+1,0,0,Vt,C,rt.image[V]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+V,J+1,H,Vt,C,rt.image[V])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),tt.__version=it.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function St(w,_,k,Q,it,tt){let Rt=r.convert(k.format,k.colorSpace),xt=r.convert(k.type),Et=b(k.internalFormat,Rt,xt,k.colorSpace),Xt=n.get(_),ot=n.get(k);if(ot.__renderTarget=_,!Xt.__hasExternalTextures){let _t=Math.max(1,_.width>>tt),Bt=Math.max(1,_.height>>tt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,tt,Et,_t,Bt,_.depth,0,Rt,xt,null):e.texImage2D(it,tt,Et,_t,Bt,0,Rt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),yt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,it,ot.__webglTexture,0,at(_)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,it,ot.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(w,_,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let Q=_.depthTexture,it=Q&&Q.isDepthTexture?Q.type:null,tt=y(_.stencilBuffer,it),Rt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=at(_);yt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,tt,_.width,_.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,tt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,tt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,w)}else{let Q=_.textures;for(let it=0;it<Q.length;it++){let tt=Q[it],Rt=r.convert(tt.format,tt.colorSpace),xt=r.convert(tt.type),Et=b(tt.internalFormat,Rt,xt,tt.colorSpace),Xt=at(_);k&&yt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Et,_.width,_.height):yt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,Et,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Et,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),et(_.depthTexture,0);let it=Q.__webglTexture,tt=at(_);if(_.depthTexture.format===wi)yt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(_.depthTexture.format===Pi)yt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ot(w){let _=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let Q=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){let it=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",it)};Q.addEventListener("dispose",it),_.__depthDisposeCallback=it}_.__boundDepthTexture=Q}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");At(_.__webglFramebuffer,w)}else if(k){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=i.createRenderbuffer(),ht(_.__webglDepthbuffer[Q],w,!1);else{let it=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ht(_.__webglDepthbuffer,w,!1);else{let Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(w,_,k){let Q=n.get(w);_!==void 0&&St(Q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ot(w)}function kt(w){let _=w.texture,k=n.get(w),Q=n.get(_);w.addEventListener("dispose",P);let it=w.textures,tt=w.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=_.version,a.memory.textures++),tt){k.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[xt]=[];for(let Et=0;Et<_.mipmaps.length;Et++)k.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else k.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let xt=0;xt<_.mipmaps.length;xt++)k.__webglFramebuffer[xt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let xt=0,Et=it.length;xt<Et;xt++){let Xt=n.get(it[xt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&yt(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xt=0;xt<it.length;xt++){let Et=it[xt];k.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[xt]);let Xt=r.convert(Et.format,Et.colorSpace),ot=r.convert(Et.type),_t=b(Et.internalFormat,Xt,ot,Et.colorSpace,w.isXRRenderTarget===!0),Bt=at(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,_t,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,k.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),zt(i.TEXTURE_CUBE_MAP,_);for(let xt=0;xt<6;xt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)St(k.__webglFramebuffer[xt][Et],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else St(k.__webglFramebuffer[xt],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(_)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let xt=0,Et=it.length;xt<Et;xt++){let Xt=it[xt],ot=n.get(Xt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),zt(i.TEXTURE_2D,Xt),St(k.__webglFramebuffer,w,Xt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(Xt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(xt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,Q.__webglTexture),zt(xt,_),_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)St(k.__webglFramebuffer[Et],w,_,i.COLOR_ATTACHMENT0,xt,Et);else St(k.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,xt,0);m(_)&&f(xt),e.unbindTexture()}w.depthBuffer&&Ot(w)}function j(w){let _=w.textures;for(let k=0,Q=_.length;k<Q;k++){let it=_[k];if(m(it)){let tt=T(w),Rt=n.get(it).__webglTexture;e.bindTexture(tt,Rt),f(tt),e.unbindTexture()}}}let ct=[],A=[];function It(w){if(w.samples>0){if(yt(w)===!1){let _=w.textures,k=w.width,Q=w.height,it=i.COLOR_BUFFER_BIT,tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(w),xt=_.length>1;if(xt)for(let Et=0;Et<_.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<_.length;Et++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Xt=n.get(_[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,k,Q,0,0,k,Q,it,i.NEAREST),c===!0&&(ct.length=0,A.length=0,ct.push(i.COLOR_ATTACHMENT0+Et),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ct.push(tt),A.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<_.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Xt=n.get(_[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function at(w){return Math.min(s.maxSamples,w.samples)}function yt(w){let _=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function mt(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Pt(w,_){let k=w.colorSpace,Q=w.format,it=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Fi&&k!==Rn&&(Kt.getTransfer(k)===ie?(Q!==Ke||it!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function bt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=q,this.setTexture2D=et,this.setTexture2DArray=Z,this.setTexture3D=lt,this.setTextureCube=Y,this.rebindTextures=Ct,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=St,this.useMultisampledRTT=yt}function sm(i,t){function e(n,s=Rn){let r,a=Kt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.BYTE;if(n===jc)return i.SHORT;if(n===ji)return i.UNSIGNED_SHORT;if(n===Ao)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===el)return i.ALPHA;if(n===nl)return i.RGB;if(n===Ke)return i.RGBA;if(n===il)return i.LUMINANCE;if(n===sl)return i.LUMINANCE_ALPHA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===Io)return i.RED_INTEGER;if(n===al)return i.RG;if(n===Po)return i.RG_INTEGER;if(n===Lo)return i.RGBA_INTEGER;if(n===zs||n===Vs||n===ks||n===Hs)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ha||n===ua||n===da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===la)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fa||n===pa||n===ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fa||n===pa)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ga)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_a)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ba)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ea)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ca)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gs||n===Ia||n===Pa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gs)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===La||n===Ua||n===Da)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ja=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ge=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},Zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},am=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,om=`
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

}`,Ka=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Re,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:am,fragmentShader:om,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qa=class extends Dn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new Ka,m=e.getContextAttributes(),f=null,T=null,b=[],y=[],z=new ft,R=null,P=new Ce;P.viewport=new de;let D=new Ce;D.viewport=new de;let S=[P,D],v=new Ja,I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ut=b[K];return ut===void 0&&(ut=new Zi,b[K]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(K){let ut=b[K];return ut===void 0&&(ut=new Zi,b[K]=ut),ut.getGripSpace()},this.getHand=function(K){let ut=b[K];return ut===void 0&&(ut=new Zi,b[K]=ut),ut.getHandSpace()};function G(K){let ut=y.indexOf(K.inputSource);if(ut===-1)return;let St=b[ut];St!==void 0&&(St.update(K.inputSource,K.frame,l||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",et);for(let K=0;K<b.length;K++){let ut=y[K];ut!==null&&(y[K]=null,b[K].disconnect(ut))}I=null,q=null,x.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,T=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",F),s.addEventListener("inputsourceschange",et),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(z),s.renderState.layers===void 0){let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new je(p.framebufferWidth,p.framebufferHeight,{format:Ke,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,St=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Pi:wi,St=m.stencil?Ii:Qn);let At={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new je(d.textureWidth,d.textureHeight,{format:Ke,type:vn,depthTexture:new tr(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(K){for(let ut=0;ut<K.removed.length;ut++){let St=K.removed[ut],ht=y.indexOf(St);ht>=0&&(y[ht]=null,b[ht].disconnect(St))}for(let ut=0;ut<K.added.length;ut++){let St=K.added[ut],ht=y.indexOf(St);if(ht===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=y.length){y.push(St),ht=Ot;break}else if(y[Ot]===null){y[Ot]=St,ht=Ot;break}if(ht===-1)break}let At=b[ht];At&&At.connect(St)}}let Z=new U,lt=new U;function Y(K,ut,St){Z.setFromMatrixPosition(ut.matrixWorld),lt.setFromMatrixPosition(St.matrixWorld);let ht=Z.distanceTo(lt),At=ut.projectionMatrix.elements,Ot=St.projectionMatrix.elements,Ct=At[14]/(At[10]-1),kt=At[14]/(At[10]+1),j=(At[9]+1)/At[5],ct=(At[9]-1)/At[5],A=(At[8]-1)/At[0],It=(Ot[8]+1)/Ot[0],at=Ct*A,yt=Ct*It,mt=ht/(-A+It),Pt=mt*-A;if(ut.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Pt),K.translateZ(mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),At[10]===-1)K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let bt=Ct+mt,w=kt+mt,_=at-Pt,k=yt+(ht-Pt),Q=j*kt/w*bt,it=ct*kt/w*bt;K.projectionMatrix.makePerspective(_,k,Q,it,bt,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function gt(K,ut){ut===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ut.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ut=K.near,St=K.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(St=x.depthFar)),v.near=D.near=P.near=ut,v.far=D.far=P.far=St,(I!==v.near||q!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,q=v.far),P.layers.mask=K.layers.mask|2,D.layers.mask=K.layers.mask|4,v.layers.mask=P.layers.mask|D.layers.mask;let ht=K.parent,At=v.cameras;gt(v,ht);for(let Ot=0;Ot<At.length;Ot++)gt(At[Ot],ht);At.length===2?Y(v,P,D):v.projectionMatrix.copy(P.projectionMatrix),pt(K,v,ht)};function pt(K,ut,St){St===null?K.matrix.copy(ut.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(ut.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Fa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Mt=null;function zt(K,ut){if(h=ut.getViewerPose(l||a),g=ut,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let ht=!1;St.length!==v.cameras.length&&(v.cameras.length=0,ht=!0);for(let Ot=0;Ot<St.length;Ot++){let Ct=St[Ot],kt=null;if(p!==null)kt=p.getViewport(Ct);else{let ct=u.getViewSubImage(d,Ct);kt=ct.viewport,Ot===0&&(t.setRenderTargetTextures(T,ct.colorTexture,d.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(T))}let j=S[Ot];j===void 0&&(j=new Ce,j.layers.enable(Ot),j.viewport=new de,S[Ot]=j),j.matrix.fromArray(Ct.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ct.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(kt.x,kt.y,kt.width,kt.height),Ot===0&&(v.matrix.copy(j.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ht===!0&&v.cameras.push(j)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let Ot=u.getDepthInformation(St[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let St=0;St<b.length;St++){let ht=y[St],At=b[St];ht!==null&&At!==void 0&&At.update(ht,ut,l||a)}Mt&&Mt(K,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let $t=new fl;$t.setAnimationLoop(zt),this.setAnimationLoop=function(K){Mt=K},this.dispose=function(){}}},Xn=new rn,cm=new ue;function lm(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,dl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,b,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,T,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ee&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ee&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=t.get(f),b=T.envMap,y=T.envMapRotation;b&&(m.envMap.value=b,Xn.copy(y),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),m.envMapRotation.value.setFromMatrix4(cm.makeRotationFromEuler(Xn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,T,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ee&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hm(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){let y=b.program;n.uniformBlockBinding(T,y)}function l(T,b){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));let z=b.program;n.updateUBOMapping(T,z);let R=t.render.frame;r[T.id]!==R&&(d(T),r[T.id]=R)}function h(T){let b=u();T.__bindingPointIndex=b;let y=i.createBuffer(),z=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,z,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let b=s[T.id],y=T.uniforms,z=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,P=y.length;R<P;R++){let D=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,v=D.length;S<v;S++){let I=D[S];if(p(I,R,S,z)===!0){let q=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],F=0;for(let et=0;et<G.length;et++){let Z=G[et],lt=x(Z);typeof Z=="number"||typeof Z=="boolean"?(I.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,q+F,I.__data)):Z.isMatrix3?(I.__data[0]=Z.elements[0],I.__data[1]=Z.elements[1],I.__data[2]=Z.elements[2],I.__data[3]=0,I.__data[4]=Z.elements[3],I.__data[5]=Z.elements[4],I.__data[6]=Z.elements[5],I.__data[7]=0,I.__data[8]=Z.elements[6],I.__data[9]=Z.elements[7],I.__data[10]=Z.elements[8],I.__data[11]=0):(Z.toArray(I.__data,F),F+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,b,y,z){let R=T.value,P=b+"_"+y;if(z[P]===void 0)return typeof R=="number"||typeof R=="boolean"?z[P]=R:z[P]=R.clone(),!0;{let D=z[P];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return z[P]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(T){let b=T.uniforms,y=0,z=16;for(let P=0,D=b.length;P<D;P++){let S=Array.isArray(b[P])?b[P]:[b[P]];for(let v=0,I=S.length;v<I;v++){let q=S[v],G=Array.isArray(q.value)?q.value:[q.value];for(let F=0,et=G.length;F<et;F++){let Z=G[F],lt=x(Z),Y=y%z,gt=Y%lt.boundary,pt=Y+gt;y+=gt,pt!==0&&z-pt<lt.storage&&(y+=z-pt),q.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=lt.storage}}}let R=y%z;return R>0&&(y+=z-R),T.__size=y,T.__cache={},this}function x(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){let b=T.target;b.removeEventListener("dispose",m);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var er=class{constructor(t={}){let{canvas:e=fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=Pn,this.toneMappingExposure=1;let y=this,z=!1,R=0,P=0,D=null,S=-1,v=null,I=new de,q=new de,G=null,F=new Yt(0),et=0,Z=e.width,lt=e.height,Y=1,gt=null,pt=null,Mt=new de(0,0,Z,lt),zt=new de(0,0,Z,lt),$t=!1,K=new ns,ut=!1,St=!1,ht=new ue,At=new ue,Ot=new U,Ct=new de,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ct(){return D===null?Y:1}let A=n;function It(M,N){return e.getContext(M,N)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wo}`),e.addEventListener("webglcontextlost",V,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",rt,!1),A===null){let N="webgl2";if(A=It(N,M),A===null)throw It(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let at,yt,mt,Pt,bt,w,_,k,Q,it,tt,Rt,xt,Et,Xt,ot,_t,Bt,Vt,C,H,$,nt,E;function O(){at=new Ef(A),at.init(),$=new sm(A,at),yt=new yf(A,at,t,$),mt=new em(A,at),yt.reverseDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),Pt=new Rf(A),bt=new Hp,w=new im(A,at,mt,bt,yt,$,Pt),_=new Sf(y),k=new Tf(y),Q=new Nh(A),nt=new xf(A,Q),it=new Af(A,Q,Pt,nt),tt=new Pf(A,it,Q,Pt),Vt=new If(A,yt,w),ot=new Mf(bt),Rt=new kp(y,_,k,at,yt,nt,ot),xt=new lm(y,bt),Et=new Wp,Xt=new Jp(at),Bt=new _f(y,_,k,mt,tt,p,c),_t=new jp(y,tt,yt),E=new hm(A,Pt,yt,mt),C=new vf(A,at,Pt),H=new Cf(A,at,Pt),Pt.programs=Rt.programs,y.capabilities=yt,y.extensions=at,y.properties=bt,y.renderLists=Et,y.shadowMap=_t,y.state=mt,y.info=Pt}O();let L=new Qa(y,A);this.xr=L,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let M=at.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=at.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(M){M!==void 0&&(Y=M,this.setSize(Z,lt,!1))},this.getSize=function(M){return M.set(Z,lt)},this.setSize=function(M,N,W=!0){if(L.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=M,lt=N,e.width=Math.floor(M*Y),e.height=Math.floor(N*Y),W===!0&&(e.style.width=M+"px",e.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(Z*Y,lt*Y).floor()},this.setDrawingBufferSize=function(M,N,W){Z=M,lt=N,Y=W,e.width=Math.floor(M*W),e.height=Math.floor(N*W),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(Mt)},this.setViewport=function(M,N,W,X){M.isVector4?Mt.set(M.x,M.y,M.z,M.w):Mt.set(M,N,W,X),mt.viewport(I.copy(Mt).multiplyScalar(Y).round())},this.getScissor=function(M){return M.copy(zt)},this.setScissor=function(M,N,W,X){M.isVector4?zt.set(M.x,M.y,M.z,M.w):zt.set(M,N,W,X),mt.scissor(q.copy(zt).multiplyScalar(Y).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(M){mt.setScissorTest($t=M)},this.setOpaqueSort=function(M){gt=M},this.setTransparentSort=function(M){pt=M},this.getClearColor=function(M){return M.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(M=!0,N=!0,W=!0){let X=0;if(M){let B=!1;if(D!==null){let dt=D.texture.format;B=dt===Lo||dt===Po||dt===Io}if(B){let dt=D.texture.type,Tt=dt===vn||dt===Qn||dt===ji||dt===Ii||dt===Co||dt===Ro,Ut=Bt.getClearColor(),Dt=Bt.getClearAlpha(),Ht=Ut.r,Gt=Ut.g,Nt=Ut.b;Tt?(g[0]=Ht,g[1]=Gt,g[2]=Nt,g[3]=Dt,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Ht,x[1]=Gt,x[2]=Nt,x[3]=Dt,A.clearBufferiv(A.COLOR,0,x))}else X|=A.COLOR_BUFFER_BIT}N&&(X|=A.DEPTH_BUFFER_BIT),W&&(X|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",V,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Et.dispose(),Xt.dispose(),bt.dispose(),_.dispose(),k.dispose(),tt.dispose(),nt.dispose(),E.dispose(),Rt.dispose(),L.dispose(),L.removeEventListener("sessionstart",Se),L.removeEventListener("sessionend",ke),ne.stop()};function V(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let M=Pt.autoReset,N=_t.enabled,W=_t.autoUpdate,X=_t.needsUpdate,B=_t.type;O(),Pt.autoReset=M,_t.enabled=N,_t.autoUpdate=W,_t.needsUpdate=X,_t.type=B}function rt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function wt(M){let N=M.target;N.removeEventListener("dispose",wt),Zt(N)}function Zt(M){Lt(M),bt.remove(M)}function Lt(M){let N=bt.get(M).programs;N!==void 0&&(N.forEach(function(W){Rt.releaseProgram(W)}),M.isShaderMaterial&&Rt.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,W,X,B,dt){N===null&&(N=kt);let Tt=B.isMesh&&B.matrixWorld.determinant()<0,Ut=wl(M,N,W,X,B);mt.setMaterial(X,Tt);let Dt=W.index,Ht=1;if(X.wireframe===!0){if(Dt=it.getWireframeAttribute(W),Dt===void 0)return;Ht=2}let Gt=W.drawRange,Nt=W.attributes.position,Qt=Gt.start*Ht,re=(Gt.start+Gt.count)*Ht;dt!==null&&(Qt=Math.max(Qt,dt.start*Ht),re=Math.min(re,(dt.start+dt.count)*Ht)),Dt!==null?(Qt=Math.max(Qt,0),re=Math.min(re,Dt.count)):Nt!=null&&(Qt=Math.max(Qt,0),re=Math.min(re,Nt.count));let oe=re-Qt;if(oe<0||oe===1/0)return;nt.setup(B,X,Ut,W,Dt);let Pe,te=C;if(Dt!==null&&(Pe=Q.get(Dt),te=H,te.setIndex(Pe)),B.isMesh)X.wireframe===!0?(mt.setLineWidth(X.wireframeLinewidth*ct()),te.setMode(A.LINES)):te.setMode(A.TRIANGLES);else if(B.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),mt.setLineWidth(Ft*ct()),B.isLineSegments?te.setMode(A.LINES):B.isLineLoop?te.setMode(A.LINE_LOOP):te.setMode(A.LINE_STRIP)}else B.isPoints?te.setMode(A.POINTS):B.isSprite&&te.setMode(A.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ft=B._multiDrawStarts,cn=B._multiDrawCounts,ee=B._multiDrawCount,qe=Dt?Q.get(Dt).bytesPerElement:1,ai=bt.get(X).currentProgram.getUniforms();for(let Fe=0;Fe<ee;Fe++)ai.setValue(A,"_gl_DrawID",Fe),te.render(Ft[Fe]/qe,cn[Fe])}else if(B.isInstancedMesh)te.renderInstances(Qt,oe,B.count);else if(W.isInstancedBufferGeometry){let Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,cn=Math.min(W.instanceCount,Ft);te.renderInstances(Qt,oe,cn)}else te.render(Qt,oe)};function st(M,N,W){M.transparent===!0&&M.side===Je&&M.forceSinglePass===!1?(M.side=Ee,M.needsUpdate=!0,zn(M,N,W),M.side=Un,M.needsUpdate=!0,zn(M,N,W),M.side=Je):zn(M,N,W)}this.compile=function(M,N,W=null){W===null&&(W=M),f=Xt.get(W),f.init(N),b.push(f),W.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),M!==W&&M.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let X=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let dt=B.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let Ut=dt[Tt];st(Ut,W,B),X.add(Ut)}else st(dt,W,B),X.add(dt)}),b.pop(),f=null,X},this.compileAsync=function(M,N,W=null){let X=this.compile(M,N,W);return new Promise(B=>{function dt(){if(X.forEach(function(Tt){bt.get(Tt).currentProgram.isReady()&&X.delete(Tt)}),X.size===0){B(M);return}setTimeout(dt,10)}at.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Jt=null;function jt(M){Jt&&Jt(M)}function Se(){ne.stop()}function ke(){ne.start()}let ne=new fl;ne.setAnimationLoop(jt),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(M){Jt=M,L.setAnimationLoop(M),M===null?ne.stop():ne.start()},L.addEventListener("sessionstart",Se),L.addEventListener("sessionend",ke),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(L.cameraAutoUpdate===!0&&L.updateCamera(N),N=L.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,N,D),f=Xt.get(M,b.length),f.init(N),b.push(f),At.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(At),St=this.localClippingEnabled,ut=ot.init(this.clippingPlanes,St),m=Et.get(M,T.length),m.init(),T.push(m),L.enabled===!0&&L.isPresenting===!0){let dt=y.xr.getDepthSensingMesh();dt!==null&&se(dt,N,-1/0,y.sortObjects)}se(M,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(gt,pt),j=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,j&&Bt.addToRenderList(m,M),this.info.render.frame++,ut===!0&&ot.beginShadows();let W=f.state.shadowsArray;_t.render(W,M,N),ut===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(f.setupLights(),N.isArrayCamera){let dt=N.cameras;if(B.length>0)for(let Tt=0,Ut=dt.length;Tt<Ut;Tt++){let Dt=dt[Tt];fe(X,B,M,Dt)}j&&Bt.render(M);for(let Tt=0,Ut=dt.length;Tt<Ut;Tt++){let Dt=dt[Tt];Me(m,M,Dt,Dt.viewport)}}else B.length>0&&fe(X,B,M,N),j&&Bt.render(M),Me(m,M,N);D!==null&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(y,M,N),nt.resetDefaultState(),S=-1,v=null,b.pop(),b.length>0?(f=b[b.length-1],ut===!0&&ot.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function se(M,N,W,X){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||K.intersectsSprite(M)){X&&Ct.setFromMatrixPosition(M.matrixWorld).applyMatrix4(At);let Tt=tt.update(M),Ut=M.material;Ut.visible&&m.push(M,Tt,Ut,W,Ct.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||K.intersectsObject(M))){let Tt=tt.update(M),Ut=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ct.copy(M.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ct.copy(Tt.boundingSphere.center)),Ct.applyMatrix4(M.matrixWorld).applyMatrix4(At)),Array.isArray(Ut)){let Dt=Tt.groups;for(let Ht=0,Gt=Dt.length;Ht<Gt;Ht++){let Nt=Dt[Ht],Qt=Ut[Nt.materialIndex];Qt&&Qt.visible&&m.push(M,Tt,Qt,W,Ct.z,Nt)}}else Ut.visible&&m.push(M,Tt,Ut,W,Ct.z,null)}}let dt=M.children;for(let Tt=0,Ut=dt.length;Tt<Ut;Tt++)se(dt[Tt],N,W,X)}function Me(M,N,W,X){let B=M.opaque,dt=M.transmissive,Tt=M.transparent;f.setupLightsView(W),ut===!0&&ot.setGlobalState(y.clippingPlanes,W),X&&mt.viewport(I.copy(X)),B.length>0&&Ie(B,N,W),dt.length>0&&Ie(dt,N,W),Tt.length>0&&Ie(Tt,N,W),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function fe(M,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new je(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?ri:vn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let dt=f.state.transmissionRenderTarget[X.id],Tt=X.viewport||I;dt.setSize(Tt.z,Tt.w);let Ut=y.getRenderTarget();y.setRenderTarget(dt),y.getClearColor(F),et=y.getClearAlpha(),et<1&&y.setClearColor(16777215,.5),y.clear(),j&&Bt.render(W);let Dt=y.toneMapping;y.toneMapping=Pn;let Ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),ut===!0&&ot.setGlobalState(y.clippingPlanes,X),Ie(M,W,X),w.updateMultisampleRenderTarget(dt),w.updateRenderTargetMipmap(dt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Nt=0,Qt=N.length;Nt<Qt;Nt++){let re=N[Nt],oe=re.object,Pe=re.geometry,te=re.material,Ft=re.group;if(te.side===Je&&oe.layers.test(X.layers)){let cn=te.side;te.side=Ee,te.needsUpdate=!0,on(oe,W,X,Pe,te,Ft),te.side=cn,te.needsUpdate=!0,Gt=!0}}Gt===!0&&(w.updateMultisampleRenderTarget(dt),w.updateRenderTargetMipmap(dt))}y.setRenderTarget(Ut),y.setClearColor(F,et),Ht!==void 0&&(X.viewport=Ht),y.toneMapping=Dt}function Ie(M,N,W){let X=N.isScene===!0?N.overrideMaterial:null;for(let B=0,dt=M.length;B<dt;B++){let Tt=M[B],Ut=Tt.object,Dt=Tt.geometry,Ht=X===null?Tt.material:X,Gt=Tt.group;Ut.layers.test(W.layers)&&on(Ut,N,W,Dt,Ht,Gt)}}function on(M,N,W,X,B,dt){M.onBeforeRender(y,N,W,X,B,dt),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(y,N,W,X,M,dt),B.transparent===!0&&B.side===Je&&B.forceSinglePass===!1?(B.side=Ee,B.needsUpdate=!0,y.renderBufferDirect(W,N,X,B,M,dt),B.side=Un,B.needsUpdate=!0,y.renderBufferDirect(W,N,X,B,M,dt),B.side=Je):y.renderBufferDirect(W,N,X,B,M,dt),M.onAfterRender(y,N,W,X,B,dt)}function zn(M,N,W){N.isScene!==!0&&(N=kt);let X=bt.get(M),B=f.state.lights,dt=f.state.shadowsArray,Tt=B.state.version,Ut=Rt.getParameters(M,B.state,dt,N,W),Dt=Rt.getProgramCacheKey(Ut),Ht=X.programs;X.environment=M.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(M.isMeshStandardMaterial?k:_).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ht===void 0&&(M.addEventListener("dispose",wt),Ht=new Map,X.programs=Ht);let Gt=Ht.get(Dt);if(Gt!==void 0){if(X.currentProgram===Gt&&X.lightsStateVersion===Tt)return zo(M,Ut),Gt}else Ut.uniforms=Rt.getUniforms(M),M.onBeforeCompile(Ut,y),Gt=Rt.acquireProgram(Ut,Dt),Ht.set(Dt,Gt),X.uniforms=Ut.uniforms;let Nt=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Nt.clippingPlanes=ot.uniform),zo(M,Ut),X.needsLights=El(M),X.lightsStateVersion=Tt,X.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Gt,X.uniformsList=null,Gt}function Bo(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Ei.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function zo(M,N){let W=bt.get(M);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function wl(M,N,W,X,B){N.isScene!==!0&&(N=kt),w.resetTextureUnits();let dt=N.fog,Tt=X.isMeshStandardMaterial?N.environment:null,Ut=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Fi,Dt=(X.isMeshStandardMaterial?k:_).get(X.envMap||Tt),Ht=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Gt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,re=!!W.morphAttributes.color,oe=Pn;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(oe=y.toneMapping);let Pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=Pe!==void 0?Pe.length:0,Ft=bt.get(X),cn=f.state.lights;if(ut===!0&&(St===!0||M!==v)){let He=M===v&&X.id===S;ot.setState(X,M,He)}let ee=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==cn.state.version||Ft.outputColorSpace!==Ut||B.isBatchedMesh&&Ft.batching===!1||!B.isBatchedMesh&&Ft.batching===!0||B.isBatchedMesh&&Ft.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ft.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ft.instancing===!1||!B.isInstancedMesh&&Ft.instancing===!0||B.isSkinnedMesh&&Ft.skinning===!1||!B.isSkinnedMesh&&Ft.skinning===!0||B.isInstancedMesh&&Ft.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ft.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ft.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ft.instancingMorph===!1&&B.morphTexture!==null||Ft.envMap!==Dt||X.fog===!0&&Ft.fog!==dt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ot.numPlanes||Ft.numIntersection!==ot.numIntersection)||Ft.vertexAlphas!==Ht||Ft.vertexTangents!==Gt||Ft.morphTargets!==Nt||Ft.morphNormals!==Qt||Ft.morphColors!==re||Ft.toneMapping!==oe||Ft.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Ft.__version=X.version);let qe=Ft.currentProgram;ee===!0&&(qe=zn(X,N,B));let ai=!1,Fe=!1,zi=!1,ce=qe.getUniforms(),en=Ft.uniforms;if(mt.useProgram(qe.program)&&(ai=!0,Fe=!0,zi=!0),X.id!==S&&(S=X.id,Fe=!0),ai||v!==M){mt.buffers.depth.getReversed()?(ht.copy(M.projectionMatrix),mh(ht),gh(ht),ce.setValue(A,"projectionMatrix",ht)):ce.setValue(A,"projectionMatrix",M.projectionMatrix),ce.setValue(A,"viewMatrix",M.matrixWorldInverse);let Mn=ce.map.cameraPosition;Mn!==void 0&&Mn.setValue(A,Ot.setFromMatrixPosition(M.matrixWorld)),yt.logarithmicDepthBuffer&&ce.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ce.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),v!==M&&(v=M,Fe=!0,zi=!0)}if(B.isSkinnedMesh){ce.setOptional(A,B,"bindMatrix"),ce.setOptional(A,B,"bindMatrixInverse");let He=B.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ce.setValue(A,"boneTexture",He.boneTexture,w))}B.isBatchedMesh&&(ce.setOptional(A,B,"batchingTexture"),ce.setValue(A,"batchingTexture",B._matricesTexture,w),ce.setOptional(A,B,"batchingIdTexture"),ce.setValue(A,"batchingIdTexture",B._indirectTexture,w),ce.setOptional(A,B,"batchingColorTexture"),B._colorsTexture!==null&&ce.setValue(A,"batchingColorTexture",B._colorsTexture,w));let Vi=W.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&Vt.update(B,W,qe),(Fe||Ft.receiveShadow!==B.receiveShadow)&&(Ft.receiveShadow=B.receiveShadow,ce.setValue(A,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(en.envMap.value=Dt,en.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(en.envMapIntensity.value=N.environmentIntensity),Fe&&(ce.setValue(A,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&Tl(en,zi),dt&&X.fog===!0&&xt.refreshFogUniforms(en,dt),xt.refreshMaterialUniforms(en,X,Y,lt,f.state.transmissionRenderTarget[M.id]),Ei.upload(A,Bo(Ft),en,w)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ei.upload(A,Bo(Ft),en,w),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ce.setValue(A,"center",B.center),ce.setValue(A,"modelViewMatrix",B.modelViewMatrix),ce.setValue(A,"normalMatrix",B.normalMatrix),ce.setValue(A,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let He=X.uniformsGroups;for(let Mn=0,Sn=He.length;Mn<Sn;Mn++){let Vo=He[Mn];E.update(Vo,qe),E.bind(Vo,qe)}}return qe}function Tl(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function El(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,N,W){bt.get(M.texture).__webglTexture=N,bt.get(M.depthTexture).__webglTexture=W;let X=bt.get(M);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){let W=bt.get(M);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,W=0){D=M,R=N,P=W;let X=!0,B=null,dt=!1,Tt=!1;if(M){let Dt=bt.get(M);if(Dt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(A.FRAMEBUFFER,null),X=!1;else if(Dt.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(Dt.__hasExternalTextures)w.rebindTextures(M,bt.get(M.texture).__webglTexture,bt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Nt=M.depthTexture;if(Dt.__boundDepthTexture!==Nt){if(Nt!==null&&bt.has(Nt)&&(M.width!==Nt.image.width||M.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}let Ht=M.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Tt=!0);let Gt=bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Gt[N])?B=Gt[N][W]:B=Gt[N],dt=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?B=bt.get(M).__webglMultisampledFramebuffer:Array.isArray(Gt)?B=Gt[W]:B=Gt,I.copy(M.viewport),q.copy(M.scissor),G=M.scissorTest}else I.copy(Mt).multiplyScalar(Y).floor(),q.copy(zt).multiplyScalar(Y).floor(),G=$t;if(mt.bindFramebuffer(A.FRAMEBUFFER,B)&&X&&mt.drawBuffers(M,B),mt.viewport(I),mt.scissor(q),mt.setScissorTest(G),dt){let Dt=bt.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,Dt.__webglTexture,W)}else if(Tt){let Dt=bt.get(M.texture),Ht=N||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Dt.__webglTexture,W||0,Ht)}S=-1},this.readRenderTargetPixels=function(M,N,W,X,B,dt,Tt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ut=Ut[Tt]),Ut){mt.bindFramebuffer(A.FRAMEBUFFER,Ut);try{let Dt=M.texture,Ht=Dt.format,Gt=Dt.type;if(!yt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-X&&W>=0&&W<=M.height-B&&A.readPixels(N,W,X,B,$.convert(Ht),$.convert(Gt),dt)}finally{let Dt=D!==null?bt.get(D).__webglFramebuffer:null;mt.bindFramebuffer(A.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(M,N,W,X,B,dt,Tt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ut=Ut[Tt]),Ut){let Dt=M.texture,Ht=Dt.format,Gt=Dt.type;if(!yt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-X&&W>=0&&W<=M.height-B){mt.bindFramebuffer(A.FRAMEBUFFER,Ut);let Nt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.bufferData(A.PIXEL_PACK_BUFFER,dt.byteLength,A.STREAM_READ),A.readPixels(N,W,X,B,$.convert(Ht),$.convert(Gt),0);let Qt=D!==null?bt.get(D).__webglFramebuffer:null;mt.bindFramebuffer(A.FRAMEBUFFER,Qt);let re=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await ph(A,re,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,dt),A.deleteBuffer(Nt),A.deleteSync(re),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,W=0){M.isTexture!==!0&&(qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);let X=Math.pow(2,-W),B=Math.floor(M.image.width*X),dt=Math.floor(M.image.height*X),Tt=N!==null?N.x:0,Ut=N!==null?N.y:0;w.setTexture2D(M,0),A.copyTexSubImage2D(A.TEXTURE_2D,W,0,0,Tt,Ut,B,dt),mt.unbindTexture()},this.copyTextureToTexture=function(M,N,W=null,X=null,B=0){M.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,M=arguments[1],N=arguments[2],B=arguments[3]||0,W=null);let dt,Tt,Ut,Dt,Ht,Gt,Nt,Qt,re,oe=M.isCompressedTexture?M.mipmaps[B]:M.image;W!==null?(dt=W.max.x-W.min.x,Tt=W.max.y-W.min.y,Ut=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,Ht=W.min.y,Gt=W.isBox3?W.min.z:0):(dt=oe.width,Tt=oe.height,Ut=oe.depth||1,Dt=0,Ht=0,Gt=0),X!==null?(Nt=X.x,Qt=X.y,re=X.z):(Nt=0,Qt=0,re=0);let Pe=$.convert(N.format),te=$.convert(N.type),Ft;N.isData3DTexture?(w.setTexture3D(N,0),Ft=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),Ft=A.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),Ft=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);let cn=A.getParameter(A.UNPACK_ROW_LENGTH),ee=A.getParameter(A.UNPACK_IMAGE_HEIGHT),qe=A.getParameter(A.UNPACK_SKIP_PIXELS),ai=A.getParameter(A.UNPACK_SKIP_ROWS),Fe=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,oe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,oe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Dt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ht),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Gt);let zi=M.isDataArrayTexture||M.isData3DTexture,ce=N.isDataArrayTexture||N.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let en=bt.get(M),Vi=bt.get(N),He=bt.get(en.__renderTarget),Mn=bt.get(Vi.__renderTarget);mt.bindFramebuffer(A.READ_FRAMEBUFFER,He.__webglFramebuffer),mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let Sn=0;Sn<Ut;Sn++)zi&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,bt.get(M).__webglTexture,B,Gt+Sn),M.isDepthTexture?(ce&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,bt.get(N).__webglTexture,B,re+Sn),A.blitFramebuffer(Dt,Ht,dt,Tt,Nt,Qt,dt,Tt,A.DEPTH_BUFFER_BIT,A.NEAREST)):ce?A.copyTexSubImage3D(Ft,B,Nt,Qt,re+Sn,Dt,Ht,dt,Tt):A.copyTexSubImage2D(Ft,B,Nt,Qt,re+Sn,Dt,Ht,dt,Tt);mt.bindFramebuffer(A.READ_FRAMEBUFFER,null),mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ce?M.isDataTexture||M.isData3DTexture?A.texSubImage3D(Ft,B,Nt,Qt,re,dt,Tt,Ut,Pe,te,oe.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(Ft,B,Nt,Qt,re,dt,Tt,Ut,Pe,oe.data):A.texSubImage3D(Ft,B,Nt,Qt,re,dt,Tt,Ut,Pe,te,oe):M.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,B,Nt,Qt,dt,Tt,Pe,te,oe.data):M.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,B,Nt,Qt,oe.width,oe.height,Pe,oe.data):A.texSubImage2D(A.TEXTURE_2D,B,Nt,Qt,dt,Tt,Pe,te,oe);A.pixelStorei(A.UNPACK_ROW_LENGTH,cn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ee),A.pixelStorei(A.UNPACK_SKIP_PIXELS,qe),A.pixelStorei(A.UNPACK_SKIP_ROWS,ai),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Fe),B===0&&N.generateMipmaps&&A.generateMipmap(Ft),mt.unbindTexture()},this.copyTextureToTexture3D=function(M,N,W=null,X=null,B=0){return M.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,M=arguments[2],N=arguments[3],B=arguments[4]||0),qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,W,X,B)},this.initRenderTarget=function(M){bt.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),mt.unbindTexture()},this.resetState=function(){R=0,P=0,D=null,mt.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var is=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ss=class extends Re{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ft:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],a=[],o=new U,c=new ue;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},rs=class extends Xe{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ja=class extends rs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Do(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ns=new U,Zr=new Do,$r=new Do,Jr=new Do,to=class extends Xe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ns.subVectors(s[0],s[1]).add(s[0]),l=Ns);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ns.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ns),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Zr.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),$r.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Jr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Zr.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),$r.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Jr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Zr.calc(c),$r.calc(c),Jr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function um(i,t){let e=1-i;return e*e*t}function dm(i,t){return 2*(1-i)*i*t}function fm(i,t){return i*i*t}function $i(i,t,e,n){return um(i,t)+dm(i,e)+fm(i,n)}function pm(i,t){let e=1-i;return e*e*e*t}function mm(i,t){let e=1-i;return 3*e*e*i*t}function gm(i,t){return 3*(1-i)*i*i*t}function _m(i,t){return i*i*i*t}function Ji(i,t,e,n,s){return pm(i,t)+mm(i,e)+gm(i,n)+_m(i,s)}var nr=class extends Xe{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ji(t,s.x,r.x,a.x,o.x),Ji(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends Xe{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ji(t,s.x,r.x,a.x,o.x),Ji(t,s.y,r.y,a.y,o.y),Ji(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ir=class extends Xe{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Xe{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sr=class extends Xe{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($i(t,s.x,r.x,a.x),$i(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Xe{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($i(t,s.x,r.x,a.x),$i(t,s.y,r.y,a.y),$i(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rr=class extends Xe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kc(o,c.x,l.x,h.x,u.x),kc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},so=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:to,CubicBezierCurve:nr,CubicBezierCurve3:eo,EllipseCurve:rs,LineCurve:ir,LineCurve3:no,QuadraticBezierCurve:sr,QuadraticBezierCurve3:io,SplineCurve:rr}),ro=class extends Xe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new so[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new so[s.type]().fromJSON(s))}return this}},as=class extends ro{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ir(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sr(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new nr(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new rr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new rs(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},os=class i extends ze{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new U,d=new ft,p=new U,g=new U,x=new U,m=0,f=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,f=t[T+1].y-t[T].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[T+1].x-t[T].x,f=t[T+1].y-t[T].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let T=0;T<=e;T++){let b=n+T*h*s,y=Math.sin(b),z=Math.cos(b);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*y,u.y=t[R].y,u.z=t[R].x*z,a.push(u.x,u.y,u.z),d.x=T/e,d.y=R/(t.length-1),o.push(d.x,d.y);let P=c[3*R+0]*y,D=c[3*R+1],S=c[3*R+0]*z;l.push(P,D,S)}}for(let T=0;T<e;T++)for(let b=0;b<t.length-1;b++){let y=b+T*t.length,z=y,R=y+t.length,P=y+t.length+1,D=y+1;r.push(z,R,D),r.push(P,D,R)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ar=class i extends os{constructor(t=1,e=1,n=4,s=8){let r=new as;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var ei=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;T(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(p,2));function T(){let y=new U,z=new U,R=0,P=(e-t)/n;for(let D=0;D<=r;D++){let S=[],v=D/r,I=v*(e-t)+t;for(let q=0;q<=s;q++){let G=q/s,F=G*c+o,et=Math.sin(F),Z=Math.cos(F);z.x=I*et,z.y=-v*n+m,z.z=I*Z,u.push(z.x,z.y,z.z),y.set(et,P,Z).normalize(),d.push(y.x,y.y,y.z),p.push(G,1-v),S.push(g++)}x.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){let v=x[S][D],I=x[S+1][D],q=x[S+1][D+1],G=x[S][D+1];(t>0||S!==0)&&(h.push(v,I,G),R+=3),(e>0||S!==r-1)&&(h.push(I,q,G),R+=3)}l.addGroup(f,R,0),f+=R}function b(y){let z=g,R=new ft,P=new U,D=0,S=y===!0?t:e,v=y===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;let I=g;for(let q=0;q<=s;q++){let F=q/s*c+o,et=Math.cos(F),Z=Math.sin(F);P.x=S*Z,P.y=m*v,P.z=S*et,u.push(P.x,P.y,P.z),d.push(0,v,0),R.x=et*.5+.5,R.y=Z*.5*v+.5,p.push(R.x,R.y),g++}for(let q=0;q<s;q++){let G=z+q,F=I+q;y===!0?h.push(F,F+1,G):h.push(F+1,F,G),D+=3}l.addGroup(f,D,y===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var On=class extends as{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new as().fromJSON(s))}return this}},xm={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xl(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=bm(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return cs(r,a,e,o,c,p,0),a}};function xl(i,t,e,n,s){let r,a;if(s===Dm(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Hc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Hc(r,i[r],i[r+1],a);return a&&gr(a,a.next)&&(hs(a),a=a.next),a}function ni(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||he(e.prev,e,e.next)===0)){if(hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Cm(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?ym(i,n,s,r):vm(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),hs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Mm(ni(i),t,e),cs(i,t,e,n,s,r,2)):a===2&&Sm(i,t,e,n,s,r):cs(ni(i),t,e,n,s,r,1);break}}}function vm(i){let t=i.prev,e=i,n=i.next;if(he(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Si(s,o,r,c,a,l,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ym(i,t,e,n){let s=i.prev,r=i,a=i.next;if(he(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=ao(p,g,t,e,n),T=ao(x,m,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=f&&y&&y.z<=T;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Si(o,h,c,u,l,d,b.x,b.y)&&he(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Si(o,h,c,u,l,d,y.x,y.y)&&he(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Si(o,h,c,u,l,d,b.x,b.y)&&he(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=T;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Si(o,h,c,u,l,d,y.x,y.y)&&he(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mm(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!gr(s,r)&&vl(s,n,n.next,r)&&ls(s,r)&&ls(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),hs(n),hs(n.next),n=i=r),n=n.next}while(n!==i);return ni(n)}function Sm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pm(a,o)){let c=yl(a,o);a=ni(a,a.next),c=ni(c,c.next),cs(a,t,e,n,s,r,0),cs(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bm(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=xl(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Im(l));for(s.sort(wm),r=0;r<s.length;r++)e=Tm(s[r],e);return e}function wm(i,t){return i.x-t.x}function Tm(i,t){let e=Em(i,t);if(!e)return t;let n=yl(e,i);return ni(n,n.next),ni(e,e.next)}function Em(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Si(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),ls(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Am(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Am(i,t){return he(i.prev,i,t.prev)<0&&he(t.next,i,i.next)<0}function Cm(i,t,e,n){let s=i;do s.z===0&&(s.z=ao(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rm(s)}function Rm(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function ao(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Im(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Si(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lm(i,t)&&(ls(i,t)&&ls(t,i)&&Um(i,t)&&(he(i.prev,i,t.prev)||he(i,t.prev,t))||gr(i,t)&&he(i.prev,i,i.next)>0&&he(t.prev,t,t.next)>0)}function he(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function vl(i,t,e,n){let s=Os(he(i,t,e)),r=Os(he(i,t,n)),a=Os(he(e,n,i)),o=Os(he(e,n,t));return!!(s!==r&&a!==o||s===0&&Fs(i,e,t)||r===0&&Fs(i,n,t)||a===0&&Fs(e,i,n)||o===0&&Fs(e,t,n))}function Fs(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Os(i){return i>0?1:i<0?-1:0}function Lm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ls(i,t){return he(i.prev,i,i.next)<0?he(i,t,i.next)>=0&&he(i,i.prev,t)>=0:he(i,t,i.prev)<0||he(i,i.next,t)<0}function Um(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yl(i,t){let e=new oo(i.i,i.x,i.y),n=new oo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hc(i,t,e,n){let s=new oo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Dm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ln=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gc(t),Wc(n,t);let a=t.length;e.forEach(Gc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Wc(n,e[c]);let o=xm.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Gc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var us=class i extends ze{constructor(t=new On([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:Nm,b,y=!1,z,R,P,D;f&&(b=f.getSpacedPoints(h),y=!0,d=!1,z=f.computeFrenetFrames(h,!1),R=new U,P=new U,D=new U),d||(m=0,p=0,g=0,x=0);let S=o.extractPoints(l),v=S.shape,I=S.holes;if(!Ln.isClockWise(v)){v=v.reverse();for(let j=0,ct=I.length;j<ct;j++){let A=I[j];Ln.isClockWise(A)&&(I[j]=A.reverse())}}let G=Ln.triangulateShape(v,I),F=v;for(let j=0,ct=I.length;j<ct;j++){let A=I[j];v=v.concat(A)}function et(j,ct,A){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ct,A)}let Z=v.length,lt=G.length;function Y(j,ct,A){let It,at,yt,mt=j.x-ct.x,Pt=j.y-ct.y,bt=A.x-j.x,w=A.y-j.y,_=mt*mt+Pt*Pt,k=mt*w-Pt*bt;if(Math.abs(k)>Number.EPSILON){let Q=Math.sqrt(_),it=Math.sqrt(bt*bt+w*w),tt=ct.x-Pt/Q,Rt=ct.y+mt/Q,xt=A.x-w/it,Et=A.y+bt/it,Xt=((xt-tt)*w-(Et-Rt)*bt)/(mt*w-Pt*bt);It=tt+mt*Xt-j.x,at=Rt+Pt*Xt-j.y;let ot=It*It+at*at;if(ot<=2)return new ft(It,at);yt=Math.sqrt(ot/2)}else{let Q=!1;mt>Number.EPSILON?bt>Number.EPSILON&&(Q=!0):mt<-Number.EPSILON?bt<-Number.EPSILON&&(Q=!0):Math.sign(Pt)===Math.sign(w)&&(Q=!0),Q?(It=-Pt,at=mt,yt=Math.sqrt(_)):(It=mt,at=Pt,yt=Math.sqrt(_/2))}return new ft(It/yt,at/yt)}let gt=[];for(let j=0,ct=F.length,A=ct-1,It=j+1;j<ct;j++,A++,It++)A===ct&&(A=0),It===ct&&(It=0),gt[j]=Y(F[j],F[A],F[It]);let pt=[],Mt,zt=gt.concat();for(let j=0,ct=I.length;j<ct;j++){let A=I[j];Mt=[];for(let It=0,at=A.length,yt=at-1,mt=It+1;It<at;It++,yt++,mt++)yt===at&&(yt=0),mt===at&&(mt=0),Mt[It]=Y(A[It],A[yt],A[mt]);pt.push(Mt),zt=zt.concat(Mt)}for(let j=0;j<m;j++){let ct=j/m,A=p*Math.cos(ct*Math.PI/2),It=g*Math.sin(ct*Math.PI/2)+x;for(let at=0,yt=F.length;at<yt;at++){let mt=et(F[at],gt[at],It);ht(mt.x,mt.y,-A)}for(let at=0,yt=I.length;at<yt;at++){let mt=I[at];Mt=pt[at];for(let Pt=0,bt=mt.length;Pt<bt;Pt++){let w=et(mt[Pt],Mt[Pt],It);ht(w.x,w.y,-A)}}}let $t=g+x;for(let j=0;j<Z;j++){let ct=d?et(v[j],zt[j],$t):v[j];y?(P.copy(z.normals[0]).multiplyScalar(ct.x),R.copy(z.binormals[0]).multiplyScalar(ct.y),D.copy(b[0]).add(P).add(R),ht(D.x,D.y,D.z)):ht(ct.x,ct.y,0)}for(let j=1;j<=h;j++)for(let ct=0;ct<Z;ct++){let A=d?et(v[ct],zt[ct],$t):v[ct];y?(P.copy(z.normals[j]).multiplyScalar(A.x),R.copy(z.binormals[j]).multiplyScalar(A.y),D.copy(b[j]).add(P).add(R),ht(D.x,D.y,D.z)):ht(A.x,A.y,u/h*j)}for(let j=m-1;j>=0;j--){let ct=j/m,A=p*Math.cos(ct*Math.PI/2),It=g*Math.sin(ct*Math.PI/2)+x;for(let at=0,yt=F.length;at<yt;at++){let mt=et(F[at],gt[at],It);ht(mt.x,mt.y,u+A)}for(let at=0,yt=I.length;at<yt;at++){let mt=I[at];Mt=pt[at];for(let Pt=0,bt=mt.length;Pt<bt;Pt++){let w=et(mt[Pt],Mt[Pt],It);y?ht(w.x,w.y+b[h-1].y,b[h-1].x+A):ht(w.x,w.y,u+A)}}}K(),ut();function K(){let j=s.length/3;if(d){let ct=0,A=Z*ct;for(let It=0;It<lt;It++){let at=G[It];At(at[2]+A,at[1]+A,at[0]+A)}ct=h+m*2,A=Z*ct;for(let It=0;It<lt;It++){let at=G[It];At(at[0]+A,at[1]+A,at[2]+A)}}else{for(let ct=0;ct<lt;ct++){let A=G[ct];At(A[2],A[1],A[0])}for(let ct=0;ct<lt;ct++){let A=G[ct];At(A[0]+Z*h,A[1]+Z*h,A[2]+Z*h)}}n.addGroup(j,s.length/3-j,0)}function ut(){let j=s.length/3,ct=0;St(F,ct),ct+=F.length;for(let A=0,It=I.length;A<It;A++){let at=I[A];St(at,ct),ct+=at.length}n.addGroup(j,s.length/3-j,1)}function St(j,ct){let A=j.length;for(;--A>=0;){let It=A,at=A-1;at<0&&(at=j.length-1);for(let yt=0,mt=h+m*2;yt<mt;yt++){let Pt=Z*yt,bt=Z*(yt+1),w=ct+It+Pt,_=ct+at+Pt,k=ct+at+bt,Q=ct+It+bt;Ot(w,_,k,Q)}}}function ht(j,ct,A){c.push(j),c.push(ct),c.push(A)}function At(j,ct,A){Ct(j),Ct(ct),Ct(A);let It=s.length/3,at=T.generateTopUV(n,s,It-3,It-2,It-1);kt(at[0]),kt(at[1]),kt(at[2])}function Ot(j,ct,A,It){Ct(j),Ct(ct),Ct(It),Ct(ct),Ct(A),Ct(It);let at=s.length/3,yt=T.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);kt(yt[0]),kt(yt[1]),kt(yt[3]),kt(yt[1]),kt(yt[2]),kt(yt[3])}function Ct(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function kt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new so[s.type]().fromJSON(s)),new i(n,t.options)}},Nm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ft(a,1-c),new ft(l,1-u),new ft(d,1-g),new ft(x,1-f)]:[new ft(o,1-c),new ft(h,1-u),new ft(p,1-g),new ft(m,1-f)]}};function Fm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var or=class i extends ze{constructor(t=new On([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(a,2));function l(h){let u=s.length/3,d=h.extractPoints(e),p=d.shape,g=d.holes;Ln.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let T=g[m];Ln.isClockWise(T)===!0&&(g[m]=T.reverse())}let x=Ln.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let T=g[m];p=p.concat(T)}for(let m=0,f=p.length;m<f;m++){let T=p[m];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let m=0,f=x.length;m<f;m++){let T=x[m],b=T[0]+u,y=T[1]+u,z=T[2]+u;n.push(b,y,z),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Om(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Om(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var cr=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,d=new U,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let T=[],b=f/n,y=0;f===0&&a===0?y=.5/e:f===n&&c===Math.PI&&(y=-.5/e);for(let z=0;z<=e;z++){let R=z/e;u.x=-t*Math.cos(s+R*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+R*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+y,1-b),T.push(l++)}h.push(T)}for(let f=0;f<n;f++)for(let T=0;T<e;T++){let b=h[f][T+1],y=h[f][T],z=h[f+1][T],R=h[f+1][T+1];(f!==0||a>0)&&p.push(b,y,R),(f!==n-1||c<Math.PI)&&p.push(y,z,R)}this.setIndex(p),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ds=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new U,u=new U,d=new U;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,T=(s+1)*p+g;a.push(x,m,T),a.push(m,f,T)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var lr=class extends Fn{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Yt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var co=class extends Fn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hr=class extends co{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Bs(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xo,endingEnd:Xo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qo:r=t,o=2*e-n;break;case Yo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qo:a=t,c=2*n-e;break;case Yo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,T=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let z=0;z!==o;++z)r[z]=f*a[h+z]+T*a[l+z]+b*a[c+z]+y*a[u+z];return r}},ho=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},uo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ws:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case vr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return vr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Bm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Na;var ii=class extends tn{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Ws;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends tn{};fo.prototype.ValueTypeName="color";var po=class extends tn{};po.prototype.ValueTypeName="number";var mo=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ur=class extends tn{InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends tn{constructor(t,e,n){super(t,e,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Ws;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends tn{};go.prototype.ValueTypeName="vector";var _o=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},zm=new _o,xo=class{constructor(t){this.manager=t!==void 0?t:zm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Kr=new ue,Xc=new U,qc=new U,yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xc),qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qc),e.updateMatrixWorld(),Kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Mo=class extends yo{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Mo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var No="\\[\\]\\.:\\/",Vm=new RegExp("["+No+"]","g"),Fo="[^"+No+"]",km="[^"+No.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",Fo),Gm=/(WCOD+)?/.source.replace("WCOD",km),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fo),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fo),qm=new RegExp("^"+Hm+Gm+Wm+Xm+"$"),Ym=["material","materials","bones","map"],So=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(t){let e=qm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=So;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eg=new Float32Array(1);var Yc=new ue,dr=class{constructor(t,e,n=0,s=1/0){this.ray=new $s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yc),this}intersectObject(t,e=!0,n=[]){return bo(t,this,n,e),n.sort(Zc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bo(t[s],this,n,e);return n.sort(Zc),n}};function Zc(i,t){return i.distance-t.distance}function bo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bo(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);var Ml="data:image/webp;base64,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";var Bn=(i,t,e)=>Math.max(t,Math.min(e,i)),Jm=(i=>()=>(i=i*16807%2147483647)/2147483647)(189),Sl=new Float32Array(65536).map(()=>Jm());var Km=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d"),s=n.createImageData(i,i),r=0;for(let a=0;a<i;a++)for(let o=0;o<i;o++){let c=t(o,a);s.data[r++]=c[0],s.data[r++]=c[1],s.data[r++]=c[2],s.data[r++]=255}return n.putImageData(s,0,0),e},Qm=i=>{let t;return()=>t=t||i()},jm=Qm(()=>Km(512,(e,n)=>{let s=e/512*56,r=n/512*56,a=Math.floor(s),o=Math.floor(r),c=9,l=9;for(let u=-1;u<2;u++)for(let d=-1;d<2;d++){let p=(a+u+56)%56,g=(o+d+56)%56,x=Math.hypot(a+u+Sl[g<<8|p]-s,o+d+Sl[g<<8|p+99]-r);x<c?(l=c,c=x):x<l&&(l=x)}let h=Bn((l-c)*2.4,0,1)*215+20;return[h,h,h]})),Ne=(i,t,e)=>{let n=new On,s=-i/2,r=-t/2;return e=Math.min(e,i/2.01,t/2.01),n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n},Ve=(i,t,e=.015)=>{let n=new us(i,{depth:Math.max(.001,t-e*2),bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:4,curveSegments:18});return n.translate(0,0,e-t/2),n},tg=(i,t,e)=>{let n=new or(Ne(i,t,e),14),s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/i+.5,s.getY(a)/t+.5);return n},_r=(i,t=600)=>`${t} ${i}px -apple-system,"PingFang TC","Noto Sans TC",sans-serif`,bl=(i,t,e,n,s,r,a)=>{i.fillStyle=a,i.beginPath(),i.roundRect(t,e,n,s,r),i.fill()},Oo=(i,t,e,n,s)=>{i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,7),i.fill()};window.shop3dInit=i=>{let t=i.root,e=t.querySelector("canvas"),n=e.cloneNode(!1),s=t.querySelector(".s3labs"),r=new AbortController,a={signal:r.signal};e.replaceWith(n),s.textContent="",t.querySelectorAll(".s3tip").forEach(C=>C.remove()),t.classList.remove("zoom");let o=matchMedia("(prefers-reduced-motion: reduce)").matches,c=new er({canvas:n,antialias:!0,alpha:!0});c.setPixelRatio(Math.min(devicePixelRatio,2)),c.shadowMap.enabled=!0,c.shadowMap.type=To,c.toneMapping=Eo,c.toneMappingExposure=.98;let l=new is,h=new ge;l.add(h);{let C=new is,H=(nt,E,O,L,V,J,rt)=>{let wt=new me(new yn(nt,E),new an({color:new Yt(O).multiplyScalar(L),side:Je}));wt.position.set(V,J,rt),wt.lookAt(0,0,0),C.add(wt)};C.add(new me(new cr(20,32,16),new De({side:Ee,vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;void main(){gl_FragColor=vec4(mix(vec3(.30,.24,.18),vec3(.80,.77,.72),smoothstep(-.25,.7,h)),1.);}"}))),H(7,9,"#fff3df",9,-11,8,4),H(9,4,"#ffffff",4,5,13,-3),H(2,9,"#eaf1ff",4,12,5,5),H(14,3,"#2a241d",1,0,2,14);let $=new Di(c);l.environment=$.fromScene(C,.015).texture,$.dispose(),l.environmentIntensity=.72}let u=[-4.5,7,3.2],d=new fs("#fff0d9",2.1);d.position.fromArray(u),d.position.z+=1,d.target.position.set(0,0,1),l.add(d.target),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:20}),d.shadow.bias=-5e-4,d.shadow.normalBias=.02,d.shadow.radius=4,l.add(d);let p=C=>new hr(C),x=((C,H,$,nt)=>{let E=new ss(C);return E.wrapS=E.wrapT=Qi,E.repeat.set(H,$),E.anisotropy=8,nt&&(E.colorSpace=Te),E})(jm(),1.5,1.5);x.wrapS=x.wrapT=Ki;let m=C=>p({color:C,roughness:.55,bumpMap:x,bumpScale:.8,sheen:.25,sheenRoughness:.5}),f=p({color:"#c9ccd0",roughness:.34,metalness:1}),T=p({color:"#d8ad5c",roughness:.2,metalness:1}),b=p({color:"#fbf8f1",roughness:.9}),y=p({color:"#0a0b0d",roughness:.09,clearcoat:1}),z=p({color:"#8d8a84",roughness:.3,metalness:1}),R=m("#27394f"),P=(C,H,$)=>{let nt=document.createElement("canvas");nt.width=C,nt.height=H;let E=nt.getContext("2d"),O=new ss(nt);return O.colorSpace=Te,O.anisotropy=8,{mat:$===2?new an({map:O,toneMapped:!1}):p($?{color:"#000",emissive:"#fff",emissiveMap:O,emissiveIntensity:1.35,roughness:.09,clearcoat:1,envMapIntensity:.55}:{map:O,roughness:.85}),draw:L=>{E.save(),L(E,C,H),E.restore(),O.needsUpdate=!0,_t()}}},D=(C,H,$)=>{if(C.src===H||(C.src=H,C.draw((E,O,L)=>{E.fillStyle="#1f3a5f",E.fillRect(0,0,O,L),$&&$(E,O,L)}),!H))return;let nt=new Image;/^https?:/.test(H)&&(nt.crossOrigin="anonymous"),nt.onload=()=>{C.src!==H||r.signal.aborted||C.draw((E,O,L)=>{let V=Math.max(O/nt.width,L/nt.height);E.drawImage(nt,(O-nt.width*V)/2,(L-nt.height*V)/2,nt.width*V,nt.height*V),$&&$(E,O,L)})},nt.src=H},S=(C,H,$,nt=0,E=0,O=0)=>{let L=new me(H,$);return L.position.set(nt,E,O),L.castShadow=L.receiveShadow=!0,C.add(L),L},v=(C,H,$,nt,E,O)=>{let L=S(C,tg(H,$,nt),E,0,0,O);return L.castShadow=!1,L},I=(C,H=80)=>new os(C.map($=>new ft($[0],$[1])),H),q=-Math.PI/2,G=.14,F={},et=(C,H,$,nt=0)=>{let E=new ge;return E.position.set(H,G,$),E.rotation.y=nt,E.userData.k=C,h.add(E),F[C]={g:E,o:0,t:()=>!1}};{let C=et("stats",0,-2.05),H=C.g,$=2.75,nt=1.6,E=new ge;H.add(E),E.position.set(0,1.22,.06),E.rotation.x=-.05,C.p=E,C.b=P(1280,745,2);let O=.07;E.position.y=1.3,E.rotation.x=-.1;let L=p({color:"#dcdee0",roughness:.42,metalness:.15});S(E,Ve(Ne($,nt,.035),.055,.012),L),v(E,$-.004,nt-.004,.034,new an({color:"#141517",toneMapped:!1}),.0285),v(E,$-O,nt-O,.012,C.b.mat,.031),S(H,Ve(Ne(.13,.66,.012),.05,.008),L,0,.33,-.09),S(H,Ve(Ne(1,.5,.025),.035,.012),L,0,.02,.02).rotation.x=q,C.sel=6,C.h=Array(7).fill(.1);let V=90,J=96,rt=(1100-J)/6,wt=665,Zt=262,Lt=st=>`700 ${st}px "Chiron GoRound TC",-apple-system,"PingFang TC",sans-serif`;C.paint=()=>C.b.draw((st,Jt,jt)=>{let Se=st.createLinearGradient(0,0,Jt,jt);Se.addColorStop(0,"#fff"),Se.addColorStop(1,"#f3f1ed"),st.fillStyle=Se,st.fillRect(0,0,Jt,jt);let ke=(C.info||[]).reduce((se,Me)=>se+(+Me[1]||0),0).toLocaleString();st.fillStyle="#7d7568",st.font=Lt(48),st.fillText("這週成效",V,112),st.fillStyle="#1b1a18",st.font=Lt(98),st.fillText(ke,V,212);let ne=st.measureText(ke).width;st.fillStyle="#7d7568",st.font=Lt(48),st.fillText("人",V+ne+14,210),C.h.forEach((se,Me)=>{let fe=V+Me*rt,Ie=Math.max(48,se*(wt-Zt)),on=st.createLinearGradient(0,wt-Ie,0,wt),zn=Me===C.sel;on.addColorStop(0,zn?"#f0904f":"#5d86c2"),on.addColorStop(1,zn?"#d2622a":"#24406a"),bl(st,fe,wt-Ie,J,Ie,24,on)})}),document.fonts.load(Lt(40),"這週成效 0123").then(()=>C.paint(),()=>{}),C.top=st=>E.localToWorld(new U(((V+st*rt+J/2)/1280-.5)*($-O),(.5-(wt-C.h[st]*(wt-Zt))/745)*(nt-O)+.34,.05)),C.px=st=>((V+st*rt+J/2)/1280-.5)*($-O),C.dx=rt/1280*($-O)}{let C=et("video",-1.68,.1,.3),H=C.g,$=new ge,nt=new ge;H.add($),$.add(nt),nt.position.set(0,.93,.08),nt.rotation.x=-.2,C.b=P(420,922,!0),C.spin=0,S(nt,Ve(Ne(.7,1.46,.125),.075,.022),z),v(nt,.67,1.43,.11,y,.0385),v(nt,.635,1.395,.095,C.b.mat,.041);for(let E of[.36,.16])S(nt,new ar(.009,.11,4,8),f,-.352,E,0);S(nt,Ve(Ne(.34,.34,.09),.03,.01),z,.14,.5,-.045);for(let E of[[.21,.57],[.21,.43],[.08,.5]])S(nt,new ei(.055,.055,.035,32),y,E[0],E[1],-.07).rotation.x=Math.PI/2;S(H,new ei(.3,.31,.05,64),f,0,.025,0),S(H,new ei(.035,.035,.72,24),f,0,.38,-.1),S($,Ve(Ne(.3,.3,.06),.03,.01),f,0,.78,-.01).rotation.x=-.2,C.t=E=>($.rotation.y=-.12*E+(o?0:(1-(1-E)**3)*Math.PI*2)+C.spin,!1)}{let C=et("sched",1.7,.05,-.28),H=C.g,$=1.22,nt=1.3,E=new ge;H.add(E),E.position.set(0,.68,.1),E.rotation.x=-.26,C.b=P(976,1040),C.sel=-1,C.days=[];for(let O=0;O<4;O++)S(E,Ve(Ne($-O%2*.008,nt,.015),.012,.003),b,O%2*.004,0,-O*.013);v(E,$,nt,.015,C.b.mat,.0085);for(let O=0;O<13;O++)S(E,new ds(.042,.0085,8,20),f,-.51+O*.085,nt/2-.01,-.02).rotation.y=Math.PI/2;S(H,Ve(Ne($,nt,.02),.025,.008),b,0,.66,-.29).rotation.x=.28,S(H,Ve(Ne($,.74,.02),.02,.006),b,0,.012,-.09).rotation.x=q,C.at=O=>[98+O%7*130,500+(O/7|0)*138],C.paint=()=>C.b.draw((O,L,V)=>{let J=new Date,rt=J.getDay();O.fillStyle="#fdfbf6",O.fillRect(0,0,L,V),O.fillStyle="#c2551f",O.font=_r(150,700);let wt=String(J.getMonth()+1);O.fillText(wt,66,246);let Zt=O.measureText(wt).width;O.fillStyle="#6b655b",O.font=_r(50),O.fillText(J.getFullYear(),66+Zt+28,240),O.textAlign="center","日一二三四五六".split("").forEach((Lt,st)=>{O.fillStyle=st?"#7d7568":"#c2551f",O.font=_r(42),O.fillText(Lt,98+st*130,372)});for(let Lt=0;Lt<28;Lt++){let st=Lt-rt,Jt=new Date(J.getFullYear(),J.getMonth(),J.getDate()+st),jt=Jt.getDate(),[Se,ke]=C.at(Lt);st||Oo(O,Se,ke-19,53,"#1f3a5f"),st>=0&&st===C.sel&&(O.strokeStyle="#d2622a",O.lineWidth=9,O.beginPath(),O.arc(Se,ke-19,57,0,7),O.stroke()),O.fillStyle=st?st<0?"#b9b1a3":"#1b1a18":"#fff",O.font=_r(jt===1&&st?42:54,600),O.fillText(jt===1&&st?`${Jt.getMonth()+1}/1`:jt,Se,ke),st>=0&&C.days[st]&&Oo(O,Se,ke+(st?32:52),10,"#d2622a")}})}{let C=et("review",0,1.9),H=new ge,$=.45,nt=1.08;C.g.add(H),H.scale.setScalar(nt),H.rotation.x=$,H.position.y=.74*nt*Math.sin($);{let O=new On,L=.66*nt;O.moveTo(-L*Math.cos($),0),O.lineTo(L*Math.cos($)-.12,0),O.lineTo(-L*Math.cos($),2*L*Math.sin($)-.02),O.closePath();let V=S(C.g,Ve(O,1.05,.015),R,0,.005,0);V.rotation.y=-Math.PI/2}S(H,Ve(Ne(1.22,1.46,.1),.05,.02),R,0,.026,0).rotation.x=q;let E=Ne(1.22,1.46,.1);E.holes.push(Ne(1.12,1.36,.07)),S(H,Ve(E,.13,.018),R,0,.066,0).rotation.x=q,C.c=[0,1,2].map(O=>{let L=new ge;return H.add(L),L.position.set([.05,-.04,.01][O],.068+O*.02,[-.03,.02,.03][O]),L.rotation.set(q,0,[-.07,.055,-.015][O]),S(L,Ve(Ne(.92,1.15,.03),.012,.004),b),L.b=P(480,600),v(L,.84,1.05,.015,L.b.mat,.0075),L.y0=L.position.y,L}),C.t=O=>(C.c.forEach((L,V)=>{L.position.y=L.y0+O*V*.09}),!1)}{let C=et("lux",-1.42,3.9,.16),H=C.g,$=new ge,nt=new ge;H.add($),$.add(nt);let E=.0049,O=109,L=1026.5,V=439,J=1359,rt=276,wt=1136,Zt=new Re;Zt.colorSpace=Te,Zt.anisotropy=8;let Lt=new Image;Lt.onload=()=>{r.signal.aborted||(Zt.image=Lt,Zt.needsUpdate=!0,nt.visible=!0,_t())},Lt.src=Ml,nt.visible=!1;let st=(ne,se)=>new De({alphaToCoverage:!se,uniforms:{t:{value:Zt},k:{value:ne},d:{value:se||0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D t;uniform float k,d;varying vec2 u;void main(){vec4 c=texture2D(t,u);float w=max(fwidth(c.a),.15),a=smoothstep(.5-.5*w,.5+.5*w,c.a);${se?"if(c.a<.5)discard;a=1.;c.rgb=mix(vec3(.56,.13,.025),texture2D(t,vec2(.24+u.x*.4+d*.1,.08+u.y*.2+d*.1)).rgb,.6);":"if(a<.02)discard;"}gl_FragColor=vec4(c.rgb*k,a);
#include <colorspace_fragment>
}`}),Jt=(ne,se)=>{if(se<wt)return 0;let Me=1-Math.abs(ne-rt)/(137+(se-wt)*.115);return 44*Math.sqrt(Bn(1-(1-Bn(Me*5.5,0,1))**2,0,1))*(.35+.65*Math.sin(Math.min(1,(se-wt)/34)*Math.PI/2))+(se-wt)*.1},jt=ne=>{let se=new yn(V-O,J-L,90,90),Me=se.attributes.position;for(let fe=0;fe<Me.count;fe++){let Ie=Me.getX(fe)+(O+V)/2,on=(L+J)/2-Me.getY(fe);Me.setXYZ(fe,Ie-rt,J-on,Jt(Ie,on)+ne)}return se};for(let ne=6;ne>=0;ne--)nt.add(new me(jt(-ne*2.2),st(1-ne*.06)));{let ne=J-wt-3,se=new yn(V-O,ne),Me=se.attributes.uv;for(let fe=0;fe<4;fe++)Me.setY(fe,Me.getY(fe)*ne/(J-L));for(let fe=1;fe<=46;fe++){let Ie=new me(se,st(.95-.3*fe/46,fe/46));Ie.position.set((O+V)/2-rt,ne/2,-fe*1.7),nt.add(Ie)}}let Se=new an({colorWrite:!1,depthWrite:!1}),ke=new On([[-160,0],[160,0],[134,222],[-134,222]].map(ne=>new ft(...ne)));for(let ne of[new us(ke,{depth:100,bevelEnabled:!1}).translate(0,0,-76),new ds(76,8,10,40,Math.PI).scale(1,1.2,1).translate(0,232,-6)]){let se=new me(ne,Se);se.castShadow=!0,nt.add(se)}nt.scale.setScalar(E),nt.rotation.x=-.3,nt.position.set(0,.012,.34),C.hop=0,C.t=(ne,se)=>(C.hop=C.hop<.02?0:C.hop*se,$.position.y=Math.abs(Math.sin(C.hop*6))*.16*C.hop,C.hop>0)}{let C=et("appt",1.5,3.65),H=C.g,$=new ge,nt=new ge;H.add($,nt),S(H,I([[0,0],[.47,0],[.5,.02],[.5,.07],[.47,.1],[.4,.105],[0,.105]]),p({color:"#2a1d14",roughness:.3,clearcoat:.7}));let E=[];for(let O=0;O<=32;O++){let L=O/32*Math.PI/2;E.push([Math.max(1e-4,Math.cos(L)*.4),.15+Math.sin(L)*.33])}S($,I([[.385,.135],[.43,.13],[.435,.142],[.41,.152],...E]),p({color:"#d8ad5c",roughness:.16,metalness:1})),S(nt,new ei(.028,.028,.1,24),f,0,.52,0),S(nt,I([[0,0],[.075,0],[.088,.014],[.08,.035],[.045,.052],[0,.056]],48),T,0,.555,0),C.ring=0,C.t=(O,L)=>(C.ring=C.ring<.02?0:C.ring*L,nt.position.y=-C.ring*.05,$.rotation.z=Math.sin(C.ring*40)*.05*C.ring,C.ring>0)}{let C=p({color:"#f4eee4",roughness:.7});for(let[H,$]of Object.entries({stats:1,video:.5,review:.86,sched:.8,lux:.9,appt:.66})){let nt=F[H].g.position;S(l,I([[0,0],[$-.02,0],[$,.02],[$,G-.025],[$-.025,G],[0,G]],96),C,nt.x,0,nt.z),F[H].r=$}}let Z=()=>{let E=new je(1024,1024,{type:ri}),O=new Ui(-12/2,12/2,12/2,-12/2,.1,20);O.position.set(0,10,1),O.up.set(0,0,-1),O.lookAt(0,0,1);let L=new lr({color:0,opacity:1/48,depthTest:!1}),V=new me(new yn(12,12),L);V.rotation.x=q,V.position.set(0,.001,1),V.receiveShadow=!0,V.renderOrder=99,l.add(V);let J=new fs("#fff",1);J.castShadow=!0,J.shadow.mapSize.set(1024,1024),Object.assign(J.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:24}),J.shadow.bias=-.001,J.shadow.normalBias=.01,J.target.position.set(0,0,1),l.add(J,J.target),d.visible=!1;let rt=new Set;l.traverse(st=>{st.isMesh&&st!==V&&rt.add(st.material)});let wt=new Map;rt.forEach(st=>{wt.set(st,st.colorWrite),st.colorWrite=!1});let Zt=new U().fromArray(u).normalize(),Lt=new U;c.setRenderTarget(E),c.setClearColor(0,0),c.clear(),c.autoClear=!1;for(let st=0;st<48;st++){let Jt=st*2.39996;if(st%2){let jt=Math.sqrt(st/48)*.12;Lt.set(Zt.x+Math.cos(Jt)*jt,Zt.y+Math.sin(Jt*1.7)*jt*.6,Zt.z+Math.sin(Jt)*jt)}else{let jt=Math.sqrt((st+1)/48)*.96;Lt.set(Math.cos(Jt)*jt,Math.sqrt(1-jt*jt),Math.sin(Jt)*jt)}J.position.copy(Lt.normalize().multiplyScalar(12)),J.position.z+=1,c.render(l,O)}c.setRenderTarget(null),c.autoClear=!0,rt.forEach(st=>{st.colorWrite=wt.get(st)}),l.remove(J,J.target),J.shadow.dispose(),J.dispose(),L.dispose(),d.visible=!0,V.material=new De({transparent:!0,depthWrite:!1,uniforms:{t:{value:E.texture},c:{value:new Yt("#2e1a0b").convertLinearToSRGB()}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec3 c;void main(){float a=clamp(texture2D(t,u).a/.632-.13,0.,1.);vec2 e=smoothstep(vec2(0.),vec2(.12),u)*smoothstep(vec2(0.),vec2(.12),1.-u);gl_FragColor=vec4(c,pow(a,1.1)*.42*e.x*e.y);}"}),V.renderOrder=0,V.receiveShadow=!1,c.shadowMap.autoUpdate=!1},lt=new an({visible:!1}),Y=(C,H,$,nt,E,O,L,V)=>{let J=new me(new ti(H,$,nt),lt);return J.position.set(E,O,L),V!=null&&(J.userData.i=V),C.add(J),J};Y(F.appt.g,1.2,.8,1.2,0,.35,0),Y(F.lux.g,1.6,1.5,.8,0,.72,0),Y(F.video.g,.95,1.75,.5,0,.87,.05),Y(F.review.g,1.45,.8,1.55,0,.4,0);for(let C=0;C<7;C++)Y(F.stats.p,F.stats.dx,1.5,.1,F.stats.px(C),0,.06,C);let gt=[...Array(28)].map((C,H)=>{let[$,nt]=F.sched.at(H);return Y(F.sched.g.children[0],.1625,.172,.1,($/976-.5)*1.22,(.5-(nt-19)/1040)*1.3,.06,0)}),pt={stats:{n:"成效",c:[0,1.3,.05],p:.16,s:[2.85,1.75]},video:{n:"剪片",c:[0,.9,.05],p:.5,s:[.95,1.5]},review:{n:"待辦",c:[0,.36,0],p:1.05,s:[1.5,1.75]},sched:{n:"行程",c:[0,.68,.1],p:.42,yaw:-.2,s:[1.5,1.4]},lux:{n:"精品",c:[0,.74,0],p:.42,yaw:.1,s:[1.8,1.75]},appt:{n:"預約",c:[0,.33,0],p:.42,s:[1.3,.95]}};for(let C in pt){let H=F[C].g.position;pt[C].c=[H.x+pt[C].c[0],H.y+pt[C].c[1],H.z+pt[C].c[2]],pt[C].at=[H.x,0,H.z+F[C].r+.02]}let Mt={};for(let C in pt){let H=document.createElement("button"),$=document.createElement("b");H.type="button",H.className="s3lab",H.textContent=pt[C].n,$.hidden=!0,H.append($),H.onclick=()=>Rt(C),s.append(H),Mt[C]={b:H,n:$}}let zt=0,$t=null,K=document.createElement("div");K.className="s3tip",K.hidden=!0,t.append(K);let ut=(C,H,$)=>{K.textContent=H||"",K.hidden=!H||St!==C,$t=$},St="",ht=null,At=0,Ot=0,Ct=null,kt=0,j=0,ct=0,A=0,It=0,at=!0,yt=-1,mt=!1,Pt=new Ce(26,1,.1,80),bt=2*Math.tan(13*Math.PI/180),w=.68,_=new U,k=new U,Q=new U,it=new U,tt=new U,Rt=C=>{At||(ht=C,t.classList.add("zoom"),_t(),At=setTimeout(()=>{At=0,i.open(C)},o?0:650))},xt=new dr,Et=C=>{xt.setFromCamera({x:C.clientX/kt*2-1,y:1-C.clientY/j*2},Pt);for(let H=(xt.intersectObject(h,!0)[0]||{}).object;H;H=H.parent)if(H.userData.i!=null&&(yt=H.userData.i),H.userData.k)return H.userData.k;return null};n.onpointerdown=C=>{At||(yt=-1,Ct={x:C.clientX,y:C.clientY,m:0},n.setPointerCapture(C.pointerId),_t())},n.onpointermove=C=>{if(!Ct)return;let H=C.clientX-Ct.x,$=C.clientY-Ct.y;Ct.m+=Math.hypot(H,$),Ct.x=C.clientX,Ct.y=C.clientY,St==="shop"?Ot=Bn(Ot-H*.003,-.32,.32):St==="video"?F.video.spin+=H*.014:zt=Bn(zt-H*.005,-.5,.5),_t()},n.onpointerup=C=>{if(Ct&&Ct.m<8){yt=-1;let H=Et(C);St==="shop"?H&&Rt(H):H===St&&(H==="appt"&&(F.appt.ring=1),H==="lux"&&(F.lux.hop=1),H==="stats"&&yt>=0?Xt(yt):i.act(H,yt))}Ct=null,_t()},n.onpointercancel=()=>{Ct=null,_t()};let Xt=C=>{let H=F.stats,$=(H.info||[])[C];H.sel=C,H.paint(),ut("stats",$?`${$[0]}・${$[1]} 人`:"",()=>H.top(C))},ot=()=>!r.signal.aborted&&!document.hidden&&(St==="shop"||At||pt[St]&&i.strip()>0&&scrollY<i.strip());function _t(){!A&&ot()&&(It=performance.now(),A=requestAnimationFrame(Bt))}function Bt(C){if(A=0,!ot())return;let H=Bn((C-It)/1e3,.001,.05);It=C,(innerWidth!==kt||innerHeight!==j)&&(kt=innerWidth,j=innerHeight,c.setSize(kt,j,!1),Pt.aspect=kt/j);let $=o||at?1:1-Math.exp(-H*5.5),nt=St==="shop"||!i.strip(),E=i.top();at=!1;let O,L,V,J,rt=!!Ct;if(!Ct){let Lt=Math.pow(o?0:.03,H);Ot*=Lt,zt*=Lt;let st=Math.round(F.video.spin/(Math.PI*2))*Math.PI*2;F.video.spin=st+(F.video.spin-st)*Lt,Math.abs(F.video.spin-st)<.002?F.video.spin=0:rt=!0,Math.abs(Ot)+Math.abs(zt)>.002?rt=!0:Ot=zt=0}if(ht){let Lt=pt[ht],st=nt?j*.5:i.strip(),Jt=E+(nt?j*.3:i.strip()/2);L=Math.max(Lt.s[1]/(bt*st/j),Lt.s[0]/(bt*Pt.aspect))*1.14,Q.fromArray(Lt.c),V=Lt.p,J=zt+(Lt.yaw||0),O=j/2-Jt}else{let[Lt,st]=i.free(),Jt=Math.max(160,st-Lt);L=Math.max(5.9/(bt*Pt.aspect),7.4/(bt*Jt/j)),Q.set(0,.2,1.3),V=w,J=Ot,O=j/2-(Lt+Jt/2)}it.set(Math.sin(J)*Math.cos(V),Math.sin(V),Math.cos(J)*Math.cos(V)).multiplyScalar(L).add(Q),ct+=(O-ct)*$,_.lerp(Q,$),k.lerp(it,$),k.distanceTo(it)+_.distanceTo(Q)+Math.abs(O-ct)/100>.004&&(rt=!0),Pt.setViewOffset(kt,j,0,ct,kt,j),Pt.position.copy(k),Pt.lookAt(_),Pt.updateMatrixWorld();let wt=!1,Zt=o?0:Math.pow(.92,H*60);for(let Lt in F){let st=F[Lt],Jt=ht===Lt?1:0;if(st.o+=(Jt-st.o)*$,Math.abs(Jt-st.o)<.002?st.o=Jt:wt=!0,st.t(st.o,Zt)&&(wt=!0),ht)continue;let jt=tt.fromArray(pt[Lt].at).project(Pt),Se=Mt[Lt].b.offsetWidth/2+8;Mt[Lt].b.style.transform=`translate(${Bn((jt.x+1)/2*kt,Se,kt-Se)}px,${(1-jt.y)/2*j+6}px) translate(-50%,0)`}if(F.video.spin&&(wt=!0),(wt||mt)&&(c.shadowMap.needsUpdate=!0),mt=wt,wt&&(rt=!0),!K.hidden&&$t){let Lt=$t().project(Pt);K.style.transform=`translate(${Bn((Lt.x+1)/2*kt,70,kt-70)}px,${Math.max(E+16,(1-Lt.y)/2*j)}px) translate(-50%,-50%)`}c.render(l,Pt),rt&&(A=requestAnimationFrame(Bt))}F.stats.paint(),F.sched.paint(),F.review.c.forEach(C=>D(C.b,""));let Vt=(C,H,$)=>{Oo(C,H/2,$/2,56,"rgba(255,255,255,.92)"),C.fillStyle="#1b1a18",C.beginPath(),C.moveTo(H/2-17,$/2-27),C.lineTo(H/2+30,$/2),C.lineTo(H/2-17,$/2+27),C.fill(),bl(C,H/2-60,26,120,34,17,"#000")};return D(F.video.b,"",Vt),Z(),c.shadowMap.needsUpdate=!0,document.addEventListener("visibilitychange",_t,a),addEventListener("scroll",_t,{passive:!0,...a}),addEventListener("resize",_t,a),n.addEventListener("webglcontextlost",()=>i.lost(),a),{wake:_t,dead:()=>c.getContext().isContextLost(),dispose(){r.abort(),cancelAnimationFrame(A),A=0,clearTimeout(At),c.dispose()},tab(C){At&&C!==ht&&(clearTimeout(At),At=0),St=C,ht=pt[C]?C:null,t.classList.toggle("zoom",!!ht),zt=0,Ct=null,K.hidden=!0,C==="stats"&&Xt(6),_t()},sel(C,H){C==="sched"&&F.sched.sel!==H&&(F.sched.sel=H,F.sched.paint()),C==="appt"&&ut("appt",H,()=>F.appt.g.localToWorld(new U(0,.86,0))),_t()},update(C){for(let V in Mt){let J=(C.n||{})[V]||0;Mt[V].n.textContent=J,Mt[V].n.hidden=!J;let rt=!J&&!!(C.dot||{})[V];Mt[V].b.classList.toggle("dot",rt),Mt[V].b.setAttribute("aria-label",pt[V].n+(J?` ${J} 件`:rt?" 有提醒":""))}let H=C.covers||[];F.review.c.forEach((V,J)=>{V.visible=J<H.length,D(V.b,H[H.length-1-J]||"")});let $=F.sched,nt=new Date().getDay(),E=JSON.stringify([C.days,new Date().toDateString()]);gt.forEach((V,J)=>{V.userData.i=J-nt>=0&&J-nt<20?J-nt:-1}),$.key!==E&&($.key=E,$.days=C.days||[],$.paint());let O=(C.bars||[]).slice(-7).map(V=>+V[1]||0),L=Math.max(1,...O);F.stats.info=(C.bars||[]).slice(-7),O.length===7&&(F.stats.h=O.map(V=>.06+V/L*.94)),St==="stats"?Xt(F.stats.sel):F.stats.paint(),D(F.video.b,C.thumb||"",Vt),_t()}}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
