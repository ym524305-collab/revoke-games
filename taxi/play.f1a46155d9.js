(()=>{var Wf=Object.defineProperty;var Xf=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var El=(n,e)=>{for(var t in e)Wf(n,t,{get:e[t],enumerable:!0})};var wf={};El(wf,{localPeerJs:()=>Uv});function Uv(){return{Peer:_u}}var Sf,Ef,il,rl,_u,Tf=Xf(()=>{Sf=Math.max(0,Number(new URLSearchParams(location.search).get("lag"))||0),Ef=()=>Math.random().toString(36).slice(2,10),il=class{constructor(){this._h={}}on(e,t){return(this._h[e]||=[]).push(t),this}emit(e,...t){for(let i of this._h[e]||[])i(...t)}},rl=class extends il{constructor(e,t,i){super(),this.peer=e,this.cid=t,this.other=i,this.open=!1,this._last=0}send(e){if(!this.open)return;let t={k:"data",to:this.other,cid:this.cid,d:JSON.parse(JSON.stringify(e))};if(!Sf)return this.peer._post(t);let i=Math.max(this._last,performance.now()+15+Math.random()*Sf);this._last=i,setTimeout(()=>this.peer._post(t),i-performance.now())}close(){!this.open&&this._closed||(this._closed=!0,this.open&&this.peer._post({k:"close",to:this.other,cid:this.cid}),this.open=!1,delete this.peer.conns[this.cid],this.emit("close"))}},_u=class extends il{constructor(e){super(),(typeof e=="object"||e===void 0)&&(e=Ef()),this.id=e,this.open=!1,this.disconnected=!1,this.conns={},this.ch=new BroadcastChannel("arse-local-net"),this.ch.onmessage=t=>this._on(t.data),setTimeout(()=>{this.open=!0,this.emit("open",this.id)},40)}_post(e){this.ch&&this.ch.postMessage({...e,from:this.id})}_on(e){if(e.to===this.id){if(e.k==="req"){let t=this.conns[e.cid]=new rl(this,e.cid,e.from);this.emit("connection",t),t.open=!0,t.emit("open"),this._post({k:"ack",to:e.from,cid:e.cid})}else if(e.k==="ack"){let t=this.conns[e.cid];t&&(clearTimeout(t._t),t.open=!0,t.emit("open"))}else if(e.k==="data")this.conns[e.cid]?.emit("data",e.d);else if(e.k==="close"){let t=this.conns[e.cid];t&&(t.open=!1,delete this.conns[e.cid],t.emit("close"))}}}connect(e){let t=Ef(),i=this.conns[t]=new rl(this,t,e);return this._post({k:"req",to:e,cid:t}),i._t=setTimeout(()=>{delete this.conns[t],this.emit("error",{type:"peer-unavailable"})},2500),i}reconnect(){}destroy(){for(let e of Object.values(this.conns))e&&e.close();this.ch?.close(),this.ch=null,this.open=!1}}});var ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},or={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3};var sp=2;var jf=0,Lh=1,Zs=2;var Uh=5,Mn=100,Yf=101,$f=102;var qf=200,ti=201,Zf=202,Kf=203,oc=204,lc=205,Jf=206,Qf=207,em=208,tm=209,nm=210,im=211,rm=212,sm=213,am=214,om=0,lm=1,cm=2,hm=3,um=4,dm=5,pm=6,fm=7;var Ro=4;var ap=300,Vr=301,Wr=302,cc=303,hc=304,Co=306,pn=1e3,Ls=1001,uc=1002,Bn=1003,mm=1004;var ma=1005;var ui=1006,wl=1007;var Br=1008;var Ni=1009,op=1010,lp=1011,Us=1012,Nh=1013,rr=1014,di=1015,Ks=1016,Oh=1017,kh=1018,Xr=1020,cp=35902,hp=1021,up=1022,qn=1023,dp=1024,pp=1025,Ns=1026,jr=1027,fp=1028,Bh=1029,mp=1030,Fh=1031;var zh=1033,$a=33776,qa=33777,Za=33778,Ka=33779,dc=35840,pc=35841,fc=35842,mc=35843,gc=36196,vc=37492,yc=37496,_c=37808,xc=37809,Mc=37810,bc=37811,Sc=37812,Ec=37813,wc=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Ic=37820,Dc=37821,Ja=36492,Lc=36494,Uc=36495,gp=36283,Nc=36284,Oc=36285,kc=36286;var Qa=2300,Bc=2301,Tl=2302,$u=2400,qu=2401,Zu=2402;var kr="",bt="srgb",is="srgb-linear",Po="linear",rt="srgb";var xr=7680;var gm=512,vm=513,ym=514,_m=515,xm=516,Mm=517,bm=518,Sm=519,Fc=35044;var Ku="300 es",Yr=2e3,eo=2001,fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ju=1234567,zr=Math.PI/180,$r=180/Math.PI;function Zn(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(jt[255&n]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[255&e]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[63&t|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[255&i]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function Tt(n,e,t){return Math.max(e,Math.min(t,n))}function zc(n,e){return(n%e+e)%e}function Cs(n,e,t){return(1-t)*n+t*e}function kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function it(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var Io={DEG2RAD:zr,RAD2DEG:$r,generateUUID:Zn,clamp:Tt,euclideanModulo:zc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Cs,damp:function(n,e,t,i){return Cs(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(zc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Ju=n);let e=Ju+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*zr},radToDeg:function(n){return n*$r},isPowerOfTwo:function(n){return!(n&n-1)&&n!==0},ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:function(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))},setQuaternionFromProperEuler:function(n,e,t,i,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),p=a((e-i)/2),d=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*p,o*c);break;case"YZY":n.set(l*p,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*p,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:it,denormalize:kn},ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],m=i[8],_=r[0],f=r[3],g=r[6],y=r[1],x=r[4],M=r[7],R=r[2],A=r[5],C=r[8];return s[0]=a*_+o*y+l*R,s[3]=a*f+o*x+l*A,s[6]=a*g+o*M+l*C,s[1]=c*_+h*y+u*R,s[4]=c*f+h*x+u*A,s[7]=c*g+h*M+u*C,s[2]=p*_+d*y+m*R,s[5]=p*f+d*x+m*A,s[8]=p*g+d*M+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,p=o*l-h*s,d=c*s-a*l,m=t*u+i*p+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(r*c-h*i)*_,e[2]=(o*i-r*a)*_,e[3]=p*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Al.makeScale(e,t)),this}rotate(e){return this.premultiply(Al.makeRotation(-e)),this}translate(e,t){return this.premultiply(Al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Al=new Oe;function vp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function to(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Em(){let n=to("canvas");return n.style.display="block",n}var Qu={};function Rs(n){n in Qu||(Qu[n]=!0,console.warn(n))}var Je={enabled:!0,workingColorSpace:is,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===rt&&(n.r=pi(n.r),n.g=pi(n.g),n.b=pi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rt&&(n.r=Hr(n.r),n.g=Hr(n.g),n.b=Hr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===kr?Po:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function pi(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Hr(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var ed=[.64,.33,.3,.6,.15,.06],td=[.2126,.7152,.0722],nd=[.3127,.329],id=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Mr;Je.define({[is]:{primaries:ed,whitePoint:nd,transfer:Po,toXYZ:id,fromXYZ:rd,luminanceCoefficients:td,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:ed,whitePoint:nd,transfer:rt,toXYZ:id,fromXYZ:rd,luminanceCoefficients:td,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}});var Hc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mr===void 0&&(Mr=to("canvas")),Mr.width=e.width,Mr.height=e.height;let i=Mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Mr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*pi(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*pi(t[i]/255)):t[i]=pi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,no=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Rl(r[a].image)):s.push(Rl(r[a]))}else s=Rl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Rl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,nn=class n extends fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Zn(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case Ls:e.x=e.x<0?0:1;break;case uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case Ls:e.y=e.y<0?0:1;break;case uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null,nn.DEFAULT_MAPPING=ap,nn.DEFAULT_ANISOTROPY=1;var tt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],m=l[9],_=l[2],f=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(m+f)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(d+1)/2,R=(g+1)/2,A=(h+p)/4,C=(u+_)/4,v=(m+f)/4;return x>M&&x>R?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=A/i,s=C/i):M>R?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=A/r,s=v/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=C/s,r=v/s),this.set(i,r,s,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-_)/y,this.z=(p-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new nn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new no(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Gc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},io=class extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vc=class extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var At=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],p=s[a+0],d=s[a+1],m=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=p,e[t+1]=d,e[t+2]=m,void(e[t+3]=_);if(u!==_||l!==p||c!==d||h!==m){let f=1-o,g=l*p+c*d+h*m+u*_,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let R=Math.sqrt(x),A=Math.atan2(R,g*y);f=Math.sin(f*A)/R,o=Math.sin(o*A)/R}let M=o*y;if(l=l*f+p*M,c=c*f+d*M,h=h*f+m*M,u=u*f+_*M,f===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],p=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*d-c*p,e[t+1]=l*m+h*p+c*u-o*d,e[t+2]=c*m+h*d+o*p-l*u,e[t+3]=h*m-o*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),p=l(i/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=i+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*u+this._w*p,this._x=i*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new P,sd=new At,Kn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(s,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),va.subVectors(this.max,ys),br.subVectors(e.a,ys),Sr.subVectors(e.b,ys),Er.subVectors(e.c,ys),Ri.subVectors(Sr,br),Ci.subVectors(Er,Sr),qi.subVectors(br,Er);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-qi.z,qi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,qi.z,0,-qi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-qi.y,qi.x,0];return!!Pl(t,br,Sr,Er,va)&&(t=[1,0,0,0,1,0,0,0,1],!!Pl(t,br,Sr,Er,va)&&(ya.crossVectors(Ri,Ci),t=[ya.x,ya.y,ya.z],Pl(t,br,Sr,Er,va)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ln).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},si=[new P,new P,new P,new P,new P,new P,new P,new P],Ln=new P,ga=new Kn,br=new P,Sr=new P,Er=new P,Ri=new P,Ci=new P,qi=new P,ys=new P,va=new P,ya=new P,Zi=new P;function Pl(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Zi.fromArray(n,s);let o=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),h=i.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Am=new Kn,_s=new P,Il=new P,Jn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Am.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(_s,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(Il)),this.expandByPoint(_s.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new P,Dl=new P,_a=new P,Pi=new P,Ll=new P,xa=new P,Ul=new P,gi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Dl.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(Dl);let s=.5*e.distanceTo(t),a=-this.direction.dot(_a),o=Pi.dot(this.direction),l=-Pi.dot(_a),c=Pi.lengthSq(),h=Math.abs(1-a*a),u,p,d,m;if(h>0)if(u=a*l-o,p=a*o-l,m=s*h,u>=0)if(p>=-m)if(p<=m){let _=1/h;u*=_,p*=_,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-a*s+o)),p=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(u=Math.max(0,-(a*s+o)),p=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c);else p=a>0?-s:s,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Dl).addScaledVector(_a,p),d}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let i=ai.dot(this.direction),r=ai.dot(ai)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,i,r,s){Ll.subVectors(t,e),xa.subVectors(i,e),Ul.crossVectors(Ll,xa);let a,o=this.direction.dot(Ul);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Pi.subVectors(this.origin,e);let l=a*this.direction.dot(xa.crossVectors(Pi,xa));if(l<0)return null;let c=a*this.direction.dot(Ll.cross(Pi));if(c<0||l+c>o)return null;let h=-a*Pi.dot(Ul);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class n{constructor(e,t,i,r,s,a,o,l,c,h,u,p,d,m,_,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,p,d,m,_,f)}set(e,t,i,r,s,a,o,l,c,h,u,p,d,m,_,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=d,g[7]=m,g[11]=_,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/wr.setFromMatrixColumn(e,0).length(),s=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=a*h,d=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,m=c*h,_=c*u;t[0]=p+_*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,m=c*h,_=c*u;t[0]=p-_*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,d=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=m*c-d,t[8]=p*c+_,t[1]=l*u,t[5]=_*c+p,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-p*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+m,t[10]=p-_*u}else if(e.order==="XZY"){let p=a*l,d=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+_,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=_*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Cm)}lookAt(e,t,i){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Ii.crossVectors(i,un),Ii.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ii.crossVectors(i,un)),Ii.normalize(),Ma.crossVectors(un,Ii),r[0]=Ii.x,r[4]=Ma.x,r[8]=un.x,r[1]=Ii.y,r[5]=Ma.y,r[9]=un.y,r[2]=Ii.z,r[6]=Ma.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],d=i[13],m=i[2],_=i[6],f=i[10],g=i[14],y=i[3],x=i[7],M=i[11],R=i[15],A=r[0],C=r[4],v=r[8],b=r[12],S=r[1],w=r[5],T=r[9],O=r[13],E=r[2],N=r[6],F=r[10],W=r[14],H=r[3],J=r[7],oe=r[11],Z=r[15];return s[0]=a*A+o*S+l*E+c*H,s[4]=a*C+o*w+l*N+c*J,s[8]=a*v+o*T+l*F+c*oe,s[12]=a*b+o*O+l*W+c*Z,s[1]=h*A+u*S+p*E+d*H,s[5]=h*C+u*w+p*N+d*J,s[9]=h*v+u*T+p*F+d*oe,s[13]=h*b+u*O+p*W+d*Z,s[2]=m*A+_*S+f*E+g*H,s[6]=m*C+_*w+f*N+g*J,s[10]=m*v+_*T+f*F+g*oe,s[14]=m*b+_*O+f*W+g*Z,s[3]=y*A+x*S+M*E+R*H,s[7]=y*C+x*w+M*N+R*J,s[11]=y*v+x*T+M*F+R*oe,s[15]=y*b+x*O+M*W+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14];return e[3]*(+s*l*u-r*c*u-s*o*p+i*c*p+r*o*d-i*l*d)+e[7]*(+t*l*d-t*c*p+s*a*p-r*a*d+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*d-s*a*u+i*a*d+s*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*p+r*a*u-i*a*p+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],m=e[12],_=e[13],f=e[14],g=e[15],y=u*f*c-_*p*c+_*l*d-o*f*d-u*l*g+o*p*g,x=m*p*c-h*f*c-m*l*d+a*f*d+h*l*g-a*p*g,M=h*_*c-m*u*c+m*o*d-a*_*d-h*o*g+a*u*g,R=m*u*l-h*_*l-m*o*p+a*_*p+h*o*f-a*u*f,A=t*y+i*x+r*M+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=y*C,e[1]=(_*p*s-u*f*s-_*r*d+i*f*d+u*r*g-i*p*g)*C,e[2]=(o*f*s-_*l*s+_*r*c-i*f*c-o*r*g+i*l*g)*C,e[3]=(u*l*s-o*p*s-u*r*c+i*p*c+o*r*d-i*l*d)*C,e[4]=x*C,e[5]=(h*f*s-m*p*s+m*r*d-t*f*d-h*r*g+t*p*g)*C,e[6]=(m*l*s-a*f*s-m*r*c+t*f*c+a*r*g-t*l*g)*C,e[7]=(a*p*s-h*l*s+h*r*c-t*p*c-a*r*d+t*l*d)*C,e[8]=M*C,e[9]=(m*u*s-h*_*s-m*i*d+t*_*d+h*i*g-t*u*g)*C,e[10]=(a*_*s-m*o*s+m*i*c-t*_*c-a*i*g+t*o*g)*C,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*d-t*o*d)*C,e[12]=R*C,e[13]=(h*_*r-m*u*r+m*i*p-t*_*p-h*i*f+t*u*f)*C,e[14]=(m*o*r-a*_*r-m*i*l+t*_*l+a*i*f-t*o*f)*C,e[15]=(a*u*r-h*o*r+h*i*l-t*u*l-a*i*p+t*o*p)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,p=s*c,d=s*h,m=s*u,_=a*h,f=a*u,g=o*u,y=l*c,x=l*h,M=l*u,R=i.x,A=i.y,C=i.z;return r[0]=(1-(_+g))*R,r[1]=(d+M)*R,r[2]=(m-x)*R,r[3]=0,r[4]=(d-M)*A,r[5]=(1-(p+g))*A,r[6]=(f+y)*A,r[7]=0,r[8]=(m+x)*C,r[9]=(f-y)*C,r[10]=(1-(p+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=wr.set(r[0],r[1],r[2]).length(),a=wr.set(r[4],r[5],r[6]).length(),o=wr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Un.copy(this);let l=1/s,c=1/a,h=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,t.setFromRotationMatrix(Un),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),d,m;if(o===Yr)d=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==eo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-s),m=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(a-s),p=(t+e)*c,d=(i+r)*h,m,_;if(o===Yr)m=(a+s)*u,_=-2*u;else{if(o!==eo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*u,_=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wr=new P,Un=new Le,Rm=new P(0,0,0),Cm=new P(1,1,1),Ii=new P,Ma=new P,un=new P,ad=new Le,od=new At,$t=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Pm=0,ld=new P,Tr=new At,oi=new Le,ba=new P,xs=new P,Im=new P,Dm=new At,cd=new P(1,0,0),hd=new P(0,1,0),ud=new P(0,0,1),dd={type:"added"},Lm={type:"removed"},Ar={type:"childadded",child:null},Nl={type:"childremoved",child:null},It=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new $t,i=new At,r=new P(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new Oe}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(hd,e)}rotateZ(e){return this.rotateOnAxis(ud,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(hd,e)}translateZ(e){return this.translateOnAxis(ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ba.copy(e):ba.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(xs,ba,this.up):oi.lookAt(ba,xs,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(oi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lm),Nl.child=e,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};It.DEFAULT_UP=new P(0,1,0),It.DEFAULT_MATRIX_AUTO_UPDATE=!0,It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new P,li=new P,Ol=new P,ci=new P,Rr=new P,Cr=new P,pd=new P,kl=new P,Bl=new P,Fl=new P,zl=new tt,Hl=new tt,Gl=new tt,hi=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Nn.subVectors(e,t),r.cross(Nn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Nn.subVectors(r,t),li.subVectors(i,t),Ol.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(li),l=Nn.dot(Ol),c=li.dot(li),h=li.dot(Ol),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,m=(a*h-o*l)*p;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ci)!==null&&ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return zl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),zl.fromBufferAttribute(e,t),Hl.fromBufferAttribute(e,i),Gl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(zl,s.x),a.addScaledVector(Hl,s.y),a.addScaledVector(Gl,s.z),a}static isFrontFacing(e,t,i,r){return Nn.subVectors(i,t),li.subVectors(e,t),Nn.cross(li).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),.5*Nn.cross(li).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Rr.subVectors(r,i),Cr.subVectors(s,i),kl.subVectors(e,i);let l=Rr.dot(kl),c=Cr.dot(kl);if(l<=0&&c<=0)return t.copy(i);Bl.subVectors(e,r);let h=Rr.dot(Bl),u=Cr.dot(Bl);if(h>=0&&u<=h)return t.copy(r);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Rr,a);Fl.subVectors(e,s);let d=Rr.dot(Fl),m=Cr.dot(Fl);if(m>=0&&d<=m)return t.copy(s);let _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Cr,o);let f=h*m-d*u;if(f<=0&&u-h>=0&&d-m>=0)return pd.subVectors(s,r),o=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector(pd,o);let g=1/(f+_+p);return a=_*g,o=p*g,t.copy(i).addScaledVector(Rr,a).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Vl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=i,Je.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Je.workingColorSpace){if(e=zc(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Vl(a,s,e+1/3),this.g=Vl(a,s,e),this.b=Vl(a,s,e-1/3)}return Je.toWorkingColorSpace(this,r),this}setStyle(e,t=bt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=yp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return Je.fromWorkingColorSpace(Yt.copy(this),e),65536*Math.round(Tt(255*Yt.r,0,255))+256*Math.round(Tt(255*Yt.g,0,255))+Math.round(Tt(255*Yt.b,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Yt.copy(this),t);let i=Yt.r,r=Yt.g,s=Yt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=bt){Je.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,r=Yt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Sa);let i=Cs(Di.h,Sa.h,t),r=Cs(Di.s,Sa.s,t),s=Cs(Di.l,Sa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Re;Re.NAMES=yp;var Um=0,vi=class extends fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Zn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=lc,this.blendEquation=Mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oc&&(i.blendSrc=this.blendSrc),this.blendDst!==lc&&(i.blendDst=this.blendDst),this.blendEquation!==Mn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends vi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sy=Nm();function Nm(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var wt=new P,Ea=new ee,pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fc,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=it(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fc&&(e.usage=this.usage),e}};var ro=class extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var so=class extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ce=class extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Om=0,xn=new Le,Wl=new It,Pr=new P,dn=new Kn,Ms=new Kn,Ot=new P,ot=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vp(e)?so:ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Oe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return Wl.lookAt(e),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new P,1/0);if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(dn.min,Ms.min),dn.expandByPoint(Ot),Ot.addVectors(dn.max,Ms.max),dn.expandByPoint(Ot)):(dn.expandByPoint(Ms.min),dn.expandByPoint(Ms.max))}dn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ot.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ot));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(e,c),Ot.add(Pr)),r=Math.max(r,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let v=0;v<i.count;v++)o[v]=new P,l[v]=new P;let c=new P,h=new P,u=new P,p=new ee,d=new ee,m=new ee,_=new P,f=new P;function g(v,b,S){c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),p.fromBufferAttribute(s,v),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,S),h.sub(c),u.sub(c),d.sub(p),m.sub(p);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(w),f.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(w),o[v].add(_),o[b].add(_),o[S].add(_),l[v].add(f),l[b].add(f),l[S].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let v=0,b=y.length;v<b;++v){let S=y[v],w=S.start;for(let T=w,O=w+S.count;T<O;T+=3)g(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let x=new P,M=new P,R=new P,A=new P;function C(v){R.fromBufferAttribute(r,v),A.copy(R);let b=o[v];x.copy(b),x.sub(R.multiplyScalar(R.dot(b))).normalize(),M.crossVectors(A,b);let S=M.dot(l[v])<0?-1:1;a.setXYZW(v,x.x,x.y,x.z,S)}for(let v=0,b=y.length;v<b;++v){let S=y[v],w=S.start;for(let T=w,O=w+S.count;T<O;T+=3)C(e.getX(T+0)),C(e.getX(T+1)),C(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let r=new P,s=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let p=0,d=e.count;p<d;p+=3){let m=e.getX(p+0),_=e.getX(p+1),f=e.getX(p+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,m=0;for(let _=0,f=l.length;_<f;_++){d=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let g=0;g<h;g++)p[m++]=c[d++]}return new pt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let p=e(c[h],i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fd=new Le,Ki=new gi,wa=new Jn,md=new P,Ta=new P,Aa=new P,Ra=new P,Xl=new P,Ca=new P,gd=new P,Pa=new P,ye=class extends It{constructor(e=new ot,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Xl.fromBufferAttribute(u,e),a?Ca.addScaledVector(Xl,h):Ca.addScaledVector(Xl.sub(t),h))}t.add(Ca)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),Ki.copy(e.ray).recast(e.near),wa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(wa,md)===null||Ki.origin.distanceToSquared(md)>(e.far-e.near)**2))return;fd.copy(s).invert(),Ki.copy(e.ray).applyMatrix4(fd),i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ki)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=p.length;m<_;m++){let f=p[m],g=a[f.materialIndex];for(let y=Math.max(f.start,d.start),x=Math.min(o.count,Math.min(f.start+f.count,d.start+d.count));y<x;y+=3)r=Ia(this,g,e,i,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);m<_;m+=3)r=Ia(this,a,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=p.length;m<_;m++){let f=p[m],g=a[f.materialIndex];for(let y=Math.max(f.start,d.start),x=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));y<x;y+=3)r=Ia(this,g,e,i,c,h,u,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);m<_;m+=3)r=Ia(this,a,e,i,c,h,u,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}};function Ia(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Ta),n.getVertexPosition(l,Aa),n.getVertexPosition(c,Ra);let h=(function(u,p,d,m,_,f,g,y){let x;if(x=p.side===1?m.intersectTriangle(g,f,_,!0,y):m.intersectTriangle(_,f,g,p.side===0,y),x===null)return null;Pa.copy(y),Pa.applyMatrix4(u.matrixWorld);let M=d.ray.origin.distanceTo(Pa);return M<d.near||M>d.far?null:{distance:M,point:Pa.clone(),object:u}})(n,e,t,i,Ta,Aa,Ra,gd);if(h){let u=new P;hi.getBarycoord(gd,Ta,Aa,Ra,u),r&&(h.uv=hi.getInterpolatedAttribute(r,o,l,c,u,new ee)),s&&(h.uv1=hi.getInterpolatedAttribute(s,o,l,c,u,new ee)),a&&(h.normal=hi.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new P,materialIndex:0};hi.getNormal(Ta,Aa,Ra,p.normal),h.face=p,h.barycoord=u}return h}var ut=class n extends ot{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,d=0;function m(_,f,g,y,x,M,R,A,C,v,b){let S=M/C,w=R/v,T=M/2,O=R/2,E=A/2,N=C+1,F=v+1,W=0,H=0,J=new P;for(let oe=0;oe<F;oe++){let Z=oe*w-O;for(let ie=0;ie<N;ie++){let he=ie*S-T;J[_]=he*y,J[f]=Z*x,J[g]=E,c.push(J.x,J.y,J.z),J[_]=0,J[f]=0,J[g]=A>0?1:-1,h.push(J.x,J.y,J.z),u.push(ie/C),u.push(1-oe/v),W+=1}}for(let oe=0;oe<v;oe++)for(let Z=0;Z<C;Z++){let ie=p+Z+N*oe,he=p+Z+N*(oe+1),ve=p+(Z+1)+N*(oe+1),ue=p+(Z+1)+N*oe;l.push(ie,he,ue),l.push(he,ve,ue),H+=6}o.addGroup(d,H,b),d+=H,p+=W}m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function en(n){let e={};for(let t=0;t<n.length;t++){let i=qr(n[t]);for(let r in i)e[r]=i[r]}return e}function _p(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var km={clone:qr,merge:en},rn=class extends vi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ks=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Yr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new P,vd=new ee,yd=new ee,Pt=class extends ks{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*$r*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*zr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*$r*Math.atan(Math.tan(.5*zr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,vd,yd),t.subVectors(yd,vd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*zr*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Wc=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pt(Ir,1,e,t);r.layers=this.layers,this.add(r);let s=new Pt(Ir,1,e,t);s.layers=this.layers,this.add(s);let a=new Pt(Ir,1,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Ir,1,e,t);o.layers=this.layers,this.add(o);let l=new Pt(Ir,1,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Ir,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Yr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==eo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ao=class extends nn{constructor(e,t,i,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Vr,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xc=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ao(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ui}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ut(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new ye(r,s),o=t.minFilter;return t.minFilter===Br&&(t.minFilter=ui),new Wc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},jl=new P,Bm=new P,Fm=new Oe,On=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=jl.subVectors(i,t).cross(Bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(jl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fm.getNormalMatrix(e),r=this.coplanarPoint(jl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Jn,Da=new P,Zr=class{constructor(e=new On,t=new On,i=new On,r=new On,s=new On,a=new On){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],p=r[7],d=r[8],m=r[9],_=r[10],f=r[11],g=r[12],y=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-s,p-c,f-d,M-g).normalize(),i[1].setComponents(l+s,p+c,f+d,M+g).normalize(),i[2].setComponents(l+a,p+h,f+m,M+y).normalize(),i[3].setComponents(l-a,p-h,f-m,M-y).normalize(),i[4].setComponents(l-o,p-u,f-_,M-x).normalize(),t===Yr)i[5].setComponents(l+o,p+u,f+_,M+x).normalize();else{if(t!==eo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,_,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Da.x=r.normal.x>0?e.max.x:e.min.x,Da.y=r.normal.y>0?e.max.y:e.min.y,Da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function zm(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(a,h),n.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,s),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,p)=>u.start-p.start));let h=0;for(let u=1;u<c.length;u++){let p=c[h],d=c[u];d.start<=p.start+p.count+1?p.count=Math.max(p.count,d.start+d.count-p.start):(++h,c[h]=d)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let d=c[u];n.bufferSubData(o,d.start*l.BYTES_PER_ELEMENT,l,d.start,d.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}var bn=class n extends ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,p=t/l,d=[],m=[],_=[],f=[];for(let g=0;g<h;g++){let y=g*p-a;for(let x=0;x<c;x++){let M=x*u-s;m.push(M,-y,0),_.push(0,0,1),f.push(x/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,M=y+c*(g+1),R=y+1+c*(g+1),A=y+1+c*g;d.push(x,M,A),d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},pe={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},$n={basic:{uniforms:en([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:en([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:en([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:en([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:en([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:en([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:en([pe.points,pe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:en([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:en([pe.common,pe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:en([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:en([pe.sprite,pe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:en([pe.common,pe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:en([pe.lights,pe.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};$n.physical={uniforms:en([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var La={r:0,b:0,g:0},Qi=new $t,Hm=new Le;function Gm(n,e,t,i,r,s,a){let o=new Re(0),l,c,h=s===!0?0:1,u=null,p=0,d=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function _(f,g){f.getRGB(La,_p(n)),i.buffers.color.setClear(La.r,La.g,La.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,_(o,h)},render:function(f){let g=!1,y=m(f);y===null?_(o,h):y&&y.isColor&&(_(y,1),g=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(f,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===Co)?(c===void 0&&(c=new ye(new ut(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:qr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Qi.copy(g.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(Qi)),c.material.toneMapped=Je.getTransfer(y.colorSpace)!==rt,u===y&&p===y.version&&d===n.toneMapping||(c.material.needsUpdate=!0,u=y,p=y.version,d=n.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ye(new bn(2,2),new rn({name:"BackgroundMaterial",uniforms:qr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Je.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&p===y.version&&d===n.toneMapping||(l.material.needsUpdate=!0,u=y,p=y.version,d=n.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}function Vm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let y=[],x=[],M=[];for(let R=0;R<t;R++)y[R]=0,x[R]=0,M[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let y=0,x=g.length;y<x;y++)g[y]=0}function u(g){p(g,0)}function p(g,y){let x=s.newAttributes,M=s.enabledAttributes,R=s.attributeDivisors;x[g]=1,M[g]===0&&(n.enableVertexAttribArray(g),M[g]=1),R[g]!==y&&(n.vertexAttribDivisor(g,y),R[g]=y)}function d(){let g=s.newAttributes,y=s.enabledAttributes;for(let x=0,M=y.length;x<M;x++)y[x]!==g[x]&&(n.disableVertexAttribArray(x),y[x]=0)}function m(g,y,x,M,R,A,C){C===!0?n.vertexAttribIPointer(g,y,x,R,A):n.vertexAttribPointer(g,y,x,M,R,A)}function _(){f(),a=!0,s!==r&&(s=r,o(s.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,y,x,M,R){let A=!1,C=(function(v,b,S){let w=S.wireframe===!0,T=i[v.id];T===void 0&&(T={},i[v.id]=T);let O=T[b.id];O===void 0&&(O={},T[b.id]=O);let E=O[w];return E===void 0&&(E=c(n.createVertexArray()),O[w]=E),E})(M,x,y);s!==C&&(s=C,o(s.object)),A=(function(v,b,S,w){let T=s.attributes,O=b.attributes,E=0,N=S.getAttributes();for(let F in N)if(N[F].location>=0){let W=T[F],H=O[F];if(H===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(H=v.instanceColor)),W===void 0||W.attribute!==H||H&&W.data!==H.data)return!0;E++}return s.attributesNum!==E||s.index!==w})(g,M,x,R),A&&(function(v,b,S,w){let T={},O=b.attributes,E=0,N=S.getAttributes();for(let F in N)if(N[F].location>=0){let W=O[F];W===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(W=v.instanceColor));let H={};H.attribute=W,W&&W.data&&(H.data=W.data),T[F]=H,E++}s.attributes=T,s.attributesNum=E,s.index=w})(g,M,x,R),R!==null&&e.update(R,n.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,(function(v,b,S,w){h();let T=w.attributes,O=S.getAttributes(),E=b.defaultAttributeValues;for(let N in O){let F=O[N];if(F.location>=0){let W=T[N];if(W===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),W!==void 0){let H=W.normalized,J=W.itemSize,oe=e.get(W);if(oe===void 0)continue;let Z=oe.buffer,ie=oe.type,he=oe.bytesPerElement,ve=ie===n.INT||ie===n.UNSIGNED_INT||W.gpuType===Nh;if(W.isInterleavedBufferAttribute){let ue=W.data,L=ue.stride,D=W.offset;if(ue.isInstancedInterleavedBuffer){for(let V=0;V<F.locationSize;V++)p(F.location+V,ue.meshPerAttribute);v.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let V=0;V<F.locationSize;V++)u(F.location+V);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let V=0;V<F.locationSize;V++)m(F.location+V,J/F.locationSize,ie,H,L*he,(D+J/F.locationSize*V)*he,ve)}else{if(W.isInstancedBufferAttribute){for(let ue=0;ue<F.locationSize;ue++)p(F.location+ue,W.meshPerAttribute);v.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ue=0;ue<F.locationSize;ue++)u(F.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ue=0;ue<F.locationSize;ue++)m(F.location+ue,J/F.locationSize,ie,H,J*he,J/F.locationSize*ue*he,ve)}}else if(E!==void 0){let H=E[N];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(F.location,H);break;case 3:n.vertexAttrib3fv(F.location,H);break;case 4:n.vertexAttrib4fv(F.location,H);break;default:n.vertexAttrib1fv(F.location,H)}}}}d()})(g,y,x,M),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))},reset:_,resetDefaultState:f,dispose:function(){_();for(let g in i){let y=i[g];for(let x in y){let M=y[x];for(let R in M)l(M[R].object),delete M[R];delete y[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let y=i[g.id];for(let x in y){let M=y[x];for(let R in M)l(M[R].object),delete M[R];delete y[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let y in i){let x=i[y];if(x[g.id]===void 0)continue;let M=x[g.id];for(let R in M)l(M[R].object),delete M[R];delete x[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:d}}function Wm(n,e,t){let i;function r(s,a,o){o!==0&&(n.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){n.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function Xm(n,e,t,i){let r;function s(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(p){return p===qn||i.convert(p)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(p){let d=p===Ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Ni&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&p!==di&&!d)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function jm(n){let e=this,t=null,i=0,r=!1,s=!1,a=new On,o=new Oe,l={value:null,needsUpdate:!1};function c(h,u,p,d){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=l.value,d!==!0||_===null){let f=p+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<f)&&(_=new Float32Array(f));for(let y=0,x=p;y!==m;++y,x+=4)a.copy(h[y]).applyMatrix4(g,o),a.normal.toArray(_,x),_[x+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||i!==0||r;return r=u,i=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=n.get(h);if(!r||d===null||d.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=s?0:i,y=4*g,x=f.clippingState||null;l.value=x,x=c(d,u,y,p);for(let M=0;M!==y;++M)x[M]=t[M];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function Ym(n){let e=new WeakMap;function t(r,s){return s===cc?r.mapping=Vr:s===hc&&(r.mapping=Wr),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===cc||s===hc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Xc(a.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var oo=class extends ks{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_d=[.125,.215,.35,.446,.526,.582],bs=20,Yl=new oo,xd=new Re,$l=null,ql=0,Zl=0,Kl=!1,tr=(1+Math.sqrt(5))/2,Dr=1/tr,Md=[new P(-tr,Dr,0),new P(tr,Dr,0),new P(-Dr,0,tr),new P(Dr,0,tr),new P(0,tr,-Dr),new P(0,tr,Dr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){$l=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($l,ql,Zl),this._renderer.xr.enabled=Kl,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vr||e.mapping===Wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$l=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Ks,format:qn,colorSpace:is,depthBuffer:!1},r=bd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+_d.length;for(let p=0;p<u;p++){let d=Math.pow(2,h);l.push(d);let m=1/d;p>a-4?m=_d[p-a+4-1]:p===0&&(m=0),c.push(m);let _=1/(d-2),f=-_,g=1+_,y=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,M=6,R=3,A=2,C=1,v=new Float32Array(R*M*x),b=new Float32Array(A*M*x),S=new Float32Array(C*M*x);for(let T=0;T<x;T++){let O=T%3*2/3-1,E=T>2?0:-1,N=[O,E,0,O+2/3,E,0,O+2/3,E+1,0,O,E,0,O+2/3,E+1,0,O,E+1,0];v.set(N,R*M*T),b.set(y,A*M*T);let F=[T,T,T,T,T,T];S.set(F,C*M*T)}let w=new ot;w.setAttribute("position",new pt(v,R)),w.setAttribute("uv",new pt(b,A)),w.setAttribute("faceIndex",new pt(S,C)),o.push(w),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(bs),h=new P(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new ye(this._lodPlanes[0],e);this._renderer.compile(t,Yl)}_sceneToCubeUV(e,t,i,r){let s=new Pt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(xd),l.toneMapping=0,l.autoClear=!1;let u=new fn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),p=new ye(new ut,u),d=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,d=!0):(u.color.copy(xd),d=!0);for(let _=0;_<6;_++){let f=_%3;f===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):f===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let g=this._cubeSize;Ua(r,f*g,_>2?g:0,g,g),l.setRenderTarget(r),d&&l.render(p,s),l.render(e,s)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Vr||e.mapping===Wr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ye(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ua(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Yl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Md[(r-s-1)%Md.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ye(this._lodPlanes[r],c),u=c.uniforms,p=this._sizeLods[i]-1,d=isFinite(s)?Math.PI/(2*p):2*Math.PI/39,m=s/d,_=isFinite(s)?1+Math.floor(3*m):bs;_>bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],g=0;for(let M=0;M<bs;++M){let R=M/m,A=Math.exp(-R*R/2);f.push(A),M===0?g+=A:M<_&&(g+=2*A)}for(let M=0;M<f.length;M++)f[M]=f[M]/g;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=d,u.mipInt.value=y-i;let x=this._sizeLods[r];Ua(t,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(h,Yl)}};function bd(n,e,t){let i=new mi(n,e,t);return i.texture.mapping=Co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ua(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Sd(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ed(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function $m(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===cc||s===hc,o=s===Vr||s===Wr;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Kr(n)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let p=0,d=6;for(let m=0;m<d;m++)u[m]!==void 0&&p++;return p===d})(h)?(t===null&&(t=new Kr(n)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function qm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Rs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Zm(n,e,t,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let p=c.morphAttributes[u];for(let d=0,m=p.length;d<m;d++)e.remove(p[d])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,p=0;if(h!==null){let _=h.array;p=h.version;for(let f=0,g=_.length;f<g;f+=3){let y=_[f+0],x=_[f+1],M=_[f+2];c.push(y,x,x,M,M,y)}}else{if(u===void 0)return;{let _=u.array;p=u.version;for(let f=0,g=_.length/3-1;f<g;f+=3){let y=f+0,x=f+1,M=f+2;c.push(y,x,x,M,M,y)}}}let d=new(vp(c)?so:ro)(c,1);d.version=p;let m=s.get(l);m&&e.remove(m),s.set(l,d)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let p=h[u];for(let d=0,m=p.length;d<m;d++)e.update(p[d],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Km(n,e,t){let i,r,s;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<o.length;p++)a(o[p]/s,l[p],h[p]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let p=0;for(let d=0;d<c;d++)p+=l[d]*h[d];t.update(p,i,1)}}}function Jm(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Qm(n,e,t){let i=new WeakMap,r=new tt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let v=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],y=0;p===!0&&(y=1),d===!0&&(y=2),m===!0&&(y=3);let x=a.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*M*4*h),A=new io(R,x,M,h);A.type=di,A.needsUpdate=!0;let C=4*y;for(let b=0;b<h;b++){let S=_[b],w=f[b],T=g[b],O=x*M*4*b;for(let E=0;E<S.count;E++){let N=E*C;p===!0&&(r.fromBufferAttribute(S,E),R[O+N+0]=r.x,R[O+N+1]=r.y,R[O+N+2]=r.z,R[O+N+3]=0),d===!0&&(r.fromBufferAttribute(w,E),R[O+N+4]=r.x,R[O+N+5]=r.y,R[O+N+6]=r.z,R[O+N+7]=0),m===!0&&(r.fromBufferAttribute(T,E),R[O+N+8]=r.x,R[O+N+9]=r.y,R[O+N+10]=r.z,R[O+N+11]=T.itemSize===4?r.w:1)}}u={count:h,texture:A,size:new ee(x,M)},i.set(a,u),a.addEventListener("dispose",v)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let d=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",d),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function e0(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var lo=class extends nn{constructor(e,t,i,r,s,a,o,l,c,h=1026){if(h!==Ns&&h!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ns&&(i=rr),i===void 0&&h===jr&&(i=Xr),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mp=new nn,wd=new lo(1,1),bp=new io,Sp=new Vc,Ep=new ao,Td=[],Ad=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Pd=new Float32Array(4);function rs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Td[r];if(s===void 0&&(s=new Float32Array(r),Td[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Do(n,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function r0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function s0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,i))return;Pd.set(i),n.uniformMatrix2fv(this.addr,!1,Pd),Lt(t,i)}}function a0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,i))return;Cd.set(i),n.uniformMatrix3fv(this.addr,!1,Cd),Lt(t,i)}}function o0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,i))return;Rd.set(i),n.uniformMatrix4fv(this.addr,!1,Rd),Lt(t,i)}}function l0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function c0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function h0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function u0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function d0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function p0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function f0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function m0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function g0(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(wd.compareFunction=515,s=wd):s=Mp,t.setTexture2D(e||s,r)}function v0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Sp,r)}function y0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ep,r)}function _0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||bp,r)}function x0(n,e){n.uniform1fv(this.addr,e)}function M0(n,e){let t=rs(e,this.size,2);n.uniform2fv(this.addr,t)}function b0(n,e){let t=rs(e,this.size,3);n.uniform3fv(this.addr,t)}function S0(n,e){let t=rs(e,this.size,4);n.uniform4fv(this.addr,t)}function E0(n,e){let t=rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w0(n,e){let t=rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T0(n,e){let t=rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A0(n,e){n.uniform1iv(this.addr,e)}function R0(n,e){n.uniform2iv(this.addr,e)}function C0(n,e){n.uniform3iv(this.addr,e)}function P0(n,e){n.uniform4iv(this.addr,e)}function I0(n,e){n.uniform1uiv(this.addr,e)}function D0(n,e){n.uniform2uiv(this.addr,e)}function L0(n,e){n.uniform3uiv(this.addr,e)}function U0(n,e){n.uniform4uiv(this.addr,e)}function N0(n,e,t){let i=this.cache,r=e.length,s=Do(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Mp,s[a])}function O0(n,e,t){let i=this.cache,r=e.length,s=Do(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Sp,s[a])}function k0(n,e,t){let i=this.cache,r=e.length,s=Do(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ep,s[a])}function B0(n,e,t){let i=this.cache,r=e.length,s=Do(t,r);Dt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||bp,s[a])}var jc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return r0;case 35674:return s0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return p0;case 36295:return f0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return _0}})(t.type)}},Yc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return x0;case 35664:return M0;case 35665:return b0;case 35666:return S0;case 35674:return E0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return D0;case 36295:return L0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return B0}})(t.type)}},$c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function Id(n,e){n.seq.push(e),n.map[e.id]=e}function F0(n,e,t){let i=n.name,r=i.length;for(Jl.lastIndex=0;;){let s=Jl.exec(i),a=Jl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Id(t,c===void 0?new jc(o,n,e):new Yc(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new $c(o),Id(t,h)),t=h}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);F0(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Dd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var z0=0,Ld=new Oe;function Ud(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let d=u;d<p;d++){let m=d+1;h.push(`${m===l?">":" "} ${m}: ${c[d]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return r}function H0(n,e){let t=(function(i){Je._getMatrix(Ld,Je.workingColorSpace,i);let r=`mat3( ${Ld.elements.map((s=>s.toFixed(4)))} )`;switch(Je.getTransfer(i)){case Po:return[r,"LinearTransferOETF"];case rt:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G0(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Na=new P;function V0(){return Je.getLuminanceCoefficients(Na),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Na.x.toFixed(4)}, ${Na.y.toFixed(4)}, ${Na.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ss(n){return n!==""}function Nd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(n){return n.replace(W0,j0)}var X0=new Map;function j0(n,e){let t=Fe[e];if(t===void 0){let i=X0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return qc(t)}var Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(n){return n.replace(Y0,$0)}function $0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q0(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(w){let T="SHADOWMAP_TYPE_BASIC";return w.shadowMapType===1?T="SHADOWMAP_TYPE_PCF":w.shadowMapType===2?T="SHADOWMAP_TYPE_PCF_SOFT":w.shadowMapType===3&&(T="SHADOWMAP_TYPE_VSM"),T})(t),c=(function(w){let T="ENVMAP_TYPE_CUBE";if(w.envMap)switch(w.envMapMode){case Vr:case Wr:T="ENVMAP_TYPE_CUBE";break;case Co:T="ENVMAP_TYPE_CUBE_UV"}return T})(t),h=(function(w){let T="ENVMAP_MODE_REFLECTION";return w.envMap&&w.envMapMode===Wr&&(T="ENVMAP_MODE_REFRACTION"),T})(t),u=(function(w){let T="ENVMAP_BLENDING_NONE";if(w.envMap)switch(w.combine){case 0:T="ENVMAP_BLENDING_MULTIPLY";break;case 1:T="ENVMAP_BLENDING_MIX";break;case 2:T="ENVMAP_BLENDING_ADD"}return T})(t),p=(function(w){let T=w.envMapCubeUVHeight;if(T===null)return null;let O=Math.log2(T)-2,E=1/T;return{texelWidth:1/(3*Math.max(Math.pow(2,O),112)),texelHeight:E,maxMip:O}})(t),d=(function(w){return[w.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",w.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)})(t),m=(function(w){let T=[];for(let O in w){let E=w[O];E!==!1&&T.push("#define "+O+" "+E)}return T.join(`
`)})(s),_=r.createProgram(),f,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ss).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ss).join(`
`),g.length>0&&(g+=`
`)):(f=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Fe.tonemapping_pars_fragment:"",t.toneMapping!==0?G0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,H0("linearToOutputTexel",t.outputColorSpace),V0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),a=qc(a),a=Nd(a,t),a=Od(a,t),o=qc(o),o=Nd(o,t),o=Od(o,t),a=kd(a),o=kd(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=y+f+a,M=y+g+o,R=Dd(r,r.VERTEX_SHADER,x),A=Dd(r,r.FRAGMENT_SHADER,M);function C(w){if(n.debug.checkShaderErrors){let T=r.getProgramInfoLog(_).trim(),O=r.getShaderInfoLog(R).trim(),E=r.getShaderInfoLog(A).trim(),N=!0,F=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,R,A);else{let W=Ud(r,R,"vertex"),H=Ud(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+T+`
`+W+`
`+H)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):O!==""&&E!==""||(F=!1);F&&(w.diagnostics={runnable:N,programLog:T,vertexShader:{log:O,prefix:f},fragmentShader:{log:E,prefix:g}})}r.deleteShader(R),r.deleteShader(A),v=new Gr(r,_),b=(function(T,O){let E={},N=T.getProgramParameter(O,T.ACTIVE_ATTRIBUTES);for(let F=0;F<N;F++){let W=T.getActiveAttrib(O,F),H=W.name,J=1;W.type===T.FLOAT_MAT2&&(J=2),W.type===T.FLOAT_MAT3&&(J=3),W.type===T.FLOAT_MAT4&&(J=4),E[H]={type:W.type,location:T.getAttribLocation(O,H),locationSize:J}}return E})(r,_)}let v,b;r.attachShader(_,R),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_),this.getUniforms=function(){return v===void 0&&C(this),v},this.getAttributes=function(){return b===void 0&&C(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,37297)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}var Z0=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kc(e),t.set(e,i)),i}},Kc=class{constructor(e){this.id=Z0++,this.code=e,this.usedTimes=0}};function K0(n,e,t,i,r,s,a){let o=new Os,l=new Zc,c=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,y,x,M){let R=x.fog,A=M.geometry,C=f.isMeshStandardMaterial?x.environment:null,v=(f.isMeshStandardMaterial?t:e).get(f.envMap||C),b=v&&v.mapping===Co?v.image.height:null,S=m[f.type];f.precision!==null&&(d=r.getMaxPrecision(f.precision),d!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",d,"instead."));let w=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,T=w!==void 0?w.length:0,O,E,N,F,W=0;if(A.morphAttributes.position!==void 0&&(W=1),A.morphAttributes.normal!==void 0&&(W=2),A.morphAttributes.color!==void 0&&(W=3),S){let ms=$n[S];O=ms.vertexShader,E=ms.fragmentShader}else O=f.vertexShader,E=f.fragmentShader,l.update(f),N=l.getVertexShaderID(f),F=l.getFragmentShaderID(f);let H=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),oe=M.isInstancedMesh===!0,Z=M.isBatchedMesh===!0,ie=!!f.map,he=!!f.matcap,ve=!!v,ue=!!f.aoMap,L=!!f.lightMap,D=!!f.bumpMap,V=!!f.normalMap,G=!!f.displacementMap,k=!!f.emissiveMap,z=!!f.metalnessMap,I=!!f.roughnessMap,B=f.anisotropy>0,j=f.clearcoat>0,re=f.dispersion>0,X=f.iridescence>0,te=f.sheen>0,ne=f.transmission>0,ae=B&&!!f.anisotropyMap,fe=j&&!!f.clearcoatMap,me=j&&!!f.clearcoatNormalMap,xe=j&&!!f.clearcoatRoughnessMap,Pe=X&&!!f.iridescenceMap,Ze=X&&!!f.iridescenceThicknessMap,We=te&&!!f.sheenColorMap,Ee=te&&!!f.sheenRoughnessMap,Qe=!!f.specularMap,ct=!!f.specularColorMap,_t=!!f.specularIntensityMap,Me=ne&&!!f.transmissionMap,je=ne&&!!f.thicknessMap,at=!!f.gradientMap,yr=!!f.alphaMap,da=f.alphaTest>0,Cn=!!f.alphaHash,jn=!!f.extensions,Xi=0;f.toneMapped&&(H!==null&&H.isXRRenderTarget!==!0||(Xi=n.toneMapping));let $={shaderID:S,shaderType:f.type,shaderName:f.name,vertexShader:O,fragmentShader:E,defines:f.defines,customVertexShaderID:N,customFragmentShaderID:F,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:d,batching:Z,batchingColor:Z&&M._colorsTexture!==null,instancing:oe,instancingColor:oe&&M.instanceColor!==null,instancingMorph:oe&&M.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:is,alphaToCoverage:!!f.alphaToCoverage,map:ie,matcap:he,envMap:ve,envMapMode:ve&&v.mapping,envMapCubeUVHeight:b,aoMap:ue,lightMap:L,bumpMap:D,normalMap:V,displacementMap:p&&G,emissiveMap:k,normalMapObjectSpace:V&&f.normalMapType===1,normalMapTangentSpace:V&&f.normalMapType===0,metalnessMap:z,roughnessMap:I,anisotropy:B,anisotropyMap:ae,clearcoat:j,clearcoatMap:fe,clearcoatNormalMap:me,clearcoatRoughnessMap:xe,dispersion:re,iridescence:X,iridescenceMap:Pe,iridescenceThicknessMap:Ze,sheen:te,sheenColorMap:We,sheenRoughnessMap:Ee,specularMap:Qe,specularColorMap:ct,specularIntensityMap:_t,transmission:ne,transmissionMap:Me,thicknessMap:je,gradientMap:at,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:yr,alphaTest:da,alphaHash:Cn,combine:f.combine,mapUv:ie&&_(f.map.channel),aoMapUv:ue&&_(f.aoMap.channel),lightMapUv:L&&_(f.lightMap.channel),bumpMapUv:D&&_(f.bumpMap.channel),normalMapUv:V&&_(f.normalMap.channel),displacementMapUv:G&&_(f.displacementMap.channel),emissiveMapUv:k&&_(f.emissiveMap.channel),metalnessMapUv:z&&_(f.metalnessMap.channel),roughnessMapUv:I&&_(f.roughnessMap.channel),anisotropyMapUv:ae&&_(f.anisotropyMap.channel),clearcoatMapUv:fe&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:me&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:We&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&_(f.sheenRoughnessMap.channel),specularMapUv:Qe&&_(f.specularMap.channel),specularColorMapUv:ct&&_(f.specularColorMap.channel),specularIntensityMapUv:_t&&_(f.specularIntensityMap.channel),transmissionMapUv:Me&&_(f.transmissionMap.channel),thicknessMapUv:je&&_(f.thicknessMap.channel),alphaMapUv:yr&&_(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(V||B),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!A.attributes.uv&&(ie||yr),fog:!!R,useFog:f.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:J,skinning:M.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:W,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xi,decodeVideoTexture:ie&&f.map.isVideoTexture===!0&&Je.getTransfer(f.map.colorSpace)===rt,decodeVideoTextureEmissive:k&&f.emissiveMap.isVideoTexture===!0&&Je.getTransfer(f.emissiveMap.colorSpace)===rt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:jn&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jn&&f.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return $.vertexUv1s=c.has(1),$.vertexUv2s=c.has(2),$.vertexUv3s=c.has(3),c.clear(),$},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)g.push(y),g.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(g,f),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],y;if(g){let x=$n[g];y=km.clone(x.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,g){let y;for(let x=0,M=h.length;x<M;x++){let R=h[x];if(R.cacheKey===g){y=R,++y.usedTimes;break}}return y===void 0&&(y=new q0(n,g,f,s),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function J0(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Q0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Fd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zd(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,l,c,h,u){let p=n[e];return p===void 0?(p={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},n[e]=p):(p.id=a.id,p.object=a,p.geometry=o,p.material=l,p.groupOrder=c,p.renderOrder=a.renderOrder,p.z=h,p.group=u),e++,p}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,l,c,h,u){let p=s(a,o,l,c,h,u);l.transmission>0?i.push(p):l.transparent===!0?r.push(p):t.push(p)},unshift:function(a,o,l,c,h,u){let p=s(a,o,l,c,h,u);l.transmission>0?i.unshift(p):l.transparent===!0?r.unshift(p):t.unshift(p)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Q0),i.length>1&&i.sort(o||Fd),r.length>1&&r.sort(o||Fd)}}}function eg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new zd,n.set(e,[r])):t>=i.length?(r=new zd,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function tg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Re};break;case"SpotLight":t={position:new P,direction:new P,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new P,halfWidth:new P,halfHeight:new P}}return n[e.id]=t,t}}}var ng=0;function ig(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rg(n){let e=new tg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new P);let r=new P,s=new Le,a=new Le;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let u=0,p=0,d=0,m=0,_=0,f=0,g=0,y=0,x=0,M=0,R=0;o.sort(ig);for(let C=0,v=o.length;C<v;C++){let b=o[C],S=b.color,w=b.intensity,T=b.distance,O=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)l+=S.r*w,c+=S.g*w,h+=S.b*w;else if(b.isLightProbe){for(let E=0;E<9;E++)i.probe[E].addScaledVector(b.sh.coefficients[E],w);R++}else if(b.isDirectionalLight){let E=e.get(b);if(E.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let N=b.shadow,F=t.get(b);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,i.directionalShadow[u]=F,i.directionalShadowMap[u]=O,i.directionalShadowMatrix[u]=b.shadow.matrix,f++}i.directional[u]=E,u++}else if(b.isSpotLight){let E=e.get(b);E.position.setFromMatrixPosition(b.matrixWorld),E.color.copy(S).multiplyScalar(w),E.distance=T,E.coneCos=Math.cos(b.angle),E.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),E.decay=b.decay,i.spot[d]=E;let N=b.shadow;if(b.map&&(i.spotLightMap[x]=b.map,x++,N.updateMatrices(b),b.castShadow&&M++),i.spotLightMatrix[d]=N.matrix,b.castShadow){let F=t.get(b);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,i.spotShadow[d]=F,i.spotShadowMap[d]=O,y++}d++}else if(b.isRectAreaLight){let E=e.get(b);E.color.copy(S).multiplyScalar(w),E.halfWidth.set(.5*b.width,0,0),E.halfHeight.set(0,.5*b.height,0),i.rectArea[m]=E,m++}else if(b.isPointLight){let E=e.get(b);if(E.color.copy(b.color).multiplyScalar(b.intensity),E.distance=b.distance,E.decay=b.decay,b.castShadow){let N=b.shadow,F=t.get(b);F.shadowIntensity=N.intensity,F.shadowBias=N.bias,F.shadowNormalBias=N.normalBias,F.shadowRadius=N.radius,F.shadowMapSize=N.mapSize,F.shadowCameraNear=N.camera.near,F.shadowCameraFar=N.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=b.shadow.matrix,g++}i.point[p]=E,p++}else if(b.isHemisphereLight){let E=e.get(b);E.skyColor.copy(b.color).multiplyScalar(w),E.groundColor.copy(b.groundColor).multiplyScalar(w),i.hemi[_]=E,_++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let A=i.hash;A.directionalLength===u&&A.pointLength===p&&A.spotLength===d&&A.rectAreaLength===m&&A.hemiLength===_&&A.numDirectionalShadows===f&&A.numPointShadows===g&&A.numSpotShadows===y&&A.numSpotMaps===x&&A.numLightProbes===R||(i.directional.length=u,i.spot.length=d,i.rectArea.length=m,i.point.length=p,i.hemi.length=_,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=y+x-M,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,A.directionalLength=u,A.pointLength=p,A.spotLength=d,A.rectAreaLength=m,A.hemiLength=_,A.numDirectionalShadows=f,A.numPointShadows=g,A.numSpotShadows=y,A.numSpotMaps=x,A.numLightProbes=R,i.version=ng++)},setupView:function(o,l){let c=0,h=0,u=0,p=0,d=0,m=l.matrixWorldInverse;for(let _=0,f=o.length;_<f;_++){let g=o[_];if(g.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(g.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=i.hemi[d];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),d++}}},state:i}}function Hd(n){let e=new rg(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function sg(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new Hd(n),e.set(t,[s])):i>=r.length?(s=new Hd(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}var Jc=class extends vi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qc=class extends vi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ag(n,e,t){let i=new Zr,r=new ee,s=new ee,a=new tt,o=new Jc({depthPacking:3201}),l=new Qc,c={},h=t.maxTextureSize,u={[jf]:1,[Lh]:0,[Zs]:2},p=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new ot;m.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(m,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function y(A,C){let v=e.update(_);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mi(r.x,r.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,v,p,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,v,d,_,null)}function x(A,C,v,b){let S=null,w=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)S=w;else if(S=v.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let T=S.uuid,O=C.uuid,E=c[T];E===void 0&&(E={},c[T]=E);let N=E[O];N===void 0&&(N=S.clone(),E[O]=N,C.addEventListener("dispose",R)),S=N}return S.visible=C.visible,S.wireframe=C.wireframe,S.side=b===3?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0&&(n.properties.get(S).light=v),S}function M(A,C,v,b,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===3)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let T=e.update(A),O=A.material;if(Array.isArray(O)){let E=T.groups;for(let N=0,F=E.length;N<F;N++){let W=E[N],H=O[W.materialIndex];if(H&&H.visible){let J=x(A,H,b,S);A.onBeforeShadow(n,A,C,v,T,J,W),n.renderBufferDirect(v,null,T,J,A,W),A.onAfterShadow(n,A,C,v,T,J,W)}}}else if(O.visible){let E=x(A,O,b,S);A.onBeforeShadow(n,A,C,v,T,E,null),n.renderBufferDirect(v,null,T,E,A,null),A.onAfterShadow(n,A,C,v,T,E,null)}}let w=A.children;for(let T=0,O=w.length;T<O;T++)M(w[T],C,v,b,S)}function R(A){A.target.removeEventListener("dispose",R);for(let C in c){let v=c[C],b=A.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}this.render=function(A,C,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),T=n.state;T.setBlending(0),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let O=g!==3&&this.type===3,E=g===3&&this.type!==3;for(let N=0,F=A.length;N<F;N++){let W=A[N],H=W.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let J=H.getFrameExtents();if(r.multiply(J),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/J.x),r.x=s.x*J.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/J.y),r.y=s.y*J.y,H.mapSize.y=s.y)),H.map===null||O===!0||E===!0){let Z=this.type!==3?{minFilter:Bn,magFilter:Bn}:{};H.map!==null&&H.map.dispose(),H.map=new mi(r.x,r.y,Z),H.map.texture.name=W.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let oe=H.getViewportCount();for(let Z=0;Z<oe;Z++){let ie=H.getViewport(Z);a.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),T.viewport(a),H.updateMatrices(W,Z),i=H.getFrustum(),M(C,v,H.camera,W,this.type)}H.isPointLightShadow!==!0&&this.type===3&&y(H,v),H.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(b,S,w)}}var og={[om]:1,[cm]:6,[um]:7,[hm]:5,[lm]:0,[pm]:2,[fm]:4,[dm]:3};function lg(n,e){let t=new function(){let I=!1,B=new tt,j=null,re=new tt(0,0,0,0);return{setMask:function(X){j===X||I||(n.colorMask(X,X,X,X),j=X)},setLocked:function(X){I=X},setClear:function(X,te,ne,ae,fe){fe===!0&&(X*=ae,te*=ae,ne*=ae),B.set(X,te,ne,ae),re.equals(B)===!1&&(n.clearColor(X,te,ne,ae),re.copy(B))},reset:function(){I=!1,j=null,re.set(-1,0,0,0)}}},i=new function(){let I=!1,B=!1,j=null,re=null,X=null;return{setReversed:function(te){if(B!==te){let ne=e.get("EXT_clip_control");B?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT);let ae=X;X=null,this.setClear(ae)}B=te},getReversed:function(){return B},setTest:function(te){te?ve(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(te){j===te||I||(n.depthMask(te),j=te)},setFunc:function(te){if(B&&(te=og[te]),re!==te){switch(te){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}re=te}},setLocked:function(te){I=te},setClear:function(te){X!==te&&(B&&(te=1-te),n.clearDepth(te),X=te)},reset:function(){I=!1,j=null,re=null,X=null,B=!1}}},r=new function(){let I=!1,B=null,j=null,re=null,X=null,te=null,ne=null,ae=null,fe=null;return{setTest:function(me){I||(me?ve(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(me){B===me||I||(n.stencilMask(me),B=me)},setFunc:function(me,xe,Pe){j===me&&re===xe&&X===Pe||(n.stencilFunc(me,xe,Pe),j=me,re=xe,X=Pe)},setOp:function(me,xe,Pe){te===me&&ne===xe&&ae===Pe||(n.stencilOp(me,xe,Pe),te=me,ne=xe,ae=Pe)},setLocked:function(me){I=me},setClear:function(me){fe!==me&&(n.clearStencil(me),fe=me)},reset:function(){I=!1,B=null,j=null,re=null,X=null,te=null,ne=null,ae=null,fe=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,m=null,_=null,f=null,g=null,y=null,x=null,M=new Re(0,0,0),R=0,A=!1,C=null,v=null,b=null,S=null,w=null,T=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,E=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(E=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=E>=1):N.indexOf("OpenGL ES")!==-1&&(E=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=E>=2);let F=null,W={},H=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),oe=new tt().fromArray(H),Z=new tt().fromArray(J);function ie(I,B,j,re){let X=new Uint8Array(4),te=n.createTexture();n.bindTexture(I,te),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<j;ne++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,X):n.texImage2D(B+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,X);return te}let he={};function ve(I){o[I]!==!0&&(n.enable(I),o[I]=!0)}function ue(I){o[I]!==!1&&(n.disable(I),o[I]=!1)}he[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ve(n.DEPTH_TEST),i.setFunc(3),G(!1),k(1),ve(n.CULL_FACE),V(0);let L={[Mn]:n.FUNC_ADD,[Yf]:n.FUNC_SUBTRACT,[$f]:n.FUNC_REVERSE_SUBTRACT};L[103]=n.MIN,L[104]=n.MAX;let D={[qf]:n.ZERO,[ti]:n.ONE,[Zf]:n.SRC_COLOR,[oc]:n.SRC_ALPHA,[nm]:n.SRC_ALPHA_SATURATE,[em]:n.DST_COLOR,[Jf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[lc]:n.ONE_MINUS_SRC_ALPHA,[tm]:n.ONE_MINUS_DST_COLOR,[Qf]:n.ONE_MINUS_DST_ALPHA,[im]:n.CONSTANT_COLOR,[rm]:n.ONE_MINUS_CONSTANT_COLOR,[sm]:n.CONSTANT_ALPHA,[am]:n.ONE_MINUS_CONSTANT_ALPHA};function V(I,B,j,re,X,te,ne,ae,fe,me){if(I!==0){if(p===!1&&(ve(n.BLEND),p=!0),I===5)X=X||B,te=te||j,ne=ne||re,B===m&&X===g||(n.blendEquationSeparate(L[B],L[X]),m=B,g=X),j===_&&re===f&&te===y&&ne===x||(n.blendFuncSeparate(D[j],D[re],D[te],D[ne]),_=j,f=re,y=te,x=ne),ae.equals(M)!==!1&&fe===R||(n.blendColor(ae.r,ae.g,ae.b,fe),M.copy(ae),R=fe),d=I,A=!1;else if(I!==d||me!==A){if(m===Mn&&g===Mn||(n.blendEquation(n.FUNC_ADD),m=Mn,g=Mn),me)switch(I){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I)}else switch(I){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I)}_=null,f=null,y=null,x=null,M.set(0,0,0),R=0,d=I,A=me}}else p===!0&&(ue(n.BLEND),p=!1)}function G(I){C!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),C=I)}function k(I){I!==0?(ve(n.CULL_FACE),I!==v&&(I===1?n.cullFace(n.BACK):I===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),v=I}function z(I,B,j){I?(ve(n.POLYGON_OFFSET_FILL),S===B&&w===j||(n.polygonOffset(B,j),S=B,w=j)):ue(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ve,disable:ue,bindFramebuffer:function(I,B){return l[I]!==B&&(n.bindFramebuffer(I,B),l[I]=B,I===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=B),I===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=B),!0)},drawBuffers:function(I,B){let j=h,re=!1;if(I){j=c.get(B),j===void 0&&(j=[],c.set(B,j));let X=I.textures;if(j.length!==X.length||j[0]!==n.COLOR_ATTACHMENT0){for(let te=0,ne=X.length;te<ne;te++)j[te]=n.COLOR_ATTACHMENT0+te;j.length=X.length,re=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,re=!0);re&&n.drawBuffers(j)},useProgram:function(I){return u!==I&&(n.useProgram(I),u=I,!0)},setBlending:V,setMaterial:function(I,B){I.side===2?ue(n.CULL_FACE):ve(n.CULL_FACE);let j=I.side===1;B&&(j=!j),G(j),I.blending===1&&I.transparent===!1?V(0):V(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),i.setFunc(I.depthFunc),i.setTest(I.depthTest),i.setMask(I.depthWrite),t.setMask(I.colorWrite);let re=I.stencilWrite;r.setTest(re),re&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),z(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:G,setCullFace:k,setLineWidth:function(I){I!==b&&(O&&n.lineWidth(I),b=I)},setPolygonOffset:z,setScissorTest:function(I){I?ve(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=n.TEXTURE0+T-1),F!==I&&(n.activeTexture(I),F=I)},bindTexture:function(I,B,j){j===void 0&&(j=F===null?n.TEXTURE0+T-1:F);let re=W[j];re===void 0&&(re={type:void 0,texture:void 0},W[j]=re),re.type===I&&re.texture===B||(F!==j&&(n.activeTexture(j),F=j),n.bindTexture(I,B||he[I]),re.type=I,re.texture=B)},unbindTexture:function(){let I=W[F];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},updateUBOMapping:function(I,B){let j=a.get(B);j===void 0&&(j=new WeakMap,a.set(B,j));let re=j.get(I);re===void 0&&(re=n.getUniformBlockIndex(B,I.name),j.set(I,re))},uniformBlockBinding:function(I,B){let j=a.get(B).get(I);s.get(B)!==j&&(n.uniformBlockBinding(B,j,I.__bindingPointIndex),s.set(B,j))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}},scissor:function(I){oe.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),oe.copy(I))},viewport:function(I){Z.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Z.copy(I))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},F=null,W={},l={},c=new WeakMap,h=[],u=null,p=!1,d=null,m=null,_=null,f=null,g=null,y=null,x=null,M=new Re(0,0,0),R=0,A=!1,C=null,v=null,b=null,S=null,w=null,oe.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Gd(n,e,t,i){let r=(function(s){switch(s){case Ni:case op:return{byteLength:1,components:1};case Us:case lp:case Ks:return{byteLength:2,components:1};case Oh:case kh:return{byteLength:2,components:4};case rr:case Nh:case di:return{byteLength:4,components:1};case cp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case hp:case dp:return n*e;case pp:return n*e*2;case fp:case Bh:return n*e/r.components*r.byteLength;case mp:case Fh:return n*e*2/r.components*r.byteLength;case up:return n*e*3/r.components*r.byteLength;case qn:case zh:return n*e*4/r.components*r.byteLength;case $a:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Za:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:case mc:return Math.max(n,16)*Math.max(e,8)/4;case dc:case fc:return Math.max(n,8)*Math.max(e,8)/2;case gc:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ja:case Lc:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gp:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Oc:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cg(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,D){return d?new OffscreenCanvas(L,D):to("canvas")}function _(L,D,V){let G=1,k=ue(L);if((k.width>V||k.height>V)&&(G=V/Math.max(k.width,k.height)),G<1){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let z=Math.floor(G*k.width),I=Math.floor(G*k.height);u===void 0&&(u=m(z,I));let B=D?m(z,I):u;return B.width=z,B.height=I,B.getContext("2d").drawImage(L,0,0,z,I),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+z+"x"+I+")."),B}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),L}return L}function f(L){return L.generateMipmaps}function g(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,D,V,G,k=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let z=D;if(D===n.RED&&(V===n.FLOAT&&(z=n.R32F),V===n.HALF_FLOAT&&(z=n.R16F),V===n.UNSIGNED_BYTE&&(z=n.R8)),D===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(z=n.R8UI),V===n.UNSIGNED_SHORT&&(z=n.R16UI),V===n.UNSIGNED_INT&&(z=n.R32UI),V===n.BYTE&&(z=n.R8I),V===n.SHORT&&(z=n.R16I),V===n.INT&&(z=n.R32I)),D===n.RG&&(V===n.FLOAT&&(z=n.RG32F),V===n.HALF_FLOAT&&(z=n.RG16F),V===n.UNSIGNED_BYTE&&(z=n.RG8)),D===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(z=n.RG8UI),V===n.UNSIGNED_SHORT&&(z=n.RG16UI),V===n.UNSIGNED_INT&&(z=n.RG32UI),V===n.BYTE&&(z=n.RG8I),V===n.SHORT&&(z=n.RG16I),V===n.INT&&(z=n.RG32I)),D===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(z=n.RGB16UI),V===n.UNSIGNED_INT&&(z=n.RGB32UI),V===n.BYTE&&(z=n.RGB8I),V===n.SHORT&&(z=n.RGB16I),V===n.INT&&(z=n.RGB32I)),D===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),V===n.UNSIGNED_INT&&(z=n.RGBA32UI),V===n.BYTE&&(z=n.RGBA8I),V===n.SHORT&&(z=n.RGBA16I),V===n.INT&&(z=n.RGBA32I)),D===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),D===n.RGBA){let I=k?Po:Je.getTransfer(G);V===n.FLOAT&&(z=n.RGBA32F),V===n.HALF_FLOAT&&(z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(z=I===rt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return z!==n.R16F&&z!==n.R32F&&z!==n.RG16F&&z!==n.RG32F&&z!==n.RGBA16F&&z!==n.RGBA32F||e.get("EXT_color_buffer_float"),z}function M(L,D){let V;return L?D===null||D===rr||D===Xr?V=n.DEPTH24_STENCIL8:D===di?V=n.DEPTH32F_STENCIL8:D===Us&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===rr||D===Xr?V=n.DEPTH_COMPONENT24:D===di?V=n.DEPTH_COMPONENT32F:D===Us&&(V=n.DEPTH_COMPONENT16),V}function R(L,D){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==Bn&&L.minFilter!==ui?Math.log2(Math.max(D.width,D.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?D.mipmaps.length:1}function A(L){let D=L.target;D.removeEventListener("dispose",A),(function(V){let G=i.get(V);if(G.__webglInit===void 0)return;let k=V.source,z=p.get(k);if(z){let I=z[G.__cacheKey];I.usedTimes--,I.usedTimes===0&&v(V),Object.keys(z).length===0&&p.delete(k)}i.remove(V)})(D),D.isVideoTexture&&h.delete(D)}function C(L){let D=L.target;D.removeEventListener("dispose",C),(function(V){let G=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(G.__webglFramebuffer[z]))for(let I=0;I<G.__webglFramebuffer[z].length;I++)n.deleteFramebuffer(G.__webglFramebuffer[z][I]);else n.deleteFramebuffer(G.__webglFramebuffer[z]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[z])}else{if(Array.isArray(G.__webglFramebuffer))for(let z=0;z<G.__webglFramebuffer.length;z++)n.deleteFramebuffer(G.__webglFramebuffer[z]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let z=0;z<G.__webglColorRenderbuffer.length;z++)G.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[z]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let k=V.textures;for(let z=0,I=k.length;z<I;z++){let B=i.get(k[z]);B.__webglTexture&&(n.deleteTexture(B.__webglTexture),a.memory.textures--),i.remove(k[z])}i.remove(V)})(D)}function v(L){let D=i.get(L);n.deleteTexture(D.__webglTexture);let V=L.source;delete p.get(V)[D.__cacheKey],a.memory.textures--}let b=0;function S(L,D){let V=i.get(L);if(L.isVideoTexture&&(function(G){let k=a.render.frame;h.get(G)!==k&&(h.set(G,k),G.update())})(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){let G=L.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(G.complete!==!1)return void F(V,L,D);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+D)}let w={[pn]:n.REPEAT,[Ls]:n.CLAMP_TO_EDGE,[uc]:n.MIRRORED_REPEAT},T={[Bn]:n.NEAREST,[mm]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[Br]:n.LINEAR_MIPMAP_LINEAR},O={[gm]:n.NEVER,[Sm]:n.ALWAYS,[vm]:n.LESS,[_m]:n.LEQUAL,[ym]:n.EQUAL,[bm]:n.GEQUAL,[xm]:n.GREATER,[Mm]:n.NOTEQUAL};function E(L,D){if(D.type!==di||e.has("OES_texture_float_linear")!==!1||D.magFilter!==ui&&D.magFilter!==wl&&D.magFilter!==ma&&D.magFilter!==Br&&D.minFilter!==ui&&D.minFilter!==wl&&D.minFilter!==ma&&D.minFilter!==Br||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,w[D.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,w[D.wrapT]),L!==n.TEXTURE_3D&&L!==n.TEXTURE_2D_ARRAY||n.texParameteri(L,n.TEXTURE_WRAP_R,w[D.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,T[D.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,T[D.minFilter]),D.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,O[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Bn||D.minFilter!==ma&&D.minFilter!==Br||D.type===di&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function N(L,D){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,D.addEventListener("dispose",A));let G=D.source,k=p.get(G);k===void 0&&(k={},p.set(G,k));let z=(function(I){let B=[];return B.push(I.wrapS),B.push(I.wrapT),B.push(I.wrapR||0),B.push(I.magFilter),B.push(I.minFilter),B.push(I.anisotropy),B.push(I.internalFormat),B.push(I.format),B.push(I.type),B.push(I.generateMipmaps),B.push(I.premultiplyAlpha),B.push(I.flipY),B.push(I.unpackAlignment),B.push(I.colorSpace),B.join()})(D);if(z!==L.__cacheKey){k[z]===void 0&&(k[z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),k[z].usedTimes++;let I=k[L.__cacheKey];I!==void 0&&(k[L.__cacheKey].usedTimes--,I.usedTimes===0&&v(D)),L.__cacheKey=z,L.__webglTexture=k[z].texture}return V}function F(L,D,V){let G=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(G=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(G=n.TEXTURE_3D);let k=N(L,D),z=D.source;t.bindTexture(G,L.__webglTexture,n.TEXTURE0+V);let I=i.get(z);if(z.version!==I.__version||k===!0){t.activeTexture(n.TEXTURE0+V);let B=Je.getPrimaries(Je.workingColorSpace),j=D.colorSpace===kr?null:Je.getPrimaries(D.colorSpace),re=D.colorSpace===kr||B===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let X=_(D.image,!1,r.maxTextureSize);X=ve(D,X);let te=s.convert(D.format,D.colorSpace),ne=s.convert(D.type),ae,fe=x(D.internalFormat,te,ne,D.colorSpace,D.isVideoTexture);E(G,D);let me=D.mipmaps,xe=D.isVideoTexture!==!0,Pe=I.__version===void 0||k===!0,Ze=z.dataReady,We=R(D,X);if(D.isDepthTexture)fe=M(D.format===jr,D.type),Pe&&(xe?t.texStorage2D(n.TEXTURE_2D,1,fe,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,fe,X.width,X.height,0,te,ne,null));else if(D.isDataTexture)if(me.length>0){xe&&Pe&&t.texStorage2D(n.TEXTURE_2D,We,fe,me[0].width,me[0].height);for(let Ee=0,Qe=me.length;Ee<Qe;Ee++)ae=me[Ee],xe?Ze&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,ae.width,ae.height,te,ne,ae.data):t.texImage2D(n.TEXTURE_2D,Ee,fe,ae.width,ae.height,0,te,ne,ae.data);D.generateMipmaps=!1}else xe?(Pe&&t.texStorage2D(n.TEXTURE_2D,We,fe,X.width,X.height),Ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,X.width,X.height,te,ne,X.data)):t.texImage2D(n.TEXTURE_2D,0,fe,X.width,X.height,0,te,ne,X.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){xe&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,fe,me[0].width,me[0].height,X.depth);for(let Ee=0,Qe=me.length;Ee<Qe;Ee++)if(ae=me[Ee],D.format!==qn)if(te!==null)if(xe){if(Ze)if(D.layerUpdates.size>0){let ct=Gd(ae.width,ae.height,D.format,D.type);for(let _t of D.layerUpdates){let Me=ae.data.subarray(_t*ct/ae.data.BYTES_PER_ELEMENT,(_t+1)*ct/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,_t,ae.width,ae.height,1,te,Me)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,ae.width,ae.height,X.depth,te,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,fe,ae.width,ae.height,X.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,ae.width,ae.height,X.depth,te,ne,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,fe,ae.width,ae.height,X.depth,0,te,ne,ae.data)}else{xe&&Pe&&t.texStorage2D(n.TEXTURE_2D,We,fe,me[0].width,me[0].height);for(let Ee=0,Qe=me.length;Ee<Qe;Ee++)ae=me[Ee],D.format!==qn?te!==null?xe?Ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,ae.width,ae.height,te,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,fe,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ze&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,ae.width,ae.height,te,ne,ae.data):t.texImage2D(n.TEXTURE_2D,Ee,fe,ae.width,ae.height,0,te,ne,ae.data)}else if(D.isDataArrayTexture)if(xe){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,fe,X.width,X.height,X.depth),Ze)if(D.layerUpdates.size>0){let Ee=Gd(X.width,X.height,D.format,D.type);for(let Qe of D.layerUpdates){let ct=X.data.subarray(Qe*Ee/X.data.BYTES_PER_ELEMENT,(Qe+1)*Ee/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,X.width,X.height,1,te,ne,ct)}D.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,te,ne,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,fe,X.width,X.height,X.depth,0,te,ne,X.data);else if(D.isData3DTexture)xe?(Pe&&t.texStorage3D(n.TEXTURE_3D,We,fe,X.width,X.height,X.depth),Ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,te,ne,X.data)):t.texImage3D(n.TEXTURE_3D,0,fe,X.width,X.height,X.depth,0,te,ne,X.data);else if(D.isFramebufferTexture){if(Pe)if(xe)t.texStorage2D(n.TEXTURE_2D,We,fe,X.width,X.height);else{let Ee=X.width,Qe=X.height;for(let ct=0;ct<We;ct++)t.texImage2D(n.TEXTURE_2D,ct,fe,Ee,Qe,0,te,ne,null),Ee>>=1,Qe>>=1}}else if(me.length>0){if(xe&&Pe){let Ee=ue(me[0]);t.texStorage2D(n.TEXTURE_2D,We,fe,Ee.width,Ee.height)}for(let Ee=0,Qe=me.length;Ee<Qe;Ee++)ae=me[Ee],xe?Ze&&t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,te,ne,ae):t.texImage2D(n.TEXTURE_2D,Ee,fe,te,ne,ae);D.generateMipmaps=!1}else if(xe){if(Pe){let Ee=ue(X);t.texStorage2D(n.TEXTURE_2D,We,fe,Ee.width,Ee.height)}Ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te,ne,X)}else t.texImage2D(n.TEXTURE_2D,0,fe,te,ne,X);f(D)&&g(G),I.__version=z.version,D.onUpdate&&D.onUpdate(D)}L.__version=D.version}function W(L,D,V,G,k,z){let I=s.convert(V.format,V.colorSpace),B=s.convert(V.type),j=x(V.internalFormat,I,B,V.colorSpace),re=i.get(D),X=i.get(V);if(X.__renderTarget=D,!re.__hasExternalTextures){let te=Math.max(1,D.width>>z),ne=Math.max(1,D.height>>z);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?t.texImage3D(k,z,j,te,ne,D.depth,0,I,B,null):t.texImage2D(k,z,j,te,ne,0,I,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),he(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,G,k,X.__webglTexture,0,ie(D)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,G,k,X.__webglTexture,z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function H(L,D,V){if(n.bindRenderbuffer(n.RENDERBUFFER,L),D.depthBuffer){let G=D.depthTexture,k=G&&G.isDepthTexture?G.type:null,z=M(D.stencilBuffer,k),I=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=ie(D);he(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B,z,D.width,D.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,B,z,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,z,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,I,n.RENDERBUFFER,L)}else{let G=D.textures;for(let k=0;k<G.length;k++){let z=G[k],I=s.convert(z.format,z.colorSpace),B=s.convert(z.type),j=x(z.internalFormat,I,B,z.colorSpace),re=ie(D);V&&he(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,j,D.width,D.height):he(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,j,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,j,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(L){let D=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==L.depthTexture){let G=L.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),G){let k=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,G.removeEventListener("dispose",k)};G.addEventListener("dispose",k),D.__depthDisposeCallback=k}D.__boundDepthTexture=G}if(L.depthTexture&&!D.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");(function(G,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,G),!k.depthTexture||!k.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(k.depthTexture);z.__renderTarget=k,z.__webglTexture&&k.depthTexture.image.width===k.width&&k.depthTexture.image.height===k.height||(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),S(k.depthTexture,0);let I=z.__webglTexture,B=ie(k);if(k.depthTexture.format===Ns)he(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,I,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,I,0);else{if(k.depthTexture.format!==jr)throw new Error("Unknown depthTexture format");he(k)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,I,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,I,0)}})(D.__webglFramebuffer,L)}else if(V){D.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[G]),D.__webglDepthbuffer[G]===void 0)D.__webglDepthbuffer[G]=n.createRenderbuffer(),H(D.__webglDepthbuffer[G],L,!1);else{let k=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=D.__webglDepthbuffer[G];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),H(D.__webglDepthbuffer,L,!1);else{let G=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,k)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let oe=[],Z=[];function ie(L){return Math.min(r.maxSamples,L.samples)}function he(L){let D=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ve(L,D){let V=L.colorSpace,G=L.format,k=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==is&&V!==kr&&(Je.getTransfer(V)===rt?G===qn&&k===Ni||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),D}function ue(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=function(){let L=b;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),b+=1,L},this.resetTextureUnits=function(){b=0},this.setTexture2D=S,this.setTexture2DArray=function(L,D){let V=i.get(L);L.version>0&&V.__version!==L.version?F(V,L,D):t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+D)},this.setTexture3D=function(L,D){let V=i.get(L);L.version>0&&V.__version!==L.version?F(V,L,D):t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+D)},this.setTextureCube=function(L,D){let V=i.get(L);L.version>0&&V.__version!==L.version?(function(G,k,z){if(k.image.length!==6)return;let I=N(G,k),B=k.source;t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+z);let j=i.get(B);if(B.version!==j.__version||I===!0){t.activeTexture(n.TEXTURE0+z);let re=Je.getPrimaries(Je.workingColorSpace),X=k.colorSpace===kr?null:Je.getPrimaries(k.colorSpace),te=k.colorSpace===kr||re===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ne=k.isCompressedTexture||k.image[0].isCompressedTexture,ae=k.image[0]&&k.image[0].isDataTexture,fe=[];for(let Me=0;Me<6;Me++)fe[Me]=ne||ae?ae?k.image[Me].image:k.image[Me]:_(k.image[Me],!0,r.maxCubemapSize),fe[Me]=ve(k,fe[Me]);let me=fe[0],xe=s.convert(k.format,k.colorSpace),Pe=s.convert(k.type),Ze=x(k.internalFormat,xe,Pe,k.colorSpace),We=k.isVideoTexture!==!0,Ee=j.__version===void 0||I===!0,Qe=B.dataReady,ct,_t=R(k,me);if(E(n.TEXTURE_CUBE_MAP,k),ne){We&&Ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Ze,me.width,me.height);for(let Me=0;Me<6;Me++){ct=fe[Me].mipmaps;for(let je=0;je<ct.length;je++){let at=ct[je];k.format!==qn?xe!==null?We?Qe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,0,0,at.width,at.height,xe,at.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,Ze,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,0,0,at.width,at.height,xe,Pe,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je,Ze,at.width,at.height,0,xe,Pe,at.data)}}}else{if(ct=k.mipmaps,We&&Ee){ct.length>0&&_t++;let Me=ue(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Ze,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(ae){We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,fe[Me].width,fe[Me].height,xe,Pe,fe[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ze,fe[Me].width,fe[Me].height,0,xe,Pe,fe[Me].data);for(let je=0;je<ct.length;je++){let at=ct[je].image[Me].image;We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,0,0,at.width,at.height,xe,Pe,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,Ze,at.width,at.height,0,xe,Pe,at.data)}}else{We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,xe,Pe,fe[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Ze,xe,Pe,fe[Me]);for(let je=0;je<ct.length;je++){let at=ct[je];We?Qe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,0,0,xe,Pe,at.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je+1,Ze,xe,Pe,at.image[Me])}}}f(k)&&g(n.TEXTURE_CUBE_MAP),j.__version=B.version,k.onUpdate&&k.onUpdate(k)}G.__version=k.version})(V,L,D):t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+D)},this.rebindTextures=function(L,D,V){let G=i.get(L);D!==void 0&&W(G.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&J(L)},this.setupRenderTarget=function(L){let D=L.texture,V=i.get(L),G=i.get(D);L.addEventListener("dispose",C);let k=L.textures,z=L.isWebGLCubeRenderTarget===!0,I=k.length>1;if(I||(G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture()),G.__version=D.version,a.memory.textures++),z){V.__webglFramebuffer=[];for(let B=0;B<6;B++)if(D.mipmaps&&D.mipmaps.length>0){V.__webglFramebuffer[B]=[];for(let j=0;j<D.mipmaps.length;j++)V.__webglFramebuffer[B][j]=n.createFramebuffer()}else V.__webglFramebuffer[B]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){V.__webglFramebuffer=[];for(let B=0;B<D.mipmaps.length;B++)V.__webglFramebuffer[B]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(I)for(let B=0,j=k.length;B<j;B++){let re=i.get(k[B]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&he(L)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let B=0;B<k.length;B++){let j=k[B];V.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[B]);let re=s.convert(j.format,j.colorSpace),X=s.convert(j.type),te=x(j.internalFormat,re,X,j.colorSpace,L.isXRRenderTarget===!0),ne=ie(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,te,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,V.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),H(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture),E(n.TEXTURE_CUBE_MAP,D);for(let B=0;B<6;B++)if(D.mipmaps&&D.mipmaps.length>0)for(let j=0;j<D.mipmaps.length;j++)W(V.__webglFramebuffer[B][j],L,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,j);else W(V.__webglFramebuffer[B],L,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);f(D)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(I){for(let B=0,j=k.length;B<j;B++){let re=k[B],X=i.get(re);t.bindTexture(n.TEXTURE_2D,X.__webglTexture),E(n.TEXTURE_2D,re),W(V.__webglFramebuffer,L,re,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,0),f(re)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,G.__webglTexture),E(B,D),D.mipmaps&&D.mipmaps.length>0)for(let j=0;j<D.mipmaps.length;j++)W(V.__webglFramebuffer[j],L,D,n.COLOR_ATTACHMENT0,B,j);else W(V.__webglFramebuffer,L,D,n.COLOR_ATTACHMENT0,B,0);f(D)&&g(B),t.unbindTexture()}L.depthBuffer&&J(L)},this.updateRenderTargetMipmap=function(L){let D=L.textures;for(let V=0,G=D.length;V<G;V++){let k=D[V];if(f(k)){let z=y(L),I=i.get(k).__webglTexture;t.bindTexture(z,I),g(z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(L.samples>0){if(he(L)===!1){let D=L.textures,V=L.width,G=L.height,k=n.COLOR_BUFFER_BIT,z=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=i.get(L),B=D.length>1;if(B)for(let j=0;j<D.length;j++)t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,I.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglFramebuffer);for(let j=0;j<D.length;j++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,I.__webglColorRenderbuffer[j]);let re=i.get(D[j]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,V,G,0,0,V,G,k,n.NEAREST),l===!0&&(oe.length=0,Z.length=0,oe.push(n.COLOR_ATTACHMENT0+j),L.depthBuffer&&L.resolveDepthBuffer===!1&&(oe.push(z),Z.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let j=0;j<D.length;j++){t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,I.__webglColorRenderbuffer[j]);let re=i.get(D[j]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,I.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let D=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}},this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=W,this.useMultisampledRTT=he}function hg(n,e){return{convert:function(t,i=""){let r,s=Je.getTransfer(i);if(t===Ni)return n.UNSIGNED_BYTE;if(t===Oh)return n.UNSIGNED_SHORT_4_4_4_4;if(t===kh)return n.UNSIGNED_SHORT_5_5_5_1;if(t===cp)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===op)return n.BYTE;if(t===lp)return n.SHORT;if(t===Us)return n.UNSIGNED_SHORT;if(t===Nh)return n.INT;if(t===rr)return n.UNSIGNED_INT;if(t===di)return n.FLOAT;if(t===Ks)return n.HALF_FLOAT;if(t===hp)return n.ALPHA;if(t===up)return n.RGB;if(t===qn)return n.RGBA;if(t===dp)return n.LUMINANCE;if(t===pp)return n.LUMINANCE_ALPHA;if(t===Ns)return n.DEPTH_COMPONENT;if(t===jr)return n.DEPTH_STENCIL;if(t===fp)return n.RED;if(t===Bh)return n.RED_INTEGER;if(t===mp)return n.RG;if(t===Fh)return n.RG_INTEGER;if(t===zh)return n.RGBA_INTEGER;if(t===$a||t===qa||t===Za||t===Ka)if(s===rt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===dc||t===pc||t===fc||t===mc){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===gc||t===vc||t===yc){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===gc||t===vc)return s===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===yc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===_c||t===xc||t===Mc||t===bc||t===Sc||t===Ec||t===wc||t===Tc||t===Ac||t===Rc||t===Cc||t===Pc||t===Ic||t===Dc){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===_c)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===xc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Mc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===bc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Sc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Ec)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===wc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Tc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ac)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Rc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Cc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Pc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ic)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Dc)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ja||t===Lc||t===Uc){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===Ja)return s===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===gp||t===Nc||t===Oc||t===kc){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Xr?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}var eh=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Et=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,i),g=this._getHandJoint(c,_);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new nn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new rn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends fi{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,m=null,_=new th,f=t.getContextAttributes(),g=null,y=null,x=[],M=[],R=new ee,A=null,C=new Pt;C.viewport=new tt;let v=new Pt;v.viewport=new tt;let b=[C,v],S=new eh,w=null,T=null;function O(Z){let ie=M.indexOf(Z.inputSource);if(ie===-1)return;let he=x[ie];he!==void 0&&(he.update(Z.inputSource,Z.frame,c||a),he.dispatchEvent({type:Z.type,data:Z.inputSource}))}function E(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",E),r.removeEventListener("inputsourceschange",N);for(let Z=0;Z<x.length;Z++){let ie=M[Z];ie!==null&&(M[Z]=null,x[Z].disconnect(ie))}w=null,T=null,_.reset(),e.setRenderTarget(g),d=null,p=null,u=null,r=null,y=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}function N(Z){for(let ie=0;ie<Z.removed.length;ie++){let he=Z.removed[ie],ve=M.indexOf(he);ve>=0&&(M[ve]=null,x[ve].disconnect(he))}for(let ie=0;ie<Z.added.length;ie++){let he=Z.added[ie],ve=M.indexOf(he);if(ve===-1){for(let L=0;L<x.length;L++){if(L>=M.length){M.push(he),ve=L;break}if(M[L]===null){M[L]=he,ve=L;break}}if(ve===-1)break}let ue=x[ve];ue&&ue.connect(he)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=x[Z];return ie===void 0&&(ie=new Ps,x[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=x[Z];return ie===void 0&&(ie=new Ps,x[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=x[Z];return ie===void 0&&(ie=new Ps,x[Z]=ie),ie.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",E),r.addEventListener("inputsourceschange",N),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){let ie={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new mi(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ie=null,he=null,ve=null;f.depth&&(ve=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=f.stencil?jr:Ns,he=f.stencil?Xr:rr);let ue={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=new XRWebGLBinding(r,t),p=u.createProjectionLayer(ue),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new mi(p.textureWidth,p.textureHeight,{format:qn,type:Ni,depthTexture:new lo(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};let F=new P,W=new P;function H(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ie=Z.near,he=Z.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(he=_.depthFar)),S.near=v.near=C.near=ie,S.far=v.far=C.far=he,w===S.near&&T===S.far||(r.updateRenderState({depthNear:S.near,depthFar:S.far}),w=S.near,T=S.far),C.layers.mask=2|Z.layers.mask,v.layers.mask=4|Z.layers.mask,S.layers.mask=C.layers.mask|v.layers.mask;let ve=Z.parent,ue=S.cameras;H(S,ve);for(let L=0;L<ue.length;L++)H(ue[L],ve);ue.length===2?(function(L,D,V){F.setFromMatrixPosition(D.matrixWorld),W.setFromMatrixPosition(V.matrixWorld);let G=F.distanceTo(W),k=D.projectionMatrix.elements,z=V.projectionMatrix.elements,I=k[14]/(k[10]-1),B=k[14]/(k[10]+1),j=(k[9]+1)/k[5],re=(k[9]-1)/k[5],X=(k[8]-1)/k[0],te=(z[8]+1)/z[0],ne=I*X,ae=I*te,fe=G/(-X+te),me=fe*-X;if(D.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(me),L.translateZ(fe),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),k[10]===-1)L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let xe=I+fe,Pe=B+fe,Ze=ne-me,We=ae+(G-me),Ee=j*B/Pe*xe,Qe=re*B/Pe*xe;L.projectionMatrix.makePerspective(Ze,We,Ee,Qe,xe,Pe),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}})(S,C,v):S.projectionMatrix.copy(C.projectionMatrix),(function(L,D,V){V===null?L.matrix.copy(D.matrixWorld):(L.matrix.copy(V.matrixWorld),L.matrix.invert(),L.matrix.multiply(D.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=2*$r*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)})(Z,S,ve)},this.getCamera=function(){return S},this.getFoveation=function(){if(p!==null||d!==null)return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let J=null,oe=new xp;oe.setAnimationLoop((function(Z,ie){if(h=ie.getViewerPose(c||a),m=ie,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ve=!1;he.length!==S.cameras.length&&(S.cameras.length=0,ve=!0);for(let L=0;L<he.length;L++){let D=he[L],V=null;if(d!==null)V=d.getViewport(D);else{let k=u.getViewSubImage(p,D);V=k.viewport,L===0&&(e.setRenderTargetTextures(y,k.colorTexture,p.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(y))}let G=b[L];G===void 0&&(G=new Pt,G.layers.enable(L),G.viewport=new tt,b[L]=G),G.matrix.fromArray(D.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(D.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(V.x,V.y,V.width,V.height),L===0&&(S.matrix.copy(G.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ve===!0&&S.cameras.push(G)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")){let L=u.getDepthInformation(he[0]);L&&L.isValid&&L.texture&&_.init(e,L,r.renderState)}}for(let he=0;he<x.length;he++){let ve=M[he],ue=x[he];ve!==null&&ue!==void 0&&ue.update(ve,ie,c||a)}J&&J(Z,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null})),this.setAnimationLoop=function(Z){J=Z},this.dispose=function(){}}},er=new $t,dg=new Le;function pg(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,er.copy(l),er.x*=-1,er.y*=-1,er.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),r.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(er)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,_p(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function fg(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,p,d,m){let _=u.value,f=p+"_"+d;if(m[f]===void 0)return m[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let g=m[f];if(typeof _=="number"||typeof _=="boolean"){if(g!==_)return m[f]=_,!0}else if(g.equals(_)===!1)return g.copy(_),!0}return!1}function c(u){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=48,p.storage=48):u.isMatrix4?(p.boundary=64,p.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),p}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=a.indexOf(p.__bindingPointIndex);a.splice(d,1),n.deleteBuffer(r[p.id]),delete r[p.id],delete s[p.id]}return{bind:function(u,p){let d=p.program;i.uniformBlockBinding(u,d)},update:function(u,p){let d=r[u.id];d===void 0&&((function(f){let g=f.uniforms,y=0,x=16;for(let R=0,A=g.length;R<A;R++){let C=Array.isArray(g[R])?g[R]:[g[R]];for(let v=0,b=C.length;v<b;v++){let S=C[v],w=Array.isArray(S.value)?S.value:[S.value];for(let T=0,O=w.length;T<O;T++){let E=c(w[T]),N=y%x,F=N%E.boundary,W=N+F;y+=F,W!==0&&x-W<E.storage&&(y+=x-W),S.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=y,y+=E.storage}}}let M=y%x;M>0&&(y+=x-M),f.__size=y,f.__cache={}})(u),d=(function(f){let g=(function(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let y=n.createBuffer(),x=f.__size,M=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,y),y})(u),r[u.id]=d,u.addEventListener("dispose",h));let m=p.program;i.updateUBOMapping(u,m);let _=e.render.frame;s[u.id]!==_&&((function(f){let g=r[f.id],y=f.uniforms,x=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let M=0,R=y.length;M<R;M++){let A=Array.isArray(y[M])?y[M]:[y[M]];for(let C=0,v=A.length;C<v;C++){let b=A[C];if(l(b,M,C,x)===!0){let S=b.__offset,w=Array.isArray(b.value)?b.value:[b.value],T=0;for(let O=0;O<w.length;O++){let E=w[O],N=c(E);typeof E=="number"||typeof E=="boolean"?(b.__data[0]=E,n.bufferSubData(n.UNIFORM_BUFFER,S+T,b.__data)):E.isMatrix3?(b.__data[0]=E.elements[0],b.__data[1]=E.elements[1],b.__data[2]=E.elements[2],b.__data[3]=0,b.__data[4]=E.elements[3],b.__data[5]=E.elements[4],b.__data[6]=E.elements[5],b.__data[7]=0,b.__data[8]=E.elements[6],b.__data[9]=E.elements[7],b.__data[10]=E.elements[8],b.__data[11]=0):(E.toArray(b.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,S,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);a=[],r={},s={}}}}var Jr=class{constructor(e={}){let{canvas:t=Em(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e,d;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),_=new Int32Array(4),f=null,g=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=0,this.toneMappingExposure=1;let M=this,R=!1,A=0,C=0,v=null,b=-1,S=null,w=new tt,T=new tt,O=null,E=new Re(0),N=0,F=t.width,W=t.height,H=1,J=null,oe=null,Z=new tt(0,0,F,W),ie=new tt(0,0,F,W),he=!1,ve=new Zr,ue=!1,L=!1,D=new Le,V=new Le,G=new P,k=new tt,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},I=!1;function B(){return v===null?H:1}let j,re,X,te,ne,ae,fe,me,xe,Pe,Ze,We,Ee,Qe,ct,_t,Me,je,at,yr,da,Cn,jn,Xi,$=i;function ms(U,q){return t.getContext(U,q)}try{let U={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Du,!1),t.addEventListener("webglcontextrestored",Lu,!1),t.addEventListener("webglcontextcreationerror",Uu,!1),$===null){let q="webgl2";if($=ms(q,U),$===null)throw ms(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}function Iu(){j=new qm($),j.init(),Cn=new hg($,j),re=new Xm($,j,e,Cn),X=new lg($,j),re.reverseDepthBuffer&&p&&X.buffers.depth.setReversed(!0),te=new Jm($),ne=new J0,ae=new cg($,j,X,ne,re,Cn,te),fe=new Ym(M),me=new $m(M),xe=new zm($),jn=new Vm($,xe),Pe=new Zm($,xe,te,jn),Ze=new e0($,Pe,xe,te),at=new Qm($,re,ae),_t=new jm(ne),We=new K0(M,fe,me,j,re,jn,_t),Ee=new pg(M,ne),Qe=new eg,ct=new sg(j),je=new Gm(M,fe,me,X,Ze,d,l),Me=new ag(M,Ze,re),Xi=new fg($,te,re,X),yr=new Wm($,j,te),da=new Km($,j,te),te.programs=We.programs,M.capabilities=re,M.extensions=j,M.properties=ne,M.renderLists=Qe,M.shadowMap=Me,M.state=X,M.info=te}Iu();let Nt=new nh(M,$);function Du(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Lu(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let U=te.autoReset,q=Me.enabled,Q=Me.autoUpdate,se=Me.needsUpdate,K=Me.type;Iu(),te.autoReset=U,Me.enabled=q,Me.autoUpdate=Q,Me.needsUpdate=se,Me.type=K}function Uu(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Nu(U){let q=U.target;q.removeEventListener("dispose",Nu),(function(Q){(function(se){let K=ne.get(se).programs;K!==void 0&&(K.forEach((function(le){We.releaseProgram(le)})),se.isShaderMaterial&&We.releaseShaderCache(se))})(Q),ne.remove(Q)})(q)}function Ou(U,q,Q){U.transparent===!0&&U.side===2&&U.forceSinglePass===!1?(U.side=1,U.needsUpdate=!0,fa(U,q,Q),U.side=0,U.needsUpdate=!0,fa(U,q,Q),U.side=2):fa(U,q,Q)}this.xr=Nt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let U=j.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=j.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(U){U!==void 0&&(H=U,this.setSize(F,W,!1))},this.getSize=function(U){return U.set(F,W)},this.setSize=function(U,q,Q=!0){Nt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(F=U,W=q,t.width=Math.floor(U*H),t.height=Math.floor(q*H),Q===!0&&(t.style.width=U+"px",t.style.height=q+"px"),this.setViewport(0,0,U,q))},this.getDrawingBufferSize=function(U){return U.set(F*H,W*H).floor()},this.setDrawingBufferSize=function(U,q,Q){F=U,W=q,H=Q,t.width=Math.floor(U*Q),t.height=Math.floor(q*Q),this.setViewport(0,0,U,q)},this.getCurrentViewport=function(U){return U.copy(w)},this.getViewport=function(U){return U.copy(Z)},this.setViewport=function(U,q,Q,se){U.isVector4?Z.set(U.x,U.y,U.z,U.w):Z.set(U,q,Q,se),X.viewport(w.copy(Z).multiplyScalar(H).round())},this.getScissor=function(U){return U.copy(ie)},this.setScissor=function(U,q,Q,se){U.isVector4?ie.set(U.x,U.y,U.z,U.w):ie.set(U,q,Q,se),X.scissor(T.copy(ie).multiplyScalar(H).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(U){X.setScissorTest(he=U)},this.setOpaqueSort=function(U){J=U},this.setTransparentSort=function(U){oe=U},this.getClearColor=function(U){return U.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(U=!0,q=!0,Q=!0){let se=0;if(U){let K=!1;if(v!==null){let le=v.texture.format;K=le===zh||le===Fh||le===Bh}if(K){let le=v.texture.type,_e=le===Ni||le===rr||le===Us||le===Xr||le===Oh||le===kh,Se=je.getClearColor(),Te=je.getClearAlpha(),Ne=Se.r,Be=Se.g,Ae=Se.b;_e?(m[0]=Ne,m[1]=Be,m[2]=Ae,m[3]=Te,$.clearBufferuiv($.COLOR,0,m)):(_[0]=Ne,_[1]=Be,_[2]=Ae,_[3]=Te,$.clearBufferiv($.COLOR,0,_))}else se|=$.COLOR_BUFFER_BIT}q&&(se|=$.DEPTH_BUFFER_BIT),Q&&(se|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Du,!1),t.removeEventListener("webglcontextrestored",Lu,!1),t.removeEventListener("webglcontextcreationerror",Uu,!1),Qe.dispose(),ct.dispose(),ne.dispose(),fe.dispose(),me.dispose(),Ze.dispose(),jn.dispose(),Xi.dispose(),We.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",ku),Nt.removeEventListener("sessionend",Bu),ji.stop()},this.renderBufferDirect=function(U,q,Q,se,K,le){q===null&&(q=z);let _e=K.isMesh&&K.matrixWorld.determinant()<0,Se=(function($e,Jt,Ht,He,De){Jt.isScene!==!0&&(Jt=z),ae.resetTextureUnits();let Pn=Jt.fog,yl=He.isMeshStandardMaterial?Jt.environment:null,gs=v===null?M.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:is,_r=(He.isMeshStandardMaterial?me:fe).get(He.envMap||yl),_l=He.vertexColors===!0&&!!Ht.attributes.color&&Ht.attributes.color.itemSize===4,xl=!!Ht.attributes.tangent&&(!!He.normalMap||He.anisotropy>0),Ml=!!Ht.morphAttributes.position,Ti=!!Ht.morphAttributes.normal,Hf=!!Ht.morphAttributes.color,Wu=0;He.toneMapped&&(v!==null&&v.isXRRenderTarget!==!0||(Wu=M.toneMapping));let Xu=Ht.morphAttributes.position||Ht.morphAttributes.normal||Ht.morphAttributes.color,Gf=Xu!==void 0?Xu.length:0,Ye=ne.get(He),Vf=g.state.lights;if(ue===!0&&(L===!0||$e!==S)){let _n=$e===S&&He.id===b;_t.setState(He,$e,_n)}let In=!1;He.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Vf.state.version||Ye.outputColorSpace!==gs||De.isBatchedMesh&&Ye.batching===!1?In=!0:De.isBatchedMesh||Ye.batching!==!0?De.isBatchedMesh&&Ye.batchingColor===!0&&De.colorTexture===null||De.isBatchedMesh&&Ye.batchingColor===!1&&De.colorTexture!==null||De.isInstancedMesh&&Ye.instancing===!1?In=!0:De.isInstancedMesh||Ye.instancing!==!0?De.isSkinnedMesh&&Ye.skinning===!1?In=!0:De.isSkinnedMesh||Ye.skinning!==!0?De.isInstancedMesh&&Ye.instancingColor===!0&&De.instanceColor===null||De.isInstancedMesh&&Ye.instancingColor===!1&&De.instanceColor!==null||De.isInstancedMesh&&Ye.instancingMorph===!0&&De.morphTexture===null||De.isInstancedMesh&&Ye.instancingMorph===!1&&De.morphTexture!==null||Ye.envMap!==_r||He.fog===!0&&Ye.fog!==Pn?In=!0:Ye.numClippingPlanes===void 0||Ye.numClippingPlanes===_t.numPlanes&&Ye.numIntersection===_t.numIntersection?(Ye.vertexAlphas!==_l||Ye.vertexTangents!==xl||Ye.morphTargets!==Ml||Ye.morphNormals!==Ti||Ye.morphColors!==Hf||Ye.toneMapping!==Wu||Ye.morphTargetsCount!==Gf)&&(In=!0):In=!0:In=!0:In=!0:In=!0:(In=!0,Ye.__version=He.version);let Yi=Ye.currentProgram;In===!0&&(Yi=fa(He,Jt,De));let ju=!1,vs=!1,bl=!1,St=Yi.getUniforms(),Ai=Ye.uniforms;if(X.useProgram(Yi.program)&&(ju=!0,vs=!0,bl=!0),He.id!==b&&(b=He.id,vs=!0),ju||S!==$e){X.buffers.depth.getReversed()?(D.copy($e.projectionMatrix),(function($i){let ft=$i.elements;ft[2]=.5*ft[2]+.5*ft[3],ft[6]=.5*ft[6]+.5*ft[7],ft[10]=.5*ft[10]+.5*ft[11],ft[14]=.5*ft[14]+.5*ft[15]})(D),(function($i){let ft=$i.elements;ft[11]===-1?(ft[10]=-ft[10]-1,ft[14]=-ft[14]):(ft[10]=-ft[10],ft[14]=1-ft[14])})(D),St.setValue($,"projectionMatrix",D)):St.setValue($,"projectionMatrix",$e.projectionMatrix),St.setValue($,"viewMatrix",$e.matrixWorldInverse);let _n=St.map.cameraPosition;_n!==void 0&&_n.setValue($,G.setFromMatrixPosition($e.matrixWorld)),re.logarithmicDepthBuffer&&St.setValue($,"logDepthBufFC",2/(Math.log($e.far+1)/Math.LN2)),(He.isMeshPhongMaterial||He.isMeshToonMaterial||He.isMeshLambertMaterial||He.isMeshBasicMaterial||He.isMeshStandardMaterial||He.isShaderMaterial)&&St.setValue($,"isOrthographic",$e.isOrthographicCamera===!0),S!==$e&&(S=$e,vs=!0,bl=!0)}if(De.isSkinnedMesh){St.setOptional($,De,"bindMatrix"),St.setOptional($,De,"bindMatrixInverse");let _n=De.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),St.setValue($,"boneTexture",_n.boneTexture,ae))}De.isBatchedMesh&&(St.setOptional($,De,"batchingTexture"),St.setValue($,"batchingTexture",De._matricesTexture,ae),St.setOptional($,De,"batchingIdTexture"),St.setValue($,"batchingIdTexture",De._indirectTexture,ae),St.setOptional($,De,"batchingColorTexture"),De._colorsTexture!==null&&St.setValue($,"batchingColorTexture",De._colorsTexture,ae));let Sl=Ht.morphAttributes;Sl.position===void 0&&Sl.normal===void 0&&Sl.color===void 0||at.update(De,Ht,Yi),(vs||Ye.receiveShadow!==De.receiveShadow)&&(Ye.receiveShadow=De.receiveShadow,St.setValue($,"receiveShadow",De.receiveShadow)),He.isMeshGouraudMaterial&&He.envMap!==null&&(Ai.envMap.value=_r,Ai.flipEnvMap.value=_r.isCubeTexture&&_r.isRenderTargetTexture===!1?-1:1),He.isMeshStandardMaterial&&He.envMap===null&&Jt.environment!==null&&(Ai.envMapIntensity.value=Jt.environmentIntensity),vs&&(St.setValue($,"toneMappingExposure",M.toneMappingExposure),Ye.needsLights&&(Dn=bl,(Yn=Ai).ambientLightColor.needsUpdate=Dn,Yn.lightProbe.needsUpdate=Dn,Yn.directionalLights.needsUpdate=Dn,Yn.directionalLightShadows.needsUpdate=Dn,Yn.pointLights.needsUpdate=Dn,Yn.pointLightShadows.needsUpdate=Dn,Yn.spotLights.needsUpdate=Dn,Yn.spotLightShadows.needsUpdate=Dn,Yn.rectAreaLights.needsUpdate=Dn,Yn.hemisphereLights.needsUpdate=Dn),Pn&&He.fog===!0&&Ee.refreshFogUniforms(Ai,Pn),Ee.refreshMaterialUniforms(Ai,He,H,W,g.state.transmissionRenderTarget[$e.id]),Gr.upload($,Gu(Ye),Ai,ae));var Yn,Dn;if(He.isShaderMaterial&&He.uniformsNeedUpdate===!0&&(Gr.upload($,Gu(Ye),Ai,ae),He.uniformsNeedUpdate=!1),He.isSpriteMaterial&&St.setValue($,"center",De.center),St.setValue($,"modelViewMatrix",De.modelViewMatrix),St.setValue($,"normalMatrix",De.normalMatrix),St.setValue($,"modelMatrix",De.matrixWorld),He.isShaderMaterial||He.isRawShaderMaterial){let _n=He.uniformsGroups;for(let $i=0,ft=_n.length;$i<ft;$i++){let Yu=_n[$i];Xi.update(Yu,Yi),Xi.bind(Yu,Yi)}}return Yi})(U,q,Q,se,K);X.setMaterial(se,_e);let Te=Q.index,Ne=1;if(se.wireframe===!0){if(Te=Pe.getWireframeAttribute(Q),Te===void 0)return;Ne=2}let Be=Q.drawRange,Ae=Q.attributes.position,Xe=Be.start*Ne,Mt=(Be.start+Be.count)*Ne;le!==null&&(Xe=Math.max(Xe,le.start*Ne),Mt=Math.min(Mt,(le.start+le.count)*Ne)),Te!==null?(Xe=Math.max(Xe,0),Mt=Math.min(Mt,Te.count)):Ae!=null&&(Xe=Math.max(Xe,0),Mt=Math.min(Mt,Ae.count));let ht=Mt-Xe;if(ht<0||ht===1/0)return;let Ct;jn.setup(K,se,Se,Q,Te);let dt=yr;if(Te!==null&&(Ct=xe.get(Te),dt=da,dt.setIndex(Ct)),K.isMesh)se.wireframe===!0?(X.setLineWidth(se.wireframeLinewidth*B()),dt.setMode($.LINES)):dt.setMode($.TRIANGLES);else if(K.isLine){let $e=se.linewidth;$e===void 0&&($e=1),X.setLineWidth($e*B()),K.isLineSegments?dt.setMode($.LINES):K.isLineLoop?dt.setMode($.LINE_LOOP):dt.setMode($.LINE_STRIP)}else K.isPoints?dt.setMode($.POINTS):K.isSprite&&dt.setMode($.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)dt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))dt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let $e=K._multiDrawStarts,Jt=K._multiDrawCounts,Ht=K._multiDrawCount,He=Te?xe.get(Te).bytesPerElement:1,De=ne.get(se).currentProgram.getUniforms();for(let Pn=0;Pn<Ht;Pn++)De.setValue($,"_gl_DrawID",Pn),dt.render($e[Pn]/He,Jt[Pn])}else if(K.isInstancedMesh)dt.renderInstances(Xe,ht,K.count);else if(Q.isInstancedBufferGeometry){let $e=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Jt=Math.min(Q.instanceCount,$e);dt.renderInstances(Xe,ht,Jt)}else dt.render(Xe,ht)},this.compile=function(U,q,Q=null){Q===null&&(Q=U),g=ct.get(Q),g.init(q),x.push(g),Q.traverseVisible((function(K){K.isLight&&K.layers.test(q.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))})),U!==Q&&U.traverseVisible((function(K){K.isLight&&K.layers.test(q.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))})),g.setupLights();let se=new Set;return U.traverse((function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let le=K.material;if(le)if(Array.isArray(le))for(let _e=0;_e<le.length;_e++){let Se=le[_e];Ou(Se,Q,K),se.add(Se)}else Ou(le,Q,K),se.add(le)})),x.pop(),g=null,se},this.compileAsync=function(U,q,Q=null){let se=this.compile(U,q,Q);return new Promise((K=>{function le(){se.forEach((function(_e){ne.get(_e).currentProgram.isReady()&&se.delete(_e)})),se.size!==0?setTimeout(le,10):K(U)}j.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)}))};let gl=null;function ku(){ji.stop()}function Bu(){ji.start()}let ji=new xp;function vl(U,q,Q,se){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)Q=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||ve.intersectsSprite(U)){se&&k.setFromMatrixPosition(U.matrixWorld).applyMatrix4(V);let le=Ze.update(U),_e=U.material;_e.visible&&f.push(U,le,_e,Q,k.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||ve.intersectsObject(U))){let le=Ze.update(U),_e=U.material;if(se&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),k.copy(U.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),k.copy(le.boundingSphere.center)),k.applyMatrix4(U.matrixWorld).applyMatrix4(V)),Array.isArray(_e)){let Se=le.groups;for(let Te=0,Ne=Se.length;Te<Ne;Te++){let Be=Se[Te],Ae=_e[Be.materialIndex];Ae&&Ae.visible&&f.push(U,le,Ae,Q,k.z,Be)}}else _e.visible&&f.push(U,le,_e,Q,k.z,null)}}let K=U.children;for(let le=0,_e=K.length;le<_e;le++)vl(K[le],q,Q,se)}function Fu(U,q,Q,se){let K=U.opaque,le=U.transmissive,_e=U.transparent;g.setupLightsView(Q),ue===!0&&_t.setGlobalState(M.clippingPlanes,Q),se&&X.viewport(w.copy(se)),K.length>0&&pa(K,q,Q),le.length>0&&pa(le,q,Q),_e.length>0&&pa(_e,q,Q),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function zu(U,q,Q,se){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[se.id]===void 0&&(g.state.transmissionRenderTarget[se.id]=new mi(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Ks:Ni,minFilter:Br,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let K=g.state.transmissionRenderTarget[se.id],le=se.viewport||w;K.setSize(le.z,le.w);let _e=M.getRenderTarget();M.setRenderTarget(K),M.getClearColor(E),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),I&&je.render(Q);let Se=M.toneMapping;M.toneMapping=0;let Te=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),g.setupLightsView(se),ue===!0&&_t.setGlobalState(M.clippingPlanes,se),pa(U,Q,se),ae.updateMultisampleRenderTarget(K),ae.updateRenderTargetMipmap(K),j.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Be=0,Ae=q.length;Be<Ae;Be++){let Xe=q[Be],Mt=Xe.object,ht=Xe.geometry,Ct=Xe.material,dt=Xe.group;if(Ct.side===2&&Mt.layers.test(se.layers)){let $e=Ct.side;Ct.side=1,Ct.needsUpdate=!0,Hu(Mt,Q,se,ht,Ct,dt),Ct.side=$e,Ct.needsUpdate=!0,Ne=!0}}Ne===!0&&(ae.updateMultisampleRenderTarget(K),ae.updateRenderTargetMipmap(K))}M.setRenderTarget(_e),M.setClearColor(E,N),Te!==void 0&&(se.viewport=Te),M.toneMapping=Se}function pa(U,q,Q){let se=q.isScene===!0?q.overrideMaterial:null;for(let K=0,le=U.length;K<le;K++){let _e=U[K],Se=_e.object,Te=_e.geometry,Ne=se===null?_e.material:se,Be=_e.group;Se.layers.test(Q.layers)&&Hu(Se,q,Q,Te,Ne,Be)}}function Hu(U,q,Q,se,K,le){U.onBeforeRender(M,q,Q,se,K,le),U.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),K.onBeforeRender(M,q,Q,se,U,le),K.transparent===!0&&K.side===2&&K.forceSinglePass===!1?(K.side=1,K.needsUpdate=!0,M.renderBufferDirect(Q,q,se,K,U,le),K.side=0,K.needsUpdate=!0,M.renderBufferDirect(Q,q,se,K,U,le),K.side=2):M.renderBufferDirect(Q,q,se,K,U,le),U.onAfterRender(M,q,Q,se,K,le)}function fa(U,q,Q){q.isScene!==!0&&(q=z);let se=ne.get(U),K=g.state.lights,le=g.state.shadowsArray,_e=K.state.version,Se=We.getParameters(U,K.state,le,q,Q),Te=We.getProgramCacheKey(Se),Ne=se.programs;se.environment=U.isMeshStandardMaterial?q.environment:null,se.fog=q.fog,se.envMap=(U.isMeshStandardMaterial?me:fe).get(U.envMap||se.environment),se.envMapRotation=se.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,Ne===void 0&&(U.addEventListener("dispose",Nu),Ne=new Map,se.programs=Ne);let Be=Ne.get(Te);if(Be!==void 0){if(se.currentProgram===Be&&se.lightsStateVersion===_e)return Vu(U,Se),Be}else Se.uniforms=We.getUniforms(U),U.onBeforeCompile(Se,M),Be=We.acquireProgram(Se,Te),Ne.set(Te,Be),se.uniforms=Se.uniforms;let Ae=se.uniforms;return(U.isShaderMaterial||U.isRawShaderMaterial)&&U.clipping!==!0||(Ae.clippingPlanes=_t.uniform),Vu(U,Se),se.needsLights=(function(Xe){return Xe.isMeshLambertMaterial||Xe.isMeshToonMaterial||Xe.isMeshPhongMaterial||Xe.isMeshStandardMaterial||Xe.isShadowMaterial||Xe.isShaderMaterial&&Xe.lights===!0})(U),se.lightsStateVersion=_e,se.needsLights&&(Ae.ambientLightColor.value=K.state.ambient,Ae.lightProbe.value=K.state.probe,Ae.directionalLights.value=K.state.directional,Ae.directionalLightShadows.value=K.state.directionalShadow,Ae.spotLights.value=K.state.spot,Ae.spotLightShadows.value=K.state.spotShadow,Ae.rectAreaLights.value=K.state.rectArea,Ae.ltc_1.value=K.state.rectAreaLTC1,Ae.ltc_2.value=K.state.rectAreaLTC2,Ae.pointLights.value=K.state.point,Ae.pointLightShadows.value=K.state.pointShadow,Ae.hemisphereLights.value=K.state.hemi,Ae.directionalShadowMap.value=K.state.directionalShadowMap,Ae.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ae.spotShadowMap.value=K.state.spotShadowMap,Ae.spotLightMatrix.value=K.state.spotLightMatrix,Ae.spotLightMap.value=K.state.spotLightMap,Ae.pointShadowMap.value=K.state.pointShadowMap,Ae.pointShadowMatrix.value=K.state.pointShadowMatrix),se.currentProgram=Be,se.uniformsList=null,Be}function Gu(U){if(U.uniformsList===null){let q=U.currentProgram.getUniforms();U.uniformsList=Gr.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function Vu(U,q){let Q=ne.get(U);Q.outputColorSpace=q.outputColorSpace,Q.batching=q.batching,Q.batchingColor=q.batchingColor,Q.instancing=q.instancing,Q.instancingColor=q.instancingColor,Q.instancingMorph=q.instancingMorph,Q.skinning=q.skinning,Q.morphTargets=q.morphTargets,Q.morphNormals=q.morphNormals,Q.morphColors=q.morphColors,Q.morphTargetsCount=q.morphTargetsCount,Q.numClippingPlanes=q.numClippingPlanes,Q.numIntersection=q.numClipIntersection,Q.vertexAlphas=q.vertexAlphas,Q.vertexTangents=q.vertexTangents,Q.toneMapping=q.toneMapping}ji.setAnimationLoop((function(U){gl&&gl(U)})),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(U){gl=U,Nt.setAnimationLoop(U),U===null?ji.stop():ji.start()},Nt.addEventListener("sessionstart",ku),Nt.addEventListener("sessionend",Bu),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(q),q=Nt.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,q,v),g=ct.get(U,x.length),g.init(q),x.push(g),V.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ve.setFromProjectionMatrix(V),L=this.localClippingEnabled,ue=_t.init(this.clippingPlanes,L),f=Qe.get(U,y.length),f.init(),y.push(f),Nt.enabled===!0&&Nt.isPresenting===!0){let le=M.xr.getDepthSensingMesh();le!==null&&vl(le,q,-1/0,M.sortObjects)}vl(U,q,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(J,oe),I=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,I&&je.addToRenderList(f,U),this.info.render.frame++,ue===!0&&_t.beginShadows();let Q=g.state.shadowsArray;Me.render(Q,U,q),ue===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=f.opaque,K=f.transmissive;if(g.setupLights(),q.isArrayCamera){let le=q.cameras;if(K.length>0)for(let _e=0,Se=le.length;_e<Se;_e++)zu(se,K,U,le[_e]);I&&je.render(U);for(let _e=0,Se=le.length;_e<Se;_e++){let Te=le[_e];Fu(f,U,Te,Te.viewport)}}else K.length>0&&zu(se,K,U,q),I&&je.render(U),Fu(f,U,q);v!==null&&(ae.updateMultisampleRenderTarget(v),ae.updateRenderTargetMipmap(v)),U.isScene===!0&&U.onAfterRender(M,U,q),jn.resetDefaultState(),b=-1,S=null,x.pop(),x.length>0?(g=x[x.length-1],ue===!0&&_t.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(U,q,Q){ne.get(U.texture).__webglTexture=q,ne.get(U.depthTexture).__webglTexture=Q;let se=ne.get(U);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=Q===void 0,se.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,q){let Q=ne.get(U);Q.__webglFramebuffer=q,Q.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(U,q=0,Q=0){v=U,A=q,C=Q;let se=!0,K=null,le=!1,_e=!1;if(U){let Se=ne.get(U);if(Se.__useDefaultFramebuffer!==void 0)X.bindFramebuffer($.FRAMEBUFFER,null),se=!1;else if(Se.__webglFramebuffer===void 0)ae.setupRenderTarget(U);else if(Se.__hasExternalTextures)ae.rebindTextures(U,ne.get(U.texture).__webglTexture,ne.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Be=U.depthTexture;if(Se.__boundDepthTexture!==Be){if(Be!==null&&ne.has(Be)&&(U.width!==Be.image.width||U.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(U)}}let Te=U.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(_e=!0);let Ne=ne.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(K=Array.isArray(Ne[q])?Ne[q][Q]:Ne[q],le=!0):K=U.samples>0&&ae.useMultisampledRTT(U)===!1?ne.get(U).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[Q]:Ne,w.copy(U.viewport),T.copy(U.scissor),O=U.scissorTest}else w.copy(Z).multiplyScalar(H).floor(),T.copy(ie).multiplyScalar(H).floor(),O=he;if(X.bindFramebuffer($.FRAMEBUFFER,K)&&se&&X.drawBuffers(U,K),X.viewport(w),X.scissor(T),X.setScissorTest(O),le){let Se=ne.get(U.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+q,Se.__webglTexture,Q)}else if(_e){let Se=ne.get(U.texture),Te=q||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Se.__webglTexture,Q||0,Te)}b=-1},this.readRenderTargetPixels=function(U,q,Q,se,K,le,_e){if(!U||!U.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ne.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){X.bindFramebuffer($.FRAMEBUFFER,Se);try{let Te=U.texture,Ne=Te.format,Be=Te.type;if(!re.textureFormatReadable(Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");q>=0&&q<=U.width-se&&Q>=0&&Q<=U.height-K&&$.readPixels(q,Q,se,K,Cn.convert(Ne),Cn.convert(Be),le)}finally{let Te=v!==null?ne.get(v).__webglFramebuffer:null;X.bindFramebuffer($.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(U,q,Q,se,K,le,_e){if(!U||!U.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ne.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&_e!==void 0&&(Se=Se[_e]),Se){let Te=U.texture,Ne=Te.format,Be=Te.type;if(!re.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=U.width-se&&Q>=0&&Q<=U.height-K){X.bindFramebuffer($.FRAMEBUFFER,Se);let Ae=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Ae),$.bufferData($.PIXEL_PACK_BUFFER,le.byteLength,$.STREAM_READ),$.readPixels(q,Q,se,K,Cn.convert(Ne),Cn.convert(Be),0);let Xe=v!==null?ne.get(v).__webglFramebuffer:null;X.bindFramebuffer($.FRAMEBUFFER,Xe);let Mt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await(function(ht,Ct,dt){return new Promise((function($e,Jt){setTimeout((function Ht(){switch(ht.clientWaitSync(Ct,ht.SYNC_FLUSH_COMMANDS_BIT,0)){case ht.WAIT_FAILED:Jt();break;case ht.TIMEOUT_EXPIRED:setTimeout(Ht,dt);break;default:$e()}}),dt)}))})($,Mt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Ae),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,le),$.deleteBuffer(Ae),$.deleteSync(Mt),le}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,q=null,Q=0){U.isTexture!==!0&&(Rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,U=arguments[1]);let se=Math.pow(2,-Q),K=Math.floor(U.image.width*se),le=Math.floor(U.image.height*se),_e=q!==null?q.x:0,Se=q!==null?q.y:0;ae.setTexture2D(U,0),$.copyTexSubImage2D($.TEXTURE_2D,Q,0,0,_e,Se,K,le),X.unbindTexture()},this.copyTextureToTexture=function(U,q,Q=null,se=null,K=0){let le,_e,Se,Te,Ne,Be,Ae,Xe,Mt;U.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,U=arguments[1],q=arguments[2],K=arguments[3]||0,Q=null);let ht=U.isCompressedTexture?U.mipmaps[K]:U.image;Q!==null?(le=Q.max.x-Q.min.x,_e=Q.max.y-Q.min.y,Se=Q.isBox3?Q.max.z-Q.min.z:1,Te=Q.min.x,Ne=Q.min.y,Be=Q.isBox3?Q.min.z:0):(le=ht.width,_e=ht.height,Se=ht.depth||1,Te=0,Ne=0,Be=0),se!==null?(Ae=se.x,Xe=se.y,Mt=se.z):(Ae=0,Xe=0,Mt=0);let Ct=Cn.convert(q.format),dt=Cn.convert(q.type),$e;q.isData3DTexture?(ae.setTexture3D(q,0),$e=$.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ae.setTexture2DArray(q,0),$e=$.TEXTURE_2D_ARRAY):(ae.setTexture2D(q,0),$e=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,q.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,q.unpackAlignment);let Jt=$.getParameter($.UNPACK_ROW_LENGTH),Ht=$.getParameter($.UNPACK_IMAGE_HEIGHT),He=$.getParameter($.UNPACK_SKIP_PIXELS),De=$.getParameter($.UNPACK_SKIP_ROWS),Pn=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,ht.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ht.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,Te),$.pixelStorei($.UNPACK_SKIP_ROWS,Ne),$.pixelStorei($.UNPACK_SKIP_IMAGES,Be);let yl=U.isDataArrayTexture||U.isData3DTexture,gs=q.isDataArrayTexture||q.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){let _r=ne.get(U),_l=ne.get(q),xl=ne.get(_r.__renderTarget),Ml=ne.get(_l.__renderTarget);X.bindFramebuffer($.READ_FRAMEBUFFER,xl.__webglFramebuffer),X.bindFramebuffer($.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Ti=0;Ti<Se;Ti++)yl&&$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(U).__webglTexture,K,Be+Ti),U.isDepthTexture?(gs&&$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ne.get(q).__webglTexture,K,Mt+Ti),$.blitFramebuffer(Te,Ne,le,_e,Ae,Xe,le,_e,$.DEPTH_BUFFER_BIT,$.NEAREST)):gs?$.copyTexSubImage3D($e,K,Ae,Xe,Mt+Ti,Te,Ne,le,_e):$.copyTexSubImage2D($e,K,Ae,Xe,Mt+Ti,Te,Ne,le,_e);X.bindFramebuffer($.READ_FRAMEBUFFER,null),X.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else gs?U.isDataTexture||U.isData3DTexture?$.texSubImage3D($e,K,Ae,Xe,Mt,le,_e,Se,Ct,dt,ht.data):q.isCompressedArrayTexture?$.compressedTexSubImage3D($e,K,Ae,Xe,Mt,le,_e,Se,Ct,ht.data):$.texSubImage3D($e,K,Ae,Xe,Mt,le,_e,Se,Ct,dt,ht):U.isDataTexture?$.texSubImage2D($.TEXTURE_2D,K,Ae,Xe,le,_e,Ct,dt,ht.data):U.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,K,Ae,Xe,ht.width,ht.height,Ct,ht.data):$.texSubImage2D($.TEXTURE_2D,K,Ae,Xe,le,_e,Ct,dt,ht);$.pixelStorei($.UNPACK_ROW_LENGTH,Jt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ht),$.pixelStorei($.UNPACK_SKIP_PIXELS,He),$.pixelStorei($.UNPACK_SKIP_ROWS,De),$.pixelStorei($.UNPACK_SKIP_IMAGES,Pn),K===0&&q.generateMipmaps&&$.generateMipmap($e),X.unbindTexture()},this.copyTextureToTexture3D=function(U,q,Q=null,se=null,K=0){return U.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,se=arguments[1]||null,U=arguments[2],q=arguments[3],K=arguments[4]||0),Rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,q,Q,se,K)},this.initRenderTarget=function(U){ne.get(U).__webglFramebuffer===void 0&&ae.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ae.setTextureCube(U,0):U.isData3DTexture?ae.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ae.setTexture2DArray(U,0):ae.setTexture2D(U,0),X.unbindTexture()},this.resetState=function(){A=0,C=0,v=null,X.reset(),jn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var co=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oi=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new P,Bs=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=it(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),i=it(i,this.array),r=it(r,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fs=class extends vi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,Es=new P,Ur=new P,Nr=new P,Or=new ee,ws=new ee,wp=new Le,Oa=new P,Ts=new P,ka=new P,Vd=new ee,Ql=new ee,Wd=new ee,uo=class extends It{constructor(e=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ho(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Bs(i,3,0,!1)),Lr.setAttribute("uv",new Bs(i,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Nr.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Ba(Oa.set(-.5,-.5,0),Nr,a,Ur,r,s),Ba(Ts.set(.5,-.5,0),Nr,a,Ur,r,s),Ba(ka.set(.5,.5,0),Nr,a,Ur,r,s),Vd.set(0,0),Ql.set(1,0),Wd.set(1,1);let o=e.ray.intersectTriangle(Oa,Ts,ka,!1,Es);if(o===null&&(Ba(Ts.set(-.5,.5,0),Nr,a,Ur,r,s),Ql.set(0,1),o=e.ray.intersectTriangle(Oa,ka,Ts,!1,Es),o===null))return;let l=e.ray.origin.distanceTo(Es);l<e.near||l>e.far||t.push({distance:l,point:Es.clone(),uv:hi.getInterpolation(Es,Oa,Ts,ka,Vd,Ql,Wd,new ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ba(n,e,t,i,r,s){Or.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ws.x=s*Or.x-r*Or.y,ws.y=r*Or.x+s*Or.y):ws.copy(Or),n.copy(e),n.x+=ws.x,n.y+=ws.y,n.applyMatrix4(wp)}var ay=new P,oy=new P;var ly=new P,cy=new tt,hy=new tt,uy=new P,dy=new Le,py=new P,fy=new Jn,my=new Le,gy=new gi;var po=class extends nn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,h=1003,u,p){super(null,a,o,l,c,h,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vy=new Le,yy=new Le;var _y=new Le,xy=new Le;var My=new Kn,by=new Le,Sy=new ye,Ey=new Jn;var ih=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},wy=new Le,Ty=new Re(1,1,1),Ay=new Zr,Ry=new Kn,Cy=new Jn,Py=new P,Iy=new P,Dy=new P,Ly=new ih,Uy=new ye;var Ny=new P,Oy=new P,ky=new Le,By=new gi,Fy=new Jn,zy=new P,Hy=new P;var Gy=new P,Vy=new P;var rh=class extends vi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xd=new Le,sh=new gi,Fa=new Jn,za=new P,fo=class extends It{constructor(e=new ot,t=new rh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),Fa.radius+=s,e.ray.intersectsSphere(Fa)===!1)return;Xd.copy(r).invert(),sh.copy(e.ray).applyMatrix4(Xd);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);u<p;u++){let d=c.getX(u);za.fromBufferAttribute(h,d),jd(za,d,l,r,e,t,this)}else for(let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);u<p;u++)za.fromBufferAttribute(h,u),jd(za,u,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jd(n,e,t,i,r,s,a){let o=sh.distanceSqToPoint(n);if(o<t){let l=new P;sh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qn=class extends nn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let h=i[r];return(r+(a-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ee:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,r=[],s=[],a=[],o=new P,l=new Le;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new P)}s[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Tt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Tt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zs=class extends Sn{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ah=class extends zs{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let p=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,r(a,o,p,d)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}var Ha=new P,ec=new Gh,tc=new Gh,nc=new Gh,Hs=class extends Sn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ha.subVectors(r[0],r[1]).add(r[0]),o=Ha);let u=r[c%s],p=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ha.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(p),d),f=Math.pow(p.distanceToSquared(l),d);_<1e-4&&(_=1),m<1e-4&&(m=_),f<1e-4&&(f=_),ec.initNonuniformCatmullRom(o.x,u.x,p.x,l.x,m,_,f),tc.initNonuniformCatmullRom(o.y,u.y,p.y,l.y,m,_,f),nc.initNonuniformCatmullRom(o.z,u.z,p.z,l.z,m,_,f)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(o.x,u.x,p.x,l.x,this.tension),tc.initCatmullRom(o.y,u.y,p.y,l.y,this.tension),nc.initCatmullRom(o.z,u.z,p.z,l.z,this.tension));return i.set(ec.calc(h),tc.calc(h),nc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yd(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function Is(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function Ds(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}var mo=class extends Sn{constructor(e=new ee,t=new ee,i=new ee,r=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ee){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ds(e,r.x,s.x,a.x,o.x),Ds(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oh=class extends Sn{constructor(e=new P,t=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ds(e,r.x,s.x,a.x,o.x),Ds(e,r.y,s.y,a.y,o.y),Ds(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends Sn{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lh=class extends Sn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Sn{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Is(e,r.x,s.x,a.x),Is(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Sn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Is(e,r.x,s.x,a.x),Is(e,r.y,s.y,a.y),Is(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(Yd(o,l.x,c.x,h.x,u.x),Yd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ee().fromArray(r))}return this}},xo=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:Hs,CubicBezierCurve:mo,CubicBezierCurve3:oh,EllipseCurve:zs,LineCurve:go,LineCurve3:lh,QuadraticBezierCurve:vo,QuadraticBezierCurve3:yo,SplineCurve:_o}),ch=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new xo[r.type]().fromJSON(r))}return this}},Gs=class extends ch{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new go(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new vo(this.currentPoint.clone(),new ee(e,t),new ee(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new mo(this.currentPoint.clone(),new ee(e,t),new ee(i,r),new ee(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _o(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new zs(e,t,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ki=class n extends ot{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Tt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,p=new ee,d=new P,m=new P,_=new P,f=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=1*g,d.y=-f,d.z=0*g,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=1*g,d.y=-f,d.z=0*g,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let y=0;y<=t;y++){let x=i+y*h*r,M=Math.sin(x),R=Math.cos(x);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*M,u.y=e[A].y,u.z=e[A].x*R,a.push(u.x,u.y,u.z),p.x=y/t,p.y=A/(e.length-1),o.push(p.x,p.y);let C=l[3*A+0]*M,v=l[3*A+1],b=l[3*A+0]*R;c.push(C,v,b)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let M=x+y*e.length,R=M,A=M+e.length,C=M+e.length+1,v=M+1;s.push(R,A,v),s.push(C,v,A)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},hh=class n extends ki{constructor(e=1,t=1,i=4,r=8){let s=new Gs;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},zn=class n extends ot{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new P,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=i+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class n extends ot{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],d=[],m=0,_=[],f=i/2,g=0;function y(x){let M=m,R=new ee,A=new P,C=0,v=x===!0?e:t,b=x===!0?1:-1;for(let w=1;w<=r;w++)u.push(0,f*b,0),p.push(0,b,0),d.push(.5,.5),m++;let S=m;for(let w=0;w<=r;w++){let T=w/r*l+o,O=Math.cos(T),E=Math.sin(T);A.x=v*E,A.y=f*b,A.z=v*O,u.push(A.x,A.y,A.z),p.push(0,b,0),R.x=.5*O+.5,R.y=.5*E*b+.5,d.push(R.x,R.y),m++}for(let w=0;w<r;w++){let T=M+w,O=S+w;x===!0?h.push(O,O+1,T):h.push(O+1,O,T),C+=3}c.addGroup(g,C,x===!0?1:2),g+=C}(function(){let x=new P,M=new P,R=0,A=(t-e)/i;for(let C=0;C<=s;C++){let v=[],b=C/s,S=b*(t-e)+e;for(let w=0;w<=r;w++){let T=w/r,O=T*l+o,E=Math.sin(O),N=Math.cos(O);M.x=S*E,M.y=-b*i+f,M.z=S*N,u.push(M.x,M.y,M.z),x.set(E,A,N).normalize(),p.push(x.x,x.y,x.z),d.push(T,1-b),v.push(m++)}_.push(v)}for(let C=0;C<r;C++)for(let v=0;v<s;v++){let b=_[v][C],S=_[v+1][C],w=_[v+1][C+1],T=_[v][C+1];(e>0||v!==0)&&(h.push(b,S,T),R+=3),(t>0||v!==s-1)&&(h.push(S,w,T),R+=3)}c.addGroup(g,R,0),g+=R})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bi=class n extends Gt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sr=class n extends ot{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(p,d,m,_){let f=_+1,g=[];for(let y=0;y<=f;y++){g[y]=[];let x=p.clone().lerp(m,y/f),M=d.clone().lerp(m,y/f),R=f-y;for(let A=0;A<=R;A++)g[y][A]=A===0&&y===f?x:x.clone().lerp(M,A/R)}for(let y=0;y<f;y++)for(let x=0;x<2*(f-y)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[y][M+1]),l(g[y+1][M]),l(g[y][M])):(l(g[y][M+1]),l(g[y+1][M+1]),l(g[y+1][M]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,d){let m=3*p;d.x=e[m+0],d.y=e[m+1],d.z=e[m+2]}function h(p,d,m,_){_<0&&p.x===1&&(a[d]=p.x-1),m.x===0&&m.z===0&&(a[d]=_/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}(function(p){let d=new P,m=new P,_=new P;for(let f=0;f<t.length;f+=3)c(t[f+0],d),c(t[f+1],m),c(t[f+2],_),o(d,m,_,p)})(r),(function(p){let d=new P;for(let m=0;m<s.length;m+=3)d.x=s[m+0],d.y=s[m+1],d.z=s[m+2],d.normalize().multiplyScalar(p),s[m+0]=d.x,s[m+1]=d.y,s[m+2]=d.z})(i),(function(){let p=new P;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let _=u(p)/2/Math.PI+.5,f=(d=p,Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))/Math.PI+.5);a.push(_,1-f)}var d;(function(){let m=new P,_=new P,f=new P,g=new P,y=new ee,x=new ee,M=new ee;for(let R=0,A=0;R<s.length;R+=9,A+=6){m.set(s[R+0],s[R+1],s[R+2]),_.set(s[R+3],s[R+4],s[R+5]),f.set(s[R+6],s[R+7],s[R+8]),y.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),g.copy(m).add(_).add(f).divideScalar(3);let C=u(g);h(y,A+0,m,C),h(x,A+2,_,C),h(M,A+4,f,C)}})(),(function(){for(let m=0;m<a.length;m+=6){let _=a[m+0],f=a[m+2],g=a[m+4],y=Math.max(_,f,g),x=Math.min(_,f,g);y>.9&&x<.1&&(_<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},uh=class n extends sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ga=new P,Va=new P,ic=new P,Wa=new hi,dh=class extends ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(zr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p={},d=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:f,c:g}=Wa;if(_.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Wa.getNormal(ic),u[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let x=(y+1)%3,M=u[y],R=u[x],A=Wa[h[y]],C=Wa[h[x]],v=`${M}_${R}`,b=`${R}_${M}`;b in p&&p[b]?(ic.dot(p[b].normal)<=s&&(d.push(A.x,A.y,A.z),d.push(C.x,C.y,C.z)),p[b]=null):v in p||(p[v]={index0:c[y],index1:c[x],normal:ic.clone()})}}for(let m in p)if(p[m]){let{index0:_,index1:f}=p[m];Ga.fromBufferAttribute(o,_),Va.fromBufferAttribute(o,f),d.push(Ga.x,Ga.y,Ga.z),d.push(Va.x,Va.y,Va.z)}this.setAttribute("position",new Ce(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mn=class extends Gs{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Gs().fromJSON(r))}return this}},mg=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=$d(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,p,d;if(i&&(s=(function(m,_,f,g){let y=[],x,M,R,A,C;for(x=0,M=_.length;x<M;x++)R=_[x]*g,A=x<M-1?_[x+1]*g:m.length,C=$d(m,R,A,g,!1),C===C.next&&(C.steiner=!0),y.push(Sg(C));for(y.sort(xg),x=0;x<y.length;x++)f=Mg(y[x],f);return f})(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<r;m+=t)u=n[m],p=n[m+1],u<o&&(o=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Vs(s,a,t,o,l,d,0),a};function $d(n,e,t,i,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let p=l,d=c-h;p<c;p+=h)u+=(o[d]-o[p])*(o[p+1]+o[d+1]),d=p;return u})(n,e,t,i)>0)for(s=e;s<t;s+=i)a=qd(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=qd(s,n[s],n[s+1],a);return a&&Lo(a,a.next)&&(Xs(a),a=a.next),a}function ar(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Lo(i,i.next)&&xt(i.prev,i,i.next)!==0)i=i.next;else{if(Xs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Vs(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(h,u,p,d){let m=h;do m.z===0&&(m.z=ph(m.x,m.y,u,p,d)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(_){let f,g,y,x,M,R,A,C,v=1;do{for(g=_,_=null,M=null,R=0;g;){for(R++,y=g,A=0,f=0;f<v&&(A++,y=y.nextZ,y);f++);for(C=v;A>0||C>0&&y;)A!==0&&(C===0||!y||g.z<=y.z)?(x=g,g=g.nextZ,A--):(x=y,y=y.nextZ,C--),M?M.nextZ=x:_=x,x.prevZ=M,M=x;g=y}M.nextZ=null,v*=2}while(R>1)})(m)})(n,i,r,s);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,s?vg(n,i,r,s):gg(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Xs(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?Vs(n=yg(ar(n),e,t),e,t,i,r,s,2):a===2&&_g(n,e,t,i,r,s):Vs(ar(n),e,t,i,r,s,1);break}}function gg(n){let e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,p=r>s?r>a?r:a:s>a?s:a,d=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=d&&Fr(r,o,s,l,a,c,m.x,m.y)&&xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vg(n,e,t,i){let r=n.prev,s=n,a=n.next;if(xt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,p=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<u?h<p?h:p:u<p?u:p,_=o>l?o>c?o:c:l>c?l:c,f=h>u?h>p?h:p:u>p?u:p,g=ph(d,m,e,t,i),y=ph(_,f,e,t,i),x=n.prevZ,M=n.nextZ;for(;x&&x.z>=g&&M&&M.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&Fr(o,h,l,u,c,p,x.x,x.y)&&xt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=_&&M.y>=m&&M.y<=f&&M!==r&&M!==a&&Fr(o,h,l,u,c,p,M.x,M.y)&&xt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&Fr(o,h,l,u,c,p,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=m&&M.y<=f&&M!==r&&M!==a&&Fr(o,h,l,u,c,p,M.x,M.y)&&xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function yg(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Lo(r,s)&&Tp(r,i,i.next,s)&&Ws(r,s)&&Ws(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Xs(i),Xs(i.next),i=n=s),i=i.next}while(i!==n);return ar(i)}function _g(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Eg(a,o)){let l=Ap(a,o);return a=ar(a,a.next),l=ar(l,l.next),Vs(a,e,t,i,r,s,0),void Vs(l,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function xg(n,e){return n.x-e.x}function Mg(n,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,p=a.x,d=a.y,m,_=1/0;o=a;do c>=o.x&&o.x>=p&&c!==o.x&&Fr(h<d?c:l,h,p,d,h<d?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),Ws(o,r)&&(m<_||m===_&&(o.x>a.x||o.x===a.x&&bg(a,o)))&&(a=o,_=m)),o=o.next;while(o!==u);return a})(n,e);if(!t)return e;let i=Ap(t,n);return ar(i,i.next),ar(t,t.next)}function bg(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function ph(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Sg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Fr(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Eg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Tp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Ws(n,e)&&Ws(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||Lo(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Lo(n,e){return n.x===e.x&&n.y===e.y}function Tp(n,e,t,i){let r=ja(xt(n,e,t)),s=ja(xt(n,e,i)),a=ja(xt(t,i,n)),o=ja(xt(t,i,e));return r!==s&&a!==o||!(r!==0||!Xa(n,t,e))||!(s!==0||!Xa(n,i,e))||!(a!==0||!Xa(t,n,i))||!(o!==0||!Xa(t,e,i))}function Xa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ja(n){return n>0?1:n<0?-1:0}function Ws(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function Ap(n,e){let t=new fh(n.i,n.x,n.y),i=new fh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function qd(n,e,t,i){let r=new fh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Xs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ui=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Zd(e),Kd(i,e);let a=e.length;t.forEach(Zd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Kd(i,t[l]);let o=mg(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Zd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Kd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var En=class n extends ot{constructor(e=new mn([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:wg,x,M,R,A,C,v=!1;g&&(x=g.getSpacedPoints(h),v=!0,p=!1,M=g.computeFrenetFrames(h,!1),R=new P,A=new P,C=new P),p||(f=0,d=0,m=0,_=0);let b=o.extractPoints(c),S=b.shape,w=b.holes;if(!Ui.isClockWise(S)){S=S.reverse();for(let G=0,k=w.length;G<k;G++){let z=w[G];Ui.isClockWise(z)&&(w[G]=z.reverse())}}let T=Ui.triangulateShape(S,w),O=S;for(let G=0,k=w.length;G<k;G++){let z=w[G];S=S.concat(z)}function E(G,k,z){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(k,z)}let N=S.length,F=T.length;function W(G,k,z){let I,B,j,re=G.x-k.x,X=G.y-k.y,te=z.x-G.x,ne=z.y-G.y,ae=re*re+X*X,fe=re*ne-X*te;if(Math.abs(fe)>Number.EPSILON){let me=Math.sqrt(ae),xe=Math.sqrt(te*te+ne*ne),Pe=k.x-X/me,Ze=k.y+re/me,We=((z.x-ne/xe-Pe)*ne-(z.y+te/xe-Ze)*te)/(re*ne-X*te);I=Pe+re*We-G.x,B=Ze+X*We-G.y;let Ee=I*I+B*B;if(Ee<=2)return new ee(I,B);j=Math.sqrt(Ee/2)}else{let me=!1;re>Number.EPSILON?te>Number.EPSILON&&(me=!0):re<-Number.EPSILON?te<-Number.EPSILON&&(me=!0):Math.sign(X)===Math.sign(ne)&&(me=!0),me?(I=-X,B=re,j=Math.sqrt(ae)):(I=re,B=X,j=Math.sqrt(ae/2))}return new ee(I/j,B/j)}let H=[];for(let G=0,k=O.length,z=k-1,I=G+1;G<k;G++,z++,I++)z===k&&(z=0),I===k&&(I=0),H[G]=W(O[G],O[z],O[I]);let J=[],oe,Z=H.concat();for(let G=0,k=w.length;G<k;G++){let z=w[G];oe=[];for(let I=0,B=z.length,j=B-1,re=I+1;I<B;I++,j++,re++)j===B&&(j=0),re===B&&(re=0),oe[I]=W(z[I],z[j],z[re]);J.push(oe),Z=Z.concat(oe)}for(let G=0;G<f;G++){let k=G/f,z=d*Math.cos(k*Math.PI/2),I=m*Math.sin(k*Math.PI/2)+_;for(let B=0,j=O.length;B<j;B++){let re=E(O[B],H[B],I);ve(re.x,re.y,-z)}for(let B=0,j=w.length;B<j;B++){let re=w[B];oe=J[B];for(let X=0,te=re.length;X<te;X++){let ne=E(re[X],oe[X],I);ve(ne.x,ne.y,-z)}}}let ie=m+_;for(let G=0;G<N;G++){let k=p?E(S[G],Z[G],ie):S[G];v?(A.copy(M.normals[0]).multiplyScalar(k.x),R.copy(M.binormals[0]).multiplyScalar(k.y),C.copy(x[0]).add(A).add(R),ve(C.x,C.y,C.z)):ve(k.x,k.y,0)}for(let G=1;G<=h;G++)for(let k=0;k<N;k++){let z=p?E(S[k],Z[k],ie):S[k];v?(A.copy(M.normals[G]).multiplyScalar(z.x),R.copy(M.binormals[G]).multiplyScalar(z.y),C.copy(x[G]).add(A).add(R),ve(C.x,C.y,C.z)):ve(z.x,z.y,u/h*G)}for(let G=f-1;G>=0;G--){let k=G/f,z=d*Math.cos(k*Math.PI/2),I=m*Math.sin(k*Math.PI/2)+_;for(let B=0,j=O.length;B<j;B++){let re=E(O[B],H[B],I);ve(re.x,re.y,u+z)}for(let B=0,j=w.length;B<j;B++){let re=w[B];oe=J[B];for(let X=0,te=re.length;X<te;X++){let ne=E(re[X],oe[X],I);v?ve(ne.x,ne.y+x[h-1].y,x[h-1].x+z):ve(ne.x,ne.y,u+z)}}}function he(G,k){let z=G.length;for(;--z>=0;){let I=z,B=z-1;B<0&&(B=G.length-1);for(let j=0,re=h+2*f;j<re;j++){let X=N*j,te=N*(j+1);L(k+I+X,k+B+X,k+B+te,k+I+te)}}}function ve(G,k,z){l.push(G),l.push(k),l.push(z)}function ue(G,k,z){D(G),D(k),D(z);let I=r.length/3,B=y.generateTopUV(i,r,I-3,I-2,I-1);V(B[0]),V(B[1]),V(B[2])}function L(G,k,z,I){D(G),D(k),D(I),D(k),D(z),D(I);let B=r.length/3,j=y.generateSideWallUV(i,r,B-6,B-3,B-2,B-1);V(j[0]),V(j[1]),V(j[3]),V(j[1]),V(j[2]),V(j[3])}function D(G){r.push(l[3*G+0]),r.push(l[3*G+1]),r.push(l[3*G+2])}function V(G){s.push(G.x),s.push(G.y)}(function(){let G=r.length/3;if(p){let k=0,z=N*k;for(let I=0;I<F;I++){let B=T[I];ue(B[2]+z,B[1]+z,B[0]+z)}k=h+2*f,z=N*k;for(let I=0;I<F;I++){let B=T[I];ue(B[0]+z,B[1]+z,B[2]+z)}}else{for(let k=0;k<F;k++){let z=T[k];ue(z[2],z[1],z[0])}for(let k=0;k<F;k++){let z=T[k];ue(z[0]+N*h,z[1]+N*h,z[2]+N*h)}}i.addGroup(G,r.length/3-G,0)})(),(function(){let G=r.length/3,k=0;he(O,k),k+=O.length;for(let z=0,I=w.length;z<I;z++){let B=w[z];he(B,k),k+=B.length}i.addGroup(G,r.length/3-G,1)})()}this.setAttribute("position",new Ce(r,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new xo[r.type]().fromJSON(r)),new n(i,e.options)}},wg={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new ee(s,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],p=e[3*r],d=e[3*r+1],m=e[3*r+2],_=e[3*s],f=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-u),new ee(p,1-m),new ee(_,1-g)]:[new ee(o,1-l),new ee(h,1-u),new ee(d,1-m),new ee(f,1-g)]}},Fi=class n extends sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},mh=class n extends sr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qr=class n extends ot{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,p=(t-e)/(r=Math.max(1,r)),d=new P,m=new ee;for(let _=0;_<=r;_++){for(let f=0;f<=i;f++){let g=s+f/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=p}for(let _=0;_<r;_++){let f=_*(i+1);for(let g=0;g<i;g++){let y=g+f,x=y,M=y+i+1,R=y+i+2,A=y+1;o.push(x,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},es=class n extends ot{constructor(e=new mn([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,p=h.extractPoints(t),d=p.shape,m=p.holes;Ui.isClockWise(d)===!1&&(d=d.reverse());for(let f=0,g=m.length;f<g;f++){let y=m[f];Ui.isClockWise(y)===!0&&(m[f]=y.reverse())}let _=Ui.triangulateShape(d,m);for(let f=0,g=m.length;f<g;f++){let y=m[f];d=d.concat(y)}for(let f=0,g=d.length;f<g;f++){let y=d[f];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let f=0,g=_.length;f<g;f++){let y=_[f],x=y[0]+u,M=y[1]+u,R=y[2]+u;i.push(x,M,R),l+=3}}this.setIndex(i),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},tn=class n extends ot{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,p=new P,d=[],m=[],_=[],f=[];for(let g=0;g<=i;g++){let y=[],x=g/i,M=0;g===0&&a===0?M=.5/t:g===i&&l===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let A=R/t;u.x=-e*Math.cos(r+A*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(r+A*s)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),f.push(A+M,1-x),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let x=h[g][y+1],M=h[g][y],R=h[g+1][y],A=h[g+1][y+1];(g!==0||a>0)&&d.push(x,M,A),(g!==i-1||l<Math.PI)&&d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(_,3)),this.setAttribute("uv",new Ce(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},gh=class n extends sr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vh=class n extends ot{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new P,u=new P,p=new P;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){let _=m/r*s,f=d/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(_),u.y=(e+t*Math.cos(f))*Math.sin(_),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){let _=(r+1)*d+m-1,f=(r+1)*(d-1)+m-1,g=(r+1)*(d-1)+m,y=(r+1)*d+m;a.push(_,f,y),a.push(f,g,y)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},yh=class n extends ot{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new P,p=new P,d=new P,m=new P,_=new P,f=new P,g=new P;for(let x=0;x<=i;++x){let M=x/i*s*Math.PI*2;y(M,s,a,e,d),y(M+.01,s,a,e,m),f.subVectors(m,d),g.addVectors(m,d),_.crossVectors(f,g),g.crossVectors(_,f),_.normalize(),g.normalize();for(let R=0;R<=r;++R){let A=R/r*Math.PI*2,C=-t*Math.cos(A),v=t*Math.sin(A);u.x=d.x+(C*g.x+v*_.x),u.y=d.y+(C*g.y+v*_.y),u.z=d.z+(C*g.z+v*_.z),l.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(x/i),h.push(R/r)}}for(let x=1;x<=i;x++)for(let M=1;M<=r;M++){let R=(r+1)*(x-1)+(M-1),A=(r+1)*x+(M-1),C=(r+1)*x+M,v=(r+1)*(x-1)+M;o.push(R,A,v),o.push(A,C,v)}function y(x,M,R,A,C){let v=Math.cos(x),b=Math.sin(x),S=R/M*x,w=Math.cos(S);C.x=A*(2+w)*.5*v,C.y=A*(2+w)*b*.5,C.z=A*Math.sin(S)*.5}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},js=class n extends ot{constructor(e=new yo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ee,h=new P,u=[],p=[],d=[],m=[];function _(f){h=e.getPointAt(f/t,h);let g=a.normals[f],y=a.binormals[f];for(let x=0;x<=r;x++){let M=x/r*Math.PI*2,R=Math.sin(M),A=-Math.cos(M);l.x=A*g.x+R*y.x,l.y=A*g.y+R*y.y,l.z=A*g.z+R*y.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)_(f);_(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=r;g++)c.x=f/t,c.y=g/r,d.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=r;g++){let y=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),M=(r+1)*f+g,R=(r+1)*(f-1)+g;m.push(y,x,R),m.push(x,M,R)}})()})(),this.setIndex(m),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new xo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},_h=class extends ot{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new P,s=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let d=p,m=p+u.count;d<m;d+=3)for(let _=0;_<3;_++){let f=o.getX(d+_),g=o.getX(d+(_+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),Jd(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Jd(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Jd(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var Wy=Object.freeze({__proto__:null,BoxGeometry:ut,CapsuleGeometry:hh,CircleGeometry:zn,ConeGeometry:Bi,CylinderGeometry:Gt,DodecahedronGeometry:uh,EdgesGeometry:dh,ExtrudeGeometry:En,IcosahedronGeometry:Fi,LatheGeometry:ki,OctahedronGeometry:mh,PlaneGeometry:bn,PolyhedronGeometry:sr,RingGeometry:Qr,ShapeGeometry:es,SphereGeometry:tn,TetrahedronGeometry:gh,TorusGeometry:vh,TorusKnotGeometry:yh,TubeGeometry:js,WireframeGeometry:_h});var ke=class extends vi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends ke{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ya(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Tg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ts=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];t:{e:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xh=class extends ts{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case qu:s=e,o=2*t-i;break;case Zu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:a=e,l=2*i-t;break;case Zu:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),_=m*m,f=_*m,g=-p*f+2*p*_-p*m,y=(1+p)*f+(-1.5-2*p)*_+(-.5+p)*m+1,x=(-1-d)*f+(1.5+d)*_+.5*m,M=d*f-d*_;for(let R=0;R!==o;++R)s[R]=g*a[h+R]+y*a[c+R]+x*a[l+R]+M*a[u+R];return s}},Mh=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let p=0;p!==o;++p)s[p]=a[c+p]*u+a[l+p]*h;return s}},bh=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qa:t=this.InterpolantFactoryMethodDiscrete;break;case Bc:t=this.InterpolantFactoryMethodLinear;break;case Tl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Tg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Tl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,p=h+i;for(let d=0;d!==i;++d){let m=t[h+d];if(m!==t[u+d]||m!==t[p+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[h+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Fn.prototype.TimeBufferType=Float32Array,Fn.prototype.ValueBufferType=Float32Array,Fn.prototype.DefaultInterpolation=Bc;var nr=class extends Fn{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="bool",nr.prototype.ValueBufferType=Array,nr.prototype.DefaultInterpolation=Qa,nr.prototype.InterpolantFactoryMethodLinear=void 0,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends Fn{};Sh.prototype.ValueTypeName="color";var Eh=class extends Fn{};Eh.prototype.ValueTypeName="number";var wh=class extends ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)At.slerpFlat(s,0,a,c-o,a,c,l);return s}},Mo=class extends Fn{InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}};Mo.prototype.ValueTypeName="quaternion",Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Fn{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="string",ir.prototype.ValueBufferType=Array,ir.prototype.DefaultInterpolation=Qa,ir.prototype.InterpolantFactoryMethodLinear=void 0,ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends Fn{};Th.prototype.ValueTypeName="vector";var Ah=class{constructor(e,t,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Ag=new Ah,Rh=class{constructor(e){this.manager=e!==void 0?e:Ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,s){i.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bo=class extends ns{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rc=new Le,Qd=new P,ep=new P,Ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ep),t.updateMatrixWorld(),rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ch=class extends Ys{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*$r*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;i===t.fov&&r===t.aspect&&s===t.far||(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},So=class extends ns{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},tp=new Le,As=new P,sc=new P,Ph=class extends Ys{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),i.position.copy(As),sc.copy(i.position),sc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(sc),i.updateMatrixWorld(),r.makeTranslation(-As.x,-As.y,-As.z),tp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tp)}},Eo=class extends ns{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ph}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ih=class extends Ys{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xy=new Le,jy=new Le,Yy=new Le;var wo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=np(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=np();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function np(){return performance.now()}var $y=new P,qy=new At,Zy=new P,Ky=new P;var Jy=new P,Qy=new At,e_=new P,t_=new P;var Vh="\\[\\]\\.:\\/",Rg=new RegExp("["+Vh+"]","g"),ac="[^"+Vh+"]",Cg="[^"+Vh.replace("\\.","")+"]",Pg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ac)+/(WCOD+)?/.source.replace("WCOD",Cg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac)+"$"),Ig=["material","materials","bones","map"],mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(e){let t=Pg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Ig.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=class{constructor(n,e,t){let i=t||mt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);var ip=new Le,To=class{constructor(e,t,i=0,r=1/0){this.ray=new gi(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ip.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ip),this}intersectObject(e,t=!0,i=[]){return Dh(e,this,i,t),i.sort(rp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Dh(e[r],this,i,t);return i.sort(rp),i}};function rp(n,e){return n.distance-e.distance}function Dh(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Dh(s[a],e,t,!0)}}var qs=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var i_=new ee;var r_=new P,s_=new P;var a_=new P;var o_=new P,l_=new Le,c_=new Le;var h_=new P,u_=new Re,d_=new Re;var p_=new P,f_=new P,m_=new P;var g_=new P,v_=new ks;var y_=new Kn;var __=new P;var Ao=class extends fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Rp={type:"change"},Xh={type:"start"},Pp={type:"end"},Uo=new gi,Cp=new On,Dg=Math.cos(70*Io.DEG2RAD),Ut=new P,sn=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wh=1e-6,No=class extends Ao{constructor(e,t=null){super(e,t),this.state=st.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ei.ROTATE,MIDDLE:ei.DOLLY,RIGHT:ei.PAN},this.touches={ONE:or.ROTATE,TWO:or.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new At,this._lastTargetPosition=new P,this._quat=new At().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new P,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new P,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ug.bind(this),this._onPointerDown=Lg.bind(this),this._onPointerUp=Ng.bind(this),this._onContextMenu=Gg.bind(this),this._onMouseWheel=Bg.bind(this),this._onKeyDown=Fg.bind(this),this._onTouchStart=zg.bind(this),this._onTouchMove=Hg.bind(this),this._onMouseDown=Og.bind(this),this._onMouseMove=kg.bind(this),this._interceptControlDown=Vg.bind(this),this._interceptControlUp=Wg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rp),this.update(),this.state=st.NONE}update(e=null){let t=this.object.position;Ut.copy(t).sub(this.target),Ut.applyQuaternion(this._quat),this._spherical.setFromVector3(Ut),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=sn:i>Math.PI&&(i-=sn),r<-Math.PI?r+=sn:r>Math.PI&&(r-=sn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Ut.setFromSpherical(this._spherical),Ut.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ut),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ut.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ut.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Uo.origin.copy(this.object.position),Uo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uo.direction))<Dg?this.object.lookAt(this.target):(Cp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uo.intersectPlane(Cp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Wh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wh||this._lastTargetPosition.distanceToSquared(this.target)>Wh?(this.dispatchEvent(Rp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?sn/60*this.autoRotateSpeed*e:sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ut.setFromMatrixColumn(t,0),Ut.multiplyScalar(-e),this._panOffset.add(Ut)}_panUp(e,t){this.screenSpacePanning===!0?Ut.setFromMatrixColumn(t,1):(Ut.setFromMatrixColumn(t,0),Ut.crossVectors(this.object.up,Ut)),Ut.multiplyScalar(e),this._panOffset.add(Ut)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ut.copy(r).sub(this.target);let s=Ut.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Lg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ug(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ng(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Pp),this.state=st.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Og(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ei.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=st.DOLLY;break;case ei.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=st.ROTATE}break;case ei.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Xh)}function kg(n){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Bg(n){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(n.preventDefault(),this.dispatchEvent(Xh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Pp))}function Fg(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function zg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case or.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=st.TOUCH_ROTATE;break;case or.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case or.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=st.TOUCH_DOLLY_PAN;break;case or.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Xh)}function Hg(n){switch(this._trackPointer(n),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=st.NONE}}function Gg(n){this.enabled!==!1&&n.preventDefault()}function Vg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Oo=class extends Oi{constructor(){super();let e=new ut;e.deleteAttribute("uv");let t=new ke({side:Lh}),i=new ke,r=new Eo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ye(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new ye(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ye(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new ye(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ye(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ye(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ye(e,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let p=new ye(e,ss(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let d=new ye(e,ss(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new ye(e,ss(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new ye(e,ss(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let f=new ye(e,ss(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let g=new ye(e,ss(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ss(n){let e=new fn;return e.color.setScalar(n),e}var an={EMPTY:0,MAIN:1,ALLEY:2,RES:3,BIZ:4,OLD:5,IND:6,PARK:7,STATION:8},Ip={3:"res",4:"biz",5:"old",6:"ind"};var jh=36,we=13,_i=[],Vt=0,lr=[],as=[],on={},Zt=[],xi=[],Hn=[],gt={},$h={},Xg="classic",qt=(n,e)=>e*we+n,Bt=n=>[n%we,Math.floor(n/we)],Dp=n=>n===an.MAIN||n===an.ALLEY||n===an.STATION,kt=(n,e)=>n>=0&&e>=0&&n<we&&e<we&&Dp(_i[e*we+n]),Js=(n,e)=>n>=0&&e>=0&&n<we&&e<we?_i[e*we+n]:-1;function cr(n){return n===Vt?99:_i[n]===an.MAIN?2:1}function Lp(n){let[e,t]=Bt(n),i=kt(e-1,t)||kt(e+1,t),r=kt(e,t-1)||kt(e,t+1);return i&&!r?"x":r&&!i?"z":null}function jg(){let e=new Array(169).fill(an.EMPTY);for(let t=0;t<13;t++)for(let i=0;i<13;i++)(i%3===0||t%3===0)&&(e[t*13+i]=[0,6,12].includes(i)&&i%3===0||[0,6,12].includes(t)&&t%3===0?an.MAIN:an.ALLEY);return e[84]=an.STATION,{n:13,cells:e}}function Yg(){let n=[],e=1,t=new Set([Vt,...lr]),i=r=>{let s=r.find(a=>!t.has(a));return t.add(s),s};for(let r=0;r<4;r++)for(let s=0;s<4;s++){let a=3*s+1,o=3*r+1,l=r<2?s<2?"res":"biz":s<2?"old":"ind";(s+r)%2===0?(n.push({n:e++,zone:l,cells:[[a,o],[a,o+1]],bay:i([qt(3*s,o),qt(3*s,o+1)]),face:"w"}),n.push({n:e++,zone:l,cells:[[a+1,o],[a+1,o+1]],bay:i([qt(3*s+3,o+1),qt(3*s+3,o)]),face:"e"})):(n.push({n:e++,zone:l,cells:[[a,o],[a+1,o]],bay:i([qt(a+1,3*r),qt(a,3*r)]),face:"n"}),n.push({n:e++,zone:l,cells:[[a,o+1],[a+1,o+1]],bay:i([qt(a,3*r+3),qt(a+1,3*r+3)]),face:"s"}))}return n}var $g=[["s",0,1],["e",1,0],["n",0,-1],["w",-1,0]];function qg(){let n=new Set,e=[];for(let l=0;l<we;l++)for(let c=0;c<we;c++){let h=_i[qt(c,l)];if(!Ip[h]||n.has(qt(c,l)))continue;n.add(qt(c,l));let u=[[c,l]];for(let[p,d]of[[1,0],[0,1]]){let m=c+p,_=l+d;if(Js(m,_)===h&&!n.has(qt(m,_))){n.add(qt(m,_)),u.push([m,_]);break}}e.push({zone:Ip[h],cells:u})}let t=l=>{let c=[];for(let[h,u]of l.cells)for(let[p,d,m]of $g)kt(h+d,u+m)&&c.push({c:qt(h+d,u+m),f:p});return c},i=e.filter(l=>t(l).length);if(i.length>jh){let l=new Set;for(let c=0;c<jh;c++)l.add(i[Math.floor((c+.5)*i.length/jh)]);i=i.filter(c=>l.has(c))}let r=new Set([Vt,...lr]),s=[],a=1;for(let l of i){let c=t(l).find(h=>!r.has(h.c));c&&(r.add(c.c),s.push({n:a++,zone:l.zone,cells:l.cells,bay:c.c,face:c.f}))}let o=new Set(s.map(l=>l.cells[0].join()));return{numbered:s,decor:e.filter(l=>!o.has(l.cells[0].join()))}}function Zg(n){let e=[[0,1],[0,-1],[-1,0],[1,0]],[t,i]=Bt(n),r=e.map(([s,a])=>[t+s,i+a]).filter(([s,a])=>kt(s,a)).map(([s,a])=>qt(s,a));if(r.length<4){let s=new Set([n,...r]),a=[...r];for(;a.length&&r.length<4;){let o=a.shift();for(let l of on[o])if(!s.has(l)&&(s.add(l),r.push(l),a.push(l),r.length>=4))break}}return r.slice(0,4)}function ko(n){let e=n&&n.cells&&n.n?n:null,t=e||jg();we=t.n,_i=t.cells.slice(),Vt=_i.indexOf(an.STATION),as=[];for(let i=0;i<we*we;i++)Dp(_i[i])&&as.push(i);if(Vt<0){let i=(we-1)/2;Vt=as.slice().sort((r,s)=>{let[a,o]=Bt(r),[l,c]=Bt(s);return Math.hypot(a-i,o-i)-Math.hypot(l-i,c-i)})[0]??0}on={};for(let i of as){let[r,s]=Bt(i);on[i]=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,o])=>[r+a,s+o]).filter(([a,o])=>kt(a,o)).map(([a,o])=>qt(a,o))}if(Yh.clear(),lr=Zg(Vt),e){let i=qg();Zt=i.numbered,xi=i.decor}else Zt=Yg(),xi=[];Hn=[];for(let i=0;i<we*we;i++)_i[i]===an.PARK&&Hn.push(i);gt=Object.fromEntries(Zt.map(i=>[i.n,i])),$h=Object.fromEntries(Zt.map(i=>[i.bay,i.n])),Xg=e?"m"+we+":"+Kg(_i.join("")):"classic"}function Kg(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0).toString(36)}var Yh=new Map;function hr(n,e){if(n===e)return 0;let t=Yh.get(n);if(!t){t=new Map([[n,0]]);let i=[n];for(;i.length;){let r=i.shift(),s=t.get(r);for(let a of on[r]||[])t.has(a)||(t.set(a,s+1),i.push(a))}Yh.set(n,t)}return t.get(e)??1/0}var qh="taxicity-map-v1";ko(null);function Qs(n,e,t){let i=new mn,r=-n/2,s=-e/2;return t=Math.min(t,n/2,e/2),i.moveTo(r+t,s),i.lineTo(r+n-t,s),i.quadraticCurveTo(r+n,s,r+n,s+t),i.lineTo(r+n,s+e-t),i.quadraticCurveTo(r+n,s+e,r+n-t,s+e),i.lineTo(r+t,s+e),i.quadraticCurveTo(r,s+e,r,s+e-t),i.lineTo(r,s+t),i.quadraticCurveTo(r,s,r+t,s),i}function os(n,e,t,i,r=4){let s=new ut(n,e,t,r*2,r*2,r*2),a=s.attributes.position,o=new P,l=new P(n/2-i,e/2-i,t/2-i);for(let c=0;c<a.count;c++){o.fromBufferAttribute(a,c);let h=new P(Math.max(-l.x,Math.min(l.x,o.x)),Math.max(-l.y,Math.min(l.y,o.y)),Math.max(-l.z,Math.min(l.z,o.z))),u=o.clone().sub(h);u.lengthSq()>1e-9&&u.normalize().multiplyScalar(i),o.copy(h.add(u)),a.setXYZ(c,o.x,o.y,o.z)}return s.computeVertexNormals(),s}function Up(n,e,t,i,r=.03){let s=new En(Qs(n,e,i),{depth:t,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:10});s.rotateX(-Math.PI/2),s.translate(0,0,0);let a=s.attributes.uv,o=s.attributes.position;for(let l=0;l<a.count;l++)a.setXY(l,(o.getX(l)+n/2)/n,1-(o.getZ(l)+e/2)/e);return s}function ln(n,e,t,{srgb:i=!0,aniso:r=8,repeat:s}={}){let a=document.createElement("canvas");a.width=n,a.height=e;let o=a.getContext("2d");t(o,n,e);let l=new Qn(a);return i&&(l.colorSpace=bt),l.anisotropy=r,s&&(l.wrapS=l.wrapT=pn,l.repeat.set(...s)),l}function ni(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function zi(n,e,t,i=.06,r=1,s=1){let a=ni(r),o=n.getImageData(0,0,e,t),l=o.data;for(let c=0;c<l.length;c+=4*s){let h=(a()-.5)*255*i;l[c]+=h,l[c+1]+=h,l[c+2]+=h}n.putImageData(o,0,0)}var ls=15.6,ea=7.8,Np=7.2,Wt=6;function Op(){Wt=(we-1)/2,ls=we+2.6,ea=ls/2,Np=we/2+.7}Op();var Mi=n=>{let[e,t]=Bt(n);return[e-Wt,t-Wt]},Jg={res:"#e9c98f",biz:"#9fb7cc",old:"#dcc49a",ind:"#a8a59c"},Hi={res:"#b5772d",biz:"#2f5f8a",old:"#9a6b2a",ind:"#55524b"};function Zh(n){let e=Np,t=8*e,i=(n%41+41)%41/41*t,r=[[0,e,1,0,e],[e,e,0,-1,2*e],[e,-e,-1,0,2*e],[-e,-e,0,1,2*e],[-e,e,1,0,e]],s=i;for(let[a,o,l,c,h]of r){if(s<=h)return[a+l*s,o+c*s];s-=h}return[0,e]}async function kp(n){Op();try{await document.fonts.load("900 40px Heebo"),await document.fonts.load("700 40px Heebo")}catch{}let e=4096,t=e/ls,i=we/2,r=document.createElement("canvas");r.width=r.height=e;let s=r.getContext("2d"),a=f=>(f+ea)*t,o=ni(7),l=(f,g,y=0)=>[a(f-Wt-.5+y),a(g-Wt-.5+y),(1-2*y)*t,(1-2*y)*t],c=(f,g)=>Js(f,g)===an.MAIN||Js(f,g)===an.STATION,h=(f,g)=>f>=0&&g>=0&&f<we&&g<we;s.fillStyle="#17181b",s.fillRect(0,0,e,e);let u=.18*t,p=a(-i-.12),d=a(i+.12);for(let f=0;f*u<e;f++)for(let g=0;g<2;g++)s.fillStyle=(f+g)%2?"#f2b705":"#111",s.fillRect(p-(g+1)*u,f*u,u,u),s.fillRect(d+g*u,f*u,u,u),s.fillRect(f*u,p-(g+1)*u,u,u),s.fillRect(f*u,d+g*u,u,u);s.fillStyle="#17181b",s.fillRect(0,0,e,p-2*u),s.fillRect(0,d+2*u,e,e),s.fillRect(0,0,p-2*u,e),s.fillRect(d+2*u,0,e,e),s.textAlign="center",s.textBaseline="middle";for(let f=0;f<=40;f++){let[g,y]=Zh(f),x=.92*t,M=a(g),R=a(y);s.save(),s.translate(M,R);let A=f===40?"#f2b705":f%10===0?"#3a3d44":"#26282d";s.fillStyle=A,cs(s,-x/2,-x/2,x,x,.12*t),s.fill(),s.strokeStyle=f===40?"#fff3c2":"#4b4f57",s.lineWidth=.025*t,s.stroke(),s.fillStyle=f===40?"#111":f%10===0?"#f2b705":"#b9bdc6",s.font=`900 ${.36*t}px Heebo`,s.fillText(String(f),0,f===40?-.12*t:0),f===40&&(s.font=`900 ${.2*t}px Heebo`,s.fillText("FINISH",0,.22*t)),s.restore()}s.fillStyle="#c9c4ba",s.fillRect(a(-i),a(-i),we*t,we*t),s.strokeStyle="rgba(0,0,0,.07)",s.lineWidth=2;for(let f=-i;f<=i;f+=.25)s.beginPath(),s.moveTo(a(f),a(-i)),s.lineTo(a(f),a(i)),s.stroke(),s.beginPath(),s.moveTo(a(-i),a(f)),s.lineTo(a(i),a(f)),s.stroke();for(let f of Hn){let[g,y]=Bt(f),[x,M,R,A]=l(g,y,0),C=(H,J)=>H>=0&&H<we&&Hn.includes(J*we+H),v=.03*t,b=C(g-1,y)?0:v,S=C(g+1,y)?0:v,w=C(g,y-1)?0:v,T=C(g,y+1)?0:v,O=x+b,E=M+w,N=R-b-S,F=A-w-T;s.fillStyle="#5f9a45",s.fillRect(O,E,N,F);for(let H=0;H<260;H++)s.fillStyle=`rgba(${40+o()*50},${100+o()*60},${30+o()*30},.5)`,s.fillRect(O+o()*N,E+o()*F,3+o()*5,3+o()*5);s.fillStyle="rgba(120,110,95,.9)";let W=.035*t;b&&s.fillRect(O,E,W,F),S&&s.fillRect(O+N-W,E,W,F),w&&s.fillRect(O,E,N,W),T&&s.fillRect(O,E+F-W,N,W)}for(let f of[...Zt,...xi])for(let[g,y]of f.cells){let[x,M,R,A]=l(g,y,.04);if(s.fillStyle=Jg[f.zone],s.fillRect(x,M,R,A),f.zone==="res")for(let C=0;C<18;C++)s.fillStyle=`rgba(${70+o()*30},${120+o()*40},${60+o()*20},.55)`,s.beginPath(),s.arc(x+o()*R,M+o()*A,(.04+o()*.06)*t,0,7),s.fill();if(f.zone==="old"){s.strokeStyle="rgba(120,85,40,.25)",s.lineWidth=3;for(let C=0;C<6;C++)s.beginPath(),s.moveTo(x,M+C/6*A),s.lineTo(x+R,M+C/6*A),s.stroke()}if(f.zone==="ind"&&(s.strokeStyle="rgba(242,183,5,.55)",s.lineWidth=6,s.setLineDash([18,14]),s.strokeRect(x+10,M+10,R-20,A-20),s.setLineDash([])),f.zone==="biz"){s.strokeStyle="rgba(255,255,255,.35)",s.lineWidth=2;for(let C=1;C<5;C++)s.beginPath(),s.moveTo(x+C*R/5,M),s.lineTo(x+C*R/5,M+A),s.stroke()}}{let f=.15*t,g=.075*t;for(let y of[...Zt,...xi])for(let[x,M]of y.cells){let[R,A,C,v]=l(x,M,0);for(let[b,S]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!kt(x+b,M+S))continue;let w=b>0?R+C-f:R,T=S>0?A+v-f:A,O=b?f:C,E=S?f:v;s.fillStyle="#bdb8ae",s.fillRect(w,T,O,E),s.strokeStyle="rgba(70,64,56,.28)",s.lineWidth=2;for(let N=0;N<=(b?E:O);N+=g)s.beginPath(),b?(s.moveTo(w,T+N),s.lineTo(w+O,T+N)):(s.moveTo(w+N,T),s.lineTo(w+N,T+E)),s.stroke();s.fillStyle="#e4e0d6",b?s.fillRect(b>0?w+O-6:w,T,6,E):s.fillRect(w,S>0?T+E-6:T,O,6)}}}for(let f=0;f<we;f++)for(let g=0;g<we;g++){if(!kt(g,f))continue;let y=cr(f*we+g)>=2,[x,M,R,A]=l(g,f,0);if(y)s.fillStyle="#2e3035",s.fillRect(x-1,M-1,R+2,A+2);else{let C=.2*t,v=(H,J)=>h(H,J)&&!kt(H,J),b=v(g-1,f)?C:0,S=v(g+1,f)?C:0,w=v(g,f-1)?C:0,T=v(g,f+1)?C:0,O=x+b,E=M+w,N=R-b-S,F=A-w-T;s.fillStyle="#6d625a",s.fillRect(O,E,N,F),s.strokeStyle="rgba(30,25,20,.35)",s.lineWidth=3;let W=.11*t;for(let H=E;H<E+F;H+=W)for(let J=O+Math.round((H-E)/W)%2*W/2;J<O+N;J+=W)s.strokeRect(J,H,W,W)}}zi(s,e,e,.05,3,2),s.lineCap="butt";for(let f=0;f<we;f++)for(let g=0;g<we;g++){if(Js(g,f)!==an.MAIN)continue;let y=c(g-1,f)||c(g+1,f),x=c(g,f-1)||c(g,f+1),M=a(g-Wt),R=a(f-Wt);if(y&&x){let[C,v,b,S]=l(g,f,0);s.fillStyle="#2b2d32",s.fillRect(C,v,b,S),s.fillStyle="rgba(255,255,255,.85)";for(let w=0;w<6;w++){let T=(.1+w*.14)*t,O=.07*t,E=.16*t;c(g,f-1)&&s.fillRect(C+T,v-E-4,O,E),c(g,f+1)&&s.fillRect(C+T,v+S+4,O,E),c(g-1,f)&&s.fillRect(C-E-4,v+T,E,O),c(g+1,f)&&s.fillRect(C+b+4,v+T,E,O)}continue}s.strokeStyle="rgba(255,255,255,.85)",s.lineWidth=.035*t,s.setLineDash([.22*t,.18*t]),s.beginPath(),x&&!y?(s.moveTo(M,R-.5*t),s.lineTo(M,R+.5*t)):(s.moveTo(M-.5*t,R),s.lineTo(M+.5*t,R)),s.stroke(),s.setLineDash([]),s.strokeStyle="rgba(242,183,5,.8)",s.lineWidth=.025*t;let A=(C,v)=>!c(C,v);(x&&!y||!y&&!x)&&(A(g-1,f)&&(s.beginPath(),s.moveTo(M-.44*t,R-.5*t),s.lineTo(M-.44*t,R+.5*t),s.stroke()),A(g+1,f)&&(s.beginPath(),s.moveTo(M+.44*t,R-.5*t),s.lineTo(M+.44*t,R+.5*t),s.stroke())),y&&!x&&(A(g,f-1)&&(s.beginPath(),s.moveTo(M-.5*t,R-.44*t),s.lineTo(M+.5*t,R-.44*t),s.stroke()),A(g,f+1)&&(s.beginPath(),s.moveTo(M-.5*t,R+.44*t),s.lineTo(M+.5*t,R+.44*t),s.stroke()))}s.strokeStyle="rgba(255,255,255,.18)",s.lineWidth=.012*t;for(let f=0;f<we;f++)for(let g=0;g<we;g++)if(kt(g,f)){let[y,x,M,R]=l(g,f,.03);s.strokeRect(y,x,M,R)}for(let f of Zt){let[g,y]=Bt(f.bay),[x,M,R,A]=l(g,y,.08);s.strokeStyle="#f2b705",s.lineWidth=.05*t,s.setLineDash([.12*t,.07*t]),s.strokeRect(x,M,R,A),s.setLineDash([]);let C=x+R/2,v=M+A/2;s.fillStyle=Hi[f.zone],s.beginPath(),s.arc(C,v,.27*t,0,7),s.fill(),s.strokeStyle="#fff",s.lineWidth=.035*t,s.stroke(),s.fillStyle="#fff",s.font=`900 ${.3*t}px Heebo`,s.textAlign="center",s.textBaseline="middle",s.fillText(String(f.n),C,v+.02*t)}let m=["#e8b100","#e0453a","#2f86e0","#2fb36a"];lr.forEach((f,g)=>{let[y,x]=Bt(f),[M,R,A,C]=l(y,x,.1);s.strokeStyle=m[g],s.lineWidth=.06*t,cs(s,M,R,A,C,.12*t),s.stroke()});{let[f,g]=Bt(Vt),y=a(f-Wt),x=a(g-Wt),M=.47*t;for(let R=0;R<24;R++)s.fillStyle=R%2?"#111":"#f2b705",s.beginPath(),s.moveTo(y,x),s.arc(y,x,M,R/24*Math.PI*2,(R+1)/24*Math.PI*2),s.fill();s.fillStyle="#f2b705",s.beginPath(),s.arc(y,x,M*.72,0,7),s.fill(),s.fillStyle="#111",s.font=`900 ${.2*t}px Heebo`,s.fillText("TAXI",y,x+.01*t)}zi(s,e,e,.025,9,1);let _=new Qn(r);return _.colorSpace=bt,_.anisotropy=n.capabilities.getMaxAnisotropy(),_}function cs(n,e,t,i,r,s){n.beginPath(),n.moveTo(e+s,t),n.arcTo(e+i,t,e+i,t+r,s),n.arcTo(e+i,t+r,e,t+r,s),n.arcTo(e,t+r,e,t,s),n.arcTo(e,t,e+i,t,s),n.closePath()}function Fp(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new ot,c=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let p=0;p<n.length;++p){let d=n[p].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Bp(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][p]);let m=Bp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Bp(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new pt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,d=h.count;p<d;p++)for(let m=0;m<t;m++){let _=h.getComponent(p,m);o.setComponent(p+u,m,_)}}else a.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var Kh=(n=0,e=0,t=0)=>new P(n,e,t),Ke=Math.PI,Bo=11,et=()=>(Bo=Bo*16807%2147483647,Bo/2147483647),zp=n=>{Bo=n};function ge(n,e,t,i=.1,r=3){i=Math.min(i,n*.45,e*.45,t*.45);let s=new mn,a=n/2-i,o=t/2-i;s.moveTo(-a,-o),s.lineTo(a,-o),s.lineTo(a,o),s.lineTo(-a,o),s.closePath();let l=new En(s,{depth:e-2*i,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:r,curveSegments:2});return l.rotateX(-Ke/2),l.translate(0,-(e-2*i)/2,0),l.computeVertexNormals(),l}var Jh=(n,e=40)=>new ki(n.map(t=>new ee(t[0],t[1])),e),qe=(n,e,t,i=24)=>new Gt(n,e,t,i),ta=(n,e,t=32,i=8,r=!1)=>new js(new Hs(n.map(s=>s.isVector3?s:Kh(...s)),r,"centripetal"),t,e,i,r),Fo=class{constructor(){this.m=new Map}add(e,t,i=0,r=0,s=0,a=0,o=0,l=0,c=1,h=c,u=c){e=e.index?e.toNonIndexed():e.clone();for(let d of Object.keys(e.attributes))["position","normal","uv"].includes(d)||e.deleteAttribute(d);e.attributes.uv||e.setAttribute("uv",new Ce(new Float32Array(e.attributes.position.count*2),2));let p=new Le().compose(Kh(i,r,s),new At().setFromEuler(new $t(a,o,l,"YXZ")),Kh(c,h,u));return e.applyMatrix4(p),(this.m.get(t)||this.m.set(t,[]).get(t)).push(e),this}build({cast:e=!0,receive:t=!0}={}){let i=new Et;for(let[r,s]of this.m){let a=Fp(s,!1),o=new ye(a,r);o.castShadow=e,o.receiveShadow=t,i.add(o)}return i}};function Gn(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,[t,t.getContext("2d")]}function wn(n,{srgb:e=!0,repeat:t=1,aniso:i=8}={}){let r=new Qn(n);return e&&(r.colorSpace=bt),r.anisotropy=i,t!==1&&(r.wrapS=r.wrapT=pn,r.repeat.set(t,t)),r}function Gi(n,e,t,i=.06,r=9e3,s="#fff",a="#000"){for(let o=0;o<r;o++)n.globalAlpha=i*Math.random(),n.fillStyle=Math.random()<.5?s:a,n.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1+Math.random()*2);n.globalAlpha=1}var Ue=n=>new ke({roughness:.75,...n}),Tn=1;function bi(n,e={}){let[r,s]=Gn(256,128),[a,o]=Gn(256,128);o.fillStyle="#000",o.fillRect(0,0,256,128);let l=e.lit??.3,c=(d,m,_,f,g,y)=>{d.beginPath(),y?(d.moveTo(m,_+g),d.lineTo(m,_+f/2),d.arc(m+f/2,_+f/2,f/2,Ke,0),d.lineTo(m+f,_+g),d.closePath()):d.rect(m,_,f,g)},h=(d,m,_,f,g,y,x="#24303c")=>{let M=Math.random()<l;s.fillStyle=y,c(s,d-4,m-4,_+8,f+8,g),s.fill(),s.fillStyle=M?"#ffd690":x,c(s,d,m,_,f,g),s.fill(),M?(o.fillStyle="#ffc878",c(o,d,m,_,f,g),o.fill()):(s.fillStyle="rgba(255,255,255,.13)",s.fillRect(d+3,m+_*.3,_*.3,f*.4)),s.fillStyle=y,s.fillRect(d+_/2-2,m+(g?_*.2:0),4,f-(g?_*.2:0)),s.fillRect(d,m+f*.55,_,3),s.fillStyle="rgba(0,0,0,.35)",s.fillRect(d-6,m+f+4,_+12,6),s.fillStyle="rgba(255,255,255,.3)",s.fillRect(d-6,m+f+3,_+12,2)};if(n==="stone"){s.fillStyle="#cdb68e",s.fillRect(0,0,256,128);for(let d=0;d<6;d++){let m=d*128/6;for(let _=d%2*22-22;_<256;_+=44)s.fillStyle=`rgb(${215+Math.random()*25|0},${192+Math.random()*22|0},${150+Math.random()*22|0})`,s.fillRect(_+1,m+1,42,128/6-2)}Gi(s,256,128,.1,1500,"#fff","#5a4020");for(let d of[44,168])h(d,30,44,70,!0,"#8c7552")}else if(n==="plaster"){s.fillStyle=e.color||"#efe6d6",s.fillRect(0,0,256,128),Gi(s,256,128,.08,1500,"#fff","#000");for(let d of[40,164]){h(d,28,52,62,!1,"#f7f4ee"),s.fillStyle=e.shutter||"#5d7f9a";for(let m=0;m<7;m++)s.fillRect(d-18,26+m*9.5,12,6),s.fillRect(d+58,26+m*9.5,12,6)}s.fillStyle="rgba(0,0,0,.18)",s.fillRect(0,122,256,6)}else if(n==="glass"){let d=s.createLinearGradient(0,0,0,128);d.addColorStop(0,e.color||"#5c78a8"),d.addColorStop(1,e.color2||"#2d3c5c"),s.fillStyle=d,s.fillRect(0,0,256,128);for(let m=0;m<8;m++)Math.random()<l&&(s.fillStyle="rgba(255,214,150,.85)",s.fillRect(m*32+3,8,26,106),o.fillStyle="#ffcf88",o.fillRect(m*32+3,8,26,106));s.fillStyle="rgba(255,255,255,.16)",s.beginPath(),s.moveTo(0,0),s.lineTo(90,0),s.lineTo(30,128),s.lineTo(0,128),s.fill(),s.fillStyle="#1b2230";for(let m=0;m<=8;m++)s.fillRect(m*32-1,0,3,128);s.fillRect(0,114,256,14)}else if(n==="corrugated"){s.fillStyle=e.color||"#8a9aa6",s.fillRect(0,0,256,128);for(let d=0;d<256;d+=8)s.fillStyle="rgba(255,255,255,.18)",s.fillRect(d,0,3,128),s.fillStyle="rgba(0,0,0,.18)",s.fillRect(d+4,0,3,128);Gi(s,256,128,.15,900,"#c97a3a","#000")}else if(n==="school"){s.fillStyle="#efe2c8",s.fillRect(0,0,256,128),s.fillStyle=e.color||"#d9643a",s.fillRect(0,106,256,10),Gi(s,256,128,.06,800,"#fff","#000");for(let d of[18,82,146,210])h(d,24,34,58,!1,"#3a5a8a")}else if(n==="brick"){s.fillStyle="#7a3a2a",s.fillRect(0,0,256,128);let d=8,m=24;for(let _=0;_<128;_+=d)for(let f=_/d%2*m/2-m;f<256;f+=m)s.fillStyle=`rgb(${150+Math.random()*40|0},${62+Math.random()*26|0},${44+Math.random()*18|0})`,s.fillRect(f+1,_+1,m-2,d-2);Gi(s,256,128,.12,1200,"#e0b090","#2a0f08");for(let _ of[30,150]){s.fillStyle="#c9b8a0",s.fillRect(_-6,22,88,6),s.fillRect(_-6,96,88,8),s.fillStyle="#2f3a40",s.fillRect(_,28,76,68),Math.random()<(e.lit??.2)&&(o.fillStyle="#ffc878",o.fillRect(_,28,76,68),s.fillStyle="rgba(255,214,150,.8)",s.fillRect(_,28,76,68)),s.fillStyle="#3d4a50";for(let g=1;g<4;g++)s.fillRect(_+g*19-1,28,3,68);for(let g=1;g<3;g++)s.fillRect(_,28+g*22.6-1,76,3)}}let u=wn(r);u.wrapS=u.wrapT=pn;let p=wn(a);return p.wrapS=p.wrapT=pn,Ue({map:u,emissive:"#ffffff",emissiveMap:p,emissiveIntensity:.75,roughness:n==="glass"?.2:.85,metalness:n==="glass"?.35:0})}function cn(n,e,t,i=2,r=Tn){let s=new ut(n,e,t),a=s.attributes.uv,o=[[t,e],[t,e],[0,0],[0,0],[n,e],[n,e]];for(let l=0;l<6;l++)for(let c=0;c<4;c++){let h=l*4+c,[u,p]=o[l];a.setXY(h,a.getX(h)*u/i,a.getY(h)*p/r)}return s}function zo(n,e,t=6){let[i,r]=Gn(128,64);for(let s=0;s<t;s++)r.fillStyle=s%2?e:n,r.fillRect(s*128/t,0,128/t+1,64);return r.fillStyle="rgba(0,0,0,.18)",r.fillRect(0,54,128,10),Ue({map:wn(i),roughness:.7,side:Zs})}function Qg(){let[n,e]=Gn(256);e.fillStyle="#8e3624",e.fillRect(0,0,256,256);for(let i=0;i<16;i++)for(let r=0;r<17;r++){let s=r*16+i%2*8-8,a=i*16;e.fillStyle=`rgb(${165+Math.random()*40|0},${62+Math.random()*22|0},${40+Math.random()*12|0})`,e.beginPath(),e.ellipse(s+8,a+9,7.5,9,0,0,Ke),e.fill()}let t=wn(n);return t.wrapS=t.wrapT=pn,t.repeat.set(3,3),Ue({map:t,roughness:.65})}function ev(){let[n,e]=Gn(128);e.fillStyle="#f3ecd8",e.beginPath(),e.arc(64,64,60,0,Ke*2),e.fill(),e.strokeStyle="#2a2a2a",e.lineWidth=5,e.stroke();for(let i=0;i<12;i++){let r=i/12*Ke*2;e.lineWidth=i%3?2:5,e.beginPath(),e.moveTo(64+Math.cos(r)*46,64+Math.sin(r)*46),e.lineTo(64+Math.cos(r)*55,64+Math.sin(r)*55),e.stroke()}e.lineWidth=5,e.beginPath(),e.moveTo(64,64),e.lineTo(64,26),e.moveTo(64,64),e.lineTo(92,74),e.stroke();let t=wn(n);return Ue({map:t,emissive:"#ffe9b0",emissiveIntensity:.35,emissiveMap:t})}function tv(){let[n,e]=Gn(128);e.fillStyle="#5a7fb0",e.beginPath(),e.arc(64,64,60,0,Ke*2),e.fill(),e.strokeStyle="#e8d9b0",e.lineWidth=10,e.stroke(),e.lineWidth=7,e.strokeStyle="#f3e6c0";for(let i of[-1,1])e.beginPath(),e.moveTo(64,64-38*i),e.lineTo(97,64+19*i),e.lineTo(31,64+19*i),e.closePath(),e.stroke();let t=wn(n);return Ue({map:t,emissive:"#ffd890",emissiveIntensity:.5,emissiveMap:t})}function Qh(n,e,t){let[i,r]=Gn(256,64);return r.fillStyle=e,r.fillRect(0,0,256,64),r.fillStyle=t,r.font="900 40px Heebo, Arial",r.textAlign="center",r.textBaseline="middle",r.fillText(n,128,34),Ue({map:wn(i),emissive:"#ffffff",emissiveMap:wn(i),emissiveIntensity:.5})}function nv(){let[n,e]=Gn(64,128);e.fillStyle="#a9aeb3",e.fillRect(0,0,64,128);for(let t=0;t<128;t+=8)e.fillStyle="rgba(255,255,255,.35)",e.fillRect(0,t,64,2),e.fillStyle="rgba(0,0,0,.28)",e.fillRect(0,t+5,64,3);return Gi(e,64,128,.12,400,"#fff","#3a2a1a"),Ue({map:wn(n),roughness:.55,metalness:.5})}function iv(){let[n,e]=Gn(64,64);e.fillStyle="#f2b705",e.fillRect(0,0,64,64),e.fillStyle="#1b1b1b";for(let t=-64;t<128;t+=22)e.beginPath(),e.moveTo(t,0),e.lineTo(t+11,0),e.lineTo(t+75,64),e.lineTo(t+64,64),e.fill();return Ue({map:wn(n),roughness:.5})}function Hp(n="#9a958c",e="#c8c2b6",t="#5a564f"){let[i,r]=Gn(256);r.fillStyle=n,r.fillRect(0,0,256,256),Gi(r,256,256,.25,5e3,e,t),r.strokeStyle="rgba(60,56,50,.45)",r.lineWidth=2;for(let a=0;a<=4;a++)r.beginPath(),r.moveTo(a*64,0),r.lineTo(a*64,256),r.stroke();let s=wn(i);return s.wrapS=s.wrapT=pn,s.repeat.set(1.5,1.5),Ue({map:s,roughness:.95})}function Gp(n){let e={stone:bi("stone",{lit:.3}),stoneP:Ue({color:"#d8c39c",roughness:.9}),plaster:["#efe3cf","#e9d2b2","#dfe6e3","#f1dccb","#e6d6bf"].map((v,b)=>bi("plaster",{color:v,shutter:["#5d7f9a","#7a8f5a","#9a6a4a","#6a6a7a","#4f7f7a"][b],lit:.28})),white:bi("plaster",{color:"#f4f1ea",shutter:"#3f6f8f",lit:.3}),school:bi("school",{lit:.2}),glass:bi("glass",{lit:.45}),glass2:bi("glass",{color:"#6a5c9a",color2:"#2e2850",lit:.4}),glass3:bi("glass",{color:"#4f8a94",color2:"#1f3a44",lit:.4}),tin:bi("corrugated",{lit:0}),roof:Hp(),roofStone:Hp("#cfb07a","#ead2a0","#8a6a3a"),roofTile:Qg(),parapet:Ue({color:"#cbb48a",roughness:.9}),dome:Ue({color:"#d4a23c",metalness:.65,roughness:.3}),stoneDome:Ue({color:"#d6c7a4",roughness:.85}),domeW:Ue({color:"#e8e2d6",roughness:.6}),tank:Ue({color:"#f2f2ee",roughness:.45,metalness:.2}),panel:new gn({color:"#1d2f5a",roughness:.15,metalness:.5,clearcoat:1}),black:Ue({color:"#1e2024",roughness:.5}),steel:Ue({color:"#8c939c",metalness:.8,roughness:.35}),dark:Ue({color:"#2a2d33",metalness:.5,roughness:.5}),door:Ue({color:"#3b2a1d",roughness:.6}),shopGlass:new gn({color:"#2a3a46",roughness:.08,metalness:.3,emissive:"#ffcf8a",emissiveIntensity:.35,clearcoat:1}),wood:Ue({color:"#7a5634",roughness:.85}),leaf:Ue({color:"#3f7f38",roughness:.9}),leaf2:Ue({color:"#2f6a2e",roughness:.9}),leaf3:Ue({color:"#56913c",roughness:.9}),trunk:Ue({color:"#5a3e26"}),hedge:Ue({color:"#2c5e2a",roughness:1}),yellow:Ue({color:"#e0b630",roughness:.5}),red:Ue({color:"#c0392b",roughness:.5}),pool:new gn({color:"#4fc3e6",roughness:.05,clearcoat:1,emissive:"#1a6f8a",emissiveIntensity:.25}),bulb:Ue({color:"#fff4d6",emissive:"#ffd98a",emissiveIntensity:2.2}),pole:Ue({color:"#3a3f46",metalness:.7,roughness:.4}),tire:Ue({color:"#141414",roughness:.8}),carGlass:new gn({color:"#1c2630",roughness:.05,metalness:.4,clearcoat:1}),whiteP:Ue({color:"#f4f2ec",roughness:.5}),fence:Ue({color:"#e8e8e8",roughness:.5,metalness:.3}),rubber:Ue({color:"#c0503a",roughness:.9}),water:new gn({color:"#3a9ad0",roughness:.05,clearcoat:1,emissive:"#0d4a6a",emissiveIntensity:.3}),brick:bi("brick",{lit:.25}),brickP:Ue({color:"#9a4a36",roughness:.85}),concrete:Ue({color:"#b9b5ac",roughness:.9}),rollup:nv(),hazard:iv(),barrel:[Ue({color:"#2f6fb0",roughness:.45,metalness:.3}),Ue({color:"#c0392b",roughness:.45,metalness:.3}),Ue({color:"#3f8a4a",roughness:.45,metalness:.3})],gasRed:Ue({color:"#d42a1e",roughness:.4}),gasCanopy:Ue({color:"#f3f1ea",roughness:.5}),canopyLight:Ue({color:"#fff",emissive:"#fff5dc",emissiveIntensity:1.2})},t=[zo("#d4473a","#f3ece0"),zo("#2f86b8","#f3ece0"),zo("#3f9a52","#f3ece0"),zo("#e0b630","#7a4a1a")],i=["#e74c3c","#f39c12","#f1c40f","#27ae60","#8e44ad"].map(v=>Ue({color:v,roughness:.5})),r=["#c0392b","#ecf0f1","#2c3e50","#2980b9","#7f8c8d","#f1c40f","#ecf0f1"].map(v=>new gn({color:v,roughness:.3,metalness:.5,clearcoat:1})),s=ev(),a=tv(),o=Qh("\u05D3\u05DC\u05E7  \u26FD\uFE0E","#d42a1e","#fff"),l=Qh("\u05D1\u05D9\u05EA \u05E1\u05E4\u05E8","#2a5a9a","#fff"),c=["\u05DE\u05DB\u05D5\u05DC\u05EA","\u05E4\u05DC\u05D0\u05E4\u05DC","\u05D9\u05E8\u05E7\u05D5\u05EA","\u05DE\u05D0\u05E4\u05D9\u05D9\u05D4","\u05E7\u05E4\u05D4","\u05E1\u05E4\u05E8\u05D9\u05DD","\u05E4\u05D9\u05E6\u05D4","\u05E0\u05E2\u05DC\u05D9\u05D9\u05DD"].map((v,b)=>Qh(v,["#e0b630","#d4473a","#3f9a52","#2f86b8"][b%4],b%4===0?"#3a2a00":"#fff"));function h(v,b,S,w,T){let O=Math.cos(S),E=Math.sin(S);return{w,d:T,yaw:S,c:{x:v,z:b},at(N,F){return{x:v+N*O+F*E,z:b-N*E+F*O}},put(N,F,W=0,H=0,J=0,oe=0,Z=0,ie=0,he=1,ve=he,ue=he){n.add(N,F,v+W*O+J*E,H,b-W*E+J*O,oe,Z+S,ie,he,ve,ue)}}}let u=(v,b,S,w=.45)=>!v.keep||Math.hypot(b,S)>v.keep+w,p=(v,b,S,w)=>{if(u(v,b,w+.05,.55)){v.put(ge(.9,.04,.62,.02),e.panel,b,S+.24,w+.22,.62),v.put(ge(.92,.02,.64,.01),e.steel,b,S+.215,w+.22,.62),v.put(qe(.16,.16,.9,18),e.tank,b,S+.5,w-.2,0,0,Ke/2);for(let T of[-.38,.38])v.put(ge(.04,.36,.04,.01),e.steel,b+T,S+.17,w-.2),v.put(ge(.04,.04,.5,.01),e.steel,b+T,S+.03,w+.05),v.put(ge(.04,.16,.04,.01),e.steel,b+T,S+.08,w+.42)}},d=(v,b,S,w)=>{u(v,b,w,.5)&&(v.put(ge(.75,.6,.65,.03),e.stoneP,b,S+.3,w),v.put(ge(.85,.06,.75,.02),e.parapet,b,S+.62,w),v.put(ge(.3,.45,.04,.01),e.door,b+.12,S+.23,w+.33))},m=(v,b,S,w)=>{if(u(v,b,w,.25)){v.put(qe(.22,.22,.38,18),e.black,b,S+.27,w);for(let[T,O]of[[-.14,-.14],[.14,-.14],[-.14,.14],[.14,.14]])v.put(ge(.03,.1,.03,.01),e.steel,b+T,S+.05,w+O)}},_=(v,b,S,w,T=0)=>{v.put(ge(.42,.3,.22,.03),e.tank,b,S,w,0,T),v.put(new zn(.1,16),e.dark,b+Math.sin(T)*.115,S,w+Math.cos(T)*.115,0,T)},f=(v,b,S,w,T=e.parapet,O=e.roof)=>{v.put(ge(b,.18,.1,.02),T,0,w+.09,S/2-.05),v.put(ge(b,.18,.1,.02),T,0,w+.09,-S/2+.05),v.put(ge(.1,.18,S,.02),T,b/2-.05,w+.09,0),v.put(ge(.1,.18,S,.02),T,-b/2+.05,w+.09,0),v.put(new ut(b-.1,.04,S-.1),O,0,w+.02,0)},g=(v,b,S,w,T)=>{let O=Math.max(2,Math.round(T/.16));v.put(ge(T,.08,.45,.02),e.stoneP,b,S,w+.22);for(let E=0;E<=O;E++)v.put(qe(.015,.015,.3,5),e.dark,b-T/2+E*T/O,S+.19,w+.42);v.put(ge(T,.035,.035,.01),e.dark,b,S+.34,w+.42);for(let E of[-1,1])v.put(ge(.035,.035,.42,.01),e.dark,b+E*T/2,S+.34,w+.22)},y=(v,b,S,w=.5,T=.8)=>{v.put(ge(w+.12,T+.08,.06,.02),e.stoneP,b,(T+.08)/2,S+.01),v.put(ge(w,T,.06,.02),e.door,b,T/2,S+.04)},x=(v,b,S=1)=>{n.add(qe(.07*S,.11*S,1*S,8),e.trunk,v,.5*S,b);let w=[e.leaf,e.leaf2,e.leaf3][et()*3|0];n.add(new Fi(.62*S,1),w,v,1.35*S,b,et(),et(),0,1,.85,1),n.add(new Fi(.42*S,1),w,v+.28*S,1.7*S,b-.15*S),n.add(new Fi(.38*S,1),w,v-.25*S,1.55*S,b+.2*S)},M=(v,b,S=1)=>{n.add(ta([[v,0,b],[v+.1*S,1.2*S,b],[v+.25*S,2.3*S,b+.05]],.07*S,10,6),e.trunk);for(let w=0;w<7;w++){let T=w/7*Ke*2;n.add(ta([[v+.25*S,2.3*S,b+.05],[v+.25*S+Math.cos(T)*.5*S,2.45*S,b+.05+Math.sin(T)*.5*S],[v+.25*S+Math.cos(T)*.95*S,2.05*S,b+.05+Math.sin(T)*.95*S]],.06*S,8,4),e.leaf)}},R=(v,b,S,w=0)=>{v.put(ge(.8,.06,.25,.02),e.wood,b,.28,S,0,w),v.put(ge(.8,.22,.05,.02),e.wood,b-Math.sin(w)*.12,.42,S-Math.cos(w)*.12,0,w);for(let T of[-.32,.32])v.put(ge(.05,.28,.22,.01),e.dark,b+Math.cos(w)*T,.14,S-Math.sin(w)*T,0,w)},A=(v,b,S,w=0)=>{let T=r[et()*r.length|0],O=Math.cos(w),E=Math.sin(w),N=(F,W)=>[b+F*O+W*E,S-F*E+W*O];v.put(ge(.8,.32,1.7,.12),T,b,.3,S,0,w),v.put(ge(.7,.28,.9,.1),e.carGlass,...[N(0,-.05)].flatMap(([F,W])=>[F,.56,W]),0,w);for(let F of[-1,1])for(let W of[-1,1]){let[H,J]=N(F*.38,W*.55);v.put(qe(.16,.16,.12,14),e.tire,H,.16,J,0,w,Ke/2)}};return{M:e,lot:h,tree:x,palm:M,bench:R,car:A,solar:p,stoneHouse(v,b=2){let S=v.w,w=v.d,T=b*Tn+.25;return v.put(cn(S,T,w,2.2),e.stone,0,T/2,0),f(v,S+.06,w+.06,T,e.stoneP,e.roofStone),y(v,(et()-.5)*(S-1),w/2,.5,.75),b>1&&g(v,(et()-.5)*(S-1.4),Tn+.05,w/2,Math.min(1.2,S*.4)),p(v,-S/2+.7,T,w/2-.75),d(v,S/2-.55,T,-w/2+.5),et()<.35&&u(v,-S*.1,-w*.15,Math.min(.55,S*.18))?v.put(new tn(Math.min(.55,S*.18),28,14,0,Ke*2,0,Ke/2),e.stoneDome,-S*.1,T,-w*.15,0,0,0,1,.75,1):m(v,-S/2+.45,T,-w/2+.45),_(v,S/2+.11,Tn*.7,0,Ke/2),T+.04},clockTower(v){v.put(cn(1.5,5.2,1.5,1.5),e.stone,0,5.2/2,0),v.put(ge(1.5+.25,.2,1.5+.25,.05),e.parapet,0,5.2,0),v.put(ge(1.5+.25,.15,1.5+.25,.05),e.parapet,0,2.2,0);for(let w=0;w<4;w++){let T=w*Ke/2;v.put(new zn(.48,32),s,Math.sin(T)*(1.5/2+.02),5.2-.9,Math.cos(T)*(1.5/2+.02),0,T)}v.put(new Bi(1.15,1.5,4,1),e.dome,0,5.2+.85,0,0,Ke/4),v.put(qe(.03,.03,.7,6),e.dark,0,5.2+1.9,0),y(v,0,1.5/2,.6,1)},flats(v,b=3){let S=v.w,w=v.d,T=b*Tn+.2,O=e.plaster[et()*5|0];v.put(cn(S,T,w,2),O,0,T/2,0),f(v,S+.04,w+.04,T,e.stoneP);for(let E=1;E<b;E++)g(v,-S*.24,E*Tn+.02,w/2,S*.38),g(v,S*.24,E*Tn+.02,w/2,S*.38);y(v,0,w/2,.55,.8),v.put(ge(.9,.05,.4,.02),e.dark,0,.92,w/2+.2);for(let E=0;E<Math.max(1,Math.floor((S-.9)/1.05));E++)p(v,-S/2+.6+E*1.05,T,w/2-.75);return d(v,S/2-.5,T,-w/2+.45),m(v,-S/2+.4,T,-w/2+.4),_(v,S/2+.11,Tn*1.6,-.4,Ke/2),_(v,-S/2-.11,Tn*Math.min(2.6,b-.4),.3,-Ke/2),T+.04},shop(v,b=2,S=0){let w=v.w,T=v.d,O=b*Tn+.3,E=e.plaster[et()*5|0];v.put(cn(w,O,T,2),E,0,O/2,0),f(v,w+.04,T+.04,O,e.stoneP);let N=Math.max(1,Math.round(w/1.45)),F=w/N;for(let W=0;W<N;W++){let H=-w/2+(W+.5)*F;v.put(ge(F-.16,.72,.05,.02),e.shopGlass,H,.42,T/2+.01),v.put(ge(F-.08,.06,.08,.02),e.dark,H,.8,T/2+.02),v.put(new ut(F-.1,.03,.6),t[(W+S)%4],H,.98,T/2+.28,.35),v.put(new ut(F-.25,.24,.04),c[(W+S*3)%c.length],H,1.2,T/2+.03)}return p(v,(et()-.5)*(w-1.6),O,-T/2+.75),et()<.6&&d(v,w/2-.5,O,-T/2+.45),_(v,-w/2+.4,O-.45,T/2+.11),O+.04},stall(v,b,S,w){v.put(ge(1.25,.42,.8,.05),e.wood,b,.21,S);for(let T of[-.58,.58])for(let O of[-.36,.36])v.put(qe(.03,.03,1.15,6),e.wood,b+T,.58,S+O);v.put(new ut(1.4,.03,.98),t[w%4],b,1.16,S,.12);for(let T=0;T<8;T++)v.put(new tn(.1,8,6),i[(T+w)%5],b-.45+T%4*.3,.5,S-.15+Math.floor(T/4)*.3)},villa(v){let b=Math.min(2.3,v.w-.7),S=Math.min(1.9,v.d-.9),w=et()<.5?2:1,T=w*Tn+.15,O=-.15,E=-.3;v.put(cn(b,T,S,2),e.white,O,T/2,E),v.put(ge(b+.24,.07,S+.24,.02),e.stoneP,O,T+.03,E),v.put(new Bi(Math.SQRT1_2,.8,4,1),e.roofTile,O,T+.44,E,0,Ke/4,0,b+.35,1,S+.35),v.put(ge(.26,.55,.26,.03),e.stoneP,O+b*.28,T+.55,E-S*.15),y(v,O-b*.2,E+S/2,.42,.72),w===2&&g(v,O+b*.2,Tn+.05,E+S/2,Math.min(1,b*.4));let N=v.w-.1,F=v.d-.1,W=O-b*.2;if(v.put(ge(W+N/2-.3,.3,.14,.06),e.hedge,(-N/2+W-.3)/2,.15,F/2),v.put(ge(N/2-W-.3,.3,.14,.06),e.hedge,(N/2+W+.3)/2,.15,F/2),v.put(ge(.14,.3,F,.06),e.hedge,-N/2,.15,0),v.put(ge(.14,.3,F,.06),e.hedge,N/2,.15,0),v.put(ge(N,.3,.14,.06),e.hedge,0,.15,-F/2),et()<.5)v.put(ge(.5,.05,1.1,.04),e.pool,N/2-.42,.03,-.25);else{let H=v.at(N/2-.45,-F/2+.55);M(H.x,H.z,.6)}},tower(v,b,S){let w=v.w-.35,T=v.d-.35;S=S||[e.glass,e.glass2,e.glass3][et()*3|0],v.put(cn(w+.2,1,T+.2,2,1),e.shopGlass,0,.5,0),v.put(ge(w+.4,.12,T+.4,.04),e.dark,0,1.05,0),v.put(cn(w,b-1.1,T,2,.9),S,0,1.1+(b-1.1)/2,0);for(let E=1;E<4;E++)v.put(ge(w+.06,.06,T+.06,.02),e.dark,0,1.1+E*(b-1.1)/4,0);if(v.put(cn(w*.7,.55,T*.7,2,.55),S,0,b+.27,0),v.keep)for(let E of[-1,1])w*.35-.3>v.keep&&v.put(ge(.4,.2,T*.3,.04),e.tank,E*(w*.35-.3),b+.65,0);else{v.put(ge(w*.3,.3,T*.3,.04),e.dark,w*.1,b+.7,0);for(let E of[-1,1])v.put(qe(.12,.12,.08,16),e.steel,w*.1+E*w*.07,b+.88,0)}let O=v.keep?-(w*.35-.12):-w*.2;return v.put(qe(.03,.05,1.3,6),e.steel,O,b+1.2,-T*.2),v.put(new tn(.06,8,6),e.red,O,b+1.85,-T*.2),b+.56},gas(v){let b=v.w,S=v.d,w=.25;for(let O of[-.85,.85])for(let E of[-.45,.45])v.put(qe(.06,.06,1.5,10),e.whiteP,O,.75,w+E);v.put(ge(2.5,.16,1.5,.04),e.gasCanopy,0,1.58,w),v.put(ge(2.54,.1,1.54,.03),e.gasRed,0,1.47,w),v.put(new ut(2.2,.02,1.2),e.canopyLight,0,1.49,w);for(let O of[-.5,.5])v.put(ge(.5,.12,.3,.03),e.stoneP,O,.06,w),v.put(ge(.26,.6,.2,.04),e.gasRed,O,.42,w),v.put(ge(.18,.12,.02,.01),e.shopGlass,O,.58,w+.11);v.put(cn(b-.5,.95,.9,1.6,.95),e.plaster[2],0,.48,-S/2+.5),v.put(ge(b-.4,.08,1,.02),e.gasRed,0,.98,-S/2+.5),v.put(ge(1,.6,.04,.02),e.shopGlass,.3,.4,-S/2+.96),v.put(qe(.05,.05,2.4,8),e.steel,b/2-.2,1.2,S/2-.2),v.put(new ut(.9,.3,.06),o,b/2-.2,2.35,S/2-.2);let T=v.at(-b/2+.3,S/2-.3);n.add(qe(.12,.14,.3,10),e.hedge,T.x,.15,T.z)},synagogue(v){let b=v.w-.2,S=v.d-.3,w=2.1;v.put(cn(b,w,S,2.2,1.05),e.stone,0,w/2,-.05);let T=new mn;T.moveTo(-b/2-.1,0),T.lineTo(b/2+.1,0),T.lineTo(0,.9),T.closePath();let O=new En(T,{depth:S+.1,bevelEnabled:!1});O.translate(0,0,-(S+.1)/2),v.put(O,e.parapet,0,w,-.05),v.put(new zn(.32,32),a,0,w+.33,S/2-0),v.put(ge(.7,1.2,.08,.03),e.door,0,.6,S/2-.02),v.put(new Gt(.35,.35,.08,20,1,!1,0,Ke),e.door,0,1.2,S/2-.02,Ke/2,0,0);for(let E=0;E<3;E++)v.put(ge(1.3-E*.15,.06,.3-E*.08,.02),e.stoneP,0,.03+E*.06,S/2+.12-E*.04);v.put(qe(.03,.03,.5,6),e.dome,0,w+1.1,-.05)},school(v){let b=v.w-.1,S=1.4,w=2.15;v.put(cn(b,w,S,2,1.05),e.school,0,w/2,-v.d/2+S/2+.05),v.put(ge(b+.1,.1,S+.1,.03),e.stoneP,0,w+.05,-v.d/2+S/2+.05),v.put(new ut(1.2,.3,.04),l,0,1.7,-v.d/2+S+.08),y(v,0,-v.d/2+S+.05,.6,.8);let T=v.d/2-.08;for(let O=0;O<=10;O++)v.put(qe(.02,.02,.5,5),e.fence,-b/2+O*b/10,.25,T);v.put(ge(b,.03,.03,.01),e.fence,0,.48,T),v.put(qe(.025,.025,2.6,6),e.steel,b/2-.25,1.3,-v.d/2+S+.35),v.put(new ut(.02,.35,.55),e.whiteP,b/2-.25,2.4,-v.d/2+S+.62),v.put(ge(.3,.6,.3,.04),e.rubber,-b/2+.5,.3,.6),v.put(ge(.25,.05,.9,.02),e.yellow,-b/2+.5,.35,.95,-.55)},park(v,b){if(b&&(v.put(qe(.9,.95,.25,32),e.stoneP,0,.12,0),v.put(qe(.78,.78,.05,32),e.water,0,.24,0),v.put(qe(.12,.18,.7,12),e.stoneP,0,.5,0),v.put(qe(.35,.3,.08,20),e.stoneP,0,.82,0),v.put(new tn(.16,12,8),e.water,0,.95,0,0,0,0,1,1.6,1)),[[-1.05,-1.05],[1.05,-1.05],[-1.05,1.05],[1.05,1.05]].forEach(([w,T],O)=>{if(!b&&O===3)return;let E=v.at(w*v.w/3.2,T*v.d/3.2);x(E.x,E.z,.8+et()*.2)}),R(v,0,b?1.25:.4,0),!b){R(v,0,-.4,Ke);let w=v.at(1,1);x(w.x,w.z,.7)}},sport(v){for(let w of[-1,1])v.put(qe(.03,.03,.55,6),e.whiteP,-.45,.27,w*(v.d/2-.35)),v.put(qe(.03,.03,.55,6),e.whiteP,.45,.27,w*(v.d/2-.35)),v.put(qe(.03,.03,.93,6),e.whiteP,0,.55,w*(v.d/2-.35),0,0,Ke/2);let b=v.w-.1,S=v.d-.1;for(let[w,T,O,E]of[[0,S/2,b,0],[0,-S/2,b,0],[b/2,0,S,Ke/2],[-b/2,0,S,Ke/2]]){v.put(ge(O,.03,.03,.01),e.fence,w,.7,T,0,E);for(let N=0;N<=Math.round(O/.8);N++){let F=-O/2+N*O/Math.round(O/.8);v.put(qe(.02,.02,.7,5),e.fence,w+(E?0:F),.35,T+(E?F:0))}}for(let[w,T]of[[-b/2,-S/2],[b/2,S/2]])v.put(qe(.04,.05,2.4,8),e.steel,w,1.2,T),v.put(ge(.4,.12,.25,.03),e.bulb,w,2.4,T)},parking(v){for(let b=0;b<3;b++)et()<.8&&A(v,-v.w/2+.6+b*(v.w-1.2)/2,-.5,0);for(let b=0;b<3;b++)et()<.6&&A(v,-v.w/2+.6+b*(v.w-1.2)/2,.9,Ke)},courtyard(v){let b=v.at(0,0);(et()<.5?x:M)(b.x,b.z,.85),R(v,.7,.7,Ke/4),v.put(qe(.3,.3,.3,16),e.stoneP,-.7,.15,-.6)},garden(v){v.put(ge(v.w*.5,.05,v.d*.35,.04),e.pool,.2,.03,-.3);let b=v.at(-v.w/3,v.d/4),S=v.at(v.w/3,v.d/3);M(b.x,b.z,.8),x(S.x,S.z,.75),R(v,-.5,-.6,0)},factory(v){let b=v.w-.1,S=v.d-.2,w=1.55,T=Math.min(1.9,b*.34),O=-b/2+T/2,E=2.15;v.put(cn(T,E,S,2.2),e.brick,O,E/2,0),f(v,T+.05,S+.05,E,e.brickP),y(v,O,S/2,.48,.78),v.put(ge(.7,.05,.36,.02),e.dark,O,.88,S/2+.17);let N=b-T,F=-b/2+T+N/2;v.put(cn(N,w,S-.04,1.6,w),e.tin,F,w/2,0);let W=Math.max(2,Math.round((S-.04)/.8)),H=(S-.04)/W,J=.42,oe=Math.hypot(H,J),Z=Math.atan2(J,H);for(let L=0;L<W;L++){let D=-(S-.04)/2+L*H;v.put(ge(N+.06,.05,oe,.015),e.roof,F,w+J/2,D+H/2,Z),v.put(new ut(N-.04,J,.03),e.shopGlass,F,w+J/2,D+.015);let V=new mn;V.moveTo(0,0),V.lineTo(H,0),V.lineTo(0,J),V.closePath();let G=new En(V,{depth:.02,bevelEnabled:!1});G.rotateY(-Ke/2);for(let k of[-1,1])v.put(G,e.tin,F+k*(N/2+.002),w,D)}v.put(ge(N+.08,.06,S+.02,.02),e.dark,F,w,0);let ie=b/2-.5,he=-S/2+.55;if(et()<.5){v.put(Jh([[.24,0],[.21,2],[.18,3.2],[.22,3.24],[.22,3.36],[.16,3.36],[.16,3.28]],28),e.brickP,ie,0,he);for(let L of[2.45,2.8])v.put(qe(.2,.195,.13,28),e.whiteP,ie,L,he)}else for(let L of[0,1])v.put(qe(.12,.12,.5,14),e.steel,ie-L*.5,w+.6,he+.1),v.put(new tn(.16,14,8,0,Ke*2,0,Ke/2),e.steel,ie-L*.5,w+.85,he+.1);let ve=Math.max(1,Math.floor(N/1.5));for(let L=0;L<ve;L++){let D=F-N/2+(L+.5)*N/ve;v.put(ge(.95,1.05,.06,.02),e.dark,D,.53,S/2-.01),v.put(new ut(.85,.95,.02),e.rollup,D,.48,S/2+.025);for(let V of[-1,1])v.put(qe(.05,.05,.5,12),e.hazard,D+V*.58,.25,S/2+.2)}let ue=O+T/2-.35;v.put(ge(.5,.06,.4,.01),e.wood,ue,.03,S/2+.28),v.put(ge(.36,.3,.3,.03),e.wood,ue,.21,S/2+.28);for(let L=0;L<3;L++)v.put(Jh([[0,0],[.11,0],[.12,.02],[.12,.12],[.125,.14],[.12,.16],[.12,.3],[.1,.32],[0,.32]],16),e.barrel[L%3],F+N/2-.25-L*.27,0,S/2+.25);return{y:E+.04,x:O,z:0}},workshop(v){let b=v.w-.15,S=v.d-.2,w=1.35;v.put(cn(b,w,S,1.6,w),e.tin,0,w/2,0),f(v,b+.05,S+.05,w,e.dark),v.put(ge(1.15,1,.06,.02),e.dark,-b*.12,.5,S/2-.01),v.put(new ut(1.05,.9,.02),e.rollup,-b*.12,.45,S/2+.025);for(let T of[-1,1])v.put(qe(.05,.05,.5,12),e.hazard,-b*.12+T*.7,.25,S/2+.2);return y(v,b/2-.4,S/2,.36,.7),v.put(ta([[b/2+.06,.4,-S/2+.3],[b/2+.1,1.2,-S/2+.3],[b/2+.1,w+.9,-S/2+.3]],.07,16,10),e.steel),v.put(qe(.1,.07,.12,12),e.dark,b/2+.1,w+.94,-S/2+.3),_(v,-b/2-.11,w*.6,-.3,-Ke/2),w+.04},lampPost(v,b,S){let w=Math.sin(S),T=Math.cos(S);n.add(qe(.045,.065,2.8,8),e.pole,v,1.4,b),n.add(ta([[v,2.75,b],[v+w*.2,2.95,b+T*.2],[v+w*.55,2.9,b+T*.55]],.032,8,5),e.pole),n.add(ge(.3,.09,.17,.03),e.pole,v+w*.57,2.85,b+T*.57,0,S),n.add(ge(.22,.035,.11,.02),e.bulb,v+w*.57,2.8,b+T*.57,0,S)}}}var Vn=3.45,Ho=.5,rv={s:[0,1],e:[1,0],n:[0,-1],w:[-1,0]},eu=[[0,1],[1,0],[0,-1],[-1,0]],tu=[1.3,.92];function Wp(){zp(4242+we*7);let n=new Fo,e=Gp(n),t=e.M,i=new Et;i.scale.setScalar(1/Vn);let r=[],s=(E,N)=>({x:(E-Wt)*Vn,z:(N-Wt)*Vn}),a=(E,N,F=Ho+.06)=>{let W=s(E,N),H=Vn/2,J=(oe,Z)=>kt(E+oe,N+Z)?F:.1;return{x0:W.x-H+J(-1,0),x1:W.x+H-J(1,0),z0:W.z-H+J(0,-1),z1:W.z+H-J(0,1)}},o=E=>{let N=E.map(([J,oe])=>a(J,oe));if(N.length===1)return N[0];let F=E.every(J=>J[1]===E[0][1]),W=E.every(J=>J[0]===E[0][0]),H={x0:Math.min(...N.map(J=>J.x0)),x1:Math.max(...N.map(J=>J.x1)),z0:Math.min(...N.map(J=>J.z0)),z1:Math.max(...N.map(J=>J.z1))};return F&&(H.z0=Math.max(...N.map(J=>J.z0)),H.z1=Math.min(...N.map(J=>J.z1))),W&&(H.x0=Math.max(...N.map(J=>J.x0)),H.x1=Math.min(...N.map(J=>J.x1))),H},l=(E,N)=>{let F=Math.atan2(N[0],N[1]),W=N[1]!==0,H=E.x1-E.x0,J=E.z1-E.z0;return e.lot((E.x0+E.x1)/2,(E.z0+E.z1)/2,F,W?H:J,W?J:H)},c=E=>{let N=[];for(let[F,W]of E)for(let[H,J]of eu)kt(F+H,W+J)&&N.push([H,J]);return N},h=E=>{if(E.face)return rv[E.face];let N=c(E.cells);if(!N.length)return[0,1];if(E.cells.length>1){let F=E.cells[0][1]===E.cells[1][1],W=N.find(([H,J])=>F?J!==0:H!==0);if(W)return W}return N[0]},u=new Map,p=xi.slice(),d=E=>p.find(N=>!u.has(N)&&E(N)),m=E=>new Set(c(E.cells).map(N=>N.join())).size>=2,_=d(E=>E.zone==="old"&&E.cells.length===1&&m(E))||d(E=>E.zone==="old"&&E.cells.length===1)||d(E=>E.zone==="old"&&m(E))||d(E=>E.zone==="old");_&&u.set(_,"clock");let f=d(E=>E.zone==="old"&&c(E.cells).length>=1&&(!_||Math.hypot(E.cells[0][0]-_.cells[0][0],E.cells[0][1]-_.cells[0][1])>3));f&&u.set(f,"shul");let g=d(E=>(E.zone==="ind"||E.zone==="biz")&&E.cells.length===1&&m(E))||d(E=>E.zone==="ind"&&m(E));g&&u.set(g,"gas");let y=d(E=>E.zone==="res"&&E.cells.length===2&&c(E.cells).length>=1);y&&u.set(y,"school");let x=0;for(let E of[...Zt,...xi]){let N=E.cells.length<2,F=E.n>0,W=h(E),H=l(o(E.cells),W);H.keep=F?.17*tu[N?1:0]*Vn+.06:0;let J=u.get(E),oe=null;if(J==="clock")if(N)e.clockTower(H);else{let Z=H.at(-H.w*.3,0),ie=H.at(H.w*.2,0);e.clockTower(e.lot(Z.x,Z.z,H.yaw,H.w*.4,H.d)),e.stoneHouse(e.lot(ie.x,ie.z,H.yaw,H.w*.6-.1,H.d),2)}else if(J==="shul")e.synagogue(H);else if(J==="gas")e.gas(H);else if(J==="school")e.school(H);else switch(E.zone){case"res":oe=N&&!F?(e.villa(H),null):e.flats(H,N?2:3+(et()<.45?1:0));break;case"biz":oe=et()<(N?.35:.25)?e.shop(H,3,x++):e.tower(H,N?4.2+et()*1.8:5+et()*3.8);break;case"old":oe=e.stoneHouse(H,et()<.4?3:2);break;default:oe=N?e.workshop(H):e.factory(H)}if(F&&oe!=null){let Z=typeof oe=="number"?{y:oe,x:0,z:0}:oe,ie=H.at(Z.x,Z.z);r.push({n:E.n,zone:E.zone,x:ie.x/Vn,z:ie.z/Vn,y:Z.y/Vn,single:N})}}let M=new Set(Hn),R=new Set,A=(E,N)=>M.has(N*we+E)&&!R.has(N*we+E),C=new Map;{let E=0;for(let N of Hn){if(C.has(N))continue;let F=[N];for(C.set(N,E);F.length;){let[W,H]=Bt(F.pop());for(let[J,oe]of eu){let Z=(H+oe)*we+W+J;W+J>=0&&W+J<we&&M.has(Z)&&!C.has(Z)&&(C.set(Z,E),F.push(Z))}}E++}}let v=new Set,b=new Map;for(let E of Hn){let[N,F]=Bt(E),W=C.get(E),H=b.get(W)||[0,0,0];b.set(W,[H[0]+N+.5,H[1]+F+.5,H[2]+1])}let S=E=>{let[N,F]=Bt(E),W=b.get(C.get(E));return Math.hypot(N+1-W[0]/W[2],F+1-W[1]/W[2])};for(let E of Hn.slice().sort((N,F)=>S(N)-S(F))){let[N,F]=Bt(E);if(v.has(C.get(E))||!A(N,F)||!A(N+1,F)||!A(N,F+1)||!A(N+1,F+1))continue;let W=[[N,F],[N+1,F],[N,F+1],[N+1,F+1]];W.forEach(([Z,ie])=>R.add(ie*we+Z)),v.add(C.get(E));let H=W.map(([Z,ie])=>a(Z,ie,Ho)),J={x0:Math.min(...H.map(Z=>Z.x0)),x1:Math.max(...H.map(Z=>Z.x1)),z0:Math.min(...H.map(Z=>Z.z0)),z1:Math.max(...H.map(Z=>Z.z1))},oe=l(J,[0,1]);e.park(oe,!0);for(let[Z,ie]of[[-1,0],[1,0]]){let he=oe.at(Z*oe.w*.4,-oe.d*.38);e.lampPost(he.x,he.z,Math.atan2(-Z,.4))}}for(let E of Hn){if(R.has(E))continue;let[N,F]=Bt(E),W=l(a(N,F,Ho),c([[N,F]])[0]||[0,1]),H=et();if(H<.45){let J=W.at(-.55,-.45),oe=W.at(.6,.4);e.tree(J.x,J.z,.85+et()*.2),e.tree(oe.x,oe.z,.7+et()*.2),e.bench(W,-.2,.75,0)}else if(H<.75){let J=W.at(.4,-.3),oe=W.at(-.6,.5);e.palm(J.x,J.z,.75),e.tree(oe.x,oe.z,.75)}else{let J=W.at(0,-.2);e.tree(J.x,J.z,1);let oe=W.at(-.7,.6);e.tree(oe.x,oe.z,.6),e.bench(W,.5,.75,0)}}for(let E of[...Zt,...xi])for(let[N,F]of E.cells)for(let[W,H]of eu){if(!kt(N+W,F+H)||et()>.28)continue;let J=s(N,F),oe=Vn/2-Ho*.4,Z=(et()<.5?-1:1)*Vn*.32;e.lampPost(J.x+W*oe+(H?Z:0),J.z+H*oe+(W?Z:0),Math.atan2(W,H))}let w={ns:Vp(),ew:Vp()};for(let E of as){if((on[E]||[]).length<3)continue;let[N,F]=Bt(E),W=s(N,F),H=Vn/2,J=[[[0,-1],[-1,-1],"ns"],[[-1,0],[-1,1],"ew"],[[0,1],[1,1],"ns"],[[1,0],[1,-1],"ew"]];for(let[[oe,Z],[ie,he],ve]of J){if(!kt(N+oe,F+Z)||kt(N+ie,F+he))continue;let ue=W.x+ie*(H+.28),L=W.z+he*(H+.28),D=Math.atan2(oe,Z);n.add(qe(.05,.06,2.3,10),t.pole,ue,1.15,L),n.add(qe(.12,.14,.08,14),t.pole,ue,.04,L);let V=ue+Math.sin(D)*.12,G=L+Math.cos(D)*.12;n.add(ge(.26,.72,.2,.05),t.black,V,2,G,0,D);let k=w[ve];[["red",.22],["yellow",0],["green",-.22]].forEach(([z,I])=>{n.add(new tn(.075,14,10),k[z],V+Math.sin(D)*.1,2+I,G+Math.cos(D)*.1),n.add(new Gt(.1,.1,.14,14,1,!0,-Ke/2,Ke),t.black,V+Math.sin(D)*.14,2+I+.06,G+Math.cos(D)*.14,Ke/2-.25,D,0)})}}i.add(n.build());let T=E=>{let N=E%9,F=N<3.8?"green":N<4.5?"yellow":"red",W=N<4.5?"red":N<8.3?"green":"yellow";for(let[H,J]of[[w.ns,F],[w.ew,W]])for(let oe of["red","yellow","green"])H[oe].emissiveIntensity=oe===J?4:.04};T(0);let O=[...u].map(([E,N])=>({k:N,x:E.cells[0][0]-Wt,z:E.cells[0][1]-Wt}));return{root:i,plates:r,tick:T,specials:O}}function Vp(){let n=(e,t)=>new ke({color:e,emissive:t,emissiveIntensity:.04,roughness:.3});return{red:n("#5a1410","#ff2a14"),yellow:n("#5a4410","#ffb21a"),green:n("#0f4a24","#2cff7a")}}var ur=(n,e={})=>new gn({color:n,roughness:.32,metalness:0,clearcoat:.8,clearcoatRoughness:.25,...e}),sv=new ke({color:1710620,roughness:.85}),av=new ke({color:13620184,roughness:.3,metalness:.8}),nu=new gn({color:1911350,roughness:.08,metalness:.2,clearcoat:1,transmission:0,envMapIntensity:1.4});function na(n,e,t=.012){let i=new mn;i.moveTo(n[0][0],n[0][1]);for(let s of n.slice(1))i.lineTo(s[0],s[1]);i.closePath();let r=new En(i,{depth:e-2*t,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:3,curveSegments:6});return r.translate(0,0,-(e-2*t)/2),r}var ov=ln(256,32,(n,e,t)=>{for(let i=0;i<16;i++)for(let r=0;r<2;r++)n.fillStyle=(i+r)%2?"#111":"#f5f1e6",n.fillRect(i*16,r*16,16,16)}),Xp=ln(128,64,n=>{n.fillStyle="#ffd23a",n.fillRect(0,0,128,64),n.fillStyle="#111",n.font="900 40px Heebo, Arial",n.textAlign="center",n.textBaseline="middle",n.fillText("TAXI",64,35)});function Yp(n,e){let t=new Et,i=n==="van",r=i?.6:.46,s=i?.27:.25,a=i?.29:.21,o=ur(e),l=i?[[-r/2,.05],[-r/2,.24],[-r/2+.02,.27],[r/2-.14,.27],[r/2-.03,.17],[r/2,.13],[r/2,.05]]:[[-r/2,.05],[-r/2,.118],[-r/2+.02,.14],[r/2-.045,.14],[r/2-.003,.115],[r/2,.05]],c=new ye(na(l,s),o);if(c.castShadow=!0,t.add(c),i){let g=new ye(na([[-r/2+.03,.185],[r/2-.16,.185],[r/2-.16,.25],[-r/2+.03,.25]],s+.008,.004),nu);t.add(g);let y=new ye(na([[r/2-.135,.255],[r/2-.045,.17],[r/2-.03,.17],[r/2-.12,.262]],s-.03,.004),nu);t.add(y)}else{let g=new ye(na([[-.115,.138],[-.072,.197],[.05,.197],[.11,.138]],s-.02,.006),nu);t.add(g);let y=new ye(na([[-.078,.194],[.054,.194],[.054,a],[-.078,a]],s-.012,.008),o);y.castShadow=!0,t.add(y)}let h=new ke({map:ov,roughness:.4});for(let g of[-1,1]){let y=new ye(new bn(r*.86,.026),h);y.position.set(0,i?.15:.1,g*(s/2+.0035)),g<0&&(y.rotation.y=Math.PI),t.add(y)}let u=new ye(os(.085,.035,.05,.008,2),[0,1,2,3,4,5].map(g=>g===0||g===1?new ke({color:16765498,emissive:3351552,roughness:.4}):new ke({color:16765498,roughness:.4}))),p=[new ke({color:16765498}),new ke({color:16765498}),new ke({color:16765498}),new ke({color:16765498}),new ke({map:Xp,emissive:2759936}),new ke({map:Xp,emissive:2759936})];u.material=p,u.rotation.y=Math.PI/2,u.position.set(i?r/2-.2:-.012,(i?.27:a)+.017,0),t.add(u);let d=new Gt(.047,.047,.045,18);d.rotateX(Math.PI/2);let m=new Gt(.026,.026,.05,12);m.rotateX(Math.PI/2);for(let g of i?[-r/2+.11,r/2-.12]:[-.14,.145])for(let y of[-s/2+.01,s/2-.01]){let x=new ye(d,sv);x.position.set(g,.047,y),x.castShadow=!0,t.add(x);let M=new ye(m,av);M.position.copy(x.position),t.add(M)}let _=new ke({color:16776168,emissive:16773824,emissiveIntensity:.6}),f=new ke({color:13703706,emissive:8912896,emissiveIntensity:.5});for(let g of[-s/2+.04,s/2-.04]){let y=new ye(new tn(.016,10,8),_);y.scale.set(.5,1,1.4),y.position.set(r/2-.001,i?.1:.095,g),t.add(y);let x=new ye(new tn(.014,10,8),f);x.scale.set(.5,1,1.4),x.position.set(-r/2+.001,i?.2:.105,g),t.add(x)}return t.userData.H=i?.3:a+.04,t}var Z_={biz:ur(3820380),res:new ke({color:13616301,roughness:.9}),old:new ke({color:14270604,roughness:.9}),ind:new ke({color:8223346,roughness:.8})};function $p(n,e){let t=ln(128,128,r=>{r.fillStyle=e,r.beginPath(),r.arc(64,64,58,0,7),r.fill(),r.strokeStyle="#fff",r.lineWidth=8,r.stroke(),r.fillStyle="#fff",r.font="900 64px Heebo, Arial",r.textAlign="center",r.textBaseline="middle",r.fillText(String(n),64,68)}),i=new ye(new zn(.17,28),new ke({map:t,roughness:.5}));return i.rotation.x=-Math.PI/2,i}var lv=[15251606,13012580,9263675,15845800];function ru(n,e){let t=ni(n),i=new Et,r=ur(e??new Re().setHSL(t(),.55,.5).getHex()),s=new ye(new ki([new ee(0,0),new ee(.045,0),new ee(.05,.02),new ee(.04,.1),new ee(.03,.12),new ee(0,.125)],14),r),a=new ye(new tn(.032,14,10),ur(lv[Math.floor(t()*4)]));return a.position.y=.155,i.add(s,a),i.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),i}var cv=ln(64,64,n=>{n.fillStyle="#c99a5b",n.fillRect(0,0,64,64),zi(n,64,64,.1,2),n.fillStyle="#e8d6a8",n.fillRect(26,0,12,64)});function qp(){let n=new ye(os(.13,.1,.13,.01,2),new ke({map:cv,roughness:.9}));n.position.y=.05,n.castShadow=!0;let e=new Et;return e.add(n),e}var hv=ln(128,16,n=>{for(let e=0;e<8;e++)n.fillStyle=e%2?"#d22":"#fff",n.fillRect(e*16,0,16,16)});function Zp(){let n=new Et,e=ur(3355443);for(let i of[-.36,.36]){let r=new ye(new Gt(.02,.025,.2,8),e);r.position.set(0,.1,i),n.add(r)}let t=new ye(new ut(.05,.07,.86),new ke({map:hv,roughness:.5}));t.position.y=.19,n.add(t);for(let i of[-.25,.25]){let r=new ye(new Bi(.05,.14,16),ur(16738816));r.position.set(i,.07,0),n.add(r)}return n.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),n}function Kp(n){let e=new ye(new Gt(.26,.28,.09,28),ur(n));return e.castShadow=!0,e}var uv={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]},iu={};function dv(n,e){let t=n+e;return iu[t]?iu[t]:iu[t]=ln(128,128,i=>{i.fillStyle=e,i.fillRect(0,0,128,128),i.fillStyle=n===1?"#c8102e":"#141414";for(let[r,s]of uv[n])i.beginPath(),i.arc(64+r*32,64+s*32,n===1?16:12,0,7),i.fill()})}var pv=[3,4,1,6,2,5];function Jp(n="#f4f1ea"){let e=new ye(os(.34,.34,.34,.06,3),pv.map(t=>new gn({map:dv(t,n),roughness:.25,clearcoat:1})));return e.castShadow=!0,e}function Qp(n,e=0){let t={1:[0,0,0],6:[Math.PI,0,0],2:[-Math.PI/2,0,0],5:[Math.PI/2,0,0],3:[0,0,Math.PI/2],4:[0,0,-Math.PI/2]}[n],i=new At().setFromEuler(new $t(...t));return new At().setFromAxisAngle(new P(0,1,0),e).multiply(i)}function ef(){let n=ln(1024,1024,(r,s,a)=>{let o=r.createLinearGradient(0,0,0,a);o.addColorStop(0,"#1b1e26"),o.addColorStop(1,"#0d0e12"),r.fillStyle=o,r.fillRect(0,0,s,a);let l=ni(4);r.fillStyle="#262a35";for(let c=0;c<s;c+=40+l()*40){let h=150+l()*330;r.fillRect(c,a-300-h,36+l()*40,h+300)}r.fillStyle="rgba(255,214,90,.35)";for(let c=0;c<260;c++)r.fillRect(l()*s,a-300-l()*420,6,8);for(let c=0;c<26;c++)for(let h=0;h<2;h++)r.fillStyle=(c+h)%2?"#f2b705":"#111",r.fillRect(c*40,60+h*40,40,40),r.fillRect(c*40,a-140+h*40,40,40);r.textAlign="center",r.fillStyle="#f2b705",r.font="900 150px Heebo, Arial",r.fillText("TAXI CITY",s/2,360),r.fillStyle="#fff",r.font="900 120px Heebo, Arial",r.fillText("\u05D8\u05E7\u05E1\u05D9 \u05E1\u05D9\u05D8\u05D9",s/2,520),r.fillStyle="#c9c9c9",r.font="700 38px Heebo, Arial",r.fillText("REVOKE GAMES",s/2,a-175)}),e=ln(256,32,r=>{for(let s=0;s<16;s++)for(let a=0;a<2;a++)r.fillStyle=(s+a)%2?"#f2b705":"#111",r.fillRect(s*16,a*16,16,16)},{repeat:[6,1]}),t=new ke({map:e,roughness:.6}),i=new ye(os(6,.45,6,.04,2),[t,t,new ke({map:n,roughness:.55}),t,t,t]);return i.castShadow=i.receiveShadow=!0,i}var fv=ln(256,384,(n,e,t)=>{n.fillStyle="#111",n.fillRect(0,0,e,t);for(let i=0;i<8;i++)for(let r=0;r<12;r++)(i+r)%2&&(n.fillStyle="#f2b705",n.fillRect(i*32,r*32,32,32));n.fillStyle="#111",cs(n,40,120,176,144,20),n.fill(),n.fillStyle="#f2b705",n.font="900 54px Heebo, Arial",n.textAlign="center",n.fillText("TAXI",128,212)});function Go(n=30,e=16777215){let t=new Et,i=ni(n),r=new ke({color:15789024,roughness:.9}),s=new ke({map:fv,color:e,roughness:.6}),a=os(.9,.012,1.35,.005,1);for(let o=0;o<n;o++){let l=new ye(a,[r,r,s,r,r,r]);l.position.y=.006+o*.013,l.rotation.y=(i()-.5)*.05,l.castShadow=l.receiveShadow=!0,t.add(l)}return t}var jp={};function tf(n,e,t=12){let i=jp[n]??(jp[n]=ln(256,128,(o,l,c)=>{o.fillStyle=e,o.fillRect(0,0,l,c),o.strokeStyle="rgba(0,0,0,.35)",o.lineWidth=6,o.strokeRect(8,8,l-16,c-16),o.fillStyle="rgba(0,0,0,.6)",o.font="900 60px Heebo, Arial",o.textAlign="center",o.textBaseline="middle",o.fillText("\u20AA"+n,l/2,c/2+4),zi(o,l,c,.08,n)})),r=new Et,s=ni(n),a=new ke({map:i,roughness:.9});for(let o=0;o<t;o++){let l=new ye(new ut(.9,.006,.45),[a,a,a,a,a,a]);l.position.y=.004+o*.007,l.rotation.y=(s()-.5)*.18,l.castShadow=l.receiveShadow=!0,r.add(l)}return r}var An=.152,Vo=n=>n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2,Wo=class{constructor(e){let t=this.renderer=new Jr({canvas:e,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=sp,t.toneMapping=Ro,t.toneMappingExposure=1.05,t.outputColorSpace=bt;let i=this.scene=new Oi;i.background=new Re(789258),i.fog=new co(789258,34,70);let r=new Kr(t);i.environment=r.fromScene(new Oo,.04).texture,i.environmentIntensity=.55,this.camera=new Pt(38,1,.1,200),this.camera.position.set(0,19.5,11.2);let s=this.controls=new No(this.camera,e);s.target.set(.4,0,1.25),s.enableDamping=!0,s.dampingFactor=.08,s.minDistance=6,s.maxDistance=30,s.minPolarAngle=.12,s.maxPolarAngle=1.2,s.enablePan=!0,s.panSpeed=.6,s.screenSpacePanning=!1,s.mouseButtons={LEFT:null,MIDDLE:ei.PAN,RIGHT:ei.ROTATE},this.tweens=[],this.vehicles=new Map,this.riders=new Map,this.barriers=new Map,this.markers=[],this.dice=[],this.highlights=[],this.hoverCell=-1,this.selected=null,this.clock=new wo,this.lights(),this.table(),this.decor(),addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.flushTweens()});let a=()=>{requestAnimationFrame(a),!this.hold&&(this.lastFrame=performance.now(),this.update())};a(),setInterval(()=>{!this.hold&&performance.now()-(this.lastFrame||0)>300&&this.update()},200)}async init(){this.hold=!0,await this.board(),this.resetCamera(),await this.renderer.compileAsync(this.scene,this.camera).catch(()=>{}),this.hold=!1}async rebuild(){this.boardGroup&&this.scene.remove(this.boardGroup);for(let[,e]of this.vehicles)this.scene.remove(e);this.vehicles.clear();for(let[,e]of this.riders)this.scene.remove(e);this.riders.clear();for(let[,e]of this.barriers)this.scene.remove(e);this.barriers.clear(),this.markers.forEach(e=>this.scene.remove(e)),this.markers=[],this.highlights=[],this.marks&&(this.marks.forEach(e=>this.scene.remove(e)),this.marks=null),await this.board(),this.resetCamera()}get k(){return we/13}resetCamera(){let e=this.k;this.camera.position.set(0,19.5*e,11.2*e),this.controls.target.set(.4,0,1.25*e),this.controls.maxDistance=30*e,this.controls.update();let t=this.sun.shadow.camera;t.left=t.bottom=-13*e,t.right=t.top=13*e,t.far=50*e,t.updateProjectionMatrix(),this.sun.position.set(-7*e,16*e,9*e),this.scene.fog.near=34*e,this.scene.fog.far=70*e,this.placeDecor()}lights(){let e=this.scene;e.add(new bo(16773596,2826520,.55));let t=this.sun=new $s(16773336,2.4);t.position.set(-7,16,9),t.castShadow=!0,t.shadow.mapSize.set(4096,4096);let i=t.shadow.camera;i.left=-13,i.right=13,i.top=13,i.bottom=-13,i.near=1,i.far=50,t.shadow.bias=-4e-4,t.shadow.normalBias=.02,e.add(t);let r=new $s(10467071,.35);r.position.set(10,8,-12),e.add(r);let s=new So(16769712,40,40,.75,.6,1.6);s.position.set(0,18,2),s.target.position.set(0,0,0),e.add(s,s.target)}table(){let e=ln(1024,1024,(i,r,s)=>{let a=ni(11);i.fillStyle="#5a3a22",i.fillRect(0,0,r,s);for(let o=0;o<1400;o++){let l=a()*s,c=.04+a()*.08;i.strokeStyle=a()<.5?`rgba(30,16,8,${c})`:`rgba(140,92,52,${c})`,i.lineWidth=1+a()*3,i.beginPath(),i.moveTo(0,l);for(let h=0;h<=r;h+=32)i.lineTo(h,l+Math.sin(h*.01+o)*6+(a()-.5)*2);i.stroke()}for(let o=0;o<6;o++)i.fillStyle="rgba(0,0,0,.25)",i.fillRect(0,o/6*s,r,3);zi(i,r,s,.06,12)},{repeat:[3,3]}),t=new ye(new bn(80,80),new ke({map:e,roughness:.62,metalness:0,envMapIntensity:.4}));t.rotation.x=-Math.PI/2,t.position.y=-.002,t.receiveShadow=!0,this.scene.add(t)}decor(){let e=this.scene,t=this.lid=ef();t.rotation.y=.18,e.add(t);let i=Go(34);i.rotation.y=-.08,e.add(i),this.rideDeck=i;let r=Go(20,16757940);r.rotation.y=.05,e.add(r);let s=Go(8,11847935);s.rotation.y=-.04,e.add(s),this.decks=[i,r,s];let a={50:"#c9a2d6",100:"#e7c86a",200:"#8fc79a",500:"#e59b7a"};this.bills=[50,100,200,500].map((o,l)=>{let c=tf(o,a[o],14-l*2);return c.rotation.y=.1*(l-1.5),e.add(c),c}),this.placeDecor()}placeDecor(){let e=ea,t=(we/13-1)*1.5;this.lid.position.set(-(e+5.4),.225,-2.6-t),this.decks.forEach((i,r)=>i.position.set(e+1.8,0,-4.2+r*1.8-t)),this.bills.forEach((i,r)=>i.position.set(-(e+2.4),0,3.2+r*.62))}async board(){let e=await kp(this.renderer),t=new ke({color:1842208,roughness:.7}),i=new ke({map:e,roughness:.78,metalness:0,envMapIntensity:.5}),r=this.boardGroup=new Et;this.scene.add(r);let s=d=>r.add(d),a=new ye(Up(ls,ls,.12,.25,.03),[i,t]);a.receiveShadow=!0,a.castShadow=!0,s(a);let o=Wp();o.root.position.y=An,s(o.root),this.cityTick=o.tick,this.citySpecials=o.specials;for(let d of o.plates){let m=$p(d.n,Hi[d.zone]);m.position.set(d.x,An+d.y+.003,d.z),m.scale.setScalar(tu[d.single?1:0]),m.castShadow=!1,m.receiveShadow=!0,s(m)}this.pickPlane=new ye(new bn(we,we),new fn({visible:!1})),this.pickPlane.rotation.x=-Math.PI/2,this.pickPlane.position.y=An,s(this.pickPlane);let l=new es(Qs(.8,.8,.14));l.rotateX(-Math.PI/2);let c=Qs(.9,.9,.18);c.holes.push(Qs(.78,.78,.13));let h=new es(c);h.rotateX(-Math.PI/2);for(let d=0;d<120;d++){let m=new ye(l,new fn({color:16765498,transparent:!0,opacity:.35,depthWrite:!1,toneMapped:!1}));m.visible=!1,m.renderOrder=2;let _=new ye(h,new fn({color:16777215,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));_.position.y=.001,_.renderOrder=3,m.add(_),m.userData.frame=_,s(m),this.highlights.push(m)}let u=new ye(new Qr(.3,.38,32),new fn({color:16777215,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));u.rotation.x=-Math.PI/2,u.visible=!1,this.selRing=u,s(u),this.pathDots=[];let p=new zn(.06,12);p.rotateX(-Math.PI/2);for(let d=0;d<30;d++){let m=new ye(p,new fn({color:16777215,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));m.visible=!1,s(m),this.pathDots.push(m)}}resize(){let e=innerWidth,t=innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}update(){let e=performance.now();this.tweens=this.tweens.filter(i=>{let r=Math.min(1,(e-i.t0)/i.dur);return i.fn(r),r>=1?(i.done(),!1):!0});let t=e/1e3;this.cityTick&&this.cityTick(t);for(let[,i]of this.riders)i.userData.bob&&i.children[0].children.forEach((r,s)=>{r.position.y=Math.abs(Math.sin(t*3+s))*.012});this.selRing?.visible&&(this.selRing.material.opacity=.6+Math.sin(t*6)*.3);for(let i of this.highlights)i.visible&&(i.material.opacity=i.userData.hover?.85:.5+Math.sin(t*4)*.12,i.userData.frame.material.opacity=i.userData.hover?1:.75);this.controls.update(),this.renderer.render(this.scene,this.camera)}tween(e,t){return document.hidden?(t(1),Promise.resolve()):new Promise(i=>this.tweens.push({t0:performance.now(),dur:e*1e3/(this.speed||1),fn:t,done:i}))}flushTweens(){let e=this.tweens;this.tweens=[];for(let t of e)t.fn(1),t.done()}roadDir(e){return Lp(e)}slotPos(e,t){let[i,r]=Mi(t.cell),s=e.vehicles.filter(c=>c.cell===t.cell),a=s.indexOf(t);if(t.cell===Vt){let c=a/Math.max(1,s.length)*Math.PI*2+.4;return[i+Math.cos(c)*.28*(s.length>1),r+Math.sin(c)*.28*(s.length>1)]}if(cr(t.cell)<2||s.length<2)return[i,r];let o=this.roadDir(t.cell)||"x",l=a===0?-.22:.22;return o==="x"?[i,r+l]:[i+l,r]}headingFor(e){return this.roadDir(e)==="z"?Math.PI/2:0}sync(e){this.state=e;let t=new Set(e.vehicles.map(o=>o.id));for(let[o,l]of this.vehicles)t.has(o)||(this.scene.remove(l),this.vehicles.delete(o));for(let o of e.vehicles){let l=this.vehicles.get(o.id);if(l||(l=Yp(o.type,e.players[o.owner].color),l.scale.setScalar(1.35),l.userData.vid=o.id,this.scene.add(l),this.vehicles.set(o.id,l),l.rotation.y=this.headingFor(o.cell)),!l.userData.moving){let[c,h]=this.slotPos(e,o);l.position.set(c,An,h)}l.userData.flat=!!o.flat,l.rotation.z=o.flat?.12:0}let i=new Set(e.open);for(let[o,l]of this.riders)!i.has(o)&&!l.userData.leaving&&(this.scene.remove(l),this.riders.delete(o));let r={};for(let o of e.open){let l=e.cards[o];if(this.riders.has(o))continue;let c=this.makeRider(l);this.riders.set(o,c),this.scene.add(c);let h=gt[l.from],[u,p]=Mi(h.bay),d=(r[h.bay]=(r[h.bay]||0)+1)-1,m={w:[.36,0],e:[-.36,0],n:[0,.36],s:[0,-.36]}[h.face];c.position.set(u+m[0]*1+(m[1]?(d-.5)*.25:0),An,p+m[1]*1+(m[0]?(d-.5)*.25:0)),c.scale.setScalar(.01),this.tween(.45,_=>c.scale.setScalar(Math.max(.01,1-Math.pow(1-_,3)*1+Math.sin(_*Math.PI)*.15)))}let s=new Set(e.blocks.map(o=>o.cell));for(let[o,l]of this.barriers)s.has(o)||(this.scene.remove(l),this.barriers.delete(o));for(let o of s)if(!this.barriers.has(o)){let l=Zp(),[c,h]=Mi(o);l.position.set(c,An,h),l.rotation.y=this.roadDir(o)==="z"?Math.PI/2:0,this.scene.add(l),this.barriers.set(o,l)}for(;this.markers.length<e.players.length;){let o=Kp(e.players[this.markers.length].color);this.scene.add(o),this.markers.push(o)}let a={};e.players.forEach((o,l)=>{let c=Math.min(40,o.vp+Math.floor(o.cash/e.C.cashPerVP)),h=(a[c]=(a[c]||0)+1)-1,[u,p]=Zh(c),d=this.markers[l],m=An+.045+h*.095;if(d.userData.sc!==c||d.userData.k!==h){let _=d.position.clone(),f=d.userData.sc==null;d.userData.sc=c,d.userData.k=h,f?d.position.set(u,m,p):this.tween(.6,g=>{let y=Vo(g);d.position.set(_.x+(u-_.x)*y,_.y+(m-_.y)*y+Math.sin(g*Math.PI)*.6,_.z+(p-_.z)*y)})}})}makeRider(e){let t=new Et;t.userData.bob=!0;let i=new Et;if(i.scale.setScalar(1.6),t.add(i),e.kind==="delivery")i.add(qp());else if(e.kind==="group")for(let l=0;l<7;l++){let c=ru(e.from*13+l);c.position.set((l%4-1.5)*.09,0,Math.floor(l/4)*.1-.05),c.scale.setScalar(.8),i.add(c)}else i.add(ru(e.from*7+e.to));let r=gt[e.to],s=Hi[r.zone],a=ln(160,96,l=>{l.fillStyle=e.kind==="group"?"#f2b705":"#fff",cs(l,4,4,152,88,22),l.fill(),l.fillStyle=s,l.beginPath(),l.arc(104,48,34,0,7),l.fill(),l.fillStyle="#fff",l.font="900 40px Heebo, Arial",l.textAlign="center",l.textBaseline="middle",l.fillText(String(e.to),104,51),l.fillStyle="#222",l.font="900 44px Heebo, Arial",l.fillText(e.kind==="group"?"7":"\u25C0",40,50)}),o=new uo(new Fs({map:a}));return o.scale.set(.56,.336,1),o.position.y=e.kind==="group"?.62:.58,o.renderOrder=5,t.add(o),t.userData.card=e.id,t}showStops(e,t=16765498){this.highlights.forEach((i,r)=>{let s=e[r];if(i.visible=s!=null,s==null)return;let[a,o]=Mi(s);i.position.set(a,An+.004,o),i.material.color.set(t),i.userData.frame.material.color.set(t===16765498?16774064:16756904),i.userData.cell=s,i.userData.hover=!1})}setHover(e){for(let t of this.highlights)t.visible&&(t.userData.hover=t.userData.cell===e)}showPath(e){this.pathDots.forEach((t,i)=>{let r=e&&e[i+1];if(t.visible=r!=null,r!=null){let[s,a]=Mi(r);t.position.set(s,An+.006,a)}})}select(e){this.selected=e;let t=e&&this.vehicles.get(e);this.selRing.visible=!!t,t&&this.selRing.position.set(t.position.x,An+.005,t.position.z)}pick(e){let t=this.renderer.domElement.getBoundingClientRect(),i=new ee((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),r=new To;r.setFromCamera(i,this.camera);let s=[...this.vehicles.values()],a=r.intersectObjects(s,!0)[0];if(a){let u=a.object;for(;u&&u.userData.vid==null;)u=u.parent;if(u)return{vehicle:u.userData.vid}}let o=r.intersectObject(this.pickPlane)[0];if(!o)return{};let l=Math.round(o.point.x+Wt),c=Math.round(o.point.z+Wt);if(l<0||c<0||l>we-1||c>we-1)return{};let h=c*we+l;return on[h]?{cell:h}:{}}async animMove(e,t,i){let r=this.vehicles.get(t.vehicle);if(!r)return;r.userData.moving=!0,this.select(null);let s=t.path.length-1,a=Math.max(.09,Math.min(.2,1.6/s));for(let l=1;l<t.path.length;l++){let[c,h]=l===1?[r.position.x,r.position.z]:Mi(t.path[l-1]),[u,p]=Mi(t.path[l]),d=Math.atan2(-(p-h),u-c),m=r.rotation.y,_=d-m;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;await this.tween(a,f=>{r.position.set(c+(u-c)*f,An+Math.abs(Math.sin(f*Math.PI))*.025,h+(p-h)*f),r.rotation.y=m+_*Math.min(1,f*2.5)}),this.onStep?.(),i&&await i(t.path[l])}r.userData.moving=!1;let o=e.vehicles.find(l=>l.id===t.vehicle);if(o){let[l,c]=this.slotPos(e,o);await this.tween(.12,h=>{r.position.x+=(l-r.position.x)*h,r.position.z+=(c-r.position.z)*h})}}async animPick(e){let t=this.riders.get(e.card),i=this.vehicles.get(e.vehicle??e.vehicles?.[0]);if(!t||!i)return;t.userData.leaving=!0,t.userData.bob=!1;let r=t.position.clone();await this.tween(.45,s=>{t.position.set(r.x+(i.position.x-r.x)*s,r.y+Math.sin(s*Math.PI)*.5,r.z+(i.position.z-r.z)*s),t.scale.setScalar(1-s*.8)}),this.scene.remove(t),this.riders.delete(e.card)}async animCoins(e,t=15909424){let i=this.vehicles.get(e);if(!i)return;let r=[];for(let s=0;s<8;s++){let a=new ye(new Gt(.06,.06,.015,16),new ke({color:t,metalness:.9,roughness:.25}));a.position.copy(i.position),a.userData.v=[(Math.random()-.5)*1.6,2+Math.random(),(Math.random()-.5)*1.6],this.scene.add(a),r.push(a)}await this.tween(.8,s=>r.forEach(a=>{let[o,l,c]=a.userData.v,h=s*.8;a.position.set(i.position.x+o*h,i.position.y+.2+l*h-5*h*h,i.position.z+c*h),a.rotation.x+=.3,a.material.opacity=1-s,a.material.transparent=!0})),r.forEach(s=>this.scene.remove(s))}async throwDice(e){this.dice.forEach(r=>this.scene.remove(r)),this.dice=[];let t=new P(ea+1.5,0,4.4),i=e.map((r,s)=>{let a=Jp();a.scale.setScalar(1.5),this.scene.add(a),this.dice.push(a);let o=new P(t.x+s%2*.85-.4,.255,t.z+Math.floor(s/2)*.85-.4+(Math.random()-.5)*.2),l=new P(o.x+2.5+Math.random(),2.2,o.z+1.8+Math.random()),c=new P(Math.random()*14+6,Math.random()*10,Math.random()*14+6),h=Qp(r,Math.random()*6);return this.tween(1.15+s*.08,u=>{let p=Math.min(1,u/.75),d=Math.abs(Math.sin(p*Math.PI*2.5))*(1-p)*.6;if(a.position.set(l.x+(o.x-l.x)*Vo(p),o.y+(l.y-o.y)*(1-p)*(1-p)+d,l.z+(o.z-l.z)*Vo(p)),u<.75)a.rotation.set(c.x*(1-p)+.3,c.y*(1-p),c.z*(1-p));else{let m=new At().setFromEuler(new $t(.3,0,0));a.quaternion.slerpQuaternions(m,h,Vo((u-.75)/.25))}})});await Promise.all(i)}mark(e=[]){this.marks||(this.marks=[0,1].map(t=>{let i=new ye(new Qr(.28,.42,40),new fn({color:t?3134314:16765498,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}));return i.rotation.x=-Math.PI/2,i.renderOrder=3,i.visible=!1,this.scene.add(i),i})),this.marks.forEach((t,i)=>{let r=e[i];if(t.visible=r!=null,r!=null){let[s,a]=Mi(r);t.position.set(s,An+.008,a)}})}toScreen(e){let t=this.vehicles.get(e);if(!t)return null;let i=t.position.clone();i.y+=.4,i.project(this.camera);let r=this.renderer.domElement.getBoundingClientRect();return{x:r.left+(i.x+1)/2*r.width,y:r.top+(1-i.y)/2*r.height}}};var Jo={};El(Jo,{BUILDING:()=>gt,COLORS:()=>hf,EVENT_INFO:()=>rf,bribeAnswer:()=>du,bribeOffer:()=>uu,buy:()=>fu,canAct:()=>fr,endMove:()=>Zo,endTurn:()=>Ko,freeSeats:()=>Kt,isBlocked:()=>Wi,legalStops:()=>Si,move:()=>pu,newGame:()=>cu,openSize:()=>au,pathTo:()=>pr,playEvent:()=>hu,priceOf:()=>Vi,reach:()=>dr,regularOpen:()=>Xo,roll:()=>qo,score:()=>Rn,seatsOf:()=>jo,usedSeats:()=>df,vehiclesAt:()=>Yo,vehiclesOf:()=>Ft});var Ge={startCash:1e3,winVP:40,cashPerVP:500,maxDice:4,taxiSeats:4,vanSeats:7,groupSize:7,sameZoneDiscount:.2,openExtra:2,maxOpenGroups:2,cutEvery:10,prices:{dieSteps:[700,1300,2e3],taxi:300,van:700,event:300},stock:{taxi:16,van:6,dice:16},bankruptCover:{taxi:300,van:600},fare:{base:40,perStep:22,round:10},vp:{base:1,perSteps:8},delivery:{moneyFactor:.6,vpPerSteps:10},group:{moneyFactor:4,vpBase:4,vpPerSteps:8},deck:{passenger:34,delivery:10,group:6,minDist:5},events:{puncture:7,roadblock:6,vp:5,turbo:8},eventVP:2,turbo:3,roadblockRounds:1,cuts:[{kind:"tax",amount:1e3},{kind:"fuel",amount:400},{kind:"insurance",amount:500},{kind:"license",amount:300},{kind:"fine",amount:200},{kind:"repair",amount:400},{kind:"tax",amount:600},{kind:"fuel",amount:300}],seatBonus:[0,100,200,250],maxRounds:200};function mv(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function gv(n,e){for(let t=n.length-1;t>0;t--){let i=Math.floor(e()*(t+1));[n[t],n[i]]=[n[i],n[t]]}return n}var su=(n,e)=>Math.round(n/e)*e;function vv(n,e,t=Ge){let i=su(t.fare.base+t.fare.perStep*e,t.fare.round);if(n==="passenger")return{money:i,vp:t.vp.base+Math.floor(e/t.vp.perSteps),seats:1};if(n==="delivery")return{money:su(i*t.delivery.moneyFactor,t.fare.round),vp:t.vp.base+Math.floor(e/t.delivery.vpPerSteps),seats:0};let r=t.group.vpBase+Math.floor(e/t.group.vpPerSteps);return{money:su(i*t.group.moneyFactor,20),vp:r+r%2,seats:t.groupSize}}function nf(n=Ge){let e=mv(20261216),t=[...Array(n.deck.passenger).fill("passenger"),...Array(n.deck.delivery).fill("delivery"),...Array(n.deck.group).fill("group")],i=gv([...Zt,...Zt].map(s=>s.n),e),r=[];return t.forEach((s,a)=>{let o=i[a%i.length],l,c=0;do l=Zt[Math.floor(e()*Zt.length)].n,c++;while((l===o||hr(gt[o].bay,gt[l].bay)<n.deck.minDist+(s==="group"?3:0))&&c<200);let h=hr(gt[o].bay,gt[l].bay);r.push({id:"R"+(a+1),kind:s,from:o,to:l,d:h,...vv(s,h,n)})}),r}var rf={puncture:{he:"\u05E4\u05E0\u05E6'\u05E8",en:"Flat tire",attack:!0},roadblock:{he:"\u05D7\u05E1\u05DD \u05D3\u05E8\u05DB\u05D9\u05DD",en:"Roadblock",attack:!0},vp:{he:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E0\u05D9\u05E6\u05D7\u05D5\u05DF",en:"Victory points",attack:!1},turbo:{he:"\u05D8\u05D5\u05E8\u05D1\u05D5",en:"Turbo",attack:!1}};function sf(n=Ge){let e=[],t=1;for(let[i,r]of Object.entries(n.events))for(let s=0;s<r;s++)e.push({id:"E"+t++,kind:i});return e}function af(n=Ge){return n.cuts.map((e,t)=>({id:"K"+(t+1),...e}))}function of(n,e){return n.amount??n.perVehicle*e}var hf=["#e8b100","#e0453a","#2f86e0","#2fb36a"];function lu(n){n.rs=n.rs+1831565813>>>0;let e=n.rs;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hs(n,e){for(let t=e.length-1;t>0;t--){let i=Math.floor(lu(n)*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}function cu({players:n,seed:e=Math.random()*2**32>>>0,config:t=Ge}){let i=t,r={C:i,rs:e>>>0,seed:e,players:n.map((l,c)=>({i:c,name:l.name,color:l.color||hf[c],kind:l.kind||"human",strategy:l.strategy,cash:i.startCash,dice:1,vp:0,rides:0,hand:[],eventVP:0,played:!1})),vehicles:[],nextV:1,cards:{},deck:[],open:[],done:[],groups:{},events:[],eventsDiscard:[],cuts:[],cutsDiscard:[],lastCut:null,stock:{taxi:i.stock.taxi,van:i.stock.van,dice:i.stock.dice-n.length},round:1,turn:0,first:0,phase:"start",steps:0,roll:[],turboUsed:!1,blocks:[],pending:null,winner:-1,log:[],ev:[],stats:{bought:[],cuts:0,bankrupt:0,bribes:0}};for(let l of nf(i))r.cards[l.id]=l;r.deck=hs(r,Object.keys(r.cards)),r.events=hs(r,sf(i)),r.cuts=hs(r,af(i)),r.players.forEach((l,c)=>{r.stock.taxi--,uf(r,c,"taxi",lr[c])}),$o(r);let s=-1,a=[];do{s=-1,a=[];for(let l of r.players){let c=1+Math.floor(lu(r)*6);c>s?(s=c,a=[l.i]):c===s&&a.push(l.i)}}while(a.length>1);r.first=r.turn=a[0];let o=i.seatBonus||[];return r.players.forEach(l=>{let c=(l.i-r.first+r.players.length)%r.players.length;l.cash+=o[c]||0,l.seat=c}),lt(r,{t:"first",p:r.turn,roll:s}),r}function lt(n,e){e.r=n.round,n.log.push(e),n.ev.push(e),n.log.length>400&&n.log.shift()}function uf(n,e,t,i){let r={id:n.nextV++,owner:e,type:t,cell:i,load:[],flat:0};return n.vehicles.push(r),r}var jo=(n,e)=>e.type==="van"?n.C.vanSeats:n.C.taxiSeats,df=(n,e)=>e.load.reduce((t,i)=>t+i.seats,0),Kt=(n,e)=>jo(n,e)-df(n,e),au=n=>n.players.length+n.C.openExtra,Rn=(n,e)=>n.players[e].vp+Math.floor(n.players[e].cash/n.C.cashPerVP),Ft=(n,e)=>n.vehicles.filter(t=>t.owner===e),Yo=(n,e)=>n.vehicles.filter(t=>t.cell===e);function Vi(n,e,t){if(t==="die"){let i=n.C.prices.dieSteps;return i?i[Math.min(i.length-1,n.players[e].dice-1)]:n.C.prices.die}return n.C.prices[t]}var Wi=(n,e)=>n.blocks.some(t=>t.cell===e),Xo=n=>n.open.filter(e=>n.cards[e].kind!=="group").length;function $o(n){let e=i=>n.cards[i].kind!=="group"||n.open.length-Xo(n)<(n.C.maxOpenGroups??2);Xo(n)<au(n)&&!n.deck.some(e)&&n.done.length&&(n.deck=hs(n,[...n.deck,...n.done]),n.done=[],lt(n,{t:"reshuffle"}));let t=n.deck.length;for(;Xo(n)<au(n)&&n.deck.length&&t-->=0;){let i=n.deck.shift();if(!e(i)){n.deck.push(i);continue}n.open.push(i),lt(n,{t:"reveal",card:i})}}function yv(n,e,t){return Wi(n,t)?!1:n.vehicles.filter(r=>r.cell===t&&r.owner!==e.owner).length<cr(t)}function pf(n,e,t){return n.vehicles.filter(i=>i.cell===t&&i!==e).length<cr(t)}function dr(n,e,t=n.steps){let i=new Map([[e.cell,{d:0,prev:-1}]]),r=[e.cell];for(;r.length;){let s=r.shift(),a=i.get(s).d;if(!(a>=t))for(let o of on[s])!i.has(o)&&yv(n,e,o)&&(i.set(o,{d:a+1,prev:s}),r.push(o))}return i}function pr(n,e){let t=[];for(;e!==-1&&n.has(e);)t.unshift(e),e=n.get(e).prev;return t}function Si(n,e){let t=dr(n,e),i=[];for(let[r,s]of t)s.d>0&&pf(n,e,r)&&i.push(r);return{R:t,stops:i}}function fr(n,e){return n.phase!=="over"&&n.turn===e&&!n.pending}function hu(n,e,t,i={}){if(!fr(n,e))return vt("not your turn");let r=n.players[e],s=r.hand.findIndex(o=>o.id===t);if(s<0)return vt("no card");if(r.played)return vt("one card per turn");let a=r.hand[s];if(a.kind==="turbo")return n.phase!=="move"?vt("turbo after roll"):(r.hand.splice(s,1),n.eventsDiscard.push(a),r.played=!0,n.steps+=n.C.turbo,lt(n,{t:"turbo",p:e,add:n.C.turbo}),hn());if(n.phase!=="start")return vt("attack before roll");if(a.kind==="puncture"){let o=n.vehicles.find(l=>l.id===i.vehicle);return!o||o.owner===e?vt("target"):(r.hand.splice(s,1),r.played=!0,n.pending={card:a,attacker:e,defender:o.owner,vehicle:o.id,offer:null,stage:"offer"},lt(n,{t:"attack",p:e,kind:"puncture",target:o.owner,vehicle:o.id}),hn())}if(a.kind==="roadblock"){let o=i.cell;if(!(o in on)||o===Vt||Wi(n,o))return vt("cell");let l=i.player??n.players.find(c=>c.i!==e).i;return l===e?vt("target"):(r.hand.splice(s,1),r.played=!0,n.pending={card:a,attacker:e,defender:l,cell:o,offer:null,stage:"offer"},lt(n,{t:"attack",p:e,kind:"roadblock",target:l,cell:o}),hn())}return vt("card")}function uu(n,e,t){let i=n.pending;return!i||i.stage!=="offer"||i.defender!==e?vt("no bribe"):(t=Math.max(0,Math.min(Math.floor(t/10)*10,n.players[e].cash)),t?(i.offer=t,i.stage="answer",lt(n,{t:"bribeOffer",p:e,amount:t}),hn()):(ff(n,!1),hn()))}function du(n,e,t){let i=n.pending;return!i||i.stage!=="answer"||i.attacker!==e?vt("no answer"):(ff(n,!!t),hn())}function ff(n,e){let t=n.pending;if(n.pending=null,n.eventsDiscard.push(t.card),e){n.players[t.defender].cash-=t.offer,n.players[t.attacker].cash+=t.offer,n.stats.bribes++,lt(n,{t:"bribed",p:t.attacker,from:t.defender,amount:t.offer});return}if(t.card.kind==="puncture"){let i=n.vehicles.find(r=>r.id===t.vehicle);i&&(i.flat=1,lt(n,{t:"flat",p:i.owner,vehicle:i.id}))}else n.blocks.push({cell:t.cell,by:t.attacker}),lt(n,{t:"block",p:t.attacker,cell:t.cell})}function qo(n,e){if(!fr(n,e)||n.phase!=="start")return vt("roll");let t=n.players[e];n.roll=[];for(let i=0;i<t.dice;i++)n.roll.push(1+Math.floor(lu(n)*6));n.steps=n.roll.reduce((i,r)=>i+r,0),n.phase="move",lt(n,{t:"roll",p:e,dice:[...n.roll],steps:n.steps});for(let i of Ft(n,e))ou(n,i,i.cell);return hn()}function pu(n,e,t,i){if(!fr(n,e)||n.phase!=="move")return vt("move");let r=n.vehicles.find(l=>l.id===t);if(!r||r.owner!==e)return vt("vehicle");if(r.flat)return vt("flat");let s=dr(n,r),a=s.get(i);if(!a||a.d===0||!pf(n,r,i))return vt("unreachable");let o=pr(s,i);ou(n,r,r.cell),n.steps-=a.d,lt(n,{t:"move",p:e,vehicle:r.id,path:o});for(let l of o.slice(1))r.cell=l,ou(n,r,l);return hn()}function Zo(n,e){return!fr(n,e)||n.phase!=="move"?vt("endMove"):(n.phase="shop",n.steps=0,hn())}function ou(n,e,t){let i=$h[t];if(!i)return;let r=n.players[e.owner];for(let s of[...e.load]){let a=n.cards[s.card];if(a.to===i){if(e.load.splice(e.load.indexOf(s),1),a.kind==="group"){xv(n,s.card,e);continue}r.cash+=s.pay,r.vp+=a.vp,r.rides++,n.done.push(a.id),lt(n,{t:"drop",p:e.owner,vehicle:e.id,card:a.id,money:s.pay,vp:a.vp})}}for(let s of[...n.open]){let a=n.cards[s];if(a.from!==i)continue;if(a.kind==="group"){_v(n,e,s);continue}if(a.seats>Kt(n,e))continue;let o=a.money;a.kind==="passenger"&&e.load.some(c=>{let h=n.cards[c.card];return h.kind==="passenger"&&gt[h.to].zone===gt[a.to].zone})&&(o=Math.round(a.money*(1-n.C.sameZoneDiscount)/10)*10),e.load.push({card:s,seats:a.seats,pay:o}),n.open.splice(n.open.indexOf(s),1),lt(n,{t:"pick",p:e.owner,vehicle:e.id,card:s,discount:o<a.money}),$o(n)}}function _v(n,e,t){let i=n.cards[t],r=Yo(n,e.cell),s=r.filter(l=>l.owner===e.owner).sort((l,c)=>Kt(n,c)-Kt(n,l)),a=null,o=s.find(l=>l.type==="van"&&Kt(n,l)>=i.seats);if(o)a=[[o,i.seats]];else{let l=s.filter(c=>c.type==="taxi");if(l.length>=2&&Kt(n,l[0])+Kt(n,l[1])>=i.seats)a=lf(n,[l[0],l[1]],i.seats);else{let c=r.filter(u=>u.owner!==e.owner&&u.type==="taxi").sort((u,p)=>Kt(n,p)-Kt(n,u))[0],h=e.type==="taxi"?e:null;h&&c&&Kt(n,h)+Kt(n,c)>=i.seats&&(a=lf(n,[h,c],i.seats))}}if(!a)return!1;n.groups[t]={owners:[...new Set(a.map(([l])=>l.owner))],left:a.length};for(let[l,c]of a)l.load.push({card:t,seats:c,pay:0});return n.open.splice(n.open.indexOf(t),1),lt(n,{t:"pickGroup",p:e.owner,card:t,vehicles:a.map(([l])=>l.id),coop:n.groups[t].owners.length>1}),$o(n),!0}function lf(n,e,t){let i=Math.min(Kt(n,e[0]),t);return[[e[0],i],[e[1],t-i]].filter(([,r])=>r>0)}function xv(n,e,t){let i=n.groups[e];if(i.left--,lt(n,{t:"groupPart",p:t.owner,card:e,vehicle:t.id,left:i.left}),i.left>0)return;let r=n.cards[e];delete n.groups[e],n.done.push(e);let s=i.owners.length;for(let a of i.owners){let o=n.players[a];o.cash+=r.money/s,o.vp+=r.vp/s,o.rides++}lt(n,{t:"dropGroup",owners:i.owners,card:e,money:r.money/s,vp:r.vp/s})}function fu(n,e,t){if(!fr(n,e)||n.phase!=="shop")return vt("shop");let i=n.players[e],r=Vi(n,e,t);if(r==null)return vt("item");if(i.cash<r)return vt("cash");if(t==="die"){if(i.dice>=n.C.maxDice||n.stock.dice<=0)return vt("stock");i.dice++,n.stock.dice--}else if(t==="taxi"||t==="van"){if(n.stock[t]<=0)return vt("stock");n.stock[t]--,uf(n,e,t,Vt)}else if(t==="event"){if(n.events.length||(n.events=hs(n,n.eventsDiscard),n.eventsDiscard=[]),!n.events.length)return vt("stock");let s=n.events.shift();if(s.kind==="vp")return i.vp+=n.C.eventVP,i.eventVP+=n.C.eventVP,lt(n,{t:"eventVP",p:e,vp:n.C.eventVP}),i.cash-=r,n.stats.bought.push([e,t,n.round]),hn();i.hand.push(s)}return i.cash-=r,n.stats.bought.push([e,t,n.round]),lt(n,{t:"buy",p:e,item:t}),hn()}function Ko(n,e){if(!fr(n,e)||n.phase!=="shop"&&n.phase!=="move")return vt("endTurn");let t=n.players[e];t.played=!1,n.steps=0,n.roll=[];for(let s of Ft(n,e))s.flat&&(s.flat=0,lt(n,{t:"fixed",p:e,vehicle:s.id}));let i=n.players.map(s=>Rn(n,s.i));if(i[e]>=n.C.winVP)return cf(n,e);let r=i.reduce((s,a,o)=>a>=n.C.winVP&&(s<0||a>i[s])?o:s,-1);return r>=0?cf(n,r):(n.turn=(n.turn+1)%n.players.length,n.turn===n.first&&(n.round%n.C.cutEvery===0&&Mv(n),n.round++,n.round>n.C.maxRounds)?(n.phase="over",n.winner=i.indexOf(Math.max(...i)),lt(n,{t:"timeout"}),hn()):(n.blocks=n.blocks.filter(s=>s.by!==n.turn?!0:(lt(n,{t:"unblock",cell:s.cell}),!1)),n.phase="start",lt(n,{t:"turn",p:n.turn}),hn()))}function cf(n,e){return n.phase="over",n.winner=e,lt(n,{t:"win",p:e,score:Rn(n,e)}),hn()}function Mv(n){n.cuts.length||(n.cuts=hs(n,n.cutsDiscard),n.cutsDiscard=[]);let e=n.cuts.shift();n.cutsDiscard.push(e),n.lastCut=e,n.stats.cuts++,lt(n,{t:"cut",cut:e});for(let t of n.players){let i=of(e,Ft(n,t.i).length);if(t.cash>=i){t.cash-=i,lt(n,{t:"pay",p:t.i,amount:i});continue}i-=t.cash;let r=t.cash;t.cash=0;let s=[],a=Ft(n,t.i).sort((o,l)=>o.load.length-l.load.length||(o.type==="taxi"?-1:1));for(;i>0&&Ft(n,t.i).length>1;){let o=a.shift();i-=n.C.bankruptCover[o.type],s.push(o.type),bv(n,o)}t.cash=Math.max(0,-i),n.stats.bankrupt++,lt(n,{t:"bankrupt",p:t.i,paid:r,returned:s,forgiven:Math.max(0,i)})}}function bv(n,e){for(let t of e.load){if(n.groups[t.card]){for(let i of n.vehicles)i.load=i.load.filter(r=>r.card!==t.card);delete n.groups[t.card]}n.deck.push(t.card)}n.vehicles.splice(n.vehicles.indexOf(e),1),n.stock[e.type]++,$o(n)}var hn=()=>({ok:!0}),vt=n=>({ok:!1,why:n});var gu={};El(gu,{STRATS:()=>mu,apply:()=>el,decide:()=>Qo,playOut:()=>Pv});var mu={balanced:{dice:3,fleet:3,van:1,events:.12,reserve:250,attack:!0,bribeMin:150,smart:!0},fleet:{dice:2,fleet:6,van:2,events:.04,reserve:150,attack:!0,bribeMin:150,smart:!0},dice:{dice:4,fleet:2,van:0,events:.06,reserve:200,attack:!0,bribeMin:150,smart:!0},saver:{dice:1,fleet:1,van:0,events:0,reserve:1e9,attack:!1,bribeMin:100,smart:!0},events:{dice:2,fleet:2,van:0,events:.8,reserve:250,attack:!0,bribeMin:250,smart:!0},random:{random:!0}},ia=250,mf=new WeakMap;function Sv(n,e){return mu[n.players[e].strategy]||mu.balanced}var mr=n=>(n.botRs=(n.botRs??n.seed^2654435769)*1103515245+12345>>>0,n.botRs/4294967296);function Qo(n,e){let t=Sv(n,e);if(n.pending){let r=n.pending;return r.stage==="offer"&&r.defender===e?{a:"bribeOffer",amount:t.random?0:Cv(n,e,r)}:r.stage==="answer"&&r.attacker===e?{a:"bribeAnswer",accept:t.random?mr(n)<.5:r.offer>=(t.bribeMin??150)}:null}if(n.turn!==e||n.phase==="over")return null;let i=n.players[e];if(n.phase==="start"){if(!i.played&&(t.attack||t.random)){let r=Rv(n,e,t);if(r)return r}return{a:"roll"}}if(n.phase==="move"){let r=i.hand.find(a=>a.kind==="turbo");return r&&!i.played?{a:"playEvent",card:r.id}:(t.random?wv(n,e):Ev(n,e))||{a:"endMove"}}return n.phase==="shop"?t.random?Av(n,e):Tv(n,e,t):null}function el(n,e,t){switch(t.a){case"roll":return qo(n,e);case"move":return pu(n,e,t.vehicle,t.cell);case"endMove":return Zo(n,e);case"buy":return fu(n,e,t.item);case"endTurn":return Ko(n,e);case"playEvent":return hu(n,e,t.card,t.target);case"bribeOffer":return uu(n,e,t.amount);case"bribeAnswer":return du(n,e,t.accept)}return{ok:!1,why:"act"}}function us(n,e){return e.load.reduce((t,i)=>{let r=n.cards[i.card];return t+(r.kind==="group"?(r.money+r.vp*ia)/2:i.pay+r.vp*ia)},0)}function gf(n,e){let t=[];for(let r of e.load){let s=n.cards[r.card],a=s.kind==="group"?(s.money+s.vp*ia)/(n.groups[r.card]?.owners.length||1):r.pay+s.vp*ia;t.push({cell:gt[s.to].bay,val:a,extra:0,key:"d"+r.card+e.id})}let i=Kt(n,e);for(let r of n.open){let s=n.cards[r];(s.kind==="group"?!(e.type==="van"&&i>=s.seats):s.seats>i)||t.push({cell:gt[s.from].bay,val:s.money+s.vp*ia,extra:s.d,key:"p"+r})}return t}function Ev(n,e){let t=n.round*10+e,i=mf.get(n);(!i||i.key!==t)&&(i={key:t,set:new Set},mf.set(n,i));let r=null;for(let h of Ft(n,e)){if(h.flat)continue;let u=dr(n,h,60);for(let p of gf(n,h)){if(p.key[0]==="p"&&i.set.has(p.key))continue;let d=u.get(p.cell);if(!d||d.d===0)continue;let m=p.val/(d.d+p.extra+1);(!r||m>r.sc)&&(r={sc:m,v:h,t:p,R:u,d:d.d})}}if(!r||n.steps<=0)return null;let{v:s,t:a,R:o}=r;if(r.d===0)return null;i.set.add(a.key);let l=pr(o,a.cell),c=dr(n,s);for(let h=Math.min(n.steps,l.length-1);h>=1;h--){let u=l[h],p=c.get(u);if(p&&p.d>0&&Si(n,s).stops.includes(u))return{a:"move",vehicle:s.id,cell:u}}return null}function wv(n,e){let t=Ft(n,e).filter(s=>!s.flat);if(!t.length||n.steps<=0)return null;let i=t[Math.floor(mr(n)*t.length)],{stops:r}=Si(n,i);return!r.length||mr(n)<.15?null:{a:"move",vehicle:i.id,cell:r[Math.floor(mr(n)*r.length)]}}function Tv(n,e,t){let i=n.players[e],r=n.C,s=Ft(n,e).length;if(Rn(n,e)>=r.winVP-4)return{a:"endTurn"};let a=t.reserve;r.cutEvery-(n.round-1)%r.cutEvery<=2&&(a=Math.max(a,900));let l=h=>i.cash-h>=a;if(i.dice<t.dice&&n.stock.dice>0&&l(Vi(n,e,"die"))&&i.dice<=s)return{a:"buy",item:"die"};let c=Ft(n,e).filter(h=>h.type==="van").length;if(s<t.fleet){if(c<t.van&&s>=2&&n.stock.van>0&&l(r.prices.van))return{a:"buy",item:"van"};if(n.stock.taxi>0&&l(r.prices.taxi))return{a:"buy",item:"taxi"}}return i.dice<t.dice&&n.stock.dice>0&&l(Vi(n,e,"die"))?{a:"buy",item:"die"}:t.events&&l(r.prices.event)&&i.hand.length<3&&mr(n)<t.events?{a:"buy",item:"event"}:{a:"endTurn"}}function Av(n,e){let t=["die","taxi","van","event"];if(mr(n)<.35){let i=t[Math.floor(mr(n)*4)];if(n.players[e].cash>=Vi(n,e,i))return{a:"buy",item:i}}return{a:"endTurn"}}function Rv(n,e,t){let i=n.players[e],s=n.players.filter(l=>l.i!==e).sort((l,c)=>Rn(n,c.i)-Rn(n,l.i))[0],a=i.hand.find(l=>l.kind==="puncture");if(a){let l=Ft(n,s.i).filter(c=>!c.flat).sort((c,h)=>us(n,h)-us(n,c));if(l[0]&&(us(n,l[0])>200||t.random))return{a:"playEvent",card:a.id,target:{vehicle:l[0].id}}}let o=i.hand.find(l=>l.kind==="roadblock");if(o)for(let l of Ft(n,s.i).sort((c,h)=>us(n,h)-us(n,c))){let c=gf(n,l)[0];if(!c)continue;let h=dr(n,l,60),u=pr(h,c.cell),p=u[Math.min(2,u.length-1)];if(p!=null&&p!==l.cell&&p!==84&&!Wi(n,p)&&!Yo(n,p).length)return{a:"playEvent",card:o.id,target:{cell:p,player:s.i}}}return null}function Cv(n,e,t){let i=n.players[e],r=150;if(t.card.kind==="puncture"){let s=n.vehicles.find(a=>a.id===t.vehicle);r=s?us(n,s)*.5+100:0}return r<200?0:Math.max(0,Math.min(i.cash-300,Math.round(r*.45/10)*10))}function Pv(n,e=2e4){let t=0;for(;n.phase!=="over"&&t++<e;){let i=n.pending?n.pending.stage==="offer"?n.pending.defender:n.pending.attacker:n.turn,r=Qo(n,i);if(!r)throw new Error("bot stuck "+n.phase);let s=el(n,i,r);if(!s.ok)if(n.phase==="move")Zo(n,i);else if(n.phase==="shop")Ko(n,i);else if(n.phase==="start")qo(n,i);else throw new Error("bad "+r.a+" "+s.why);n.ev.length=0}return n}var vf={n:20,cells:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,5,5,2,5,5,2,4,4,4,2,4,4,4,4,4,2,4,4,1,1,5,5,2,5,5,2,4,4,4,2,4,4,4,4,4,2,4,4,1,1,5,5,2,5,5,2,2,2,2,8,2,2,2,2,2,2,4,4,1,1,5,5,2,5,5,2,4,4,4,2,4,4,4,4,4,2,4,4,1,1,5,5,2,5,5,2,4,7,4,2,4,7,7,7,4,2,2,2,1,1,2,2,2,5,5,2,4,7,4,2,4,7,7,7,4,2,6,6,1,1,5,5,2,2,2,2,4,7,4,2,4,7,7,7,4,2,6,6,1,1,5,7,5,5,5,2,4,4,4,2,4,4,4,4,4,2,6,6,1,1,5,7,7,7,5,2,2,2,2,2,2,2,2,2,2,2,6,6,1,1,5,7,7,7,7,5,5,2,3,3,3,3,2,6,6,6,7,6,1,1,5,5,5,5,5,5,5,2,3,3,3,3,2,6,6,6,6,6,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,3,3,2,3,3,3,3,3,3,3,3,2,6,6,6,6,6,1,1,3,7,3,2,3,7,7,7,7,7,7,3,2,6,7,7,6,6,1,1,3,7,3,2,3,7,7,7,7,7,7,3,2,6,7,6,2,2,1,1,3,7,3,2,3,3,3,3,7,7,7,3,2,6,7,6,2,6,6,1,3,7,3,2,2,2,2,2,3,7,7,3,2,6,7,6,2,6,7,1,3,3,3,3,3,3,3,2,3,3,3,3,2,6,6,6,2,6,7,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,6,7]};var vu={he:{dir:"rtl",title:"\u05D8\u05E7\u05E1\u05D9 \u05E1\u05D9\u05D8\u05D9",sub:"\u05DE\u05E9\u05D7\u05E7 \u05D4\u05E0\u05D9\u05D4\u05D5\u05DC \u05E9\u05DC \u05E2\u05D5\u05DC\u05DD \u05D4\u05DE\u05D5\u05E0\u05D9\u05D5\u05EA",vsBot:"\u05E0\u05D2\u05D3 \u05D4\u05DE\u05D7\u05E9\u05D1",mapEdit:"\u05DC\u05E6\u05D9\u05D9\u05E8 \u05E2\u05D9\u05E8",mapMine:"\u05D4\u05E2\u05D9\u05E8 \u05E9\u05E6\u05D9\u05D9\u05E8\u05EA\u05D9",mapClassic:"\u05E2\u05D9\u05E8 \u05E7\u05D8\u05E0\u05D4",mapBig:"\u05D4\u05E2\u05D9\u05E8 \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4",local:"\u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05DE\u05D7\u05E9\u05D1",online:"\u05D0\u05D5\u05E0\u05DC\u05D9\u05D9\u05DF \u05E2\u05DD \u05D7\u05D1\u05E8",howTo:"\u05D0\u05D9\u05DA \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD",rules:"\u05E1\u05E4\u05E8 \u05D4\u05D7\u05D5\u05E7\u05D9\u05DD",players:"\u05E9\u05D7\u05E7\u05E0\u05D9\u05DD",bots:"\u05D9\u05E8\u05D9\u05D1\u05D9\u05DD",level:"\u05E8\u05DE\u05D4",easy:"\u05E7\u05DC",normal:"\u05E8\u05D2\u05D9\u05DC",hard:"\u05E7\u05E9\u05D4",start:"\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD",back:"\u05D7\u05D6\u05E8\u05D4",you:"\u05D0\u05EA\u05D4",bot:"\u05DE\u05D7\u05E9\u05D1",player:"\u05E9\u05D7\u05E7\u05DF",friend:"\u05D7\u05D1\u05E8",me:"\u05D0\u05E0\u05D9",roll:"\u05D6\u05E8\u05D9\u05E7\u05EA \u05E7\u05D5\u05D1\u05D9\u05D5\u05EA",endMove:"\u05E1\u05D9\u05D5\u05DD \u05EA\u05E0\u05D5\u05E2\u05D4",endTurn:"\u05E1\u05D9\u05D5\u05DD \u05EA\u05D5\u05E8",shop:"\u05D7\u05E0\u05D5\u05EA",steps:"\u05E6\u05E2\u05D3\u05D9\u05DD",die:"\u05E7\u05D5\u05D1\u05D9\u05D9\u05D4",taxi:"\u05DE\u05D5\u05E0\u05D9\u05EA",van:"\u05D5\u05D0\u05DF",event:"\u05E7\u05DC\u05E3 \u05D0\u05D9\u05E8\u05D5\u05E2",round:"\u05E1\u05D9\u05D1\u05D5\u05D1",cutIn:"\u05E7\u05D9\u05E6\u05D5\u05E5 \u05D1\u05E2\u05D5\u05D3",rounds:"\u05E1\u05D9\u05D1\u05D5\u05D1\u05D9\u05DD",cutNow:"\u05E7\u05DC\u05E3 \u05E7\u05D9\u05E6\u05D5\u05E5!",yourTurn:"\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC\u05DA",turnOf:"\u05D4\u05EA\u05D5\u05E8 \u05E9\u05DC",waiting:"\u05DE\u05D7\u05DB\u05D9\u05DD \u05DC",pickTaxi:"\u05D1\u05D7\u05E8 \u05DE\u05D5\u05E0\u05D9\u05EA",pickCell:"\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D1\u05E6\u05EA \u05DE\u05E1\u05D5\u05DE\u05E0\u05EA",pickTarget:"\u05D1\u05D7\u05E8 \u05DE\u05D5\u05E0\u05D9\u05EA \u05E9\u05DC \u05D9\u05E8\u05D9\u05D1",pickRoad:"\u05D1\u05D7\u05E8 \u05DE\u05E9\u05D1\u05E6\u05EA \u05DB\u05D1\u05D9\u05E9 \u05DC\u05D7\u05E1\u05D9\u05DE\u05D4",bribeQ:"\u05DE\u05EA\u05E7\u05D9\u05E4\u05D9\u05DD \u05D0\u05D5\u05EA\u05DA! \u05DC\u05D4\u05E6\u05D9\u05E2 \u05E9\u05D5\u05D7\u05D3?",bribeNo:"\u05D1\u05DC\u05D9 \u05E9\u05D5\u05D7\u05D3",bribeOffer:"\u05D4\u05E6\u05E2\u05D4",bribeAccept:"\u05DC\u05E7\u05D1\u05DC",bribeReject:"\u05DC\u05D3\u05D7\u05D5\u05EA",bribeGot:"\u05DE\u05E6\u05D9\u05E2 \u05DC\u05DA \u05E9\u05D5\u05D7\u05D3",win:"\u05E0\u05D9\u05E6\u05D7\u05D5\u05DF!",wins:"\u05E0\u05D9\u05E6\u05D7!",again:"\u05E2\u05D5\u05D3 \u05DE\u05E9\u05D7\u05E7",menu:"\u05DC\u05EA\u05E4\u05E8\u05D9\u05D8",score:"\u05E0\u05D9\u05E7\u05D5\u05D3",createRoom:"\u05D9\u05E6\u05D9\u05E8\u05EA \u05D7\u05D3\u05E8",joinRoom:"\u05D4\u05E6\u05D8\u05E8\u05E4\u05D5\u05EA \u05E2\u05DD \u05E7\u05D5\u05D3",code:"\u05E7\u05D5\u05D3 \u05D4\u05D7\u05D3\u05E8",copyLink:"\u05D4\u05E2\u05EA\u05E7\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05D7\u05D1\u05E8",waitFriend:"\u05DE\u05D7\u05DB\u05D9\u05DD \u05E9\u05D4\u05D7\u05D1\u05E8 \u05D9\u05E6\u05D8\u05E8\u05E3...",join:"\u05D4\u05E6\u05D8\u05E8\u05E4\u05D5\u05EA",copied:"\u05D4\u05D5\u05E2\u05EA\u05E7!",netFail:{notFound:"\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0 \u05D7\u05D3\u05E8 \u05E2\u05DD \u05D4\u05E7\u05D5\u05D3 \u05D4\u05D6\u05D4",server:"\u05D0\u05D9\u05DF \u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05E9\u05E8\u05EA \u05D4\u05D0\u05D5\u05E0\u05DC\u05D9\u05D9\u05DF \u05DB\u05E8\u05D2\u05E2",timeout:"\u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D5\u05D1, \u05D0\u05D5 \u05E8\u05E9\u05EA WiFi \u05D0\u05D7\u05E8\u05EA",browser:"\u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05DC\u05D0 \u05EA\u05D5\u05DE\u05DA \u05D1\u05D0\u05D5\u05E0\u05DC\u05D9\u05D9\u05DF",taken:"\u05DC\u05D0 \u05D4\u05E6\u05DC\u05D7\u05E0\u05D5 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D7\u05D3\u05E8, \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1",version:"\u05DC\u05E9\u05E0\u05D9\u05DB\u05DD \u05D9\u05E9 \u05D2\u05E8\u05E1\u05D4 \u05E9\u05D5\u05E0\u05D4: \u05DB\u05D3\u05D0\u05D9 \u05DC\u05E8\u05E2\u05E0\u05DF \u05D0\u05EA \u05D4\u05D3\u05E3",left:"\u05D4\u05D7\u05D1\u05E8 \u05D9\u05E6\u05D0 \u05DE\u05D4\u05DE\u05E9\u05D7\u05E7",lost:"\u05D4\u05D7\u05D1\u05E8 \u05D4\u05EA\u05E0\u05EA\u05E7"},tip:{roll:"\u05DC\u05D7\u05E5 \u05E2\u05DC \u05D4\u05E7\u05D5\u05D1\u05D9\u05D5\u05EA \u05DB\u05D3\u05D9 \u05DC\u05D6\u05E8\u05D5\u05E7",taxi:"\u05DC\u05D7\u05E5 \u05E2\u05DC \u05D4\u05DE\u05D5\u05E0\u05D9\u05EA \u05E9\u05DC\u05DA",cell:"\u05DC\u05D7\u05E5 \u05E2\u05DC \u05DE\u05E9\u05D1\u05E6\u05EA \u05E6\u05D4\u05D5\u05D1\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05E0\u05E1\u05D5\u05E2",pick:"\u05E0\u05D5\u05E1\u05E2 \u05E2\u05D5\u05DC\u05D4 \u05DB\u05E9\u05D4\u05DE\u05D5\u05E0\u05D9\u05EA \u05DE\u05D2\u05D9\u05E2\u05D4 \u05DC\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D5",shop:"\u05D0\u05E4\u05E9\u05E8 \u05DC\u05E7\u05E0\u05D5\u05EA, \u05D5\u05D0\u05D6 \u05DC\u05E1\u05D9\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05D5\u05E8",card:"\u05E2\u05D1\u05D5\u05E8 \u05E2\u05DD \u05D4\u05E2\u05DB\u05D1\u05E8 \u05E2\u05DC \u05E7\u05DC\u05E3 \u05E0\u05E1\u05D9\u05E2\u05D4 \u05DB\u05D3\u05D9 \u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5 \u05E2\u05DC \u05D4\u05DC\u05D5\u05D7",rotate:"\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9 \u05D1\u05E2\u05DB\u05D1\u05E8 \u05DE\u05E1\u05D5\u05D1\u05D1 \u05D0\u05EA \u05D4\u05DC\u05D5\u05D7, \u05D4\u05D2\u05DC\u05D2\u05DC\u05EA \u05DE\u05E7\u05E8\u05D1\u05EA"},log:{pick:"\u05D0\u05E1\u05E3 \u05E0\u05D5\u05E1\u05E2",drop:"\u05D4\u05D5\u05E8\u05D9\u05D3",pickGroup:"\u05D0\u05E1\u05E3 \u05E7\u05D1\u05D5\u05E6\u05D4",dropGroup:"\u05D4\u05D5\u05E8\u05D9\u05D3 \u05E7\u05D1\u05D5\u05E6\u05D4",buy:"\u05E7\u05E0\u05D4",cut:"\u05E7\u05D9\u05E6\u05D5\u05E5",bankrupt:"\u05E4\u05E9\u05D8 \u05E8\u05D2\u05DC",flat:"\u05E4\u05E0\u05E6'\u05E8",block:"\u05D7\u05E1\u05DD \u05D3\u05E8\u05DA",bribed:"\u05E7\u05D9\u05D1\u05DC \u05E9\u05D5\u05D7\u05D3",eventVP:"\u05E7\u05D9\u05D1\u05DC \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA",turbo:"\u05D8\u05D5\u05E8\u05D1\u05D5",reshuffle:"\u05D4\u05D7\u05E4\u05D9\u05E1\u05D4 \u05E0\u05D8\u05E8\u05E4\u05D4 \u05DE\u05D7\u05D3\u05E9"},cuts:{tax:"\u05DE\u05E1",fuel:"\u05E2\u05DC\u05D9\u05D9\u05EA \u05DE\u05D7\u05D9\u05E8\u05D9 \u05D4\u05D3\u05DC\u05E7",insurance:"\u05D1\u05D9\u05D8\u05D5\u05D7",license:"\u05D0\u05D2\u05E8\u05EA \u05E8\u05D9\u05E9\u05D5\u05D9",fine:"\u05E7\u05E0\u05E1 \u05D7\u05E0\u05D9\u05D9\u05D4",repair:"\u05EA\u05D9\u05E7\u05D5\u05E0\u05D9\u05DD \u05D1\u05DE\u05D5\u05E1\u05DA"},events:{puncture:"\u05E4\u05E0\u05E6'\u05E8",roadblock:"\u05D7\u05E1\u05DD \u05D3\u05E8\u05DB\u05D9\u05DD",vp:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E0\u05D9\u05E6\u05D7\u05D5\u05DF",turbo:"\u05D8\u05D5\u05E8\u05D1\u05D5"},eventDesc:{puncture:"\u05DE\u05D5\u05E0\u05D9\u05EA \u05E9\u05DC \u05D9\u05E8\u05D9\u05D1 \u05DC\u05D0 \u05D6\u05D6\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0 \u05E9\u05DC\u05D5",roadblock:"\u05DE\u05E9\u05D1\u05E6\u05EA \u05DB\u05D1\u05D9\u05E9 \u05E0\u05D7\u05E1\u05DE\u05EA \u05DC\u05E1\u05D9\u05D1\u05D5\u05D1 \u05E9\u05DC\u05DD",vp:"+2 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E0\u05D9\u05E6\u05D7\u05D5\u05DF",turbo:"+3 \u05E6\u05E2\u05D3\u05D9\u05DD \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D6\u05D4"}},en:{dir:"ltr",title:"TAXI CITY",sub:"The taxi-company board game",vsBot:"vs Computer",mapEdit:"Draw a city",mapMine:"My drawing",mapClassic:"Small city",mapBig:"Big city",local:"Same computer",online:"Online with a friend",howTo:"How to play",rules:"Rulebook",players:"Players",bots:"Opponents",level:"Level",easy:"Easy",normal:"Normal",hard:"Hard",start:"Start",back:"Back",you:"You",bot:"Computer",player:"Player",friend:"Friend",me:"Me",roll:"Roll dice",endMove:"End movement",endTurn:"End turn",shop:"Shop",steps:"steps",die:"Die",taxi:"Taxi",van:"Van",event:"Event card",round:"Round",cutIn:"Cut in",rounds:"rounds",cutNow:"Cut card!",yourTurn:"Your turn",turnOf:"Turn:",waiting:"Waiting for",pickTaxi:"Pick a taxi",pickCell:"Pick a highlighted space",pickTarget:"Pick a rival taxi",pickRoad:"Pick a road space to block",bribeQ:"You are attacked! Offer a bribe?",bribeNo:"No bribe",bribeOffer:"Offer",bribeAccept:"Accept",bribeReject:"Reject",bribeGot:"offers you a bribe",win:"Victory!",wins:"wins!",again:"Play again",menu:"Menu",score:"Score",createRoom:"Create room",joinRoom:"Join with code",code:"Room code",copyLink:"Copy link for a friend",waitFriend:"Waiting for your friend...",join:"Join",copied:"Copied!",netFail:{notFound:"No room with this code",server:"Online server unreachable right now",timeout:"Could not connect. Try again, or another WiFi",browser:"This browser does not support online play",taken:"Could not open a room, try again",version:"Different game versions: please refresh",left:"Your friend left",lost:"Your friend disconnected"},tip:{roll:"Click the dice to roll",taxi:"Click your taxi",cell:"Click a yellow space to drive",pick:"A passenger boards when the taxi reaches their number",shop:"Buy if you like, then end your turn",card:"Hover a ride card to see it on the board",rotate:"Right mouse rotates the board, wheel zooms"},log:{pick:"picked up",drop:"dropped off",pickGroup:"picked up a group",dropGroup:"delivered a group",buy:"bought",cut:"Cut",bankrupt:"went bankrupt",flat:"flat tire",block:"blocked a road",bribed:"took a bribe",eventVP:"got points",turbo:"turbo",reshuffle:"ride deck reshuffled"},cuts:{tax:"Tax",fuel:"Fuel prices up",insurance:"Insurance",license:"License fee",fine:"Parking fine",repair:"Garage repairs"},events:{puncture:"Flat tire",roadblock:"Roadblock",vp:"Victory points",turbo:"Turbo"},eventDesc:{puncture:"A rival taxi cannot move on its next turn",roadblock:"A road space is blocked for a full round",vp:"+2 victory points",turbo:"+3 steps this turn"}}};var Ve=(n,e="0 0 24 24")=>`<svg viewBox="${e}" aria-hidden="true" focusable="false">${n}</svg>`,yf={dice:Ve('<rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="#fffdf6" stroke="currentColor" stroke-width="1.6"/><g fill="#111"><circle cx="8" cy="8" r="1.8"/><circle cx="16" cy="16" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="16" cy="8" r="1.8"/><circle cx="8" cy="16" r="1.8"/></g>'),die:Ve('<rect x="4" y="4" width="16" height="16" rx="3.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="9" r="1.6" fill="currentColor"/><circle cx="15" cy="15" r="1.6" fill="currentColor"/>'),taxi:Ve('<path d="M3 15v-3l2-4.5C5.4 6.6 6.2 6 7.2 6h9.6c1 0 1.8.6 2.2 1.5L21 12v3a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1Z" fill="currentColor"/><rect x="9.5" y="3" width="5" height="2.4" rx=".6" fill="currentColor"/><path d="M6.6 11.5 7.8 8h8.4l1.2 3.5Z" fill="#111" opacity=".55"/>'),van:Ve('<path d="M2 16V8a2 2 0 0 1 2-2h11l4 4 3 1.5V16a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H8a2 2 0 0 1-4 0H3a1 1 0 0 1-1-1Z" fill="currentColor"/><path d="M14.5 7.5 18 10.8h-3.5Z M4 8h4v3H4Z M9 8h4v3H9Z" fill="#111" opacity=".55"/>'),card:Ve('<rect x="5" y="3" width="14" height="18" rx="2.5" fill="currentColor"/><path d="M9 8h6M9 12h6M9 16h3" stroke="#111" stroke-width="1.8" stroke-linecap="round"/>'),coin:Ve('<circle cx="12" cy="12" r="9" fill="currentColor"/><path d="M8.5 9.5v5.2h3.2M12 9.3h3.5v5.4" stroke="#111" stroke-width="1.9" fill="none" stroke-linecap="round"/>'),star:Ve('<path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3-4.6-4.4 6.3-.9Z" fill="currentColor"/>'),person:Ve('<circle cx="12" cy="6" r="3.2" fill="currentColor"/><path d="M6 21v-5.5A5.5 5.5 0 0 1 11.5 10h1A5.5 5.5 0 0 1 18 15.5V21Z" fill="currentColor"/>'),group:Ve('<circle cx="7" cy="7" r="2.4" fill="currentColor"/><circle cx="17" cy="7" r="2.4" fill="currentColor"/><circle cx="12" cy="5.5" r="2.8" fill="currentColor"/><path d="M2.5 19v-3.5a4 4 0 0 1 4-4h1M21.5 19v-3.5a4 4 0 0 0-4-4h-1M7 21v-4.5A4.5 4.5 0 0 1 11.5 12h1a4.5 4.5 0 0 1 4.5 4.5V21Z" fill="currentColor" stroke="currentColor" stroke-width="1"/>'),parcel:Ve('<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5Z" fill="currentColor"/><path d="M3 7.5 12 12l9-4.5M12 12v9M7.5 5.2l9 4.6" stroke="#111" stroke-width="1.4" fill="none" opacity=".6"/>'),arrow:Ve('<path d="M20 12H5m6-6-6 6 6 6" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),stop:Ve('<path d="M5 5h14v14H5z" fill="currentColor" rx="2"/>'),check:Ve('<path d="m4.5 12.5 4.8 4.8L19.5 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),next:Ve('<path d="M15 5 8 12l7 7" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),shop:Ve('<path d="M4 9h16l-1.4 10.2A2 2 0 0 1 16.6 21H7.4a2 2 0 0 1-2-1.8Z" fill="currentColor"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2" stroke="currentColor" stroke-width="2" fill="none"/>'),map:Ve('<path d="M3 5.5 8.5 3l7 2.5L21 3v15.5L15.5 21l-7-2.5L3 21Z" fill="currentColor" opacity=".35"/><path d="M8.5 3v15.5M15.5 5.5V21" stroke="currentColor" stroke-width="2" fill="none"/><path d="M3 5.5 8.5 3l7 2.5L21 3v15.5L15.5 21l-7-2.5L3 21Z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>'),pencil:Ve('<path d="M4 20l1-4.5L15.5 5l3.5 3.5L8.5 19Z" fill="currentColor"/><path d="M14 6.5l3.5 3.5" stroke="#000" stroke-opacity=".35" stroke-width="1.5"/><path d="M4 20l4.5-1-3.5-3.5Z" fill="currentColor" opacity=".55"/>'),city:Ve('<path d="M3 21V10h5V4h7v7h6v10Z" fill="currentColor"/><path d="M10 7h3M10 10h3M10 13h3M5 13h1M5 16h1M17 14h2M17 17h2" stroke="#000" stroke-opacity=".45" stroke-width="1.6"/>'),book:Ve('<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5Z" fill="currentColor"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5" fill="currentColor" opacity=".55"/>'),sound:Ve('<path d="M4 9h4l5-4v14l-5-4H4Z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),mute:Ve('<path d="M4 9h4l5-4v14l-5-4H4Z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),music:Ve('<path d="M9 18V6l11-2v12" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="6.5" cy="18" r="2.8" fill="currentColor"/><circle cx="17.5" cy="16" r="2.8" fill="currentColor"/>'),home:Ve('<path d="M3 11 12 3.5 21 11v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z" fill="currentColor"/>'),globe:Ve('<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" fill="none"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" stroke="currentColor" stroke-width="1.8" fill="none"/>'),robot:Ve('<rect x="4" y="7" width="16" height="12" rx="3" fill="currentColor"/><circle cx="9" cy="13" r="1.8" fill="#111"/><circle cx="15" cy="13" r="1.8" fill="#111"/><path d="M12 3v4M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),people:Ve('<circle cx="8" cy="7" r="3" fill="currentColor"/><circle cx="17" cy="8" r="2.5" fill="currentColor"/><path d="M2 20v-3.5A4.5 4.5 0 0 1 6.5 12h3a4.5 4.5 0 0 1 4.5 4.5V20ZM15 20v-3a6 6 0 0 0-1.3-3.6A4 4 0 0 1 22 16v4Z" fill="currentColor"/>'),online:Ve('<circle cx="12" cy="12" r="2.6" fill="currentColor"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4m8.4 0a6 6 0 0 0 0-8.4M4.9 4.9a10 10 0 0 0 0 14.2m14.2 0a10 10 0 0 0 0-14.2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'),play:Ve('<path d="M7 4.5v15l12-7.5Z" fill="currentColor"/>'),flat:Ve('<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="3" fill="none"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/><path d="M3 21c3-1 5-1 9-1s6 0 9 1" stroke="currentColor" stroke-width="2.5" fill="none"/>'),block:Ve('<rect x="2" y="8" width="20" height="6" rx="1.5" fill="currentColor"/><path d="M6 8 2 14M12 8l-4 6M18 8l-4 6M22 9l-3 5" stroke="#111" stroke-width="2"/><path d="M5 14v6M19 14v6" stroke="currentColor" stroke-width="2.2"/>'),turbo:Ve('<path d="M13 2 4 14h7l-1 8 9-12h-7Z" fill="currentColor"/>'),cut:Ve('<path d="M4 4h16v4H4zM6 8h12l-1 12H7Z" fill="currentColor"/><path d="M10 12v5M14 12v5" stroke="#111" stroke-width="1.8"/>'),bribe:Ve('<path d="M2 14h4l4 3h6a2 2 0 0 0 0-4h-4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="16" cy="7" r="4" fill="currentColor"/>'),close:Ve('<path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),copy:Ve('<rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15V5a1 1 0 0 1 1-1h9" stroke="currentColor" stroke-width="2" fill="none"/>'),trophy:Ve('<path d="M7 4h10v5a5 5 0 0 1-10 0Z" fill="currentColor"/><path d="M7 6H3.5a3.5 3.5 0 0 0 3.8 3.9M17 6h3.5a3.5 3.5 0 0 1-3.8 3.9M12 14v4M8 21h8v-3H8Z" stroke="currentColor" stroke-width="2" fill="none"/>'),candle:Ve('<path d="M10 10h4v11h-4z" fill="currentColor"/><path d="M12 2c1.8 2.4 2.4 3.6 2.4 4.8A2.4 2.4 0 0 1 12 9.2a2.4 2.4 0 0 1-2.4-2.4C9.6 5.6 10.2 4.4 12 2z" fill="#ffcf5a"/>'),log:Ve('<path d="M5 6h14M5 12h14M5 18h9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>')};var tl={tap:"sounds/sfx/tap.ogg",ok:"sounds/sfx/ok.ogg",back:"sounds/sfx/close.ogg",open:"sounds/sfx/open.ogg",err:"sounds/sfx/err.ogg",coin:"sounds/sfx/coin.ogg",coins:"sounds/sfx/coins.ogg",buy:"sounds/sfx/buy.ogg",win:"sounds/sfx/win.ogg",lose:"sounds/sfx/lose.ogg",logo:"sounds/sfx/logo.ogg",tick:"sounds/sfx/tick.ogg",drop:"sounds/sfx/drop.ogg",pick:"sounds/sfx/pick.ogg",swish:"sounds/sfx/swish.ogg",swish2:"sounds/sfx/swish2.ogg",lock:"sounds/sfx/lock.ogg",score:"sounds/sfx/score.ogg",hit:"sounds/sfx/hit.ogg",stone:"sounds/sfx/stone.ogg",count:"sounds/sfx/count.ogg",go:"sounds/sfx/go.ogg",drum:"sounds/sfx/drum.ogg",gong:"sounds/sfx/gong.ogg",firework:"sounds/sfx/firework.ogg",rise:"sounds/sfx/rise.ogg"},Iv={menu:"sounds/music/alt-happy.ogg",game:"sounds/music/alt-village.ogg"},Ie={ctx:null,buf:{},on:!0,musicOn:!0,cur:null,init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}this.ctx=new(window.AudioContext||window.webkitAudioContext),this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.sfxG=this.ctx.createGain(),this.sfxG.gain.value=.9,this.sfxG.connect(this.master),this.musG=this.ctx.createGain(),this.musG.gain.value=.32,this.musG.connect(this.master);for(let n in tl)this.load(tl[n])},load(n){return this.prom=this.prom||{},this.prom[n]?this.prom[n]:this.prom[n]=(async()=>{try{let e=await fetch(window.__TC_EMBED?.[n]||n);if(!e.ok)throw 0;this.buf[n]=await this.ctx.decodeAudioData(await e.arrayBuffer())}catch{this.buf[n]=null}return this.buf[n]})()},ready(n){return this.ctx?this.load(tl[n]):Promise.resolve(null)},play(n,{vol:e=1,rate:t=1,detune:i=.06}={}){if(!this.ctx||!this.on)return;let r=this.buf[tl[n]];if(!r)return;let s=this.ctx.createBufferSource();s.buffer=r,s.playbackRate.value=t*(1+(Math.random()-.5)*i);let a=this.ctx.createGain();return a.gain.value=e,s.connect(a),a.connect(this.sfxG),s.start(),s},async music(n){if(!this.ctx)return;let e=Iv[n];if(!e||this.cur&&this.cur.kind===n)return;this.stopMusic(1.2);let t=await this.load(e);if(!t||!this.musicOn)return;let i=this.ctx.createBufferSource();i.buffer=t,i.loop=!0;let r=this.ctx.createGain();r.gain.value=0,r.gain.linearRampToValueAtTime(1,this.ctx.currentTime+1.5),i.connect(r),r.connect(this.musG),i.start(),this.cur={s:i,g:r,kind:n}},stopMusic(n=.8){if(!this.cur)return;let{s:e,g:t}=this.cur;t.gain.cancelScheduledValues(this.ctx.currentTime),t.gain.setValueAtTime(t.gain.value,this.ctx.currentTime),t.gain.linearRampToValueAtTime(0,this.ctx.currentTime+n),e.stop(this.ctx.currentTime+n+.05),this.cur=null},setSound(n){this.on=n},setMusic(n){this.musicOn=n,this.musG&&(this.musG.gain.value=n?.32:0),n||this.stopMusic(.3)}};function Dv(n,e,t=38,i=22){let r=n/t,s=e/i,a=(C,v,b)=>{let S=Math.sin(C*127.1+v*311.7+b*74.7)*43758.5453;return S-Math.floor(S)},o=[],l=[];for(let C=0;C<=i;C++){o[C]=[],l[C]=[];for(let v=0;v<=t;v++){let b=-n*.5+v*r,S=-e*.5+C*s;v>0&&v<t&&(b+=(a(v,C,1)-.5)*r*.54),C>0&&C<i&&(S+=(a(v,C,2)-.5)*s*.54),o[C][v]=b,l[C][v]=S}}let h=t*i*2*3,u=new Float32Array(h*3),p=new Float32Array(h*2),d=new Float32Array(h*3),m=new Float32Array(h*3),_=new Float32Array(h*3),f=new Float32Array(h*3),g=new Float32Array(h*4),y=0,x=0,M=0,R=(C,v,b,S,w,T,O)=>{let E=(C+b+w)/3,N=(v+S+T)/3,F=E/(n*.5),W=N/(e*.5),H=Math.min(1.3,Math.hypot(F,W)),J=H<.62&&W>-.15,oe=W<=-.15&&W>=-.58,Z=a(E,N,O)*.14,ie;J?ie=.42+(1-H)*.22+Z:oe?ie=.22+(F+1)*.14+Z:ie=.05+(1.25-H)*.18+Z;let he=.24+a(E,N,O+5)*.12,ve=Math.atan2(N,E)+(a(E,N,O+9)-.5)*1.4,ue=4.5+a(E,N,O+13)*9.5,L=Math.cos(ve)*ue,D=Math.sin(ve)*ue*.65+(a(E,N,O+17)-.5)*3.5,V=(a(E,N,O+21)>.3?-1:1)*(6.5+a(E,N,O+25)*12),G=Math.atan2(N,E)+(a(E,N,O+53)-.5)*.65,k=10+(1.3-H)*12+a(E,N,O+59)*8,z=Math.cos(G)*k,I=Math.sin(G)*k*.78+(a(E,N,O+61)-.3)*4.5,B=10.5+a(E,N,O+67)*14,j=a(E,N,O+29)*2-1,re=a(E,N,O+31)*2-1,X=a(E,N,O+37)*2-1,te=Math.max(.001,Math.hypot(j,re,X)),ne=(a(E,N,O+41)>.5?1:-1)*(2.6+a(E,N,O+43)*4.8),ae=[[C,v],[b,S],[w,T]];for(let fe=0;fe<3;fe++){let me=ae[fe][0],xe=ae[fe][1];u[y]=me,u[y+1]=xe,u[y+2]=0,d[y]=E,d[y+1]=N,d[y+2]=0,m[y]=L,m[y+1]=D,m[y+2]=V,_[y]=z,_[y+1]=I,_[y+2]=B,f[y]=j/te,f[y+1]=re/te,f[y+2]=X/te,g[M]=ie,g[M+1]=he,g[M+2]=ne,g[M+3]=H,p[x]=me/n+.5,p[x+1]=xe/e+.5,y+=3,x+=2,M+=4}};for(let C=0;C<i;C++)for(let v=0;v<t;v++){let b=o[C][v],S=l[C][v],w=o[C][v+1],T=l[C][v+1],O=o[C+1][v],E=l[C+1][v],N=o[C+1][v+1],F=l[C+1][v+1];(C+v)%2===0?(R(b,S,w,T,N,F,C*97+v*31),R(b,S,N,F,O,E,C*97+v*31+3)):(R(b,S,w,T,O,E,C*97+v*31),R(w,T,N,F,O,E,C*97+v*31+3))}let A=new ot;return A.setAttribute("position",new pt(u,3)),A.setAttribute("uv",new pt(p,2)),A.setAttribute("aCentroid",new pt(d,3)),A.setAttribute("aScatter",new pt(m,3)),A.setAttribute("aBlast",new pt(_,3)),A.setAttribute("aAxis",new pt(f,3)),A.setAttribute("aMeta",new pt(g,4)),A}function _f(n,e,t={}){let i=t.palette==="desertSunset",r=t.useTexAlpha?1:0,s=Dv(n,e,t.cols??38,t.rows??22),a=new po(new Uint8Array([0,0,0,255]),1,1);a.needsUpdate=!0;let o=i?[1,.56,.14]:[1,.16,.2],l=i?[1,.94,.72]:[1,.85,.82],c=i?[1,.66,.18]:[1,.18,.2],h=i?[.98,.58,.16]:[1,.12,.16],u=i?[1,.78,.28]:[1,.32,.34],p=i?[.96,.52,.12]:[1,.12,.15],d=i?[1,.92,.68]:[1,.78,.72];t.palette==="venom"&&(o.splice(0,3,.16,1,.42),l.splice(0,3,.86,1,.84),c.splice(0,3,.3,1,.5),h.splice(0,3,.14,1,.45),u.splice(0,3,1,.84,.36),p.splice(0,3,.18,.95,.4),d.splice(0,3,1,.92,.55));let m={uTex:{value:a},uAssemble:{value:0},uDisperse:{value:0},uSheen:{value:-1.5},uBrightness:{value:1},uKeyBlack:{value:0},uUseTexAlpha:{value:r},uFireColor:{value:new P(...o)},uHotWhite:{value:new P(...l)}},_=new rn({uniforms:m,transparent:!0,depthWrite:!1,side:Zs,vertexShader:`
      attribute vec3 aCentroid;
      attribute vec3 aScatter;
      attribute vec3 aBlast;
      attribute vec3 aAxis;
      attribute vec4 aMeta;

      uniform float uAssemble;
      uniform float uDisperse;

      varying vec2 vUv;
      varying float vLock;
      varying float vAppear;
      varying float vDisperseEase;

      vec3 rotateAroundAxis(vec3 v, vec3 k, float angle) {
        float c = cos(angle);
        float s = sin(angle);
        return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
      }

      void main() {
        vUv = uv;
        float delay = aMeta.x;
        float duration = aMeta.y;
        float spin = aMeta.z;
        float radial = aMeta.w;

        float raw = clamp((uAssemble - delay) / duration, 0.0, 1.0);
        float ease = 1.0 - pow(1.0 - raw, 3.2);
        float inv = 1.0 - ease;

        vLock = ease;
        vAppear = smoothstep(0.0, 0.22, raw);

        float blastDelay = radial * 0.22;
        float eraw = clamp((uDisperse - blastDelay) / 0.72, 0.0, 1.0);
        float eease = pow(eraw, 1.38);
        vDisperseEase = eraw;

        float localScale = mix(0.15, 1.0, smoothstep(0.0, 0.45, raw));
        localScale *= mix(1.0, 0.48, eease);
        vec3 local = (position - aCentroid) * localScale;

        float totalAngle = inv * spin + eease * spin * 2.4;
        local = rotateAroundAxis(local, aAxis, totalAngle);

        vec3 swirl = vec3(
          -aScatter.y * 0.35 * sin(inv * 3.14159),
          aScatter.x * 0.22 * sin(inv * 3.14159),
          0.0
        );

        vec3 worldPos = aCentroid + local + aScatter * pow(inv, 1.55) + swirl + aBlast * eease;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uTex;
      uniform float uSheen;
      uniform float uBrightness;
      uniform float uKeyBlack;
      uniform float uUseTexAlpha;
      uniform vec3 uFireColor;
      uniform vec3 uHotWhite;

      varying vec2 vUv;
      varying float vLock;
      varying float vAppear;
      varying float vDisperseEase;

      void main() {
        if (vAppear <= 0.005) discard;
        float disperseFade = 1.0 - smoothstep(0.45, 0.96, vDisperseEase);
        if (disperseFade <= 0.005) discard;

        vec4 tex = texture2D(uTex, vUv);
        float texAlphaMask = mix(1.0, tex.a, uUseTexAlpha);
        if (texAlphaMask <= 0.015) discard;

        float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
        float maxChan = max(tex.r, max(tex.g, tex.b));
        float keySignal = max(lum, maxChan * 0.85);
        float keyedAlpha = smoothstep(0.06, 0.22, keySignal);

        float flightHeat = sin(clamp(vLock, 0.0, 1.0) * 3.14159);
        float impactGlint = smoothstep(0.84, 0.96, vLock) * (1.0 - smoothstep(0.96, 1.0, vLock));
        float disperseHeat = sin(clamp(vDisperseEase * 1.45, 0.0, 1.0) * 3.14159);

        vec3 col = tex.rgb * uBrightness;
        col = mix(col + uFireColor * 0.48, col, smoothstep(0.25, 0.95, vLock));
        col += uFireColor * (flightHeat * 0.65 + disperseHeat * 0.85);
        col += uHotWhite * impactGlint * 0.7;

        float diag = vUv.x * 0.72 + vUv.y * 0.45;
        float sheenBand = pow(max(0.0, 1.0 - abs(diag - uSheen) * 7.0), 3.0);
        col += uHotWhite * sheenBand * smoothstep(0.18, 0.7, lum) * 0.85;

        float alpha = vAppear * mix(0.85, 1.0, vLock) * disperseFade * mix(1.0, keyedAlpha, uKeyBlack) * texAlphaMask;
        if (alpha <= 0.005) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `}),f=new ye(s,_),g=new bn(n*1.25,e*1.25),y={uSparkAlpha:{value:0},uSlashProgress:{value:0},uSlashAlpha:{value:0},uRingProgress:{value:0},uRingAlpha:{value:0},uBlastProgress:{value:0},uBlastAlpha:{value:0},uSparkColor:{value:new P(...c)},uRingColor:{value:new P(...h)},uSlashColor:{value:new P(...u)},uSlashCenter:{value:new ee(.505,.625)},uSlashAngle:{value:-.58}},x=new rn({uniforms:y,transparent:!0,depthWrite:!1,blending:Uh,blendEquation:Mn,blendSrc:ti,blendDst:ti,blendEquationAlpha:Mn,blendSrcAlpha:ti,blendDstAlpha:ti,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uSparkAlpha;
      uniform float uSlashProgress;
      uniform float uSlashAlpha;
      uniform float uRingProgress;
      uniform float uRingAlpha;
      uniform float uBlastProgress;
      uniform float uBlastAlpha;
      uniform vec3 uSparkColor;
      uniform vec3 uRingColor;
      uniform vec3 uSlashColor;
      uniform vec2 uSlashCenter;
      uniform float uSlashAngle;
      varying vec2 vUv;

      void main() {
        vec2 p = vUv - 0.5;
        p.x *= 1.776;
        vec3 col = vec3(0.0);

        float dist = length(p);
        float sparkCore = exp(-dist * 18.0) * 1.4 + exp(-dist * 5.0) * 0.45;
        col += uSparkColor * sparkCore * uSparkAlpha;

        float ringDist = abs(dist - uRingProgress * 0.85);
        float ring = exp(-ringDist * 45.0) * uRingAlpha;
        col += uRingColor * ring;

        float blastDist = abs(dist - uBlastProgress * 1.15);
        float blastRing = exp(-blastDist * 28.0) * uBlastAlpha;
        col += vec3(1.0, 0.55, 0.22) * blastRing;

        vec2 sp = vUv - uSlashCenter;
        float cs = cos(uSlashAngle);
        float sn = sin(uSlashAngle);
        vec2 r = vec2(sp.x * cs - sp.y * sn, sp.x * sn + sp.y * cs);
        float span = smoothstep(-0.42, -0.3, r.x) * (1.0 - smoothstep(0.3, 0.42, r.x));
        float sweep = smoothstep(uSlashProgress - 0.55, uSlashProgress - 0.05, r.x + 0.42);
        float blade = exp(-abs(r.y) * 210.0) * 1.9 + exp(-abs(r.y) * 42.0) * 0.55;
        col += uSlashColor * blade * span * sweep * uSlashAlpha;

        float flare = exp(-abs(sp.y) * 95.0) * exp(-abs(sp.x) * 3.8) * uSlashAlpha * 0.85;
        col += uSparkColor * flare;

        float fxLum = clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0);
        if (fxLum <= 0.002) discard;
        gl_FragColor = vec4(col, fxLum);
      }
    `}),M=new ye(g,x);M.position.z=.08;let R=340,A=new Float32Array(R*3),C=new Float32Array(R*3);for(let T=0;T<R;T++)A[T*3]=(Math.random()-.5)*22,A[T*3+1]=(Math.random()-.5)*13,A[T*3+2]=(Math.random()-.25)*26,C[T*3]=Math.random()*Math.PI*2,C[T*3+1]=.4+Math.random()*1.2,C[T*3+2]=Math.random();let v=new ot;v.setAttribute("position",new pt(A,3)),v.setAttribute("aSeed",new pt(C,3));let b={uTime:{value:0},uOpacity:{value:0},uRush:{value:0},uEmberLow:{value:new P(...p)},uEmberHigh:{value:new P(...d)}},S=new rn({uniforms:b,transparent:!0,depthWrite:!1,blending:Uh,blendEquation:Mn,blendSrc:ti,blendDst:ti,blendEquationAlpha:Mn,blendSrcAlpha:ti,blendDstAlpha:ti,vertexShader:`
      attribute vec3 aSeed;
      uniform float uTime;
      uniform float uRush;
      varying float vHot;
      void main() {
        vHot = aSeed.z;
        vec3 p = position;
        p.y += mod(uTime * aSeed.y * 0.55 + aSeed.x, 13.0) - 6.5;
        p.x += sin(uTime * 0.8 + aSeed.x) * 0.45;
        p.z = mod(p.z + uRush * (14.0 + aSeed.y * 12.0) + 12.0, 26.0) - 8.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (18.0 + aSeed.z * 26.0) / max(1.0, -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 uEmberLow;
      uniform vec3 uEmberHigh;
      varying float vHot;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float glow = pow(1.0 - d * 2.0, 2.2);
        float a = clamp(glow * uOpacity, 0.0, 1.0);
        if (a <= 0.002) discard;
        vec3 col = mix(uEmberLow, uEmberHigh, vHot);
        gl_FragColor = vec4(col * a, a);
      }
    `}),w=new fo(v,S);return{shardMesh:f,fxMesh:M,emberPoints:w,shardUniforms:m,fxUniforms:y,emberUniforms:b,setTexture:T=>{m.uTex.value=T},dispose:()=>{s.dispose(),_.dispose(),g.dispose(),x.dispose(),v.dispose(),S.dispose(),a.dispose()}}}var vn=Io.smoothstep,nl=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),yu=5.75,ds=6.55;function Lv(n){let e=n.naturalWidth,t=n.naturalHeight,i=document.createElement("canvas");i.width=e,i.height=t;let r=i.getContext("2d");r.drawImage(n,0,0);let s=r.getImageData(0,0,e,t),a=s.data,o=(u,p,d)=>(d=nl((d-u)/(p-u)),d*d*(3-2*d));for(let u=0;u<t;u++)for(let p=0;p<e;p++){let d=(u*e+p)*4,m=p/e,_=u/t,f=m>=.275&&m<=.705&&_>=.042&&_<=.562,g=m>=.102&&m<=.906&&_>=.545&&_<=.782,y=m>=.562&&m<=.604&&_>=.53&&_<=.805,x=m<.145&&_>.742||m>.875&&_>.738;if(!(f||g||y)||x){a[d+3]=0;continue}let M=a[d]/255,R=a[d+1]/255,A=a[d+2]/255,C=.299*M+.587*R+.114*A,v=Math.min(M,R,A),b=M-Math.max(R,A),S=o(.18,.34,v*.65+C*.55),w=o(.4,.75,M)*o(.14,.38,b);a[d+3]=Math.max(S,w*.96)*255;let T=1.25+S*.2;a[d]=Math.min(255,a[d]*T+6),a[d+1]=Math.min(255,a[d+1]*T),a[d+2]=Math.min(255,a[d+2]*T*1.04)}let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d");r.putImageData(s,0,0),c.shadowColor="rgba(0,0,0,.95)",c.shadowBlur=16,c.shadowOffsetY=6,c.drawImage(i,0,0),c.shadowColor="rgba(255,40,50,.5)",c.shadowBlur=7,c.shadowOffsetY=0,c.drawImage(i,0,0);let h=new Qn(l);return h.colorSpace=bt,h.anisotropy=8,h}async function xf(n){let e=document.createElement("div");e.className="rintro",e.innerHTML="<canvas></canvas>",n.appendChild(e);let t=e.querySelector("canvas"),i=new Image;i.src=window.__TC_EMBED?.["assets/brand/revoke-logo.webp"]||"assets/brand/revoke-logo.webp";let r=()=>e.remove();try{await i.decode()}catch{r();return}let s;try{s=new Jr({canvas:t,antialias:!0,alpha:!0})}catch{r();return}s.toneMapping=Ro,s.toneMappingExposure=1.15,s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setClearColor(0,0);let a=new Oi,o=new Pt(36,1,.4,260),l=16,c=l*941/1672,h=_f(l,c,{useTexAlpha:!0,cols:54,rows:30});h.shardUniforms.uTex.value=Lv(i),h.shardUniforms.uKeyBlack.value=0,a.add(h.shardMesh,h.fxMesh,h.emberPoints);let u=()=>{o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),s.setSize(innerWidth,innerHeight,!1)};u(),addEventListener("resize",u),s.compile(a,o),await new Promise(y=>{let x=0,M=performance.now(),R=M;(function A(){let C=performance.now();x=!document.hidden&&C-M<90?x+1:0,M=C,x>=6||C-R>4e3?y():requestAnimationFrame(A)})()}),await Ie.ready("logo"),Ie.play("logo",{vol:1,detune:0});let p=h.shardUniforms,d=h.fxUniforms,m=h.emberUniforms,_=performance.now(),f=!1,g=()=>{f=!0};e.addEventListener("pointerdown",g),await new Promise(y=>{(function x(){let M=f?ds+1:(performance.now()-_)/1e3;d.uSparkAlpha.value=vn(M,.15,.55)*(1-vn(M,.75,1.65)),d.uRingProgress.value=nl((M-.35)/1.55),d.uRingAlpha.value=vn(M,.35,.65)*(1-vn(M,1.15,1.95))*.85,p.uAssemble.value=nl((M-.75)/3.55),d.uSlashAlpha.value=vn(M,4.18,4.3)*(1-vn(M,4.55,5.25)),d.uSlashProgress.value=nl((M-4.15)/.45,0,1.4),p.uSheen.value=M<4.35?-1.5:-.3+(M-4.35)/1.4*1.9,p.uBrightness.value=1+vn(M,4.2,4.28)*(1-vn(M,4.28,4.75))*.35,m.uTime.value=M,m.uOpacity.value=vn(M,.35,1.4)*(1-vn(M,yu,ds))*.85,t.style.opacity=1-vn(M,yu,ds),e.style.setProperty("--idim",(1-vn(M,ds-.35,ds+.55)).toFixed(3)),e.style.setProperty("--fl",M>4.22&&M<4.8?(1-(M-4.22)/.58)*.7:0);let R=Math.tan(Math.PI/10)*2,A=Math.max(c/R,l/(R*o.aspect))*1.06,C=M>=4.22&&M<=4.65?Math.exp(-(M-4.22)*9)*.08:0;o.position.set(Math.sin(M*95)*C,Math.cos(M*112)*C,A*(1.06-vn(M,0,yu)*.06)),M<ds+.55?(s.render(a,o),requestAnimationFrame(x)):y()})()}),removeEventListener("resize",u),s.dispose(),s.forceContextLoss(),t.remove(),e.classList.add("out"),setTimeout(()=>e.remove(),900)}var Mf=Ge.prices.dieSteps;function bf(n){return n==="en"?`
<h2>Taxi City \u2013 Rules</h2>
<p><b>Goal:</b> run the most successful taxi company. The first to <b>${Ge.winVP} points</b> at the end of a turn wins. Points = completed rides + point cards + <b>1 point per \u20AA${Ge.cashPerVP}</b> in cash.</p>
<h3>Setup</h3><p>Each player gets \u20AA${Ge.startCash}, one taxi on their start space and one die. Players later in turn order get a little more money (\u20AA${Ge.seatBonus.slice(1).join(" / ")}). There are always <b>players + ${Ge.openExtra}</b> open ride cards. Group rides (7 passengers) wait beside the row, up to 2 at a time (a third goes to the bottom of the deck).</p>
<h3>A turn</h3><ol>
<li><b>Event card (optional):</b> play one card before rolling (Turbo is played after rolling).</li>
<li><b>Move:</b> roll all your dice and split the total steps between your taxis as you like. A main road has 2 lanes: if both are taken by rival taxis you cannot pass. Alleys have 1 lane.</li>
<li><b>Pick up and drop off:</b> a passenger boards when your taxi reaches the bay of their building. At the destination you get the money and the points. A taxi holds ${Ge.taxiSeats} passengers, a van ${Ge.vanSeats}. Deliveries take no seat and pay less. A second and third passenger to the same district pay ${Ge.sameZoneDiscount*100}% less.</li>
<li><b>Group ride (7):</b> a van, or 2 of your taxis together at the building, or one taxi each from two players (money and points split 50/50).</li>
<li><b>Shop:</b> die \u20AA${Mf.join(" / \u20AA")} (2nd / 3rd / 4th), taxi \u20AA${Ge.prices.taxi}, van \u20AA${Ge.prices.van}, event card \u20AA${Ge.prices.event} (up to ${Ge.maxDice} dice).</li></ol>
<h3>Sabotage and bribes</h3><p>Flat tire: a rival taxi cannot move on its next turn. Roadblock: a road space is blocked for a full round. The attacked player may offer a bribe; the attacker may take it and cancel the attack.</p>
<h3>Cut cards</h3><p>Every ${Ge.cutEvery} rounds a cut card is revealed and everyone pays it. A player who cannot pay returns taxis to the depot (taxi covers \u20AA${Ge.bankruptCover.taxi}, van \u20AA${Ge.bankruptCover.van}). The last vehicle always stays; any debt left is cancelled and cash drops to 0.</p>
<h3>When the ride deck runs out</h3><p>Completed rides are shuffled into a new deck. Points stay on the score track.</p>`:`
<h2>\u05D8\u05E7\u05E1\u05D9 \u05E1\u05D9\u05D8\u05D9 \u2013 \u05E1\u05E4\u05E8 \u05D4\u05D7\u05D5\u05E7\u05D9\u05DD</h2>
<p><b>\u05D4\u05DE\u05D8\u05E8\u05D4:</b> \u05DC\u05D4\u05D9\u05D5\u05EA \u05D7\u05D1\u05E8\u05EA \u05D4\u05DE\u05D5\u05E0\u05D9\u05D5\u05EA \u05D4\u05DE\u05E6\u05DC\u05D9\u05D7\u05D4 \u05D1\u05E2\u05D9\u05E8. \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05E9\u05DE\u05D2\u05D9\u05E2 \u05DC-<b>${Ge.winVP} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA</b> \u05D1\u05E1\u05D5\u05E3 \u05EA\u05D5\u05E8 \u05DE\u05E0\u05E6\u05D7. \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA: \u05E0\u05E1\u05D9\u05E2\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DC\u05DE\u05D5, \u05E7\u05DC\u05E4\u05D9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA, \u05D5<b>\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E2\u05DC \u05DB\u05DC ${Ge.cashPerVP} \u05E9"\u05D7</b> \u05D1\u05DE\u05D6\u05D5\u05DE\u05DF.</p>
<h3>\u05D4\u05DB\u05E0\u05D4</h3><p>\u05DB\u05DC \u05E9\u05D7\u05E7\u05DF \u05DE\u05E7\u05D1\u05DC ${Ge.startCash} \u05E9"\u05D7, \u05DE\u05D5\u05E0\u05D9\u05EA \u05D0\u05D7\u05EA \u05D1\u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05D4\u05D6\u05E0\u05E7\u05D4 \u05E9\u05DC\u05D5 \u05D5\u05E7\u05D5\u05D1\u05D9\u05D9\u05D4 \u05D0\u05D7\u05EA. \u05DE\u05D9 \u05E9\u05DE\u05E9\u05D7\u05E7 \u05D0\u05D7\u05E8\u05D9 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05DE\u05E7\u05D1\u05DC \u05E7\u05E6\u05EA \u05D9\u05D5\u05EA\u05E8 \u05DB\u05E1\u05E3 (${Ge.seatBonus.slice(1).join(" / ")} \u05E9"\u05D7). \u05E2\u05DC \u05D4\u05DC\u05D5\u05D7 \u05EA\u05DE\u05D9\u05D3 \u05E4\u05EA\u05D5\u05D7\u05D9\u05DD <b>\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E9\u05D7\u05E7\u05E0\u05D9\u05DD \u05D5\u05E2\u05D5\u05D3 ${Ge.openExtra}</b> \u05E7\u05DC\u05E4\u05D9 \u05E0\u05E1\u05D9\u05E2\u05D4. \u05E0\u05E1\u05D9\u05E2\u05D4 \u05E7\u05D1\u05D5\u05E6\u05EA\u05D9\u05EA (7 \u05E0\u05D5\u05E1\u05E2\u05D9\u05DD) \u05DE\u05D5\u05E0\u05D7\u05EA \u05DC\u05D9\u05D3 \u05D4\u05E9\u05D5\u05E8\u05D4, \u05E2\u05D3 2 \u05D1\u05D1\u05EA \u05D0\u05D7\u05EA (\u05E9\u05DC\u05D9\u05E9\u05D9\u05EA \u05D7\u05D5\u05D6\u05E8\u05EA \u05DC\u05EA\u05D7\u05EA\u05D9\u05EA \u05D4\u05D7\u05E4\u05D9\u05E1\u05D4).</p>
<h3>\u05EA\u05D5\u05E8</h3><ol>
<li><b>\u05E7\u05DC\u05E3 \u05D0\u05D9\u05E8\u05D5\u05E2 (\u05E8\u05E9\u05D5\u05EA):</b> \u05E7\u05DC\u05E3 \u05D0\u05D7\u05D3 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D6\u05E8\u05D9\u05E7\u05D4 (\u05D8\u05D5\u05E8\u05D1\u05D5 \u05DE\u05E9\u05D7\u05E7\u05D9\u05DD \u05D0\u05D7\u05E8\u05D9 \u05D4\u05D6\u05E8\u05D9\u05E7\u05D4).</li>
<li><b>\u05EA\u05E0\u05D5\u05E2\u05D4:</b> \u05D6\u05D5\u05E8\u05E7\u05D9\u05DD \u05D0\u05EA \u05DB\u05DC \u05D4\u05E7\u05D5\u05D1\u05D9\u05D5\u05EA \u05D5\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D0\u05EA \u05D4\u05E6\u05E2\u05D3\u05D9\u05DD \u05D1\u05D9\u05DF \u05D4\u05DE\u05D5\u05E0\u05D9\u05D5\u05EA \u05D0\u05D9\u05DA \u05E9\u05E8\u05D5\u05E6\u05D9\u05DD. \u05D1\u05DB\u05D1\u05D9\u05E9 \u05E8\u05D0\u05E9\u05D9 \u05D9\u05E9 2 \u05E0\u05EA\u05D9\u05D1\u05D9\u05DD: \u05D0\u05DD \u05E9\u05E0\u05D9\u05D4\u05DD \u05EA\u05E4\u05D5\u05E1\u05D9\u05DD \u05D1\u05DE\u05D5\u05E0\u05D9\u05D5\u05EA \u05E9\u05DC \u05D9\u05E8\u05D9\u05D1\u05D9\u05DD, \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05D1\u05D5\u05E8. \u05D1\u05E1\u05DE\u05D8\u05D4 \u05E0\u05EA\u05D9\u05D1 \u05D0\u05D7\u05D3.</li>
<li><b>\u05D0\u05D9\u05E1\u05D5\u05E3 \u05D5\u05D4\u05D5\u05E8\u05D3\u05D4:</b> \u05E0\u05D5\u05E1\u05E2 \u05E2\u05D5\u05DC\u05D4 \u05DB\u05E9\u05D4\u05DE\u05D5\u05E0\u05D9\u05EA \u05DE\u05D2\u05D9\u05E2\u05D4 \u05DC\u05DE\u05E4\u05E8\u05E5 \u05E9\u05DC \u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05E9\u05DC\u05D5. \u05D1\u05D9\u05E2\u05D3 \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05DB\u05E1\u05E3 \u05D5\u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05D1\u05DE\u05D5\u05E0\u05D9\u05EA ${Ge.taxiSeats} \u05DE\u05E7\u05D5\u05DE\u05D5\u05EA, \u05D1\u05D5\u05D5\u05D0\u05DF ${Ge.vanSeats}. \u05DE\u05E9\u05DC\u05D5\u05D7 \u05DC\u05D0 \u05EA\u05D5\u05E4\u05E1 \u05DE\u05E7\u05D5\u05DD \u05D5\u05DE\u05E9\u05DC\u05DD \u05E4\u05D7\u05D5\u05EA. \u05E0\u05D5\u05E1\u05E2 \u05E9\u05E0\u05D9 \u05D5\u05E9\u05DC\u05D9\u05E9\u05D9 \u05DC\u05D0\u05D5\u05EA\u05D5 \u05D0\u05D6\u05D5\u05E8 \u05DE\u05E9\u05DC\u05DE\u05D9\u05DD ${Ge.sameZoneDiscount*100}% \u05E4\u05D7\u05D5\u05EA.</li>
<li><b>\u05E0\u05E1\u05D9\u05E2\u05D4 \u05E7\u05D1\u05D5\u05E6\u05EA\u05D9\u05EA (7):</b> \u05D5\u05D0\u05DF, \u05D0\u05D5 2 \u05DE\u05D5\u05E0\u05D9\u05D5\u05EA \u05E9\u05DC\u05DA \u05D9\u05D7\u05D3 \u05D1\u05D1\u05E0\u05D9\u05D9\u05DF, \u05D0\u05D5 \u05DE\u05D5\u05E0\u05D9\u05EA \u05E9\u05DC \u05DB\u05DC \u05D0\u05D7\u05D3 \u05DE\u05E9\u05E0\u05D9 \u05E9\u05D7\u05E7\u05E0\u05D9\u05DD (\u05DB\u05E1\u05E3 \u05D5\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D7\u05E6\u05D9-\u05D7\u05E6\u05D9).</li>
<li><b>\u05D7\u05E0\u05D5\u05EA:</b> \u05E7\u05D5\u05D1\u05D9\u05D9\u05D4 ${Mf.join(" / ")} \u05E9"\u05D7 (\u05E9\u05E0\u05D9\u05D9\u05D4 / \u05E9\u05DC\u05D9\u05E9\u05D9\u05EA / \u05E8\u05D1\u05D9\u05E2\u05D9\u05EA), \u05DE\u05D5\u05E0\u05D9\u05EA ${Ge.prices.taxi}, \u05D5\u05D0\u05DF ${Ge.prices.van}, \u05E7\u05DC\u05E3 \u05D0\u05D9\u05E8\u05D5\u05E2 ${Ge.prices.event} (\u05E2\u05D3 ${Ge.maxDice} \u05E7\u05D5\u05D1\u05D9\u05D5\u05EA).</li></ol>
<h3>\u05D7\u05D1\u05DC\u05D4 \u05D5\u05E9\u05D5\u05D7\u05D3</h3><p>\u05E4\u05E0\u05E6'\u05E8: \u05DE\u05D5\u05E0\u05D9\u05EA \u05E9\u05DC \u05D9\u05E8\u05D9\u05D1 \u05DC\u05D0 \u05D6\u05D6\u05D4 \u05D1\u05EA\u05D5\u05E8 \u05D4\u05D1\u05D0 \u05E9\u05DC\u05D5. \u05D7\u05E1\u05DD \u05D3\u05E8\u05DB\u05D9\u05DD: \u05DE\u05E9\u05D1\u05E6\u05EA \u05DB\u05D1\u05D9\u05E9 \u05D7\u05E1\u05D5\u05DE\u05D4 \u05DC\u05E1\u05D9\u05D1\u05D5\u05D1 \u05E9\u05DC\u05DD. \u05D4\u05DE\u05D5\u05EA\u05E7\u05E3 \u05E8\u05E9\u05D0\u05D9 \u05DC\u05D4\u05E6\u05D9\u05E2 \u05E9\u05D5\u05D7\u05D3, \u05D5\u05D4\u05EA\u05D5\u05E7\u05E3 \u05E8\u05E9\u05D0\u05D9 \u05DC\u05E7\u05D7\u05EA \u05D0\u05D5\u05EA\u05D5 \u05D5\u05DC\u05D1\u05D8\u05DC \u05D0\u05EA \u05D4\u05D4\u05EA\u05E7\u05E4\u05D4.</p>
<h3>\u05E7\u05DC\u05E4\u05D9 \u05E7\u05D9\u05E6\u05D5\u05E5</h3><p>\u05DB\u05DC ${Ge.cutEvery} \u05E1\u05D9\u05D1\u05D5\u05D1\u05D9\u05DD \u05E0\u05E4\u05EA\u05D7 \u05E7\u05DC\u05E3 \u05E7\u05D9\u05E6\u05D5\u05E5 \u05D5\u05DB\u05D5\u05DC\u05DD \u05DE\u05E9\u05DC\u05DE\u05D9\u05DD. \u05DE\u05D9 \u05E9\u05D0\u05D9\u05DF \u05DC\u05D5 \u05DE\u05E1\u05E4\u05D9\u05E7 \u05DE\u05D7\u05D6\u05D9\u05E8 \u05DE\u05D5\u05E0\u05D9\u05D5\u05EA \u05DC\u05D7\u05E0\u05D9\u05D5\u05DF (\u05DE\u05D5\u05E0\u05D9\u05EA \u05DE\u05DB\u05E1\u05D4 ${Ge.bankruptCover.taxi} \u05E9"\u05D7, \u05D5\u05D0\u05DF ${Ge.bankruptCover.van}). \u05D4\u05E8\u05DB\u05D1 \u05D4\u05D0\u05D7\u05E8\u05D5\u05DF \u05EA\u05DE\u05D9\u05D3 \u05E0\u05E9\u05D0\u05E8. \u05D0\u05DD \u05E2\u05D3\u05D9\u05D9\u05DF \u05D7\u05E1\u05E8, \u05D4\u05D7\u05D5\u05D1 \u05E0\u05DE\u05D7\u05E7 \u05D5\u05D4\u05DE\u05D6\u05D5\u05DE\u05DF \u05D9\u05D5\u05E8\u05D3 \u05DC\u05D0\u05E4\u05E1.</p>
<h3>\u05DB\u05E9\u05D7\u05E4\u05D9\u05E1\u05EA \u05D4\u05E0\u05E1\u05D9\u05E2\u05D5\u05EA \u05E0\u05D2\u05DE\u05E8\u05EA</h3><p>\u05D4\u05E0\u05E1\u05D9\u05E2\u05D5\u05EA \u05E9\u05D1\u05D5\u05E6\u05E2\u05D5 \u05E0\u05D8\u05E8\u05E4\u05D5\u05EA \u05DC\u05D7\u05E4\u05D9\u05E1\u05D4 \u05D7\u05D3\u05E9\u05D4. \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5\u05EA \u05D1\u05DE\u05E1\u05DC\u05D5\u05DC \u05D4\u05E0\u05D9\u05E7\u05D5\u05D3.</p>`}var Af="revoke-taxicity-v1-";var Nv=typeof location<"u"&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&new URLSearchParams(location.search).get("net")==="local",sl=null;function Rf(){return Nv?Promise.resolve().then(()=>(Tf(),wf)).then(n=>n.localPeerJs()):window.peerjs?.Peer?Promise.resolve(window.peerjs):(sl||(sl=new Promise((n,e)=>{let t=document.createElement("script");t.src="vendor/peerjs/peerjs.min.js",t.onload=()=>window.peerjs?.Peer?n(window.peerjs):e(new Error("peerjs")),t.onerror=()=>{sl=null,t.remove(),e(new Error("peerjs"))},document.head.appendChild(t)})),sl)}function Ov(){let n=String(1+Math.floor(Math.random()*9));for(;n.length<6;)n+=Math.floor(Math.random()*10);return n}function xu(n){let e=String(n||""),t=e.match(/room=(\d{6})/)||e.replace(/\D/g,"").match(/^(\d{6})$/);return t?t[1]:null}var ra=class{constructor(e){this.on=e,this.peer=null,this.conn=null,this.connected=!1,this.done=!1,this.code=null,this.role=null,this.lastHeard=0,this._timers=[]}_timer(e,t,i=!1){let r=i?setInterval(e,t):setTimeout(e,t);return this._timers.push([r,i]),r}_fail(e){this.done||(this.done=!0,this._teardown(),this.on.failed?.(e))}_closed(e){this.done||(this.done=!0,this._teardown(),this.on.closed?.(e))}_peerError(e){let t=e?.type;if(!this.connected)return t==="peer-unavailable"?this._fail("notFound"):t==="unavailable-id"?this._retryHost():t==="browser-incompatible"?this._fail("browser"):this._fail("server")}async host(){this.role="host";let{Peer:e}=await Rf().catch(()=>{throw this._fail("server"),new Error("load")});return this._tries=0,new Promise(t=>{this._resolveHost=t,this._openHost(e)})}_openHost(e){this._Peer=e,this.code=Ov();let t=this.peer=new e(Af+this.code,{debug:0}),i=setTimeout(()=>this._fail("server"),12e3);t.on("open",()=>{clearTimeout(i),this._resolveHost?.(this.code)}),t.on("error",r=>{clearTimeout(i),this._peerError(r)}),t.on("connection",r=>{if(this.connected||this.done){r.on("open",()=>r.close());return}this._useConn(r)}),t.on("disconnected",()=>{if(!this.connected&&!this.done)try{t.reconnect()}catch{}})}_retryHost(){if(++this._tries>4)return this._fail("taken");try{this.peer?.destroy()}catch{}this._openHost(this._Peer)}async join(e){this.role="guest",this.code=e;let{Peer:t}=await Rf().catch(()=>{throw this._fail("server"),new Error("load")}),i=this.peer=new t({debug:0});this._timer(()=>{this.connected||this._fail("timeout")},15e3),i.on("error",r=>this._peerError(r)),i.on("open",()=>{this.done||this._useConn(i.connect(Af+e,{reliable:!0,serialization:"json"}))})}_useConn(e){let t=()=>!this.connected&&this.role==="host",i=()=>{this.conn===e&&(this.conn=null);try{e.close()}catch{}};this.conn=e,e.on("open",()=>{this.done||this.connected||(this.conn=e,this.connected=!0,this.lastHeard=performance.now(),this._timer(()=>{this.send({t:"ping"}),performance.now()-this.lastHeard>7e3&&this._closed("lost")},1e3,!0),this.on.open?.())}),e.on("data",r=>{if(!(this.done||this.conn!==e)&&(this.lastHeard=performance.now(),!(!r||typeof r!="object")&&r.t!=="ping")){if(r.t==="bye")return this._closed("left");this.on.message?.(r)}}),e.on("close",()=>{if(t())return i();this.conn===e&&this._closed("lost")}),e.on("error",()=>{if(t())return i();this.connected||this._fail("timeout")}),e.on("iceStateChanged",r=>{if(r==="failed"){if(t())return i();this.conn===e&&(this.connected?this._closed("lost"):this._fail("timeout"))}})}send(e){if(!(!this.connected||this.done||!this.conn?.open))try{this.conn.send(e)}catch{}}close({quiet:e=!1}={}){this.done||(e||this.send({t:"bye"}),this.done=!0,setTimeout(()=>this._teardown(),e?0:150))}_teardown(){for(let[e,t]of this._timers)(t?clearInterval:clearTimeout)(e);this._timers.length=0;try{this.conn?.close()}catch{}try{this.peer?.destroy()}catch{}this.connected=!1}};var al={beforeSunsetMin:40,afterSunsetMin:72,fallback:{fromHour:15,toHourSunday:2},checkEveryMs:6e4},kv={"Asia/Jerusalem":[31.7683,35.2137],"Asia/Tel_Aviv":[31.7683,35.2137],Israel:[31.7683,35.2137],"Asia/Hebron":[31.7683,35.2137],"Asia/Gaza":[31.7683,35.2137],"Europe/London":[51.5074,-.1278],"Europe/Dublin":[53.3498,-6.2603],"Europe/Paris":[48.8566,2.3522],"Europe/Brussels":[50.8503,4.3517],"Europe/Amsterdam":[52.3676,4.9041],"Europe/Berlin":[52.52,13.405],"Europe/Zurich":[47.3769,8.5417],"Europe/Vienna":[48.2082,16.3738],"Europe/Rome":[41.9028,12.4964],"Europe/Madrid":[40.4168,-3.7038],"Europe/Lisbon":[38.7223,-9.1393],"Europe/Prague":[50.0755,14.4378],"Europe/Warsaw":[52.2297,21.0122],"Europe/Budapest":[47.4979,19.0402],"Europe/Athens":[37.9838,23.7275],"Europe/Istanbul":[41.0082,28.9784],"Europe/Kiev":[50.4501,30.5234],"Europe/Kyiv":[50.4501,30.5234],"Europe/Moscow":[55.7558,37.6173],"Europe/Stockholm":[59.3293,18.0686],"Europe/Copenhagen":[55.6761,12.5683],"Europe/Oslo":[59.9139,10.7522],"Europe/Antwerp":[51.2194,4.4025],"Europe/Bucharest":[44.4268,26.1025],"America/New_York":[40.7128,-74.006],"America/Toronto":[43.6532,-79.3832],"America/Montreal":[45.5017,-73.5673],"America/Chicago":[41.8781,-87.6298],"America/Denver":[39.7392,-104.9903],"America/Phoenix":[33.4484,-112.074],"America/Los_Angeles":[34.0522,-118.2437],"America/Mexico_City":[19.4326,-99.1332],"America/Panama":[8.9824,-79.5199],"America/Bogota":[4.711,-74.0721],"America/Lima":[-12.0464,-77.0428],"America/Santiago":[-33.4489,-70.6693],"America/Sao_Paulo":[-23.5505,-46.6333],"America/Argentina/Buenos_Aires":[-34.6037,-58.3816],"America/Buenos_Aires":[-34.6037,-58.3816],"America/Caracas":[10.4806,-66.9036],"America/Halifax":[44.6488,-63.5752],"America/Vancouver":[49.2827,-123.1207],"Africa/Johannesburg":[-26.2041,28.0473],"Africa/Cairo":[30.0444,31.2357],"Africa/Casablanca":[33.5731,-7.5898],"Asia/Dubai":[25.2048,55.2708],"Asia/Kolkata":[19.076,72.8777],"Asia/Calcutta":[19.076,72.8777],"Asia/Bangkok":[13.7563,100.5018],"Asia/Singapore":[1.3521,103.8198],"Asia/Hong_Kong":[22.3193,114.1694],"Asia/Shanghai":[31.2304,121.4737],"Asia/Tokyo":[35.6762,139.6503],"Asia/Seoul":[37.5665,126.978],"Asia/Tbilisi":[41.7151,44.8271],"Asia/Tashkent":[41.2995,69.2401],"Asia/Almaty":[43.222,76.8512],"Australia/Sydney":[-33.8688,151.2093],"Australia/Melbourne":[-37.8136,144.9631],"Australia/Perth":[-31.9505,115.8605],"Australia/Brisbane":[-27.4698,153.0251],"Pacific/Auckland":[-36.8485,174.7633]},Xt=n=>n*Math.PI/180,Cf=n=>n*180/Math.PI,ol=864e5;function Pf(n,e,t){let i=720-4*t;for(let r=0;r<3;r++){let a=((n+i*6e4)/ol+24405875e-1-2451545)/36525,o=((280.46646+a*(36000.76983+a*3032e-7))%360+360)%360,l=357.52911+a*(35999.05029-1537e-7*a),c=.016708634-a*(42037e-9+1267e-10*a),h=Math.sin(Xt(l))*(1.914602-a*(.004817+14e-6*a))+Math.sin(Xt(2*l))*(.019993-101e-6*a)+Math.sin(Xt(3*l))*289e-6,u=125.04-1934.136*a,p=o+h-.00569-.00478*Math.sin(Xt(u)),m=23+(26+(21.448-a*(46.815+a*(59e-5-a*.001813)))/60)/60+.00256*Math.cos(Xt(u)),_=Math.asin(Math.sin(Xt(m))*Math.sin(Xt(p))),f=Math.tan(Xt(m/2))**2,g=4*Cf(f*Math.sin(2*Xt(o))-2*c*Math.sin(Xt(l))+4*c*f*Math.sin(Xt(l))*Math.cos(2*Xt(o))-.5*f*f*Math.sin(4*Xt(o))-1.25*c*c*Math.sin(2*Xt(l))),y=Math.cos(Xt(90.833))/(Math.cos(Xt(e))*Math.cos(_))-Math.tan(Xt(e))*Math.tan(_);if(y<-1||y>1)return NaN;let x=Cf(Math.acos(y));i=720-4*(t-x)-g}return n+i*6e4}function Bv(n){let e=kv[n];return e?{lat:e[0],lon:e[1]}:null}function Fv(n,{city:e,offsetMin:t}){let i=new Date(n+t*6e4),s=(i.getUTCDay()-5+7)%7,a=Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate()-s),o=h=>{if(e){let p=Pf(h,e.lat,e.lon),d=Pf(h+ol,e.lat,e.lon);if(!Number.isNaN(p)&&!Number.isNaN(d))return{start:p-al.beforeSunsetMin*6e4,end:d+al.afterSunsetMin*6e4}}let u=t*6e4;return{start:h+al.fallback.fromHour*36e5-u,end:h+2*ol+al.fallback.toHourSunday*36e5-u}},l=o(a);return n>=l.start&&n<l.end?{closed:!0,opensAt:l.end,closesAt:l.start}:{closed:!1,opensAt:null,closesAt:(n<l.start?l:o(a+7*ol)).start}}function If(n=typeof location<"u"?location:null){let e=0;if(n){let t=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname),i=new URLSearchParams(n.search).get("now");if(t&&i){let r=new Date(i).getTime();Number.isNaN(r)||(e=r-Date.now())}}return{now:()=>Date.now()+e,simulated:e!==0}}function Mu(n){let e="";try{e=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}return Fv(n,{city:Bv(e),offsetMin:-new Date(n).getTimezoneOffset()})}var Lf="tc-1.1",ll=new URLSearchParams(location.search),ze=(n,e=document)=>e.querySelector(n),gr=ze("#ui"),cl={v:1},ii=n=>new Promise(e=>setTimeout(e,n/cl.v)),de=n=>yf[n]||"",Eu=If(),nt={d:{lang:"he",sound:!0,music:!0,tips:{},players:2,bots:1,level:"normal"},load(){try{Object.assign(this.d,JSON.parse(localStorage.getItem("taxicity")||"{}"))}catch{}},put(){try{localStorage.setItem("taxicity",JSON.stringify(this.d))}catch{}}},ce=vu.he;function Uf(n){nt.d.lang=n,nt.put(),ce=vu[n],document.documentElement.lang=n,document.documentElement.dir=ce.dir}var Ru={get(){try{return JSON.parse(localStorage.getItem(qh)||"null")}catch{return null}},set(n){try{localStorage.setItem(qh,JSON.stringify(n))}catch{}}},Nf="taxicity-city",Of=()=>{let n;try{n=localStorage.getItem(Nf)}catch{n=null}let e=Ru.get();return n||(n="big"),n==="mine"&&!(e&&e.cells)&&(n="big"),n},zv=n=>{try{localStorage.setItem(Nf,n)}catch{}},wu=()=>{let n=Of();if(n==="classic")return null;if(n==="mine"){let e=Ru.get();return{n:e.n,cells:e.cells}}return vf},hl=wu();ko(hl);var Df=n=>JSON.stringify(n?.cells||null);async function Tu(n){Df(n)!==Df(hl)&&(hl=n,ko(n),await ul,await be.rebuild())}var be=new Wo(ze("#gl")),ul=be.init(),kf={easy:"fleet",normal:"balanced",hard:"dice"},Y={s:null,mode:null,seats:[],me:-1,link:null,busy:!1,chain:Promise.resolve(),ui:{sel:null,target:null,R:null,stops:[]},botTimer:0,gen:0},Xn=n=>n.pending?n.pending.stage==="offer"?n.pending.defender:n.pending.attacker:n.turn,Ei=n=>Y.mode==="host"||Y.mode==="guest"?n===Y.me:Y.seats[n]==="human",pl=()=>Y.s&&!Y.busy&&Y.s.phase!=="over"&&Ei(Xn(Y.s))&&!Y.waitNet;function Rt(n){if(Y.mode==="host"||Y.mode==="guest")return n===Y.me?ce.you:ce.friend;if(Y.seats[n]==="bot"){let e=Y.seats.slice(0,n+1).filter(t=>t==="bot").length;return Y.seats.filter(t=>t==="bot").length>1?`${ce.bot} ${e}`:ce.bot}return Y.seats.filter(e=>e==="human").length>1?`${ce.player} ${n+1}`:ce.you}var Hv=n=>Y.mode==="host"||Y.mode==="guest"?n===Y.me?"person":"online":Y.seats[n]==="bot"?"robot":"person",oa=n=>Y.s.players[n].color,Bf=n=>JSON.parse(JSON.stringify({...n,ev:[]}));function ua(n,e=""){return gr.innerHTML=`<div class="${e}">${n}</div>`,gr.firstChild}function yt(n,e,t="tap"){n&&(n.addEventListener("click",i=>{i.stopPropagation(),Ie.play(t),e(i)}),n.addEventListener("mouseenter",()=>Ie.play("tick",{vol:.2,rate:1.5})))}function dl(n){return ze("#fade").classList.toggle("on",n),ii(470)}function yn(n,e){let t=ze(".toast");t||(t=document.createElement("div"),t.className="toast",gr.appendChild(t));let i=document.createElement("div");for(e&&i.style.setProperty("--c",e),i.innerHTML=n,t.appendChild(i);t.children.length>3;)t.firstChild.remove();setTimeout(()=>i.remove(),2900)}function bu(n,e,t=1700){let i=document.createElement("div");i.className="banner",i.style.setProperty("--c",e||"#f2b705"),i.innerHTML=n,gr.appendChild(i),setTimeout(()=>i.remove(),t)}function Gv(n,e,t){let i=be.toScreen(n);if(!i)return;let r=document.createElement("div");r.className="float",r.style.left=i.x+"px",r.style.top=i.y+"px",r.style.transform="translateX(-50%)",t&&(r.style.color=t),r.innerHTML=e,document.body.appendChild(r),setTimeout(()=>r.remove(),1700)}var Wn=n=>`\u20AA${Math.round(n)}`;function la(n,e="",t=!0){ri();let i=document.createElement("div");return i.className="modal live",i.innerHTML=`<div class="box ${e}">${t?`<button class="btn round x" aria-label="close">${de("close")}</button>`:""}${n}</div>`,gr.appendChild(i),t&&(yt(ze(".x",i),ri,"back"),i.addEventListener("click",r=>{r.target===i&&ri()})),i}function ri(){document.querySelectorAll(".modal").forEach(n=>n.remove())}function aa(n){if(nt.d.tips[n]||!ce.tip[n])return;nt.d.tips[n]=1,nt.put(),document.querySelectorAll(".tip").forEach(t=>t.remove());let e=document.createElement("div");e.className="tip live",e.textContent=ce.tip[n],gr.appendChild(e),e.addEventListener("click",()=>e.remove()),setTimeout(()=>e.remove(),9e3)}function fl(n){let e=(t,i,r=!0)=>`<button class="btn round" data-k="${t}" aria-label="${i}" style="${r?"":"opacity:.45"}">${de(t)}</button>`;return`${n?e("home",ce.menu):""}${e("book",ce.rules)}${e("globe",nt.d.lang==="he"?"English":"\u05E2\u05D1\u05E8\u05D9\u05EA")}${e(nt.d.sound?"sound":"mute","sound")}${e("music","music",nt.d.music)}`}function ml(n,e){n.querySelectorAll("[data-k]").forEach(t=>yt(t,()=>{let i=t.dataset.k;i==="book"&&la(bf(nt.d.lang),"rules"),i==="globe"&&(Uf(nt.d.lang==="he"?"en":"he"),e()),(i==="sound"||i==="mute")&&(nt.d.sound=!nt.d.sound,nt.put(),Ie.setSound(nt.d.sound),e()),i==="music"&&(nt.d.music=!nt.d.music,nt.put(),Ie.setMusic(nt.d.music),nt.d.music&&Ie.music(Y.s?"game":"menu"),e()),i==="home"&&Cu()}))}function fs(){Y.s=null,Ie.music("menu"),be.sync({vehicles:[],open:[],blocks:[],players:[],C:{cashPerVP:500}});let n=ua(`
    <div class="corner e">${fl(!1)}</div>
    <div class="logo"><h1>${ce.dir==="rtl"?"\u05D8\u05E7\u05E1\u05D9 \u05E1\u05D9\u05D8\u05D9":"TAXI CITY"}</h1><div class="en">${ce.dir==="rtl"?"TAXI CITY":"\u05D8\u05E7\u05E1\u05D9 \u05E1\u05D9\u05D8\u05D9"}</div><div class="checker"></div><div class="sub">${ce.sub}</div></div>
    <div class="modes">
      <div class="mode" data-m="bot" role="button">${de("robot")}<span>${ce.vsBot}</span></div>
      <div class="mode" data-m="local" role="button">${de("people")}<span>${ce.local}</span></div>
      <div class="mode" data-m="online" role="button">${de("online")}<span>${ce.online}</span></div>
    </div>
    <div class="maps">
      ${[["big","city",ce.mapBig],["classic","city",ce.mapClassic],...Ru.get()?.cells?[["mine","map",ce.mapMine]]:[]].map(([e,t,i])=>`<button class="btn ${Of()===e?"on":""}" data-map="${e}">${de(t)} ${i}</button>`).join("")}
      <a class="btn" href="editor.html" data-map="edit">${de("pencil")} ${ce.mapEdit}</a>
    </div>`,"menu");ml(n,fs),n.querySelectorAll(".mode").forEach(e=>yt(e,()=>e.dataset.m==="online"?vr():Au(e.dataset.m),"open")),n.querySelectorAll("button[data-map]").forEach(e=>yt(e,async()=>{zv(e.dataset.map),await Tu(wu()),fs()},"ok")),Tu(wu())}function Au(n){let e=(i,r)=>`<div class="seg">${r.map(([s,a])=>`<button class="btn ${nt.d[i]==s?"on":""}" data-k="${i}" data-v="${s}">${a}</button>`).join("")}</div>`,t=ua(`
    <div class="corner e">${fl(!1)}</div>
    <div class="setup">
      <div class="row"><b>${n==="bot"?ce.vsBot:ce.local}</b>${de(n==="bot"?"robot":"people")}</div>
      ${n==="bot"?`<div class="row"><span>${ce.bots}</span>${e("bots",[[1,"1"],[2,"2"],[3,"3"]])}</div><div class="row"><span>${ce.level}</span>${e("level",[["easy",ce.easy],["normal",ce.normal],["hard",ce.hard]])}</div>`:`<div class="row"><span>${ce.players}</span>${e("players",[[2,"2"],[3,"3"],[4,"4"]])}</div>`}
      <div class="row"><button class="btn" data-a="back">${de("next")} ${ce.back}</button><button class="btn go big" data-a="go">${de("play")} ${ce.start}</button></div>
    </div>`,"menu");ml(t,()=>Au(n)),t.querySelectorAll(".seg .btn").forEach(i=>yt(i,()=>{let r=i.dataset.v;nt.d[i.dataset.k]=isNaN(+r)?r:+r,nt.put(),Au(n)})),yt(ze("[data-a=back]",t),fs,"back"),yt(ze("[data-a=go]",t),()=>{let i=n==="bot"?["human",...Array(nt.d.bots).fill("bot")]:Array(nt.d.players).fill("human");ca({mode:n,seats:i,strategy:kf[nt.d.level]})},"go")}async function ca({mode:n,seats:e,strategy:t,state:i,me:r=-1}){await dl(!0),await ul,Y.gen++,Y.pend=0,Y.seenRides=null,Y.mode=n,Y.seats=e,Y.me=r,Y.busy=!1,Y.waitNet=!1,Y.ui={sel:null,target:null,R:null,stops:[]},Y.chain=Promise.resolve(),i?Y.s=i:Y.s=cu({players:e.map((a,o)=>({name:"P"+(o+1),kind:a,strategy:a==="bot"?t:void 0}))}),Y.mode==="host"&&Y.link.send({t:"start",v:Lf,s:Bf(Y.s),ev:Y.s.ev,me:1,map:hl}),be.dice.forEach(a=>be.scene.remove(a)),be.dice=[];for(let[,a]of be.riders)be.scene.remove(a);be.riders.clear(),be.resetCamera(),be.sync(Y.s),be.select(null),be.showStops([]),be.showPath(null),be.mark([]),Yv(),Ie.music("game"),await dl(!1),aa("rotate");let s=Y.s.ev.splice(0);Pu(s)}function Cu(){Y.gen++,clearTimeout(Y.botTimer),ri(),Y.link&&(Y.link.close(),Y.link=null),Y.s=null,Y.mode=null,dl(!0).then(()=>{be.showStops([]),be.showPath(null),be.select(null),be.mark([]),be.dice.forEach(n=>be.scene.remove(n)),be.dice=[];for(let[,n]of be.riders)be.scene.remove(n);be.riders.clear(),fs(),dl(!1)})}function zt(n,e){if(!Y.s)return;if(Y.mode==="guest"){Y.waitNet=!0,Y.link.send({t:"act",a:e}),wi();return}if(!el(Y.s,n,e).ok){Ie.play("err");return}let i=Y.s.ev.splice(0);Y.mode==="host"&&Y.link.send({t:"st",s:Bf(Y.s),ev:i}),Pu(i)}function Pu(n){let e=Y.gen;Y.busy=!0,Y.pend=(Y.pend||0)+1,wi(),Y.chain=Y.chain.then(()=>jv(n,e)).catch(t=>console.error(t)).then(()=>{Y.pend--,!(e!==Y.gen||!Y.s)&&(Y.busy=Y.pend>0,be.sync(Y.s),!Y.busy&&(ha(),wi(),Vv()))})}function Vv(){let n=Y.s;if(!n)return;if(n.phase==="over")return Jv();let e=Xn(n);if(Y.mode!=="guest"&&Y.seats[e]==="bot"){clearTimeout(Y.botTimer);let t=Y.gen;Y.botTimer=setTimeout(()=>{if(t!==Y.gen||Y.busy)return;let i=Qo(n,e);i&&zt(e,i)},(n.phase==="shop"?380:520)/cl.v);return}if(Ei(e)){if(!n.pending&&n.phase==="move"&&n.steps<=0)return zt(e,{a:"endMove"});if(!n.pending&&n.phase==="move"&&!Ft(n,e).some(t=>!t.flat&&Si(n,t).stops.length)&&!(n.players[e].hand.some(t=>t.kind==="turbo")&&!n.players[e].played))return zt(e,{a:"endMove"});n.pending&&Kv(),n.phase==="start"&&aa("roll"),n.phase==="move"&&aa("cell"),n.phase==="shop"&&aa("shop")}}var Wv=["pick","drop","groupPart","pickGroup","dropGroup","reveal","reshuffle"];function Xv(n,e){let t=e.cards[n.card];return t?n.t==="pick"||n.t==="pickGroup"?gt[t.from].bay:n.t==="drop"||n.t==="groupPart"||n.t==="dropGroup"?gt[t.to].bay:null:null}async function jv(n,e){let t=Y.s;for(let i=0;i<n.length;i++){if(e!==Y.gen)return;let r=n[i];if(r.t==="move"){let s=[],a=i+1;for(;a<n.length&&Wv.includes(n[a].t);)s.push(n[a++]);i=a-1,be.showStops([]),be.showPath(null),be.select(null),await be.animMove(t,r,async o=>{for(Ie.play("tick",{vol:.35,rate:.9});s.length;){let l=Xv(s[0],t);if(l!=null&&l!==o)break;await Su(s.shift(),t)}});for(let o of s)await Su(o,t);continue}await Su(r,t)}}async function Su(n,e){let t=n.p!=null&&e.players[n.p]?oa(n.p):"#f2b705";switch(n.t){case"first":bu(`${de("dice")} ${Rt(n.p)}`,t,1600),Ie.play("drum"),await ii(1100);break;case"roll":Ie.play("stone",{vol:.8}),await be.throwDice(n.dice),Ie.play("drop",{vol:.5});break;case"pick":Ie.play("pick"),await be.animPick(n);break;case"pickGroup":Ie.play("pick"),n.coop&&yn(`${de("group")} ${de("taxi")}+${de("taxi")} 50/50`,t),await be.animPick({...n,vehicle:n.vehicles[0]});break;case"drop":Ie.play("coins"),Gv(n.vehicle,`+${Wn(n.money)} &nbsp; +${n.vp}${de("star")}`),be.animCoins(n.vehicle),await ii(380);break;case"groupPart":Ie.play("drop",{vol:.6}),await ii(150);break;case"dropGroup":Ie.play("score");for(let i of n.owners)yn(`${de("group")} +${Wn(n.money)} +${n.vp}${de("star")} \xB7 ${Rt(i)}`,oa(i));await ii(400);break;case"reveal":Ie.play("swish2",{vol:.25});break;case"reshuffle":yn(`${de("card")} ${ce.log.reshuffle}`);break;case"attack":Ie.play("hit"),yn(`${de(n.kind==="puncture"?"flat":"block")} ${Rt(n.p)} \u2192 ${Rt(n.target)}`,t),await ii(500);break;case"bribeOffer":Ie.play("coin"),yn(`${de("bribe")} ${Rt(n.p)}: ${Wn(n.amount)}?`,t);break;case"bribed":Ie.play("coins"),yn(`${de("bribe")} ${Rt(n.from)} \u2192 ${Rt(n.p)} ${Wn(n.amount)} ${de("check")}`,t);break;case"flat":Ie.play("hit",{rate:.8}),yn(`${de("flat")} ${Rt(n.p)}`,t);break;case"block":Ie.play("lock"),yn(`${de("block")} ${Rt(n.p)}`,t);break;case"turbo":Ie.play("rise"),yn(`${de("turbo")} +${n.add}`,t);break;case"buy":Ie.play("buy"),yn(`${de("shop")} ${Rt(n.p)} \xB7 ${de(n.item==="die"?"die":n.item==="event"?"card":n.item)}`,t);break;case"eventVP":Ie.play("score"),yn(`${de("card")} +${n.vp}${de("star")} \xB7 ${Rt(n.p)}`,t);break;case"cut":Ie.play("gong"),bu(`${de("cut")} ${ce.cuts[n.cut.kind]||""} <span class="num">${Wn(n.cut.amount??0)}</span>`,"#e0453a",2400),await ii(1500);break;case"pay":break;case"bankrupt":Ie.play("lose"),yn(`${de("cut")} ${Rt(n.p)} ${ce.log.bankrupt}`,t),await ii(500);break;case"turn":Ie.play("swish",{vol:.5}),(Ei(n.p)||Y.seats.filter(i=>i==="human").length>1)&&(bu(`${de("taxi")} ${Ei(n.p)&&Y.mode!=="local"?ce.yourTurn:Rt(n.p)}`,t,1200),await ii(500));break;case"win":case"timeout":await ii(300);break}}function Yv(){gr.innerHTML='<div class="top"><div class="grp" id="tl"></div><div class="grp" id="tr"></div></div><div class="players" id="pl"></div><div class="rides" id="rd"></div><div class="act" id="ac"></div>',wi()}function wi(){let n=Y.s;if(!n||!ze("#ac"))return;let e=n.C.cutEvery-(n.round-1)%n.C.cutEvery;ze("#tl").innerHTML=`<span class="pill">${ce.round} <b class="num">${n.round}</b></span><span class="pill cut ${e<=1?"soon":""}" title="${ce.cutIn}">${de("cut")} <b class="num">${e}</b></span>`,ze("#tr").innerHTML=fl(!0),ml(ze("#tr"),wi);let t=Xn(n);ze("#pl").innerHTML=n.players.map(r=>{let s=Rn(n,r.i),a=Ft(n,r.i),o=a.filter(c=>c.type==="taxi").length,l=a.length-o;return`<div class="pc ${r.i===t&&n.phase!=="over"?"on":""}" style="--c:${r.color};--d:${ce.dir==="rtl"?-1:1}">
      <div class="nm"><span class="who">${de(Hv(r.i))}</span>${Rt(r.i)}<span class="sc num">${de("star")}${s}</span></div>
      <div class="st"><span>${de("coin")} <b class="num">${Wn(r.cash)}</b></span><span>${de("star")} <b class="num">${r.vp}</b></span><span>${de("die")} <b class="num">${r.dice}</b></span><span>${de("taxi")} <b class="num">${o}</b>${l?` ${de("van")} <b class="num">${l}</b>`:""}</span></div>
      <div class="bar"><i style="width:${Math.min(100,s/n.C.winVP*100)}%"></i></div>
      ${r.hand.length?`<div class="hand">${r.hand.map(()=>"<span></span>").join("")}</div>`:""}
    </div>`}).join("");let i=Y.seenRides||new Set;Y.seenRides=new Set(n.open),ze("#rd").innerHTML=n.open.map(r=>$v(n.cards[r],!i.has(r))).join(""),ze("#rd").querySelectorAll(".ride").forEach(r=>{let s=n.cards[r.dataset.id];r.addEventListener("mouseenter",()=>{be.mark([gt[s.from].bay,gt[s.to].bay]),aa("card")}),r.addEventListener("mouseleave",()=>be.mark([]))}),Zv()}function $v(n,e){let t=gt[n.from],i=gt[n.to],r=n.kind==="group"?`${de("group")} 7`:n.kind==="delivery"?de("parcel"):`${de("person")} ${n.seats>1?n.seats:""}`;return`<div class="ride ${n.kind} ${e?"fresh":""}" data-id="${n.id}"><div class="hd">${r}</div>
    <div class="rt"><i style="background:${Hi[t.zone]}">${n.from}</i>${de("arrow")}<i style="background:${Hi[i.zone]}">${n.to}</i></div>
    <div class="pay"><span class="num">${Wn(n.money)}</span><span class="v num">${n.vp}${de("star")}</span></div></div>`}function qv(n,e){return e.load.map(t=>{let i=n.cards[t.card],r=gt[i.to];return`<i style="display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:${Hi[r.zone]};color:#fff;font-style:normal;font-size:14px;font-weight:800">${i.to}</i>`}).join(" ")}function Zv(){let n=Y.s,e=Xn(n),t=ze("#ac"),i=n.players[e],r=`<div class="who" style="--c:${i.color}"><span class="dot"></span>${n.phase==="over"?"":Ei(e)&&Y.mode!=="local"?ce.yourTurn:Rt(e)}</div>`;if(t.classList.toggle("hide",n.phase==="over"),n.phase==="over")return;if(!Ei(e)||Y.busy||Y.waitNet){t.innerHTML=`${r}${n.phase==="move"&&n.turn===e?`<div class="steps num">${de("dice")} ${n.steps}</div>`:""}<div class="wait">${Y.busy?"":ce.waiting+" "+Rt(e)}</div>`;return}let s=i.hand.length?`<div class="handrow">${i.hand.map(o=>{let l=!i.played&&!n.pending&&(o.kind==="turbo"?n.phase==="move":n.phase==="start");return`<button class="evc ${Y.ui.target?.card===o.id?"sel":""}" data-card="${o.id}" ${l?"":"disabled"} title="${ce.eventDesc[o.kind]}">${de(o.kind==="puncture"?"flat":o.kind==="roadblock"?"block":"turbo")}<small>${ce.events[o.kind]}</small></button>`}).join("")}</div>`:"",a="";if(n.pending)a=`<div class="wait">${de("bribe")}</div>`;else if(n.phase==="start")a=`${s}${Y.ui.target?`<div class="hint">${Y.ui.target.kind==="puncture"?ce.pickTarget:ce.pickRoad}</div>`:""}<div class="btns"><button class="btn go big pulse" data-a="roll" aria-label="${ce.roll}">${de("dice")} <span class="num">${i.dice}</span></button></div>`;else if(n.phase==="move"){let o=Ft(n,e);a=`<div class="steps"><span class="num">${n.steps}</span><small>${ce.steps}</small></div><div class="dice">${n.roll.map(l=>`<b class="num">${l}</b>`).join("")}</div>
      <div class="vlist">${o.map(l=>`<button class="btn" data-v="${l.id}" style="width:100%;justify-content:flex-start;${Y.ui.sel===l.id?"border-color:#fff;box-shadow:0 0 14px "+i.color:""}${l.flat?";opacity:.45":""}">${de(l.flat?"flat":l.type)} <span class="num" style="font-size:16px;color:#a9a397">${Kt(n,l)}/${jo(n,l)}</span> ${qv(n,l)}</button>`).join("")}</div>
      ${s}<div class="btns"><button class="btn" data-a="endMove">${de("stop")} ${ce.endMove}</button></div>`}else if(n.phase==="shop"){let o=(l,c)=>{let h=Vi(n,e,l),u=i.cash<h||l==="die"&&(i.dice>=n.C.maxDice||n.stock.dice<=0)||(l==="taxi"||l==="van")&&n.stock[l]<=0;return`<button class="btn" data-buy="${l}" ${u?"disabled":""} aria-label="${ce[l==="event"?"event":l]}">${de(c)}<small class="num">${Wn(h)}</small><em>${ce[l==="event"?"event":l]}</em></button>`};a=`<div class="shop">${o("die","die")}${o("taxi","taxi")}${o("van","van")}${o("event","card")}</div>${s}<div class="btns"><button class="btn go" data-a="endTurn">${de("check")} ${ce.endTurn}</button></div>`}t.innerHTML=r+a,yt(ze("[data-a=roll]",t),()=>{Y.ui.target=null,be.showStops([]),zt(e,{a:"roll"})},"ok"),yt(ze("[data-a=endMove]",t),()=>zt(e,{a:"endMove"}),"ok"),yt(ze("[data-a=endTurn]",t),()=>zt(e,{a:"endTurn"}),"ok"),t.querySelectorAll("[data-buy]").forEach(o=>yt(o,()=>zt(e,{a:"buy",item:o.dataset.buy}),"tap")),t.querySelectorAll("[data-v]").forEach(o=>yt(o,()=>{Y.ui.sel=+o.dataset.v,ha(),wi()})),t.querySelectorAll("[data-card]").forEach(o=>yt(o,()=>{let l=i.hand.find(c=>c.id===o.dataset.card);if(l){if(l.kind==="turbo")return zt(e,{a:"playEvent",card:l.id});Y.ui.target=Y.ui.target?.card===l.id?null:{card:l.id,kind:l.kind},ha(),wi()}}))}function ha(){let n=Y.s;if(be.showPath(null),!n||!pl()){be.showStops([]),be.select(null);return}let e=Xn(n);if(n.phase==="start"&&Y.ui.target){Y.ui.target.kind==="puncture"?be.showStops([...new Set(n.vehicles.filter(a=>a.owner!==e).map(a=>a.cell))],16734794):be.showStops(Object.keys(on).map(Number).filter(a=>a!==Vt&&!Wi(n,a)&&n.vehicles.some(o=>o.owner!==e&&hr(o.cell,a)<=6)),16734794),be.select(null);return}if(n.phase!=="move"||n.pending){be.showStops([]),be.select(null);return}let t=Ft(n,e).filter(a=>!a.flat),i=t.find(a=>a.id===Y.ui.sel);if((!i||!Si(n,i).stops.length)&&(i=t.find(a=>Si(n,a).stops.length)||i||t[0]),Y.ui.sel=i?.id??null,be.select(Y.ui.sel),!i){be.showStops([]);return}let{R:r,stops:s}=Si(n,i);Y.ui.R=r,Y.ui.stops=s,be.showStops(s)}var sa=null,ps=ze("#gl");ps.addEventListener("pointerdown",n=>{n.button===0&&(sa=[n.clientX,n.clientY])});ps.addEventListener("pointermove",n=>{if(!pl()){ps.style.cursor="";return}let e=be.pick(n),t=Y.s,i=e.cell;if(e.vehicle!=null&&(i=t.vehicles.find(s=>s.id===e.vehicle)?.cell),t.phase==="move"&&Y.ui.R&&Y.ui.stops.includes(i)){be.setHover(i),be.showPath(pr(Y.ui.R,i)),ps.style.cursor="pointer";return}be.setHover(-1),be.showPath(null);let r=e.vehicle!=null&&t.vehicles.find(s=>s.id===e.vehicle)?.owner===Xn(t);ps.style.cursor=r||Y.ui.target&&i!=null?"pointer":""});ps.addEventListener("pointerup",n=>{if(n.button!==0||!sa)return;let e=Math.hypot(n.clientX-sa[0],n.clientY-sa[1]);if(sa=null,e>6||!pl())return;let t=Y.s,i=Xn(t),r=be.pick(n),s=r.vehicle!=null?t.vehicles.find(o=>o.id===r.vehicle):null,a=s?s.cell:r.cell;if(t.phase==="start"&&Y.ui.target){let o=Y.ui.target;if(o.kind==="puncture"){let l=s&&s.owner!==i?s:t.vehicles.find(c=>c.cell===a&&c.owner!==i);if(l)return Y.ui.target=null,zt(i,{a:"playEvent",card:o.card,target:{vehicle:l.id}})}else if(a!=null&&a in on&&a!==Vt&&!Wi(t,a)){let l=t.vehicles.filter(c=>c.owner!==i).sort((c,h)=>hr(c.cell,a)-hr(h.cell,a));if(l.length)return Y.ui.target=null,zt(i,{a:"playEvent",card:o.card,target:{cell:a,player:l[0].owner}})}Ie.play("err");return}if(t.phase==="move"){if(s&&s.owner===i&&!(Y.ui.stops.includes(a)&&Y.ui.sel!==s.id)){if(s.flat){Ie.play("err");return}Y.ui.sel=s.id,Ie.play("tap"),ha(),wi();return}Y.ui.sel!=null&&Y.ui.stops.includes(a)&&(Ie.play("ok",{vol:.6}),zt(i,{a:"move",vehicle:Y.ui.sel,cell:a}))}});addEventListener("keydown",n=>{if(n.key==="Escape"&&(ze(".modal")?ri():Y.ui.target&&(Y.ui.target=null,ha(),wi())),(n.key===" "||n.key==="Enter")&&pl()&&!ze(".modal")){let e=Y.s,t=Xn(e);if(n.preventDefault(),e.pending)return;e.phase==="start"?zt(t,{a:"roll"}):e.phase==="move"?zt(t,{a:"endMove"}):e.phase==="shop"&&zt(t,{a:"endTurn"})}});function Kv(){let n=Y.s,e=n.pending;if(!e)return;let t=Xn(n);if(!Ei(t))return;let i=Rt(e.attacker),r=de(e.card.kind==="puncture"?"flat":"block");if(e.stage==="offer"){let s=n.players[t].cash,a=[0,50,100,150,200,300,500].filter(l=>l<=s);la(`<h3 style="color:${oa(e.attacker)}">${r} ${i}</h3><div class="msg">${ce.bribeQ}</div>
      <div class="amounts">${a.map(l=>`<button class="btn ${l?"":"go"}" data-o="${l}">${l?de("bribe")+" "+Wn(l):de("close")+" "+ce.bribeNo}</button>`).join("")}</div>`,"center bribe",!1).querySelectorAll("[data-o]").forEach(l=>yt(l,()=>{ri(),zt(t,{a:"bribeOffer",amount:+l.dataset.o})},"coin"))}else la(`<h3 style="color:${oa(e.defender)}">${de("bribe")} ${Rt(e.defender)} ${ce.bribeGot}</h3><div class="codebox" style="font-size:54px">${Wn(e.offer)}</div>
      <div class="btns" style="display:flex;gap:12px"><button class="btn go" data-y="1">${de("check")} ${ce.bribeAccept}</button><button class="btn" data-y="0">${r} ${ce.bribeReject}</button></div>`,"center bribe",!1).querySelectorAll("[data-y]").forEach(a=>yt(a,()=>{ri(),zt(t,{a:"bribeAnswer",accept:a.dataset.y==="1"})},"ok"))}function Jv(){let n=Y.s;if(ze(".end"))return;let e=n.winner,t=Ei(e)&&Y.mode!=="local";Ie.play(t||Y.mode==="local"?"win":"lose"),(t||Y.mode==="local")&&setTimeout(()=>Ie.play("firework"),500);let i=n.players.map(s=>s.i).sort((s,a)=>Rn(n,a)-Rn(n,s)).map(s=>{let a=n.players[s];return`<tr><td><span class="sw" style="background:${a.color}"></span> ${Rt(s)}</td><td class="num">${de("star")} ${Rn(n,s)}</td><td class="num">${de("coin")} ${Wn(a.cash)}</td><td class="num">${de("taxi")} ${a.rides}</td></tr>`}).join(""),r=la(`<h2 style="color:${oa(e)}">${de("trophy")} ${Y.mode==="local"||!Ei(e)?Rt(e)+" "+ce.wins:ce.win}</h2><table>${i}</table>
    <div class="msg">${ce.round} ${n.round}</div>
    <div style="display:flex;gap:12px">${Y.mode!=="guest"||Y.link?`<button class="btn go big" data-a="again">${de("play")} ${ce.again}</button>`:""}<button class="btn" data-a="menu">${de("home")} ${ce.menu}</button></div>`,"center end",!1);yt(ze("[data-a=menu]",r),Cu,"back"),yt(ze("[data-a=again]",r),()=>{if(ri(),Y.mode==="guest"){Y.link.send({t:"again"}),yn(`<span class="wait">${ce.waiting} ${ce.friend}</span>`);return}ca({mode:Y.mode,seats:Y.seats,strategy:kf[nt.d.level],me:Y.me})},"go")}function vr(n){let e=ua(`<div class="corner e">${fl(!1)}</div>
    <div class="setup" style="align-items:center">
      <div class="row" style="width:100%"><b>${ce.online}</b>${de("online")}</div>
      <button class="btn go big" data-a="host">${de("online")} ${ce.createRoom}</button>
      <div class="row" style="gap:10px"><input class="field" id="code" inputmode="numeric" maxlength="40" placeholder="000000" aria-label="${ce.code}"><button class="btn" data-a="join">${de("play")} ${ce.join}</button></div>
      ${n?`<div class="msg err">${n}</div>`:""}
      <button class="btn" data-a="back">${de("next")} ${ce.back}</button>
    </div>`,"menu");ml(e,()=>vr(n)),yt(ze("[data-a=back]",e),fs,"back"),yt(ze("[data-a=host]",e),Qv,"open"),yt(ze("[data-a=join]",e),()=>{let t=xu(ze("#code").value);if(!t){Ie.play("err"),ze("#code").focus();return}zf(t)},"open"),ze("#code").addEventListener("keydown",t=>{t.key==="Enter"&&ze("[data-a=join]",e).click()})}function Ff(n){return{open:()=>{if(n==="host")ca({mode:"host",seats:["human","remote"],me:0});else{let e=ze(".setup");e&&(e.querySelector(".wait").textContent="\u2026")}},message:e=>ey(e),failed:e=>{Y.link=null,vr(ce.netFail[e]||ce.netFail.server)},closed:e=>{let t=Y.link;Y.link=null,t&&(Y.s&&Y.s.phase!=="over"?(la(`<h3>${de("online")} ${ce.netFail[e]||ce.netFail.lost}</h3><button class="btn go" data-a="menu">${de("home")} ${ce.menu}</button>`,"center",!1),yt(ze(".modal [data-a=menu]"),Cu,"back")):Y.s||vr(ce.netFail[e]))}}}async function Qv(){Y.link=new ra(Ff("host"));let n=ua(`<div class="setup" style="align-items:center"><div class="msg">${ce.code}</div><div class="codebox num">\xB7\xB7\xB7\xB7\xB7\xB7</div><button class="btn" data-a="copy" disabled>${de("copy")} ${ce.copyLink}</button><div class="wait">${ce.waitFriend}</div><button class="btn" data-a="back">${de("next")} ${ce.back}</button></div>`,"menu");yt(ze("[data-a=back]",n),()=>{Y.link?.close(),Y.link=null,vr()},"back");let e;try{e=await Y.link.host()}catch{return}if(!ze(".codebox"))return;ze(".codebox").textContent=e;let t=location.origin+location.pathname+"?room="+e+(ll.get("net")==="local"?"&net=local":""),i=ze("[data-a=copy]",n);i.disabled=!1,yt(i,async()=>{try{await navigator.clipboard.writeText(t)}catch{}i.innerHTML=`${de("check")} ${ce.copied}`},"ok")}function zf(n){Y.link=new ra(Ff("guest"));let e=ua(`<div class="setup" style="align-items:center"><div class="msg">${ce.code}</div><div class="codebox num">${n}</div><div class="wait">${ce.waiting}\u2026</div><button class="btn" data-a="back">${de("next")} ${ce.back}</button></div>`,"menu");yt(ze("[data-a=back]",e),()=>{Y.link?.close(),Y.link=null,vr()},"back"),Y.link.join(n).catch(()=>{})}function ey(n){if(n.t==="start"){if(n.v!==Lf)return Y.link.close(),Y.link=null,vr(ce.netFail.version);ri();let e=n.ev||[];n.s.ev=e,Tu(n.map||null).then(()=>ca({mode:"guest",seats:["remote","human"],me:n.me,state:n.s}));return}if(Y.mode==="guest"&&n.t==="st"){Y.waitNet=!1,Y.s=n.s,Pu(n.ev||[]);return}if(Y.mode==="host"&&n.t==="act"){if(!Y.s||Xn(Y.s)!==1)return;zt(1,n.a);return}Y.mode==="host"&&n.t==="again"&&(ri(),ca({mode:"host",seats:["human","remote"],me:0}))}var ty=n=>{n=Math.max(0,Math.ceil(n));let e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60;return e?`${e}:${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`:`${t}:${String(i).padStart(2,"0")}`};function ny(){let n=Mu(Eu.now());if(!n.closed)return!1;document.body.insertAdjacentHTML("beforeend",`<div class="shabbat"><div class="candles">${de("candle")}${de("candle")}</div><div class="t num" id="sbt"></div></div>`);let e=()=>{let t=(n.opensAt-Eu.now())/1e3;t<=0?location.reload():(ze("#sbt").textContent=ty(t),setTimeout(e,1e3))};return e(),!0}setInterval(()=>{!ze(".shabbat")&&Mu(Eu.now()).closed&&(Y.link&&Y.link.close({quiet:!0}),location.reload())},60*1e3);async function iy(){if(nt.load(),Uf(nt.d.lang),Ie.setSound(nt.d.sound),Ie.setMusic(nt.d.music),document.getElementById("boot")?.remove(),ny())return;let n=xu(ll.get("room")||""),e=()=>{n?(history.replaceState(null,"",location.pathname+(ll.get("net")==="local"?"?net=local":"")),zf(n)):fs()};if(ll.has("skip")){Ie.init(),await ul,e();return}let t=document.createElement("div");t.className="gate",t.innerHTML=`<div class="ring">${de("play")}</div>`,document.body.appendChild(t),t.addEventListener("click",async()=>{Ie.init();let i=xf(document.body);t.remove(),await ul,e(),await i},{once:!0})}iy();/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(window.__tc={M:Y,G:Jo,BOT:gu,world:be,act:zt,actor:Xn,SPEED:cl,setSpeed:n=>{cl.v=n,be.speed=n}});})();
